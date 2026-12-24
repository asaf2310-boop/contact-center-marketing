import React from "react";
import { ArrowLeft, Check } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppLink from "@/components/WhatsAppLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import { NumberedList, PriceLine, SectionHeading, bookingDemoHref } from "@/components/AppointmentSections";
import { comparisonFaqs } from "@/data/appointmentPageFaqs";
import { SITE } from "@/lib/site";
import "@/case-studies.css";

// Compares two models only. No competitor names, prices or commissions.
const columns = ["מערכת עצמאית", "פלטפורמת תורים"];
const rows = [
  ["פרטי הלקוחות", "הנתונים שייכים לעסק, וזה כתוב בהסכם. הלקוח יכול לייצא את רשימת הלקוחות שלו מהמערכת, או לבקש מאיתנו להפיק לו את הקובץ.", "נאספים דרך הפלטפורמה. הבעלות והשימוש נקבעים בתנאים שלה."],
  ["מיתוג וחוויית הזמנה", "עמוד הזמנה בשם ובעיצוב של העסק.", "עמוד של העסק בתוך המסגרת והעיצוב של הפלטפורמה."],
  ["חשיפה למתחרים", "הלקוח רואה רק את העסק שלכם.", "בחלק מהפלטפורמות מוצגים גם עסקים דומים."],
  ["מבנה התשלום", "לרוב תשלום קבוע. אצלנו: חבילה שנתית.", "לרוב מנוי, ולפעמים גם עמלות או תוספות."],
  ["התאמה לתהליך", "אפשר להתאים שירותים, זמינות ותהליך.", "עובדים לפי האפשרויות שהפלטפורמה מציעה לכולם."],
  ["מה קורה כשעוזבים", "הנתונים שייכים לעסק. הלקוח יכול לייצא את רשימת הלקוחות שלו, או לבקש מאיתנו להפיק לו את הקובץ.", "תלוי בתנאים. בודקים מה אפשר לייצא ומה קורה לעמוד."],
  ["תלות בספק אחד", "קיימת: תלויים במי שבנה ומתחזק את המערכת.", "קיימת: תלויים במחירים ובכללים של הפלטפורמה."],
];

const fits = [
  ["מערכת עצמאית מתאימה כש…", ["יש לכם לקוחות חוזרים וערוצי שיווק משלכם", "חשוב לכם שההזמנה תהיה במיתוג שלכם", "התהליך שלכם לא נכנס לתבנית קבועה"]],
  ["פלטפורמה עדיפה כש…", ["העסק חדש וצריך חשיפה ללקוחות חדשים", "רוצים להתחיל מיד, עם תהליך סטנדרטי", "לא רוצים להשקיע בהבאת לקוחות לעמוד משלכם"]],
];

const questions = [
  ["למי שייכים הנתונים?", "בקשו לראות את הסעיף בהסכם, ולא רק לשמוע תשובה.", "הנתונים שייכים לעסק, וזה כתוב בהסכם."],
  ["אפשר לייצא את רשימת הלקוחות?", "באיזה פורמט, מי עושה את זה, והאם זה עולה כסף.", "כן. הלקוח יכול לייצא בעצמו מהמערכת, או לבקש מאיתנו להפיק לו את הקובץ."],
  ["מה העלות השנתית המלאה?", "כולל הקמה, מע״מ, הודעות, עמלות ותוספות."],
  ["מה קורה כשמפסיקים?", "כמה זמן מראש מודיעים, ומה קורה לתורים שכבר נקבעו."],
];

