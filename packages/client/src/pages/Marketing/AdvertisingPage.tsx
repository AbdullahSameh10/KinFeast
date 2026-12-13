import { Megaphone } from "lucide-react";

import BusinessSectionPage, {
  type BusinessSectionContent,
} from "../../components/business/BusinessSectionPage";

const en: BusinessSectionContent = {
  docTitle: "KinFeast Business · Advertising",
  eyebrow: "Advertising",
  title: "Advertise where people plan what to cook and buy",
  subtitle:
    "We do not sell ready-made ad slots in bulk. We agree a format that fits the platform, and put in writing what you get before you pay.",
  primary: { label: "Talk to us", to: "/contact?subject=Advertising" },
  secondary: { label: "Read about partnerships", to: "/partner-with-us" },
  replyNote: "We reply within 48 hours.",
  stepsTitle: "How we work together",
  steps: [
    {
      title: "Tell us the goal",
      description:
        "Who you want to reach, what you want them to do, and your rough budget. One message is enough to start.",
    },
    {
      title: "We propose a placement and a duration",
      description:
        "Where your ad appears, for how long, and in what shape, sent to you in one offer with the price.",
    },
    {
      title: "We run it and send what was measured",
      description:
        "Once it is live you get what was actually measured, not an estimate.",
    },
  ],
  includedTitle: "What you get",
  included: [
    {
      title: "An audience inside the recipe pages",
      description:
        "Your ad is seen by people reading a recipe or browsing a category, in a context they chose themselves.",
    },
    {
      title: "Placement and duration in writing",
      description:
        "Before you pay you know where your ad appears, how long it runs, and who sees it.",
    },
    {
      title: "An ad marked as an ad",
      description:
        "Your ad does not pose as a recipe or as an opinion from the KinFeast team.",
    },
    {
      title: "Measurement after the run",
      description:
        "What it actually got, views and clicks as measured, with no estimated numbers.",
    },
  ],
  faqTitle: "Common questions",
  faq: [
    {
      question: "How is the price set?",
      answer:
        "By placement and duration. You get a written offer with the placement, the duration and the price before you pay anything.",
    },
    {
      question: "Can I see the ad before it runs?",
      answer:
        "Yes. You review the shape and the placement before it goes live, and nothing runs before you approve it.",
    },
    {
      question: "Will you run any ad?",
      answer:
        "No. We turn down ads that conflict with what the site publishes or that mislead the reader, and no ad is dressed up as a recipe or as an opinion from the KinFeast team.",
    },
    {
      question: "How do I start?",
      answer:
        "Send your goal, your audience and your rough budget, and we reply with the offer.",
    },
  ],
  closing: {
    title: "Do you want to advertise on KinFeast?",
    text: "Send your goal and your rough budget, and we reply with a written offer before you commit to anything.",
    cta: { label: "Talk to us", to: "/contact?subject=Advertising" },
  },
};

const ar: BusinessSectionContent = {
  docTitle: "KinFeast Business · الإعلانات",
  eyebrow: "الإعلانات",
  title: "أعلن حيث يخطط الناس لما يطبخونه ويشترونه",
  subtitle:
    "لا نبيع مساحات جاهزة بالجملة. نتفق معك على شكل إعلاني يناسب المنصة، ونكتب ما ستحصل عليه قبل أن تدفع.",
  primary: { label: "تحدث إلينا", to: "/contact?subject=Advertising" },
  secondary: { label: "اقرأ عن الشراكات", to: "/partner-with-us" },
  replyNote: "نرد خلال 48 ساعة.",
  stepsTitle: "كيف نعمل معاً",
  steps: [
    {
      title: "أخبرنا بالهدف",
      description:
        "من تريد أن تصل إليه، وما تريده منه، وميزانيتك التقريبية. رسالة واحدة تكفي للبدء.",
    },
    {
      title: "نقترح موضعاً ومدى",
      description:
        "أين يظهر إعلانك، ولأي مدة، وبأي شكل، ويصلك ذلك في عرض واحد مع السعر.",
    },
    {
      title: "نشغّله ونرسل ما قيس",
      description:
        "بعد التشغيل يصلك ما قيس فعلاً، لا تقديراً.",
    },
  ],
  includedTitle: "ما تحصل عليه",
  included: [
    {
      title: "جمهور داخل صفحات الوصفات",
      description:
        "يرى إعلانك من يقرأ وصفة أو يتصفح قسماً، في سياق اختاره هو.",
    },
    {
      title: "موضع ومدى مكتوبان",
      description:
        "قبل أن تدفع تعرف أين يظهر إعلانك، وكم يستمر، ومن يراه.",
    },
    {
      title: "إعلان موسوم كإعلان",
      description:
        "لا يتنكر إعلانك في هيئة وصفة أو رأي من فريق KinFeast.",
    },
    {
      title: "قياس بعد التشغيل",
      description:
        "ما حققه فعلاً من مشاهدات ونقرات كما قيست، بلا أرقام مُقدَّرة.",
    },
  ],
  faqTitle: "أسئلة متكررة",
  faq: [
    {
      question: "كيف يُحدَّد السعر؟",
      answer:
        "بحسب الموضع والمدى. يصلك عرض مكتوب فيه الموضع والمدى والسعر قبل أن تدفع شيئاً.",
    },
    {
      question: "هل أرى الإعلان قبل نشره؟",
      answer:
        "نعم. تراجع الشكل والموضع قبل التشغيل، ولا يُشغَّل شيء قبل موافقتك.",
    },
    {
      question: "هل تقبلون أي إعلان؟",
      answer:
        "لا. نرفض الإعلان الذي يخالف ما تنشره المنصة أو يضلل القارئ، ولا يظهر إعلان في هيئة وصفة أو رأي من فريق KinFeast.",
    },
    {
      question: "كيف أبدأ؟",
      answer:
        "أرسل هدفك وجمهورك وميزانيتك التقريبية، ونرد بالعرض.",
    },
  ],
  closing: {
    title: "هل تريد أن تعلن على KinFeast؟",
    text: "أرسل هدفك وميزانيتك التقريبية، ونرد بعرض مكتوب قبل أي التزام.",
    cta: { label: "تحدث إلينا", to: "/contact?subject=Advertising" },
  },
};

export default function AdvertisingPage() {
  return <BusinessSectionPage icon={Megaphone} content={{ en, ar }} />;
}
