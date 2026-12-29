import test from "node:test";
import assert from "node:assert/strict";
import { hashIdentifier } from "../src/services/rateLimit.service.js";

test("HMAC identifier is stable and does not contain the raw identifier", () => {
  const secret = "replace-with-a-dedicated-rate-limit-secret";
  const identifier = "ip:203.0.113.10";
  const hash = hashIdentifier(identifier, secret);
  assert.equal(hash, hashIdentifier(identifier, secret));
  assert.equal(hash.length, 64);
  assert.equal(hash.includes(identifier), false);
});
