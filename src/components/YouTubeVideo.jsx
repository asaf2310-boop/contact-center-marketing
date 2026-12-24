import React, { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { trackAnalyticsEvent } from "@/lib/analytics";

// Portrait YouTube player. Nothing is loaded from YouTube until the visitor presses play.
export default function YouTubeVideo({ video, location }) {
  const [started, setStarted] = useState(false);
  const frameRef = useRef(null);
  useEffect(() => { if (started) frameRef.current?.focus(); }, [started]);
  const start = () => {
    setStarted(true);
    trackAnalyticsEvent("video_play", { location, video_title: video.title });
  };
  return (
    <div className="yt-frame">
      {started ? (
        <iframe
          ref={frameRef}
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0&hl=he`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <>
          <img src={video.poster} alt={video.posterAlt} width="720" height="1280" loading="lazy" decoding="async" />
          <button type="button" className="case-video__play" aria-label={`הפעלת סרטון: ${video.title}`} onClick={start}>
            <span aria-hidden="true"><Play size={26} /></span>
          </button>
        </>
      )}
    </div>
  );
}

export function OptilensInterview({ video, location, label, title, text, link, showTranscript = false }) {
  const id = `${location}-video-title`;
  return (
    <section className="stock-section stock-section--rule yt-section" id="video" aria-labelledby={id}>
      <YouTubeVideo video={video} location={location} />
      <div className="yt-section__copy">
        <span className="editorial-index">{label}</span>
        <h2 id={id}>{title}</h2>
        <p>{text}</p>
        <p className="yt-section__note">טליה, המראיינת בסרטון, היא דמות AI. הראיון עם יניב אמיתי.</p>
        <p className="yt-section__links">
          {link ? <a href={link[0]}>{link[1]}</a> : null}
          <a href={video.url} target="_blank" rel="noopener" data-analytics-event="youtube_click" data-analytics-location={location}>לצפייה ב-YouTube</a>
        </p>
      </div>
      {showTranscript && video.transcript.length ? (
        <div className="yt-section__transcript">
          <h3>תמליל הסרטון</h3>
          <p className="yt-section__note">טליה היא דמות AI. הראיון עם יניב אמיתי.</p>
          {video.transcript.map(([speaker, line]) => <p key={line}><strong>{speaker}:</strong> {line}</p>)}
        </div>
      ) : null}
    </section>
  );
}
