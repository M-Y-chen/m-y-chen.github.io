/* LearnHarness Unofficial Fan Edition — site interactions (no dependencies).
 * Handles: bilingual switching (Chinese copy in index.html, English in i18n.js),
 * mobile navigation, screenshot tabs + lightbox, checksum copy buttons, and
 * header state. Account logic lives in auth.js.
 */
(function () {
  'use strict';

  var I18N = window.LH_I18N || { zh: {}, en: {}, defaultLang: 'zh' };
  var LANG_KEY = 'lh.unofficial.lang';
  var currentLang = 'zh';

  var textBindings = [];
  var htmlBindings = [];
  var contentBindings = [];
  var attrBindings = [];
  var defaults = { text: Object.create(null), html: Object.create(null), content: Object.create(null), attr: Object.create(null) };

  /* ------------------------------------------------------------------------
   * Internationalisation
   * ---------------------------------------------------------------------- */

  function snapshotDefaults() {
    var i;
    var textEls = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < textEls.length; i++) {
      var el = textEls[i];
      var key = el.getAttribute('data-i18n');
      var def = el.textContent;
      textBindings.push({ el: el, key: key, def: def });
      if (!(key in defaults.text)) defaults.text[key] = def.trim();
    }
    var htmlEls = document.querySelectorAll('[data-i18n-html]');
    for (i = 0; i < htmlEls.length; i++) {
      var hEl = htmlEls[i];
      var hKey = hEl.getAttribute('data-i18n-html');
      var hDef = hEl.innerHTML;
      htmlBindings.push({ el: hEl, key: hKey, def: hDef });
      if (!(hKey in defaults.html)) defaults.html[hKey] = hDef;
    }
    var contentEls = document.querySelectorAll('[data-i18n-content]');
    for (i = 0; i < contentEls.length; i++) {
      var cEl = contentEls[i];
      var cKey = cEl.getAttribute('data-i18n-content');
      var cDef = cEl.getAttribute('content') || '';
      contentBindings.push({ el: cEl, key: cKey, def: cDef });
      if (!(cKey in defaults.content)) defaults.content[cKey] = cDef;
    }
    var attrEls = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < attrEls.length; i++) {
      var aEl = attrEls[i];
      var pairs = (aEl.getAttribute('data-i18n-attr') || '').split(';');
      for (var j = 0; j < pairs.length; j++) {
        var pair = pairs[j].trim();
        if (!pair) continue;
        var splitAt = pair.indexOf(':');
        if (splitAt < 1) continue;
        var attr = pair.slice(0, splitAt).trim();
        var aKey = pair.slice(splitAt + 1).trim();
        var aDef = aEl.getAttribute(attr);
        if (aDef === null) aDef = '';
        attrBindings.push({ el: aEl, attr: attr, key: aKey, def: aDef });
        var mapKey = attr + ':' + aKey;
        if (!(mapKey in defaults.attr)) defaults.attr[mapKey] = aDef;
      }
    }
  }

  function readStoredLang() {
    try {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) { /* storage unavailable */ }
    return null;
  }

  function readQueryLang() {
    try {
      var q = new URL(window.location.href).searchParams.get('lang');
      if (q === 'en' || q === 'zh') return q;
    } catch (e) { /* ignore */ }
    return null;
  }

  function persistLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (e) { /* storage unavailable: language still switches for this page */ }
  }

  function syncLangControls() {
    var buttons = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      var pressed = buttons[i].getAttribute('data-lang') === currentLang;
      buttons[i].setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  }

  /* Return a string for JS-driven UI (errors, notices, busy labels, captions). */
  function t(key) {
    var lang = currentLang === 'en' ? 'en' : 'zh';
    var dict = I18N[lang] || {};
    if (lang === 'en') {
      if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
      if (key in defaults.text) return defaults.text[key];
      if (key in defaults.html) return defaults.html[key];
      if (key in defaults.attr) return defaults.attr[key];
      if (Object.prototype.hasOwnProperty.call(I18N.zh || {}, key)) return I18N.zh[key];
      return key;
    }
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (key in defaults.text) return defaults.text[key];
    if (key in defaults.html) return defaults.html[key];
    if (key in defaults.attr) return defaults.attr[key];
    if (Object.prototype.hasOwnProperty.call(I18N.en || {}, key)) return I18N.en[key];
    return key;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    var dict = I18N[currentLang] || {};
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
    document.documentElement.setAttribute('data-lang', currentLang);

    var i, b, val;
    for (i = 0; i < textBindings.length; i++) {
      b = textBindings[i];
      if (currentLang === 'en') {
        val = Object.prototype.hasOwnProperty.call(dict, b.key) ? dict[b.key] : null;
        if (val !== null) b.el.textContent = val;
        else b.el.textContent = b.def;
      } else {
        b.el.textContent = b.def;
      }
    }
    for (i = 0; i < htmlBindings.length; i++) {
      b = htmlBindings[i];
      if (currentLang === 'en') {
        val = Object.prototype.hasOwnProperty.call(dict, b.key) ? dict[b.key] : null;
        b.el.innerHTML = val !== null ? val : b.def;
      } else {
        b.el.innerHTML = b.def;
      }
    }
    for (i = 0; i < contentBindings.length; i++) {
      b = contentBindings[i];
      if (currentLang === 'en') {
        val = Object.prototype.hasOwnProperty.call(dict, b.key) ? dict[b.key] : null;
        b.el.setAttribute('content', val !== null ? val : b.def);
      } else {
        b.el.setAttribute('content', b.def);
      }
    }
    for (i = 0; i < attrBindings.length; i++) {
      b = attrBindings[i];
      if (currentLang === 'en') {
        val = Object.prototype.hasOwnProperty.call(dict, b.key) ? dict[b.key] : null;
        b.el.setAttribute(b.attr, val !== null ? val : b.def);
      } else {
        b.el.setAttribute(b.attr, b.def);
      }
    }
    syncLangControls();
    if (copyManager) copyManager.onLanguageChange();
    if (lightbox) lightbox.onLanguageChange();
  }

  function setLanguage(lang, updateUrl) {
    var next = lang === 'en' ? 'en' : 'zh';
    currentLang = next;
    persistLang(next);
    applyLanguage(next);
    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        if (next === 'en') url.searchParams.set('lang', 'en');
        else url.searchParams.delete('lang');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      } catch (e) { /* file:// or restricted history: URL stays as-is */ }
    }
    if (window.LHAuth && typeof window.LHAuth.refreshLanguage === 'function') {
      window.LHAuth.refreshLanguage();
    }
  }

  /* ------------------------------------------------------------------------
   * Header & mobile navigation
   * ---------------------------------------------------------------------- */

  function initHeader() {
    var header = document.getElementById('site-header');
    var toggle = document.getElementById('menu-toggle');
    var menu = document.getElementById('mobile-menu');

    function syncHeader() {
      if (!header) return;
      if (window.scrollY > 8) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    }

    function closeMenu(returnFocus) {
      if (!menu || menu.hidden) return;
      menu.hidden = true;
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        if (returnFocus) toggle.focus();
      }
    }

    function openMenu() {
      if (!menu || !toggle) return;
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
    }

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        if (menu.hidden) openMenu();
        else closeMenu(false);
      });

      menu.addEventListener('click', function (event) {
        var link = event.target.closest ? event.target.closest('a') : null;
        if (link) closeMenu(false);
      });

      document.addEventListener('pointerdown', function (event) {
        if (menu.hidden) return;
        var target = event.target;
        if (menu.contains(target) || toggle.contains(target)) return;
        closeMenu(false);
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !menu.hidden) {
          closeMenu(true);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1100 && !menu.hidden) closeMenu(false);
      });
    }

    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
   * Screenshot tabs
   * ---------------------------------------------------------------------- */

  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.shot-tab'));
    if (!tabs.length) return;

    function activate(tab, moveFocus) {
      for (var i = 0; i < tabs.length; i++) {
        var t = tabs[i];
        var selected = t === tab;
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      }
      if (moveFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activate(tab, false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === 'Home') next = tabs[0];
        else if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          activate(next, true);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
   * Screenshot lightbox
   * ---------------------------------------------------------------------- */

  var lightbox = null;

  function initLightbox() {
    var dialog = document.getElementById('lightbox');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    var img = document.getElementById('lightbox-img');
    var titleEl = document.getElementById('lightbox-title');
    var descEl = document.getElementById('lightbox-desc');
    var counterEl = document.getElementById('lightbox-counter');
    var groupEl = document.getElementById('lightbox-group');
    var original = document.getElementById('lightbox-original');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    var shots = Array.prototype.slice.call(document.querySelectorAll('[data-shot]'));
    var currentGroup = 'desktop';
    var items = [];
    var index = 0;
    var lastTrigger = null;

    function sceneKey(shot) {
      return 'shot.' + shot.getAttribute('data-shot');
    }

    function groupLabel(group) {
      return t(group === 'android' ? 'lightbox.groupAndroid' : 'lightbox.groupDesktop');
    }

    function render() {
      if (!items.length) return;
      var shot = items[index];
      var sourceImg = shot.querySelector('img');
      var src = sourceImg ? sourceImg.getAttribute('src') : '';
      var title = t(sceneKey(shot) + '.title');
      var desc = t(sceneKey(shot) + '.desc');
      if (img) {
        if (img.getAttribute('src') !== src) img.setAttribute('src', src);
        img.setAttribute('alt', title + ' — ' + desc);
      }
      if (titleEl) titleEl.textContent = title;
      if (descEl) descEl.textContent = desc;
      if (counterEl) counterEl.textContent = (index + 1) + ' / ' + items.length;
      if (groupEl) groupEl.textContent = groupLabel(currentGroup);
      if (original) original.setAttribute('href', src);
    }

    function openFrom(trigger) {
      lastTrigger = trigger;
      currentGroup = trigger.getAttribute('data-group') || 'desktop';
      items = shots.filter(function (shot) {
        return shot.getAttribute('data-group') === currentGroup;
      });
      index = items.indexOf(trigger);
      if (index < 0) index = 0;
      render();
      document.body.classList.add('modal-open');
      dialog.showModal();
    }

    function close() {
      if (dialog.open) dialog.close();
    }

    function step(delta) {
      if (!items.length) return;
      index = (index + delta + items.length) % items.length;
      render();
    }

    shots.forEach(function (shot) {
      shot.addEventListener('click', function () {
        openFrom(shot);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) close();
    });

    dialog.addEventListener('keydown', function (event) {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        index = 0;
        render();
      } else if (event.key === 'End') {
        event.preventDefault();
        index = items.length - 1;
        render();
      }
    });

    dialog.addEventListener('close', function () {
      document.body.classList.remove('modal-open');
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
      lastTrigger = null;
    });

    lightbox = {
      onLanguageChange: function () {
        if (dialog.open) render();
      }
    };
  }

  /* ------------------------------------------------------------------------
   * SHA-256 copy buttons
   * ---------------------------------------------------------------------- */

  var copyManager = null;

  function initCopyButtons() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.copy-btn'));
    var status = document.getElementById('copy-status');
    var announceTimer = null;
    if (!buttons.length) return;

    function legacyCopy(value) {
      var helper = document.createElement('textarea');
      helper.className = 'copy-helper';
      helper.setAttribute('readonly', '');
      helper.setAttribute('aria-hidden', 'true');
      helper.value = value;
      document.body.appendChild(helper);
      var ok = false;
      try {
        helper.focus();
        helper.select();
        helper.setSelectionRange(0, value.length);
        ok = document.execCommand('copy');
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(helper);
      return ok;
    }

    function announce(message) {
      if (!status) return;
      if (announceTimer) window.clearTimeout(announceTimer);
      status.textContent = '';
      announceTimer = window.setTimeout(function () {
        announceTimer = null;
        status.textContent = message;
      }, 30);
    }

    function paint(btn, mode) {
      var label = btn.querySelector('.copy-label');
      btn.classList.toggle('is-copied', mode === 'copied');
      btn.classList.toggle('is-failed', mode === 'failed');
      if (label) {
        if (mode === 'copied') label.textContent = t('download.copied');
        else if (mode === 'failed') label.textContent = t('download.copyFailed');
        else label.textContent = t('download.copy');
      }
    }

    buttons.forEach(function (btn) {
      var timer = null;
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-copy') || '';
        var done = function (ok) {
          if (timer) window.clearTimeout(timer);
          paint(btn, ok ? 'copied' : 'failed');
          announce(ok ? t('download.copyAnnounce') : t('download.copyFailAnnounce'));
          timer = window.setTimeout(function () {
            paint(btn, null);
            timer = null;
          }, 2400);
        };

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
          navigator.clipboard.writeText(value).then(function () {
            done(true);
          }).catch(function () {
            done(legacyCopy(value));
          });
        } else {
          done(legacyCopy(value));
        }
      });
    });

    copyManager = {
      onLanguageChange: function () {
        if (announceTimer) {
          window.clearTimeout(announceTimer);
          announceTimer = null;
        }
        if (status) status.textContent = '';
        buttons.forEach(function (btn) {
          if (btn.classList.contains('is-copied')) paint(btn, 'copied');
          else if (btn.classList.contains('is-failed')) paint(btn, 'failed');
          else paint(btn, null);
        });
      }
    };
  }

  /* ------------------------------------------------------------------------
   * Boot
   * ---------------------------------------------------------------------- */

  function boot() {
    snapshotDefaults();

    var queryLang = readQueryLang();
    var storedLang = readStoredLang();
    var initial = queryLang || storedLang || I18N.defaultLang || 'zh';
    currentLang = initial === 'en' ? 'en' : 'zh';
    if (queryLang) persistLang(currentLang);

    applyLanguage(currentLang);
    initHeader();
    initTabs();
    initLightbox();
    initCopyButtons();
    // Re-apply language-dependent dynamic labels after managers are registered.
    if (copyManager) copyManager.onLanguageChange();

    document.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('[data-lang]') : null;
      if (!btn) return;
      var lang = btn.getAttribute('data-lang');
      if (lang !== 'en' && lang !== 'zh') return;
      if (lang === currentLang) {
        // Still persist in case storage was unavailable before.
        persistLang(lang);
        return;
      }
      setLanguage(lang, true);
    });
  }

  window.LHSite = {
    t: t,
    getLang: function () { return currentLang; },
    setLanguage: setLanguage
  };

  boot();
})();
