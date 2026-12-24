import React from "react";
import { ArrowLeft } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppLink from "@/components/WhatsAppLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CaseVisual } from "@/components/CaseCards";
import { caseStudies, caseStudyHref } from "@/data/caseStudies";
import "@/case-studies.css";

export default function CaseStudies() {
  return (
    <div className="page appointment-editorial inventory-page case-page" dir="rtl">
      <SiteHeader />
      <main>
        <section className="stock-hero case-hero case-hero--hub" aria-labelledby="cases-title">
          <Breadcrumbs items={[["בית", "/"], ["מקרי לקוח ופרויקטים"]]} />
          <div className="stock-hero__copy">
            <p className="stock-hero__eyebrow">שני מקרי לקוח ופרויקט אחד מהשטח</p>
            <h1 id="cases-title">מערכות שעובדות<br />בשטח</h1>
            <p className="stock-hero__lead">כל סיפור כאן מתאר בעיה אמיתית, את המערכת שנבנתה סביבה, ומה קורה איתה בשטח.</p>
          </div>
          <ol className="case-index">
            {caseStudies.map((item, index) => (
              <li key={item.slug}>
                <a href={`#${item.slug}`}><span aria-hidden="true">0{index + 1}</span><strong>{item.client}</strong><small>{item.kind} · {item.field}</small></a>
              </li>
            ))}
          </ol>
        </section>

        <section className="stock-section case-list" aria-label="שני מקרי לקוח ופרויקט אחד מהשטח">
          {caseStudies.map((item, index) => (
            <article className={`case-feature${index % 2 ? " case-feature--reverse" : ""}`} id={item.slug} key={item.slug}>
              <div className="case-feature__visual">
                <CaseVisual item={item} />
              </div>
              <div className="case-feature__copy">
                <span className="editorial-index">0{index + 1} / {item.kind} · {item.field}</span>
                <h2>{item.client}</h2>
                <p>{item.summary}</p>
                <a className="btn btn--ghost" href={caseStudyHref(item.slug)} aria-label={`לסיפור המלא: ${item.client}`}>לסיפור המלא <ArrowLeft size={16} aria-hidden="true" /></a>
              </div>
            </article>
          ))}
          <p className="case-note">צילומי המסך הם מסביבות הדגמה, עם נתונים לדוגמה.</p>
        </section>

        <section className="appointment-conversion case-conversion" aria-labelledby="cases-cta-title">
          <span className="editorial-index">04 / הצעד הבא</span>
          <h2 id="cases-cta-title">העסק שלכם עובד אחרת?</h2>
          <p>המערכת נבנית סביב התהליך שלכם. ספרו לנו איך אתם עובדים היום, ונבדוק יחד מה נכון לבנות.</p>
          <div className="appointment-actions">
            <WhatsAppLink className="btn btn--primary" location="case-studies" message="היי, ראיתי את מקרי הלקוח באתר ואשמח לדבר על מערכת לעסק שלי">דברו איתנו ב-WhatsApp</WhatsAppLink>
            <a className="appointment-conversion__guide" href="/systems">לכל המערכות <ArrowLeft size={16} aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
