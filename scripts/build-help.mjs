import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { groups, guides } from "./help/guides.mjs";
import {
  fieldDocumentationContent,
  fieldDocumentationPath,
  fieldDocumentationSummary,
  fieldDocumentationTitle,
} from "./help/field-documentation.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, "..", "dist");
const helpOutput = join(output, "help");
const origin = "https://www.geocorekz.site";
const appUrl = "https://www.geocore.app/";
const helpPath = "/help";
const helpUrl = `${origin}${helpPath}`;
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);
const plain = (text) => escape(text).replace(/«([^»]+)»/g, "<strong>«$1»</strong>");
const guidePath = (guide) => `${helpPath}/${guide.id}`;
const urlFor = (guide) => `${origin}${guidePath(guide)}`;
const textFile = "geocore-vista-guide.txt";
const textPath = `${helpPath}/${textFile}`;
const version = "2.6.8";
const reviewDate = "28 ноября 2026";
const product = "GeoCore.Vista";
const intro = "GeoCore.Vista — геологический журнал скважин, ГИС и разрезы. Здесь собраны пошаговые инструкции для геологов и буровых мастеров.";
const aiPrompt = `Ответь на мой вопрос по справке ${product} ${origin}/llms.txt. Укажи точные названия кнопок и дай ссылку на инструкцию. Мой вопрос — [впишите вопрос].`;

mkdirSync(join(helpOutput, "assets"), { recursive: true });
copyFileSync(join(root, "help", "style.css"), join(helpOutput, "assets", "style.css"));

function nav(active) {
  return `<nav class="guide-nav" aria-label="Разделы справки">${groups.map((group) => `
    <div class="nav-group">
      <h2>${escape(group.title)}</h2>
      <ul>${guides.filter((guide) => guide.group === group.id).map((guide) => `
        <li><a href="${guidePath(guide)}"${active === guide.id ? ' aria-current="page"' : ""}>${escape(guide.label)}</a></li>`).join("")}
      </ul>
    </div>`).join("")}</nav>`;
}

