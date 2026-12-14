import { Check, Flag, LoaderCircle, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import apiClient from "../../api/client";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";

interface RecipeReport {
  id: string;
  reason: string;
  details: string | null;
  status: string;
  created_at: string;
  recipe_id: string;
  recipe_title: string;
  recipe_slug: string;
  recipe_status: string;
  reporter_name: string;
  reporter_email: string;
}

const content = {
  en: {
    docTitle: "Recipe reports | KinFeast Admin",
    title: "Recipe reports",
    subtitle: "What readers flagged on a recipe page, newest first.",
    tabs: { open: "Open", resolved: "Resolved", dismissed: "Dismissed", all: "All" },
    reasons: {
      spam: "Spam",
      offensive: "Offensive",
      copyright: "Copyright",
      wrong_information: "Wrong information",
      other: "Other",
    } as Record<string, string>,
    by: "Reported by",
    recipe: "Recipe",
    resolve: "Resolve",
    dismiss: "Dismiss",
    empty: "Nothing here.",
    loading: "Loading...",
    failed: "Unable to load reports.",
  },
  ar: {
    docTitle: "بلاغات الوصفات | إدارة KinFeast",
    title: "بلاغات الوصفات",
    subtitle: "ما أبلغ عنه القراء على صفحات الوصفات، الأحدث أولًا.",
    tabs: { open: "مفتوحة", resolved: "تمت معالجتها", dismissed: "مرفوضة", all: "الكل" },
    reasons: {
      spam: "محتوى دعائي",
      offensive: "محتوى مسيء",
      copyright: "حقوق نشر",
      wrong_information: "معلومات غير صحيحة",
      other: "أخرى",
    } as Record<string, string>,
    by: "أبلغ عنها",
    recipe: "الوصفة",
    resolve: "معالجة",
    dismiss: "رفض",
    empty: "لا يوجد شيء هنا.",
    loading: "جارٍ التحميل...",
    failed: "تعذّر تحميل البلاغات.",
  },
} as const;

type Tab = "open" | "resolved" | "dismissed" | "all";

function AdminRecipeReportsPage() {
  const { language } = useLanguage();
  const t = content[language];

  useDocumentTitle(t.docTitle);

  const [tab, setTab] = useState<Tab>("open");
  const [reports, setReports] = useState<RecipeReport[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async (nextTab: Tab) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await apiClient.get("/admin/recipe-reports", {
        params: { status: nextTab },
      });
      setReports(response.data.reports ?? []);
      setCounts(
        Object.fromEntries(
          (response.data.counts ?? []).map((row: { status: string; total: number }) => [
            row.status,
            row.total,
          ]),
        ),
      );
    } catch {
      setError(t.failed);
    } finally {
      setIsLoading(false);
    }
  }, [t.failed]);

  useEffect(() => {
    void load(tab);
  }, [tab, load]);

  const setStatus = async (report: RecipeReport, status: "resolved" | "dismissed") => {
    try {
      await apiClient.patch(`/admin/recipe-reports/${report.id}`, { status });
      await load(tab);
    } catch {
      setError(t.failed);
    }
  };

  const dateFormat = new Intl.DateTimeFormat(language === "ar" ? "ar" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-stone-950 dark:text-white sm:text-3xl">
          {t.title}
        </h1>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{t.subtitle}</p>
      </header>

      <div className="inline-flex flex-wrap gap-1 rounded-full bg-stone-100 p-1 dark:bg-stone-800">
        {(["open", "resolved", "dismissed", "all"] as Tab[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            aria-pressed={tab === key}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              tab === key
                ? "bg-white text-stone-900 shadow-sm dark:bg-stone-900 dark:text-white"
                : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
            }`}
          >
            {t.tabs[key]}
            {key !== "all" && counts[key] ? ` (${counts[key]})` : ""}
          </button>
        ))}
      </div>

      {isLoading ? (
        <p className="flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
          <LoaderCircle size={16} className="animate-spin" />
          {t.loading}
        </p>
      ) : error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
          {error}
        </p>
      ) : reports.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-400">
          {t.empty}
        </p>
      ) : (
        <ul className="space-y-3">
          {reports.map((report) => (
            <li
              key={report.id}
              className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-white">
                    <Flag size={15} className="text-red-600" />
                    {t.reasons[report.reason] ?? report.reason}
                  </p>

                  <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">
                    {t.recipe}:{" "}
                    <Link
                      to={`/recipes/${report.recipe_slug}`}
                      className="font-semibold text-orange-700 hover:underline dark:text-orange-400"
                    >
                      {report.recipe_title}
                    </Link>
                  </p>

                  {report.details && (
                    <p className="mt-2 text-sm text-stone-700 dark:text-stone-200">
                      {report.details}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                    {t.by} {report.reporter_name} · {report.reporter_email} ·{" "}
                    {dateFormat.format(new Date(report.created_at))}
                  </p>
                </div>

                {report.status === "open" && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => void setStatus(report, "resolved")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white dark:bg-white dark:text-stone-900"
                    >
                      <Check size={14} />
                      {t.resolve}
                    </button>
                    <button
                      type="button"
                      onClick={() => void setStatus(report, "dismissed")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 dark:border-stone-700 dark:text-stone-200"
                    >
                      <X size={14} />
                      {t.dismiss}
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminRecipeReportsPage;
