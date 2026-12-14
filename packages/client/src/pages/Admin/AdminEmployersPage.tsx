import { useEffect, useState } from "react";

import {
  getAdminEmployers,
  setEmployerApproval,
  type AdminEmployer,
} from "../../api/careers.api";
import {
  cardClass,
  orgLabel,
  primaryButton,
  secondaryButton,
  useTr,
} from "../../components/careers/ui";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

function AdminEmployersPage() {
  const { tr, isArabic } = useTr();
  useDocumentTitle("Employers | KinFeast Admin");
  const [items, setItems] = useState<AdminEmployer[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setItems(await getAdminEmployers());
  }
  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-4 p-4 sm:p-8">
        <h1 className="text-2xl font-extrabold text-stone-900 dark:text-white">
          {tr("Employers", "جهات التوظيف")}
        </h1>
        {loading && <p>...</p>}
        {!loading && items.length === 0 && (
          <div className={cardClass}>
            {tr("No employer requests yet.", "لا توجد طلبات توظيف بعد.")}
          </div>
        )}
        {items.map((e) => (
          <div
            key={e.user_id}
            className={`${cardClass} flex flex-wrap items-center justify-between gap-3`}
          >
            <div>
              <p className="font-bold text-stone-900 dark:text-white">
                {e.org_name} · {orgLabel(e.org_type, isArabic)}
              </p>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                {e.name} ({e.role}) · {e.email} · {e.job_count} {tr("jobs", "وظيفة")}
              </p>
              {e.description && (
                <p className="mt-1 text-sm text-stone-700 dark:text-stone-300">
                  {e.description}
                </p>
              )}
            </div>
            <button
              type="button"
              className={e.approved ? secondaryButton : primaryButton}
              onClick={async () => {
                await setEmployerApproval(e.user_id, !e.approved);
                await load();
              }}
            >
              {e.approved ? tr("Revoke", "إلغاء الاعتماد") : tr("Approve", "اعتماد")}
            </button>
          </div>
        ))}
      </div>
  );
}

export default AdminEmployersPage;
