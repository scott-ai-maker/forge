import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface ForgeLegalShellProps {
  eyebrow: string
  title: string
  meta: string
  children: React.ReactNode
}

export default function ForgeLegalShell({
  eyebrow,
  title,
  meta,
  children,
}: ForgeLegalShellProps) {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 antialiased selection:bg-amber-500/30 selection:text-amber-100">
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0f172a]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href="/" className="group flex items-center gap-3 focus:outline-none">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-500/40 bg-[#1e293b] shadow-inner shadow-black/40 transition-colors group-hover:border-amber-400"
              aria-hidden="true"
            >
              <Image
                src="/images/brand/forge-crest-mark.png"
                alt="Forge Athletic mark"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-[0.14em] text-white sm:text-lg">
                FORGE ATHLETIC
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-400/90">
                Remote Strength &amp; Conditioning
              </span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm font-medium text-slate-300 sm:flex">
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <Link href="/#tiers" className="transition hover:text-amber-400">
              Tiers
            </Link>
            <Link href="/#onboarding" className="transition hover:text-amber-400">
              Onboarding
            </Link>
          </nav>

          <Link
            href="/#intake"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-sm shadow-amber-500/20 transition hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-[#0f172a]"
          >
            Claim Founding Spot
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-10 border-b border-slate-800 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-amber-400 transition hover:text-amber-300"
          >
            &larr; Back to Forge Athletic
          </Link>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
            {eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-400">{meta}</p>
        </div>

        <div className="space-y-8 text-[15px] leading-relaxed text-slate-300">
          {children}
        </div>
      </main>

      <footer className="border-t border-slate-800/90 bg-[#0b1220]">
        <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="space-y-1">
            <p className="font-semibold text-slate-200">
              Forge Athletic Performance, LLC &middot; Operated as Forge Athletic
            </p>
            <p>
              NASM-Certified Coaching &middot; Insured for General, Professional &amp; Cyber Liability &middot; Delivered via NASM Edge.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <Link href="/privacy" className="transition hover:text-amber-400">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-amber-400">
              Terms
            </Link>
            <Link href="/health-privacy" className="transition hover:text-amber-400">
              Health Privacy
            </Link>
            <Link href="/accessibility" className="transition hover:text-amber-400">
              Accessibility
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
