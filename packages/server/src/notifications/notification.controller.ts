import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import {
  countUnreadNotifications,
  listNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "./notification.service.js";

export const getNotificationsController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const unreadOnly = req.query.unread === "true";
    const limit = Number(req.query.limit) || 30;
    const before = typeof req.query.before === "string" ? req.query.before : null;

    const [notifications, unread] = await Promise.all([
      listNotifications(req.user!.userId, { limit, unreadOnly, before }),
      countUnreadNotifications(req.user!.userId),
    ]);

    res.status(200).json({
      success: true,
      notifications,
      unread,
      hasMore: notifications.length === Math.min(Math.max(limit, 1), 50),
    });
  } catch (error) {
    console.error("List notifications error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load your notifications.",
    });
  }
};

export const getUnreadCountController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const unread = await countUnreadNotifications(req.user!.userId);

    res.status(200).json({ success: true, unread });
  } catch (error) {
    console.error("Count notifications error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to count your notifications.",
    });
  }
};

export const markNotificationReadController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const id = typeof req.params.id === "string" ? req.params.id : "";

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Notification ID is required.",
      });

      return;
    }

    const notification = await markNotificationRead(req.user!.userId, id);

    if (!notification) {
      res.status(404).json({
        success: false,
        message: "Notification not found.",
      });

      return;
    }

    const unread = await countUnreadNotifications(req.user!.userId);

    res.status(200).json({ success: true, notification, unread });
  } catch (error) {
    console.error("Mark notification read error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update the notification.",
    });
  }
};

export const markAllNotificationsReadController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const updated = await markAllNotificationsRead(req.user!.userId);

    res.status(200).json({ success: true, updated, unread: 0 });
  } catch (error) {
    console.error("Mark all notifications read error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update your notifications.",
    });
  }
};
