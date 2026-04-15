import { gmail_v1, google } from "googleapis";
import { Credentials } from "google-auth-library";
import { oauth2Client } from "@/lib/google";

export type ParsedEmail = {
  gmailId: string;
  threadId: string;
  sender: string;
  subject: string;
  snippet: string;
  body: string;
  receivedAt: Date;
};

export function getGmailClient(tokens: Credentials) {
  oauth2Client.setCredentials(tokens);

  return google.gmail({
    version: "v1",
    auth: oauth2Client,
  });
}

export async function listRecentMessageIds(
  gmail: gmail_v1.Gmail,
  query = "newer_than:24h",
  maxResults = 100
) {
  const list = await gmail.users.messages.list({
    userId: "me",
    q: query,
    maxResults,
  });

  return list.data.messages ?? [];
}

export function getHeader(
  headers: gmail_v1.Schema$MessagePartHeader[] | undefined,
  name: string
) {
  return (
    headers?.find((header) => header.name?.toLowerCase() === name.toLowerCase())
      ?.value ?? ""
  );
}

function decodeBase64Url(input: string) {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(normalized, "base64").toString("utf-8");
}

function extractBodyFromPart(part?: gmail_v1.Schema$MessagePart): string {
  if (!part) {
    return "";
  }

  const mimeType = part.mimeType ?? "";
  const data = part.body?.data;

  if ((mimeType === "text/plain" || mimeType === "text/html") && data) {
    return decodeBase64Url(data);
  }

  if (part.parts?.length) {
    for (const child of part.parts) {
      const nestedBody = extractBodyFromPart(child);
      if (nestedBody) {
        return nestedBody;
      }
    }
  }

  if (data) {
    return decodeBase64Url(data);
  }

  return "";
}

export function parseMessage(message: gmail_v1.Schema$Message): ParsedEmail {
  const payload = message.payload;
  const headers = payload?.headers;
  const subject = getHeader(headers, "Subject");
  const sender = getHeader(headers, "From");
  const internalDate = message.internalDate
    ? new Date(Number(message.internalDate))
    : new Date();
  const snippet = message.snippet ?? "";
  const body = extractBodyFromPart(payload) || snippet;

  if (!message.id || !message.threadId) {
    throw new Error("Gmail message is missing id or threadId");
  }

  return {
    gmailId: message.id,
    threadId: message.threadId,
    sender,
    subject,
    snippet,
    body,
    receivedAt: internalDate,
  };
}

export async function fetchParsedMessage(gmail: gmail_v1.Gmail, id: string) {
  const email = await gmail.users.messages.get({
    userId: "me",
    id,
    format: "full",
  });

  if (!email.data) {
    throw new Error(`Missing email payload for message id ${id}`);
  }

  return parseMessage(email.data);
}
