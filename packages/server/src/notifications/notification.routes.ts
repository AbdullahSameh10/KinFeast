import { Router } from "express";

import { authenticateToken } from "../auth/auth.middleware.js";
import {
  getNotificationsController,
  getUnreadCountController,
  markAllNotificationsReadController,
  markNotificationReadController,
} from "./notification.controller.js";

const router = Router();

router.get("/", authenticateToken, getNotificationsController);

router.get("/unread-count", authenticateToken, getUnreadCountController);

router.patch("/read-all", authenticateToken, markAllNotificationsReadController);

router.patch("/:id/read", authenticateToken, markNotificationReadController);

export default router;
