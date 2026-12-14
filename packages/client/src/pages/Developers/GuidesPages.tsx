import { Link } from "react-router-dom";

import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useLanguage } from "../../hooks/useLanguage";
import { API_BASE_URL } from "./chrome";
import { CodeBlock, DataTable, DocPage, Mono, Note, Section } from "./ui";

const PUBLIC_API = `${API_BASE_URL}/public`;

const rateLimits = {
  en: {
    docTitle: "Rate limits | KinFeast Developers",
    eyebrow: "Guides",
    title: "Rate limits",
    intro:
      "Every call is counted against a daily allowance, and every response tells you how much of it is left. The allowance is there to keep the API fast for everyone, not to stop honest use.",
    plansTitle: "The allowances",
    head: ["Caller", "Daily limit", "Counted per"],
    rows: [
      ["No key", "100 requests", "IP address"],
      ["Free plan key", "1000 requests", "API key"],
    ],
    windowTitle: "The window",
    windowText:
      "A window is one calendar day in UTC: it starts at 00:00 UTC and resets at 00:00 UTC. The count is written before the response goes out, so a burst cannot slip past the limit.",
    headersTitle: "Headers on every response",
    headerRows: [
      ["X-RateLimit-Limit", "The limit for this caller today."],
      ["X-RateLimit-Remaining", "Requests left. Reaching 0 means the next call is refused."],
      ["X-RateLimit-Window", "Always daily."],
      ["X-RateLimit-Method", "key when a key was sent, ip when it was not."],
      ["X-RateLimit-Plan", "The plan the allowance came from."],
    ],
    exhaustedTitle: "When the allowance runs out",
    exhaustedText:
      "The API answers 429 with Retry-After, the moment the window resets, and a message that says which allowance ran out. Nothing is charged and nothing breaks: the same call works again after the reset.",
    planTitle: "Free plan, paid plans later",
    planText:
      "Keys are free and the free plan allows 1000 requests a day. Paid plans will raise that limit when they go on sale. No plan, paid or free, adds write access: the API stays read-only.",
    adviceTitle: "Being a good caller",
    advice: [
      "Watch X-RateLimit-Remaining and slow down before it reaches 0, instead of collecting 429s.",
      "Respect Retry-After rather than retrying in a tight loop.",
      "Cache what does not change: categories and chef profiles rarely do.",
      "Ask for the page size you need with limit, rather than fetching a page you throw away.",
    ],
    docsTitle: "Where it is stated",
    docsText:
      "The same numbers are in the OpenAPI document and on the API index, so a client can read them at runtime.",
  },
  ar: {
    docTitle: "حدود الاستخدام | توثيق KinFeast",
    eyebrow: "الأدلة",
    title: "حدود الاستخدام",
    intro:
      "كل نداء يُحسب على مهلة يومية، وكل استجابة تخبرك بكم بقي منها. والمهلة موجودة لتبقى الواجهة سريعة للجميع، لا لتمنع الاستخدام الشريف.",
    plansTitle: "المهل",
    head: ["المستخدم", "الحد اليومي", "يُحسب لكل"],
    rows: [
      ["بلا مفتاح", "100 طلب", "عنوان IP"],
      ["مفتاح الخطة المجانية", "1000 طلب", "مفتاح API"],
    ],
    windowTitle: "نافذة الحساب",
    windowText:
      "النافذة يوم تقويمي واحد بتوقيت UTC: تبدأ 00:00 UTC وتتجدد 00:00 UTC. ويُكتب العدّ قبل إرسال الاستجابة، فلا تتجاوز الدفعة الواحدة الحد.",
    headersTitle: "الترويسات في كل استجابة",
    headerRows: [
      ["X-RateLimit-Limit", "الحد المتاح لهذا المستدعي اليوم."],
      ["X-RateLimit-Remaining", "الطلبات المتبقية. ووصولها إلى 0 يعني رفض النداء التالي."],
      ["X-RateLimit-Window", "دائمًا daily."],
      ["X-RateLimit-Method", "key عند إرسال مفتاح، و ip عند عدم إرساله."],
      ["X-RateLimit-Plan", "الخطة التي جاءت منها المهلة."],
    ],
    exhaustedTitle: "عندما تنتهي المهلة",
    exhaustedText:
      "تعيد الواجهة 429 مع Retry-After ووقت تجدد النافذة، ورسالة تحدد أي مهلة انتهت. ولا يُخصم شيء ولا يتعطل شيء: النداء نفسه ينجح بعد التجدد.",
    planTitle: "الخطة المجانية، والخطط المدفوعة لاحقًا",
    planText:
      "المفاتيح مجانية والخطة المجانية تسمح بـ 1000 طلب في اليوم. والخطط المدفوعة سترفع هذا الحد عند طرحها. ولا خطة، مدفوعة كانت أو مجانية، تضيف صلاحية كتابة: تبقى الواجهة للقراءة فقط.",
    adviceTitle: "كيف تكون مستدعيًا جيدًا",
    advice: [
      "راقب X-RateLimit-Remaining وأبطئ قبل وصوله إلى 0 بدل جمع استجابات 429.",
      "احترم Retry-After ولا تعاود المحاولة في حلقة متتابعة.",
      "خزّن مؤقتًا ما لا يتغير: التصنيفات وملفات الشيفات نادرًا ما تتغير.",
      "اطلب حجم الصفحة الذي تحتاجه فعلًا عبر limit بدل جلب صفحة ترميها.",
    ],
    docsTitle: "أين تجد الأرقام نفسها",
    docsText:
      "الأرقام نفسها موجودة في ملف OpenAPI وفي فهرس الواجهة، ليقرأها العميل أثناء التشغيل.",
  },
} as const;

