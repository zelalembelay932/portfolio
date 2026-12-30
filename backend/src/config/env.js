import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  FRONTEND_URL: z.string().url().default("https://zelalem.tech"),
  ALLOWED_ORIGINS: z.string().optional().default("http://localhost:8080,https://zelalem.tech"),
  DATABASE_URL: z.string().optional(),
  DB_HOST: z.string().optional().default("127.0.0.1"),
  DB_PORT: z.coerce.number().int().positive().optional().default(3306),
  DB_NAME: z.string().optional(),
  DB_USER: z.string().optional(),
  DB_PASSWORD: z.string().optional(),
  RATE_LIMIT_SECRET: z.string().min(32).optional(),
  SMTP_HOST: z.string().optional().default("smtp.hostinger.com"),
  SMTP_PORT: z.coerce.number().int().positive().optional().default(465),
  SMTP_SECURE: z.enum(["true", "false"]).optional().default("true"),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
  SMTP_FROM: z.string().optional(),
  CONTACT_TO_EMAIL: z.string().email().optional().default("zelalembelay932@gmail.com"),
  SMTP_VERIFY_ON_STARTUP: z.enum(["true", "false"]).optional().default("false"),
  GEMINI_API_KEY: z.string().optional(),
  GEMINI_MODEL_PRIMARY: z.string().optional().default("gemini-4-hydrogen"),
  GEMINI_MODEL_FALLBACK_1: z.string().optional().default("gemini-3.8-flash"),
  GEMINI_MODEL_FALLBACK_2: z.string().optional().default("gemini-3.5-flash-lite"),
  GEMINI_TOTAL_TIMEOUT_MS: z.coerce.number().int().positive().optional().default(10000),
  GEMINI_PER_MODEL_TIMEOUT_MS: z.coerce.number().int().positive().optional().default(4000),
  GEMINI_MAX_OUTPUT_TOKENS: z.coerce.number().int().positive().optional().default(250),
  GEMINI_THINKING_LEVEL: z.enum(["LOW", "MEDIUM"]).optional().default("LOW"),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Invalid environment configuration: ${parsed.error.issues.map((issue) => issue.path.join(".")).join(", ")}`);
}

export const env = parsed.data;
export const allowedOrigins = env.ALLOWED_ORIGINS
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
