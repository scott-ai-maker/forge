'use client'

import Link from 'next/link'
import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[Forge Athletic Global Error Boundary]', { digest: error.digest })
  }, [error])

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          background: '#0f172a',
          color: '#f8fafc',
          fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }}
      >
        <main
          style={{
            maxWidth: 480,
            width: '100%',
            background: '#1e293b',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            borderRadius: 16,
            padding: '32px 28px',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              margin: '0 0 8px',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#f59e0b',
            }}
          >
            Forge Athletic
          </p>
          <h1 style={{ margin: '0 0 12px', fontSize: 22, fontWeight: 700 }}>
            Temporary Page Interruption
          </h1>
          <p style={{ margin: '0 0 24px', fontSize: 14, color: '#cbd5e1', lineHeight: 1.6 }}>
            We encountered an unexpected issue loading this view. Please try again or return to the home page.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => reset()}
              style={{
                minHeight: 44,
                padding: '10px 20px',
                borderRadius: 8,
                border: 'none',
                background: '#f59e0b',
                color: '#0f172a',
                fontWeight: 800,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
            <Link
              href="/"
              style={{
                minHeight: 44,
                padding: '10px 20px',
                borderRadius: 8,
                border: '1px solid rgba(148, 163, 184, 0.35)',
                color: '#f8fafc',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: 14,
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              Return Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
