import test from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { createChatController } from "../src/controllers/chat.controller.js";

test("chat HTTP disconnect aborts the Gemini signal and skips response writes", async () => {
  let signal;
  let resolveStarted;
  const started = new Promise((resolve) => {
    resolveStarted = resolve;
  });
  const pool = {
    async getConnection() {
      return {
        async beginTransaction() {},
        async query(sql) {
          if (sql.includes("SELECT request_count")) return [[]];
          return [{ affectedRows: 1 }];
        },
        async commit() {},
        async rollback() {},
        release() {},
      };
    },
  };
  const generateReply = async (_messages, options) => {
    signal = options.signal;
    resolveStarted();
    await new Promise((resolve) => {
      signal.addEventListener("abort", resolve, { once: true });
    });
    return { ok: false, reason: "client_cancelled" };
  };
  const req = new EventEmitter();
  req.body = { messages: [{ role: "user", text: "What does Zelalem build?" }] };
  req.ip = "127.0.0.1";
  req.headers = {};

  const res = new EventEmitter();
  res.writableEnded = false;
  res.destroyed = false;
  res.statusCode = null;
  res.status = function status(code) {
    this.statusCode = code;
    return this;
  };
  res.set = function set() { return this; };
  res.json = function json() {
    this.writableEnded = true;
    return this;
  };

  const pendingResponse = createChatController(pool, generateReply)(req, res);
  await started;
  res.destroyed = true;
  res.emit("close");
  await pendingResponse;

  assert.equal(signal.aborted, true);
  assert.equal(res.statusCode, null);
});
