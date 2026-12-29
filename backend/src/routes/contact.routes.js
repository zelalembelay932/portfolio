import { Router } from "express";
import { createContactController } from "../controllers/contact.controller.js";

export function createContactRoutes(pool) {
  const router = Router();
  router.post("/api/contact", createContactController(pool));
  return router;
}
