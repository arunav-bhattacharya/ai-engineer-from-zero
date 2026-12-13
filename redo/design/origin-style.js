/* The Origin page controls: the Style menu, the "On this page" button, the copy buttons and the top bar.
   The Style menu sets attributes on <html>: data-theme, data-accent, data-tone (paper colour), data-paper (texture),
   data-toc. It sets two numbers as variables: --fs (text size, 1 is 100%) and --tw (text weight). It sets the font
   variables: --font-text with --font-display (one choice for titles and text), --font-diagram and --font-mono.
   The choices are kept in this browser.
   The top bar moves away when the reader scrolls down. It comes back on a scroll up, or when the pointer touches the top edge.
   Use:  OriginStyle.init({ button: element, tocButton: element })  then  OriginStyle.ready.then(draw)  and  OriginStyle.on(draw).
   A page can also set a choice in its address, for example ?theme=dark&paper=grain&accent=teal&size=110&weight=450. */
(function (root) {
  'use strict';
  var html = document.documentElement;

  /* ---------- fonts: the same list as the Style menu of the main site (redo/site/style.js), plus two title faces ---------- */
  // [name, group, Google axis, local stack]. A face with a local stack is never downloaded: it shows only where it is installed.
  var SF_MONO = '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    SF_PRO_V = '"SF Pro", "SF Pro Text", -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, sans-serif',
    SF_PRO = '"SF Pro Display", -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, sans-serif',
    SF_ROUND = '"SF Pro Rounded", ui-rounded, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    A_SANS = '"Anthropic Sans", anthropicSans, -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, sans-serif',
    A_SERIF = '"Anthropic Serif", anthropicSerif, Georgia, "Times New Roman", serif',
    SYS_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    PROXIMA = '"Proxima Nova", proxima-nova, "Helvetica Neue", Arial, system-ui, sans-serif',
    BENTON = '"Benton Sans", BentonSans, benton-sans, "Helvetica Neue", Arial, system-ui, sans-serif',
    PALATINO = 'Palatino, "Palatino Linotype", "Book Antiqua", "URW Palladio L", P052, Georgia, serif',
    NEW_YORK = '"New York", ui-serif, Georgia, serif',
    IOWAN = '"Iowan Old Style", "Iowan", Palatino, "Palatino Linotype", Georgia, serif';
  var FONTS = [
    ['JetBrains Mono', 'Mono', 'wght@400..800'], ['SF Mono', 'Mono', '', SF_MONO], ['Google Sans Code', 'Mono', 'wght@300..800'], ['IBM Plex Mono', 'Mono', 'wght@400;500;600;700'], ['Space Mono', 'Mono', 'wght@400;700'],
    ['DM Mono', 'Mono', 'wght@400;500'], ['Geist Mono', 'Mono', 'wght@400..800'], ['Fira Code', 'Mono', 'wght@400..700'], ['Red Hat Mono', 'Mono', 'wght@400..700'],
    ['Source Code Pro', 'Mono', 'wght@400..800'], ['Martian Mono', 'Mono', 'wght@400..800'], ['Azeret Mono', 'Mono', 'wght@400..800'], ['Spline Sans Mono', 'Mono', 'wght@400..700'], ['Victor Mono', 'Mono', 'wght@400..700'], ['Ubuntu Mono', 'Mono', 'wght@400;700'],
    ['Sans-serif', 'Sans', '', SYS_SANS], ['SF Pro', 'Sans', '', SF_PRO_V], ['SF Pro Display', 'Sans', '', SF_PRO], ['Proxima Nova', 'Sans', '', PROXIMA], ['Benton Sans', 'Sans', '', BENTON], ['Inter', 'Sans', 'wght@400..800'], ['Space Grotesk', 'Sans', 'wght@400..700'], ['Outfit', 'Sans', 'wght@400..800'], ['Manrope', 'Sans', 'wght@400..800'],
    ['Plus Jakarta Sans', 'Sans', 'wght@400..800'], ['Instrument Sans', 'Sans', 'wght@400..700'], ['Archivo', 'Sans', 'wght@400..800'],
    ['Atkinson Hyperlegible Next', 'Sans', 'wght@400..800'], ['Source Sans 3', 'Sans', 'wght@400..800'], ['IBM Plex Sans', 'Sans', 'wght@400..700'], ['Public Sans', 'Sans', 'wght@400..800'], ['Nunito Sans', 'Sans', 'wght@400..800'], ['Lato', 'Sans', 'wght@400;700'],
    ['Open Sans', 'Sans', 'wght@400..800'], ['Readex Pro', 'Sans', 'wght@400..700'], ['Hanken Grotesk', 'Sans', 'wght@400..800'], ['Libre Franklin', 'Sans', 'wght@400..800'], ['Noto Sans', 'Sans', 'wght@400..800'],
    ['DM Sans', 'Sans', 'wght@400..800'], ['Sora', 'Sans', 'wght@400..800'], ['Lexend', 'Sans', 'wght@400..800'], ['Figtree', 'Sans', 'wght@400..800'], ['Work Sans', 'Sans', 'wght@400..800'], ['Rubik', 'Sans', 'wght@400..800'],
    ['Google Sans Flex', 'Sans', 'wght@400..800'], ['Roboto', 'Sans', 'wght@400..800'], ['Fira Sans', 'Sans', 'wght@400;500;600;700;800'], ['PT Sans', 'Sans', 'wght@400;700'],
    ['Commissioner', 'Sans', 'wght@400..800'], ['Andika', 'Sans', 'wght@400;700'], ['Kanchenjunga', 'Sans', 'wght@400;500;600;700'], ['Livvic', 'Sans', 'wght@400;500;600;700'],
    ['Imprima', 'Sans', ''], ['Lunasima', 'Sans', 'wght@400;700'], ['Pavanam', 'Sans', ''],
    ['Comfortaa', 'Rounded', 'wght@400..700'], ['SF Pro Rounded', 'Rounded', '', SF_ROUND], ['Nunito', 'Rounded', 'wght@400..800'], ['Quicksand', 'Rounded', 'wght@400..700'], ['Fredoka', 'Rounded', 'wght@400..700'], ['Varela Round', 'Rounded', ''],
    ['M PLUS Rounded 1c', 'Rounded', 'wght@400;500;700;800'], ['Baloo 2', 'Rounded', 'wght@400..800'], ['Gowun Dodum', 'Rounded', ''], ['Manjari', 'Rounded', 'wght@400;700'], ['Zen Maru Gothic', 'Rounded', 'wght@400;500;700;900'],
    ['New York', 'Serif', '', NEW_YORK], ['Iowan Old Style', 'Serif', '', IOWAN], ['Palatino', 'Serif', '', PALATINO], ['Newsreader', 'Serif', 'opsz,wght@6..72,400..800'], ['Fraunces', 'Serif', 'wght@400..800'], ['Source Serif 4', 'Serif', 'wght@400..800'], ['IBM Plex Serif', 'Serif', 'wght@400;700'], ['Young Serif', 'Serif', ''],
    ['Lora', 'Serif', 'wght@400..700'], ['Merriweather', 'Serif', 'wght@400;700'], ['Roboto Slab', 'Serif', 'wght@400..800'], ['Zilla Slab', 'Serif', 'wght@400;500;600;700'], ['Bitter', 'Serif', 'wght@400..800'],
    ['Literata', 'Serif', 'opsz,wght@7..72,400..800'], ['Charis SIL', 'Serif', 'wght@400;700'], ['Crimson Pro', 'Serif', 'wght@400..800'], ['EB Garamond', 'Serif', 'wght@400..800'], ['Libre Baskerville', 'Serif', 'wght@400;700'], ['Spectral', 'Serif', 'wght@400;500;600;700'],
    ['Alegreya', 'Serif', 'wght@400..800'], ['PT Serif', 'Serif', 'wght@400;700'], ['Vollkorn', 'Serif', 'wght@400..800'], ['Gelasio', 'Serif', 'wght@400..700'], ['Noto Serif', 'Serif', 'wght@400..800'],
    ['Caveat', 'Hand', 'wght@400..700'], ['Kalam', 'Hand', 'wght@400;700'], ['Patrick Hand', 'Hand', ''], ['Architects Daughter', 'Hand', ''],
    ['Shantell Sans', 'Hand', 'wght@400..800'], ['Gochi Hand', 'Hand', ''], ['Indie Flower', 'Hand', ''], ['Gaegu', 'Hand', 'wght@400;700'],
    ['Playpen Sans', 'Hand', 'wght@400..800'], ['Mali', 'Hand', 'wght@400;500;600;700'], ['Klee One', 'Hand', 'wght@400;600'],
    ['Cause', 'Hand', 'wght@400..800'], ['Delius', 'Hand', ''], ['Iansui', 'Hand', '']
  ];
  FONTS.push(['Grandstander', 'Rounded', 'wght@400..800'], ['Bricolage Grotesque', 'Sans', 'opsz,wght@12..96,400..800']);
  var FALLBACK = { Mono: 'ui-monospace, monospace', Sans: 'system-ui, sans-serif', Rounded: 'system-ui, sans-serif', Serif: 'Georgia, serif', Hand: '"Atkinson Hyperlegible Next", system-ui, sans-serif' };
  var info = function (name) { for (var i = 0; i < FONTS.length; i++) if (FONTS[i][0] === name) return FONTS[i]; return null; };
  var stack = function (name) { var f = info(name); return f[3] || '"' + name + '", ' + FALLBACK[f[1]]; };

  // How a title face fits: weight, tracking factor, extra line height, size factor. By group, then by face.
  var FIT_GROUP = { Hand: [700, 0, 0.16, 0.94], Rounded: [700, 0.3, 0.08, 1], Sans: [700, 1, 0, 1], Serif: [600, 0.6, 0.04, 1], Mono: [700, 0, 0.1, 0.84] };
  var FIT = { 'Mali': [700, 0, 0.16, 0.94], 'Playpen Sans': [700, 0, 0.14, 0.9], 'Shantell Sans': [700, 0, 0.1, 0.95], 'Caveat': [700, 0, 0.06, 1.2], 'Kalam': [700, 0, 0.14, 1],
    'Patrick Hand': [400, 0, 0.1, 1.1], 'Baloo 2': [700, 0.3, 0.1, 1.04], 'Fredoka': [600, 0.3, 0.08, 1], 'Nunito': [800, 0.6, 0.06, 1], 'Comfortaa': [700, 0.3, 0.1, 0.92],
    'Bricolage Grotesque': [700, 1, 0, 1], 'Fraunces': [600, 0.6, 0.04, 1] };
  var fit = function (name) { return FIT[name] || FIT_GROUP[info(name)[1]]; };

  var ACCENTS = [['marigold', 'Marigold', '#F5B400'], ['coral', 'Coral', '#FF7A59'], ['teal', 'Teal', '#2CC5A0'], ['cobalt', 'Cobalt', '#5B95FF'], ['violet', 'Violet', '#9C82F5'], ['pink', 'Pink', '#FF7FB0']];
  var PAPERS = [['plain', 'Plain'], ['grain', 'Grain'], ['fibre', 'Fibre'], ['speckle', 'Speckle'], ['linen', 'Linen'], ['laid', 'Laid'], ['grid', 'Grid'], ['iso', 'Iso']];
  var TONES = [['warm', 'Warm white'], ['white', 'Pure white']];
  // two sliders: [least, most, step]. Size is a percent of the normal size. Weight is a font weight.
  var SIZE = [85, 130, 5], WEIGHT = [200, 600, 10];
  var WEIGHT_NAMES = { light: 300, regular: 400, medium: 500, bold: 600 };   // the names of draft 0.4 still work
  // which font groups each job offers, best first
  // "Text" is one choice for titles and running text. The default is a pair: Mali titles with Atkinson text.
  var JOBS = [
    ['text', 'Text', ['Sans', 'Serif', 'Rounded', 'Hand', 'Mono']],
    ['diagram', 'Diagrams', ['Sans', 'Rounded', 'Hand', 'Serif', 'Mono']],
    ['code', 'Code', ['Mono']]
  ];
  var VARS = { title: '--font-display', text: '--font-text', diagram: '--font-diagram', code: '--font-mono' };
  // BASE is what origin.css gives with no attribute. DEF is the default of this course:
  // BASE, or what the page sets in window.OriginDefaults before this script loads.
  var BASE = { theme: 'light', accent: 'marigold', tone: 'warm', paper: 'plain', size: 100, weight: 400, toc: 'on', title: 'Mali', text: 'Atkinson Hyperlegible Next', diagram: 'Atkinson Hyperlegible Next', code: 'JetBrains Mono' };
  var DEF = {};

  /* ---------- state ---------- */
  var KEY = 'origin-style-2', st = {}, fns = [], k;
  for (k in BASE) DEF[k] = BASE[k];
  var own = root.OriginDefaults || {};
  for (k in BASE) if (valid(k, own[k])) DEF[k] = clean(k, own[k]);
  for (k in DEF) st[k] = DEF[k];
  try { var saved = JSON.parse(localStorage.getItem(KEY)) || {}; for (k in DEF) if (valid(k, saved[k])) st[k] = clean(k, saved[k]); } catch (e) { /* storage is optional */ }
  location.search.replace(/[?&]([a-z]+)=([^&]+)/g, function (_, key, v) { v = decodeURIComponent(v.replace(/\+/g, ' ')); if (valid(key, v)) st[key] = clean(key, v); });
  function valid(key, v) {
    if (v == null || !(key in BASE)) return false;
    if (key === 'theme') return v === 'light' || v === 'dark';
    if (key === 'accent') return ACCENTS.some(function (a) { return a[0] === v; });
    if (key === 'paper') return PAPERS.some(function (p) { return p[0] === v; });
    if (key === 'tone') return v === 'warm' || v === 'white';
    if (key === 'size' || key === 'weight') { var lim = key === 'size' ? SIZE : WEIGHT, n = clean(key, v); return n === n && n >= lim[0] && n <= lim[1]; }
    if (key === 'toc') return v === 'on' || v === 'off';
    var f = info(v); return !!f && (key !== 'code' || f[1] === 'Mono');
  }
  // a slider value is a number: it can come as text from the address or from a slider
  function clean(key, v) { return key === 'size' ? Number(v) : key === 'weight' ? (v in WEIGHT_NAMES ? WEIGHT_NAMES[v] : Number(v)) : v; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage is optional */ } }
  function emit(what) { fns.forEach(function (f) { try { f(what); } catch (e) { if (root.console) console.error(e); } }); }

  /* ---------- font loading ---------- */
  var loaded = { 'Mali': 1, 'Atkinson Hyperlegible Next': 1, 'JetBrains Mono': 1 };   // the page links these three itself
  function loadFont(name) {
    var f = info(name);
    if (!f || f[3] || !document.fonts) return Promise.resolve();
    if (!loaded[name]) {
      loaded[name] = 1;
      var l = document.createElement('link'); l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + (f[2] ? ':' + f[2] : '') + '&display=swap';
      document.head.appendChild(l);
      loaded[name] = new Promise(function (res) { l.onload = res; l.onerror = res; });
    }
    return Promise.resolve(loaded[name]).then(function () {
      return Promise.all([400, 500, 600, 700].map(function (w) { return document.fonts.load(w + ' 16px "' + name + '"'); }));
    }).catch(function () { /* the fallback in the stack shows */ });
  }

  /* ---------- put the choices on the page ---------- */
  function apply() {
    html.setAttribute('data-theme', st.theme);
    if (st.accent === BASE.accent) html.removeAttribute('data-accent'); else html.setAttribute('data-accent', st.accent);
    if (st.paper === BASE.paper) html.removeAttribute('data-paper'); else html.setAttribute('data-paper', st.paper);
    if (st.tone === BASE.tone) html.removeAttribute('data-tone'); else html.setAttribute('data-tone', st.tone);
    if (st.size === BASE.size) html.style.removeProperty('--fs'); else html.style.setProperty('--fs', st.size / 100);
    if (st.weight === BASE.weight) html.style.removeProperty('--tw'); else html.style.setProperty('--tw', st.weight);
    if (st.toc === BASE.toc) html.removeAttribute('data-toc'); else html.setAttribute('data-toc', st.toc);
    for (var job in VARS) {
      if (st[job] === BASE[job]) html.style.removeProperty(VARS[job]);
      else html.style.setProperty(VARS[job], stack(st[job]) + (job === 'title' ? ', "Atkinson Hyperlegible Next", system-ui, sans-serif' : ''));
    }
    var ft = fit(st.title);
    ['--dw', '--dt', '--dlh', '--ds'].forEach(function (v, i) { if (st.title === BASE.title) html.style.removeProperty(v); else html.style.setProperty(v, ft[i]); });
    sync();
  }
  function set(key, v) {
    if (!valid(key, v)) return Promise.resolve();
    st[key] = clean(key, v);
    if (key === 'text') st.title = v === DEF.text ? DEF.title : v;   // titles follow the text font; the default text font brings the default title font back
    save();
    var isFont = key in VARS;
    return (isFont ? Promise.all([loadFont(v), loadFont(st.title)]) : Promise.resolve()).then(function () { apply(); emit(isFont ? 'font' : key); });
  }
  function reset() { for (var key in DEF) st[key] = DEF[key]; save(); apply(); emit('reset'); }

  /* ---------- the menu ---------- */
  var panel = null, parts = {};
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var a in (attrs || {})) { if (a === 'text') e.textContent = attrs[a]; else e.setAttribute(a, attrs[a]); }
    (kids || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }
  function build() {
    var kids = [];
    kids.push(h('h3', { text: 'Theme' }));
    parts.theme = ['light', 'dark'].map(function (t) { var b = h('button', { type: 'button', text: t === 'light' ? 'Light' : 'Dark' }); b.addEventListener('click', function () { set('theme', t); }); return [t, b]; });
    kids.push(h('div', { class: 'o-style__seg' }, parts.theme.map(function (p) { return p[1]; })));
    kids.push(h('h3', { text: 'Accent' }));
    parts.accent = ACCENTS.map(function (a) { var b = h('button', { type: 'button', title: a[1], 'aria-label': 'Accent: ' + a[1], style: 'background:' + a[2] }); b.addEventListener('click', function () { set('accent', a[0]); }); return [a[0], b]; });
    kids.push(h('div', { class: 'o-style__sw' }, parts.accent.map(function (p) { return p[1]; })));
    var seg = function (key, list) {
      parts[key] = list.map(function (t) { var b = h('button', { type: 'button', text: t[1] }); b.addEventListener('click', function () { set(key, t[0]); }); return [t[0], b]; });
      return h('div', { class: 'o-style__seg' }, parts[key].map(function (p) { return p[1]; }));
    };
    kids.push(h('h3', { text: 'Paper colour' }), seg('tone', TONES));
    kids.push(h('h3', { text: 'Paper texture' }));
    parts.paper = PAPERS.map(function (p) { var b = h('button', { type: 'button' }, [h('b', { class: 'o-paper--' + p[0] }), document.createTextNode(p[1])]); b.addEventListener('click', function () { set('paper', p[0]); }); return [p[0], b]; });
    kids.push(h('div', { class: 'o-style__paper' }, parts.paper.map(function (p) { return p[1]; })));
    var range = function (key, lim, label, a, b) {
      var out = h('output'), head = h('h3', { text: label }, [out]);
      var inp = h('input', { type: 'range', min: lim[0], max: lim[1], step: lim[2], 'aria-label': label });
      inp.addEventListener('input', function () { set(key, inp.value); });
      parts[key] = { input: inp, out: out, lim: lim };
      kids.push(head, h('div', { class: 'o-style__range' }, [h('span', { text: 'A', style: a, 'aria-hidden': 'true' }), inp, h('span', { text: 'A', style: b, 'aria-hidden': 'true' })]));
    };
    range('size', SIZE, 'Text size', 'font-size:12px;font-weight:600', 'font-size:19px;font-weight:600');
    range('weight', WEIGHT, 'Text weight', 'font-size:16px;font-weight:300', 'font-size:16px;font-weight:800');
    kids.push(h('h3', { text: 'Fonts' }));
    parts.fonts = {};
    JOBS.forEach(function (j) {
      var sel = h('select', { 'aria-label': j[1] + ' font' });
      j[2].forEach(function (grp) {
        var og = h('optgroup', { label: grp });
        FONTS.filter(function (f) { return f[1] === grp; }).map(function (f) { return f[0]; }).sort().forEach(function (n) { og.appendChild(h('option', { value: n, text: n + (n === DEF[j[0]] ? ' (default)' : '') })); });
        sel.appendChild(og);
      });
      sel.addEventListener('change', function () { set(j[0], sel.value); });
      parts.fonts[j[0]] = sel;
      kids.push(h('label', { class: 'o-style__font' }, [h('span', { text: j[1] }), sel]));
    });
    var r = h('button', { type: 'button', class: 'o-style__reset', text: 'Reset to the Origin defaults' });
    r.addEventListener('click', reset);
    kids.push(r);
    panel = h('div', { class: 'o-style', id: 'o-style', role: 'dialog', 'aria-label': 'Style', hidden: '' }, kids);
    return panel;
  }
  function sync() {
    if (!panel) return;
    ['theme', 'accent', 'tone', 'paper'].forEach(function (key) { parts[key].forEach(function (p) { p[1].setAttribute('aria-pressed', String(p[0] === st[key])); }); });
    ['size', 'weight'].forEach(function (key) {
      var p = parts[key], f = (st[key] - p.lim[0]) / (p.lim[1] - p.lim[0]);
      p.input.value = st[key]; p.out.textContent = key === 'size' ? st.size + '%' : String(st.weight);
      p.input.style.setProperty('--p', 'calc(9px + (100% - 18px) * ' + f.toFixed(4) + ')');   // the track is filled up to the middle of the knob
    });
    for (var job in parts.fonts) parts.fonts[job].value = st[job];
  }
  function init(o) {
    var btn = o && o.button;
    if (btn) {
      (btn.parentNode || document.body).appendChild(build());
      btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-controls', 'o-style'); btn.setAttribute('aria-expanded', 'false');
      var open = function (on) { panel.hidden = !on; btn.setAttribute('aria-expanded', String(on)); };
      btn.addEventListener('click', function (e) { e.stopPropagation(); open(panel.hidden); });
      document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target)) open(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); btn.focus(); } });
    }
    // The "On this page" button. On a wide screen it shows or hides the column. On a small screen it opens the list as a panel.
    var tb = o && o.tocButton;
    if (tb) {
      var small = function () { return !!root.matchMedia && root.matchMedia('(max-width: 900px)').matches; };
      var show = function () { tb.setAttribute('aria-pressed', String(small() ? html.hasAttribute('data-toc-open') : st.toc === 'on')); };
      tb.addEventListener('click', function (e) {
        e.stopPropagation();
        if (small()) { html.toggleAttribute('data-toc-open'); show(); } else set('toc', st.toc === 'on' ? 'off' : 'on');
      });
      document.addEventListener('click', function () { if (html.hasAttribute('data-toc-open')) { html.removeAttribute('data-toc-open'); show(); } });
      fns.push(show); root.addEventListener('resize', show); show();
    }
    // The top bar. It moves away on a scroll down. It comes back on a scroll up, when the pointer touches the top edge,
    // or when a key press puts the focus in it. It stays while a menu is open. Pass bar: false to keep it in place.
    var bar = o && 'bar' in o ? o.bar : document.querySelector('.o-top');
    if (bar) {
      var nav = '', lastY = root.pageYOffset, waiting = false;
      var navSet = function (v) { if (v === nav) return; nav = v; if (v) html.setAttribute('data-nav', v); else html.removeAttribute('data-nav'); };
      var keys = false;   // true while the reader uses the keyboard: then a focused button in the bar keeps the bar in view
      document.addEventListener('keydown', function () { keys = true; });
      ['wheel', 'touchstart', 'mousedown'].forEach(function (ev) { root.addEventListener(ev, function () { keys = false; }, { passive: true }); });
      var held = function () { return (panel && !panel.hidden) || html.hasAttribute('data-toc-open') || (keys && bar.contains(document.activeElement)); };
      var onScroll = function () {
        waiting = false;
        var y = Math.max(0, root.pageYOffset), d = y - lastY;
        if (y < 72) { navSet(''); lastY = y; return; }   // near the top of the page the bar is in its own place
        if (Math.abs(d) < 6) return;
        if (d < 0) navSet('float'); else if (!held()) navSet('hide');
        lastY = y;
      };
      root.addEventListener('scroll', function () { if (!waiting) { waiting = true; root.requestAnimationFrame(onScroll); } }, { passive: true });
      document.addEventListener('mousemove', function (e) { if (nav === 'hide' && e.clientY <= 10) navSet('float'); });
      html.addEventListener('mouseleave', function (e) { if (nav === 'hide' && e.clientY <= 0) navSet('float'); });
      bar.addEventListener('focusin', function () { if (nav === 'hide') navSet('float'); });
    }
    // Copy buttons: every button in the bar of a code block copies the code under it.
    Array.prototype.forEach.call(document.querySelectorAll('.o-code__bar button'), function (btn) {
      btn.addEventListener('click', function () {
        var pre = btn.closest('.o-code').querySelector('pre'), lines = pre.querySelectorAll('span.l');
        var text = lines.length ? Array.prototype.map.call(lines, function (l) { return l.textContent.replace(/^ $/, ''); }).join('\n') : pre.textContent;
        var done = function () {
          btn.classList.add('is-done'); btn.setAttribute('aria-label', 'Copied');
          setTimeout(function () { btn.classList.remove('is-done'); btn.setAttribute('aria-label', 'Copy code'); }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { /* no clipboard here */ });
      });
    });
    apply();
  }

  apply();   // before the first paint, so the page does not flash the defaults
  var ready = Promise.all([st.title, st.text, st.diagram, st.code].map(loadFont)).then(function () { return document.fonts ? document.fonts.ready : null; });
  root.OriginStyle = { init: init, on: function (f) { fns.push(f); }, set: set, reset: reset, get: function () { var c = {}; for (var key in st) c[key] = st[key]; return c; },
    ready: ready, load: loadFont, stack: stack, fit: fit, FONTS: FONTS, ACCENTS: ACCENTS, PAPERS: PAPERS, TONES: TONES, SIZE: SIZE, WEIGHT: WEIGHT, DEFAULTS: DEF };
})(window);
