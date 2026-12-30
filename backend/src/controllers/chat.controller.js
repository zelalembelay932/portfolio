import { env } from "../config/env.js";
import { chatSchema } from "../validators/chat.validator.js";
import { consumeRateLimit, requestIdentifier } from "../services/rateLimit.service.js";
import { generatePortfolioReply, streamPortfolioReply } from "../services/gemini.service.js";
import { sendError, sendSuccess } from "../utils/response.js";

export function createChatController(
  pool,
  generateReply = generatePortfolioReply,
  generateStreamReply = streamPortfolioReply,
  streaming = false,
) {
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
      if (streaming) {
        res.status(200);
        res.set("content-type", "text/event-stream; charset=utf-8");
        res.set("cache-control", "no-cache, no-transform");
        res.set("connection", "keep-alive");
        res.set("x-accel-buffering", "no");
        res.flushHeaders?.();
        result = await generateStreamReply(parsed.data.messages, {
          signal: clientController.signal,
          onToken(text) {
            if (!clientController.signal.aborted && !res.destroyed && !res.writableEnded) {
              res.write(`event: delta\ndata: ${JSON.stringify({ text })}\n\n`);
            }
          },
        });
      } else {
        result = await generateReply(parsed.data.messages, {
          signal: clientController.signal,
        });
      }
    } catch (error) {
      if (!streaming) throw error;
      console.error("Gemini stream controller failed", {
        failureCategory: "controller_error",
        name: error instanceof Error ? error.name : "UnknownError",
      });
      if (!clientController.signal.aborted && !res.destroyed && !res.writableEnded) {
        res.write(`event: error\ndata: ${JSON.stringify({
          code: "service_unavailable",
          message: "I'm temporarily unable to respond. Please try again shortly or contact Zelalem directly.",
        })}\n\n`);
        res.end();
      }
      return;
    } finally {
      req.removeListener("aborted", abortOnRequestAbort);
      res.removeListener("close", abortOnResponseClose);
    }

    if (clientController.signal.aborted || res.destroyed || res.writableEnded) {
      return;
    }
    if (!result.ok) {
      if (streaming) {
        res.write(`event: error\ndata: ${JSON.stringify({
          code: "service_unavailable",
          message: "I'm temporarily unable to respond. Please try again shortly or contact Zelalem directly.",
        })}\n\n`);
        return res.end();
      }
      return sendError(res, 503, "service_unavailable", "I'm temporarily unable to respond. Please try again shortly or contact Zelalem directly.");
    }

    if (streaming) {
      res.write("event: done\ndata: {}\n\n");
      return res.end();
    }

    return sendSuccess(res, 200, { reply: result.reply });
  };
}
