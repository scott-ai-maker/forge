import type { Metadata } from 'next'
import ForgeLegalShell from '@/components/ForgeLegalShell'

export const metadata: Metadata = {
  title: 'Accessibility Statement (WCAG 2.2 AA) | Forge Athletic',
  description:
    'Forge Athletic Performance, LLC digital accessibility commitment under ADA Title III and WCAG 2.1 / 2.2 Level AA.',
}

export default function AccessibilityStatementPage() {
  return (
    <ForgeLegalShell
      eyebrow="Inclusive Design"
      title="Digital Accessibility Statement"
      meta="Last Reviewed: December 4, 2026 · Conformance Target: W3C WCAG 2.1 / 2.2 Level AA · Forge Athletic Performance, LLC"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          1. Commitment to Digital &amp; Coaching Accessibility
        </h2>
        <p>
          <strong>Forge Athletic Performance, LLC</strong> is committed to making <code className="text-slate-200">forge-athletic.app</code> and our remote strength and conditioning coaching experience accessible to adults of all physical, visual, auditory, and cognitive abilities, aligned with Title III of the Americans with Disabilities Act (ADA) and the Web Content Accessibility Guidelines (<strong>WCAG 2.1 and 2.2 Level AA</strong>).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-white">
          2. Accessibility Practices Implemented
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-slate-300">
          <li>
            <strong className="text-white">Keyboard &amp; Screen-Reader Support:</strong> Semantic HTML5 landmarks (<code className="text-slate-200">header</code>, <code className="text-slate-200">nav</code>, <code className="text-slate-200">main</code>, <code className="text-slate-200">footer</code>), properly associated form labels, clear validation messages, and high-visibility focus rings.
          </li>
          <li>
            <strong className="text-white">High-Contrast Visual Hierarchy:</strong> High-contrast light typography on dark slate (<code className="text-slate-200">#0f172a</code> / <code className="text-slate-200">#1e293b</code>) surfaces with warm amber (<code className="text-slate-200">#f59e0b</code>) accents and generously sized touch targets (&ge; 44px on primary controls).
          </li>
          <li>
            <strong className="text-white">Adaptive Coaching Accommodations:</strong> All workouts delivered via <strong>NASM Edge</strong> can be individualized with written text cues, equipment substitutions, and joint-friendly movement modifications tailored to your needs.
          </li>
        </ul>
      </section>

      <section className="border-t border-slate-800 pt-6">
        <h2 className="text-lg font-bold text-white">
          3. Accommodation Support &amp; Feedback
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          If you experience any accessibility barrier on this site or need an alternative format for onboarding or coaching instructions, contact us directly and we will respond within two (2) business days:
        </p>
        <p className="mt-2 text-sm font-medium text-amber-300">
          Email:{' '}
          <a href="mailto:scott@forge-athletic.app" className="underline hover:text-amber-200">
            scott@forge-athletic.app
          </a>{' '}
          (Subject: <code className="text-amber-200">Accessibility Support</code>)<br />
          Mail: Forge Athletic Performance, LLC, 82 Wendell Ave., Ste 100, Pittsfield, MA 01201
        </p>
      </section>
    </ForgeLegalShell>
  )
}
