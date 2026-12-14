import { Link } from "react-router-dom";

import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";
import { API_BASE_URL } from "./chrome";
import { CodeBlock, DataTable, DocPage, Mono, Note, Section } from "./ui";

const PUBLIC_API = `${API_BASE_URL}/public`;

const content = {
  en: {
    docTitle: "Introduction | KinFeast Developers",
    eyebrow: "Getting started",
    title: "Introduction",
    intro:
      "The KinFeast public API gives you read-only access to the recipes, categories and chef profiles that are already public on kinfeast.app. There is no write access in any plan, so nothing you do here can change a recipe, a review or an account.",
    whatTitle: "What you can read",
    what: [
      "Published recipes, paged, filtered by category and searched by title.",
      "One recipe by its slug, including its instructions.",
      "Every category with the number of published recipes in it.",
      "Chefs who have at least one published recipe, with their recipe counts.",
      "One chef's public profile and their most recent published recipes.",
    ],
    notTitle: "What the API never returns",
    not: [
      "Reviews, likes, favorites or any other member activity.",
      "Email addresses, countries, or anything else private about a person.",
      "Draft, pending or rejected recipes.",
      "Any way to write: create, update or delete.",
    ],
    baseTitle: "Base URL",
    baseText:
      "Every endpoint below is relative to this address. The API answers JSON only.",
    quickTitle: "Quickstart",
    step1:
      "Create a key in your settings. It is free, and it is shown once, so copy it straight away.",
    step1Link: "Open your API keys",
    step2: "Call an endpoint and send the key as a bearer token.",
    step3:
      "Read the rate-limit headers on every response to know how much of your daily allowance is left.",
    limitsTitle: "Limits at a glance",
    head: ["Caller", "Daily limit", "How it is counted"],
    rows: [
      ["No key", "100 requests", "Per IP address"],
      ["Free plan key", "1000 requests", "Per key"],
    ],
    limitsNote:
      "A day runs from 00:00 to 24:00 UTC. When the allowance is used up the API answers 429 until it resets, and every response carries X-RateLimit-Remaining so you can slow down before that happens.",
    nextTitle: "Where to go next",
    nextAuth: "Authentication: create a key and send it correctly.",
    nextRef: "API reference: every endpoint, parameter and response.",
    nextLimits: "Rate limits: headers, 429s and the reset window.",
  },
  ar: {
    docTitle: "المقدمة | توثيق KinFeast",
    eyebrow: "البداية",
    title: "المقدمة",
    intro:
      "واجهة KinFeast العامة تمنحك وصولًا للقراءة فقط إلى الوصفات والتصنيفات وملفات الشيفات المنشورة على kinfeast.app. ولا توجد صلاحية كتابة في أي خطة، فليس في وسعك هنا تعديل وصفة أو تقييم أو حساب.",
    whatTitle: "ما يمكنك قراءته",
    what: [
      "الوصفات المنشورة، بصفحات، مع التصفية بالتصنيف والبحث في العنوان.",
      "وصفة واحدة عبر معرّفها النصي (slug)، مع خطوات التحضير.",
      "كل تصنيف مع عدد الوصفات المنشورة فيه.",
      "الشيفات الذين لديهم وصفة منشورة واحدة على الأقل، مع عدد وصفاتهم.",
      "ملف الشيف العام وأحدث وصفاته المنشورة.",
    ],
    notTitle: "ما لا تعيده الواجهة أبدًا",
    not: [
      "التقييمات أو الإعجابات أو المفضلات أو أي نشاط آخر للأعضاء.",
      "عناوين البريد الإلكتروني أو البلدان أو أي بيانات شخصية.",
      "الوصفات المسودة أو المعلّقة أو المرفوضة.",
      "أي وسيلة للكتابة: إنشاء أو تعديل أو حذف.",
    ],
    baseTitle: "عنوان الـ API",
    baseText: "كل المسارات أدناه تُبنى على هذا العنوان، والواجهة تعيد JSON فقط.",
    quickTitle: "البداية السريعة",
    step1:
      "أنشئ مفتاحًا من إعداداتك. المفتاح مجاني ويظهر مرة واحدة، فانسخه فورًا.",
    step1Link: "افتح مفاتيح الـ API",
    step2: "نادِ أي مسار وأرسل المفتاح كرمز bearer.",
    step3:
      "اقرأ ترويسات حدود الاستخدام في كل استجابة لتعرف كم بقي من مهلة اليوم.",
    limitsTitle: "الحدود في لمحة",
    head: ["المستخدم", "الحد اليومي", "طريقة الحساب"],
    rows: [
      ["بلا مفتاح", "100 طلب", "لكل عنوان IP"],
      ["مفتاح الخطة المجانية", "1000 طلب", "لكل مفتاح"],
    ],
    limitsNote:
      "اليوم يبدأ من 00:00 وينتهي 24:00 بتوقيت UTC. وعندما تنتهي المهلة تعيد الواجهة 429 حتى تتجدد، وكل استجابة تحمل X-RateLimit-Remaining لتعرف متى تبطئ قبل ذلك.",
    nextTitle: "إلى أين بعد ذلك",
    nextAuth: "المصادقة: أنشئ مفتاحًا وأرسله بالطريقة الصحيحة.",
    nextRef: "مرجع الـ API: كل مسار ومعامل واستجابة.",
    nextLimits: "حدود الاستخدام: الترويسات واستجابات 429 ووقت التجدد.",
  },
} as const;

