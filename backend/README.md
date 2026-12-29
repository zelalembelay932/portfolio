# Portfolio Express Backend

Node.js and Express backend for zelalem.tech.

## Local setup

```powershell
npm install
copy .env.example .env
npm run migrate
npm start
```

Configure `DATABASE_URL` or `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`. The migration and application use `127.0.0.1` for local Hostinger MySQL connections.

Configure Hostinger SMTP with `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and `CONTACT_TO_EMAIL`.

Configure three Gemini model identifiers with `GEMINI_MODEL_PRIMARY`, `GEMINI_MODEL_FALLBACK_1`, and `GEMINI_MODEL_FALLBACK_2`. Test model availability and quota with the actual API key before production use.
The request fallback uses `GEMINI_TOTAL_TIMEOUT_MS=10000` and `GEMINI_PER_MODEL_TIMEOUT_MS=4000`.

## Tests

```powershell
npm test
```

No API key, MySQL password, SMTP password, or rate-limit secret belongs in the frontend.
