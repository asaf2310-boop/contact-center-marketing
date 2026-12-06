import { useState } from "react";
import { ArrowLeft, CalendarDays, Link2, PackageSearch, UsersRound } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";
import "./MyCountLanding.css";
import "./PcLinkLanding.css";

const products = [
  { name: "מערכת ניהול תורים", price: "900", icon: CalendarDays, description: "קביעת תורים אונליין, יומן, לקוחות ותזכורות." },
  { name: "מערכת ניהול עובדים", price: "1,200", icon: UsersRound, description: "שיבוץ משמרות, ניהול הפסקות וניהול יומי של הצוות." },
  { name: "מערכת מלאי ו-PriceGuard", price: "1,500", icon: PackageSearch, description: "ניהול מלאי וסוכן AI שמשווה חשבוניות למחירון הספק." },
];

export default function PcLinkLanding() {
  const [selectedProduct, setSelectedProduct] = useState("");
  return <div dir="rtl" className="mycount-landing pclink-landing"><div className="mycount-intro">
    <header className="mycount-wrap mycount-nav"><div dir="ltr" className="mycount-brand">
      <img src="/assets/allincenter-icon-clear.png" width="29" height="15" alt="" /><strong>AllInCenter</strong><span className="mycount-brand__separator">×</span><span>PCLink</span>
    </div><a className="mycount-nav__cta" href="#pclink-contact">יצירת קשר</a></header>
    <main><section className="mycount-wrap pclink-hero">
      <p className="mycount-kicker">פתרונות ניהול לעסק</p><h1>שלוש מערכות.<br /><span>עסק שעובד חכם.</span></h1>
      <p>בחרו את התחום שתרצו לנהל טוב יותר והשאירו פרטים. נחזור אליכם לשיחה על הצרכים של העסק.</p>
      <a className="mycount-button" href="#pclink-products">לבחירת מערכת <ArrowLeft size={18} aria-hidden="true" /></a>
    </section><section id="pclink-products" className="mycount-wrap pclink-products" aria-label="בחירת מערכת">
      {products.map(({ name, price, icon: Icon, description }) => <article key={name} className={`pclink-product${selectedProduct === name ? " pclink-product--selected" : ""}`}>
        <div className="pclink-product__icon"><Icon size={25} aria-hidden="true" /></div><h2>{name}</h2><p>{description}</p>
        <div className="pclink-product__bottom"><strong>{price} ₪ <small>לשנה</small></strong>
          <a href="#pclink-contact" onClick={() => setSelectedProduct(name)} aria-label={`בחרו ${name}`}>בחרו מערכת <ArrowLeft size={16} aria-hidden="true" /></a>
        </div></article>)}
    </section><section id="pclink-contact" className="mycount-contact-shell" aria-labelledby="pclink-contact-title"><div className="mycount-wrap mycount-contact">
      <div className="mycount-contact__copy"><p className="mycount-kicker">יצירת קשר</p><h2 id="pclink-contact-title">איזו מערכת מתאימה לעסק שלכם?</h2>
        <p className="mycount-contact__description">בחרו מערכת והשאירו פרטים. נחזור אליכם לשיחה קצרה.</p>
        <div className="mycount-referral"><Link2 size={17} aria-hidden="true" /> קוד הפניה <bdi>PCLINK</bdi></div></div>
      <div className="mycount-contact__card"><ContactForm source="pclink" referralCode="PCLINK"
        selectedInterest={selectedProduct} onInterestChange={setSelectedProduct}
        interestOptions={products.map((product) => product.name)} requireInterest hideMessage
        submitLabel="שליחת פנייה" successBody="קיבלנו את הפנייה ונחזור אליכם בהקדם." /></div>
    </div></section></main>
    <footer className="mycount-footer-shell"><div className="mycount-wrap mycount-footer">
      <a href={`tel:${SITE.phoneIntl}`} dir="ltr">{SITE.phoneDisplay}</a><a href={`mailto:${SITE.email}`} dir="ltr">{SITE.email}</a>
    </div></footer>
  </div></div>;
}
