# ResoNode Web (Phase 1)

Next.js (App Router) + TypeScript + Tailwind CSS frontend.

## Update Google Form & WhatsApp links

Either update `src/lib/config.ts` directly, or copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_GOOGLE_FORM_URL=https://docs.google.com/forms/d/e/1FAIpQLSckWci2Yhp87IscI1r9aIYrxhcZZScZURXSLYthhf_JtVBudQ/viewform
NEXT_PUBLIC_WHATSAPP_URL=https://wa.me/601300000000
NEXT_PUBLIC_SUPPORT_EMAIL=blank
```

Optional pre-filled Google Form entry IDs can be added under `formPrefillEntries` in `src/lib/config.ts`.

## Update pricing & copy

All plans, specs, features, hardware rows, onboarding steps, and FAQs live in `src/data/plans.ts`.


## Roadmap (Phase 2 & 3)

- **Phase 2:** `src/db/` (PostgreSQL + Drizzle/Prisma), Auth, and `src/app/api/webhooks/` (FPX/DuitNow gateway).
- **Phase 3:** Redis + Node.js worker for automated Proxmox VE + Cloud-Init provisioning.

Latest Progress – Updated as of 24 December 2026.

