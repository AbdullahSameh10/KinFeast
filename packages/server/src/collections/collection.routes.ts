import { Router } from "express";

import { authenticateToken } from "../auth/auth.middleware.js";
import {
  addRecipeController,
  createCollectionController,
  deleteCollectionController,
  getCollectionController,
  getPublicCollectionController,
  listCollectionsController,
  membershipsController,
  removeRecipeController,
  updateCollectionController,
} from "./collection.controller.js";

const router = Router();

// Public: a shared collection page. Declared before the auth-guarded routes.
router.get("/public/:id", getPublicCollectionController);

router.get("/", authenticateToken, listCollectionsController);
router.post("/", authenticateToken, createCollectionController);
router.get("/recipe/:recipeId", authenticateToken, membershipsController);
router.get("/:id", authenticateToken, getCollectionController);
router.patch("/:id", authenticateToken, updateCollectionController);
router.delete("/:id", authenticateToken, deleteCollectionController);
router.post("/:id/recipes", authenticateToken, addRecipeController);
router.delete(
  "/:id/recipes/:recipeId",
  authenticateToken,
  removeRecipeController,
);

export default router;
