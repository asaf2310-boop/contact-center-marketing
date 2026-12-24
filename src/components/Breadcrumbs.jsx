import React from "react";

// items: [[label, href], ..., [currentLabel]]
export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs case-breadcrumbs" aria-label="פירורי לחם">
      {items.map(([label, href], index) => (
        <React.Fragment key={label}>
          {index > 0 ? <span aria-hidden="true">←</span> : null}
          {href ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
