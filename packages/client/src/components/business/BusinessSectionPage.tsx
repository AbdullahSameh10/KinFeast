import { ArrowLeft, ArrowRight, Check, ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

import BusinessTermsLink from "./BusinessTermsLink";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";

export interface BusinessLink {
  label: string;
  to: string;
}

export interface BusinessSectionContent {
  docTitle: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  primary: BusinessLink;
  /** Quiet second route, drawn as a text link so it never competes with the primary. */
  secondary?: BusinessLink;
  /** Shown under the secondary link, e.g. what an account is needed for. */
  secondaryNote?: string;
  /** How fast we answer a contact request. Sits under both contact buttons. */
  replyNote?: string;
  stepsTitle: string;
  steps: { title: string; description: string }[];
  includedTitle: string;
  included: { title: string; description: string }[];
  faqTitle: string;
  faq: { question: string; answer: string }[];
  closing: {
    title: string;
    text: string;
    cta: BusinessLink;
  };
}

interface BusinessSectionPageProps {
  icon: LucideIcon;
  content: { en: BusinessSectionContent; ar: BusinessSectionContent };
}

/**
 * One page inside the business section. Same bones as the /business overview —
 * eyebrow, title, cards, closing strip — so the three sub-pages read as parts of
 * one site rather than three separate landing pages.
 */
function BusinessSectionPage({ icon: EyebrowIcon, content }: BusinessSectionPageProps) {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const t = content[language];
  const Arrow = isArabic ? ArrowLeft : ArrowRight;
  const BackArrow = isArabic ? ArrowRight : ArrowLeft;

  useDocumentTitle(t.docTitle);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div>
      <section className="relative isolate overflow-hidden border-b border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-orange-300/20 blur-3xl dark:bg-orange-500/10" />

          <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-500/10" />
        </div>

        <div className="page-container py-14 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-7">
              <Link
                to="/business"
                className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-4 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-800 dark:border-stone-700 dark:bg-stone-900/80 dark:text-stone-300 dark:hover:border-orange-500/50 dark:hover:text-orange-400"
              >
                <BackArrow size={14} aria-hidden="true" />

                {isArabic ? "رجوع إلى KinFeast Business" : "Back to KinFeast Business"}
              </Link>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-800 shadow-sm dark:border-orange-900 dark:bg-stone-900/80 dark:text-orange-300">
              <EyebrowIcon size={15} aria-hidden="true" />

              {t.eyebrow}
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-stone-950 dark:text-white sm:text-5xl">
              {t.title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-stone-600 dark:text-stone-300">
              {t.subtitle}
            </p>

            <div className="mt-9 flex flex-col items-center gap-3">
              <Link
                to={t.primary.to}
                className="inline-flex items-center gap-2 rounded-full bg-orange-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-800"
              >
                {t.primary.label}

                <Arrow size={16} aria-hidden="true" />
              </Link>

              {t.replyNote && (
                <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {t.replyNote}
                </p>
              )}

              {t.secondary && (
                <Link
                  to={t.secondary.to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-orange-800 hover:decoration-orange-300 dark:text-stone-300 dark:decoration-stone-600 dark:hover:text-orange-400"
                >
                  {t.secondary.label}

                  <Arrow size={14} aria-hidden="true" />
                </Link>
              )}

              {t.secondaryNote && (
                <p className="max-w-md text-xs leading-6 text-stone-500 dark:text-stone-400">
                  {t.secondaryNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="page-container py-14 sm:py-16">
        <h2 className="text-center text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
          {t.stepsTitle}
        </h2>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {t.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-3xl border border-stone-200 bg-white p-7 dark:border-stone-800 dark:bg-stone-900"
            >
              <span className="text-xs font-black tracking-widest text-orange-800 dark:text-orange-400">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-2 text-lg font-bold text-stone-950 dark:text-white">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-7 text-stone-600 dark:text-stone-400">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-container pb-14 sm:pb-16">
        <h2 className="text-center text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
          {t.includedTitle}
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {t.included.map((item) => (
            <article
              key={item.title}
              className="flex gap-4 rounded-3xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-orange-800 dark:bg-orange-400/10 dark:text-orange-400">
                <Check size={17} aria-hidden="true" />
              </span>

              <div>
                <h3 className="text-base font-bold text-stone-950 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-stone-600 dark:text-stone-400">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-container pb-16">
        <h2 className="text-center text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
          {t.faqTitle}
        </h2>

        <div className="mx-auto mt-8 max-w-3xl divide-y divide-stone-200 overflow-hidden rounded-3xl border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
          {t.faq.map((item) => (
            <details key={item.question} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start text-base font-semibold text-stone-950 [&::-webkit-details-marker]:hidden dark:text-white">
                <span>{item.question}</span>

                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-stone-400 transition-transform group-open:rotate-180 dark:text-stone-500"
                />
              </summary>

              <p className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-400">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="page-container pb-16">
        <div className="rounded-3xl border border-stone-200 bg-stone-50 p-8 text-center dark:border-stone-800 dark:bg-stone-900/60 sm:p-12">
          <h2 className="text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
            {t.closing.title}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400">
            {t.closing.text}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <Link
              to={t.closing.cta.to}
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-200"
            >
              {t.closing.cta.label}

              <Arrow size={16} aria-hidden="true" />
            </Link>
            <BusinessTermsLink />
          </div>

          {t.replyNote && (
            <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
              {t.replyNote}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default BusinessSectionPage;
