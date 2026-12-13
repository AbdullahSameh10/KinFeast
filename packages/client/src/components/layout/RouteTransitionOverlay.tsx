import { useLayoutEffect, useRef } from "react";
import { useBlocker, useLocation } from "react-router-dom";

const HOLD_MS = 520;
const FADE_MS = 200;
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type Phase = "hidden" | "visible" | "leaving";

// Lives inside the same Suspense boundary as the route. Its layout effect
// only runs once the destination has actually committed, not on fallback.
export function RouteReadyMarker({ locationKey }: { locationKey: string }) {
  useLayoutEffect(() => {
    document.dispatchEvent(new Event("kinfeast:route-ready"));
  }, [locationKey]);
  return <span hidden data-route-ready={locationKey} />;
}

function RouteTransitionOverlay() {
  const { key } = useLocation();
  const blocker = useBlocker(({ currentLocation, nextLocation }) =>
    currentLocation.pathname !== nextLocation.pathname &&
    !window.matchMedia(MOTION_QUERY).matches,
  );
  const cover = useRef<HTMLDivElement>(null);
  const phase = useRef<Phase>("hidden");
  const originKey = useRef<string | null>(null);

  useLayoutEffect(() => {
    const element = cover.current;
    if (!element) return;

    const setPhase = (next: Phase) => {
      phase.current = next;
      element.dataset.phase = next;
    };
    let timer: number | undefined;
    let safetyTimer: number | undefined;
    let fadeTimer: number | undefined;
    const fade = () => {
      setPhase("leaving");
      fadeTimer = window.setTimeout(() => setPhase("hidden"), FADE_MS);
    };
    const motion = window.matchMedia(MOTION_QUERY);
    const onMotionChange = () => {
      if (!motion.matches) return;
      window.clearTimeout(timer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(safetyTimer);
      setPhase("hidden");
      originKey.current = null;
      if (blocker.state === "blocked") blocker.proceed();
    };
    motion.addEventListener("change", onMotionChange);

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && blocker.state === "blocked") blocker.reset();
    };
    let onReady: (() => void) | undefined;

    if (blocker.state === "blocked") {
      originKey.current = key;
      setPhase("visible");
      document.addEventListener("keydown", onEscape);
      timer = window.setTimeout(blocker.proceed, HOLD_MS);
    } else if (blocker.state === "proceeding") {
      // Guard an abandoned browser-history traversal. The next navigation
      // starts a fresh cycle even if a browser drops the resumed POP event.
      timer = window.setTimeout(() => setPhase("hidden"), 10_000);
    } else if (phase.current !== "hidden") {
      if (key === originKey.current || phase.current === "leaving") {
        fade();
      } else {
        const expected = key;
        onReady = () => {
          const ready = document.querySelector<HTMLElement>("[data-route-ready]");
          if (timer !== undefined || ready?.dataset.routeReady !== expected) return;
          window.clearTimeout(safetyTimer);
          timer = window.setTimeout(fade, HOLD_MS);
        };
        safetyTimer = window.setTimeout(fade, 10_000);
        document.addEventListener("kinfeast:route-ready", onReady);
        onReady();
      }
    }

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(safetyTimer);
      motion.removeEventListener("change", onMotionChange);
      document.removeEventListener("keydown", onEscape);
      if (onReady) document.removeEventListener("kinfeast:route-ready", onReady);
    };
  }, [blocker, key]);

  return (
    <div
      ref={cover}
      aria-hidden="true"
      data-phase="hidden"
      data-route-transition
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white/95 backdrop-blur-[3px] data-[phase=hidden]:hidden data-[phase=leaving]:pointer-events-none data-[phase=leaving]:opacity-0 data-[phase=leaving]:transition-opacity data-[phase=leaving]:duration-200 dark:bg-stone-950/95"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="h-14 w-14 motion-safe:animate-spin rounded-full border-4 border-orange-200 border-t-orange-700 dark:border-stone-800 dark:border-t-orange-400" />
        <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-orange-800 dark:text-orange-300">
          KinFeast
        </span>
      </div>
    </div>
  );
}

export default RouteTransitionOverlay;
