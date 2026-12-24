import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Copy, Share2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppLink from "@/components/WhatsAppLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import { PriceLine, SectionHeading, bookingDemoHref } from "@/components/AppointmentSections";
import { costCalculatorFaqs } from "@/data/appointmentPageFaqs";
import { SYSTEM_YEARLY_PRICE, calculateAppointmentCost, costFields, defaultCostInputs, isValidCostInput } from "@/lib/appointmentCost";
import { handleWhatsAppLinkClick, trackAnalyticsEvent } from "@/lib/analytics";
import { SITE, getWhatsAppHref } from "@/lib/site";
import "@/case-studies.css";
import "@/calculator.css";

const PAGE_URL = `${SITE.url}/tools/appointment-cost-calculator`;
const TOOL = "appointment_cost_calculator";

const number = (value, digits = 0) => value.toLocaleString("en-US", { maximumFractionDigits: digits });
const money = (value) => `${number(value)} ₪`;
const count = (value, one, many) => (number(value, 1) === "1" ? one : `${number(value, 1)} ${many}`);

const formulas = [
  ["שעות עבודה בשנה", "תורים בשבוע × דקות תיאום לתור ÷ 60 × 52 שבועות", "40 × 5 ÷ 60 × 52 = 173.3 שעות"],
  ["עלות העבודה בשנה", "שעות עבודה בשנה × עלות שעת עבודה", "173.3 × 60 = 10,400 ₪"],
  ["תורים אבודים בשנה", "תורים בשבוע × אחוז אי־הגעות × 52 שבועות", "40 × 10% × 52 = 208 תורים"],
  ["הכנסה אבודה בשנה", "תורים אבודים × הכנסה ממוצעת מתור", "208 × 250 = 52,000 ₪"],
  ["סך עלות שנתית משוערת", "עלות העבודה + ההכנסה האבודה", "10,400 + 52,000 = 62,400 ₪"],
];

const limits = [
  "זו הערכה לפי המספרים שהזנתם, לא מדידה של העסק שלכם.",
  "לא כל אי־הגעה נמנעת במערכת, ולא כל דקת תיאום נחסכת.",
  "החישוב מניח שתור שלא הגיעו אליו נשאר ריק. אם אתם ממלאים חלק מהתורים האלה, ההפסד קטן יותר.",
  "החישוב הוא ל-52 שבועות, בלי חופשות וחגים. אם אתם סוגרים לכמה שבועות בשנה, המספר האמיתי נמוך יותר.",
];

