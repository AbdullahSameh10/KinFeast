import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";
import { DocPage, Mono, Section } from "./ui";

const content = {
  en: {
    docTitle: "Changelog | KinFeast Developers",
    eyebrow: "Changelog",
    title: "Changelog",
    intro:
      "What changed in the public API, newest first. Anything that could break a client is marked.",
    entries: [
      {
        date: "14 December 2026",
        title: "API keys, and a developer documentation site",
        points: [
          "API keys: create, list and revoke them in your settings. A key is shown once and stored only as a hash.",
          "A key carries 1000 requests a day on the free plan, counted per key. Calls without a key keep their 100 requests a day per address.",
          "New rate-limit headers: X-RateLimit-Window, X-RateLimit-Method and X-RateLimit-Plan, alongside the existing limit and remaining headers.",
          "A 429 now says which allowance ran out, when it resets, and links to the guide.",
          "The OpenAPI document is published at /api/public/openapi.json, and this documentation site reads it.",
          "The API index now reports readOnly, both daily limits, and the links to the docs and the specification.",
        ],
      },
      {
        date: "13 December 2026",
        title: "The public API opens",
        points: [
          "Read-only access to published recipes, categories and public chef profiles.",
          "Five endpoints, 100 requests a day per address.",
        ],
      },
    ],
    compatTitle: "Compatibility",
    compatText:
      "The version stays 1 as long as existing responses keep their fields and meanings. New fields and new endpoints are added without a version change; removing or changing one would come with a new version.",
  },
  ar: {
    docTitle: "سجل التغييرات | توثيق KinFeast",
    eyebrow: "سجل التغييرات",
    title: "سجل التغييرات",
    intro:
      "ما تغير في الواجهة العامة، والأحدث أولًا. وكل ما قد يؤثر على عميل موجود مُعلَّم.",
    entries: [
      {
        date: "14 ديسمبر 2026",
        title: "مفاتيح الـ API وموقع توثيق للمطوّرين",
        points: [
          "مفاتيح API: أنشئها واسردها وألغِها من إعداداتك. ويظهر المفتاح مرة واحدة ويُحفظ كبصمة فقط.",
          "المفتاح يحمل 1000 طلب في اليوم في الخطة المجانية، تُحسب لكل مفتاح. أما النداءات بلا مفتاح فتبقى 100 طلب في اليوم لكل عنوان.",
          "ترويسات جديدة لحدود الاستخدام: X-RateLimit-Window و X-RateLimit-Method و X-RateLimit-Plan، إلى جانب ترويستي الحد والمتبقي.",
          "استجابة 429 صارت تحدد أي مهلة انتهت ووقت تجددها، مع رابط للدليل.",
          "ملف OpenAPI يُنشر على /api/public/openapi.json، وهذا الموقع يقرأ منه.",
          "فهرس الواجهة صار يعلن readOnly والحدين اليوميين ورابطي التوثيق والمواصفات.",
        ],
      },
      {
        date: "13 ديسمبر 2026",
        title: "افتتاح الواجهة العامة",
        points: [
          "وصول للقراءة فقط إلى الوصفات المنشورة والتصنيفات وملفات الشيفات العامة.",
          "خمسة مسارات، و100 طلب في اليوم لكل عنوان.",
        ],
      },
    ],
    compatTitle: "التوافق",
    compatText:
      "يبقى الإصدار 1 ما دامت الاستجابات الحالية تحتفظ بحقولها ومعانيها. وتُضاف الحقول والمسارات الجديدة دون تغيير الإصدار، أما الحذف أو التغيير فيأتي بإصدار جديد.",
  },
} as const;

function ChangelogPage() {
  const { language } = useLanguage();
  const t = content[language];

  useDocumentTitle(t.docTitle);

  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      {t.entries.map((entry) => (
        <Section key={entry.date} title={entry.title}>
          <p className="text-sm font-semibold text-stone-500 dark:text-stone-400">
            {entry.date}
          </p>

          <ul className="list-disc space-y-1.5 ps-5">
            {entry.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Section>
      ))}

      <Section title={t.compatTitle}>
        <p>{t.compatText}</p>

        <p className="text-sm">
          <Mono>/api/public/openapi.json</Mono>
        </p>
      </Section>
    </DocPage>
  );
}

export default ChangelogPage;
