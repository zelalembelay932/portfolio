import { z } from "zod";

export const chatSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    text: z.string().trim().min(1).max(2000).transform((value) => value.normalize("NFC")),
  })).min(1).max(11),
  website: z.string().trim().max(200).optional().default(""),
}).superRefine((value, context) => {
  if (value.website) context.addIssue({ code: "custom", message: "Submission rejected." });
});
