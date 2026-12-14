import type { NextFunction, Request, Response } from "express";

import {
  KEY_PREFIX,
  consumeKeyAllowance,
  findApiKey,
  type KeyAllowance,
} from "./apiKey.service.js";
import { DAILY_LIMIT, consumeDailyAllowance } from "./publicApi.service.js";

const SITE_URL = (process.env.SITE_URL ?? "https://kinfeast.vercel.app").replace(
  /\/+$/,
  "",
);

const docsLink = (path: string): string => `${SITE_URL}/developers${path}`;

const clientIp = (req: Request): string => {
  const forwarded = req.headers["x-forwarded-for"];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0];

  return (first?.trim() || req.ip || "unknown").slice(0, 64);
};

const bearerToken = (req: Request): string | null => {
  const header = req.headers.authorization;

  if (!header) return null;

  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) return null;

  return token.trim();
};

const setUsageHeaders = (
  res: Response,
  usage: { limit: number; used: number },
  method: "key" | "ip",
  plan: string,
): void => {
  res.setHeader("X-RateLimit-Limit", String(usage.limit));
  res.setHeader("X-RateLimit-Remaining", String(Math.max(0, usage.limit - usage.used)));
  res.setHeader("X-RateLimit-Window", "daily");
  res.setHeader("X-RateLimit-Method", method);
  res.setHeader("X-RateLimit-Plan", plan);
};

const keyExhausted = (res: Response, usage: KeyAllowance): void => {
  res.setHeader("Retry-After", "86400");

  res.status(429).json({
    success: false,
    error: "rate_limit_exceeded",
    message:
      `The free plan's ${usage.limit} fetches for this key are used up for today. ` +
      `The allowance refills in 24 hours, at ${usage.resetsAt}. ` +
      "A paid plan raises the limit when plans go on sale.",
    plan: usage.plan,
    limit: usage.limit,
    remaining: 0,
    reset_at: usage.resetsAt,
    retry_after_seconds: 86400,
    docs: docsLink("/guides/rate-limits"),
  });
};

const addressExhausted = (res: Response): void => {
  res.setHeader("Retry-After", "86400");

  res.status(429).json({
    success: false,
    error: "rate_limit_exceeded",
    message: `Free access is limited to ${DAILY_LIMIT} requests a day per address. Try again tomorrow, or use an API key for a higher limit.`,
    plan: "anonymous",
    limit: DAILY_LIMIT,
    remaining: 0,
    retry_after_seconds: 86400,
    docs: docsLink("/guides/rate-limits"),
  });
};

/**
 * Guards the public API. A key in the Authorization header is checked and
 * counted on its own daily allowance; a call without one is counted against
 * the caller's address, exactly as before keys existed.
 */
export const publicApiGuard = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = bearerToken(req);

    if (token && token.startsWith(KEY_PREFIX)) {
      const apiKey = await findApiKey(token);

      if (!apiKey) {
        res.status(401).json({
          success: false,
          error: "invalid_api_key",
          message:
            "That API key is not recognised. Check that it is complete and was not revoked.",
          docs: docsLink("/authentication"),
        });

        return;
      }

      if (apiKey.revoked_at) {
        res.status(401).json({
          success: false,
          error: "revoked_api_key",
          message: "That API key was revoked. Create a new key in your settings.",
          docs: docsLink("/authentication"),
        });

        return;
      }

      const usage = await consumeKeyAllowance(apiKey.id, apiKey.plan);

      setUsageHeaders(res, usage, "key", usage.plan);
      res.locals.apiKeyId = apiKey.id;
      res.locals.apiKeyOwnerId = apiKey.user_id;
      res.locals.apiKeyPlan = usage.plan;

      if (!usage.allowed) {
        keyExhausted(res, usage);

        return;
      }

      next();

      return;
    }

    const usage = await consumeDailyAllowance(clientIp(req));

    setUsageHeaders(res, usage, "ip", "anonymous");

    if (!usage.allowed) {
      addressExhausted(res);

      return;
    }

    next();
  } catch (error) {
    console.error("Public API rate limit error:", error);

    res.status(500).json({
      success: false,
      message: "The public API is unavailable right now.",
    });
  }
};
