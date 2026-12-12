import { Package, Handshake, Users, Sparkles } from "lucide-react";

import MarketingPage, {
  type MarketingContent,
} from "../../components/marketing/MarketingPage";

const en: MarketingContent = {
  docTitle: "KinFeast for Brands",
  badge: "For brands",
  title: "Put your product in real kitchens",
  subtitle:
    "Work with KinFeast chefs and creators to show your food products in recipes people actually cook.",
  primary: { label: "Talk to us", to: "/contact?subject=Brands" },
  secondary: { label: "Creator program", to: "/creator-program" },
  sections: [
    {
      icon: Handshake,
      title: "Chef partnerships",
      description:
        "We connect your brand with chefs who cook with products like yours.",
    },
    {
      icon: Users,
      title: "An engaged audience",
      description:
        "Reach people who browse, save and cook recipes every day.",
    },
    {
      icon: Sparkles,
      title: "Recipe content",
      description:
        "Get your product featured inside recipes, not next to them.",
    },
  ],
  closing: {
    title: "Have a food brand?",
    text: "Tell us about your product and goals.",
    cta: { label: "Contact us", to: "/contact?subject=Brands" },
  },
};

const ar: MarketingContent = {
  docTitle: "KinFeast للبراندات",
  badge: "للبراندات",
  title: "حط منتجك في مطابخ حقيقية",
  subtitle:
    "اشتغل مع شيفات وصنّاع محتوى KinFeast لعرض منتجاتك الغذائية داخل وصفات الناس بتطبخها فعلاً.",
  primary: { label: "كلمنا", to: "/contact?subject=Brands" },
  secondary: { label: "برنامج صنّاع المحتوى", to: "/creator-program" },
  sections: [
    {
      icon: Handshake,
      title: "شراكات مع الشيفات",
      description:
        "بنوصّل براندك بشيفات بتطبخ بمنتجات زي منتجاتك.",
    },
    {
      icon: Users,
      title: "جمهور متفاعل",
      description:
        "وصّل لناس بتتصفح وتحفظ وتطبخ وصفات كل يوم.",
    },
    {
      icon: Sparkles,
      title: "محتوى وصفات",
      description:
        "منتجك يظهر جوه الوصفات مش جنبها.",
    },
  ],
  closing: {
    title: "عندك براند أكل؟",
    text: "عرّفنا بمنتجك وأهدافك.",
    cta: { label: "تواصل معانا", to: "/contact?subject=Brands" },
  },
};

export default function BrandsPage() {
  return <MarketingPage icon={Package} content={{ en, ar }} backTo="/business" />;
}
