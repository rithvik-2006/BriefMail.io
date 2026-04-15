import ollama from "ollama";

export type EmailSummaryResult = {
  summaryText: string;
  urgency: "High" | "Medium" | "Low";
  actionItems: string[];
};

function normalizeUrgency(input: string | undefined): EmailSummaryResult["urgency"] {
  if (!input) {
    return "Medium";
  }

  const normalized = input.toLowerCase();
  if (normalized.includes("high")) {
    return "High";
  }
  if (normalized.includes("low")) {
    return "Low";
  }
  return "Medium";
}

export async function summarizeEmail(emailBody: string): Promise<EmailSummaryResult> {
  const response = await ollama.chat({
    model: "llama3.2:3b",
    messages: [
      {
        role: "user",
        content: `You are an email triage assistant.
Return strict JSON with this shape:
{
  "summaryBullets": ["...", "..."],
  "urgency": "High|Medium|Low",
  "actionItems": ["..."]
}
Rules:
- Keep summaryBullets to max 2-4 items.
- If no action item exists, return an empty array.
- Do not include any extra text outside JSON.

Email:
${emailBody}`,
      },
    ],
  });

  const content = response.message.content.trim();

  try {
    const parsed = JSON.parse(content) as {
      summaryBullets?: string[];
      urgency?: string;
      actionItems?: string[];
    };

    const bullets = (parsed.summaryBullets ?? [])
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 2);

    return {
      summaryText: bullets.map((item) => `- ${item}`).join("\n"),
      urgency: normalizeUrgency(parsed.urgency),
      actionItems: (parsed.actionItems ?? []).map((item) => item.trim()).filter(Boolean),
    };
  } catch {
    return {
      summaryText: content,
      urgency: "Medium",
      actionItems: [],
    };
  }
}
