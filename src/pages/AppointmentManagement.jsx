import React from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  Bell,
  CalendarCheck,
  CalendarDays,
  CreditCard,
  ExternalLink,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import InstagramLink from "@/components/InstagramLink";
import { appointmentFaqs } from "@/data/appointmentFaqs";

const capabilities = [
  { icon: CalendarCheck, title: "הזמנה אונליין ושירותים", text: "לקוחות בוחרים שירות וזמן פנוי וקובעים תור אונליין." },
  { icon: CalendarDays, title: "יומן, זמינות וניהול תורים", text: "מנהלים שעות פעילות, זמינות ותורים מתוך יומן מרכזי." },
  { icon: UserRound, title: "לקוחות והיסטוריית פעילות", text: "פרטי הלקוח והיסטוריית התורים נשמרים לצד הפעילות הרלוונטית." },
  { icon: CreditCard, title: "תשלומים כחלק מהתהליך", text: "עוקבים אחר תשלומים ומשלבים קישורי תשלום בתהליך השירות." },
  { icon: Bell, title: "תזכורות ואוטומציה", text: "משלבים תזכורות, אישורים ופעולות חוזרות בזרימת העבודה." },
  { icon: SlidersHorizontal, title: "התאמה לתהליך העסק", text: "מתאימים שירותים, זמני פעילות ופעולות המשך לצרכים של העסק." },
];

const audiences = [
  "קליניקות",
  "קוסמטיקאיות",
  "מטפלים",
  "שינניות",
  "נותני שירות",
  "עסקים שעובדים לפי תורים",
];


const flow = ["שיחה ב‑WhatsApp", "בחירת שירות ומועד", "תור במערכת", "ניהול המשך התהליך"];

