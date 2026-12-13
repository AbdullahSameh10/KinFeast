import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import { getMyFavorites, getMyFollowing, getMyReviews } from "./me.service.js";

const requireUser = (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required.",
    });

    return null;
  }

  return req.user.userId;
};

export const getMyFavoritesController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  const userId = requireUser(req, res);

  if (!userId) return;

  try {
    const recipes = await getMyFavorites(userId);

    res.status(200).json({
      success: true,
      recipes,
    });
  } catch (error) {
    console.error("Get favorites error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch your saved recipes.",
    });
  }
};

export const getMyReviewsController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  const userId = requireUser(req, res);

  if (!userId) return;

  try {
    const reviews = await getMyReviews(userId);

    res.status(200).json({
      success: true,
      reviews,
    });
  } catch (error) {
    console.error("Get my reviews error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch your reviews.",
    });
  }
};

export const getMyFollowingController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  const userId = requireUser(req, res);

  if (!userId) return;

  try {
    const chefs = await getMyFollowing(userId);

    res.status(200).json({
      success: true,
      chefs,
    });
  } catch (error) {
    console.error("Get following error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch the chefs you follow.",
    });
  }
};
