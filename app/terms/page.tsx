import type { Metadata } from 'next'
import Link from 'next/link'
import ForgeLegalShell from '@/components/ForgeLegalShell'
import { LEGAL_DOCUMENTS, MA_HEALTH_CLUB_STATUTORY_NOTICE } from '@/lib/legal-compliance'

export const metadata: Metadata = {
  title: 'Terms of Service | Forge Athletic',
  description:
    'Remote coaching terms, Founding January rate lock, NASM Edge onboarding, Massachusetts statutory rights, and liability disclosures for Forge Athletic Performance, LLC.',
}

const COACHING_TIERS = [
  {
    name: 'App Programming',
    founding: '$99/mo (Founding January Rate — locked 6 months)',
    standard: '$129/mo Standard',
    summary:
      'Weekly individualized strength and conditioning programming delivered inside NASM Edge with asynchronous form review notes and equipment/injury-aware adjustments.',
  },
  {
    name: 'Hybrid Coaching',
    founding: '$149/mo (Founding January Rate — locked 6 months)',
    standard: '$199/mo Standard',
    summary:
      'Everything in App Programming, plus one dedicated weekly check-in, progression review, and optional habit, step, or nutrition target setting.',
  },
  {
    name: '1-on-1 Virtual',
    founding: '$299/mo (Founding January Rate — locked 6 months)',
    standard: '$399/mo Standard',
    summary:
      'Everything in Hybrid Coaching, plus scheduled live remote 1-on-1 coaching sessions with real-time form cueing (limited spots).',
  },
] as const

