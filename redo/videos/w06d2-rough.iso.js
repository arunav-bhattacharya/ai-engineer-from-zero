/* House 3D frames for "Retrieve wide, then rerank" (w06d2-rough).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', rough: 'Why the top is rough', twenty: 'Why not send twenty?', stages: 'A second stage',
    hiring: 'Resume screen and interview', name: 'Retrieve, then rerank', pool: 'Where the picture breaks', moral: 'The moral' };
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
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -118 : -152), text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // Chat: one column at the top right, the person's message over the bot's reply
  function chat(text, tone, a, row) { return fade(Say({ x: 230, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 260 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-224, -42), app: G.app(-112, 14), vdb: G.vdb(0, -42), llm: G.model(0, 70) };
  var B = { docs: G.docs(-224, -70), emb: G.embedder(-112, -14), vdb: G.vdb(0, 42) };
  var C = { docs: G.docs(-140, -28), llm: G.model(0, 42), coins: G.coins(140, -28, 2) };
  var R = { vdb: G.vdb(-224, -56), rr: G.funnel(-84, 14), llm: G.model(56, 84) };
  var H = { docs: G.docs(-224, -28), rec: G.person(-84, 42), int: G.person(56, -28) };
  var Q = 'Can I get my money back if a payment fails?';

  // the two-stage pipeline: hybrid search -> reranker -> LLM (scenes stages, name, pool, moral)
  function pipeline(lt, o) {
    var a = D.Connect(R.vdb, R.rr, { variant: o.pool ? 'solid' : 'dashed' }), b = D.Connect(R.rr, R.llm, { variant: o.best ? 'solid' : 'dashed' });
    var ents = D.VectorDB({ x: R.vdb.x, y: R.vdb.y, hit: o.hit ? ['#f3b47f'] : null, highlight: o.hiV }) +
      fade(D.Funnel({ x: R.rr.x, y: R.rr.y, in: 7, out: o.out || 0, mat: o.mat, highlight: o.hiR }), o.rrA == null ? 1 : o.rrA) +
      D.Model({ x: R.llm.x, y: R.llm.y, glow: o.hiL, highlight: o.hiL });
    var over = name(R.vdb, 'Hybrid search', 'database') + fade(name(R.rr, 'Reranker', 'zap'), o.rrA == null ? 1 : o.rrA) + name(R.llm, 'LLM', 'zap');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E2) {
      var l1 = D.Connect(A.cust, A.app, { heads: 'both', variant: lt >= L[0] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.app, A.vdb, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var l3 = D.Connect(A.app, A.llm, { heads: 'both', variant: lt >= L[2] ? 'solid' : 'dashed' });
      var vague = lt >= L[2] + 2.2;
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: lt < L[1] }) + D.App({ x: A.app.x, y: A.app.y }) +
        D.VectorDB({ x: A.vdb.x, y: A.vdb.y, hit: lt >= L[1] + 1.8 ? ['#f3b47f'] : null, highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: A.llm.x, y: A.llm.y, mat: vague ? 'orange' : 'blue', glow: lt >= L[2] + 1 && lt < L[3], highlight: lt >= L[2] && lt < L[3] });
      var over = name(A.cust, 'Customer', 'user') + name(A.app, 'Your bot', 'server') + name(A.vdb, 'Hybrid search', 'database') + name(A.llm, 'LLM', 'zap');
      over += chat(Q, 'ask', inA(lt, L[0] + .3));
      for (var i = 0; i < 6; i++) {
        over += pill(250, -100 + i * 30 + (i >= 4 ? 30 : 0), i < 5 ? 'rank ' + (i + 1) : 'rank 6 · failed-payments.md', i === 5 ? 'violet' : 'plain', inA(lt, L[1] + 1.8 + i * .15));
      }
      over += pill(250, 20, 'the model sees only the top 4', 'danger', inA(lt, L[2] + .4));
      over += chat('A vague reply about refunds.', 'bad', inA(lt, L[2] + 2.2), 1);
      over += rail('Was the chunk found or not?', 'ink', inA(lt, L[3]), 2);
      var pk = ride(l1.pts, lt, L[0] + .3, 1.1, 'req') + ride(l2.pts, lt, L[1], 1.0, 'req') + ride(l2.pts, lt, L[1] + 1.0, .9, 'heavy', true) +
        ride(l3.pts, lt, L[2], 1.1, 'msg', false, 'rect') + ride(l3.pts, lt, L[2] + 1.1, 1.0, 'back', true) + ride(l1.pts, lt, L[2] + 2.1, 1.0, 'back', true);
      return { links: l1.svg + l2.svg + l3.svg, ents: ents, packets: pk, over: over };
    },
    rough: function (lt, L, E2) {
      var a = D.Connect(B.docs, B.emb, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(B.emb, B.vdb, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: B.docs.x, y: B.docs.y, highlight: lt < L[1] }) + D.Embedder({ x: B.emb.x, y: B.emb.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.VectorDB({ x: B.vdb.x, y: B.vdb.y, hit: lt >= L[3] ? ['#f3b47f'] : null, highlight: lt >= L[3] });
      var over = name(B.docs, 'Every chunk', 'file') + name(B.emb, 'Embedding model', 'zap') + name(B.vdb, 'Vectors and word counts', 'database');
      over += rail('fast over every chunk', 'ink', inA(lt, L[0]) * (lt < L[4] ? 1 : 0), 0);
      over += pill(-224, 96, 'from ingest, ahead of time', 'violet', inA(lt, L[1]));
      over += fade(Say({ x: 230, y: -120, text: Q, tone: 'ask', tail: 'bl', max: 260 }), inA(lt, L[2]));
      over += pill(230, -66, 'question → one vector, or a few words', 'sand', inA(lt, L[2] + .6));
      over += pill(230, -20, 'two summaries, compared', 'sand', inA(lt, L[3]));
      over += pill(230, 14, 'question and chunk never meet', 'danger', inA(lt, L[3] + 1.4));
      over += rail('the top of the list is rough', 'ink', inA(lt, L[4]), 0);
      over += pill(230, 130, 'rank 6 = not found, for the model', 'danger', inA(lt, L[4] + 2.2));
      var pk = loop(a.pts, lt, L[1], L[2], 1.1, 'write', false, 'rect') + loop(b.pts, lt, L[1] + .7, L[2], 1.1, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    twenty: function (lt, L, E2) {
      var a = D.Connect(C.docs, C.llm, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var hide = lt >= L[4];
      var ents = D.Docs({ x: C.docs.x, y: C.docs.y, count: 20, highlight: lt >= L[0] && lt < L[1] }) +
        D.Model({ x: C.llm.x, y: C.llm.y, mat: hide ? 'orange' : 'blue', highlight: lt >= L[3] }) +
        fade(D.Coins({ x: C.coins.x, y: C.coins.y, stacks: [3, 2] }), inA(lt, L[1]));
      var over = name(C.docs, '20 chunks', 'file') + name(C.llm, 'LLM', 'zap') + fade(name(C.coins, 'Tokens'), inA(lt, L[1]));
      over += rail('Why not send twenty chunks?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0), 0);
      over += pill(-140, 100, 'the answer, buried in noise', 'danger', inA(lt, L[1] + 1.2));
      over += rail('lost in the middle · Context window', 'violet', inA(lt, L[2]), 0);
      over += pill(-190, 150, 'start: used well', 'mint', inA(lt, L[3]));
      over += pill(0, 150, 'middle: missed', 'danger', inA(lt, L[3] + .6));
      over += pill(190, 150, 'end: used well', 'mint', inA(lt, L[3] + 1.2));
      over += rail('a long pile hides the answer in the middle', 'danger', inA(lt, L[4]), 2);
      var pk = loop(a.pts, lt, L[1], L[3], 1.4, 'heavy');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    stages: function (lt, L, E2) {
      var p = pipeline(lt, { pool: lt >= L[1], best: lt >= L[3], out: lt >= L[3] ? 4 : 0, rrA: inA(lt, L[0]), hiR: lt >= L[2] && lt < L[3], hiV: lt >= L[1] && lt < L[2], hiL: lt >= L[3] });
      var over = p.over;
      over += rail('a second stage', 'ink', inA(lt, L[0]), 0);
      over += pill(-110, -62, 'pool: top 20', 'violet', inA(lt, L[1] + .6));
      over += pill(110, -30, 'score each one again, carefully', 'sand', inA(lt, L[2]));
      over += pill(230, 84, 'best 4 · failed-payments.md is 1st', 'mint', inA(lt, L[3] + 1.2));
      var pk = loop(p.a.pts, lt, L[1], L[2] + 1, 1.3, 'heavy') + loop(p.b.pts, lt, L[3], 99, 1.2, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    hiring: function (lt, L, E2) {
      var a = D.Connect(H.docs, H.rec, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(H.rec, H.int, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: H.docs.x, y: H.docs.y, count: 500, highlight: lt < L[1] }) +
        D.Person({ x: H.rec.x, y: H.rec.y, role: 'person', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        D.Person({ x: H.int.x, y: H.int.y, role: 'agent', face: 'left', highlight: lt >= L[2] });
      var over = name(H.docs, 'Resumes', 'file') + name(H.rec, 'Recruiter', 'user') + name(H.int, 'Interview', 'user');
      over += pill(-84, G.under(H.rec) + 34, 'seconds each · keywords, job titles', 'sand', inA(lt, L[1] + .6));
      over += pill(110, G.under(H.int) + 34, 'best 20 · one hour each', 'sand', inA(lt, L[2] + .6));
      over += pill(-84, G.under(H.rec) + 68, '= your first search', 'violet', inA(lt, L[3]));
      over += pill(110, G.under(H.int) + 68, '= the reranker', 'mint', inA(lt, L[3] + 1.2));
      var pk = loop(a.pts, lt, L[1], L[3], 1.0, 'mine') + loop(b.pts, lt, L[2], 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L, E2) {
      var p = pipeline(lt, { pool: true, best: true, out: 4, hiV: lt < L[1], hiR: lt >= L[1] && lt < L[2] });
      var over = p.over;
      over += pill(-264, G.under(R.vdb) + 34, 'stage 1: recall', 'violet', inA(lt, L[0]));
      over += pill(-264, G.under(R.vdb) + 68, 'the right chunk is somewhere in the pool', 'sand', inA(lt, L[0] + 1.2));
      over += pill(130, -64, 'stage 2: precision', 'mint', inA(lt, L[1]));
      over += pill(130, -30, 'the right chunk is at the top', 'sand', inA(lt, L[1] + 1.2));
      var pk = loop(p.a.pts, lt, 0, L[1], 1.3, 'heavy') + loop(p.b.pts, lt, L[1], 99, 1.2, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    pool: function (lt, L, E2) {
      var miss = lt >= L[3] && lt < L[4];
      var p = pipeline(lt, { pool: true, best: lt >= L[5], out: lt >= L[5] ? 4 : 0, mat: miss ? 'orange' : null, hit: lt >= L[2], hiV: lt >= L[2] && lt < L[3], hiR: lt >= L[1] && lt < L[2] });
      var over = p.over;
      over += rail('a real interviewer can ask for more', 'sand', inA(lt, L[0]) * (lt < L[2] ? 1 : 0), 0);
      over += pill(-110, -62, 'only these 20', 'violet', inA(lt, L[1]));
      over += pill(R.vdb.x, G.under(R.vdb) + 34, 'right chunk: rank 35', 'danger', inA(lt, L[2]));
      over += rail('What does the reranker do?', 'ink', inA(lt, L[2] + 1.2) * (lt < L[3] ? 1 : 0), 0);
      over += pill(130, -30, 'it never sees that chunk', 'danger', inA(lt, L[3]));
      over += rail('A reranker cannot promote a chunk that never reached the pool.', 'violet', inA(lt, L[4]), 0);
      over += pill(230, 84, 'print the pool first · then widen it', 'mint', inA(lt, L[5]));
      var pk = loop(p.a.pts, lt, L[1], L[3], 1.3, 'heavy') + loop(p.b.pts, lt, L[5] + .6, 99, 1.2, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var p = pipeline(lt, { pool: true, best: true, out: 4, hiV: lt >= L[2] && lt < L[3], hiR: lt >= L[3] && lt < L[4] });
      var over = p.over;
      over += rail('Was the chunk found or not?', 'ink', inA(lt, L[0]), 0);
      over += pill(R.vdb.x, G.under(R.vdb) + 34, 'found by search', 'mint', inA(lt, L[1]));
      over += pill(230, 84, 'never seen by the model', 'danger', inA(lt, L[1] + 1.2));
      over += pill(R.vdb.x, G.under(R.vdb) + 68, 'retrieve wide and cheap: recall', 'violet', inA(lt, L[2]));
      over += pill(130, -30, 'rerank a short list carefully: precision', 'mint', inA(lt, L[3]));
      over += rail('next: inside the reranker', 'ink', inA(lt, L[4]), 2);
      var pk = loop(p.a.pts, lt, L[2], L[3] + 1, 1.3, 'heavy') + loop(p.b.pts, lt, L[3], 99, 1.2, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E2 = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E2);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' && lt >= L[2] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[2]) / .4).toFixed(3) + '">Retrieve, then rerank</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
