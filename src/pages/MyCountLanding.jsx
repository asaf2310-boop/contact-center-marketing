import { ArrowLeft, CalendarDays, Check, Link2, BellRing } from "lucide-react";
import { Link } from "react-router-dom";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";
import "./MyCountLanding.css";

const referralCode = "MYCOUNT";
const features = [
  {
    icon: Link2,
    title: "קביעת תורים אונליין",
    description: "הלקוחות בוחרים שירות ומועד פנוי בקישור אישי לעסק.",
  },
  {
    icon: CalendarDays,
    title: "יומן ולקוחות במקום אחד",
    description: "ניהול זמינות, תורים והיסטוריית ביקורים ממסך אחד.",
  },
  {
    icon: BellRing,
    title: "אישורים ותזכורות",
    description: "הודעות אוטומטיות כחלק מתהליך קביעת התור.",
  },
];

const sampleDays = ["א׳", "ב׳", "ג׳", "ד׳", "ה׳"];
const sampleAppointments = [
  { time: "09:30", title: "פגישת היכרות", confirmed: true },
  { time: "11:00", title: "טיפול המשך", confirmed: true },
  { time: "13:30", title: "ייעוץ ראשוני", confirmed: false },
];

function SampleCalendar() {
  return (
    <div
      className="mycount-calendar"
      role="img"
      aria-label="המחשה של יומן עם שלושה תורים לדוגמה ותזכורת שנשלחה"
    >
      <div className="mycount-calendar__panel" aria-hidden="true">
        <div className="mycount-calendar__heading">
          <strong>יומן העסק</strong>
          <span>תורים לדוגמה</span>
        </div>
        <div className="mycount-calendar__days">
          {sampleDays.map((day, index) => (
            <div key={day} className={index === 1 ? "mycount-calendar__today" : undefined}>
              <small>{day}</small>
              <strong>{index + 6}</strong>
            </div>
          ))}
        </div>
        {sampleAppointments.map(({ time, title, confirmed }) => (
          <div className="mycount-calendar__appointment" key={time}>
            <time dir="ltr">{time}</time>
            <strong>{title}</strong>
            <span className={confirmed ? undefined : "mycount-calendar__new"}>
              {confirmed ? "מאושר" : "תור חדש"}
            </span>
          </div>
        ))}
      </div>
      <div className="mycount-calendar__reminder" aria-hidden="true">
        <Check size={15} />
        תזכורת לתור נשלחה
      </div>
    </div>
  );
}

export default function MyCountLanding() {
  return (
    <div dir="rtl" className="mycount-landing">
      <header className="mycount-wrap mycount-nav">
        <Link to="/" dir="ltr" className="mycount-brand" aria-label="AllInCenter בשיתוף MyCount">
          <span className="mycount-brand__mark" aria-hidden="true">A</span>
          <strong>AllInCenter</strong>
          <span aria-hidden="true">×</span>
          <span>MyCount</span>
        </Link>
        <a className="mycount-link" href="#mycount-demo">לתיאום הדגמה</a>
      </header>

      <main>
        <section className="mycount-wrap mycount-hero">
          <div>
            <p className="mycount-kicker">מערכת ניהול תורים לעסקים</p>
            <h1>הלקוחות קובעים.<span>היומן מסתדר.</span></h1>
            <p className="mycount-hero__description">
              שלחו ללקוחות קישור לקביעת תור. הם בוחרים שעה פנויה, ואתם מנהלים את היומן,
              הלקוחות והתזכורות במקום אחד.
            </p>
            <div className="mycount-hero__actions">
              <a className="mycount-button" href="#mycount-demo">
                לתיאום הדגמה <ArrowLeft size={18} aria-hidden="true" />
              </a>
              <Link className="mycount-link" to="/demo/appointments/booking">
                לראות איך קובעים תור
              </Link>
            </div>
            <p className="mycount-price">
              <strong>900 ₪ לשנה</strong> · ללא עלות הקמה · כולל שירות ותמיכה
            </p>
          </div>
          <SampleCalendar />
        </section>

        <section className="mycount-wrap mycount-features" aria-label="יכולות המערכת">
          {features.map(({ icon: Icon, title, description }) => (
            <div className="mycount-feature" key={title}>
              <span className="mycount-feature__icon"><Icon size={20} aria-hidden="true" /></span>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </section>

        <section id="mycount-demo" className="mycount-wrap mycount-contact" aria-labelledby="mycount-demo-title">
          <div>
            <p className="mycount-kicker">הדגמה ללא התחייבות</p>
            <h2 id="mycount-demo-title">בואו נראה איך זה עובד בעסק שלכם</h2>
            <p className="mycount-contact__description">השאירו פרטים ונחזור לתיאום הדגמה קצרה.</p>
            <div className="mycount-referral">קוד הפניה <bdi>{referralCode}</bdi></div>
          </div>
          <ContactForm
            source="mycount"
            referralCode={referralCode}
            defaultInterest="ניהול קליניקה ותורים"
            hideInterest
            hideMessage
            submitLabel="בקשו הדגמה"
            successBody="קיבלנו את הפרטים ונחזור אליכם לתיאום הדגמה."
          />
        </section>
      </main>

      <footer className="mycount-wrap mycount-footer">
        <Link to="/appointment-management">עוד על מערכת ניהול התורים</Link>
        <a href={`tel:${SITE.phoneIntl}`} dir="ltr">{SITE.phoneDisplay}</a>
        <a href={`mailto:${SITE.email}`} dir="ltr">{SITE.email}</a>
      </footer>
    </div>
  );
}
