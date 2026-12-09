/* The lesson stage with its guided tour, the style menu, the video players and the playlist theatre. */
(function () {
  var D = window.IsoDiagram, L = window.LESSON_STAGE, META = window.LESSON_META, MEDIA = window.LESSON_MEDIA || {};
  // ?v=<version of that lesson's media>: a lesson voiced or rendered again gets new links, so no browser keeps old files
  var vq = function (base) { var v = (MEDIA.ver || {})[base || '']; return v ? '?v=' + v : ''; };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var store = {
    get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var reduceMo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // One sound at a time: the tour voice, Listen and the videos hush each other.
  var hushers = {};
  function hush(by, el) { Object.keys(hushers).forEach(function (k) { if (k !== by) hushers[k](by); }); [].forEach.call(document.querySelectorAll('video'), function (v) { if (v !== el) v.pause(); }); }

  /* ---------------- Stage and guided tour ---------------- */
  var N = L.steps.length, TOUR = MEDIA.tour || null;
  var NB = function (s) { return (L.beats || [])[s] || 1; };
  // A step's timeline: from the voice clips when there is a tour, else even beats
  function tl(s) {
    if (TOUR && TOUR.steps[s]) return TOUR.steps[s];
    var nb = NB(s), d = 5.6 / nb, b = [];
    for (var i = 0; i < nb; i++) b.push({ t: i * d, d: d, text: '' });
    return { dur: 6.2, beats: b };
  }
  var st = { s: 0, b: -1, t: 0, playing: false, voice: false, done: false, vis: false, started: false };
  try { var h = location.hash.slice(1).split('-'); if (h[0] === L.id && +h[1] >= 0) st.s = Math.min(+h[1], N - 1); } catch (e) {}
  var aud = new Audio(); aud.preload = 'auto';
  var stops = [], lastChips = {}, raf = 0, last = 0;
  var IC = {
    play: '<path d="M8.2 4.8 19.6 12 8.2 19.2z" fill="currentColor"/>',
    pause: '<path d="M9 5.5v13M15 5.5v13" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
    on: '<path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    off: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>'
  };
  function tourVoice() { var vs = (TOUR && TOUR.voices) || []; return vs.indexOf(vopt.voice) >= 0 ? vopt.voice : vs[0]; }
  function stopAnims() { stops.forEach(function (f) { f(); }); stops = []; }
  function draw(s, b, moving) {
    st.b = b;
    $('stNo').textContent = 'Step ' + (s + 1) + ' of ' + N;
    $('stName').textContent = L.steps[s].t;
    $('hud').innerHTML = L.chips(s, b).map(function (c) {
      var changed = lastChips[c[0]] != null && lastChips[c[0]] !== c[1]; lastChips[c[0]] = c[1];
      return '<div class="ido-chip' + (changed ? ' is-changed' : '') + '" data-level="' + c[2] + '"><span class="ido-chip__label">' + c[0] + '</span><span class="ido-chip__value">' + c[1] + '</span></div>';
    }).join('');
    var sc = L.scene(s, b); sc.viewBox = L.viewBox; sc.grid = sc.grid !== false && L.grid !== false;   // a flat step (grid: false) draws no floor
    stopAnims(); D.Stage($('canvas'), sc);
    (sc.anims || []).forEach(function (a) {
      var o = Object.assign({}, a[2] || {}), delay = o.delay || 0; delete o.delay;
      if (!moving || reduceMo) { stops.push(D.animate($('canvas'), a[0], a[1], { loop: false, duration: 1 })); return; }
      var tm = setTimeout(function () { stops.push(D.animate($('canvas'), a[0], a[1], o)); }, delay);
      stops.push(function () { clearTimeout(tm); });
    });
    // Caption: the step's narration, the sentence being spoken highlighted; the step's rule once it is earned
    var T = tl(s), rule = TOUR && TOUR.steps[s] && TOUR.steps[s].rule;
    var said = T.beats.map(function (x, i) { return x.text ? '<span class="' + (i < b ? 'is-said' : i === b ? 'is-now' : '') + '">' + x.text + '</span>' : ''; }).join(' ');
    $('cap').innerHTML = (said.trim() ? '<p>' + said + '</p>' : '') + (rule && b === NB(s) - 1 ? '<div class="ido-rule ido-rule--' + rule[0] + '"><b>' + rule[1] + '</b><span>' + rule[2] + '</span></div>' : '');
  }
  function setStep(s) {
    st.s = s; st.b = -1;
    $('dots').innerHTML = L.steps.map(function (x, i) {
      return '<button class="' + (i < s ? 'is-done' : i === s ? 'is-now' : '') + '" data-s="' + i + '" aria-label="Step ' + (i + 1) + ': ' + esc(x.t) + '"' + (i === s ? ' aria-current="step"' : '') + '>' + (i === s ? '<i id="prog"></i>' : '') + '</button>';
    }).join('');
    $('back').disabled = s === 0; $('next').disabled = s === N - 1;
    try { history.replaceState(null, '', '#' + L.id + '-' + s); } catch (e) {}
  }
  function prog(f) { var p = $('prog'); if (p) p.style.width = Math.max(0, Math.min(100, 100 * f)) + '%'; }
  function icons() {
    $('playIcon').innerHTML = st.playing ? IC.pause : IC.play;
    $('play').setAttribute('aria-label', st.playing ? 'Pause' : 'Play');
    $('voiceIcon').innerHTML = st.voice ? IC.on : IC.off;
    $('voice').setAttribute('aria-pressed', String(st.voice));
    $('voice').title = st.voice ? 'Guided tour voice: on (V)' : 'Guided tour voice: off (V)';
  }
  function playAudio(s, at) {
    var src = 'tour/' + tourVoice() + '/' + L.id + '-' + s + '.mp3' + vq('');
    if (aud.getAttribute('src') !== src) aud.setAttribute('src', src);
    try { aud.currentTime = at || 0; } catch (e) {}
    var p = aud.play(); if (p && p.catch) p.catch(function () { st.voice = false; icons(); });
  }
  aud.addEventListener('error', function () { if (st.voice) { st.voice = false; icons(); } });
  // Start step s at its first beat, moving
  function enter(s) { setStep(s); st.t = 0; if (st.voice) playAudio(s, 0); draw(s, 0, true); prog(0); }
  // Show step s still: its full picture (the last beat)
  function show(s) { aud.pause(); setStep(s); st.t = tl(s).dur; draw(s, NB(s) - 1, false); prog(1); }
  function frame(ts) {
    raf = 0; if (!st.playing) return;
    var dt = last ? Math.min(1, (ts - last) / 1000) : 0, T = tl(st.s); last = ts;  // capped, so a long stall does not skip beats
    if (st.voice && !aud.paused && aud.readyState > 1) st.t = aud.currentTime;
    else if (st.voice && aud.ended) st.t += dt;
    else if (!st.voice && st.vis) st.t += dt;
    var b = 0; T.beats.forEach(function (x, i) { if (st.t >= x.t - 0.08) b = i; });
    if (b !== st.b) draw(st.s, b, true);
    prog(st.t / T.dur);
    if (st.t >= T.dur) {
      if (st.s < N - 1) enter(st.s + 1);
      else { st.playing = false; st.done = true; aud.pause(); stopAnims(); icons(); return; }
    }
    raf = requestAnimationFrame(frame);
  }
  function loop() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function play() {
    if (st.playing) return;
    if (st.voice) hush('tour');
    st.playing = true; st.started = true; icons();
    if (st.done || st.t >= tl(st.s).dur - 0.05) { var s0 = st.done ? 0 : st.s; st.done = false; if (s0 === 0) lastChips = {}; enter(s0); }
    else { if (st.voice) playAudio(st.s, st.t); draw(st.s, Math.max(0, st.b), true); }
    loop();
  }
  function pause() { st.playing = false; aud.pause(); if (raf) cancelAnimationFrame(raf); raf = 0; stopAnims(); icons(); }
  function go(s) { s = Math.max(0, Math.min(N - 1, s)); st.done = false; if (st.playing) enter(s); else show(s); }
  function setVoice(on) {
    st.voice = on; icons();
    if (on) { hush('tour'); st.done = false; st.playing = true; icons(); enter(st.s); loop(); }
    else aud.pause();
  }
  function replay() { lastChips = {}; st.done = false; st.started = true; if (!st.playing) { st.playing = true; icons(); } enter(0); loop(); }
  hushers.tour = function (by) { if (by === 'video') { if (st.playing) pause(); } else if (st.voice) setVoice(false); };
  $('play').onclick = function () { if (st.playing) pause(); else play(); };
  $('back').onclick = function () { go(st.s - 1); };
  $('next').onclick = function () { go(st.s + 1); };
  $('replay').onclick = replay;
  $('voice').onclick = function () { setVoice(!st.voice); };
  $('dots').onclick = function (e) { var b = e.target.closest('[data-s]'); if (b) go(+b.dataset.s); };
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || !$('theater').hidden || !$('apl').hidden) return;
    if (e.target.closest && e.target.closest('input,textarea,select,video,.stylepop')) return;
    var k = e.key;
    if (k === 'ArrowRight') go(st.s + 1);
    else if (k === 'ArrowLeft') go(st.s - 1);
    else if (k === 'r' || k === 'R') replay();
    else if (k === 'v' || k === 'V') setVoice(!st.voice);
    // Space on a focused button presses that button; anywhere else on the stage (or the page body) it plays or pauses
    else if (k === ' ' && !e.target.closest('button,a,summary') && (e.target === document.body || e.target.closest('#stage'))) { e.preventDefault(); if (st.playing) pause(); else play(); }
  });
  $('canvas').style.aspectRatio = L.viewBox[2] + ' / ' + L.viewBox[3];
  $('legend').innerHTML = (L.legend || []).map(function (g) { return '<span><i class="ido-dot' + (g[2] ? ' ido-dot--sq' : '') + '" style="background:' + g[1] + '"></i>' + g[0] + '</span>'; }).join('');
  // Auto-play starts the first time the stage comes into view; silent play holds while the stage is off screen.
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    es.forEach(function (en) { st.vis = en.isIntersecting; if (st.vis && !st.started && !reduceMo) play(); });
  }, { threshold: 0.35 }).observe($('stage'));
  else st.vis = true;
  function redraw() { if (st.b >= 0) draw(st.s, st.b, st.playing); }

  /* ---------------- Head ---------------- */
  document.title = META.title + ' · AI Engineer, from zero';
  $('crumb').textContent = META.crumb;
  $('title').textContent = L.title;
  $('intro').textContent = META.goal;
  $('tags').innerHTML = '<span class="ido-tag ido-tag--sand">' + META.minutes + ' min</span><span class="ido-tag ido-tag--mint">' + L.level + '</span><span class="ido-tag ido-tag--violet">' + N + ' steps</span>';
  $('theme').onclick = function () { var dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; this.setAttribute('aria-checked', String(dark)); try { localStorage.setItem('afz-theme', dark ? 'dark' : 'light'); } catch (e) {} };
  try { if (localStorage.getItem('afz-theme') === 'dark') $('theme').click(); } catch (e) {}

  /* ---------------- Style menu: fonts ---------------- */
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
  // one small request draws every font's name in its own face
  var WEB = FONTS.filter(function (f) { return !f[3]; });
  addLink('https://fonts.googleapis.com/css2?' + WEB.slice(1).map(function (f) { return 'family=' + f[0].replace(/ /g, '+'); }).join('&') + '&text=' + encodeURIComponent(Array.from(new Set(WEB.map(function (f) { return f[0]; }).join('') + 'Aa')).join('')) + '&display=swap');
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
  D.measure = function (t) { mctx.font = (fs.diagram === 'Comfortaa' ? '700' : '500') + ' 10.5px ' + stack(fs.diagram); return mctx.measureText(t).width; };
  function fontUI() {
    $('fontTabs').innerHTML = CATS.map(function (c) { return '<button role="tab" aria-selected="' + (c === fs.cat) + '" data-cat="' + c + '">' + c + '</button>'; }).join('');
    $('fontList').innerHTML = (fs.cat === 'Reading' ? READ.map(info) : FONTS.filter(function (f) { return fs.cat === 'All' || f[1] === fs.cat; })).map(function (f) {
      return '<button class="fchip" data-font="' + f[0] + '" aria-pressed="' + (f[0] === fs[fs.target]) + '" title="' + f[0] + ' · ' + f[1] + (f[3] ? ' · ' + (f[4] || 'Apple') + ', shown if installed' : '') + '"><b style="font-family:' + stack(f[0]).replace(/"/g, '&quot;') + '">' + f[0] + '</b>' +
        (f[0] === fs.diagram ? '<i title="Diagram font">D</i>' : '') + (f[0] === fs.text ? '<i title="Text font">T</i>' : '') + '</button>';
    }).join('');
    $('fontNow').innerHTML = '<i>D</i>Diagram: ' + fs.diagram + ' &nbsp;·&nbsp; <i>T</i>Text: ' + fs.text;
    [].forEach.call($('fontTarget').children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.target === fs.target)); });
  }
  function setFontVars() { var h = document.documentElement, r = h.style; r.setProperty('--diagram-font', stack(fs.diagram)); r.setProperty('--text-font', stack(fs.text)); h.setAttribute('data-dfont', fs.diagram); h.setAttribute('data-tfont', fs.text); }
  function applyFont() { setFontVars(); store.set('afz-font2', { diagram: fs.diagram, text: fs.text }); fontUI(); redraw(); }
  function pick(name) { var t = fs.target; fs[t] = name; applyFont(); loadFont(name).then(function () { if (fs[t] === name) redraw(); }); }
  $('fontTabs').onclick = function (e) { var b = e.target.closest('[data-cat]'); if (b) { fs.cat = b.dataset.cat; fontUI(); $('fontList').scrollTop = 0; } };
  $('fontList').onclick = function (e) { var b = e.target.closest('[data-font]'); if (b) pick(b.dataset.font); };
  $('fontTarget').onclick = function (e) { var b = e.target.closest('[data-target]'); if (b) { fs.target = b.dataset.target; fontUI(); } };

  /* ---------------- Style menu: text size ---------------- */
  // Five steps of about 10% each. Medium is the old Large: reading text 16px, code 13.5px.
  var TS = [['xs', 'XS', 0.92, 'Extra small'], ['s', 'S', 1, 'Small'], ['m', 'M', 1.1, 'Medium'], ['l', 'L', 1.21, 'Large'], ['xl', 'XL', 1.33, 'Extra large']];
  var tsz = store.get('afz-tsize', 'm'); if (!TS.some(function (o) { return o[0] === tsz; })) tsz = 'm';
  function tsUI() {
    $('textSize').innerHTML = TS.map(function (o) { return '<button data-ts="' + o[0] + '" aria-pressed="' + (tsz === o[0]) + '" aria-label="' + o[3] + '" title="' + o[3] + '">' + o[1] + '</button>'; }).join('');
    document.documentElement.style.setProperty('--text-scale', TS.filter(function (o) { return o[0] === tsz; })[0][2]);
  }
  $('textSize').onclick = function (e) { var b = e.target.closest('[data-ts]'); if (!b) return; tsz = b.dataset.ts; store.set('afz-tsize', tsz); tsUI(); };

  /* ---------------- Style menu: colours ---------------- */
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
  var curMode = function () { return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'; };
  var palStyle = document.createElement('style'); document.head.appendChild(palStyle);
  function palCSS() {
    palStyle.textContent = ['light', 'dark'].map(function (m) { var v = getPal(pal[m])[m]; return 'html[data-theme="' + m + '"]{' + Object.keys(v).map(function (k) { return '--' + k + ':' + v[k]; }).join(';') + '}'; }).join('\n');
    D.materialStops.slab = getPal(pal[curMode()]).slab.slice();
  }
  function palUI() {
    var m = curMode(), last = '';
    $('palMode').textContent = m === 'dark' ? 'dark mode' : 'light mode';
    $('palSwap').textContent = 'Edit ' + (m === 'dark' ? 'light' : 'dark') + ' mode';
    $('palList').innerHTML = PALS.map(function (p) {
      var v = p[m]; var sw = [v.paper, v.card, v.green, v.ink].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('');
      var g = p.group || 'Soft', head = g !== last ? '<span class="palbar__grp">' + g + '</span>' : ''; last = g;
      return head + '<button class="pchip" data-pal="' + p.id + '" aria-pressed="' + (pal[m] === p.id) + '" title="' + p.name + '"><span class="pchip__sw" aria-hidden="true">' + sw + '</span>' + (p.short || p.name) + '</button>';
    }).join('');
  }
  $('palList').onclick = function (e) { var b = e.target.closest('[data-pal]'); if (!b) return; pal[curMode()] = b.dataset.pal; store.set('afz-palette', pal); palCSS(); palUI(); redraw(); };
  $('palSwap').onclick = function () { $('theme').click(); };
  $('theme').addEventListener('click', function () { palCSS(); palUI(); redraw(); });
  palCSS(); palUI();

  /* ---------------- Style menu: open, close ---------------- */
  var pop = $('stylePop'), sbtn = $('styleBtn');
  function setPop(open) { pop.hidden = !open; sbtn.setAttribute('aria-expanded', String(open)); if (open) { var cur = pop.querySelector('.fchip[aria-pressed="true"]'); if (cur) cur.scrollIntoView({ block: 'nearest' }); } }
  sbtn.onclick = function (e) { e.stopPropagation(); setPop(pop.hidden); };
  document.addEventListener('click', function (e) { if (!pop.hidden && e.composedPath().indexOf(pop.parentNode) < 0) setPop(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { setPop(false); sbtn.focus(); } });

  /* ---------------- Videos: style, voice, captions ---------------- */
  // Each video is silent; the chosen voice plays beside it in sync.
  var VSTYLE = { iso: { label: 'House 3D', file: 'iso' }, manim: { label: '3Blue1Brown style (Manim)', file: 'manim' } };
  var VNAME = { algieba: 'Male', despina: 'Female' }, VHAVE = MEDIA.voices || ['algieba'];
  // The background score is a track of its own; the viewer turns it on or off and steps its level (Medium plays the file as made).
  var SLEVELS = [['Very soft', -8], ['Soft', -4], ['Medium', 0], ['Loud', 4], ['Very loud', 8]], SDUCK = 0.35, SBRIDGE = 1.6;  // 0.35: about 9 dB down under speech; gaps under 1.6 s stay down
  var VOPT_DEFAULT = { style: 'iso', voice: 'algieba', caps: 'on', score: 'on', slevel: 2 };
  var VOPT_ROWS = [['voice', 'Voice', [['algieba', 'Male'], ['despina', 'Female']]], ['style', 'Video style', [['iso', 'House 3D'], ['manim', 'Manim']]], ['caps', 'Captions', [['on', 'On'], ['off', 'Off']]], ['score', 'Score', [['on', 'On'], ['off', 'Off']]]];
  var vopt = Object.assign({}, VOPT_DEFAULT), sv = store.get('afz-vopts', null);
  var vok = function (k, v) { return k !== 'voice' || VHAVE.indexOf(v) >= 0; };
  if (sv) VOPT_ROWS.forEach(function (r) { if (r[2].some(function (o) { return o[0] === sv[r[0]]; }) && vok(r[0], sv[r[0]])) vopt[r[0]] = sv[r[0]]; });
  if (sv && sv.slevel >= 0 && sv.slevel < SLEVELS.length && sv.slevel % 1 === 0) vopt.slevel = sv.slevel;
  function voptUI() {
    var off = vopt.score !== 'on';
    $('vOpts').innerHTML = VOPT_ROWS.map(function (r) {
      return '<div class="dopt"><span>' + r[1] + '</span><div class="seg" role="group" aria-label="' + r[1] + '">' + r[2].map(function (o) { return '<button data-vk="' + r[0] + '" data-v="' + o[0] + '" aria-pressed="' + (vopt[r[0]] === o[0]) + '"' + (vok(r[0], o[0]) ? '' : ' disabled title="' + o[1] + ' voice: coming soon"') + '>' + o[1] + '</button>'; }).join('') + '</div></div>';
    }).join('') + '<div class="dopt"><span>Score level</span><div class="seg seg--step" role="group" aria-label="Score level">' +
      '<button data-sl="-1" aria-label="Softer score"' + (off || vopt.slevel === 0 ? ' disabled' : '') + '>&minus;</button>' +
      '<output aria-live="polite">' + SLEVELS[vopt.slevel][0] + '</output>' +
      '<button data-sl="1" aria-label="Louder score"' + (off || vopt.slevel === SLEVELS.length - 1 ? ' disabled' : '') + '>+</button></div></div>';
  }
  // Narration plays sentence by sentence through Web Audio, never time-stretched: each sentence starts when the
  // video reaches it (later if the one before is still speaking), so a faster video only shortens the pauses.
  var AC = null, BUF = {};
  function ac() { if (AC === null) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = false; } } return AC; }
  function buffer(src) {
    if (!BUF[src]) BUF[src] = fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (ab) { return new Promise(function (ok, no) { ac().decodeAudioData(ab, ok, no); }); });
    return BUF[src];
  }
  // a video without a Manim render yet plays in House 3D (older pages list no styles: both)
  function styleOf(it) { return (it.styles || ['iso', 'manim']).indexOf(vopt.style) >= 0 ? vopt.style : 'iso'; }
  function voiceFor(it) { var s = it.sent || {}; return s[vopt.voice] ? vopt.voice : (Object.keys(s)[0] || vopt.voice); }
  // A player for one video box. item = {slug, base, cues, sent, vlen, title}
  function Player(box) {
    var P = { v: box.querySelector('video'), a: box.querySelector('audio'), cap: box.querySelector('.vid__cap'), sub: box.querySelector('.vid__sub'), nodes: [], gain: null, src: '', anchor: null, mode: 'web', item: null, gen: 0, sc: null, scSrc: '', duck: null, lvl: null, scGen: 0, scNode: null, scAt: null, scPending: false };
    var v = P.v, a = P.a;
    function stopAll() { P.gen++; P.nodes.forEach(function (n) { try { n.stop(); } catch (e) {} }); P.nodes = []; P.anchor = null; if (P.mode === 'el') a.pause(); if (P.duck) { P.duck.gain.cancelScheduledValues(0); P.duck.gain.value = 1; } }
    // The score plays whole, in step with the video (unlike the voice, which plays sentence by sentence). At normal speed it
    // is decoded into memory and played on the voice's own Web Audio clock, like one mixed track: a second media element that
    // seeks to keep up with the video made the score stutter. At another speed it streams through an <audio> element, which
    // keeps the pitch (Web Audio cannot). duck dips it under each sentence; lvl carries the viewer's level and the video's
    // volume. Off: it is not even loaded.
    function scOn() { return vopt.score === 'on' && P.item && P.item.score; }
    function scGraph() {
      var ctx = ac(); if (!ctx) return null;
      if (!P.duck) { P.duck = ctx.createGain(); P.lvl = ctx.createGain(); P.duck.connect(P.lvl); P.lvl.connect(ctx.destination); }
      return ctx;
    }
    function scLevel() { var g = (v.muted ? 0 : v.volume) * Math.pow(10, SLEVELS[vopt.slevel][1] / 20); if (P.lvl) P.lvl.gain.value = g; if (P.sc && !P.scEl) P.sc.volume = Math.min(1, g); }
    function scHalt() { P.scGen++; P.scPending = false; P.scAt = null; if (P.scNode) { try { P.scNode.stop(); } catch (e) {} P.scNode = null; } }
    function scStop() { scHalt(); if (P.sc) P.sc.pause(); }
    // The decoded score of the one video this player shows, at 22.05 kHz: the score has nothing above 7 kHz, and it halves the memory.
    function scBuffer(src) {
      if (P.scBuf && P.scBuf.src === src) return P.scBuf.p;
      var Off = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      var p = fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (ab) {
        return new Promise(function (ok, no) { var dc; try { dc = Off ? new Off(2, 1, 22050) : ac(); } catch (e) { dc = ac(); } dc.decodeAudioData(ab, ok, no); });
      });
      P.scBuf = { src: src, p: p }; return p;
    }
    function scSync(force) {
      if (!scOn() || v.paused || v.ended) { scStop(); return; }
      var ctx = scGraph(), src = P.item.base + 'vvoice/score/' + P.item.slug + '.mp3' + vq(P.item.base);
      var web = !!ctx && (v.playbackRate || 1) === 1 && !P.scWebBad;
      scLevel();
      if (web) {
        if (P.sc && !P.sc.paused) P.sc.pause();
        var off = P.scAt ? Math.abs(v.currentTime - (P.scAt.vt + ctx.currentTime - P.scAt.wall)) : 1e9;
        if (P.scSrc === src && (P.scPending || (P.scNode && off < (force ? 0.12 : 0.35)))) return;   // already playing in step
        scHalt(); P.scSrc = src; P.scPending = true;
        var gen = P.scGen;
        scBuffer(src).then(function (buf) {
          if (gen !== P.scGen) return; P.scPending = false;
          if (v.paused || v.ended || !scOn()) return;
          if (ctx.state === 'suspended') ctx.resume();
          var t = ctx.currentTime + 0.05, at = v.currentTime + 0.05; if (at >= buf.duration) return;
          var n = ctx.createBufferSource(); n.buffer = buf; n.connect(P.duck); n.start(t, at);
          P.scNode = n; P.scAt = { wall: t, vt: at };
        }).catch(function () { if (gen !== P.scGen) return; P.scPending = false; P.scWebBad = true; scSync(true); });
        return;
      }
      scHalt();
      if (!P.sc) {
        P.sc = new Audio(); P.sc.preload = 'auto'; P.sc.preservesPitch = true; P.sc.webkitPreservesPitch = true;
        if (ctx) { try { ctx.createMediaElementSource(P.sc).connect(P.duck); P.scEl = true; } catch (e) { P.scEl = false; } }
        scLevel();
      }
      if (P.scElSrc !== src) { P.scElSrc = src; P.sc.src = src; force = true; }
      P.scSrc = src; P.sc.playbackRate = v.playbackRate;
      if (force || Math.abs(P.sc.currentTime - v.currentTime) > 0.3) { try { P.sc.currentTime = v.currentTime; } catch (e) {} }
      if (P.sc.paused) { var p = P.sc.play(); if (p && p.catch) p.catch(function () {}); }
    }
    function elSync(force) { if (a.readyState === 0) return; if (force || Math.abs(a.currentTime - v.currentTime) > 0.25) { try { a.currentTime = v.currentTime; } catch (e) {} } a.playbackRate = v.playbackRate; if (!v.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); } }
    function schedule() {
      stopAll();
      if (v.paused || v.ended || !P.item) return;
      if (P.mode === 'el') { elSync(true); return; }
      var ctx = ac(); if (!ctx) { P.mode = 'el'; a.setAttribute('src', P.src); elSync(true); return; }
      if (ctx.state === 'suspended') ctx.resume();
      var src = P.src, list = (P.item.sent || {})[voiceFor(P.item)] || [], gen = P.gen;
      buffer(src).then(function (buf) {
        if (gen !== P.gen || src !== P.src || v.paused) return;
        if (!P.gain) { P.gain = ctx.createGain(); P.gain.connect(ctx.destination); }
        P.gain.gain.value = v.muted ? 0 : v.volume;
        var r = v.playbackRate || 1, vt = v.currentTime, now = ctx.currentTime + 0.06, free = now, when;
        P.anchor = { wall: now, vt: vt, r: r };
        var spans = [];
        list.forEach(function (q) {
          var s = q[0], d = q[1]; if (s + d <= vt + 0.05) return;
          var n = ctx.createBufferSource(); n.buffer = buf; n.connect(P.gain);
          if (s <= vt) { n.start(now, vt, s + d - vt); free = now + (s + d - vt); spans.push([now, free]); }
          else { when = Math.max(now + (s - vt) / r, free + 0.18); n.start(when, s, d); free = when + d; spans.push([when, free]); }
          P.nodes.push(n);
        });
        if (P.duck) {
          // The score dips under speech and comes back only in a real pause. Sentences less than SBRIDGE s apart share one
          // dip: a rise and fall in every short gap pumps the score, and that pumping sounds like a stutter.
          var dips = [];
          spans.forEach(function (w) { var l = dips[dips.length - 1]; if (l && w[0] - l[1] < SBRIDGE) l[1] = Math.max(l[1], w[1]); else dips.push([w[0], w[1]]); });
          var g = P.duck.gain, t0 = ctx.currentTime;
          g.cancelScheduledValues(0); g.setValueAtTime(dips.length && dips[0][0] - 0.25 <= t0 ? SDUCK : 1, t0);  // restart mid-speech: already down
          dips.forEach(function (w) { g.setTargetAtTime(SDUCK, Math.max(t0, w[0] - 0.25), 0.08); g.setTargetAtTime(1, w[1] + 0.2, 0.35); });
        }
      }).catch(function () { P.mode = 'el'; a.setAttribute('src', P.src); elSync(true); });
    }
    function drift() { if (P.mode !== 'web' || !P.anchor || v.paused || !AC) return; var exp = P.anchor.vt + (AC.currentTime - P.anchor.wall) * P.anchor.r; if (Math.abs(v.currentTime - exp) > 0.35) schedule(); }
    function showCap() {
      var t = v.currentTime, c = '';
      if (vopt.caps === 'on' && P.item) (P.item.cues || []).some(function (q) { if (t >= q[0] && t < q[1]) { c = q[2]; return true; } return q[0] > t; });
      if (P.capText !== c) { P.capText = c; P.cap.innerHTML = c ? '<span>' + c + '</span>' : ''; }
    }
    function tick() { showCap(); if (!v.paused && !v.ended) requestAnimationFrame(tick); }
    v.addEventListener('play', function () { hush('video', v); schedule(); scSync(true); tick(); });
    v.addEventListener('pause', function () { stopAll(); scStop(); });
    v.addEventListener('waiting', function () { stopAll(); scStop(); });
    v.addEventListener('playing', function () { schedule(); scSync(true); });
    v.addEventListener('seeked', function () { if (!v.paused) { schedule(); scSync(true); } showCap(); });
    v.addEventListener('ended', function () { stopAll(); scStop(); });
    v.addEventListener('ratechange', function () { if (!v.paused) { schedule(); scSync(false); } });
    v.addEventListener('volumechange', function () { if (P.gain) P.gain.gain.value = v.muted ? 0 : v.volume; a.volume = v.volume; a.muted = v.muted; scLevel(); });
    v.addEventListener('timeupdate', function () { if (P.mode === 'el' && !v.paused) elSync(false); else drift(); if (!v.paused) scSync(false); showCap(); });
    // Point the player at the chosen style and voice; keep the place unless a new item starts at t0
    P.refresh = function (t0, autoplay) {
      var it = P.item; if (!it) return;
      var t = t0 != null ? t0 : (v.currentTime || 0), was = autoplay != null ? autoplay : !v.paused, vo = voiceFor(it), st = VSTYLE[styleOf(it)];
      var vs = it.base + 'video/' + it.slug + '-' + st.file + '.mp4' + vq(it.base), as = it.base + 'vvoice/' + vo + '/' + it.slug + '.mp3' + vq(it.base);
      if (P.sub) P.sub.textContent = st.label + ' · ' + VNAME[vo] + ' voice' + (it.vlen ? ' · ' + it.vlen : '');
      if (v.getAttribute('src') !== vs) {
        stopAll(); v.pause(); v.setAttribute('poster', it.base + 'video/' + it.slug + '-' + st.file + '.jpg' + vq(it.base)); v.setAttribute('src', vs);
        v.addEventListener('loadedmetadata', function f() { v.removeEventListener('loadedmetadata', f); if (t > 0) v.currentTime = Math.min(t, (v.duration || t + 1) - 0.5); if (was) v.play(); });
      } else if (t0 != null) { v.currentTime = t0; if (was) v.play(); }
      if (P.src !== as) { P.src = as; if (P.mode === 'el') { a.setAttribute('src', as); a.load(); } if (!v.paused) schedule(); }
      scSync(false); showCap();
    };
    P.open = function (item, t0, autoplay) { P.item = item; P.refresh(t0 || 0, !!autoplay); };
    return P;
  }
  var players = [].map.call(document.querySelectorAll('.vidcard .vid[data-topic]'), function (box) {
    var slug = box.dataset.topic, P = Player(box);
    P.item = { slug: slug, base: '', cues: (MEDIA.cues || {})[slug], sent: (MEDIA.sent || {})[slug], vlen: (MEDIA.vlen || {})[slug], styles: (MEDIA.styles || {})[slug], score: !!(MEDIA.score || {})[slug] };
    return P;
  });
  function refreshAll() { players.forEach(function (P) { P.refresh(); }); if (thP && thP.item) thP.refresh(); }
  $('vOpts').onclick = function (e) {
    var sl = e.target.closest('[data-sl]');
    if (sl) { vopt.slevel = Math.max(0, Math.min(SLEVELS.length - 1, vopt.slevel + +sl.dataset.sl)); store.set('afz-vopts', vopt); voptUI(); refreshAll(); return; }
    var b = e.target.closest('[data-vk]'); if (!b) return; vopt[b.dataset.vk] = b.dataset.v; store.set('afz-vopts', vopt); voptUI(); refreshAll();
    if (b.dataset.vk === 'voice' && st.voice) { playAudio(st.s, st.t); }
  };
  // Speed buttons under each video
  [].forEach.call(document.querySelectorAll('.vid__rate'), function (r) {
    var v = $(r.dataset.for);
    r.onclick = function (e) { var b = e.target.closest('[data-rate]'); if (!b) return; v.playbackRate = +b.dataset.rate; v.defaultPlaybackRate = +b.dataset.rate; [].forEach.call(r.querySelectorAll('[data-rate]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); };
  });

  /* ---------------- Playlist theatre: every lesson video, in course order ---------------- */
  var PL = MEDIA.playlist || [], thP = null, thI = -1, MCACHE = {}, plBuilt = false;
  // One video's length as m:ss; a week's or the course's total in words
  var mss = function (t) { t = Math.round(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
  var span = function (t) { t = Math.round(t); var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), x = t % 60; return h ? h + ' h ' + m + ' min' : m ? m + ' min' + (x ? ' ' + x + ' s' : '') : x + ' s'; };
  // The triangle's centre of mass sits on the circle's centre, so it looks centred
  var PL_IC = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3.65 2.2 8.45 5 3.65 7.8z" fill="currentColor"/></svg>';
  function tally(items) { var c = { n: items.length, r: 0, t: 0 }; items.forEach(function (it) { if (it.has) { c.r++; c.t += it.sec || 0; } }); return c; }
  function tallyCount(c, noun) { noun = noun || 'video'; var n = c.n + ' ' + noun + (c.n === 1 ? '' : 's'); return c.r === c.n || !c.r ? n : c.r + ' of ' + n + ' ready'; }
  function tallyLine(c, noun) { return tallyCount(c, noun) + ' · ' + (c.r ? span(c.t) : 'coming soon'); }
  function media(it) {
    if (it.base === '' && (MEDIA.cues || {})[it.slug]) return Promise.resolve({ cues: MEDIA.cues[it.slug], sent: MEDIA.sent[it.slug], vlen: MEDIA.vlen[it.slug], styles: (MEDIA.styles || {})[it.slug], score: !!(MEDIA.score || {})[it.slug] });
    if (!MCACHE[it.slug]) MCACHE[it.slug] = fetch(it.base + 'video/' + it.slug + '.media.json' + vq(it.base)).then(function (r) { return r.json(); });
    return MCACHE[it.slug];
  }
  // Weeks fold; each shows its count and total time under its title. The list is drawn once, then only the mark moves.
  function plBuild() {
    var weeks = [], byW = {};
    PL.forEach(function (it, i) {
      it.i = i; var w = byW[it.week];
      if (!w) { w = byW[it.week] = { week: it.week, title: it.wtitle, items: [], lessons: [] }; weeks.push(w); }
      var l = w.lessons[w.lessons.length - 1];
      if (!l || l.lid !== it.lid) { l = { lid: it.lid, title: it.ltitle, items: [] }; w.lessons.push(l); }
      w.items.push(it); l.items.push(it);
    });
    $('thList').innerHTML = weeks.map(function (w) {
      return '<details class="ido-pl__week" data-week="' + w.week + '"><summary><span class="ido-pl__name"><small>Week ' + w.week + '</small>' + esc(w.title) + '</span>' +
        '<span class="ido-pl__sum">' + tallyLine(tally(w.items)) + '</span></summary>' +
        w.lessons.map(function (l) {
          var c = tally(l.items);
          return '<div class="ido-pl__lesson"><div class="ido-pl__lhead"><span>' + esc(l.title) + '</span>' + (c.r ? '<small>' + span(c.t) + '</small>' : '') + '</div>' +
            l.items.map(function (it) {
              return '<button class="ido-pl__item" data-i="' + it.i + '"' + (it.has ? '' : ' disabled title="Not made yet"') + '><i class="ido-pl__ic">' + PL_IC + '</i>' +
                '<span class="ido-pl__t">' + esc(it.title) + '</span><small class="ido-pl__len">' + (it.has ? (it.sec ? mss(it.sec) : '') : 'soon') + '</small></button>';
            }).join('') + '</div>';
        }).join('') + '</details>';
    }).join('');
    var all = tally(PL);
    $('thTotal').innerHTML = '<div><span class="ido-pl__label">All videos</span><small>' + tallyCount(all) + ' · ' + weeks.length + ' weeks</small></div><b>' + span(all.t) + '</b>';
    plBuilt = true;
  }
  function plMark() {
    if (!plBuilt) plBuild();
    [].forEach.call($('thList').querySelectorAll('.is-now, .has-now'), function (x) { x.classList.remove('is-now', 'has-now'); x.removeAttribute('aria-current'); });
    var b = $('thList').querySelector('[data-i="' + thI + '"]'); if (!b) return;
    b.classList.add('is-now'); b.setAttribute('aria-current', 'true');
    var d = b.closest('details'); d.classList.add('has-now'); d.open = true;
    b.scrollIntoView({ block: 'center' });
  }
  function avail(from, dir) { for (var i = from; i >= 0 && i < PL.length; i += dir) if (PL[i].has) return i; return -1; }
  function thPlay(i, t0, autoplay) {
    if (i < 0) return; thI = i; var it = PL[i];
    $('thTitle').textContent = it.title; $('thSub').textContent = 'Week ' + it.week + ' · ' + it.ltitle;
    $('thPrev').disabled = avail(i - 1, -1) < 0; $('thNext').disabled = avail(i + 1, 1) < 0;
    plMark();
    media(it).then(function (m) { thP.open({ slug: it.slug, base: it.base, cues: m.cues, sent: m.sent, vlen: m.vlen, styles: m.styles, score: !!m.score }, t0 || 0, autoplay); });
    store.set('afz-pl', { slug: it.slug, t: t0 || 0 });
  }
  function thOpen() {
    if (!thP) {
      thP = Player($('thVid'));
      thP.v.addEventListener('ended', function () { var n = avail(thI + 1, 1); if (n >= 0) thPlay(n, 0, true); });
      var lastSave = 0;
      thP.v.addEventListener('timeupdate', function () { var now = Date.now(); if (now - lastSave > 3000 && thI >= 0) { lastSave = now; store.set('afz-pl', { slug: PL[thI].slug, t: thP.v.currentTime }); } });
    }
    $('theater').hidden = false; document.body.style.overflow = 'hidden';
    var saved = store.get('afz-pl', null), i = -1;
    if (saved) PL.forEach(function (it, k) { if (it.slug === saved.slug && it.has) i = k; });
    if (thI >= 0) { plMark(); return; }
    if (i >= 0) thPlay(i, saved.t, false); else thPlay(avail(0, 1), 0, false);
  }
  function thClose() { $('theater').hidden = true; document.body.style.overflow = ''; if (thP) thP.v.pause(); $('plBtn').focus(); }
  $('plBtn').onclick = thOpen;
  $('thClose').onclick = thClose;
  $('theater').addEventListener('click', function (e) {
    if (e.target === $('theater')) return thClose();
    var b = e.target.closest('[data-plall]'); if (b) [].forEach.call($('thList').querySelectorAll('details'), function (d) { d.open = b.dataset.plall === 'open'; });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('theater').hidden) thClose(); });
  $('thList').onclick = function (e) { var b = e.target.closest('[data-i]'); if (b && !b.disabled) thPlay(+b.dataset.i, 0, true); };
  $('thPrev').onclick = function () { thPlay(avail(thI - 1, -1), 0, true); };
  $('thNext').onclick = function () { thPlay(avail(thI + 1, 1), 0, true); };
  if (!PL.some(function (it) { return it.has; })) $('plBtn').hidden = true;

  /* ---------------- Audio playlist: every lesson's Listen track, in course order ----------------
     It plays on its own: closing the panel keeps the track going, and the header button shows it is playing.
     Any other player (Listen, a video, the guided tour) pauses it, and it pauses them. */
  var APL = MEDIA.aplaylist || [], apA = new Audio(), apI = -1, apL = null, apBuilt = false, ACACHE = {}, apRate = 1;
  apA.preload = 'metadata';
  var AVNAME = { algieba: 'Male voice', despina: 'Female voice' };
  function apListen(it) {
    if (it.base === '' && MEDIA.listen) return Promise.resolve(MEDIA.listen);
    if (!ACACHE[it.lid]) ACACHE[it.lid] = fetch(it.base + 'audio/listen.json' + vq(it.base)).then(function (r) { return r.json(); });
    return ACACHE[it.lid];
  }
  function apVoice(L) { return L.voices[vopt.voice] ? vopt.voice : Object.keys(L.voices)[0]; }
  function apBuild() {
    var weeks = [], byW = {};
    APL.forEach(function (it, i) {
      it.i = i; var w = byW[it.week];
      if (!w) { w = byW[it.week] = { week: it.week, title: it.wtitle, items: [] }; weeks.push(w); }
      w.items.push(it);
    });
    $('aplList').innerHTML = weeks.map(function (w) {
      return '<details class="ido-pl__week" data-week="' + w.week + '"><summary><span class="ido-pl__name"><small>Week ' + w.week + '</small>' + esc(w.title) + '</span>' +
        '<span class="ido-pl__sum">' + tallyLine(tally(w.items), 'lesson') + '</span></summary><div class="ido-pl__lesson">' +
        w.items.map(function (it) {
          return '<button class="ido-pl__item" data-ai="' + it.i + '"' + (it.has ? '' : ' disabled title="Not recorded yet"') + '><i class="ido-pl__ic">' + PL_IC + '</i>' +
            '<span class="ido-pl__t">' + esc(it.title) + '</span><small class="ido-pl__len">' + (it.has ? (it.sec ? mss(it.sec) : '') : 'soon') + '</small></button>';
        }).join('') + '</div></details>';
    }).join('');
    var all = tally(APL);
    $('aplTotal').innerHTML = '<div><span class="ido-pl__label">All audio lessons</span><small>' + tallyCount(all, 'lesson') + ' · ' + weeks.length + ' weeks</small></div><b>' + span(all.t) + '</b>';
    apBuilt = true;
  }
  function apMark() {
    if (!apBuilt) apBuild();
    [].forEach.call($('aplList').querySelectorAll('.is-now, .has-now'), function (x) { x.classList.remove('is-now', 'has-now'); x.removeAttribute('aria-current'); });
    var b = $('aplList').querySelector('[data-ai="' + apI + '"]'); if (!b) return;
    b.classList.add('is-now'); b.setAttribute('aria-current', 'true');
    var d = b.closest('details'); d.classList.add('has-now'); d.open = true;
    b.scrollIntoView({ block: 'center' });
  }
  function apAvail(from, dir) { for (var i = from; i >= 0 && i < APL.length; i += dir) if (APL[i].has) return i; return -1; }
  function apIcon() {
    var on = !apA.paused;
    $('aplIcon').innerHTML = on ? IC.pause : IC.play; $('aplPlay').setAttribute('aria-label', on ? 'Pause' : 'Play');
    $('aplBtn').classList.toggle('is-playing', on);
  }
  function apChapters() {
    var t = apA.currentTime, bs = $('aplCh').querySelectorAll('[data-t]'), cur = -1;
    [].forEach.call(bs, function (b, k) { if (t + 0.3 >= +b.dataset.t) cur = k; });
    [].forEach.call(bs, function (b, k) { b.classList.toggle('is-now', k === cur); });
    // the fold stays shut unless the reader opens it; its summary says where the track is
    var sum = bs.length + ' chapters' + (cur >= 0 ? ' · now: ' + bs[cur].querySelector('span').textContent : '');
    if ($('aplChSum').textContent !== sum) $('aplChSum').textContent = sum;
    $('aplChFold').hidden = !bs.length;
  }
  function apTime() {
    var d = apA.duration || (apL && apL.voices[apVoice(apL)].duration) || 0, t = apA.currentTime || 0;
    $('aplBar').value = String(Math.round(1000 * t / (d || 1)));
    $('aplT').textContent = mss(t); $('aplD').textContent = '−' + mss(Math.max(0, d - t));
    apChapters();
  }
  function apLoad(i, t0, autoplay) {
    if (i < 0) return; apI = i; var it = APL[i];
    $('aplWeek').textContent = 'Week ' + it.week + ' · ' + it.wtitle; $('aplTitle').textContent = it.title;
    $('aplPrev').disabled = apAvail(i - 1, -1) < 0; $('aplNext').disabled = apAvail(i + 1, 1) < 0;
    apMark();
    apListen(it).then(function (L) {
      if (apI !== i) return;
      apL = L; var v = apVoice(L), V = L.voices[v];
      $('aplSub').textContent = AVNAME[v] + ' · ' + mss(V.duration);
      $('aplCh').innerHTML = (V.chapters || []).map(function (c) { return '<button data-t="' + c.t + '"><span>' + esc(c.title) + '</span><small>' + mss(c.t) + '</small></button>'; }).join('');
      apA.src = it.base + V.src + vq(it.base); apA.defaultPlaybackRate = apA.playbackRate = apRate;
      apA.addEventListener('loadedmetadata', function f() {
        apA.removeEventListener('loadedmetadata', f);
        if (t0) apA.currentTime = Math.min(t0, (apA.duration || V.duration) - 1);
        apTime(); if (autoplay) { hush('apl'); apA.play(); }
      });
      apTime();
    });
    store.set('afz-apl', { lid: it.lid, t: t0 || 0 });
  }
  hushers.apl = function () { apA.pause(); };
  apA.addEventListener('play', apIcon); apA.addEventListener('pause', apIcon);
  apA.addEventListener('ended', function () { var n = apAvail(apI + 1, 1); if (n >= 0) apLoad(n, 0, true); });
  var apSaved = 0;
  apA.addEventListener('timeupdate', function () {
    apTime(); var now = Date.now();
    if (now - apSaved > 3000 && apI >= 0) { apSaved = now; store.set('afz-apl', { lid: APL[apI].lid, t: apA.currentTime }); }
  });
  function apOpen() {
    $('apl').hidden = false; $('aplBtn').setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden';
    if (apI >= 0) { apMark(); } else {
      var saved = store.get('afz-apl', null), i = -1;
      if (saved) APL.forEach(function (it, k) { if (it.lid === saved.lid && it.has) i = k; });
      if (i >= 0) apLoad(i, saved.t, false); else apLoad(apAvail(0, 1), 0, false);
    }
    $('aplPlay').focus();
  }
  function apClose() { $('apl').hidden = true; $('aplBtn').setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; $('aplBtn').focus(); }
  $('aplBtn').onclick = function () { if ($('apl').hidden) apOpen(); else apClose(); };
  $('aplClose').onclick = apClose;
  $('aplPlay').onclick = function () { if (!apA.src) return; if (apA.paused) { hush('apl'); apA.play(); } else apA.pause(); };
  $('aplPrev').onclick = function () { apLoad(apAvail(apI - 1, -1), 0, true); };
  $('aplNext').onclick = function () { apLoad(apAvail(apI + 1, 1), 0, true); };
  $('aplBar').oninput = function () { var d = apA.duration || 0; if (d) apA.currentTime = (+this.value / 1000) * d; };
  $('aplRate').onclick = function (e) {
    var b = e.target.closest('[data-rate]'); if (!b) return; apRate = +b.dataset.rate; apA.defaultPlaybackRate = apA.playbackRate = apRate;
    [].forEach.call(this.querySelectorAll('[data-rate]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
  };
  $('aplCh').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; apA.currentTime = +b.dataset.t; if (apA.paused) { hush('apl'); apA.play(); } };
  $('aplList').onclick = function (e) { var b = e.target.closest('[data-ai]'); if (b && !b.disabled) apLoad(+b.dataset.ai, 0, true); };
  $('apl').addEventListener('click', function (e) {
    if (e.target === $('apl')) return apClose();
    var b = e.target.closest('[data-aplall]'); if (b) [].forEach.call($('aplList').querySelectorAll('details'), function (d) { d.open = b.dataset.aplall === 'open'; });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('apl').hidden) apClose(); });
  // the Style menu's Voice choice also switches the track's voice, at the same point
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-vk="voice"]'); if (!b || !apL || apI < 0 || !apL.voices[b.dataset.v] || apA.src.indexOf('/' + b.dataset.v + '/') >= 0) return;
    var was = !apA.paused; apLoad(apI, apA.currentTime, was);
  });
  if (!APL.some(function (it) { return it.has; })) $('aplBtn').hidden = true;
  apIcon();

  /* ---------------- Reset and start ---------------- */
  $('styleReset').onclick = function () {
    fs.diagram = 'Comfortaa'; fs.text = 'Comfortaa'; fs.cat = 'All'; pal = { light: 'paper', dark: 'paper' }; tsz = 'm';
    vopt = Object.assign({}, VOPT_DEFAULT); store.set('afz-vopts', vopt); store.set('afz-palette', pal); store.set('afz-tsize', tsz);
    voptUI(); tsUI(); refreshAll(); palCSS(); palUI(); applyFont();
  };
  voptUI(); tsUI(); fontUI(); setFontVars(); refreshAll(); icons();
  show(st.s);
  Promise.all([loadFont(fs.diagram), loadFont(fs.text)]).then(redraw);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  window.AFZ = { hush: hush, hushers: hushers, state: st, go: go };
})();
