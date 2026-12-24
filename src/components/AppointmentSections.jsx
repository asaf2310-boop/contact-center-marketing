import React from "react";

// Building blocks shared by the audience and comparison pages around /appointment-management.
export const APPOINTMENT_PRICE = "900 ₪ לשנה";
export const bookingDemoHref = "/demo/appointments/booking";

export function SectionHeading({ index, label, id, title, children }) {
  return (
    <div className="appointment-section-heading">
      <span className="editorial-index">{index} / {label}</span>
      <h2 id={id}>{title}</h2>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

// items: [title, text, AllInCenter's own answer (optional)]
export function NumberedList({ items }) {
  return (
    <div className="appointment-pain-list">
      {items.map(([title, text, answer], index) => (
        <article key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p>{answer ? <p className="appointment-answer"><strong>אצלנו:</strong> {answer}</p> : null}</div></article>
      ))}
    </div>
  );
}

export function PriceLine() {
  return (
    <p className="appointment-price">
      <strong>{APPOINTMENT_PRICE}</strong>
      <span>ללא עלות הקמה וללא תוספת מע״מ. <a href="/pricing">למחירון</a></span>
    </p>
  );
}
