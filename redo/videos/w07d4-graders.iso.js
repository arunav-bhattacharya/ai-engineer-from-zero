/* House 3D frames for "Start with code: graders and what code can check" (w07d4-graders).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'The obvious grader', break: 'Ask the model', analogy: 'Constraints', predict: 'Make a guess', name: 'Name it', guard: 'Its limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function bot(o, hi) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: hi }); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }

  // layouts (top-face centres on grid nodes)
  var A = { docs: G.docs(-252, 70), bot: G.person(-112, 0) };                                   // chunks -V-> bot
  var B = { bot: G.person(-252, -28), model: G.model(-112, 42), you: G.person(28, -28) };      // bot -U-> model grader -V-> you
  var C = { app: G.app(-252, -28), gate: G.gate(-112, 42), tab: G.table(28, -28, 5, 3) };      // your code -U-> constraint -V-> table
  var E = { bot: G.person(-252, -28), app: G.app(-112, 42), form: G.form(28, -28), docs: G.docs(-224, 98) };  // bot -U-> check -V-> result; chunks -V-> check
  // the check chain, reused by the last three scenes: bot -U-> checks.py -V-> scorecard -U-> rates; chunks -V-> checks.py
  var F = { bot: G.person(-308, -56), app: G.app(-168, 14), docs: G.docs(-280, 70), form: G.form(-28, -56), tab: G.table(112, 14, 6, 3) };

  var S = {
    ask: function (lt, L) {
      var a = D.Connect(A.docs, A.bot, { variant: lt < L[1] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: A.docs.x, y: A.docs.y, count: 4, highlight: lt < L[1] }) + bot(A.bot, lt >= L[1] && lt < L[2]);
      var over = name(A.docs, 'chunks sent: 4', 'file') + name(A.bot, 'Bill-pay bot', 'zap');
      over += bub(56, -96, 'The late fee is $30 [5].', 'bot', null, inA(lt, 0.5), 200);
      over += fade(P({ x: 56, y: -30, text: 'block 5? search sent 4', tone: 'danger' }), inA(lt, 2.4));
      [['a person?', 'sand'], ['another model?', 'violet'], ['something cheaper?', 'mint']].forEach(function (t, i) {
        over += fade(P({ x: -150 + 150 * i, y: 196, text: t[0], tone: t[1] }), inA(lt, L[1] + .8 + .6 * i));
      });
      over += rail('Judgment, or only a rule?', 'ink', inA(lt, L[2]));
      over += fade(P({ x: 240, y: 70, text: 'the answer: in 2 minutes', tone: 'violet' }), inA(lt, L[3]));
      var pk = loop(a.pts, lt, 0.3, L[1], 1.2, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    pain: function (lt, L) { return judge(lt, L, 'pain'); },
    break: function (lt, L) { return judge(lt, L, 'break'); },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.app, C.gate, { variant: on(2) ? 'solid' : 'dashed' }), b = D.Connect(C.gate, C.tab, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.App({ x: C.app.x, y: C.app.y }) + D.Gate({ x: C.gate.x, y: C.gate.y, state: on(2) && lt < L[3] ? 'closed' : 'open', highlight: on(2) && lt < L[3] }) +
        D.Table({ x: C.tab.x, y: C.tab.y, rows: 5, cols: 3, highlight: on(3) && lt < L[4] });
      var over = name(C.app, 'Your service', 'zap') + name(C.gate, 'A constraint', 'lock') + name(C.tab, 'payments table', 'file');
      over += fade(P({ x: -112, y: -90, text: 'NOT NULL · CHECK (amount > 0)', tone: 'sand' }), inA(lt, 0.4));
      over += rail('Does the payment make business sense? No idea.', 'danger', span(lt, L[1], L[2] + .2));
      over += rail('A whole class of bad rows: blocked, free, every time', 'mint', span(lt, L[2] + .2, L[4]));
      [['constraint = code check', 0], ['row = answer', 1], ['business review = judge or person', 2]].forEach(function (m) {
        over += fade(P({ x: 260, y: 20 + 34 * m[1], text: m[0], tone: 'violet' }), inA(lt, L[3] + .9 * m[1]));
      });
      over += rail('Breaks on timing: a constraint stops the write, a check scores after', 'sand', inA(lt, L[4]));
      var pk = on(2) ? loop(a.pts, lt, L[2], L[3], 1.1, 'req') + loop(b.pts, lt, L[2] + .6, L[3], 1.1, 'back') : '';
      if (lt >= L[2] && lt < L[3]) pk += loop(a.pts, lt, L[2] + 1.4, L[3], 1.1, 'poison', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(E.bot, E.app, { variant: on(2) ? 'solid' : 'dashed' }), b = D.Connect(E.app, E.form, { variant: on(3) ? 'solid' : 'dashed' }), c = D.Connect(E.docs, E.app, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = bot(E.bot) + D.App({ x: E.app.x, y: E.app.y, highlight: on(0) && lt < L[3] }) + D.Docs({ x: E.docs.x, y: E.docs.y, count: 2 }) +
        fade(D.Form({ x: E.form.x, y: E.form.y, title: 'has_citation', rows: [{ label: 'cites', mark: on(3) ? 'bad' : null }], highlight: on(3) }), inA(lt, L[2]));
      var over = name(E.bot, 'Bill-pay bot', 'zap') + name(E.app, 'checks.py', 'check') + name(E.docs, 'chunks sent: 2', 'file') + fade(name(E.form, 'verdict', 'check'), inA(lt, L[2]));
      over += rail('Every [n] must be between 1 and the chunk count', 'ink', span(lt, 0.3, L[2]));
      over += fade(P({ x: 40, y: -90, text: 'a few lines of Python · no model · no prompt', tone: 'mint' }), span(lt, L[1], L[2] + .2));
      over += bub(-200, -128, 'The late fee is $30 [3].', 'bot', on(3) ? 'wrong' : null, inA(lt, L[2]), 200, 'bl');
      over += rail('Pass or fail?', 'ink', span(lt, L[2] + 1, L[3]));
      over += fade(P({ x: 230, y: -100, text: 'FAIL: cites block(s) [3] that do not exist', tone: 'danger' }), inA(lt, L[3] + .5));
      over += fade(P({ x: 230, y: 160, text: '100 runs: 100 times the same verdict', tone: 'mint' }), inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[2], 99, 1.2, 'req') + loop(c.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[3], 99, 1.2, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) { return chain(lt, L, 'name'); },
    guard: function (lt, L) { return chain(lt, L, 'guard'); },
    moral: function (lt, L) { return chain(lt, L, 'moral'); }
  };

  // a second model grades the answer: pain (cost, noise) and break (it never counts the chunks)
  function judge(lt, L, k) {
    var on = function (i) { return lt >= L[i]; };
    var a = D.Connect(B.bot, B.model, { variant: 'solid' }), b = D.Connect(B.model, B.you, { variant: k === 'pain' && on(3) ? 'solid' : 'dashed' });
    var ents = bot(B.bot) + D.Model({ x: B.model.x, y: B.model.y, mat: 'purple', highlight: true, glow: k === 'break' && on(1) && lt < L[2] }) +
      D.Person({ x: B.you.x, y: B.you.y, role: 'engineer', face: 'left', highlight: k === 'pain' && on(3) && lt < L[4] });
    var over = name(B.bot, 'Bill-pay bot', 'zap') + name(B.model, 'A model grades', 'zap') + name(B.you, 'You', 'user');
    var pk = loop(a.pts, lt, 0.2, 99, 1.3, 'req');
    if (k === 'pain') {
      over += rail('Ask a second model to grade every answer', 'ink', span(lt, 0.3, L[2]));
      over += fade(P({ x: 230, y: 60, text: 'reads like a person', tone: 'violet' }), inA(lt, L[1]));
      over += fade(P({ x: 230, y: 94, text: 'every grade: one model call', tone: 'sand' }), inA(lt, L[2]));
      over += fade(P({ x: 230, y: 128, text: 'the next run: another grade', tone: 'danger' }), inA(lt, L[2] + 1.6));
      over += rail('Then check the grader against humans too', 'sand', span(lt, L[3], L[4]));
      over += rail('Wish: free, fast, the same every time', 'mint', inA(lt, L[4]));
      if (on(3)) pk += loop(b.pts, lt, L[3], L[4], 1.2, 'mine');
    }
    if (k === 'break') {
      over += bub(-200, -112, 'The late fee is $30 [5].', 'bot', null, 1, 200, 'bl');
      over += rail('Is this answer well cited?', 'ink', span(lt, 0.3, L[1]));
      over += bub(130, -96, 'Yes, the answer cites its source. Looks good.', 'bot', on(2) ? 'wrong' : null, inA(lt, L[1]), 210, 'bl');
      over += fade(P({ x: -252, y: 120, text: 'chunks sent: 4 · cited: block 5', tone: 'danger' }), inA(lt, L[2]));
      over += rail('A model reads the words. It never counted the chunks.', 'danger', inA(lt, L[3]));
    }
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  // the check chain: name (graders), guard (its limits), moral
  function chain(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var a = D.Connect(F.bot, F.app, { variant: 'solid' }), b = D.Connect(F.app, F.form, { variant: 'solid' }), c = D.Connect(F.form, F.tab, { variant: 'solid' }), d = D.Connect(F.docs, F.app, { variant: 'solid' });
    var bad = k === 'guard' && during(1, 3);
    var ents = bot(F.bot) + D.App({ x: F.app.x, y: F.app.y, highlight: (k === 'name' && during(2, 3)) || (k === 'guard' && during(3, 4)) }) + D.Docs({ x: F.docs.x, y: F.docs.y, count: 4 }) +
      D.Form({ x: F.form.x, y: F.form.y, title: 'scorecard', rows: [{ label: 'cites', mark: 'ok' }, { label: 'facts', mark: bad ? 'bad' : 'ok' }, { label: 'card', mark: 'ok' }], highlight: bad }) +
      D.Table({ x: F.tab.x, y: F.tab.y, rows: 6, cols: 3, status: ['ok', bad ? 'bad' : 'ok', 'ok', 'ok', 'ok', 'ok'] });
    var over = name(F.bot, 'Bill-pay bot', 'zap') + name(F.app, 'checks.py', 'check') + name(F.docs, 'chunks', 'file') + name(F.form, 'one case', 'check') + name(F.tab, 'rate per check', 'file');
    var pk = loop(a.pts, lt, 0.3, 99, 1.2, 'req') + loop(d.pts, lt, 0.3, 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, 0.9, 99, 1.2, 'mine') + loop(c.pts, lt, 1.5, 99, 1.2, 'mine');
    if (k === 'name') {
      [['code: fast, objective', 'mint'], ['model: nuance, varies', 'violet'], ['human: gold standard, slow', 'sand']].forEach(function (g, i) {
        over += fade(P({ x: 280, y: 70 + 34 * i, text: g[0], tone: g[1] }), span(lt, L[1] + .7 * i, L[3]));
      });
      over += fade(P({ x: -60, y: -130, text: 'one rule, one small function: a code check', tone: 'mint' }), inA(lt, L[2]));
      over += col([['format', 'sand'], ['citations', 'sand'], ['right source', 'sand'], ['must include', 'sand'], ['must not include', 'danger'], ['refusals', 'sand']], 280, -100, lt, L[3] + .4, .35);
    }
    if (k === 'guard') {
      over += rail('Now the limits', 'ink', span(lt, 0.3, L[1]));
      over += bub(-210, -128, 'AutoPay runs two days before.', 'bot', 'right', span(lt, L[1], L[3]), 200, 'bl');
      over += fade(P({ x: 200, y: -100, text: 'check wants "2 days": a right answer fails', tone: 'danger' }), span(lt, L[1] + .8, L[3]));
      over += fade(P({ x: 200, y: -60, text: 'Friday = the business day before? no regex knows', tone: 'sand' }), inA(lt, L[2] + .6));
      over += fade(P({ x: 250, y: 150, text: 'test_checks.py: good · bad · tricky', tone: 'mint' }), inA(lt, L[3]));
      over += rail('Code first, judge second, a human at the root', 'mint', inA(lt, L[4]));
    }
    if (k === 'moral') {
      over += rail('Which failures need only a rule?', 'ink', span(lt, 0.3, L[3]));
      over += col([['a citation past the last chunk', 'danger'], ['a missing fact', 'danger'], ['a card number in the reply', 'danger']], 250, -100, lt, L[1] + .4, .8);
      over += fade(P({ x: 250, y: 150, text: 'free · fast · the same every time', tone: 'mint' }), inA(lt, L[2]));
      over += rail('Let code take the rules. Save judges for judgment.', 'ink', inA(lt, L[3]));
      over += fade(P({ x: 0, y: 196, text: 'next: one check, one tested function', tone: 'sand' }), inA(lt, L[4]));
    }
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Grader', 'Code check'].map(function (w, i) {
      var lit = i === 0 ? (lt >= L[0] && lt < L[2]) : lt >= L[2];
      return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + (id === 'name' ? 3 : 1.6)); };
})();