export default function AppointmentManagement() {
  return (
    <div className="page appointment-page appointment-editorial" dir="rtl">
      <SiteHeader />
      <main>
        <section className="appointment-product-hero" aria-labelledby="appointment-title">
          <div className="appointment-product-hero__copy">
            <span className="editorial-index">01 / APPOINTMENTS</span>
            <p className="appointment-product-hero__eyebrow">ניהול תורים לעסקים בישראל</p>
            <h1 id="appointment-title">מערכת ניהול תורים<br /> <span>לעסק שעובד לפי תורים</span></h1>
            <p className="appointment-product-hero__lead">
              AllInCenter מציעה מערכת ניהול תורים לעסק: הלקוחות קובעים תור אונליין, והעסק מנהל במקום אחד את היומן, הלקוחות והפעולות הבאות. במקום לתאם הכל בין הודעות, רואים את היום כולו — ואפשר לחבר גם WhatsApp לפי תהליך העבודה.
            </p>
            <div className="appointment-actions">
              <a className="btn btn--primary" href="/#contact">לתיאום הדגמה <ArrowLeft size={18} /></a>
              <a className="btn btn--ghost" href="#product-proof">צפו במערכת בפעולה</a>
            </div>
            <div className="appointment-product-hero__signals" aria-label="יתרונות מרכזיים">
              <span>קביעה עצמאית</span><span>יומן מרכזי</span><span>חיבור ל‑WhatsApp</span>
            </div>
          </div>

          <figure className="appointment-product-hero__visual">
            <div className="appointment-product-hero__bar" aria-hidden="true"><span>AllInCenter / APPOINTMENTS</span><strong>הדגמת מוצר</strong></div>
            <video controls playsInline preload="metadata" poster="/assets/home-appointment-ui.jpg" title="הדגמת מערכת ניהול וזימון תורים">
              <source src="/videos/allincenter-appointments-demo.mp4" type="video/mp4" />
            </video>
            <figcaption><strong>מבט אמיתי על המערכת</strong><span>יומן, לקוחות והפעילות השוטפת בסביבת עבודה אחת.</span></figcaption>
          </figure>
        </section>

        <section className="appointment-facts" aria-labelledby="appointment-facts-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">01B / FACTS</span>
            <h2 id="appointment-facts-title">עובדות על מערכת ניהול התורים</h2>
            <p>
              מערכת אחת לזימון תורים אונליין, יומן וזמינות, לקוחות, תזכורות ואישורי תור,
              ומעקב תשלומים — עם אפשרות לחיבור WhatsApp לפי תהליך העסק. ממשק בעברית, לעסקים בישראל.
            </p>
          </div>
          <dl className="appointment-facts__grid appointment-facts__grid--compact">
            <div>
              <dt>חבילה שנתית</dt>
              <dd>900 ₪ לשנה, ללא עלות הקמה וללא תוספת מע״מ.</dd>
            </div>
            <div>
              <dt>מחירון מלא</dt>
              <dd><a href="/pricing">למחירון AllInCenter</a></dd>
            </div>
            <div>
              <dt>לפני שבוחרים מערכת</dt>
              <dd><a href="/guides/how-to-choose-appointment-system">מדריך: 8 דברים שכדאי לבדוק</a><br /><a href="/independent-appointment-system-vs-platform">מערכת עצמאית מול פלטפורמה</a><br /><a href="/tools/appointment-cost-calculator">מחשבון: כמה עולה ניהול תורים ידני</a></dd>
            </div>
          </dl>
        </section>

        <section className="appointment-whatsapp-story" aria-labelledby="whatsapp-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">02 / FROM CHAT TO SYSTEM</span>
            <h2 id="whatsapp-title">למה עסקים מחפשים מערכת ניהול תורים?</h2>
            <p>כשהתורים חיים בין הודעות ליומן, קשה לראות את היום כולו. ניהול תורים לעסק אמור לרכז הזמנה, זמינות ולקוחות בתהליך אחד — במקום לפצל את המידע בין כמה מקומות.</p>
          </div>

          <div className="appointment-journey" aria-label="תהליך משיחה בוואטסאפ לניהול התור במערכת">
            {flow.map((item, index) => (
              <React.Fragment key={item}>
                <div><span>0{index + 1}</span><strong>{item}</strong></div>
                {index < flow.length - 1 && <ArrowUpLeft aria-hidden="true" />}
              </React.Fragment>
            ))}
          </div>

          <div className="appointment-pain-list">
            <article><span>01</span><div><h3>פחות הודעות חוזרות על שעות פנויות</h3><p>הלקוח בוחר מועד מתוך הזמינות המוצגת.</p></div></article>
            <article><span>02</span><div><h3>התורים והלקוחות במקום אחד</h3><p>המידע נשמר במערכת במקום להתפזר בין שיחות ויומן.</p></div></article>
            <article><span>03</span><div><h3>תמונת יום ברורה יותר לעסק</h3><p>היומן מציג את התורים והמשך הפעילות בצורה מסודרת.</p></div></article>
          </div>
        </section>

        <section className="appointment-product-proof" id="product-proof" aria-labelledby="proof-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">03 / PRODUCT PROOF</span>
            <h2 id="proof-title">שני צדדים של אותו תהליך.</h2>
            <p>אפשר לראות איך נראית מערכת ניהול תורים לעסקים מצד הלקוח ומצד העסק — בלי מסכי שיווק.</p>
          </div>
          <div className="appointment-proof-links">
            <a href="/demo/appointments/booking" target="_blank" rel="noreferrer nofollow">
              <span>BOOKING / CUSTOMER</span><h3>חוויית הזמנת התור</h3><p>בחירת שירות וזמן פנוי וקביעת תור אונליין.</p><strong>לפתיחת דמו ההזמנה <ExternalLink size={16} /></strong>
            </a>
            <a href="/demo/appointments/admin" target="_blank" rel="noreferrer nofollow">
              <span>MANAGEMENT / BUSINESS</span><h3>ממשק הניהול של העסק</h3><p>התורים, הלקוחות והיומן מתוך סביבת עבודה מרכזית.</p><strong>לפתיחת דמו הניהול <ExternalLink size={16} /></strong>
            </a>
          </div>
        </section>

        <section className="appointment-whatsapp-story" aria-labelledby="online-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">03B / ONLINE BOOKING</span>
            <h2 id="online-title">ניהול תורים אונליין לעסק קטן: יומן, לקוחות ותזכורות</h2>
            <p>
              זימון תורים לעסקים מתחיל בכך שהלקוח קובע בעצמו, ממשיך ביומן אחד שבו רואים את כל התורים, וכולל ניהול לקוחות לצד התורים.
              כך מערכת לניהול תורים מחליפה תיאום ידני בהודעות — גם למטפל עצמאי, לקליניקה קטנה או לעסק עם כמה אנשי צוות.
            </p>
          </div>
          <div className="appointment-pain-list">
            <article><span>01</span><div><h3>ניהול תורים וניהול לקוחות</h3><p>פרטי הלקוח והיסטוריית התורים נשמרים במערכת, לצד היומן, ולא בשיחות ובקבצים נפרדים.</p></div></article>
            <article><span>02</span><div><h3>תזכורות ואישורי תור</h3><p>תזכורות ואישורים משולבים בתהליך כדי שהמעקב לא יישאר ידני. ערוץ השליחה נקבע לפי תהליך העסק.</p></div></article>
            <article><span>03</span><div><h3>ניהול תורים ו‑WhatsApp</h3><p>אם הלקוחות שלכם כבר מדברים איתכם ב‑WhatsApp, אפשר לחבר את הזרימה לבוט לפי התהליך — ולהעביר את קביעת התור להזמנה אונליין. <a href="/guides/ai-automation-small-business">על אוטומציה בעסק</a>.</p></div></article>
          </div>
        </section>

        <section className="appointment-operations" aria-labelledby="capabilities-title">
          <div className="appointment-section-heading appointment-section-heading--sticky">
            <span className="editorial-index">04 / OPERATIONS</span>
            <h2 id="capabilities-title">מה כוללת מערכת ניהול תורים לעסקים?</h2>
            <p>היכולות מתחברות לתהליך אחד שניתן להתאים לצורת העבודה של העסק.</p>
          </div>
          <div className="appointment-capability-list">
            {capabilities.map(({ icon: Icon, title, text }, index) => (
              <article key={title}><span>0{index + 1}</span><Icon size={21} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>
            ))}
          </div>
        </section>

        <section className="appointment-audience-fit" aria-labelledby="audiences-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">05 / FIT</span>
            <h2 id="audiences-title">למי מתאימה מערכת ניהול תורים לעסק?</h2>
            <p>לעסקים שבהם הזמן הוא חלק מהשירות, ורוצים לרכז תורים, לקוחות ויומן במקום אחד.</p>
          </div>
          <div className="appointment-audience-list">
            {audiences.map((title, index) => <div key={title}><span>{String(index + 1).padStart(2, "0")}</span><strong>{title}</strong></div>)}
          </div>
          <div className="appointment-adaptation">
            <h3>המערכת מתאימה את עצמה לעסק.</h3>
            <p>מתאימים את השירותים, זמני הפעילות, אופן קביעת התורים ופעולות ההמשך לתהליך הקיים בעסק. יש עמודים ייעודיים <a href="/appointment-system-therapists-clinics">למטפלים וקליניקות</a> ו<a href="/appointment-system-hair-beauty-salons">למספרות ומכוני יופי</a>.</p>
          </div>
        </section>

        <section className="appointment-trust" aria-labelledby="trust-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">06 / IN PRACTICE</span>
            <h2 id="trust-title">מערכות שעובדות אצל עסקים אמיתיים</h2>
            <p>פתרונות AllInCenter כבר משמשים עסקים לניהול תורים, לקוחות והעבודה השוטפת. המערכת מותאמת לתהליך הקיים: קביעת תור אונליין, יומן מרכזי והמשך הטיפול בלקוח. אפשר לראות את <a href="/pricing">החבילה השנתית במחירון</a> או להתחיל מ<a href="/systems">שאר המערכות</a>.</p>
            <p>דוגמה מהשטח: <a href="/case-studies/clinic-appointments">מערכת התורים של הוליסטיק, הקליניקה של עומר שלגי</a>, שבה המטופלים קובעים תור בעצמם.</p>
          </div>
        </section>

        <section className="appointment-conversion" aria-labelledby="conversion-title">
          <span className="editorial-index">07 / NEXT STEP</span>
          <h2 id="conversion-title">רוצים להפסיק לנהל תורים בין הודעות ויומנים?</h2>
          <p>נראה לכם מערכת אמיתית ונבדוק איך להתאים ניהול תורים לעסק לתהליך שלכם.</p>
          <div className="appointment-actions">
            <a className="btn btn--primary" href="/#contact">לתיאום הדגמה <ArrowLeft size={18} /></a>
            <a className="appointment-conversion__guide" href="/pricing">למחירון מערכת ניהול התורים <ArrowLeft size={16} /></a>
          </div>
          <a className="appointment-conversion__context" href="/guides/how-to-choose-appointment-system">לפני שבוחרים: איך לבחור מערכת ניהול תורים לעסק, 8 דברים שכדאי לבדוק</a>
          <InstagramLink className="instagram-follow" location="appointment-management">עקבו אחרינו באינסטגרם</InstagramLink>
        </section>

        <section className="appointment-faq" aria-labelledby="faq-title">
          <div className="appointment-section-heading">
            <span className="editorial-index">08 / FAQ</span>
            <h2 id="faq-title">שאלות נפוצות על מערכת ניהול תורים</h2>
          </div>
          <div className="appointment-faq__list">
            {appointmentFaqs.map(([question, answer], index) => <details key={question}><summary><span>{String(index + 1).padStart(2, "0")}</span>{question}</summary><p>{answer}</p></details>)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
