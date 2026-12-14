import { Router } from "express";

import {
  DAILY_LIMIT,
  getPublicChef,
  getPublicRecipe,
  listPublicCategories,
  listPublicChefs,
  listPublicRecipes,
} from "./publicApi.service.js";
import { FREE_PLAN_DAILY_LIMIT } from "./apiKey.service.js";
import { publicApiGuard } from "./publicApi.guard.js";
import { buildOpenApiDocument } from "./openapi.js";

const SITE_URL = (process.env.SITE_URL ?? "https://kinfeast.vercel.app").replace(
  /\/+$/,
  "",
);

const router = Router();

const siteOrigin = (req: { headers: Record<string, unknown>; protocol: string }): string => {
  const forwardedProto = req.headers["x-forwarded-proto"];
  const proto =
    (Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto)
      ?.split(",")[0]
      ?.trim() || req.protocol;
  const forwardedHost = req.headers["x-forwarded-host"];
  const host =
    (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost)
      ?.split(",")[0]
      ?.trim() || (req.headers.host as string | undefined) || "localhost";

  return `${proto}://${host}`;
};

// Served before the limiter: fetching the specification is how a client builds
// its integration, and it is one static document.
router.get("/openapi.json", (req, res) => {
  res.setHeader("Cache-Control", "public, max-age=300");

  res.status(200).json(buildOpenApiDocument(siteOrigin(req)));
});

router.use(publicApiGuard);

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    name: "KinFeast public API",
    version: "1",
    readOnly: true,
    anonymousDailyLimit: DAILY_LIMIT,
    keyDailyLimit: FREE_PLAN_DAILY_LIMIT,
    docs: `${SITE_URL}/developers`,
    openapi: `${siteOrigin(req)}/api/public/openapi.json`,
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
