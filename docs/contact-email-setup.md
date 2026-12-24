# Contact form email setup

The contact form sends submissions to a Supabase Edge Function. The function
validates the input, applies a database-backed limit of five messages per
15 minutes per client IP, and asks Resend to deliver a plain-text email to the
configured inbox. The Resend API key and Supabase service-role key stay on the
server.

Email delivery is **not active** until a Supabase project, the database
migration, Resend sender-domain verification, server secrets, and frontend
environment values are configured. A successful form response means Resend
accepted the request; verify actual inbox delivery before announcing the form
as live.

## 1. Create and link a Supabase project

1. Create a Supabase project and save its project reference.
2. Install the Supabase CLI and authenticate with `supabase login`.
3. From the repository root, link the project:

   ```powershell
   supabase link --project-ref YOUR_PROJECT_REF
   ```

4. Apply the rate-limit table and restricted RPC:

   ```powershell
   supabase db push
   ```

The migration is [20261223110710_contact_rate_limits.sql](../supabase/migrations/20261223110710_contact_rate_limits.sql).
The table has row-level security enabled and is only accessed through the
service-role-protected RPC used by the Edge Function.

## 2. Configure Resend

1. Create a Resend account and add a domain you control.
2. Add the DNS records Resend provides and wait until the domain is verified.
3. Create a Resend API key with permission to send from that verified domain.
4. Choose a sender address on that domain, such as `contact@your-domain.com`.
5. Set the destination inbox to the email address shown in the portfolio.

Do not use the visitor's address as the sender. The function sends from your
verified address and sets the visitor's validated address as `Reply-To`.

## 3. Set frontend environment values

Copy the repository-root `.env.example` to `.env.local` and fill in the
Supabase project URL and **anon/publishable** key from the Supabase project API
settings:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
```

These values are used by the browser. The anon/publishable key is public; do
not put a service-role key or Resend key in a `VITE_` variable, source file, or
browser environment.

For production, set the same two `VITE_` values in the website host's build
environment and rebuild/redeploy the frontend through that host. This
repository change does not deploy the site.

## 4. Set server-only secrets

Copy `supabase/functions/.env.example` to `supabase/functions/.env`, then set
the Resend key, destination inbox, verified sender address, and exact allowed
origins. `CONTACT_RATE_LIMIT_SECRET` must be a random value of at least 32
characters; generate one in PowerShell with:

```powershell
$bytes = New-Object byte[] 32
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$rateSecret = [Convert]::ToBase64String($bytes)
$rng.Dispose()
```

Paste `$rateSecret` into the local server-only `.env` as
`CONTACT_RATE_LIMIT_SECRET`. The example file contains placeholders only.
Never commit the copied `.env` file.

Set the server secrets in the linked Supabase project:

```powershell
supabase secrets set --env-file supabase/functions/.env
```

Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to deployed
Edge Functions. For local function serving, the Supabase CLI supplies its local
project values.

`ALLOWED_ORIGINS` must be a comma-separated list of exact origins with no
trailing slash, for example:

```env
ALLOWED_ORIGINS=http://localhost:5173,https://zelalem.tech,https://www.zelalem.tech
```

Use only the production hostname(s) the site actually serves.

## 5. Run locally

Start the local Supabase services and apply migrations:

```powershell
supabase start
supabase db reset
```

Serve the function with the server-only local environment file:

```powershell
supabase functions serve send-contact-email --env-file supabase/functions/.env
```

Use the local Supabase API URL and anon key in `.env.local`, then start the
portfolio with `npm run dev`. Submit one test message and verify it arrives in
the destination inbox (including spam). Reply to it and confirm the reply is
addressed to the visitor.

## 6. Deploy the function

After linking the project and setting server secrets:

```powershell
supabase db push
supabase functions deploy send-contact-email
```

The function's `verify_jwt = false` setting is deliberate for a public contact
form. The endpoint still enforces exact CORS origins, field validation,
honeypot rejection, and database-backed rate limiting. CORS is not an
authentication mechanism; do not add private credentials to the browser.

## Protection and operational notes

- Server validation restricts subjects, checks email syntax, strips control
  characters, and caps names, messages, and request-body size.
- A hidden honeypot rejects simple form bots.
- The database RPC atomically allows five submissions per IP per 15-minute
  window. The IP identifier is HMAC-SHA-256 hashed before storage; if the
  hosting gateway supplies no client-IP header, the function falls back to a
  per-email limit. Stale records are periodically removed.
- Rate-limit database failures fail closed: the function does not send an
  email if it cannot enforce the limit.
- The form does not store message bodies in the database. The submitted
  contact details and message are sent to Supabase and Resend for delivery.
- Check Supabase Function logs and the Resend dashboard if a submission fails.
  The frontend only displays success after the function confirms Resend
  accepted the request; inbox delivery still requires a real end-to-end test.
