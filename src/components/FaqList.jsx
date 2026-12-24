import React, { useState } from "react";
import NoBreak from "@/components/NoBreak";

function FaqItem({ index, question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary aria-expanded={open}>
        <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        {question}
      </summary>
      <p><NoBreak>{answer}</NoBreak></p>
    </details>
  );
}

export default function FaqList({ faqs }) {
  return (
    <div className="appointment-faq__list">
      {faqs.map(([question, answer], index) => <FaqItem key={question} index={index} question={question} answer={answer} />)}
    </div>
  );
}
