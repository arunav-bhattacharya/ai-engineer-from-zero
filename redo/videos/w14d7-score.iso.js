/* House 3D frames for "Score the mock like an interviewer" (w14d7-score).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question: you -V-> the interviewer, you -U-> your scores, the model answer -V-> your scores.
   Code review: the author -V-> the diff -U-> the reviewer. A gut score: you -V-> your scores -U-> the next mock.
   A driving test: you -V-> the examiner -U-> the test sheet. One answer: the answer -V-> you -U-> the scorecard.
   The shape and the guard: the scorecard -U-> you (or your check) -V-> the interviewer (or the mock log).
   Facts: the worked example of w14d7 scores a weak support-bot answer 1 on plain code, evals, security, cost and
   trade-offs, and 2 on breakdown and reliability; five of seven axes get a 1. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'A gut score', analogy: 'A driving test', predict: 'Make a guess', name: 'Name it', guard: 'Where it fails', moral: 'The moral' };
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
  function marksAt(lt, t0, marks, step) { return marks.map(function (m, i) { return lt > t0 + (step || .4) * i ? m : null; }); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-252, 28), boss: G.person(-140, -28), card: G.form(-140, 84), ans: G.docs(-28, 28) };
  var F = { mate: G.person(-280, 28), diff: G.form(-168, -28), you: G.person(-56, 28) };
  var B = { you: G.person(-252, 28), card: G.form(-140, -28), next: G.form(-28, 28) };
  var C = { you: G.person(-280, 28), exam: G.person(-168, -28), sheet: G.form(-56, 28) };
  var Pd = { ans: G.docs(-280, 28), you: G.person(-168, -28), card: G.form(-56, 28) };
  var N = { card: G.form(-252, -28), you: G.person(-140, 28), boss: G.person(-28, -28) };
  var E = { card: G.form(-252, -28), lens: G.lens(-140, 28), log: G.ledger(-28, -28) };
  var M = { you: G.person(-252, 28), card: G.form(-140, -28), ans: G.docs(-28, 28) };
  var FOUR = ['', '', '', ''];

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { yb: D.Connect(A.you, A.boss, { variant: 'solid' }), yc: D.Connect(A.you, A.card, { variant: on(1) ? 'solid' : 'dashed' }),
        ac: on(1) ? D.Connect(A.ans, A.card, { variant: 'solid' }) : null };
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: !on(1) }) +
        D.Person({ x: A.boss.x, y: A.boss.y, role: 'teacher', face: 'left', highlight: on(2) && !on(3) }) +
        D.Form({ x: A.card.x, y: A.card.y, rows: rows(FOUR, on(1) ? marksAt(lt, L[1] + .8, ['ok', 'ok', 'ok', 'ok']) : []), highlight: on(1) && !on(2) }) +
        fade(D.Docs({ x: A.ans.x, y: A.ans.y, highlight: on(1) && !on(2) }), inA(lt, L[1] - .2));
      var over = name(A.you, 'you') + name(A.boss, 'interviewer') + P({ x: A.card.x - 70, y: A.card.y + 66, text: 'your scores', tone: 'plain' }) +
        fade(name(A.ans, 'model answer'), inA(lt, L[1]));
      over += rail('A mock design round', 'ink', span(lt, .3, L[1]));
      over += fade(P({ x: A.card.x + 96, y: A.card.y + 66, text: '3 of 4 on every axis', tone: 'sand' }), inA(lt, L[1] + 2.2));
      over += chat(-20, -150, 'How do you test it? What does it cost?', 'person', span(lt, L[2] + .3, L[3] + .2), { max: 260 });
      over += fade(P({ x: 120, y: -60, text: 'gaps that your scores never showed', tone: 'danger' }), inA(lt, L[2] + 1.6));
      over += rail('How does an interviewer score the same round?', 'violet', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.yb.pts, lt, .4, L[1], 1.1, 'mine', false, .4) + (Lk.ac ? loop(Lk.ac.pts, lt, L[1] + .2, L[2], 1.1, 'back', false, .5) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { md: D.Connect(F.mate, F.diff, { variant: 'solid' }), dy: D.Connect(F.diff, F.you, { variant: 'solid' }) };
      var ents = D.Person({ x: F.mate.x, y: F.mate.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) || on(3) }) +
        D.Form({ x: F.diff.x, y: F.diff.y, highlight: on(2) && !on(3) }) +
        D.Person({ x: F.you.x, y: F.you.y, role: 'person', face: 'left', highlight: on(2) && !on(3) });
      var over = name(F.mate, on(3) ? 'the model answer' : 'the author', on(3) ? 'violet' : 'plain') + above(F.diff, 'the change', 'plain', 60) + name(F.you, 'the reviewer');
      over += rail('What you know: a code review', 'ink', inA(lt, .3));
      over += chat(-200, -150, 'It only renames a field.', 'person', span(lt, L[1] + .3, L[2] + .2), { max: 220 });
      over += fade(P({ x: F.you.x + 120, y: F.you.y - 40, text: 'looks right', tone: 'sand' }), span(lt, L[1] + 2, L[2] + .2));
      over += col([['diff first, alone', 'mint'], ['note: the null check is gone', 'mint']], 220, -90, lt, L[2] + .4, 1.6);
      over += col([['in a mock, the model answer plays the author', 'violet']], 160, 120, lt, L[3] + .3);
      var pk = loop(Lk.md.pts, lt, L[1] + .2, L[2], 1.1, 'mine', false, .5) + loop(Lk.dy.pts, lt, L[2] + .2, 99, 1.1, 'mine', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { yc: D.Connect(B.you, B.card, { variant: 'solid' }), cn: on(2) ? D.Connect(B.card, B.next, { variant: 'dashed' }) : null };
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'engineer', face: 'right', highlight: !on(1) || on(3) }) +
        D.Form({ x: B.card.x, y: B.card.y, title: 'gut', rows: rows(['design', 'coding', 'story'], []), highlight: on(1) && !on(2) }) +
        fade(D.Form({ x: B.next.x, y: B.next.y, title: 'gut', rows: rows(['design', 'coding', 'story'], []), highlight: on(2) && !on(3) }), inA(lt, L[2] - .2));
      var over = name(B.you, 'you') + above(B.card, 'scores', 'plain', 60) + fade(name(B.next, 'the next mock'), inA(lt, L[2]));
      over += rail('The obvious fix: score from your gut', 'sand', inA(lt, .3));
      over += col([['design 3', 'violet'], ['coding 3', 'violet'], ['story 4', 'violet']], 240, -110, lt, L[1] + .1, .5);
      over += fade(P({ x: B.next.x + 120, y: B.next.y + 20, text: 'the same threes again', tone: 'sand' }), inA(lt, L[2] + 1.2));
      over += rail('No notes, so nothing to practice', 'danger', inA(lt, L[3] + 2), 1);
      var pk = loop(Lk.yc.pts, lt, .5, L[2], 1, 'mine', false, .6) + (Lk.cn ? loop(Lk.cn.pts, lt, L[2] + .2, L[3], 1.1, 'mine', false, .6) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ye: D.Connect(C.you, C.exam, { variant: 'solid' }), es: D.Connect(C.exam, C.sheet, { variant: on(1) ? 'solid' : 'dashed' }) };
      var mk = on(2) ? marksAt(lt, L[2] + .3, ['ok', 'ok', 'bad', 'ok'], .5) : [];
      var ents = D.Person({ x: C.you.x, y: C.you.y, role: 'person', face: 'right', highlight: !on(1) || on(4) }) +
        D.Person({ x: C.exam.x, y: C.exam.y, role: 'teacher', face: 'right', highlight: on(1) && !on(2) }) +
        D.Form({ x: C.sheet.x, y: C.sheet.y, rows: rows(['mirrors', 'speed', 'signals', 'parking'], mk), highlight: on(2) && !on(4) });
      var over = name(C.you, 'the driver') + above(C.exam, 'the examiner', 'plain', 72) + name(C.sheet, 'the test sheet');
      over += rail('A driving test', 'ink', inA(lt, .3));
      over += fade(P({ x: C.sheet.x + 150, y: C.sheet.y + 10, text: 'signals: rolled through the stop sign', tone: 'danger' }), inA(lt, L[2] + 1.6));
      over += col([['the drive = your answer', 'violet'], ['the sheet = the rubric', 'violet'], ['the note = the evidence', 'violet'], ['written during the drive', 'violet']], 250, -120, lt, L[3] + .2, 1.2);
      over += rail('Where it breaks: a driving test happens once', 'danger', span(lt, L[4] + .3, L[4] + 3.6), 1);
      over += rail('A mock is practice: you take many', 'mint', inA(lt, L[4] + 3.8), 1);
      var pk = loop(Lk.ye.pts, lt, .5, 99, 1.1, 'req', false, .5) + loop(Lk.es.pts, lt, L[1] + .3, 99, 1.1, 'mine', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ay: D.Connect(Pd.ans, Pd.you, { variant: 'solid' }), yc: D.Connect(Pd.you, Pd.card, { variant: 'solid' }) };
      var ents = D.Docs({ x: Pd.ans.x, y: Pd.ans.y, highlight: on(1) && !on(2) }) +
        D.Person({ x: Pd.you.x, y: Pd.you.y, role: 'engineer', face: 'right', highlight: on(2) && !on(3) }) +
        D.Form({ x: Pd.card.x, y: Pd.card.y, rows: rows(FOUR, on(3) ? marksAt(lt, L[3] + .4, ['bad', 'bad', 'bad', 'bad'], .3) : []), highlight: on(3) });
      var over = name(Pd.ans, 'one short answer') + name(Pd.you, 'you') + name(Pd.card, 'the scorecard');
      over += rail('One answer, seven design axes', 'ink', inA(lt, .3));
      over += col([['vector store · Kubernetes · guardrails', 'plain'], ['no numbers · no eval plan', 'sand']], -232, 112, lt, L[1] + .3, 2.4);
      over += rail('Pause and guess: how many axes get a 1?', 'violet', span(lt, L[2] + .2, L[3]), 1);
      over += col([['breakdown · 2', 'sand'], ['plain code · 1', 'danger'], ['reliability · 2', 'sand'], ['evals · 1', 'danger'], ['security · 1', 'danger'],
        ['cost · 1', 'danger'], ['trade-offs · 1', 'danger']], 260, -136, lt, L[3] + .3, .35);
      over += col([['evidence: no numbers at all', 'mint'], ['practice: open with the numbers', 'mint']], 60, 150, lt, L[4] + .4, 2.2);
      var pk = loop(Lk.ay.pts, lt, .4, L[2], 1, 'mine', false, .4) + loop(Lk.yc.pts, lt, L[3] + .2, 99, 1, 'mine', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cy: D.Connect(N.card, N.you, { variant: 'solid' }), yb: D.Connect(N.you, N.boss, { variant: 'solid' }) };
      var ents = D.Form({ x: N.card.x, y: N.card.y, rows: rows(FOUR, ['ok', 'bad', 'ok', 'bad']), highlight: on(1) && !on(2) }) +
        D.Person({ x: N.you.x, y: N.you.y, role: 'engineer', face: 'right', highlight: on(2) }) +
        D.Person({ x: N.boss.x, y: N.boss.y, role: 'teacher', face: 'left', highlight: !on(1) });
      var over = above(N.card, 'scorecard', on(1) ? 'mint' : 'plain', 60) + name(N.you, 'you') + name(N.boss, 'interviewer');
      over += rail('Score with evidence', 'ink', inA(lt, .3));
      over += col([['a number from 1 to 4', 'violet'], ['one line that a stranger can check', 'violet']], 240, -110, lt, L[1] + .2, 1.6);
      over += col([['both before any model answer', 'mint']], 240, -42, lt, L[2] + .3);
      var pk = loop(Lk.cy.pts, lt, L[1] + .2, 99, 1.1, 'mine', false, .7) + loop(Lk.yb.pts, lt, .4, L[1], 1.1, 'req', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cl: D.Connect(E.card, E.lens, { variant: 'solid' }), lg: D.Connect(E.lens, E.log, { variant: on(2) ? 'solid' : 'dashed' }) };
      var ents = D.Form({ x: E.card.x, y: E.card.y, highlight: !on(1) }) +
        D.Lens({ x: E.lens.x, y: E.lens.y, highlight: on(1) && !on(2) || on(3) }) +
        D.Ledger({ x: E.log.x, y: E.log.y, rows: on(2) ? 4 + Math.min(4, Math.floor((lt - L[2]) / .6)) : 4, highlight: on(2) && !on(3) });
      var over = above(E.card, 'scorecard', 'plain', 60) + name(E.lens, 'your check') + name(E.log, 'mock log');
      over += rail('When does score with evidence go wrong?', 'violet', inA(lt, .3));
      over += col([['feeling: weak on evals', 'danger'], ['evidence: no offline metric named', 'mint']], 230, -110, lt, L[1] + .3, 2.4);
      over += col([['one mock: a noisy signal', 'danger'], ['many mocks: the axis that stays low', 'mint']], 230, -30, lt, L[2] + .3, 2.4);
      over += rail('A stranger cannot check it? Rewrite the line.', 'ink', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.cl.pts, lt, .5, 99, 1.1, 'mine', false, .7) + loop(Lk.lg.pts, lt, L[2] + .3, 99, 1, 'mine', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { yc: D.Connect(M.you, M.card, { variant: 'solid' }), ca: D.Connect(M.card, M.ans, { variant: on(1) ? 'solid' : 'dashed' }) };
      var ents = D.Person({ x: M.you.x, y: M.you.y, role: 'engineer', face: 'right', highlight: !on(1) }) +
        D.Form({ x: M.card.x, y: M.card.y, rows: rows(FOUR, ['ok', 'bad', 'ok', 'ok']), highlight: on(1) && !on(2) }) +
        D.Docs({ x: M.ans.x, y: M.ans.y, highlight: on(2) });
      var over = name(M.you, 'you') + above(M.card, 'the sheet first', 'mint', 60) + name(M.ans, 'the model answer last');
      over += rail('Score like the examiner', 'violet', inA(lt, .3));
      over += col([['a number', 'mint'], ['a line of evidence', 'mint'], ['only then the model answer', 'mint']], 230, -110, lt, L[1] + .1, .7);
      over += col([['Next: an AI interviewer, and how far to trust it', 'sand']], 200, 120, lt, L[2] + .3);
      var pk = loop(Lk.yc.pts, lt, .4, 99, 1, 'mine', false, .6) + loop(Lk.ca.pts, lt, L[1] + 1.6, 99, 1.1, 'back', false, .6);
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
