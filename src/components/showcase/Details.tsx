import {
  ArrowRight,
  FileSpreadsheet,
  FileText,
  FolderInput,
  KeyRound,
  MessageCircle,
  ShieldCheck,
  UsersRound,
  WifiOff,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_WHATSAPP_URL,
  Brand,
} from "./Intro";
import { useI18n } from "../../i18n";

const softwareLogos = [
  { name: "Micromine", src: "/logos/micromine-icon.jpg" },
  { name: "Leapfrog Geo", src: "/logos/seequent-icon.svg" },
  { name: "Datamine", src: "/logos/datamine-icon.png" },
  { name: "Surpac", src: "/logos/3ds-logo.svg" },
  { name: "QGIS", src: "/logos/qgis.svg" },
  { name: "ArcGIS Pro", src: "/logos/arcgis-pro.png" },
  { name: "AutoCAD", src: "/logos/autocad-icon.svg" },
  { name: "Excel", src: "/logos/excel2.svg" },
];

export function Modules() {
  const { t } = useI18n();
  return (
    <section className="modules wrap" id="modules" aria-labelledby="modules-title">
      <div className="section-head">
        <p className="eyebrow">{t.coverage.eyebrow}</p>
        <h2 id="modules-title">
          {t.coverage.titleLine1} {t.coverage.titleLine2}
        </h2>
        <p className="lead">
          {t.coverage.subtitleLine1} {t.coverage.subtitleLine2}
        </p>
      </div>
      <ol className="module-table">
        {t.coverage.capabilities.map(([n, title, text]) => (
          <li key={n}>
            <span className="mono module-n">{n}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Output() {
  const { t } = useI18n();
  return (
    <section className="output-section" id="output">
      <div className="wrap output-grid">
        <div className="output-copy">
          <p className="eyebrow">{t.output.eyebrow}</p>
          <h2>
            {t.output.titleLine1} {t.output.titleLine2}
          </h2>
          <p className="lead">{t.output.description}</p>
          <div className="output-input">
            <FolderInput size={20} aria-hidden="true" />
            <div>
              <b>{t.output.inputTitle}</b>
              <p>{t.output.inputText}</p>
            </div>
          </div>
        </div>
        <div className="deliverables">
          <article className="deliverable">
            <FileText size={22} aria-hidden="true" />
            <div>
              <span className="tiny-label">{t.output.deliv1Label}</span>
              <h3>{t.output.deliv1Title}</h3>
              <p>{t.output.deliv1Text}</p>
            </div>
          </article>
          <article className="deliverable">
            <FileSpreadsheet size={22} aria-hidden="true" />
            <div>
              <span className="tiny-label">{t.output.deliv2Label}</span>
              <h3>{t.output.deliv2Title}</h3>
              <p>{t.output.deliv2Text}</p>
              <ul className="format-tags">
                <li>COLLAR</li>
                <li>SURVEY</li>
                <li>LITHOLOGY</li>
                <li>ASSAY</li>
                <li>CSV</li>
                <li>XLSX</li>
              </ul>
              <div
                className="software-logos"
                aria-label={t.output.softwareAria}
              >
                {softwareLogos.map((sw) => (
                  <span className="software-chip" key={sw.name}>
                    <img
                      src={sw.src}
                      alt=""
                      width="20"
                      height="20"
                      loading="lazy"
                    />
                    {sw.name}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function FieldAndTeam() {
  const { t } = useI18n();
  return (
    <section className="team-section" id="team">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">{t.team.eyebrow}</p>
          <h2>
            {t.team.titleLine1} {t.team.titleAccent}
          </h2>
        </div>
        <div className="team-grid">
          <article className="team-card">
            <WifiOff size={22} aria-hidden="true" />
            <p className="tiny-label">{t.team.fieldBadge}</p>
            <h3>
              {t.team.fieldTitleLine1} {t.team.fieldTitleLine2}
            </h3>
            <ol className="sync-list">
              <li>{t.team.sync1}</li>
              <li>{t.team.sync2}</li>
              <li>{t.team.sync3}</li>
            </ol>
            <p>{t.team.fieldFoot}</p>
          </article>
          <article className="team-card">
            <UsersRound size={22} aria-hidden="true" />
            <p className="tiny-label">{t.team.note1Title}</p>
            <h3>{t.team.note1Title}</h3>
            <p>{t.team.note1Text}</p>
          </article>
          <article className="team-card team-card-security">
            <KeyRound size={22} aria-hidden="true" />
            <p className="tiny-label">{t.team.highlights[0]}</p>
            <h3>{t.team.note2Title}</h3>
            <p>{t.team.note2Text}</p>
            <ul className="security-highlights">
              {t.team.highlights.map((h) => (
                <li key={h}>
                  <ShieldCheck size={14} aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <p className="security-note">{t.team.securityNote}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const { t } = useI18n();
  return (
    <section className="faq-section wrap" id="faq">
      <div className="section-head">
        <p className="eyebrow">{t.faq.eyebrow}</p>
        <h2>{t.faq.title}</h2>
        <p className="lead">
          {t.faq.subtitleLine1} {t.faq.subtitleLine2}
        </p>
      </div>
      <div className="faq-list">
        {t.faq.questions.map(([q, a, guide], i) => (
          <details key={i}>
            <summary>
              <span className="mono">0{i + 1}</span>
              <h3>{q}</h3>
              <span className="faq-plus" aria-hidden="true" />
            </summary>
            <p>
              {a}
              {guide && (
                <>
                  {" "}
                  <a href={guide.href} hrefLang="ru">
                    {guide.label}
                  </a>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <>
      <section className="closing" id="contact">
        <div className="wrap closing-inner">
          <div>
            <p className="eyebrow">{t.footer.closingEyebrow}</p>
            <h2>
              {t.footer.closingTitleLine1} {t.footer.closingTitleLine2}
            </h2>
            <p className="lead">{t.footer.closingCaption}</p>
          </div>
          <div className="closing-links">
            <a
              className="button button-light"
              href={CONTACT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {t.footer.closingContactBtn}
            </a>
            <a className="button button-ghost" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL} <ArrowRight size={18} aria-hidden="true" />
            </a>
            <span className="mono closing-phone">{CONTACT_PHONE}</span>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap footer-inner">
          <a href="#" aria-label={t.footer.topAria}>
            <Brand light />
          </a>
          <span>{t.footer.tagline}</span>
          <div className="footer-contacts">
            <a
              href={CONTACT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Geocore.vista</span>
            <span>{t.footer.disclaimer}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
