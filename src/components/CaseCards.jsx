import React from "react";
import { ArrowLeft } from "lucide-react";
import { caseStudies, caseStudyHref } from "@/data/caseStudies";
import { CasePhone, CaseScreen } from "@/components/CaseMedia";

export function CaseVisual({ item }) {
  if (item.heroWide) return <CaseScreen {...item.heroWide} />;
  return item.heroShots.map((shot) => <CasePhone key={shot.src} {...shot} />);
}

// Compact links to the case pages. Used at the end of every case and on the partner page.
export default function CaseCards({ exclude }) {
  return (
    <div className="case-cards">
      {caseStudies.filter((item) => item.slug !== exclude).map((item) => (
        <article className="case-card" key={item.slug}>
          <div className="case-card__visual"><CaseVisual item={item} /></div>
          <span>{item.kind} · {item.field}</span>
          <h3>{item.client}</h3>
          <p>{item.summary}</p>
          <a href={caseStudyHref(item.slug)} aria-label={`לסיפור המלא: ${item.client}`}>לסיפור המלא <ArrowLeft size={16} aria-hidden="true" /></a>
        </article>
      ))}
    </div>
  );
}
