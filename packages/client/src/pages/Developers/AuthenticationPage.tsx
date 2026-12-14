import { Link } from "react-router-dom";

import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";
import { API_BASE_URL } from "./chrome";
import { CodeBlock, DocPage, Mono, Note, Section } from "./ui";

const PUBLIC_API = `${API_BASE_URL}/public`;

const content = {
  en: {
    docTitle: "Authentication | KinFeast Developers",
    eyebrow: "Getting started",
    title: "Authentication",
    intro:
      "An API key identifies the app or script making the call, and it carries its own daily allowance. Keys are free, read-only, and created in your KinFeast settings.",
    createTitle: "Create a key",
    createSteps: [
      "Open your API keys in settings and give the new key a name that says where it runs, such as the app or server it belongs to.",
      "Copy the key from the panel that appears. It starts with kf_live_ and is shown once.",
      "Keep it wherever your app keeps its secrets, such as an environment variable named KINFEAST_API_KEY.",
    ],
    createLink: "Open your API keys",
    sendTitle: "Send the key",
    sendText:
      "Put the key in the Authorization header as a bearer token. Nothing else is needed: no query parameter, no second header.",
    safeTitle: "Keep it safe",
    safe: [
      "Call the API from your server, never from a browser page or a mobile app: anything in shipped code is public.",
      "One key per app or environment, so revoking one does not stop the others.",
      "Never commit a key. If one leaks, revoke it in settings and create a new one; revocation is immediate.",
      "The dashboard shows only the first characters of a key. If you lost one, revoke it and create another.",
    ],
    wrongTitle: "When the key is wrong",
    wrongText:
      "A key that does not exist, is incomplete, or was revoked is refused before it is counted, so a typo costs you nothing from your allowance.",
    noKeyTitle: "Calls without a key",
    noKeyText:
      "The public API still answers without a key, counted against the caller's address at 100 requests a day. Send a key when you need the higher limit, or when you want the usage to follow your account rather than an address that might be shared.",
    formatTitle: "What a key looks like",
    formatText:
      "kf_live_ followed by 32 random characters. Your settings show the first 16 characters so you can tell two keys apart.",
  },
  ar: {
    docTitle: "المصادقة | توثيق KinFeast",
    eyebrow: "البداية",
    title: "المصادقة",
    intro:
      "مفتاح الـ API يعرّف التطبيق أو السكربت الذي ينادي الواجهة، ويحمل مهلة يومية خاصة به. والمفاتيح مجانية وللقراءة فقط وتُنشأ من إعداداتك في KinFeast.",
    createTitle: "إنشاء مفتاح",
    createSteps: [
      "افتح مفاتيح الـ API من الإعدادات وأعطِ المفتاح اسمًا يوضح مكان عمله، مثل التطبيق أو الخادم الذي ينتمي إليه.",
      "انسخ المفتاح من اللوحة التي تظهر. يبدأ بـ kf_live_ ويظهر مرة واحدة فقط.",
      "احفظه حيث يحفظ تطبيقك أسراره، مثل متغير بيئة باسم KINFEAST_API_KEY.",
    ],
    createLink: "افتح مفاتيح الـ API",
    sendTitle: "إرسال المفتاح",
    sendText:
      "ضع المفتاح في ترويسة Authorization كرمز bearer. ولا تحتاج شيئًا آخر: لا معامل في الرابط ولا ترويسة ثانية.",
    safeTitle: "حافظ عليه",
    safe: [
      "نادِ الواجهة من خادمك، لا من صفحة في المتصفح ولا من تطبيق جوال: كل ما يُشحن في الكود يصبح معلومًا.",
      "مفتاح واحد لكل تطبيق أو بيئة، حتى لا يوقف إلغاء مفتاح بقية التطبيقات.",
      "لا تحفظ المفتاح في مستودع الكود. وإن تسرّب، ألغِه من الإعدادات وأنشئ غيره؛ الإلغاء فوري.",
      "تعرض اللوحة أول أحرف المفتاح فقط. وإن فقدته فألغِه وأنشئ آخر.",
    ],
    wrongTitle: "عندما يكون المفتاح خطأ",
    wrongText:
      "المفتاح غير الموجود أو الناقص أو الملغى يُرفض قبل أن يُحسب، فلن يكلفك الخطأ المطبعي شيئًا من مهلتك.",
    noKeyTitle: "النداءات بلا مفتاح",
    noKeyText:
      "تظل الواجهة العامة تجيب بلا مفتاح، وتُحسب على عنوان المستدعي بحد 100 طلب في اليوم. أرسل مفتاحًا عندما تحتاج الحد الأعلى، أو عندما تريد أن يتبع الاستخدام حسابك بدل عنوان قد يكون مشتركًا.",
    formatTitle: "شكل المفتاح",
    formatText:
      "‏kf_live_ ثم 32 حرفًا عشوائيًا. وتعرض إعداداتك أول 16 حرفًا لتمييز مفتاح من آخر.",
  },
} as const;

