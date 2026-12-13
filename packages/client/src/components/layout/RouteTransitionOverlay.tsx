import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

// Long enough to read as a transition, short enough that nobody waits for it.
const MIN_VISIBLE_MS = 320;
const FADE_MS = 180;

type Phase = "hidden" | "visible" | "leaving";

/**
 * A brief branded cover between pages, the same idea as the Exclusive site:
 * the screen dims, a ring turns, then it clears on the new page. The first
 * render is skipped so a cold load is not covered by it.
 */
function RouteTransitionOverlay() {
  const { pathname } = useLocation();
  const [phase, setPhase] = useState<Phase>("hidden");
  const isFirstRender = useRef(true);
  const hideTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setPhase("visible");
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(
      () => setPhase("leaving"),
      MIN_VISIBLE_MS,
    );

    return () => window.clearTimeout(hideTimer.current);
  }, [pathname]);

  useEffect(() => {
    if (phase !== "leaving") return;

    const timer = window.setTimeout(() => setPhase("hidden"), FADE_MS);

    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-white/85 backdrop-blur-[3px] transition-opacity duration-200 dark:bg-stone-950/85 ${
        phase === "leaving" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <span className="h-14 w-14 animate-spin rounded-full border-4 border-orange-200 border-t-orange-700 dark:border-stone-800 dark:border-t-orange-400" />

        <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-orange-800 dark:text-orange-300">
          KinFeast
        </span>
      </div>
    </div>
  );
}

export default RouteTransitionOverlay;
