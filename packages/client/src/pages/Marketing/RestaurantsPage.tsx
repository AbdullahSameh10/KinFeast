import { Store } from "lucide-react";

import BusinessSectionPage, {
  type BusinessSectionContent,
} from "../../components/business/BusinessSectionPage";

const en: BusinessSectionContent = {
  docTitle: "KinFeast Business · Restaurants",
  eyebrow: "For restaurants",
  title: "Put your restaurant in front of people choosing where to eat",
  subtitle:
    "KinFeast is a recipe and chef platform used by people planning what to cook and where to eat. We agree with you on how your restaurant appears, and we connect you with chefs who apply with their cooking.",
  primary: { label: "Talk to us", to: "/contact?subject=Restaurants" },
  secondary: { label: "See the chefs you would hire", to: "/chefs" },
  secondaryNote:
    "Posting a job needs a free account and a short approval from us. Looking at chefs needs neither.",
  replyNote: "We reply within 48 hours.",
  stepsTitle: "How we work together",
  steps: [
    {
      title: "Tell us about your restaurant",
      description:
        "The name, the city, the kind of kitchen, and what you want from us: hiring, exposure, or both. One message is enough to start.",
    },
    {
      title: "We agree the format",
      description:
        "We look at what you have, propose how your restaurant should appear, and put it in writing with the price before anything goes live.",
    },
    {
      title: "You publish and receive",
      description:
        "After you approve, what we agreed goes live. If you want to hire, your kitchen jobs go up and applications arrive with a written message from each chef.",
    },
  ],
  includedTitle: "What you get",
  included: [
    {
      title: "Your kitchen jobs on KinFeast",
      description:
        "You post the job with its type, salary and closing date, and applications arrive as written messages from chefs, not just attached CVs.",
    },
    {
      title: "Chefs chosen by what they cook",
      description:
        "Every chef profile shows their recipes, their likes and their reviews, so you shortlist on the cooking rather than on the pitch.",
    },
    {
      title: "A written plan for how you appear",
      description:
        "How your restaurant appears is written down and sent to you before it is published, and changed until you approve it.",
    },
    {
      title: "A clear price before you start",
      description:
        "We do not do the work and then send an invoice. The price reaches you in writing before we publish anything or open anything up.",
    },
  ],
  faqTitle: "Common questions",
  faq: [
    {
      question: "Do I need an account to hire a chef?",
      answer:
        "Yes. Posting a job needs a free KinFeast account, then a hiring profile in your restaurant's name, then a short approval from us before your first job goes live. You can browse jobs and chef profiles before that, without an account.",
    },
    {
      question: "Will you publish my restaurant's name without asking?",
      answer:
        "No. Neither the name nor any detail about your restaurant is published before you approve the draft.",
    },
    {
      question: "What does it cost?",
      answer:
        "There is no fixed price list. The price depends on the format we agree on, and it reaches you in writing before we start.",
    },
    {
      question: "How do I start?",
      answer:
        "Send us the restaurant's name, its city and what you need, and we reply with the format and the price.",
    },
  ],
  closing: {
    title: "Do you run a restaurant?",
    text: "Send us the name of your restaurant and what you need, and we reply with the format and the price before you commit to anything.",
    cta: { label: "Talk to us", to: "/contact?subject=Restaurants" },
  },
};

const ar: BusinessSectionContent = {
  docTitle: "KinFeast Business · المطاعم",
  eyebrow: "للمطاعم",
  title: "مطعمك أمام من يبحث عن مكان يأكل فيه",
  subtitle:
    "KinFeast منصة وصفات وطهاة يستخدمها من يخطط لما يطبخه وأين يأكل. نتفق معك على شكل ظهور مطعمك، ونوصلك بطهاة يتقدمون بأعمالهم لا بسيرتهم فقط.",
  primary: { label: "تحدث إلينا", to: "/contact?subject=Restaurants" },
  secondary: { label: "شاهد الطهاة الذين ستوظفهم", to: "/chefs" },
  secondaryNote:
    "نشر وظيفة يحتاج حساباً مجانياً وموافقة قصيرة منّا. ومشاهدة الطهاة لا تحتاج شيئاً.",
  replyNote: "نرد خلال 48 ساعة.",
  stepsTitle: "كيف نعمل معاً",
  steps: [
    {
      title: "أخبرنا بمطعمك",
      description:
        "اسم المطعم، والمدينة، ونوع المطبخ، وما تريده منّا: توظيف، أو ظهور، أو الاثنان. رسالة واحدة تكفي للبدء.",
    },
    {
      title: "نتفق على الشكل",
      description:
        "نراجع ما لديك، ونقترح شكل الظهور المناسب، ونكتبه مع السعر قبل أن يُنشر أي شيء.",
    },
    {
      title: "تنشر وتستقبل",
      description:
        "بعد موافقتك يُنشر ما اتفقنا عليه. وإن أردت التوظيف، تُنشر وظائف مطبخك وتصلك الطلبات مع رسالة مكتوبة من كل طاهٍ.",
    },
  ],
  includedTitle: "ما تحصل عليه",
  included: [
    {
      title: "وظائف مطبخك على KinFeast",
      description:
        "تنشر الوظيفة بنوعها وراتبها وتاريخ إغلاقها، وتصلك الطلبات رسائلَ مكتوبة من الطهاة، لا ملفات مرفقة فقط.",
    },
    {
      title: "اختيار الطهاة بما طبخوه",
      description:
        "ملف كل طاهٍ يعرض وصفاته وإعجاباتها وتقييماتها، فتقارن على أساس الطبخ لا على أساس العرض.",
    },
    {
      title: "خطة ظهور مكتوبة",
      description:
        "شكل ظهور مطعمك يُكتب ويُرسل إليك قبل النشر، ويُعدَّل حتى توافق عليه.",
    },
    {
      title: "سعر واضح قبل البدء",
      description:
        "لا نؤدي العمل ثم نرسل فاتورة. السعر يصلك مكتوباً قبل أن ننشر شيئاً أو نفتح شيئاً.",
    },
  ],
  faqTitle: "أسئلة متكررة",
  faq: [
    {
      question: "هل أحتاج إلى حساب لأوظّف طاهياً؟",
      answer:
        "نعم. نشر وظيفة يحتاج حساباً مجانياً على KinFeast، ثم ملف توظيف باسم المطعم، ثم موافقة قصيرة منّا قبل نشر أول وظيفة. ويمكنك تصفح الوظائف وملفات الطهاة قبل ذلك دون حساب.",
    },
    {
      question: "هل تنشرون اسم مطعمي دون موافقتي؟",
      answer:
        "لا. لا يُنشر اسم المطعم ولا أي تفصيل عنه قبل أن توافق على المسودة.",
    },
    {
      question: "ما التكلفة؟",
      answer:
        "لا توجد قائمة أسعار ثابتة. السعر يُحدَّد بحسب الشكل الذي نتفق عليه، ويصلك مكتوباً قبل البدء.",
    },
    {
      question: "كيف أبدأ؟",
      answer:
        "أرسل لنا اسم المطعم ومدينته وما تحتاجه، ونرد بالشكل والسعر.",
    },
  ],
  closing: {
    title: "هل تدير مطعماً؟",
    text: "أرسل لنا اسم المطعم وما تحتاجه، ونرد بالشكل والسعر قبل أي التزام.",
    cta: { label: "تحدث إلينا", to: "/contact?subject=Restaurants" },
  },
};

export default function RestaurantsPage() {
  return <BusinessSectionPage icon={Store} content={{ en, ar }} />;
}
