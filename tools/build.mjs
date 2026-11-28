#!/usr/bin/env node
// Planova site generator. Plain Node ESM, zero dependencies, idempotent.
//
//   node tools/build.mjs
//
// 1. Reads tools/content/solutions.mjs (single source of truth for solutions and comparison).
// 2. Rewrites the content between `<!-- build:NAME -->` ... `<!-- /build:NAME -->` marker pairs in index.html.
// 3. Writes soluciones/<slug>.html, reusing the chrome (announcement bar, header, icon sprite, footer,
//    floating WhatsApp button) extracted from index.html between `<!-- build:shared:NAME -->` markers.
// 4. Writes sitemap.xml.
//
// Never hand-edit the generated blocks or soluciones/*.html: edit the content file and rebuild.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pricing, maintenanceIncludes, guarantee, solutions, comparison, rubros } from './content/solutions.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Public site URL (GitHub Pages). Used for canonical, og:url, og:image and the sitemap.
const BASE_URL = 'https://ignacioodorico.github.io/planova-sistemas/';

/* ------------------------------------------------------------------ helpers */

const esc = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const icon = (name, cls = '') =>
  `<svg class="icon${name === 'whatsapp' ? ' icon-fill' : ''}${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#i-${esc(name)}"></use></svg>`;

const readText = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
const writeText = (file, text) => {
  const full = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, text.endsWith('\n') ? text : text + '\n');
};

const waMessage = (text) => esc(text);

/* ------------------------------------------------------------------ mockups */
// Each mockup is written once and reused on the home page and on its solution page.

const MOCK_DESC = {
  pedidos: 'Vista de ejemplo: app de pedidos en un celular con tres productos y un tablero con pedidos nuevos, en preparación y listos.',
  turnos: 'Vista de ejemplo: agenda semanal con turnos reservados y un mensaje de recordatorio por WhatsApp.',
  bot: 'Vista de ejemplo: conversación de WhatsApp donde el asistente responde el horario y los envíos y pasa el link de la carta.',
  tienda: 'Vista de ejemplo: tienda online con cuatro productos, un artículo sin stock, el carrito y el botón para pagar con Mercado Pago.',
  web: 'Vista de ejemplo: página web de un negocio con botón de WhatsApp, horarios y ubicación, y cómo se vería en un resultado de búsqueda.',
  medida: 'Vista de ejemplo: tabla de productos con barras de stock, una alerta de stock bajo y el resumen de caja del día.',
};

