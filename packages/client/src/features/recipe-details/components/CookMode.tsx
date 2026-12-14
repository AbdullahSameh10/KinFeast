import { ChevronLeft, ChevronRight, ChefHat, X } from "lucide-react";
import { useEffect, useState } from "react";

interface CookModeProps {
  title: string;
  steps: string[];
  labels: {
    open: string;
    title: string;
    step: string;
    of: string;
    next: string;
    back: string;
    finish: string;
    close: string;
    hint: string;
  };
}

/**
 * Step-by-step cooking view: one instruction at a time in large type, with the
 * screen kept awake while it is open.
 */
export function CookMode({ title, steps, labels }: CookModeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const total = steps.length;

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        setIndex((current) => Math.min(current + 1, total - 1));
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        setIndex((current) => Math.max(current - 1, 0));
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, total]);

  useEffect(() => {
    if (!isOpen || !("wakeLock" in navigator)) return;

    type Sentinel = { release: () => Promise<void> };
    let sentinel: Sentinel | null = null;
    let cancelled = false;

    const request = async () => {
      try {
        const wakeLock = (
          navigator as unknown as {
            wakeLock: { request: (type: "screen") => Promise<Sentinel> };
          }
        ).wakeLock;

        const lock = await wakeLock.request("screen");
        if (cancelled) {
          void lock.release();
          return;
        }
        sentinel = lock;
      } catch {
        // The screen simply sleeps as usual; cooking still works.
      }
    };

    void request();

    return () => {
      cancelled = true;
      if (sentinel) void sentinel.release();
    };
  }, [isOpen]);

  if (total === 0) return null;

  const isLast = index === total - 1;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(0);
          setIsOpen(true);
        }}
        className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
      >
        <ChefHat size={18} strokeWidth={2} />
        {labels.open}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={labels.title}
          className="fixed inset-0 z-[70] flex flex-col bg-[#fbf7f0] text-stone-900 dark:bg-stone-950 dark:text-white"
        >
          <header className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-700 dark:text-orange-400">
                {labels.title}
              </p>
              <p className="truncate text-sm text-stone-600 dark:text-stone-400">
                {title}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={labels.close}
              className="rounded-full p-2 text-stone-600 hover:bg-stone-200 dark:text-stone-300 dark:hover:bg-stone-800"
            >
              <X size={22} strokeWidth={2} />
            </button>
          </header>

          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-6 sm:px-10">
            <p className="text-sm font-semibold text-stone-500 dark:text-stone-400">
              {labels.step} {index + 1} {labels.of} {total}
            </p>

            <p className="mt-4 text-2xl font-semibold leading-relaxed sm:text-4xl sm:leading-snug">
              {steps[index]}
            </p>

            <div className="mt-8 flex gap-1.5" aria-hidden="true">
              {steps.map((step, dot) => (
                <span
                  key={`${dot}-${step.slice(0, 8)}`}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    dot <= index
                      ? "bg-orange-600"
                      : "bg-stone-300 dark:bg-stone-700"
                  }`}
                />
              ))}
            </div>
          </div>

          <footer className="flex items-center justify-between gap-3 px-5 pb-8 pt-2 sm:px-8">
            <button
              type="button"
              onClick={() => setIndex((current) => Math.max(current - 1, 0))}
              disabled={index === 0}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition-colors hover:border-orange-300 disabled:opacity-40 dark:border-stone-700 dark:text-stone-200"
            >
              <ChevronLeft size={18} className="rtl:rotate-180" />
              {labels.back}
            </button>

            <p className="hidden text-xs text-stone-500 dark:text-stone-500 sm:block">
              {labels.hint}
            </p>

            <button
              type="button"
              onClick={() => {
                if (isLast) {
                  setIsOpen(false);
                  return;
                }
                setIndex((current) => Math.min(current + 1, total - 1));
              }}
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
            >
              {isLast ? labels.finish : labels.next}
              <ChevronRight size={18} className="rtl:rotate-180" />
            </button>
          </footer>
        </div>
      )}
    </>
  );
}
