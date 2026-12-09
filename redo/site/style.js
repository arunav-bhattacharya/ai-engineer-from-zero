/* The Style menu: light or dark theme, fonts, text size and colour palettes. The lesson pages and the landing page share
   this file, so a choice made on one page shows on every page. The choices are kept in this browser: afz-theme,
   afz-font2, afz-tsize and afz-palette.
   A page needs: style.css after ds.css; the markup of stylepop.html in its header, inside an element with class
   style-wrap (the popover opens below it); and this file, then afzStyle.init(), before the page draws a diagram.
   init() puts the saved choices on the page, sets IsoDiagram.measure (labels are measured in the chosen diagram font)
   and starts the menu. on(fn) calls fn(what) after each change, what being 'theme', 'palette', 'font', 'size' or
   'reset', so the page can draw its diagrams again (and, on 'reset', reset its own choices). It takes no lesson data. */
(function () {
  if (window.afzStyle) return;
  var $ = function (id) { return document.getElementById(id); };
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var html = document.documentElement, fns = [], started = false, ui = false, D = null;
  function emit(what) { fns.forEach(function (f) { try { f(what); } catch (e) { if (window.console) console.error(e); } }); }

  /* ---------------- Fonts ---------------- */
  // [name, group, Google axis, local stack, owner]. Local faces have a local stack and are never downloaded: Apple's licence
  // does not allow serving its fonts (SF, New York, Iowan) as web fonts, Proxima Nova is a paid font, and Palatino and
  // Sans-serif are the system's own faces. They show on devices with the fonts installed; other devices get the fallback in the stack.
  var SF_MONO = '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    SF_PRO_V = '"SF Pro", "SF Pro Text", -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, sans-serif',
    SF_PRO = '"SF Pro Display", -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, sans-serif',
    SF_ROUND = '"SF Pro Rounded", ui-rounded, -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    A_SANS = '"Anthropic Sans", anthropicSans, -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", Roboto, sans-serif',
    A_SERIF = '"Anthropic Serif", anthropicSerif, Georgia, "Times New Roman", serif',
    SYS_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    PROXIMA = '"Proxima Nova", proxima-nova, "Helvetica Neue", Arial, system-ui, sans-serif',
    PALATINO = 'Palatino, "Palatino Linotype", "Book Antiqua", "URW Palladio L", P052, Georgia, serif',
    NEW_YORK = '"New York", ui-serif, Georgia, serif',
    IOWAN = '"Iowan Old Style", "Iowan", Palatino, "Palatino Linotype", Georgia, serif';
  var FONTS = [
    ['JetBrains Mono', 'Mono', 'wght@400..800'], ['SF Mono', 'Mono', '', SF_MONO], ['Google Sans Code', 'Mono', 'wght@300..800'], ['IBM Plex Mono', 'Mono', 'wght@400;500;600;700'], ['Space Mono', 'Mono', 'wght@400;700'],
    ['DM Mono', 'Mono', 'wght@400;500'], ['Geist Mono', 'Mono', 'wght@400..800'], ['Fira Code', 'Mono', 'wght@400..700'], ['Red Hat Mono', 'Mono', 'wght@400..700'],
    ['Source Code Pro', 'Mono', 'wght@400..800'], ['Martian Mono', 'Mono', 'wght@400..800'], ['Azeret Mono', 'Mono', 'wght@400..800'], ['Spline Sans Mono', 'Mono', 'wght@400..700'], ['Victor Mono', 'Mono', 'wght@400..700'], ['Ubuntu Mono', 'Mono', 'wght@400;700'],
    ['Sans-serif', 'Sans', '', SYS_SANS, 'System font'], ['SF Pro', 'Sans', '', SF_PRO_V], ['SF Pro Display', 'Sans', '', SF_PRO], ['Proxima Nova', 'Sans', '', PROXIMA, 'Paid font'], ['Inter', 'Sans', 'wght@400..800'], ['Space Grotesk', 'Sans', 'wght@400..700'], ['Outfit', 'Sans', 'wght@400..800'], ['Manrope', 'Sans', 'wght@400..800'],
    ['Plus Jakarta Sans', 'Sans', 'wght@400..800'], ['Instrument Sans', 'Sans', 'wght@400..700'], ['Archivo', 'Sans', 'wght@400..800'],
    ['Atkinson Hyperlegible Next', 'Sans', 'wght@400..800'], ['Source Sans 3', 'Sans', 'wght@400..800'], ['IBM Plex Sans', 'Sans', 'wght@400..700'], ['Public Sans', 'Sans', 'wght@400..800'], ['Nunito Sans', 'Sans', 'wght@400..800'], ['Lato', 'Sans', 'wght@400;700'],
    ['Open Sans', 'Sans', 'wght@400..800'], ['Readex Pro', 'Sans', 'wght@400..700'], ['Hanken Grotesk', 'Sans', 'wght@400..800'], ['Libre Franklin', 'Sans', 'wght@400..800'], ['Noto Sans', 'Sans', 'wght@400..800'],
    ['DM Sans', 'Sans', 'wght@400..800'], ['Sora', 'Sans', 'wght@400..800'], ['Lexend', 'Sans', 'wght@400..800'], ['Figtree', 'Sans', 'wght@400..800'], ['Work Sans', 'Sans', 'wght@400..800'], ['Rubik', 'Sans', 'wght@400..800'],
    ['Comfortaa', 'Rounded', 'wght@400..700'], ['SF Pro Rounded', 'Rounded', '', SF_ROUND], ['Nunito', 'Rounded', 'wght@400..800'], ['Quicksand', 'Rounded', 'wght@400..700'], ['Fredoka', 'Rounded', 'wght@400..700'], ['Varela Round', 'Rounded', ''],
    ['M PLUS Rounded 1c', 'Rounded', 'wght@400;500;700;800'], ['Baloo 2', 'Rounded', 'wght@400..800'],
    ['New York', 'Serif', '', NEW_YORK], ['Iowan Old Style', 'Serif', '', IOWAN], ['Palatino', 'Serif', '', PALATINO, 'System font'], ['Newsreader', 'Serif', 'opsz,wght@6..72,400..800'], ['Fraunces', 'Serif', 'wght@400..800'], ['Source Serif 4', 'Serif', 'wght@400..800'], ['IBM Plex Serif', 'Serif', 'wght@400;700'], ['Young Serif', 'Serif', ''],
    ['Lora', 'Serif', 'wght@400..700'], ['Merriweather', 'Serif', 'wght@400;700'], ['Roboto Slab', 'Serif', 'wght@400..800'], ['Zilla Slab', 'Serif', 'wght@400;500;600;700'], ['Bitter', 'Serif', 'wght@400..800'],
    ['Literata', 'Serif', 'opsz,wght@7..72,400..800'], ['Charis SIL', 'Serif', 'wght@400;700'], ['Crimson Pro', 'Serif', 'wght@400..800'], ['EB Garamond', 'Serif', 'wght@400..800'], ['Libre Baskerville', 'Serif', 'wght@400;700'], ['Spectral', 'Serif', 'wght@400;500;600;700'],
    ['Alegreya', 'Serif', 'wght@400..800'], ['PT Serif', 'Serif', 'wght@400;700'], ['Vollkorn', 'Serif', 'wght@400..800'], ['Gelasio', 'Serif', 'wght@400..700'], ['Noto Serif', 'Serif', 'wght@400..800'],
    ['Caveat', 'Hand', 'wght@400..700'], ['Kalam', 'Hand', 'wght@400;700'], ['Patrick Hand', 'Hand', ''], ['Architects Daughter', 'Hand', ''],
    ['Shantell Sans', 'Hand', 'wght@400..800'], ['Gochi Hand', 'Hand', ''], ['Indie Flower', 'Hand', ''], ['Gaegu', 'Hand', 'wght@400;700'],
    ['Chakra Petch', 'Tech', 'wght@400;500;600;700'], ['Orbitron', 'Tech', 'wght@400..800'], ['Exo 2', 'Tech', 'wght@400..800'], ['Oxanium', 'Tech', 'wght@400..800'], ['Silkscreen', 'Tech', 'wght@400;700'], ['Press Start 2P', 'Tech', '']
  ];
  var CATS = ['All', 'Reading', 'Mono', 'Sans', 'Rounded', 'Serif', 'Hand', 'Tech'];
  // Reading: faces made for long text (book and screen serifs, and sans faces with open shapes and clear letters), serifs first
  var READ = ['Literata', 'Charis SIL', 'Source Serif 4', 'Newsreader', 'Lora', 'Merriweather', 'Crimson Pro', 'EB Garamond', 'Libre Baskerville', 'PT Serif', 'Spectral', 'Vollkorn', 'Gelasio', 'Alegreya', 'Noto Serif', 'Iowan Old Style', 'New York',
    'Atkinson Hyperlegible Next', 'Inter', 'Source Sans 3', 'IBM Plex Sans', 'Public Sans', 'Lato', 'Open Sans', 'Nunito Sans', 'Readex Pro', 'Lexend', 'Noto Sans', 'SF Pro'];
  var FALLBACK = { Mono: 'ui-monospace, monospace', Sans: 'system-ui, sans-serif', Rounded: 'system-ui, sans-serif', Serif: 'Georgia, serif', Hand: 'cursive', Tech: 'system-ui, sans-serif' };
  var okF = function (n) { return FONTS.some(function (f) { return f[0] === n; }); };
  var fs = { cat: 'All', target: 'diagram', diagram: 'Comfortaa', text: 'Comfortaa' }, loaded = { 'JetBrains Mono': true, Comfortaa: true };
  var sf = store.get('afz-font2', null); if (sf) { if (okF(sf.diagram)) fs.diagram = sf.diagram; if (okF(sf.text)) fs.text = sf.text; }
  var info = function (name) { return FONTS.filter(function (f) { return f[0] === name; })[0]; };
  var stack = function (name) { var f = info(name); return f[3] || '"' + name + '", ' + FALLBACK[f[1]]; };
  var addLink = function (href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); return l; };
  function loadFont(name) {
    if (info(name)[3]) return Promise.resolve();  // a local face (Apple or Anthropic): nothing to fetch
    if (loaded[name]) return document.fonts ? Promise.all([document.fonts.load('500 13px "' + name + '"'), document.fonts.load('600 13px "' + name + '"'), document.fonts.load('700 13px "' + name + '"')]).then(null, function () {}) : Promise.resolve();
    loaded[name] = true; var f = info(name);
    return new Promise(function (res) {
      var l = addLink('https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + (f[2] ? ':' + f[2] : '') + '&display=swap');
      l.onload = function () { if (!document.fonts) return res(); Promise.all([document.fonts.load('400 13px "' + name + '"'), document.fonts.load('500 13px "' + name + '"'), document.fonts.load('600 13px "' + name + '"'), document.fonts.load('700 13px "' + name + '"')]).then(res, res); };
      l.onerror = res;
    });
  }
  var mctx = document.createElement('canvas').getContext('2d');
  function measure(t) { mctx.font = (fs.diagram === 'Comfortaa' ? '700' : '500') + ' 10.5px ' + stack(fs.diagram); return mctx.measureText(t).width; }
  function fontUI() {
    if (!ui) return;
    $('fontTabs').innerHTML = CATS.map(function (c) { return '<button role="tab" aria-selected="' + (c === fs.cat) + '" data-cat="' + c + '">' + c + '</button>'; }).join('');
    $('fontList').innerHTML = (fs.cat === 'Reading' ? READ.map(info) : FONTS.filter(function (f) { return fs.cat === 'All' || f[1] === fs.cat; })).map(function (f) {
      return '<button class="fchip" data-font="' + f[0] + '" aria-pressed="' + (f[0] === fs[fs.target]) + '" title="' + f[0] + ' · ' + f[1] + (f[3] ? ' · ' + (f[4] || 'Apple') + ', shown if installed' : '') + '"><b style="font-family:' + stack(f[0]).replace(/"/g, '&quot;') + '">' + f[0] + '</b>' +
        (f[0] === fs.diagram ? '<i title="Diagram font">D</i>' : '') + (f[0] === fs.text ? '<i title="Text font">T</i>' : '') + '</button>';
    }).join('');
    $('fontNow').innerHTML = '<i>D</i>Diagram: ' + fs.diagram + ' &nbsp;·&nbsp; <i>T</i>Text: ' + fs.text;
    [].forEach.call($('fontTarget').children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.target === fs.target)); });
  }
  function setFontVars() { var r = html.style; r.setProperty('--diagram-font', stack(fs.diagram)); r.setProperty('--text-font', stack(fs.text)); html.setAttribute('data-dfont', fs.diagram); html.setAttribute('data-tfont', fs.text); }
  function applyFont() { setFontVars(); store.set('afz-font2', { diagram: fs.diagram, text: fs.text }); fontUI(); }
  function pick(name) { var t = fs.target; fs[t] = name; applyFont(); emit('font'); loadFont(name).then(function () { if (fs[t] === name) emit('font'); }); }

  /* ---------------- Text size ---------------- */
  // Five steps of about 10% each. Medium is the old Large: reading text 16px, code 13.5px.
  var TS = [['xs', 'XS', 0.92, 'Extra small'], ['s', 'S', 1, 'Small'], ['m', 'M', 1.1, 'Medium'], ['l', 'L', 1.21, 'Large'], ['xl', 'XL', 1.33, 'Extra large']];
  var tsz = store.get('afz-tsize', 'm'); if (!TS.some(function (o) { return o[0] === tsz; })) tsz = 'm';
  function tsUI() {
    if (ui) $('textSize').innerHTML = TS.map(function (o) { return '<button data-ts="' + o[0] + '" aria-pressed="' + (tsz === o[0]) + '" aria-label="' + o[3] + '" title="' + o[3] + '">' + o[1] + '</button>'; }).join('');
    html.style.setProperty('--text-scale', TS.filter(function (o) { return o[0] === tsz; })[0][2]);
  }

  /* ---------------- Colours ---------------- */
  var M = function (a) { return { paper: a[0], 'paper-2': a[0], card: a[1], 'card-2': a[1], stage: a[2], 'next-tile': a[3], 'code-bg': a[4], line: a[5], 'line-soft': a[5], 'line-strong': a[6], ink: a[7], 'ink-2': a[8], muted: a[9], green: a[10], 'green-tile': a[11], 'green-tile-line': a[12] }; };
  var PALS = [
    { id: 'paper', name: 'Paper', slab: ['#f7f0e7', '#f0e7dc', '#ece2d5', '#e3d7c8'],
      light: { paper: '#f4ebe0', card: '#f8f0e6', green: '#cfe3b2', ink: '#1d1b18' },
      dark: { paper: '#211e1a', card: '#26231e', green: '#3f4c2b', ink: '#efe6d6' } },
    { id: 'sage', name: 'Sage', slab: ['#f4f6ec', '#e9eedf', '#dfe5d0', '#d2dabe'],
      light: { paper: '#eef0e6', 'paper-2': '#f2f4ea', card: '#f4f6ee', 'card-2': '#eff2e8', stage: '#f7f9f1', 'next-tile': '#f9faf5', 'code-bg': '#e6eadb', line: '#d3d9c6', 'line-soft': '#e1e6d6', 'line-strong': '#b8c1a8', ink: '#1b1f17', 'ink-2': '#30372a', muted: '#5c6552', green: '#c9e3a8', 'green-tile': '#e3efd2', 'green-tile-line': '#c3d6a8' },
      dark: { paper: '#191c16', 'paper-2': '#1d211a', card: '#1f231b', 'card-2': '#1b1f18', stage: '#222720', 'next-tile': '#262b22', 'code-bg': '#161914', line: '#2f3529', 'line-soft': '#252a20', 'line-strong': '#46503b', ink: '#e8eddc', 'ink-2': '#d2d9c4', muted: '#9aa38b', green: '#46592f', 'green-tile': '#33422a', 'green-tile-line': '#3d4a31' } },
    { id: 'slate', name: 'Slate', slab: ['#f3f5f8', '#e8ecf1', '#dde2ea', '#cfd6e0'],
      light: { paper: '#eceff3', 'paper-2': '#f0f2f6', card: '#f4f6f9', 'card-2': '#eef1f5', stage: '#f7f9fb', 'next-tile': '#fafbfd', 'code-bg': '#e3e8ef', line: '#d2d9e3', 'line-soft': '#e0e5ec', 'line-strong': '#b4bfcd', ink: '#161a20', 'ink-2': '#2b313b', muted: '#596272', green: '#bfe0d0', 'green-tile': '#dcefe6', 'green-tile-line': '#b8d8c8' },
      dark: { paper: '#14171c', 'paper-2': '#181c22', card: '#1b1f26', 'card-2': '#171b21', stage: '#1e232b', 'next-tile': '#222832', 'code-bg': '#12151a', line: '#2c333e', 'line-soft': '#222831', 'line-strong': '#434d5c', ink: '#e6ebf2', 'ink-2': '#cfd6e0', muted: '#94a0b0', green: '#2f5a4a', 'green-tile': '#24382f', 'green-tile-line': '#2e463b' } },
    { id: 'blush', name: 'Blush', slab: ['#faf0ee', '#f2e4e1', '#ead7d3', '#dfc7c2'],
      light: { paper: '#f6ebe9', 'paper-2': '#f9efed', card: '#faf1ef', 'card-2': '#f6ebe8', stage: '#fcf5f3', 'next-tile': '#fdf7f5', 'code-bg': '#f1e1dd', line: '#e6d2cd', 'line-soft': '#eddfdb', 'line-strong': '#d0b5ae', ink: '#22171a', 'ink-2': '#3a2a2d', muted: '#6f5a5d', green: '#f6c9c1', 'green-tile': '#f8e1dc', 'green-tile-line': '#e8c2ba' },
      dark: { paper: '#1f1719', 'paper-2': '#241b1d', card: '#271d20', 'card-2': '#22191c', stage: '#2a2023', 'next-tile': '#2f2427', 'code-bg': '#1b1416', line: '#3a2c30', 'line-soft': '#2d2225', 'line-strong': '#55424a', ink: '#f3e6e8', 'ink-2': '#e0cfd2', muted: '#aa9397', green: '#6a3a3f', 'green-tile': '#4a2e32', 'green-tile-line': '#5a383d' } },
    { id: 'ocean', name: 'Ocean', slab: ['#f2f8fb', '#e5eff5', '#d8e6ef', '#c7d9e5'],
      light: { paper: '#e8f0f5', 'paper-2': '#edf4f8', card: '#f1f7fa', 'card-2': '#ebf2f7', stage: '#f5fafc', 'next-tile': '#f8fcfd', 'code-bg': '#dce9f1', line: '#cddde8', 'line-soft': '#dce7ef', 'line-strong': '#a9c1d2', ink: '#0f1c26', 'ink-2': '#22333f', muted: '#506676', green: '#a9dcf0', 'green-tile': '#d6edf6', 'green-tile-line': '#acd3e4' },
      dark: { paper: '#0e1820', 'paper-2': '#121e27', card: '#14212b', 'card-2': '#111c25', stage: '#172631', 'next-tile': '#1b2c38', 'code-bg': '#0c151c', line: '#233645', 'line-soft': '#1a2a36', 'line-strong': '#36505f', ink: '#e2eef5', 'ink-2': '#c8dbe6', muted: '#8ba5b5', green: '#1f5a73', 'green-tile': '#19394a', 'green-tile-line': '#23485c' } },
    { id: 'graphite', name: 'Graphite', slab: ['#f5f5f4', '#ececea', '#e2e2df', '#d6d6d2'],
      light: { paper: '#efefee', 'paper-2': '#f3f3f2', card: '#f6f6f5', 'card-2': '#f0f0ef', stage: '#fafaf9', 'next-tile': '#fcfcfb', 'code-bg': '#e7e7e5', line: '#d9d9d6', 'line-soft': '#e5e5e2', 'line-strong': '#bdbdb8', ink: '#161616', 'ink-2': '#2c2c2b', muted: '#5e5e5c', green: '#f2d974', 'green-tile': '#f7edc4', 'green-tile-line': '#e3d18e' },
      dark: { paper: '#151515', 'paper-2': '#191919', card: '#1c1c1c', 'card-2': '#181818', stage: '#1f1f1f', 'next-tile': '#242424', 'code-bg': '#121212', line: '#2e2e2e', 'line-soft': '#232323', 'line-strong': '#474747', ink: '#ececea', 'ink-2': '#d4d4d1', muted: '#9a9a96', green: '#6b5b1e', 'green-tile': '#3d3520', 'green-tile-line': '#4a4126' } },
    { id: 'lavender', name: 'Lavender', slab: ['#f7f4fb', '#eee9f6', '#e4ddef', '#d8cfe6'],
      light: M(['#f0edf6', '#f6f3fa', '#faf8fd', '#fcfbfe', '#e8e3f1', '#dcd5e8', '#bfb3d4', '#1c1824', '#322b3d', '#5d5569', '#d9ccf5', '#ebe4f9', '#cdbfe9']),
      dark: M(['#18151f', '#1e1a27', '#221d2c', '#272132', '#14111a', '#322b3e', '#4b4160', '#ece6f5', '#d8d0e6', '#a398b6', '#4c3a70', '#352a4a', '#43365c']) },
    { id: 'dune', name: 'Dune', slab: ['#f9f1e3', '#f1e6d1', '#e8d9bf', '#dccaa9'],
      light: M(['#f3e9d8', '#f8f0e2', '#fbf5ea', '#fdf9f1', '#ecdfc8', '#e0d0b4', '#c7b08b', '#22190d', '#3a2d1b', '#66563f', '#f2c97d', '#f7e4bf', '#e6cd94']),
      dark: M(['#1e1810', '#251e14', '#2a2217', '#30271b', '#19140d', '#3a2f20', '#57472f', '#f3e8d4', '#e0d2b8', '#ad9b7c', '#7a5a1e', '#4a3a1d', '#5e4a24']) },
    { id: 'nord', name: 'Nord', slab: ['#f1f4f8', '#e5eaf1', '#d8dfe9', '#c9d2df'],
      light: M(['#e9edf2', '#eff2f6', '#f4f6f9', '#f8fafc', '#e0e6ee', '#d0d8e3', '#aab7c8', '#2e3440', '#3b4252', '#56607a', '#a3d4e0', '#d5ebf1', '#a9cfda']),
      dark: M(['#2e3440', '#3b4252', '#353c4a', '#434c5e', '#2a2f3a', '#4c566a', '#616e88', '#eceff4', '#d8dee9', '#b4bccc', '#5e81ac', '#3e5370', '#4c6788']) },
    { id: 'solarized', name: 'Solarized', slab: ['#fefaee', '#f7f0dc', '#efe6cc', '#e5dab9'],
      light: M(['#fdf6e3', '#fffbee', '#fffcf2', '#fffdf5', '#eee8d5', '#e4dcc4', '#c9bf9f', '#073642', '#2a4a52', '#4f646b', '#d4e79e', '#ecf3cd', '#cfdf96']),
      dark: M(['#002b36', '#073642', '#04313c', '#0b3f4c', '#00222b', '#134652', '#2a5c68', '#eee8d5', '#d6d0bd', '#a3b1b1', '#5c6b12', '#2b4a2a', '#3b5a2e']) },
    { id: 'forest', name: 'Forest', slab: ['#f1f6ef', '#e4ede0', '#d7e3d2', '#c6d6bf'],
      light: M(['#e7ede4', '#eef3eb', '#f3f7f1', '#f8faf6', '#dee7d9', '#ccd9c6', '#a6bb9d', '#13201a', '#24352c', '#4a5e52', '#9fd3a8', '#d3ebd6', '#a9d3b0']),
      dark: M(['#101a15', '#15211b', '#19261f', '#1e2d25', '#0c1410', '#25362c', '#3a5143', '#e3efe6', '#cadbcf', '#8eaa97', '#2f6b44', '#21402e', '#2a5139']) },
    { id: 'contrast', name: 'High contrast', short: 'Contrast', slab: ['#ffffff', '#f3f3f3', '#e4e4e4', '#d4d4d4'],
      light: M(['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#f0f0f0', '#8a8a8a', '#3a3a3a', '#000000', '#111111', '#3d3d3d', '#ffe14d', '#fff4b8', '#000000']),
      dark: M(['#000000', '#0a0a0a', '#0d0d0d', '#141414', '#1a1a1a', '#6e6e6e', '#bdbdbd', '#ffffff', '#f0f0f0', '#c8c8c8', '#7a5f00', '#3a3000', '#8a7400']) },
    // Bold: one clear hue each, made in OKLCH from a hue and a chroma, so every palette shares the same lightness steps
    // (the depth of paper, card and tile) and only the hue differs; each sets its own diagram grid tint (grid-line).
    { id: 'sepia', name: 'Sepia', group: 'Bold', slab: ['#fff3dc',  '#fcebd5',  '#f3e3cc',  '#e9d9c2'],
      light: { paper: '#fee6c5', 'paper-2': '#ffe9cc', card: '#fff0dd', 'card-2': '#feecd4', stage: '#fff5e7', 'next-tile': '#fff9f0', 'code-bg': '#f8deba', line: '#eacea7', 'line-soft': '#f2d8b5', 'line-strong': '#c0a075', 'grid-line': '#966b27', ink: '#341a02', 'ink-2': '#4b321c', muted: '#715c4b', green: '#ffc073', 'green-tile': '#fee1c0', 'green-tile-line': '#dfb587' },
      dark: { paper: '#261200', 'paper-2': '#281400', card: '#2c1800', 'card-2': '#291600', stage: '#301e06', 'next-tile': '#36240e', 'code-bg': '#1d0c00', line: '#422e17', 'line-soft': '#39260e', 'line-strong': '#5d4932', 'grid-line': '#946b3b', ink: '#f4ebe4', 'ink-2': '#ded4cb', muted: '#b3a59a', green: '#6c4302', 'green-tile': '#473013', 'green-tile-line': '#583c19' } },
    { id: 'ember', name: 'Ember', group: 'Bold', slab: ['#fff0e6',  '#ffe8de',  '#f9dfd5',  '#efd5cb'],
      light: { paper: '#ffe0d2', 'paper-2': '#ffe5d8', card: '#ffede5', 'card-2': '#ffe8de', stage: '#fff3ec', 'next-tile': '#fff8f3', 'code-bg': '#ffd8c9', line: '#f3c8b7', 'line-soft': '#fad2c3', 'line-strong': '#c99a87', 'grid-line': '#a16249', ink: '#410c01', 'ink-2': '#59271b', muted: '#7e5449', green: '#ffb08c', 'green-tile': '#ffdac9', 'green-tile-line': '#eeac95' },
      dark: { paper: '#2a0d0a', 'paper-2': '#2d0f0c', card: '#301410', 'card-2': '#2e110e', stage: '#351916', 'next-tile': '#3b201c', 'code-bg': '#210705', line: '#472a26', 'line-soft': '#3e211d', 'line-strong': '#624440', 'grid-line': '#9e625a', ink: '#fbe8e3', 'ink-2': '#e6d0cb', muted: '#bca19a', green: '#7d3317', 'green-tile': '#51281a', 'green-tile-line': '#643321' } },
    { id: 'notepad', name: 'Notepad', group: 'Bold', slab: ['#fff8ca',  '#f7f0c2',  '#eee7ba',  '#e4ddb0'],
      light: { paper: '#f6eca9', 'paper-2': '#f8efb4', card: '#faf4cd', 'card-2': '#f9f1c0', stage: '#fcf8db', 'next-tile': '#fefbe8', 'code-bg': '#f0e49b', line: '#e2d584', 'line-soft': '#eade95', 'line-strong': '#b8a846', 'grid-line': '#8d7300', ink: '#2a2100', 'ink-2': '#403818', muted: '#676048', green: '#ffb65d', 'green-tile': '#ffddb9', 'green-tile-line': '#ebb07b' },
      dark: { paper: '#1b1800', 'paper-2': '#1d1a00', card: '#211e00', 'card-2': '#1f1c00', stage: '#262301', 'next-tile': '#2c2a09', 'code-bg': '#141100', line: '#363412', 'line-soft': '#2e2b08', 'line-strong': '#504f2e', 'grid-line': '#7c7831', ink: '#efede3', 'ink-2': '#d9d6ca', muted: '#aca899', green: '#733e00', 'green-tile': '#4b2e11', 'green-tile-line': '#5d3916' } },
    { id: 'matcha', name: 'Matcha', group: 'Bold', slab: ['#eefcde',  '#e6f4d6',  '#ddebce',  '#d3e1c4'],
      light: { paper: '#def2c7', 'paper-2': '#e2f4ce', card: '#ebf8de', 'card-2': '#e6f5d6', stage: '#f1fbe7', 'next-tile': '#f7fdf0', 'code-bg': '#d5ebbc', line: '#c5dcaa', 'line-soft': '#d0e5b7', 'line-strong': '#97b177', 'grid-line': '#60812b', ink: '#142807', 'ink-2': '#2c3e21', muted: '#56664e', green: '#b1e070', 'green-tile': '#d9f0c0', 'green-tile-line': '#acca86' },
      dark: { paper: '#111b02', 'paper-2': '#131d04', card: '#172108', 'card-2': '#151f06', stage: '#1c260e', 'next-tile': '#222c16', 'code-bg': '#0b1401', line: '#2c371f', 'line-soft': '#242e16', 'line-strong': '#475239', 'grid-line': '#677d4b', ink: '#e9efe5', 'ink-2': '#d1d9cd', muted: '#a1ab9c', green: '#3e5615', 'green-tile': '#2d3b19', 'green-tile-line': '#384920' } },
    { id: 'lagoon', name: 'Lagoon', group: 'Bold', slab: ['#e2fcf9',  '#daf4f1',  '#d1ece9',  '#c8e2df'],
      light: { paper: '#ccf3ee', 'paper-2': '#d3f5f1', card: '#e1f8f5', 'card-2': '#daf6f3', stage: '#eafbf9', 'next-tile': '#f2fdfc', 'code-bg': '#c2ece7', line: '#b0ddd8', 'line-soft': '#bce6e2', 'line-strong': '#7db2ad', 'grid-line': '#30847d', ink: '#002a28', 'ink-2': '#0a413e', muted: '#446866', green: '#7ce3d3', 'green-tile': '#c6f1e8', 'green-tile-line': '#8eccc1' },
      dark: { paper: '#001c1a', 'paper-2': '#021f1c', card: '#072220', 'card-2': '#05201e', stage: '#0e2725', 'next-tile': '#162d2b', 'code-bg': '#001513', line: '#1f3836', 'line-soft': '#162f2d', 'line-strong': '#3a5350', 'grid-line': '#4c7f7a', ink: '#e2f0ef', 'ink-2': '#c9dad8', muted: '#97adab', green: '#015a50', 'green-tile': '#163d37', 'green-tile-line': '#1d4b44' } },
    { id: 'midnight', name: 'Midnight', group: 'Bold', slab: ['#edf7ff',  '#e5effc',  '#dde6f4',  '#d3dcea'],
      light: { paper: '#ddebfe', 'paper-2': '#e2eeff', card: '#ebf3ff', 'card-2': '#e6f0ff', stage: '#f1f7ff', 'next-tile': '#f7fbff', 'code-bg': '#d5e3f8', line: '#c4d4eb', 'line-soft': '#cfdef3', 'line-strong': '#96a7c1', 'grid-line': '#5f7698', ink: '#011b55', 'ink-2': '#1a356a', muted: '#48608c', green: '#a1d1ff', 'green-tile': '#d3e8ff', 'green-tile-line': '#a2c0e8' },
      dark: { paper: '#041633', 'paper-2': '#051935', card: '#0a1d39', 'card-2': '#081b36', stage: '#10223c', 'next-tile': '#172942', 'code-bg': '#020f28', line: '#20334f', 'line-soft': '#182a45', 'line-strong': '#3b4e6a', 'grid-line': '#4f75ae', ink: '#e3edff', 'ink-2': '#cad6ec', muted: '#99a8c4', green: '#0b4c92', 'green-tile': '#16365c', 'green-tile-line': '#1d4371' } },
    { id: 'dusk', name: 'Dusk', group: 'Bold', slab: ['#f4f3ff',  '#ecebff',  '#e4e3f7',  '#dad9ed'],
      light: { paper: '#e7e6ff', 'paper-2': '#ebeaff', card: '#f1f0ff', 'card-2': '#eeecff', stage: '#f6f5ff', 'next-tile': '#faf9ff', 'code-bg': '#e0defe', line: '#d0cef1', 'line-soft': '#dad8f9', 'line-strong': '#a4a1c8', 'grid-line': '#726da1', ink: '#221152', 'ink-2': '#372d67', muted: '#5e598a', green: '#ffbe5c', 'green-tile': '#ffe0b9', 'green-tile-line': '#e2b47b' },
      dark: { paper: '#1a112c', 'paper-2': '#1c142e', card: '#201832', 'card-2': '#1d162f', stage: '#241d36', 'next-tile': '#2a243c', 'code-bg': '#130b22', line: '#352e48', 'line-soft': '#2c253f', 'line-strong': '#4f4863', 'grid-line': '#796aa0', ink: '#ebeaff', 'ink-2': '#d4d3eb', muted: '#a6a4c2', green: '#6e4200', 'green-tile': '#48300d', 'green-tile-line': '#593b11' } },
    { id: 'plum', name: 'Plum', group: 'Bold', slab: ['#ffefff',  '#fbe7f8',  '#f2deef',  '#e8d4e5'],
      light: { paper: '#fcdff8', 'paper-2': '#fde4fa', card: '#feecfb', 'card-2': '#fde7fa', stage: '#fff2fd', 'next-tile': '#fff7ff', 'code-bg': '#f6d7f2', line: '#e8c6e4', 'line-soft': '#f0d1ec', 'line-strong': '#bd98b9', 'grid-line': '#92618e', ink: '#3a0738', 'ink-2': '#51244e', muted: '#775273', green: '#fab1f3', 'green-tile': '#fcdaf8', 'green-tile-line': '#dbacd6' },
      dark: { paper: '#220f21', 'paper-2': '#251123', card: '#291627', 'card-2': '#261324', stage: '#2d1b2b', 'next-tile': '#332131', 'code-bg': '#1a0919', line: '#3f2b3d', 'line-soft': '#362334', 'line-strong': '#594657', 'grid-line': '#8d6589', ink: '#f7e7f5', 'ink-2': '#e2cfdf', muted: '#b79fb4', green: '#70306c', 'green-tile': '#4a2647', 'green-tile-line': '#5b3057' } }
  ];
  var pal = { light: 'paper', dark: 'paper' }, sp = store.get('afz-palette', null);
  var getPal = function (id) { return PALS.filter(function (p) { return p.id === id; })[0] || PALS[0]; };
  if (sp) { if (PALS.some(function (p) { return p.id === sp.light; })) pal.light = sp.light; if (PALS.some(function (p) { return p.id === sp.dark; })) pal.dark = sp.dark; }
  var curMode = function () { return html.dataset.theme === 'dark' ? 'dark' : 'light'; };
  var palStyle = null;
  function palCSS() {
    if (!palStyle) { palStyle = document.createElement('style'); document.head.appendChild(palStyle); }
    palStyle.textContent = ['light', 'dark'].map(function (m) { var v = getPal(pal[m])[m]; return 'html[data-theme="' + m + '"]{' + Object.keys(v).map(function (k) { return '--' + k + ':' + v[k]; }).join(';') + '}'; }).join('\n');
    if (D && D.materialStops) D.materialStops.slab = getPal(pal[curMode()]).slab.slice();
  }
  function palUI() {
    if (!ui) return;
    var m = curMode(), last = '';
    $('palMode').textContent = m === 'dark' ? 'dark mode' : 'light mode';
    $('palSwap').textContent = 'Edit ' + (m === 'dark' ? 'light' : 'dark') + ' mode';
    $('palList').innerHTML = PALS.map(function (p) {
      var v = p[m]; var sw = [v.paper, v.card, v.green, v.ink].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('');
      var g = p.group || 'Soft', head = g !== last ? '<span class="palbar__grp">' + g + '</span>' : ''; last = g;
      return head + '<button class="pchip" data-pal="' + p.id + '" aria-pressed="' + (pal[m] === p.id) + '" title="' + p.name + '"><span class="pchip__sw" aria-hidden="true">' + sw + '</span>' + (p.short || p.name) + '</button>';
    }).join('');
  }

  /* ---------------- Theme ---------------- */
  function setTheme(dark, save) {
    html.dataset.theme = dark ? 'dark' : 'light';
    if ($('theme')) $('theme').setAttribute('aria-checked', String(dark));
    if (save) { try { localStorage.setItem('afz-theme', dark ? 'dark' : 'light'); } catch (e) {} }
    palCSS(); palUI();
  }

  /* ---------------- Start: the saved choices, then the menu ---------------- */
  function init() {
    if (started) return API;
    started = true; D = window.IsoDiagram || null; ui = !!$('stylePop');
    if (D) D.measure = measure;
    var dark = html.dataset.theme === 'dark'; try { var saved = localStorage.getItem('afz-theme'); if (saved) dark = saved === 'dark'; } catch (e) {}
    setTheme(dark, false); setFontVars(); tsUI(); fontUI();
    if ($('theme')) $('theme').onclick = function () { setTheme(curMode() !== 'dark', true); emit('theme'); };
    if (ui) {
      // one small request draws every font's name in its own face
      var WEB = FONTS.filter(function (f) { return !f[3]; });
      addLink('https://fonts.googleapis.com/css2?' + WEB.slice(1).map(function (f) { return 'family=' + f[0].replace(/ /g, '+'); }).join('&') + '&text=' + encodeURIComponent(Array.from(new Set(WEB.map(function (f) { return f[0]; }).join('') + 'Aa')).join('')) + '&display=swap');
      $('fontTabs').onclick = function (e) { var b = e.target.closest('[data-cat]'); if (b) { fs.cat = b.dataset.cat; fontUI(); $('fontList').scrollTop = 0; } };
      $('fontList').onclick = function (e) { var b = e.target.closest('[data-font]'); if (b) pick(b.dataset.font); };
      $('fontTarget').onclick = function (e) { var b = e.target.closest('[data-target]'); if (b) { fs.target = b.dataset.target; fontUI(); } };
      $('textSize').onclick = function (e) { var b = e.target.closest('[data-ts]'); if (!b) return; tsz = b.dataset.ts; store.set('afz-tsize', tsz); tsUI(); emit('size'); };
      $('palList').onclick = function (e) { var b = e.target.closest('[data-pal]'); if (!b) return; pal[curMode()] = b.dataset.pal; store.set('afz-palette', pal); palCSS(); palUI(); emit('palette'); };
      $('palSwap').onclick = function () { $('theme').click(); };
      $('styleReset').onclick = function () {
        fs.diagram = 'Comfortaa'; fs.text = 'Comfortaa'; fs.cat = 'All'; pal = { light: 'paper', dark: 'paper' }; tsz = 'm';
        store.set('afz-palette', pal); store.set('afz-tsize', tsz);
        tsUI(); palCSS(); palUI(); applyFont(); emit('reset');
      };
      // Open and close: the button; a click outside or Esc closes it
      var pop = $('stylePop'), sbtn = $('styleBtn');
      var setPop = function (open) { pop.hidden = !open; sbtn.setAttribute('aria-expanded', String(open)); if (open) { var cur = pop.querySelector('.fchip[aria-pressed="true"]'); if (cur) cur.scrollIntoView({ block: 'nearest' }); } };
      API.setPop = setPop;
      sbtn.onclick = function (e) { e.stopPropagation(); setPop(pop.hidden); };
      document.addEventListener('click', function (e) { if (!pop.hidden && e.composedPath().indexOf(pop.parentNode) < 0) setPop(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { setPop(false); sbtn.focus(); } });
    }
    Promise.all([loadFont(fs.diagram), loadFont(fs.text)]).then(function () { emit('font'); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { emit('font'); });
    return API;
  }

  var API = window.afzStyle = {
    init: init,
    on: function (fn) { fns.push(fn); },
    measure: measure,
    stack: stack,
    setPop: function () {}
  };
})();
