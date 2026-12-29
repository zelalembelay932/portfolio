export function notFoundMiddleware(req, res) {
  return res.status(404).json({
    success: false,
    error: "not_found",
    message: "The requested API endpoint was not found.",
  });
}

export function errorMiddleware(error, req, res, next) {
  void next;
  const status = Number.isInteger(error.status) ? error.status : 500;
  console.error("API request failed", {
    method: req.method,
    path: req.path,
    status,
    name: error.name,
  });
  return res.status(status).json({
    success: false,
    error: status >= 500 ? "server_error" : "bad_request",
    message: status >= 500
      ? "The service is temporarily unavailable. Please try again."
      : error.message,
  });
}
