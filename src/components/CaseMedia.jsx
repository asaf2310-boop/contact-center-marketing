import React, { useRef, useState } from "react";
import { ImagePlus, Play } from "lucide-react";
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

// The browser names its own play button in the browser's language, so the first play uses a Hebrew button.
// After that the browser's controls take over.
function CaseVideo({ file, poster, width, height, alt }) {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const start = () => {
    setStarted(true);
    videoRef.current?.play().catch(() => {});
    videoRef.current?.focus();
  };
  return (
    <div className="case-video">
      <video ref={videoRef} controls={started} tabIndex={started ? 0 : -1} playsInline preload="none" poster={poster ? `/assets/case-studies/${poster}` : undefined} width={width} height={height} aria-label={alt}>
        <source src={`/assets/case-studies/${file}`} type="video/mp4" />
      </video>
      {started ? null : (
        <button type="button" className="case-video__play" aria-label={`הפעלת סרטון: ${alt}`} onClick={start}>
          <span aria-hidden="true"><Play size={26} /></span>
        </button>
      )}
    </div>
  );
}

// Placeholder for media that still has to come from the client.
// Once the file exists in public/assets/case-studies, set `ready: true` on the item in src/data/caseStudies.js.
export function CaseMediaSlot({ file, width, height, alt, todo, ready = false, poster, transcript }) {
  if (ready) {
    return (
      <figure className="case-slot case-slot--ready">
        {file.endsWith(".mp4") ? (
          <CaseVideo file={file} poster={poster} width={width} height={height} alt={alt} />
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
