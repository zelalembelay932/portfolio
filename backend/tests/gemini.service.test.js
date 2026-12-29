import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyGeminiError,
  generatePortfolioReply,
  isRetryableGeminiStatus,
} from "../src/services/gemini.service.js";

test("retryable Gemini errors include quota, unavailable, and timeout statuses", () => {
  assert.equal(isRetryableGeminiStatus(429), false);
  assert.equal(isRetryableGeminiStatus(429, "quota exhausted for this model"), true);
  assert.equal(isRetryableGeminiStatus(404), true);
  assert.equal(isRetryableGeminiStatus(500), true);
  assert.equal(isRetryableGeminiStatus(503), true);
  assert.equal(isRetryableGeminiStatus(504), true);
});

test("authentication and invalid request errors are not retried", () => {
  assert.equal(isRetryableGeminiStatus(401), false);
  assert.equal(isRetryableGeminiStatus(403), false);
  assert.equal(isRetryableGeminiStatus(400), false);
});

test("classifies authentication and malformed requests as non-switchable", () => {
  assert.equal(classifyGeminiError(401), "authentication");
  assert.equal(classifyGeminiError(403), "authentication");
  assert.equal(classifyGeminiError(400), "invalid_request");
});

test("classifies model-specific 429 separately from global quota", () => {
  assert.equal(classifyGeminiError(429, "Resource exhausted for this model"), "model_quota");
  assert.equal(classifyGeminiError(429, "Quota exceeded for project and billing"), "global_quota");
  assert.equal(classifyGeminiError(429, "Resource exhausted"), "quota_unknown");
});

test("primary success returns immediately", async () => {
  let calls = 0;
  const result = await generatePortfolioReply(
    [{ role: "user", text: "What services does Zelalem offer?" }],
    {
      apiKey: "test-key",
      models: ["test-primary"],
      totalTimeoutMs: 100,
      perModelTimeoutMs: 50,
      fetchImpl: async () => {
        calls += 1;
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: "Zelalem offers WordPress and full-stack services." }] } }],
        }), { status: 200, headers: { "content-type": "application/json" } });
      },
    },
  );
  assert.equal(result.ok, true);
  assert.equal(calls, 1);
});

test("aggregate timeout never starts a fallback after the deadline", async () => {
  let calls = 0;
  const startedAt = Date.now();
  const result = await generatePortfolioReply(
    [{ role: "user", text: "What skills does Zelalem have?" }],
    {
      apiKey: "test-key",
      models: ["test-primary"],
      totalTimeoutMs: 30,
      perModelTimeoutMs: 20,
      fetchImpl: async (_url, request) => {
        calls += 1;
        await new Promise((resolve, reject) => {
          if (request.signal.aborted) {
            reject(new DOMException("Aborted", "AbortError"));
            return;
          }
          request.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), { once: true });
          setTimeout(resolve, 100);
        });
        return new Response("late", { status: 200 });
      },
    },
  );
  assert.equal(result.ok, false);
  assert.equal(calls, 1);
  assert.equal(result.reason, "deadline_exceeded");
  assert.ok(Date.now() - startedAt < 100);
});

test("authentication is returned without fallback attempts", async () => {
  let calls = 0;
  const result = await generatePortfolioReply(
    [{ role: "user", text: "Tell me about Zelalem." }],
    {
      apiKey: "test-key",
      models: ["test-primary"],
      totalTimeoutMs: 100,
      perModelTimeoutMs: 50,
      fetchImpl: async () => {
        calls += 1;
        return new Response(JSON.stringify({ error: { message: "API key invalid" } }), {
          status: 401,
          headers: { "content-type": "application/json" },
        });
      },
    },
  );
  assert.equal(result.reason, "authentication");
  assert.equal(calls, 1);
});

test("model-specific 503 falls back to the next configured model", async () => {
  const attempts = [];
  const result = await generatePortfolioReply(
    [{ role: "user", text: "What services does Zelalem offer?" }],
    {
      apiKey: "test-key",
      models: ["primary", "backup"],
      totalTimeoutMs: 200,
      perModelTimeoutMs: 100,
      fetchImpl: async (url) => {
        const model = decodeURIComponent(url.split("/models/")[1].split(":")[0]);
        attempts.push(model);
        if (model === "primary") return new Response("unavailable", { status: 503 });
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: "Portfolio response." }] } }],
        }), { status: 200, headers: { "content-type": "application/json" } });
      },
    },
  );
  assert.equal(result.ok, true);
  assert.deepEqual(attempts, ["primary", "backup"]);
});

test("second backup succeeds after primary and first backup fail", async () => {
  const attempts = [];
  const result = await generatePortfolioReply(
    [{ role: "user", text: "Which projects are in Zelalem's portfolio?" }],
    {
      apiKey: "test-key",
      models: ["primary", "backup-one", "backup-two"],
      totalTimeoutMs: 300,
      perModelTimeoutMs: 100,
      fetchImpl: async (url) => {
        const model = decodeURIComponent(url.split("/models/")[1].split(":")[0]);
        attempts.push(model);
        if (model !== "backup-two") return new Response("unavailable", { status: 503 });
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: "A **Markdown** answer." }] } }],
        }), { status: 200, headers: { "content-type": "application/json" } });
      },
    },
  );
  assert.equal(result.ok, true);
  assert.equal(result.reply, "A **Markdown** answer.");
  assert.deepEqual(attempts, ["primary", "backup-one", "backup-two"]);
});

