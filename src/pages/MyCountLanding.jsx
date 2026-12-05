import {
  ArrowDownLeft,
  ArrowLeft,
  BellRing,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Link2,
  Plus,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";
import "./MyCountLanding.css";

const referralCode = "MYCOUNT";

const features = [
  {
    icon: Link2,
    title: "קביעת תורים אונליין",
    description: "קישור אחד לעסק. הלקוחות בוחרים שירות ושעה מתוך הזמינות שלכם.",
  },
  {
    icon: CalendarDays,
    title: "יומן ולקוחות במקום אחד",
    description: "ניהול תורים, שעות פעילות והיסטוריית ביקורים בממשק אחד.",
  },
  {
    icon: BellRing,
    title: "אישורים ותזכורות",
    description: "אישור אחרי ההזמנה ותזכורת לפני התור, לפי תהליך העבודה שלכם.",
  },
];

const previewDays = [
  { label: "ראשון", date: 6 },
  { label: "שני", date: 7 },
  { label: "שלישי", date: 8 },
  { label: "רביעי", date: 9 },
];

const previewAppointments = [
  { day: 1, hour: 1, time: "09:00", title: "פגישת היכרות", color: "violet" },
  { day: 2, hour: 2, time: "10:30", title: "טיפול המשך", color: "blue" },
  { day: 3, hour: 1, time: "09:30", title: "ייעוץ ראשוני", color: "mint" },
  { day: 1, hour: 3, time: "11:00", title: "פגישת מעקב", color: "mint" },
  { day: 4, hour: 3, time: "11:30", title: "טיפול המשך", color: "violet" },
];

function CalendarPreview() {
  return (
    <figure className="mycount-product" aria-label="המחשה של יומן שבועי עם תורים ותזכורות">
      <div className="mycount-product__window" aria-hidden="true">
        <aside className="mycount-product__sidebar">
          <span className="mycount-product__brand"><CalendarDays size={16} /></span>
          <LayoutGrid size={16} />
          <span className="mycount-product__active"><CalendarDays size={16} /></span>
          <UsersRound size={16} />
        </aside>
        <div className="mycount-product__body">
          <div className="mycount-product__toolbar">
            <div>
              <span className="mycount-product__caption">לוח הבקרה</span>
              <strong>יומן תורים</strong>
            </div>
            <span className="mycount-product__add"><Plus size={13} /> תור חדש</span>
          </div>
          <div className="mycount-product__range">
            <strong><bdi dir="ltr">6–9</bdi> בדצמבר</strong>
            <div className="mycount-product__range-actions">
              <span>שבוע</span>
              <ChevronRight size={13} />
              <ChevronLeft size={13} />
            </div>
          </div>
          <div className="mycount-product__days">
            {previewDays.map(({ label, date }) => (
              <div key={date} className={date === 7 ? "mycount-product__current" : undefined}>
                <span>{label}</span><strong>{date}</strong>
              </div>
            ))}
          </div>
          <div className="mycount-product__schedule">
            {["09:00", "10:00", "11:00"].map((time) => <time key={time} dir="ltr">{time}</time>)}
            {previewAppointments.map(({ day, hour, time, title, color }) => (
              <div
                key={`${day}-${hour}`}
                className={`mycount-product__appointment mycount-product__appointment--${color}`}
                style={{ gridColumn: day + 1, gridRow: hour }}
              >
                <strong>{title}</strong>
                <span dir="ltr">{time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mycount-product__notification" aria-hidden="true">
        <span><Check size={19} strokeWidth={2.3} /></span>
        <div><strong>תזכורת נשלחה</strong><small>טיפול המשך · 10:30</small></div>
      </div>
      <figcaption>המחשה של מסך ניהול התורים</figcaption>
    </figure>
  );
}

export default function MyCountLanding() {
  return (
    <div dir="rtl" className="mycount-landing">
      <div className="mycount-intro">
        <header className="mycount-wrap mycount-nav">
          <Link to="/" dir="ltr" className="mycount-brand" aria-label="AllInCenter בשיתוף MyCount">
            <img src="/assets/allincenter-icon-clear.png" width="29" height="15" alt="" />
            <strong>AllInCenter</strong>
            <span className="mycount-brand__separator" aria-hidden="true">×</span>
            <span>MyCount</span>
          </Link>
          <a className="mycount-nav__cta" href="#mycount-demo">
            לתיאום הדגמה <ArrowDownLeft size={15} aria-hidden="true" />
          </a>
        </header>

        <main id="mycount-main">
          <section className="mycount-wrap mycount-hero" aria-labelledby="mycount-title">
            <div className="mycount-hero__copy">
              <p className="mycount-kicker">מערכת ניהול תורים לעסקים</p>
              <h1 id="mycount-title">הלקוחות קובעים.<span>היומן מתעדכן.</span></h1>
              <p className="mycount-hero__description">
                הלקוחות בוחרים תור בקישור שלכם. היומן מתעדכן אוטומטית, ותורים, תזכורות
                ופרטי לקוחות מנוהלים ממקום אחד.
              </p>
              <div className="mycount-hero__actions">
                <a className="mycount-button" href="#mycount-demo">
                  לתיאום הדגמה <ArrowLeft size={18} aria-hidden="true" />
                </a>
                <Link className="mycount-demo-link" to="/demo/appointments/booking">
                  צפו בתהליך ההזמנה <ArrowDownLeft size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="mycount-price">
                <strong>900 ₪ לשנה</strong>
                <span>ללא עלות הקמה · כולל שירות ותמיכה</span>
              </div>
            </div>
            <CalendarPreview />
          </section>

          <section className="mycount-benefits" aria-label="יכולות המערכת">
            <div className="mycount-wrap mycount-features">
              {features.map(({ icon: Icon, title, description }) => (
                <div className="mycount-feature" key={title}>
                  <span className="mycount-feature__icon"><Icon size={21} aria-hidden="true" /></span>
                  <div><h2>{title}</h2><p>{description}</p></div>
                </div>
              ))}
            </div>
          </section>

          <section className="mycount-contact-shell" id="mycount-demo" aria-labelledby="mycount-demo-title">
            <div className="mycount-wrap mycount-contact">
              <div className="mycount-contact__copy">
                <p className="mycount-kicker">הדגמה ללא התחייבות</p>
                <h2 id="mycount-demo-title">נראה לכם איך זה עובד.</h2>
                <p className="mycount-contact__description">
                  השאירו פרטים ונראה לכם איך לקוחות קובעים תור ואיך אתם מנהלים אותו ביומן.
                </p>
                <div className="mycount-referral">
                  <Link2 size={17} aria-hidden="true" />
                  <span>קוד הפניה</span> <bdi>{referralCode}</bdi>
                </div>
              </div>
              <div className="mycount-contact__card">
                <ContactForm
                  source="mycount"
                  referralCode={referralCode}
                  defaultInterest="ניהול קליניקה ותורים"
                  hideInterest
                  hideMessage
                  submitLabel="בקשו הדגמה"
                  successBody="קיבלנו את הפרטים ונחזור אליכם לתיאום הדגמה."
                />
              </div>
            </div>
          </section>
        </main>

        <footer className="mycount-footer-shell">
          <div className="mycount-wrap mycount-footer">
            <Link className="mycount-footer__product" to="/appointment-management">עוד על מערכת ניהול התורים</Link>
            <a href={`tel:${SITE.phoneIntl}`} dir="ltr">{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`} dir="ltr">{SITE.email}</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
