import { Link } from "react-router-dom";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";

const copy = {
  en: {
    title: "Business terms and policies",
    intro: "What to expect when you work with KinFeast on restaurant promotion, brand collaborations, or advertising.",
    back: "Back to KinFeast Business",
    contact: "Contact the business team",
    sections: [
      { title: "Contact", text: "Tell us which service you’re interested in, what you want to achieve, and any dates you have in mind. We reply within 48 hours." },
      { title: "Working together", text: "Your written quote sets out what we’ll deliver, what we need from you, and the price. You review what will be published before it goes live." },
      { title: "Payment", text: "Pay by InstaPay or bank transfer: 50% up front and the remaining 50% before publishing." },
      { title: "Timelines", text: "Work typically takes 5–7 business days. Your written quote gives the timeline for your project, including any planned publication date or campaign duration. The 48-hour reply time is for inquiries, not delivery." },
      { title: "Cancellations and refunds", text: "If you cancel before work starts, you’ll receive a full refund. After work starts, any refund depends on what has already been done. To request a cancellation or refund, contact us with the details of your quote." },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      { question: "Is there a fixed price?", answer: "No. The price depends on the work we agree on and is included in your written quote before you commit." },
      { question: "Can I review what you’ll publish?", answer: "Yes. You review it before it goes live." },
    ],
  },
  ar: {
    title: "شروط وسياسات الأعمال",
    intro: "تعرّف على ما يمكنك توقعه عند العمل مع KinFeast للترويج لمطعمك أو التعاون مع علامتك التجارية أو نشر إعلانك.",
    back: "العودة إلى KinFeast Business",
    contact: "تواصل مع فريق الأعمال",
    sections: [
      { title: "التواصل", text: "أخبرنا بالخدمة التي تهمّك والهدف الذي تريد تحقيقه وأي مواعيد تناسبك. نرد خلال 48 ساعة." },
      { title: "شروط التعاون", text: "يوضّح العرض المكتوب ما سنقدّمه، وما نحتاج إليه منك، والتكلفة. يمكنك مراجعة ما سيُنشر قبل نشره." },
      { title: "الدفع", text: "يمكنك الدفع عبر إنستاباي أو بالتحويل البنكي: 50% مقدّماً و50% قبل النشر." },
      { title: "مواعيد التنفيذ", text: "يستغرق التنفيذ عادةً من 5 إلى 7 أيام عمل. ويحدّد العرض المكتوب المدة الخاصة بمشروعك، بما في ذلك موعد النشر أو مدة الحملة عند الاتفاق عليهما. مهلة 48 ساعة للرد على الاستفسار، لا للتنفيذ." },
      { title: "الإلغاء والاسترداد", text: "إذا ألغيت الطلب قبل بدء العمل، تسترد كامل المبلغ المدفوع. بعد بدء العمل، يعتمد الاسترداد على ما أُنجز منه. لطلب الإلغاء أو الاسترداد، تواصل معنا وأرسل تفاصيل العرض." },
    ],
    faqTitle: "الأسئلة الشائعة",
    faq: [
      { question: "هل هناك سعر ثابت؟", answer: "لا. تعتمد التكلفة على العمل المتفق عليه، ونوضّحها في العرض المكتوب قبل أن تلتزم به." },
      { question: "هل يمكنني مراجعة ما سيُنشر؟", answer: "نعم، يمكنك مراجعته قبل النشر." },
    ],
  },
};

export default function BusinessTermsPage() {
  const { language } = useLanguage();
  const t = copy[language];
  useDocumentTitle(`KinFeast Business · ${t.title}`);

  return (
    <div className="page-container py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <Link to="/business" className="inline-flex min-h-11 items-center text-sm font-semibold text-orange-800 underline underline-offset-4 dark:text-orange-400">
          {t.back}
        </Link>
        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">{t.title}</h1>
        <p className="mt-4 leading-7 text-stone-600 dark:text-stone-300">{t.intro}</p>
        <div className="mt-8 divide-y divide-stone-200 rounded-3xl border border-stone-200 bg-stone-50 px-6 dark:divide-stone-700 dark:border-stone-700 dark:bg-stone-900/50 sm:px-8">
          {t.sections.map(({ title, text }, i) => (
            <section key={title} className="py-6">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-2 leading-7 text-stone-600 dark:text-stone-300">{text}</p>
              {i === 0 && (
                <Link to="/contact?subject=Business" className="mt-2 inline-flex min-h-11 items-center font-semibold text-orange-800 underline underline-offset-4 dark:text-orange-400">
                  {t.contact}
                </Link>
              )}
            </section>
          ))}
        </div>
        <section className="mt-10">
          <h2 className="text-2xl font-bold">{t.faqTitle}</h2>
          <dl className="mt-4 space-y-5">
            {t.faq.map(({ question, answer }) => (
              <div key={question}>
                <dt className="font-semibold">{question}</dt>
                <dd className="mt-1 leading-7 text-stone-600 dark:text-stone-300">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