function AuthenticationPage() {
  const { language } = useLanguage();
  const t = content[language];

  useDocumentTitle(t.docTitle);

  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <Section title={t.createTitle}>
        <ol className="list-decimal space-y-2 ps-5">
          {t.createSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <p>
          <Link
            to="/settings"
            className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800 dark:text-orange-400"
          >
            {t.createLink}
          </Link>
        </p>

        <Note tone="warn">
          <Mono>kf_live_...</Mono>
        </Note>
      </Section>

      <Section title={t.sendTitle}>
        <p>{t.sendText}</p>

        <CodeBlock
          label="http"
          code={`GET /api/public/recipes HTTP/1.1\nHost: ${API_BASE_URL.replace(/^https?:\/\//, "").replace(/\/api$/, "")}\nAuthorization: Bearer kf_live_YOUR_KEY`}
        />

        <CodeBlock
          label="curl"
          code={`curl -H "Authorization: Bearer kf_live_YOUR_KEY" \\\n  "${PUBLIC_API}/chefs?limit=10"`}
        />

        <CodeBlock
          label="javascript"
          code={`const res = await fetch("${PUBLIC_API}/chefs?limit=10", {\n  headers: {\n    Authorization: \`Bearer \${process.env.KINFEAST_API_KEY}\`,\n  },\n});`}
        />

        <CodeBlock
          label="python"
          code={`import os, requests\n\nres = requests.get(\n    "${PUBLIC_API}/chefs",\n    params={"limit": 10},\n    headers={"Authorization": f"Bearer {os.environ['KINFEAST_API_KEY']}"},\n    timeout=10,\n)`}
        />
      </Section>

      <Section title={t.formatTitle}>
        <CodeBlock code="kf_live_9tR2xQbV0mYc4Kp1sLd7Wn3ZaH8uJf6E" label="key" />

        <p>{t.formatText}</p>
      </Section>

      <Section title={t.safeTitle}>
        <ul className="list-disc space-y-1.5 ps-5">
          {t.safe.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.wrongTitle}>
        <p>{t.wrongText}</p>

        <CodeBlock
          label="401 · invalid_api_key"
          code={`{\n  "success": false,\n  "error": "invalid_api_key",\n  "message": "That API key is not recognised. Check that it is complete and was not revoked.",\n  "docs": "https://kinfeast.vercel.app/developers/authentication"\n}`}
        />

        <CodeBlock
          label="401 · revoked_api_key"
          code={`{\n  "success": false,\n  "error": "revoked_api_key",\n  "message": "That API key was revoked. Create a new key in your settings.",\n  "docs": "https://kinfeast.vercel.app/developers/authentication"\n}`}
        />
      </Section>

      <Section title={t.noKeyTitle}>
        <p>{t.noKeyText}</p>
      </Section>
    </DocPage>
  );
}

export default AuthenticationPage;
