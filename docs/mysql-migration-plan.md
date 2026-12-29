# MySQL Backend Migration Plan

## Milestone 0: Branch and audit

- Preserve existing chatbot work.
- Create `feature/portfolio-mysql-backend`.
- Record baseline lint, TypeScript, and build results.
- Record Supabase, Resend, email, rate-limit, chat, and appointment surfaces.
- Status: in progress.

## Milestone 1: Express and MySQL foundation

- Add `backend/` with ES modules or TypeScript.
- Add environment validation, Express setup, Helmet, CORS, size limits, and error handling.
- Add a `mysql2/promise` pool supporting `DATABASE_URL` and manual `DB_*` settings.
- Add idempotent migrations for `appointment_requests` and `rate_limits`.
- Add health and database checks.

## Milestone 2: SMTP email service

- Add reusable Nodemailer SMTP configuration.
- Support ports 465 and 587.
- Add HTML and plain-text contact and appointment templates.
- Escape all user-provided HTML content.
- Add startup/protected diagnostics without exposing credentials.

## Milestone 3: Contact migration

- Add `POST /api/contact`.
- Preserve payload fields and existing subject categories.
- Preserve name, email, subject, message, and honeypot validation.
- Retarget `src/lib/contactEmail.ts`.
- Preserve contact form markup and success/error behavior.

## Milestone 4: Gemini chat backend

- Add `POST /api/chat`.
- Configure primary and two fallback Gemini model IDs.
- Validate official model availability and free-tier behavior.
- Implement timeout, model fallback, prompt protection, and limited history.
- Add a verified portfolio-only knowledge module.

## Milestone 5: Appointments and frontend integration

- Add `POST /api/appointments`.
- Validate dates, time, time zone, purpose, meeting method, duration, and description.
- Persist requests with `pending` status and `pending/sent/failed` email status.
- Retarget the existing chatbot UI to Express endpoints.
- Preserve the review step and no-confirmation behavior.

## Milestone 6: Supabase and Resend cleanup

- Remove obsolete application imports and dependencies.
- Remove Supabase variables and scripts.
- Remove Supabase and Resend code only after replacement tests pass.
- Update environment examples and documentation.

## Milestone 7: Regression and security testing

- Run frontend lint, TypeScript, build, and backend tests.
- Test contact, SMTP, MySQL, chat fallback, appointments, rate limits, CORS, and validation.
- Confirm no browser-facing secret variables remain.

## Milestone 8: Deployment documentation

- Document Hostinger MySQL, SMTP, Gemini, environment setup, DNS, and local testing.
- Do not deploy or modify DNS automatically.
