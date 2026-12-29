# Chatbot Improvements - Milestone Report

## Milestone 0 - Audit

- Root cause: the frontend sends `timeZone`, while the backend validator originally required `timezone`.
- Root cause confirmed by source and the exact reported payload test.
- The same field mismatch also affected duration, meeting method, and meeting-purpose naming.
- Branch: `fix/portfolio-chatbot-improvements`
- Files reviewed: chatbot widgets, API client, appointment controller/validator, Gemini service, email service, and database schema.

## Milestone 1 - Appointment submission

- Aligned the frontend and backend to `timeZone`, `meetingDuration`, `meetingMethod`, `meetingPurpose`, and `details`.
- Added timezone-aware future-date validation with Luxon.
- Added a persisted idempotency key and duplicate lookup.
- Added `appointmentId`, `status`, and `emailStatus` to success responses.
- Added database/email failure distinctions.
- Updated MySQL schema and added migration `002_appointment_improvements.sql`.
- Test: reported Zele Belay / Africa/Nairobi / 2026-12-30 / 16:30 / Zoom payload passes validation.
- Remaining live verification: MySQL insertion and SMTP delivery require credentials and Hostinger access.

## Milestone 2 - Markdown

- Added `react-markdown` and `remark-gfm`.
- Enabled paragraphs, headings, lists, emphasis, code, links, and GFM formatting.
- Raw HTML is skipped.
- Link protocols are restricted to HTTP, HTTPS, and mailto.
- External links use `noopener noreferrer nofollow`.
- Visual presentation is contained in `ChatMessage.tsx`.

## Milestone 3 - Response speed

- Reduced recent chat history from 11 to 6 messages.
- Reduced generated output from 700 to 350 tokens.
- Added relevant portfolio context selection instead of always sending the full knowledge module.
- Added Gemini model and fallback timing logs.
- Sanitized logs avoid conversation content and credentials.
- Three configurable model IDs remain operational.
- Streaming was not added because the existing backend/client architecture has a reliable non-streaming REST path; the loading state now gives immediate feedback.

## Milestone 4 - Appearance

- Enlarged the desktop launcher to 68px and mobile launcher to 62px.
- Added a cyan/purple premium gradient and glow.
- Added a dismissible "Ask me about Zelalem" invitation.
- Enlarged the desktop chat panel to 420px by up to 700px.
- Added mobile safe-area handling.
- Added typing indicator and stop control.

## Milestone 5 - Regression

- Backend tests: 10 passing.
- Frontend TypeScript: passing.
- Frontend build: passing.
- Frontend lint: 0 errors, 27 warnings.
- Supabase/Resend reference scan: no matches in application source or backend.
- Live MySQL, SMTP, Gemini, browser network, and mobile checks remain credential/environment-dependent.
