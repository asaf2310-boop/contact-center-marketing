import React from "react";
import { Star } from "lucide-react";

export default function CaseReview({ stars, text, by, showScore = false }) {
  return (
    <figure className="case-review">
      <div className="case-review__rating">
        <div className="case-review__stars" role="img" aria-label={`דירוג ${stars} מתוך 5 כוכבים בביקורת Google`}>
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} size={26} aria-hidden="true" className={index < stars ? "is-on" : undefined} />
          ))}
        </div>
        {showScore ? <strong aria-hidden="true">{stars.toFixed(1)}</strong> : null}
      </div>
      <p>{text}</p>
      <figcaption>{by}</figcaption>
    </figure>
  );
}
