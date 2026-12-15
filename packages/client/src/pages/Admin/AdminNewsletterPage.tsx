import { Mail, LoaderCircle, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import apiClient from "../../api/client";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";

interface Subscriber {
  id: string;
  email: string;
  source: string;
  created_at: string;
}

interface NewsletterResponse {
  subscribers: Subscriber[];
  total: number;
  last7Days: number;
  last30Days: number;
}

const content = {
  en: {
    badge: "Audience",
    docTitle: "Newsletter | KinFeast Admin",
    title: "Newsletter",
    subtitle: "Everyone who joined the list from the footer or a page form.",
    stats: { total: "Subscribers", week: "Last 7 days", month: "Last 30 days" },
    search: "Search by email",
    head: ["Email", "Source", "Joined"],
    empty: "No one has subscribed yet.",
    loading: "Loading...",
    failed: "Unable to load subscribers.",
    noMatches: "No subscriber matches that search.",
  },
  ar: {
    badge: "الجمهور",
    docTitle: "القائمة البريدية | إدارة KinFeast",
    title: "القائمة البريدية",
    subtitle: "كل من انضم إلى القائمة من الفوتر أو من نموذج في الصفحات.",
    stats: { total: "المشتركون", week: "آخر ٧ أيام", month: "آخر ٣٠ يومًا" },
    search: "ابحث بالبريد الإلكتروني",
    head: ["البريد الإلكتروني", "المصدر", "تاريخ الانضمام"],
    empty: "لا يوجد مشتركون بعد.",
    loading: "جارٍ التحميل...",
    failed: "تعذّر تحميل المشتركين.",
    noMatches: "لا يوجد مشترك مطابق لهذا البحث.",
  },
} as const;

function AdminNewsletterPage() {
  const { language } = useLanguage();
  const t = content[language];

  useDocumentTitle(t.docTitle);

  const [data, setData] = useState<NewsletterResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;

    apiClient
      .get("/admin/newsletter")
      .then((response) => {
        if (!cancelled) setData(response.data);
      })
      .catch(() => {
        if (!cancelled) setError(t.failed);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [t.failed]);

  const rows = useMemo(() => {
    const list = data?.subscribers ?? [];
    const term = query.trim().toLowerCase();

    return term
      ? list.filter((subscriber) => subscriber.email.toLowerCase().includes(term))
      : list;
  }, [data, query]);

  const dateFormat = new Intl.DateTimeFormat(language === "ar" ? "ar" : "en", {
    dateStyle: "medium",
  });

  return (
    <main className="min-h-[calc(100vh-72px)] bg-stone-100 dark:bg-stone-950">
      <div className="mx-auto max-w-[1600px] p-5 sm:p-7 lg:p-8">
        <section className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 dark:border-orange-900/60 dark:bg-orange-950/30 dark:text-orange-300">
            <Mail size={14} />
            {t.badge}
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-3xl">
            {t.title}
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-stone-400">
            {t.subtitle}
          </p>
        </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: t.stats.total, value: data?.total ?? 0 },
          { label: t.stats.week, value: data?.last7Days ?? 0 },
          { label: t.stats.month, value: data?.last30Days ?? 0 },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-stone-500 dark:text-stone-400">
                {stat.label}
              </p>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                <Mail size={17} />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-stone-950 dark:text-white">
              {isLoading ? "—" : new Intl.NumberFormat(language === "ar" ? "ar" : "en").format(stat.value)}
            </p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 p-4 dark:border-stone-800">
          <label className="flex items-center gap-2 rounded-xl border border-stone-200 px-3 py-2 dark:border-stone-700">
            <Search size={16} className="text-stone-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.search}
              className="w-56 bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400 dark:text-white"
            />
          </label>
        </div>

        {isLoading ? (
          <p className="flex items-center gap-2 p-6 text-sm text-stone-500 dark:text-stone-400">
            <LoaderCircle size={16} className="animate-spin" />
            {t.loading}
          </p>
        ) : error ? (
          <p className="p-6 text-sm text-red-600 dark:text-red-400">{error}</p>
        ) : rows.length === 0 ? (
          <p className="p-6 text-sm text-stone-500 dark:text-stone-400">
            {(data?.subscribers.length ?? 0) === 0 ? t.empty : t.noMatches}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-stone-500 dark:text-stone-400">
                  {t.head.map((cell) => (
                    <th key={cell} className="px-4 py-3 text-start font-semibold">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((subscriber) => (
                  <tr
                    key={subscriber.id}
                    className="border-t border-stone-100 dark:border-stone-800"
                  >
                    <td className="px-4 py-3 font-medium text-stone-900 dark:text-white">
                      {subscriber.email}
                    </td>
                    <td className="px-4 py-3 text-stone-600 dark:text-stone-300">
                      {subscriber.source}
                    </td>
                    <td className="px-4 py-3 text-stone-600 dark:text-stone-300">
                      {dateFormat.format(new Date(subscriber.created_at))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      </div>
    </main>
  );
}

export default AdminNewsletterPage;
