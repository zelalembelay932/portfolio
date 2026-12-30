import { Router } from "express";
import { createChatController } from "../controllers/chat.controller.js";

export function createChatRoutes(pool) {
  const router = Router();
  router.post("/api/chat", createChatController(pool));
  router.post("/api/chat/stream", createChatController(pool, undefined, undefined, true));
  return router;
}
