import test from "node:test";
import assert from "node:assert/strict";
import { appointmentSchema } from "../src/validators/appointment.validator.js";

test("accepts a complete explicit appointment request", () => {
  const result = appointmentSchema.safeParse({
    name: "Client Name",
    email: "client@example.com",
    preferredDate: "2099-12-31",
    preferredTime: "14:30",
    timeZone: "UTC",
    meetingDuration: 30,
    meetingMethod: "google_meet",
    meetingPurpose: "Project discussion",
    details: "Discuss a portfolio project.",
    confirmed: true,
    website: "",
  });
  assert.equal(result.success, true);
});

test("accepts the reported Africa/Nairobi Zoom appointment payload", () => {
  const result = appointmentSchema.safeParse({
    name: "Zele Belay",
    email: "zelebelay19@gmail.com",
    preferredDate: "2026-12-30",
    preferredTime: "16:30",
    timeZone: "Africa/Nairobi",
    meetingDuration: 30,
    meetingMethod: "zoom",
    meetingPurpose: "testing",
    details: "testing email",
    confirmed: true,
    website: "",
  });
  assert.equal(result.success, true);
});

test("rejects past dates", () => {
  const result = appointmentSchema.safeParse({
    name: "Client Name",
    email: "client@example.com",
    preferredDate: "2000-01-01",
    preferredTime: "14:30",
    timeZone: "UTC",
    meetingDuration: 30,
    meetingMethod: "zoom",
    meetingPurpose: "Project discussion",
    confirmed: true,
  });
  assert.equal(result.success, false);
});

test("rejects malformed time and duration", () => {
  const result = appointmentSchema.safeParse({
    name: "Client Name",
    email: "client@example.com",
    preferredDate: "2099-12-31",
    preferredTime: "25:99",
    timeZone: "UTC",
    meetingDuration: 20,
    meetingMethod: "phone",
    meetingPurpose: "Project discussion",
    confirmed: true,
  });
  assert.equal(result.success, false);
});