const errors = {
  en: {
    docTitle: "Errors | KinFeast Developers",
    eyebrow: "Guides",
    title: "Errors",
    intro:
      "Errors come back as JSON with an error code you can branch on, a message for the person reading logs, and a link to the page that explains it.",
    shapeTitle: "The shape",
    tableTitle: "The codes",
    head: ["Status", "error", "What it means"],
    rows: [
      ["200", "—", "Everything worked."],
      ["401", "invalid_api_key", "The key does not exist or was copied incompletely."],
      ["401", "revoked_api_key", "The key was revoked in settings."],
      ["404", "not_found", "No published recipe or chef matches that slug or username."],
      ["429", "rate_limit_exceeded", "The daily allowance for this key or address is used up."],
      ["500", "server_error", "Something failed on our side. The message says what could not be loaded."],
    ],
    handleTitle: "How to handle them",
    handle: [
      "401: stop and check the key; do not retry, a wrong key stays wrong.",
      "404: treat it as an empty result, not an outage.",
      "429: wait for Retry-After seconds, then continue. Do not retry sooner.",
      "500: back off and retry a few times with growing delays, then report it.",
    ],
    rateLimitsLink: "How the limits and headers work",
  },
  ar: {
    docTitle: "الأخطاء | توثيق KinFeast",
    eyebrow: "الأدلة",
    title: "الأخطاء",
    intro:
      "تعود الأخطاء بصيغة JSON مع رمز خطأ تفرّع عليه، ورسالة لمن يقرأ السجلات، ورابط للصفحة التي تشرحه.",
    shapeTitle: "شكل الاستجابة",
    tableTitle: "الرموز",
    head: ["الحالة", "error", "المعنى"],
    rows: [
      ["200", "—", "نجح كل شيء."],
      ["401", "invalid_api_key", "المفتاح غير موجود أو نُسخ ناقصًا."],
      ["401", "revoked_api_key", "أُلغي المفتاح من الإعدادات."],
      ["404", "not_found", "لا توجد وصفة منشورة أو شيف بهذا المعرّف أو اسم المستخدم."],
      ["429", "rate_limit_exceeded", "انتهت المهلة اليومية لهذا المفتاح أو هذا العنوان."],
      ["500", "server_error", "حدث خطأ عندنا، والرسالة تحدد ما تعذّر تحميله."],
    ],
    handleTitle: "كيف تتعامل معها",
    handle: [
      "401: توقف وراجع المفتاح؛ لا تعد المحاولة، فالمفتاح الخطأ يبقى خطأ.",
      "404: اعتبرها نتيجة فارغة لا عطلًا في الخدمة.",
      "429: انتظر ثواني Retry-After ثم أكمل، ولا تعد المحاولة قبل ذلك.",
      "500: أعد المحاولة بعد فترات متزايدة ثم أبلغ عنه.",
    ],
    rateLimitsLink: "كيف تعمل الحدود والترويسات",
  },
} as const;

const pagination = {
  en: {
    docTitle: "Pagination | KinFeast Developers",
    eyebrow: "Guides",
    title: "Pagination",
    intro:
      "Lists come back one page at a time, newest first. Two query parameters control it, and the response tells you how many rows exist in total.",
    paramsTitle: "The parameters",
    head: ["Parameter", "Default", "Range"],
    rows: [
      ["page", "1", "1 and up"],
      ["limit", "20", "1 to 50"],
    ],
    responseTitle: "The response",
    responseText:
      "total is the number of rows that match the filter, not the number on this page. With limit you can work out how many pages exist.",
    walkTitle: "Walking every page",
    stopTitle: "When to stop",
    stopText:
      "Stop when a page comes back shorter than limit, or when page x limit passes total. Do not page forever: a list that grows while you read it will never end.",
  },
  ar: {
    docTitle: "تقسيم الصفحات | توثيق KinFeast",
    eyebrow: "الأدلة",
    title: "تقسيم الصفحات",
    intro:
      "تعود القوائم صفحة بصفحة، والأحدث أولًا. ويتحكم فيها معاملان في الرابط، وتخبرك الاستجابة بعدد الصفوف الكلي.",
    paramsTitle: "المعاملات",
    head: ["المعامل", "القيمة الافتراضية", "المدى"],
    rows: [
      ["page", "1", "من 1 وأكثر"],
      ["limit", "20", "من 1 إلى 50"],
    ],
    responseTitle: "الاستجابة",
    responseText:
      "total هو عدد الصفوف المطابقة للتصفية لا عدد هذه الصفحة، ومنه ومن limit تعرف عدد الصفحات.",
    walkTitle: "المرور على كل الصفحات",
    stopTitle: "متى تتوقف",
    stopText:
      "توقف عندما تعود صفحة أقصر من limit، أو عندما يتجاوز page x limit قيمة total. ولا تُصفح إلى ما لا نهاية: قائمة تنمو أثناء قراءتك لن تنتهي.",
  },
} as const;

