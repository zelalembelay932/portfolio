# Hostinger Deployment

## Frontend

Build the existing Vite frontend and deploy it to the Zelalem frontend hosting target.

```text
VITE_API_BASE_URL=https://api.zelalem.tech
```

Do not place Gemini, MySQL, SMTP, or rate-limit secrets in Vite variables.

## Backend

Deploy `backend/` as a Node.js application and use the provider-supplied application port.

```text
PORT=<hostinger-provided-port>
```

Set the backend environment variables from `backend/.env.example`, run `npm run migrate`, and use `npm start`.

Create the `api.zelalem.tech` DNS record and connect it to the Hostinger Node.js application according to hPanel instructions. Restrict CORS to confirmed frontend origins.

Verify:

- `GET https://api.zelalem.tech/api/health`
- `POST https://api.zelalem.tech/api/contact`
- `POST https://api.zelalem.tech/api/chat`
- `POST https://api.zelalem.tech/api/appointments`

Do not deploy or change DNS until the user authorizes deployment.
