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

test("chat streaming writes token events and one completion event", async () => {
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
  const req = new EventEmitter();
  req.body = { messages: [{ role: "user", text: "What does Zelalem build?" }] };
  req.ip = "127.0.0.1";
  req.headers = {};

  const res = new EventEmitter();
  res.writableEnded = false;
  res.destroyed = false;
  res.statusCode = null;
  res.events = "";
  res.status = function status(code) {
    this.statusCode = code;
    return this;
  };
  res.set = function set() { return this; };
  res.write = function write(value) {
    this.events += value;
    return true;
  };
  res.end = function end() {
    this.writableEnded = true;
    return this;
  };

  const streamReply = async (_messages, { onToken }) => {
    onToken("Zelalem builds ");
    onToken("full-stack applications.");
    return { ok: true, reply: "Zelalem builds full-stack applications." };
  };
  await createChatController(pool, undefined, streamReply, true)(req, res);

  assert.equal(res.statusCode, 200);
  assert.match(res.events, /event: delta\ndata: \{"text":"Zelalem builds "\}/);
  assert.equal((res.events.match(/event: done/g) ?? []).length, 1);
  assert.doesNotMatch(res.events, /event: error/);
});

test("chat streaming emits a generic error event after an interrupted stream", async () => {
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
  const req = new EventEmitter();
  req.body = { messages: [{ role: "user", text: "What does Zelalem build?" }] };
  req.ip = "127.0.0.1";
  req.headers = {};

  const res = new EventEmitter();
  res.writableEnded = false;
  res.destroyed = false;
  res.status = function status() { return this; };
  res.set = function set() { return this; };
  res.write = function write(value) {
    this.events = (this.events ?? "") + value;
    return true;
  };
  res.end = function end() {
    this.writableEnded = true;
    return this;
  };
  const streamReply = async (_messages, { onToken }) => {
    onToken("Partial answer");
    return { ok: false, reason: "stream_interrupted", partial: true };
  };

  await createChatController(pool, undefined, streamReply, true)(req, res);

  assert.match(res.events, /event: delta/);
  assert.match(res.events, /event: error/);
  assert.doesNotMatch(res.events, /stream_interrupted|stack|credential/i);
  assert.equal(res.writableEnded, true);
});
