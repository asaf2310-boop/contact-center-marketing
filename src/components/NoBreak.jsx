import React from "react";

// Names and numbers that must stay on one line, together with a Hebrew prefix such as "ל-" or "וב-".
const PATTERN = /((?:[א-ת]{1,3}-)?(?:050-267-7765|Microsoft 365|WhatsApp))/;

export default function NoBreak({ children }) {
  return String(children).split(PATTERN).map((part, index) =>
    index % 2 ? <span className="nowrap" key={index}>{part}</span> : part
  );
}
