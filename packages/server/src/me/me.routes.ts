import { Router } from "express";

import { authenticateToken, requireRole } from "../auth/auth.middleware.js";
import {
  deleteAccountController,
  exportAccountController,
  getMyFavoritesController,
  getMyFollowingController,
  getMyReviewsController,
} from "./me.controller.js";
import { getChefAnalyticsController } from "../chefs/chefAnalytics.controller.js";
import apiKeyRoutes from "../public-api/apiKey.routes.js";

const router = Router();

router.use("/api-keys", apiKeyRoutes);

router.get("/export", authenticateToken, exportAccountController);

router.delete("/account", authenticateToken, deleteAccountController);

router.get("/favorites", authenticateToken, getMyFavoritesController);
router.get("/reviews", authenticateToken, getMyReviewsController);
router.get("/following", authenticateToken, getMyFollowingController);
router.get(
  "/analytics",
  authenticateToken,
  requireRole("chef"),
  getChefAnalyticsController,
);

export default router;
