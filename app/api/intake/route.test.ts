import fs from 'node:fs'
import path from 'node:path'
import { NextRequest } from 'next/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { resetRateLimiterForTests } from '@/src/lib/security/rateLimiter'
import { resolveNasmEdgeRecommendation } from '@/lib/nasm-edge-mapping'
import { GET as getMeetRedirect } from '@/app/meet/route'
import { POST } from './route'
import { proxy } from '@/proxy'

describe('Forge Athletic Lean Single-Page Launch Kit & /api/intake', () => {
  beforeEach(() => {
    vi.unstubAllEnvs()
    delete process.env.RESEND_API_KEY
    delete process.env.NEXT_PUBLIC_PARQ_ESIGN_URL
    delete process.env.COACH_GOOGLE_MEET_URL
    resetRateLimiterForTests()
  })

  it('rejects invalid intake payloads with 400', async () => {
    const req = new NextRequest('http://localhost:3000/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'A',
        email: 'not-an-email',
        goal: 'Strength & Muscle',
        availability: '3 days / 45 min',
        equipment: 'Commercial Gym',
        tier: 'Hybrid Coaching',
        rateMode: 'founding',
      }),
    })

    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('validates complete intake and returns copyable NASM Edge onboarding summary', async () => {
    const req = new NextRequest('http://localhost:3000/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jordan Taylor',
        email: 'jordan@example.com',
        goal: 'Strength & Muscle',
        experienceLevel: 'Intermediate',
        availability: '4 days/week · 45 min',
        equipment: 'Home Dumbbells & Bench',
        tier: 'Hybrid Coaching',
        rateMode: 'founding',
        injuries: 'Mild right shoulder impingement on overhead press',
      }),
    })

    const res = await POST(req)
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.ok).toBe(true)
    expect(json.summary).toContain('Jordan Taylor')
    expect(json.summary).toContain('jordan@example.com')
    expect(json.summary).toContain('Experience Level: Intermediate')
    expect(json.summary).toContain('Hybrid Coaching — Founding January Rate ($149/mo — locked 6 months)')
    expect(json.summary).toContain('Nothing bills until NASM Edge profile is linked.')
    // Internal coach Edge Quick-Match stays in coach email only, not client summary
    expect(json.summary).not.toContain('COACH NASM EDGE QUICK-MATCH')
  })

  it('maps all 75 intake combinations to exact NASM Edge templates and flags the 18 live programs', () => {
    const goals = [
      'Strength & Muscle',
      'Fat Loss & Conditioning',
      'Joint-Friendly Longevity',
      'Athletic Performance',
      'Consistent Routine',
    ]
    const levels = ['Beginner', 'Intermediate', 'Advanced']
    const equipments = [
      'Commercial Gym',
      'Home Dumbbells & Bench',
      'Garage Barbell Setup',
      'Apartment / Hotel Gym',
      'Bodyweight Only',
    ]

    let liveCount = 0
    for (const goal of goals) {
      for (const experienceLevel of levels) {
        for (const equipment of equipments) {
          const match = resolveNasmEdgeRecommendation({ goal, experienceLevel, equipment })
          expect(match).not.toBeNull()
          expect(match?.targetProgramName).toMatch(/^FA \| [A-Z]{3} \| (BEG|INT|ADV) \| (COMM|HOME|GRG|APT|BW) \| /)
          expect(match?.recommendedBaseProgram).toMatch(/^FA \| /)
          if (match?.isLiveInEdge) liveCount += 1
        }
      }
    }

    expect(liveCount).toBe(18)

    const directHit = resolveNasmEdgeRecommendation({
      goal: 'Strength & Muscle',
      experienceLevel: 'Intermediate',
      equipment: 'Home Dumbbells & Bench',
      injuries: 'None reported',
    })
    expect(directHit?.isLiveInEdge).toBe(true)
    expect(directHit?.targetProgramName).toBe('FA | STR | INT | HOME | 4d (OPT P2-3)')
    expect(directHit?.edgeCategory).toBe('Muscle Gain')
    expect(directHit?.hasInjuryFlag).toBe(false)

    const swapMatch = resolveNasmEdgeRecommendation({
      goal: 'Strength & Muscle',
      experienceLevel: 'Intermediate',
      equipment: 'Apartment / Hotel Gym',
      injuries: 'Mild right shoulder impingement',
    })
    expect(swapMatch?.isLiveInEdge).toBe(false)
    expect(swapMatch?.targetProgramName).toBe('FA | STR | INT | APT | 4d (OPT P2-3)')
    expect(swapMatch?.recommendedBaseProgram).toBe('FA | STR | INT | HOME | 4d (OPT P2-3)')
    expect(swapMatch?.hasInjuryFlag).toBe(true)
  })

  it('returns validated HTTPS NEXT_PUBLIC_PARQ_ESIGN_URL and rejects non-HTTPS URLs', async () => {
    process.env.NEXT_PUBLIC_PARQ_ESIGN_URL = 'https://www.jotform.com/sign/260001234567890/invite/abc123'
    const validReq = new NextRequest('http://localhost:3000/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jordan Taylor',
        email: 'jordan@example.com',
        goal: 'Strength & Muscle',
        experienceLevel: 'Beginner',
        availability: '3 days/week · 45 min',
        equipment: 'Commercial Gym',
        tier: 'Hybrid Coaching',
        rateMode: 'founding',
      }),
    })

    const validRes = await POST(validReq)
    expect(validRes.status).toBe(200)
    const validJson = await validRes.json()
    expect(validJson.parqUrl).toBe('https://www.jotform.com/sign/260001234567890/invite/abc123')

    process.env.NEXT_PUBLIC_PARQ_ESIGN_URL = 'javascript:alert(1)'
    const unsafeReq = new NextRequest('http://localhost:3000/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jordan Taylor',
        email: 'jordan@example.com',
        goal: 'Strength & Muscle',
        experienceLevel: 'Beginner',
        availability: '3 days/week · 45 min',
        equipment: 'Commercial Gym',
        tier: 'Hybrid Coaching',
        rateMode: 'founding',
      }),
    })

    const unsafeRes = await POST(unsafeReq)
    expect(unsafeRes.status).toBe(200)
    const unsafeJson = await unsafeRes.json()
    expect(unsafeJson.parqUrl).toBeNull()
  })

  it('rejects unsupported experience levels with 400', async () => {
    const req = new NextRequest('http://localhost:3000/api/intake', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Jordan Taylor',
        email: 'jordan@example.com',
        goal: 'Strength & Muscle',
        experienceLevel: 'Pro Athlete',
        availability: '4 days/week · 45 min',
        equipment: 'Commercial Gym',
        tier: 'Hybrid Coaching',
        rateMode: 'founding',
      }),
    })

    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('verifies standalone index.html and launch_ops.md contain all required launch kit elements', () => {
    const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8')
    const ops = fs.readFileSync(path.resolve(process.cwd(), 'launch_ops.md'), 'utf-8')

    expect(html).toContain('FORGE ATHLETIC')
    expect(html).toContain('Remote strength and conditioning built around your calendar.')
    expect(html).toContain('NASM Edge')
    expect(html).toContain('Insured (general, professional &amp; cyber liability)')
    expect(html).toContain('App Programming')
    expect(html).toContain('Hybrid Coaching')
    expect(html).toContain('1-on-1 Virtual')
    expect(html).toContain('Founding January Rate')
    expect(html).toContain('Standard Rate')
    expect(html).toContain('Nothing bills until Edge profile is linked')
    expect(html).toContain('Training Experience Level')
    expect(html).toContain('0–6 mo &middot; Foundation')
    expect(html).toContain('6–24 mo &middot; Progression')
    expect(html).toContain('2+ yrs &middot; Peak Output')
    expect(html).toContain('Forge Athletic Performance, LLC')

    expect(ops).toContain('25–30')
    expect(ops).toContain('20+')
    expect(ops).toContain('Template 1')
    expect(ops).toContain('Template 2')
    expect(ops).toContain('Template 3')
    expect(ops).toContain('Stripe')
    expect(ops).toContain('NASM Edge')
    expect(ops).toContain('E-Sign PAR-Q+')

    const parqKit = fs.readFileSync(
      path.resolve(process.cwd(), 'docs/client-onboarding-parq-waiver.md'),
      'utf-8'
    )
    expect(parqKit).toContain('PAR-Q+ General Health Screening')
    expect(parqKit).toContain('Forge Athletic Performance, LLC')
    expect(parqKit).toContain('eparmedx.com')
    expect(parqKit).toContain('Client Electronic Signature')
  })

  it('routes single-page traffic cleanly in proxy.ts while preserving legal pages and /api/intake', async () => {
    const homeRes = await proxy(new NextRequest('http://localhost:3000/'))
    expect(homeRes.headers.get('location')).toBeNull()

    const privacyRes = await proxy(new NextRequest('http://localhost:3000/privacy'))
    expect(privacyRes.headers.get('location')).toBeNull()

    const meetProxyRes = await proxy(new NextRequest('http://localhost:3000/meet'))
    expect(meetProxyRes.headers.get('location')).toBeNull()

    process.env.COACH_GOOGLE_MEET_URL = 'https://meet.google.com/hei-yadx-jfr'
    const meetOkRes = await getMeetRedirect(new NextRequest('http://localhost:3000/meet'))
    expect(meetOkRes.status).toBe(307)
    expect(meetOkRes.headers.get('location')).toBe('https://meet.google.com/hei-yadx-jfr')
    expect(meetOkRes.headers.get('x-robots-tag')).toBe('noindex, nofollow')

    process.env.COACH_GOOGLE_MEET_URL = 'https://evil.example.com/phish'
    const meetBlockedRes = await getMeetRedirect(new NextRequest('http://localhost:3000/meet'))
    expect(meetBlockedRes.status).toBe(307)
    expect(meetBlockedRes.headers.get('location')).toBe('http://localhost:3000/')

    const oldPackagesRes = await proxy(new NextRequest('http://localhost:3000/packages'))
    expect(oldPackagesRes.status).toBe(307)
    expect(oldPackagesRes.headers.get('location')).toBe('http://localhost:3000/')

    const oldApiRes = await proxy(new NextRequest('http://localhost:3000/api/waitlist'))
    expect(oldApiRes.status).toBe(410)
  })

  it('ensures all legal pages use ForgeLegalShell with zero links to retired multi-page routes', () => {
    const legalPages = [
      'app/privacy/page.tsx',
      'app/terms/page.tsx',
      'app/health-privacy/page.tsx',
      'app/accessibility/page.tsx',
    ]

    for (const relPath of legalPages) {
      const source = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf-8')
      expect(source).toContain('ForgeLegalShell')
      expect(source).toContain('Forge Athletic Performance, LLC')
      expect(source).not.toContain('SiteHeader')
      expect(source).not.toContain('SiteFooter')
      expect(source).not.toContain('MarketingLoginActions')
      expect(source).not.toContain("'/packages'")
      expect(source).not.toContain("'/apply'")
      expect(source).not.toContain('/sms-consent')
      expect(source).not.toContain('/health-connect-rationale')
    }

    const termsSource = fs.readFileSync(path.resolve(process.cwd(), 'app/terms/page.tsx'), 'utf-8')
    expect(termsSource).toContain('$99/mo')
    expect(termsSource).toContain('$149/mo')
    expect(termsSource).toContain('$299/mo')
    expect(termsSource).toContain('NASM Edge')
  })
})
