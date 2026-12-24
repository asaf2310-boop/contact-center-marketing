import React from "react";
import { SITE } from "@/lib/site";
import InstagramLink from "@/components/InstagramLink";

const profiles = {
  linkedin: { href: SITE.linkedin, text: "LinkedIn", label: "AllInCenter בלינקדאין" },
  facebook: { href: SITE.facebook, text: "Facebook", label: "AllInCenter בפייסבוק" },
  youtube: { href: SITE.youtube, text: "YouTube", label: "ערוץ AllInCenter ב-YouTube" },
  founder: { href: SITE.founderLinkedin, text: "אסף אריאלי ב-LinkedIn" },
};

// Clicks are tracked as `social_click` by installLeadLinkTracking in src/lib/analytics.js.
export function ProfileLink({ profile, location, className, children }) {
  const { href, text, label } = profiles[profile];
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer me"
      aria-label={children ? undefined : label}
      data-analytics-event="social_click"
      data-analytics-location={location}
    >
      {children || text}
    </a>
  );
}

export default function SocialLinks({ location, className = "social-links", showFounder = false }) {
  return (
    <span className={className}>
      <ProfileLink profile="linkedin" location={location} />
      <ProfileLink profile="facebook" location={location} />
      <InstagramLink location={location} showIcon={false} aria-label="AllInCenter באינסטגרם" />
      <ProfileLink profile="youtube" location={location} />
      {showFounder ? <ProfileLink profile="founder" location={location} /> : null}
    </span>
  );
}
