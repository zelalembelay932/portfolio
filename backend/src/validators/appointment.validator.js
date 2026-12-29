import { z } from "zod";
import { DateTime } from "luxon";

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const timeSchema = z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/);

export const appointmentSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferredTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  timeZone: z.string().trim().min(1).max(100),
  meetingDuration: z.coerce.number().int(),
  meetingMethod: z.enum(["google_meet", "zoom", "phone", "whatsapp"]),
  meetingPurpose: z.string().trim().min(1).max(120),
  projectDescription: z.string().trim().max(3000).optional().default(""),
  details: z.string().trim().max(3000).optional().default(""),
  confirmed: z.literal(true),
  idempotencyKey: z.string().regex(/^[a-zA-Z0-9_-]{16,128}$/).optional(),
  website: z.string().trim().max(200).optional().default(""),
}).superRefine((value, context) => {
  if (value.website) context.addIssue({ code: "custom", message: "Submission rejected." });
  if (![15, 30, 45, 60, 90].includes(value.meetingDuration)) {
    context.addIssue({ code: "custom", path: ["meetingDuration"], message: "Invalid duration." });
  }

  if (!dateSchema.safeParse(value.preferredDate).success) return;
  const zoned = DateTime.fromISO(`${value.preferredDate}T${value.preferredTime}`, {
    zone: value.timeZone,
  });
  if (!zoned.isValid) {
    context.addIssue({ code: "custom", path: ["preferredDate"], message: "Invalid date." });
  } else if (zoned.toMillis() <= Date.now()) {
    context.addIssue({ code: "custom", path: ["preferredDate"], message: "Past dates are not allowed." });
  }
  if (!timeSchema.safeParse(value.preferredTime).success) {
    context.addIssue({ code: "custom", path: ["preferredTime"], message: "Invalid time." });
  }
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value.timeZone }).format();
  } catch {
    context.addIssue({ code: "custom", path: ["timezone"], message: "Invalid time zone." });
  }
});
