import type { Request, Response } from "express";
import jwt from "jsonwebtoken";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import {
  getChefAnalytics,
  getChefIdByUsername,
  recordChefProfileView,
} from "./chefAnalytics.service.js";
import { resolveViewerCountry } from "../lib/country.js";

const viewerFromRequest = (req: Request): string | null => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) return null;

  const secret = process.env.JWT_SECRET;

  if (!secret) return null;

  try {
    const decoded = jwt.verify(header.slice(7).trim(), secret);

    if (
      typeof decoded === "object" &&
      decoded !== null &&
      typeof decoded.userId === "string"
    ) {
      return decoded.userId;
    }
  } catch {
    return null;
  }

  return null;
};

export const recordChefProfileViewController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const username = String(req.params.username ?? "").trim();

    const chefId = await getChefIdByUsername(username);

    if (!chefId) {
      res.status(404).json({
        success: false,
        message: "That chef does not exist.",
      });

      return;
    }

    const viewerId = viewerFromRequest(req);
    const country = await resolveViewerCountry(req, viewerId);

    await recordChefProfileView(chefId, viewerId, country);

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Chef profile view error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to record that view.",
    });
  }
};

export const getChefAnalyticsController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Authentication required.",
      });

      return;
    }

    const analytics = await getChefAnalytics(req.user.userId);

    res.status(200).json({
      success: true,
      analytics,
    });
  } catch (error) {
    console.error("Chef analytics error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load your analytics.",
    });
  }
};
