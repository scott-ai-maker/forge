'use client'

import { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function RootError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('[Forge Athletic] Route error:', error)
  }, [error])

  return (
    <main
      id="main-content"
      className="flex min-h-dvh items-center justify-center bg-[#0f172a] px-6 py-12 text-slate-100"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#1e293b]/80 p-8 text-center shadow-2xl">
        <div
          className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10 text-xl font-bold text-amber-400"
          aria-hidden="true"
        >
          !
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white">
          Something Went Wrong
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          An unexpected error occurred while loading this page. Try reloading or return to the home page.
        </p>
        {error.digest && (
          <p className="mt-4 inline-block rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-400">
            Ref: {error.digest}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-amber-500/50 hover:text-amber-300"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