const MOCKS = {
  pedidos: (p = '') => `<div class="mock-pair" aria-hidden="true">
  <div class="phone">
    <div class="phone-notch"></div>
    <div class="app-head"><strong>Tu comercio</strong><span class="open-chip"><i></i>Abierto</span></div>
    <div class="app-cats"><span class="on">Minutas</span><span>Pollos</span><span>Empanadas</span><span>Bebidas</span></div>
    <ul class="app-items">
      <li><span class="thumb t1"><img src="${p}assets/img/ilus/pedidos-milanesa.webp" alt="" width="160" height="160" loading="lazy" decoding="async"></span><div><b>Milanesa napolitana con fritas</b><small class="tnum">$ 9.800</small></div><i class="add">${icon('plus')}</i></li>
      <li><span class="thumb t2"><img src="${p}assets/img/ilus/pedidos-empanadas.webp" alt="" width="160" height="160" loading="lazy" decoding="async"></span><div><b>Empanadas (docena)</b><small class="tnum">$ 14.400</small></div><i class="add">${icon('plus')}</i></li>
      <li><span class="thumb t3"><img src="${p}assets/img/ilus/pedidos-pollo.webp" alt="" width="160" height="160" loading="lazy" decoding="async"></span><div><b>Pollo al spiedo</b><small class="tnum">$ 12.500</small></div><i class="add">${icon('plus')}</i></li>
    </ul>
    <div class="app-cart"><span>Ver pedido (3)</span><b class="tnum">$ 36.700</b></div>
  </div>
  <div class="kanban">
    <div class="kcol"><h4>Nuevos <em>2</em></h4><div class="kcard"><b class="tnum">#1044 · $ 11.200</b><small>Retiro en local</small></div><div class="kcard"><b class="tnum">#1045 · $ 7.900</b><small>Envío · Zona 2</small></div></div>
    <div class="kcol"><h4>En preparación <em>1</em></h4><div class="kcard prep"><b class="tnum">#1043 · $ 18.400</b><small>Pagado · MP</small></div></div>
    <div class="kcol"><h4>Listos <em>1</em></h4><div class="kcard done"><b class="tnum">#1042 · $ 14.600</b><small>Sale en 5 min</small></div></div>
  </div>
</div>`,

  turnos: () => `<div class="mock-pair mock-pair-col" aria-hidden="true">
  <div class="agenda">
    <div class="ag-day" style="grid-column:2">Lun</div><div class="ag-day" style="grid-column:3">Mar</div><div class="ag-day" style="grid-column:4">Mié</div><div class="ag-day" style="grid-column:5">Jue</div><div class="ag-day" style="grid-column:6">Vie</div>
    <span class="ag-time" style="grid-row:2/4">9:00</span><span class="ag-time" style="grid-row:4/6">10:00</span><span class="ag-time" style="grid-row:6/8">11:00</span><span class="ag-time" style="grid-row:8/10">12:00</span><span class="ag-time" style="grid-row:10/12">13:00</span><span class="ag-time" style="grid-row:12/14">14:00</span><span class="ag-time" style="grid-row:14/16">15:00</span><span class="ag-time" style="grid-row:16/18">16:00</span>
    <div class="slot" style="grid-column:2;grid-row:2/5"><b>Corte</b><small>9:00</small></div>
    <div class="slot s-blue" style="grid-column:3;grid-row:4/7"><b>Corte + barba</b><small>10:00</small></div>
    <div class="slot s-violet" style="grid-column:4;grid-row:7/11"><b>Coloración</b><small>11:30</small></div>
    <div class="slot s-blue" style="grid-column:5;grid-row:10/13"><b>Brushing</b><small>13:00</small></div>
    <div class="slot s-cyan" style="grid-column:6;grid-row:14/17"><b>Manicura</b><small>15:00</small></div>
    <div class="slot" style="grid-column:2;grid-row:12/15"><b>Corte</b><small>14:00</small></div>
  </div>
  <div class="wa-bubble">
    <div class="wa-head">${icon('whatsapp')}<span>Recordatorio automático</span></div>
    <p>¡Hola Juli! Te recordamos tu turno mañana a las 10:00. Respondé 1 para confirmar o 2 para reprogramar.</p>
    <span class="wa-time">18:02 ${icon('check')}</span>
  </div>
</div>`,

  bot: () => `<div class="wa-chat" aria-hidden="true">
  <div class="wa-chat-head">
    <span class="wa-avatar">TC</span>
    <div class="wa-chat-id"><b>Tu Comercio</b><small><i class="online"></i>en línea</small></div>
    ${icon('whatsapp', 'wa-chat-logo')}
  </div>
  <div class="wa-chat-body">
    <div class="msg in"><p>Hola! ¿Hasta qué hora abren hoy?</p><span class="msg-time">21:42</span></div>
    <div class="msg out"><p>¡Hola! Hoy abrimos hasta las 23:30. ¿Querés que te pase la carta?</p><span class="msg-time">21:42 ${icon('check')}</span></div>
    <div class="msg in"><p>Sí, y ¿hacen envíos a Godoy Cruz?</p><span class="msg-time">21:43</span></div>
    <div class="msg out"><p>Sí, hacemos envíos a toda la zona. Acá tenés la carta: tucomercio.com/carta</p><span class="msg-time">21:43 ${icon('check')}</span></div>
    <div class="msg in typing"><span class="typing-dots"><i></i><i></i><i></i></span></div>
  </div>
  <div class="wa-chat-input"><span>Escribí un mensaje</span></div>
</div>`,

  tienda: (p = '') => `<div class="browser" aria-hidden="true">
  <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url">${icon('shield')}tutienda.com.ar</span></div>
  <div class="shop">
    <div class="shop-head"><b>Tu Tienda</b><span class="cart-badge">${icon('cart')}<em>2</em></span></div>
    <div class="shop-grid">
      <div class="prod"><span class="prod-img"><img src="${p}assets/img/ilus/tienda-remera.webp" alt="Remera básica" width="480" height="480" loading="lazy" decoding="async"></span><b>Remera básica</b><span class="price-tag tnum">$ 12.900</span></div>
      <div class="prod"><span class="prod-img"><img src="${p}assets/img/ilus/tienda-mochila.webp" alt="Mochila urbana" width="480" height="640" loading="lazy" decoding="async"></span><b>Mochila urbana</b><span class="price-tag tnum">$ 25.500</span></div>
      <div class="prod"><span class="prod-img"><img src="${p}assets/img/ilus/tienda-gorra.webp" alt="Gorra visera" width="480" height="639" loading="lazy" decoding="async"></span><b>Gorra visera</b><span class="price-tag tnum">$ 8.700</span></div>
      <div class="prod is-out"><span class="prod-img"><img src="${p}assets/img/ilus/tienda-buzo.webp" alt="Buzo canguro" width="480" height="600" loading="lazy" decoding="async"><em class="out-badge">Sin stock</em></span><b>Buzo canguro</b><span class="price-tag tnum">$ 29.900</span></div>
    </div>
    <div class="checkout">
      <div class="checkout-row"><span>Tu compra · 2 productos</span><b class="tnum">$ 38.400</b></div>
      <div class="checkout-btn">${icon('card')}Pagar con Mercado Pago</div>
    </div>
  </div>
</div>`,

  web: () => `<div class="mock-pair mock-pair-col" aria-hidden="true">
  <div class="browser">
    <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url">${icon('shield')}tunegocio.com.ar</span></div>
    <div class="site">
      <div class="site-nav"><b>Tu Negocio</b><span>Productos</span><span>Nosotros</span><span>Contacto</span></div>
      <div class="site-hero">
        <h5>Todo lo que necesitás, cerca tuyo.</h5>
        <p>Atención personalizada y productos de calidad, en tu barrio.</p>
        <span class="site-btn">${icon('whatsapp')}Escribinos por WhatsApp</span>
      </div>
      <div class="site-strip">
        <div>${icon('clock')}<span><b>Horarios</b><small>Lun a Sáb · 9 a 20 h</small></span></div>
        <div>${icon('pin')}<span><b>Ubicación</b><small>Av. San Martín 1234</small></span></div>
      </div>
    </div>
  </div>
  <div class="serp">
    <div class="serp-search">${icon('search')}<span>tu negocio cerca</span></div>
    <div class="serp-result">
      <span class="serp-site"><i></i>tunegocio.com.ar</span>
      <b>Tu Negocio · tunegocio.com.ar</b>
      <small><em>Abierto hasta 20 h</em> · Av. San Martín 1234</small>
    </div>
  </div>
</div>`,

  medida: () => `<div class="mock-pair mock-pair-col" aria-hidden="true">
  <div class="m-card stock-table">
    <div class="m-card-head"><b>Inventario</b><span class="m-search">Buscar producto…</span></div>
    <div class="st-row st-head"><span>Producto</span><span>Stock</span><span></span></div>
    <div class="st-row"><span>Yerba mate 1 kg</span><span class="st-bar"><i style="--w:86%"></i></span><span class="tnum">48 u.</span></div>
    <div class="st-row"><span>Aceite girasol 900 ml</span><span class="st-bar"><i style="--w:40%"></i></span><span class="tnum">22 u.</span></div>
    <div class="st-row"><span>Fideos 500 g</span><span class="st-bar low"><i style="--w:9%"></i></span><span class="tnum"><em class="badge-low">Bajo</em> 4 u.</span></div>
    <div class="st-row"><span>Leche entera 1 L</span><span class="st-bar"><i style="--w:62%"></i></span><span class="tnum">31 u.</span></div>
  </div>
  <div class="m-card cash">
    <div class="m-card-head"><b>Caja de hoy</b><span class="open-chip"><i></i>Abierta</span></div>
    <div class="cash-row"><span>${icon('wallet')}Efectivo</span><b class="tnum">$ 112.300</b></div>
    <div class="cash-row"><span>${icon('card')}Mercado Pago</span><b class="tnum">$ 96.450</b></div>
    <div class="cash-row"><span>${icon('card')}Tarjeta</span><b class="tnum">$ 39.750</b></div>
    <div class="cash-total"><span>Total del día</span><b class="tnum">$ 248.500</b></div>
  </div>
</div>`,
};

