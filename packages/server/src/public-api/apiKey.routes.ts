import { Router } from "express";

import { authenticateToken } from "../auth/auth.middleware.js";
import {
  createMyApiKeyController,
  getMyApiKeysController,
  revokeMyApiKeyController,
} from "./apiKey.controller.js";

const router = Router();

router.get("/", authenticateToken, getMyApiKeysController);
router.post("/", authenticateToken, createMyApiKeyController);
router.delete("/:id", authenticateToken, revokeMyApiKeyController);

export default router;
