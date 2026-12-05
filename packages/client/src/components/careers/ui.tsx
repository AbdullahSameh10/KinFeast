import type {
  ApplicationStatus,
  EmploymentType,
  OrgType,
  PublicJob,
} from "../../api/careers.api";
import { useLanguage } from "../../hooks/useLanguage";

export function useTr() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const tr = (en: string, ar: string) => (isArabic ? ar : en);
  return { tr, isArabic, language };
}

export const inputClass =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 dark:border-stone-700 dark:bg-stone-900 dark:text-white dark:placeholder:text-stone-400";

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-orange-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-800 disabled:cursor-not-allowed disabled:bg-stone-400";

export const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-stone-700 transition hover:border-orange-400 hover:text-orange-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200";

export const cardClass =
  "rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-8";

const TYPE_LABELS: Record<EmploymentType, [string, string]> = {
  full_time: ["Full time", "دوام كامل"],
  part_time: ["Part time", "دوام جزئي"],
  contract: ["Contract", "عقد"],
  freelance: ["Freelance", "فريلانس"],
  internship: ["Internship", "تدريب"],
};

const ORG_LABELS: Record<OrgType, [string, string]> = {
  restaurant: ["Restaurant", "مطعم"],
  cooking_channel: ["Cooking channel", "قناة طبخ"],
  brand: ["Brand", "براند"],
  other: ["Other", "أخرى"],
};

const STATUS_LABELS: Record<ApplicationStatus, [string, string]> = {
  submitted: ["Submitted", "تم الإرسال"],
  viewed: ["Viewed", "تمت المشاهدة"],
  shortlisted: ["Shortlisted", "في القائمة المختصرة"],
  rejected: ["Not selected", "لم يتم الاختيار"],
  hired: ["Hired", "تم التعيين"],
  withdrawn: ["Withdrawn", "تم السحب"],
};

export function typeLabel(type: EmploymentType, isArabic: boolean) {
  return TYPE_LABELS[type][isArabic ? 1 : 0];
}

export function orgLabel(type: OrgType, isArabic: boolean) {
  return ORG_LABELS[type][isArabic ? 1 : 0];
}

export function statusLabel(status: ApplicationStatus, isArabic: boolean) {
  return STATUS_LABELS[status][isArabic ? 1 : 0];
}

const STATUS_STYLE: Record<ApplicationStatus, string> = {
  submitted:
    "bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-200",
  viewed: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  shortlisted:
    "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
  rejected: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
  hired:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  withdrawn:
    "bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  const { isArabic } = useTr();
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[status]}`}
    >
      {statusLabel(status, isArabic)}
    </span>
  );
}

export function formatSalary(job: {
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string | null;
}): string | null {
  const { salary_min: min, salary_max: max, salary_currency: cur } = job;
  if (min == null && max == null) return null;
  const fmt = (n: number) => n.toLocaleString("en-US");
  const range =
    min != null && max != null
      ? `${fmt(min)} - ${fmt(max)}`
      : fmt((min ?? max) as number);
  return cur ? `${range} ${cur}` : range;
}

export function jobPlace(job: PublicJob, isArabic: boolean): string {
  const parts: string[] = [];
  if (job.location) parts.push(job.location);
  if (job.is_remote) parts.push(isArabic ? "عن بُعد" : "Remote");
  return parts.join(" · ");
}

export function formatDate(iso: string, isArabic: boolean): string {
  return new Date(iso).toLocaleDateString(isArabic ? "ar-EG" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