test("all configured model failures return one generic service failure", async () => {
  let calls = 0;
  const result = await generatePortfolioReply(
    [{ role: "user", text: "What projects has Zelalem built?" }],
    {
      apiKey: "test-key",
      models: ["primary", "backup-one", "backup-two"],
      totalTimeoutMs: 200,
      perModelTimeoutMs: 100,
      fetchImpl: async () => {
        calls += 1;
        return new Response("temporarily unavailable", { status: 503 });
      },
    },
  );
  assert.equal(result.ok, false);
  assert.equal(result.reason, "service_unavailable");
  assert.equal(calls, 3);
});

test("global quota failure does not retry another model", async () => {
  let calls = 0;
  const result = await generatePortfolioReply(
    [{ role: "user", text: "What does Zelalem do?" }],
    {
      apiKey: "test-key",
      models: ["primary", "backup"],
      totalTimeoutMs: 200,
      perModelTimeoutMs: 100,
      fetchImpl: async () => {
        calls += 1;
        return new Response(JSON.stringify({
          error: { message: "Project quota exceeded for billing" },
        }), { status: 429 });
      },
    },
  );
  assert.equal(result.reason, "global_quota");
  assert.equal(calls, 1);
});

test("model-specific 429 allows fallback but ambiguous quota does not", async () => {
  let modelQuotaCalls = 0;
  const modelQuotaResult = await generatePortfolioReply(
    [{ role: "user", text: "What services are available?" }],
    {
      apiKey: "test-key",
      models: ["primary", "backup"],
      totalTimeoutMs: 200,
      perModelTimeoutMs: 100,
      fetchImpl: async () => {
        modelQuotaCalls += 1;
        if (modelQuotaCalls === 1) {
          return new Response(JSON.stringify({
            error: { message: "Quota exceeded for this model" },
          }), { status: 429 });
        }
        return new Response(JSON.stringify({
          candidates: [{ content: { parts: [{ text: "Fallback response." }] } }],
        }), { status: 200, headers: { "content-type": "application/json" } });
      },
    },
  );
  assert.equal(modelQuotaResult.ok, true);
  assert.equal(modelQuotaCalls, 2);

  let unknownQuotaCalls = 0;
  const unknownQuotaResult = await generatePortfolioReply(
    [{ role: "user", text: "What services are available?" }],
    {
      apiKey: "test-key",
      models: ["primary", "backup"],
      totalTimeoutMs: 200,
      perModelTimeoutMs: 100,
      fetchImpl: async () => {
        unknownQuotaCalls += 1;
        return new Response(JSON.stringify({
          error: { message: "Resource exhausted" },
        }), { status: 429 });
      },
    },
  );
  assert.equal(unknownQuotaResult.reason, "quota_unknown");
  assert.equal(unknownQuotaCalls, 1);
});

test("per-model deadline covers response body parsing", async () => {
  const result = await generatePortfolioReply(
    [{ role: "user", text: "What does Zelalem build?" }],
    {
      apiKey: "test-key",
      models: ["primary"],
      totalTimeoutMs: 300,
      perModelTimeoutMs: 20,
      fetchImpl: async (_url, request) => new Response(new ReadableStream({
        start(controller) {
          request.signal.addEventListener("abort", () => {
            controller.error(new DOMException("Aborted", "AbortError"));
          }, { once: true });
        },
      }), { status: 200, headers: { "content-type": "application/json" } }),
    },
  );
  assert.equal(result.ok, false);
  assert.equal(result.reason, "deadline_exceeded");
});

test("client cancellation aborts the active model request", async () => {
  const clientController = new AbortController();
  let observedSignal;
  const resultPromise = generatePortfolioReply(
    [{ role: "user", text: "What services are available?" }],
    {
      apiKey: "test-key",
      models: ["primary"],
      totalTimeoutMs: 1000,
      perModelTimeoutMs: 800,
      signal: clientController.signal,
      fetchImpl: async (_url, request) => {
        observedSignal = request.signal;
        return new Promise((_resolve, reject) => {
          request.signal.addEventListener("abort", () => {
            reject(new DOMException("Aborted", "AbortError"));
          }, { once: true });
        });
      },
    },
  );
  clientController.abort();
  const result = await resultPromise;
  assert.equal(observedSignal.aborted, true);
  assert.equal(result.reason, "client_cancelled");
});

test("request retains portfolio-only system policy and six-message history", async () => {
  let payload;
  const messages = Array.from({ length: 8 }, (_, index) => ({
    role: index % 2 === 0 ? "user" : "assistant",
    text: `message ${index}`,
  }));
  const result = await generatePortfolioReply(messages, {
    apiKey: "test-key",
    models: ["test-primary"],
    totalTimeoutMs: 100,
    perModelTimeoutMs: 50,
    fetchImpl: async (_url, request) => {
      payload = JSON.parse(request.body);
      return new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: "Portfolio-only answer." }] } }],
      }), { status: 200, headers: { "content-type": "application/json" } });
    },
  });
  const policy = payload.systemInstruction.parts[0].text;
  assert.equal(payload.contents.length, 6);
  assert.match(policy, /Answer only about Zelalem's professional background/);
  assert.match(policy, /Do not answer unrelated general questions/);
  assert.equal(result.reply, "Portfolio-only answer.");
});
