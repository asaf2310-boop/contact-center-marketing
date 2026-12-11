import { SITE } from "@/lib/site";
import { inventoryFaqs } from "@/data/inventoryFaq";
import { appointmentFaqs } from "@/data/appointmentFaqs";
import { restaurantFaqs } from "@/data/restaurantFaqs";
import { appointmentGuideFaqs } from "@/data/appointmentGuideFaq";
import { aiConsultingFaqs } from "@/data/aiConsultingFaqs";
import { optilensVideo } from "@/data/optilensVideo";
import { optistockFaqs } from "@/data/optistockFaq";
import { getGuideBySlug } from "@/data/guides";
import { caseStudies, caseStudyHref } from "@/data/caseStudies";
import { comparisonFaqs, costCalculatorFaqs, salonFaqs, therapistFaqs } from "@/data/appointmentPageFaqs";
import { smCompFaqs } from "@/data/smCompFaqs";

const orgId = `${SITE.url}/#organization`;
const websiteId = `${SITE.url}/#website`;
const founderId = `${SITE.url}/about#asaf-ariely`;

export const organizationSchema = {
  "@type": "Organization",
  "@id": orgId,
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phoneIntl,
  areaServed: SITE.areaServed,
  logo: SITE.logo,
  image: SITE.logo,
  description: "AllInCenter מפתחת מערכות ניהול מותאמות, אוטומציות ופתרונות AI לעסקים בישראל.",
  founder: { "@id": founderId },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    telephone: SITE.phoneIntl,
    email: SITE.email,
    areaServed: SITE.areaServed,
    availableLanguage: ["Hebrew", "he"],
  },
  sameAs: [
    "https://www.google.com/search?kgmid=/g/11nvs68ph0&q=AllInCenter",
    SITE.linkedin,
    SITE.facebook,
    SITE.instagram,
    SITE.youtube,
  ],
};

export const founderSchema = {
  "@type": "Person",
  "@id": founderId,
  name: "אסף אריאלי",
  url: `${SITE.url}/about`,
  image: `${SITE.url}/assets/asaf-ariely.png`,
  jobTitle: "מייסד AllInCenter ומנהל Customer Experience, Operations & AI",
  worksFor: { "@id": orgId },
  sameAs: [SITE.founderLinkedin],
  knowsAbout: [
    "Customer Experience",
    "Operations",
    "Artificial Intelligence",
    "Business Automation",
    "מערכות ניהול לעסקים",
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  name: SITE.name,
  url: SITE.url,
  inLanguage: SITE.language,
  publisher: { "@id": orgId },
};

const homeServices = [
  {
    name: "מערכות ניהול מותאמות",
    description: "בניית מערכות ניהול מותאמות לעסק: תשלומים, לקוחות, תורים ולידים במקום אחד.",
  },
  {
    name: "מערכת ניהול וזימון תורים",
    description: "קביעת תורים אונליין, יומן חכם, הזמנת תור עצמאית ללקוח וניהול תורים לעסקי שירות.",
  },
  {
    name: "ניהול לקוחות",
    description: "כרטיס לקוח, היסטוריה, תורים, תשלומים ותקשורת במערכת אחת.",
  },
  {
    name: "אוטומציות לעסקים",
    description: "תזכורות, אישורי תורים וחיבור לתהליכים חוזרים, כולל אפשרות לחיבור WhatsApp בהתאם לתהליך העסק.",
  },
  {
    name: "בניית אתרים, SEO וחיבור לפניות",
    description: "בנייה או שיפור של אתר העסק, SEO וחיבור למערכת תורים, הזמנות או WhatsApp כדי להפוך חיפוש לפנייה.",
  },
];

function serviceGraph() {
  return homeServices.map((service) => ({
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: { "@id": orgId },
    areaServed: SITE.areaServed,
    url: SITE.url,
  }));
}

function graph(extra = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, founderSchema, ...extra],
  };
}

// Per-page 1200x630 share images live in public/assets/og (generated from the brand logo and Heebo).
// /ai keeps the founder photo on purpose.
const OG_IMAGES = {
  "/": "home",
  "/pricing": "pricing",
  "/systems": "systems",
  "/services": "services",
  "/about": "about",
  "/appointment-management": "appointment-management",
  "/appointment-system-therapists-clinics": "appointment-system-therapists-clinics",
  "/appointment-system-hair-beauty-salons": "appointment-system-hair-beauty-salons",
  "/independent-appointment-system-vs-platform": "independent-appointment-system-vs-platform",
  "/tools/appointment-cost-calculator": "appointment-cost-calculator",
  "/restaurant-reservations": "restaurant-reservations",
  "/inventory-management": "inventory-management",
  "/optistock": "optistock",
  "/guides": "guides",
  "/guides/how-to-choose-appointment-system": "guide-how-to-choose-appointment-system",
  "/guides/restaurant-reservation-system": "guide-restaurant-reservation-system",
  "/guides/ai-automation-small-business": "guide-ai-automation-small-business",
  "/guides/seo-ai-visibility-business": "guide-seo-ai-visibility-business",
  "/guides/year-end-inventory-count": "guide-year-end-inventory-count",
  "/google-ai-visibility": "google-ai-visibility",
  "/case-studies": "case-studies",
  "/case-studies/clinic-appointments": "case-clinic-appointments",
  "/case-studies/optilens-stock": "case-optilens-stock",
  "/case-studies/padelo": "case-padelo",
  "/partners/sm-comp": "partner-sm-comp",
};

function ogImageFor(path) {
  return OG_IMAGES[path] ? `${SITE.url}/assets/og/${OG_IMAGES[path]}.jpg` : SITE.logo;
}

function articleSeo({ path, title, description, breadcrumbName, faq, dateModified }) {
  const url = `${SITE.url}${path}`;
  const extra = [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: SITE.language, isPartOf: { "@id": websiteId } },
    { "@type": "Article", "@id": `${url}#article`, headline: title, description, mainEntityOfPage: { "@id": `${url}#webpage` }, publisher: { "@id": orgId }, author: { "@id": founderId }, inLanguage: SITE.language, ...(dateModified ? { dateModified } : {}) },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "AllInCenter", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "מרכז הידע", item: `${SITE.url}/guides` },
      { "@type": "ListItem", position: 3, name: breadcrumbName, item: url },
    ] },
  ];
  if (faq?.length) {
    extra.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    });
  }
  return {
    title: `${title} | AllInCenter`,
    description,
    canonical: url,
    ogImage: ogImageFor(path),
    twitterCard: "summary_large_image",
    jsonLd: graph(extra),
  };
}