export function RateLimitsPage() {
  const { language } = useLanguage();
  const t = rateLimits[language];

  useDocumentTitle(t.docTitle);

  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <Section title={t.plansTitle}>
        <DataTable head={[...t.head]} rows={t.rows.map((row) => [...row])} />
      </Section>

      <Section title={t.windowTitle}>
        <p>{t.windowText}</p>
      </Section>

      <Section title={t.headersTitle}>
        <DataTable
          head={["Header", language === "ar" ? "المعنى" : "Meaning"]}
          rows={t.headerRows.map((row) => [
            <Mono key={row[0]}>{row[0]}</Mono>,
            row[1],
          ])}
        />
      </Section>

      <Section title={t.exhaustedTitle}>
        <p>{t.exhaustedText}</p>

        <CodeBlock
          label="429 · rate_limit_exceeded"
          code={`{\n  "success": false,\n  "error": "rate_limit_exceeded",\n  "message": "The free plan's 1000 fetches for this key are used up for today. The allowance refills in 24 hours, at 2026-12-15T00:00:00.000Z. A paid plan raises the limit when plans go on sale.",\n  "plan": "free",\n  "limit": 1000,\n  "remaining": 0,\n  "reset_at": "2026-12-15T00:00:00.000Z",\n  "retry_after_seconds": 86400,\n  "docs": "https://kinfeast.vercel.app/developers/guides/rate-limits"\n}`}
        />
      </Section>

      <Section title={t.planTitle}>
        <Note>{t.planText}</Note>
      </Section>

      <Section title={t.adviceTitle}>
        <ul className="list-disc space-y-1.5 ps-5">
          {t.advice.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.docsTitle}>
        <p>{t.docsText}</p>

        <p className="text-sm">
          <Mono>{PUBLIC_API}</Mono>
        </p>
      </Section>
    </DocPage>
  );
}

export function ErrorsPage() {
  const { language } = useLanguage();
  const t = errors[language];

  useDocumentTitle(t.docTitle);

  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <Section title={t.shapeTitle}>
        <CodeBlock
          label="json"
          code={`{\n  "success": false,\n  "error": "invalid_api_key",\n  "message": "That API key is not recognised. Check that it is complete and was not revoked.",\n  "docs": "https://kinfeast.vercel.app/developers/authentication"\n}`}
        />
      </Section>

      <Section title={t.tableTitle}>
        <DataTable
          head={[...t.head]}
          rows={t.rows.map((row) => [
            <span key={row[0]} className="font-mono font-bold">
              {row[0]}
            </span>,
            <Mono key={`${row[0]}-code`}>{row[1]}</Mono>,
            row[2],
          ])}
        />
      </Section>

      <Section title={t.handleTitle}>
        <ul className="list-disc space-y-1.5 ps-5">
          {t.handle.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p>
          <Link
            to="/developers/guides/rate-limits"
            className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-800 dark:text-orange-400"
          >
            {t.rateLimitsLink}
          </Link>
        </p>
      </Section>
    </DocPage>
  );
}

export function PaginationPage() {
  const { language } = useLanguage();
  const t = pagination[language];

  useDocumentTitle(t.docTitle);

  return (
    <DocPage eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
      <Section title={t.paramsTitle}>
        <DataTable head={[...t.head]} rows={t.rows.map((row) => [...row])} />
      </Section>

      <Section title={t.responseTitle}>
        <p>{t.responseText}</p>

        <CodeBlock
          label="json"
          code={`{\n  "success": true,\n  "recipes": [ ... ],\n  "total": 104,\n  "page": 1,\n  "limit": 20\n}`}
        />
      </Section>

      <Section title={t.walkTitle}>
        <CodeBlock
          label="javascript"
          code={`const key = process.env.KINFEAST_API_KEY;\nlet page = 1;\nconst all = [];\n\nwhile (true) {\n  const res = await fetch(\n    "${PUBLIC_API}/recipes?page=" + page + "&limit=50",\n    { headers: { Authorization: \`Bearer \${key}\` } },\n  );\n\n  if (!res.ok) break;\n\n  const data = await res.json();\n  all.push(...data.recipes);\n\n  if (data.recipes.length < data.limit) break;\n  if (page * data.limit >= data.total) break;\n\n  page += 1;\n}`}
        />
      </Section>

      <Section title={t.stopTitle}>
        <p>{t.stopText}</p>
      </Section>
    </DocPage>
  );
}
