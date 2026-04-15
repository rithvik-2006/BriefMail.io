export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-4xl font-bold">Email Summarizer</h1>
      <p className="mt-4 max-w-2xl text-zinc-600">
        Connect your Gmail account, sync recent emails, summarize them with Ollama,
        and review urgency in the dashboard.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href="/api/auth/google"
          className="rounded-md bg-black px-5 py-3 text-center text-sm font-medium text-white"
        >
          Connect Google
        </a>
        <a
          href="/api/emails/sync"
          className="rounded-md border px-5 py-3 text-center text-sm font-medium"
        >
          Run Email Sync
        </a>
        <a
          href="/dashboard"
          className="rounded-md border px-5 py-3 text-center text-sm font-medium"
        >
          Open Dashboard
        </a>
      </div>

      <div className="mt-10 rounded-md border p-4 text-sm text-zinc-600">
        <p>Flow:</p>
        <p>1. Connect Google</p>
        <p>2. Trigger sync route</p>
        <p>3. View summarized emails in dashboard</p>
      </div>
    </main>
  );
}
