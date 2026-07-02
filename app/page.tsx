export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl p-10">
        <h1 className="text-5xl font-bold">Lexus OS</h1>
        <p className="mt-2 text-xl text-slate-300">
          GTM Intelligence Platform
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="font-semibold">Zoho CRM</h2>
            <p className="mt-2 text-red-400">Not Connected</p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="font-semibold">OpenAI</h2>
            <p className="mt-2 text-red-400">Not Connected</p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h2 className="font-semibold">Database</h2>
            <p className="mt-2 text-yellow-400">Not Configured</p>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-slate-700 bg-slate-900 p-8">
          <h2 className="text-2xl font-semibold">Welcome to Lexus OS</h2>

          <p className="mt-4 text-slate-300">
            AI-powered GTM Readiness and Executive Intelligence Platform.
          </p>

          <button className="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500">
            Connect Zoho CRM
          </button>
        </div>
      </div>
    </main>
  );
}
