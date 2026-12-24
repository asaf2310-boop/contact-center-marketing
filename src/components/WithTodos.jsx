import React from "react";

const TODO_PATTERN = /(\[להשלמה:[^\]]*\])/g;

// Highlights every "[להשלמה: ...]" marker inside a string, so missing facts are impossible to miss.
// Replace the marker in src/data/caseStudies.js with the approved text and the highlight disappears.
export default function WithTodos({ children }) {
  return String(children)
    .split(TODO_PATTERN)
    .filter(Boolean)
    .map((part, index) =>
      part.startsWith("[להשלמה:") ? <mark className="case-todo" key={index}>{part}</mark> : <React.Fragment key={index}>{part}</React.Fragment>,
    );
}
