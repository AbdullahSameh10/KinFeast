// Generates dist/sitemap.xml from the router itself, so a new public page is
// indexed without anyone remembering to edit an XML file.
// Runs after `vite build`. Dynamic pages (recipes, chefs, jobs) come from the
// public API; if the API is unreachable the build still succeeds with the
// static routes and a warning.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = (process.env.SITE_URL || "https://kinfeast.vercel.app").replace(/\/$/, "");
const API = (process.env.VITE_API_URL || "https://kinfeast-backend.vercel.app/api").replace(/\/$/, "");

// Routes that exist but must never be indexed.
const NOT_INDEXED = [
  "/login",
  "/register",
  "/dashboard",
  "/chef",
  "/admin",
  "/hiring",
  "/my-applications",
  "/settings",
  "/recipes/new",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/notifications",
  "/collections",
];
const isIndexed = (path) =>
  path !== "*" && !NOT_INDEXED.some((p) => path === p || path.startsWith(`${p}/`));

// Single source of truth: the route table.
const routerSource = readFileSync(join(root, "src/routes/AppRoutes.tsx"), "utf8");
const routePaths = [...routerSource.matchAll(/path="([^"]+)"/g)].map((m) => m[1]);
const dynamic = routePaths.filter((p) => p.includes(":"));
const staticRoutes = routePaths.filter((p) => !p.includes(":") && isIndexed(p));

const fetchJson = async (url) => {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    console.warn(`[sitemap] skipped ${url}: ${error.message}`);
    return null;
  }
};

const collect = async () => {
  const urls = new Set(staticRoutes);

  if (dynamic.includes("/recipes/:slug")) {
    const data = await fetchJson(`${API}/recipes?limit=100`);
    const pages = Math.max(1, data?.pagination?.totalPages ?? 1);
    const slugs = new Set((data?.recipes ?? []).map((r) => r.slug));
    for (let page = 2; page <= pages; page += 1) {
      const more = await fetchJson(`${API}/recipes?limit=100&page=${page}`);
      for (const r of more?.recipes ?? []) slugs.add(r.slug);
    }
    for (const slug of slugs) if (slug) urls.add(`/recipes/${slug}`);
  }

  if (dynamic.includes("/chefs/:username")) {
    const data = await fetchJson(`${API}/chefs?limit=100`);
    for (const chef of data?.chefs ?? []) if (chef.username) urls.add(`/chefs/${chef.username}`);
  }

  if (dynamic.includes("/careers/:slug")) {
    const data = await fetchJson(`${API}/careers/jobs?limit=100`);
    for (const job of data?.jobs ?? []) if (job.slug) urls.add(`/careers/${job.slug}`);
  }

  return [...urls].sort();
};

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const priority = (p) => (p === "/" ? "1.0" : p.split("/").length > 2 ? "0.6" : "0.8");

const urls = await collect();
const today = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (p) => `  <url>
    <loc>${escape(SITE + (p === "/" ? "/" : p))}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p === "/" ? "daily" : "weekly"}</changefreq>
    <priority>${priority(p)}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

const outDir = join(root, "dist");
if (!existsSync(outDir)) {
  console.warn("[sitemap] dist/ not found - run vite build first");
  process.exit(0);
}
writeFileSync(join(outDir, "sitemap.xml"), xml);
console.log(
  `[sitemap] wrote dist/sitemap.xml with ${urls.length} urls (${staticRoutes.length} static, ${urls.length - staticRoutes.length} from the API)`,
);
