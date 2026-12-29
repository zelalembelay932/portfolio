# Zelalem Belay Portfolio

React, Vite, and TypeScript portfolio for zelalem.tech.

## Frontend

```powershell
npm install
npm run dev
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm run build
```

Set `VITE_API_BASE_URL` in `.env.local` or the Hostinger build environment:

```text
VITE_API_BASE_URL=https://api.zelalem.tech
```

## Backend

The Express API lives in `backend/`.

```powershell
cd backend
npm install
copy .env.example .env
npm run migrate
npm start
```

API endpoints:

- `GET /api/health`
- `POST /api/contact`
- `POST /api/chat`
- `POST /api/appointments`

See the setup guides in `docs/` for MySQL, SMTP, Gemini, and Hostinger deployment.
