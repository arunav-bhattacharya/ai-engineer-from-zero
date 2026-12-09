/* House 3D frames for "Why your backend skills carry over" (w01d1-fit).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a brilliant contractor: slow, paid per job, now and then wrong. Your habits with one are your backend skills. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'You, at PayRiver', dep: 'One unusual dependency', contractor: 'A brilliant contractor', map: 'Map the skills', more: 'Three more', new: 'What is new', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, who) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300, who: who }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14) };                                     // you -U(10)-> the app -V(10)-> a model
  var B = { app: G.app(-224, 42), llm: G.model(-84, -28), coins: G.coins(56, 42, 2), watch: G.stopwatch(56, -98) };       // app -V(10)-> model API -U(10)-> cost
  var Cn = { you: G.person(-224, -28), con: G.person(-84, 42), work: G.docs(56, -28) };                                   // you -U(10)-> contractor -V(10)-> the work
  var M = { app: G.app(-252, -14), llm: G.model(-112, 56), tool: G.tool(28, -14), rc: G.receipt(168, 56) };              // your code -U-> model -V-> your tool -U-> one payment
  var W = { wf: G.ledger(-252, -14), ok: G.person(-112, 56), vdb: G.vdb(28, -14), tr: G.ledger(168, 56), ev: G.gate(308, -14) };
  var N = { cust: G.person(-252, -14), app: G.app(-112, 56), gate: G.gate(28, -14) };                                      // customer -U-> assistant -V-> the check
  var Z = { you: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14), ev: G.gate(168, 56) };                 // you -U-> app -V-> model -U-> evals

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.you, A.app, {}), b = D.Connect(A.app, A.llm, { heads: 'both' });
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: on(0) && !on(1) }) + D.App({ x: A.app.x, y: A.app.y }) +
        fade(D.Model({ x: A.llm.x, y: A.llm.y, glow: on(1), highlight: on(1) && !on(2) }), inA(lt, L[1]));
      var over = name(A.you, 'You', 'user') + name(A.app, 'The PayRiver app', 'server') + fade(name(A.llm, 'A model joins', 'zap'), inA(lt, L[1]));
      over += pill(-230, -120, 'a backend developer: APIs, retries', 'sand', inA(lt, L[0] + 4));
      over += pill(-230, -88, 'Postgres and logs', 'sand', inA(lt, L[0] + 5.4));
      over += rail('Do you start from zero?', 'violet', inA(lt, L[1] + 2.4), 0);
      over += pill(240, -110, 'hold that question', 'mint', inA(lt, L[2]));
      var pk = loop(a.pts, lt, L[0] + .4, 99, 1.3, 'write') + loop(b.pts, lt, L[1] + .6, 99, 1.3, 'req');
      return { links: a.svg + fade(b.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },
    dep: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(B.app, B.llm, { busy: on(1) }), b = D.Connect(B.llm, B.coins, {});
      var t1 = L[1] + .3, t2 = L[1] + 1.5, t3 = L[1] + 2.9;
      var ents = D.App({ x: B.app.x, y: B.app.y }) + D.Model({ x: B.llm.x, y: B.llm.y, highlight: during(0, 1) || lt >= t3, glow: during(0, 1) }) +
        fade(D.Stopwatch({ x: B.watch.x, y: B.watch.y, value: .75, highlight: lt >= t1 && lt < t2 }), inA(lt, t1)) +
        fade(D.Coins({ x: B.coins.x, y: B.coins.y, stacks: [3, 6], highlight: lt >= t2 && lt < t3 }), inA(lt, t2));
      var over = name(B.app, 'Your backend', 'server') + name(B.llm, 'The model API', 'zap', during(0, 1) ? 'mint' : 'plain') +
        fade(name(B.watch, 'slow', 'clock'), inA(lt, t1)) + fade(name(B.coins, 'costs money on every call'), inA(lt, t2));
      over += rail('One unusual dependency: the model API', 'ink', inA(lt, L[0] + .4), 0);
      over += pill(-210, -90, 'and worse: sometimes wrong', 'danger', inA(lt, t3));
      over += pill(240, 140, 'the ads ask for: retries', 'mint', inA(lt, L[2] + 2.6));
      over += pill(240, 172, 'and cost control', 'mint', inA(lt, L[2] + 3.8));
      var pk = loop(a.pts, lt, L[0] + .4, 99, 2.2, 'req') + loop(b.pts, lt, t2, 99, 1.2, 'write');
      return { links: a.svg + fade(b.svg, inA(lt, t2)), ents: ents, packets: pk, over: over };
    },
    contractor: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Cn.you, Cn.con, {}), b = D.Connect(Cn.con, Cn.work, {});
      var ents = D.Person({ x: Cn.you.x, y: Cn.you.y, role: 'engineer', face: 'right', highlight: on(1) && !on(2) }) +
        D.Person({ x: Cn.con.x, y: Cn.con.y, role: 'person', face: 'right', highlight: on(0) && !on(1) }) + D.Docs({ x: Cn.work.x, y: Cn.work.y, count: 3 });
      var over = name(Cn.you, 'You', 'user', on(2) ? 'mint' : 'plain') +
        name(Cn.con, on(2) ? 'Contractor = the model API' : 'A brilliant contractor', 'user', on(2) ? 'violet' : 'plain') + name(Cn.work, 'The jobs', 'file');
      over += pill(250, -60, 'slow', 'sand', inA(lt, L[0] + 2));
      over += pill(250, -28, 'charges for every job', 'sand', inA(lt, L[0] + 3));
      over += pill(250, 4, 'now and then wrong', 'danger', inA(lt, L[0] + 4.2));
      over += pill(-276, 110, 'give clear instructions', 'mint', inA(lt, L[1] + 2));
      over += pill(-276, 142, 'ask again when no reply comes', 'mint', inA(lt, L[1] + 3.6));
      over += pill(-276, 174, 'never pay for one job twice', 'mint', inA(lt, L[1] + 5.8));
      over += pill(-276, 206, 'keep a written record', 'mint', inA(lt, L[1] + 7.4));
      over += rail('You already know how to work with one', 'ink', inA(lt, L[1] + .3) * (on(2) ? 0 : 1), 0);
      over += rail('Your habits are your backend skills', 'violet', inA(lt, L[2] + 2), 0);
      var pk = loop(a.pts, lt, L[0] + .5, 99, 1.3, 'req') + loop(b.pts, lt, L[0] + 1.4, 99, 1.6, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    map: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var fail = lt >= L[2] + .4 && lt < L[2] + 2.2;
      var a = D.Connect(M.app, M.llm, { variant: fail ? 'cut' : 'solid' }), b = D.Connect(M.llm, M.tool, {}), c = D.Connect(M.tool, M.rc, {});
      var ents = D.App({ x: M.app.x, y: M.app.y, highlight: during(2, 3) }) + D.Model({ x: M.llm.x, y: M.llm.y, highlight: during(3) }) +
        D.Tool({ x: M.tool.x, y: M.tool.y, highlight: during(1, 2) || on(3) }) +
        fade(D.Receipt({ x: M.rc.x, y: M.rc.y, lines: 2, total: '1 payment', highlight: lt >= L[3] + 3.4 }), inA(lt, L[3] + .4));
      var over = name(M.app, 'Your code', 'server') + name(M.llm, 'The model (an agent)', 'zap') + P({ x: M.tool.x, y: M.tool.y - 52, text: 'schedule payment tool', tone: during(1, 2) ? 'mint' : 'plain' }) +
        fade(name(M.rc, 'One payment', 'file'), inA(lt, L[3] + .4));
      over += rail('From this course, which reads the ads. Not a survey.', 'ink', inA(lt, L[0] + 3) * (on(1) ? 0 : 1), 0);
      over += pill(200, -130, 'API design → tool design', 'mint', inA(lt, L[1] + .3));
      over += pill(200, -98, 'clear names and inputs', 'plain', inA(lt, L[1] + 3));
      over += pill(-230, -120, 'retries · rate limits', 'mint', inA(lt, L[2] + .3));
      over += pill(-230, -88, 'as for any unreliable dependency', 'plain', inA(lt, L[2] + 2.2));
      over += pill(-14, 170, 'idempotency: a repeated call has no extra effect', 'mint', inA(lt, L[3] + .3));
      over += pill(-14, 202, 'the agent calls the tool twice: one payment', 'sand', inA(lt, L[3] + 4));
      var pk = ride(a.pts, lt, L[2] + .4, 1.4, 'req') + ride(a.pts, lt, L[2] + 2.3, 1.2, 'req') +
        ride(b.pts, lt, L[1] + .4, 1.2, 'msg') + ride(b.pts, lt, L[3] + 4, 1.1, 'msg') + ride(b.pts, lt, L[3] + 5.3, 1.1, 'msg') + ride(c.pts, lt, L[3] + 5.2, 1.0, 'write');
      return { links: a.svg + b.svg + fade(c.svg, inA(lt, L[3] + .4)), ents: ents, packets: pk, over: over };
    },
    more: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(W.wf, W.ok, {}), b = D.Connect(W.tr, W.ev, {});
      var dim = function (i, j) { return during(i, j) ? 1 : .4; };
      var ents = fade(D.Ledger({ x: W.wf.x, y: W.wf.y, rows: 8, highlight: during(0, 1) }) + D.Person({ x: W.ok.x, y: W.ok.y, role: 'person', face: 'left', highlight: during(0, 1) }), dim(0, 1)) +
        fade(D.VectorDB({ x: W.vdb.x, y: W.vdb.y, highlight: during(1, 2) }), on(1) ? dim(1, 2) : .4) +
        fade(D.Ledger({ x: W.tr.x, y: W.tr.y, rows: 12, highlight: during(2) }) + D.Gate({ x: W.ev.x, y: W.ev.y, state: on(2) ? 'open' : 'closed' }), on(2) ? 1 : .4);
      var over = fade(name(W.wf, 'Durable workflow', 'file') + name(W.ok, 'Human approval', 'user'), dim(0, 1)) + fade(name(W.vdb, 'Postgres', 'database'), on(1) ? dim(1, 2) : .4) +
        fade(name(W.tr, 'Traces', 'file') + name(W.ev, 'Evals'), on(2) ? 1 : .4);
      over += pill(-230, -140, 'survives crashes and restarts', 'mint', inA(lt, L[0] + 1.2));
      over += pill(-230, -108, 'Temporal is one such tool', 'plain', inA(lt, L[0] + 4.4));
      over += pill(-230, -76, 'long agent runs · approval steps', 'sand', inA(lt, L[0] + 6.4));
      over += pill(28, -150, 'SQL and Postgres → vector search', 'mint', inA(lt, L[1] + .3));
      over += pill(28, -118, 'and the storage of test sets', 'plain', inA(lt, L[1] + 4.6));
      over += pill(250, -140, 'tracing carries over', 'mint', inA(lt, L[2] + .3));
      over += pill(250, -108, 'traces → raw material for evals', 'violet', inA(lt, L[2] + 1.8));
      var pk = loop(a.pts, lt, L[0] + .6, L[1], 1.4, 'write') + loop(b.pts, lt, L[2] + .6, 99, 1.3, 'write');
      return { links: fade(a.svg, dim(0, 1)) + fade(b.svg, on(2) ? 1 : .4), ents: ents, packets: pk, over: over };
    },
    new: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(N.cust, N.app, {}), b = D.Connect(N.app, N.gate, {});
      var ents = D.Person({ x: N.cust.x, y: N.cust.y, role: 'customer', face: 'right', highlight: during(1, 2) }) + D.App({ x: N.app.x, y: N.app.y, highlight: during(2, 3) }) +
        fade(D.Gate({ x: N.gate.x, y: N.gate.y, state: on(4) ? 'open' : 'closed' }), inA(lt, L[3] - .6));
      var over = name(N.cust, 'A customer', 'user') + name(N.app, 'The PayRiver assistant', 'server') +
        fade(name(N.gate, on(4) ? 'An eval' : 'An exact assert', null, on(4) ? 'mint' : (on(3) ? 'danger' : 'plain')), inA(lt, L[3] - .6));
      over += rail('Same input, different output', 'ink', inA(lt, L[0] + 2.6), 0);
      over += chat(-270, -120, 'When is my bill due? (twice)', 'ask', inA(lt, L[1]), 'customer');
      over += chat(110, -120, 'Your bill is due on the 5th.', 'good', inA(lt, L[2] + .3), 'run 1');
      over += chat(110, -74, 'Your payment is due March 5.', 'good', inA(lt, L[2] + 3), 'run 2');
      over += pill(220, 100, 'assertEquals: fails on one right answer', 'danger', inA(lt, L[3] + 2));
      over += pill(220, 132, 'eval: gives the 5th as the due date → pass', 'mint', inA(lt, L[4] + 2.6));
      over += pill(220, 164, 'the eval suite of the PayRiver team', 'violet', inA(lt, L[4] + 6));
      var pk = ride(a.pts, lt, L[1] + .3, 1.1, 'req') + ride(a.pts, lt, L[1] + 1.6, 1.1, 'req') + ride(b.pts, lt, L[3] + .2, 1.1, 'msg') + loop(b.pts, lt, L[4] + .4, 99, 1.2, 'msg');
      return { links: a.svg + fade(b.svg, inA(lt, L[3] - .6)), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Z.you, Z.app, {}), b = D.Connect(Z.app, Z.llm, { heads: 'both' }), c = D.Connect(Z.llm, Z.ev, {});
      var nw = lt >= L[1] + 3.6;
      var ents = D.Person({ x: Z.you.x, y: Z.you.y, role: 'engineer', face: 'right', highlight: (on(1) && !nw) || on(2) }) + D.App({ x: Z.app.x, y: Z.app.y, highlight: on(1) && !nw }) +
        D.Model({ x: Z.llm.x, y: Z.llm.y, glow: nw && !on(2) }) + D.Gate({ x: Z.ev.x, y: Z.ev.y, state: 'open' });
      var over = name(Z.you, 'You', 'user', on(2) ? 'mint' : 'plain') + name(Z.app, 'Backend work you know', 'server') + name(Z.llm, 'A model', 'zap') + name(Z.ev, 'Evals');
      over += rail('Do you start from zero? No.', 'ink', inA(lt, L[0] + .3) * (on(2) ? 0 : 1), 0);
      over += pill(250, -140, 'tool design · retries · rate limits', 'mint', inA(lt, L[1] + .4));
      over += pill(250, -108, 'idempotency · durable workflows', 'mint', inA(lt, L[1] + 1.2));
      over += pill(250, -76, 'Postgres · traces', 'mint', inA(lt, L[1] + 2));
      over += pill(-14, 170, 'new: an answer that varies, so evals', 'violet', inA(lt, L[1] + 3.6));
      over += rail('Back to Monday: you know where you fit', 'mint', inA(lt, L[2] + .4), 0);
      over += pill(-14, 202, 'next: How an LLM writes text', 'sand', inA(lt, L[3] + .3));
      var pk = loop(a.pts, lt, L[0] + .4, 99, 1.3, 'write') + loop(b.pts, lt, L[0] + 1, 99, 1.3, 'req') + loop(c.pts, lt, L[1] + 4, 99, 1.3, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = spec.grid !== false; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
