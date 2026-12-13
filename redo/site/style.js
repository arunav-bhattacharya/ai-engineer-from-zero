/* The Style menu: light or dark theme, fonts, text size, boldness and colour themes. The lesson pages and the landing page
   share this file, so a choice made on one page shows on every page. The choices are kept in this browser: afz-theme,
   afz-font2, afz-tsize, afz-bold and afz-palette.
   A page needs: style.css after ds.css; the markup of stylepop.html in its header, inside an element with class
   style-wrap (the popover opens below it); and this file, then afzStyle.init(), before the page draws a diagram.
   init() puts the saved choices on the page, sets IsoDiagram.measure (labels are measured in the chosen diagram font and
   weight) and starts the menu. on(fn) calls fn(what) after each change, what being 'theme', 'palette', 'font', 'size',
   'bold' or 'reset', so the page can draw its diagrams again (and, on 'reset', reset its own choices). It takes no lesson data. */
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
  // does not allow serving its fonts (SF, New York, Iowan) as web fonts, Proxima Nova and Benton Sans are paid fonts, and Palatino and
  // Sans-serif are the system's own faces. They show on devices with the fonts installed; other devices get the fallback in the stack.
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
    ['Sans-serif', 'Sans', '', SYS_SANS, 'System font'], ['SF Pro', 'Sans', '', SF_PRO_V], ['SF Pro Display', 'Sans', '', SF_PRO], ['Proxima Nova', 'Sans', '', PROXIMA, 'Paid font'], ['Benton Sans', 'Sans', '', BENTON, 'Paid font'], ['Inter', 'Sans', 'wght@400..800'], ['Space Grotesk', 'Sans', 'wght@400..700'], ['Outfit', 'Sans', 'wght@400..800'], ['Manrope', 'Sans', 'wght@400..800'],
    ['Plus Jakarta Sans', 'Sans', 'wght@400..800'], ['Instrument Sans', 'Sans', 'wght@400..700'], ['Archivo', 'Sans', 'wght@400..800'],
    ['Atkinson Hyperlegible Next', 'Sans', 'wght@400..800'], ['Source Sans 3', 'Sans', 'wght@400..800'], ['IBM Plex Sans', 'Sans', 'wght@400..700'], ['Public Sans', 'Sans', 'wght@400..800'], ['Nunito Sans', 'Sans', 'wght@400..800'], ['Lato', 'Sans', 'wght@400;700'],
    ['Open Sans', 'Sans', 'wght@400..800'], ['Readex Pro', 'Sans', 'wght@400..700'], ['Hanken Grotesk', 'Sans', 'wght@400..800'], ['Libre Franklin', 'Sans', 'wght@400..800'], ['Noto Sans', 'Sans', 'wght@400..800'],
    ['DM Sans', 'Sans', 'wght@400..800'], ['Sora', 'Sans', 'wght@400..800'], ['Lexend', 'Sans', 'wght@400..800'], ['Figtree', 'Sans', 'wght@400..800'], ['Work Sans', 'Sans', 'wght@400..800'], ['Rubik', 'Sans', 'wght@400..800'],
    ['Google Sans Flex', 'Sans', 'wght@400..800'], ['Roboto', 'Sans', 'wght@400..800'], ['Fira Sans', 'Sans', 'wght@400;500;600;700;800'], ['PT Sans', 'Sans', 'wght@400;700'],
    ['Commissioner', 'Sans', 'wght@400..800'], ['Andika', 'Sans', 'wght@400;700'], ['Kanchenjunga', 'Sans', 'wght@400;500;600;700'], ['Livvic', 'Sans', 'wght@400;500;600;700'],
    ['Imprima', 'Sans', ''], ['Lunasima', 'Sans', 'wght@400;700'], ['Pavanam', 'Sans', ''],
    ['Comfortaa', 'Rounded', 'wght@400..700'], ['SF Pro Rounded', 'Rounded', '', SF_ROUND], ['Nunito', 'Rounded', 'wght@400..800'], ['Quicksand', 'Rounded', 'wght@400..700'], ['Fredoka', 'Rounded', 'wght@400..700'], ['Varela Round', 'Rounded', ''],
    ['M PLUS Rounded 1c', 'Rounded', 'wght@400;500;700;800'], ['Baloo 2', 'Rounded', 'wght@400..800'], ['Gowun Dodum', 'Rounded', ''], ['Manjari', 'Rounded', 'wght@400;700'], ['Zen Maru Gothic', 'Rounded', 'wght@400;500;700;900'],
    ['New York', 'Serif', '', NEW_YORK], ['Iowan Old Style', 'Serif', '', IOWAN], ['Palatino', 'Serif', '', PALATINO, 'System font'], ['Newsreader', 'Serif', 'opsz,wght@6..72,400..800'], ['Fraunces', 'Serif', 'wght@400..800'], ['Source Serif 4', 'Serif', 'wght@400..800'], ['IBM Plex Serif', 'Serif', 'wght@400;700'], ['Young Serif', 'Serif', ''],
    ['Lora', 'Serif', 'wght@400..700'], ['Merriweather', 'Serif', 'wght@400;700'], ['Roboto Slab', 'Serif', 'wght@400..800'], ['Zilla Slab', 'Serif', 'wght@400;500;600;700'], ['Bitter', 'Serif', 'wght@400..800'],
    ['Literata', 'Serif', 'opsz,wght@7..72,400..800'], ['Charis SIL', 'Serif', 'wght@400;700'], ['Crimson Pro', 'Serif', 'wght@400..800'], ['EB Garamond', 'Serif', 'wght@400..800'], ['Libre Baskerville', 'Serif', 'wght@400;700'], ['Spectral', 'Serif', 'wght@400;500;600;700'],
    ['Alegreya', 'Serif', 'wght@400..800'], ['PT Serif', 'Serif', 'wght@400;700'], ['Vollkorn', 'Serif', 'wght@400..800'], ['Gelasio', 'Serif', 'wght@400..700'], ['Noto Serif', 'Serif', 'wght@400..800'],
    ['Caveat', 'Hand', 'wght@400..700'], ['Kalam', 'Hand', 'wght@400;700'], ['Patrick Hand', 'Hand', ''], ['Architects Daughter', 'Hand', ''],
    ['Shantell Sans', 'Hand', 'wght@400..800'], ['Gochi Hand', 'Hand', ''], ['Indie Flower', 'Hand', ''], ['Gaegu', 'Hand', 'wght@400;700'],
    ['Playpen Sans', 'Hand', 'wght@400..800'], ['Mali', 'Hand', 'wght@400;500;600;700'], ['Klee One', 'Hand', 'wght@400;600'],
    ['Cause', 'Hand', 'wght@400..800'], ['Delius', 'Hand', ''], ['Iansui', 'Hand', '']
  ];
  var CATS = ['All', 'Reading', 'Mono', 'Sans', 'Rounded', 'Serif', 'Hand'];
  // Reading: faces made for long text (book and screen serifs, and sans faces with open shapes and clear letters), serifs first
  var READ = ['Literata', 'Charis SIL', 'Source Serif 4', 'Newsreader', 'Lora', 'Merriweather', 'Crimson Pro', 'EB Garamond', 'Libre Baskerville', 'PT Serif', 'Spectral', 'Vollkorn', 'Gelasio', 'Alegreya', 'Noto Serif', 'Iowan Old Style', 'New York',
    'Instrument Sans', 'Atkinson Hyperlegible Next', 'Inter', 'Source Sans 3', 'IBM Plex Sans', 'Public Sans', 'Lato', 'Open Sans', 'Nunito Sans', 'Readex Pro', 'Lexend', 'Noto Sans', 'Andika', 'Fira Sans', 'PT Sans', 'Google Sans Flex', 'Roboto', 'SF Pro'];
  var FALLBACK = { Mono: 'ui-monospace, monospace', Sans: 'system-ui, sans-serif', Rounded: 'system-ui, sans-serif', Serif: 'Georgia, serif', Hand: 'cursive' };
  var okF = function (n) { return FONTS.some(function (f) { return f[0] === n; }); };
  var fs = { cat: 'All', target: 'diagram', diagram: 'Inter', text: 'Inter' }, loaded = { 'JetBrains Mono': true, Inter: true };
  var sf = store.get('afz-font2', null);
  // applyFont saves on every page load, so the old defaults (Comfortaa, Instrument Sans) are not a choice: let Inter replace them
  if (sf && sf.diagram === 'Comfortaa' && sf.text === 'Instrument Sans') sf = null;
  if (sf) { if (okF(sf.diagram)) fs.diagram = sf.diagram; if (okF(sf.text)) fs.text = sf.text; }
  var info = function (name) { return FONTS.filter(function (f) { return f[0] === name; })[0]; };
  var stack = function (name) { var f = info(name); return f[3] || '"' + name + '", ' + FALLBACK[f[1]]; };
  var addLink = function (href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); return l; };
  // the weights in use (weights() in Boldness), loaded before a diagram is measured; axisOf() asks for the face's full weight range
  function loadFont(name) {
    if (info(name)[3]) return Promise.resolve();  // a local face (Apple or Anthropic): nothing to fetch
    var faces = function () { return document.fonts ? Promise.all(weights(name).map(function (w) { return document.fonts.load(w + ' 13px "' + name + '"'); })) : Promise.resolve(); };
    if (loaded[name]) return faces().then(null, function () {});
    loaded[name] = true; var f = info(name), a = axisOf(f);
    var href = function (x) { return 'https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + (x ? ':' + x : '') + '&display=swap'; };
    return new Promise(function (res) {
      var done = function () { faces().then(res, res); }, l = addLink(href(a));
      l.onload = done;
      // the wider weight range was refused: ask again for the range the font list gives
      l.onerror = function () { if (a === f[2]) return res(); var m = addLink(href(f[2])); m.onload = done; m.onerror = res; };
    });
  }
  var mctx = document.createElement('canvas').getContext('2d');
  // the pill weight (as ds.css sets it) moved by the diagram boldness
  function measure(t) { mctx.font = Math.max(100, Math.min(900, (fs.diagram === 'Comfortaa' ? 700 : 500) + 100 * bold.diagram)) + ' 10.5px ' + stack(fs.diagram); return mctx.measureText(t).width; }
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
  function applyFont() { setFontVars(); setBoldVars(); store.set('afz-font2', { diagram: fs.diagram, text: fs.text }); fontUI(); }
  function pick(name) { var t = fs.target; fs[t] = name; applyFont(); emit('font'); loadFont(name).then(function () { if (fs[t] === name) emit('font'); }); }

  /* ---------------- Text size ----------------
     A slider from small to large in steps of 5%. 1.1 is the default (reading text 16px, code 13.5px), shown as 100%. A size saved
     by the old five buttons (xs to xl) is read as the scale it had. */
  var TS = { min: 0.85, max: 1.45, step: 0.05, def: 1.1 }, TS_OLD = { xs: 0.92, s: 1, m: 1.1, l: 1.21, xl: 1.33 };
  var tsOk = function (v) { v = Number(v); return isFinite(v) ? Math.round(Math.max(TS.min, Math.min(TS.max, v)) * 1000) / 1000 : TS.def; };
  var tsz = store.get('afz-tsize', TS.def); tsz = tsOk(TS_OLD[tsz] || tsz);
  var tsName = function (v) { return Math.round(v / TS.def * 100) + '%'; };
  function tsUI() {
    if (ui) sliderUI($('textSize'), TS.min, TS.max, TS.step, tsz, tsName(tsz));
    html.style.setProperty('--text-scale', tsz);
  }
  // one slider row: its range, value and the words in its output
  function sliderUI(el, min, max, step, v, words) {
    if (!el) return;
    var r = el.querySelector('input'), o = el.querySelector('output');
    r.min = min; r.max = max; r.step = step; if (Number(r.value) !== v) r.value = v;
    r.setAttribute('aria-valuetext', words); o.textContent = words;
  }

  /* ---------------- Boldness ----------------
     Two sliders, Text and Diagram, from 2 steps lighter to 2 steps bolder in half steps, Normal in the middle. One step
     adds 100 to every font weight, so each element keeps its weight relative to the others (a heading stays bolder than
     the body text). The levels are --text-bold and --diagram-bold on <html> (-200 to 200), and data-tbold and data-dbold
     when they are not Normal.
       Text     boldSheets() adds var(--text-bold) to each font-weight in the page's style sheets, also the ones that a
                script adds later. style.css gives the base weights (the page, headings, b and strong).
       Diagram  ds.css adds var(--diagram-bold) to the weights of the SVG text, and measure() measures the pills at the
                moved weight, so a bolder pill gets wider and its text stays inside it.
     A face shows the nearest weight that it has. A face whose lightest weight is above the one asked for cannot get lighter,
     so the steps it lacks become a lighter ink (--text-faint, --diagram-faint; style.css), and the slider still has an effect. */
  var bName = function (v) { return v === 0 ? 'Normal' : (v < 0 ? 'Lighter ' : 'Bolder ') + Math.abs(v); };
  var bOk = function (v) { v = Number(v); return isFinite(v) && Math.abs(v) <= 2 && v * 2 % 1 === 0; };
  var bold = { text: 0, diagram: 0 }, sbd = store.get('afz-bold', null);
  if (sbd) ['text', 'diagram'].forEach(function (k) { if (bOk(sbd[k])) bold[k] = Number(sbd[k]); });
  // The lightest weight of each font that has none at 100 (fonts.google.com metadata; the local faces by their installed
  // weights). A font that is not here goes down to 100.
  var MINW = {}, MINW_BY = {
    160: ['Readex Pro'],
    200: ['Source Code Pro', 'Manrope', 'Plus Jakarta Sans', 'Atkinson Hyperlegible Next', 'Source Sans 3', 'Nunito Sans', 'Nunito', 'Newsreader',
      'Source Serif 4', 'Literata', 'Crimson Pro', 'Spectral', 'Mali'],
    300: ['Google Sans Code', 'DM Mono', 'Fira Code', 'Red Hat Mono', 'Spline Sans Mono', 'Space Grotesk', 'Open Sans', 'Figtree', 'Rubik', 'Comfortaa',
      'Quicksand', 'Fredoka', 'Zen Maru Gothic', 'Merriweather', 'Zilla Slab', 'Kalam', 'Shantell Sans', 'Gaegu', 'SF Mono'],
    400: ['Space Mono', 'Ubuntu Mono', 'Instrument Sans', 'PT Sans', 'Andika', 'Kanchenjunga', 'Imprima', 'Lunasima', 'Pavanam', 'Varela Round', 'Baloo 2',
      'Gowun Dodum', 'Young Serif', 'Lora', 'Charis SIL', 'EB Garamond', 'Libre Baskerville', 'Alegreya', 'PT Serif', 'Vollkorn', 'Gelasio', 'Caveat',
      'Patrick Hand', 'Architects Daughter', 'Gochi Hand', 'Indie Flower', 'Klee One', 'Delius', 'Iansui', 'New York', 'Iowan Old Style', 'Palatino'] };
  Object.keys(MINW_BY).forEach(function (w) { MINW_BY[w].forEach(function (n) { MINW[n] = Number(w); }); });
  // The heaviest weight of the fonts that stop under 900 at or below the base weights (a one-weight font draws its Normal at 400).
  var MAXW = { 'DM Mono': 500, 'Klee One': 600 };
  ['Imprima', 'Pavanam', 'Varela Round', 'Gowun Dodum', 'Young Serif', 'Patrick Hand', 'Architects Daughter', 'Gochi Hand', 'Indie Flower', 'Delius', 'Iansui']
    .forEach(function (n) { MAXW[n] = 400; });
  // The lighter steps (0 to 2) that the face cannot draw: the level asks for 100 per step under the base weight (the body text
  // 400, the diagram pills 500, Comfortaa 700); the face draws the weight nearest to it in its range; what is left is faint.
  function faint(k) {
    var name = fs[k], L = bold[k], base = k === 'text' ? 400 : (name === 'Comfortaa' ? 700 : 500);
    if (L >= 0) return 0;
    var lo = MINW[name] || 100, hi = MAXW[name] || 900, e = function (w) { return Math.max(lo, Math.min(hi, w)); };
    return Math.max(0, Math.min(2, (-100 * L - (e(base) - e(base + 100 * L))) / 100));
  }
  // The weight range of each Google font (fonts.google.com metadata, kept to 100..900): axisOf() asks for it in place of the
  // range in FONTS, so the lighter and bolder levels have faces to show. A font that is not here keeps its range from FONTS.
  var WGHT = { 'JetBrains Mono': '100..800', 'IBM Plex Mono': '100;200;300;400;500;600;700', 'DM Mono': '300;400;500', 'Geist Mono': '100..900',
    'Fira Code': '300..700', 'Red Hat Mono': '300..700', 'Source Code Pro': '200..900', 'Martian Mono': '100..800', 'Azeret Mono': '100..900',
    'Spline Sans Mono': '300..700', 'Victor Mono': '100..700', 'Inter': '100..900', 'Space Grotesk': '300..700', 'Outfit': '100..900',
    'Manrope': '200..800', 'Plus Jakarta Sans': '200..800', 'Archivo': '100..900', 'Atkinson Hyperlegible Next': '200..800', 'Source Sans 3': '200..900',
    'IBM Plex Sans': '100..700', 'Public Sans': '100..900', 'Nunito Sans': '200..900', 'Lato': '100;300;400;700;900', 'Open Sans': '300..800',
    'Readex Pro': '160..700', 'Hanken Grotesk': '100..900', 'Libre Franklin': '100..900', 'Noto Sans': '100..900', 'DM Sans': '100..900',
    'Sora': '100..800', 'Lexend': '100..900', 'Figtree': '300..900', 'Work Sans': '100..900', 'Rubik': '300..900', 'Google Sans Flex': '100..900',
    'Roboto': '100..900', 'Fira Sans': '100;200;300;400;500;600;700;800;900', 'Commissioner': '100..900', 'Livvic': '100;200;300;400;500;600;700;900',
    'Comfortaa': '300..700', 'Nunito': '200..900', 'Quicksand': '300..700', 'Fredoka': '300..700', 'M PLUS Rounded 1c': '100;300;400;500;700;800;900',
    'Manjari': '100;400;700', 'Newsreader': '200..800', 'Fraunces': '100..900', 'Source Serif 4': '200..900', 'IBM Plex Serif': '100;200;300;400;500;600;700',
    'Merriweather': '300..900', 'Roboto Slab': '100..900', 'Zilla Slab': '300;400;500;600;700', 'Bitter': '100..900', 'Literata': '200..900',
    'Crimson Pro': '200..900', 'Libre Baskerville': '400..700', 'Spectral': '200;300;400;500;600;700;800', 'Alegreya': '400..900', 'Vollkorn': '400..900',
    'Noto Serif': '100..900', 'Kalam': '300;400;700', 'Shantell Sans': '300..800', 'Gaegu': '300;400;700', 'Playpen Sans': '100..800',
    'Mali': '200;300;400;500;600;700',
    'Zen Maru Gothic': '300;400;500;700;900', 'Cause': '100..900', 'Lunasima': '400;700' };
  // the Google axis string of a font with its full weight range: 'wght@400..800' becomes 'wght@100..900', and in
  // 'opsz,wght@6..72,400..800' only the weight part changes
  function axisOf(f) {
    var a = f[2] || '', w = WGHT[f[0]];
    if (!w) return a;
    if (!a) return 'wght@' + w;
    var p = a.split('@'), tags = p[0].split(','), k = tags.indexOf('wght');
    if (k < 0 || p.length !== 2) return a;
    if (tags.length === 1) return 'wght@' + w;
    if (w.indexOf(';') >= 0 || p[1].indexOf(';') >= 0) return a;   // a list of faces with more axes: keep it
    var v = p[1].split(','); v[k] = w; return p[0] + '@' + v.join(',');
  }
  // the weights to load for a font: 400 to 800, moved by the boldness of each role (text, diagram) that uses the font
  function weights(name) {
    var o = [], w = {};
    if (fs.text === name) o.push(bold.text);
    if (fs.diagram === name) o.push(bold.diagram);
    if (!o.length) o.push(0);
    o.forEach(function (d) { [400, 500, 600, 700, 800].forEach(function (x) { w[Math.max(100, Math.min(900, x + 100 * d))] = 1; }); });
    return Object.keys(w);
  }
  function setBoldVars() {
    var r = html.style;
    r.setProperty('--text-bold', String(100 * bold.text)); r.setProperty('--diagram-bold', String(100 * bold.diagram));
    if (bold.text) html.setAttribute('data-tbold', bold.text); else html.removeAttribute('data-tbold');
    if (bold.diagram) html.setAttribute('data-dbold', bold.diagram); else html.removeAttribute('data-dbold');
    [['text', 'tfaint'], ['diagram', 'dfaint']].forEach(function (k) {
      var f = faint(k[0]);
      r.setProperty('--' + k[0] + '-faint', String(f));
      if (f > 0) html.setAttribute('data-' + k[1], f); else html.removeAttribute('data-' + k[1]);
    });
  }
  function boldUI() {
    if (!ui) return;
    [['text', 'boldText'], ['diagram', 'boldDiagram']].forEach(function (k) { sliderUI($(k[1]), -2, 2, 0.5, bold[k[0]], bName(bold[k[0]])); });
  }
  function setBold(k, v) {
    v = Math.round(Math.max(-2, Math.min(2, Number(v))) * 2) / 2; if (v === bold[k]) return;
    bold[k] = v; store.set('afz-bold', bold); setBoldVars(); boldUI(); emit('bold');
    var name = fs[k]; loadFont(name).then(function () { if (bold[k] === v && fs[k] === name) emit('bold'); });
  }
  // Text: each font-weight in a style sheet becomes calc(weight + var(--text-bold, 0)). The diagram text has its own rules
  // in ds.css (selectors with ido-stage-svg or ido-t-), so those are left as they are. A font shorthand that has var() in
  // it keeps its weight in the shorthand until the page computes it, so the weight is changed there.
  var NAMED = { normal: '400', bold: '700' };
  function boldStyle(s) {
    var w = s.getPropertyValue('font-weight'), f;
    if (w) {
      w = NAMED[w] || w;
      if (w.indexOf('-bold') < 0 && /^(\d+(\.\d+)?|calc\(.*\)|var\(.*\))$/.test(w)) s.setProperty('font-weight', 'calc(' + w + ' + var(--text-bold, 0))', s.getPropertyPriority('font-weight'));
      return;
    }
    f = s.getPropertyValue('font');
    if (!f || f.indexOf('-bold') >= 0) return;
    var g = f.replace(/^(\s*(?:(?:italic|oblique|small-caps)\s+)*)(\d{3}|bold)(?=\s)/, function (m, pre, x) { return pre + 'calc(' + (NAMED[x] || x) + ' + var(--text-bold, 0))'; });
    if (g !== f) s.setProperty('font', g, s.getPropertyPriority('font'));
  }
  function boldRules(list) {
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (window.CSSKeyframesRule && r instanceof CSSKeyframesRule) continue;
      if (r.style && r.selectorText != null && !/ido-stage-svg|ido-t-/.test(r.selectorText)) boldStyle(r.style);
      if (r.cssRules) boldRules(r.cssRules);
    }
  }
  function boldSheets() {
    [].forEach.call(document.styleSheets, function (sh) { var rs; try { rs = sh.cssRules; } catch (e) { return; } if (rs) boldRules(rs); });  // a font sheet from Google is closed to scripts
  }

  /* ---------------- Colours: one template for every theme ----------------
     A theme gives three colours for each mode: paper, ink and accent. Every other colour on the page comes from the rules in
     tokens() below, the same for every theme, so moving between themes changes the light, not the room. The rules work in
     OKLab and OKLCH. need is 4.6:1 (WCAG AA with a small margin), 7:1 in High contrast.
       ink-2        ink mixed 18% toward the paper: body text that is not a heading
       muted        ink mixed about 40% toward the paper, more ink until it is need or more on the paper and on code-bg: labels, counts, rails
       hair         the ink at 11% (dark 16%, High contrast 30%) alpha: the only rule line (list spines, section openers, the header)
       code-bg      the paper 3.5% (dark 5%) toward the ink: code blocks and inline code, the one filled surface in the text
       accent-text  the accent, darker (dark mode: lighter) until it is need or more on the paper and on accent-wash: links, icons, current marks
       accent-mark  the same, until 3:1 or more on the paper: the 2px tick by the current entry, the progress line, done checks
       accent-wash  the accent at 12% (dark 18%) over the paper: the done button, a pressed control, a chosen menu item
       ok, warn, bad  fixed hues (green 150, amber 70, red 27), lightness set per mode until need or more on the paper: quiz
                    feedback and callout icons only
       ij-*         the code colours of IntelliJ Islands Light (light) and Islands Dark (dark), as lesson.css gives them; a colour
                    that is under need on code-bg keeps its hue and gets darker (dark mode: lighter) until it is need or more
     The names the rest of the CSS still uses (card, line, green, violet, co-*, shadow-*) are set from these, so no theme adds its
     own trays, art or shadows. The diagram keeps its house materials; its floor (stage, grid-line) and the plain slab follow the paper.
     Clean is the default in both modes. Clean Mist and Clean Teal change its paper or its accent; Linen and Ivory are Paper on a
     whiter paper. The Clean blue is a calm blue (OKLCH chroma about 0.12 light, 0.085 dark), not a violet one. */
  var THEMES = [
    { id: 'clean', name: 'Clean', light: { paper: '#ffffff', ink: '#121214', accent: '#3463a6' }, dark: { paper: '#0e0e10', ink: '#f4f4f5', accent: '#8fb7ea' } },
    { id: 'mist', name: 'Clean Mist', short: 'Mist', light: { paper: '#f5f7f9', ink: '#16181c', accent: '#3463a6' }, dark: { paper: '#181a1d', ink: '#e4e6ea', accent: '#8fb7ea' } },
    { id: 'teal', name: 'Clean Teal', short: 'Teal', light: { paper: '#ffffff', ink: '#121214', accent: '#007277' }, dark: { paper: '#0e0e10', ink: '#f4f4f5', accent: '#83cec8' } },
    { id: 'paper', name: 'Paper', light: { paper: '#f4ebe0', ink: '#1d1b18', accent: '#5e9a44' }, dark: { paper: '#211e1a', ink: '#efe6d6', accent: '#8cc46f' } },
    { id: 'linen', name: 'Linen', light: { paper: '#f8f1e8', ink: '#1d1b18', accent: '#5e9a44' }, dark: { paper: '#1e1c18', ink: '#efe6d6', accent: '#8cc46f' } },
    { id: 'ivory', name: 'Ivory', light: { paper: '#fbf7f0', ink: '#1d1b18', accent: '#5e9a44' }, dark: { paper: '#1b1917', ink: '#ece6dc', accent: '#8cc46f' } },
    { id: 'slate', name: 'Slate', light: { paper: '#eceff3', ink: '#161a20', accent: '#2a8a6e' }, dark: { paper: '#14171c', ink: '#e6ebf2', accent: '#5cc0a0' } },
    { id: 'graphite', name: 'Graphite', light: { paper: '#efefee', ink: '#161616', accent: '#c29a00' }, dark: { paper: '#151515', ink: '#ececea', accent: '#e0b93a' } },
    { id: 'lavender', name: 'Lavender', light: { paper: '#f0edf6', ink: '#1c1824', accent: '#7a5cc8' }, dark: { paper: '#18151f', ink: '#ece6f5', accent: '#a68ce8' } },
    { id: 'nord', name: 'Nord', light: { paper: '#e9edf2', ink: '#2e3440', accent: '#5e81ac' }, dark: { paper: '#2e3440', ink: '#eceff4', accent: '#88c0d0' } },
    { id: 'contrast', name: 'High contrast', short: 'Contrast', hc: true, light: { paper: '#ffffff', ink: '#000000', accent: '#1a5fd6' }, dark: { paper: '#000000', ink: '#ffffff', accent: '#8ab4ff' } }
  ];
  // IntelliJ Islands code colours (the same values as lesson.css, which uses them when the script has not run)
  var IJ = {
    light: { fg: '#080808', kw: '#0033b3', str: '#067d17', esc: '#0037a6', num: '#1750eb', com: '#8c8c8c', doc: '#8c8c8c', fn: '#00627a', field: '#871094',
      meta: '#9e880d', builtin: '#000080', self: '#94558d', magic: '#b200b2', bytes: '#8a822d', del: '#c7222d' },
    dark: { fg: '#bcbec4', kw: '#cf8e6d', str: '#6aab73', esc: '#cf8e6d', num: '#2aacb8', com: '#7a7e85', doc: '#5f826b', fn: '#56a8f5', field: '#c77dbb',
      meta: '#b3ae60', builtin: '#8888c6', self: '#94558d', magic: '#b200b2', bytes: '#a5c261', del: '#f75464' }
  };
  // A saved theme id that THEMES does not list maps to the nearest theme that it does list (and the saved choice is rewritten)
  var MOVED = { sage: 'paper', blush: 'paper', dune: 'paper', solarized: 'paper', forest: 'paper', apricot: 'paper', melon: 'paper',
    ocean: 'slate', sky: 'nord', iris: 'lavender', petal: 'lavender', midnight: 'nord', poppy: 'clean', lemon: 'graphite', harbor: 'nord' };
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
  // a in share t, b in share 1 - t: in OKLab (mix) and as paint over paint in sRGB (over, as CSS alpha draws it)
  var mix = function (a, b, t) { var p = toLab(a), q = toLab(b); return toHex([0, 1, 2].map(function (i) { return p[i] * t + q[i] * (1 - t); })); };
  var over = function (a, b, t) { var p = hexRGB(a), q = hexRGB(b); return '#' + p.map(function (c, i) { return ('0' + Math.round((c * t + q[i] * (1 - t)) * 255).toString(16)).slice(-2); }).join(''); };
  // the colour c, its OKLCH lightness moved (darker on a light paper, lighter on a dark one) until it is n:1 or more on every ground
  function fit(c, grounds, n, dark) {
    var p = toLab(c), L = p[0], h, i;
    if (grounds.every(function (g) { return ratio(c, g) >= n; })) return c;
    for (i = 0; i < 100; i++) {
      h = toHex([L, p[1], p[2]]);
      if (grounds.every(function (g) { return ratio(h, g) >= n; })) return h;
      L += dark ? 0.01 : -0.01; if (L < 0 || L > 1) break;
    }
    return dark ? '#ffffff' : '#000000';
  }
  var hue = function (H, C, L) { var r = H * Math.PI / 180; return toHex([L, C * Math.cos(r), C * Math.sin(r)]); };
  function tokens(t, dark, hc) {
    var P = t.paper, I = t.ink, A = t.accent, need = hc ? 7 : 4.6, s, o = {};
    var code = over(I, P, dark ? 0.05 : 0.035), wash = over(A, P, dark ? 0.18 : 0.12);
    for (s = 0.6; s < 1 && Math.min(ratio(mix(I, P, s), P), ratio(mix(I, P, s), code)) < need; s += 0.02);
    var muted = mix(I, P, Math.min(s, 1)), hair = I + (hc ? '4d' : dark ? '29' : '1c'), strong = I + (hc ? '80' : dark ? '4d' : '3d');
    var at = fit(A, [P, wash], need, dark), am = fit(A, [P], 3, dark);
    var sem = function (H) { return fit(hue(H, 0.15, dark ? 0.72 : 0.6), [P, code], need, dark); };
    var ok = sem(150), warn = sem(70), bad = sem(27), badWash = over(bad, P, dark ? 0.18 : 0.12);
    o = { paper: P, ink: I, 'ink-2': mix(I, P, 0.82), muted: muted, hair: hair, 'hair-strong': strong, 'code-bg': code,
      accent: A, 'accent-text': at, 'accent-mark': am, 'accent-wash': wash, ok: ok, warn: warn, bad: bad };
    // the names the rest of the CSS reads
    [['paper-2', P], ['sheet', P], ['card', P], ['card-2', code], ['stage', P], ['pill', P], ['next-tile', P], ['line', hair], ['line-soft', hair],
      ['line-strong', strong], ['edge', o['ink-2']], ['muted-2', muted], ['green', wash], ['green-2', mix(A, P, 0.45)], ['green-3', am], ['green-tile', wash],
      ['green-tile-line', hair], ['violet', wash], ['violet-tile', wash], ['violet-tile-line', hair], ['orange', wash], ['mint', wash], ['sand', wash],
      ['link', at], ['good', ok], ['good-ink', ok], ['warn-text', warn], ['bad-text', bad], ['problem-tile', badWash], ['problem-line', hair],
      ['problem-icon', badWash], ['problem-ink', bad], ['danger-pill', badWash], ['grid-line', mix(I, P, 0.3)],
      ['co-warn-ink', warn], ['co-insight-ink', at], ['co-next-ink', at], ['co-tip-ink', ok]].forEach(function (k) { o[k[0]] = k[1]; });
    Object.keys(IJ.light).forEach(function (k) { o['ij-' + k] = fit(IJ[dark ? 'dark' : 'light'][k], [code], need, dark); });
    ['co-warn', 'co-insight', 'co-next', 'co-tip'].forEach(function (k) { o[k + '-head'] = 'transparent'; o[k + '-icon'] = 'transparent'; o[k + '-line'] = hair; });
    ['shadow-card', 'shadow-pop', 'shadow-tag', 'shadow-ghost', 'shadow-chip', 'co-shadow'].forEach(function (k) { o[k] = 'none'; });
    return o;
  }
  // The plain slab of the diagram objects: the house slab (bundle.js, Paper's own) turned to the theme's light paper: each step
  // keeps its lightness and moves its tint by the difference between the theme's paper and Paper's, so Paper keeps the house slab
  var SLAB = ['#f7f0e7', '#f0e7dc', '#ece2d5', '#e3d7c8'];
  function slabOf(t) {
    var p = toLab(t.light.paper), q = toLab(getPal('paper').light.paper);
    return SLAB.map(function (h) { var s = toLab(h); return t.id === 'paper' ? h : toHex([s[0], s[1] + p[1] - q[1], s[2] + p[2] - q[2]]); });
  }
  var pal = { light: 'clean', dark: 'clean' }, sp = store.get('afz-palette', null);
  var getPal = function (id) { return THEMES.filter(function (p) { return p.id === id; })[0] || THEMES[0]; };
  var known = function (id) { id = MOVED[id] || id; return THEMES.some(function (p) { return p.id === id; }) ? id : null; };
  if (sp) { pal.light = known(sp.light) || 'clean'; pal.dark = known(sp.dark) || 'clean'; if (pal.light !== sp.light || pal.dark !== sp.dark) store.set('afz-palette', pal); }
  var curMode = function () { return html.dataset.theme === 'dark' ? 'dark' : 'light'; };
  var palStyle = null;
  function palCSS() {
    if (!palStyle) { palStyle = document.createElement('style'); document.head.appendChild(palStyle); }
    palStyle.textContent = ['light', 'dark'].map(function (m) {
      var p = getPal(pal[m]), t = tokens(p[m], m === 'dark', p.hc);
      return 'html[data-theme="' + m + '"]{' + Object.keys(t).map(function (k) { return '--' + k + ':' + t[k]; }).join(';') + '}';
    }).join('\n');
    if (D && D.materialStops) D.materialStops.slab = slabOf(getPal(pal[curMode()]));
  }
  function palUI() {
    if (!ui) return;
    var m = curMode();
    $('palMode').textContent = m === 'dark' ? 'dark mode' : 'light mode';
    $('palSwap').textContent = 'Edit ' + (m === 'dark' ? 'light' : 'dark') + ' mode';
    $('palList').innerHTML = THEMES.map(function (p) {
      var v = p[m]; var sw = ['paper', 'accent', 'ink'].map(function (k) { return '<i style="background:' + v[k] + '"></i>'; }).join('');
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
    setTheme(dark, false); setFontVars(); tsUI(); fontUI(); setBoldVars(); boldUI(); boldSheets();
    // a style sheet that a script adds later (search.js, highlight.js) gets the text boldness too
    if (window.MutationObserver) new MutationObserver(boldSheets).observe(document.head, { childList: true });
    if ($('theme')) $('theme').onclick = function () { setTheme(curMode() !== 'dark', true); emit('theme'); };
    if (ui) {
      // one small request draws every font's name in its own face
      var WEB = FONTS.filter(function (f) { return !f[3]; });
      addLink('https://fonts.googleapis.com/css2?' + WEB.slice(1).map(function (f) { return 'family=' + f[0].replace(/ /g, '+'); }).join('&') + '&text=' + encodeURIComponent(Array.from(new Set(WEB.map(function (f) { return f[0]; }).join('') + 'Aa')).join('')) + '&display=swap');
      $('fontTabs').onclick = function (e) { var b = e.target.closest('[data-cat]'); if (b) { fs.cat = b.dataset.cat; fontUI(); $('fontList').scrollTop = 0; } };
      $('fontList').onclick = function (e) { var b = e.target.closest('[data-font]'); if (b) pick(b.dataset.font); };
      $('fontTarget').onclick = function (e) { var b = e.target.closest('[data-target]'); if (b) { fs.target = b.dataset.target; fontUI(); } };
      // a slider moves the page while it is dragged (input) and saves the value when it is let go (change)
      [['text', 'boldText'], ['diagram', 'boldDiagram']].forEach(function (k) {
        var r = $(k[1]) && $(k[1]).querySelector('input'); if (r) r.oninput = function () { setBold(k[0], r.value); };
      });
      var tr = $('textSize').querySelector('input');
      tr.oninput = function () { tsz = tsOk(tr.value); tsUI(); emit('size'); };
      tr.onchange = function () { store.set('afz-tsize', tsz); };
      $('palList').onclick = function (e) { var b = e.target.closest('[data-pal]'); if (!b) return; pal[curMode()] = b.dataset.pal; store.set('afz-palette', pal); palCSS(); palUI(); emit('palette'); };
      $('palSwap').onclick = function () { $('theme').click(); };
      $('styleReset').onclick = function () {
        fs.diagram = 'Inter'; fs.text = 'Inter'; fs.cat = 'All'; pal = { light: 'clean', dark: 'clean' }; tsz = TS.def;
        bold = { text: 0, diagram: 0 };
        store.set('afz-palette', pal); store.set('afz-tsize', tsz); store.set('afz-bold', bold);
        tsUI(); setBoldVars(); boldUI(); palCSS(); palUI(); applyFont(); emit('reset');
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
