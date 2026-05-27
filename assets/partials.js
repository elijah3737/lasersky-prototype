/* Laser Sky v3 — site partials (nav/footer/mobile-bar)
 * Renders shared chrome into placeholders so every page stays in sync.
 * Depth is read from <body data-depth="0|1">; default 0.
 */

(() => {
  'use strict';

  const PHONE_HREF = 'tel:+78124889215';
  const PHONE_TEXT = '+7 812 488-92-15';
  const TELEGRAM = 'https://t.me/lasersky';
  const EMAIL = 'zakaz@laser-sky.ru';

  const body = document.body;
  const depth = parseInt(body.dataset.depth, 10) || 0;
  const page = body.dataset.page || '';
  const prefix = depth === 0 ? '' : '../'.repeat(depth);

  const url = (path) => prefix + path;

  // Products visible in nav (8). Sirota files door-numbers/figures/panels — НЕ показываем.
  const PRODUCTS = [
    { slug: 'badges',    name: 'Бейджи',      desc: 'Именные, корпоративные, на мероприятия' },
    { slug: 'signs',     name: 'Таблички',    desc: 'Офисные, дверные, информационные' },
    { slug: 'shields',   name: 'Шильды',      desc: 'Металлические шильдики для оборудования' },
    { slug: 'tokens',    name: 'Номерки',     desc: 'Гардеробные, ключницы, инвентарные' },
    { slug: 'awards',    name: 'Награды',     desc: 'Статуэтки, медали, кубки с гравировкой' },
    { slug: 'qr',        name: 'QR-таблички', desc: 'Меню, оплата, отзывы на гравированной табличке' },
    { slug: 'souvenirs', name: 'Сувениры',    desc: 'Корпоративные подарки с логотипом' },
    { slug: 'custom',    name: 'По макету',   desc: 'Любое изделие по вашему дизайну' },
  ];

  const SERVICES = [
    { slug: 'engraving',    name: 'Лазерная гравировка', desc: 'Металл, дерево, стекло, кожа, камень, пластик' },
    { slug: 'cutting',      name: 'Лазерная резка',      desc: 'Акрил, дерево, металл, пластик' },
    { slug: 'uv-print',     name: 'УФ-печать',           desc: 'Плоская и цилиндрическая печать' },
    { slug: 'sublimation',  name: 'Сублимация',          desc: 'Текстиль, кружки, сувениры' },
    { slug: 'metal-print',  name: 'Печать по металлу',   desc: 'Шильды и промышленная маркировка' },
    { slug: '3d-engraving', name: '3D-гравировка',       desc: 'В стекле, хрустале и акриле' },
  ];

  const TOP_LINKS = [
    { key: 'equipment', label: 'Оборудование', href: url('equipment.html') },
    { key: 'portfolio', label: 'Портфолио',    href: url('portfolio.html') },
    { key: 'business',  label: 'Для бизнеса',  href: url('business.html') },
    { key: 'blog',      label: 'Блог',         href: url('blog.html') },
    { key: 'prices',    label: 'Прайс',        href: url('prices.html') },
    { key: 'contacts',  label: 'Контакты',     href: url('contacts.html') },
  ];

  const productItems = PRODUCTS.map(p =>
    `<a class="nav-dropdown__item" href="${url('product/' + p.slug + '.html')}" role="menuitem">
       <span class="nav-dropdown__name">${p.name}</span>
       <span class="nav-dropdown__desc">${p.desc}</span>
     </a>`
  ).join('');

  const serviceItems = SERVICES.map(s =>
    `<a class="nav-dropdown__item" href="${url('service/' + s.slug + '.html')}" role="menuitem">
       <span class="nav-dropdown__name">${s.name}</span>
       <span class="nav-dropdown__desc">${s.desc}</span>
     </a>`
  ).join('');

  const topLinks = TOP_LINKS.map(l =>
    `<a href="${l.href}"${page === l.key ? ' class="is-active" aria-current="page"' : ''}>${l.label}</a>`
  ).join('');

  const mobileProducts = PRODUCTS.map(p =>
    `<a href="${url('product/' + p.slug + '.html')}">${p.name}</a>`
  ).join('');

  const mobileServices = SERVICES.map(s =>
    `<a href="${url('service/' + s.slug + '.html')}">${s.name}</a>`
  ).join('');

  const mobileTopLinks = TOP_LINKS.map(l =>
    `<a class="mobile-menu__link" href="${l.href}">${l.label}</a>`
  ).join('');

  const navHTML = `
<header class="pill-nav">
  <div class="pill-nav__inner container">
    <a class="pill-nav__logo" href="${url('index.html')}">Laser Sky</a>
    <nav class="pill-nav__menu" aria-label="Основная навигация">
      <div class="nav-item">
        <button class="nav-item__trigger" id="nav-trigger-products" aria-haspopup="menu" aria-expanded="false">
          Изделия <em class="nav-item__arrow" aria-hidden="true">↓</em>
        </button>
        <div class="nav-dropdown" role="menu" aria-labelledby="nav-trigger-products">
          ${productItems}
        </div>
      </div>
      <div class="nav-item">
        <button class="nav-item__trigger" id="nav-trigger-services" aria-haspopup="menu" aria-expanded="false">
          Услуги <em class="nav-item__arrow" aria-hidden="true">↓</em>
        </button>
        <div class="nav-dropdown" role="menu" aria-labelledby="nav-trigger-services">
          ${serviceItems}
        </div>
      </div>
      ${topLinks}
    </nav>
    <button class="burger" aria-expanded="false" aria-label="Открыть меню" aria-controls="mobile-menu">
      <span class="burger__line"></span>
      <span class="burger__line"></span>
      <span class="burger__line"></span>
    </button>
    <a class="pill-nav__phone" href="${PHONE_HREF}">${PHONE_TEXT}</a>
    <a class="btn btn--primary btn--sm" href="${url('raschet.html')}">Рассчитать <span class="arrow">→</span></a>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">
  <button class="mobile-accordion__trigger" aria-expanded="false" aria-controls="mm-products">
    Изделия <em class="mobile-accordion__icon" aria-hidden="true">↓</em>
  </button>
  <div class="mobile-accordion__panel" id="mm-products">
    <div class="mobile-accordion__sub">${mobileProducts}</div>
  </div>
  <button class="mobile-accordion__trigger" aria-expanded="false" aria-controls="mm-services">
    Услуги <em class="mobile-accordion__icon" aria-hidden="true">↓</em>
  </button>
  <div class="mobile-accordion__panel" id="mm-services">
    <div class="mobile-accordion__sub">${mobileServices}</div>
  </div>
  ${mobileTopLinks}
  <div class="mobile-menu__cta">
    <a class="pill-nav__phone-link mobile-menu__phone-link" href="${PHONE_HREF}">${PHONE_TEXT}</a>
    <a class="btn btn--primary" href="${url('raschet.html')}">Рассчитать <span class="arrow">→</span></a>
  </div>
</div>`;

  const footerHTML = `
<footer class="ft-statement">
  <div class="container">
    <p class="ft-statement__motto">
      Производим брендированные изделия и маркировку для бизнеса в Санкт-Петербурге — <em>с 2014 года.</em>
    </p>
    <div class="ft-statement__cols">
      <div class="ft-statement__col">
        <div class="ft-statement__brand">Laser Sky</div>
        <p class="ft-statement__about">Лазерная гравировка, резка, УФ-печать, сублимация, печать по металлу и 3D-гравировка на собственном производстве.</p>
      </div>
      <div class="ft-statement__col">
        <h4>Изделия</h4>
        <ul>
          <li><a href="${url('product/badges.html')}">Бейджи</a></li>
          <li><a href="${url('product/signs.html')}">Таблички</a></li>
          <li><a href="${url('product/shields.html')}">Шильды</a></li>
          <li><a href="${url('product/awards.html')}">Награды</a></li>
          <li><a href="${url('catalog.html')}">Весь каталог</a></li>
        </ul>
      </div>
      <div class="ft-statement__col">
        <h4>Услуги</h4>
        <ul>
          <li><a href="${url('service/engraving.html')}">Гравировка</a></li>
          <li><a href="${url('service/cutting.html')}">Резка</a></li>
          <li><a href="${url('service/uv-print.html')}">УФ-печать</a></li>
          <li><a href="${url('service/sublimation.html')}">Сублимация</a></li>
          <li><a href="${url('services.html')}">Все услуги</a></li>
        </ul>
      </div>
      <div class="ft-statement__col">
        <h4>Контакты</h4>
        <ul>
          <li><a href="${PHONE_HREF}">${PHONE_TEXT}</a></li>
          <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
          <li>СПб, ул. Седова, 13</li>
          <li>Пн–Пт · 10:00–19:00</li>
          <li><a href="${url('privacy.html')}">Политика конфиденциальности</a></li>
        </ul>
      </div>
    </div>
    <div class="ft-statement__bottom">
      <span>© 2014–2026 Laser Sky · ИП Бресс А. А.</span>
      <span>12 лет на производстве</span>
    </div>
  </div>
</footer>`;

  const mobileBarHTML = `
<nav class="mobile-bar" aria-label="Быстрые действия">
  <a class="mobile-bar__item" href="${PHONE_HREF}">Позвонить</a>
  <a class="mobile-bar__item" href="${TELEGRAM}" rel="noopener">Telegram</a>
  <a class="mobile-bar__item mobile-bar__item--cta" href="${url('raschet.html')}">Рассчитать <span class="arrow">→</span></a>
</nav>`;

  const navHost = document.getElementById('site-header');
  const footerHost = document.getElementById('site-footer');
  const barHost = document.getElementById('site-mobilebar');

  if (navHost) navHost.outerHTML = navHTML;
  if (footerHost) footerHost.outerHTML = footerHTML;
  if (barHost) barHost.outerHTML = mobileBarHTML;
})();
