# Chatbot Improvements Audit

## Audit status

- Current migration branch: `feature/portfolio-mysql-backend`
- Bug-fix branch target: `fix/portfolio-chatbot-improvements`
- Source chatbot branch: `feature/portfolio-ai-chatbot`
- Audit date: 2026-12-29
- Existing uncommitted chatbot work was preserved when the migration branch was created.

## Supabase and Resend references

### Frontend

- `src/lib/contactEmail.ts`
  - Initializes a browser Supabase client.
  - Invokes the `send-contact-email` Edge Function.
  - Must be replaced with a fetch-based Express API client.
- `src/lib/portfolioChatApi.ts`
  - Uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
  - Calls Supabase Edge Function routes for chat and appointment requests.
  - Must call `/api/chat` and `/api/appointments` on the Express backend.
- `src/hooks/usePortfolioChat.ts`
  - Imports chatbot types from `supabase/functions/_shared/`.
  - Those shared type locations must become frontend-owned API types or move to backend-neutral modules.
- `src/components/portfolio-chat/`
  - Imports types from the Supabase function directory.
  - Chat and appointment UI should be preserved and retargeted to Express.
- `src/components/ContactSection.tsx`
  - Uses `sendContactEmail`.
  - Contains obsolete Supabase/Resend explanatory text that must be updated.
- `src/App.tsx`
  - Loads the existing portfolio chat widget.
  - Preserve this integration; it is not a Supabase dependency itself.
- `src/api/demo.ts`
  - Contains an obsolete commented Supabase request example.
- `examples/third-party-integrations/stripe/`
  - Contains unrelated example Supabase and Stripe code.
  - It is repository example code, not part of the active portfolio application. It may be removed only after confirming it is not documented or used elsewhere.
- `examples/third-party-integrations/README.md`
  - Contains Supabase example documentation.

### Backend and database configuration

- `supabase/config.toml`
- `supabase/edge_function/deps.ts`
- `supabase/edge_function/deno.json`
- `supabase/edge_function/tests/`
- `supabase/functions/.env`
- `supabase/functions/.env.example`
- `supabase/functions/send-contact-email/`
- `supabase/functions/portfolio-chat/`
- `supabase/functions/request-appointment/`
- `supabase/functions/_shared/`
- `supabase/migrations/20261223110710_contact_rate_limits.sql`
- `supabase/migrations/20261228230000_portfolio_chat_rate_limits.sql`
- `supabase/migrations/20261228230700_appointment_rate_limits.sql`

These directories contain the Supabase implementation and must not be deleted until the Express replacement passes contact, chat, appointment, rate-limit, and build tests.

### Documentation and environment

- `.env.example`
- `docs/contact-email-setup.md`
- `docs/appointment-request-setup.md`
- `docs/portfolio-ai-chatbot-setup.md`
- `package.json`
- `package-lock.json`
- `README.md`

## Existing email functionality

- Contact form submissions currently enter `sendContactEmail`.
- Browser code invokes the Supabase `send-contact-email` function.
- Supabase validates:
  - Name: 1-120 characters
  - Email: valid format, maximum 254 characters
  - Subject: existing category keys
  - Message: 10-5000 characters
  - Honeypot: `website` must be empty
- The existing Edge Function uses Resend to notify `CONTACT_TO_EMAIL`.
- Resend success is reported as accepted, not proven inbox delivery.
- The Express replacement must use Hostinger SMTP and must not claim delivery beyond SMTP success.

## Existing subject categories

- `wordpress`: WordPress Website
- `woocommerce`: WooCommerce / E-Commerce
- `webapp`: Web Application (Flask)
- `database`: Database Design
- `ai`: Face Recognition System
- `maintenance`: Website Maintenance
- `other`: Other / General

The current form contains both AI-powered full-stack and Flask labels. Preserve the existing visible field names and behavior while migrating the backend.

## Existing rate limiting

