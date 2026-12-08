/* House 3D frames for "When code is not enough: the LLM judge" (w07d5-when).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'More code', break: 'One judge for everything', analogy: 'Maker and checker', predict: 'Make a guess', name: 'Name it', guard: 'Its limits', moral: 'The moral' };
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
  var A = { bot: G.person(-252, -28), app: G.app(-112, 42), docs: G.docs(-224, 98) };                          // bot -U-> check; chunk -V-> check
  var B = { bot: G.person(-252, -28), model: G.model(-112, 42), form: G.form(28, -28) };                       // bot -U-> one judge -V-> verdict
  var C = { maker: G.person(-252, -28), pay: G.form(-112, 42), checker: G.person(28, -28) };                  // maker -U-> payment -V-> checker
  var D2 = { bot: G.person(-252, -28), model: G.model(-112, 42), form: G.form(28, -28), docs: G.docs(-224, 98) }; // bot -U-> judge -V-> verdict; chunks -V-> judge
  var F = { bot: G.person(-308, -56), app: G.app(-168, 14), model: G.model(-28, -56), form: G.form(112, 14), you: G.person(252, -56) }; // code, then judge, then you

  function judgeChain(lt, L, hiModel, rows, hiForm) {  // D2: shared by predict, name and guard
    var a = D.Connect(D2.bot, D2.model, { variant: 'solid' }), b = D.Connect(D2.model, D2.form, { variant: 'solid' }), c = D.Connect(D2.docs, D2.model, { variant: 'solid' });
    var ents = bot(D2.bot) + D.Docs({ x: D2.docs.x, y: D2.docs.y, count: 4 }) + D.Model({ x: D2.model.x, y: D2.model.y, mat: 'purple', highlight: hiModel }) +
      D.Form({ x: D2.form.x, y: D2.form.y, title: 'verdict', rows: rows, highlight: hiForm });
    var over = name(D2.bot, 'Bill-pay bot', 'zap') + name(D2.docs, 'chunks', 'file') + name(D2.model, 'LLM judge', 'zap', 'violet') + name(D2.form, 'critique + verdict', 'check');
    return { a: a, b: b, c: c, links: a.svg + b.svg + c.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.bot, A.app, { variant: 'solid' }), c = D.Connect(A.docs, A.app, { variant: 'solid' });
      var ents = bot(A.bot) + D.Docs({ x: A.docs.x, y: A.docs.y, count: 1 }) + D.App({ x: A.app.x, y: A.app.y, highlight: on(1) && lt < L[2] });
      var over = name(A.bot, 'Bill-pay bot', 'zap') + name(A.docs, 'the doc', 'file') + name(A.app, 'checks.py', 'check');
      over += bub(-200, -96, 'AutoPay runs the business day before.', 'bot', on(2) ? 'right' : null, inA(lt, 0.4), 200);
      over += fade(P({ x: 150, y: -80, text: 'the doc says: "Friday"', tone: 'sand' }), inA(lt, 1.6));
      over += fade(P({ x: 150, y: -40, text: 'regex "Friday": no match · FAIL', tone: 'danger' }), inA(lt, L[1] + .6));
      over += fade(P({ x: 150, y: 0, text: 'but the answer is right', tone: 'mint' }), inA(lt, L[2]));
      over += rail('When is a rule too hard for code?', 'ink', inA(lt, L[2] + 1.2));
      over += fade(P({ x: 150, y: 160, text: 'the answer: in about two minutes', tone: 'violet' }), inA(lt, L[3]));
      var pk = loop(a.pts, lt, 0.3, L[2], 1.2, 'req') + loop(c.pts, lt, 0.3, L[2], 1.2, 'msg', false, 'rect');
      return { links: a.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    pain: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.bot, A.app, { variant: 'solid' }), c = D.Connect(A.docs, A.app, { variant: 'solid' });
      var ents = bot(A.bot) + D.Docs({ x: A.docs.x, y: A.docs.y, count: 1 }) + D.App({ x: A.app.x, y: A.app.y, highlight: on(1) && lt < L[4] });
      var over = name(A.bot, 'Bill-pay bot', 'zap') + name(A.docs, 'the doc', 'file') + name(A.app, 'checks.py', 'check');
      over += rail('Code checks: free, fast, the same every time', 'mint', span(lt, 0.3, L[1]));
      over += col([['"Friday"', 'sand'], ['"the day before"', 'sand'], ['"one business day before"', 'sand']], 230, -100, lt, L[1] + .5, .7);
      over += col([['"Thursday, in a holiday week"', 'sand'], ['"the last business day before"', 'sand']], 230, 2, lt, L[2] + .3, .7);
      over += fade(P({ x: 230, y: 80, text: 'the next new phrase slips through', tone: 'danger' }), inA(lt, L[3] + .5));
      over += rail('Wish: a reader that checks meaning', 'mint', inA(lt, L[4]));
      var pk = loop(a.pts, lt, 0.3, 99, 1.2, 'req') + loop(c.pts, lt, 0.3, 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(B.bot, B.model, { variant: 'solid' }), b = D.Connect(B.model, B.form, { variant: on(1) ? 'solid' : 'dashed' });
      var ents = bot(B.bot) + D.Model({ x: B.model.x, y: B.model.y, mat: 'purple', highlight: true }) +
        D.Form({ x: B.form.x, y: B.form.y, title: 'quality', rows: [{ label: 'good?', mark: on(1) ? 'ok' : null }], highlight: on(1) && lt < L[2] });
      var over = name(B.bot, 'Bill-pay bot', 'zap') + name(B.model, 'one judge', 'zap', 'violet') + name(B.form, 'one verdict', 'check');
      over += rail('One judge, one prompt: is this answer good?', 'ink', span(lt, 0.3, L[3]));
      over += bub(-200, -96, 'The late fee is $30. It doubles after 60 days.', 'bot', on(1) ? 'wrong' : null, inA(lt, L[1]), 200);
      over += fade(P({ x: 200, y: 100, text: 'PASS, with a nice paragraph', tone: 'danger' }), inA(lt, L[1] + 1.2));
      over += col([['facts', 'sand'], ['grounding', 'sand'], ['the question', 'sand'], ['the conditions', 'sand'], ['the tone', 'sand']], 280, -100, lt, L[2] + .4, .45);
      over += rail('Fail: which rule broke? Pass: which rules did it check?', 'danger', inA(lt, L[3]));
      var pk = loop(a.pts, lt, 0.3, 99, 1.2, 'req') + (on(1) ? loop(b.pts, lt, L[1] + .3, 99, 1.2, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.maker, C.pay, { variant: 'solid' }), b = D.Connect(C.pay, C.checker, { variant: 'solid' });
      var ents = D.Person({ x: C.maker.x, y: C.maker.y, role: 'person', face: 'right', highlight: on(2) && lt < L[3] }) +
        D.Form({ x: C.pay.x, y: C.pay.y, title: 'payment', rows: [{ label: 'amount' }, { label: 'payee' }], highlight: on(1) && lt < L[2] }) +
        D.Person({ x: C.checker.x, y: C.checker.y, role: 'engineer', face: 'left', highlight: on(2) && lt < L[4] });
      var over = name(C.maker, 'maker', 'user') + name(C.pay, 'one payment', 'file') + name(C.checker, 'checker', 'check');
      over += rail('Maker enters a payment. Checker approves it.', 'ink', span(lt, 0.3, L[1]));
      over += rail('One payment, against its rules', 'sand', span(lt, L[1], L[2]));
      [['maker = the bot', 0], ['checker = the judge', 1], ['payment rules = the one rule', 2]].forEach(function (m) {
        over += fade(P({ x: 250, y: -30 + 38 * m[1], text: m[0], tone: 'violet' }), inA(lt, L[2] + 1.0 * m[1]));
      });
      over += fade(P({ x: 250, y: 100, text: 'audit: known cases, count the right calls', tone: 'mint' }), inA(lt, L[3]));
      over += rail('Breaks on learning: a judge repeats its blind spot', 'danger', inA(lt, L[4]));
      var pk = loop(a.pts, lt, 0.3, 99, 1.2, 'req') + loop(b.pts, lt, 0.9, 99, 1.2, 'back');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var j = judgeChain(lt, L, on(3) && lt < L[4], [{ label: 'answer 1', mark: on(3) ? 'ok' : null }, { label: 'answer 2', mark: on(3) ? 'bad' : null }], on(3));
      var over = j.over;
      over += rail('One rule: every fact must be in the chunks', 'ink', span(lt, 0.3, L[2]));
      over += bub(-200, -112, '1: The late fee is $30 [1].', 'bot', on(3) ? 'right' : null, inA(lt, L[1]), 200);
      over += bub(150, -112, '2: The late fee is $30 [1]. It doubles after 60 days.', 'bot', on(3) ? 'wrong' : null, inA(lt, L[1] + 1.8), 200);
      over += rail('Pause and guess: which one passes?', 'ink', span(lt, L[2], L[3]));
      over += fade(P({ x: 210, y: 110, text: 'critique: no chunk says the fee doubles', tone: 'danger' }), inA(lt, L[3] + .8));
      over += fade(P({ x: 190, y: 170, text: 'one rule · one critique · one verdict', tone: 'mint' }), inA(lt, L[4]));
      var pk = loop(j.a.pts, lt, L[1], 99, 1.2, 'req') + loop(j.c.pts, lt, L[1], 99, 1.2, 'msg', false, 'rect') + (on(3) ? loop(j.b.pts, lt, L[3], 99, 1.2, 'mine') : '');
      return { links: j.links, ents: j.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var j = judgeChain(lt, L, on(0) && lt < L[1], [{ label: 'critique' }, { label: 'verdict', mark: on(2) ? 'bad' : null }], on(1) && lt < L[3]);
      var over = j.over;
      over += fade(P({ x: 230, y: 110, text: 'pass or fail · never 1 to 5', tone: 'mint' }), inA(lt, L[2] + .4));
      over += col([['judge 1 · grounding', 'violet'], ['judge 2 · answered the question', 'violet'], ['judge 3 · kept every condition', 'violet']], 250, -100, lt, L[3] + .2, .5);
      var pk = loop(j.a.pts, lt, 0.3, 99, 1.2, 'req') + loop(j.c.pts, lt, 0.3, 99, 1.2, 'msg', false, 'rect') + loop(j.b.pts, lt, 0.9, 99, 1.2, 'mine');
      return { links: j.links, ents: j.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var j = judgeChain(lt, L, false, [{ label: 'critique' }, { label: 'verdict', mark: 'ok' }], false);
      var over = j.over;
      over += rail('Now the limits', 'ink', span(lt, 0.3, L[1]));
      over += col([['slower than code · costs money per run', 'sand']], 230, -100, lt, L[0] + .8);
      over += col([['code first · a judge for meaning only', 'mint']], 230, -62, lt, L[1] + .4);
      over += col([['only what it needs: extra context hurts', 'sand']], 230, -24, lt, L[2] + .4);
      over += col([['a different, stronger model than the bot', 'violet']], 230, 14, lt, L[3] + .4);
      over += rail('Trust it only after you measure it against your labels', 'mint', inA(lt, L[4]));
      var pk = loop(j.a.pts, lt, 0.3, 99, 1.2, 'req') + loop(j.c.pts, lt, 0.3, 99, 1.2, 'msg', false, 'rect') + loop(j.b.pts, lt, 0.9, 99, 1.2, 'mine');
      return { links: j.links, ents: j.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(F.bot, F.app, { variant: 'solid' }), b = D.Connect(F.app, F.model, { variant: 'solid' }), c = D.Connect(F.model, F.form, { variant: 'solid' }), d = D.Connect(F.you, F.form, { variant: on(3) ? 'solid' : 'dashed' });
      var ents = bot(F.bot) + D.App({ x: F.app.x, y: F.app.y, highlight: on(3) && lt < L[4] }) + D.Model({ x: F.model.x, y: F.model.y, mat: 'purple', highlight: on(1) && lt < L[3] }) +
        D.Form({ x: F.form.x, y: F.form.y, title: 'verdict', rows: [{ label: 'critique' }, { label: 'verdict', mark: on(2) ? 'ok' : null }] }) +
        D.Person({ x: F.you.x, y: F.you.y, role: 'engineer', face: 'left', highlight: on(3) && lt < L[4] });
      var over = name(F.bot, 'Bill-pay bot', 'zap') + name(F.app, '1 · code checks', 'check') + P({ x: F.model.x, y: F.model.y - 44, text: '2 · LLM judge', icon: 'zap', tone: 'violet' }) + name(F.form, 'verdict', 'check') + name(F.you, 'You check the judge', 'user');
      over += rail('When is a rule too hard for code?', 'ink', span(lt, 0.3, L[3]));
      over += fade(P({ x: 0, y: 150, text: 'when it needs a reader: "the business day before" can be Friday', tone: 'violet' }), inA(lt, L[1] + .3));
      over += rail('Code takes the rules. A judge takes the meaning. You check the judge.', 'mint', inA(lt, L[3]));
      over += fade(P({ x: 0, y: 190, text: 'next: measure the judge against your labels', tone: 'sand' }), inA(lt, L[4]));
      var pk = loop(a.pts, lt, 0.3, 99, 1.2, 'req') + loop(b.pts, lt, 0.9, 99, 1.2, 'req') + loop(c.pts, lt, 1.5, 99, 1.2, 'mine') + (on(3) ? loop(d.pts, lt, L[3], 99, 1.2, 'back') : '');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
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
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['LLM judge', 'Critique', 'Pass or fail'].map(function (w, i) {
      var lit = lt >= L[i] && (i === 2 || lt < L[i + 1]);
      return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
