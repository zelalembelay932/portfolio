export const CONTACT_SUBJECTS = {
  wordpress: "WordPress Website",
  woocommerce: "WooCommerce / E-Commerce",
  webapp: "Web Application (Flask)",
  database: "Database Design",
  ai: "Face Recognition System",
  maintenance: "Website Maintenance",
  other: "Other / General",
} as const;

export type ContactSubject = keyof typeof CONTACT_SUBJECTS;

export interface ContactSubmission {
  name: string;
  email: string;
  subject: ContactSubject;
  message: string;
}

export type ContactValidationResult =
  | { ok: true; value: ContactSubmission }
  | { ok: false; reason: "invalid" | "spam" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanSingleLine(value: string): string {
  return value.normalize("NFC").replace(/\p{Cc}/gu, " ").trim();
}

function cleanMessage(value: string): string {
  return value
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(/\p{Cc}/gu, (character) =>
      character === "\n" || character === "\t" ? character : ""
    )
    .trim();
}

export function validateContactSubmission(
  payload: unknown,
): ContactValidationResult {
  if (!isRecord(payload)) return { ok: false, reason: "invalid" };

  const honeypot = payload.website;
  if (honeypot !== undefined && typeof honeypot !== "string") {
    return { ok: false, reason: "invalid" };
  }
  if (typeof honeypot === "string" && honeypot.trim()) {
    return { ok: false, reason: "spam" };
  }

  if (
    typeof payload.name !== "string" ||
    typeof payload.email !== "string" ||
    typeof payload.subject !== "string" ||
    typeof payload.message !== "string"
  ) {
    return { ok: false, reason: "invalid" };
  }

  const name = cleanSingleLine(payload.name);
  const email = payload.email.trim();
  const subject = Object.keys(CONTACT_SUBJECTS).find(
    (candidate): candidate is ContactSubject => candidate === payload.subject,
  );
  const message = cleanMessage(payload.message);

  if (
    name.length < 1 ||
    name.length > 120 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !subject ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return { ok: false, reason: "invalid" };
  }

  return {
    ok: true,
    value: { name, email, subject, message },
  };
}
