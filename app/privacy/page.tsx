import type { Metadata } from 'next'
import Link from 'next/link'
import ForgeLegalShell from '@/components/ForgeLegalShell'
import { LEGAL_DOCUMENTS } from '@/lib/legal-compliance'

export const metadata: Metadata = {
  title: 'Privacy Policy | Forge Athletic',
  description:
    'How Forge Athletic Performance, LLC protects your onboarding intake, NASM Edge coaching profile, and billing information with zero third-party ad tracking.',
}

const SUBPROCESSORS = [
  {
    vendor: 'NASM Edge (National Academy of Sports Medicine / Ascend Learning, LLC)',
    purpose:
      'Client training delivery platform for customized workout calendars, exercise video demonstrations, workout logging, PAR-Q+ screening, async form review clips, and coach messaging.',
    dataScope:
      'Client profile email, workout logs, training readiness/PAR-Q+ responses, exercise clips, and coaching messages managed within your linked NASM Edge account.',
  },
  {
    vendor: 'Stripe, Inc.',
    purpose:
      'PCI-DSS Level 1 recurring subscription billing, customer billing portal, invoicing, and applicable sales tax handling (activated only after your NASM Edge profile is linked).',
    dataScope:
      'Billing contact details, subscription tier, and payment tokens (card numbers never touch Forge Athletic servers).',
  },
  {
    vendor: 'Resend, Inc.',
    purpose:
      'Encrypted transactional email delivery forwarding your submitted intake request directly to Coach Gordon.',
    dataScope:
      'Intake form submission details (name, email, goal, weekly availability, equipment access, injuries/limits, and selected tier).',
  },
  {
    vendor: 'Vercel Inc.',
    purpose:
      'TLS 1.3 web hosting, edge security, and DDoS/WAF protection for forge-athletic.app.',
    dataScope:
      'Standard HTTP request routing metadata and transient IP rate-limiting headers.',
  },
] as const

