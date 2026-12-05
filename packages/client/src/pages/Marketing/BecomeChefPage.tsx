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
    "انشر وصفاتك، كوّن جمهورك، وخلّي محبي الأكل والمطاعم والبراندات يكتشفوك. حساب الشيف مجاني.",
  primary: { label: "اعمل حساب شيف", to: "/register" },
  secondary: { label: "تعرّف على الشيفات", to: "/featured-chefs" },
  sections: [
    {
      icon: BookOpen,
      title: "انشر وصفاتك",
      description:
        "اكتب وصفاتك بالصور والخطوات والمقادير. وصفاتك بتتجمع في صفحتك كشيف.",
    },
    {
      icon: Users,
      title: "كوّن جمهورك",
      description:
        "الناس بتتابع الشيفات اللي بتعجبها، وبتحفظ الوصفات وتسيب لايكات وتقييمات.",
    },
    {
      icon: Heart,
      title: "بروفايلك هو الـ CV",
      description:
        "الوصفات المنشورة واللايكات والتقييمات هي اللي بيشوفها صاحب الوظيفة لما تقدّم على KinFeast Careers.",
    },
    {
      icon: Megaphone,
      title: "اتوظّف أو وظّف",
      description:
        "قدّم على وظايف من مطاعم وقنوات وبراندات. والشيف كمان يقدر ينشر وظايف.",
    },
  ],
  stepsTitle: "إزاي بتشتغل",
  steps: [
    {
      title: "سجّل كشيف",
      description: "اختار خيار الشيف وإنت بتعمل الحساب.",
    },
    {
      title: "كمّل بروفايلك",
      description: "ضيف صورة ونبذة قصيرة وتخصصاتك.",
    },
    {
      title: "انشر أول وصفة",
      description: "ضيفها من لوحة الشيف وشارك اللينك.",
    },
  ],
  closing: {
    title: "جاهز تطبخ للمجتمع؟",
    text: "اعمل حساب الشيف وانشر أول وصفة النهارده.",
    cta: { label: "ابدأ دلوقتي", to: "/register" },
  },
};

export default function BecomeChefPage() {
  return <MarketingPage icon={ChefHat} content={{ en, ar }} />;
}
