# Hostinger Deployment

## Frontend

Build the existing Vite frontend and deploy it to the Zelalem frontend hosting target.

```text
VITE_API_BASE_URL=https://api.zelalem.tech
```

Do not place Gemini, MySQL, SMTP, or rate-limit secrets in Vite variables.

## Backend

Deploy `backend/` as a Node.js 22 application and use the provider-supplied application port. Run `npm ci` in `backend/`, then start it with `npm start`. This change does not add or require a database migration.

```text
PORT=<hostinger-provided-port>
```

Configure these values in the Hostinger backend application's environment (not in Vite):

- Database: `DATABASE_URL`, or `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
- Rate limiting: `RATE_LIMIT_SECRET` (at least 32 characters).
- SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `CONTACT_TO_EMAIL`. The existing Hostinger SMTP defaults use port `465` and secure TLS.
- Gemini: `GEMINI_API_KEY`, `GEMINI_MODEL_PRIMARY`, `GEMINI_MODEL_FALLBACK_1`, `GEMINI_MODEL_FALLBACK_2`, `GEMINI_TOTAL_TIMEOUT_MS`, `GEMINI_PER_MODEL_TIMEOUT_MS`, `GEMINI_MAX_OUTPUT_TOKENS`, and `GEMINI_THINKING_LEVEL`.
- Origins: `FRONTEND_URL` and `ALLOWED_ORIGINS`, restricted to the production frontend and any explicitly required origins.

Use the documented model and timeout defaults in [`backend/.env.example`](../backend/.env.example). Verify the configured Gemini key has access to each model before relying on it; model access and quota vary by project and region. Keep API keys, database passwords, SMTP passwords, and the rate-limit secret in Hostinger's backend environment only.

Create the `api.zelalem.tech` DNS record and connect it to the Hostinger Node.js application according to hPanel instructions. Restrict CORS to confirmed frontend origins.

Verify:

- `GET https://api.zelalem.tech/api/health`
- `POST https://api.zelalem.tech/api/contact`
- `POST https://api.zelalem.tech/api/chat`
- `POST https://api.zelalem.tech/api/chat/stream` (SSE)
- `POST https://api.zelalem.tech/api/appointments`

Do not deploy or change DNS until the user authorizes deployment.
