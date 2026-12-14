import { BookOpen, ChefHat, Heart, Megaphone, Users } from "lucide-react";

import MarketingPage, {
  type MarketingContent,
} from "../../components/marketing/MarketingPage";

const en: MarketingContent = {
  docTitle: "Become a KinFeast Chef",
  badge: "For chefs",
  title: "Share your kitchen with the world",
  subtitle:
    "Publish your recipes, build a following and get discovered by food lovers, restaurants and brands. A chef account is free.",
  primary: { label: "Create a chef account", to: "/register" },
  secondary: { label: "Meet our chefs", to: "/featured-chefs" },
  sections: [
    {
      icon: BookOpen,
      title: "Publish your recipes",
      description:
        "Write recipes with photos, steps and ingredients. Your recipes live on your own chef page.",
    },
    {
      icon: Users,
      title: "Grow a following",
      description:
        "People follow chefs they like, save their recipes and leave reviews and likes.",
    },
    {
      icon: Heart,
      title: "Your profile is your CV",
      description:
        "Published recipes, likes and reviews are what employers see when you apply for jobs on KinFeast Careers.",
    },
    {
      icon: Megaphone,
      title: "Get hired, or hire",
      description:
        "Apply to jobs from restaurants, channels and brands. Chefs can also post jobs of their own.",
    },
  ],
  stepsTitle: "How it works",
  steps: [
    {
      title: "Sign up as a chef",
      description: "Pick the chef option when you create your account.",
    },
    {
      title: "Complete your profile",
      description: "Add a photo, a short bio and your specialties.",
    },
    {
      title: "Publish your first recipe",
      description: "Add it from your chef dashboard and share the link.",
    },
  ],
  closing: {
    title: "Ready to cook for the community?",
    text: "Create your chef account and publish your first recipe today.",
    cta: { label: "Get started", to: "/register" },
  },
};

const ar: MarketingContent = {
  docTitle: "كن شيف في KinFeast",
  badge: "للشيفات",
  title: "شارك مطبخك مع العالم",
  subtitle:
    "انشر وصفاتك، وكوّن جمهورك، ودع محبي الطعام والمطاعم والعلامات التجارية يكتشفونك. حساب الشيف مجاني.",
  primary: { label: "أنشئ حساب شيف", to: "/register" },
  secondary: { label: "تعرّف على الشيفات", to: "/featured-chefs" },
  sections: [
    {
      icon: BookOpen,
      title: "انشر وصفاتك",
      description:
        "اكتب وصفاتك بالصور والخطوات والمقادير. وتتجمع وصفاتك في صفحتك كشيف.",
    },
    {
      icon: Users,
      title: "كوّن جمهورك",
      description:
        "يتابع الناس الشيفات التي تعجبهم، ويحفظون الوصفات ويتركون الإعجابات والتقييمات.",
    },
    {
      icon: Heart,
      title: "ملفك الشخصي هو سيرتك الذاتية",
      description:
        "الوصفات المنشورة والإعجابات والتقييمات هي ما يراه صاحب العمل عندما تتقدّم على KinFeast Careers.",
    },
    {
      icon: Megaphone,
      title: "اعمل أو وظّف",
      description:
        "تقدّم لوظائف من مطاعم وقنوات وعلامات تجارية. ويمكن للشيف أيضاً نشر الوظائف.",
    },
  ],
  stepsTitle: "كيف تعمل المنصة",
  steps: [
    {
      title: "سجّل كشيف",
      description: "اختر خيار الشيف عند إنشاء الحساب.",
    },
    {
      title: "أكمل ملفك الشخصي",
      description: "أضف صورة ونبذة قصيرة وتخصصاتك.",
    },
    {
      title: "انشر أول وصفة",
      description: "أضفها من لوحة الشيف وشارك الرابط.",
    },
  ],
  closing: {
    title: "هل أنت مستعد للطهي من أجل المجتمع؟",
    text: "أنشئ حساب الشيف وانشر أول وصفة اليوم.",
    cta: { label: "ابدأ الآن", to: "/register" },
  },
};

export default function BecomeChefPage() {
  return <MarketingPage icon={ChefHat} content={{ en, ar }} />;
}
