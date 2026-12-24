import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";

const links = [
  [/^\/$/, "/", "דף הבית"],
  [/^\/about(?:\/|$)/, "/about", "מי אנחנו"],
  [/^\/systems(?:\/|$)/, "/systems", "מערכות"],
  [/^\/(?:services|ai|google-ai-visibility)(?:\/|$)/, "/services", "שירותים"],
  [/^\/case-studies(?:\/|$)/, "/case-studies", "מקרי לקוח"],
  [/^\/guides(?:\/|$)/, "/guides", "מרכז הידע"],
];

function NavLinks({ pathname, onNavigate }) {
  return links.map(([pattern, href, label]) => (
    <a key={href} href={href} aria-current={pattern.test(pathname) ? "page" : undefined} onClick={onNavigate}>
      {label}
    </a>
  ));
}

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    // A press or keyboard focus anywhere outside the header closes the menu.
    const onOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="nav nav--scrolled site-header" ref={headerRef}>
      <div className="nav__inner">
        <a className="nav__brand" href="/" aria-label="AllInCenter - דף הבית">
          <img src="/assets/allincenter-logo-clear.png" alt="AllInCenter" />
        </a>
        <nav className="nav__links" aria-label="ניווט ראשי">
          <NavLinks pathname={pathname} />
        </nav>
        <a className="btn btn--primary btn--sm" href="/#contact">
          לבקשת הדגמה <ArrowLeft size={16} />
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="site-menu__toggle"
          aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>
      <nav className="site-menu" id="site-menu" aria-label="תפריט ראשי" hidden={!open}>
        <NavLinks pathname={pathname} onNavigate={close} />
        <a href="/#contact" onClick={close}>יצירת קשר</a>
      </nav>
    </header>
  );
}
