import { z } from "zod";

export const contactSubjectLabels = {
  wordpress: "WordPress Website",
  woocommerce: "WooCommerce / E-Commerce",
  webapp: "Web Application",
  database: "Database Design",
  ai: "AI-Powered Application",
  maintenance: "Website Maintenance",
  other: "Other / General",
};

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120).transform((value) => value.normalize("NFC")),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  subject: z.enum(["wordpress", "woocommerce", "webapp", "database", "ai", "maintenance", "other"]),
  message: z.string().trim().min(10).max(5000).transform((value) => value.normalize("NFC")),
  website: z.string().trim().max(200).optional().default(""),
}).superRefine((value, context) => {
  if (value.website) {
    context.addIssue({ code: "custom", message: "Submission rejected." });
  }
});
