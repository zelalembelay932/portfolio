import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env, allowedOrigins } from "./config/env.js";
import { createDatabasePool } from "./config/database.js";
import { createHealthRoutes } from "./routes/health.routes.js";
import { createContactRoutes } from "./routes/contact.routes.js";
import { createAppointmentRoutes } from "./routes/appointment.routes.js";
import { createChatRoutes } from "./routes/chat.routes.js";
import { verifyEmailTransport, createEmailTransport } from "./services/email.service.js";
import { notFoundMiddleware, errorMiddleware } from "./middleware/error.middleware.js";

const app = express();
const pool = createDatabasePool();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(null, false);
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["content-type"],
  maxAge: 600,
}));
app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: false, limit: "32kb" }));

app.use(createHealthRoutes(pool));
app.use(createContactRoutes(pool));
app.use(createAppointmentRoutes(pool));
app.use(createChatRoutes(pool));
app.use(notFoundMiddleware);
app.use(errorMiddleware);

const server = app.listen(env.PORT, () => {
  console.log(`Portfolio API listening on port ${env.PORT}`);
});

if (env.SMTP_VERIFY_ON_STARTUP === "true") {
  verifyEmailTransport(createEmailTransport()).then(
    () => console.log("SMTP configuration verified."),
    (error) => console.error("SMTP verification failed.", { name: error.name }),
  );
}

async function shutdown(signal) {
  console.log(`Received ${signal}; shutting down gracefully`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
