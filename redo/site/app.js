(function () {
  var D = window.IsoDiagram, LS = [window.LESSON_STAGE], META = window.LESSON_META, MEDIA = window.LESSON_MEDIA || {};
  var $ = function (id) { return document.getElementById(id); };
  var state = { l: 0, s: 0, paused: false }, stops = [], lastChips = {}, autoT = 0;
  try { var h = location.hash.slice(1).split('-'); var li = LS.findIndex(function (x) { return x.id === h[0]; }); if (li >= 0) { state.l = li; state.s = Math.min(+h[1] || 0, LS[li].steps.length - 1); } } catch (e) {}
  var TICK = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var ICON = { warn: '!', tip: TICK.replace(/10/g, '14'), insight: 'i', next: '→' };
  // Diagram options
  var DOPT_DEFAULT = { auto: 'on', grid: 'on', labels: 'on', shadows: 'on', lines: 'normal', speed: 'normal', zoom: 'm' };
  var DOPT_ROWS = [['auto', 'Auto-play steps', [['on', 'On'], ['off', 'Off']]], ['grid', 'Floor grid', [['on', 'On'], ['off', 'Off']]], ['labels', 'Labels', [['on', 'On'], ['off', 'Off']]], ['shadows', 'Soft shadows', [['on', 'On'], ['off', 'Off']]],
    ['lines', 'Arrow weight', [['thin', 'Thin'], ['normal', 'Normal'], ['bold', 'Bold']]], ['speed', 'Packet speed', [['slow', 'Slow'], ['normal', 'Normal'], ['fast', 'Fast']]], ['zoom', 'Diagram size', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']]]];
  var dopt = Object.assign({}, DOPT_DEFAULT);
  try { var so = JSON.parse(localStorage.getItem('afz-dopts') || 'null'); if (so) DOPT_ROWS.forEach(function (r) { if (r[2].some(function (o) { return o[0] === so[r[0]]; })) dopt[r[0]] = so[r[0]]; }); } catch (e) {}
  var SPEED = { slow: 1.6, normal: 1, fast: 0.6 }, ZOOM = { s: 1.18, m: 1, l: 0.86 };
  function saveDopt() { try { localStorage.setItem('afz-dopts', JSON.stringify(dopt)); } catch (e) {} }
  function zoomVB(vb) { var z = ZOOM[dopt.zoom], w = vb[2] * z, h = vb[3] * z; return [vb[0] + (vb[2] - w) / 2, vb[1] + (vb[3] - h) / 2, w, h]; }
  function doptUI() {
    $('dOpts').innerHTML = DOPT_ROWS.map(function (r) {
      return '<div class="dopt"><span>' + r[1] + '</span><div class="seg" role="group" aria-label="' + r[1] + '">' + r[2].map(function (o) { return '<button data-k="' + r[0] + '" data-v="' + o[0] + '" aria-pressed="' + (dopt[r[0]] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div></div>';
    }).join('');
  }

  function nav() {}
  function stopAll() { stops.forEach(function (f) { f(); }); stops = []; }
  function render() {
    var L = LS[state.l], S = L.steps[state.s], n = L.steps.length;
    document.title = META.title + ' · AI Engineer, from zero';
    $('crumb').textContent = META.crumb;
    $('title').textContent = L.title;
    $('intro').textContent = META.goal;
    $('tags').innerHTML = '<span class="ido-tag ido-tag--sand">' + META.minutes + ' min' + '</span><span class="ido-tag ido-tag--mint">' + L.level + '</span><span class="ido-tag ido-tag--violet">' + n + ' steps</span>';
    var chips = L.chips(state.s);
    $('hud').innerHTML = chips.map(function (c) {
      var key = state.l + c[0], changed = lastChips[key] != null && lastChips[key] !== c[1]; lastChips[key] = c[1];
      return '<div class="ido-chip' + (changed ? ' is-changed' : '') + '" data-level="' + c[2] + '"><span class="ido-chip__label">' + c[0] + '</span><span class="ido-chip__value">' + c[1] + '</span></div>';
    }).join('');
    $('legend').innerHTML = L.legend.map(function (g) { return '<span><i class="ido-dot' + (g[2] ? ' ido-dot--sq' : '') + '" style="background:' + g[1] + '"></i>' + g[0] + '</span>'; }).join('');
    var sc = L.scene(state.s); sc.viewBox = zoomVB(L.viewBox); sc.grid = L.grid !== false && dopt.grid === 'on';
    stopAll(); D.Stage($('canvas'), sc);
    $('canvas').className = 'ido-stage__canvas' + (dopt.labels === 'off' ? ' no-labels' : '') + (dopt.shadows === 'off' ? ' no-shadows' : '') + (dopt.lines !== 'normal' ? ' lw-' + dopt.lines : '');
    if (!state.paused) (sc.anims || []).forEach(function (a, k) {
      var o = Object.assign({}, a[2] || {}); o.duration = (o.duration || 1300) * SPEED[dopt.speed]; var delay = k * 320 * SPEED[dopt.speed];
      var t = setTimeout(function () { stops.push(D.animate($('canvas'), a[0], a[1], o)); }, delay);
      stops.push(function () { clearTimeout(t); });
    });
    else (sc.anims || []).forEach(function (a) { var f = D.animate($('canvas'), a[0], a[1], { loop: false, duration: 1 }); stops.push(f); });
    $('stepNo').textContent = 'Step ' + (state.s + 1) + ' / ' + n;
    $('badge').innerHTML = state.s === 0 ? '<span class="ido-badge">Start</span>' : (state.s === n - 1 ? '<span class="ido-badge ido-badge--good">Takeaway</span>' : '');
    $('stepTitle').textContent = S.t;
    $('stepBody').innerHTML = S.b;
    $('callout').innerHTML = S.c ? '<div class="ido-callout ido-callout--' + S.c[0] + '"><div class="ido-callout__icon" aria-hidden="true">' + ICON[S.c[0]] + '</div><div><div class="ido-callout__title">' + S.c[1] + '</div><p>' + S.c[2] + '</p></div></div>' : '';
    $('back').disabled = state.s === 0 && state.l === 0;
    var last = state.s === n - 1;
    $('next').innerHTML = '<span>' + (last ? (state.l < LS.length - 1 ? 'Next style: ' + LS[state.l + 1].style : 'Start again') : 'Next: ' + S.short) + '</span><span aria-hidden="true">→</span>';
    $('count').textContent = 'Step ' + (state.s + 1) + ' of ' + n;
    // Auto-play: move to the next step on its own, with a progress bar
    clearTimeout(autoT); var bar = $('autobar'); bar.style.transition = 'none'; bar.style.width = '0';
    var reduceMo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!state.paused && dopt.auto === 'on' && !reduceMo && state.s < n - 1) {
      var dwell = Math.round(Math.max(4500, 5600 * SPEED[dopt.speed]));
      void bar.offsetWidth; bar.style.transition = 'width ' + dwell + 'ms linear'; bar.style.width = '100%';
      var at = { l: state.l, s: state.s };
      autoT = setTimeout(function () { if (state.l === at.l && state.s === at.s && !state.paused && stageSeen()) go(state.l, state.s + 1); }, dwell);
    }
    $('steps').innerHTML = L.steps.map(function (x, i) {
      return (i ? '<span class="ido-steps__line"></span>' : '') + '<button class="ido-step' + (i === state.s ? ' is-current' : (i < state.s ? ' is-done' : '')) + '" data-s="' + i + '"' + (i === state.s ? ' aria-current="step"' : '') + ' aria-label="Step ' + (i + 1) + ': ' + x.t + '">' + (i + 1) + '</button>';
    }).join('');
    $('learn').innerHTML = L.learn.map(function (t, i) { var d = i <= state.s; return '<div class="ido-check' + (d ? ' is-done' : '') + '"><span class="ido-check__box">' + (d ? TICK : '') + '</span>' + t + '</div>'; }).join('');
    nav();
    try { history.replaceState(null, '', '#' + L.id + '-' + state.s); } catch (e) {}
  }
  function stageSeen() { var r = $('stage').getBoundingClientRect(); return r.bottom > 80 && r.top < innerHeight - 80; }
  function go(l, s) { state.l = l; state.s = s; render(); }
  function next() { var L = LS[state.l]; if (state.s < L.steps.length - 1) go(state.l, state.s + 1); else go((state.l + 1) % LS.length, 0); }
  function back() { if (state.s > 0) go(state.l, state.s - 1); else if (state.l > 0) go(state.l - 1, LS[state.l - 1].steps.length - 1); }
  function pause() { state.paused = !state.paused; $('pause').setAttribute('aria-label', state.paused ? 'Play the animation' : 'Pause the animation'); $('pauseIcon').innerHTML = state.paused ? '<path d="M7 4l13 8-13 8z"/>' : '<path d="M9 5v14M15 5v14"/>'; render(); }
  $('next').onclick = next; $('back').onclick = back; $('pause').onclick = pause; $('replay').onclick = function () { lastChips = {}; go(state.l, 0); };
  $('steps').onclick = function (e) { var b = e.target.closest('[data-s]'); if (b) go(state.l, +b.dataset.s); };
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input,textarea,.stylepop')) return;
    if (e.key === 'ArrowRight') next(); else if (e.key === 'ArrowLeft') back();
    else if (e.key === 'r' || e.key === 'R') $('replay').click(); else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); pause(); }
  });
  $('theme').onclick = function () { var dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; this.setAttribute('aria-checked', String(dark)); try { localStorage.setItem('afz-theme', dark ? 'dark' : 'light'); } catch (e) {} };
  try { if (localStorage.getItem('afz-theme') === 'dark') $('theme').click(); } catch (e) {}

  // Diagram font picker
  var FONTS = [
    ['Google Sans Code', 'Mono', 'wght@300..800'], ['JetBrains Mono', 'Mono', 'wght@400..800'], ['IBM Plex Mono', 'Mono', 'wght@400;500;600;700'], ['Space Mono', 'Mono', 'wght@400;700'],
    ['DM Mono', 'Mono', 'wght@400;500'], ['Geist Mono', 'Mono', 'wght@400..800'], ['Fira Code', 'Mono', 'wght@400..700'], ['Red Hat Mono', 'Mono', 'wght@400..700'],
    ['Inter', 'Sans', 'wght@400..800'], ['Space Grotesk', 'Sans', 'wght@400..700'], ['Outfit', 'Sans', 'wght@400..800'], ['Manrope', 'Sans', 'wght@400..800'],
    ['Plus Jakarta Sans', 'Sans', 'wght@400..800'], ['Instrument Sans', 'Sans', 'wght@400..700'], ['Archivo', 'Sans', 'wght@400..800'],
    ['Nunito', 'Rounded', 'wght@400..800'], ['Quicksand', 'Rounded', 'wght@400..700'], ['Fredoka', 'Rounded', 'wght@400..700'], ['Varela Round', 'Rounded', ''],
    ['Fraunces', 'Serif', 'wght@400..800'], ['Source Serif 4', 'Serif', 'wght@400..800'], ['IBM Plex Serif', 'Serif', 'wght@400;700'], ['Young Serif', 'Serif', ''],
    ['Caveat', 'Hand', 'wght@400..700'], ['Kalam', 'Hand', 'wght@400;700'], ['Patrick Hand', 'Hand', ''], ['Architects Daughter', 'Hand', ''],
    ['Source Code Pro', 'Mono', 'wght@400..800'], ['Martian Mono', 'Mono', 'wght@400..800'], ['Azeret Mono', 'Mono', 'wght@400..800'], ['Spline Sans Mono', 'Mono', 'wght@400..700'], ['Victor Mono', 'Mono', 'wght@400..700'], ['Ubuntu Mono', 'Mono', 'wght@400;700'],
    ['DM Sans', 'Sans', 'wght@400..800'], ['Sora', 'Sans', 'wght@400..800'], ['Lexend', 'Sans', 'wght@400..800'], ['Figtree', 'Sans', 'wght@400..800'], ['Work Sans', 'Sans', 'wght@400..800'], ['Rubik', 'Sans', 'wght@400..800'],
    ['M PLUS Rounded 1c', 'Rounded', 'wght@400;500;700;800'], ['Comfortaa', 'Rounded', 'wght@400..700'], ['Baloo 2', 'Rounded', 'wght@400..800'],
    ['Lora', 'Serif', 'wght@400..700'], ['Merriweather', 'Serif', 'wght@400;700'], ['Roboto Slab', 'Serif', 'wght@400..800'], ['Zilla Slab', 'Serif', 'wght@400;500;600;700'], ['Bitter', 'Serif', 'wght@400..800'],
    ['Shantell Sans', 'Hand', 'wght@400..800'], ['Gochi Hand', 'Hand', ''], ['Indie Flower', 'Hand', ''], ['Gaegu', 'Hand', 'wght@400;700'],
    ['Chakra Petch', 'Tech', 'wght@400;500;600;700'], ['Orbitron', 'Tech', 'wght@400..800'], ['Exo 2', 'Tech', 'wght@400..800'], ['Oxanium', 'Tech', 'wght@400..800'], ['Silkscreen', 'Tech', 'wght@400;700'], ['Press Start 2P', 'Tech', '']
  ];
  var CATS = ['All', 'Mono', 'Sans', 'Rounded', 'Serif', 'Hand', 'Tech'];
  FONTS.sort(function (a, b) { return CATS.indexOf(a[1]) - CATS.indexOf(b[1]); });
  var FALLBACK = { Mono: 'ui-monospace, monospace', Sans: 'system-ui, sans-serif', Rounded: 'system-ui, sans-serif', Serif: 'Georgia, serif', Hand: 'cursive', Tech: 'system-ui, sans-serif' };
  var fs = { cat: 'All', target: 'diagram', diagram: 'Comfortaa', text: 'Comfortaa' }, loaded = { 'Google Sans Code': true };
  try { var sv = JSON.parse(localStorage.getItem('afz-font2') || 'null'); var okF = function (n) { return FONTS.some(function (f) { return f[0] === n; }); }; if (sv) { if (okF(sv.diagram)) fs.diagram = sv.diagram; if (okF(sv.text)) fs.text = sv.text; } } catch (e) {}
  var info = function (name) { return FONTS.filter(function (f) { return f[0] === name; })[0]; };
  var stack = function (name) { return '"' + name + '", ' + FALLBACK[info(name)[1]]; };
  var addLink = function (href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); return l; };
  var chars = Array.from(new Set(FONTS.map(function (f) { return f[0]; }).join('') + 'Aa')).join('');
  addLink('https://fonts.googleapis.com/css2?' + FONTS.slice(1).map(function (f) { return 'family=' + f[0].replace(/ /g, '+'); }).join('&') + '&text=' + encodeURIComponent(chars) + '&display=swap');
  function loadFont(name) {
    if (loaded[name]) return Promise.resolve();
    loaded[name] = true; var f = info(name);
    return new Promise(function (res) {
      var l = addLink('https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + (f[2] ? ':' + f[2] : '') + '&display=swap');
      l.onload = function () { if (!document.fonts) return res(); Promise.all([document.fonts.load('400 13px "' + name + '"'), document.fonts.load('700 13px "' + name + '"'), document.fonts.load('800 13px "' + name + '"')]).then(res, res); };
      l.onerror = res;
    });
  }
  var ctx = document.createElement('canvas').getContext('2d');
  D.measure = function (t) { ctx.font = '700 10.5px ' + stack(fs.diagram); return ctx.measureText(t).width; };
  function fontUI() {
    $('fontTabs').innerHTML = CATS.map(function (c) { return '<button class="ftab" role="tab" aria-selected="' + (c === fs.cat) + '" data-cat="' + c + '">' + c + '</button>'; }).join('');
    $('fontList').innerHTML = FONTS.filter(function (f) { return fs.cat === 'All' || f[1] === fs.cat; }).map(function (f) {
      return '<button class="fchip" data-font="' + f[0] + '" aria-pressed="' + (f[0] === fs[fs.target]) + '"><b style="font-family:' + stack(f[0]).replace(/"/g, '&quot;') + '">' + f[0] + '</b><small>' + f[1] + (f[0] === fs.diagram ? ' · diagram' : '') + (f[0] === fs.text ? ' · text' : '') + '</small></button>';
    }).join('');
    $('fontNow').textContent = 'Diagram: ' + fs.diagram + '  ·  Text: ' + fs.text;
    [].forEach.call($('fontTarget').children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.target === fs.target)); });
  }
  function setFontVars() { var r = document.documentElement.style; r.setProperty('--diagram-font', stack(fs.diagram)); r.setProperty('--text-font', stack(fs.text)); }
  function applyFont() {
    setFontVars();
    try { localStorage.setItem('afz-font2', JSON.stringify({ diagram: fs.diagram, text: fs.text })); } catch (e) {}
    fontUI(); render();
  }
  function pick(name) { var t = fs.target; fs[t] = name; applyFont(); loadFont(name).then(function () { if (fs[t] === name) render(); }); }
  $('fontTabs').onclick = function (e) { var b = e.target.closest('[data-cat]'); if (b) { fs.cat = b.dataset.cat; fontUI(); } };
  $('fontList').onclick = function (e) { var b = e.target.closest('[data-font]'); if (b) pick(b.dataset.font); };
  $('fontTarget').onclick = function (e) { var b = e.target.closest('[data-target]'); if (b) { fs.target = b.dataset.target; fontUI(); } };
  // Colour palettes: one choice for light mode, one for dark mode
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
    { id: 'contrast', name: 'High contrast', slab: ['#ffffff', '#f3f3f3', '#e4e4e4', '#d4d4d4'],
      light: M(['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#f0f0f0', '#8a8a8a', '#3a3a3a', '#000000', '#111111', '#3d3d3d', '#ffe14d', '#fff4b8', '#000000']),
      dark: M(['#000000', '#0a0a0a', '#0d0d0d', '#141414', '#1a1a1a', '#6e6e6e', '#bdbdbd', '#ffffff', '#f0f0f0', '#c8c8c8', '#7a5f00', '#3a3000', '#8a7400']) }
  ];
  var pal = { light: 'paper', dark: 'paper' };
  try { var sp = JSON.parse(localStorage.getItem('afz-palette') || 'null'); if (sp) { if (PALS.some(function (p) { return p.id === sp.light; })) pal.light = sp.light; if (PALS.some(function (p) { return p.id === sp.dark; })) pal.dark = sp.dark; } } catch (e) {}
  var getPal = function (id) { return PALS.filter(function (p) { return p.id === id; })[0] || PALS[0]; };
  var curMode = function () { return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'; };
  var palStyle = document.createElement('style'); palStyle.id = 'palStyle'; document.head.appendChild(palStyle);
  function palCSS() {
    palStyle.textContent = ['light', 'dark'].map(function (m) { var v = getPal(pal[m])[m]; return 'html[data-theme="' + m + '"]{' + Object.keys(v).map(function (k) { return '--' + k + ':' + v[k]; }).join(';') + '}'; }).join('\n');
    D.materialStops.slab = getPal(pal[curMode()]).slab.slice();
  }
  function palUI() {
    var m = curMode();
    $('palMode').textContent = 'for ' + m + ' mode';
    $('palSwap').textContent = 'Edit ' + (m === 'dark' ? 'light' : 'dark') + ' palette';
    $('palList').innerHTML = PALS.map(function (p) {
      var v = p[m]; var sw = [v.paper, v.card, v.green, v.ink].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('');
      return '<button class="pchip" data-pal="' + p.id + '" aria-pressed="' + (pal[m] === p.id) + '"><span class="pchip__sw" aria-hidden="true">' + sw + '</span>' + p.name + '</button>';
    }).join('');
  }
  $('palList').onclick = function (e) { var b = e.target.closest('[data-pal]'); if (!b) return; pal[curMode()] = b.dataset.pal; try { localStorage.setItem('afz-palette', JSON.stringify(pal)); } catch (er) {} palCSS(); palUI(); render(); };
  $('palSwap').onclick = function () { $('theme').click(); };
  $('theme').addEventListener('click', function () { palCSS(); palUI(); render(); });
  palCSS(); palUI();

  // Style menu: open, close, reset
  var pop = $('stylePop'), sbtn = $('styleBtn');
  function setPop(open) { pop.hidden = !open; sbtn.setAttribute('aria-expanded', String(open)); if (open) { var cur = pop.querySelector('.fchip[aria-pressed="true"]'); if (cur) cur.scrollIntoView({ block: 'nearest' }); } }
  sbtn.onclick = function (e) { e.stopPropagation(); setPop(pop.hidden); };
  document.addEventListener('click', function (e) { if (!pop.hidden && e.composedPath().indexOf(pop.parentNode) < 0) setPop(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { setPop(false); sbtn.focus(); } });
  $('dOpts').onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b) return; dopt[b.dataset.k] = b.dataset.v; saveDopt(); doptUI(); render(); };
  doptUI();
  // Videos: style, voice and captions. Each video is silent; the chosen voice plays beside it in sync.
  var CUES = MEDIA.cues || {};
  var VSTYLE = { iso: { label: 'Isometric 3D, in this design system', file: 'iso' }, manim: { label: '3Blue1Brown style, made with Manim', file: 'manim' } };
  var VOICE = { algieba: 'Algieba · male voice', despina: 'Despina · female voice' };
  var VLEN = MEDIA.vlen || {};
  var VOPT_DEFAULT = { style: 'iso', voice: 'algieba', caps: 'on' };
  var VOPT_ROWS = [['style', 'Video style', [['iso', 'House 3D'], ['manim', 'Manim']]], ['voice', 'Voice', (MEDIA.voices || ['algieba']).map(function (k) { return [k, { algieba: 'Algieba · male', despina: 'Despina · female' }[k]]; })], ['caps', 'Captions', [['on', 'On'], ['off', 'Off']]]];
  var vopt = Object.assign({}, VOPT_DEFAULT);
  try { var sv = JSON.parse(localStorage.getItem('afz-vopts') || 'null'); if (sv) VOPT_ROWS.forEach(function (r) { if (r[2].some(function (o) { return o[0] === sv[r[0]]; })) vopt[r[0]] = sv[r[0]]; }); } catch (e) {}
  function voptUI() {
    $('vOpts').innerHTML = VOPT_ROWS.map(function (r) {
      return '<div class="dopt"><span>' + r[1] + '</span><div class="seg" role="group" aria-label="' + r[1] + '">' + r[2].map(function (o) { return '<button data-vk="' + r[0] + '" data-v="' + o[0] + '" aria-pressed="' + (vopt[r[0]] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div></div>';
    }).join('');
  }
  // Narration plays sentence by sentence through Web Audio, never time-stretched.
  // Speed changes only the spacing: each sentence starts when the video reaches it (later if the one before is
  // still speaking), always at natural speed. Slow = longer pauses; Fast = shorter pauses.
  var SENT = MEDIA.sent || {};
  var AC = null, BUF = {};
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = false; } } return AC; }
  function buffer(src) {
    if (!BUF[src]) BUF[src] = fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (ab) { return new Promise(function (ok, no) { ac().decodeAudioData(ab, ok, no); }); });
    return BUF[src];
  }
  var players = [].map.call(document.querySelectorAll('.vid[data-topic]'), function (box) {
    var P = { topic: box.dataset.topic, v: box.querySelector('video'), a: box.querySelector('audio'), cap: box.querySelector('.vid__cap'), sub: box.querySelector('.vid__sub'), nodes: [], gain: null, src: '', anchor: null, mode: 'web' };
    var v = P.v, a = P.a;
    function stopAll() { P.gen = (P.gen || 0) + 1; P.nodes.forEach(function (n) { try { n.stop(); } catch (e) {} }); P.nodes = []; P.anchor = null; if (P.mode === 'el') a.pause(); }
    // fallback when Web Audio is not available: the plain audio element, kept in step with the video
    function elSync(force) { if (a.readyState === 0) return; if (force || Math.abs(a.currentTime - v.currentTime) > 0.25) { try { a.currentTime = v.currentTime; } catch (e) {} } a.playbackRate = v.playbackRate; if (!v.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); } }
    function schedule() {
      stopAll();
      if (v.paused || v.ended) return;
      if (P.mode === 'el') { elSync(true); return; }
      var ctx = ac(); if (!ctx) { P.mode = 'el'; a.setAttribute('src', P.src); elSync(true); return; }
      if (ctx.state === 'suspended') ctx.resume();
      var src = P.src, list = SENT[P.topic][vopt.voice], gen = P.gen;
      buffer(src).then(function (buf) {
        if (gen !== P.gen || src !== P.src || v.paused) return;
        if (!P.gain) { P.gain = ctx.createGain(); P.gain.connect(ctx.destination); }
        P.gain.gain.value = v.muted ? 0 : v.volume;
        var r = v.playbackRate || 1, vt = v.currentTime, now = ctx.currentTime + 0.06, free = now, when; P.plan = [];
        P.anchor = { wall: now, vt: vt, r: r };
        list.forEach(function (q) {
          var s = q[0], d = q[1]; if (s + d <= vt + 0.05) return;
          var n = ctx.createBufferSource(); n.buffer = buf; n.connect(P.gain);
          if (s <= vt) { when = now; n.start(now, vt, s + d - vt); free = now + (s + d - vt); }
          else { when = Math.max(now + (s - vt) / r, free + 0.18); n.start(when, s, d); free = when + d; }
          P.nodes.push(n); P.plan.push([s, when === undefined ? now : when, d]);
        });
      }).catch(function () { P.mode = 'el'; a.setAttribute('src', P.src); elSync(true); });
    }
    // if the video clock and the audio clock part ways (buffering, tab in background), plan again
    function drift() {
      if (P.mode !== 'web' || !P.anchor || v.paused || !AC) return;
      var exp = P.anchor.vt + (AC.currentTime - P.anchor.wall) * P.anchor.r;
      if (Math.abs(v.currentTime - exp) > 0.35) schedule();
    }
    P.schedule = schedule; P.stopAll = stopAll;
    v.addEventListener('play', function () { [].forEach.call(document.querySelectorAll('.vid video'), function (o) { if (o !== v) o.pause(); }); if (!state.paused) pause(); schedule(); tick(); });
    v.addEventListener('pause', stopAll);
    v.addEventListener('waiting', stopAll);
    v.addEventListener('playing', schedule);
    v.addEventListener('seeked', function () { if (!v.paused) schedule(); showCap(); });
    v.addEventListener('ended', stopAll);
    v.addEventListener('ratechange', function () { if (!v.paused) schedule(); });
    v.addEventListener('volumechange', function () { if (P.gain) P.gain.gain.value = v.muted ? 0 : v.volume; a.volume = v.volume; a.muted = v.muted; });
    v.addEventListener('timeupdate', function () { if (P.mode === 'el' && !v.paused) elSync(false); else drift(); showCap(); });
    function showCap() {
      var t = v.currentTime, c = '';
      if (vopt.caps === 'on') CUES[P.topic].some(function (q) { if (t >= q[0] && t < q[1]) { c = q[2]; return true; } return q[0] > t; });
      if (P.capText !== c) { P.capText = c; P.cap.innerHTML = c ? '<span>' + c + '</span>' : ''; }
    }
    function tick() { showCap(); if (!v.paused && !v.ended) requestAnimationFrame(tick); }
    P.showCap = showCap;
    return P;
  });
  function loadMedia() {
    players.forEach(function (P) {
      var v = P.v, t = v.currentTime || 0, was = !v.paused;
      var vs = 'video/' + P.topic + '-' + VSTYLE[vopt.style].file + '.mp4', as = 'vvoice/' + vopt.voice + '/' + P.topic + '.mp3';
      P.sub.textContent = VSTYLE[vopt.style].label + ' · ' + VOICE[vopt.voice] + ' · ' + VLEN[P.topic];
      if (v.getAttribute('src') !== vs) {
        P.stopAll(); v.pause(); v.setAttribute('poster', 'video/' + P.topic + '-' + VSTYLE[vopt.style].file + '.jpg'); v.setAttribute('src', vs);
        if (t > 0) v.addEventListener('loadedmetadata', function f() { v.removeEventListener('loadedmetadata', f); v.currentTime = t; if (was) v.play(); });
      }
      if (P.src !== as) { P.src = as; if (P.mode === 'el') { P.a.setAttribute('src', as); P.a.load(); } if (!v.paused) P.schedule(); }
      P.showCap();
    });
  }
  $('vOpts').onclick = function (e) { var b = e.target.closest('[data-vk]'); if (!b) return; vopt[b.dataset.vk] = b.dataset.v; try { localStorage.setItem('afz-vopts', JSON.stringify(vopt)); } catch (er) {} voptUI(); loadMedia(); };
  voptUI(); loadMedia();
  // Video speed buttons
  [].forEach.call(document.querySelectorAll('.vid__rate'), function (r) {
    var v = $(r.dataset.for);
    r.onclick = function (e) { var b = e.target.closest('[data-rate]'); if (!b) return; v.playbackRate = +b.dataset.rate; v.defaultPlaybackRate = +b.dataset.rate; [].forEach.call(r.querySelectorAll('[data-rate]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); };
  });
  $('styleReset').onclick = function () {
    fs.diagram = 'Comfortaa'; fs.text = 'Comfortaa'; fs.cat = 'All'; pal = { light: 'paper', dark: 'paper' };
    dopt = Object.assign({}, DOPT_DEFAULT); saveDopt(); doptUI(); vopt = Object.assign({}, VOPT_DEFAULT); try { localStorage.setItem('afz-vopts', JSON.stringify(vopt)); } catch (e) {} voptUI(); loadMedia(); loadFont('Comfortaa').then(function () { render(); });
    try { localStorage.setItem('afz-palette', JSON.stringify(pal)); } catch (e) {}
    palCSS(); palUI(); applyFont();
  };

  fontUI(); setFontVars();
  Promise.all([loadFont(fs.diagram), loadFont(fs.text)]).then(function () { render(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { render(); });
  window.AFZ = { go: function (st) { if (st !== state.s) go(0, st); }, state: state, stageSeen: stageSeen, steps: LS[0].steps };
  render();
})();
