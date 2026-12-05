interface CardImageSources {
  src: string;
  srcSet?: string;
  sizes?: string;
}

const CARD_WIDTHS = [400, 640, 800];

function withWidth(imageUrl: string, width: number): string {
  const url = new URL(imageUrl);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", "70");
  return url.toString();
}

/** Small, responsive versions of a recipe image for cards and grids. */
export function getCardImageSources(imageUrl: string): CardImageSources {
  try {
    const url = new URL(imageUrl);

    if (url.hostname !== "images.unsplash.com") {
      return { src: imageUrl };
    }

    return {
      src: withWidth(imageUrl, 640),
      srcSet: CARD_WIDTHS.map((w) => `${withWidth(imageUrl, w)} ${w}w`).join(", "),
      sizes: "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
    };
  } catch {
    return { src: imageUrl };
  }
}

/** Avatar images: request a smaller file from hosts that support size params. */
export function getAvatarImageSrc(imageUrl: string, size: number): string {
  try {
    const url = new URL(imageUrl);

    if (url.hostname === "i.pravatar.cc") {
      return `https://i.pravatar.cc/${size}${url.search}`;
    }
  } catch {
    // fall through
  }

  return imageUrl;
}
