import { Camera, Sparkles, TrendingUp, Handshake } from "lucide-react";

import MarketingPage, {
  type MarketingContent,
} from "../../components/marketing/MarketingPage";

const en: MarketingContent = {
  docTitle: "Creator Program | KinFeast",
  badge: "Creator Program",
  title: "Create with KinFeast",
  subtitle:
    "For food creators with an audience. Tell us about your channel and we will talk about working together.",
  primary: { label: "Apply to the program", to: "/contact?subject=Creator%20Program" },
  secondary: { label: "Become a chef", to: "/become-a-chef" },
  sections: [
    {
      icon: Camera,
      title: "Feature your content",
      description:
        "Get your recipes in front of the KinFeast community.",
    },
    {
      icon: Handshake,
      title: "Brand collaborations",
      description:
        "We connect creators with brands that fit their food.",
    },
    {
      icon: TrendingUp,
      title: "Grow together",
      description:
        "Share ideas with the team about what the community wants to cook.",
    },
    {
      icon: Sparkles,
      title: "Early access",
      description:
        "Try new KinFeast features before they launch.",
    },
  ],
  stepsTitle: "How to join",
  steps: [
    { title: "Send us a message", description: "Tell us about your channel and audience." },
    { title: "We get back to you", description: "The team reviews each application by hand." },
    { title: "Start creating", description: "We agree on how to work together." },
  ],
  closing: {
    title: "Run a food channel?",
    text: "Send us a short message and we will take it from there.",
    cta: { label: "Contact us", to: "/contact?subject=Creator%20Program" },
  },
};

const ar: MarketingContent = {
  docTitle: "برنامج صنّاع المحتوى | KinFeast",
  badge: "برنامج صنّاع المحتوى",
  title: "اصنع محتواك مع KinFeast",
  subtitle:
    "لصنّاع محتوى الطعام الذين لديهم جمهور. عرّفنا بقناتك ونتحدث عن التعاون.",
  primary: { label: "قدّم على البرنامج", to: "/contact?subject=Creator%20Program" },
  secondary: { label: "كن شيف", to: "/become-a-chef" },
  sections: [
    {
      icon: Camera,
      title: "اعرض محتواك",
      description:
        "وصّل وصفاتك لمجتمع KinFeast.",
    },
    {
      icon: Handshake,
      title: "تعاون مع العلامات التجارية",
      description:
        "نصل صنّاع المحتوى بعلامات تجارية تناسب محتواهم.",
    },
    {
      icon: TrendingUp,
      title: "لنكبر معاً",
      description:
        "شارك الفريق أفكارك عمّا يريد المجتمع طبخه.",
    },
    {
      icon: Sparkles,
      title: "وصول مبكر",
      description:
        "جرّب مزايا KinFeast الجديدة قبل إطلاقها.",
    },
  ],
  stepsTitle: "كيف تنضم",
  steps: [
    { title: "أرسل لنا رسالة", description: "عرّفنا بقناتك وجمهورك." },
    { title: "نرد عليك", description: "يراجع الفريق كل طلب بنفسه." },
    { title: "ابدأ الإبداع", description: "نتفق معاً على طريقة العمل." },
  ],
  closing: {
    title: "عندك قناة أكل؟",
    text: "أرسل لنا رسالة قصيرة وسنكمل معك.",
    cta: { label: "تواصل معنا", to: "/contact?subject=Creator%20Program" },
  },
};

export default function CreatorProgramPage() {
  return <MarketingPage icon={Sparkles} content={{ en, ar }} />;
}
