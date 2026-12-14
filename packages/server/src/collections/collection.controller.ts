import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import {
  addRecipeToCollection,
  createCollection,
  deleteCollection,
  getCollectionForUser,
  getCollectionRecipes,
  getPublicCollection,
  listCollectionMemberships,
  listCollections,
  removeRecipeFromCollection,
  updateCollection,
} from "./collection.service.js";

const ERRORS: Record<string, [number, string]> = {
  COLLECTION_NAME_INVALID: [400, "Give the collection a name of 1 to 60 characters."],
  COLLECTION_NAME_TAKEN: [409, "You already have a collection with that name."],
  COLLECTION_LIMIT_REACHED: [400, "You have reached the maximum number of collections."],
  COLLECTION_NOT_FOUND: [404, "Collection not found."],
  COLLECTION_FULL: [400, "That collection is full."],
  RECIPE_NOT_FOUND: [404, "Recipe not found."],
};

const fail = (res: Response, error: unknown, fallback: string) => {
  if (error instanceof Error && ERRORS[error.message]) {
    const [status, message] = ERRORS[error.message];
    res.status(status).json({ success: false, message });
    return;
  }

  console.error(fallback, error);
  res.status(500).json({ success: false, message: fallback });
};

export const listCollectionsController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const collections = await listCollections(req.user!.userId);
    res.status(200).json({ success: true, collections });
  } catch (error) {
    fail(res, error, "Unable to load your collections.");
  }
};

export const getCollectionController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const collection = await getCollectionForUser(
      req.user!.userId,
      String(req.params.id),
    );

    if (!collection) {
      res.status(404).json({ success: false, message: "Collection not found." });
      return;
    }

    const recipes = await getCollectionRecipes(String(req.params.id));

    res.status(200).json({ success: true, collection, recipes });
  } catch (error) {
    fail(res, error, "Unable to load that collection.");
  }
};

export const getPublicCollectionController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const collection = await getPublicCollection(String(req.params.id));

    if (!collection) {
      res.status(404).json({ success: false, message: "Collection not found." });
      return;
    }

    const recipes = await getCollectionRecipes(String(req.params.id));

    res.status(200).json({ success: true, collection, recipes });
  } catch (error) {
    fail(res, error, "Unable to load that collection.");
  }
};

export const createCollectionController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const collection = await createCollection(req.user!.userId, req.body ?? {});
    res.status(201).json({ success: true, collection });
  } catch (error) {
    fail(res, error, "Unable to create the collection.");
  }
};

export const updateCollectionController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const collection = await updateCollection(
      req.user!.userId,
      String(req.params.id),
      req.body ?? {},
    );

    res.status(200).json({ success: true, collection });
  } catch (error) {
    fail(res, error, "Unable to update the collection.");
  }
};

export const deleteCollectionController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const deleted = await deleteCollection(
      req.user!.userId,
      String(req.params.id),
    );

    if (!deleted) {
      res.status(404).json({ success: false, message: "Collection not found." });
      return;
    }

    res.status(200).json({ success: true });
  } catch (error) {
    fail(res, error, "Unable to delete the collection.");
  }
};

export const addRecipeController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const recipeId = String(req.body?.recipeId ?? "");

    if (!recipeId) {
      res.status(400).json({ success: false, message: "Recipe ID is required." });
      return;
    }

    const saved = await addRecipeToCollection(
      req.user!.userId,
      String(req.params.id),
      recipeId,
    );

    res.status(201).json({ success: true, saved });
  } catch (error) {
    fail(res, error, "Unable to save that recipe.");
  }
};

export const removeRecipeController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    await removeRecipeFromCollection(
      req.user!.userId,
      String(req.params.id),
      String(req.params.recipeId),
    );

    res.status(200).json({ success: true });
  } catch (error) {
    fail(res, error, "Unable to remove that recipe.");
  }
};

export const membershipsController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const memberships = await listCollectionMemberships(
      req.user!.userId,
      String(req.params.recipeId),
    );

    res.status(200).json({ success: true, memberships });
  } catch (error) {
    fail(res, error, "Unable to check your collections.");
  }
};
