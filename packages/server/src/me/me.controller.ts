import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import { getMyFavorites, getMyFollowing, getMyReviews } from "./me.service.js";
import { exportAccountData, requestAccountDeletion } from "./me.service.js";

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

export const exportAccountController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const data = await exportAccountData(req.user!.userId);

    res
      .status(200)
      .setHeader(
        "Content-Disposition",
        `attachment; filename="kinfeast-account-${req.user!.userId}.json"`,
      )
      .json({ success: true, data });
  } catch (error) {
    console.error("Export account error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to prepare your data.",
    });
  }
};

export const deleteAccountController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const result = await requestAccountDeletion(
      req.user!.userId,
      req.body?.password,
    );

    res.status(200).json({ success: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";

    if (message === "PASSWORD_REQUIRED") {
      res.status(400).json({ success: false, message: "Enter your password." });
      return;
    }
    if (message === "PASSWORD_INCORRECT") {
      res.status(403).json({ success: false, message: "That password is not right." });
      return;
    }
    if (message === "ADMIN_CANNOT_DELETE") {
      res.status(403).json({
        success: false,
        message: "An administrator account cannot delete itself.",
      });
      return;
    }

    console.error("Delete account error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to close the account.",
    });
  }
};
