'use client'

import React, { useId, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

type RateMode = 'founding' | 'standard'
type TierName = 'App Programming' | 'Hybrid Coaching' | '1-on-1 Virtual'
type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced'

interface ExperienceLevelOption {
  value: ExperienceLevel
  timeline: string
  description: string
}

const EXPERIENCE_LEVELS: readonly ExperienceLevelOption[] = [
  {
    value: 'Beginner',
    timeline: '0–6 mo · Foundation',
    description:
      'New to structured strength training, returning after 6+ months off, or wanting to lock in safe form, stability, and a steady baseline first.',
  },
  {
    value: 'Intermediate',
    timeline: '6–24 mo · Progression',
    description:
      'Training consistently for 6+ months with confident squat, hinge, push, and pull form—ready for structured progressive overload and supersets.',
  },
  {
    value: 'Advanced',
    timeline: '2+ yrs · Peak Output',
    description:
      '2+ years of consistent structured lifting with strong movement mechanics and high work capacity—ready for heavy strength, hypertrophy, or power blocks.',
  },
] as const

interface TierConfig {
  id: string
  code: string
  name: TierName
  tag: string
  summary: string
  standardPrice: number
  foundingPrice: number
  featured?: boolean
  features: readonly string[]
}

const COACHING_TIERS: readonly TierConfig[] = [
  {
    id: 'app-programming',
    code: 'Tier 01',
    name: 'App Programming',
    tag: 'Self-Guided + Weekly Coach Edits',
    summary: 'Structured weekly workouts delivered inside NASM Edge with asynchronous form notes.',
    standardPrice: 129,
    foundingPrice: 99,
    features: [
      'Weekly workout updates built around your schedule in NASM Edge',
      'Asynchronous form notes on submitted lift clips',
      'Equipment & injury-aware exercise substitutions',
      'In-app workout logging & exercise video library',
    ],
  },
  {
    id: 'hybrid-coaching',
    code: 'Tier 02 · Most Popular',
    name: 'Hybrid Coaching',
    tag: 'Weekly Check-In',
    summary: 'Everything in App Programming, plus one structured weekly check-in and optional target setting.',
    standardPrice: 199,
    foundingPrice: 149,
    featured: true,
    features: [
      'Everything in App Programming inside NASM Edge',
      'One dedicated weekly check-in & progression review',
      'Optional habit, step, and nutrition target setting',
      'Priority async video form feedback & load adjustments',
    ],
  },
  {
    id: 'virtual-1on1',
    code: 'Tier 03',
    name: '1-on-1 Virtual',
    tag: 'Limited Live Spots',
    summary: 'Everything in Hybrid Coaching, plus scheduled live remote coaching sessions.',
    standardPrice: 399,
    foundingPrice: 299,
    features: [
      'Everything in Hybrid Coaching & NASM Edge programming',
      'Scheduled live remote 1-on-1 coaching sessions',
      'Real-time movement screening & live form cueing',
      'Bespoke return-to-lifting & travel periodization',
    ],
  },
] as const

const TIER_PRICE_MAP: Record<TierName, { standard: number; founding: number }> = {
  'App Programming': { standard: 129, founding: 99 },
  'Hybrid Coaching': { standard: 199, founding: 149 },
  '1-on-1 Virtual': { standard: 399, founding: 299 },
}

const PUBLIC_PARQ_ESIGN_URL = (() => {
  const raw = process.env.NEXT_PUBLIC_PARQ_ESIGN_URL?.trim()
  if (!raw) return null
  try {
    const parsed = new URL(raw)
    return parsed.protocol === 'https:' ? parsed.toString() : null
  } catch {
    return null
  }
})()

export default function ForgeLaunchPage() {
  const [rateMode, setRateMode] = useState<RateMode>('founding')

  // Minimalist Intake Form State
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [goal, setGoal] = useState('Strength & Muscle')
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('Beginner')
  const [availability, setAvailability] = useState('')
  const [equipment, setEquipment] = useState('Commercial Gym')
  const [tier, setTier] = useState<TierName>('Hybrid Coaching')
  const [injuries, setInjuries] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [confirmedSummary, setConfirmedSummary] = useState<string | null>(null)
  const [emailedToCoach, setEmailedToCoach] = useState(false)
  const [parqUrl, setParqUrl] = useState<string | null>(PUBLIC_PARQ_ESIGN_URL)
  const [clientParqEmailed, setClientParqEmailed] = useState(false)
  const [copiedSummary, setCopiedSummary] = useState(false)

  const nameId = useId()
  const emailId = useId()
  const goalId = useId()
  const availabilityId = useId()
  const equipmentId = useId()
  const tierId = useId()
  const injuriesId = useId()

  const isFounding = rateMode === 'founding'

  const handleSelectTier = (selectedTier: TierName) => {
    setTier(selectedTier)
    setConfirmedSummary(null)
    setErrorMessage(null)
    const section = document.getElementById('intake')
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => {
      document.getElementById(nameId)?.focus()
    }, 320)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)

    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanAvailability = availability.trim()
    const cleanInjuries = injuries.trim() || 'None reported'

    if (cleanName.length < 2) {
      setErrorMessage('Please enter your full name.')
      document.getElementById(nameId)?.focus()
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email address for your NASM Edge invite.')
      document.getElementById(emailId)?.focus()
      return
    }

    if (cleanAvailability.length < 2) {
      setErrorMessage('Please share how many days and minutes per week you have available.')
      document.getElementById(availabilityId)?.focus()
      return
    }

    const activePrice = TIER_PRICE_MAP[tier][rateMode]
    const rateLabel = isFounding
      ? `Founding January Rate ($${activePrice}/mo — locked 6 months)`
      : `Standard Rate ($${activePrice}/mo)`

    const fallbackSummary = [
      'FORGE ATHLETIC — CLIENT INTAKE SUMMARY',
      '======================================',
      `Name: ${cleanName}`,
      `NASM Edge Invite Email: ${cleanEmail}`,
      `Tier Choice: ${tier} — ${rateLabel}`,
      `Primary Goal: ${goal}`,
      `Experience Level: ${experienceLevel}`,
      `Weekly Availability: ${cleanAvailability}`,
      `Equipment Access: ${equipment}`,
      `Injuries / Limits: ${cleanInjuries}`,
      'Billing Rule: Nothing bills until NASM Edge profile is linked.',
    ].join('\n')

    setSubmitting(true)
    try {
      const res = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          goal,
          experienceLevel,
          availability: cleanAvailability,
          equipment,
          tier,
          rateMode,
          injuries: cleanInjuries,
          honeypot,
        }),
      })
      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean
        emailed?: boolean
        clientEmailed?: boolean
        parqUrl?: string | null
        summary?: string
        error?: string
      } | null

      if (!res.ok) {
        setErrorMessage(payload?.error || 'Unable to submit intake right now. Please try again.')
        return
      }

      setConfirmedSummary(payload?.summary || fallbackSummary)
      setEmailedToCoach(Boolean(payload?.emailed))
      setClientParqEmailed(Boolean(payload?.clientEmailed))
      setParqUrl(payload?.parqUrl ?? PUBLIC_PARQ_ESIGN_URL)
    } catch {
      // Offline / network fallback still shows validated summary with mailto + copy
      setConfirmedSummary(fallbackSummary)
      setEmailedToCoach(false)
      setClientParqEmailed(false)
      setParqUrl(PUBLIC_PARQ_ESIGN_URL)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCopySummary = async () => {
    if (!confirmedSummary) return
    try {
      await navigator.clipboard.writeText(confirmedSummary)
      setCopiedSummary(true)
      setTimeout(() => setCopiedSummary(false), 2200)
    } catch {
      // Clipboard restricted
    }
  }

  const mailtoHref = confirmedSummary
    ? `mailto:scott@forge-athletic.app?subject=${encodeURIComponent(
        `Forge Athletic January Intake — ${name.trim()} (${tier})`
      )}&body=${encodeURIComponent(confirmedSummary)}`
    : 'mailto:scott@forge-athletic.app'

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 antialiased selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0f172a]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a href="#top" className="group flex items-center gap-3 no-underline">
            {/* CUSTOM LOGO SLOT: swap src below or replace with your custom inline SVG */}
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-amber-500/40 bg-[#1e293b]">
              <Image
                src="/images/brand/forge-crest-mark.png"
                alt="Forge Athletic mark"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div className="leading-none">
              <span className="block text-base font-extrabold tracking-[0.16em] text-white sm:text-lg">
                FORGE ATHLETIC
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-wide text-slate-400">
                Remote Strength &amp; Conditioning
              </span>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#tiers" className="text-slate-300 no-underline transition hover:text-amber-400">
              Coaching Tiers
            </a>
            <a href="#onboarding" className="text-slate-300 no-underline transition hover:text-amber-400">
              How It Works
            </a>
            <a href="#intake" className="text-slate-300 no-underline transition hover:text-amber-400">
              Apply
            </a>
          </nav>

          <a
            href="#intake"
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 no-underline shadow-sm shadow-amber-500/20 transition hover:bg-amber-400"
          >
            Claim Founding Spot
          </a>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden border-b border-slate-800/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24 sm:pb-20">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-[#1e293b]/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span>Founding January Cohort &middot; Limited Roster</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Remote strength and conditioning built around your calendar.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Years of 1-on-1 coaching, delivered through <strong className="font-semibold text-white">NASM Edge</strong>{' '}
              with weekly adjustments—not a recycled PDF. Founding spots open January.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="#intake"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 no-underline shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 sm:w-auto"
              >
                Request January Founding Spot &rarr;
              </a>
              <a
                href="#tiers"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-slate-700 bg-[#1e293b] px-6 py-3 text-sm font-semibold text-slate-200 no-underline transition hover:border-slate-500 hover:text-white sm:w-auto"
              >
                Compare Coaching Tiers
              </a>
            </div>

            <p className="mt-5 text-xs text-slate-400">
              No payment due today &middot; Nothing bills until your NASM Edge profile is linked.
            </p>
          </div>
        </section>

        {/* Trust & Integration Bar */}
        <section aria-label="Credentials and Platform Trust Bar" className="border-b border-slate-800 bg-[#1e293b]/60">
          <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
            <div className="flex flex-col items-center justify-center gap-3 text-center text-xs font-semibold text-slate-200 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                  ✓
                </span>
                <span>NASM-Certified Coach</span>
              </div>

              <span className="hidden text-slate-600 sm:inline" aria-hidden="true">
                &bull;
              </span>

              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                  ✓
                </span>
                <span>Insured (general, professional &amp; cyber liability)</span>
              </div>

              <span className="hidden text-slate-600 sm:inline" aria-hidden="true">
                &bull;
              </span>

              <div className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
                  ✓
                </span>
                <span>Delivered in NASM Edge</span>
              </div>
            </div>
          </div>
        </section>

        {/* NASM Edge + Standards Overview */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-[#1e293b]/70 p-6">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400">NASM Edge Delivery</div>
              <h2 className="mt-2 text-lg font-bold text-white">One clean app for every workout</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Your calendar, exercise demos, load tracking, and coach messaging all live inside the official NASM Edge app—no messy spreadsheets or generic templates.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#1e293b]/70 p-6">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400">Weekly Coaching Loop</div>
              <h2 className="mt-2 text-lg font-bold text-white">Adjusted to your real week</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Travel week, tight 30-minute window, or a cranky shoulder? Your programming adapts weekly around your actual equipment, recovery, and schedule.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#1e293b]/70 p-6">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400">Protection &amp; Privacy</div>
              <h2 className="mt-2 text-lg font-bold text-white">Insured, including cyber liability</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Operated by Forge Athletic Performance, LLC with active general, professional, and cyber liability coverage so your coaching and client data stay protected.
              </p>
            </div>
          </div>
        </section>

        {/* Coaching Tiers */}
        <section id="tiers" className="scroll-mt-20 border-t border-slate-800/80 bg-[#0b1222]/60 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">Coaching Tiers</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Simple tiers. Real weekly adjustments.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Lock in our Founding January Rate for 6 full months when you reserve a January spot.
              </p>

              {/* Interactive Rate Toggle */}
              <div
                className="mt-7 inline-flex items-center rounded-xl border border-slate-700 bg-[#1e293b] p-1"
                role="group"
                aria-label="Pricing rate toggle"
              >
                <button
                  type="button"
                  aria-pressed={isFounding}
                  onClick={() => setRateMode('founding')}
                  className={`rounded-lg px-4 py-2 text-xs transition sm:text-sm ${
                    isFounding
                      ? 'bg-amber-500 font-bold text-slate-950'
                      : 'font-semibold text-slate-300 hover:text-white'
                  }`}
                >
                  Founding January Rate
                  <span className="ml-1.5 hidden rounded bg-slate-950/15 px-1.5 py-0.5 text-[11px] font-extrabold sm:inline">
                    6-Mo Lock
                  </span>
                </button>
                <button
                  type="button"
                  aria-pressed={!isFounding}
                  onClick={() => setRateMode('standard')}
                  className={`rounded-lg px-4 py-2 text-xs transition sm:text-sm ${
                    !isFounding
                      ? 'bg-amber-500 font-bold text-slate-950'
                      : 'font-semibold text-slate-300 hover:text-white'
                  }`}
                >
                  Standard Rate
                </button>
              </div>

              <p className="mt-2.5 text-xs font-medium text-amber-300">
                {isFounding
                  ? 'Founding January Rate is locked for your first 6 months of continuous coaching.'
                  : 'Standard monthly coaching rates · Month-to-month, no long-term lock-in.'}
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {COACHING_TIERS.map(item => {
                const activePrice = isFounding ? item.foundingPrice : item.standardPrice
                return (
                  <article
                    key={item.id}
                    className={`flex flex-col rounded-2xl p-6 sm:p-7 ${
                      item.featured
                        ? 'border-2 border-amber-500/80 bg-[#1e293b] shadow-xl shadow-black/40'
                        : 'border border-slate-800 bg-[#1e293b]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-widest ${
                          item.featured ? 'text-amber-400' : 'text-slate-400'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          item.featured
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'border border-slate-700 bg-slate-900/70 text-slate-300'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-extrabold text-white">{item.name}</h3>
                    <p className="mt-2 text-sm text-slate-300">{item.summary}</p>

                    <div className="mt-6 flex items-baseline gap-2 border-b border-slate-700/80 pb-6">
                      <span className="text-4xl font-extrabold tracking-tight tabular-nums text-white">
                        ${activePrice}
                      </span>
                      <span className="text-sm font-medium text-slate-400">/ month</span>
                      {isFounding && (
                        <span className="ml-auto text-xs font-medium text-slate-400 line-through">
                          Standard ${item.standardPrice}/mo
                        </span>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-slate-200">
                      {item.features.map(feat => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span className="mt-0.5 text-amber-400">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => handleSelectTier(item.name)}
                      className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                        item.featured
                          ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 hover:bg-amber-400'
                          : 'border border-slate-600 bg-slate-900/80 text-white hover:border-amber-400 hover:text-amber-300'
                      }`}
                    >
                      Select {item.name}
                    </button>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* 3-Step Onboarding Sequence */}
        <section id="onboarding" className="scroll-mt-20 border-t border-slate-800/80 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">Onboarding Sequence</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Zero guesswork from invite to Week 1.
              </h2>
              <p className="mt-3 text-sm text-slate-300 sm:text-base">
                Nothing bills until your NASM Edge profile is linked and your Week 1 plan is confirmed.
              </p>
            </div>

            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              <li className="rounded-2xl border border-slate-800 bg-[#1e293b]/70 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 font-mono text-sm font-extrabold text-amber-400">
                    01
                  </span>
                  <h3 className="text-lg font-bold text-white">Send short form</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Tell me your goals, weekly days and minutes available, equipment on hand, and any joint limits. Takes two minutes.
                </p>
              </li>

              <li className="rounded-2xl border border-slate-800 bg-[#1e293b]/70 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 font-mono text-sm font-extrabold text-amber-400">
                    02
                  </span>
                  <h3 className="text-lg font-bold text-white">Accept Edge invite</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  I review your intake and send your private NASM Edge invitation so you can download the app and complete your baseline setup.
                </p>
              </li>

              <li className="rounded-2xl border border-amber-500/35 bg-[#1e293b]/90 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 font-mono text-sm font-extrabold text-slate-950">
                    03
                  </span>
                  <h3 className="text-lg font-bold text-white">Confirm billing &amp; Week 1</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Once your Edge profile is linked, we confirm your rate and unlock Week 1.{' '}
                  <strong className="text-amber-300">Nothing bills until Edge profile is linked.</strong>
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Minimalist Intake Form */}
        <section id="intake" className="scroll-mt-20 border-t border-slate-800/80 bg-[#0b1222]/70 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="rounded-2xl border border-slate-700/80 bg-[#1e293b] p-6 shadow-2xl shadow-black/40 sm:p-9">
              <div className="border-b border-slate-700/80 pb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">January Founding Intake</p>
                <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                  Request your NASM Edge invite
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  No card required today. Submit your details below to lock in your spot and generate your onboarding summary.
                </p>
              </div>

              {!confirmedSummary ? (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <input
                    type="text"
                    name="company_website_url"
                    value={honeypot}
                    onChange={e => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor={nameId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Full Name *
                      </label>
                      <input
                        id={nameId}
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="min-h-[46px] w-full rounded-xl border border-slate-700 bg-[#0f172a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label htmlFor={emailId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Email for NASM Edge Invite *
                      </label>
                      <input
                        id={emailId}
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="min-h-[46px] w-full rounded-xl border border-slate-700 bg-[#0f172a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor={goalId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Primary Goal *
                      </label>
                      <select
                        id={goalId}
                        value={goal}
                        onChange={e => setGoal(e.target.value)}
                        className="min-h-[46px] w-full rounded-xl border border-slate-700 bg-[#0f172a] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      >
                        <option value="Strength & Muscle">Strength &amp; Lean Muscle</option>
                        <option value="Fat Loss & Conditioning">Fat Loss &amp; Conditioning</option>
                        <option value="Joint-Friendly Longevity">Joint-Friendly Strength &amp; Mobility</option>
                        <option value="Athletic Performance">Athletic Conditioning &amp; Stamina</option>
                        <option value="Consistent Routine">Rebuild a Consistent Routine</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor={availabilityId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Weekly Days / Minutes Available *
                      </label>
                      <input
                        id={availabilityId}
                        type="text"
                        required
                        value={availability}
                        onChange={e => setAvailability(e.target.value)}
                        placeholder="e.g., 3–4 days/week · 45 min/session"
                        className="min-h-[46px] w-full rounded-xl border border-slate-700 bg-[#0f172a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <fieldset className="space-y-2.5">
                    <legend className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Training Experience Level *
                    </legend>
                    <p className="text-xs leading-relaxed text-slate-400">
                      Pick the option that best matches your current training background—not what you did years ago—so your Week 1 NASM Edge plan starts at the right volume and pace.
                    </p>
                    <div className="grid gap-3 pt-1 sm:grid-cols-3">
                      {EXPERIENCE_LEVELS.map(option => {
                        const isSelected = experienceLevel === option.value
                        return (
                          <label
                            key={option.value}
                            className={`flex cursor-pointer flex-col rounded-xl border p-3.5 transition ${
                              isSelected
                                ? 'border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/60'
                                : 'border-slate-700 bg-[#0f172a] hover:border-slate-500'
                            }`}
                          >
                            <input
                              type="radio"
                              name="experienceLevel"
                              value={option.value}
                              checked={isSelected}
                              onChange={() => setExperienceLevel(option.value)}
                              className="sr-only"
                            />
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`text-sm font-bold ${
                                  isSelected ? 'text-amber-300' : 'text-white'
                                }`}
                              >
                                {option.value}
                              </span>
                              <span
                                aria-hidden="true"
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                                  isSelected
                                    ? 'border-amber-400 bg-amber-500'
                                    : 'border-slate-600 bg-slate-900'
                                }`}
                              >
                                {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-slate-950" />}
                              </span>
                            </div>
                            <span className="mt-1 text-[11px] font-semibold text-amber-400/90">
                              {option.timeline}
                            </span>
                            <span className="mt-2 text-xs leading-relaxed text-slate-300">
                              {option.description}
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor={equipmentId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Equipment Access *
                      </label>
                      <select
                        id={equipmentId}
                        value={equipment}
                        onChange={e => setEquipment(e.target.value)}
                        className="min-h-[46px] w-full rounded-xl border border-slate-700 bg-[#0f172a] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      >
                        <option value="Commercial Gym">Full Commercial Gym</option>
                        <option value="Home Dumbbells & Bench">Home Dumbbells / Bands / Bench</option>
                        <option value="Garage Barbell Setup">Garage Gym (Barbell + Rack)</option>
                        <option value="Apartment / Hotel Gym">Apartment or Hotel Gym</option>
                        <option value="Bodyweight Only">Bodyweight / Minimal Gear</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor={tierId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Tier Choice *
                      </label>
                      <select
                        id={tierId}
                        value={tier}
                        onChange={e => setTier(e.target.value as TierName)}
                        className="min-h-[46px] w-full rounded-xl border border-slate-700 bg-[#0f172a] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      >
                        <option value="App Programming">App Programming</option>
                        <option value="Hybrid Coaching">Hybrid Coaching (Most Popular)</option>
                        <option value="1-on-1 Virtual">1-on-1 Virtual</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor={injuriesId} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Injuries, Joint Sensitivities, or Limits
                    </label>
                    <textarea
                      id={injuriesId}
                      rows={3}
                      value={injuries}
                      onChange={e => setInjuries(e.target.value)}
                      placeholder="Share any past injuries, tender joints, or movement restrictions (or type 'None')."
                      className="w-full rounded-xl border border-slate-700 bg-[#0f172a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="flex flex-col items-stretch justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-400">
                      Active rate:{' '}
                      <strong className="text-amber-300">
                        {isFounding ? 'Founding January Rate (6-Month Lock)' : 'Standard Monthly Rate'}
                      </strong>
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 disabled:cursor-wait disabled:opacity-70"
                    >
                      {submitting ? 'Submitting Intake…' : 'Submit Intake & Request Edge Invite →'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-6 space-y-5" aria-live="polite">
                  <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                      <span>✓</span>
                      <span>
                        {emailedToCoach
                          ? 'Intake Received — Watch Your Inbox for Your NASM Edge Invite'
                          : 'Intake Ready — Next Step: Accept Your NASM Edge Invite'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                      {emailedToCoach
                        ? 'Your onboarding details have been delivered to Coach Gordon. Copy your summary below for your records. Nothing bills until your NASM Edge profile is linked.'
                        : 'Your onboarding details are validated below. Copy your summary or tap Send via Email so Coach Gordon can issue your NASM Edge invite. Nothing bills until your Edge profile is linked.'}
                    </p>
                  </div>

                  {parqUrl && (
                    <div className="rounded-xl border-2 border-amber-500/70 bg-amber-500/10 p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300">
                        Required Before Week 1 &middot; Takes 2 Minutes
                      </p>
                      <h3 className="mt-1.5 text-lg font-extrabold text-white">
                        Step 2: Sign Your PAR-Q+ &amp; Remote Coaching Waiver
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                        Complete your health readiness screen and remote coaching waiver now so Coach Gordon can unlock your Week 1 NASM Edge workouts right away.
                        {clientParqEmailed && ' We also sent this link to your inbox.'}
                      </p>
                      <a
                        href={parqUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 no-underline shadow-md shadow-amber-500/20 transition hover:bg-amber-400"
                      >
                        Complete 2-Min PAR-Q+ &amp; Waiver &rarr;
                      </a>
                    </div>
                  )}

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Copyable Intake Summary
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-300 transition hover:bg-amber-500/25"
                      >
                        {copiedSummary ? '✓ Copied!' : 'Copy Summary'}
                      </button>
                    </div>
                    <pre className="overflow-x-auto rounded-xl border border-slate-700 bg-[#0f172a] p-4 font-mono text-xs leading-relaxed text-slate-200">
                      {confirmedSummary}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 no-underline transition hover:bg-amber-400"
                    >
                      Send Summary via Email &rarr;
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedSummary(null)
                        setErrorMessage(null)
                      }}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
                    >
                      Edit / Submit Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Compact Footer */}
      <footer className="border-t border-slate-800 bg-[#0a0f1d]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-xs text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="font-bold tracking-wider text-slate-200">
              FORGE ATHLETIC &middot; Operated by Forge Athletic Performance, LLC
            </div>
            <p className="max-w-2xl leading-relaxed text-slate-400">
              <strong className="text-slate-300">Insurance &amp; Scope Disclosure:</strong> Forge Athletic Performance, LLC maintains active general liability, professional liability, and cyber liability insurance coverage. Coaching services provide NASM-certified personal training and conditioning guidance—not medical care, diagnosis, or physical therapy. NASM&reg; and NASM Edge are registered trademarks of the National Academy of Sports Medicine.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4 text-slate-400">
            <Link href="/privacy" className="text-slate-400 no-underline hover:text-amber-300">
              Privacy
            </Link>
            <Link href="/terms" className="text-slate-400 no-underline hover:text-amber-300">
              Terms
            </Link>
            <Link href="/health-privacy" className="text-slate-400 no-underline hover:text-amber-300">
              Health Privacy
            </Link>
            <Link href="/accessibility" className="text-slate-400 no-underline hover:text-amber-300">
              Accessibility
            </Link>
            <span className="text-slate-500">&copy; {new Date().getFullYear()} Forge Athletic Performance, LLC</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
