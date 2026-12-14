import { ArrowRight } from "lucide-react";
import { Briefcase, Handshake, Megaphone, Package, Sparkles, Store } from "lucide-react";
import { Link } from "react-router-dom";

import MarketingPage, {
  type MarketingContent,
} from "../../components/marketing/MarketingPage";
import { useLanguage } from "../../hooks/useLanguage";

const en: MarketingContent = {
  docTitle: "Partner With KinFeast",
  badge: "Partnerships",
  title: "Partner with KinFeast",
  subtitle:
    "Restaurants, brands, creators and advertisers work with KinFeast in different ways. Pick the one that fits you.",
  primary: { label: "Contact the team", to: "/contact?subject=Partnership" },
  secondary: { label: "See open jobs", to: "/careers" },
  sections: [
    {
      icon: Handshake,
      title: "One team, many ways to work together",
      description:
        "Start with the option closest to what you do. If none fits, send us a message.",
    },
  ],
  closing: {
    title: "Not sure where you fit?",
    text: "Tell us what you have in mind and we will point you the right way.",
    cta: { label: "Contact us", to: "/contact?subject=Partnership" },
  },
};

const ar: MarketingContent = {
  docTitle: "اشترك مع KinFeast",
  badge: "الشراكات",
  title: "اشترك مع KinFeast",
  subtitle:
    "تعمل المطاعم والعلامات التجارية وصنّاع المحتوى والمعلنون مع KinFeast بطرق مختلفة. اختر ما يناسبك.",
  primary: { label: "تواصل مع الفريق", to: "/contact?subject=Partnership" },
  secondary: { label: "عرض الوظائف المفتوحة", to: "/careers" },
  sections: [
    {
      icon: Handshake,
      title: "فريق واحد وطرق عديدة للتعاون",
      description:
        "ابدأ بالخيار الأقرب إلى عملك. وإن لم يوجد خيار مناسب فأرسل لنا رسالة.",
    },
  ],
  closing: {
    title: "لا تعرف أين موقعك؟",
    text: "أخبرنا بما يدور في ذهنك وسنوجّهك إلى المكان المناسب.",
    cta: { label: "تواصل معنا", to: "/contact?subject=Partnership" },
  },
};

const links = [
  { to: "/business/restaurants", icon: Store, en: ["Restaurants", "Hire chefs and reach food lovers."], ar: ["المطاعم", "وظّف شيفات وصِل إلى محبي الطعام."] },
  { to: "/business/brands", icon: Package, en: ["Brands", "Feature your product in real recipes."], ar: ["البراندات", "اعرض منتجك داخل وصفات حقيقية."] },
  { to: "/creator-program", icon: Sparkles, en: ["Creators", "Join the Creator Program."], ar: ["صنّاع المحتوى", "انضم لبرنامج صنّاع المحتوى."] },
  { to: "/business/advertising", icon: Megaphone, en: ["Advertising", "Reach home cooks while they search."], ar: ["الإعلانات", "صِل إلى طبّاخي المنزل أثناء بحثهم."] },
  { to: "/careers", icon: Briefcase, en: ["Careers", "Post jobs and review chef applicants."], ar: ["الوظائف", "انشر الوظائف وراجع الشيفات المتقدمين."] },
];

export default function PartnerPage() {
  const { language } = useLanguage();
  const isArabic = language === "ar";
  return (
    <MarketingPage icon={Handshake} content={{ en, ar }}>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(({ to, icon: Icon, en: e, ar: a }) => {
          const [title, text] = isArabic ? a : e;
          return (
            <Link
              key={to}
              to={to}
              className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-orange-300 dark:border-stone-800 dark:bg-stone-900"
            >
              <Icon className="text-orange-700 dark:text-orange-400" size={22} />
              <h3 className="mt-4 text-lg font-extrabold text-stone-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                {text}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-orange-700 dark:text-orange-400">
                {isArabic ? "افتح" : "Open"}
                <ArrowRight size={15} className="rtl:rotate-180" />
              </span>
            </Link>
          );
        })}
      </div>
    </MarketingPage>
  );
}
