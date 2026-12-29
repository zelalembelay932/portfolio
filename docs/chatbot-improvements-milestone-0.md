# Chatbot Improvements Milestone 0

## Current branch

- Migration branch: `feature/portfolio-mysql-backend`
- Bug-fix branch: `fix/portfolio-chatbot-improvements`

## Audited files

- `src/components/portfolio-chat/AppointmentWorkflow.tsx`
- `src/components/portfolio-chat/ChatPanel.tsx`
- `src/components/portfolio-chat/ChatMessage.tsx`
- `src/components/portfolio-chat/PortfolioChatWidget.tsx`
- `src/hooks/usePortfolioChat.ts`
- `src/lib/portfolioChatApi.ts`
- `src/lib/portfolioChatTypes.ts`
- `backend/src/controllers/appointment.controller.js`
- `backend/src/routes/appointment.routes.js`
- `backend/src/validators/appointment.validator.js`
- `backend/src/services/gemini.service.js`
- `backend/src/services/email.service.js`
- `backend/src/services/rateLimit.service.js`
- `backend/database/schema.sql`
- `backend/database/migrations/001_initial.sql`

## Root cause documented

The appointment frontend sends `timeZone`, while the backend appointment validator requires `timezone`. It also normalizes `meetingDuration`, `meetingMethod`, and `meetingPurpose` inconsistently. The reported request fails request validation before database insertion or SMTP delivery.

## No implementation changes made during audit