const visual = (sol, prefix = '') =>
  `<div class="sol-visual panel-visual">
  <p class="sr-only">${esc(MOCK_DESC[sol.mockup])}</p>
  ${MOCKS[sol.mockup](prefix)}
</div>`;

/** An <img> for an illustration entry ({ src, alt, w, h }). `max` caps the rendered width in px. */
const imgTag = (im, prefix, max, eager = false) =>
  `<img class="sol-img" src="${prefix}${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}"${eager ? '' : ' loading="lazy"'} decoding="async"${max ? ` style="--art-max:${max}px"` : ''}>`;

/** Free-floating illustration cell; photos get a rounded, shadowed frame instead. */
const artCell = (im, prefix, max, reveal = true) =>
  `<div class="sol-art${im.photo ? ' sol-art--photo' : ''}${reveal ? ' reveal' : ''}">${im.photo ? `<div class="photo-frame">${imgTag(im, prefix)}</div>` : imgTag(im, prefix, max)}</div>`;

/* --------------------------------------------------------- shared fragments */

const okList = (items) =>
  `<ul class="ok-list">\n${items.map((t) => `  <li>${icon('check')}<span>${esc(t)}</span></li>`).join('\n')}\n</ul>`;

/** Small "free quote" line used inside the home zig-zag blocks. */
const quoteLine = () =>
  `<p class="quote-line">${icon('shield')}<span>Presupuesto a medida, sin cargo</span></p>`;

const waLink = (message, label, cls = 'btn btn-primary', withIcon = false) =>
  `<a class="${cls}" data-wa="${waMessage(message)}" href="#contacto" target="_blank" rel="noopener">${withIcon ? icon('whatsapp') : ''}${esc(label)}</a>`;

