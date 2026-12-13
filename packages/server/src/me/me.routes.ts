import { Router } from "express";

import { authenticateToken } from "../auth/auth.middleware.js";
import {
  getMyFavoritesController,
  getMyFollowingController,
  getMyReviewsController,
} from "./me.controller.js";

const router = Router();

router.get("/favorites", authenticateToken, getMyFavoritesController);
router.get("/reviews", authenticateToken, getMyReviewsController);
router.get("/following", authenticateToken, getMyFollowingController);

export default router;
