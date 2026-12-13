import { ArrowLeft, ArrowRight, Megaphone, Package, Store } from "lucide-react";
import { Link } from "react-router-dom";

import BusinessTermsLink from "../../components/business/BusinessTermsLink";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";

const copy = {
  en: {
    docTitle: "KinFeast Business",
    badge: "For restaurants, brands and advertisers",
    title: "Reach people who cook, plan and buy food",
    subtitle:
      "KinFeast is where home cooks and professional chefs look for recipes, ingredients and places to eat every day. KinFeast Business is the part of the platform built for the businesses behind that food.",
    cardsTitle: "Choose the path that fits your business",
    cards: [
      {
        to: "/business/restaurants",
        icon: Store,
        title: "Restaurants",
        text: "Put your restaurant in front of people deciding where to eat, and post kitchen jobs for chefs who apply with a real portfolio.",
        cta: "See the restaurant offer",
      },
      {
        to: "/business/brands",
        icon: Package,
        title: "Brands",
        text: "Place your product in recipes people actually cook, and work with chefs who already cook with it.",
        cta: "See the brand offer",
      },
      {
        to: "/business/advertising",
        icon: Megaphone,
        title: "Advertising",
        text: "Advertise to an audience that is planning what to cook and what to buy, in placements that do not spoil the page.",
        cta: "See the advertising offer",
      },
    ],
    closingTitle: "Not sure which one fits?",
    closingText:
      "Tell us what your business does and we will point you to the right section, or suggest something in between.",
    closingCta: "Talk to us",
    closingNote: "We reply within 48 hours.",
  },
  ar: {
    docTitle: "KinFeast Business",
    badge: "لأصحاب المطاعم والعلامات التجارية والمعلنين",
    title: "صِل إلى من يطبخ ويخطط ويشتري طعامه",
    subtitle:
      "يجمع KinFeast بين طهاة منزليين وطهاة محترفين يبحثون يومياً عن الوصفات والمكوّنات وأماكن الأكل. وKinFeast Business هو القسم المخصص للأنشطة التجارية التي تقف خلف هذا الطعام.",
    cardsTitle: "اختر المسار الذي يناسب نشاطك",
    cards: [
      {
        to: "/business/restaurants",
        icon: Store,
        title: "المطاعم",
        text: "اعرض مطعمك أمام من يقرر أين يأكل، وانشر وظائف المطبخ للطهاة الذين يتقدمون بسيرة عمل حقيقية.",
        cta: "اعرف عرض المطاعم",
      },
      {
        to: "/business/brands",
        icon: Package,
        title: "العلامات التجارية",
        text: "ضع منتجك داخل وصفات يطبخها الناس فعلاً، وتعاون مع طهاة يستخدمونه بالفعل.",
        cta: "اعرف عرض العلامات التجارية",
      },
      {
        to: "/business/advertising",
        icon: Megaphone,
        title: "الإعلانات",
        text: "أعلن أمام جمهور يخطط لما يطبخه ويشتريه، في مساحات لا تفسد تجربة الصفحة.",
        cta: "اعرف عرض الإعلانات",
      },
    ],
    closingTitle: "لم تتأكد أي مسار يناسبك؟",
    closingText:
      "أخبرنا بما يعمل به نشاطك، وسنوجهك إلى القسم المناسب أو نقترح صيغة بين الأقسام.",
    closingCta: "تواصل معنا",
    closingNote: "نرد خلال 48 ساعة.",
  },
};

function BusinessHomePage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  const t = copy[language];
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  useDocumentTitle(t.docTitle);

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

        <div className="page-container py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-800 shadow-sm dark:border-orange-900 dark:bg-stone-900/80 dark:text-orange-300">
              {t.badge}
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-stone-950 dark:text-white sm:text-5xl">
              {t.title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-stone-600 dark:text-stone-300">
              {t.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="page-container py-14 sm:py-16">
        <h2 className="text-center text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
          {t.cardsTitle}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.cards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                key={card.to}
                className="flex flex-col rounded-3xl border border-stone-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg dark:border-stone-800 dark:bg-stone-900 dark:hover:border-orange-500/50"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-800 dark:bg-orange-400/10 dark:text-orange-400">
                  <Icon size={22} aria-hidden="true" />
                </span>

                <h3 className="mt-5 text-xl font-bold text-stone-950 dark:text-white">
                  {card.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-stone-600 dark:text-stone-400">
                  {card.text}
                </p>

                <Link
                  to={card.to}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-800 transition-colors hover:text-orange-900 dark:text-orange-400 dark:hover:text-orange-300"
                >
                  {card.cta}

                  <Arrow size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="page-container pb-16">
        <div className="rounded-3xl border border-stone-200 bg-stone-50 p-8 text-center dark:border-stone-800 dark:bg-stone-900/60 sm:p-12">
          <h2 className="text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
            {t.closingTitle}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone-600 dark:text-stone-400">
            {t.closingText}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <Link
              to="/contact?subject=Business"
              className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-700 dark:bg-white dark:text-stone-900 dark:hover:bg-stone-200"
            >
              {t.closingCta}

              <Arrow size={16} aria-hidden="true" />
            </Link>
            <BusinessTermsLink />
          </div>

          <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
            {t.closingNote}
          </p>
        </div>
      </section>
    </div>
  );
}

export default BusinessHomePage;
