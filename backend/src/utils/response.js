export function sendSuccess(res, status, data) {
  return res.status(status).json({ success: true, ...data });
}

export function sendError(res, status, error, message, extra = {}) {
  return res.status(status).json({
    success: false,
    error,
    message,
    ...extra,
  });
}
