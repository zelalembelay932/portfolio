import { Router } from "express";
import { createAppointmentController } from "../controllers/appointment.controller.js";

export function createAppointmentRoutes(pool) {
  const router = Router();
  router.post("/api/appointments", createAppointmentController(pool));
  return router;
}
