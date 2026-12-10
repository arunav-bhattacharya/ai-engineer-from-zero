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
    // Eight clearer soft hues (Poppy red, Lemon yellow, Sky blue, Iris purple, Petal pink, Apricot orange; Harbor a blue page with an orange
    // highlight, Melon a pink page with a mint highlight), made in OKLCH on the lightness steps of the soft palettes; each sets its grid-line.
    { id: 'poppy', name: 'Poppy', slab: ['#fff1ef', '#fce5e2', '#f7d9d6', '#f0cac5'],
      light: { paper: '#fee7e4', 'paper-2': '#ffebe8', card: '#fff0ef', 'card-2': '#fdebe9', stage: '#fff5f3', 'next-tile': '#fff9f8', 'code-bg': '#f8deda', line: '#eccfcb', 'line-soft': '#f5dbd8', 'line-strong': '#d4afaa', 'grid-line': '#ae7e79', ink: '#281614', 'ink-2': '#422b28', muted: '#735552', green: '#ffb7af', 'green-tile': '#ffdfdc', 'green-tile-line': '#f9b5ae' },
      dark: { paper: '#221513', 'paper-2': '#261917', card: '#291b19', 'card-2': '#251816', stage: '#2e1f1d', 'next-tile': '#332422', 'code-bg': '#1c100f', line: '#3f2c2a', 'line-soft': '#332321', 'line-strong': '#5c4340', 'grid-line': '#a1736d', ink: '#f8e6e4', 'ink-2': '#e8cfcc', muted: '#b79a96', green: '#783b37', 'green-tile': '#4e2c29', 'green-tile-line': '#603733' } },
    { id: 'lemon', name: 'Lemon', slab: ['#f9f5e0', '#f2ecce', '#eae2bb', '#e0d5a2'],
      light: { paper: '#f4eed0', 'paper-2': '#f6f1d7', card: '#f8f5e3', 'card-2': '#f5f1da', stage: '#faf8ea', 'next-tile': '#fcfbf2', 'code-bg': '#ece6c3', line: '#dfd7b1', 'line-soft': '#e9e3c2', 'line-strong': '#c4ba88', 'grid-line': '#968d62', ink: '#1f1c0b', 'ink-2': '#36321d', muted: '#635e44', green: '#f1e07a', 'green-tile': '#f0e9bf', 'green-tile-line': '#d6cb88' },
      dark: { paper: '#1b190e', 'paper-2': '#1f1d12', card: '#221f14', 'card-2': '#1e1c11', stage: '#262318', 'next-tile': '#2b291c', 'code-bg': '#16140b', line: '#353223', 'line-soft': '#2b281b', 'line-strong': '#4f4b37', 'grid-line': '#8a8157', ink: '#eeecdd', 'ink-2': '#dad6c2', muted: '#a7a28a', green: '#5b5009', 'green-tile': '#3d3716', 'green-tile-line': '#4b441c' } },
    { id: 'sky', name: 'Sky', slab: ['#ebf6ff', '#deeefa', '#d0e4f5', '#bed8ed'],
      light: { paper: '#dfeffc', 'paper-2': '#e5f2fd', card: '#ecf6fd', 'card-2': '#e6f2fb', stage: '#f1f9fe', 'next-tile': '#f6fbff', 'code-bg': '#d5e7f6', line: '#c5daea', 'line-soft': '#d3e5f2', 'line-strong': '#a3bdd1', 'grid-line': '#6c91ae', ink: '#081e2d', 'ink-2': '#1c3447', muted: '#4a6173', green: '#a4dbff', 'green-tile': '#d4ecfc', 'green-tile-line': '#aacfe8' },
      dark: { paper: '#0b1a25', 'paper-2': '#0f1e29', card: '#11212d', 'card-2': '#0e1d29', stage: '#152531', 'next-tile': '#192a37', 'code-bg': '#08151f', line: '#1f3444', 'line-soft': '#182a37', 'line-strong': '#324e62', 'grid-line': '#6085a1', ink: '#e0edf8', 'ink-2': '#c7d9e7', muted: '#8fa5b6', green: '#155679', 'green-tile': '#1b3a4e', 'green-tile-line': '#224860' } },
    { id: 'iris', name: 'Iris', slab: ['#f6f2ff', '#ede8fb', '#e4ddf5', '#d7cfee'],
      light: { paper: '#efe9fd', 'paper-2': '#f2edfe', card: '#f5f2fe', 'card-2': '#f1eefc', stage: '#f8f6ff', 'next-tile': '#fbf9ff', 'code-bg': '#e7e1f7', line: '#d9d2ea', 'line-soft': '#e4def3', 'line-strong': '#bcb3d2', 'grid-line': '#9085ac', ink: '#1e172c', 'ink-2': '#342d46', muted: '#605972', green: '#dac8ff', 'green-tile': '#ebe3fe', 'green-tile-line': '#cec1eb' },
      dark: { paper: '#1a1625', 'paper-2': '#1e1929', card: '#211c2c', 'card-2': '#1d1928', stage: '#252031', 'next-tile': '#2a2537', 'code-bg': '#15111e', line: '#342d43', 'line-soft': '#2a2437', 'line-strong': '#4d4561', 'grid-line': '#8479a0', ink: '#ece9f7', 'ink-2': '#d8d2e6', muted: '#a49db5', green: '#58427c', 'green-tile': '#3b3050', 'green-tile-line': '#493b62' } },
    { id: 'petal', name: 'Petal', slab: ['#fef0f6', '#f9e5ed', '#f3d9e3', '#ebcad7'],
      light: { paper: '#fbe7ee', 'paper-2': '#fcebf1', card: '#fdf0f5', 'card-2': '#fbebf1', stage: '#fef5f8', 'next-tile': '#fff9fb', 'code-bg': '#f4dde6', line: '#e8cfd9', 'line-soft': '#f1dbe4', 'line-strong': '#cfafbc', 'grid-line': '#aa7d90', ink: '#28151d', 'ink-2': '#412934', muted: '#705560', green: '#ffbcd8', 'green-tile': '#fddeea', 'green-tile-line': '#e9bacd' },
      dark: { paper: '#21141a', 'paper-2': '#25181e', card: '#291a20', 'card-2': '#25171d', stage: '#2d1e25', 'next-tile': '#33232a', 'code-bg': '#1b1015', line: '#3e2b33', 'line-soft': '#322229', 'line-strong': '#5b424c', 'grid-line': '#9d7284', ink: '#f7e6ec', 'ink-2': '#e6cfd8', muted: '#b499a4', green: '#733b55', 'green-tile': '#4b2b39', 'green-tile-line': '#5c3647' } },
    { id: 'apricot', name: 'Apricot', slab: ['#fff2e7', '#fce7d6', '#f6dcc6', '#efcdb0'],
      light: { paper: '#fde9d8', 'paper-2': '#feedde', card: '#fef2e7', 'card-2': '#fdede0', stage: '#fff6ee', 'next-tile': '#fff9f4', 'code-bg': '#f7e0cc', line: '#ebd1bb', 'line-soft': '#f4ddcb', 'line-strong': '#d3b296', 'grid-line': '#a78467', ink: '#26190d', 'ink-2': '#3f2e1f', muted: '#6e5946', green: '#ffc599', 'green-tile': '#ffe1cc', 'green-tile-line': '#eebe9a' },
      dark: { paper: '#20170e', 'paper-2': '#241a12', card: '#271d14', 'card-2': '#231911', stage: '#2c2118', 'next-tile': '#31261c', 'code-bg': '#1a120b', line: '#3c2e23', 'line-soft': '#31251b', 'line-strong': '#594637', 'grid-line': '#9b785b', ink: '#f5e9de', 'ink-2': '#e4d2c4', muted: '#b29d8c', green: '#72431a', 'green-tile': '#4a301b', 'green-tile-line': '#5b3b22' } },
    { id: 'harbor', name: 'Harbor', slab: ['#ebf6fe', '#deeef8', '#d0e5f2', '#bed9ea'],
      light: { paper: '#e0f0fa', 'paper-2': '#e5f2fb', card: '#ecf6fc', 'card-2': '#e6f2fa', stage: '#f1f9fd', 'next-tile': '#f6fbfe', 'code-bg': '#d5e8f4', line: '#c5dae7', 'line-soft': '#d3e5f0', 'line-strong': '#a3bdce', 'grid-line': '#6892ac', ink: '#061e2c', 'ink-2': '#193545', muted: '#486171', green: '#ffc49d', 'green-tile': '#ffe1ce', 'green-tile-line': '#eebe9e' },
      dark: { paper: '#0b1b24', 'paper-2': '#0f1f28', card: '#11212b', 'card-2': '#0e1e27', stage: '#152630', 'next-tile': '#192b36', 'code-bg': '#08161e', line: '#1f3542', 'line-soft': '#172a35', 'line-strong': '#324e60', 'grid-line': '#5d86a0', ink: '#dfeef7', 'ink-2': '#c5d9e6', muted: '#8da5b5', green: '#73421c', 'green-tile': '#4b2f1c', 'green-tile-line': '#5c3b23' } },
    { id: 'melon', name: 'Melon', slab: ['#fff0f2', '#f9e5e8', '#f3dade', '#ebcbcf'],
      light: { paper: '#fbe7ea', 'paper-2': '#fcebee', card: '#fdf1f2', 'card-2': '#fbecee', stage: '#fef5f6', 'next-tile': '#fff9f9', 'code-bg': '#f5dee1', line: '#e8cfd3', 'line-soft': '#f1dcdf', 'line-strong': '#cfb0b4', 'grid-line': '#ad7d85', ink: '#281619', 'ink-2': '#412a2e', muted: '#725459', green: '#a8e4b4', 'green-tile': '#d6f0da', 'green-tile-line': '#add5b4' },
      dark: { paper: '#211517', 'paper-2': '#25191b', card: '#281b1d', 'card-2': '#24181a', stage: '#2c1f21', 'next-tile': '#322426', 'code-bg': '#1b1012', line: '#3e2c2f', 'line-soft': '#322325', 'line-strong': '#5a4347', 'grid-line': '#a07179', ink: '#f8e6e8', 'ink-2': '#e7cfd2', muted: '#b6999d', green: '#2f5b39', 'green-tile': '#253d2a', 'green-tile-line': '#2f4c35' } },
    // Clean: white page and cards; the colour comes from a few bright accents (yellow for the selected and done fill and the highlights,
    // deep blue for links, red for mistakes, orange for progress, pink and blue for marks). Dark mode: near black with the same accents.
    // Beyond the usual tokens it sets the accent tokens, the callout heads and neutral shadows, and four fields of its own:
    // trays (three shades of white, each with an edge in its mark colour and a deeper shadow, in place of the trayVars colours),
    // swatch (the four tokens its menu chip shows, so that it does not look like High contrast) and art (the diagram colours, see artCSS).
    { id: 'clean', name: 'Clean', slab: ['#ffffff', '#fafafb', '#ebebef', '#dedee4'], swatch: ['paper', 'green', 'violet', 'link'],
      light: { paper: '#fafafa', 'paper-2': '#fbfbfb', card: '#ffffff', 'card-2': '#f6f6f7', stage: '#ffffff', 'next-tile': '#ffffff', 'code-bg': '#f3f3f5', line: '#e3e3e7', 'line-soft': '#ececef', 'line-strong': '#c4c4cb', 'grid-line': '#a4a9b4', ink: '#121214', 'ink-2': '#2b2b31', muted: '#5a5c63', 'muted-2': '#686a72',
        green: '#ffd43b', 'green-2': '#fcc419', 'green-3': '#e8590c', 'green-tile': '#fff6cf', 'green-tile-line': '#f0d264', violet: '#ffc2df', 'violet-tile': '#ffeef6', 'violet-tile-line': '#f6bfd8', mint: '#d7e4ff', sand: '#ffedab', link: '#1d3fc8',
        good: '#2f9e44', 'good-ink': '#1d7a33', warn: '#ec5f00', 'warn-text': '#c2410c', bad: '#e03131', 'bad-text': '#c92a2a', 'problem-tile': '#ffebe9', 'problem-line': '#ffbcb5', 'problem-ink': '#b0151c',
        'co-warn-head': '#ffe6e3', 'co-warn-icon': '#ffc7c1', 'co-warn-ink': '#b0151c', 'co-warn-line': '#fbc6c0', 'co-insight-head': '#ffe5f1', 'co-insight-icon': '#ffc2dd', 'co-insight-ink': '#a0175c', 'co-insight-line': '#f6c3da',
        'co-next-head': '#fff1bf', 'co-next-icon': '#ffdf5e', 'co-next-ink': '#7a4600', 'co-next-line': '#efd68a', 'co-tip-head': '#e2eaff', 'co-tip-icon': '#bfd0ff', 'co-tip-ink': '#1d3fc8', 'co-tip-line': '#c3d1f8',
        'shadow-card': 'inset 0 1px 0 #ffffff, 0 1px 0 #0000000a, 0 10px 24px -16px #00000047', 'shadow-pop': 'inset 0 1px 0 #ffffff8c, 1.5px 2.5px 0 #121214', 'shadow-tag': 'inset 0 1px 0 #ffffff99, 0 1.5px 0 #2b2b31',
        'shadow-ghost': '0 1.5px 0 #2b2b31', 'shadow-chip': '0 1px 0 #00000012', 'co-shadow': '0 1.5px 0 #2b2b31, 0 14px 26px -20px #00000066' },
      dark: { paper: '#0e0e10', 'paper-2': '#111113', card: '#161618', 'card-2': '#131315', stage: '#121214', 'next-tile': '#1e1e21', 'code-bg': '#0a0a0b', line: '#2a2a2f', 'line-soft': '#202024', 'line-strong': '#46464e', 'grid-line': '#6c717c', ink: '#f4f4f5', 'ink-2': '#d9d9de', muted: '#a2a2ab', 'muted-2': '#8f8f99',
        green: '#806000', 'green-2': '#9a7000', 'green-3': '#e8590c', 'green-tile': '#2b2410', 'green-tile-line': '#4d3f12', violet: '#5e2148', 'violet-tile': '#2e1626', 'violet-tile-line': '#4c2340', mint: '#1f2f5e', sand: '#4d3d06', link: '#7c9cff',
        good: '#40c057', 'good-ink': '#8ce99a', warn: '#ff922b', 'warn-text': '#ffc078', bad: '#ff6b6b', 'bad-text': '#ffa8a8', 'problem-tile': '#3d1517', 'problem-line': '#5e2327', 'problem-ink': '#ffb5b5',
        'co-warn-head': '#3b1618', 'co-warn-icon': '#5c2125', 'co-warn-ink': '#ffbcbc', 'co-warn-line': '#56252a', 'co-insight-head': '#3a1630', 'co-insight-icon': '#5a2249', 'co-insight-ink': '#ffc4e3', 'co-insight-line': '#552645',
        'co-next-head': '#382c06', 'co-next-icon': '#57440b', 'co-next-ink': '#ffe08a', 'co-next-line': '#54451a', 'co-tip-head': '#152452', 'co-tip-icon': '#213679', 'co-tip-ink': '#bccdff', 'co-tip-line': '#273b72',
        'shadow-card': 'inset 0 1px 0 #ffffff0a, 0 1px 0 #00000099, 0 10px 22px -14px #000000', 'shadow-pop': 'inset 0 1px 0 #ffffff0d, 1.5px 2.5px 0 #000000', 'shadow-tag': 'inset 0 1px 0 #ffffff0d, 0 1.5px 0 #000000',
        'shadow-ghost': '0 1.5px 0 #000000', 'shadow-chip': '0 1px 0 #00000080', 'co-shadow': '0 1.5px 0 #000000, 0 14px 26px -20px #000000' },
      trays: {
        light: { 'tray-ink': '#121214', 'tray-theory': '#fff8f1', 'tray-practice': '#fbf6fd', 'tray-recap': '#f3f9f7', 'tray-theory-meta': '#5a5c63', 'tray-practice-meta': '#5a5c63', 'tray-recap-meta': '#5a5c63',
          'tray-theory-mark': '#e8590c', 'tray-practice-mark': '#e03d82', 'tray-recap-mark': '#1d3fc8', 'tray-edge': '3px', 'tray-shadow': '0 0 0 1px #00000012, 0 1px 2px #0000000f, 0 14px 30px -14px #00000045' },
        dark: { 'tray-ink': '#f4f4f5', 'tray-theory': '#1f1c19', 'tray-practice': '#1e1b20', 'tray-recap': '#191e1c', 'tray-theory-meta': '#a2a2ab', 'tray-practice-meta': '#a2a2ab', 'tray-recap-meta': '#a2a2ab',
          'tray-theory-mark': '#ff8a3d', 'tray-practice-mark': '#f06fa8', 'tray-recap-mark': '#7c9cff', 'tray-edge': '3px', 'tray-shadow': 'inset 0 1px 0 #ffffff0f, 0 0 0 1px #ffffff14, 0 16px 32px -14px #000000' }
      },
      art: { '#fbf6ef': '#ffffff', '#fdfaf5': '#ffffff', '#fffdf8': '#ffffff', '#fbf8f4': '#ffffff', '#e7ddd0': '#e6e6eb', '#cfc5b8': '#cdcdd4', '#b9b1a7': '#b5b5bd', '#6b5236': '#454a57', '#3a2a14': '#1e222b',
        '#e7ddf5': '#ffd8ea', '#f6e6c9': '#ffefad', '#dff0de': '#dce7ff', '#f8d5cf': '#ffdad6', '#8f2a22': '#b3151c',
        '#dfebf9': '#e5edff', '#cde0f5': '#d0deff', '#bcd3ef': '#b3c7ff', '#a9c5e8': '#98b2fb', '#e2f2d7': '#e2f6e7', '#d1e9c2': '#cbeed4', '#c3e1b2': '#ace2bb', '#b3d79f': '#92d6a5',
        '#fee6cc': '#ffe9d9', '#fcd4ad': '#ffd4b3', '#f9c697': '#ffbd8c', '#f3b47f': '#ffa86a', '#fff3d6': '#fff8d1', '#fee7b8': '#ffed99', '#fcdb9c': '#ffe066', '#f6cd82': '#fcd23f',
        '#f2eaf9': '#ffedf6', '#e6dbf4': '#ffdaeb', '#d9cbef': '#ffc2de', '#cbbae6': '#f9abd0', '#f6f1fa': '#fbfbfd', '#ece4f4': '#f1f2f6', '#e2d8ee': '#e4e6ed', '#d6c9e6': '#d6d9e3', '#e3d6f3': '#e3eaff', '#c9b5e6': '#b8c9ff',
        '#9fd28f': '#7fd394', '#e8834d': '#ff7b33', '#efb041': '#ffc61a', '#b79ce6': '#f78cbd', '#e5534b': '#f03e3e', '#fde3df': '#ffe3e0', '#c0392b': '#e03131' } },
    // Midnight: one clear hue (blue), made in OKLCH from a hue and a chroma; it sets its own diagram grid tint (grid-line).
    { id: 'midnight', name: 'Midnight', slab: ['#edf7ff', '#e5effc', '#dde6f4', '#d3dcea'],
      light: { paper: '#ddebfe', 'paper-2': '#e2eeff', card: '#ebf3ff', 'card-2': '#e6f0ff', stage: '#f1f7ff', 'next-tile': '#f7fbff', 'code-bg': '#d5e3f8', line: '#c4d4eb', 'line-soft': '#cfdef3', 'line-strong': '#96a7c1', 'grid-line': '#5f7698', ink: '#011b55', 'ink-2': '#1a356a', muted: '#48608c', green: '#a1d1ff', 'green-tile': '#d3e8ff', 'green-tile-line': '#a2c0e8' },
      dark: { paper: '#041633', 'paper-2': '#051935', card: '#0a1d39', 'card-2': '#081b36', stage: '#10223c', 'next-tile': '#172942', 'code-bg': '#020f28', line: '#20334f', 'line-soft': '#182a45', 'line-strong': '#3b4e6a', 'grid-line': '#4f75ae', ink: '#e3edff', 'ink-2': '#cad6ec', muted: '#99a8c4', green: '#0b4c92', 'green-tile': '#16365c', 'green-tile-line': '#1d4371' } },
    { id: 'contrast', name: 'High contrast', short: 'Contrast', slab: ['#ffffff', '#f3f3f3', '#e4e4e4', '#d4d4d4'],
      light: M(['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#f0f0f0', '#8a8a8a', '#3a3a3a', '#000000', '#111111', '#3d3d3d', '#ffe14d', '#fff4b8', '#000000']),
      dark: M(['#000000', '#0a0a0a', '#0d0d0d', '#141414', '#1a1a1a', '#6e6e6e', '#bdbdbd', '#ffffff', '#f0f0f0', '#c8c8c8', '#7a5f00', '#3a3000', '#8a7400']) }
  ];
  /* The group trays (Theory, Practice, Recap and resources) take their colours from the palette, so they sit well in every theme.
     Each tray is the page colour one step deeper (darker in light mode, lighter in dark mode), with a fixed hue in the same order
     in every theme (orange, violet, mint), shifted a little toward the theme: half the page's own tint and a share of its accent
     (green), capped so that no tray leaves its hue family. The rule then checks its own result: each tray must stand clearly apart
     from the page and the cards (OKLab distance 0.05 or more) and from the other two trays (0.08 or more); while one does not, the
     step and the hue grow. The text on the trays is the palette's ink (WCAG AA 5:1 or more, else black or white) and, for the
     counts, a mix of ink and tray as strong as the palette's own muted text (5:1 to 7:1); the marks are 3:1 or more on their tray.
     Every palette sets paper, card, green and ink. The colours go to the page as --tray-*, which lesson.css reads. A palette with
     trays (Clean) replaces these colours with its own and may add --tray-edge (an edge in the mark colour) and --tray-shadow. */
  var TRAYS = [['theory', 62, 1], ['practice', 302, 1], ['recap', 158, 0.9]];  // name, OKLCH hue, share of the chroma
  var hexRGB = function (h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); };
  var lin = function (c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  function toLab(h) {
    var c = hexRGB(h).map(lin), l = Math.cbrt(0.4122214708 * c[0] + 0.5363325363 * c[1] + 0.0514459929 * c[2]),
      m = Math.cbrt(0.2119034982 * c[0] + 0.6806995451 * c[1] + 0.1073969566 * c[2]), s = Math.cbrt(0.0883024619 * c[0] + 0.2817188376 * c[1] + 0.6299787005 * c[2]);
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
  }
  function labLin(p) {
    var l = Math.pow(p[0] + 0.3963377774 * p[1] + 0.2158037573 * p[2], 3), m = Math.pow(p[0] - 0.1055613458 * p[1] - 0.0638541728 * p[2], 3), s = Math.pow(p[0] - 0.0894841775 * p[1] - 1.2914855480 * p[2], 3);
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
  }
  // OKLab to hex; a colour outside sRGB loses chroma (its lightness and hue stay)
  function toHex(p) {
    var ok = function (k) { return labLin([p[0], p[1] * k, p[2] * k]).every(function (c) { return c >= -0.0005 && c <= 1.0005; }); }, k = 1, lo = 0, hi = 1, i;
    if (!ok(1)) { for (i = 0; i < 16; i++) { k = (lo + hi) / 2; if (ok(k)) lo = k; else hi = k; } k = lo; }
    return '#' + labLin([p[0], p[1] * k, p[2] * k]).map(function (c) {
      c = Math.min(1, Math.max(0, c)); c = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
      return ('0' + Math.round(c * 255).toString(16)).slice(-2);
    }).join('');
  }
  var lum = function (h) { var c = hexRGB(h).map(lin); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  var ratio = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  var dist = function (a, b) { var p = toLab(a), q = toLab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
  var mix = function (a, b, t) { var p = toLab(a), q = toLab(b); return toHex([0, 1, 2].map(function (i) { return p[i] * t + q[i] * (1 - t); })); };
  var tone = function (L, tint, hue, c) { var r = hue * Math.PI / 180; return toHex([L, tint[0] + c * Math.cos(r), tint[1] + c * Math.sin(r)]); };
  function trayVars(v, dark) {
    var P = toLab(v.paper), A = toLab(v.green), d = dark ? 1 : -1, out = {}, step, fix, L, t;
    var chroma = dark ? 0.048 : 0.058;
    var tint = [P[1] / 2 + A[1] * 0.3, P[2] / 2 + A[2] * 0.3], tl = Math.hypot(tint[0], tint[1]), cap = 0.4 * chroma;
    if (tl > cap) tint = [tint[0] * cap / tl, tint[1] * cap / tl];
    for (step = dark ? 0.075 : 0.035; ; step += 0.01, chroma += 0.004) {
      L = dark ? Math.max(0.28, P[0] + step) : Math.min(0.92, P[0] - step);
      fix = TRAYS.map(function (g) { return tone(L, tint, g[1], chroma * g[2]); });
      if (step > 0.2 || fix.every(function (f, i) { return dist(f, v.paper) >= 0.05 && dist(f, v.card) >= 0.05 && dist(f, fix[(i + 1) % 3]) >= 0.08; })) break;
    }
    var ink = fix.every(function (f) { return ratio(v.ink, f) >= 5; }) ? v.ink : dark ? '#ffffff' : '#000000';
    var want = Math.min(7, Math.max(5, v.muted ? ratio(v.muted, v.paper) : 5));
    out['tray-ink'] = ink;
    TRAYS.forEach(function (g, n) {
      var f = fix[n], mk;
      for (t = 0.3; t < 1 && ratio(mix(ink, f, t), f) < want; t += 0.02);
      for (L = dark ? 0.66 : 0.64; ; L += d * 0.02) { mk = tone(L, tint, g[1], 0.12); if (ratio(mk, f) >= 3.2 || L < 0.3 || L > 0.95) break; }
      out['tray-' + g[0]] = f; out['tray-' + g[0] + '-meta'] = mix(ink, f, Math.min(t, 1)); out['tray-' + g[0] + '-mark'] = mk;
    });
    return out;
  }
  var pal = { light: 'paper', dark: 'paper' }, sp = store.get('afz-palette', null);
  var getPal = function (id) { return PALS.filter(function (p) { return p.id === id; })[0] || PALS[0]; };
  if (sp) { if (PALS.some(function (p) { return p.id === sp.light; })) pal.light = sp.light; if (PALS.some(function (p) { return p.id === sp.dark; })) pal.dark = sp.dark; }
  var curMode = function () { return html.dataset.theme === 'dark' ? 'dark' : 'light'; };
  var palStyle = null;
  /* A palette with art recolours the diagrams: the diagram code draws with fixed colours (bundle.js, library.js), and each one the
     palette names takes its new colour through CSS (fill, stroke and gradient stops), as do the legend dots under the stage. */
  function artCSS(art, sel) {
    return Object.keys(art || {}).map(function (k) {
      return ['fill', 'stroke', 'stop-color'].map(function (a) { return sel + ' .ido-stage-svg [' + a + '="' + k + '"]{' + a + ':' + art[k] + '}'; }).join('') +
        sel + ' .ido-stage__legend .ido-dot[style*="' + k + '"]{background:' + art[k] + '!important}';
    }).join('');
  }
  function palCSS() {
    if (!palStyle) { palStyle = document.createElement('style'); document.head.appendChild(palStyle); }
    palStyle.textContent = ['light', 'dark'].map(function (m) {
      var p = getPal(pal[m]), v = p[m], t = trayVars(v, m === 'dark'), sel = 'html[data-theme="' + m + '"]', css = function (o) { return Object.keys(o).map(function (k) { return '--' + k + ':' + o[k]; }); };
      if (p.trays) Object.keys(p.trays[m]).forEach(function (k) { t[k] = p.trays[m][k]; });  // a palette's own trays (Clean)
      return sel + '{' + css(v).concat(css(t)).join(';') + '}' + artCSS(p.art, sel);
    }).join('\n');
    if (D && D.materialStops) D.materialStops.slab = getPal(pal[curMode()]).slab.slice();
  }
  function palUI() {
    if (!ui) return;
    var m = curMode();
    $('palMode').textContent = m === 'dark' ? 'dark mode' : 'light mode';
    $('palSwap').textContent = 'Edit ' + (m === 'dark' ? 'light' : 'dark') + ' mode';
    $('palList').innerHTML = PALS.map(function (p) {
      var v = p[m]; var sw = (p.swatch || ['paper', 'card', 'green', 'ink']).map(function (k) { return '<i style="background:' + v[k] + '"></i>'; }).join('');
      return '<button class="pchip" data-pal="' + p.id + '" aria-pressed="' + (pal[m] === p.id) + '" title="' + p.name + '"><span class="pchip__sw" aria-hidden="true">' + sw + '</span>' + (p.short || p.name) + '</button>';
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
