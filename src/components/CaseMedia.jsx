import React from "react";
import { ImagePlus } from "lucide-react";
import WithTodos from "@/components/WithTodos";

// Portrait app screen. Same markup and styling as the Stock product page.
export function CasePhone({ src, srcLarge, alt, caption, eager = false }) {
  return (
    <figure className="stock-phone">
      <img
        src={src}
        srcSet={`${src} 600w, ${srcLarge} 900w`}
        sizes="(max-width: 700px) 30vw, 260px"
        alt={alt}
        width="600"
        height="1304"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

// Landscape system screen. Same markup and styling as the OptiStock product page.
export function CaseScreen({ src, srcSmall, width, height, alt, caption, eager = false }) {
  return (
    <figure className="optistock-shot">
      <img
        src={src}
        srcSet={`${srcSmall} 800w, ${src} ${width}w`}
        sizes="(max-width: 900px) 100vw, 640px"
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

// Placeholder for media that still has to come from the client.
// Once the file exists in public/assets/case-studies, set `ready: true` on the item in src/data/caseStudies.js.
export function CaseMediaSlot({ file, width, height, alt, todo, ready = false, transcript }) {
  if (ready) {
    return (
      <figure className="case-slot case-slot--ready">
        {file.endsWith(".mp4") ? (
          <video controls playsInline preload="none" width={width} height={height} aria-label={alt}>
            <source src={`/assets/case-studies/${file}`} type="video/mp4" />
          </video>
        ) : (
          <img src={`/assets/case-studies/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        )}
        <figcaption>{alt}</figcaption>
        {transcript ? <p><strong>תמלול:</strong> {transcript}</p> : null}
      </figure>
    );
  }
  return (
    <div className="case-slot">
      <ImagePlus size={22} aria-hidden="true" />
      <p><WithTodos>{todo}</WithTodos></p>
      <dl>
        <div><dt>שם קובץ</dt><dd dir="ltr">{file}</dd></div>
        <div><dt>מידות</dt><dd dir="ltr">{width}×{height}</dd></div>
        <div><dt>טקסט חלופי</dt><dd>{alt}</dd></div>
      </dl>
    </div>
  );
}

// Schematic of the two Padel Crew mechanisms. A diagram, not a screenshot, and captioned as such.
export function PadelDiagram() {
  return (
    <div
      className="case-diagram"
      role="img"
      aria-label="תרשים: שחקן קבוע יורד מהמשחק, והראשון ברשימת ההמתנה נכנס במקומו אוטומטית. במשחק עצמו אומרים את הנקודה, והתוצאה מתעדכנת ומוקראת."
    >
      <div className="case-diagram__panel" aria-hidden="true">
        <strong>משחק קבוע</strong>
        <ul>
          <li><i />שחקן קבוע</li>
          <li><i />שחקן קבוע</li>
          <li><i />שחקן קבוע</li>
          <li className="is-out"><i />שחקן קבוע <em>ירד</em></li>
          <li className="is-in"><i />ראשון בהמתנה <em>נכנס אוטומטית</em></li>
        </ul>
      </div>
      <div className="case-diagram__panel case-diagram__panel--voice" aria-hidden="true">
        <strong>ספירה בקול</strong>
        <div className="case-diagram__wave">{[10, 22, 34, 18, 40, 26, 14, 30, 20, 9].map((height, index) => <span key={index} style={{ height }} />)}</div>
        <ol>
          <li>אומרים את הנקודה</li>
          <li>התוצאה מתעדכנת</li>
          <li>התוצאה מוקראת</li>
        </ol>
      </div>
    </div>
  );
}
