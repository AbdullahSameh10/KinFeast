import { useEffect } from "react";

/**
 * Keeps one JSON-LD block in the document head in sync with the page, and
 * removes it when the page unmounts so nothing stale is left for crawlers.
 */
export function useStructuredData(
  data: Record<string, unknown> | null,
  id = "kinfeast-structured-data",
) {
  const serialized = data ? JSON.stringify(data) : "";

  useEffect(() => {
    const existing = document.getElementById(id);

    if (!serialized) {
      existing?.remove();

      return;
    }

    const script =
      (existing as HTMLScriptElement | null) ?? document.createElement("script");

    script.id = id;
    script.type = "application/ld+json";
    script.textContent = serialized;

    if (!existing) document.head.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [id, serialized]);
}