export default function TermsOfServicePage() {
  return (
    <ForgeLegalShell
      eyebrow="Legal Terms & Coaching Agreement"
      title="Terms of Service"
      meta={`Effective & Last Updated: December 4, 2026 · Version ${LEGAL_DOCUMENTS.terms_of_service.version} · Forge Athletic Performance, LLC (MA ID #002010312)`}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          1. Acceptance of Terms &amp; Adult Eligibility (18+)
        </h2>
        <p>
          By submitting an onboarding request on <code className="text-slate-200">forge-athletic.app</code>, accepting a <strong>NASM Edge</strong> coaching invite, or enrolling in a recurring coaching plan provided by <strong>Forge Athletic Performance, LLC</strong> d/b/a <strong>Forge Athletic</strong> (&quot;Forge Athletic&quot;, &quot;we&quot;, &quot;us&quot;), you agree to these Terms of Service, our{' '}
          <Link href="/privacy" className="font-semibold text-amber-400 underline hover:text-amber-300">
            Privacy Policy
          </Link>
          , and our{' '}
          <Link href="/health-privacy" className="font-semibold text-amber-400 underline hover:text-amber-300">
            Consumer Health Data Privacy Policy
          </Link>
          .
        </p>
        <p>
          <strong>Strict Adult Eligibility:</strong> Forge Athletic is exclusively for adults aged <strong>18 and older</strong> (or the age of legal majority in your jurisdiction) with full legal capacity to enter into binding contracts and execute athletic liability releases.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          2. Coaching Tiers, NASM Edge Onboarding &amp; Founding January Rate Lock
        </h2>
        <p>
          <strong>Nothing Bills Until NASM Edge Is Linked:</strong> Submitting the short onboarding form on our homepage does not charge your card. Onboarding follows three transparent steps: (1) submit the short form, (2) accept your <strong>NASM Edge</strong> app invite and complete your baseline readiness profile/waiver, and (3) confirm your Stripe billing setup and Week 1 training calendar.
        </p>
        <div className="grid gap-4 pt-1">
          {COACHING_TIERS.map(tier => (
            <div
              key={tier.name}
              className="rounded-xl border border-slate-800 bg-[#1e293b]/70 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-white">{tier.name}</h3>
                <span className="text-xs font-semibold text-amber-300">
                  {tier.founding} &middot; {tier.standard}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-300">{tier.summary}</p>
            </div>
          ))}
        </div>
        <p>
          <strong>Founding January Rate Lock (6 Months):</strong> Clients who join under the Founding January Rate lock their discounted monthly rate for <strong>six (6) consecutive billing cycles</strong> while maintaining continuous active enrollment on their selected tier. Beginning in Month 7 (or upon switching tiers or cancelling and re-enrolling), standard monthly rates apply with advance notice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          3. Billing, Month-to-Month Cancellation &amp; Massachusetts Statutory Rights
        </h2>
        <p>
          All coaching tiers bill strictly <strong>month-to-month via Stripe</strong> with zero multi-month prepayment lock-in and <strong>zero cancellation fees</strong>. You may cancel recurring renewals at any time before your next billing date via your Stripe Customer Portal link or by emailing{' '}
          <a href="mailto:scott@forge-athletic.app" className="font-semibold text-amber-400 underline hover:text-amber-300">
            scott@forge-athletic.app
          </a>
          . Following cancellation, your subscription will not renew and coaching access continues through the end of your current paid billing period.
        </p>
        <div className="rounded-xl border border-amber-500/35 bg-[#1e293b]/80 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Massachusetts Statutory Right of Cancellation &amp; Disability Protection (M.G.L. c. 93, &sect;&sect; 78&ndash;88)
          </p>
          <p className="mt-2 text-sm text-slate-200">
            {MA_HEALTH_CLUB_STATUTORY_NOTICE} No coaching agreement exceeds twenty-four (24) months in duration, and nothing in these Terms waives any unwaivable consumer right under M.G.L. c. 93, &sect; 80 or M.G.L. c. 93A.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          4. Scope of Practice, Medical Disclaimer &amp; Remote Safety
        </h2>
        <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-5">
          <p className="font-bold text-rose-200">
            Remote Strength &amp; Conditioning Coaching &middot; Not Medical or Physical Therapy Treatment
          </p>
          <p className="mt-1.5 text-sm text-slate-200">
            Forge Athletic provides non-medical personal training, strength programming, and general fitness education for apparently healthy adults under NASM-Certified Personal Trainer (NASM-CPT&reg;) scope of practice. Forge Athletic is <strong>not</strong> a medical clinic, licensed physical therapy practice, or registered dietetics service. Nothing delivered through Forge Athletic or NASM Edge constitutes medical diagnosis, rehabilitation prescription, or Medical Nutrition Therapy (MNT).
          </p>
        </div>
        <p>
          <strong>Remote Safety Responsibility:</strong> Because remote coaching is not physically co-located, your coach cannot physically spot you. You are responsible for maintaining a safe, unobstructed training area, inspecting your equipment and safety pins before every lift, consulting a licensed physician before starting exercise if indicated by your PAR-Q+ screening, and stopping immediately to call 911 if you experience chest pain, dizziness, shortness of breath, or acute injury.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          5. Assumption of Risk, Release &amp; Limitation of Liability
        </h2>
        <div className="rounded-xl border-2 border-amber-500/50 bg-slate-900/90 p-5">
          <p className="text-sm font-bold text-amber-300">
            IMPORTANT LEGAL NOTICE &mdash; PLEASE READ CAREFULLY: THIS SECTION RELEASES FORGE ATHLETIC PERFORMANCE, LLC FROM LIABILITY FOR ORDINARY NEGLIGENCE TO THE MAXIMUM EXTENT PERMITTED BY LAW.
          </p>
          <p className="mt-2 text-sm text-slate-200">
            You voluntarily acknowledge that strength training, conditioning, unsupervised solo workouts, home or commercial gym equipment failure, and remote coaching sessions carry inherent risks—including musculoskeletal sprains, strains, fractures, cardiovascular events, permanent disability, or death. To the fullest extent permitted by Massachusetts law and applicable state law (expressly excluding gross negligence, reckless or intentional misconduct, or non-waivable statutory rights), you voluntarily assume all such risks and release Forge Athletic Performance, LLC, its managers, coaches, and agents from claims arising out of ordinary negligence in connection with your participation in remote training.
          </p>
        </div>
        <p>
          <strong>Insurance &amp; Aggregate Liability Cap:</strong> Forge Athletic Performance, LLC maintains active general, professional, and cyber liability coverage. To the maximum extent permitted by law, Forge Athletic Performance, LLC shall not be liable for indirect, incidental, consequential, or punitive damages, and aggregate cumulative liability for any claim shall not exceed the greater of (a) the total fees paid by you to Forge Athletic in the twelve (12) months preceding the claim or (b) one hundred U.S. dollars ($100.00).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          6. Intellectual Property &amp; Third-Party Trademarks
        </h2>
        <p>
          All Forge Athletic brand marks, customized training programs, written coaching cues, and site materials are the proprietary property of <strong>Forge Athletic Performance, LLC</strong> and are licensed strictly for your personal, non-commercial training use while enrolled.
        </p>
        <p className="text-sm text-slate-400">
          <strong>Trademark Non-Affiliation:</strong> NASM&reg;, NASM Edge&trade;, Certified Personal Trainer (CPT&reg;), and Optimum Performance Training (OPT&trade;) are trademarks of the National Academy of Sports Medicine (NASM) and/or Ascend Learning, LLC. Stripe&reg; is a trademark of Stripe, Inc. Forge Athletic Performance, LLC is an independent coaching business and is not affiliated with, sponsored by, or endorsed by NASM, Ascend Learning, LLC, or Stripe, Inc.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          7. Governing Law, Informal Resolution &amp; Arbitration
        </h2>
        <p>
          These Terms are governed by the laws of the Commonwealth of Massachusetts (and the Federal Arbitration Act as to arbitration), subject to any non-waivable consumer protection laws of your state of residence. Before initiating formal proceedings, both parties agree to attempt good-faith informal resolution for sixty (60) days following written notice sent to{' '}
          <a href="mailto:scott@forge-athletic.app" className="font-semibold text-amber-400 underline hover:text-amber-300">
            scott@forge-athletic.app
          </a>
          . Unresolved disputes (other than individual small-claims court actions) shall be resolved by individual binding arbitration administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules; you may opt out of arbitration within thirty (30) days of initial enrollment by emailing{' '}
          <a href="mailto:scott@forge-athletic.app" className="font-semibold text-amber-400 underline hover:text-amber-300">
            scott@forge-athletic.app
          </a>
          .
        </p>
      </section>

      <section className="border-t border-slate-800 pt-6">
        <h2 className="text-lg font-bold text-white">
          8. Legal Notices &amp; Contact Information
        </h2>
        <p className="mt-2 text-sm font-medium text-amber-300">
          Forge Athletic Performance, LLC<br />
          82 Wendell Ave., Ste 100, Pittsfield, MA 01201<br />
          Phone:{' '}
          <a href="tel:+14132426370" className="underline hover:text-amber-200">
            413-242-6370
          </a>
          <br />
          Email:{' '}
          <a href="mailto:scott@forge-athletic.app" className="underline hover:text-amber-200">
            scott@forge-athletic.app
          </a>
        </p>
      </section>
    </ForgeLegalShell>
  )
}