- Contact submissions use `CONTACT_RATE_LIMIT_SECRET` and a Supabase RPC migration.
- Chat requests use a separate chat limiter and migration.
- Appointment requests use a separate appointment limiter and migration.
- HMAC-SHA-256 is used for visitor identifiers.
- Raw IP storage must be removed.
- All production limits must move to the MySQL `rate_limits` table.

## Existing appointment implementation

- The chatbot includes an appointment review-and-confirmation workflow.
- It collects name, email, date, time, time zone, and details.
- It sends an explicit confirmation checkbox before submission.
- The old implementation uses Resend and Supabase.
- The Express implementation must store requests in MySQL and preserve the "request, not confirmed" copy.

## Existing chatbot implementation

- Floating chatbot widget already exists.
- Chat history is stored only in browser session storage.
- Chat API types are tied to Supabase function paths.
- Gemini configuration and fallback code exist in Supabase shared modules.
- Portfolio knowledge exists in `supabase/functions/_shared/portfolioKnowledge.ts`.
- That verified portfolio information must be moved into a backend portfolio knowledge module.

## Files to migrate

- `src/lib/contactEmail.ts`
- `src/lib/portfolioChatApi.ts`
- `src/hooks/usePortfolioChat.ts`
- `src/components/portfolio-chat/AppointmentWorkflow.tsx`
- `src/components/portfolio-chat/ChatMessage.tsx`
- `src/components/portfolio-chat/ChatPanel.tsx`
- `src/components/ContactSection.tsx`
- `.env.example`
- `package.json`
- `package-lock.json`
- `README.md`
- Relevant documentation in `docs/`
- A new `backend/` Express application

## Files and directories removable after verification

- `supabase/config.toml`
- `supabase/functions/`
- `supabase/migrations/`
- `supabase/edge_function/`
- Supabase-specific text in `src/api/demo.ts`
- `@supabase/supabase-js`
- Supabase and Resend environment variables
- Supabase-only test scripts
- Obsolete Supabase/Resend setup documentation

No external Supabase project, Resend account, Hostinger account, DNS records, or mailbox is to be deleted or modified.

## Follow-up chatbot audit

### Appointment root cause

- Frontend payload field: `timeZone`
- Frontend payload fields include `meetingDuration`, `meetingMethod`, `meetingPurpose`, `details`, `confirmed`, and `website`
- Backend schema currently requires `timezone` and does not have a default for it
- Therefore the reproduced payload shape from the reported request fails Zod validation before MySQL or SMTP is reached
- This produces the generic invalid-request response observed in the chatbot

The root cause is a frontend/backend field mismatch, not the appointment date or Africa/Nairobi timezone itself.

### Additional appointment risks

- No idempotency key is currently sent
- Repeated submits can insert duplicate MySQL records
- Past-date validation compares a date string against the server UTC date, rather than the visitor's IANA timezone
- Success response lacks `appointmentId`, status, and the explicit database/sent/failed states required by the requested contract
- The frontend success state always treats a successful HTTP response as submitted
- The MySQL column `meeting_duration_minutes` is not aligned with the field name `duration`
- The controller should be tested with a mocked pool and mocked SMTP service

### Markdown

- `ChatMessage.tsx` renders `message.text` inside a plain `<p>`, so Markdown syntax is displayed literally
- No Markdown package is currently installed
- Raw HTML must remain disabled

### Performance

- Every chat request sends the complete portfolio knowledge module and up to 11 messages
- Gemini timeout defaults to 20 seconds
- Output limit is 700 tokens
- Model fallback is sequential
- The frontend waits for the complete non-streaming response
- No per-request duration or fallback instrumentation exists

### Launcher and panel

- The existing launcher and panel need visual and viewport review
- `PortfolioChatWidget.tsx` and `ChatPanel.tsx` should be modified only

### Reproduction status

- Branch and code audit completed
- The reported timezone mismatch is confirmed directly in source
- Live MySQL, SMTP, Gemini credentials, and browser network output were not present, so live reproduction is not possible in this workspace

