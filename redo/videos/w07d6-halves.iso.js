/* House 3D frames for "Two halves, and four retrieval numbers" (w07d6-halves).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'One score for both', break: 'Ask the judge', analogy: 'Time each hop', predict: 'Make a guess', name: 'Name it', guard: 'Its limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }

  // layouts (top-face centres on grid nodes)
  // R: customer -U-> search -V-> LLM -U-> answer; search -U-> top 4 table; answer -U-> scales
  var R = { cust: G.person(-308, -56), vdb: G.vdb(-168, 14), model: G.model(-28, -56), form: G.form(112, 14), tab: G.table(-70, 63, 4, 2), scal: G.scales(210, 63) };
  // B: answer -U-> judge -V-> verdict; chunks -V-> judge
  var B = { ans: G.form(-252, -28), model: G.model(-112, 42), form: G.form(28, -28), docs: G.docs(-224, 98) };
  // H: payer -U-> gateway -V-> service -U-> database; a stopwatch beside the database
  var H = { payer: G.person(-308, -56), gw: G.app(-168, 14), svc: G.app(-28, -56), db: G.table(112, 14, 4, 3), sw: G.stopwatch(238, 49) };

  // the bot chain, shared by most scenes. o: hiV, hiM, hiF, hiT, hiS, dimM (the answer half), tab (show the table), scal, status, rows
  function chain(lt, o) {
    var a = D.Connect(R.cust, R.vdb, { variant: 'solid' }), b = D.Connect(R.vdb, R.model, { variant: o.dimM ? 'off' : 'solid' }), c = D.Connect(R.model, R.form, { variant: o.dimM ? 'off' : 'solid' });
    var links = a.svg + b.svg + c.svg, t = null, s = null;
    if (o.tab) { t = D.Connect(R.vdb, R.tab, { variant: 'solid' }); links += t.svg; }
    if (o.scal) { s = D.Connect(R.form, R.scal, { variant: 'solid' }); links += s.svg; }
    var ents = D.VectorDB({ x: R.vdb.x, y: R.vdb.y, highlight: o.hiV }) +
      D.Model({ x: R.model.x, y: R.model.y, mat: 'purple', highlight: o.hiM, dim: o.dimM }) +
      D.Form({ x: R.form.x, y: R.form.y, title: 'answer', rows: o.rows || [{}, {}, { short: true }], highlight: o.hiF, dim: o.dimM }) +
      (o.tab ? fade(D.Table({ x: R.tab.x, y: R.tab.y, rows: 4, cols: 2, status: o.status || ['', '', '', ''], highlight: o.hiT }), o.tab) : '') +
      (o.scal ? fade(D.Scales({ x: R.scal.x, y: R.scal.y, left: 'green', right: 'orange', highlight: o.hiS }), o.scal) : '') +
      D.Person({ x: R.cust.x, y: R.cust.y, role: 'customer', face: 'right' });
    var over = name(R.cust, 'Customer', 'user') + name(R.vdb, 'search', 'database') + name(R.model, 'LLM', 'zap', 'violet') + name(R.form, 'answer', 'file');
    if (o.tab) over += fade(name(R.tab, 'retrieval: top 4 chunks', 'check'), o.tab);
    if (o.scal) over += fade(name(R.scal, 'answer: its own score', 'check'), o.scal);
    return { a: a, b: b, c: c, t: t, s: s, links: links, ents: ents, over: over };
  }
  function flow(ch, lt, t0) {  // question, then chunk, then answer, round and round
    return loop(ch.a.pts, lt, t0, 99, 1.1, 'req') + loop(ch.b.pts, lt, t0 + .6, 99, 1.1, 'msg', false, 'rect') + loop(ch.c.pts, lt, t0 + 1.2, 99, 1.1, 'back');
  }
  var TOP4 = ['1 · Limits', '2 · Editing or cancelling', '3 · Duplicate check', '4 · Same-day posting'];

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ch = chain(lt, { hiV: on(2) && lt < L[3], hiM: on(2) && lt < L[3], rows: [{ label: 'score', mark: on(0) ? 'bad' : null }] });
      var over = ch.over;
      over += fade(P({ x: 280, y: -100, text: 'one setting changed', tone: 'sand' }), inA(lt, 0.4));
      over += fade(P({ x: 280, y: -66, text: 'the answer score drops', tone: 'danger' }), inA(lt, 1.6));
      over += col([['prompt, version 2: no better', 'danger'], ['prompt, version 3: no better', 'danger']], 280, -32, lt, L[1] + .4, 1.4);
      over += fade(P({ x: R.vdb.x, y: R.vdb.y - 52, text: 'search?', tone: 'violet' }), inA(lt, L[2] + .6));
      over += fade(P({ x: R.model.x, y: R.model.y - 40, text: 'the LLM?', tone: 'violet' }), inA(lt, L[2] + 1.0));
      over += rail('Which half broke: search, or the model?', 'ink', inA(lt, L[2]));
      over += fade(P({ x: -250, y: 160, text: 'one score cannot say · two scores can', tone: 'mint' }), inA(lt, L[3]));
      return { links: ch.links, ents: ch.ents, packets: flow(ch, lt, 0.3), over: over };
    },
    pain: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ch = chain(lt, { hiV: on(2) && lt < L[3], hiM: on(2) && lt < L[3], hiF: on(1) && lt < L[2] });
      var over = ch.over;
      over += rail('Search finds the chunks. The LLM answers from them.', 'ink', span(lt, 0.3, L[1]));
      over += fade(P({ x: 270, y: -40, text: 'every eval so far grades this', tone: 'sand' }), span(lt, L[1], L[4]));
      over += fade(P({ x: -250, y: 120, text: 'search missed a chunk?', tone: 'danger' }), inA(lt, L[2] + .3));
      over += fade(P({ x: 270, y: -100, text: 'the LLM misused one?', tone: 'danger' }), inA(lt, L[2] + 1.2));
      over += fade(P({ x: 0, y: 170, text: 'a prompt fix for a bug that lives in search', tone: 'danger' }), inA(lt, L[3]));
      over += rail('Wish: a second score, for search alone', 'mint', inA(lt, L[4]));
      return { links: ch.links, ents: ch.ents, packets: flow(ch, lt, 0.3), over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(B.ans, B.model, { variant: 'solid' }), b = D.Connect(B.model, B.form, { variant: on(1) ? 'solid' : 'dashed' }), c = D.Connect(B.docs, B.model, { variant: 'solid' });
      var ents = D.Form({ x: B.ans.x, y: B.ans.y, title: 'answer', rows: [{}, {}, { short: true }] }) + D.Docs({ x: B.docs.x, y: B.docs.y, count: 4 }) +
        D.Model({ x: B.model.x, y: B.model.y, mat: 'purple', highlight: true }) +
        D.Form({ x: B.form.x, y: B.form.y, title: 'verdict', rows: [{ label: 'good?', mark: on(1) ? 'bad' : null }], highlight: on(1) && lt < L[2] });
      var over = name(B.ans, 'the answer', 'file') + name(B.docs, 'the chunks', 'file') + name(B.model, 'one judge', 'zap', 'violet') + name(B.form, 'one verdict', 'check');
      over += rail('Show it the answer and the chunks: is this good?', 'ink', span(lt, 0.3, L[3]));
      over += fade(P({ x: 230, y: 60, text: 'FAIL · but why?', tone: 'danger' }), inA(lt, L[1] + .6));
      over += col([['search missed a chunk?', 'sand'], ['the LLM ignored a chunk?', 'sand']], 270, -100, lt, L[1] + 1.4, .6);
      over += col([['a model call per case', 'sand'], ['the verdict changes per run', 'sand']], 250, 110, lt, L[2] + .3, .8);
      over += rail('Which half? The guess only moved into a prompt.', 'danger', inA(lt, L[3]));
      var pk = loop(a.pts, lt, 0.3, 99, 1.2, 'back') + loop(c.pts, lt, 0.3, 99, 1.2, 'msg', false, 'rect') + (on(1) ? loop(b.pts, lt, L[1] + .3, 99, 1.2, 'mine') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(H.payer, H.gw, { variant: 'solid' }), b = D.Connect(H.gw, H.svc, { variant: 'solid' }), c = D.Connect(H.svc, H.db, { variant: 'solid' });
      var ents = D.Person({ x: H.payer.x, y: H.payer.y, role: 'customer', face: 'right' }) + D.App({ x: H.gw.x, y: H.gw.y, highlight: on(2) && lt < L[4] }) +
        D.App({ x: H.svc.x, y: H.svc.y, highlight: on(2) && lt < L[4] }) + D.Table({ x: H.db.x, y: H.db.y, rows: 4, cols: 3, highlight: on(1) && lt < L[2] }) +
        D.Stopwatch({ x: H.sw.x, y: H.sw.y, value: on(1) ? .7 : .45, highlight: on(0) && lt < L[1] });
      var over = name(H.payer, 'a payment', 'user') + name(H.gw, 'gateway', 'zap') + name(H.svc, 'service', 'zap') + name(H.db, 'database query', 'file');
      over += fade(P({ x: H.sw.x, y: H.sw.y - 22, text: 'total: slow', tone: 'danger' }), span(lt, 0.4, L[1]));
      over += col([['hop 1 · gateway: fast', 'mint'], ['hop 2 · service: fast', 'mint'], ['hop 3 · query: slow', 'danger']], 280, -120, lt, L[1] + .3, .7);
      over += col([['payment = the question', 'violet'], ['hop 1 = search', 'violet'], ['hop 2 = the LLM', 'violet']], -250, 120, lt, L[2] + .2, .9);
      over += fade(P({ x: 250, y: 120, text: 'timings per hop = the two scores', tone: 'mint' }), inA(lt, L[3] + .2));
      over += rail('Breaks: a missing chunk also ruins the answer', 'danger', inA(lt, L[4]));
      var pk = loop(a.pts, lt, 0.3, 99, 1.1, 'req') + loop(b.pts, lt, 0.9, 99, 1.1, 'req') + loop(c.pts, lt, 1.5, 99, 1.6, 'req');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ch = chain(lt, { hiV: on(1) && lt < L[2], hiT: on(2), dimM: on(3), tab: inA(lt, L[1] + .4), status: on(3) ? ['ok', 'bad', 'bad', 'bad'] : ['', '', '', ''] });
      var over = ch.over;
      over += bub(-190, -130, 'How far ahead can I schedule a payment, and how much can I pay at once?', 'person', null, inA(lt, 0.3), 330);
      over += fade(P({ x: 230, y: -60, text: 'needs: Scheduling ahead · Limits', tone: 'sand' }), inA(lt, L[1]));
      TOP4.forEach(function (t, i) { over += fade(P({ x: 270, y: -20 + 32 * i, text: t, tone: on(3) ? (i === 0 ? 'mint' : 'danger') : 'plain' }), inA(lt, L[1] + 1.2 + .4 * i)); });
      over += fade(P({ x: 110, y: 196, text: 'Pause and guess: what share of the needed chunks came back?', tone: 'ink' }), span(lt, L[2] + .8, L[3]));
      over += fade(P({ x: -250, y: 170, text: 'recall@4 = 1/2 · no chat model ran', tone: 'mint' }), inA(lt, L[3] + .6));
      var pk = loop(ch.a.pts, lt, 0.3, 99, 1.2, 'req') + (on(2) ? loop(ch.t.pts, lt, L[2], 99, 1.2, 'mine') : '');
      return { links: ch.links, ents: ch.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var ch = chain(lt, { tab: 1, hiT: true, dimM: true, status: ['ok', 'bad', 'bad', 'bad'] });
      var over = ch.over;
      over += col([['hit@4 = 1', 'mint']], 270, -60, lt, L[0] + .8);
      over += col([['recall@4 = 1/2', 'sand']], 270, -26, lt, L[1] + .8);
      over += col([['precision@4 = 1/4', 'sand']], 270, 8, lt, L[2] + .6);
      over += col([['MRR = 1: the right chunk came first', 'mint']], 270, 42, lt, L[3] + .9);
      var pk = loop(ch.a.pts, lt, 0.3, 99, 1.2, 'req') + loop(ch.t.pts, lt, 0.9, 99, 1.2, 'mine');
      return { links: ch.links, ents: ch.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ch = chain(lt, { tab: 1, dimM: !on(4), status: ['ok', 'bad', 'bad', 'bad'], scal: inA(lt, L[4] + .3), hiS: on(4) });
      var over = ch.over;
      over += rail('Now the limits', 'ink', span(lt, 0.3, L[1]));
      over += col([['one right chunk: precision is at most 1/4', 'sand']], 250, -100, lt, L[0] + 1.2);
      over += col([['read precision as a trend', 'mint']], 250, -66, lt, L[1] + .3);
      over += col([['recall: key for two-chunk questions', 'violet']], 250, -32, lt, L[2] + .3);
      over += fade(P({ x: -250, y: 150, text: 'name chunks by file and heading', tone: 'mint' }), inA(lt, L[3] + .3));
      over += rail('These numbers say nothing about the answer', 'danger', inA(lt, L[4]));
      var pk = loop(ch.a.pts, lt, 0.3, 99, 1.2, 'req') + loop(ch.t.pts, lt, 0.9, 99, 1.2, 'mine') + (on(4) ? flow(ch, lt, L[4] + .4) + loop((ch.s && ch.s.pts), lt, L[4] + 1.8, 99, 1.2, 'mine') : '');
      return { links: ch.links, ents: ch.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ch = chain(lt, { tab: 1, scal: 1, hiT: on(1) && lt < L[3], hiS: on(1) && lt < L[2], status: ['ok', 'bad', 'bad', 'bad'] });
      var over = ch.over;
      over += rail('Which half of the bot broke?', 'ink', span(lt, 0.3, L[3]));
      over += fade(P({ x: -250, y: 150, text: 'search: recall@k', tone: 'violet' }), inA(lt, L[1] + .2));
      over += fade(P({ x: 300, y: 200, text: 'the answer: faithfulness', tone: 'violet' }), inA(lt, L[1] + 1.2));
      over += fade(P({ x: 270, y: -80, text: 'search misses: no prompt can fix it', tone: 'danger' }), inA(lt, L[2] + .3));
      over += rail('Two halves, two scores. Fix the half that broke.', 'mint', inA(lt, L[3]));
      over += fade(P({ x: 0, y: 190, text: 'next: a score for the answer half', tone: 'sand' }), inA(lt, L[4]));
      var pk = flow(ch, lt, 0.3) + loop(ch.t.pts, lt, 1.0, 99, 1.2, 'mine') + loop((ch.s && ch.s.pts), lt, 1.8, 99, 1.2, 'mine');
      return { links: ch.links, ents: ch.ents, packets: pk, over: over };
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
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Hit@k', 'Recall@k', 'Precision@k', 'MRR'].map(function (w, i) {
      var lit = lt >= L[i] && (i === 3 || lt < L[i + 1]);
      return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
