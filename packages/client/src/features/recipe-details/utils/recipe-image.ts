interface RecipeImageSources {
  src: string;
  srcSet?: string;
  sizes: string;
}

const HERO_WIDTHS = [480, 768, 1080];

/** Hero container is aspect-[4/3]; request a matching crop, not the tall original. */
const HERO_ASPECT = 0.75;

function heroHeight(width: number): number {
  return Math.round(width * HERO_ASPECT);
}

/** External hosts we must not proxy: our own backend and local files. */
function isProxyableRemoteUrl(url: URL): boolean {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return false;
  }

  const host = url.hostname;

  return !(
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".vercel.app")
  );
}

/** Resize any remote image through the free images.weserv.nl proxy. */
function optimizeWithProxy(imageUrl: string, width: number): string {
  return `https://images.weserv.nl/?url=${encodeURIComponent(
    imageUrl,
  )}&w=${width}&h=${heroHeight(width)}&fit=cover&q=70&output=webp`;
}

function optimizeUnsplashUrl(imageUrl: string, width: number): string {
  const url = new URL(imageUrl);

  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", String(width));
  url.searchParams.set("h", String(heroHeight(width)));
  url.searchParams.set("q", "60");

  return url.toString();
}

export function getRecipeImageSources(imageUrl: string): RecipeImageSources {
  try {
    const url = new URL(imageUrl);

    if (url.hostname === "images.unsplash.com") {
      const srcSet = HERO_WIDTHS.map(
        (width) => `${optimizeUnsplashUrl(imageUrl, width)} ${width}w`,
      ).join(", ");

      return {
        src: optimizeUnsplashUrl(imageUrl, 1080),
        srcSet,
        sizes: "(max-width: 1024px) 100vw, 50vw",
      };
    }

    if (isProxyableRemoteUrl(url)) {
      const srcSet = HERO_WIDTHS.map(
        (width) => `${optimizeWithProxy(imageUrl, width)} ${width}w`,
      ).join(", ");

      return {
        src: optimizeWithProxy(imageUrl, 1080),
        srcSet,
        sizes: "(max-width: 1024px) 100vw, 50vw",
      };
    }

    return {
      src: imageUrl,
      sizes: "100vw",
    };
  } catch {
    return {
      src: imageUrl,
      sizes: "100vw",
    };
  }
}
