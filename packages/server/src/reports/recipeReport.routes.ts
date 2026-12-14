import { Router } from "express";

import { authenticateToken } from "../auth/auth.middleware.js";
import { reportRecipeController } from "./recipeReport.controller.js";

const router = Router();

router.post("/recipes/:id/report", authenticateToken, reportRecipeController);

export default router;
