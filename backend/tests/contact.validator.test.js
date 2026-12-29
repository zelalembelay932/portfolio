import test from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "../src/validators/contact.validator.js";

test("accepts a valid contact submission", () => {
  const result = contactSchema.safeParse({
    name: "Client Name",
    email: "client@example.com",
    subject: "wordpress",
    message: "I need a WordPress website.",
    website: "",
  });
  assert.equal(result.success, true);
});

test("rejects a filled honeypot", () => {
  const result = contactSchema.safeParse({
    name: "Client Name",
    email: "client@example.com",
    subject: "wordpress",
    message: "I need a WordPress website.",
    website: "spam",
  });
  assert.equal(result.success, false);
});

test("rejects invalid email and subject", () => {
  assert.equal(contactSchema.safeParse({
    name: "Client",
    email: "not-email",
    subject: "unknown",
    message: "A valid message",
    website: "",
  }).success, false);
});
