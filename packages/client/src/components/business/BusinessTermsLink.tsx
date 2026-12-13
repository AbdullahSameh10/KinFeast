import { Link } from "react-router-dom";
import { useLanguage } from "../../hooks/useLanguage";

export default function BusinessTermsLink() {
  const { language } = useLanguage();
  return (
    <Link
      to="/business/terms"
      className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-stone-700 underline decoration-stone-400 underline-offset-4 hover:text-orange-800 dark:text-stone-200 dark:hover:text-orange-400"
    >
      {language === "ar" ? "شروط وسياسات الأعمال" : "Business terms and policies"}
    </Link>
  );
}
