# Forge Athletic

**Operator:** Forge Athletic Performance, LLC  
**Delivery Platform:** NASM Edge (Programming, Demos, Tracking, Messaging) + Stripe (Billing)  
**Website:** [forge-athletic.app](https://forge-athletic.app)

Lean single-page Next.js application for Forge Athletic remote strength & conditioning intake, tier comparison (Founding January & Standard rates), and legal disclosures. Client workouts, exercise libraries, progress tracking, and coach messaging are delivered inside **NASM Edge**; pre-participation **PAR-Q+ & Liability Waivers** are collected via external e-sign prior to scheduling Week 1.

> **Legacy Platform Archive:** The retired custom full-platform codebase (client dashboard, custom workout logger, AI periodization engine, WebRTC Live Studio, Capacitor iOS/Android shells, and Supabase schema) is preserved on git branch `archive/full-platform` (tag `archive-full-platform-2026-12-04`).

## Active Routes

- `/` — Single-page Forge Athletic coaching site, pricing toggle, onboarding timeline, and intake form (`components/ForgeLaunchPage.tsx`)
- `/api/intake` — Validated, rate-limited intake endpoint (`zod` + Resend email notification + copyable onboarding summary)
- `/privacy`, `/terms`, `/health-privacy`, `/accessibility` — Legal & compliance pages (`components/ForgeLegalShell.tsx`)
- `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` — SEO & manifest metadata

All retired multi-page routes cleanly redirect to `/` and retired `/api/*` paths return `410 Gone` via `proxy.ts`.

## Standalone Launch Kit Assets

- `index.html` — Standalone single-file launch page mirror
- `launch_ops.md` — Weekly coaching time-block playbook, outreach templates, and pre-launch dry-run checklist
- `docs/nasm-edge-templates/` — Full 75-template NASM Edge Program Builder library aligned to live portal fields
- `docs/client-onboarding-parq-waiver.md` — Copy-paste e-sign PAR-Q+, minimum-necessary health screen, and Forge Athletic remote waiver kit
- `public/images/backgrounds/google-meet-forge-studio.jpg` — Forge Studio background for 1-on-1 Virtual Google Meet sessions

## Local Development & Verification

```bash
npm install
npm run dev
```

Run the full validation suite:

```bash
npm run test:all
npm run build
```
