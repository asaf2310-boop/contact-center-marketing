import React from "react";
import { ArrowLeft, Check } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppLink from "@/components/WhatsAppLink";
import ContactForm from "@/components/ContactForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import CaseCards from "@/components/CaseCards";
import { smCompFaqs } from "@/data/smCompFaqs";
import { SITE } from "@/lib/site";
import "@/case-studies.css";

const WHATSAPP_MESSAGE = "היי אסף, הגעתי דרך ש.מ מחשבים ואשמח לשמוע על מערכת לעסק";

const ourSystems = [
  ["מערכת ניהול תורים", "/appointment-management"],
  ["מערכת הזמנות למסעדות", "/restaurant-reservations"],
  ["Stock לניהול מלאי ובקרת מחירי ספקים", "/inventory-management"],
  ["מוקד חכם", "/systems#contact-center-note"],
  ["פיתוח מערכות מותאמות וחיבור ל-WhatsApp", "/services"],
  ["אוטומציה ו-AI", "/ai"],
];

const partnerServices = [
  "שירותי מחשוב ו-IT לעסקים",
  "תמיכה טכנית",
  "רשת ותשתית",
  "גיבוי",
  "אבטחת מידע",
  "Microsoft 365",
];

const audiences = [
  ["קליניקות ומרפאות", "תורים ויומן מסודרים, על מחשבים ורשת שעובדים."],
  ["עסקי שירות", "לקוחות, תורים ותהליכים חוזרים במקום אחד."],
  ["חנויות עם מלאי", "מלאי מתועד, בדיקת חשבוניות ספקים ועמדות עבודה תקינות."],
  ["מסעדות", "הזמנות שולחן ומפת ישיבה, עם רשת שאפשר לסמוך עליה."],
  ["משרדים", "מערכת ניהול לצוות, יחד עם גיבוי, אבטחה ו-Microsoft 365."],
];

export default function SmCompPartner() {
  return (
    <div className="page appointment-editorial inventory-page case-page partner-page" dir="rtl">
      <SiteHeader />
      <main>
        <section className="stock-hero case-hero" aria-labelledby="partner-title">
          <Breadcrumbs items={[["בית", "/"], ["שותפים", "/about#partners"], ["ש.מ מחשבים"]]} />
          <div className="stock-hero__copy">
            <p className="stock-hero__eyebrow">שותפות · מערכות ניהול ותשתית IT</p>
            <h1 id="partner-title">AllInCenter וש.מ מחשבים <span>מערכות ניהול ותשתית IT לעסק, ממקום אחד</span></h1>
            <p className="stock-hero__lead">ש.מ מחשבים מטפלת במחשבים, ברשת, בגיבוי ובאבטחה. AllInCenter בונה את מערכות הניהול שהעסק עובד איתן ביום-יום.</p>
            <div className="appointment-actions">
              <WhatsAppLink className="btn btn--primary" location="partner-sm-comp-hero" message={WHATSAPP_MESSAGE}>כתבו לאסף ב-WhatsApp</WhatsAppLink>
              <a className="btn btn--ghost" href={`tel:${SITE.phoneIntl}`} data-analytics-location="partner-sm-comp-hero"><bdi>{SITE.phoneDisplay}</bdi></a>
            </div>
          </div>
          <div className="partner-stack" role="img" aria-label="AllInCenter אחראית על מערכות הניהול, וש.מ מחשבים על תשתית ה-IT שמתחתיהן">
            <div>
              <img src="/assets/allincenter-logo-clear.png" alt="" width="150" height="100" />
              <p><strong>מערכות הניהול</strong><span>תורים · הזמנות · מלאי · אוטומציה</span></p>
            </div>
            <i aria-hidden="true" />
            <div>
              <img src="/assets/partners/sm-comp-logo.png" alt="" width="117" height="72" />
              <p><strong>תשתית ה-IT</strong><span>מחשבים · רשת · גיבוי · אבטחה</span></p>
            </div>
          </div>
        </section>

        <section className="stock-section" aria-labelledby="roles-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">01 / חלוקת העבודה</span>
            <h2 id="roles-title">מה כל צד עושה</h2>
            <p>שתי חברות נפרדות, לכל אחת תחום אחריות ברור.</p>
          </div>
          <div className="partner-roles">
            <article>
              <span>מערכות ניהול</span>
              <h3>AllInCenter</h3>
              <p>מערכות בעברית לניהול העבודה השוטפת, מוכנות או מותאמות לתהליך של העסק.</p>
              <ul className="stock-checklist">
                {ourSystems.map(([label, href]) => <li key={label}><Check size={17} aria-hidden="true" /><a href={href}>{label}</a></li>)}
              </ul>
            </article>
            <article>
              <span>שותף IT</span>
              <h3>ש.מ מחשבים</h3>
              <p>שירותי המחשוב שהעסק והמערכות שלו נשענים עליהם.</p>
              <ul className="stock-checklist">
                {partnerServices.map((label) => <li key={label}><Check size={17} aria-hidden="true" />{label}</li>)}
              </ul>
              <p className="partner-roles__links">
                <a href="https://sm-comp.co.il/" target="_blank" rel="noopener">לאתר ש.מ מחשבים</a>
                <a href="https://sm-comp.co.il/partners/" target="_blank" rel="noopener">לעמוד השותפים שלהם</a>
              </p>
            </article>
          </div>
        </section>

        <section className="stock-section stock-section--rule" aria-labelledby="fit-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">02 / התאמה</span>
            <h2 id="fit-title">למי זה מתאים</h2>
            <p>לעסקים שצריכים גם מערכת ניהול וגם IT מסודר.</p>
          </div>
          <div className="partner-fit">
            {audiences.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="stock-section stock-section--rule stock-waitlist" id="contact" aria-labelledby="partner-contact-title">
          <div className="contact-section">
            <div className="contact-section__copy">
              <span className="editorial-index">03 / יצירת קשר</span>
              <h2 id="partner-contact-title">הפנייה מגיעה ישירות לאסף</h2>
              <p>אסף אריאלי, מייסד AllInCenter, חוזר אליכם. אפשר להתקשר ל-<a href={`tel:${SITE.phoneIntl}`}><bdi>{SITE.phoneDisplay}</bdi></a>, לכתוב ב-WhatsApp או להשאיר פרטים כאן.</p>
              <WhatsAppLink className="contact-section__whatsapp" location="partner-sm-comp-contact" message={WHATSAPP_MESSAGE}>כתבו לאסף ב-WhatsApp</WhatsAppLink>
            </div>
            <ContactForm
              source="sm-comp-partner"
              submitLabel="שליחה לאסף"
              messageLabel="מה תרצו לנהל טוב יותר?"
              successTitle="קיבלנו את הפרטים"
              successBody="תודה. אסף יחזור אליכם בהקדם."
            />
          </div>
        </section>

        <section className="stock-section stock-section--rule" aria-labelledby="partner-cases-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">04 / מהשטח</span>
            <h2 id="partner-cases-title">מערכות שכבר בנינו</h2>
          </div>
          <CaseCards />
          <p className="case-more__all"><a href="/case-studies">לכל מקרי הלקוח <ArrowLeft size={16} aria-hidden="true" /></a></p>
        </section>

        <section className="appointment-faq" aria-labelledby="partner-faq-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">05 / שאלות נפוצות</span>
            <h2 id="partner-faq-title">שאלות על השותפות</h2>
          </div>
          <div className="appointment-faq__list">
            {smCompFaqs.map(([question, answer], index) => (
              <details key={question}><summary><span>{String(index + 1).padStart(2, "0")}</span>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
