import { Flag, X } from "lucide-react";
import { useEffect, useState } from "react";

import apiClient from "../../../api/client";
import { useLanguage } from "../../../hooks/useLanguage";
import { translations } from "../../../i18n";

interface ReportRecipeButtonProps {
  recipeId: string;
  isAuthenticated: boolean;
  onRequireAuth: () => void;
}

const REASONS = [
  "spam",
  "offensive",
  "copyright",
  "wrong_information",
  "other",
] as const;

export function ReportRecipeButton({
  recipeId,
  isAuthenticated,
  onRequireAuth,
}: ReportRecipeButtonProps) {
  const { language } = useLanguage();
  const t = translations[language].recipeDetails.report;

  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState<(typeof REASONS)[number]>("spam");
  const [details, setDetails] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const submit = async () => {
    setIsSending(true);
    setError("");
    setNotice("");

    try {
      await apiClient.post(`/recipes/${recipeId}/report`, { reason, details });
      setNotice(t.sent);
      setDetails("");
      setIsOpen(false);
    } catch (submitError) {
      const message =
        typeof submitError === "object" &&
        submitError !== null &&
        "response" in submitError
          ? (submitError as { response?: { data?: { message?: string } } })
              .response?.data?.message
          : undefined;

      setError(message ?? t.failed);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (!isAuthenticated) {
            onRequireAuth();
            return;
          }
          setIsOpen(true);
        }}
        className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-600 transition-colors hover:border-red-300 hover:text-red-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-red-500/40 dark:hover:text-red-400"
      >
        <Flag size={17} strokeWidth={2} />
        {t.open}
      </button>

      {notice && (
        <p className="mt-2 text-xs text-stone-600 dark:text-stone-400">{notice}</p>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-stone-950/40 p-0 sm:items-center sm:p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.title}
            className="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-stone-900 sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white">
                {t.title}
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.close}
                className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800"
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
              {t.subtitle}
            </p>

            <fieldset className="mt-4 space-y-2">
              <legend className="sr-only">{t.reasonLabel}</legend>
              {REASONS.map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-3 rounded-xl border border-stone-200 px-4 py-2.5 text-sm text-stone-800 dark:border-stone-700 dark:text-stone-100"
                >
                  <input
                    type="radio"
                    name="report-reason"
                    value={option}
                    checked={reason === option}
                    onChange={() => setReason(option)}
                    className="h-4 w-4 text-orange-600"
                  />
                  {t.reasons[option]}
                </label>
              ))}
            </fieldset>

            <label
              htmlFor="report-details"
              className="mt-4 block text-sm font-medium text-stone-700 dark:text-stone-200"
            >
              {t.detailsLabel}
            </label>
            <textarea
              id="report-details"
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              maxLength={600}
              rows={3}
              placeholder={t.detailsPlaceholder}
              className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-orange-400 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
            />

            {error && (
              <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
                {error}
              </p>
            )}

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => void submit()}
                disabled={isSending}
                className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60 dark:bg-white dark:text-stone-900"
              >
                {isSending ? t.sending : t.send}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 dark:border-stone-700 dark:text-stone-200"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
