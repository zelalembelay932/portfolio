import nodemailer from "nodemailer";
import { env } from "../config/env.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function createEmailTransport() {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS || !env.SMTP_FROM) {
    return null;
  }
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE === "true",
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
}

export async function verifyEmailTransport(transport) {
  if (!transport) throw new Error("SMTP configuration is incomplete.");
  await transport.verify();
}

export async function sendContactEmail(payload) {
  const transport = createEmailTransport();
  if (!transport) throw new Error("SMTP configuration is incomplete.");

  const name = escapeHtml(payload.name);
  const email = escapeHtml(payload.email);
  const subjectLabel = escapeHtml(payload.subjectLabel);
  const message = escapeHtml(payload.message).replaceAll("\n", "<br>");
  const text = `Name: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subjectLabel}\n\n${payload.message}`;

  await transport.sendMail({
    from: env.SMTP_FROM,
    to: env.CONTACT_TO_EMAIL,
    replyTo: payload.email,
    subject: `Portfolio contact: ${payload.subjectLabel}`,
    text,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:680px;color:#222">
        <h2 style="margin-bottom:16px">New portfolio contact message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subjectLabel}</p>
        <hr>
        <p style="white-space:normal">${message}</p>
      </div>
    `,
  });
}

export async function sendAppointmentEmail(payload) {
  const transport = createEmailTransport();
  if (!transport) throw new Error("SMTP configuration is incomplete.");

  const escaped = Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [key, escapeHtml(value ?? "")]),
  );
  const text = [
    `Client name: ${payload.clientName}`,
    `Client email: ${payload.clientEmail}`,
    `Preferred date: ${payload.preferredDate}`,
    `Preferred time: ${payload.preferredTime}`,
    `Time zone: ${payload.timezone}`,
    `Duration: ${payload.durationMinutes} minutes`,
    `Meeting method: ${payload.meetingMethod}`,
    `Meeting purpose: ${payload.meetingPurpose}`,
    `Project description: ${payload.projectDescription || "Not provided"}`,
  ].join("\n");

  await transport.sendMail({
    from: env.SMTP_FROM,
    to: env.CONTACT_TO_EMAIL,
    replyTo: payload.clientEmail,
    subject: "New appointment request",
    text,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:680px;color:#222">
        <h2>New appointment request</h2>
        <p><strong>Client:</strong> ${escaped.clientName}</p>
        <p><strong>Email:</strong> ${escaped.clientEmail}</p>
        <p><strong>Preferred date:</strong> ${escaped.preferredDate}</p>
        <p><strong>Preferred time:</strong> ${escaped.preferredTime}</p>
        <p><strong>Time zone:</strong> ${escaped.timezone}</p>
        <p><strong>Duration:</strong> ${escaped.durationMinutes} minutes</p>
        <p><strong>Meeting method:</strong> ${escaped.meetingMethod}</p>
        <p><strong>Purpose:</strong> ${escaped.meetingPurpose}</p>
        <p><strong>Project description:</strong><br>${escaped.projectDescription.replaceAll("\n", "<br>") || "Not provided"}</p>
        <hr>
        <p>This is a request only. It has not been confirmed.</p>
      </div>
    `,
  });
}
