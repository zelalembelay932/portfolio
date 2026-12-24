import { createClient } from "npm:@supabase/supabase-js@2";
import {
  CONTACT_SUBJECTS,
  validateContactSubmission,
} from "./validation.ts";

const MAX_BODY_BYTES = 12_000;
const RATE_LIMIT_REQUESTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 900;

type BodyReadResult =
  | { ok: true; body: string }
  | { ok: false; reason: "too-large" | "read-failed" | "invalid-encoding" };

interface FunctionConfig {
  supabaseUrl: string;
  serviceRoleKey: string;
  resendApiKey: string;
  toEmail: string;
  fromEmail: string;
  rateLimitSecret: string;
}

function allowedOrigins(): string[] {
  return (Deno.env.get("ALLOWED_ORIGINS") ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function corsHeaders(origin: string | null, originAllowed: boolean): Headers {
  const headers = new Headers({
    "access-control-allow-methods": "POST, OPTIONS",
    "access-control-allow-headers":
      "authorization, x-client-info, apikey, content-type",
    "access-control-max-age": "86400",
    "cache-control": "no-store",
    vary: "Origin",
  });
  if (origin && originAllowed) {
    headers.set("access-control-allow-origin", origin);
  }
  return headers;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers: Headers,
): Response {
  headers.set("content-type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(body), { status, headers });
}

async function readLimitedBody(request: Request): Promise<BodyReadResult> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return { ok: false, reason: "too-large" };
  }

  if (!request.body) return { ok: false, reason: "read-failed" };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return { ok: false, reason: "too-large" };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, reason: "read-failed" };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return { ok: true, body: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
  } catch {
    return { ok: false, reason: "invalid-encoding" };
  }
}

function readConfig(): FunctionConfig | null {
  const config = {
    supabaseUrl: Deno.env.get("SUPABASE_URL"),
    serviceRoleKey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
    resendApiKey: Deno.env.get("RESEND_API_KEY"),
    toEmail: Deno.env.get("CONTACT_TO_EMAIL"),
    fromEmail: Deno.env.get("CONTACT_FROM_EMAIL"),
    rateLimitSecret: Deno.env.get("CONTACT_RATE_LIMIT_SECRET"),
  };

  if (
    !config.supabaseUrl ||
    !config.serviceRoleKey ||
    !config.resendApiKey ||
    !config.toEmail ||
    !config.fromEmail ||
    !config.rateLimitSecret ||
    config.rateLimitSecret.length < 32
  ) {
    return null;
  }

  return {
    supabaseUrl: config.supabaseUrl,
    serviceRoleKey: config.serviceRoleKey,
    resendApiKey: config.resendApiKey,
    toEmail: config.toEmail,
    fromEmail: config.fromEmail,
    rateLimitSecret: config.rateLimitSecret,
  };
}

async function hashIdentifier(identifier: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(identifier),
  );
  return Array.from(new Uint8Array(signature), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

function clientIdentifier(request: Request, email: string): string {
  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    .trim();
  const connectingIp = request.headers.get("cf-connecting-ip")?.trim();
  const ip = forwardedIp || connectingIp;
  return ip ? `ip:${ip}` : `email:${email.toLowerCase()}`;
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  const originAllowed = Boolean(origin && allowedOrigins().includes(origin));
  const headers = corsHeaders(origin, originAllowed);

  if (request.method === "OPTIONS") {
    return new Response(null, { status: originAllowed ? 204 : 403, headers });
  }
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405, headers);
  }
  if (!originAllowed) {
    return jsonResponse({ error: "Origin not allowed." }, 403, headers);
  }

  const config = readConfig();
  if (!config) {
    console.error("Contact email function is missing required configuration.");
    return jsonResponse(
      { error: "The contact service is not configured yet." },
      503,
      headers,
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ error: "Expected a JSON request." }, 415, headers);
  }

  const body = await readLimitedBody(request);
  if (!body.ok && body.reason === "too-large") {
    return jsonResponse({ error: "The message is too large." }, 413, headers);
  }
  if (!body.ok) {
    return jsonResponse({ error: "Invalid request body." }, 400, headers);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(body.body);
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400, headers);
  }

  const validation = validateContactSubmission(payload);
  if (!validation.ok) {
    const error = validation.reason === "spam"
      ? "Submission rejected."
      : "Please check the form fields and try again.";
    return jsonResponse({ error }, 400, headers);
  }

  const supabase = createClient(config.supabaseUrl, config.serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
  const identifierHash = await hashIdentifier(
    clientIdentifier(request, validation.value.email),
    config.rateLimitSecret,
  );
  const { data: rateLimitData, error: rateLimitError } = await supabase.rpc(
    "consume_contact_rate_limit",
    {
      p_identifier_hash: identifierHash,
      p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
      p_max_requests: RATE_LIMIT_REQUESTS,
    },
  );

  if (rateLimitError) {
    console.error("Contact email rate-limit check failed.", rateLimitError.message);
    return jsonResponse(
      { error: "The contact service is temporarily unavailable." },
      503,
      headers,
    );
  }

  const rateLimit = Array.isArray(rateLimitData) ? rateLimitData[0] : undefined;
  if (
    !rateLimit ||
    typeof rateLimit.allowed !== "boolean" ||
    typeof rateLimit.retry_after_seconds !== "number"
  ) {
    console.error("Contact email rate-limit function returned an invalid result.");
    return jsonResponse(
      { error: "The contact service is temporarily unavailable." },
      503,
      headers,
    );
  }
  if (!rateLimit.allowed) {
    headers.set("retry-after", String(rateLimit.retry_after_seconds));
    return jsonResponse(
      { error: "Too many messages. Please try again later." },
      429,
      headers,
    );
  }

  let resendResponse: Response;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${config.resendApiKey}`,
        "content-type": "application/json",
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: `Zelalem Portfolio <${config.fromEmail}>`,
        to: [config.toEmail],
        reply_to: validation.value.email,
        subject: `Portfolio contact: ${
          CONTACT_SUBJECTS[validation.value.subject]
        }`,
        text: [
          `Name: ${validation.value.name}`,
          `Email: ${validation.value.email}`,
          `Subject: ${CONTACT_SUBJECTS[validation.value.subject]}`,
          "",
          validation.value.message,
        ].join("\n"),
      }),
    });
  } catch {
    console.error("Resend request failed before a response was received.");
    return jsonResponse(
      { error: "The message could not be sent. Please try again later." },
      502,
      headers,
    );
  }

  if (!resendResponse.ok) {
    console.error("Resend rejected the contact email.", {
      status: resendResponse.status,
    });
    return jsonResponse(
      { error: "The message could not be sent. Please try again later." },
      502,
      headers,
    );
  }

  return jsonResponse({ success: true }, 202, headers);
});
