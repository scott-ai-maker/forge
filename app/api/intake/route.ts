import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { checkSlidingWindowRateLimit, resolveRequestSubjectKey } from '@/src/lib/security/rateLimiter'

const TIER_RATES = {
  'App Programming': { standard: 129, founding: 99 },
  'Hybrid Coaching': { standard: 199, founding: 149 },
  '1-on-1 Virtual': { standard: 399, founding: 299 },
} as const

const intakeSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address for your NASM Edge invite.').max(180),
  goal: z.string().trim().min(2, 'Please select a primary goal.').max(120),
  experienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).default('Beginner'),
  availability: z.string().trim().min(2, 'Please share your weekly days and minutes available.').max(180),
  equipment: z.string().trim().min(2, 'Please select your equipment access.').max(120),
  tier: z.enum(['App Programming', 'Hybrid Coaching', '1-on-1 Virtual']),
  rateMode: z.enum(['founding', 'standard']).default('founding'),
  injuries: z.string().trim().max(1000).optional().default(''),
  honeypot: z.string().max(120).optional().default(''),
})

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: NextRequest) {
  const rateCheck = checkSlidingWindowRateLimit({
    namespace: 'forge_single_page_intake',
    subjectKey: resolveRequestSubjectKey(req, 'anonymous'),
    maxRequests: 10,
    windowMs: 15 * 60 * 1000,
  })

  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSeconds) } }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }

  const parsed = intakeSchema.safeParse(body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || 'Please check your intake fields and try again.'
    return NextResponse.json({ error: firstIssue }, { status: 400 })
  }

  const data = parsed.data

  // Quietly succeed on honeypot trigger without emailing
  if (data.honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true, emailed: false, summary: '' })
  }

  const price = TIER_RATES[data.tier][data.rateMode]
  const rateLabel =
    data.rateMode === 'founding'
      ? `Founding January Rate ($${price}/mo — locked 6 months)`
      : `Standard Rate ($${price}/mo)`
  const injuriesText = data.injuries.trim() || 'None reported'

  const summary = [
    'FORGE ATHLETIC — CLIENT INTAKE SUMMARY',
    '======================================',
    `Name: ${data.name}`,
    `NASM Edge Invite Email: ${data.email}`,
    `Tier Choice: ${data.tier} — ${rateLabel}`,
    `Primary Goal: ${data.goal}`,
    `Experience Level: ${data.experienceLevel}`,
    `Weekly Availability: ${data.availability}`,
    `Equipment Access: ${data.equipment}`,
    `Injuries / Limits: ${injuriesText}`,
    'Billing Rule: Nothing bills until NASM Edge profile is linked.',
  ].join('\n')

  let emailed = false
  const resendApiKey = process.env.RESEND_API_KEY?.trim()
  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey)
      const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'Forge Athletic <coach@forge-athletic.app>'
      const toEmail = process.env.COACH_NOTIFICATION_EMAIL?.trim() || 'scott@forge-athletic.app'

      await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: data.email,
        subject: `[Forge Athletic] New NASM Edge Intake — ${data.name} (${data.tier})`,
        text: summary,
        html: `
          <div style="font-family: Inter, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; padding: 24px; border-radius: 12px;">
            <h2 style="margin: 0 0 12px; color: #f59e0b; letter-spacing: 0.08em;">FORGE ATHLETIC — NEW CLIENT INTAKE</h2>
            <p style="margin: 0 0 16px; color: #cbd5e1; font-size: 14px;">Ready for NASM Edge invitation. Nothing bills until their Edge profile is linked.</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #94a3b8;"><strong>Name:</strong></td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(data.name)}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8;"><strong>NASM Edge Email:</strong></td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(data.email)}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8;"><strong>Tier &amp; Rate:</strong></td><td style="padding: 6px 0; color: #fbbf24;">${escapeHtml(data.tier)} — ${escapeHtml(rateLabel)}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8;"><strong>Primary Goal:</strong></td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(data.goal)}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8;"><strong>Experience Level:</strong></td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(data.experienceLevel)}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8;"><strong>Availability:</strong></td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(data.availability)}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8;"><strong>Equipment:</strong></td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(data.equipment)}</td></tr>
              <tr><td style="padding: 6px 0; color: #94a3b8; vertical-align: top;"><strong>Injuries / Limits:</strong></td><td style="padding: 6px 0; color: #ffffff;">${escapeHtml(injuriesText)}</td></tr>
            </table>
          </div>
        `,
      })
      emailed = true
    } catch (err) {
      console.warn('[api/intake] Resend dispatch failed (summary still returned):', err)
    }
  }

  return NextResponse.json({
    ok: true,
    emailed,
    summary,
  })
}
