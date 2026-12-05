import type { VercelRequest, VercelResponse } from "@vercel/node";

// Serves recipe-specific Open Graph tags to social-media crawlers.
// vercel.json rewrites crawler user agents on /recipes/:slug to this
// function; regular browsers keep getting the static SPA shell.

const SITE_URL = "https://kinfeast.vercel.app";
const API_URL = "https://kinfeast-backend.vercel.app/api";
const DEFAULT_TITLE = "KinFeast - Discover Delicious Recipes";
const DEFAULT_DESCRIPTION =
  "Explore thousands of recipes from around the world on KinFeast.";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

interface RecipeApiResponse {
  success: boolean;
  recipe?: {
    title?: string | null;
    description?: string | null;
    recipe_image?: string | null;
  } | null;
}

function escapeHtmlAttribute(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function truncate(value: string, max: number): string {
  const clean = value.replace(/\s+/g, " ").trim();
  return clean.length > max
    ? `${clean.slice(0, max - 1).trimEnd()}…`
    : clean;
}

function toOgImage(image: string | null | undefined): string {
  if (!image || !image.trim()) return DEFAULT_IMAGE;

  let parsed: URL;
  try {
    parsed = new URL(image);
  } catch {
    return DEFAULT_IMAGE;
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    return DEFAULT_IMAGE;
  }

  // Some image hosts block the resizing proxy; serve those directly.
  if (parsed.pathname.includes("/thmb/")) {
    return parsed.href;
  }

  const withoutProtocol = parsed.href.replace(/^https?:\/\//, "");
  const proxySource =
    parsed.protocol === "https:"
      ? `ssl:${withoutProtocol}`
      : withoutProtocol;

  return `https://images.weserv.nl/?url=${encodeURIComponent(proxySource)}&w=1200&h=630&fit=cover&q=80&output=jpg`;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  const slugParam = req.query.slug;
  const slug = typeof slugParam === "string" ? slugParam.trim() : "";
  const pageUrl = slug
    ? `${SITE_URL}/recipes/${encodeURIComponent(slug)}`
    : SITE_URL;

  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESCRIPTION;
  let image = DEFAULT_IMAGE;

  if (slug) {
    try {
      const response = await fetch(
        `${API_URL}/recipes/${encodeURIComponent(slug)}`,
        { cache: "no-store" },
      );

      if (response.ok) {
        const data = (await response.json()) as RecipeApiResponse;

        if (data.success && data.recipe) {
          if (data.recipe.title && data.recipe.title.trim()) {
            title = `${data.recipe.title.trim()} | KinFeast`;
          }
          if (
            data.recipe.description &&
            data.recipe.description.trim()
          ) {
            description = truncate(data.recipe.description, 200);
          }
          image = toOgImage(data.recipe.recipe_image);
        }
      }
    } catch (error: unknown) {
      console.error("OG recipe fetch failed:", error);
    }
  }

  const safeTitle = escapeHtmlAttribute(title);
  const safeDescription = escapeHtmlAttribute(description);
  const safeImage = escapeHtmlAttribute(image);
  const safePageUrl = escapeHtmlAttribute(pageUrl);

  // Browsers almost never reach this function (the vercel.json rewrite
  // only matches crawler user agents). The JS redirect and the link are
  // a safety net so a real visitor still lands on the recipe page.
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${safeTitle}</title>
<meta name="description" content="${safeDescription}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="KinFeast">
<meta property="og:url" content="${safePageUrl}">
<meta property="og:title" content="${safeTitle}">
<meta property="og:description" content="${safeDescription}">
<meta property="og:image" content="${safeImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${safeTitle}">
<meta name="twitter:description" content="${safeDescription}">
<meta name="twitter:image" content="${safeImage}">
<link rel="canonical" href="${safePageUrl}">
</head>
<body>
<script>window.location.replace(${JSON.stringify(pageUrl)});</script>
<p><a href="${safePageUrl}">${safeTitle}</a></p>
</body>
</html>`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
  );
  res.status(200).send(html);
}
