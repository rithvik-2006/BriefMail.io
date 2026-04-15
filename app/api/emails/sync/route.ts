import { syncEmails } from "@/lib/syncEmails";

export const runtime = "nodejs";

export async function GET() {
  try {
    const stats = await syncEmails();
    return Response.json({ success: true, stats });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown sync error";
    return Response.json({ success: false, error: message }, { status: 500 });
  }
}