function breadcrumbSchema(url, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: `${SITE.url}${path}` })),
  };
}

function faqSchema(url, faqs) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  };
}

// The transcript belongs only in the schema of the page that shows it.
function videoSchema(url, video, withTranscript = false) {
  return {
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: video.title,
    description: video.description,
    uploadDate: video.uploadDate,
    thumbnailUrl: [`${SITE.url}${video.poster}`],
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    url: video.url,
    inLanguage: SITE.language,
    publisher: { "@id": orgId },
    ...(withTranscript && video.transcript.length ? { transcript: video.transcript.map(([speaker, line]) => `${speaker}: ${line}`).join(" ") } : {}),
  };
}

function caseStudySeo(item) {
  const path = caseStudyHref(item.slug);
  const url = `${SITE.url}${path}`;
  const { title, description, headline } = item.seo;
  return {
    title,
    description,
    canonical: url,
    ogImage: ogImageFor(path),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description, inLanguage: SITE.language, isPartOf: { "@id": websiteId } },
      { "@type": "Article", "@id": `${url}#article`, headline, description, image: ogImageFor(path), mainEntityOfPage: { "@id": `${url}#webpage` }, publisher: { "@id": orgId }, author: { "@id": founderId }, inLanguage: SITE.language },
      breadcrumbSchema(url, [["בית", "/"], ["מקרי לקוח ופרויקטים", "/case-studies"], [item.client, path]]),
      faqSchema(url, item.faqs),
      ...(item.video ? [videoSchema(url, item.video, true)] : []),
    ]),
  };
}

const CASES_URL = `${SITE.url}/case-studies`;
const SALON_PATH = "/appointment-system-hair-beauty-salons";
const SALON_URL = `${SITE.url}${SALON_PATH}`;
const SALON_TITLE = "מערכת תורים למספרות ומכוני יופי | AllInCenter";
const SALON_DESCRIPTION = "מערכת תורים למספרות, לקוסמטיקאיות ולמכוני יופי: הלקוחות בוחרים שירות ושעה פנויה, והיומן מסודר במקום אחד. 900 ₪ לשנה, ללא עלות הקמה.";

const COMPARE_PATH = "/independent-appointment-system-vs-platform";
const COMPARE_URL = `${SITE.url}${COMPARE_PATH}`;
const COMPARE_HEADLINE = "מערכת תורים עצמאית או פלטפורמת תורים? השוואה לעסקים בישראל";
const COMPARE_TITLE = "מערכת תורים עצמאית או פלטפורמת תורים? | AllInCenter";
const COMPARE_DESCRIPTION = "השוואה בין מערכת תורים עצמאית לפלטפורמת תורים: נתוני לקוחות, מיתוג, תשלום ומה קורה כשעוזבים. למי כל מודל מתאים, ומה לשאול לפני שחותמים.";

const CALC_PATH = "/tools/appointment-cost-calculator";
const CALC_URL = `${SITE.url}${CALC_PATH}`;
const CALC_TITLE = "מחשבון עלות ניהול תורים ידני: כמה זמן וכסף התיאומים עולים לעסק?";
const CALC_DESCRIPTION = "מחשבון חינמי לעסקים: כמה שעות וכסף עולים תיאום תורים ידני ואי־הגעות בשנה. חמישה מספרים, תוצאה מיד, נוסחאות גלויות, בלי הרשמה ובלי מייל.";

const CASES_TITLE = "מקרי לקוח ופרויקטים: מערכות שעובדות בשטח | AllInCenter";
const CASES_DESCRIPTION = "שני מקרי לקוח ופרויקט אחד מהשטח: מערכת תורים לקליניקה, ניהול מלאי לחנות אופטיקה ואפליקציה לקבוצת הפאדל של המייסד. מה הייתה הבעיה, מה נבנה ואיך זה עובד.";
const SM_COMP_URL = `${SITE.url}/partners/sm-comp`;
const SM_COMP_TITLE = "AllInCenter וש.מ מחשבים: מערכות ניהול ותשתית IT לעסק";
const SM_COMP_DESCRIPTION = "השותפות של AllInCenter וש.מ מחשבים: מערכות לניהול תורים, הזמנות ומלאי, לצד מחשוב, רשת, גיבוי ואבטחת מידע. מי עושה מה ואיך פונים.";

