import { prisma } from "@/lib/prisma";

function urgencyClass(urgency: string) {
  switch (urgency.toLowerCase()) {
    case "high":
      return "text-red-600";
    case "low":
      return "text-emerald-600";
    default:
      return "text-amber-600";
  }
}

export default async function DashboardPage() {
  const summaries = await prisma.summary.findMany({
    include: {
      email: true,
    },
    orderBy: {
      email: {
        receivedAt: "desc",
      },
    },
    take: 30,
  });

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Email Dashboard</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Recent synced emails with urgency and action summaries.
      </p>

      <div className="mt-8 space-y-5">
        {summaries.length === 0 ? (
          <div className="rounded-md border border-dashed p-6 text-sm text-zinc-600">
            No summaries yet. Connect Google, then call `/api/emails/sync`.
          </div>
        ) : (
          summaries.map((summary) => {
            const bullets = summary.summaryText
              .split("\n")
              .map((line) => line.replace(/^-+\s*/, "").trim())
              .filter(Boolean);

            return (
              <article key={summary.id} className="rounded-md border p-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-medium">{summary.email.subject}</h2>
                  <span className={`text-xs font-semibold ${urgencyClass(summary.urgency)}`}>
                    [{summary.urgency.toUpperCase()}]
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{summary.email.sender}</p>

                <div className="mt-3 space-y-1 text-sm">
                  {bullets.map((bullet, i) => (
                    <p key={`${bullet}-${i}`}>• {bullet}</p>
                  ))}
                </div>
              </article>
            );
          })
        )}
      </div>
    </main>
  );
}
