import { Credentials } from "google-auth-library";
import { fetchParsedMessage, getGmailClient, listRecentMessageIds } from "@/lib/gmail";
import { summarizeEmail } from "@/lib/ollama";
import { prisma } from "@/lib/prisma";

export type SyncStats = {
  fetched: number;
  inserted: number;
  summarized: number;
  skipped: number;
  failed: number;
};

function toCredentials(token: {
  accessToken: string;
  refreshToken: string | null;
  scope: string | null;
  tokenType: string | null;
  expiryDate: bigint | null;
}): Credentials {
  return {
    access_token: token.accessToken,
    refresh_token: token.refreshToken ?? undefined,
    scope: token.scope ?? undefined,
    token_type: token.tokenType ?? undefined,
    expiry_date: token.expiryDate ? Number(token.expiryDate) : undefined,
  };
}

export async function syncEmails(): Promise<SyncStats> {
  const savedToken = await prisma.googleToken.findUnique({
    where: { provider: "google" },
  });

  if (!savedToken) {
    throw new Error("Google token not found. Connect your account first.");
  }

  const gmail = getGmailClient(toCredentials(savedToken));
  const messages = await listRecentMessageIds(gmail);
  const stats: SyncStats = {
    fetched: messages.length,
    inserted: 0,
    summarized: 0,
    skipped: 0,
    failed: 0,
  };

  for (const msg of messages) {
    if (!msg.id) {
      stats.skipped += 1;
      continue;
    }

    try {
      const existing = await prisma.email.findUnique({
        where: { gmailId: msg.id },
      });

      if (existing) {
        stats.skipped += 1;
        continue;
      }

      const parsedEmail = await fetchParsedMessage(gmail, msg.id);

      const createdEmail = await prisma.email.create({
        data: {
          gmailId: parsedEmail.gmailId,
          threadId: parsedEmail.threadId,
          sender: parsedEmail.sender,
          subject: parsedEmail.subject || "(No Subject)",
          snippet: parsedEmail.snippet,
          body: parsedEmail.body,
          receivedAt: parsedEmail.receivedAt,
        },
      });

      stats.inserted += 1;

      const summary = await summarizeEmail(parsedEmail.body || parsedEmail.snippet);
      console.log("Summary for email", parsedEmail.gmailId, ":", summary);
      await prisma.summary.create({
        data: {
          emailId: createdEmail.id,
          summaryText: summary.summaryText,
          urgency: summary.urgency,
          actionItems: summary.actionItems,
        },
        
      }
    
    );
console.log("Saving summary...");
      stats.summarized += 1;
    } catch (error) {
      stats.failed += 1;
      console.error("Failed to sync message:", msg.id, error);
    }
  }

  return stats;
}
