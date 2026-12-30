import { env } from "../config/env.js";
import { appointmentSchema } from "../validators/appointment.validator.js";
import { consumeRateLimit, requestIdentifier } from "../services/rateLimit.service.js";
import { sendAppointmentEmail } from "../services/email.service.js";
import { sendError, sendSuccess } from "../utils/response.js";

export function createAppointmentController(pool, deliverEmail = sendAppointmentEmail) {
  return async function appointment(req, res) {
    const parsed = appointmentSchema.safeParse(req.body);
    if (!parsed.success) {
      return sendError(res, 400, "invalid_request", "Please check the appointment details and try again.");
    }

    const value = parsed.data;
    const clientName = value.name;
    const clientEmail = value.email;
    const timezone = value.timeZone;
    const durationMinutes = value.meetingDuration;
    const meetingMethod = value.meetingMethod;
    const meetingPurpose = value.meetingPurpose;
    const projectDescription = value.projectDescription || value.details || "";

    if (value.idempotencyKey) {
      const [existingRows] = await pool.query(
        `SELECT id, status, email_status
         FROM appointment_requests
         WHERE idempotency_key = ?
         LIMIT 1`,
        [value.idempotencyKey],
      );
      if (existingRows.length > 0) {
        const existing = existingRows[0];
        return sendSuccess(res, 200, {
          appointmentId: existing.id,
          status: existing.status,
          emailStatus: existing.email_status,
          message: existing.email_status === "sent"
            ? "Your appointment request has been sent to Zelalem. Your meeting is not confirmed until he reviews and confirms your request."
            : existing.email_status === "failed"
              ? "Your request has been saved, but email notification failed. Please contact Zelalem directly."
              : "Your appointment request is saved and pending.",
        });
      }
    }

    const rateLimit = await consumeRateLimit({
      pool,
      secret: env.RATE_LIMIT_SECRET,
      identifier: requestIdentifier(req, clientEmail),
      endpoint: "appointments",
      maxRequests: 3,
      windowSeconds: 60 * 60,
    });
    if (!rateLimit.allowed) {
      res.set("retry-after", String(rateLimit.retryAfterSeconds));
      return sendError(res, 429, "rate_limited", "Too many appointment requests. Please try again later.", {
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      });
    }

    const [result] = await pool.query(
      `INSERT INTO appointment_requests
       (client_name, client_email, preferred_date, preferred_time, timezone,
        meeting_duration_minutes, meeting_method, meeting_purpose,
        project_description, status, email_status, idempotency_key)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'pending', ?)`,
      [clientName, clientEmail, value.preferredDate, value.preferredTime,
        timezone, durationMinutes, meetingMethod, meetingPurpose,
         projectDescription || null, value.idempotencyKey || null],
    );

    const emailPayload = {
      clientName,
      clientEmail,
      preferredDate: value.preferredDate,
      preferredTime: value.preferredTime,
      timezone,
      durationMinutes,
      meetingMethod,
      meetingPurpose,
      projectDescription,
    };

    try {
      await deliverEmail(emailPayload);
      await pool.query(
        "UPDATE appointment_requests SET email_status = 'sent' WHERE id = ?",
        [result.insertId],
      );
      return sendSuccess(res, 201, {
        appointmentId: result.insertId,
        status: "pending",
        emailStatus: "sent",
        message: "Your appointment request has been sent to Zelalem. Your meeting is not confirmed until he reviews and confirms your request.",
      });
    } catch (error) {
      await pool.query(
        "UPDATE appointment_requests SET email_status = 'failed' WHERE id = ?",
        [result.insertId],
      );
      console.error("Appointment SMTP delivery failed", { name: error.name });
      return sendSuccess(res, 201, {
        appointmentId: result.insertId,
        status: "pending",
        emailStatus: "failed",
        message: "Your appointment request was saved, but email notification could not be sent.",
      });
    }
  };
}