export const routeSeo = {
  "/": {
    title: "AllInCenter | מערכות ניהול, זימון תורים ואוטומציה לעסקים",
    description:
      "AllInCenter מספקת מערכות ניהול מותאמות לעסקים בישראל, כולל זימון תורים, ניהול לקוחות, אוטומציה ו-AI לעסקים, לידים ותהליכים עסקיים.",
    canonical: `${SITE.url}/`,
    ogImage: ogImageFor("/"),
    twitterCard: "summary_large_image",
    jsonLd: graph([websiteSchema, ...serviceGraph()]),
  },
  "/lp": {
    title: "AllInCenter | מערכת ניהול מותאמת לעסק — תורים, לקוחות ותשלומים",
    description:
      "מערכת אחת לניהול העסק בישראל: זימון תורים, לקוחות, תשלומים ואוטומציות. קבעו הדגמה חינם והתאימו את המערכת לתהליך שלכם.",
    canonical: `${SITE.url}/lp`,
    robots: "noindex, follow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
  "/mycount": {
    title: "מערכת ניהול תורים לעסקים | AllInCenter × MyCount",
    description: "קביעת תורים אונליין, יומן ותזכורות לעסקים. השאירו פרטים ליצירת קשר עם AllInCenter.",
    canonical: `${SITE.url}/mycount`,
    robots: "noindex, nofollow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
  "/pclink": {
    title: "מערכות ניהול לעסקים | AllInCenter × PCLink",
    description: "מערכת לניהול תורים, עובדים או מלאי עם בקרת מחירי ספקים. בחרו מערכת והשאירו פרטים ליצירת קשר.",
    canonical: `${SITE.url}/pclink`,
    robots: "noindex, nofollow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
  "/infines": {
    title: "מערכות ניהול לעסקים | AllInCenter × INFINES",
    description: "מערכת לניהול תורים, עובדים או מלאי עם בקרת מחירי ספקים. בחרו מערכת והשאירו פרטים ליצירת קשר.",
    canonical: `${SITE.url}/infines`,
    robots: "noindex, nofollow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
  "/ics": {
    title: "מערכות ניהול לעסקים | AllInCenter × ICS",
    description: "מערכת לניהול תורים, עובדים או מלאי עם בקרת מחירי ספקים. בחרו מערכת והשאירו פרטים ליצירת קשר.",
    canonical: `${SITE.url}/ics`,
    robots: "noindex, nofollow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
  "/tzcomp": {
    title: "מערכות ניהול לעסקים | AllInCenter × TZCOMP",
    description: "מערכת לניהול תורים, עובדים או מלאי עם בקרת מחירי ספקים. בחרו מערכת והשאירו פרטים ליצירת קשר.",
    canonical: `${SITE.url}/tzcomp`,
    robots: "noindex, nofollow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
  "/pricing": {
    title: "מחירון AllInCenter | מערכות ניהול וזימון תורים לעסקים",
    description: "חבילות שנתיות של AllInCenter למערכות זימון תורים ולבניית אתר לעסקים — בלי עלות הקמה.",
    canonical: `${SITE.url}/pricing`,
    ogImage: ogImageFor("/pricing"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE.url}/pricing#appointment-software`,
        name: "מערכת ניהול תורים",
        description:
          "יומן חכם, קביעת תורים אונליין, תזכורות אוטומטיות וניהול לקוחות — הכול במקום אחד.",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${SITE.url}/appointment-management`,
        provider: { "@id": orgId },
        offers: {
          "@type": "Offer",
          "@id": `${SITE.url}/pricing#appointment-annual-offer`,
          name: "חבילה שנתית",
          description: "900 ₪ לשנה, ללא עלות הקמה וללא תוספת מע״מ. כולל שירות ותמיכה לאורך השנה.",
          price: "900",
          priceCurrency: "ILS",
          url: `${SITE.url}/pricing`,
          seller: { "@id": orgId },
        },
      },
    ]),
  },
  "/ai": {
    title: "AllInCenter | ייעוץ AI ואוטומציה לעסקים",
    description:
      "AllInCenter מציעה ייעוץ, ניהול והטמעת AI ואוטומציה לעסקים — בהובלת אסף אריאלי, משלב זיהוי ההזדמנות והאפיון ועד לפיתוח והטמעה בפועל.",
    canonical: `${SITE.url}/ai`,
    ogImage: `${SITE.url}/assets/asaf-ariely.png`,
    twitterCard: "summary",
    jsonLd: graph([
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/ai#webpage`,
        url: `${SITE.url}/ai`,
        name: "AllInCenter | ייעוץ AI ואוטומציה לעסקים",
        inLanguage: SITE.language,
        isPartOf: { "@id": websiteId },
        about: [{ "@id": orgId }, { "@id": founderId }],
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/ai#service`,
        name: "ייעוץ, ניהול והטמעת AI ואוטומציה לעסקים",
        provider: { "@id": orgId },
        areaServed: SITE.areaServed,
        url: `${SITE.url}/ai`,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/ai#faq`,
        mainEntity: aiConsultingFaqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ]),
  },
  "/systems": {
    title: "מערכות AllInCenter | מערכות ניהול לעסקים",
    description: "הכירו את מערכות AllInCenter: מערכת ניהול תורים, מערכת הזמנות למסעדות ומוקד חכם — מערכות ניהול פעילות בעברית ובהתאמה לעסק.",
    canonical: `${SITE.url}/systems`, ogImage: ogImageFor("/systems"), twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type":"WebPage", "@id":`${SITE.url}/systems#webpage`, url:`${SITE.url}/systems`, name:"מערכות AllInCenter", inLanguage:SITE.language, isPartOf:{"@id":websiteId} },
      { "@type":"BreadcrumbList", "@id":`${SITE.url}/systems#breadcrumb`, itemListElement:[{"@type":"ListItem",position:1,name:"דף הבית",item:`${SITE.url}/`},{"@type":"ListItem",position:2,name:"מערכות",item:`${SITE.url}/systems`}] },
      { "@type":"ItemList", name:"מערכות AllInCenter", itemListElement:[
        {"@type":"ListItem",position:1,name:"מערכת ניהול תורים",url:`${SITE.url}/appointment-management`},
        {"@type":"ListItem",position:2,name:"מערכת הזמנות למסעדות",url:`${SITE.url}/restaurant-reservations`},
        {"@type":"ListItem",position:3,name:"Stock: ניהול מלאי",url:`${SITE.url}/inventory-management`},
        {"@type":"ListItem",position:4,name:"מוקד חכם"},
      ]},
    ]),
  },
  "/services": {
    title: "שירותי AllInCenter לעסקים | פיתוח, אוטומציה ו-AI",
    description: "שירותי AllInCenter לעסקים: מערכות תורים והזמנות, בניית ושיפור אתרים, SEO, וחיבור ל‑WhatsApp ולאוטומציות.",
    canonical: `${SITE.url}/services`, ogImage: ogImageFor("/services"), twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type":"WebPage", "@id":`${SITE.url}/services#webpage`, url:`${SITE.url}/services`, name:"שירותי AllInCenter לעסקים", inLanguage:SITE.language, isPartOf:{"@id":websiteId} },
      { "@type":"BreadcrumbList", "@id":`${SITE.url}/services#breadcrumb`, itemListElement:[{"@type":"ListItem",position:1,name:"דף הבית",item:`${SITE.url}/`},{"@type":"ListItem",position:2,name:"שירותים",item:`${SITE.url}/services`}] },
      { "@type":"ItemList", name:"שירותי AllInCenter", itemListElement:[
        {"@type":"ListItem",position:1,name:"פיתוח מערכות ניהול מותאמות"},
        {"@type":"ListItem",position:2,name:"AI ואוטומציה לעסקים",url:`${SITE.url}/ai`},
        {"@type":"ListItem",position:3,name:"בניית אתרים, SEO ונראות בחיפוש",url:`${SITE.url}/google-ai-visibility`},
        {"@type":"ListItem",position:4,name:"אינטגרציות וחיבור מערכות"},
      ]},
    ]),
  },
  "/about": {
    title: "מי אנחנו | AllInCenter",
    description:
      "AllInCenter היא חברה ישראלית שמפתחת מערכות ניהול תורים, הזמנות למסעדות, אוטומציה ו‑AI לעסקים בישראל — בהובלת אסף אריאלי.",
    canonical: `${SITE.url}/about`,
    ogImage: ogImageFor("/about"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      {
        "@type": "AboutPage",
        "@id": `${SITE.url}/about#webpage`,
        url: `${SITE.url}/about`,
        name: "מי אנחנו | AllInCenter",
        description:
          "AllInCenter היא חברה ישראלית שמפתחת מערכות ניהול תורים, הזמנות למסעדות, אוטומציה ו‑AI לעסקים בישראל — בהובלת אסף אריאלי.",
        inLanguage: SITE.language,
        about: { "@id": orgId },
        mainEntity: { "@id": founderId },
        isPartOf: { "@id": websiteId },
      },
    ]),
  },
  "/appointment-management": {
    title: "מערכת לניהול תורים לעסקים: יומן, לקוחות ותזכורות | AllInCenter",
    description:
      "מערכת לניהול תורים אונליין לעסק: הלקוחות קובעים תור, ואתם מנהלים יומן, לקוחות ותזכורות במקום אחד. 900 ₪ לשנה, ללא עלות הקמה. אפשר לחבר WhatsApp.",
    canonical: `${SITE.url}/appointment-management`,
    ogImage: ogImageFor("/appointment-management"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/appointment-management#webpage`,
        url: `${SITE.url}/appointment-management`,
        name: "מערכת לניהול תורים לעסקים: יומן, לקוחות ותזכורות | AllInCenter",
        description:
          "מערכת לניהול תורים אונליין לעסק: הלקוחות קובעים תור, ואתם מנהלים יומן, לקוחות ותזכורות במקום אחד. 900 ₪ לשנה, ללא עלות הקמה. אפשר לחבר WhatsApp.",
        inLanguage: SITE.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": `${SITE.url}/appointment-management#service` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/appointment-management#service`,
        name: "מערכת ניהול תורים לעסקים",
        description:
          "מערכת ניהול תורים לעסק: זימון תורים אונליין, ניהול יומן ולקוחות, תזכורות והתאמה לתהליך העבודה. אפשר לחבר גם WhatsApp בהתאם לתהליך העסק.",
        provider: { "@id": orgId },
        areaServed: SITE.areaServed,
        url: `${SITE.url}/appointment-management`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE.url}/appointment-management#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "דף הבית", item: `${SITE.url}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "מערכת ניהול תורים לעסקים",
            item: `${SITE.url}/appointment-management`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/appointment-management#faq`,
        mainEntity: appointmentFaqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
    ]),
  },
  "/appointment-system-therapists-clinics": {
    title: "מערכת זימון תורים למטפלים וקליניקות | AllInCenter",
    description:
      "מערכת זימון תורים למטפלים וקליניקות שמאפשרת ללקוחות לקבוע תור אונליין, לנהל זמינות ויומן תורים ולהפחית את ההתעסקות בקביעת פגישות.",
    canonical: `${SITE.url}/appointment-system-therapists-clinics`,
    ogImage: ogImageFor("/appointment-system-therapists-clinics"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/appointment-system-therapists-clinics#webpage`,
        url: `${SITE.url}/appointment-system-therapists-clinics`,
        name: "מערכת זימון תורים למטפלים וקליניקות | AllInCenter",
        description:
          "מערכת זימון תורים למטפלים וקליניקות שמאפשרת ללקוחות לקבוע תור אונליין, לנהל זמינות ויומן תורים ולהפחית את ההתעסקות בקביעת פגישות.",
        inLanguage: SITE.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": `${SITE.url}/appointment-system-therapists-clinics#service` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/appointment-system-therapists-clinics#service`,
        name: "מערכת זימון תורים למטפלים וקליניקות",
        description:
          "זימון תורים אונליין למטפלים ולקליניקות קטנות: זמינות, יומן תורים וקביעת תור על ידי הלקוח. לא מערכת לניהול תיק רפואי.",
        provider: { "@id": orgId },
        areaServed: SITE.areaServed,
        url: `${SITE.url}/appointment-system-therapists-clinics`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE.url}/appointment-system-therapists-clinics#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "דף הבית", item: `${SITE.url}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "מערכת זימון תורים למטפלים וקליניקות",
            item: `${SITE.url}/appointment-system-therapists-clinics`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/appointment-system-therapists-clinics#faq`,
        mainEntity: therapistFaqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      },
    ]),
  },
  "/restaurant-reservations": {
    title: "הזמנות אונליין למסעדות: הזמנת שולחן וניהול הושבה | AllInCenter",
    description:
      "איך עובדות הזמנות אונליין למסעדה? האורח מזמין שולחן לפי סועדים, שעה ואזור ישיבה, והצוות מנהל הזמנות ומפת שולחנות בעברית. מחיר לפי התאמה, לבקשת הצעה.",
    canonical: `${SITE.url}/restaurant-reservations`,
    ogImage: ogImageFor("/restaurant-reservations"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/restaurant-reservations#webpage`,
        url: `${SITE.url}/restaurant-reservations`,
        name: "הזמנות אונליין למסעדות: הזמנת שולחן וניהול הושבה | AllInCenter",
        description:
          "איך עובדות הזמנות אונליין למסעדה? האורח מזמין שולחן לפי סועדים, שעה ואזור ישיבה, והצוות מנהל הזמנות ומפת שולחנות בעברית. מחיר לפי התאמה, לבקשת הצעה.",
        inLanguage: SITE.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": `${SITE.url}/restaurant-reservations#service` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/restaurant-reservations#service`,
        name: "מערכת הזמנות למסעדות",
        description:
          "מערכת להזמנה וניהול שולחנות במסעדות, כולל הזמנה אונליין, ניהול הזמנות מתוך ממשק אחד, ואפשרות לחבר אתר או עמוד נחיתה לתהליך ההזמנה.",
        provider: { "@id": orgId },
        areaServed: SITE.areaServed,
        url: `${SITE.url}/restaurant-reservations`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE.url}/restaurant-reservations#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "דף הבית", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "מערכת הזמנות למסעדות", item: `${SITE.url}/restaurant-reservations` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/restaurant-reservations#faq`,
        mainEntity: restaurantFaqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      },
    ]),
  },
  "/inventory-management": {
    title: "ניהול מלאי לעסקים ובקרת מחירי ספקים | Stock של AllInCenter",
    description:
      "Stock היא מערכת של AllInCenter לניהול מלאי לעסקים קטנים ובינוניים, עם PriceGuard להשוואת חשבוניות ספקים למחירים שסוכמו. מערכת פעילה, עם הדגמה לעסק.",
    canonical: `${SITE.url}/inventory-management`,
    ogImage: ogImageFor("/inventory-management"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/inventory-management#webpage`,
        url: `${SITE.url}/inventory-management`,
        name: "ניהול מלאי לעסקים ובקרת מחירי ספקים | Stock של AllInCenter",
        description:
          "Stock היא מערכת של AllInCenter לניהול מלאי לעסקים קטנים ובינוניים, עם PriceGuard להשוואת חשבוניות ספקים למחירים שסוכמו. מערכת פעילה, עם הדגמה לעסק.",
        inLanguage: SITE.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": `${SITE.url}/inventory-management#service` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/inventory-management#service`,
        name: "Stock: ניהול מלאי ובקרת מחירי ספקים",
        description:
          "מערכת לניהול מלאי לפי מחסן, עם תנועות מתועדות, סריקת ברקוד באייפון, דוחות והרשאות, ו-PriceGuard להשוואת חשבוניות ספקים למחירים שסוכמו. המערכת פעילה.",
        provider: { "@id": orgId },
        areaServed: SITE.areaServed,
        url: `${SITE.url}/inventory-management`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE.url}/inventory-management#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "דף הבית", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "מערכות", item: `${SITE.url}/systems` },
          { "@type": "ListItem", position: 3, name: "ניהול מלאי לעסקים", item: `${SITE.url}/inventory-management` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/inventory-management#faq`,
        mainEntity: inventoryFaqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      },
    ]),
  },
  "/optistock": {
    title: "OptiStock: ניהול מלאי לחנויות אופטיקה | AllInCenter",
    description:
      "OptiStock של AllInCenter: ניהול מלאי מסגרות ומשקפי שמש לפי דגם, צבע ומידה, סריקת חשבוניות ספק ודשבורד מלאי נמוך. מערכת פעילה, עם הדגמה לחנות.",
    canonical: `${SITE.url}/optistock`,
    ogImage: ogImageFor("/optistock"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/optistock#webpage`,
        url: `${SITE.url}/optistock`,
        name: "OptiStock: ניהול מלאי לחנויות אופטיקה | AllInCenter",
        description:
          "OptiStock של AllInCenter: ניהול מלאי מסגרות ומשקפי שמש לפי דגם, צבע ומידה, סריקת חשבוניות ספק ודשבורד מלאי נמוך. מערכת פעילה, עם הדגמה לחנות.",
        inLanguage: SITE.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": `${SITE.url}/optistock#service` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/optistock#service`,
        name: "OptiStock: ניהול מלאי לחנויות אופטיקה",
        description:
          "מערכת לניהול מלאי בחנות אופטיקה: מלאי לפי דגם, צבע ומידה, חיפוש, קליטת סחורה מספקים בסריקת חשבונית או ידנית, עם בדיקה לפני אישור, תנועות מתועדות, דשבורד מלאי נמוך והרשאות לעובדים. המערכת פעילה.",
        provider: { "@id": orgId },
        areaServed: SITE.areaServed,
        url: `${SITE.url}/optistock`,
      },
      videoSchema(`${SITE.url}/optistock`, optilensVideo),
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE.url}/optistock#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "דף הבית", item: `${SITE.url}/` },
          { "@type": "ListItem", position: 2, name: "מערכות", item: `${SITE.url}/systems` },
          { "@type": "ListItem", position: 3, name: "ניהול מלאי לחנויות אופטיקה", item: `${SITE.url}/optistock` },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/optistock#faq`,
        mainEntity: optistockFaqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      },
    ]),
  },
  "/guides": {
    title: "מרכז הידע לעסקים | AllInCenter",
    description: "מידע מעשי על מערכות ניהול, אוטומציה ו-AI לעסקים. מדריכים לבחירת מערכות, ייעול תהליכים וצמצום עבודה ידנית.",
    canonical: `${SITE.url}/guides`,
    ogImage: ogImageFor("/guides"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "CollectionPage", "@id": `${SITE.url}/guides#webpage`, url: `${SITE.url}/guides`, name: "מרכז הידע של AllInCenter", inLanguage: SITE.language, isPartOf: { "@id": websiteId } },
      { "@type": "ItemList", "@id": `${SITE.url}/guides#itemlist`, name: "מדריכי מרכז הידע של AllInCenter", itemListElement: [
        { "@type": "ListItem", position: 1, name: "איך לבחור מערכת ניהול תורים לעסק? 8 דברים שכדאי לבדוק", url: `${SITE.url}/guides/how-to-choose-appointment-system` },
        { "@type": "ListItem", position: 2, name: "מערכת הזמנות למסעדה: מה חשוב לבדוק לפני שבוחרים?", url: `${SITE.url}/guides/restaurant-reservation-system` },
        { "@type": "ListItem", position: 3, name: "אוטומציה ו-AI לעסקים קטנים: מאיפה מתחילים?", url: `${SITE.url}/guides/ai-automation-small-business` },
        { "@type": "ListItem", position: 4, name: "SEO ונראות במנועי AI: מה עסק צריך לעשות כדי שיוכלו למצוא ולהבין אותו?", url: `${SITE.url}/guides/seo-ai-visibility-business` },
        { "@type": "ListItem", position: 5, name: "ספירת מלאי לסוף שנה: מה חובה, מתי סופרים ואיך עושים את זה מסודר", url: `${SITE.url}/guides/year-end-inventory-count` },
      ] },
    ]),
  },
  "/guides/how-to-choose-appointment-system": {
    title: "איך לבחור מערכת ניהול תורים לעסק? 8 דברים שכדאי לבדוק | AllInCenter",
    description: "איך בוחרים מערכת ניהול תורים לעסק? 8 דברים שכדאי לבדוק לפני שבוחרים מערכת לזימון תורים, ניהול לקוחות, תשלומים ואוטומציות.",
    canonical: `${SITE.url}/guides/how-to-choose-appointment-system`,
    ogImage: ogImageFor("/guides/how-to-choose-appointment-system"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "WebPage", "@id": `${SITE.url}/guides/how-to-choose-appointment-system#webpage`, url: `${SITE.url}/guides/how-to-choose-appointment-system`, name: "איך לבחור מערכת ניהול תורים לעסק? 8 דברים שכדאי לבדוק", description: "איך בוחרים מערכת ניהול תורים לעסק? 8 דברים שכדאי לבדוק לפני שבוחרים מערכת לזימון תורים, ניהול לקוחות, תשלומים ואוטומציות.", inLanguage: SITE.language, isPartOf: { "@id": websiteId } },
      { "@type": "Article", "@id": `${SITE.url}/guides/how-to-choose-appointment-system#article`, headline: "איך לבחור מערכת ניהול תורים לעסק? 8 דברים שכדאי לבדוק", description: "איך בוחרים מערכת ניהול תורים לעסק? 8 דברים שכדאי לבדוק לפני שבוחרים מערכת לזימון תורים, ניהול לקוחות, תשלומים ואוטומציות.", mainEntityOfPage: { "@id": `${SITE.url}/guides/how-to-choose-appointment-system#webpage` }, publisher: { "@id": orgId }, author: { "@id": founderId }, inLanguage: SITE.language, dateModified: getGuideBySlug("how-to-choose-appointment-system").updated },
      { "@type": "BreadcrumbList", "@id": `${SITE.url}/guides/how-to-choose-appointment-system#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "AllInCenter", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "מרכז הידע", item: `${SITE.url}/guides` },
        { "@type": "ListItem", position: 3, name: "איך לבחור מערכת ניהול תורים לעסק", item: `${SITE.url}/guides/how-to-choose-appointment-system` },
      ] },
      {
        "@type": "FAQPage",
        "@id": `${SITE.url}/guides/how-to-choose-appointment-system#faq`,
        mainEntity: appointmentGuideFaqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      },
    ]),
  },
  "/guides/restaurant-reservation-system": articleSeo({
    path: "/guides/restaurant-reservation-system",
    dateModified: getGuideBySlug("restaurant-reservation-system").updated,
    title: "מערכת הזמנות למסעדה: מה חשוב לבדוק לפני שבוחרים?",
    description: "מה לבדוק במערכת הזמנות למסעדות: הזמנת שולחן אונליין, ניהול הזמנות, מפת שולחנות והתאמה לצוות — לפני שעוברים מערכת.",
    breadcrumbName: "מערכת הזמנות למסעדה",
    faq: [
      ["האם אורחים חייבים להתקשר כדי להזמין שולחן?", "לא בהכרח. מערכת הזמנות טובה מאפשרת הזמנה דיגיטלית של שולחן, כולל בחירת מספר סועדים, תאריך ושעה. עדיין אפשר לקבל הזמנות בטלפון, אבל כדאי שהן ייכנסו לאותה תמונת מצב."],
      ["מה ההבדל בין טופס באתר לבין מערכת הזמנות?", "טופס אוסף פרטים. מערכת הזמנות מחברת את הפרטים האלה לניהול הזמנות ולעבודה עם שולחנות ואזורי ישיבה. בלי הצד של הצוות, נשארים עם רשימת בקשות שצריך לטפל בה ידנית."],
      ["האם כל מסעדה צריכה מפת שולחנות?", "לא כל מקום עובד באותו אופן. אם ההושבה פשוטה מאוד, ייתכן שמסך הזמנות מספיק. אם יש כמה אזורים, שולחנות בגדלים שונים או ערב שמשתנה לפי ביקוש — מפת שולחנות הופכת לכלי עבודה, לא לקישוט."],
      ["האם הזמנות אונליין משתלמות למסעדה שמציעה ישיבה במקום?", "זה תלוי באופן שבו המסעדה מקבלת הזמנות היום. כשההזמנות מתפזרות בין טלפון, הודעות ופתקים, מערכת שמרכזת את ההזמנה ואת מפת השולחנות חוסכת לצוות ניהול ידני של מידע. אין מספר חיסכון שאפשר להבטיח; כדאי לבדוק את התהליך הקיים ולראות הדגמה לפני שמחליטים."],
      ["האם מערכת ההזמנות של AllInCenter משתלבת עם מערכת קופה או עם אפליקציות משלוחים?", "אינטגרציה לקופה או לאפליקציות משלוחים אינה מפורסמת בעמוד המערכת, ולכן איננו מבטיחים אותה. המערכת מתמקדת בהזמנת שולחן ובניהול הזמנות ושולחנות. אם חיבור כזה חשוב לכם, שאלו כל ספק, גם אותנו, לפני שבוחרים."],
      ["מה AllInCenter כוללת במערכת ההזמנות?", "הזמנת שולחן אונליין, בחירת סועדים מועד ואזור ישיבה, לוח בקרה לניהול הזמנות, ומפת שולחנות ואזורי ישיבה בממשק בעברית. אפשר להתאים את התהליך לצורת העבודה במסעדה."],
    ],
  }),
  "/guides/ai-automation-small-business": articleSeo({
    path: "/guides/ai-automation-small-business",
    dateModified: getGuideBySlug("ai-automation-small-business").updated,
    title: "אוטומציה לעסקים קטנים ו-AI: מאיפה מתחילים?",
    description: "אוטומציה לעסקים קטנים: מאיפה מתחילים עם אוטומציה ו-AI, אילו תהליכים מתאימים, איפה AI עוזר, איפה הוא מיותר, ואיך למפות תהליך לפני שמחברים כלי.",
    breadcrumbName: "אוטומציה ו-AI לעסקים קטנים",
    faq: [
      ["האם כל עסק קטן צריך AI?", "לא. עסק שחוזר על אותה פעולה פשוטה יכול להרוויח מאוטומציה של כלל, בלי מודל שפה. AI נכנס כשיש הבנה של טקסט או מיון שאי אפשר לכסות בכלל קבוע."],
      ["מאיפה מתחילים אם אין תקציב גדול?", "מתהליך אחד, מוגדר, עם קלט ופלט ברורים. עדיף לייצב פנייה־אישור־תזכורת מאשר לפזר כמה ניסיונות כלים בלי בעלים לתהליך."],
      ["האם אוטומציה מחליפה עובדים?", "המדריך הזה לא מניח כזה דבר. ברוב העסקים הקטנים המטרה היא להוריד העתקה ידנית ותיאום כפול, כדי שהצוות יטפל במה שדורש שיחה, שיקול דעת ושירות."],
      ["מה AllInCenter עושה בתחום הזה?", "AllInCenter עוזרת לאפיין תהליך, לחבר פעולות חוזרות ולהוביל פתרון AI או אוטומציה לפי הצורך העסקי — עד ההטמעה. לא כל פרויקט מתחיל במודל, ולא כל תהליך צריך כזה."],
    ],
  }),
  "/guides/seo-ai-visibility-business": articleSeo({
    path: "/guides/seo-ai-visibility-business",
    dateModified: getGuideBySlug("seo-ai-visibility-business").updated,
    title: "SEO ונראות במנועי AI: מה עסק צריך לעשות כדי שיוכלו למצוא ולהבין אותו?",
    description: "מה עסק צריך באתר כדי שאפשר יהיה למצוא ולהבין אותו בגוגל ובמנועי AI: סריקה, תוכן, עמודי שירות, קישורים פנימיים ו-Schema — בלי הבטחה לדירוג או לאזכור.",
    breadcrumbName: "SEO ונראות במנועי AI",
    faq: [
      ["האם Schema מבטיח שאזכירו את העסק במנוע AI?", "לא. Schema יכול לעזור להבין מבנה ומידע, אם הוא תואם את העמוד. הוא לא הבטחה לציטוט, לאזכור או לתנועה ממנוע שיחה."],
      ["האם צריך אתר כדי להופיע בחיפוש?", "לא בהכרח. עסק יכול להופיע בחיפוש גם דרך מקורות אחרים, אבל אתר ברור נותן בסיס משמעותי לנראות אורגנית ולשליטה במידע שמנועי חיפוש יכולים לסרוק ולהבין."],
      ["האם נראות ב-AI מחליפה קידום בגוגל?", "לא. אלו שכבות שונות. יסודות SEO — סריקה, תוכן, עמודי שירות וקישורים — נשארים הכרחיים. מנוע AI עשוי להשתמש במקורות מהרשת, בלי התחייבות להופעה."],
      ["מה AllInCenter עושה כאן בפועל?", "בנייה או שיפור של אתר, SEO טכני ומבנה תוכן, וחיבור למסלול פנייה: טופס, WhatsApp, מערכת תורים או מערכת הזמנות — לפי תהליך העסק. בלי הבטחה לדירוג או להופעה בתשובות AI."],
    ],
  }),
  "/guides/year-end-inventory-count": articleSeo({
    path: "/guides/year-end-inventory-count",
    dateModified: getGuideBySlug("year-end-inventory-count").updated,
    title: "ספירת מלאי לסוף שנה: מה חובה ומתי סופרים",
    description: "ספירת מלאי לסוף שנת המס: מה ההוראות דורשות, באילו תאריכים מותר לספור, ואיך מתכננים, סופרים ומתאימים את המלאי צעד אחר צעד — עם צ'קליסט לעסק קטן.",
    breadcrumbName: "ספירת מלאי לסוף שנה",
    faq: getGuideBySlug("year-end-inventory-count").faq,
  }),
  "/google-ai-visibility": {
    title: "בניית אתרים, SEO ונראות במנועי AI | AllInCenter",
    description: "בניית ושיפור אתרים לעסקים, SEO וחיבור למערכת תורים, מערכת הזמנות או WhatsApp — כדי להפוך חיפושים בגוגל ובמנועי AI לפניות וללקוחות.",
    canonical: `${SITE.url}/google-ai-visibility`,
    ogImage: ogImageFor("/google-ai-visibility"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "WebPage", "@id": `${SITE.url}/google-ai-visibility#webpage`, url: `${SITE.url}/google-ai-visibility`, name: "בניית אתר, SEO וחיבור למערכת תורים או הזמנות", description: "בניית ושיפור אתרים לעסקים, SEO וחיבור למערכת תורים, מערכת הזמנות או WhatsApp — כדי להפוך חיפושים בגוגל ובמנועי AI לפניות וללקוחות.", inLanguage: SITE.language, isPartOf: { "@id": websiteId }, about: { "@id": `${SITE.url}/google-ai-visibility#service` } },
      { "@type": "Service", "@id": `${SITE.url}/google-ai-visibility#service`, name: "בניית אתרים, SEO וחיבור למסלול פניות", description: "בנייה או שיפור של אתר העסק, SEO טכני ומבנה תוכן, וחיבור לטופס, WhatsApp, מערכת תורים או מערכת הזמנות. אין הבטחה לדירוג, ללידים או להופעה בתשובות AI.", provider: { "@id": orgId }, areaServed: SITE.areaServed, url: `${SITE.url}/google-ai-visibility` },
      { "@type": "BreadcrumbList", "@id": `${SITE.url}/google-ai-visibility#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "דף הבית", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "בניית אתרים, SEO ונראות במנועי AI", item: `${SITE.url}/google-ai-visibility` },
      ] },
      { "@type": "FAQPage", "@id": `${SITE.url}/google-ai-visibility#faq`, mainEntity: [
        ["האם אפשר להבטיח מקום ראשון בגוגל?", "לא. אף גורם רציני אינו יכול להבטיח מיקום ראשון, לידים או הכללה בתשובות של מנועי AI. אנחנו בונים אתר ותשתית SEO ומחזקים את הסיכוי להופיע בחיפושים רלוונטיים לאורך זמן."],
        ["כמה זמן לוקח לראות תוצאות?", "נראות אורגנית נבנית בהדרגה ותלויה בתחרות, באתר הקיים, בתוכן ובגורמים נוספים. אין לוח זמנים מובטח."],
        ["האם אתם מנהלים Google Business או ביקורות?", "לא. השירות מתמקד באתר, ב‑SEO ובחיבור למסלול פנייה או הזמנה. ניהול פרופיל Google Business או ביקורות אינו חלק מהשירות."],
        ["האם אפשר לקדם עסק גם ב‑ChatGPT?", "אי אפשר להבטיח הכללה בתשובות. אפשר לבנות אתר ומידע ציבורי ברורים שמקלים על מנועי AI לגלות ולהבין את העסק."],
        ["האם חייבים אתר?", "כן, זה הבסיס. אפשר לבנות אתר חדש או לשפר אתר קיים כחלק מהשירות."],
        ["האם אפשר לחבר את האתר למערכת תורים או ל‑WhatsApp?", "כן. ניתן לחבר את האתר לטופס, לבוט WhatsApp, למערכת תורים או למערכת הזמנות — בהתאם לתהליך העסק."],
        ["למי השירות מתאים?", "לעסקים מקומיים ונותני שירות שלקוחות מחפשים לפי שירות ואזור, ורוצים מסלול ברור מחיפוש לפנייה או הזמנה."],
      ].map(([name,text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ]),
  },
  [SALON_PATH]: {
    title: SALON_TITLE,
    description: SALON_DESCRIPTION,
    canonical: SALON_URL,
    ogImage: ogImageFor(SALON_PATH),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "WebPage", "@id": `${SALON_URL}#webpage`, url: SALON_URL, name: SALON_TITLE, description: SALON_DESCRIPTION, inLanguage: SITE.language, isPartOf: { "@id": websiteId }, about: { "@id": `${SALON_URL}#service` } },
      { "@type": "Service", "@id": `${SALON_URL}#service`, name: "מערכת תורים למספרות ומכוני יופי", description: SALON_DESCRIPTION, provider: { "@id": orgId }, areaServed: SITE.areaServed, url: SALON_URL },
      breadcrumbSchema(SALON_URL, [["בית", "/"], ["ניהול תורים", "/appointment-management"], ["מספרות ומכוני יופי", SALON_PATH]]),
      faqSchema(SALON_URL, salonFaqs),
    ]),
  },
  [COMPARE_PATH]: {
    title: COMPARE_TITLE,
    description: COMPARE_DESCRIPTION,
    canonical: COMPARE_URL,
    ogImage: ogImageFor(COMPARE_PATH),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "WebPage", "@id": `${COMPARE_URL}#webpage`, url: COMPARE_URL, name: COMPARE_TITLE, description: COMPARE_DESCRIPTION, inLanguage: SITE.language, isPartOf: { "@id": websiteId } },
      { "@type": "Article", "@id": `${COMPARE_URL}#article`, headline: COMPARE_HEADLINE, description: COMPARE_DESCRIPTION, image: ogImageFor(COMPARE_PATH), mainEntityOfPage: { "@id": `${COMPARE_URL}#webpage` }, publisher: { "@id": orgId }, author: { "@id": orgId }, datePublished: "2026-12-24", dateModified: "2026-12-24", inLanguage: SITE.language },
      breadcrumbSchema(COMPARE_URL, [["בית", "/"], ["ניהול תורים", "/appointment-management"], ["עצמאית או פלטפורמה", COMPARE_PATH]]),
      faqSchema(COMPARE_URL, comparisonFaqs),
    ]),
  },
  [CALC_PATH]: {
    title: CALC_TITLE,
    description: CALC_DESCRIPTION,
    canonical: CALC_URL,
    ogImage: ogImageFor(CALC_PATH),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "WebPage", "@id": `${CALC_URL}#webpage`, url: CALC_URL, name: CALC_TITLE, description: CALC_DESCRIPTION, inLanguage: SITE.language, isPartOf: { "@id": websiteId }, mainEntity: { "@id": `${CALC_URL}#app` } },
      { "@type": "WebApplication", "@id": `${CALC_URL}#app`, name: "מחשבון עלות ניהול תורים ידני", url: CALC_URL, description: CALC_DESCRIPTION, image: ogImageFor(CALC_PATH), applicationCategory: "BusinessApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", isAccessibleForFree: true, inLanguage: SITE.language, offers: { "@type": "Offer", price: "0", priceCurrency: "ILS" }, publisher: { "@id": orgId } },
      breadcrumbSchema(CALC_URL, [["בית", "/"], ["ניהול תורים", "/appointment-management"], ["מחשבון עלות", CALC_PATH]]),
      faqSchema(CALC_URL, costCalculatorFaqs),
    ]),
  },
  "/case-studies": {
    title: CASES_TITLE,
    description: CASES_DESCRIPTION,
    canonical: CASES_URL,
    ogImage: ogImageFor("/case-studies"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "CollectionPage", "@id": `${CASES_URL}#webpage`, url: CASES_URL, name: CASES_TITLE, description: CASES_DESCRIPTION, inLanguage: SITE.language, isPartOf: { "@id": websiteId } },
      breadcrumbSchema(CASES_URL, [["בית", "/"], ["מקרי לקוח ופרויקטים", "/case-studies"]]),
      { "@type": "ItemList", "@id": `${CASES_URL}#itemlist`, name: "מקרי לקוח ופרויקטים של AllInCenter", itemListElement: caseStudies.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.seo.headline, url: `${SITE.url}${caseStudyHref(item.slug)}` })) },
    ]),
  },
  ...Object.fromEntries(caseStudies.map((item) => [caseStudyHref(item.slug), caseStudySeo(item)])),
  "/partners/sm-comp": {
    title: SM_COMP_TITLE,
    description: SM_COMP_DESCRIPTION,
    canonical: SM_COMP_URL,
    ogImage: ogImageFor("/partners/sm-comp"),
    twitterCard: "summary_large_image",
    jsonLd: graph([
      { "@type": "WebPage", "@id": `${SM_COMP_URL}#webpage`, url: SM_COMP_URL, name: SM_COMP_TITLE, description: SM_COMP_DESCRIPTION, inLanguage: SITE.language, isPartOf: { "@id": websiteId }, about: [{ "@id": orgId }, { "@type": "Organization", name: "ש.מ מחשבים", url: "https://sm-comp.co.il/" }] },
      breadcrumbSchema(SM_COMP_URL, [["בית", "/"], ["שותפים", "/about#partners"], ["ש.מ מחשבים", "/partners/sm-comp"]]),
      faqSchema(SM_COMP_URL, smCompFaqs),
    ]),
  },
  "/demo/appointments/booking": {
    title: "דמו הזמנת תור | AllInCenter Appointments",
    description: "סביבת הדגמה מקומית לקביעת תור במערכת AllInCenter. הנתונים פיקטיביים ונשמרים רק בדפדפן.",
    canonical: `${SITE.url}/demo/appointments/booking`,
    robots: "noindex, nofollow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
  "/demo/appointments/admin": {
    title: "דמו ניהול תורים | AllInCenter Appointments",
    description: "סביבת הדגמה מקומית לניהול יומן ולקוחות במערכת AllInCenter. הנתונים פיקטיביים ונשמרים רק בדפדפן.",
    canonical: `${SITE.url}/demo/appointments/admin`,
    robots: "noindex, nofollow",
    ogImage: SITE.logo,
    twitterCard: "summary",
    jsonLd: graph(),
  },
};

export const prerenderPaths = Object.keys(routeSeo);

export const notFoundSeo = {
  title: "העמוד לא נמצא | AllInCenter",
  description: "העמוד שחיפשתם לא נמצא באתר AllInCenter. חזרו לדף הבית או צרו קשר.",
  canonical: null,
  robots: "noindex, nofollow",
  ogImage: SITE.logo,
  twitterCard: "summary",
  jsonLd: graph(),
};

export function getRouteSeo(pathname) {
  const trimmed = pathname.replace(/\/+$/, "");
  const normalized = trimmed === "" ? "/" : trimmed;
  return routeSeo[normalized] || notFoundSeo;
}
