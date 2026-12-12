import { ArrowLeft, ArrowRight, Globe2 } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

import logoDark1x from "../../assets/business-logo-dark-148.webp";
import logoDark2x from "../../assets/business-logo-dark-296.webp";
import logoDark3x from "../../assets/business-logo-dark-444.webp";
import logoLight1x from "../../assets/business-logo-light-148.webp";
import logoLight2x from "../../assets/business-logo-light-296.webp";
import logoLight3x from "../../assets/business-logo-light-444.webp";

// The lockup is always drawn 148px wide, so the browser picks the smallest file
// that still covers the screen's pixel density instead of pulling 800px down.
const lightSrcSet = `${logoLight1x} 148w, ${logoLight2x} 296w, ${logoLight3x} 444w`;
const darkSrcSet = `${logoDark1x} 148w, ${logoDark2x} 296w, ${logoDark3x} 444w`;
import { useLanguage } from "../../hooks/useLanguage";

const sections = [
  { en: "Overview", ar: "نظرة عامة", to: "/business" },
  { en: "Restaurants", ar: "المطاعم", to: "/business/restaurants" },
  { en: "Brands", ar: "العلامات التجارية", to: "/business/brands" },
  { en: "Advertising", ar: "الإعلانات", to: "/business/advertising" },
];

interface BusinessShellProps {
  children: ReactNode;
}

/**
 * Chrome for the business section. Deliberately not the recipe-site navbar:
 * someone landing on /business should see a business site, with its own logo
 * lockup and its own four destinations.
 */
function BusinessShell({ children }: BusinessShellProps) {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
  const isArabic = language === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  const isCurrent = (to: string) =>
    to === "/business"
      ? location.pathname === "/business"
      : location.pathname === to ||
        location.pathname.startsWith(`${to}/`);

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col bg-white text-stone-900 dark:bg-stone-950 dark:text-stone-100"
    >
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur dark:border-stone-800 dark:bg-stone-950/95">
        <div className="page-container flex h-24 items-center justify-between gap-6">
          <Link to="/business" className="shrink-0" aria-label="KinFeast Business">
            <img
              src={logoDark2x}
              srcSet={darkSrcSet}
              sizes="148px"
              alt="KinFeast Business"
              width={444}
              height={161}
              className="hidden h-auto w-[148px] dark:block"
            />

            <img
              src={logoLight2x}
              srcSet={lightSrcSet}
              sizes="148px"
              alt="KinFeast Business"
              width={444}
              height={168}
              className="block h-auto w-[148px] dark:hidden"
            />
          </Link>

          <nav
            aria-label={isArabic ? "أقسام الأعمال" : "Business sections"}
            className="hidden items-center gap-7 lg:flex"
          >
            {sections.map((item) => {
              const current = isCurrent(item.to);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={current ? "page" : undefined}
                  className={`relative text-sm transition-colors ${
                    current
                      ? "font-semibold text-orange-800 dark:text-orange-400"
                      : "font-medium text-stone-700 hover:text-orange-700 dark:text-stone-300 dark:hover:text-orange-400"
                  }`}
                >
                  {isArabic ? item.ar : item.en}

                  {current && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-2 h-0.5 rounded-full bg-orange-700 dark:bg-orange-400"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLanguage(isArabic ? "en" : "ar")}
              aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
              className="flex items-center gap-2 rounded-full border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-800 dark:border-stone-700 dark:text-stone-300 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
            >
              <Globe2 size={15} aria-hidden="true" />

              <span>{isArabic ? "English" : "العربية"}</span>
            </button>

            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-700 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-200 sm:flex"
            >
              KinFeast.com

              <Arrow size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="border-t border-stone-200 dark:border-stone-800 lg:hidden">
          <div className="page-container flex gap-1 overflow-x-auto py-2 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none" }}>
            {sections.map((item) => {
              const current = isCurrent(item.to);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={current ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors ${
                    current
                      ? "bg-orange-500/10 font-semibold text-orange-800 dark:bg-orange-400/10 dark:text-orange-400"
                      : "font-medium text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
                  }`}
                >
                  {isArabic ? item.ar : item.en}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900/40">
        <div className="page-container flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-6 text-stone-600 dark:text-stone-400">
            {isArabic
              ? "KinFeast Business هو القسم المخصص لأصحاب المطاعم والعلامات التجارية والمعلنين داخل منصة KinFeast."
              : "KinFeast Business is the part of KinFeast built for restaurant owners, brands and advertisers."}
          </p>

          <nav
            aria-label={isArabic ? "روابط قسم الأعمال" : "Business section links"}
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium"
          >
            {sections.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-stone-700 transition-colors hover:text-orange-800 dark:text-stone-300 dark:hover:text-orange-400"
              >
                {isArabic ? item.ar : item.en}
              </Link>
            ))}

            <Link
              to="/contact?subject=Business"
              className="text-stone-700 transition-colors hover:text-orange-800 dark:text-stone-300 dark:hover:text-orange-400"
            >
              {isArabic ? "تواصل معنا" : "Contact us"}
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default BusinessShell;
