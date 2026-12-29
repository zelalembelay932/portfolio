import { Router } from "express";

export function createHealthRoutes(pool) {
  const router = Router();

  router.get("/api/health", async (_req, res, next) => {
    try {
      await pool.query("SELECT 1");
      return res.status(200).json({ success: true, status: "ok", database: "ok" });
    } catch (error) {
      next(error);
    }
  });

  return router;
}