/* ------------------------------------------------------ generated blocks (home) */

const blocks = {
  'mega-menu': () =>
    `<ul class="mega-grid">\n${solutions
      .map(
        (s) =>
          `  <li><a class="mega-card" href="soluciones/${s.slug}.html"><span class="ico">${icon(s.icon)}</span><span class="mega-text"><b>${esc(s.name)}</b><small>${esc(s.short)}</small></span></a></li>`,
      )
      .join('\n')}\n</ul>\n<a class="mega-all" href="#soluciones">Ver todas las soluciones ${icon('arrow-right')}</a>`,

  'mobile-solutions': () => solutions.map((s) => `<li><a href="soluciones/${s.slug}.html">${esc(s.name)}</a></li>`).join('\n'),

  announcement: () =>
    `<p><strong>Programa Fundadores:</strong> condiciones especiales de lanzamiento para los primeros <span data-founders-slots>10</span> comercios. <a href="#fundadores">Ver más</a></p>`,

  problems: () =>
    `<ul class="grid pain-grid">\n${solutions
      .map(
        (s, i) =>
          `  <li class="reveal" style="--i:${i}"><a class="card pain-link" href="#sol-${s.slug}"><span class="ico">${icon(s.icon)}</span><h3>${esc(s.problem.card.title)}</h3><p>${esc(s.problem.card.text)}</p><span class="pain-more">Ver la solución ${icon('arrow-right')}</span></a></li>`,
      )
      .join('\n')}\n</ul>`,

  solutions: () =>
    solutions
      .map((s) => {
        const msg = `Hola Planova! Me interesa: ${s.name}.`;
        const im = s.images || {};
        const problemArt = im.problem ? artCell(im.problem, '') : '';
        const solutionArt = im.solution ? artCell(im.solution, '') : '';
        return `<article class="sol-block" id="sol-${s.slug}">
  <div class="sol-row sol-row--problem ${im.problem ? 'has-art' : 'sol-row--solo'}">
    <div class="sol-text reveal">
      <span class="chip-warn">¿Te pasa esto?</span>
      <h3>${esc(s.problem.headline)}</h3>
      <ul class="pain-list">
${s.problem.pains.map((p) => `        <li>${icon('x', 'icon-x')}<span>${esc(p.title)}</span></li>`).join('\n')}
      </ul>
    </div>
    ${problemArt}
  </div>
  <div class="sol-divider sol-divider--center">${icon('arrow-down')}<span>La solución</span></div>
  <div class="sol-row sol-row--solution has-art">
    <div class="sol-col">
    ${solutionArt}
    <div class="sol-text reveal">
      <h4 class="sol-name grad-text">${esc(s.name)}</h4>
      <p class="sol-headline"><strong>${esc(s.solution.headline)}</strong></p>
      <ul class="ok-list">
${s.solution.benefits.map((b) => `        <li>${icon('check')}<span>${esc(b)}</span></li>`).join('\n')}
      </ul>
      ${quoteLine()}
      <div class="sol-actions">
        <a class="btn btn-ghost" href="soluciones/${s.slug}.html">Ver cómo funciona</a>
        ${waLink(msg, 'Quiero esto')}
      </div>
    </div>
    </div>
    <div class="sol-visual-wrap reveal" style="--i:1">
      ${visual(s)}
    </div>
  </div>
</article>`;
      })
      .join('\n'),

  comparison: () => {
    const cell = (value, planova, good) => {
      const yes = value.startsWith('Sí');
      const positive = good ? !yes : yes;
      return `<td${planova ? ' class="col-planova"' : ''}><span class="cmp ${positive ? 'cmp-yes' : 'cmp-no'}">${icon(positive ? 'check' : 'x')}<span>${esc(value)}</span></span></td>`;
    };
    const head = comparison.columns
      .map((c, i) => `<th scope="col"${i === comparison.columns.length - 1 ? ' class="col-planova"' : ''}>${esc(c)}</th>`)
      .join('');
    const rows = comparison.rows
      .map(
        (r) =>
          `      <tr><th scope="row">${esc(r.label)}</th>${r.values.map((v, i) => cell(v, i === r.values.length - 1, r.negativeIsGood)).join('')}</tr>`,
      )
      .join('\n');
    return `<section class="section" id="comparacion" aria-labelledby="comparacion-title">
  <div class="container">
    <header class="section-head reveal">
      <p class="eyebrow">Comparación</p>
      <h2 id="comparacion-title" class="silver-text">${esc(comparison.title)}</h2>
      <p class="sub">Lo mismo que hacés hoy, pero ordenado, con tu marca y sin comisiones.</p>
    </header>
    <div class="table-wrap reveal" role="region" aria-label="Tabla comparativa" tabindex="0">
      <table class="cmp-table">
        <caption class="sr-only">${esc(comparison.title)}</caption>
        <thead><tr><th scope="col"><span class="sr-only">Característica</span></th>${head}</tr></thead>
        <tbody>
${rows}
        </tbody>
      </table>
    </div>
  </div>
</section>`;
  },

  quote: () => {
    const cards = [
      ['Charla sin cargo', 'Nos contás cómo trabajás y qué te quita tiempo.'],
      ['Propuesta por escrito', 'Te pasamos opciones claras: qué incluye, qué no, tiempos y costo.'],
      ['Sin sorpresas', 'Antes de empezar sabés cuánto cuesta, cómo se paga y qué incluye. Sin comisiones por venta.'],
    ]
      .map(
        ([t, d], i) =>
          `<li class="reveal" style="--i:${i}"><article class="card quote-card"><span class="step-n">${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article></li>`,
      )
      .join('\n');
    return `<section class="section" id="presupuesto" aria-labelledby="presupuesto-title">
  <div class="container">
    <div class="head-split quote-head">
      <header class="section-head section-head-left reveal">
        <p class="eyebrow">Presupuesto</p>
        <h2 id="presupuesto-title" class="silver-text">Un presupuesto a la medida de tu negocio</h2>
        <p class="sub">No vendemos paquetes cerrados: cada sistema se arma según tu negocio y lo que necesitás.</p>
      </header>
      <div class="sol-art reveal"><img class="sol-img" src="assets/img/ilus/presupuesto.webp" alt="El equipo de Planova le toma medidas a un pequeño local, como sastres." width="521" height="479" loading="lazy" decoding="async"></div>
    </div>
    <ol class="grid quote-grid">
${cards}
    </ol>
    <div class="maint-box reveal">
      <div>
        <h3>Todos los mantenimientos incluyen:</h3>
        ${okList([...maintenanceIncludes, 'Cambios mensuales incluidos (según la solución)'])}
      </div>
      <p class="guarantee">${icon('shield')}<span>${esc(guarantee)}</span></p>
    </div>
    <p class="fine-print">${esc(pricing.quoteNote)}</p>
    <p class="quote-cta">${waLink('Hola Planova! Quiero pedir un presupuesto para mi negocio.', 'Pedí tu presupuesto sin cargo', 'btn btn-primary btn-lg', true)}</p>
  </div>
</section>`;
  },

  rubros: () =>
    `<ul class="rubros-grid">\n${rubros
      .map((r, i) => {
        const sol = solutions.find((s) => s.slug === r.slug);
        return `  <li class="tile reveal" style="--i:${i}"><a href="soluciones/${r.slug}.html">${icon(r.icon)}<h3>${esc(r.name)}</h3><p class="ideal">Ideal: ${esc(sol.name)}</p></a></li>`;
      })
      .join('\n')}\n  <li class="tile tile-cta reveal" style="--i:${rubros.length}"><a data-wa="Hola Planova! Mi rubro no está en la lista y quiero consultar." href="#contacto">${icon('message')}<h3>¿Tu rubro no está?</h3><p>Escribinos y lo armamos a tu medida ${icon('arrow-right')}</p></a></li>\n</ul>`,

  'footer-solutions': () =>
    `<ul>\n${solutions.map((s) => `  <li><a href="soluciones/${s.slug}.html">${esc(s.name)}</a></li>`).join('\n')}\n</ul>`,
};

