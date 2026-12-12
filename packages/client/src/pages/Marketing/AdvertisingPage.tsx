import { Megaphone, Target, Users, BarChart3 } from "lucide-react";

import MarketingPage, {
  type MarketingContent,
} from "../../components/marketing/MarketingPage";

const en: MarketingContent = {
  docTitle: "Advertise on KinFeast",
  badge: "Advertising",
  title: "Advertise where people plan what to cook",
  subtitle:
    "Reach home cooks and food lovers while they search for recipes. Tell us your goal and we will suggest a format.",
  primary: { label: "Talk to us", to: "/contact?subject=Advertising" },
  secondary: { label: "Partner with us", to: "/partner-with-us" },
  sections: [
    {
      icon: Target,
      title: "Food-focused audience",
      description:
        "Your message appears next to content people chose to look at.",
    },
    {
      icon: Users,
      title: "Home cooks and chefs",
      description:
        "A community that cooks, saves and shares recipes.",
    },
    {
      icon: BarChart3,
      title: "Simple to start",
      description:
        "No long forms. Send us a message and we reply with options.",
    },
  ],
  closing: {
    title: "Want to advertise?",
    text: "Send us your goal and budget range.",
    cta: { label: "Contact us", to: "/contact?subject=Advertising" },
  },
};

const ar: MarketingContent = {
  docTitle: "أعلن على KinFeast",
  badge: "الإعلانات",
  title: "أعلن في المكان اللي الناس بتقرر فيه هتطبخ إيه",
  subtitle:
    "وصّل لطباخين البيت ومحبي الأكل وهما بيدوروا على وصفات. قولنا هدفك ونقترح عليك الشكل المناسب.",
  primary: { label: "كلمنا", to: "/contact?subject=Advertising" },
  secondary: { label: "اشترك معانا", to: "/partner-with-us" },
  sections: [
    {
      icon: Target,
      title: "جمهور مهتم بالأكل",
      description:
        "رسالتك بتظهر جنب محتوى الناس اختارت تشوفه.",
    },
    {
      icon: Users,
      title: "طباخين البيت والشيفات",
      description:
        "مجتمع بيطبخ ويحفظ ويشارك وصفات.",
    },
    {
      icon: BarChart3,
      title: "بداية بسيطة",
      description:
        "من غير فورمات طويلة. ابعتلنا رسالة وهنرد بالخيارات.",
    },
  ],
  closing: {
    title: "عايز تعلن؟",
    text: "ابعتلنا هدفك وميزانيتك التقريبية.",
    cta: { label: "تواصل معانا", to: "/contact?subject=Advertising" },
  },
};

export default function AdvertisingPage() {
  return <MarketingPage icon={Megaphone} content={{ en, ar }} backTo="/business" />;
}
