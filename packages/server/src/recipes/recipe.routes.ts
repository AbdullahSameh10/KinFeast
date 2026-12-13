import { Router } from "express";
import {
  createRecipeController,
  getRecipeBySlug,
  getRecipes,
  getTrendingRecipesController,
  updateRecipeController,
  searchRecipesByIngredientsController,
  getMyRecipesController,
  getMyRecipeController,
  deleteRecipeController,
} from "./recipe.controller.js";
import { authenticateToken, requireRole } from "../auth/auth.middleware.js";
import { requireRecipeOwner } from "../auth/ownership.middleware.js";

const router = Router();

router.get("/", getRecipes);

router.get("/trending", getTrendingRecipesController);

router.get(
  "/search-by-ingredients",
  searchRecipesByIngredientsController,
);

router.get(
  "/mine",
  authenticateToken,
  requireRole("chef"),
  getMyRecipesController,
);

router.get(
  "/mine/:id",
  authenticateToken,
  requireRole("chef"),
  getMyRecipeController,
);

router.delete(
  "/:id",
  authenticateToken,
  requireRole("chef"),
  requireRecipeOwner,
  deleteRecipeController,
);

router.get("/:slug", getRecipeBySlug);

router.post(
  "/",
  authenticateToken,
  requireRole("chef"),
  createRecipeController,
);

router.patch(
  "/:id",
  authenticateToken,
  requireRole("chef"),
  requireRecipeOwner,
  updateRecipeController,
);

export default router;