export default function AppointmentComparison() {
  return (
    <div className="page appointment-editorial therapist-page" dir="rtl">
      <SiteHeader />
      <main>
        <section className="appointment-product-hero appointment-product-hero--wide" aria-labelledby="compare-title">
          <div className="appointment-product-hero__copy">
            <Breadcrumbs items={[["בית", "/"], ["ניהול תורים", "/appointment-management"], ["עצמאית או פלטפורמה"]]} />
            <h1 id="compare-title">מערכת תורים עצמאית או פלטפורמת תורים? <span>השוואה לעסקים בישראל</span></h1>
            <p className="appointment-product-hero__lead">אם הלקוחות כבר מכירים אתכם, מערכת עצמאית נותנת לכם יותר שליטה. אם אתם עוד מחפשים לקוחות, פלטפורמה יכולה להביא חשיפה.</p>
            <p className="appointment-disclosure"><strong>גילוי נאות:</strong> את העמוד כתבה AllInCenter, שמוכרת מערכת תורים עצמאית. עודכן ב-<time dateTime="2026-12-24">24 בדצמבר 2026</time>.</p>
          </div>
        </section>

        <section className="therapist-section" aria-labelledby="compare-table-title">
          <SectionHeading index="01" label="השוואה" id="compare-table-title" title="שני המודלים זה מול זה">התנאים משתנים בין ספקים, ולכן כדאי לבדוק כל שורה מול הספק שלכם.</SectionHeading>
          <table className="model-table" role="table" aria-labelledby="compare-table-title">
            <thead role="rowgroup">
              <tr role="row"><th role="columnheader" scope="col">מה בודקים</th>{columns.map((name) => <th role="columnheader" scope="col" key={name}>{name}</th>)}</tr>
            </thead>
            <tbody role="rowgroup">
              {rows.map(([name, ...cells]) => (
                <tr role="row" key={name}>
                  <th role="rowheader" scope="row">{name}</th>
                  {cells.map((text, index) => <td role="cell" key={columns[index]}><b aria-hidden="true">{columns[index]}</b>{text}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="therapist-section therapist-section--rule" aria-labelledby="compare-fit-title">
          <SectionHeading index="02" label="למי מתאים" id="compare-fit-title" title="מתי כל אחת עדיפה" />
          <div className="case-compare">
            {fits.map(([title, items]) => (
              <div className="case-compare__after" key={title}>
                <h3>{title}</h3>
                <ul>{items.map((text) => <li key={text}><Check size={17} aria-hidden="true" />{text}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="appointment-more">אפשר גם לשלב: להשתמש בפלטפורמה לחשיפה, ולהפנות לקוחות חוזרים לעמוד שלכם. במקרה כזה בודקים מראש איך נמנעים מכפל תורים.</p>
        </section>

        <section className="therapist-section therapist-section--rule" aria-labelledby="compare-questions-title">
          <SectionHeading index="03" label="לפני שחותמים" id="compare-questions-title" title="ארבע שאלות לכל ספק">גם לנו. על שתי הראשונות כבר ענינו כאן.</SectionHeading>
          <NumberedList items={questions} />
        </section>

        <section className="appointment-conversion" aria-labelledby="compare-cta-title">
          <span className="editorial-index">04 / המערכת שלנו</span>
          <h2 id="compare-cta-title">כמה עולה מערכת עצמאית של AllInCenter</h2>
          <PriceLine />
          <div className="appointment-actions">
            <a className="btn btn--primary" href={bookingDemoHref} target="_blank" rel="noreferrer nofollow">לצפייה בהדגמה <ArrowLeft size={18} /></a>
            <WhatsAppLink className="appointment-conversion__guide" location="appointment-comparison" message="היי, קראתי את ההשוואה בין מערכת תורים עצמאית לפלטפורמה ואשמח להתייעץ">להתייעץ ב-WhatsApp</WhatsAppLink>
          </div>
          <p className="appointment-conversion__call">או בטלפון: <a href={`tel:${SITE.phoneIntl}`}>{SITE.phoneDisplay}</a></p>
        </section>

        <section className="appointment-faq" aria-labelledby="compare-faq-title">
          <SectionHeading index="05" label="שאלות" id="compare-faq-title" title="שאלות נפוצות" />
          <FaqList faqs={comparisonFaqs} />
          <p className="appointment-more">
            להמשך קריאה: <a href="/appointment-management">מערכת ניהול התורים</a>, <a href="/tools/appointment-cost-calculator">מחשבון עלות ניהול תורים ידני</a>, <a href="/guides/how-to-choose-appointment-system">המדריך לבחירת מערכת תורים</a> ו<a href="/case-studies">מקרי לקוח ופרויקטים</a>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
