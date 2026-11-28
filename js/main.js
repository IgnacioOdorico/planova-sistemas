/**
 * Planova Sistemas - site behaviour.
 * Vanilla JS, no modules, no dependencies. Works from file:// (no fetch).
 * Expects js/config.js to be loaded first (window.PLANOVA_CONFIG).
 */
(function () {
  'use strict';

  var DEFAULT_CONFIG = {
    whatsapp: '',
    whatsappDefaultMessage: 'Hola Planova!',
    email: '',
    social: {},
    locationText: '',
    founders: { enabled: false, slots: 10, benefits: [] },
    testimonials: [],
    team: [],
  };
  var cfg = Object.assign({}, DEFAULT_CONFIG, window.PLANOVA_CONFIG || {});
  cfg.social = cfg.social || {};
  cfg.founders = Object.assign({}, DEFAULT_CONFIG.founders, cfg.founders || {});
  cfg.testimonials = Array.isArray(cfg.testimonials) ? cfg.testimonials : [];
  cfg.team = Array.isArray(cfg.team) ? cfg.team : [];

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STORAGE_KEY_ANNOUNCE = 'planova.announce.dismissed';

  /* ---------- helpers ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
  }

  function waUrl(message) {
    var text = message || cfg.whatsappDefaultMessage;
    return 'https://wa.me/' + String(cfg.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(text);
  }

  function mailtoUrl(subject, body) {
    var qs = [];
    if (subject) qs.push('subject=' + encodeURIComponent(subject));
    if (body) qs.push('body=' + encodeURIComponent(body));
    return 'mailto:' + cfg.email + (qs.length ? '?' + qs.join('&') : '');
  }

  var CHECK_ICON = '<svg class="icon" aria-hidden="true" focusable="false"><use href="#i-check"></use></svg>';

  /* ---------- contact links from config ---------- */

  function setupLinks() {
    $$('[data-wa]').forEach(function (a) {
      a.setAttribute('href', waUrl(a.getAttribute('data-wa')));
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    });

    $$('[data-email]').forEach(function (a) {
      if (!cfg.email) {
        var li = a.closest('li');
        (li || a).remove();
        return;
      }
      a.setAttribute('href', 'mailto:' + cfg.email);
      if (a.hasAttribute('data-email-text')) a.textContent = cfg.email;
    });

    $$('[data-social]').forEach(function (a) {
      var url = cfg.social[a.getAttribute('data-social')];
      if (url) {
        a.setAttribute('href', url);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      } else {
        var li = a.closest('li');
        (li || a).remove();
      }
    });

    $$('[data-location]').forEach(function (el) {
      if (cfg.locationText) el.textContent = cfg.locationText;
    });

    $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  /* ---------- team contacts (direct WhatsApp per person) ---------- */

  function setupTeam() {
    var list = $('[data-team]');
    if (!list) return;
    var block = list.closest('[data-team-block]') || list;
    var people = cfg.team.filter(function (p) { return p && p.name && p.whatsapp; });
    if (!people.length) { block.hidden = true; return; }
    list.textContent = '';
    people.forEach(function (p) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'team-wa';
      a.href = 'https://wa.me/' + String(p.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(cfg.whatsappDefaultMessage);
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = '<svg class="icon icon-fill" aria-hidden="true" focusable="false"><use href="#i-whatsapp"></use></svg>';
      var name = document.createElement('strong');
      name.textContent = p.name;
      a.appendChild(name);
      if (p.display) a.appendChild(document.createTextNode(' ' + p.display));
      li.appendChild(a);
      if (p.link && p.link.url) {
        var l = document.createElement('a');
        l.className = 'team-link';
        l.href = p.link.url;
        l.target = '_blank';
        l.rel = 'noopener noreferrer';
        l.textContent = '\u00b7 ' + (p.link.label || p.link.url);
        li.appendChild(l);
      }
      list.appendChild(li);
    });
    block.hidden = false;
  }

  /* ---------- founders program ---------- */

  function setupFounders() {
    var refs = $$('[data-founders-ref]');
    if (!cfg.founders.enabled) {
      refs.forEach(function (el) { el.remove(); });
      return;
    }
    $$('[data-founders-slots]').forEach(function (el) { el.textContent = String(cfg.founders.slots); });
    $$('[data-founders-condition]').forEach(function (el) {
      if (cfg.founders.condition) el.textContent = cfg.founders.condition;
      else el.remove();
    });
    var list = $('[data-founders-benefits]');
    if (list && cfg.founders.benefits.length) {
      list.textContent = '';
      cfg.founders.benefits.forEach(function (text) {
        var li = document.createElement('li');
        li.innerHTML = CHECK_ICON;
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        list.appendChild(li);
      });
    }
  }

  /* ---------- testimonials ---------- */

  function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2).map(function (p) { return p.charAt(0).toUpperCase(); }).join('');
  }

  function setupTestimonials() {
    var section = $('#testimonios');
    var grid = $('[data-testimonials-grid]');
    if (!section || !grid) return;
    if (!cfg.testimonials.length) { section.hidden = true; return; }

    cfg.testimonials.forEach(function (t, i) {
      var card = document.createElement('figure');
      card.className = 'card testimonial reveal';
      card.style.setProperty('--i', String(i));

      var quote = document.createElement('blockquote');
      quote.textContent = t.quote;
      card.appendChild(quote);

      var cap = document.createElement('figcaption');
      var avatar = document.createElement('span');
      avatar.className = 'avatar';
      if (t.avatar) {
        var img = document.createElement('img');
        img.src = t.avatar;
        img.alt = '';
        img.loading = 'lazy';
        avatar.appendChild(img);
      } else {
        avatar.textContent = initials(t.name);
        avatar.setAttribute('aria-hidden', 'true');
      }
      var who = document.createElement('span');
      who.className = 'who';
      var strong = document.createElement('strong');
      strong.textContent = t.name;
      var meta = document.createElement('small');
      meta.textContent = [t.business, t.rubro].filter(Boolean).join(' · ');
      who.appendChild(strong);
      who.appendChild(meta);
      cap.appendChild(avatar);
      cap.appendChild(who);
      card.appendChild(cap);
      grid.appendChild(card);
    });
    section.hidden = false;
  }

  /* ---------- announcement bar ---------- */

  function setupAnnouncement() {
    var bar = $('#announcement');
    if (!bar) return;
    if (storageGet(STORAGE_KEY_ANNOUNCE) === '1') { bar.remove(); return; }
    var btn = $('[data-announce-close]', bar);
    if (btn) {
      btn.addEventListener('click', function () {
        storageSet(STORAGE_KEY_ANNOUNCE, '1');
        bar.remove();
      });
    }
  }

  /* ---------- header, floating button, scroll state ---------- */

  function setupScrollState() {
    var header = $('.site-header');
    var floatWa = $('.wa-float');
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (header) header.classList.toggle('is-scrolled', y > 20);
      if (floatWa) floatWa.classList.toggle('is-visible', y > 400);
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- mobile menu ---------- */

  function setupMenu() {
    var toggle = $('[data-menu-toggle]');
    var nav = $('#primary-nav');
    if (!toggle || !nav) return;
    var root = document.documentElement;
    var mq = window.matchMedia('(max-width: 959.98px)');

    function focusables() {
      return [toggle].concat($$('a[href], button:not([disabled])', nav)).filter(function (el) {
        return el.offsetParent !== null || el === toggle;
      });
    }

    function setOpen(open) {
      if (open) {
        // Start the overlay content below the real header bottom (the announcement bar
        // above the header changes its position).
        var headerEl = $('.site-header');
        var bottom = headerEl ? Math.max(0, headerEl.getBoundingClientRect().bottom) : 0;
        nav.style.paddingTop = bottom ? (Math.round(bottom) + 24) + 'px' : '';
      }
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      nav.classList.toggle('is-open', open);
      root.classList.toggle('menu-open', open);
      if (open) {
        var first = $('a[href]', nav);
        if (first && mq.matches) first.focus();
      }
    }
    function isOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }

    toggle.addEventListener('click', function () { setOpen(!isOpen()); });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') { setOpen(false); toggle.focus(); return; }
      if (e.key !== 'Tab') return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    var onChange = function () { if (!mq.matches && isOpen()) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------- active nav link ---------- */

  function setupActiveNav() {
    if (!('IntersectionObserver' in window)) return;
    var links = $$('#primary-nav .nav-list > li > a[href^="#"]');
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      var section = id && document.getElementById(id);
      if (section) { (map[id] = map[id] || []).push(a); }
    });
    var ids = Object.keys(map);
    if (!ids.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
        (map[entry.target.id] || []).forEach(function (a) {
          a.classList.add('is-active');
          a.setAttribute('aria-current', 'true');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    ids.forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------- reveal, count-up, process line ---------- */

  function runCount(el) {
    var to = parseFloat(el.getAttribute('data-count'));
    var from = parseFloat(el.getAttribute('data-from') || '0');
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    function render(v) { el.textContent = prefix + Math.round(v) + suffix; }
    if (reduceMotion) { render(to); return; }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      render(from + (to - from) * eased);
      if (p < 1) window.requestAnimationFrame(step);
    }
    render(from);
    window.requestAnimationFrame(step);
  }

  function setupReveal() {
    var reveals = $$('.reveal');
    var counts = $$('[data-count]');
    var lines = $$('[data-draw]');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
      lines.forEach(function (el) { el.classList.add('is-visible'); });
      counts.forEach(function (el) {
        el.textContent = (el.getAttribute('data-prefix') || '') + el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
      });
      return;
    }

    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        if (entry.target.hasAttribute('data-count')) runCount(entry.target);
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    reveals.concat(lines).forEach(function (el) { io.observe(el); });
    counts.forEach(function (el) {
      el.textContent = (el.getAttribute('data-prefix') || '') + (el.getAttribute('data-from') || '0') + (el.getAttribute('data-suffix') || '');
      io.observe(el);
    });
  }

  /* ---------- marquee ---------- */

  function setupMarquee() {
    var track = $('[data-marquee]');
    if (!track || reduceMotion) return;
    var list = $('ul', track);
    if (!list) return;
    var clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    $$('a, button', clone).forEach(function (el) { el.setAttribute('tabindex', '-1'); });
    track.appendChild(clone);
    track.classList.add('is-running');
  }

  /* ---------- desktop mega menu ---------- */

  function setupMega() {
    var wrap = $('[data-mega]');
    var toggle = wrap && $('[data-mega-toggle]', wrap);
    var panel = wrap && $('[data-mega-panel]', wrap);
    if (!wrap || !toggle || !panel) return;
    var desktop = window.matchMedia('(min-width: 960px)');
    var hoverCapable = window.matchMedia('(hover: hover) and (pointer: fine)');
    var closeTimer = null;

    function setOpen(open) {
      window.clearTimeout(closeTimer);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
    }
    function isOpen() { return toggle.getAttribute('aria-expanded') === 'true'; }

    toggle.addEventListener('click', function () { setOpen(!isOpen()); });

    wrap.addEventListener('mouseenter', function () {
      if (desktop.matches && hoverCapable.matches) setOpen(true);
    });
    wrap.addEventListener('mouseleave', function () {
      if (!(desktop.matches && hoverCapable.matches)) return;
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(function () { setOpen(false); }, 160);
    });
    wrap.addEventListener('focusout', function (e) {
      if (isOpen() && e.relatedTarget && !wrap.contains(e.relatedTarget)) setOpen(false);
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !wrap.contains(e.target)) setOpen(false);
    });
    var onChange = function () { if (!desktop.matches) setOpen(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onChange);
    else if (desktop.addListener) desktop.addListener(onChange);
  }

  /* ---------- delivery-apps calculator ---------- */

  function fmtMoney(n) {
    return '$ ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function setupCalc() {
    $$('[data-calc]').forEach(function (root) {
      var keys = ['orders', 'ticket', 'fee', 'days'];
      var monthOut = $('[data-calc-month]', root);
      var yearOut = $('[data-calc-year]', root);
      var formats = {
        orders: function (v) { return String(v); },
        ticket: fmtMoney,
        fee: function (v) { return v + '%'; },
        days: function (v) { return String(v); },
      };

      function read(key) {
        var input = $('[data-calc-in="' + key + '"]', root);
        var v = parseFloat(input && input.value);
        return isFinite(v) && v > 0 ? v : 0;
      }

      function update() {
        var vals = {};
        keys.forEach(function (key) {
          vals[key] = read(key);
          var out = $('[data-out="' + key + '"]', root);
          if (out) out.textContent = formats[key](vals[key]);
        });
        var month = vals.orders * vals.ticket * (vals.fee / 100) * vals.days;
        if (monthOut) monthOut.textContent = fmtMoney(month);
        if (yearOut) yearOut.textContent = fmtMoney(month * 12);
      }

      keys.forEach(function (key) {
        var input = $('[data-calc-in="' + key + '"]', root);
        var range = $('[data-calc-range="' + key + '"]', root);
        if (!input) return;
        input.addEventListener('input', function () {
          if (range) range.value = input.value;
          update();
        });
        if (range) {
          range.addEventListener('input', function () {
            input.value = range.value;
            update();
          });
        }
      });
      update();
    });
  }

  /* ---------- FAQ ---------- */

  function setupFaq() {
    var items = $$('.faq details');
    items.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        items.forEach(function (other) { if (other !== d) other.open = false; });
      });
    });
  }

  /* ---------- contact form ---------- */

  function setupForm() {
    var form = $('#contact-form');
    if (!form) return;
    var nameInput = $('#f-nombre', form);
    var nameError = $('#f-nombre-error', form);
    var emailLink = $('[data-form-email]', form);

    function value(id) { return ($('#' + id, form).value || '').trim(); }

    function buildMessage() {
      var name = value('f-nombre');
      var business = value('f-comercio');
      var rubro = value('f-rubro');
      var message = value('f-mensaje');
      var needs = $$('input[name="need"]:checked', form).map(function (i) { return i.value; });

      var text = 'Hola Planova! Soy ' + name;
      if (business) text += ' de ' + business;
      if (rubro) text += ' (' + rubro + ')';
      text += '.';
      if (needs.length) text += ' Me interesa: ' + needs.join(', ') + '.';
      if (message) text += ' ' + message;
      return text;
    }

    function validate() {
      var ok = value('f-nombre').length > 0;
      nameInput.setAttribute('aria-invalid', ok ? 'false' : 'true');
      nameError.textContent = ok ? '' : 'Decinos tu nombre para poder responderte.';
      nameError.hidden = ok;
      if (!ok) nameInput.focus();
      return ok;
    }

    nameInput.addEventListener('input', function () {
      if (value('f-nombre')) {
        nameInput.setAttribute('aria-invalid', 'false');
        nameError.textContent = '';
        nameError.hidden = true;
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      window.open(waUrl(buildMessage()), '_blank', 'noopener');
    });

    if (emailLink) {
      if (!cfg.email) { emailLink.remove(); return; }
      emailLink.addEventListener('click', function (e) {
        e.preventDefault();
        if (!validate()) return;
        window.location.href = mailtoUrl('Consulta desde la web', buildMessage());
      });
    }
  }

  /* ---------- light / dark theme ---------- */

  function setupTheme() {
    var KEY = 'planova.theme';
    var root = document.documentElement;
    var buttons = $$('[data-theme-toggle]');
    var metaTheme = $('meta[name="theme-color"]');
    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    var switchTimer = null;

    function stored() {
      var v = storageGet(KEY);
      return v === 'dark' || v === 'light' ? v : null;
    }
    function apply(theme, animate) {
      if (animate && !reduceMotion) {
        root.classList.add('theme-switching');
        window.clearTimeout(switchTimer);
        switchTimer = window.setTimeout(function () { root.classList.remove('theme-switching'); }, 300);
      }
      root.setAttribute('data-theme', theme);
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
        b.setAttribute('aria-label', theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro');
      });
      if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#060A13' : '#FFF7EE');
    }

    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        storageSet(KEY, next);
        apply(next, true);
      });
    });

    // No explicit choice yet: follow the system preference live.
    var onSystemChange = function (e) {
      if (stored()) return;
      apply(e.matches ? 'dark' : 'light', true);
    };
    if (mq) {
      if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
      else if (mq.addListener) mq.addListener(onSystemChange);
    }
  }

  /* ---------- init ---------- */

  // Each step runs isolated: one failing feature must never block the others,
  // and content hidden for the reveal animation must always end up visible.
  function safe(step) {
    try { step(); } catch (err) {
      if (window.console) console.error('[planova] ' + (step.name || 'setup') + ' failed', err);
    }
  }

  function showAllReveals() {
    $$('.reveal, [data-draw]').forEach(function (el) { el.classList.add('is-visible'); });
  }

  function init() {
    [
      setupTheme, setupLinks, setupTeam, setupFounders, setupTestimonials, setupAnnouncement, setupScrollState,
      setupMenu, setupActiveNav, setupMarquee, setupMega, setupCalc, setupFaq, setupForm,
    ].forEach(safe);
    try { setupReveal(); } catch (err) {
      if (window.console) console.error('[planova] setupReveal failed', err);
      showAllReveals();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
