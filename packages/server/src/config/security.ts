import { rateLimit } from "express-rate-limit";
import helmet from "helmet";

/**
 * The API only ever answers with JSON, so it needs the transport hardening and
 * none of the HTML-oriented policies. Resources stay cross-origin because the
 * site is served from a different host than the API.
 */
export const securityHeaders = helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" },
  referrerPolicy: { policy: "no-referrer" },
});

const limitMessage = {
  success: false,
  message: "Too many requests. Please slow down and try again shortly.",
};

/** Whole API: generous for a browsing session, low enough to blunt scraping. */
export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 180,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: limitMessage,
});

/** Sign-in, sign-up and password reset: small enough to make guessing useless. */
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 25,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    message: "Too many attempts. Wait a few minutes and try again.",
  },
});

/** Public API with a key: per-key limits live in the key itself, this caps the IP. */
export const publicApiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests for this API key.",
  },
});