/* ------------------------------------------------------------- marker engine */

function replaceBlock(html, name, content) {
  const re = new RegExp(`([ \\t]*)<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`);
  if (!re.test(html)) throw new Error(`Marker pair not found in index.html: build:${name}`);
  return html.replace(re, (_, indent) => `${indent}<!-- build:${name} -->\n${content}\n${indent}<!-- /build:${name} -->`);
}

function extractBlock(html, name) {
  const m = html.match(new RegExp(`<!-- build:${name} -->\\n?([\\s\\S]*?)<!-- /build:${name} -->`));
  if (!m) throw new Error(`Shared block not found in index.html: build:${name}`);
  return m[1].replace(/\n+$/, '');
}

/** Rewrites a chunk of the home page so that it works from soluciones/<file>.html. */
function toSubpage(chunk) {
  return chunk
    .replace(/(src|href)="assets\//g, '$1="../assets/')
    .replace(/(src|href)="css\//g, '$1="../css/')
    .replace(/(src|href)="js\//g, '$1="../js/')
    .replace(/href="soluciones\//g, 'href="')
    .replace(/href="site\.webmanifest"/g, 'href="../site.webmanifest"')
    .replace(/href="#(?!i-)([^"]*)"/g, 'href="../index.html#$1"');
}

/* --------------------------------------------------------------- page build */

function jsonLd(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
}

function solutionPage(sol, shared) {
  const url = `${BASE_URL}soluciones/${sol.slug}.html`;
  const demoMsg = `Hola Planova! Quiero una demo de ${sol.name}.`;
  const quoteMsg = `Hola Planova! Quiero un presupuesto de ${sol.name}.`;

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: sol.name,
    description: sol.seo.description,
    url,
    provider: { '@type': 'ProfessionalService', name: 'Planova Sistemas', url: BASE_URL },
    areaServed: 'AR',
  };
  // H1: silver, with the last sentence (or last clause) in the gradient when it reads naturally.
  const title = sol.hero.title;
  let cut = title.lastIndexOf('. ');
  if (cut < 0) cut = title.lastIndexOf(', ');
  const cutLen = 2;
  const h1 =
    cut > 0
      ? `<span class="silver-text">${esc(title.slice(0, cut + 1))}</span> <span class="grad-text">${esc(title.slice(cut + cutLen))}</span>`
      : `<span class="silver-text">${esc(title)}</span>`;

  const priceHint = `<p class="hero-price">${icon('shield')}<span>Presupuesto a medida y sin cargo, según lo que necesite tu negocio.</span></p>`;

  const im = sol.images || {};
  const problemInner = `<p class="eyebrow"><span class="chip-warn">¿Te pasa esto?</span></p>
          <h2 id="problema-title" class="silver-text">${esc(sol.problem.headline)}</h2>`;
  const problemHeader = im.problem
    ? `<div class="head-split reveal">
          <header class="section-head section-head-left">
          ${problemInner}
          </header>
          ${artCell(im.problem, '../', 360, false)}
        </div>`
    : `<header class="section-head reveal">
          ${problemInner}
        </header>`;
  const solutionInner = `<p class="eyebrow">La solución</p>
          <h2 id="solucion-title" class="silver-text">${esc(sol.solution.headline)}</h2>
          <p class="sub">${esc(sol.solution.lead)}</p>`;
  const solutionHeader = im.solution
    ? `<div class="head-split reveal">
          ${artCell(im.solution, '../', 420, false)}
          <header class="section-head section-head-left">
          ${solutionInner}
          </header>
        </div>`
    : `<header class="section-head reveal">
          ${solutionInner}
        </header>`;

  const showcase = im.showcase
    ? `<section class="section" id="ejemplo" aria-labelledby="ejemplo-title">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">Ejemplo</p>
          <h2 id="ejemplo-title" class="silver-text">Así puede verse tu web</h2>
          <p class="sub">Una web propia, con tu marca, lista para mostrar a tus clientes.</p>
        </header>
        <div class="showcase-frame reveal"><div class="photo-frame">${imgTag(im.showcase, '../')}</div></div>
      </div>
    </section>

`
    : '';

  const pains = sol.problem.pains
    .map((p, i) => `<li class="reveal" style="--i:${i}"><article class="card pain-card"><span class="ico ico-warn">${icon('x')}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article></li>`)
    .join('\n');

  const features = sol.solution.features
    .map(
      (f, i) =>
        `<li class="reveal" style="--i:${i}"><article class="card feature-card"><span class="ico">${icon(f.icon)}</span>${f.optional ? '<span class="tag-opt">Opcional</span>' : ''}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article></li>`,
    )
    .join('\n');

  const steps = sol.steps
    .map((s, i) => `<li class="step reveal" style="--i:${i}"><span class="step-n">${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`)
    .join('\n');

  const calc =
    sol.calculator === true
      ? `<section class="section section-alt" id="calculadora" aria-labelledby="calculadora-title">
  <div class="container">
    <div class="head-split reveal">
      <header class="section-head section-head-left">
        <p class="eyebrow">Hacé la cuenta</p>
        <h2 id="calculadora-title" class="silver-text">¿Cuánto te cuestan hoy las apps de delivery?</h2>
      </header>
      ${sol.images && sol.images.extra ? artCell(sol.images.extra, '../', 460, false) : ''}
    </div>
    <div class="calc-wrap">
    <div class="calc card reveal" data-calc>
      <div class="calc-fields">
        <div class="calc-field">
          <label for="c-orders">Pedidos por día que entran por apps <output class="calc-val" data-out="orders">10</output></label>
          <div class="calc-inputs"><input id="c-orders" data-calc-in="orders" type="number" inputmode="numeric" min="0" max="500" step="1" value="10"><input data-calc-range="orders" type="range" min="1" max="100" step="1" value="10" aria-label="Pedidos por día (deslizador)"></div>
        </div>
        <div class="calc-field">
          <label for="c-ticket">Gasto promedio por pedido ($) <output class="calc-val" data-out="ticket">$ 12.000</output></label>
          <div class="calc-inputs"><input id="c-ticket" data-calc-in="ticket" type="number" inputmode="numeric" min="0" max="1000000" step="500" value="12000"><input data-calc-range="ticket" type="range" min="2000" max="50000" step="500" value="12000" aria-label="Gasto promedio por pedido (deslizador)"></div>
        </div>
        <div class="calc-field">
          <label for="c-fee">Comisión que te cobra la app (%) <output class="calc-val" data-out="fee">25%</output></label>
          <div class="calc-inputs"><input id="c-fee" data-calc-in="fee" type="number" inputmode="decimal" min="0" max="100" step="1" value="25"><input data-calc-range="fee" type="range" min="5" max="40" step="1" value="25" aria-label="Comisión de la app (deslizador)"></div>
        </div>
        <div class="calc-field">
          <label for="c-days">Días que abrís por mes <output class="calc-val" data-out="days">30</output></label>
          <div class="calc-inputs"><input id="c-days" data-calc-in="days" type="number" inputmode="numeric" min="1" max="31" step="1" value="30"><input data-calc-range="days" type="range" min="1" max="31" step="1" value="30" aria-label="Días que abrís por mes (deslizador)"></div>
        </div>
      </div>
      <div class="calc-result" aria-live="polite" aria-atomic="true">
        <p>Las apps se quedan con <strong class="calc-month" data-calc-month>$ 0</strong> por mes</p>
        <p>y <strong class="calc-year" data-calc-year>$ 0</strong> por año</p>
      </div>
      <p class="calc-own">Con tu propio sistema de pedidos, la comisión por pedido es 0%. Pedí tu presupuesto y comparalo con lo que hoy pagás.</p>
      <p class="calc-note">Cálculo estimativo con tus números.</p>
    </div>
    </div>
  </div>
</section>`
      : '';

  // "Qué incluye" card
  const maintList = [...maintenanceIncludes, sol.maintenanceChanges];
  const includeCard = [
    sol.includes.length ? `<h3>Incluye</h3>\n      ${okList(sol.includes)}` : '',
    sol.addons.length ? `<h3>Podés sumar</h3>\n      <ul class="tags">${sol.addons.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : '',
    `<h3>El mantenimiento incluye</h3>\n      ${okList(maintList)}`,
    `<p class="guarantee">${icon('shield')}<span>${esc(guarantee)}</span></p>`,
    sol.thirdParty ? `<p class="fine-print">${esc(sol.thirdParty)}</p>` : '',
    `<div class="include-cta">${waLink(quoteMsg, 'Pedí tu presupuesto', 'btn btn-primary btn-lg')}</div>`,
  ]
    .filter(Boolean)
    .join('\n      ');

  const ideal = sol.idealFor.map((t) => `<li>${esc(t)}</li>`).join('');
  const faqs = sol.faqs
    .map((f) => `<details><summary><span>${esc(f.q)}</span>${icon('chevron-down')}</summary><p>${esc(f.a)}</p></details>`)
    .join('\n');
  const others = solutions
    .filter((s) => s.slug !== sol.slug)
    .map(
      (s, i) =>
        `<li class="reveal" style="--i:${i}"><a class="card other-card" href="${s.slug}.html"><span class="ico">${icon(s.icon)}</span><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p><span class="pain-more">Ver más ${icon('arrow-right')}</span></a></li>`,
    )
    .join('\n');

  const page = `<!doctype html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(sol.seo.title)}</title>
  <meta name="description" content="${esc(sol.seo.description)}">
  <meta name="theme-color" content="#FFF7EE">
  <meta name="color-scheme" content="light dark">
  <link rel="canonical" href="${esc(url)}">

  <link rel="icon" type="image/png" sizes="32x32" href="../assets/img/favicon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="../assets/img/favicon-192.png">
  <link rel="apple-touch-icon" href="../assets/img/apple-touch-icon.png">
  <link rel="manifest" href="../site.webmanifest">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_AR">
  <meta property="og:site_name" content="Planova Sistemas">
  <meta property="og:title" content="${esc(sol.seo.title)}">
  <meta property="og:description" content="${esc(sol.seo.description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:image" content="${BASE_URL}assets/img/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(sol.seo.title)}">
  <meta name="twitter:description" content="${esc(sol.seo.description)}">
  <meta name="twitter:image" content="${BASE_URL}assets/img/og-image.png">

  <script type="application/ld+json">
${jsonLd(ld)}
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@600;700&display=swap" rel="stylesheet">
  <script>(function(){var t;try{t=localStorage.getItem('planova.theme')}catch(e){}var d=t==='dark'||t==='light'?t:(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',d);})();</script>
  <link rel="stylesheet" href="../css/styles.css">
  <script>document.documentElement.classList.add('js');</script>
  <script src="../js/config.js" defer></script>
  <script src="../js/main.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">Saltar al contenido</a>

${shared.sprite}

<div class="page" id="top">

${shared.announce}

${shared.header}

  <main id="main">

    <nav class="breadcrumb" aria-label="Breadcrumb">
      <div class="container">
        <ol>
          <li><a href="../index.html">Inicio</a></li>
          <li><a href="../index.html#soluciones">Soluciones</a></li>
          <li aria-current="page">${esc(sol.name)}</li>
        </ol>
      </div>
    </nav>

    <section class="hero page-hero" aria-labelledby="page-title">
      <div class="hero-bg" aria-hidden="true">
        <div class="orb orb-a"></div>
        <div class="orb orb-b"></div>
      </div>
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${esc(sol.name)}</p>
          <h1 id="page-title">${h1}</h1>
          <p class="lead">${esc(sol.hero.lead)}</p>
          <div class="hero-actions">
            ${waLink(demoMsg, 'Pedí tu demo gratis', 'btn btn-primary btn-lg', true)}
            <a class="btn btn-ghost btn-lg" href="#incluye">Qué incluye</a>
          </div>
          ${priceHint}
        </div>
        <div class="hero-visual">
          ${visual(sol, '../')}
        </div>
      </div>
    </section>

    <section class="section" id="problema" aria-labelledby="problema-title">
      <div class="container">
        ${problemHeader}
        <ul class="grid pain-cards">
${pains}
        </ul>
      </div>
    </section>

    <div class="transition-band" aria-hidden="true">
      <span>Tiene solución.</span>
      ${icon('arrow-down')}
    </div>

    <section class="section section-alt" id="solucion" aria-labelledby="solucion-title">
      <div class="container">
        ${solutionHeader}
        <ul class="grid feature-grid">
${features}
        </ul>
      </div>
    </section>

${showcase}    <section class="section" id="como-funciona" aria-labelledby="como-title">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">Cómo funciona</p>
          <h2 id="como-title" class="silver-text">Así de simple</h2>
        </header>
        <div class="steps-wrap">
          <div class="steps-line steps-line--3" data-draw aria-hidden="true"></div>
          <ol class="steps steps--3">
${steps}
          </ol>
        </div>
      </div>
    </section>

${calc}

    <section class="section" id="incluye" aria-labelledby="incluye-title">
      <div class="container container-narrow-lg">
        <header class="section-head reveal">
          <p class="eyebrow">Presupuesto a medida</p>
          <h2 id="incluye-title" class="silver-text">Qué incluye</h2>
        </header>
        <div class="include-card card reveal">
          ${includeCard}
        </div>
      </div>
    </section>

    <section class="section section-alt" id="ideal-para" aria-labelledby="ideal-title">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">Ideal para</p>
          <h2 id="ideal-title" class="silver-text">¿Es para tu negocio?</h2>
        </header>
        <ul class="ideal-chips reveal">${ideal}</ul>
      </div>
    </section>

    <section class="section" id="faq" aria-labelledby="faq-title">
      <div class="container container-narrow">
        <header class="section-head reveal">
          <p class="eyebrow">FAQ</p>
          <h2 id="faq-title" class="silver-text">Preguntas frecuentes</h2>
        </header>
        <div class="faq reveal">
${faqs}
        </div>
      </div>
    </section>

    <section class="cta-band" aria-labelledby="cta-title">
      <div class="container">
        <h2 id="cta-title" class="silver-text">¿Lo querés para tu negocio?</h2>
        <p>Te mostramos cómo funciona con tu marca y tus datos, sin cargo y sin compromiso.</p>
        ${waLink(demoMsg, 'Pedí tu demo gratis', 'btn btn-primary btn-lg', true)}
      </div>
    </section>

    <section class="section section-alt" id="otras" aria-labelledby="otras-title">
      <div class="container">
        <header class="section-head reveal">
          <p class="eyebrow">Más soluciones</p>
          <h2 id="otras-title" class="silver-text">Otras soluciones</h2>
        </header>
        <ul class="grid other-grid">
${others}
        </ul>
      </div>
    </section>
  </main>

${shared.footer}

${shared['wa-float']}
</div>
</body>
</html>
`;
  // Page-specific CTAs fall back to the home contact section (shared chrome is already rewritten).
  return page.replace(/href="#contacto"/g, 'href="../index.html#contacto"');
}

/* --------------------------------------------------------------------- main */

function main() {
  let index = readText('index.html');
  for (const [name, render] of Object.entries(blocks)) {
    index = replaceBlock(index, name, render());
  }
  writeText('index.html', index);

  const shared = {};
  for (const name of ['sprite', 'announce', 'header', 'footer', 'wa-float']) {
    shared[name] = toSubpage(extractBlock(index, `shared:${name}`));
  }

  for (const sol of solutions) {
    writeText(`soluciones/${sol.slug}.html`, solutionPage(sol, shared));
  }

  const urls = [BASE_URL, ...solutions.map((s) => `${BASE_URL}soluciones/${s.slug}.html`)];
  writeText(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}
</urlset>
`,
  );

  console.log(`Built index.html blocks, ${solutions.length} solution pages and sitemap.xml`);
}

main();
