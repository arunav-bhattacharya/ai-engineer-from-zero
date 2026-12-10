/* House 3D frames for "A one-minute answer, with current facts" (w14d4-answer).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question: the interviewer -U-> you -V-> the stopwatch. An incident: the engineer -V-> a four-line update -U-> the
   team. The glossary: the glossary -V-> you -U-> the interviewer. The voicemail: you -V-> the mic -U-> a busy friend.
   The fact check: you -U-> the temperature gate (closed) -U-> the Claude API. The four moves: you -V-> the answer card
   -U-> the stopwatch. Facts: API version 2026-10-21 of Claude returns a 400 error for temperature; temperature 0 was never
   fully repeatable on hosted models (Thinking Machines). The four-move answer on semantic caching has 66 words. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'The glossary answer', analogy: 'A voicemail', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 230 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function card(o, lt, marks, hl) {  // the four-move answer card
    var rows = ['define', 'why', 'number', 'trade'].map(function (l, i) { return { label: l, mark: marks[i] || null }; });
    return D.Form({ x: o.x, y: o.y, rows: rows, highlight: hl });
  }

  // layouts (top-face centres on grid nodes)
  var A = { who: G.person(-252, -28), you: G.person(-140, 28), clock: G.stopwatch(-28, -28) };
  var F = { eng: G.person(-280, 56), upd: G.form(-168, 0), team: G.person(-56, 56), hist: G.ledger(84, -28) };
  var B = { gl: G.docs(-280, 56), you: G.person(-168, 0), who: G.person(-56, 56) };
  var C = { you: G.person(-280, 56), mic: G.mic(-168, 0), pal: G.person(-56, 56), clock: G.stopwatch(56, 0) };
  var Q = { you: G.person(-280, -28), gate: G.gate(-168, 28), api: G.model(-56, 84) };
  var N = { you: G.person(-280, 56), card: G.form(-168, 0), clock: G.stopwatch(-56, 56) };
  var E = { card: G.form(-280, 28), guide: G.docs(-168, 84), prod: G.server(-56, 28) };
  var M = { who: G.person(-252, -28), you: G.person(-140, 28), card: G.form(-28, -28) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wy: D.Connect(A.who, A.you, { variant: 'solid' }), yc: D.Connect(A.you, A.clock, { variant: 'solid' }) };
      var used = on(1) ? .25 + .75 * cl((lt - L[1]) / 4) : .1;
      var ents = D.Person({ x: A.who.x, y: A.who.y, role: 'teacher', face: 'right', highlight: !on(1) }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'student', face: 'left', highlight: on(1) && !on(2) }) +
        D.Stopwatch({ x: A.clock.x, y: A.clock.y, value: used, highlight: on(1) });
      var over = name(A.who, 'interviewer') + name(A.you, 'you') + name(A.clock, on(1) ? '3 minutes of talk' : 'the clock', on(1) ? 'danger' : 'plain');
      over += chat(-190, -120, 'What is semantic caching?', 'person', inA(lt, .3), { tail: 'bl', max: 200 });
      over += chat(30, 100, 'So, a semantic cache is a kind of cache, and caches are old, and in our last project, we…', 'person', span(lt, L[1] + .3), { tail: 'tl', max: 250 });
      over += rail('What went wrong?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.wy.pts, lt, .5, L[1], 1.1, 'req', false, .8) + loop(Lk.yc.pts, lt, L[1] + .4, 99, 1, 'mine', false, .2);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { eu: D.Connect(F.eng, F.upd, { variant: 'solid' }), ut: D.Connect(F.upd, F.team, { variant: 'solid' }) };
      var rows = ['broke', 'impact', 'number', 'next'].map(function (l, i) { return { label: l, mark: on(2) && lt > L[2] + .6 * i ? 'ok' : null }; });
      var ents = D.Person({ x: F.eng.x, y: F.eng.y, role: 'engineer', face: 'right', highlight: !on(2) }) +
        D.Form({ x: F.upd.x, y: F.upd.y, rows: rows, highlight: on(1) && !on(3) }) +
        D.Person({ x: F.team.x, y: F.team.y, role: 'person', face: 'left', highlight: on(3) }) +
        fade(D.Ledger({ x: F.hist.x, y: F.hist.y, rows: 8, dim: true }), inA(lt, L[3]));
      var over = name(F.eng, 'you, at work') + above(F.upd, 'incident update', 'plain', 60) + name(F.team, 'the team') +
        fade(name(F.hist, 'the full history: skip it', 'danger'), inA(lt, L[3] + .3));
      over += rail('What you know: an incident update', 'ink', inA(lt, .3));
      over += col([['what broke', 'violet'], ['who it hits', 'violet'], ['one number', 'violet'], ['the next step', 'violet']], 250, -64, lt, L[2] + .2, .6);
      var pk = loop(Lk.eu.pts, lt, L[1] + .3, 99, 1, 'mine', false, .6) + loop(Lk.ut.pts, lt, L[2] + .3, 99, 1, 'msg', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gy: D.Connect(B.gl, B.you, { variant: 'solid' }), yw: D.Connect(B.you, B.who, { variant: 'solid' }) };
      var ents = D.Docs({ x: B.gl.x, y: B.gl.y, highlight: !on(1) }) +
        D.Person({ x: B.you.x, y: B.you.y, role: 'student', face: 'right', highlight: !on(1) }) +
        D.Person({ x: B.who.x, y: B.who.y, role: 'teacher', face: 'left', highlight: on(1) });
      var over = name(B.gl, 'a glossary') + above(B.you, 'you', 'plain', 52) + name(B.who, 'interviewer');
      over += rail('The obvious answer: recite the definition', 'sand', inA(lt, .3));
      over += chat(-90, -110, '"Semantic caching is a technique that stores…"', 'person', inA(lt, .8), { tail: 'bl', max: 260 });
      over += col([['learns: you can read', 'danger']], 230, -30, lt, L[1] + .3);
      over += col([['how you build? the cost? when it fails?', 'danger']], 230, 4, lt, L[2] + .3);
      var pk = loop(Lk.gy.pts, lt, .4, 99, 1.1, 'req', false, .6) + loop(Lk.yw.pts, lt, 1.0, 99, 1.1, 'mine', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ym: D.Connect(C.you, C.mic, { variant: 'solid' }), mp: D.Connect(C.mic, C.pal, { variant: 'solid' }) };
      var used = on(1) ? .2 + .8 * cl((lt - L[1]) / 6) : .05;
      var ents = D.Person({ x: C.you.x, y: C.you.y, role: 'person', face: 'right', highlight: on(2) && !on(3) }) +
        D.Mic({ x: C.mic.x, y: C.mic.y, waves: on(2), highlight: on(2) && !on(3) }) +
        D.Person({ x: C.pal.x, y: C.pal.y, role: 'customer', face: 'left', highlight: !on(1) }) +
        fade(D.Stopwatch({ x: C.clock.x, y: C.clock.y, value: used, highlight: on(1) && !on(2) }), inA(lt, L[1]));
      var over = name(C.you, 'you') + above(C.mic, 'voicemail', 'plain', 52) + name(C.pal, 'a busy friend') +
        fade(name(C.clock, 'beep at 1 minute', 'sand'), inA(lt, L[1] + .3));
      over += rail('A voicemail to a busy friend', 'ink', inA(lt, .3));
      over += col([['what happened · why it matters', 'mint'], ['one detail · what to do', 'mint']], 250, -64, lt, L[2] + .3, 1.2);
      over += col([['the friend = the interviewer', 'violet'], ['the beep = the minute', 'violet'], ['the detail = your one number', 'violet']], 250, 20, lt, L[3] + .3, 1.3);
      over += rail('Where it breaks: they ask follow-up questions', 'danger', inA(lt, L[4] + .3), 1);
      var pk = loop(Lk.ym.pts, lt, L[2] + .2, 99, 1, 'mine', false, .4) + loop(Lk.mp.pts, lt, L[2] + .7, 99, 1, 'msg', false, .4);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { yg: D.Connect(Q.you, Q.gate, { variant: 'solid' }), ga: D.Connect(Q.gate, Q.api, { variant: on(2) ? 'cut' : 'solid' }) };
      var ents = D.Person({ x: Q.you.x, y: Q.you.y, role: 'student', face: 'right', highlight: on(1) && !on(2) }) +
        D.Gate({ x: Q.gate.x, y: Q.gate.y, state: on(2) ? 'closed' : 'open', highlight: on(2) && !on(3) }) +
        D.Model({ x: Q.api.x, y: Q.api.y, label: 'Claude', highlight: on(3) });
      var over = name(Q.you, 'you') + above(Q.gate, 'temperature', on(2) ? 'danger' : 'plain', 40) + name(Q.api, 'Claude API');
      over += rail('Make a guess: repeatable output?', 'ink', inA(lt, .3));
      over += rail('Pause and guess', 'sand', span(lt, .8, L[1]), 1);
      over += chat(-250, -130, 'Set temperature to 0.', 'person', inA(lt, L[1] + .3), { tail: 'bl', max: 200 });
      over += col([['400 error, at any value', 'danger'], ['0 was never fully repeatable', 'danger']], 230, -64, lt, L[2] + .3, 2.2);
      over += col([['structured outputs · validation · evals', 'mint']], 230, 10, lt, L[3] + .3);
      var pk = loop(Lk.yg.pts, lt, L[1] + .5, 99, 1, 'req', false, .6) + loop(Lk.ga.pts, lt, L[1] + 1.5, L[2], 1, 'req', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { yc: D.Connect(N.you, N.card, { variant: 'solid' }), cc: D.Connect(N.card, N.clock, { variant: 'solid' }) };
      var t1 = L[1], step = (L[2] - L[1]) / 4;
      var marks = [0, 1, 2, 3].map(function (i) { return lt > t1 + step * i + .3 ? 'ok' : null; });
      var ents = D.Person({ x: N.you.x, y: N.you.y, role: 'student', face: 'right' }) + card(N.card, lt, marks, on(1) && !on(2)) +
        D.Stopwatch({ x: N.clock.x, y: N.clock.y, value: on(2) ? .85 : .3, highlight: on(2) });
      var over = name(N.you, 'you') + above(N.card, 'the four moves', 'mint', 60) + name(N.clock, on(2) ? '66 words: under a minute' : 'one minute', on(2) ? 'mint' : 'plain');
      over += rail('The four moves', 'ink', inA(lt, .3));
      over += col([['1. define it', 'violet'], ['2. why it matters', 'violet'], ['3. one number', 'violet'], ['4. the trade-off', 'violet']], 230, -64, lt, t1 + .2, step);
      var pk = loop(Lk.yc.pts, lt, .5, 99, 1, 'mine', false, .5) + loop(Lk.cc.pts, lt, L[2] + .2, 99, 1, 'req', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = card(E.card, lt, [null, null, on(1) ? 'ok' : null, null], on(1) && !on(2)) +
        D.Docs({ x: E.guide.x, y: E.guide.y, highlight: on(2) && !on(3) }) +
        D.Server({ x: E.prod.x, y: E.prod.y, highlight: on(3) });
      var over = rail('Three limits come with it', 'ink', inA(lt, .3)) + above(E.card, 'one number', on(1) ? 'mint' : 'plain', 60) +
        name(E.guide, 'a prep guide: check the date', on(2) ? 'sand' : 'plain') + name(E.prod, 'the effect in production', on(3) ? 'mint' : 'plain');
      over += col([['1. one number, never five', 'sand'], ['2. check the date of each fact', 'sand'], ['3. unsure? give the effect', 'sand']], 250, -64, lt, L[1] + .2, 0);
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wy: D.Connect(M.who, M.you, { variant: 'solid' }), yc: D.Connect(M.you, M.card, { variant: 'solid' }) };
      var ents = D.Person({ x: M.who.x, y: M.who.y, role: 'teacher', face: 'right' }) +
        D.Person({ x: M.you.x, y: M.you.y, role: 'student', face: 'right', highlight: on(1) }) +
        card(M.card, lt, on(2) ? ['ok', 'ok', 'ok', 'ok'] : [], on(2));
      var over = name(M.who, 'interviewer') + name(M.you, 'you') + above(M.card, 'the four moves', on(2) ? 'mint' : 'plain', 60);
      over += rail('Why did the long answer fail?', 'violet', inA(lt, .3));
      over += rail('It had no shape', 'danger', span(lt, L[1] + .2, L[2] + .2), 1);
      over += rail('Define · why · one number · trade-off · stop', 'ink', inA(lt, L[2] + .3), 1);
      over += col([['Next: two internals answers, one minute each', 'sand']], 230, 72, lt, L[3] + .3);
      var pk = loop(Lk.wy.pts, lt, .5, 99, 1.1, 'req', false, 1) + loop(Lk.yc.pts, lt, L[2] + .3, 99, 1, 'mine', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
