import { Router } from "express";
import pool from "../config/database.js";
import { rateLimitStore } from "../config/security.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      success: true,
      message: "Recipe platform API is running",
      database: "connected",
      rateLimitStore,
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    res.status(500).json({
      success: false,
      message: "Recipe platform API is running",
      database: "disconnected",
      rateLimitStore,
    });
  }
});

export default router;
