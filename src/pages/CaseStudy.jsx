import React from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, Check, Star, X } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppLink from "@/components/WhatsAppLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import WithTodos from "@/components/WithTodos";
import CaseCards, { CaseVisual } from "@/components/CaseCards";
import { CaseMediaSlot, CasePhone, CaseScreen } from "@/components/CaseMedia";
import NotFoundPage from "@/pages/NotFound";
import { getCaseStudy } from "@/data/caseStudies";
import "@/case-studies.css";

function Heading({ index, label, id, title, text }) {
  return (
    <div className="appointment-section-heading">
      <span className="editorial-index">{index} / {label}</span>
      <h2 id={id}>{title}</h2>
      {text ? <p><WithTodos>{text}</WithTodos></p> : null}
    </div>
  );
}

function CompareList({ title, items, icon: Icon, className }) {
  return (
    <div className={className}>
      <h3>{title}</h3>
      <ul>{items.map((text) => <li key={text}><Icon size={17} aria-hidden="true" />{text}</li>)}</ul>
    </div>
  );
}

// Every part is optional: a case shows only what is approved for it.
function CaseResult({ metrics, points, compare, review }) {
  return (
    <>
      {metrics || points ? (
        <dl className="case-metrics">
          {metrics?.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd className="case-metrics__value"><WithTodos>{value}</WithTodos></dd></div>
          ))}
          {points?.map(([label, text]) => (
            <div key={label}><dt>{label}</dt><dd className="case-metrics__text">{text}</dd></div>
          ))}
        </dl>
      ) : null}
      {compare ? (
        <div className="case-compare">
          <CompareList title="לפני המערכת" items={compare.before} icon={X} />
          <CompareList title="היום" items={compare.after} icon={Check} className="case-compare__after" />
        </div>
      ) : null}
      {review ? (
        <figure className="case-review">
          <div className="case-review__stars" role="img" aria-label={`דירוג ${review.stars} מתוך 5 כוכבים בביקורת Google`}>
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} size={26} aria-hidden="true" className={index < review.stars ? "is-on" : undefined} />
            ))}
          </div>
          <p>{review.text}</p>
          <figcaption>{review.by}</figcaption>
        </figure>
      ) : null}
    </>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const item = getCaseStudy(slug);
  if (!item) return <NotFoundPage />;

  const { problem, built, result, system } = item;
  const location = `case-${item.slug}`;

  return (
    <div className="page appointment-editorial inventory-page case-page" dir="rtl">
      <SiteHeader />
      <main>
        <section className="stock-hero case-hero" aria-labelledby="case-title">
          <Breadcrumbs items={[["בית", "/"], ["מקרי לקוח ופרויקטים", "/case-studies"], [item.client]]} />
          <div className="stock-hero__copy">
            <p className="stock-hero__eyebrow">{item.kind} · {item.field}</p>
            <h1 id="case-title">{item.title} <span>{item.titleAccent}</span></h1>
            <p className="stock-hero__lead">{item.lead}</p>
            <div className="appointment-actions">
              <WhatsAppLink className="btn btn--primary" location={`${location}-hero`} message={item.whatsapp}>דברו איתנו ב-WhatsApp</WhatsAppLink>
              <a className="btn btn--ghost" href="#built">מה בנינו</a>
            </div>
          </div>
          <div className="stock-hero__visual"><CaseVisual item={item} /></div>
          <p className="stock-hero__caption">{item.heroCaption}</p>
        </section>

        <section className="case-facts" aria-label="עובדות על הפרויקט">
          <dl>
            {item.facts.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd><WithTodos>{value}</WithTodos></dd></div>
            ))}
            <div>
              <dt>עמוד המערכת</dt>
              <dd><a href={system.href}>{system.label}</a></dd>
            </div>
          </dl>
        </section>

        <section className="stock-section" aria-labelledby="problem-title">
          <Heading index="01" label="הבעיה" id="problem-title" title={problem.title} text={problem.text} />
          <div className="stock-problems">
            {problem.items.map(([title, text]) => (
              <article key={title}><h3>{title}</h3><p><WithTodos>{text}</WithTodos></p></article>
            ))}
          </div>
        </section>

        <section className="stock-section stock-section--rule" id="built" aria-labelledby="built-title">
          <Heading index="02" label="מה בנינו" id="built-title" title={built.title} text={built.text} />
          <div className={built.shots || built.wideShots ? "stock-split" : "case-built"}>
            <ul className="stock-checklist case-points">
              {built.points.map(([title, text]) => (
                <li key={title}><Check size={17} aria-hidden="true" /><div><h3>{title}</h3><p><WithTodos>{text}</WithTodos></p></div></li>
              ))}
            </ul>
            {built.shots || built.wideShots ? (
              <div>
                {built.wideShots?.map((shot) => <CaseScreen key={shot.src} {...shot} />)}
                {built.shots ? (
                  <div className="stock-phones">
                    {built.shots.map((shot) => <CasePhone key={shot.src} {...shot} />)}
                  </div>
                ) : null}
                <p className="case-note">{built.shotsNote}</p>
              </div>
            ) : null}
          </div>
          {built.slots.length ? (
            <div className="case-slots">
              {built.slots.map((slot) => <CaseMediaSlot key={slot.file} {...slot} />)}
            </div>
          ) : null}
        </section>

        <section className="stock-section stock-section--rule" aria-labelledby="steps-title">
          <Heading index="03" label="ביום-יום" id="steps-title" title="איך זה עובד ביום-יום" />
          <ol className="case-steps">
            {item.steps.map(([title, text], index) => (
              <li key={title}><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>

        <section className="stock-section stock-section--rule" aria-labelledby="result-title">
          <Heading index="04" label="התוצאה" id="result-title" title={result.title} text={result.text} />
          <CaseResult {...result} />
        </section>

        <section className="appointment-faq" aria-labelledby="case-faq-title">
          <Heading index="05" label="שאלות נפוצות" id="case-faq-title" title="שאלות שעסק דומה שואל" />
          <FaqList faqs={item.faqs} />
        </section>

        <section className="appointment-conversion case-conversion" aria-labelledby="case-cta-title">
          <span className="editorial-index">06 / הצעד הבא</span>
          <h2 id="case-cta-title">רוצים מערכת שמתאימה לתהליך שלכם?</h2>
          <p>ספרו לנו איך אתם עובדים היום, ונבדוק יחד מה נכון לבנות. אפשר גם להתקשר לאסף: <a href="tel:+972502677765"><bdi>050-267-7765</bdi></a>.</p>
          <div className="appointment-actions">
            <WhatsAppLink className="btn btn--primary" location={`${location}-cta`} message={item.whatsapp}>דברו איתנו ב-WhatsApp</WhatsAppLink>
            <a className="appointment-conversion__guide" href={system.href}>{system.cta} <ArrowLeft size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="stock-section case-more" aria-labelledby="more-title">
          <Heading index="07" label="עוד מהשטח" id="more-title" title="עוד סיפורים מהשטח" />
          <CaseCards exclude={item.slug} />
          <p className="case-more__all"><a href="/case-studies">לכל הסיפורים מהשטח <ArrowLeft size={16} aria-hidden="true" /></a></p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
