import { Download, LoaderCircle, Trash2 } from "lucide-react";
import { useState } from "react";

import apiClient from "../../api/client";
import { useAuth } from "../../hooks/useAuth";
import { useLanguage } from "../../hooks/useLanguage";

const content = {
  en: {
    title: "Your data",
    subtitle:
      "Take a copy of everything on your account, or close the account for good.",
    exportTitle: "Download your data",
    exportBody:
      "One JSON file with your profile, recipes, reviews, saved recipes, the chefs you follow, your collections and your job applications.",
    exportButton: "Download my data",
    exporting: "Preparing...",
    exportFailed: "Unable to prepare your data.",
    deleteTitle: "Delete account",
    deleteBody:
      "This closes the account and signs it out everywhere. Nothing is erased straight away: KinFeast support can still restore it for 30 days, after which it is removed. Your recipes stop showing publicly when the account closes.",
    passwordLabel: "Confirm with your password",
    confirmLabel: "Type DELETE to confirm",
    confirmWord: "DELETE",
    deleteButton: "Close my account",
    deleting: "Closing...",
    deleteFailed: "Unable to close the account.",
    adminNote: "An administrator account cannot close itself from here.",
  },
  ar: {
    title: "بياناتك",
    subtitle: "خذ نسخة من كل ما في حسابك، أو أغلق الحساب نهائيًا.",
    exportTitle: "تنزيل بياناتك",
    exportBody:
      "ملف JSON واحد فيه ملفك الشخصي ووصفاتك وتقييماتك والوصفات المحفوظة والشيفات الذين تتابعهم ومجموعاتك وطلبات التوظيف.",
    exportButton: "تنزيل بياناتي",
    exporting: "جارٍ التحضير...",
    exportFailed: "تعذّر تحضير بياناتك.",
    deleteTitle: "حذف الحساب",
    deleteBody:
      "هذا يغلق الحساب ويسجّل الخروج من كل الأجهزة. لا يُحذف شيء فورًا: يستطيع فريق KinFeast استعادة الحساب خلال ٣٠ يومًا، بعدها يُزال. تختفي وصفاتك من الموقع عند إغلاق الحساب.",
    passwordLabel: "أكّد بكلمة المرور",
    confirmLabel: "اكتب DELETE للتأكيد",
    confirmWord: "DELETE",
    deleteButton: "إغلاق حسابي",
    deleting: "جارٍ الإغلاق...",
    deleteFailed: "تعذّر إغلاق الحساب.",
    adminNote: "حساب المشرف لا يستطيع إغلاق نفسه من هنا.",
  },
} as const;

function AccountDataPanel() {
  const { language } = useLanguage();
  const { user, logout } = useAuth();
  const t = content[language];

  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmWord, setConfirmWord] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const exportData = async () => {
    setIsExporting(true);
    setError("");

    try {
      const response = await apiClient.get("/me/export");
      const blob = new Blob([JSON.stringify(response.data.data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "kinfeast-account.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setError(t.exportFailed);
    } finally {
      setIsExporting(false);
    }
  };

  const deleteAccount = async () => {
    setError("");
    setNotice("");

    if (!password || confirmWord.trim().toUpperCase() !== t.confirmWord) {
      setError(t.deleteFailed);
      return;
    }

    setIsDeleting(true);

    try {
      await apiClient.delete("/me/account", { data: { password } });
      setNotice(t.deleteBody);
      setPassword("");
      setConfirmWord("");
      logout();
    } catch (deleteError) {
      const message =
        typeof deleteError === "object" &&
        deleteError !== null &&
        "response" in deleteError
          ? (deleteError as { response?: { data?: { message?: string } } })
              .response?.data?.message
          : undefined;

      setError(message ?? t.deleteFailed);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-stone-900 dark:text-white">{t.title}</h2>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{t.subtitle}</p>
      </div>

      <section className="rounded-2xl border border-stone-200 p-5 dark:border-stone-800">
        <h3 className="flex items-center gap-2 text-base font-semibold text-stone-900 dark:text-white">
          <Download size={17} />
          {t.exportTitle}
        </h3>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{t.exportBody}</p>

        <button
          type="button"
          onClick={() => void exportData()}
          disabled={isExporting}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60 dark:bg-white dark:text-stone-900"
        >
          {isExporting && <LoaderCircle size={15} className="animate-spin" />}
          {isExporting ? t.exporting : t.exportButton}
        </button>
      </section>

      <section className="rounded-2xl border border-red-200 bg-red-50/50 p-5 dark:border-red-500/30 dark:bg-red-500/5">
        <h3 className="flex items-center gap-2 text-base font-semibold text-red-800 dark:text-red-400">
          <Trash2 size={17} />
          {t.deleteTitle}
        </h3>
        <p className="mt-2 text-sm text-stone-700 dark:text-stone-300">{t.deleteBody}</p>

        {user?.role === "admin" ? (
          <p className="mt-3 text-sm font-medium text-red-700 dark:text-red-400">
            {t.adminNote}
          </p>
        ) : (
          <>
            <label
              htmlFor="delete-password"
              className="mt-4 block text-sm font-medium text-stone-700 dark:text-stone-200"
            >
              {t.passwordLabel}
            </label>
            <input
              id="delete-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none focus:border-red-400 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
            />

            <label
              htmlFor="delete-confirm"
              className="mt-4 block text-sm font-medium text-stone-700 dark:text-stone-200"
            >
              {t.confirmLabel}
            </label>
            <input
              id="delete-confirm"
              value={confirmWord}
              onChange={(event) => setConfirmWord(event.target.value)}
              className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 outline-none focus:border-red-400 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
            />

            <button
              type="button"
              onClick={() => void deleteAccount()}
              disabled={
                isDeleting ||
                !password ||
                confirmWord.trim().toUpperCase() !== t.confirmWord
              }
              className="mt-4 rounded-full bg-red-700 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {isDeleting ? t.deleting : t.deleteButton}
            </button>
          </>
        )}
      </section>

      {notice && (
        <p className="rounded-xl bg-stone-100 px-4 py-3 text-sm text-stone-700 dark:bg-stone-800 dark:text-stone-200">
          {notice}
        </p>
      )}

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default AccountDataPanel;
