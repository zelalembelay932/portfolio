import crypto from "node:crypto";

export function hashIdentifier(identifier, secret) {
  return crypto.createHmac("sha256", secret).update(identifier).digest("hex");
}

export function requestIdentifier(req, fallbackEmail) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip = typeof forwarded === "string"
    ? forwarded.split(",")[0].trim()
    : req.ip;
  if (ip) return `ip:${ip}`;
  return `email:${String(fallbackEmail || "").toLowerCase()}`;
}

export async function consumeRateLimit({
  pool,
  secret,
  identifier,
  endpoint,
  maxRequests,
  windowSeconds,
}) {
  if (!secret || secret.length < 32) {
    throw Object.assign(new Error("Rate-limit secret is not configured."), { status: 503 });
  }

  const identifierHash = hashIdentifier(identifier, secret);
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.query(
      `SELECT request_count, window_started_at
       FROM rate_limits
       WHERE identifier_hash = ? AND endpoint = ?
       FOR UPDATE`,
      [identifierHash, endpoint],
    );

    const now = new Date();
    const row = rows[0];
    const windowStarted = row ? new Date(row.window_started_at) : null;
    const expired = !windowStarted ||
      now.getTime() - windowStarted.getTime() >= windowSeconds * 1000;
    let count = expired ? 1 : Number(row.request_count) + 1;
    let started = expired ? now : windowStarted;

    await connection.query(
      `INSERT INTO rate_limits
        (identifier_hash, endpoint, request_count, window_started_at)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        request_count = VALUES(request_count),
        window_started_at = VALUES(window_started_at),
        updated_at = CURRENT_TIMESTAMP`,
      [identifierHash, endpoint, count, toUtcDateTime(started)],
    );

    await connection.commit();
    const allowed = count <= maxRequests;
    const retryAfterSeconds = allowed
      ? 0
      : Math.max(1, Math.ceil((started.getTime() + windowSeconds * 1000 - now.getTime()) / 1000));
    return { allowed, retryAfterSeconds, identifierHash };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

function toUtcDateTime(date) {
  return date.toISOString().slice(0, 23).replace("T", " ");
}
