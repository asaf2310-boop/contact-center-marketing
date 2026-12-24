import React from "react";
import { ArrowLeft, Check } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppLink from "@/components/WhatsAppLink";
import InstagramLink from "@/components/InstagramLink";
import ContactForm from "@/components/ContactForm";
import { OptilensInterview } from "@/components/YouTubeVideo";
import { optilensVideo } from "@/data/optilensVideo";
import { optistockFaqs } from "@/data/optistockFaq";

const shot = (name) => `/assets/optistock/optistock-${name}.webp`;

function Screen({ name, alt, caption, width, height, eager = false }) {
  return (
    <figure className="optistock-shot">
      <img
        src={shot(name)}
        srcSet={`/assets/optistock/optistock-${name}@800.webp 800w, ${shot(name)} 1440w`}
        sizes="(max-width: 900px) 100vw, 720px"
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

const problems = [
  {
    problem: "לקוח מחכה ליד הדלפק, ואף אחד לא יודע אם הדגם במלאי",
    solution: "מחפשים לפי דגם, צבע, ספק או מק״ט ורואים מיד כמה יש ובאיזו מידה.",
  },
  {
    problem: "משלוח מספק מגיע, ונקלט בפתקים או באקסל",
    solution: "סורקים את חשבונית הספק או קולטים ידנית, בודקים את הסיכום ומאשרים. המלאי משתנה רק אחרי האישור.",
  },
  {
    problem: "מגלים שדגם אזל רק כשהלקוח מבקש אותו",
    solution: "הדשבורד מציג פריטים במלאי נמוך ופריטים שאזלו, כדי להזמין מהספק בזמן.",
  },
];

const points = [
  "מלאי לפי דגם, צבע ומידה, עם מותג וספק לכל פריט",
  "חיפוש מהיר לפי דגם, צבע, ספק או מק״ט",
  "קליטת סחורה מסריקת חשבונית ספק או ידנית, עם בדיקה לפני אישור",
  "מכירות ותיקוני מלאי שנרשמים כתנועות, עם מי שביצע אותם",
  "דשבורד: מלאי נמוך, פריטים שאזלו ונתוני מכירות לתקופה",
  "עובדים עם תפקידים והרשאות, וכניסה עם חשבון Google",
];

export default function OptiStock() {
  return (
    <div className="page appointment-editorial inventory-page optistock-page" dir="rtl">
      <SiteHeader />
      <main>
        <section className="stock-hero" aria-labelledby="optistock-title">
          <div className="stock-hero__copy">
            <p className="stock-hero__eyebrow">OptiStock · מערכת פעילה · לחנויות אופטיקה</p>
            <h1 id="optistock-title">ניהול מלאי לחנות אופטיקה<br /><span>בלי לחפש מסגרות בין קופסאות</span></h1>
            <p className="stock-hero__lead">OptiStock מרכזת את מלאי המסגרות ומשקפי השמש במקום אחד: מה יש, באיזה צבע ומידה, מה נקלט מהספק ומה צריך להזמין.</p>
            <div className="appointment-actions">
              <a className="btn btn--primary" href="#contact" data-analytics-event="optistock_demo_cta_click" data-analytics-location="hero">לתיאום הדגמה <ArrowLeft size={18} /></a>
              <a className="btn btn--ghost" href="#screens" data-analytics-event="optistock_screens_click" data-analytics-location="hero">איך זה נראה</a>
            </div>
            <ul className="stock-facts" aria-label="עובדות על המערכת">
              <li><Check size={15} aria-hidden="true" />בעברית, מימין לשמאל</li>
              <li><Check size={15} aria-hidden="true" />דגם, צבע ומידה</li>
              <li><Check size={15} aria-hidden="true" />כל שינוי מתועד</li>
              <li><Check size={15} aria-hidden="true" />התראות מלאי נמוך</li>
              <li><Check size={15} aria-hidden="true" />סריקת חשבוניות ספק</li>
            </ul>
          </div>
          <div className="stock-hero__visual optistock-hero__visual">
            <Screen name="overview" eager width={1440} height={1240} alt="דשבורד OptiStock: יחידות ודגמים במלאי, פריטים במלאי נמוך ופריטים שאזלו, ומוצרים שדורשים טיפול" />
          </div>
          <p className="stock-hero__caption">צילומי מסך מהמערכת בסביבת פיתוח. הנתונים הם נתוני הדגמה.</p>
        </section>

        <section className="stock-section" aria-labelledby="optistock-problems-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">02 / PROBLEMS</span>
            <h2 id="optistock-problems-title">שלושה רגעים שכל חנות אופטיקה מכירה</h2>
          </div>
          <div className="stock-problems">
            {problems.map((item) => (
              <article key={item.problem}>
                <h3>{item.problem}</h3>
                <p><strong>OptiStock:</strong> {item.solution}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="stock-section stock-section--rule" id="screens" aria-labelledby="optistock-features-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">03 / OPTISTOCK</span>
            <h2 id="optistock-features-title">מה יש במערכת</h2>
            <p>OptiStock נבנתה סביב העבודה בחנות אופטיקה: הרבה דגמים, צבעים ומידות, מעט זמן ליד הדלפק.</p>
          </div>
          <div className="stock-split">
            <ul className="stock-checklist">
              {points.map((point) => <li key={point}><Check size={17} aria-hidden="true" />{point}</li>)}
            </ul>
            <Screen name="intake" width={1440} height={1256} alt="קליטת מלאי ב-OptiStock: בדיקה לפני קליטה, עם ספק, מוצרים, כמויות וסיכום לפני מע״מ" caption="קליטת סחורה: בודקים ומאשרים לפני שהמלאי משתנה" />
          </div>
          <aside className="guide-callout optistock-soon">
            <strong>סריקת חשבוניות ספק</strong>
            <p>מצלמים או מעלים את חשבונית הספק, והמערכת ממלאת את פריטי הקליטה. בודקים את הסיכום, מתקנים אם צריך ומאשרים, ורק אז המלאי משתנה.</p>
          </aside>
        </section>

        <OptilensInterview
          video={optilensVideo}
          location="optistock"
          label="04 / VIDEO"
          title="יניב מאופטילנס מספר על העבודה עם OptiStock"
          text="ראיון קצר עם הבעלים של חנות אופטיקה שמנהלת את המלאי שלה ב-OptiStock."
          link={["/case-studies/optilens-stock", "לסיפור המלא של אופטילנס"]}
        />

        <section className="stock-section stock-section--rule stock-waitlist" id="contact" aria-labelledby="optistock-cta-title">
          <div className="contact-section">
            <div className="contact-section__copy">
              <span className="editorial-index">05 / DEMO</span>
              <h2 id="optistock-cta-title">רוצים לראות את OptiStock בחנות שלכם?</h2>
              <p>השאירו פרטים וספרו איך אתם מנהלים היום את מלאי המסגרות. נחזור אליכם לתיאום הדגמה ולהצעת מחיר שמתאימה לחנות.</p>
              <WhatsAppLink className="contact-section__whatsapp" location="optistock" message="היי, אשמח לשמוע על OptiStock לניהול מלאי בחנות אופטיקה">דברו איתנו ב-WhatsApp</WhatsAppLink>
              <InstagramLink className="instagram-follow" location="optistock">עקבו אחרינו באינסטגרם</InstagramLink>
            </div>
            <ContactForm
              source="optistock-demo"
              defaultInterest="ניהול מלאי לחנות אופטיקה (OptiStock, תיאום הדגמה)"
              hideInterest
              submitLabel="לתיאום הדגמה"
              messageLabel="איך אתם מנהלים היום את מלאי המסגרות?"
              successTitle="קיבלנו את הפרטים"
              successBody="תודה. נחזור אליכם בהקדם לתיאום הדגמה של OptiStock."
            />
          </div>
        </section>

        <section className="stock-section stock-section--rule" aria-labelledby="optistock-more-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">06 / MORE</span>
            <h2 id="optistock-more-title">עוד ממערכות AllInCenter</h2>
            <p>לעסקים שאינם חנויות אופטיקה יש את <a href="/inventory-management">Stock לניהול מלאי ובקרת מחירי ספקים</a>. לקראת סוף השנה כדאי לקרוא גם את <a href="/guides/year-end-inventory-count">המדריך לספירת מלאי לסוף שנה</a>. כל המערכות נמצאות ב<a href="/systems">עמוד המערכות</a>. אפשר גם לקרוא על <a href="/case-studies/optilens-stock">ניהול המלאי בחנות האופטיקה אופטילנס</a>.</p>
          </div>
        </section>

        <section className="appointment-faq" aria-labelledby="optistock-faq-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">07 / FAQ</span>
            <h2 id="optistock-faq-title">שאלות נפוצות</h2>
          </div>
          <div className="appointment-faq__list">
            {optistockFaqs.map(([question, answer], index) => (
              <details key={question}><summary><span>{String(index + 1).padStart(2, "0")}</span>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
