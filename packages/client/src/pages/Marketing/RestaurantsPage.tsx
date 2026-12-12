import { Store, Briefcase, Users, Megaphone } from "lucide-react";

import MarketingPage, {
  type MarketingContent,
} from "../../components/marketing/MarketingPage";

const en: MarketingContent = {
  docTitle: "KinFeast for Restaurants",
  badge: "For restaurants",
  title: "Reach the people who love to cook and eat",
  subtitle:
    "Hire chefs from KinFeast, and talk to us about showing your restaurant to our community.",
  primary: { label: "Talk to us", to: "/contact?subject=Restaurants" },
  secondary: { label: "Post a job", to: "/hiring" },
  sections: [
    {
      icon: Briefcase,
      title: "Hire real chefs",
      description:
        "Post a job on KinFeast Careers and review chefs by their recipes, likes and reviews.",
    },
    {
      icon: Users,
      title: "Reach food lovers",
      description:
        "Show your restaurant to a community that cares about food.",
    },
    {
      icon: Megaphone,
      title: "Work with us",
      description:
        "Tell us what you need and we will find a format that fits.",
    },
  ],
  closing: {
    title: "Run a restaurant?",
    text: "Send us a message about what you are looking for.",
    cta: { label: "Contact us", to: "/contact?subject=Restaurants" },
  },
};

const ar: MarketingContent = {
  docTitle: "KinFeast للمطاعم",
  badge: "للمطاعم",
  title: "وصّل للناس اللي بتحب تطبخ وتاكل",
  subtitle:
    "وظّف شيفات من KinFeast، وكلمنا عن إظهار مطعمك لمجتمعنا.",
  primary: { label: "كلمنا", to: "/contact?subject=Restaurants" },
  secondary: { label: "انشر وظيفة", to: "/hiring" },
  sections: [
    {
      icon: Briefcase,
      title: "وظّف شيفات حقيقيين",
      description:
        "انشر وظيفة على KinFeast Careers وراجع الشيفات من وصفاتهم ولايكاتهم وتقييماتهم.",
    },
    {
      icon: Users,
      title: "وصّل لمحبي الأكل",
      description:
        "اعرض مطعمك لمجتمع بيهتم بالأكل.",
    },
    {
      icon: Megaphone,
      title: "اشتغل معانا",
      description:
        "قولنا محتاج إيه ونلاقي الشكل المناسب.",
    },
  ],
  closing: {
    title: "عندك مطعم؟",
    text: "ابعتلنا رسالة بتوضح محتاج إيه.",
    cta: { label: "تواصل معانا", to: "/contact?subject=Restaurants" },
  },
};

export default function RestaurantsPage() {
  return <MarketingPage icon={Store} content={{ en, ar }} backTo="/business" />;
}
