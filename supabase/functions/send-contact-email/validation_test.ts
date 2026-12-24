import { assertEquals } from "jsr:@std/assert@1";
import { validateContactSubmission } from "./validation.ts";

const validSubmission = {
  name: "  Zelalem Belay  ",
  email: " client@example.com ",
  subject: "wordpress",
  message: "I would like to discuss a website project.",
};

Deno.test("validates and normalizes a contact submission", () => {
  assertEquals(validateContactSubmission(validSubmission), {
    ok: true,
    value: {
      name: "Zelalem Belay",
      email: "client@example.com",
      subject: "wordpress",
      message: "I would like to discuss a website project.",
    },
  });
});

Deno.test("rejects invalid addresses and unsupported subjects", () => {
  assertEquals(
    validateContactSubmission({ ...validSubmission, email: "not-an-email" }),
    { ok: false, reason: "invalid" },
  );
  assertEquals(
    validateContactSubmission({ ...validSubmission, subject: "unlisted" }),
    { ok: false, reason: "invalid" },
  );
});

Deno.test("rejects honeypot submissions", () => {
  assertEquals(
    validateContactSubmission({ ...validSubmission, website: "spam link" }),
    { ok: false, reason: "spam" },
  );
});

Deno.test("rejects oversized messages", () => {
  assertEquals(
    validateContactSubmission({ ...validSubmission, message: "x".repeat(5001) }),
    { ok: false, reason: "invalid" },
  );
});
