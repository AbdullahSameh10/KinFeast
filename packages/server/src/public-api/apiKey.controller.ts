import type { Response } from "express";

import type { AuthenticatedRequest } from "../auth/auth.middleware.js";
import {
  MAX_KEY_NAME_LENGTH,
  MAX_KEYS_PER_USER,
  countActiveApiKeys,
  createApiKey,
  listAllApiKeys,
  listApiKeys,
  revokeApiKey,
} from "./apiKey.service.js";

export const getMyApiKeysController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const keys = await listApiKeys(req.user!.userId);

    res.status(200).json({ success: true, apiKeys: keys });
  } catch (error) {
    console.error("List API keys error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load your API keys.",
    });
  }
};

export const createMyApiKeyController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const rawName = typeof req.body?.name === "string" ? req.body.name.trim() : "";

    if (rawName.length < 1 || rawName.length > MAX_KEY_NAME_LENGTH) {
      res.status(400).json({
        success: false,
        message: `Give the key a name of 1 to ${MAX_KEY_NAME_LENGTH} characters.`,
      });

      return;
    }

    const active = await countActiveApiKeys(req.user!.userId);

    if (active >= MAX_KEYS_PER_USER) {
      res.status(400).json({
        success: false,
        message: `You already have ${MAX_KEYS_PER_USER} active keys. Revoke one before creating another.`,
      });

      return;
    }

    const created = await createApiKey(req.user!.userId, rawName);

    res.status(201).json({
      success: true,
      apiKey: created.apiKey,
      key: created.key,
      warning: "This is the only time the key is shown. Store it somewhere safe.",
    });
  } catch (error) {
    console.error("Create API key error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create an API key.",
    });
  }
};

export const revokeMyApiKeyController = async (
  req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const keyId = String(req.params.id ?? "");

    if (!/^\d+$/.test(keyId)) {
      res.status(400).json({ success: false, message: "Unknown key." });

      return;
    }

    const revoked = await revokeApiKey(req.user!.userId, keyId);

    if (!revoked) {
      res.status(404).json({
        success: false,
        message: "That key was not found, or it was already revoked.",
      });

      return;
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error("Revoke API key error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to revoke that key.",
    });
  }
};

export const getAdminApiKeysController = async (
  _req: AuthenticatedRequest,
  res: Response,
): Promise<void> => {
  try {
    const apiKeys = await listAllApiKeys();

    res.status(200).json({ success: true, apiKeys });
  } catch (error) {
    console.error("Admin API keys error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load API keys.",
    });
  }
};