function IntroductionPage() {
  const { language } = useLanguage();
  const t = content[language];

  useDocumentTitle(t.docTitle);

  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <Section title={t.whatTitle}>
        <ul className="list-disc space-y-1.5 ps-5">
          {t.what.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.notTitle}>
        <ul className="list-disc space-y-1.5 ps-5">
          {t.not.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.baseTitle}>
        <p>{t.baseText}</p>

        <CodeBlock code={PUBLIC_API} label="base url" />
      </Section>

      <Section title={t.quickTitle}>
        <ol className="list-decimal space-y-4 ps-5">
          <li>
            <p>
              {t.step1}{" "}
              <Link
                to="/settings"
                className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800 dark:text-orange-400"
              >
                {t.step1Link}
              </Link>
            </p>
          </li>

          <li>
            <p>{t.step2}</p>

            <CodeBlock
              label="curl"
              code={`curl -H "Authorization: Bearer kf_live_YOUR_KEY" \\\n  "${PUBLIC_API}/recipes?limit=5"`}
            />
          </li>

          <li>
            <p>{t.step3}</p>

            <CodeBlock
              label="javascript"
              code={`const res = await fetch("${PUBLIC_API}/recipes?limit=5", {\n  headers: { Authorization: "Bearer kf_live_YOUR_KEY" },\n});\n\nconst remaining = res.headers.get("X-RateLimit-Remaining");\nconst data = await res.json();`}
            />
          </li>
        </ol>
      </Section>

      <Section title={t.limitsTitle}>
        <DataTable head={[...t.head]} rows={t.rows.map((row) => [...row])} />

        <Note>{t.limitsNote}</Note>
      </Section>

      <Section title={t.nextTitle}>
        <ul className="space-y-2">
          <li>
            <Link
              to="/developers/authentication"
              className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800 dark:text-orange-400"
            >
              {t.nextAuth}
            </Link>
          </li>

          <li>
            <Link
              to="/developers/api-reference"
              className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800 dark:text-orange-400"
            >
              {t.nextRef}
            </Link>
          </li>

          <li>
            <Link
              to="/developers/guides/rate-limits"
              className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800 dark:text-orange-400"
            >
              {t.nextLimits}
            </Link>
          </li>
        </ul>

        <p className="mt-4 text-sm">
          <Mono>{PUBLIC_API}/openapi.json</Mono>
        </p>
      </Section>
    </DocPage>
  );
}

export default IntroductionPage;
