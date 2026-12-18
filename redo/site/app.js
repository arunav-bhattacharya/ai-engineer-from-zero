/* The lesson stage with its guided tour, the video players, the playlist theatre and its full screen, the audio
   playlist, and the learner's progress (track.js). The Style menu itself is style.js; this page adds Audio and video to it. */
(function () {
  var D = window.IsoDiagram, L = window.LESSON_STAGE, META = window.LESSON_META, MEDIA = window.LESSON_MEDIA || {};
  // style.js first: it sets the fonts, colours and IsoDiagram.measure that the first drawing of the stage uses
  var STY = window.afzStyle ? window.afzStyle.init() : null, TR = window.afzTrack || null;
  // ?v=<version of that lesson's media>: a lesson voiced or rendered again gets new links, so no browser keeps old files
  var vq = function (base) { var v = (MEDIA.ver || {})[base || '']; return v ? '?v=' + v : ''; };
  var $ = function (id) { return document.getElementById(id); };
  // A page that the browser builds ahead (prerender, for Next and Previous) waits to be shown before it plays the tour
  // or counts as the last lesson opened.
  // The video playlist page (/videos/, videospage.py) is a lesson page with META.page 'videos': the playlist fills its middle column.
  var VPAGE = META.page === 'videos';
  // The diagram playlist page (/diagrams/, diagramspage.py) is one too, with META.page 'diagrams': the stage plays every
  // lesson's diagram in turn. It loads a lesson's stage (scene and tour) only when the learner opens it (useStage below).
  var DPAGE = META.page === 'diagrams';
  var whenShown = function (fn) { if (document.prerendering) document.addEventListener('prerenderingchange', fn, { once: true }); else fn(); };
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
  // SB: the folder of the stage's tour voice. '' on a lesson page; on the diagram playlist, the open lesson's /lessons/LID/
  var SB = DPAGE ? '/lessons/' + L.id + '/' : '';
  // a step with no voice clip yet (silent: true) runs on the clock, with its captions; no clip at all hides the voice button
  function mute(s) { return !!(TOUR && TOUR.steps[s] && TOUR.steps[s].silent); }
  function voiceBtn() { var vb = $('voice'); if (vb) vb.hidden = DPAGE ? !(TOUR && (TOUR.voices || []).length) : !!(TOUR && !(TOUR.voices || []).length); }
  voiceBtn();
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
  /* Narration pace: one choice moves the voice and the diagram together. The voice plays at the pace (pitch kept) and the
     tour clock reads the voice, so the steps and beats follow it; without the voice the clock runs at the pace. Packets on
     the links and the pop of new objects run at the pace too. Kept in this browser (afz-pace). The Listen track and the
     videos keep their own speed buttons. */
  var PACES = [0.75, 1, 1.25, 1.5, 1.75], pace = store.get('afz-pace', 1);
  if (PACES.indexOf(pace) < 0) pace = 1;
  aud.preservesPitch = aud.mozPreservesPitch = aud.webkitPreservesPitch = true;
  function paceUI() {
    var i = PACES.indexOf(pace);
    aud.defaultPlaybackRate = aud.playbackRate = pace;
    $('stage').style.setProperty('--pace', String(pace));
    if (!$('paceNow')) return;
    $('paceNow').textContent = pace + '\u00d7';
    $('paceDown').disabled = i === 0; $('paceUp').disabled = i === PACES.length - 1;
  }
  function setPace(d) {
    var i = Math.max(0, Math.min(PACES.length - 1, PACES.indexOf(pace) + d));
    if (PACES[i] === pace) return;
    pace = PACES[i]; store.set('afz-pace', pace); paceUI();
  }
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
      var o = Object.assign({}, a[2] || {}), delay = (o.delay || 0) / pace; delete o.delay;
      o.duration = (o.duration || 1300) / pace; o.pause = (o.pause == null ? 450 : o.pause) / pace;   // bundle.js defaults, at the pace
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
    if (DPAGE) dpSave();
    else if (!VPAGE) try { history.replaceState(null, '', '#' + L.id + '-' + s); } catch (e) {}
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
    if (mute(s)) { aud.pause(); return; }
    var src = SB + 'tour/' + tourVoice() + '/' + L.id + '-' + s + '.mp3' + vq(SB);
    if (aud.getAttribute('src') !== src) aud.setAttribute('src', src);
    aud.playbackRate = pace;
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
    var vo = st.voice && !mute(st.s);
    if (vo && !aud.paused && aud.readyState > 1) st.t = aud.currentTime;
    else if (vo && aud.ended) st.t += dt * pace;
    else if (!vo && st.vis) st.t += dt * pace;
    var b = 0; T.beats.forEach(function (x, i) { if (st.t >= x.t - 0.08) b = i; });
    if (b !== st.b) draw(st.s, b, true);
    prog(st.t / T.dur);
    if (st.t >= T.dur) {
      if (st.s < N - 1) enter(st.s + 1);
      else { st.playing = false; st.done = true; aud.pause(); stopAnims(); icons(); if (DPAGE) dpEnded(); return; }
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
  // On the diagram playlist, Play starts the voice too, unless the learner turned the voice off on this page
  var dpQuiet = false;
  $('play').onclick = function () { if (st.playing) pause(); else if (DPAGE && !st.voice && !dpQuiet && !$('voice').hidden) setVoice(true); else play(); };
  $('back').onclick = function () { go(st.s - 1); };
  $('next').onclick = function () { go(st.s + 1); };
  $('replay').onclick = replay;
  $('voice').onclick = function () { dpQuiet = st.voice; setVoice(!st.voice); };
  if ($('paceDown')) { $('paceDown').onclick = function () { setPace(-1); }; $('paceUp').onclick = function () { setPace(1); }; }
  paceUI();
  $('dots').onclick = function (e) { var b = e.target.closest('[data-s]'); if (b) go(+b.dataset.s); };
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || !$('theater').hidden || !$('apl').hidden) return;
    if (e.target.closest && e.target.closest('input,textarea,select,video,.stylepop')) return;
    var k = e.key;
    if (k === 'ArrowRight') go(st.s + 1);
    else if (k === 'ArrowLeft') go(st.s - 1);
    else if (k === 'r' || k === 'R') replay();
    else if (k === 'v' || k === 'V') setVoice(!st.voice);
    else if (k === '-' || k === '_') setPace(-1);
    else if (k === '+' || k === '=') setPace(1);
    // Space on a focused button presses that button; anywhere else on the stage (or the page body) it plays or pauses
    else if (k === ' ' && !e.target.closest('button,a,summary') && (e.target === document.body || e.target.closest('#stage'))) { e.preventDefault(); if (st.playing) pause(); else play(); }
  });
  stageSize();
  // Auto-play starts the first time the stage comes into view; silent play holds while the stage is off screen.
  if ('IntersectionObserver' in window) whenShown(function () { new IntersectionObserver(function (es) {
    es.forEach(function (en) { st.vis = en.isIntersecting; if (st.vis && !st.started && !reduceMo && !DPAGE) play(); });
  }, { threshold: 0.35 }).observe($('stage')); });
  else st.vis = true;
  function redraw() { if (st.b >= 0) draw(st.s, st.b, st.playing); }
  // Put another lesson's stage on the page (the diagram playlist): its scene, its tour and the folder of its voice files
  function stageSize() {
    $('canvas').style.aspectRatio = L.viewBox[2] + ' / ' + L.viewBox[3];
    $('legend').innerHTML = (L.legend || []).map(function (g) { return '<span><i class="ido-dot' + (g[2] ? ' ido-dot--sq' : '') + '" style="background:' + g[1] + '"></i>' + g[0] + '</span>'; }).join('');
  }
  function useStage(S, tour, base) {
    pause(); aud.removeAttribute('src');
    L = S; N = L.steps.length; TOUR = tour || null; SB = base; lastChips = {};
    st.s = 0; st.b = -1; st.t = 0; st.done = false;
    voiceBtn(); stageSize();
  }

  /* ---------------- Head ---------------- */
  document.title = META.title + ' · AI Engineer, from zero';
  $('crumb').textContent = META.crumb;
  $('title').textContent = L.title;
  $('intro').textContent = META.goal;
  $('tags').innerHTML = '<span class="ido-tag ido-tag--sand" title="' + esc(META.timeParts) + '">' + META.time[0] + (META.time[1] > META.time[0] ? ' to ' + META.time[1] : '') + ' min</span><span class="ido-tag ido-tag--mint">' + L.level + '</span><span class="ido-tag ido-tag--violet">' + N + ' steps</span>';

  /* ---------------- Style menu (style.js): theme, fonts, text size and colours. This page adds Audio and video. ---------------- */
  // After a style change the diagram is drawn again; Reset also resets the Audio and video choices (below).
  if (STY) STY.on(function (what) { if (what === 'reset') resetVideoOpts(); redraw(); });

  /* ---------------- Videos: style, captions, score ---------------- */
  // Each video is silent; the narration plays beside it in sync. One voice is left (Algieba, the male voice), so the menu
  // has no Voice row: vopt.voice is always 'algieba', and a voice saved before this change (despina) is not read back.
  var VSTYLE = { iso: { label: 'House 3D', file: 'iso' }, manim: { label: '3Blue1Brown style (Manim)', file: 'manim' } };
  // The background score is a track of its own; the viewer turns it on or off and steps its level (Medium plays the file as made).
  // The level is a slider in dB, from 12 dB softer to 12 dB louder than the file as made; a level saved by the old five steps
  // (slevel 0 to 4) is read as its dB.
  var SDB = { min: -12, max: 12, step: 1 }, SLEVELS_OLD = [-8, -4, 0, 4, 8], SDUCK = 0.35, SBRIDGE = 1.6;  // 0.35: about 9 dB down under speech; gaps under 1.6 s stay down
  var VOPT_DEFAULT = { style: 'iso', voice: 'algieba', caps: 'on', score: 'on', sdb: 0 };
  var VOPT_ROWS = [['style', 'Video style', [['iso', 'House 3D'], ['manim', 'Manim']]], ['score', 'Background score', [['on', 'On'], ['off', 'Off']]]];
  var vopt = Object.assign({}, VOPT_DEFAULT), sv = store.get('afz-vopts', null);
  if (sv) VOPT_ROWS.forEach(function (r) { if (r[2].some(function (o) { return o[0] === sv[r[0]]; })) vopt[r[0]] = sv[r[0]]; });
  if (sv && typeof sv.sdb === 'number' && sv.sdb >= SDB.min && sv.sdb <= SDB.max && sv.sdb % 1 === 0) vopt.sdb = sv.sdb;
  else if (sv && SLEVELS_OLD[sv.slevel] != null) vopt.sdb = SLEVELS_OLD[sv.slevel];
  delete vopt.slevel;
  var sdbName = function (d) { return d === 0 ? 'As mixed' : Math.abs(d) + ' dB ' + (d < 0 ? 'softer' : 'louder'); };
  if (sv && (sv.caps === 'on' || sv.caps === 'off')) vopt.caps = sv.caps;
  // The Audio and video block of the Style card, in the Origin parts: segmented switches and an Origin slider
  // (ink track filled up to the knob, the accent dot as the knob). The label column is wider than the card's own rows.
  function sdbFill(r) { var f = (Number(r.value) - SDB.min) / (SDB.max - SDB.min); r.style.setProperty('--p', 'calc(9px + (100% - 18px) * ' + f.toFixed(4) + ')'); }
  function voptUI() {
    var off = vopt.score !== 'on';
    $('vOpts').innerHTML = VOPT_ROWS.map(function (r) {
      return '<div class="o-av__row"><span>' + r[1] + '</span><div class="o-style__seg" role="group" aria-label="' + r[1] + '">' + r[2].map(function (o) { return '<button type="button" data-vk="' + r[0] + '" data-v="' + o[0] + '" aria-pressed="' + (vopt[r[0]] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div></div>';
    }).join('') + '<label class="o-style__row o-av__lvl' + (off ? ' is-off' : '') + '"><span>Score level</span>' +
      '<input type="range" data-sdb min="' + SDB.min + '" max="' + SDB.max + '" step="' + SDB.step + '" value="' + vopt.sdb + '" aria-label="Background score level" aria-valuetext="' + sdbName(vopt.sdb) + '"' + (off ? ' disabled' : '') + '>' +
      '<output aria-live="polite">' + sdbName(vopt.sdb) + '</output></label>' +
      '<p class="o-style__note">Captions: the CC button under each video, or the C key.</p>';
    var r = $('vOpts').querySelector('[data-sdb]'); if (r) sdbFill(r);
  }
  // Narration plays sentence by sentence through Web Audio, never time-stretched: each sentence starts when the
  // video reaches it (later if the one before is still speaking), so a faster video only shortens the pauses.
  var AC = null, BUF = {};
  function ac() { if (AC === null) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = false; } } return AC; }
  function buffer(src) {
    if (!BUF[src]) BUF[src] = fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(function (ab) { return new Promise(function (ok, no) { ac().decodeAudioData(ab, ok, no); }); });
    return BUF[src];
  }
  // a video without a Manim render yet plays in House 3D (a page that lists no styles has both)
  function styleOf(it) { return (it.styles || ['iso', 'manim']).indexOf(vopt.style) >= 0 ? vopt.style : 'iso'; }
  function voiceFor(it) { var s = it.sent || {}; return s[vopt.voice] ? vopt.voice : (Object.keys(s)[0] || vopt.voice); }

  /* ---------------- Progress of videos and Listen tracks: the parts that really played ----------------
     A track is cut into 100 equal parts. A part counts once the play goes past its middle; a seek counts nothing (a jump
     larger than the time that went by, at the play speed, is a seek too). The parts are kept in this browser (afz-seen),
     so a track played over two visits adds up. track.js keeps the share played and marks the track done at 90%.
     el.afzKey names what a media element plays now: 'videos:SLUG' or 'audio:LID'. */
  var SEEN_N = 100, seenB = {};
  function seenBits(key) {
    if (seenB[key]) return seenB[key];
    var s = (store.get('afz-seen', {}) || {})[key] || '', b = [];
    for (var i = 0; i < SEEN_N; i++) b.push((parseInt(s.charAt(i >> 2), 16) || 0) >> (i & 3) & 1);
    return (seenB[key] = { b: b, sent: 0, dirty: false });
  }
  function seenHex(b) { var s = ''; for (var i = 0; i < SEEN_N; i += 4) s += (b[i] | b[i + 1] << 1 | b[i + 2] << 2 | b[i + 3] << 3).toString(16); return s; }
  function seenSave(key, B) {
    var all = store.get('afz-seen', {}) || {}, had = all[key] || '';   // another tab may have added parts: keep them too
    for (var i = 0; i < SEEN_N; i++) if ((parseInt(had.charAt(i >> 2), 16) || 0) >> (i & 3) & 1) B.b[i] = 1;
    all[key] = seenHex(B.b); store.set('afz-seen', all); B.dirty = false;
    var k = key.indexOf(':'), n = 0; B.b.forEach(function (x) { n += x; });
    TR.played(key.slice(0, k), key.slice(k + 1), n / SEEN_N);
  }
  // Call on timeupdate; with flush on pause, on end and before the element gets a new source.
  function seen(el, flush) {
    var key = el.afzKey, Lst = el.afzLast, d = el.duration, t = el.currentTime, w = Date.now();
    if (!key || !TR || !(d > 0) || d === Infinity) return;
    var B = seenBits(key);
    if (Lst && Lst.key === key && t > Lst.t && t - Lst.t <= (w - Lst.w) / 1000 * (el.playbackRate || 1) * 1.25 + 0.5) {
      if (el.ended) t = d;
      for (var k = Math.max(0, Math.ceil(Lst.t / d * SEEN_N - 0.5)); k < SEEN_N && (k + 0.5) / SEEN_N * d < t; k++) if (!B.b[k]) { B.b[k] = 1; B.dirty = true; }
    }
    el.afzLast = el.paused || el.ended ? null : { key: key, t: t, w: w };
    if ((flush || w - B.sent > 5000) && (B.dirty || flush)) { B.sent = w; seenSave(key, B); }
  }
  function seenWatch(el) {
    el.addEventListener('timeupdate', function () { seen(el, false); });
    el.addEventListener('pause', function () { seen(el, true); });
    el.addEventListener('ended', function () { seen(el, true); });
    el.addEventListener('seeking', function () { el.afzLast = null; });
    el.addEventListener('emptied', function () { el.afzLast = null; });
  }

  // A player for one video box. item = {slug, base, cues, sent, vlen, title}
  function Player(box) {
    var P = { box: box, v: box.querySelector('video'), a: box.querySelector('audio'), cap: box.querySelector('.vid__cap'), nodes: [], gain: null, src: '', anchor: null, mode: 'web', item: null, gen: 0, sc: null, scSrc: '', duck: null, lvl: null, scGen: 0, scNode: null, scAt: null, scPending: false };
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
    function scLevel() { var g = (v.muted ? 0 : v.volume) * Math.pow(10, vopt.sdb / 20); if (P.lvl) P.lvl.gain.value = g; if (P.sc && !P.scEl) P.sc.volume = Math.min(1, g); }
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
      if (vopt.caps === 'on' && P.item && !nativeShowing()) (P.item.cues || []).some(function (q) { if (t >= q[0] && t < q[1]) { c = q[2]; return true; } return q[0] > t; });
      if (P.capText !== c) { P.capText = c; P.cap.innerHTML = c ? '<span>' + c + '</span>' : ''; }
    }
    // Native captions (task 4.8): each video has a WebVTT track (video/SLUG.vtt, written by build_page.py from the same cues).
    // The page draws its own captions over the video; the native track shows only in the browser's own full screen (where
    // the page captions cannot show), or when the reader picks it in the browser's captions menu. The page captions step
    // aside while a native track shows, so a line never shows twice.
    function nativeShowing() { return [].some.call(v.textTracks || [], function (t) { return t.mode === 'showing'; }); }
    function nativeFs() { return document.fullscreenElement === v || document.webkitFullscreenElement === v || !!v.webkitDisplayingFullscreen; }
    function nativeCaps() { var tr = v.querySelector('track'); if (tr && tr.track) tr.track.mode = nativeFs() && vopt.caps === 'on' ? 'showing' : 'hidden'; showCap(); }
    P.nativeCaps = nativeCaps;
    ['webkitbeginfullscreen', 'webkitendfullscreen'].forEach(function (ev) { v.addEventListener(ev, nativeCaps); });
    if (v.textTracks && v.textTracks.addEventListener) v.textTracks.addEventListener('change', showCap);
    function tick() { showCap(); if (!v.paused && !v.ended) requestAnimationFrame(tick); }
    seenWatch(v);   // progress: added first, so it sees the end of a video before the playlist moves on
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
      if (v.getAttribute('src') !== vs) {
        seen(v, true); v.afzKey = 'videos:' + it.slug;   // count what played of the old source before it goes
        stopAll(); v.pause(); v.setAttribute('poster', it.base + 'video/' + it.slug + '-' + st.file + '.jpg' + vq(it.base)); v.setAttribute('src', vs);
        v.addEventListener('loadedmetadata', function f() { v.removeEventListener('loadedmetadata', f); if (t > 0) v.currentTime = Math.min(t, (v.duration || t + 1) - 0.5); if (was) v.play(); });
      } else if (t0 != null) { v.currentTime = t0; if (was) v.play(); }
      var ts = it.base + 'video/' + it.slug + '.vtt' + vq(it.base), tr = v.querySelector('track');
      if (!tr) { tr = document.createElement('track'); tr.kind = 'captions'; tr.srclang = 'en'; tr.label = 'English'; v.appendChild(tr); }
      if (tr.getAttribute('src') !== ts) { tr.setAttribute('src', ts); nativeCaps(); }
      if (P.src !== as) { P.src = as; if (P.mode === 'el') { a.setAttribute('src', as); a.load(); } if (!v.paused) schedule(); }
      scSync(false); showCap();
    };
    P.open = function (item, t0, autoplay) { P.item = item; P.refresh(t0 || 0, !!autoplay); };
    return P;
  }
  // the videos and diagrams pages keep the first lesson's own players hidden: they load nothing there
  var players = VPAGE || DPAGE ? [] : [].map.call(document.querySelectorAll('.vidcard .vid[data-topic]'), function (box) {
    var slug = box.dataset.topic, P = Player(box);
    P.item = { slug: slug, base: '', cues: (MEDIA.cues || {})[slug], sent: (MEDIA.sent || {})[slug], vlen: (MEDIA.vlen || {})[slug], styles: (MEDIA.styles || {})[slug], score: !!(MEDIA.score || {})[slug] };
    return P;
  });
  function refreshAll() { players.forEach(function (P) { P.refresh(); }); if (thP && thP.item) thP.refresh(); }
  $('vOpts').onclick = function (e) {
    var b = e.target.closest('[data-vk]'); if (!b) return; vopt[b.dataset.vk] = b.dataset.v; store.set('afz-vopts', vopt); voptUI(); refreshAll();
  };
  // the score slider: the level follows the drag (the row is not drawn again, so the drag goes on), and is saved when let go
  $('vOpts').oninput = function (e) {
    var r = e.target.closest('[data-sdb]'); if (!r) return;
    vopt.sdb = Math.round(Number(r.value)); var w = sdbName(vopt.sdb);
    r.setAttribute('aria-valuetext', w); r.parentNode.querySelector('output').textContent = w; sdbFill(r); refreshAll();
  };
  $('vOpts').onchange = function (e) { if (e.target.closest('[data-sdb]')) store.set('afz-vopts', vopt); };
  function resetVideoOpts() { vopt = Object.assign({}, VOPT_DEFAULT, { caps: vopt.caps }); store.set('afz-vopts', vopt); voptUI(); refreshAll(); }
  // Captions: one choice for every video, set with the CC button under each video (and in the full-screen bar) or the C key
  var ccBtns = [].slice.call(document.querySelectorAll('[data-cc]'));
  function capsUI() { ccBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(vopt.caps === 'on')); }); }
  function setCaps(on) { vopt.caps = on ? 'on' : 'off'; store.set('afz-vopts', vopt); capsUI(); refreshAll(); allPlayers().forEach(function (P) { P.nativeCaps(); }); }
  function allPlayers() { return players.concat(thP ? [thP] : []); }
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) { document.addEventListener(ev, function () { allPlayers().forEach(function (P) { P.nativeCaps(); }); }); });
  ccBtns.forEach(function (b) { b.onclick = function () { setCaps(vopt.caps !== 'on'); }; });
  // Speed buttons under each video. They show the video's speed, also after the browser's own menu or a new source changes it.
  function setRate(v, r) { v.defaultPlaybackRate = r; v.playbackRate = r; }
  [].forEach.call(document.querySelectorAll('.vid__rate'), function (r) {
    var v = $(r.dataset.for), bs = r.querySelectorAll('[data-rate]');
    r.onclick = function (e) { var b = e.target.closest('[data-rate]'); if (b) setRate(v, +b.dataset.rate); };
    v.addEventListener('ratechange', function () { [].forEach.call(bs, function (x) { x.setAttribute('aria-pressed', String(+x.dataset.rate === v.playbackRate)); }); });
  });

  /* ---------------- Playlist theatre: every lesson video, in course order ---------------- */
  var PL = MEDIA.playlist || [], thP = null, thI = -1, MCACHE = {}, plBuilt = false;
  // One video's length as m:ss; a section's or the course's total in words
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
  // A check in a playlist row's circle once its video or track is done
  var CK_IC = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.3 5.3 4.2 7.2 7.8 3.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function doneOf(kind, id) { var e = TR && TR.item(kind, id); return !!(e && e.done); }
  function doneCount(kind, items, key) { var n = 0; items.forEach(function (it) { if (it.has && doneOf(kind, it[key])) n++; }); return n; }
  function markRow(b, kind, id, word) {
    var d = doneOf(kind, id); if (b.classList.contains('is-done') === d) return;
    b.classList.toggle('is-done', d);
    b.querySelector('.ido-pl__ic').innerHTML = d ? CK_IC + '<span class="sr">' + word + ': </span>' : PL_IC;
  }
  // Sections fold; each shows its count, total time and how many are watched under its title. The list is drawn once,
  // then only the marks move. A section is labelled as on the landing page course map ("Section 7", the appendix by name);
  // build_page.py gives each item its section label (sn) and lesson number (n).
  function secCount(ws) { var n = ws.filter(function (w) { return w.sn !== 'Python appendix'; }).length; return n + (n === 1 ? ' section' : ' sections') + (n < ws.length ? ' and the appendix' : ''); }
  var plWeeks = [];
  function plSum(w) { var c = tally(w.items); return tallyLine(c) + (TR && c.r ? ' · ' + doneCount('videos', w.items, 'slug') + ' of ' + c.r + ' watched' : ''); }
  function plBuild() {
    var weeks = [], byW = {};
    PL.forEach(function (it, i) {
      it.i = i; var w = byW[it.week];
      if (!w) { w = byW[it.week] = { week: it.week, sn: it.sn, title: it.wtitle, items: [], lessons: [] }; weeks.push(w); }
      var l = w.lessons[w.lessons.length - 1];
      if (!l || l.lid !== it.lid) { l = { lid: it.lid, title: it.ltitle, items: [] }; w.lessons.push(l); }
      w.items.push(it); l.items.push(it);
    });
    $('thList').innerHTML = weeks.map(function (w) {
      return '<details class="ido-pl__week" data-week="' + w.week + '"><summary><span class="ido-pl__name"><small>' + esc(w.sn) + '</small>' + esc(w.title) + '</span>' +
        '<span class="ido-pl__sum">' + plSum(w) + '</span></summary>' +
        w.lessons.map(function (l) {
          var c = tally(l.items);
          return '<div class="ido-pl__lesson"><div class="ido-pl__lhead"><span>' + esc(l.title) + '</span>' + (c.r ? '<small>' + span(c.t) + '</small>' : '') + '</div>' +
            l.items.map(function (it) {
              return '<button class="ido-pl__item" data-i="' + it.i + '"' + (it.has ? '' : ' disabled title="Not made yet"') + '><i class="ido-pl__ic">' + PL_IC + '</i>' +
                '<span class="ido-pl__t">' + esc(it.title) + '</span><small class="ido-pl__len">' + (it.has ? (it.old ? '<span title="The text of the lesson is newer than this video">older</span> · ' : '') + (it.sec ? mss(it.sec) : '') : 'soon') + '</small></button>';
            }).join('') + '</div>';
        }).join('') + '</details>';
    }).join('');
    weeks.forEach(function (w) { w.el = $('thList').querySelector('[data-week="' + w.week + '"] .ido-pl__sum'); });
    plWeeks = weeks; plBuilt = true; plProgress();
  }
  function plProgress() {
    if (!plBuilt) return;
    if (TR) [].forEach.call($('thList').querySelectorAll('[data-i]'), function (b) { markRow(b, 'videos', PL[+b.dataset.i].slug, 'Watched'); });
    plWeeks.forEach(function (w) { var t = plSum(w); if (w.el.textContent !== t) w.el.textContent = t; });
    var all = tally(PL);
    $('thTotal').innerHTML = '<div><span class="ido-pl__label">All videos</span><small>' + tallyCount(all) + ' · ' + secCount(plWeeks) + '</small>' +
      (TR && all.r ? '<small class="ido-pl__seen">' + doneCount('videos', PL, 'slug') + ' of ' + all.r + ' watched</small>' : '') + '</div><b>' + span(all.t) + '</b>';
  }
  function plMark() {
    if (!plBuilt) plBuild();
    [].forEach.call($('thList').querySelectorAll('.is-now, .has-now'), function (x) { x.classList.remove('is-now', 'has-now'); x.removeAttribute('aria-current'); });
    var b = $('thList').querySelector('[data-i="' + thI + '"]'); if (!b) return;
    b.classList.add('is-now'); b.setAttribute('aria-current', 'true');
    var d = b.closest('details'); d.classList.add('has-now'); d.open = true;
    // scroll the list only, never the page under it
    var L = $('thList'), lr = L.getBoundingClientRect(), br = b.getBoundingClientRect(); L.scrollTop += br.top - lr.top - (lr.height - br.height) / 2;
  }
  function avail(from, dir) { for (var i = from; i >= 0 && i < PL.length; i += dir) if (PL[i].has) return i; return -1; }
  function thPlay(i, t0, autoplay) {
    if (i < 0) return; thI = i; var it = PL[i];
    $('thTitle').textContent = it.title; $('thSub').textContent = 'Lesson ' + it.n + ' · ' + it.ltitle;
    $('thPrev').disabled = $('fsPrev').disabled = avail(i - 1, -1) < 0; $('thNext').disabled = $('fsNext').disabled = avail(i + 1, 1) < 0;
    plMark(); fsUI(true);
    media(it).then(function (m) { thP.open({ slug: it.slug, base: it.base, cues: m.cues, sent: m.sent, vlen: m.vlen, styles: m.styles, score: !!m.score }, t0 || 0, autoplay); });
    store.set('afz-pl', { slug: it.slug, t: t0 || 0 });
  }
  // i, t0, autoplay: open at that video (a lesson card's full screen); none: where the learner left the playlist
  function thOpen(i, t0, autoplay) {
    if (!thP) {
      thP = Player($('thVid'));
      thP.v.addEventListener('ended', function () { var n = avail(thI + 1, 1); if (n >= 0) thPlay(n, 0, true); });
      var lastSave = 0;
      thP.v.addEventListener('timeupdate', function () { var now = Date.now(); if (now - lastSave > 3000 && thI >= 0) { lastSave = now; store.set('afz-pl', { slug: PL[thI].slug, t: thP.v.currentTime }); } });
      // full screen: a click or tap on the video shows the title bar; pausing keeps it; playing lets it hide
      thP.v.addEventListener('click', function () { fsUI(true); });
      thP.v.addEventListener('pause', function () { fsUI(true); });
      thP.v.addEventListener('play', function () { fsUI(false); });
      if (FS_OK) { thP.v.setAttribute('controlslist', 'nofullscreen'); thP.v.addEventListener('dblclick', function (e) { e.preventDefault(); fsToggle(); }); }
      nativeFs(thP.v, null);
    }
    $('theater').hidden = false; if (!VPAGE) document.body.style.overflow = 'hidden';
    if (i != null) return thPlay(i, t0, autoplay);
    var saved = store.get('afz-pl', null), k = -1;
    if (saved) PL.forEach(function (it, j) { if (it.slug === saved.slug && it.has) k = j; });
    if (thI >= 0) { plMark(); return; }
    if (k >= 0) thPlay(k, saved.t, false); else thPlay(avail(0, 1), 0, false);
  }
  // quiet: leaving a lesson card's full screen; the focus goes back to the card, not to the header button
  function thClose(quiet) {
    if (fsOn()) fsLeave();
    if (VPAGE) return;   // the playlist page has no closed state
    $('theater').hidden = true; document.body.style.overflow = ''; if (thP) thP.v.pause();
    if (quiet !== true) $('plBtn').focus();
  }
  // The header's playlist button goes to the playlist page; on that page it goes back to the top
  $('plBtn').onclick = function () { if (VPAGE) window.scrollTo({ top: 0, behavior: 'smooth' }); else location.href = '/videos/'; };
  // The header's diagram playlist button goes to that page in the same way
  if ($('dpBtn')) $('dpBtn').onclick = function () { if (DPAGE) window.scrollTo({ top: 0, behavior: 'smooth' }); else location.href = '/diagrams/'; };
  $('thClose').onclick = thClose;
  $('theater').addEventListener('click', function (e) {
    if (e.target === $('theater')) return thClose();
    var b = e.target.closest('[data-plall]'); if (b) [].forEach.call($('thList').querySelectorAll('details'), function (d) { d.open = b.dataset.plall === 'open'; });
  });
  $('thList').onclick = function (e) { var b = e.target.closest('[data-i]'); if (b && !b.disabled) thPlay(+b.dataset.i, 0, true); };
  $('thPrev').onclick = $('fsPrev').onclick = function () { thPlay(avail(thI - 1, -1), 0, true); };
  $('thNext').onclick = $('fsNext').onclick = function () { thPlay(avail(thI + 1, 1), 0, true); };
  if (!PL.some(function (it) { return it.has; })) $('plBtn').hidden = true;
  if (VPAGE) {   // the playlist moves into the middle column, open, as the page's content
    var th = $('theater'), mn = document.querySelector('main.main');
    th.removeAttribute('role'); th.removeAttribute('aria-modal'); th.removeAttribute('aria-label'); th.classList.add('is-page');
    var slot = $('vpSlot'); if (slot) slot.parentNode.replaceChild(th, slot); else mn.insertBefore(th, mn.firstChild); $('plBtn').setAttribute('aria-current', 'page'); thOpen();
  }

  /* ---------------- Concept videos: one story video for the main idea of a lesson (redo/CONCEPT-VIDEOS.md) ----------------
     A lesson with one has a block after the stage (build_page.py); /videos/ has a "Concept videos" section on top
     (videospage.py) that plays them in course order. Each shows a poster and a play button: the video and its caption
     track load only when the reader presses play. The voice and the score are in the MP4, so the browser's own player
     plays it; the CC choice of the page sets the caption track at the start. */
  var CV = MEDIA.concepts || [];
  var cvSrc = function (it, ext) { return it.base + 'video/' + it.slug + '.' + ext + vq(it.base); };
  function cvPlay(it, frame) {
    var v = document.createElement('video'); v.controls = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('poster', cvSrc(it, 'jpg'));
    var tr = document.createElement('track'); tr.kind = 'captions'; tr.srclang = 'en'; tr.label = 'English'; tr.src = cvSrc(it, 'vtt');
    if (vopt.caps === 'on') tr.default = true;
    v.appendChild(tr); v.src = cvSrc(it, 'mp4');
    v.addEventListener('play', function () { hush('video', v); });
    frame.innerHTML = ''; frame.appendChild(v);
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    return v;
  }
  function cvPoster(it) {
    return '<button class="cvid__poster" type="button" aria-label="Play the concept video of ' + esc(it.ltitle) + ', ' + mss(it.sec) + '"><img src="' + cvSrc(it, 'jpg') +
      '" alt="" width="1280" height="720" loading="lazy" decoding="async"><span class="cvid__play">' + PL_IC + '</span><span class="cvid__len">' + mss(it.sec) + '</span></button>';
  }
  [].forEach.call(document.querySelectorAll('.cvid__frame[data-cv]'), function (fr) {
    var it = CV.filter(function (c) { return c.slug === fr.dataset.cv; })[0]; if (!it) return;
    fr.addEventListener('click', function (e) { if (e.target.closest('.cvid__poster')) cvPlay(it, fr); });
  });
  if (VPAGE && CV.length && $('cvp')) {
    // Concept videos: a grid of thumbnails first. A click opens the player, with every concept video in the playlist beside it;
    // the grid button goes back. A video that ends starts the next one.
    var cvI = -1, cvFrame = $('cvpFrame');
    $('cvp').hidden = false;
    var cvImg = function (it) { return '<img src="' + cvSrc(it, 'jpg') + '" alt="" width="1280" height="720" loading="lazy" decoding="async">'; };
    $('cvpGrid').innerHTML = CV.map(function (it, i) {
      return '<button class="cvp__card" type="button" data-cvi="' + i + '" aria-label="Play ' + esc(it.ltitle) + ', ' + mss(it.sec) + '">' +
        '<span class="cvp__thumb">' + cvImg(it) + '<span class="cvid__len">' + mss(it.sec) + '</span></span>' +
        '<span class="cvp__meta"><b>' + esc(it.ltitle) + '</b><span>' + esc(it.claim) + '</span></span></button>';
    }).join('');
    $('cvpList').innerHTML = CV.map(function (it, i) {
      return '<li><button class="cvp__item" type="button" data-cvi="' + i + '"><span class="cvp__sthumb">' + cvImg(it) + '<span class="cvid__len">' + mss(it.sec) + '</span></span>' +
        '<span class="cvp__t"><b>' + esc(it.ltitle) + '</b><span>' + esc(it.claim) + '</span></span></button></li>';
    }).join('');
    $('cvpTotal').textContent = CV.length + ' video' + (CV.length === 1 ? '' : 's') + ' · ' + span(CV.reduce(function (a, it) { return a + it.sec; }, 0));
    var cvMark = function () { [].forEach.call($('cvpList').querySelectorAll('[data-cvi]'), function (b) { var on = +b.dataset.cvi === cvI; b.classList.toggle('is-now', on); if (on) { b.setAttribute('aria-current', 'true'); var ls = $('cvpList'), li = b.parentNode; if (li.offsetTop < ls.scrollTop || li.offsetTop + li.offsetHeight > ls.scrollTop + ls.clientHeight) ls.scrollTop = li.offsetTop - 8; } else b.removeAttribute('aria-current'); }); };
    var cvView = function (player) { $('cvpBox').hidden = !player; $('cvpGrid').hidden = player; $('cvp').classList.toggle('is-player', player); };
    var cvGo = function (i) {
      cvI = i; cvView(true); cvMark(); var it = CV[i];
      $('cvpNow').textContent = it.ltitle; $('cvpClaim').textContent = it.claim; $('cvpLesson').href = '/lessons/' + it.lid + '/';
      $('cvpPos').textContent = (i + 1) + ' of ' + CV.length;
      var v = cvPlay(it, cvFrame);
      v.addEventListener('ended', function () { if (cvI + 1 < CV.length) cvGo(cvI + 1); });
    };
    $('cvpGrid').onclick = function (e) { var b = e.target.closest('[data-cvi]'); if (b) { cvGo(+b.dataset.cvi); $('cvp').scrollIntoView({ block: 'start' }); } };
    $('cvpList').onclick = function (e) { var b = e.target.closest('[data-cvi]'); if (b) cvGo(+b.dataset.cvi); };
    $('cvpBack').onclick = function () { hush('video'); cvFrame.innerHTML = ''; cvI = -1; cvView(false); };
    // the switch in the header: lesson videos or concept videos, one list at a time. The choice is kept, and #concept opens
    // the concept list. A switch stops what plays in the list that goes away.
    var vsw = $('vpSwitch');
    var vkSet = function (k, quiet) {
      document.documentElement.dataset.vk = k;
      [].forEach.call(vsw.querySelectorAll('[data-vk]'), function (b) { b.setAttribute('aria-pressed', b.dataset.vk === k ? 'true' : 'false'); });
      if (!quiet) { hush('video'); try { localStorage.setItem('afz.vk', k); } catch (e) {}
        history.replaceState(null, '', location.pathname + location.search + (k === 'concept' ? '#concept' : '')); }
    };
    if (vsw) {
      vsw.hidden = false;
      var vk0 = location.hash === '#concept' ? 'concept' : null; if (!vk0) try { vk0 = localStorage.getItem('afz.vk'); } catch (e) {}
      vkSet(vk0 === 'concept' ? 'concept' : 'lesson', true);
      vsw.onclick = function (e) { var b = e.target.closest('[data-vk]'); if (b) vkSet(b.dataset.vk); };
    }
  }

  /* ---------------- Full screen: the playlist player's box, with a title bar and the playlist over the video ----------------
     The page asks for full screen on the box (#thBox), not on the <video>: only then can the title bar and the playlist
     panel lie over the video. The browser's own full-screen button is hidden where it can be (controlsList); this
     page's button, F and a double-click on the video take its place. A lesson card's full screen moves its video to this
     player at the same time and speed, and back to the card on leaving full screen, so the card and the playlist share
     one full-screen view. Where a page cannot ask for full screen on a box (iPhone), the video keeps the browser's own. */
  var thBox = $('thBox'), FS_OK = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled) && !!(thBox.requestFullscreen || thBox.webkitRequestFullscreen);
  var fsFrom = null, fsFail = null, fsLeft = 0, fsT = 0, KB = navigator.keyboard && navigator.keyboard.lock ? navigator.keyboard : null;
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function fsOn() { return !!fsEl() && fsEl() === thBox; }
  function fsErr() { var f = fsFail; fsFail = null; if (f) f(); }
  function fsAsk(el, onFail) {
    fsFail = onFail || null;
    try { var p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(fsErr); }
    catch (e) { fsErr(); }
  }
  function fsLeave() { var f = document.exitFullscreen || document.webkitExitFullscreen; if (f && fsEl()) { try { var p = f.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) {} } }
  function fsToggle() { if (fsOn()) fsLeave(); else fsAsk(thBox); }
  // A lesson card's full screen: the playlist player takes over at the same video, time and speed. native: the
  // browser's own full screen is on the card now; if this one is refused, undo the move so that one stays as it was.
  function cardFs(P, native) {
    var i = -1; PL.forEach(function (it, k) { if (it.base === '' && it.slug === P.item.slug && it.has) i = k; });
    if (i < 0) { if (!native) fsAsk(P.v); return; }   // not in the playlist: the video's own full screen
    var t = P.v.currentTime || 0, play = !P.v.paused && !P.v.ended, r = P.v.playbackRate || 1;
    P.v.pause(); fsFrom = P;
    thOpen(i, t, play); setRate(thP.v, r);
    fsAsk(thBox, function () { if (fsFrom !== P) return; fsFrom = null; if (native) { thClose(true); P.refresh(t, play); } });   // refused: the playlist stays open
  }
  // Leaving a full screen that began on a lesson card: back to the card at the new time, unless another video plays now
  function fsBack() {
    var P = fsFrom; fsFrom = null;
    if (!P || thI < 0 || PL[thI].base !== '' || PL[thI].slug !== P.item.slug) return;
    var t = thP.v.currentTime, play = !thP.v.paused && !thP.v.ended, r = thP.v.playbackRate;
    thClose(true); setRate(P.v, r); P.refresh(t, play);
    var b = P.box.querySelector('.vid__fs'); if (b) b.focus({ preventScroll: true });
  }
  // Safari has no controlsList, so its own full-screen button stays. When it is used, try this full screen; if the
  // browser refuses, its own full screen stays as it is.
  function nativeFs(v, P) {
    var go = function () { if (!FS_OK || fsFrom) return; if (P) cardFs(P, true); else fsAsk(thBox); };
    v.addEventListener('webkitbeginfullscreen', go);
    v.addEventListener('fullscreenchange', function () { if (fsEl() === v) go(); });
    v.addEventListener('webkitfullscreenchange', function () { if (fsEl() === v) go(); });
  }
  function fsChange() {
    if (fsOn()) {
      fsFail = null; thBox.classList.add('is-fs'); fsUI(true);
      if (window.matchMedia && matchMedia('(pointer: coarse)').matches && screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {});
    } else if (thBox.classList.contains('is-fs')) {
      thBox.classList.remove('is-fs', 'is-ui', 'is-idle'); fsPanel(false, true); clearTimeout(fsT); fsLeft = Date.now();
      try { screen.orientation.unlock(); } catch (e) {}
      fsBack();
    }
  }
  document.addEventListener('fullscreenchange', fsChange); document.addEventListener('webkitfullscreenchange', fsChange);
  document.addEventListener('fullscreenerror', fsErr); document.addEventListener('webkitfullscreenerror', fsErr);
  // The title bar shows when the pointer moves near the top, on a click or tap on the video, and while paused. After
  // 2.5 s with no pointer move while playing, it and the pointer hide; it stays while the playlist is open or the
  // pointer or the keyboard is on it.
  function fsUI(bar) {
    if (!fsOn()) return;
    thBox.classList.remove('is-idle'); if (bar) thBox.classList.add('is-ui');
    clearTimeout(fsT); fsT = setTimeout(fsIdle, 2500);
  }
  function fsIdle() {
    var head = thBox.querySelector('.theater__head');
    if (!fsOn() || !thP || thP.v.paused || thBox.classList.contains('is-pl') || head.matches(':hover') || head.querySelector(':focus-visible')) return;
    thBox.classList.remove('is-ui'); thBox.classList.add('is-idle');
  }
  thBox.addEventListener('mousemove', function (e) { if (fsOn()) fsUI(e.clientY < Math.max(96, window.innerHeight * 0.2)); });
  // The playlist panel over the right side. While it is open, Esc closes it first (a keyboard lock keeps that Esc from
  // the browser, where it can); the next Esc leaves full screen.
  function fsPanel(open, quiet) {
    thBox.classList.toggle('is-pl', open); $('fsPl').setAttribute('aria-expanded', String(open));
    if (KB) { try { if (open && fsOn()) KB.lock(['Escape']).catch(function () {}); else KB.unlock(); } catch (e) {} }
    if (open) { var b = $('thList').querySelector('.is-now'); if (b) { b.scrollIntoView({ block: 'center' }); b.focus({ preventScroll: true }); } }
    else if (!quiet && $('fsPl').offsetParent) $('fsPl').focus({ preventScroll: true });
    fsUI(true);
  }
  $('fsPl').onclick = function () { fsPanel(!thBox.classList.contains('is-pl')); };
  $('fsPlClose').onclick = function () { fsPanel(false); };
  $('fsExit').onclick = fsLeave;
  $('thFs').onclick = fsToggle;
  if (!FS_OK) $('thFs').hidden = true;
  // Lesson cards: this page's full-screen button and a double-click on the video
  var lastCard = null;
  players.forEach(function (P) {
    var b = P.box.querySelector('.vid__fs');
    P.v.addEventListener('play', function () { lastCard = P; });
    nativeFs(P.v, P);
    if (!FS_OK) { if (b) b.hidden = true; return; }
    P.v.setAttribute('controlslist', 'nofullscreen');
    if (b) b.onclick = function () { cardFs(P); };
    P.v.addEventListener('dblclick', function (e) { e.preventDefault(); cardFs(P); });
  });
  // The card that F means: the one with the focus, else the one playing, else the one played last
  function cardFor(t) {
    var box = t && t.closest && t.closest('.vidcard'), hit = null;
    players.forEach(function (P) { if (box ? box.contains(P.box) : !hit && !P.v.paused) hit = P; });
    return hit || (box ? null : lastCard);
  }
  var typing = function (e) { return e.target.closest && e.target.closest('input,textarea,select,[contenteditable],.stylepop'); };
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var open = !$('theater').hidden;
    if (e.key === 'Escape' && open) {
      if (fsOn()) { e.preventDefault(); if (thBox.classList.contains('is-pl')) fsPanel(false); else fsLeave(); return; }
      if (Date.now() - fsLeft > 600) thClose();   // an Esc that has just ended full screen does not also close the playlist
    } else if ((e.key === 'f' || e.key === 'F') && FS_OK && !typing(e)) {
      if (open) { e.preventDefault(); fsToggle(); }
      else if ($('apl').hidden) { var P = cardFor(e.target); if (P) { e.preventDefault(); cardFs(P); } }
    } else if ((e.key === 'c' || e.key === 'C') && ccBtns.length && !typing(e) && (open || ($('apl').hidden && cardFor(e.target)))) {
      e.preventDefault(); setCaps(vopt.caps !== 'on');
    }
  });

  /* ---------------- Audio playlist: every lesson's Listen track, in course order ----------------
     It plays on its own: closing the panel keeps the track going, and the header button shows it is playing.
     Any other player (Listen, a video, the guided tour) pauses it, and it pauses them. */
  var APL = MEDIA.aplaylist || [], apA = new Audio(), apI = -1, apL = null, apBuilt = false, ACACHE = {}, apRate = 1;
  apA.preload = 'metadata'; seenWatch(apA);   // progress: added first, so it sees the end of a track before the next one loads
  var AVNAME = { algieba: 'Male voice', despina: 'Female voice' };
  function apListen(it) {
    if (it.base === '' && MEDIA.listen) return Promise.resolve(MEDIA.listen);
    if (!ACACHE[it.lid]) ACACHE[it.lid] = fetch(it.base + 'audio/listen.json' + vq(it.base)).then(function (r) { return r.json(); });
    return ACACHE[it.lid];
  }
  function apVoice(L) { return L.voices[vopt.voice] ? vopt.voice : Object.keys(L.voices)[0]; }
  var apWeeks = [];
  function apSum(w) { var c = tally(w.items); return tallyLine(c, 'lesson') + (TR && c.r ? ' · ' + doneCount('audio', w.items, 'lid') + ' of ' + c.r + ' listened' : ''); }
  function apBuild() {
    var weeks = [], byW = {};
    APL.forEach(function (it, i) {
      it.i = i; var w = byW[it.week];
      if (!w) { w = byW[it.week] = { week: it.week, sn: it.sn, title: it.wtitle, items: [] }; weeks.push(w); }
      w.items.push(it);
    });
    $('aplList').innerHTML = weeks.map(function (w) {
      return '<details class="ido-pl__week" data-week="' + w.week + '"><summary><span class="ido-pl__name"><small>' + esc(w.sn) + '</small>' + esc(w.title) + '</span>' +
        '<span class="ido-pl__sum">' + apSum(w) + '</span></summary><div class="ido-pl__lesson">' +
        w.items.map(function (it) {
          return '<button class="ido-pl__item" data-ai="' + it.i + '"' + (it.has ? '' : ' disabled title="Not recorded yet"') + '><i class="ido-pl__ic">' + PL_IC + '</i>' +
            '<span class="ido-pl__t">' + esc(it.title) + '</span><small class="ido-pl__len">' + (it.has ? (it.sec ? mss(it.sec) : '') : 'soon') + '</small></button>';
        }).join('') + '</div></details>';
    }).join('');
    weeks.forEach(function (w) { w.el = $('aplList').querySelector('[data-week="' + w.week + '"] .ido-pl__sum'); });
    apWeeks = weeks; apBuilt = true; apProgress();
  }
  function apProgress() {
    if (!apBuilt) return;
    if (TR) [].forEach.call($('aplList').querySelectorAll('[data-ai]'), function (b) { markRow(b, 'audio', APL[+b.dataset.ai].lid, 'Listened'); });
    apWeeks.forEach(function (w) { var t = apSum(w); if (w.el.textContent !== t) w.el.textContent = t; });
    var all = tally(APL);
    $('aplTotal').innerHTML = '<div><span class="ido-pl__label">All audio lessons</span><small>' + tallyCount(all, 'lesson') + ' · ' + secCount(apWeeks) + '</small>' +
      (TR && all.r ? '<small class="ido-pl__seen">' + doneCount('audio', APL, 'lid') + ' of ' + all.r + ' listened</small>' : '') + '</div><b>' + span(all.t) + '</b>';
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
    $('aplWeek').textContent = it.sn === 'Python appendix' ? it.sn : it.sn + ' · ' + it.wtitle; $('aplTitle').textContent = it.title;
    $('aplPrev').disabled = apAvail(i - 1, -1) < 0; $('aplNext').disabled = apAvail(i + 1, 1) < 0;
    apMark();
    apListen(it).then(function (L) {
      if (apI !== i) return;
      apL = L; var v = apVoice(L), V = L.voices[v];
      $('aplSub').textContent = AVNAME[v] + ' · ' + mss(V.duration);
      $('aplCh').innerHTML = (V.chapters || []).map(function (c) { return '<button data-t="' + c.t + '"><span>' + esc(c.title) + '</span><small>' + mss(c.t) + '</small></button>'; }).join('');
      seen(apA, true); apA.afzKey = 'audio:' + it.lid;   // count what played of the old track before it goes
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
  if (!APL.some(function (it) { return it.has; })) $('aplBtn').hidden = true;
  apIcon();

  /* ---------------- Diagram playlist (/diagrams/): every lesson's diagram, in course order, played in place ----------------
     The stage moves into the playlist box. A row loads that lesson's stage file (web/diagrams/stage/LID.js, from
     diagramspage.py) and plays it with its voice and captions, as on the lesson page; after the last step the next
     lesson's diagram plays. A diagram whose tour has no voice plays silent with its captions. No sound starts before a
     click. The place (lesson and step) is kept in this browser (afz-dpl). */
  var DPL = MEDIA.dplaylist || [], dpI = -1, dpSeq = 0, dpBuilt = false, dpWeeks = [], dpLoads = {}, L0 = L, T0 = TOUR;
  function dpSave() { if (dpI >= 0 && DPL[dpI]) store.set('afz-dpl', { lid: DPL[dpI].lid, s: st.s }); }
  function dpLoad(it) {   // the first lesson's stage is in the page already; any other loads once, when it is opened
    if (it.lid === L0.id) return Promise.resolve({ stage: L0, tour: T0 });
    if (!dpLoads[it.lid]) dpLoads[it.lid] = new Promise(function (ok, no) {
      var sc = document.createElement('script'); sc.src = '/diagrams/stage/' + it.lid + '.js?v=' + it.h;
      sc.onload = function () { var d = (window.AFZ_DIAG || {})[it.lid]; if (d && d.stage) ok(d); else no(new Error('no stage')); };
      sc.onerror = function () { delete dpLoads[it.lid]; sc.remove(); no(new Error('load')); };
      document.head.appendChild(sc);
    });
    return dpLoads[it.lid];
  }
  function dpAvail(from, dir) { for (var i = from; i >= 0 && i < DPL.length; i += dir) if (DPL[i].has) return i; return -1; }
  function dpLen(it) { return it.has ? (it.voiced ? '' : '<span title="This diagram has captions and no voice yet">no voice</span> · ') + (it.sec ? mss(it.sec) : '') : 'soon'; }
  // "15 sections, Python appendix and Optional extras": the core sections are numbered, the appendix parts are named
  function dpSecs(ws) {
    var core = ws.filter(function (w) { return /^Section /.test(w.sn); }).length, rest = ws.filter(function (w) { return !/^Section /.test(w.sn); }).map(function (w) { return w.sn; });
    var parts = [core + (core === 1 ? ' section' : ' sections')].concat(rest);
    return parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0];
  }
  function dpBuild() {
    var weeks = [], byW = {};
    DPL.forEach(function (it, i) {
      it.i = i; var w = byW[it.week];
      if (!w) { w = byW[it.week] = { week: it.week, sn: it.sn, title: it.wtitle, items: [] }; weeks.push(w); }
      w.items.push(it);
    });
    $('dpList').innerHTML = weeks.map(function (w) {
      return '<details class="ido-pl__week" data-week="' + w.week + '"><summary><span class="ido-pl__name"><small>' + esc(w.sn) + '</small>' + esc(w.title) + '</span>' +
        '<span class="ido-pl__sum">' + tallyLine(tally(w.items), 'diagram') + '</span></summary><div class="ido-pl__lesson">' +
        w.items.map(function (it) {
          return '<button class="ido-pl__item" data-di="' + it.i + '"' + (it.has ? '' : ' disabled title="Not made yet"') + '><i class="ido-pl__ic">' + PL_IC + '</i>' +
            '<span class="ido-pl__t">' + esc(it.title) + '</span><small class="ido-pl__len">' + dpLen(it) + '</small></button>';
        }).join('') + '</div></details>';
    }).join('');
    var all = tally(DPL);
    $('dpTotal').innerHTML = '<div><span class="ido-pl__label">All diagrams</span><small>' + tallyCount(all, 'diagram') + ' · ' + dpSecs(weeks) + '</small></div><b>' + span(all.t) + '</b>';
    dpWeeks = weeks; dpBuilt = true;
  }
  function dpMark() {
    if (!dpBuilt) dpBuild();
    [].forEach.call($('dpList').querySelectorAll('.is-now, .has-now'), function (x) { x.classList.remove('is-now', 'has-now'); x.removeAttribute('aria-current'); });
    var b = $('dpList').querySelector('[data-di="' + dpI + '"]'); if (!b) return;
    b.classList.add('is-now'); b.setAttribute('aria-current', 'true');
    var d = b.closest('details'); d.classList.add('has-now'); d.open = true;
    var Ls = $('dpList'), lr = Ls.getBoundingClientRect(), br = b.getBoundingClientRect(); Ls.scrollTop += br.top - lr.top - (lr.height - br.height) / 2;   // the list only, never the page
  }
  // Open diagram i at step s0. play: a click asked for it (a row, Previous, Next) or the diagram before it ended
  function dpOpen(i, s0, play_) {
    if (i < 0) return; dpI = i; var it = DPL[i], my = ++dpSeq;
    $('dpTitle').textContent = it.title;
    $('dpSub').textContent = 'Lesson ' + it.n + ' · ' + (it.sn === 'Python appendix' ? it.sn : it.sn + ' · ' + it.wtitle) + (it.steps ? ' · ' + it.steps + ' steps' : '');
    $('dpOpen').href = it.base; $('dpOpen').setAttribute('aria-label', 'Open the lesson: ' + it.title);
    $('dpPrev').disabled = dpAvail(i - 1, -1) < 0; $('dpNext').disabled = dpAvail(i + 1, 1) < 0;
    dpMark(); pause();
    dpLoad(it).then(function (d) {
      if (my !== dpSeq) return;   // the learner opened another one meanwhile
      useStage(d.stage, d.tour, it.base);
      st.s = Math.max(0, Math.min(N - 1, s0 || 0));
      if (!play_) return show(st.s);
      st.started = true;
      if (!dpQuiet && !$('voice').hidden) setVoice(true); else { setStep(st.s); play(); }
    }, function () { if (my === dpSeq) $('dpSub').textContent = 'This diagram did not load. Check the connection, then open it again.'; });
  }
  function dpEnded() { var n = dpAvail(dpI + 1, 1); if (n >= 0) dpOpen(n, 0, true); }
  function dpInit() {
    var slot = $('dpStage'); if (!slot) return;
    slot.parentNode.replaceChild($('stage'), slot);
    if ($('dpBtn')) $('dpBtn').setAttribute('aria-current', 'page');
    $('dpList').onclick = function (e) { var b = e.target.closest('[data-di]'); if (b && !b.disabled) dpOpen(+b.dataset.di, 0, true); };
    $('dpPrev').onclick = function () { dpOpen(dpAvail(dpI - 1, -1), 0, true); };
    $('dpNext').onclick = function () { dpOpen(dpAvail(dpI + 1, 1), 0, true); };
    $('dpl').addEventListener('click', function (e) { var b = e.target.closest('[data-dpall]'); if (b) [].forEach.call($('dpList').querySelectorAll('details'), function (d) { d.open = b.dataset.dpall === 'open'; }); });
    var saved = store.get('afz-dpl', null), k = -1;
    if (saved) DPL.forEach(function (it, j) { if (it.lid === saved.lid && it.has) k = j; });
    if (k >= 0) dpOpen(k, saved.s, false); else dpOpen(dpAvail(0, 1), 0, false);
  }

  /* ---------------- Progress (track.js): this lesson done by hand; marks on the course contents and the video cards ---------------- */
  var CK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  var navLinks = [].slice.call(document.querySelectorAll('#nav a[data-lid]'));
  // The header chip hides where the header has no room for it (the brand would wrap or the buttons overflow); the line stays.
  function cpFit() {
    var c = $('cprog'), t = $('top'); if (!c || c.hidden) return;
    c.classList.remove('is-tight');
    var br = t.querySelector('.o-brand, .brand');   // the Origin top bar calls it o-brand; a missing one must not stop the page
    if (t.scrollWidth > t.clientWidth + 1 || (br && br.offsetHeight > 30)) c.classList.add('is-tight');
  }
  var cpT = 0;
  window.addEventListener('resize', function () { if (!cpT) cpT = requestAnimationFrame(function () { cpT = 0; cpFit(); }); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(cpFit);
  function progressUI() {
    var done = TR.lessonDone(META.id), n = 0;
    [].forEach.call(document.querySelectorAll('[data-done]'), function (b) {
      b.setAttribute('aria-pressed', String(done));
      b.querySelector('.donebtn__t').textContent = done ? 'Done' : 'Mark as done';
      b.title = done ? 'Done. Press again to mark it as not done.' : 'Mark this lesson as done';
    });
    navLinks.forEach(function (a) {
      var d = TR.lessonDone(a.dataset.lid), sr = a.querySelector('.nav__done'); n += d;
      a.classList.toggle('is-done', d);
      if (d && !sr) a.insertAdjacentHTML('beforeend', '<span class="sr nav__done">, done</span>'); else if (!d && sr) sr.remove();
    });
    if ($('navCount')) $('navCount').textContent = n + ' of ' + navLinks.length + ' lessons done';
    // the header line and chip (shell.html): the chip once a lesson is done
    if (window.afzCprog && navLinks.length) { window.afzCprog(n, navLinks.length, n > 0); cpFit(); }
    var c = TR.clear(META.id), say = $('clrA');
    [].forEach.call(document.querySelectorAll('[data-clear]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.clear === c)); });
    var msg = c === 'no' ? 'The home page now has this lesson in your list to read again. You can also <a href="' + esc($('askLink') ? $('askLink').href : '/#about') + '" rel="noopener">ask a question</a>.'
      : c === 'yes' ? 'Your answer stays in this browser.' : '';
    if (say && say.getAttribute('data-c') !== c) { say.setAttribute('data-c', c); say.innerHTML = msg; }
    players.forEach(function (P) { var t = P.box.closest('.vidcard').querySelector('.vidcard__done'); if (t) t.hidden = !doneOf('videos', P.item.slug); });
    plProgress(); apProgress();
  }
  if (TR) {
    [].forEach.call(document.querySelectorAll('[data-done]'), function (b) { b.onclick = function () { TR.setLesson(META.id, !TR.lessonDone(META.id)); }; });
    // "Is this lesson clear?": a second press takes the answer back
    if ($('clr') && !VPAGE && !DPAGE) $('clr').hidden = false;
    [].forEach.call(document.querySelectorAll('[data-clear]'), function (b) { b.onclick = function () { TR.setClear(META.id, TR.clear(META.id) === b.dataset.clear ? '' : b.dataset.clear); }; });
    TR.on(progressUI);   // also when another tab changes the marks
    if (!VPAGE && !DPAGE) whenShown(function () { TR.visit(META.id); });   // the landing page sends the learner back to the last lesson opened
    progressUI();
    // the line and the bar in the chip move smoothly from now on; the first draw had no motion
    requestAnimationFrame(function () { requestAnimationFrame(function () { $('top').classList.add('cp-ready'); }); });
  } else [].forEach.call(document.querySelectorAll('[data-done], .endcard'), function (b) { b.hidden = true; });

  /* ---------------- Start ---------------- */
  voptUI(); capsUI(); refreshAll(); icons();
  show(st.s);
  if (DPAGE) dpInit();
  // The home page's progress panel links here with ?open=videos or ?open=audio: open that playlist, then take the word
  // out of the address, so a reload or a copied link shows the lesson itself.
  try {
    var q = new URLSearchParams(location.search), op = q.get('open');
    if (op === 'videos' && !$('plBtn').hidden) return location.replace('/videos/'); else if (op === 'audio' && !$('aplBtn').hidden) apOpen();
    if (op) { q.delete('open'); history.replaceState(history.state, '', location.pathname + (String(q) ? '?' + q : '') + location.hash); }
  } catch (e) {}
  // the checks (headcheck, labelcheck, bounds) draw every step and beat at rest: shot(s, b) pauses and draws that moment
  var shot = function (s, b) { pause(); setStep(s); st.t = 0; draw(s, Math.max(0, Math.min(NB(s) - 1, b)), false); };
  window.AFZ ={ hush: hush, hushers: hushers, state: st, go: go, seen: seen, seenWatch: seenWatch, shot: shot, steps: function () { return N; }, beats: function (s) { return NB(s); } };
})();
