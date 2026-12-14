import { Router, type NextFunction, type Request, type Response } from "express";

import {
  DAILY_LIMIT,
  consumeDailyAllowance,
  getPublicChef,
  getPublicRecipe,
  listPublicCategories,
  listPublicChefs,
  listPublicRecipes,
} from "./publicApi.service.js";

const router = Router();

const clientIp = (req: Request): string => {
  const forwarded = req.headers["x-forwarded-for"];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0];

  return (first?.trim() || req.ip || "unknown").slice(0, 64);
};

const dailyLimit = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const usage = await consumeDailyAllowance(clientIp(req));

    res.setHeader("X-RateLimit-Limit", String(usage.limit));
    res.setHeader(
      "X-RateLimit-Remaining",
      String(Math.max(0, usage.limit - usage.used)),
    );

    if (!usage.allowed) {
      res.setHeader("Retry-After", "86400");

      res.status(429).json({
        success: false,
        message: `Free access is limited to ${DAILY_LIMIT} requests a day per address. Try again tomorrow.`,
        limit: DAILY_LIMIT,
      });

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

router.use(dailyLimit);

router.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    name: "KinFeast public API",
    version: "1",
    dailyLimit: DAILY_LIMIT,
    endpoints: [
      "GET /api/public/recipes?page=1&limit=20&category=&q=",
      "GET /api/public/recipes/:slug",
      "GET /api/public/categories",
      "GET /api/public/chefs?limit=20",
      "GET /api/public/chefs/:username",
    ],
  });
});

router.get("/recipes", async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));

    const data = await listPublicRecipes({
      page,
      limit,
      category: typeof req.query.category === "string" ? req.query.category : undefined,
      search: typeof req.query.q === "string" ? req.query.q : undefined,
    });

    res.status(200).json({ success: true, ...data });
  } catch (error) {
    console.error("Public recipes error:", error);

    res.status(500).json({ success: false, message: "Unable to list recipes." });
  }
});

router.get("/recipes/:slug", async (req, res) => {
  try {
    const recipe = await getPublicRecipe(String(req.params.slug ?? ""));

    if (!recipe) {
      res.status(404).json({ success: false, message: "Recipe not found." });

      return;
    }

    res.status(200).json({ success: true, recipe });
  } catch (error) {
    console.error("Public recipe error:", error);

    res.status(500).json({ success: false, message: "Unable to load that recipe." });
  }
});

router.get("/categories", async (_req, res) => {
  try {
    const categories = await listPublicCategories();

    res.status(200).json({ success: true, categories });
  } catch (error) {
    console.error("Public categories error:", error);

    res.status(500).json({ success: false, message: "Unable to list categories." });
  }
});

router.get("/chefs", async (req, res) => {
  try {
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const chefs = await listPublicChefs(limit);

    res.status(200).json({ success: true, chefs });
  } catch (error) {
    console.error("Public chefs error:", error);

    res.status(500).json({ success: false, message: "Unable to list chefs." });
  }
});

router.get("/chefs/:username", async (req, res) => {
  try {
    const chef = await getPublicChef(String(req.params.username ?? ""));

    if (!chef) {
      res.status(404).json({ success: false, message: "Chef not found." });

      return;
    }

    res.status(200).json({ success: true, chef });
  } catch (error) {
    console.error("Public chef error:", error);

    res.status(500).json({ success: false, message: "Unable to load that chef." });
  }
});

export default router;
