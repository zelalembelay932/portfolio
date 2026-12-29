import { env } from "../config/env.js";
import { chatSchema } from "../validators/chat.validator.js";
import { consumeRateLimit, requestIdentifier } from "../services/rateLimit.service.js";
import { generatePortfolioReply } from "../services/gemini.service.js";
import { sendError, sendSuccess } from "../utils/response.js";

export function createChatController(pool, generateReply = generatePortfolioReply) {
  return async function chat(req, res) {
    const parsed = chatSchema.safeParse(req.body);
    if (!parsed.success) {
      return sendError(res, 400, "invalid_request", "Please check the chat message and try again.");
    }

    const rateLimit = await consumeRateLimit({
      pool,
      secret: env.RATE_LIMIT_SECRET,
      identifier: requestIdentifier(req, ""),
      endpoint: "chat",
      maxRequests: 20,
      windowSeconds: 60 * 10,
    });
    if (!rateLimit.allowed) {
      res.set("retry-after", String(rateLimit.retryAfterSeconds));
      return sendError(res, 429, "rate_limited", "Too many chat requests. Please try again shortly.", {
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      });
    }

    const clientController = new AbortController();
    const abortOnRequestAbort = () => clientController.abort();
    const abortOnResponseClose = () => {
      if (!res.writableEnded) clientController.abort();
    };
    req.once("aborted", abortOnRequestAbort);
    res.once("close", abortOnResponseClose);

    let result;
    try {
      result = await generateReply(parsed.data.messages, {
        signal: clientController.signal,
      });
    } finally {
      req.removeListener("aborted", abortOnRequestAbort);
      res.removeListener("close", abortOnResponseClose);
    }

    if (clientController.signal.aborted || res.destroyed || res.writableEnded) {
      return;
    }
    if (!result.ok) {
      if (result.reason === "authentication") {
        console.error("Gemini authentication failed");
        return sendError(res, 503, "service_unavailable", "I'm temporarily unable to respond. Please try again shortly or contact Zelalem directly.");
      }
      return sendError(res, 503, "service_unavailable", "I'm temporarily unable to respond. Please try again shortly or contact Zelalem directly.");
    }

    return sendSuccess(res, 200, { reply: result.reply });
  };
}
