import React from "react";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppLink from "@/components/WhatsAppLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import { CasePhone, CaseScreen } from "@/components/CaseMedia";
import { NumberedList, PriceLine, SectionHeading, bookingDemoHref } from "@/components/AppointmentSections";
import { salonFaqs } from "@/data/appointmentPageFaqs";
import { SITE } from "@/lib/site";
import "@/case-studies.css";

const shot = (name) => ({ src: `/assets/appointments/${name}.webp`, srcLarge: `/assets/appointments/${name}@900.webp` });

const problems = [
  ["״יש לך משהו פנוי ביום חמישי?״", "אותה שאלה חוזרת כל היום ב-WhatsApp ובטלפון, גם כשהידיים באמצע צבע."],
  ["ביטול שנשאר חור ביומן", "התור התפנה, אבל אף לקוח לא יודע שהשעה פנויה."],
  ["יומן אחד, כמה אנשי צוות", "כל אחד עובד בשעות אחרות ועושה טיפולים אחרים, וקל להתבלבל."],
];

const steps = [
  ["בוחרים שירות", "תספורת, צבע או טיפול פנים. לכל שירות משך משלו, והיומן שומר בדיוק את הזמן הזה."],
  ["בוחרים מועד פנוי", "הלקוח רואה רק שעות פנויות. הזמינות לפי אנשי הצוות מוגדרת בהתאמה לעסק."],
  ["התור נכנס ליומן", "אישורים ותזכורות הם חלק מהתהליך. ערוץ השליחה נקבע לפי תהליך העסק."],
];

const business = [
  ["יומן מרכזי", "כל התורים של היום או השבוע, עם השעה, הלקוח והשירות."],
  ["לקוחות והיסטוריית תורים", "רואים מי הגיע, מתי ולאיזה טיפול, בלי לחפש בהודעות ישנות."],
  ["מעקב תשלומים", "בפרטי התור רואים אם הוא שולם."],
];

export default function SalonAppointments() {
  return (
    <div className="page appointment-editorial therapist-page" dir="rtl">
      <SiteHeader />
      <main>
        <section className="appointment-product-hero appointment-product-hero--phones" aria-labelledby="salon-title">
          <div className="appointment-product-hero__copy">
            <Breadcrumbs items={[["בית", "/"], ["ניהול תורים", "/appointment-management"], ["מספרות ומכוני יופי"]]} />
            <p className="appointment-product-hero__eyebrow">למספרות, לקוסמטיקאיות ולמכוני יופי</p>
            <h1 id="salon-title">מערכת תורים<br /> <span>למספרות ומכוני יופי</span></h1>
            <p className="appointment-product-hero__lead">הלקוחות בוחרים שירות ושעה פנויה וקובעים לבד. אתם ממשיכים לעבוד, והיומן של כל הצוות מסודר במקום אחד.</p>
            <div className="appointment-actions">
              <a className="btn btn--primary" href={bookingDemoHref} target="_blank" rel="noreferrer nofollow">לצפייה בהדגמה <ArrowLeft size={18} /></a>
              <a className="btn btn--ghost" href="#salon-price">כמה זה עולה</a>
            </div>
          </div>
          <div className="appointment-hero-phones">
            <CasePhone {...shot("booking-service")} alt="בחירת שירות בהדגמה: שלושה טיפולי קוסמטיקה, לכל אחד משך ומחיר" caption="בחירת שירות" eager />
            <CasePhone {...shot("booking-time")} alt="בחירת שעה פנויה בהדגמת מערכת התורים" caption="בחירת שעה" eager />
          </div>
        </section>

        <section className="therapist-section" aria-labelledby="salon-problem-title">
          <SectionHeading index="01" label="הבעיה" id="salon-problem-title" title="כשקובעים תורים בין לקוח ללקוח" />
          <NumberedList items={problems} />
        </section>

        <section className="therapist-section therapist-section--rule" aria-labelledby="salon-flow-title">
          <SectionHeading index="02" label="איך זה עובד" id="salon-flow-title" title="שלושה צעדים, בלי הודעות הלוך ושוב" />
          <NumberedList items={steps} />
        </section>

        <section className="therapist-section therapist-section--rule" aria-labelledby="salon-business-title">
          <SectionHeading index="03" label="הצד של העסק" id="salon-business-title" title="מה אתם רואים" />
          <div className="appointment-split">
            <NumberedList items={business} />
            <CaseScreen src="/assets/appointments/admin-day.webp" srcSmall="/assets/appointments/admin-day@800.webp" width={1440} height={1255} alt="יומן יומי בהדגמת מערכת הניהול, עם שעה, לקוחה, טיפול וסטטוס לכל תור" caption="היומן בהדגמה. השמות והתורים אינם אמיתיים." />
          </div>
        </section>

        <section className="appointment-conversion" id="salon-price" aria-labelledby="salon-cta-title">
          <span className="editorial-index">04 / מחיר</span>
          <h2 id="salon-cta-title">מחיר אחד, גלוי מראש</h2>
          <PriceLine />
          <div className="appointment-actions">
            <a className="btn btn--primary" href={bookingDemoHref} target="_blank" rel="noreferrer nofollow">לנסות את ההדגמה <ArrowLeft size={18} /></a>
            <WhatsAppLink className="appointment-conversion__guide" location="salon-appointments" message="היי, אשמח לשמוע על מערכת תורים למספרה או למכון יופי">דברו איתנו ב-WhatsApp</WhatsAppLink>
          </div>
          <p className="appointment-conversion__call">או בטלפון: <a href={`tel:${SITE.phoneIntl}`}>{SITE.phoneDisplay}</a></p>
        </section>

        <section className="appointment-faq" aria-labelledby="salon-faq-title">
          <SectionHeading index="05" label="שאלות" id="salon-faq-title" title="שאלות לפני שמתחילים" />
          <FaqList faqs={salonFaqs} />
          <p className="appointment-more">
            להמשך קריאה: <a href="/appointment-management">כל יכולות מערכת התורים</a>, <a href="/independent-appointment-system-vs-platform">מערכת עצמאית מול פלטפורמה</a> ו<a href="/case-studies">מערכות שבנינו בתחומים אחרים</a>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