function page({ title, summary, url, content, home = false, titleSuffix = `Справка ${product}` }) {
  const pageTitle = `${title} · ${titleSuffix}`;
  const data = {
    "@context": "https://schema.org",
    "@type": home ? "CollectionPage" : "TechArticle",
    "@id": url,
    name: title,
    description: summary,
    inLanguage: "ru",
    url,
    about: { "@id": `${origin}/#software` },
    isPartOf: { "@id": home ? `${origin}/#website` : helpUrl },
    ...(home ? {} : { headline: title, dateModified: "2026-11-28" }),
  };
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#12362e">
  <title>${escape(pageTitle)}</title>
  <meta name="description" content="${escape(summary)}">
  <link rel="canonical" href="${escape(url)}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="${helpPath}/assets/style.css">
  <meta property="og:title" content="${escape(pageTitle)}">
  <meta property="og:description" content="${escape(summary)}">
  <meta property="og:url" content="${escape(url)}">
  <meta property="og:locale" content="ru_RU">
  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</head>
<body>
  <a class="skip" href="#main">К содержимому</a>
  <header class="top">
    <div class="top-inner">
      <a href="${helpPath}" class="brand" aria-label="${product} — главная справки">
        <span class="brand-mark" aria-hidden="true"></span><span>${product} <span class="brand-sub">Справка</span></span>
      </a>
      <a class="top-link" href="${helpPath}#for-ai">Справка для ИИ</a>
    </div>
  </header>
  ${content}
  <footer class="footer">
    <div class="footer-inner">
      <span>${product} · Руководство пользователя</span>
      <div><a href="${appUrl}">Войти в приложение</a><a href="/">Сайт GeoCore.Vista</a><a href="/llms.txt">llms.txt</a><a href="${textPath}" download>Скачать текст</a></div>
    </div>
  </footer>
</body>
</html>
`;
}

const cards = groups.map((group) => `<section class="topic-group" aria-labelledby="${group.id}">
  <h2 id="${group.id}">${escape(group.title)}</h2>
  <ul class="cards">${guides.filter((guide) => guide.group === group.id).map((guide) => `
    <li><a class="card" href="${guidePath(guide)}"><h3>${escape(guide.label)}</h3><p>${escape(guide.summary)}</p></a></li>`).join("")}
  </ul>
</section>`).join("");

const home = `<main id="main">
  <section class="hero">
    <div class="hero-inner">
      <h1>Как работать<br>в GeoCore.Vista</h1>
      <p>${intro}</p>
      <div class="hero-actions">
        <a class="button primary" href="#start">К инструкциям</a>
        <a class="button secondary" href="${textPath}" download>Скачать справку</a>
      </div>
    </div>
  </section>
  <div class="catalog">
    ${cards}
    <section id="for-ai" class="ai">
      <h2>Как задать вопрос ИИ</h2>
      <p>Передайте ИИ ссылку на справку и добавьте свой вопрос. Если у модели нет веб-доступа, приложите текстовый файл или вставьте нужный раздел в чат.</p>
      <blockquote>${escape(aiPrompt)}</blockquote>
      <div class="ai-links"><a href="/llms.txt">Оглавление для ИИ</a><a href="${textPath}" download>Скачать весь текст</a></div>
    </section>
  </div>
</main>`;

writeFileSync(join(output, "help.html"), page({ title: "Руководство пользователя GeoCore.Vista", summary: intro, url: helpUrl, content: home, home: true }));
const fieldDocumentationUrl = `${origin}${fieldDocumentationPath}`;
writeFileSync(join(output, `${fieldDocumentationPath.slice(1)}.html`), page({
  title: fieldDocumentationTitle,
  summary: fieldDocumentationSummary,
  url: fieldDocumentationUrl,
  content: fieldDocumentationContent,
  home: true,
  titleSuffix: product,
}));

function article(guide, previous, next) {
  const related = guides.find((entry) => entry.id === guide.related);
  const body = guide.sections.map(([heading, steps], i) => `<section id="step-${i + 1}">
    <h2>${escape(heading)}</h2>
    <ol class="steps">${steps.map((step) => `<li>${plain(step)}</li>`).join("")}</ol>
  </section>`).join("");
  const figure = guide.figure ? `<figure>
    <a href="/examples/${guide.figure.file}">
      <img src="/examples/${guide.figure.file}" alt="${escape(guide.figure.alt)}" loading="lazy" decoding="async">
    </a>
    <figcaption>${escape(guide.figure.caption)}</figcaption>
  </figure>` : "";
  return `<div class="reading">
    <aside class="sidebar">
      <details><summary>Все инструкции</summary>${nav(guide.id)}</details>
      <div class="desktop-nav">${nav(guide.id)}</div>
    </aside>
    <main id="main" class="reading-main">
      <nav class="crumb" aria-label="Путь к странице"><a href="${helpPath}">Справка</a><span aria-hidden="true">/</span><span>${escape(groups.find((group) => group.id === guide.group).title)}</span></nav>
      <article>
        <h1>${escape(guide.title)}</h1>
        <p class="lead">${escape(guide.summary)}</p>
        ${related ? `<p class="note"><a href="${guidePath(related)}">${escape(related.title)}</a></p>` : ""}
        ${body}
        ${guide.note ? `<p class="note">${plain(guide.note)}</p>` : ""}
        ${figure}
        <p class="review-date">Проверено по исходникам версии ${version} · ${reviewDate}</p>
      </article>
      <nav class="page-nav" aria-label="Соседние инструкции">
        ${previous ? `<a href="${guidePath(previous)}"><span>Предыдущая</span>${escape(previous.label)}</a>` : "<span></span>"}
        ${next ? `<a href="${guidePath(next)}"><span>Следующая</span>${escape(next.label)}</a>` : ""}
      </nav>
    </main>
  </div>`;
}

for (const [index, guide] of guides.entries()) {
  const content = article(guide, guides[index - 1], guides[index + 1]);
  writeFileSync(join(helpOutput, `${guide.id}.html`), page({
    title: guide.title, summary: guide.summary, url: urlFor(guide), content,
  }));
}

const llms = `# Справка GeoCore.Vista

> GeoCore.Vista — геологический журнал скважин, ГИС и разрезы. Справка по геологической документации, керну, опробованию QA/QC и отчётности.

Названия в поиске — GeoCore.Vista, GeoCore Vista, Geocore,vista.
Рабочее приложение — ${appUrl}. Публичный сайт — ${origin}/. Руководство для пользователей — ${helpUrl}.

Инструкции описывают русский интерфейс. Доступность действий зависит от роли пользователя и состояния данных. Проверено по исходникам версии ${version}, ${reviewDate}.

## Обзор продукта

- [${fieldDocumentationTitle}](${fieldDocumentationUrl}): рабочий процесс, офлайн-режим и примеры выгрузок.

## Инструкции

${guides.map((guide) => `- [${guide.title}](${urlFor(guide)}): ${guide.summary}`).join("\n")}

## Текстовая версия

- [Полный текст справки](${origin}${textPath}): те же шаги в одном файле UTF-8.
`;
writeFileSync(join(output, "llms.txt"), llms);

const fullText = `# Справка ${product}

${intro}
Версия по исходникам ${version}. Проверено ${reviewDate}.
Рабочее приложение — ${appUrl}
Публичный сайт — ${origin}/
Сайт справки — ${helpUrl}
Язык интерфейса в примерах — русский. Доступность действий зависит от роли и состояния данных.

${guides.map((guide) => `## ${guide.title}

${guide.summary}
Источник — ${urlFor(guide)}

${guide.sections.map(([heading, steps]) => `### ${heading}

${steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}`).join("\n\n")}${guide.note ? `\n\n${guide.note}` : ""}`).join("\n\n")}\n`;
writeFileSync(join(helpOutput, textFile), fullText);
writeFileSync(join(output, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
writeFileSync(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[`${origin}/`, fieldDocumentationUrl, helpUrl, ...guides.map(urlFor)].map((url) => `  <url><loc>${escape(url)}</loc><lastmod>2026-11-28</lastmod></url>`).join("\n")}
</urlset>\n`);
console.log(`Built ${guides.length} guides, home, crawler files and a full-text guide.`);
