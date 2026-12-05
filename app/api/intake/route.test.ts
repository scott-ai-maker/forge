import fs from 'node:fs'
import path from 'node:path'
import { NextRequest } from 'next/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { resetRateLimiterForTests } from '@/src/lib/security/rateLimiter'
import { POST } from './route'
import { proxy } from '@/proxy'

describe('Forge Athletic Lean Single-Page Launch Kit & /api/intake', () => {
  beforeEach(() => {
    vi.unstubAllEnvs()
    delete process.env.RESEND_API_KEY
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
    expect(json.summary).toContain('Hybrid Coaching — Founding January Rate ($149/mo — locked 6 months)')
    expect(json.summary).toContain('Nothing bills until NASM Edge profile is linked.')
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
    expect(html).toContain('Forge Athletic Performance, LLC')

    expect(ops).toContain('25–30')
    expect(ops).toContain('20+')
    expect(ops).toContain('Template 1')
    expect(ops).toContain('Template 2')
    expect(ops).toContain('Template 3')
    expect(ops).toContain('Stripe')
    expect(ops).toContain('NASM Edge')
  })

  it('routes single-page traffic cleanly in proxy.ts while preserving legal pages and /api/intake', async () => {
    const homeRes = await proxy(new NextRequest('http://localhost:3000/'))
    expect(homeRes.headers.get('location')).toBeNull()

    const privacyRes = await proxy(new NextRequest('http://localhost:3000/privacy'))
    expect(privacyRes.headers.get('location')).toBeNull()

    const oldPackagesRes = await proxy(new NextRequest('http://localhost:3000/packages'))
    expect(oldPackagesRes.status).toBe(307)
    expect(oldPackagesRes.headers.get('location')).toBe('http://localhost:3000/')

    const oldApiRes = await proxy(new NextRequest('http://localhost:3000/api/waitlist'))
    expect(oldApiRes.status).toBe(410)
  })
})
