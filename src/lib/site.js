export const SITE = {
  name: "AllInCenter",
  url: "https://www.allincenter.co.il",
  phone: "0502677765",
  phoneDisplay: "050-267-7765",
  phoneIntl: "+972502677765",
  email: "info@allincenter.co.il",
  logo: "https://www.allincenter.co.il/assets/allincenter-logo-clear.png",
  language: "he-IL",
  areaServed: "Israel",
  instagram: "https://www.instagram.com/allincenter.co.il/",
  linkedin: "https://www.linkedin.com/company/allincenter",
  facebook: "https://www.facebook.com/people/Allincenter-Digital-Solutions/61592185584814/",
  youtube: "https://www.youtube.com/@AllInCenter",
  founderLinkedin: "https://www.linkedin.com/in/asaf-ariely-85b557a7",
  instagramHandle: "@allincenter.co.il",
};

export function getWhatsAppHref(message = "היי, אשמח לדעת עוד על המערכת לניהול העסק") {
  const digits = SITE.phoneIntl.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}
