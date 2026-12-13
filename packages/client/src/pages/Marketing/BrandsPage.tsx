import { Package } from "lucide-react";

import BusinessSectionPage, {
  type BusinessSectionContent,
} from "../../components/business/BusinessSectionPage";

const en: BusinessSectionContent = {
  docTitle: "KinFeast Business · Brands",
  eyebrow: "For brands",
  title: "Put your product inside recipes people actually cook",
  subtitle:
    "We agree the shape of the collaboration: recipes cooked by KinFeast chefs with your product, content from creators, or both.",
  primary: { label: "Talk to us", to: "/contact?subject=Brands" },
  secondary: { label: "How the creator program works", to: "/creator-program" },
  replyNote: "We reply within 48 hours.",
  stepsTitle: "How we work together",
  steps: [
    {
      title: "Tell us about the product",
      description:
        "What it is, how it is used in cooking, and who you want to reach. One message is enough to start.",
    },
    {
      title: "We shortlist the names",
      description:
        "We pick chefs who cook with your product, and send you their names and their work before anything is published.",
    },
    {
      title: "We publish and report",
      description:
        "The recipe or content goes up on KinFeast in the name of whoever made it, and you get what it actually got: views, saves and engagement.",
    },
  ],
  includedTitle: "What you get",
  included: [
    {
      title: "Recipes made with your product",
      description:
        "A full recipe cooked by a chef on the platform, with your product in its ingredients and its steps, not in a separate ad.",
    },
    {
      title: "A say in which chefs",
      description:
        "You review the chefs and their work before you approve, and nobody is chosen for you.",
    },
    {
      title: "Creators when they fit",
      description:
        "People from the creator program who film their cooking can join the same collaboration.",
    },
    {
      title: "A report after publishing",
      description:
        "What was actually measured, views, saves and engagement, written up after the content is live.",
    },
  ],
  faqTitle: "Common questions",
  faq: [
    {
      question: "Does the recipe carry my name or the chef's?",
      answer:
        "The chef who cooked it, with your product named in its ingredients and its text. It stays a recipe people read, not a brand page.",
    },
    {
      question: "Can I see the content before it is published?",
      answer:
        "Yes. You review the recipe or the content before it goes live, and nothing is published before you approve it.",
    },
    {
      question: "What does it cost?",
      answer:
        "There is no fixed price list. The price depends on how many recipes or pieces of content, and on the format we agree on, and it reaches you in writing before we start.",
    },
    {
      question: "How do I start?",
      answer:
        "Send us a description of the product and what you want people to see in it, and we reply with the names, the format and the price.",
    },
  ],
  closing: {
    title: "Do you have a food brand?",
    text: "Send us the product and what you want from it, and we reply with the format and the price before you commit to anything.",
    cta: { label: "Talk to us", to: "/contact?subject=Brands" },
  },
};

const ar: BusinessSectionContent = {
  docTitle: "KinFeast Business · العلامات التجارية",
  eyebrow: "للعلامات التجارية",
  title: "ضع منتجك في وصفات يطبخها الناس فعلاً",
  subtitle:
    "نتفق معك على شكل التعاون: وصفات يطبخها طهاة KinFeast بمنتجك، أو محتوى من صنّاع المحتوى، أو الاثنان معاً.",
  primary: { label: "تحدث إلينا", to: "/contact?subject=Brands" },
  secondary: { label: "كيف يعمل برنامج صنّاع المحتوى", to: "/creator-program" },
  replyNote: "نرد خلال 48 ساعة.",
  stepsTitle: "كيف نعمل معاً",
  steps: [
    {
      title: "أخبرنا بالمنتج",
      description:
        "ما هو، وكيف يُستخدم في الطبخ، ومن تريد أن تصل إليه. رسالة واحدة تكفي للبدء.",
    },
    {
      title: "نرشح الأسماء",
      description:
        "نختار طهاة يطبخون بمنتجك، ونرسل إليك أسماءهم وأعمالهم قبل أن يُنشر أي شيء.",
    },
    {
      title: "ننشر ونرسل ما تحقق",
      description:
        "تُنشر الوصفة أو المحتوى على KinFeast باسم من صنعه، ويصلك ما حققه فعلاً: مشاهدات وحفظ وتفاعل.",
    },
  ],
  includedTitle: "ما تحصل عليه",
  included: [
    {
      title: "وصفات بمنتجك",
      description:
        "وصفة كاملة يطبخها طاهٍ من المنصة، ويظهر منتجك في مكوّناتها وخطواتها، لا في إعلان منفصل.",
    },
    {
      title: "رأي في اختيار الطهاة",
      description:
        "تراجع الطهاة وأعمالهم قبل الموافقة، ولا يُختار أحد بدلاً عنك.",
    },
    {
      title: "صنّاع محتوى عند الحاجة",
      description:
        "يمكن ضمّ من يصورون الطبخ من برنامج صنّاع المحتوى إلى التعاون نفسه.",
    },
    {
      title: "تقرير بعد النشر",
      description:
        "ما قيس فعلاً من مشاهدات وحفظ وتفاعل، مكتوباً بعد نشر المحتوى.",
    },
  ],
  faqTitle: "أسئلة متكررة",
  faq: [
    {
      question: "هل تحمل الوصفة اسمي أم اسم الطاهي؟",
      answer:
        "اسم الطاهي الذي طبخها، ويُذكر منتجك في مكوّناتها ونصّها. وتبقى الوصفة محتوى يقرأه الناس، لا صفحة إعلانية.",
    },
    {
      question: "هل أرى المحتوى قبل نشره؟",
      answer:
        "نعم. تراجع الوصفة أو المحتوى قبل النشر، ولا يُنشر شيء قبل موافقتك.",
    },
    {
      question: "ما التكلفة؟",
      answer:
        "لا توجد قائمة أسعار ثابتة. السعر يُحدَّد بحسب عدد الوصفات أو المواد والشكل المتفق عليه، ويصلك مكتوباً قبل البدء.",
    },
    {
      question: "كيف أبدأ؟",
      answer:
        "أرسل وصفاً للمنتج وما تريد أن يراه الناس فيه، ونرد بالأسماء والشكل والسعر.",
    },
  ],
  closing: {
    title: "هل لديك علامة تجارية غذائية؟",
    text: "أرسل لنا المنتج وما تريده منه، ونرد بالشكل والسعر قبل أي التزام.",
    cta: { label: "تحدث إلينا", to: "/contact?subject=Brands" },
  },
};

export default function BrandsPage() {
  return <BusinessSectionPage icon={Package} content={{ en, ar }} />;
}
