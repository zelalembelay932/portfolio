import { env } from "../config/env.js";
import { contactSchema, contactSubjectLabels } from "../validators/contact.validator.js";
import { consumeRateLimit, requestIdentifier } from "../services/rateLimit.service.js";
import { sendContactEmail } from "../services/email.service.js";
import { sendError, sendSuccess } from "../utils/response.js";

export function createContactController(pool, deliverEmail = sendContactEmail) {
  return async function contact(req, res) {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return sendError(res, 400, "invalid_request", "Please check the form fields and try again.");
    }

    const payload = parsed.data;
    const rateLimit = await consumeRateLimit({
      pool,
      secret: env.RATE_LIMIT_SECRET,
      identifier: requestIdentifier(req, payload.email),
      endpoint: "contact",
      maxRequests: 5,
      windowSeconds: 15 * 60,
    });
    if (!rateLimit.allowed) {
      res.set("retry-after", String(rateLimit.retryAfterSeconds));
      return sendError(res, 429, "rate_limited", "Too many messages. Please try again later.", {
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      });
    }

    try {
      await deliverEmail({
        ...payload,
        subjectLabel: contactSubjectLabels[payload.subject],
      });
      return sendSuccess(res, 202, {
        message: "Your message was sent successfully.",
      });
    } catch (error) {
      console.error("Contact SMTP delivery failed", { name: error.name });
      return sendError(res, 502, "service_unavailable", "The message could not be sent. Please try again later.");
    }
  };
}
