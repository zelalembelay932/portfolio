import test from "node:test";
import assert from "node:assert/strict";
import { createAppointmentController } from "../src/controllers/appointment.controller.js";
import { createContactController } from "../src/controllers/contact.controller.js";

function createPool() {
  const statements = [];
  return {
    statements,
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
    async query(sql) {
      statements.push(sql);
      if (sql.includes("INSERT INTO appointment_requests")) return [{ insertId: 42 }];
      return [{ affectedRows: 1 }];
    },
  };
}

function createResponse() {
  return {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
    set() {
      return this;
    },
  };
}

function createRequest(body) {
  return {
    body,
    ip: "127.0.0.1",
    headers: {},
  };
}

test("contact controller keeps validated email delivery and success response", async () => {
  const pool = createPool();
  const response = createResponse();
  let delivered;
  const controller = createContactController(pool, async (payload) => {
    delivered = payload;
  });

  await controller(createRequest({
    name: "Client Name",
    email: "client@example.com",
    subject: "wordpress",
    message: "I need a WordPress website.",
    website: "",
  }), response);

  assert.equal(response.statusCode, 202);
  assert.equal(response.body.success, true);
  assert.equal(delivered.email, "client@example.com");
  assert.equal(delivered.subjectLabel, "WordPress Website");
});

test("appointment controller preserves booking persistence and email delivery", async () => {
  const pool = createPool();
  const response = createResponse();
  let delivered;
  const controller = createAppointmentController(pool, async (payload) => {
    delivered = payload;
  });

  await controller(createRequest({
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
  }), response);

  assert.equal(response.statusCode, 201);
  assert.equal(response.body.appointmentId, 42);
  assert.equal(response.body.emailStatus, "sent");
  assert.ok(pool.statements.some((sql) => sql.includes("INSERT INTO appointment_requests")));
  assert.equal(delivered.clientEmail, "client@example.com");
  assert.equal(delivered.projectDescription, "Discuss a portfolio project.");
});
