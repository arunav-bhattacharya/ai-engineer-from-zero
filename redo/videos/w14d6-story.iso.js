/* House 3D frames for "Problem first: your two-minute story" (w14d6-story).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question: you -V-> the interviewer -U-> the notes. A design review: a teammate -V-> the design doc -U-> you.
   More detail: you -V-> the interviewer, and a clock past two minutes. A movie trailer: the hero -V-> what stands in the
   way -U-> the trailer -V-> the reviews. One number: the eval run -V-> the story card -U-> you, and a gauge for pass^3.
   The shape and the guard: the story card -U-> you (or your check) -V-> the interviewer (or you).
   Facts: the sample story card says pass^3 91% on 23 tasks x 3 trials; one task is about 4 points (1/23); the two
   failing tasks are max-payment and cutoff-9pm. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'More detail', analogy: 'A movie trailer', predict: 'Make a guess', name: 'Name it', guard: 'Where it fails', moral: 'The moral' };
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
  function rows(labels, marks) { return labels.map(function (l, i) { return { label: l, mark: marks[i] || null }; }); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-252, 28), boss: G.person(-140, -28), notes: G.form(-28, 28) };
  var F = { mate: G.person(-280, 28), doc: G.form(-168, -28), you: G.person(-56, 28) };
  var B = { you: G.person(-252, 28), boss: G.person(-140, -28), clock: G.stopwatch(-28, 28) };
  var C = { hero: G.person(-280, 28), wall: G.gate(-168, -28), screen: G.photo(-56, 28), rev: G.form(56, -28) };
  var Pd = { run: G.ledger(-280, 28), card: G.form(-168, -28), you: G.person(-56, 28), gauge: G.gauge(56, -28) };
  var N = { card: G.form(-252, -28), you: G.person(-140, 28), boss: G.person(-28, -28) };
  var E = { card: G.form(-252, -28), lens: G.lens(-140, 28), you: G.person(-28, -28) };
  var M = { card: G.form(-252, -28), you: G.person(-140, 28), boss: G.person(-28, -28) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { yb: D.Connect(A.you, A.boss, { variant: 'solid' }), bn: D.Connect(A.boss, A.notes, { variant: on(2) ? 'dashed' : 'solid' }) };
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        D.Person({ x: A.boss.x, y: A.boss.y, role: 'teacher', face: 'left', highlight: !on(1) || on(2) && !on(3) }) +
        D.Form({ x: A.notes.x, y: A.notes.y, highlight: on(2) && !on(3) });
      var over = name(A.you, 'you') + name(A.boss, 'interviewer') + name(A.notes, 'the notes');
      over += chat(-250, -150, 'Tell me about a project that you built.', 'person', span(lt, .3, L[1]), { tail: 'br', max: 240 });
      over += chat(-250, -150, 'I used Claude, pgvector, Temporal and Docker.', 'person', inA(lt, L[1] + .2), { tail: 'br', max: 250 });
      over += fade(P({ x: A.notes.x + 112, y: A.notes.y + 6, text: 'nothing written down', tone: 'sand' }), inA(lt, L[2] + .6));
      over += rail('What went wrong in that opening?', 'violet', inA(lt, L[3] + .2), 1);
      var pk = loop(Lk.yb.pts, lt, L[1] + .3, L[3], 1.1, 'mine', false, .4);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { md: D.Connect(F.mate, F.doc, { variant: 'solid' }), dy: D.Connect(F.doc, F.you, { variant: 'solid' }) };
      var ents = D.Person({ x: F.mate.x, y: F.mate.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        D.Form({ x: F.doc.x, y: F.doc.y, rows: rows(['Kafka', 'Redis', 'gRPC', 'Helm'], []), highlight: on(1) && !on(2) }) +
        D.Person({ x: F.you.x, y: F.you.y, role: 'person', face: 'left', highlight: on(2) });
      var over = name(F.mate, 'a teammate') + above(F.doc, 'design review', 'plain', 60) + name(F.you, 'you');
      over += rail('What you know: a design review', 'ink', inA(lt, .3));
      over += fade(P({ x: F.doc.x - 110, y: F.doc.y - 20, text: 'a list of frameworks', tone: 'sand' }), inA(lt, L[1] + .6));
      over += chat(110, -110, 'What problem do we solve, and for whom?', 'person', inA(lt, L[2] + .4), { tail: 'bl', max: 240 });
      over += col([['no problem yet: the list means nothing', 'violet']], 190, 60, lt, L[3] + .3);
      var pk = loop(Lk.md.pts, lt, L[1] + .2, 99, 1.1, 'mine', false, .6) + loop(Lk.dy.pts, lt, L[1] + .9, 99, 1.1, 'mine', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { yb: D.Connect(B.you, B.boss, { variant: 'solid', busy: on(1) && !on(3) }) };
      var used = .35 + .7 * cl((lt - L[1]) / (L[2] - L[1] + 1.5));
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'engineer', face: 'right', highlight: !on(2) }) +
        D.Person({ x: B.boss.x, y: B.boss.y, role: 'teacher', face: 'left', highlight: on(2) && !on(3) }) +
        D.Stopwatch({ x: B.clock.x, y: B.clock.y, value: Math.min(.999, used), highlight: on(2) });
      var over = name(B.you, 'you') + name(B.boss, 'interviewer') +
        name(B.clock, on(2) ? 'past 2 minutes' : 'the clock', on(2) ? 'danger' : 'plain');
      over += rail('The obvious fix: keep the list, add detail', 'sand', inA(lt, .3));
      over += col([['hybrid search', 'violet'], ['a reranker', 'violet'], ['guardrails', 'violet'], ['tracing', 'violet'], ['3 trials for each eval task', 'violet']], 240, -120, lt, L[1] + .2, .6);
      over += chat(-250, -130, 'But who has the problem?', 'person', inA(lt, L[2] + 1.4), { tail: 'br', max: 220 });
      over += rail('More tools, a longer story, no more clarity', 'danger', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.yb.pts, lt, L[1] + .2, L[3], .9, 'mine', false, .15);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { hw: D.Connect(C.hero, C.wall, { variant: on(1) ? 'solid' : 'dashed' }), ws: D.Connect(C.wall, C.screen, { variant: on(2) ? 'solid' : 'dashed' }),
        sr: D.Connect(C.screen, C.rev, { variant: on(2) ? 'solid' : 'dashed' }) };
      var mk = on(2) ? ['ok', 'ok', 'ok', lt > L[2] + 1.6 ? 'ok' : null].map(function (m, i) { return lt > L[2] + .4 * i + .4 ? m : null; }) : [];
      var ents = D.Person({ x: C.hero.x, y: C.hero.y, role: 'student', face: 'right', highlight: on(1) && !on(2) }) +
        D.Gate({ x: C.wall.x, y: C.wall.y, state: on(2) ? 'open' : 'closed', highlight: on(1) && !on(2) }) +
        D.Photo({ x: C.screen.x, y: C.screen.y, highlight: !on(1) || on(4) }) +
        D.Form({ x: C.rev.x, y: C.rev.y, rows: rows(['', '', '', ''], mk), highlight: on(2) && !on(3) });
      var over = name(C.hero, 'the hero') + above(C.wall, 'what stands in the way', on(1) ? 'mint' : 'plain', 56) +
        name(C.screen, 'the trailer') + above(C.rev, 'the reviews', 'plain', 60);
      over += rail('A movie trailer', 'ink', inA(lt, .3));
      over += fade(P({ x: -300, y: -124, text: 'the cameras: never shown', tone: 'sand' }), inA(lt, L[1] + .3));
      over += col([['conflict = your problem', 'violet'], ['hero = the user', 'violet'], ['cameras = your tools', 'violet'], ['reviews = your eval numbers', 'violet']], 250, -120, lt, L[3] + .2, 1.1);
      over += rail('Where it breaks: a trailer can exaggerate', 'danger', span(lt, L[4] + .3, L[4] + 3.4), 1);
      over += rail('Your numbers come straight from your files', 'mint', inA(lt, L[4] + 3.6), 1);
      var pk = loop(Lk.hw.pts, lt, L[1] + .3, 99, 1.1, 'req', false, .5) + loop(Lk.ws.pts, lt, L[2] + .2, 99, 1.1, 'req', false, .5) +
        loop(Lk.sr.pts, lt, L[2] + 1.1, 99, 1.1, 'back', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { rc: D.Connect(Pd.run, Pd.card, { variant: 'solid' }), cy: D.Connect(Pd.card, Pd.you, { variant: 'solid' }) };
      var g = on(3) ? .91 - .04 * cl((lt - L[3] - .3) / .8) : .91;
      var ents = D.Ledger({ x: Pd.run.x, y: Pd.run.y, rows: 8, highlight: !on(1) }) +
        D.Form({ x: Pd.card.x, y: Pd.card.y, rows: rows(['', '', '', ''], ['ok', 'ok', 'ok', 'ok']), highlight: on(1) && !on(2) }) +
        D.Person({ x: Pd.you.x, y: Pd.you.y, role: 'engineer', face: 'right', highlight: on(4) }) +
        D.Gauge({ x: Pd.gauge.x, y: Pd.gauge.y, value: g, highlight: on(1) && !on(4) });
      var over = name(Pd.run, 'newest eval run') + above(Pd.card, 'story card', 'plain', 60) + name(Pd.you, 'you') +
        name(Pd.gauge, on(3) ? 'pass^3: one task fails' : 'pass^3', on(3) ? 'sand' : 'plain');
      over += rail('One line of numbers', 'ink', inA(lt, .3));
      over += col([['pass^3 91% on 23 tasks', 'violet']], 250, -110, lt, L[1] + .3);
      over += rail('Pause and guess: how much does one task move it?', 'violet', span(lt, L[2] + .2, L[3]), 1);
      over += col([['one task = 1 of 23 = about 4 points', 'mint']], 250, -76, lt, L[3] + .4);
      over += col([['say: 23 tasks, 3 trials each', 'mint'], ['still failing: max-payment, cutoff-9pm', 'mint']], 250, -42, lt, L[4] + .4, 1.1);
      var pk = loop(Lk.rc.pts, lt, .4, L[2], 1, 'mine', false, .3) + loop(Lk.cy.pts, lt, L[1] + .3, L[2], 1, 'mine', false, .3) +
        loop(Lk.cy.pts, lt, L[4] + .2, 99, 1, 'mine', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cy: D.Connect(N.card, N.you, { variant: 'solid' }), yb: D.Connect(N.you, N.boss, { variant: 'solid' }) };
      var ents = D.Form({ x: N.card.x, y: N.card.y, rows: rows(['', '', '', ''], ['ok', 'ok', 'ok', 'ok']), highlight: on(2) }) +
        D.Person({ x: N.you.x, y: N.you.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        D.Person({ x: N.boss.x, y: N.boss.y, role: 'teacher', face: 'left', highlight: !on(1) });
      var over = above(N.card, 'story card', on(2) ? 'mint' : 'plain', 60) + name(N.you, 'you') + name(N.boss, 'interviewer');
      over += rail('Problem first', 'ink', inA(lt, .3));
      over += col([['1. the problem', 'violet'], ['2. the user', 'violet'], ['3. what you built', 'violet'], ['4. the key decision', 'violet'],
        ['5. what broke', 'violet'], ['6. the numbers', 'violet'], ['7. what comes next', 'violet']], 240, -120, lt, L[1] - .4, .7);
      over += rail('Every number: one command away', 'mint', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.yb.pts, lt, .4, 99, 1.1, 'req', false, .8) + loop(Lk.cy.pts, lt, L[2] + .2, 99, 1, 'mine', false, .8);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cl: D.Connect(E.card, E.lens, { variant: 'solid' }), ly: D.Connect(E.lens, E.you, { variant: 'solid' }) };
      var ents = D.Form({ x: E.card.x, y: E.card.y, highlight: !on(1) }) +
        D.Lens({ x: E.lens.x, y: E.lens.y, highlight: on(1) }) +
        D.Person({ x: E.you.x, y: E.you.y, role: 'engineer', face: 'left', highlight: on(3) });
      var over = above(E.card, 'your story', 'plain', 60) + name(E.lens, 'your check') + name(E.you, 'you');
      over += rail('When does problem first go wrong?', 'violet', inA(lt, .3));
      over += col([['vague: customers struggle with bills', 'danger'], ['clear: who asks what, and what they do today', 'mint']], 220, -120, lt, L[1] + .3, 2.2);
      over += col([['too much: we built it all', 'danger'], ['honest: I for your part, a small sample', 'mint']], 220, -40, lt, L[2] + .3, 2);
      over += rail('No file behind a sentence? Cut the sentence.', 'ink', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.cl.pts, lt, .5, 99, 1.1, 'mine', false, .7) + loop(Lk.ly.pts, lt, L[1] + .4, 99, 1, 'mine', false, .7);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cy: D.Connect(M.card, M.you, { variant: 'solid' }), yb: D.Connect(M.you, M.boss, { variant: 'solid' }) };
      var ents = D.Form({ x: M.card.x, y: M.card.y, rows: rows(['', '', '', ''], ['ok', 'ok', 'ok', 'ok']), highlight: on(1) && !on(2) }) +
        D.Person({ x: M.you.x, y: M.you.y, role: 'engineer', face: 'right', highlight: on(2) }) +
        D.Person({ x: M.boss.x, y: M.boss.y, role: 'teacher', face: 'left', highlight: !on(1) });
      var over = above(M.card, 'story card', 'plain', 60) + name(M.you, 'you') + name(M.boss, 'interviewer');
      over += rail('Open with the conflict, never with the cameras', 'violet', inA(lt, .3));
      over += col([['problem first', 'mint'], ['your own numbers', 'mint'], ['I for your part', 'mint']], 230, -110, lt, L[1] + .2, .6);
      over += rail('Two minutes · out loud · three times', 'ink', inA(lt, L[2] + .3), 1);
      over += col([['Next: the probes, one honest line each', 'sand']], 230, 72, lt, L[3] + .3);
      var pk = loop(Lk.cy.pts, lt, L[1] + .2, 99, 1, 'mine', false, .6) + loop(Lk.yb.pts, lt, .5, 99, 1.1, 'mine', false, .6);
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
