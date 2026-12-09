import { useState } from "react";
import { ArrowRight, MessageCircle, Menu, X } from "lucide-react";
import { LANG_LABELS, useI18n } from "../../i18n";

export const CONTACT_PHONE = "+77064101339";
export const CONTACT_WHATSAPP_URL = "https://wa.me/message/J3WXITDCLBDZF1";
export const CONTACT_EMAIL = "geocorevista@gmail.com";
export const APP_URL = "https://www.geocore.app/";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-mark" aria-hidden="true">
        <img src="/logos/geocore-logo.svg" alt="" width="34" height="34" />
      </span>
      <span className="brand-name">
        GeoCore<b>.Vista</b>
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useI18n();
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a href="#" className="header-brand" aria-label={t.header.homeAria}>
          <Brand />
        </a>
        <nav
          className={open ? "nav nav-open" : "nav"}
          aria-label={t.header.navAria}
        >
          {t.header.nav.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <div
            className="lang-switcher"
            role="group"
            aria-label={t.header.langAria}
          >
            {LANG_LABELS.map((item) => (
              <button
                key={item.code}
                type="button"
                className={lang === item.code ? "active" : ""}
                aria-pressed={lang === item.code}
                title={item.name}
                onClick={() => setLang(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <a
            className="button button-primary button-sm"
            href={CONTACT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} aria-hidden="true" />
            {t.header.contactBtn}
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? t.header.menuClose : t.header.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Hero() {
  const { t } = useI18n();
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1>
            {t.hero.titleLine1}
            <br />
            {t.hero.titleLine2}
            <br />
            <em>{t.hero.titleAccent}</em>
          </h1>
          <p className="hero-description">{t.hero.description}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={CONTACT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {t.hero.contactCta}
            </a>
            <a className="button button-secondary" href={APP_URL}>
              {t.hero.openApp} <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-contact-line">
            <a
              href={CONTACT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONTACT_PHONE}
            </a>
            <span aria-hidden="true">/</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <figure className="hero-figure">
          <img
            src="/images/core-hero-real.jpg"
            alt={t.hero.coreAlt}
            fetchPriority="high"
            width="1200"
            height="896"
          />
          <figcaption className="mono">{t.hero.coreRule}</figcaption>
        </figure>
      </div>
      <div className="wrap">
        <ol className="hero-index">
          {t.hero.strip.map((label, i) => (
            <li key={label}>
              <span className="mono">0{i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Workflow() {
  const { t } = useI18n();
  return (
    <section className="workflow wrap" aria-labelledby="workflow-heading">
      <div className="section-head">
        <p className="eyebrow">{t.workflow.eyebrow}</p>
        <h2 id="workflow-heading">
          {t.workflow.titleLine1} {t.workflow.titleLine2}
        </h2>
        <p className="lead">{t.workflow.description}</p>
        <a
          className="text-link"
          href="/polevaya-geologicheskaya-dokumentatsiya"
          hrefLang="ru"
        >
          {t.workflow.fieldGuide} <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
      <ol className="workflow-steps">
        {t.workflow.steps.map(([n, title, text]) => (
          <li className="workflow-step" key={n}>
            <span className="mono step-number">{n}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
