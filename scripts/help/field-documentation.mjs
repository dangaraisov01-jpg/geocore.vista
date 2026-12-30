export const fieldDocumentationPath = "/polevaya-geologicheskaya-dokumentatsiya";
export const fieldDocumentationTitle = "Программа для полевой геологической документации";
export const fieldDocumentationSummary = "GeoCore.Vista — геологоразведочная программа для журналов скважин, описания керна и опробования. Ведите полевые записи, стройте разрезы и готовьте акты.";

export const fieldDocumentationContent = `<main id="main">
  <section class="hero field-hero">
    <div class="hero-inner">
      <h1>Программа для полевой геологической документации</h1>
      <p>GeoCore.Vista помогает геологам и буровым мастерам вести документацию разведочного бурения. Паспорт скважины, описание керна, пробы и сменные сводки привязаны к проекту и глубине.</p>
      <div class="hero-actions">
        <a class="button primary" href="#demo">Посмотреть пример работы</a>
        <a class="button secondary" href="/help">Открыть руководство</a>
      </div>
    </div>
  </section>
  <div class="catalog">
    <section class="field-section" aria-labelledby="workflow">
      <h2 id="workflow">Что геолог делает в GeoCore.Vista</h2>
      <ol class="steps">
        <li><strong>Заводит скважину в проекте.</strong> Заполняет номер, координаты и отметку устья, проектную и фактическую глубину. Паспорт пригодится в карте, разрезе и актах. <a href="/help/sozdat-skvazhinu">Как создать скважину</a></li>
        <li><strong>Описывает керн по интервалам.</strong> Указывает глубины и основную породу, ведёт изменения, тектонику, прожилки и минерализацию. В рейсовом журнале фиксирует выход керна, SCR и RQD. <a href="/help/zhurnal">Как заполнить литологию</a></li>
        <li><strong>Ведёт рядовые и контрольные пробы.</strong> Сверяет номера и границы, отмечает стандарты CRM, холостые пробы и дубликаты. Пакет ALS можно выгрузить в Excel или PDF. <a href="/help/oprobyvanie">Как вести опробование и QA/QC</a></li>
        <li><strong>Передаёт результаты в офис.</strong> Строит разрез по профилю и формирует производственные акты. Данные журналов можно выгружать в таблицы для дальнейшей обработки. <a href="/help/razrez">Как скачать разрез</a></li>
      </ol>
    </section>
    <section id="demo" class="field-section" aria-labelledby="demo-heading">
      <h2 id="demo-heading">Пример работы на демонстрационном проекте</h2>
      <p>На профиле ПР-10 показаны четыре скважины глубиной 350–550 м. Программа использовала отметки устьев, траектории и литологические интервалы, чтобы построить разрез с масштабом и легендой.</p>
      <figure>
        <img src="/examples/section-ui.webp" width="2000" height="1250" alt="Разрез ПР-10 с четырьмя скважинами, литологическими колонками и условными обозначениями" loading="lazy" decoding="async">
        <figcaption>Разрез ПР-10 в GeoCore.Vista. Источник — встроенный демонстрационный проект.</figcaption>
      </figure>
      <ul class="field-links">
        <li><a href="/examples/geocore-section.svg">Открыть выгруженный геологический разрез (SVG)</a></li>
        <li><a href="/examples/geocore-demo-acts.pdf">Открыть пакет демонстрационных актов (PDF)</a></li>
      </ul>
    </section>
    <section class="field-section" aria-labelledby="offline">
      <h2 id="offline">Работа на участке без интернета</h2>
      <p>Первый вход выполните онлайн на устройстве, которое возьмёте в поле. Заранее откройте нужный проект и проверьте, что данные доступны без сети. Изменения сохраняются на устройстве. После восстановления связи проверьте очередь отправки и статус синхронизации.</p>
      <ul class="field-links">
        <li><a href="/help/offline">Как подготовить устройство к работе без интернета</a></li>
        <li><a href="/help/svodka">Как отправить сменную сводку бурового мастера</a></li>
      </ul>
    </section>
  </div>
</main>`;