function resultText(result) {
  return `לפי ההערכה, ניהול תורים ידני עולה לעסק שלי כ-${money(result.total)} בשנה: ${money(result.labor)} על ${number(result.hours, 1)} שעות תיאום, ו-${money(result.lostRevenue)} על ${number(result.lostAppointments, 1)} תורים שלא הגיעו.`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function priceComparison({ priceHours, priceDays, priceWeeks }) {
  const base = `לפי עלות השעה שהזנתם, זה שווה ל${count(priceHours, "שעת עבודה אחת", "שעות עבודה").replace(/^(?=\d)/, "-")}, כלומר ${count(priceDays, "יום עבודה אחד", "ימי עבודה")} של 8 שעות.`;
  if (priceWeeks === null) return base;
  if (priceWeeks > 52) return `${base} זה יותר מכל הזמן שאתם משקיעים בתיאומים בשנה.`;
  if (priceWeeks < 1) return `${base} בקצב שלכם, זה פחות מהזמן שהולך על תיאומים בשבוע אחד.`;
  return `${base} בקצב שלכם, זה הזמן שהולך על תיאומים ב${count(priceWeeks, "שבוע אחד", "שבועות").replace(/^(?=\d)/, "-")}.`;
}

export default function AppointmentCostCalculator() {
  const [inputs, setInputs] = useState(defaultCostInputs);
  const [status, setStatus] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const usedRef = useRef(false);
  const result = calculateAppointmentCost(inputs);

  // One short sentence for screen readers, only after the typing stops.
  useEffect(() => {
    if (!usedRef.current) return undefined;
    const timer = setTimeout(() => {
      setAnnouncement(result ? `סך עלות שנתית משוערת: ${money(result.total)}. ${number(result.hours, 1)} שעות עבודה ו-${number(result.lostAppointments, 1)} תורים אבודים בשנה.` : "אין תוצאה. צריך לתקן את השדות המסומנים.");
    }, 900);
    return () => clearTimeout(timer);
  }, [inputs]);

  function updateField(key, value) {
    if (!usedRef.current) {
      usedRef.current = true;
      // Usage only. The numbers the visitor typed are never sent.
      trackAnalyticsEvent("calculator_use", { tool: TOOL });
    }
    setStatus("");
    setInputs((current) => ({ ...current, [key]: value }));
  }

  // The link in the page keeps a general message: analytics tools can record link addresses,
  // so the message with the visitor's numbers is built only at the moment of the click.
  function openWhatsApp(event) {
    handleWhatsAppLinkClick(event);
    if (!result) return;
    event.preventDefault();
    const href = getWhatsAppHref(`היי, השתמשתי במחשבון עלות התורים באתר. ${resultText(result)} אשמח לשמוע על מערכת התורים.`);
    const opened = window.open(href, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = href;
  }

  async function shareResult() {
    trackAnalyticsEvent("calculator_share", { tool: TOOL });
    const text = `${resultText(result)} אפשר לחשב גם לעסק שלכם:`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "מחשבון עלות ניהול תורים ידני", text, url: PAGE_URL });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    setStatus((await copyText(`${text} ${PAGE_URL}`)) ? "התוצאה הועתקה. אפשר להדביק אותה בכל הודעה." : `ההעתקה לא הצליחה. קישור למחשבון: ${PAGE_URL}`);
  }

  async function copyLink() {
    trackAnalyticsEvent("calculator_copy_link", { tool: TOOL });
    setStatus((await copyText(PAGE_URL)) ? "הקישור למחשבון הועתק." : `ההעתקה לא הצליחה. קישור למחשבון: ${PAGE_URL}`);
  }

  const rows = [
    ["שעות עבודה על תיאומים", result && `${number(result.hours, 1)} שעות`],
    ["עלות העבודה", result && money(result.labor)],
    ["תורים אבודים", result && `${number(result.lostAppointments, 1)} תורים`],
    ["הכנסה אבודה", result && money(result.lostRevenue)],
  ];

  return (
    <div className="page appointment-editorial therapist-page calc-page" dir="rtl">
      <SiteHeader />
      <main>
        <section className="appointment-product-hero appointment-product-hero--wide" aria-labelledby="calc-page-title">
          <div className="appointment-product-hero__copy">
            <Breadcrumbs items={[["בית", "/"], ["ניהול תורים", "/appointment-management"], ["מחשבון עלות"]]} />
            <h1 id="calc-page-title">מחשבון עלות ניהול תורים ידני: <span>כמה זמן וכסף התיאומים עולים לעסק?</span></h1>
            <p className="appointment-product-hero__lead">כל תור שנקבע בהודעות או בטלפון לוקח כמה דקות, ותור שלא הגיעו אליו לרוב נשאר ריק. הזינו חמישה מספרים וקבלו הערכה שנתית, בלי הרשמה ובלי מייל.</p>
          </div>
        </section>

        <section className="therapist-section calc-section" aria-labelledby="calc-title">
          <h2 id="calc-title" className="calc-title">המספרים שלכם</h2>
          <div className="calc">
            <div className="calc-fields" role="group" aria-labelledby="calc-title">
              {costFields.map((field) => {
                const { key, label, unit, hint, min, max } = field;
                const valid = isValidCostInput(field, inputs[key]);
                const describedBy = [hint && `calc-${key}-hint`, !valid && `calc-${key}-error`].filter(Boolean).join(" ");
                return (
                  <div className="calc-field" key={key}>
                    <label htmlFor={`calc-${key}`}>{label}</label>
                    <div className="calc-field__control">
                      <input
                        id={`calc-${key}`}
                        type="number"
                        inputMode="decimal"
                        autoComplete="off"
                        min={min}
                        max={max}
                        step="any"
                        value={inputs[key]}
                        aria-invalid={!valid}
                        aria-describedby={`calc-${key}-unit${describedBy ? ` ${describedBy}` : ""}`}
                        onChange={(event) => updateField(key, event.target.value)}
                        onWheel={(event) => event.currentTarget.blur()}
                      />
                      <span id={`calc-${key}-unit`}>{unit}</span>
                    </div>
                    {hint ? <p id={`calc-${key}-hint`}>{hint}</p> : null}
                    {valid ? null : <p id={`calc-${key}-error`} className="calc-field__error">הזינו מספר בין {number(min)} ל-{number(max)}.</p>}
                  </div>
                );
              })}
              <p className="calc-note">המספרים שמופיעים הם דוגמה. החישוב נעשה בדפדפן שלכם, ואנחנו לא שומרים אותו.</p>
            </div>

            <div className="calc-results" role="group" aria-labelledby="calc-results-title">
              <h3 id="calc-results-title">הערכה לשנה</h3>
              <dl>
                {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value || "–"}</dd></div>)}
                <div className="calc-results__total"><dt>סך עלות שנתית משוערת</dt><dd>{result ? money(result.total) : "–"}</dd></div>
              </dl>
              <p className="calc-results__compare">
                <strong>להשוואה:</strong> מערכת התורים של AllInCenter עולה {money(SYSTEM_YEARLY_PRICE)} לשנה, בלי דמי הקמה ובלי תוספת מע״מ. {result ? priceComparison(result) : null}
              </p>
              <p className="calc-results__limit">הערכה לפי המספרים שהזנתם. לא כל אי־הגעה נמנעת במערכת, ולא כל דקת תיאום נחסכת.</p>
              <div className="calc-actions">
                <WhatsAppLink className="btn btn--primary" location="appointment-cost-calculator" message="היי, השתמשתי במחשבון עלות התורים באתר ואשמח לשמוע על מערכת התורים" onClick={openWhatsApp}>לשלוח את התוצאה ב-WhatsApp</WhatsAppLink>
                <button type="button" onClick={shareResult} disabled={!result}><Share2 size={17} aria-hidden="true" />שיתוף התוצאה</button>
                <button type="button" onClick={copyLink}><Copy size={17} aria-hidden="true" />העתקת קישור</button>
              </div>
              <p className="calc-status" role="status">{status}</p>
              <p className="calc-sr" aria-live="polite">{announcement}</p>
            </div>
          </div>
        </section>

        <section className="therapist-section therapist-section--rule" aria-labelledby="calc-method-title">
          <SectionHeading index="01" label="שיטת החישוב" id="calc-method-title" title="איך מחשבים כמה עולה ניהול תורים ידני">חמש נוסחאות פשוטות. הדוגמה היא לעסק עם 40 תורים בשבוע, 5 דקות תיאום לתור, 60 ₪ לשעת עבודה, 10% אי־הגעות ו-250 ₪ הכנסה ממוצעת מתור.</SectionHeading>
          <table className="model-table" role="table" aria-labelledby="calc-method-title">
            <thead role="rowgroup">
              <tr role="row"><th role="columnheader" scope="col">מה מחשבים</th><th role="columnheader" scope="col">הנוסחה</th><th role="columnheader" scope="col">בדוגמה</th></tr>
            </thead>
            <tbody role="rowgroup">
              {formulas.map(([name, formula, example]) => (
                <tr role="row" key={name}>
                  <th role="rowheader" scope="row">{name}</th>
                  <td role="cell"><b aria-hidden="true">הנוסחה</b>{formula}</td>
                  <td role="cell"><b aria-hidden="true">בדוגמה</b>{example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="therapist-section therapist-section--rule" aria-labelledby="calc-limits-title">
          <SectionHeading index="02" label="חשוב לדעת" id="calc-limits-title" title="מה המספר הזה לא אומר" />
          <div className="case-compare calc-limits">
            <div className="case-compare__after">
              <ul>{limits.map((text) => <li key={text}><Check size={17} aria-hidden="true" />{text}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="appointment-conversion" aria-labelledby="calc-cta-title">
          <span className="editorial-index">03 / המערכת שלנו</span>
          <h2 id="calc-cta-title">כמה עולה מערכת התורים של AllInCenter</h2>
          <PriceLine />
          <div className="appointment-actions">
            <a className="btn btn--primary" href={bookingDemoHref} target="_blank" rel="noreferrer nofollow">לצפייה בהדגמה <ArrowLeft size={18} /></a>
            <a className="appointment-conversion__guide" href="/appointment-management">למערכת ניהול התורים <ArrowLeft size={16} /></a>
          </div>
          <p className="appointment-conversion__call">או בטלפון: <a href={`tel:${SITE.phoneIntl}`}>{SITE.phoneDisplay}</a></p>
        </section>

        <section className="appointment-faq" aria-labelledby="calc-faq-title">
          <SectionHeading index="04" label="שאלות" id="calc-faq-title" title="שאלות נפוצות" />
          <FaqList faqs={costCalculatorFaqs} />
          <p className="appointment-more">
            להמשך קריאה: <a href="/guides/how-to-choose-appointment-system">המדריך לבחירת מערכת תורים</a>, <a href="/independent-appointment-system-vs-platform">מערכת עצמאית מול פלטפורמת תורים</a> ו<a href="/pricing">המחירון</a>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
