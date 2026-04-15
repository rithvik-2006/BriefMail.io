import cron from "node-cron";

const baseUrl = process.env.APP_BASE_URL || "http://localhost:3001";

async function runSync() {
  const response = await fetch(`${baseUrl}/api/emails/sync`);
  const data = await response.json();
  console.log(`[sync] ${new Date().toISOString()}`, data);
}

cron.schedule("0 0 * * *", async () => {
  try {
    await runSync();
  } catch (error) {
    console.error("[sync] Failed scheduled run:", error);
  }
});

console.log("[sync] Cron started. Scheduled every 4 hours.");

runSync().catch((error) => {
  console.error("[sync] Initial run failed:", error);
});
