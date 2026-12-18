"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LangSwitch, useT } from "./i18n";

export function Logo() {
  return (
    <span className="logo">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <rect x="1" y="1" width="18" height="18" rx="5.5" fill="currentColor" />
        <path d="M6.5 6h7M6.5 10h5M6.5 14h7" stroke="var(--bg)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      Eltera
    </span>
  );
}

export function Header() {
  const { t } = useT();
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <header className={scrolled || open ? "header is-scrolled" : "header"}>
        <div className="header__inner">
          <Link href="/" aria-label="Eltera home" className="header__logo">
            <Logo />
          </Link>
          <nav className="header__nav" aria-label="Main">
            {t.nav.links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header__end">
            <LangSwitch />
            <Link className="pill pill--light pill--sm" href="/contact">
              {t.nav.cta}
            </Link>
            <button
              type="button"
              className={open ? "burger is-open" : "burger"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen(!open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" className={open ? "mmenu is-open" : "mmenu"} aria-hidden={!open}>
        <nav aria-label={t.nav.menu}>
          {[{ href: "/", label: "Home" }, ...t.nav.links].map((l, i) => (
            <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1} style={{ "--i": i } as React.CSSProperties}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mmenu__foot">
          <LangSwitch />
          <Link className="pill pill--light" href="/contact" tabIndex={open ? 0 : -1}>
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </>
  );
}

export function Footer() {
  const { t } = useT();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>{t.footer.line}</p>
        </div>
        {t.footer.cols.map((c) => (
          <div key={c.title} className="footer__col">
            <p className="footer__title">{c.title}</p>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  {l.href.startsWith("http") ? (
                    <a href={l.href} rel="noopener">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__base">
        <p>{t.footer.legal}</p>
        <p>{t.footer.products}</p>
      </div>
    </footer>
  );
}
