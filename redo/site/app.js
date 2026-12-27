/* The lesson stage with its guided tour, the video player of the site, the playlist of the lesson videos, full screen, the
   audio playlist, the diagram playlist, and the learner's progress (track.js). The Style menu itself is style.js. */
(function () {
  var D = window.IsoDiagram, L = window.LESSON_STAGE, META = window.LESSON_META, MEDIA = window.LESSON_MEDIA || {};
  // style.js first: it sets the fonts, colours and IsoDiagram.measure that the first drawing of the stage uses
  var STY = window.afzStyle ? window.afzStyle.init() : null, TR = window.afzTrack || null;
  // ?v=<version of that lesson's media>: a lesson voiced or rendered again gets new links, so no browser keeps old files
  var vq = function (base) { var v = (MEDIA.ver || {})[base || '']; return v ? '?v=' + v : ''; };
  var $ = function (id) { return document.getElementById(id); };
  // A page that the browser builds ahead (prerender, for Next and Previous) waits to be shown before it plays the tour
  // or counts as the last lesson opened.
  // The pages of the lesson videos (/concepts/, and /core/ with the ones to watch first; videospage.py) are a lesson page with
  // META.page 'videos': the player and its playlist fill the middle column.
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
  var VOICE = 'algieba';   // the one voice of the course
  function tourVoice() { var vs = (TOUR && TOUR.voices) || []; return vs.indexOf(VOICE) >= 0 ? VOICE : vs[0]; }
  function stopAnims() { stops.forEach(function (f) { f(); }); stops = []; }
  // A stage can have a second form for a phone (L.phone: its frame): higher than wide, so that the labels can be read there
  var narrow = window.matchMedia ? matchMedia('(max-width: 600px)') : { matches: false };
  function onPhone() { return !!L.phone && narrow.matches; }
  function frameBox() { return onPhone() ? L.phone : L.viewBox; }
  function draw(s, b, moving) {
    st.b = b;
    $('stNo').textContent = 'Step ' + (s + 1) + ' of ' + N;
    $('stName').textContent = L.steps[s].t;
    $('hud').innerHTML = (L.chips ? L.chips(s, b) : []).map(function (c) {   // a stage of the new form has no chips: its notes stand at the objects
      var changed = lastChips[c[0]] != null && lastChips[c[0]] !== c[1]; lastChips[c[0]] = c[1];
      return '<div class="ido-chip' + (changed ? ' is-changed' : '') + '" data-level="' + c[2] + '"><span class="ido-chip__label">' + c[0] + '</span><span class="ido-chip__value">' + c[1] + '</span></div>';
    }).join('');
    D.labelBase = L.labels || 1;   // a stage of the new form has larger labels, and says itself which size is its 100%
    var sc = L.scene(s, b, onPhone()); sc.viewBox = frameBox(); sc.grid = sc.grid !== false && L.grid !== false;   // a flat step (grid: false) draws no floor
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
    if (e.metaKey || e.ctrlKey || e.altKey || !$('apl').hidden) return;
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
  if (narrow.addEventListener) narrow.addEventListener('change', function () { if (L.phone) { stageSize(); redraw(); } });
  // Put another lesson's stage on the page (the diagram playlist): its scene, its tour and the folder of its voice files
  function stageSize() {
    var vb = frameBox(); $('canvas').style.aspectRatio = vb[2] + ' / ' + vb[3];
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

  /* ---------------- Style menu (style.js): theme, fonts, text size and colours. The diagram is drawn again after a change. ---------------- */
  if (STY) STY.on(redraw);

  // Captions: one choice for every video, set with the CC button of the player or the C key (afz-vopts)
  // Score: the background music of every video, set in the menu of the note button. The first choice is Soft marimba, AI 2 (owner, 2026-12-26); before that it was
  // 'film', and each choice of captions saved it too, so a saved 'film' counts only with sv: 2. score: 'film' (the music that is mixed into the film), 'off', or
  // the id of a track of /scores/scores.json ('on' is from the player before December 2026); level: 0 to 1, and 0.5 is as loud as in the film
  var SCORE1 = 'marimba-ai2', voptS = store.get('afz-vopts', null) || {}, vopt = { sv: 2, caps: voptS.caps === 'off' ? 'off' : 'on', score: voptS.score && voptS.score !== 'on' && (voptS.score !== 'film' || voptS.sv === 2) ? voptS.score : SCORE1, level: voptS.level >= 0 && voptS.level <= 1 ? +voptS.level : 0.5, last: voptS.last || '' };
  function setCaps(on) { vopt.caps = on ? 'on' : 'off'; store.set('afz-vopts', vopt); SK.forEach(function (K) { K.sync(); }); }

  /* ---------------- The background score (owner, 2026-12-25: switch it off, make it louder or quieter, choose another one) ----------------
     A film has its own score in its sound (Cinematic, Film). With this choice nothing special happens, and it plays on each phone and TV. With any other
     choice, also the first one, the player takes the same film with the voice alone (SLUG.voice.mp4, the worker weaves it from the film and a small file) and, if there
     is a score, plays the track beside it. The tracks are in /scores/ and their list is read when the page needs it, so a new track shows in every
     player with no new page and no new film (redo/pipeline/addscore.py). A track runs in a loop at its own speed, also when the voice is faster.
     On a TV only the film arrives: there it is the score that is mixed into the film (it.mix; since 2026-12-27 the first choice, Soft marimba AI 2), or none.
     So the track beside a film never goes to a TV by itself, and the film with its own score is there before the TV takes it (owner, 2026-12-27: on his
     Samsung TV came only the score, or only the voice, or nothing). An iPhone does not let a page set the volume of a sound, so there the
     level goes through Web Audio, and the audio session "playback" keeps it on when the silent switch of the phone is on (as the film itself). */
  var SC = { list: [{ id: 'film', name: 'Cinematic', src: '/scores/cinematic.mp3' }, { id: SCORE1, name: 'Soft marimba, AI 2', src: '/scores/marimba-ai2.mp3', from: 0.5, loop: 122.72746 }], a: null, gain: null, v: null, asked: false };
  SC.load = function () {   // an entry of the list: id, name, src; from and loop for a file made for a loop; group and label for the row in the menu
    if (SC.asked) return; SC.asked = true;
    fetch('/scores/scores.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (l) {
      if (!l || !l.length) return; SC.list = l; if (vopt.score !== 'off' && !l.some(function (x) { return x.id === vopt.score; })) vopt.score = 'film';   // a track that is gone
      SK.forEach(function (K) { if (K.scoreUI) K.scoreUI(); if (K.v._sc) SC.pick(K); });
    }).catch(function () { SC.asked = false; });
  };
  SC.track = function () { return SC.list.filter(function (x) { return x.id === vopt.score; })[0] || SC.list[0]; };
  // the score that is in the sound of the film itself, and its entry in the list
  SC.mix = function (it) { var id = it && it.mix || 'film'; return SC.list.filter(function (x) { return x.id === id; })[0] || SC.list[0]; };
  // which sound a video needs now: the film as it is, or the voice alone with a track (or with none). K.cast: it plays on a TV; K.soon: the reader chooses a TV now
  SC.quiet = function (K, it) { return !!(it && it.v) && (vopt.score === 'off' || !(K && (K.cast || K.soon)) && (vopt.score !== SC.mix(it).id || Math.abs(vopt.level - 0.5) > 0.02)); };
  SC.make = function () {
    if (SC.a) return SC.a; var a = SC.a = new Audio(); a.setAttribute('x-webkit-airplay', 'deny'); try { a.disableRemotePlayback = true; } catch (e) {} a.loop = true; a.preload = 'auto'; a.volume = 0.3;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (Math.abs(a.volume - 0.3) > 0.05 && AC) { try { SC.ctx = new AC(); SC.gain = SC.ctx.createGain(); SC.ctx.createMediaElementSource(a).connect(SC.gain); SC.gain.connect(SC.ctx.destination); if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { SC.ctx = SC.gain = null; } }
    a.addEventListener('loadedmetadata', function () { SC.place(); });
    // a track with a loop: it jumps back by exactly its length, and has some more music at both ends, so nobody hears the join. Another track starts again at its end
    a.addEventListener('timeupdate', function () { var x = SC.item(); if (x.loop && a.currentTime >= (x.from || 0) + x.loop) a.currentTime -= x.loop; }); return a;
  };
  SC.item = function () { var s = SC.a && SC.a.getAttribute('src'); return SC.list.filter(function (x) { return x.src === s; })[0] || {}; };
  SC.place = function () { var a = SC.a, v = SC.v, x = SC.item(); if (a && v && a.duration > 1) { var t = x.loop ? (x.from || 0) + v.currentTime % x.loop : v.currentTime % a.duration; if (Math.abs(a.currentTime - t) > 1) a.currentTime = t; } };
  SC.vol = function () {
    var v = SC.v, d = v && v.duration || 0, t = v ? v.currentTime : 0, f = Math.max(0, Math.min(1, t / 1.2 + 0.1, d ? (d - t) / 2.5 : 1));   // it comes in and goes out with the film
    var g = v && !v.muted ? Math.pow(vopt.level, 1.66) * f * (SC.gain ? 1 : v.volume) : 0; if (SC.gain) SC.gain.gain.value = g; else SC.a.volume = Math.max(0, Math.min(1, g));
  };
  SC.stop = function (v) { if (SC.a && (!v || SC.v === v)) SC.a.pause(); };
  // after each change of a video (play, pause, a jump, the end, the loudness): the track does the same
  SC.sync = function (v, jump) {
    var on = v._sc && !v.paused && !v.ended && !v.seeking && (v.readyState > 2 || jump === 'press'); if (!on) return SC.stop(v);
    var a = SC.make(); SC.v = v; if (a.getAttribute('src') !== v._sc) { a.setAttribute('src', v._sc); a.load(); }
    if (jump) SC.place(); SC.vol(); if (SC.ctx && SC.ctx.state !== 'running') SC.ctx.resume();
    if (a.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); }
  };
  SC.pick = function (K) { var v = K.v, x = SC.quiet(K, v._cv) && vopt.score !== 'off' ? SC.track() : null; v._sc = x ? x.src : ''; SC.sync(v, true); };
  // the reader changed the score: the same film goes on at the same place with its other sound. keep: do not go back to the mixed film for a small step of the slider
  SC.apply = function (K, keep) {
    var v = K.v, it = v._cv; if (!it) return; var q = SC.quiet(K, it), src = cvSrc(it, q || keep && v._quiet ? 'voice.mp4' : 'mp4');
    if (q || !(keep && v._quiet)) SC.pick(K); else { v._sc = SC.track().src; SC.sync(v, true); }
    if (v.getAttribute('src') === src) return;
    var t = v.currentTime, on = !v.paused && !v.ended, c;
    if (!v.readyState && !t) { v._quiet = q; v.setAttribute('src', src); return; }
    try { c = document.createElement('canvas'); c.width = 1280; c.height = 720; c.getContext('2d').drawImage(v, 0, 0, 1280, 720); if (t > 0.1) v.setAttribute('poster', c.toDataURL('image/jpeg', 0.85)); } catch (e) {}   // the picture stays while the sound changes
    seen(v, true); v._quiet = q; v._swap = true; v.setAttribute('src', src);
    v.addEventListener('loadedmetadata', function f() { v.removeEventListener('loadedmetadata', f); v._swap = false; if (t) v.currentTime = t; setRate(v, v.afzRate || 1); });
    if (on) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  };
  // the audio lessons play the sound of the film: with the score off, the voice alone
  function listenSrc(src, lid) { return vopt.score === 'off' && /\.mp4$/.test(src) && (MEDIA.concepts || []).some(function (c) { return c.lid === lid && c.v; }) ? src.replace(/\.mp4$/, '.voice.mp4') : src; }
  function setScore(id, level, keep) {
    if (id === 'off' && vopt.score !== 'off') vopt.last = vopt.score;   // on a TV, "on" brings this choice back for the time after the TV
    if (id) vopt.score = id; if (level != null) vopt.level = Math.abs(level - 0.5) < 0.03 ? 0.5 : level;
    store.set('afz-vopts', vopt); SK.forEach(function (K) { SC.apply(K, keep); K.scoreUI(); }); if (id && window.AFZ && AFZ.onScore) AFZ.onScore();
  }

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
  // "Not watched": the video starts again, so the parts that played do not mark it at once
  function seenForget(key) { var all = store.get('afz-seen', {}) || {}; delete all[key]; store.set('afz-seen', all); delete seenB[key]; }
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

  // Arrow keys while a video plays or its controls have the focus (owner): right goes 10 s forward, left 10 s back, also in full
  // screen. It runs first (capture), so the stage does not also step, and the browser's own 5 s step does not add to it.
  // With no video playing, the arrows step the stage as before.
  document.addEventListener('keydown', function (e) {
    if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    if (e.target.closest && e.target.closest('input,textarea,select,[contenteditable],.stylepop')) return;
    var K = skAt(e.target) || SK.filter(function (x) { return !x.v.paused && !x.v.ended; })[0];
    if (!K) return;
    e.preventDefault(); e.stopImmediatePropagation(); K.skip(e.key === 'ArrowRight' ? 10 : -10);
  }, true);
  // A video starts at 0.9x (owner), and one with its pace in the voice at 1x (cvNow below). A choice in the speed menu is kept.
  var VRATES = [0.85, 0.9, 1, 1.1, 1.2, 1.5], vrate = +store.get('afz-vrate', 0.9) || 0.9;
  if (VRATES.indexOf(vrate) < 0) vrate = 0.9;
  // The narration runs at about 200 words a minute (owner, 2026-12-26), and the page shows that as 1x. A film that was recorded at another pace has "fit"
  // (build_page.py): the player runs it faster or slower by that part, and the button shows the speed that the learner chose. fitOf(lid): the same for its sound alone.
  // On a TV (AirPlay, Cast) it asks only for the chosen speed: 0.95 can stop the playback there (owner, 2026-12-25: AirPlay to a Samsung TV failed).
  function setRate(v, r) { v.afzRate = r; v.defaultPlaybackRate = v.playbackRate = r * (!v.afzTV && v._cv && v._cv.fit || 1); }
  function fitOf(lid) { return ((MEDIA.concepts || []).filter(function (c) { return c.lid === lid; })[0] || {}).fit || 1; }

  /* ---------------- Small parts that the playlists share: lengths, counts, marks ---------------- */
  // One length as m:ss; a section's or the course's total in words
  var mss = function (t) { t = Math.round(t); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
  var span = function (t) { t = Math.round(t); var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), x = t % 60; return h ? h + ' h ' + m + ' min' : m ? m + ' min' + (x ? ' ' + x + ' s' : '') : x + ' s'; };
  // The triangle's centre of mass sits on the circle's centre, so it looks centred
  var PL_IC = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M3.65 2.2 8.45 5 3.65 7.8z" fill="currentColor"/></svg>';
  function tally(items) { var c = { n: items.length, r: 0, t: 0 }; items.forEach(function (it) { if (it.has) { c.r++; c.t += it.sec || 0; } }); return c; }
  function tallyCount(c, noun) { var n = c.n + ' ' + noun + (c.n === 1 ? '' : 's'); return c.r === c.n || !c.r ? n : c.r + ' of ' + n + ' ready'; }
  function tallyLine(c, noun) { return tallyCount(c, noun) + ' · ' + (c.r ? span(c.t) : 'coming soon'); }
  // A check in a playlist row's circle once its track is done, and in the ticks of the videos
  var CK_IC = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2.3 5.3 4.2 7.2 7.8 3.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function doneOf(kind, id) { var e = TR && TR.item(kind, id); return !!(e && e.done); }
  // "Mark as watched" (owner, 2026-12-23): the site marks a video at 90%, and the learner can mark it or take the mark back by hand.
  // watchBtn(b, slug): the button b under a player; slug() names the video that the player has now.
  var WB = [];
  function setWatched(slug, on) { if (!on) seenForget('videos:' + slug); TR.setItem('videos', slug, on); }
  function watchBtn(b, slug) { if (!b || !TR) return; WB.push([b, slug]); b.hidden = false; b.onclick = function () { setWatched(slug(), !doneOf('videos', slug())); }; watchUI(); }
  function watchUI() {
    WB.forEach(function (w) {
      var s = w[1](), d = !!s && doneOf('videos', s), t = d ? 'Watched' : 'Mark as watched';
      w[0].setAttribute('aria-pressed', String(d)); w[0].title = d ? 'Mark this video as not watched' : 'Mark this video as watched'; w[0].querySelector('.donebtn__t').textContent = t;
    });
  }
  if (TR) TR.on(watchUI);
  function doneCount(kind, items, key) { var n = 0; items.forEach(function (it) { if (it.has && doneOf(kind, it[key])) n++; }); return n; }
  function markRow(b, kind, id, word) {
    var d = doneOf(kind, id); if (b.classList.contains('is-done') === d) return;
    b.classList.toggle('is-done', d);
    b.querySelector('.ido-pl__ic').innerHTML = d ? CK_IC + '<span class="sr">' + word + ': </span>' : PL_IC;
  }
  // Sections fold; each shows its count, its total time and how much is done under its title. The list is drawn once, then only
  // the marks move. A section is labelled as on the landing page course map ("Section 7", the appendix by name);
  // build_page.py gives each item its section label (sn) and lesson number (n).
  function secCount(ws) { var n = ws.filter(function (w) { return w.sn !== 'Python appendix'; }).length; return n + (n === 1 ? ' section' : ' sections') + (n < ws.length ? ' and the appendix' : ''); }

  var FS_OK = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

  /* ---------------- The controls of every video, on a Mac and on a phone ----------------
     One set of controls for the video of a lesson, for its parts and for the playlist (owner, 2026-12-23: "as elegant as a youtube
     video including the controls"). They lie in the frame around the <video>, not in the browser's own player. So they look the
     same in every browser, and the frame takes them with it to full screen, also when the next video starts.
     - Mouse: a move shows them, a click on the picture plays or pauses, a double click is full screen.
     - Touch: a tap shows or hides them, a double tap on a side goes 10 s back or forward.
     - They hide 2.5 s (mouse) or 3 s (touch) after the last move while the video plays, and stay while it is paused.
     - In full screen the name of the video shows with them, at the top left.
     Skin(frame, o): o.go(-1|1) and o.can(-1|1) play the video before or after it; o.rate.set(r) keeps a chosen speed.
     - Full screen follows the way the phone is held, and only the video shows (owner, 2026-12-23).
     - A button plays the video on a TV (owner, 2026-12-24): AirPlay in Safari, Cast in Chrome and Edge (Remote Playback, no script
       from Google). It shows only when the browser finds a TV. The page looks for one from the first use of the player until the
       video leaves the screen, because the search needs battery. On the TV the video goes on, and these controls steer it.
     An iPhone gives full screen to a <video> only, with the controls of Apple. So there the frame grows over the whole window and
     keeps these controls and the name (.fv-on, fvOpen), also where a browser refuses full screen. */
  var SK = [], skLast = null, fv = null, IPHONE = /iPhone|iPod/.test(navigator.userAgent), APP = navigator.standalone === true || !!window.matchMedia && matchMedia('(display-mode: standalone)').matches, upright = window.matchMedia ? matchMedia('(orientation: portrait)') : { matches: false };
  var SIC = (function () {
    var s = function (d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var f = function (d) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + d + '</svg>'; };
    var next = '<path d="M5.500 6.100v11.800a.8.8 0 0 0 1.260.650l8.300-5.900a.8.8 0 0 0 0-1.300l-8.300-5.900a.8.8 0 0 0-1.260.650z"/><rect x="16.300" y="5.200" width="2.400" height="13.600" rx="1"/>';
    var horn = '<path d="M3.500 9.700v4.600a.9.9 0 0 0 .9.9h3l4.200 3.500a.7.7 0 0 0 1.150-.540V5.840a.7.7 0 0 0-1.150-.540L7.400 8.800h-3a.9.9 0 0 0-.9.9z" fill="currentColor" stroke="none"/>';
    return { note: s('<path d="M9 17.700V6.300l10-2v11.200"/><circle cx="6.500" cy="17.700" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>'), noteoff: s('<path d="M9 17.700V9.500M9 6.300l10-2v11.200M4 4l16 16"/><circle cx="6.500" cy="17.700" r="2.500"/>'),
      play: f('<path d="M7.500 5.300v13.400a.9.9 0 0 0 1.370.770l10.900-6.700a.9.9 0 0 0 0-1.540L8.870 4.530A.9.9 0 0 0 7.500 5.300z"/>'), pause: f('<rect x="6.200" y="5" width="4.200" height="14" rx="1.300"/><rect x="13.600" y="5" width="4.200" height="14" rx="1.300"/>'),
      again: s('<path d="M5 4.500V9.500h5"/><path d="M5.600 9.500a7.500 7.500 0 1 1-1.100 4"/>', 2.2), next: f(next), prev: f('<g transform="matrix(-1 0 0 1 24 0)">' + next + '</g>'),
      loud: s(horn + '<path d="M15.700 9.300a3.900 3.900 0 0 1 0 5.400M18.200 6.700a7.500 7.500 0 0 1 0 10.600"/>'), low: s(horn + '<path d="M15.700 9.300a3.900 3.900 0 0 1 0 5.400"/>'), mute: s(horn + '<path d="m16 9.700 4.600 4.600m0-4.600L16 14.300"/>'),
      airplay: s('<path d="M7.200 16.500H5.500A1.500 1.500 0 0 1 4 15V6.500A1.500 1.500 0 0 1 5.500 5h13A1.500 1.500 0 0 1 20 6.500V15a1.500 1.500 0 0 1-1.500 1.500h-1.700"/><path d="m12 14.300 4.200 5.200H7.800z" fill="currentColor"/>'),
      cast: s('<path d="M4 8.700V7a1.500 1.500 0 0 1 1.500-1.500h13A1.500 1.500 0 0 1 20 7v10a1.500 1.500 0 0 1-1.500 1.500H14"/><path d="M4 12a6.500 6.500 0 0 1 6.500 6.500M4 15.300a3.200 3.200 0 0 1 3.200 3.200"/>'),
      full: s('<path d="M4.500 9V4.500H9M15 4.500h4.500V9M19.500 15v4.500H15M9 19.500H4.500V15"/>', 2.2), small: s('<path d="M9 4.500V9H4.500M19.500 9H15V4.500M15 19.500V15h4.500M4.500 15H9v4.500"/>', 2.2),
      back: s('<path d="M4 5v5h5"/><path d="M4.600 10a8 8 0 1 1-.6 4"/>') + '<i>10</i>', fwd: s('<path d="M20 5v5h-5"/><path d="M19.400 10a8 8 0 1 0 .6 4"/>') + '<i>10</i>' };
  })();
  var clock = function (t) { t = Math.floor(t + 0.05); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
  function Skin(f, o) {
    var v = f.querySelector('video'), K = f._skin = { f: f, v: v }, L = document.createElement('div'), T = 0, drag = null, raf = 0, tapAt = 0, tapSide = 0;
    var touch = !!window.matchMedia && matchMedia('(hover: none)').matches, cap = document.createElement('div');
    var btn = function (k, name, inner, cls, key) { return '<button type="button" class="yp__b' + (cls ? ' ' + cls : '') + '" data-y="' + k + '" aria-label="' + name + '"' + (key ? ' title="' + name + ' (' + key + ')"' : '') + '>' + inner + '</button>'; };
    var prev = o.go ? btn('prev', 'Previous video', SIC.prev) : '', next = o.go ? btn('next', 'Next video', SIC.next) : '';
    L.className = 'yp__ui';
    var air = !!v.webkitShowPlaybackTargetPicker, castN = air ? 'AirPlay' : 'Cast';
    L.innerHTML = '<div class="yp__top"><b></b><i></i></div><span class="yp__tv" role="status"></span><span class="yp__wait" aria-hidden="true"></span><span class="yp__flash" aria-hidden="true"></span>' + btn('play', 'Play', SIC.play, 'yp__big') +
      '<div class="yp__mid">' + prev + btn('back', 'Back 10 seconds', SIC.back) + btn('play', 'Play', SIC.play, 'yp__mplay') + btn('fwd', 'Forward 10 seconds', SIC.fwd) + next + '</div>' +
      '<div class="yp__bot"><div class="yp__bar" role="slider" tabindex="0" aria-label="Place in the video" aria-valuemin="0"><span class="yp__line"><i class="yp__buf"></i><i class="yp__hov"></i><i class="yp__cur"></i></span><i class="yp__knob"></i><span class="yp__tip" aria-hidden="true"></span></div>' +
      '<div class="yp__row">' + prev + btn('play', 'Play', SIC.play, '', 'K') + next + '<span class="yp__vol">' + btn('mute', 'Mute', SIC.loud, '', 'M') + '<input type="range" min="0" max="1" step="0.05" aria-label="Volume"></span><span class="yp__time"></span><span class="yp__gap"></span>' +
      '<span class="yp__sp yp__score" hidden>' + btn('score', 'Background score', SIC.note, 'yp__note') + '<span class="yp__menu yp__menu--score" role="group" aria-label="Background score" hidden><span class="yp__sct">Background score</span><label class="yp__lev">' + SIC.low + '<input type="range" min="0.05" max="1" step="0.05" aria-label="Loudness of the score">' + SIC.loud + '</label><span class="yp__scl" role="radiogroup"></span></span></span>' +
      btn('cc', 'Captions', 'CC', 'yp__cc', 'C') + '<span class="yp__sp">' + btn('speed', 'Playback speed', '', 'yp__rate') + '<span class="yp__menu" role="menu" aria-label="Playback speed" hidden>' +
      VRATES.map(function (r) { return '<button type="button" role="menuitemradio" data-r="' + r + '">' + CK_IC + r + '\u00d7</button>'; }).join('') + '</span></span>' + btn('cast', castN + ': play on a TV', air ? SIC.airplay : SIC.cast, 'yp__cast') + btn('full', 'Full screen', SIC.full, '', 'F') + '</div></div>';
    var q = function (c) { return L.querySelector(c); }, each = function (c, fn) { [].forEach.call(L.querySelectorAll(c), fn); };
    var bar = q('.yp__bar'), menu = q('.yp__menu:not(.yp__menu--score)'), smenu = q('.yp__menu--score'), lev = q('.yp__lev input'), vol = q('.yp__vol input'), timeEl = q('.yp__time'), name = function (b, t) { b.setAttribute('aria-label', t); if (b.title) b.title = t + b.title.replace(/^[^(]*/, ' '); };
    cap.className = 'vid__cap'; f.appendChild(cap);
    v.controls = false; f.classList.add('yp', 'is-new'); f.classList.toggle('is-touch', touch); f.appendChild(L);

    // AirPlay or Cast: the button, the search for a TV (K.look) and the state (K.cast)
    var castB = q('.yp__cast'), tv = q('.yp__tv'), looks = false, watchId = null, tvT = 0; castB.hidden = true; castB.title = castN + ': play on a TV';
    var found = function (on) { castB.hidden = !(on || K.cast); }, onAir = function (e) { found(e.availability === 'available'); };
    var say = function (t, ms) { clearTimeout(tvT); tv.innerHTML = t ? (air ? SIC.airplay : SIC.cast) + esc(t) : ''; if (ms) tvT = setTimeout(function () { say(K.cast ? 'Plays on your TV' : ''); }, ms); };
    // the menu of the score: on or off, which one, how loud
    K.scoreUI = function () {
      var it = v._cv, off = vopt.score === 'off', now = off ? 'off' : SC.track().id, b = q('.yp__note'); q('.yp__score').hidden = !(it && it.v);
      b.innerHTML = off ? SIC.noteoff : SIC.note; b.setAttribute('aria-pressed', String(!off)); name(b, off ? 'Background score: off' : 'Background score');
      // a track with a group (Warm piano) and a label (Composed, AI 1) stands in the row of its group; the others stand alone
      var l = [{ id: 'off', name: 'Off' }].concat(K.cast ? [{ id: SC.mix(it).id, name: SC.mix(it).name }] : SC.list), seenG = {}, one = function (x) { return '<button type="button" role="radio" data-sc="' + esc(x.id) + '" aria-checked="' + (x.id === now || K.cast && !off && x.id !== 'off') + '"' + (x.group ? ' aria-label="' + esc(x.group + ', ' + x.label) + '"' : '') + '>' + CK_IC + esc(x.group ? x.label : x.name) + '</button>'; };
      var h = l.map(function (x) {
        if (!x.group) return one(x); if (seenG[x.group]) return ''; seenG[x.group] = 1;
        return '<span class="yp__scg"><b>' + esc(x.group) + '</b><span>' + l.filter(function (y) { return y.group === x.group; }).map(one).join('') + '</span></span>';
      }).join('');
      if (K.cast) h += '<span class="yp__sctv">A TV plays the film with this score. The other scores play on this device.</span>';
      if (K._sch !== h) { K._sch = h; q('.yp__scl').innerHTML = h; }   // not drawn again without a change: the list keeps its place and the focus
      q('.yp__lev').hidden = off || K.cast; lev.value = vopt.level; lev.style.setProperty('--p', vopt.level * 100 + '%'); lev.setAttribute('aria-valuetext', Math.round(vopt.level * 100) + ' percent' + (vopt.level === 0.5 ? ', as in the film' : ''));
    };
    lev.oninput = function () { vopt.level = +lev.value; lev.style.setProperty('--p', vopt.level * 100 + '%'); if (v._sc && SC.v === v) SC.vol(); K.show(); };   // the new loudness is heard at once
    lev.onchange = function () { setScore(null, +lev.value, true); };
    K.cast = false;
    K.look = function (on) {
      if (on === looks || !on && K.cast) return; looks = on;
      if (air) return v[on ? 'addEventListener' : 'removeEventListener']('webkitplaybacktargetavailabilitychanged', onAir);
      var R = v.remote; if (!R || !R.watchAvailability) return;
      if (!on) { if (watchId != null) R.cancelWatchAvailability(watchId).catch(function () {}); watchId = null; return; }
      // a browser that cannot look all the time says NotSupportedError: then the button stays, and a press looks for a TV
      R.watchAvailability(found).then(function (id) { watchId = id; if (!looks) { watchId = null; R.cancelWatchAvailability(id).catch(function () {}); } }, function (e) { found(e.name === 'NotSupportedError'); });
    };
    // the true speed is there before the TV takes the film: from the press on the button, and back if no TV was chosen
    var backT = 0, tvRate = function (on) { clearTimeout(backT); if (!!v.afzTV !== on) { v.afzTV = on; setRate(v, v.afzRate || 1); } };
    var casts = function (on) {
      K.soon = false; tvRate(on); if (on === K.cast) return; K.cast = on; f.classList.toggle('is-cast', on); castB.setAttribute('aria-pressed', String(on)); if (on) castB.hidden = false;
      var t = castN + (on ? ': change the TV or stop' : ': play on a TV'); castB.setAttribute('aria-label', t); castB.title = t;
      say(on ? 'Plays on your TV' : ''); capMode(); drawCap(); SC.apply(K); K.scoreUI(); K.show();
    };
    K.toTV = function () {
      tvRate(true); backT = setTimeout(function () { if (!K.cast) { K.soon = false; tvRate(false); SC.apply(K); } }, 30000);
      if (!K.cast) { K.soon = true; SC.apply(K); }   // first the film with its score inside, then the TV: a change of the film during the connection can stop it
      if (air) return v.webkitShowPlaybackTargetPicker();
      v.remote.prompt().catch(function (e) { if (e.name !== 'NotAllowedError' && e.name !== 'OperationError') say(e.name === 'NotFoundError' ? 'No TV found in your network' : 'This browser cannot play it on a TV', 4000); });   // NotAllowed: the reader closed the list
    };
    if (air) { v.setAttribute('x-webkit-airplay', 'allow'); v.addEventListener('webkitcurrentplaybacktargetiswirelesschanged', function () { casts(!!v.webkitCurrentPlaybackTargetIsWireless); }); }
    else if (v.remote && v.remote.addEventListener) {
      v.remote.addEventListener('connecting', function () { tvRate(true); say('Looks for your TV'); });
      v.remote.addEventListener('connect', function () { casts(true); });
      v.remote.addEventListener('disconnect', function () { casts(false); say(''); });
    }

    // where a pointer is on the picture or on the line, 0 to 1
    var along = function (e, el) { var r = el.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
    // K.part = { from, to } (seconds): the player shows and plays only this chapter, as if it were the whole video
    var len = function () { return K.part ? K.part.to - K.part.from : isFinite(v.duration) && v.duration || 0; }, lo = function () { return K.part ? K.part.from : 0; };
    K.isFull = function () { var e = fsEl(); return !!(fv && fv.K === K) || !!(e && e.contains(f)); };
    K.time = function () {
      var d = len(), t = drag != null ? drag * d : Math.max(0, Math.min(d || 1e9, (v.currentTime || 0) - lo())), b = v.buffered, e = 0, s = clock(t) + ' / ' + clock(d);
      for (var i = 0; i < b.length; i++) if (b.start(i) <= t + lo() + 0.5 && b.end(i) - lo() > e) e = b.end(i) - lo();
      bar.style.setProperty('--at', d ? Math.min(1, t / d) : 0); bar.style.setProperty('--buf', d ? Math.min(1, e / d) : 0);
      if (timeEl.textContent !== s) { timeEl.textContent = s; bar.setAttribute('aria-valuemax', String(Math.floor(d))); bar.setAttribute('aria-valuenow', String(Math.floor(t))); bar.setAttribute('aria-valuetext', clock(t) + ' of ' + clock(d)); }
    };
    var run = function () { raf = 0; K.time(); if (!v.paused && f.classList.contains('is-ui')) raf = requestAnimationFrame(run); };   // the line moves smoothly while it shows
    K.state = function () {
      var w = v.ended ? 'Play again' : v.paused ? 'Play' : 'Pause';
      each('[data-y="play"]', function (b) { if (b.getAttribute('aria-label') !== w) { name(b, w); b.innerHTML = v.ended ? SIC.again : v.paused ? SIC.play : SIC.pause; } });
      f.classList.toggle('is-end', v.ended);
    };
    K.show = function () { clearTimeout(T); K.look(true); f.classList.add('is-ui'); if (!raf) run(); T = setTimeout(K.hide, touch ? 3000 : 2500); };
    K.hide = function (now) {
      clearTimeout(T);
      if (now !== true) {
        if (v.paused || K.cast || drag != null) return;   // it stays; play and the end of the drag start the clock again
        if (!menu.hidden || !smenu.hidden || q(':focus-visible') || (!touch && q('.yp__row:hover, .yp__bar:hover'))) { T = setTimeout(K.hide, 1000); return; }
      }
      menu.hidden = smenu.hidden = true; f.classList.remove('is-ui');
    };
    var flash = function (inner, side) { var x = q('.yp__flash'); x.className = 'yp__flash'; void x.offsetWidth; x.innerHTML = inner; x.className = 'yp__flash is-on' + (side < 0 ? ' is-l' : side > 0 ? ' is-r' : ''); };
    K.toggle = function (quiet) {
      skLast = K;
      if (v.paused || v.ended) { if (v.ended || K.part && v.currentTime >= K.part.to - 0.2) v.currentTime = lo(); var p = v.play(); if (p && p.catch) p.catch(function () {}); SC.sync(v, 'press'); } else v.pause();
      if (!quiet && !f.classList.contains('is-new')) flash(v.paused ? SIC.pause : SIC.play);
    };
    K.skip = function (s) { v.currentTime = Math.max(lo(), Math.min(lo() + (len() || 1) - 0.25, v.currentTime + s)); flash(s < 0 ? SIC.back : SIC.fwd, s); K.show(); };
    K.mute = function () { v.muted = !v.muted; if (!v.muted && !v.volume) v.volume = 0.5; K.show(); };
    K.full = function () {
      if (fv && fv.K === K) return fvClose();
      if (K.isFull()) return fsLeave();
      if (v.webkitDisplayingFullscreen) return v.webkitExitFullscreen();
      if (!FS_OK) return fvOpen(K);
      fsAsk(f, function () { fvOpen(K); });
    };
    K.sync = function () {   // the state that other things change: full screen, the name, the videos beside it, the captions, the speed
      var full = K.isFull(), r = v.afzRate || v.defaultPlaybackRate || 1;
      f.classList.toggle('is-full', full); each('[data-y="full"]', function (b) { b.innerHTML = full ? SIC.small : SIC.full; name(b, full ? 'Leave full screen' : 'Full screen'); });
      q('.yp__top b').textContent = v.afzName || '';
      if (o.go) { each('[data-y="prev"]', function (b) { b.disabled = !o.can(-1); }); each('[data-y="next"]', function (b) { b.disabled = !o.can(1); }); }
      q('.yp__cc').setAttribute('aria-pressed', String(vopt.caps === 'on'));
      q('.yp__rate').textContent = r + '\u00d7'; each('[data-r]', function (b) { b.setAttribute('aria-checked', String(+b.dataset.r === r)); });
      capMode(); drawCap(); K.scoreUI();
    };
    // the captions are in a track, and the page draws them, so they can move up for the controls
    function drawCap() {
      var tr = v.querySelector('track'), t = tr && tr.track, c = vopt.caps === 'on' && t && t.activeCues && t.activeCues[0], s = c ? (c.getCueAsHTML ? c.getCueAsHTML().textContent : c.text) : '';
      if (K.said !== s) { K.said = s; cap.innerHTML = s ? '<span>' + esc(s) + '</span>' : ''; }
    }
    // hidden: the cues load and run, and the page draws them. In Apple's own full screen of a video (two fingers can open it) the page can draw nothing, so the phone shows them. With AirPlay the track shows too, for the TV; the page hides that copy (lesson.css) and keeps its own
    var capMode = function () { var tr = v.querySelector('track'); if (tr && tr.track) tr.track.mode = (v.webkitDisplayingFullscreen && !fsEl() || air && K.cast) && vopt.caps === 'on' ? 'showing' : 'hidden'; };
    K.track = function (tr) { capMode(); tr.track.addEventListener('cuechange', drawCap); };
    ['webkitbeginfullscreen', 'webkitendfullscreen'].forEach(function (ev) { v.addEventListener(ev, function () { capMode(); K.sync(); K.show(); }); });

    L.addEventListener('click', function (e) {
      var b = e.target.closest('[data-y]'), r = e.target.closest('[data-r]'), k = b && b.dataset.y; skLast = K;
      var sc = e.target.closest('[data-sc]'); if (e.target.closest('.yp__menu--score') && !sc) return K.show();
      if (sc) { setScore(K.cast && sc.dataset.sc !== 'off' ? vopt.last || sc.dataset.sc : sc.dataset.sc); return K.show(); }
      if (e.detail && b) b.blur();   // a press with a pointer leaves no focus, so Space plays and pauses again
      if (r) { menu.hidden = true; o.rate.set(+r.dataset.r); return K.show(); }
      if (k !== 'score' && !smenu.hidden) { smenu.hidden = true; if (!b) return K.show(); }
      if (k !== 'speed' && !menu.hidden) { menu.hidden = true; if (!b) return K.show(); }
      if (!b) {
        if (e.target.closest('.yp__bot')) return;
        if (!touch || f.classList.contains('is-new')) return K.toggle();
        var x = along(e, f), side = x < 0.36 ? -1 : x > 0.64 ? 1 : 0, now = Date.now(), twice = side && side === tapSide && now - tapAt < 350;
        tapAt = now; tapSide = side;
        if (twice) return K.skip(side * 10);
        return f.classList.contains('is-ui') ? K.hide(true) : K.show();
      }
      if (k === 'play') K.toggle(true);
      else if (k === 'back' || k === 'fwd') return K.skip(k === 'back' ? -10 : 10);
      else if (k === 'prev' || k === 'next') o.go(k === 'next' ? 1 : -1);
      else if (k === 'mute') K.mute();
      else if (k === 'cc') setCaps(vopt.caps !== 'on');
      else if (k === 'speed') { f.classList.toggle('is-low', f.clientHeight < 290); menu.hidden = !menu.hidden; }
      else if (k === 'score') { SC.load(); f.classList.toggle('is-low', f.clientHeight < 290); smenu.style.maxHeight = Math.max(100, f.clientHeight - 66) + 'px'; smenu.hidden = !smenu.hidden; var ck = !smenu.hidden && smenu.querySelector('.yp__scg [aria-checked="true"]'); if (ck) smenu.scrollTop = ck.closest('.yp__scg').offsetTop - 80; }
      else if (k === 'cast') K.toTV();
      else return K.full();
      K.show();
    });
    L.addEventListener('dblclick', function (e) { if (!touch && !e.target.closest('.yp__row, .yp__bar, button')) { e.preventDefault(); K.full(); } });
    f.addEventListener('pointerdown', function (e) { touch = e.pointerType !== 'mouse'; f.classList.toggle('is-touch', touch); }, true);
    f.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') K.show(); });
    f.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !v.paused) { clearTimeout(T); T = setTimeout(K.hide, 350); } });
    f.addEventListener('focusin', function () { if (q(':focus-visible')) K.show(); });
    // the line: a tip with the time follows the pointer; the video goes there when the pointer lets go
    var tip = function (x) { bar.style.setProperty('--tip', x); q('.yp__tip').textContent = clock(x * len()); };
    bar.addEventListener('pointerdown', function (e) { if (e.button) return; e.preventDefault(); drag = along(e, bar); bar.classList.add('is-drag'); try { bar.setPointerCapture(e.pointerId); } catch (x) {} tip(drag); K.time(); K.show(); });
    bar.addEventListener('pointerenter', function (e) { tip(along(e, bar)); });
    bar.addEventListener('pointermove', function (e) { var x = along(e, bar); tip(x); if (drag != null) { drag = x; K.time(); } });
    var drop = function (go) { if (drag == null) return; var x = drag; bar.classList.remove('is-drag'); if (go && len()) v.currentTime = lo() + Math.min(x * len(), len() - 0.25); drag = null; K.time(); K.show(); };
    bar.addEventListener('pointerup', function (e) { if (drag != null) drag = along(e, bar); drop(true); }); bar.addEventListener('pointercancel', function () { drop(false); });
    vol.oninput = function () { v.muted = false; v.volume = +vol.value; store.set('afz-vol', v.volume); K.show(); };
    vol.addEventListener('pointerup', function () { vol.blur(); });   // Space and the letter keys work again after the mouse
    var volUI = function () { var x = v.muted ? 0 : v.volume, b = q('[data-y="mute"]'); vol.value = x; vol.style.setProperty('--p', x * 100 + '%'); b.innerHTML = !x ? SIC.mute : x < 0.5 ? SIC.low : SIC.loud; name(b, x ? 'Mute' : 'Sound on'); };
    v.volume = Math.max(0, Math.min(1, +store.get('afz-vol', 1))); volUI(); v.addEventListener('volumechange', volUI);
    v.addEventListener('play', function () { skLast = K; f.classList.remove('is-new'); K.state(); K.show(); });
    v.addEventListener('pause', function () { K.state(); if (!v.ended) K.show(); });
    v.addEventListener('ended', function () { setTimeout(function () { if (v.ended) { K.state(); K.show(); } }, 120); });   // not when the next video starts at once
    v.addEventListener('emptied', function () { if (v.paused && !v._swap) f.classList.add('is-new'); drawCap(); });
    ['playing', 'seeked'].forEach(function (ev) { v.addEventListener(ev, function () { SC.sync(v, true); }); });
    ['pause', 'waiting', 'seeking', 'ended', 'emptied'].forEach(function (ev) { v.addEventListener(ev, function () { if (v._sc) SC.sync(v); }); });
    ['timeupdate', 'volumechange'].forEach(function (ev) { v.addEventListener(ev, function () { if (v._sc && SC.v === v) SC.vol(); }); });
    v.addEventListener('waiting', function () { f.classList.add('is-wait'); });
    ['playing', 'canplay', 'pause', 'emptied'].forEach(function (ev) { v.addEventListener(ev, function () { f.classList.remove('is-wait'); }); });
    ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked', 'progress'].forEach(function (ev) { v.addEventListener(ev, function () { if (!raf) K.time(); drawCap(); }); });
    v.addEventListener('timeupdate', function () { if (K.part && !v.paused && v.currentTime >= K.part.to) { v.pause(); v.currentTime = K.part.to; } });   // the end of the chapter
    v.addEventListener('ratechange', K.sync);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { if (!fv) K.seen = es[es.length - 1].isIntersecting; if (!fv && !K.seen) K.look(false); }, { threshold: 0.4 }).observe(f);
    SK.push(K); K.sync(); K.time(); return K;
  }
  // Full screen where a page box cannot have it: the frame over the whole window, the way the phone is held, with our controls and the name.
  // An iPhone always gets this one (owner, 2026-12-23): the full screen that Safari and Chrome give there to a <video> has the controls of Apple.
  // From the Home Screen (APP) there are no browser bars. In a tab they stay, so the page behind may scroll: a swipe makes the bar of the
  // browser small, and a black page makes it black. An ancestor with a transform or a containment would hold the frame back: they are free of it.
  function fvOpen(K, turned) {
    if (fv) return; fv = { K: K, turned: !!turned, y: window.scrollY, h: window.innerHeight, w: window.innerWidth };
    var bars = !APP && matchMedia('(pointer: coarse)').matches, n = +store.get('afz-swipe', 0) || 0, hint = bars && IPHONE && n < 3;
    for (var a = K.f.parentElement; a && a !== document.documentElement; a = a.parentElement) a.classList.add('fv-free');
    K.f.classList.add('fv-on'); document.documentElement.classList.add('fv-lock'); document.documentElement.classList.toggle('fv-bars', bars); fvEdge(true); K.sync();
    K.f.querySelector('.yp__top i').textContent = hint ? 'Swipe up for a smaller browser bar' : ''; if (hint) store.set('afz-swipe', n + 1);
    if (turned && !K.v.paused) K.hide(true); else K.show();
  }
  // the picture may use the edges of the screen, also beside the camera; the controls keep clear of them (safe-area in the style)
  function fvEdge(on) {
    var m = document.querySelector('meta[name="viewport"]'), t = document.getElementById('fvDark'); if (m) m.content = m.content.replace(/, viewport-fit=cover/, '') + (on ? ', viewport-fit=cover' : '');
    if (on && !t) { t = document.createElement('meta'); t.id = 'fvDark'; t.name = 'theme-color'; t.content = '#000000'; document.head.appendChild(t); } else if (!on && t) t.remove();
  }
  // the bar got smaller: the hint did its work
  window.addEventListener('resize', function () {
    if (!fv) return; var h = window.innerHeight, w = window.innerWidth;
    if (w === fv.w && h > fv.h + 20) { fv.K.f.querySelector('.yp__top i').textContent = ''; store.set('afz-swipe', 3); }
    if (w !== fv.w || h < fv.h) { fv.w = w; fv.h = h; }
  });
  function fvClose() {
    if (!fv) return; var f = fv.K.f, K = fv.K, y = fv.y; fv = null;
    f.classList.remove('fv-on'); document.documentElement.classList.remove('fv-lock', 'fv-bars'); fvEdge(false);
    [].forEach.call(document.querySelectorAll('.fv-free'), function (x) { x.classList.remove('fv-free'); });
    K.sync(); K.show(); window.scrollTo(0, y); var r = f.getBoundingClientRect(); if (r.top < 0 || r.bottom > window.innerHeight) f.scrollIntoView({ block: 'center' });
  }
  // A phone that turns to its side while a video plays opens the view over the window, and turning back closes it
  var onTurn = function () {
    if (upright.matches) { if (fv && fv.turned) fvClose(); return; }
    if (fv || fsEl() || SK.some(function (K) { return K.v.webkitDisplayingFullscreen; }) || Math.min(screen.width, screen.height) > 500 || !matchMedia('(pointer: coarse)').matches) return;
    SK.some(function (K) { if (!K.v.paused && !K.v.ended && K.seen !== false) { fvOpen(K, true); return true; } });
  };
  if (upright.addEventListener) upright.addEventListener('change', onTurn); else if (upright.addListener) upright.addListener(onTurn);
  // v.afzName is the name of the video that a player plays now: for the controls, the lock screen and the media controls of the phone
  function nameVideo(v, name) {
    var first = v.afzName === undefined; v.afzName = name; SK.forEach(function (K) { if (K.v === v) K.sync(); });
    if (first) v.addEventListener('play', function () { if (window.MediaMetadata && navigator.mediaSession) navigator.mediaSession.metadata = new MediaMetadata({ title: v.afzName, artist: 'AI Engineer from zero', artwork: v.poster ? [{ src: v.poster, sizes: '1280x720', type: 'image/jpeg' }] : [] }); });
  }

  // The header's video button goes to the core videos (owner, 2026-12-26: core is the default; the tab there leads to all lesson
  // videos). On that page it goes back to the top.
  $('plBtn').onclick = function () { if (VPAGE && META.core) window.scrollTo({ top: 0, behavior: 'smooth' }); else location.href = '/core/'; };
  if (VPAGE && META.core) $('plBtn').setAttribute('aria-current', 'page');
  // The header's diagram playlist button goes to that page in the same way
  if ($('dpBtn')) $('dpBtn').onclick = function () { if (DPAGE) window.scrollTo({ top: 0, behavior: 'smooth' }); else location.href = '/diagrams/'; };
  // On the playlist pages the book icon goes back to the last lesson the reader opened (the first lesson if none).
  // Its label drops the lesson number that the course list puts before the title.
  if ($('lsBtn') && TR && TR.last()) {
    var lastL = TR.last(), lastA = document.querySelector('.rail--nav a[data-lid="' + lastL.lid + '"]');
    if (lastA) { $('lsBtn').href = '/lessons/' + lastL.lid + '/'; $('lsBtn').title = 'Back to the lesson: ' + lastA.textContent.trim().replace(/^\d+\s*/, ''); $('lsBtn').setAttribute('aria-label', $('lsBtn').title); }
  }

  /* ---------------- Lesson videos: one for each lesson, with chapters (redo/CONCEPT-VIDEOS.md) ----------------
     The lesson has it after the stage (partsform.py, parts.js); the page /concepts/ (videospage.py) plays them all in course
     order. The voice and the score are in the MP4; SC (above) plays another score, or none. */
  var CV = MEDIA.concepts || [];
  if (!CV.length) $('plBtn').hidden = true;
  var cvSrc = function (it, ext) { return it.base + 'video/' + it.slug + '.' + ext + vq(it.base); };
  // Speed of a video: the kept choice (VRATES, vrate above). A video in the new style has its pace
  // in the voice ("own", from "pace" in its .json; owner, 2026-12-23), so it starts at 1x and has its own kept choice.
  var ownRate = +store.get('afz-vrate-own', 1) || 1; if (VRATES.indexOf(ownRate) < 0) ownRate = 1;
  function cvNow(it) { return it.own ? ownRate : vrate; }
  // One <video> for a frame, for every video that it plays: the next video of the playlist is a new source in the same element.
  // The browser leaves full screen when the element that fills the screen goes away, so never replace it (owner, 2026-12-23).
  // nav: go and can of the playlist (Skin). The controls come with the first video of the frame.
  function cvSet(it, frame, play, nav) {
    var v = frame.querySelector('video'), tr, q = SC.quiet(frame._skin, it), src = cvSrc(it, q ? 'voice.mp4' : 'mp4');
    if (!v) { frame.innerHTML = '<video controls preload="metadata" playsinline></video>'; v = frame.firstChild; }
    if (!v._cv) {
      v.addEventListener('loadedmetadata', function () { if (v.currentTime < 0.5) setRate(v, cvNow(v._cv)); });
      v.addEventListener('play', function () { hush('video', v); });
      if (TR) seenWatch(v);   // progress: 90% played marks it watched
      v._cv = it;
      Skin(frame, Object.assign({ rate: { set: function (r) { if (v._cv.own) { ownRate = r; store.set('afz-vrate-own', r); } else { vrate = r; store.set('afz-vrate', r); } setRate(v, r); frame._skin.sync(); } } }, nav));
    } else if (v._cv !== it) seen(v, true);   // count what played of the old source before it goes
    v._cv = it; v._quiet = q; v.afzKey = 'videos:' + it.slug; SC.pick(frame._skin); if (it.v && vopt.score !== 'off' && (vopt.score !== 'film' || it.mix)) SC.load();
    if (v.getAttribute('src') !== src) {
      tr = v.querySelector('track');
      if (!tr) { tr = document.createElement('track'); tr.kind = 'captions'; tr.srclang = 'en'; tr.label = 'English'; v.appendChild(tr); frame._skin.track(tr); }
      tr.setAttribute('src', cvSrc(it, 'vtt')); v.setAttribute('poster', cvSrc(it, 'jpg')); v.setAttribute('src', src);
    } else if (play && v.ended) v.currentTime = 0;
    setRate(v, cvNow(it)); nameVideo(v, it.ltitle); frame._skin.scoreUI();
    if (play) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    return v;
  }
  // the pages of the playlists keep the first lesson's own player hidden: it loads nothing there
  if (!VPAGE && !DPAGE) [].forEach.call(document.querySelectorAll('.cvid__frame[data-cv]'), function (fr) {
    var it = CV.filter(function (c) { return c.slug === fr.dataset.cv; })[0]; if (!it) return;
    cvSet(it, fr, false); watchBtn(document.querySelector('#concept [data-watch]'), function () { return it.slug; });
  });
  if (VPAGE && CV.length && $('cvp')) {
    // The page of the lesson videos (/concepts/, videospage.py): the player with the playlist beside it, in course order under
    // the section titles. It opens at /concepts/#LID, else at the video that was open last, else at the first one that is not
    // watched. A click in the list plays at once, and an ended video starts the next one, also in full screen (cvSet). The grid button shows all videos as pictures. "New" marks a video in the new style until every video has it.
    var cvI = -1, cvEnds = false, cvFrame = $('cvpFrame'), cvAllNew = CV.every(function (it) { return it.own; }), cvLastKey = META.core ? 'afz-core-last' : 'afz-cv-last';   // each page keeps its own place
    $('cvp').hidden = false;
    var cvImg = function (it) { return '<img src="' + cvSrc(it, 'jpg') + '" alt="" width="1280" height="720" loading="lazy" decoding="async">'; };
    var cvNew = function (it) { return it.own && !cvAllNew ? '<i class="cvp__new">New</i>' : ''; };
    var cvThumb = function (it, c) { return '<span class="' + c + '">' + cvImg(it) + '<span class="cvid__len">' + mss(it.sec) + '</span></span>'; };
    // the tick of a video: it shows the mark, and a press marks the video or takes the mark back
    var cvTick = function (i) { return TR ? '<button class="cvp__tick" type="button" data-cvt="' + i + '" aria-pressed="false">' + CK_IC + '</button>' : ''; };
    $('cvpGrid').innerHTML = CV.map(function (it, i) {
      return '<div class="cvp__cell"><button class="cvp__card" type="button" data-cvi="' + i + '" aria-label="Play ' + esc(it.ltitle) + ', ' + mss(it.sec) + '">' + cvThumb(it, 'cvp__thumb') +
        '<span class="cvp__meta"><b>' + esc(it.ltitle) + cvNew(it) + '</b><span>' + esc(it.claim) + '</span></span></button>' + cvTick(i) + '</div>';
    }).join('');
    $('cvpList').innerHTML = CV.map(function (it, i) {
      var h = !i || CV[i - 1].part[0] !== it.part[0] ? '<li class="cvp__sec">' + (it.part[0] === it.part[1] ? '' : '<small>' + esc(it.part[0]) + '</small>') + esc(it.part[1]) + '</li>' : '';
      return h + '<li class="cvp__cell"><button class="cvp__item" type="button" data-cvi="' + i + '">' + cvThumb(it, 'cvp__sthumb') +
        '<span class="cvp__t"><b>' + esc(it.ltitle) + cvNew(it) + '</b><span>' + esc(it.claim) + '</span></span></button>' + cvTick(i) + '</li>';
    }).join('');
    $('cvpTotal').textContent = span(CV.reduce(function (a, it) { return a + it.sec; }, 0));
    var cvSeen = function () {
      var n = 0; CV.forEach(function (it, i) {
        var d = doneOf('videos', it.slug); if (d) n++;
        [].forEach.call(document.querySelectorAll('[data-cvt="' + i + '"]'), function (x) { x.setAttribute('aria-pressed', String(d)); x.setAttribute('aria-label', 'Watched: ' + it.ltitle); x.title = d ? 'Watched. Press to take the mark back' : 'Mark as watched'; });
      });
      $('cvpSeen').textContent = CV.length + ' video' + (CV.length === 1 ? '' : 's') + ' · ' + n + ' watched';
    };
    var cvMark = function () {
      [].forEach.call($('cvpList').querySelectorAll('[data-cvi]'), function (b) {
        var on = +b.dataset.cvi === cvI; b.classList.toggle('is-now', on);
        if (!on) return b.removeAttribute('aria-current');
        b.setAttribute('aria-current', 'true');   // scroll the list only, never the page under it
        var L = $('cvpList'), lr = L.getBoundingClientRect(), br = b.getBoundingClientRect(); if (br.top < lr.top + 40 || br.bottom > lr.bottom) L.scrollTop += br.top - lr.top - (lr.height - br.height) / 2;
      });
    };
    var cvNav = { go: function (d) { cvGo(cvI + d, true); }, can: function (d) { return cvI + d >= 0 && cvI + d < CV.length; } };
    watchBtn($('cvpWatch'), function () { return cvI >= 0 ? CV[cvI].slug : ''; });
    var cvView = function (player) { $('cvpBox').hidden = !player; $('cvpGrid').hidden = player; };
    var cvGo = function (i, play) {
      cvI = i; var it = CV[i]; cvView(true); cvMark(); store.set(cvLastKey, it.slug);
      $('cvpNow').innerHTML = esc(it.ltitle) + cvNew(it); $('cvpClaim').textContent = it.claim; $('cvpLesson').href = '/lessons/' + it.lid + '/';
      $('cvpPos').textContent = (i + 1) + ' of ' + CV.length;
      if (!play) hush('video');
      var v = cvSet(it, cvFrame, play, cvNav); watchUI();
      if (!cvEnds) { cvEnds = true; v.addEventListener('ended', function () { cvSeen(); if (cvI + 1 < CV.length) cvGo(cvI + 1, true); }); }
    };
    $('cvpGrid').onclick = $('cvpList').onclick = function (e) { var b = e.target.closest('[data-cvt]'); if (b) { var ts = CV[+b.dataset.cvt].slug; return setWatched(ts, !doneOf('videos', ts)); } b = e.target.closest('[data-cvi]'); if (b) { cvGo(+b.dataset.cvi, true); if (innerWidth < 760 || !$('cvpList').contains(b)) window.scrollTo({ top: 0 }); } };
    $('cvpAll').onclick = function () { cvView(false); hush('video'); cvSeen(); var c = $('cvpGrid').querySelector('[data-cvi="' + cvI + '"]'); if (c) c.focus(); };
    var cvAt = function (f) { for (var i = 0; i < CV.length; i++) if (f(CV[i])) return i; return -1; };
    var cvHash = function () { return cvAt(function (it) { return '#' + it.lid === location.hash; }); }, cv0 = cvHash(), cvLast = store.get(cvLastKey, '');
    if (cv0 < 0) cv0 = cvAt(function (it) { return it.slug === cvLast && !doneOf('videos', it.slug); });
    if (cv0 < 0) cv0 = cvAt(function (it) { return !doneOf('videos', it.slug); });
    cvSeen(); cvGo(Math.max(0, cv0), false);
    window.addEventListener('hashchange', function () { var i = cvHash(); if (i >= 0) cvGo(i, false); });
    if (TR && TR.on) TR.on(cvSeen);
  }

  /* ---------------- Full screen: the frame of a video, with its controls (Skin) ----------------
     The page asks for full screen on the frame, not on the <video>: only then the controls of the page lie over the picture.
     Where a page cannot ask for full screen (iPhone), the view over the window above takes its place (fvOpen). */
  var fsFail = null;
  function fsEl() { return document.fullscreenElement || document.webkitFullscreenElement || null; }

  function fsErr() { var f = fsFail; fsFail = null; if (f) f(); }
  function fsAsk(el, onFail) {
    fsFail = onFail || null; if (onFail) setTimeout(function () { if (fsFail === onFail && !fsEl()) fsErr(); }, 900);   // a browser that says nothing has refused too
    try { var p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(fsErr); }
    catch (e) { fsErr(); }
  }
  function fsLeave() { var f = document.exitFullscreen || document.webkitExitFullscreen; if (f && fsEl()) { try { var p = f.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) {} } }
  function fsChange() { if (fsEl()) fsFail = null; SK.forEach(function (K) { K.sync(); if (K.isFull()) K.show(); }); }
  document.addEventListener('fullscreenchange', fsChange); document.addEventListener('webkitfullscreenchange', fsChange);
  document.addEventListener('fullscreenerror', fsErr); document.addEventListener('webkitfullscreenerror', fsErr);

  // The player that a key means: the one with the focus, else the one that plays, else the last one used if it is on the screen
  function skAt(t) { var f = t && t.closest && t.closest('.yp'); return f && f._skin || null; }
  function skFor(t) {
    var K = skAt(t); if (K) return K;
    if (!$('apl').hidden) return null;

    K = SK.filter(function (x) { return !x.v.paused && !x.v.ended; })[0] || skLast || (VPAGE ? SK[0] : null); if (!K) return null;
    var r = K.f.getBoundingClientRect(); return !K.v.paused || (r.bottom > 60 && r.top < window.innerHeight - 60) ? K : null;
  }
  var typing = function (e) { return e.target.closest && e.target.closest('input,textarea,select,[contenteditable],.stylepop'); };
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key, K;
    if (k === 'Escape') { if (fv) { e.preventDefault(); fvClose(); } return; }
    if (k.length > 1 || typing(e) || !(K = skFor(e.target))) return;
    k = k.toLowerCase();
    if (k === ' ' ? !e.target.closest('button, a, summary, [role="button"]') : k === 'k') K.toggle();
    else if (k === 'j' || k === 'l') K.skip(k === 'j' ? -10 : 10);
    else if (k === 'f') K.full();
    else if (k === 'c') { setCaps(vopt.caps !== 'on'); K.show(); }
    else if (k === 'm') K.mute();
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);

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
  function apVoice(L) { return L.voices[VOICE] ? VOICE : Object.keys(L.voices)[0]; }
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
      apA.src = it.base + listenSrc(V.src, it.lid) + vq(it.base); apA.afzFit = /\.mp4$/.test(V.src) ? fitOf(it.lid) : 1; apA.defaultPlaybackRate = apA.playbackRate = apRate * apA.afzFit;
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
    var b = e.target.closest('[data-rate]'); if (!b) return; apRate = +b.dataset.rate; apA.defaultPlaybackRate = apA.playbackRate = apRate * (apA.afzFit || 1);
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

  /* ---------------- Progress (track.js): this lesson done by hand; marks on the course contents ---------------- */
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
    apProgress();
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
  icons();
  show(st.s);
  if (DPAGE) dpInit();
  // The home page's progress panel links here with ?open=audio: open that playlist, then take the word out of the address, so a
  // reload or a copied link shows the lesson itself. An old link with ?open=videos goes on to the lesson videos.
  try {
    var q = new URLSearchParams(location.search), op = q.get('open');
    if (op === 'videos' && !$('plBtn').hidden) return location.replace('/core/'); else if (op === 'audio' && !$('aplBtn').hidden) apOpen();
    if (op) { q.delete('open'); history.replaceState(history.state, '', location.pathname + (String(q) ? '?' + q : '') + location.hash); }
  } catch (e) {}
  // the checks (headcheck, labelcheck, bounds) draw every step and beat at rest: shot(s, b) pauses and draws that moment
  var shot = function (s, b) { pause(); setStep(s); st.t = 0; draw(s, Math.max(0, Math.min(NB(s) - 1, b)), false); };
  window.AFZ ={ listenSrc: listenSrc, fitOf: fitOf, hush: hush, hushers: hushers, state: st, go: go, seen: seen, seenWatch: seenWatch, shot: shot, steps: function () { return N; }, beats: function (s) { return NB(s); } };
})();
