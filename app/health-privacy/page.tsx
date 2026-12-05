import type { Metadata } from 'next'
import Link from 'next/link'
import ForgeLegalShell from '@/components/ForgeLegalShell'
import { LEGAL_DOCUMENTS } from '@/lib/legal-compliance'

export const metadata: Metadata = {
  title: 'Consumer Health Data Privacy Policy | Forge Athletic',
  description:
    'Standalone Consumer Health Data Privacy Policy pursuant to WA MHMDA, NV SB 370, and state consumer health privacy laws for Forge Athletic Performance, LLC.',
}

export default function ConsumerHealthPrivacyPage() {
  return (
    <ForgeLegalShell
      eyebrow="Standalone Health Data Disclosure"
      title="Consumer Health Data Privacy Policy"
      meta={`Effective & Last Updated: December 4, 2026 · Version ${LEGAL_DOCUMENTS.consumer_health_biometric_policy.version} · Forge Athletic Performance, LLC (MA ID #002010312)`}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          1. Purpose &amp; Statutory Scope
        </h2>
        <p>
          This standalone Consumer Health Data Privacy Policy supplements the Forge Athletic{' '}
          <Link href="/privacy" className="font-semibold text-amber-400 underline hover:text-amber-300">
            Privacy Policy
          </Link>{' '}
          and is published pursuant to the <strong>Washington My Health My Data Act (RCW 19.373)</strong>, <strong>Nevada Consumer Health Data Privacy Law (SB 370)</strong>, and comparable state consumer health privacy laws. <strong>Forge Athletic Performance, LLC</strong> is an independent remote personal training service—not a licensed healthcare provider or HIPAA-covered entity—and protects client fitness and readiness notes with strict minimum-necessary collection, TLS 1.3 / AES-256 partner encryption, and cyber liability insurance.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          2. Categories of Consumer Health Data Collected
        </h2>
        <p>
          We collect only the minimum fitness and orthopedic context you voluntarily provide to build safe, individualized workouts:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong className="text-white">Onboarding Injuries &amp; Limitations Notes:</strong> Brief joint, orthopedic, or movement limitations you optionally enter on our intake form so your coach can select safe exercises from Week 1.
          </li>
          <li>
            <strong className="text-white">NASM Edge Readiness &amp; Coaching Records:</strong> PAR-Q+ physical activity readiness responses, workout logs, optional form-check video clips, and check-in notes shared directly with Coach Gordon inside the <strong>NASM Edge</strong> app.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          3. Zero Sale, Zero Biometric Identification &amp; Zero Geofencing
        </h2>
        <div className="rounded-xl border border-amber-500/30 bg-[#1e293b]/80 p-5 text-sm text-slate-300">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-white">Zero Sale or Advertising Use:</strong> Forge Athletic never sells, leases, or shares consumer health data with data brokers, advertisers, or corporate employers.
            </li>
            <li>
              <strong className="text-white">No Facial Recognition or Biometric Identifiers:</strong> Forge Athletic does not run facial recognition, automated biometric identification, or AI physique modeling on client photos or videos.
            </li>
            <li>
              <strong className="text-white">Zero Geofencing:</strong> Forge Athletic never deploys geofencing around healthcare clinics, hospitals, or wellness facilities.
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          4. Bound Service Providers
        </h2>
        <p>
          Consumer health and training notes are handled solely by the vetted service providers required to deliver coaching: <strong>NASM Edge</strong> (programming, PAR-Q+, and coaching communication), <strong>Resend, Inc.</strong> (encrypted intake delivery to Coach Gordon), and <strong>Vercel Inc.</strong> (TLS 1.3 web hosting). Payment details are processed exclusively by <strong>Stripe, Inc.</strong> without health notes attached.
        </p>
      </section>

      <section className="border-t border-slate-800 pt-6">
        <h2 className="text-lg font-bold text-white">
          5. Your Consumer Health Rights &amp; Appeals
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          You have the right at any time to confirm whether we hold your consumer health data, access a copy, withdraw consent, or request permanent deletion by emailing{' '}
          <a href="mailto:scott@forge-athletic.app" className="font-semibold text-amber-400 underline hover:text-amber-300">
            scott@forge-athletic.app
          </a>
          . We respond free of charge within 30 days (and no later than 45 days). If you wish to appeal a decision on a privacy request, email{' '}
          <a href="mailto:scott@forge-athletic.app" className="font-semibold text-amber-400 underline hover:text-amber-300">
            scott@forge-athletic.app
          </a>{' '}
          with the subject line <code className="text-slate-200">Health Privacy Appeal</code>; you also retain the right to contact your State Attorney General.
        </p>
      </section>
    </ForgeLegalShell>
  )
}
