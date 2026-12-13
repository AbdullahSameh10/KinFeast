import { Search, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "../../hooks/useLanguage";
import { translations } from "../../i18n";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const { language } = useLanguage();
  const t = translations[language].search;
  const navigate = useNavigate();

  const inputRef = useRef<HTMLInputElement>(null);
  const [term, setTerm] = useState("");

  useEffect(() => {
    if (!open) return;

    setTerm("");

    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);

    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = term.trim();

    onClose();
    navigate(
      query ? `/recipes?search=${encodeURIComponent(query)}` : "/recipes",
    );
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-stone-950/50 px-4 pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
    >
      <button
        type="button"
        aria-label={t.close}
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-2xl rounded-3xl border border-stone-200 bg-white p-4 shadow-2xl dark:border-stone-800 dark:bg-stone-900 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-orange-700 dark:text-orange-400">
            {t.title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="rounded-full p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              size={18}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-stone-400 ltr:left-4 rtl:right-4"
            />

            <input
              ref={inputRef}
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder={t.placeholder}
              aria-label={t.title}
              className="w-full rounded-2xl border border-stone-200 bg-stone-50 py-3.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 dark:border-stone-700 dark:bg-stone-950 dark:text-white dark:focus:border-orange-500 ltr:pl-11 ltr:pr-4 rtl:pl-4 rtl:pr-11"
            />
          </div>

          <button
            type="submit"
            className="rounded-2xl bg-orange-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-orange-800"
          >
            {t.submit}
          </button>
        </div>

        <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
          {t.hint}
        </p>
      </form>
    </div>
  );
}
