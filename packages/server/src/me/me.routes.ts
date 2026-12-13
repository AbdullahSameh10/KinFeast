import { Router } from "express";

import { authenticateToken, requireRole } from "../auth/auth.middleware.js";
import {
  getMyFavoritesController,
  getMyFollowingController,
  getMyReviewsController,
} from "./me.controller.js";
import { getChefAnalyticsController } from "../chefs/chefAnalytics.controller.js";

const router = Router();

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
