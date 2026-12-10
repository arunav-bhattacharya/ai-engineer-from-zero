/* House 3D frames for "What good training data looks like" (w11d9-good).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Numbers: the set of w11d3 has 192 rows, 6 labels with 32 rows each, about 24 wordings used 8 times each; ten runs of
   the script give 1,920 rows, 80 copies per wording. The learning-curve scores (71, 80, 86 percent) are made up, and the
   script says so. LIMA tuned a 65B model on 1,000 chosen examples (Zhou et al., May 2023). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'More rows?', analogy: 'A stack of practice sheets', predict: 'Make a guess', name: 'Name it', guard: 'Three points', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape, gap) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function burst(pts, lt, t0, t1, kind, n) {  // a quick run of packets: many rows at once
    n = n || 4; var out = ''; for (var i = 0; i < n; i++) out += loop(pts, lt, t0 + i * .16, t1, 1.0, kind, false, null, .9); return out;
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 170 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function even(n) { var b = []; for (var i = 0; i < 6; i++) b.push({ n: n }); return b; }

  // layouts (top-face centres on grid nodes)
  // A: the support lead -U-> a year of logs -V-> the label model; the learning curve stands apart (moral only)
  var AL = { lead: G.person(-280, -28), logs: G.docs(-168, 28), model: G.model(-56, -28), chart: G.odds(84, 42, 3, 3) };
  // F: the script -U-> the set of 192 rows -V-> six label trays
  var FL = { app: G.app(-336, -56), set: G.table(-168, 28, 6, 4), trays: G.trays(-28, -42) };
  // B: the script -U-> the big set -V-> the model <-U- a real customer
  var BL = { app: G.app(-308, -42), set: G.table(-168, 28, 8, 4), model: G.model(-28, -42), cust: G.person(84, 14) };
  // N: the stack -U-> the student <-V- the answer key; the student -V-> the exam
  var NL = { stack: G.docs(-308, -42), student: G.person(-168, 28), key: G.form(-280, 84), exam: G.form(-28, -42) };
  // P: the set -U-> the model <-V- the test set; the learning curve stands apart
  var PL = { set: G.table(-252, -28, 6, 4), model: G.model(-140, 28), test: G.table(-252, 84, 3, 4), chart: G.odds(28, 42, 3, 3) };
  // M: quality (a lens), coverage (trays), quantity (rows) in a zigzag
  var ML = { lens: G.lens(-252, 28), trays: G.trays(-140, -28), rows: G.table(-28, 28, 6, 4) };
  // R: two labelers -U-> and -V-> the scales; a flat curve stands apart
  var RL = { a: G.person(-280, -28), b: G.person(-280, 84), sc: G.scales(-168, 28), chart: G.odds(28, 42, 3, 3) };

  var CURVE = [{ label: '48', p: .71, t: '71%' }, { label: '96', p: .80, t: '80%' }, { label: '192', p: .86, t: '86%' }];
  var FLAT = [{ label: '192', p: .86, t: '86%' }, { label: '384', p: .87, t: '87%' }, { label: '768', p: .87, t: '87%' }];

  function lead(lt, o) {  // the lead, the logs and the model (scenes ask and moral)
    o = o || {};
    var Lk = { ll: D.Connect(AL.lead, AL.logs, { variant: 'solid' }), lm: D.Connect(AL.logs, AL.model, { variant: o.trained ? 'solid' : 'dashed' }) };
    var ents = D.Person({ x: AL.lead.x, y: AL.lead.y, role: 'person', face: 'right', highlight: o.hiL }) +
      D.Docs({ x: AL.logs.x, y: AL.logs.y, count: 5, highlight: o.hiD }) +
      D.Model({ x: AL.model.x, y: AL.model.y, highlight: o.hiM });
    var over = name(AL.lead, 'the support lead') + name(AL.logs, 'a year of chat logs', 'file') + name(AL.model, 'a label model');
    return { L: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = lead(lt, { hiL: lt < L[1], hiD: on(1) && lt < L[2] });
      var over = c.over + chat(-196, -96, 'How many rows do we need?', 'person', inA(lt, .6));
      over += col([['10,000 rows?', 'sand'], ['1,000,000 rows?', 'sand']], 230, -40, lt, L[1] + .2, 1.2);
      over += rail('What makes training data good, and when is it enough?', 'violet', inA(lt, L[2] + .3));
      over += rail('One test answers both', 'ink', inA(lt, L[3] + .4), 1);
      var pk = loop(c.L.ll.pts, lt, .4, 99, 1.3, 'mine', false, null, .9);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { as: D.Connect(FL.app, FL.set, { variant: 'solid' }), st: on(2) ? D.Connect(FL.set, FL.trays, { variant: 'solid' }) : null };
      var ents = D.App({ x: FL.app.x, y: FL.app.y, highlight: on(1) && lt < L[2] }) +
        D.Table({ x: FL.set.x, y: FL.set.y, rows: 6, cols: 4, highlight: on(1) && lt < L[2] }) +
        fade(D.Trays({ x: FL.trays.x, y: FL.trays.y, bins: even(3), highlight: on(2) && lt < L[3] }), inA(lt, L[2]));
      var over = rail('What you know: a clean set of 192 rows', 'ink', inA(lt, .3)) + P({ x: FL.app.x + 40, y: FL.app.y - 50, text: 'a script: fixed patterns', tone: 'plain' });
      over += fade(name(FL.set, '192 rows'), inA(lt, L[1] + .3));
      over += fade(name(FL.trays, '6 labels × 32 rows', null, 'mint'), inA(lt, L[2] + .3));
      over += col([['every label right', 'mint'], ['balanced classes', 'mint']], 230, -40, lt, L[2] + 1.6, 1.4);
      over += rail('So far so good', 'ink', inA(lt, L[3] + .2), 1);
      var pk = (on(1) ? burst(Lk.as.pts, lt, L[1] + .2, 99, 'mine', 3) : '') + (Lk.st ? loop(Lk.st.pts, lt, L[2] + .3, 99, 1.2, 'mine', false, null, .7) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { as: D.Connect(BL.app, BL.set, { variant: 'solid' }), sm: D.Connect(BL.set, BL.model, { variant: 'solid' }),
        cm: on(3) ? D.Connect(BL.cust, BL.model, { variant: 'solid' }) : null };
      var ents = D.App({ x: BL.app.x, y: BL.app.y, highlight: lt < L[1] }) +
        D.Table({ x: BL.set.x, y: BL.set.y, rows: 8, cols: 4, hl: on(1) && lt < L[3] ? [0, 3, 6] : null, highlight: on(1) && lt < L[3] }) +
        D.Model({ x: BL.model.x, y: BL.model.y, mat: on(3) ? 'orange' : undefined }) +
        fade(D.Person({ x: BL.cust.x, y: BL.cust.y, role: 'customer', face: 'left', hold: 'phone', highlight: on(3) && lt < L[4] }), inA(lt, L[3]));
      var over = rail('The obvious fix: more rows', 'sand', span(lt, .3, L[4])) + P({ x: BL.app.x, y: BL.app.y - 50, text: 'the same script, ten runs', tone: 'plain' });
      over += name(BL.set, 'almost 2,000 rows', null, 'plain');
      over += fade(P({ x: BL.set.x - 10, y: BL.set.y - 60, text: 'only about 24 wordings', tone: 'danger' }), inA(lt, L[1] + .4));
      over += col([['each wording: 80 copies', 'danger'], ['before: 8 copies', 'plain']], 250, -110, lt, L[2] + .4, 1.4);
      over += chat(164, -40, 'the app ate my payment again', 'person', inA(lt, L[3] + .3));
      over += chat(14, -100, 'label: card update', 'bot', inA(lt, L[3] + 3.2), { verdict: 'wrong' });
      over += rail('Copies teach nothing new', 'ink', inA(lt, L[4] + .2));
      var pk = burst(Lk.as.pts, lt, .4, L[3], 'mine', 4) + loop(Lk.sm.pts, lt, 1.2, L[3], 1.2, 'mine', false, null, .6) +
        (Lk.cm ? ride(Lk.cm.pts, lt, L[3] + 1.4, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ss: D.Connect(NL.stack, NL.student, { variant: 'solid' }), ks: on(3) ? D.Connect(NL.key, NL.student, { variant: 'solid' }) : null,
        se: on(2) ? D.Connect(NL.student, NL.exam, { variant: 'solid' }) : null };
      var keyRows = ['A', 'C', 'B', 'D'].map(function (w, i) { return { label: w, mark: on(3) ? (i === 1 || i === 3 ? 'bad' : 'ok') : undefined }; });
      var ents = D.Docs({ x: NL.stack.x, y: NL.stack.y, count: 6, highlight: lt < L[2] }) +
        D.Person({ x: NL.student.x, y: NL.student.y, role: 'student', face: 'right', highlight: on(2) && lt < L[4] }) +
        fade(D.Form({ x: NL.key.x, y: NL.key.y, title: 'key', rows: keyRows, highlight: on(3) && lt < L[4] }), inA(lt, L[3])) +
        fade(D.Form({ x: NL.exam.x, y: NL.exam.y, title: 'exam', highlight: on(2) && lt < L[3] }), inA(lt, L[2]));
      var over = rail('A student, a stack, an exam', 'ink', inA(lt, .3)) + P({ x: NL.stack.x, y: NL.stack.y - 40, text: 'about 1,000 practice sheets', tone: 'plain' }) + name(NL.student, 'the student');
      over += fade(P({ x: NL.stack.x + 20, y: NL.stack.y - 74, text: 'only 24 questions, 40 copies each', tone: 'danger' }), span(lt, L[1] + .3, L[4]));
      over += fade(name(NL.exam, 'new words: the student freezes', null, 'danger'), inA(lt, L[2] + 2));
      over += fade(name(NL.key, 'the answer key: 3 wrong', null, 'danger'), inA(lt, L[3] + .3));
      over += col([['sheet = a training row', 'plain'], ['answer key = the labels', 'violet']], 250, -64, lt, L[4] + .2, 1.6);
      over += col([['24 questions = coverage', 'violet'], ['stack height = quantity', 'violet'], ['exam = real traffic', 'plain']], 250, 4, lt, L[5] + .2, 1.6);
      over += rail('Where it breaks: a model cannot ask why', 'danger', inA(lt, L[6] + .3), 1);
      var pk = loop(Lk.ss.pts, lt, .4, 99, 1.3, 'mine', false, null, .7) + (Lk.se ? ride(Lk.se.pts, lt, L[2] + .4, 1.3, 'back') : '') +
        (Lk.ks ? loop(Lk.ks.pts, lt, L[3] + .4, 99, 1.3, 'poison', false, 'rect', .9) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { sm: D.Connect(PL.set, PL.model, { variant: 'solid' }), tm: on(1) ? D.Connect(PL.test, PL.model, { variant: 'solid' }) : null };
      var ents = D.Table({ x: PL.set.x, y: PL.set.y, rows: 6, cols: 4, hl: on(1) && lt < L[2] ? [0, 1] : null, highlight: on(1) && lt < L[2] }) +
        D.Model({ x: PL.model.x, y: PL.model.y }) +
        fade(D.Table({ x: PL.test.x, y: PL.test.y, rows: 3, cols: 4 }), inA(lt, L[1])) +
        (on(3) ? D.Odds({ x: PL.chart.x, y: PL.chart.y, gap: 3, max: 90, bars: CURVE, pct: true, pick: 2, highlight: lt < L[4] }) : '');
      var over = rail('When do more rows help?', 'ink', inA(lt, .3));
      over += fade(P({ x: PL.set.x, y: PL.set.y - 52, text: 'three runs: 25%, 50%, 100%', tone: 'plain' }), inA(lt, L[1] + .3));
      over += fade(name(PL.test, 'the same test set'), inA(lt, L[1] + 1.2));
      over += rail('Pause and guess: does it climb, or go flat?', 'violet', span(lt, L[2] + .2, L[3] + 1));
      over += fade(P({ x: PL.chart.x + 8, y: PL.chart.y + 62, text: 'rows in training (made-up scores)', tone: 'sand' }), inA(lt, L[3] + .3));
      over += col([['climbs: more rows can help', 'mint'], ['flat: more of the same is waste', 'sand']], 250, -40, lt, L[4] + .3, 2.4);
      var pk = loop(Lk.sm.pts, lt, .4, 99, 1.3, 'mine', false, null, .7) + (Lk.tm ? loop(Lk.tm.pts, lt, L[1] + .8, 99, 1.3, 'mine', false, null, .9) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, now = function (i) { return on(i) && lt < (L[i + 1] == null ? 1e9 : L[i + 1]); };
      var ents = D.Lens({ x: ML.lens.x, y: ML.lens.y, highlight: now(1) || on(4) }) +
        D.Trays({ x: ML.trays.x, y: ML.trays.y, bins: [{ n: 3 }, { n: 1 }, { n: 2 }, { n: 1 }, { n: 4 }, { n: 1, hit: true }], highlight: now(2) }) +
        D.Table({ x: ML.rows.x, y: ML.rows.y, rows: 6, cols: 4, highlight: now(3) });
      var over = rail('The name: a learning curve', 'ink', inA(lt, .3));
      over += name(ML.lens, '1. quality', null, on(1) ? 'violet' : 'plain') + name(ML.trays, '2. coverage', null, on(2) ? 'violet' : 'plain') + name(ML.rows, '3. quantity', null, on(3) ? 'violet' : 'plain');
      over += col([['correct, consistent, real format', 'plain']], 250, -64, lt, L[1] + .3);
      over += col([['what real users send, rare ones too', 'plain']], 250, -30, lt, L[2] + .3);
      over += col([['enough for the goal, kept clean', 'plain']], 250, 4, lt, L[3] + .3);
      over += rail('Quality first: LIMA used 1,000 chosen examples', 'violet', inA(lt, L[4] + .3), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { as: D.Connect(RL.a, RL.sc, { variant: 'solid' }), bs: D.Connect(RL.b, RL.sc, { variant: 'solid' }) };
      var ents = D.Person({ x: RL.a.x, y: RL.a.y, role: 'person', face: 'right', highlight: on(1) && lt < L[2] }) +
        D.Person({ x: RL.b.x, y: RL.b.y, role: 'engineer', face: 'right', highlight: on(1) && lt < L[2] }) +
        D.Scales({ x: RL.sc.x, y: RL.sc.y, tilt: on(1) ? .5 : 0, left: 'purple', right: 'purple', highlight: on(1) && lt < L[2] }) +
        (on(2) ? D.Odds({ x: RL.chart.x, y: RL.chart.y, gap: 3, max: 90, bars: FLAT, pct: true, mat: 'blue', highlight: lt < L[3] }) : '');
      var over = rail('More data: always the answer?', 'sand', inA(lt, .3)) + name(RL.sc, 'do the labelers agree?');
      over += fade(P({ x: RL.chart.x + 8, y: RL.chart.y + 62, text: 'a flat curve (made-up scores)', tone: 'sand' }), inA(lt, L[2] + .3));
      over += col([['1. fix the labels first', 'mint']], 250, -84, lt, L[1] + .3);
      over += col([['2. flat curve: new kinds of messages', 'mint']], 250, -50, lt, L[2] + .3);
      over += col([['3. 50 good rows, no change: fix the task', 'mint']], 250, -16, lt, L[3] + .3);
      var pk = loop(Lk.as.pts, lt, .4, 99, 1.3, 'mine', false, null, .9) + loop(Lk.bs.pts, lt, .7, 99, 1.3, 'mine', false, null, .9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = lead(lt, { trained: on(1), hiL: lt < L[1] });
      var ents = c.ents + (on(1) ? D.Odds({ x: AL.chart.x, y: AL.chart.y, gap: 3, max: 90, bars: CURVE, pct: true, pick: 2 }) : '');
      var over = c.over + fade(P({ x: AL.chart.x + 8, y: AL.chart.y + 62, text: 'draw the curve, let it decide', tone: 'mint' }), inA(lt, L[1] + .3));
      over += rail('Quality first, then coverage, then quantity', 'violet', span(lt, L[2] + .3, L[4]));
      over += rail('Count the wordings before the rows', 'ink', span(lt, L[3] + .3, L[4]), 1);
      over += rail('Next: rows from your logs, and labels you can trust', 'sand', inA(lt, L[4]));
      var pk = loop(c.L.ll.pts, lt, .4, 99, 1.3, 'mine', false, null, .9) + (on(1) ? loop(c.L.lm.pts, lt, L[1] + .3, 99, 1.3, 'mine', false, null, .9) : '');
      return { links: c.links, ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