export default function PrivacyPolicyPage() {
  return (
    <ForgeLegalShell
      eyebrow="Privacy & Data Security"
      title="Privacy Policy"
      meta={`Effective & Last Updated: December 4, 2026 · Version ${LEGAL_DOCUMENTS.privacy_policy.version} · Forge Athletic Performance, LLC (MA ID #002010312)`}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          1. Scope, Regulatory Alignment &amp; Consumer Health Notice
        </h2>
        <p>
          <strong>Forge Athletic Performance, LLC</strong> d/b/a <strong>Forge Athletic</strong> (&quot;Forge Athletic&quot;, &quot;we&quot;, &quot;us&quot;) protects your onboarding intake, physical readiness notes, coaching records, and billing metadata with administrative and technical safeguards aligned with the Massachusetts Data Security Regulations (<strong>201 CMR 17.00</strong>), the <strong>FTC Health Breach Notification Rule (16 CFR Part 318)</strong>, CCPA/CPRA, and GDPR.
        </p>
        <p>
          Forge Athletic is a direct-to-consumer remote strength and conditioning coaching service—not a HIPAA-covered healthcare provider or insurer—and maintains active <strong>general, professional, and cyber liability insurance</strong> alongside strict privacy controls. For disclosures specific to consumer health and movement data under Washington MHMDA, Nevada SB 370, and related state laws, please also review our{' '}
          <Link href="/health-privacy" className="font-semibold text-amber-400 underline hover:text-amber-300">
            Consumer Health Data Privacy Policy
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          2. Zero Third-Party Ad Pixels &amp; Zero Data Sales
        </h2>
        <div className="rounded-xl border border-amber-500/30 bg-[#1e293b]/80 p-5">
          <p className="font-bold text-amber-300">
            No Behavioral Ad Trackers &middot; No Data Brokers
          </p>
          <p className="mt-1.5 text-sm text-slate-300">
            Forge Athletic does <strong>not</strong> run Google Analytics, Meta Pixels, TikTok Pixels, or third-party advertising trackers on <code className="text-slate-200">forge-athletic.app</code>. Your contact details, injury or joint-limitation notes, workout history, and coaching communications are <strong>never sold, rented, or shared</strong> for behavioral advertising or third-party AI model training.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          3. Information We Collect (Minimum Necessary Standard)
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong className="text-white">Minimalist Onboarding Intake:</strong> Name, email address for your NASM Edge invite, primary training goal, weekly days and minutes available, equipment access, brief injuries/limitations notes, and selected coaching tier.
          </li>
          <li>
            <strong className="text-white">Coaching &amp; Training Delivery via NASM Edge:</strong> Once you accept your invite, your PAR-Q+ readiness forms, workout calendars, logged sets/reps, optional form clips, and coaching messages are hosted inside the official <strong>NASM Edge</strong> platform under your linked client account.
          </li>
          <li>
            <strong className="text-white">Billing Metadata via Stripe:</strong> Billing begins only after your NASM Edge profile is linked and Week 1 is confirmed. Payment cards are processed directly by <strong>Stripe</strong>; Forge Athletic stores only subscription status, tier, and invoice identifiers.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          4. Vetted Service Providers &amp; Subprocessors
        </h2>
        <p>
          We use a deliberately lean stack of four vetted providers strictly necessary to deliver your coaching experience:
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#1e293b]/60">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">Forge Athletic Authorized Service Providers</caption>
            <thead>
              <tr className="border-b border-slate-700 bg-slate-900/70 text-xs uppercase tracking-wider text-amber-400">
                <th scope="col" className="px-4 py-3">Provider</th>
                <th scope="col" className="px-4 py-3">Operational Purpose</th>
                <th scope="col" className="px-4 py-3">Data Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {SUBPROCESSORS.map(item => (
                <tr key={item.vendor}>
                  <th scope="row" className="px-4 py-3 align-top font-semibold text-white">
                    {item.vendor}
                  </th>
                  <td className="px-4 py-3 align-top text-slate-300">{item.purpose}</td>
                  <td className="px-4 py-3 align-top text-slate-400">{item.dataScope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          5. Security Safeguards, Retention &amp; Deletion Rights
        </h2>
        <p>
          All web traffic is encrypted in transit via <strong>TLS 1.3</strong>, and coaching and billing partner platforms maintain <strong>AES-256</strong> encryption at rest with strict access controls. In the event of any unauthorized disclosure of unsecured personal information, Forge Athletic follows breach notification obligations under M.G.L. c. 93H, 201 CMR 17.00, and applicable state/federal rules.
        </p>
        <p>
          You may request access, correction, export, or permanent deletion of your intake records and coaching files at any time by emailing{' '}
          <a href="mailto:scott@forge-athletic.app" className="font-semibold text-amber-400 underline hover:text-amber-300">
            scott@forge-athletic.app
          </a>
          . We fulfill verified deletion requests promptly (retaining only legally mandated tax/accounting records and liability release records as required by law).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          6. Adults Only (18+) &amp; COPPA Compliance
        </h2>
        <p>
          Forge Athletic is strictly restricted to adults aged <strong>18 and older</strong> (or the age of legal majority in your jurisdiction). We do not knowingly collect or process personal information from anyone under 18 (including children under 13 under COPPA, 15 U.S.C. &sect; 6501 et seq.).
        </p>
      </section>

      <section className="border-t border-slate-800 pt-6">
        <h2 className="text-lg font-bold text-white">
          7. Privacy Inquiries &amp; Data Protection Contact
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          To exercise your privacy rights or contact our Data Protection Coordinator:
        </p>
        <p className="mt-2 text-sm font-medium text-amber-300">
          Forge Athletic Performance, LLC<br />
          Attn: Data Protection &amp; Privacy Coordinator<br />
          82 Wendell Ave., Ste 100, Pittsfield, MA 01201<br />
          Email:{' '}
          <a href="mailto:scott@forge-athletic.app" className="underline hover:text-amber-200">
            scott@forge-athletic.app
          </a>
        </p>
      </section>
    </ForgeLegalShell>
  )
}
