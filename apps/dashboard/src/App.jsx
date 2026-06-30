import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('server not reachable'))
  }, [])

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-semibold tracking-tight">ObserveIQ</h1>
        <span className="text-xs text-neutral-400">server: {status}</span>
      </header>

      <main className="px-6 py-8 grid gap-6 max-w-5xl mx-auto">
        <section className="rounded-lg border border-neutral-800 p-5">
          <h2 className="text-sm font-medium text-neutral-400 mb-2">AI Summary</h2>
          <p className="text-neutral-500 text-sm">No analysis run yet.</p>
        </section>

        <section className="rounded-lg border border-neutral-800 p-5">
          <h2 className="text-sm font-medium text-neutral-400 mb-2">Root Cause</h2>
          <p className="text-neutral-500 text-sm">—</p>
        </section>

        <div className="grid grid-cols-2 gap-6">
          <section className="rounded-lg border border-neutral-800 p-5">
            <h2 className="text-sm font-medium text-neutral-400 mb-2">Timeline</h2>
            <p className="text-neutral-500 text-sm">—</p>
          </section>
          <section className="rounded-lg border border-neutral-800 p-5">
            <h2 className="text-sm font-medium text-neutral-400 mb-2">Service Overview</h2>
            <p className="text-neutral-500 text-sm">—</p>
          </section>
        </div>

        <section className="rounded-lg border border-neutral-800 p-5">
          <h2 className="text-sm font-medium text-neutral-400 mb-2">Logs</h2>
          <p className="text-neutral-500 text-sm">No logs parsed yet.</p>
        </section>
      </main>
    </div>
  )
}

export default App
