import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import logoDark from "../../assets/logo (dark).webp";
import logoDarkSm from "../../assets/logo (dark)-160.webp";
import logoLight from "../../assets/logo (light).webp";
import logoLightSm from "../../assets/logo (light)-160.webp";

import { useLanguage } from "../../hooks/useLanguage";
import { translations } from "../../i18n";
import { subscribeToNewsletter } from "../../api/newsletter.api";

// Same rule the newsletter endpoint applies, so the client never sends an
// address the server is certain to reject.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LANGUAGE_OPTIONS = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
];

function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  const { language, setLanguage } = useLanguage();
  const t = translations[language].footer;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = email.trim();

    if (!trimmed || status === "loading") {
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setFeedback(t.newsletter.invalid);
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const result = await subscribeToNewsletter(trimmed);

      if (!result.success) {
        setStatus("error");
        setFeedback(result.message || t.newsletter.error);
        return;
      }

      setStatus("done");
      setFeedback(
        result.alreadySubscribed
          ? t.newsletter.alreadySubscribed
          : t.newsletter.thanks,
      );
      setEmail("");
    } catch (err) {
      // A rejected address is the visitor's input, not a failed save.
      const responseStatus =
        typeof err === "object" && err !== null
          ? (err as { response?: { status?: number } }).response?.status
          : undefined;

      setStatus("error");
      setFeedback(
        responseStatus === 400 ? t.newsletter.invalid : t.newsletter.error,
      );
    }
  };

  const columnEntries = [
    t.columns.discover,
    t.columns.joinKinFeast,
    t.columns.company,
    t.columns.business,
    t.columns.support,
  ];

  return (
    <footer className="relative border-t border-stone-200/70 bg-gradient-to-b from-stone-50 to-white dark:border-stone-800/70 dark:from-stone-950 dark:to-stone-900">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />

      <div className="page-container py-14 sm:py-16 lg:py-20">
        {/* Brand row */}
        <div className="flex flex-col gap-8 border-b border-stone-200/70 pb-10 dark:border-stone-800/70 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Link to="/" className="inline-block">
              <img
                src={logoDark}
                srcSet={`${logoDarkSm} 160w, ${logoDark} 320w`}
                sizes="160px"
                alt="KinFeast"
                width={320}
                height={85}
                className="hidden h-auto w-[160px] dark:block"
              />

              <img
                src={logoLight}
                srcSet={`${logoLightSm} 160w, ${logoLight} 320w`}
                sizes="160px"
                alt="KinFeast"
                width={320}
                height={90}
                className="block h-auto w-[160px] dark:hidden"
              />
            </Link>

            <p className="mt-4 text-base font-medium text-stone-800 dark:text-stone-200">
              {t.brand.tagline}
            </p>

            <p className="mt-2 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400">
              {t.brand.description}
            </p>
          </div>

          {/* Language selector */}
          <div className="shrink-0">
            <label className="sr-only" htmlFor="footer-language">
              {t.languageSelectorLabel}
            </label>

            <select
              id="footer-language"
              aria-label={t.languageSelectorLabel}
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value as typeof language)
              }
              className="rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 outline-none transition-colors hover:border-orange-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option key={option.code} value={option.code}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main footer content */}
        <div className="grid gap-12 py-12 lg:grid-cols-12">
          {/* Contact / newsletter */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-stone-900 dark:text-white">
              {t.newsletter.title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-stone-600 dark:text-stone-400">
              {t.newsletter.description}
            </p>

            <form onSubmit={handleSubmit} className="mt-5">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.newsletter.placeholder}
                  aria-label={t.newsletter.placeholder}
                  required
                  className="h-11 min-w-0 flex-1 rounded-xl border border-stone-200 bg-white px-3.5 text-sm text-stone-900 outline-none transition-all placeholder:text-stone-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 dark:border-stone-700 dark:bg-stone-900 dark:text-white dark:placeholder:text-stone-500"
                />

                <button
                  type="submit"
                  aria-label={t.newsletter.subscribe}
                  disabled={status === "loading"}
                  className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-700 text-white transition-all hover:bg-orange-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  />
                </button>
              </div>

              {(status === "done" || status === "error") && feedback && (
                <p
                  role="status"
                  className={
                    status === "done"
                      ? "mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                      : "mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-700 dark:text-rose-400"
                  }
                >
                  <span
                    className={
                      status === "done"
                        ? "inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"
                        : "inline-block h-1.5 w-1.5 rounded-full bg-rose-500"
                    }
                  />
                  {feedback}
                </p>
              )}
            </form>

            <p className="mt-2 text-[11px] leading-5 text-stone-400 dark:text-stone-500">
              {t.newsletter.disclaimer}
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={`mailto:${t.contact.email}`}
                className="flex items-center gap-3 text-sm text-stone-600 transition-colors hover:text-orange-500 dark:text-stone-400 dark:hover:text-orange-400"
              >
                <Mail
                  size={16}
                  className="shrink-0 text-orange-500"
                />
                <span>{t.contact.email}</span>
              </a>

              <a
                href={`tel:${translations.en.footer.contact.phone.replace(
                  /\s+/g,
                  "",
                )}`}
                className="flex items-center gap-3 text-sm text-stone-600 transition-colors hover:text-orange-500 dark:text-stone-400 dark:hover:text-orange-400"
              >
                <Phone
                  size={16}
                  className="shrink-0 text-orange-500"
                />
                <span>{t.contact.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-stone-600 dark:text-stone-400">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-orange-500"
                />
                <span>{t.contact.address}</span>
              </div>
            </div>
          </div>

          {/* Footer columns */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
              {columnEntries.map((column) => (
                <div key={column.title}>
                  <h3 className="text-sm font-semibold text-stone-900 dark:text-white">
                    {column.title}
                  </h3>

                  <ul className="mt-4 space-y-3">
                    {column.links.map((item, index) => (
                      <li key={item}>
                        <Link
                          to={column.hrefs[index]}
                          className="group inline-flex items-center text-sm text-stone-600 transition-colors hover:text-orange-500 dark:text-stone-400 dark:hover:text-orange-400"
                        >
                          <span className="relative">
                            {String(item)}

                            <span className="absolute -bottom-0.5 start-0 h-px w-0 bg-orange-400 transition-all group-hover:w-full" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-200/70 dark:border-stone-800/70">
        <div className="page-container flex flex-col gap-6 py-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Copyright */}
          <p className="text-xs text-stone-500 dark:text-stone-500">
            © {new Date().getFullYear()} KinFeast. {t.legal.copyright}
          </p>

          {/* Made with care, and who operates the site */}
          <div className="text-xs text-stone-500 dark:text-stone-500 lg:text-end">
            <p>{t.madeWithCare}</p>
            <p className="mt-1">{t.operator}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
