/* House 3D frames for "Find the failing stage first" (w06d5-stage).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', urge: 'Edit the prompt?', chef: 'A bad dish', stages: 'Three stages',
    diagnose: 'Find the rank', name: 'Find the failing stage', guard: 'Read the logs', moral: 'The moral' };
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
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  // Chat: one column at the top right, the person's message over the bot's reply
  function chat(text, tone, a, row) { return fade(Say({ x: 230, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 260 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-224, -42), app: G.app(-112, 14), vdb: G.vdb(0, -42), llm: G.model(0, 70), form: G.form(-224, 70) };
  var C = { shop: G.shelf(-224, -28), prep: G.chunker(-112, 28), cook: G.gauge(0, -28), taste: G.person(112, 28) };
  var Z = { docs: G.docs(-308, -28), chunk: G.chunker(-196, 28), vdb: G.vdb(-84, -28), app: G.app(28, 28), llm: G.model(140, -28), cust: G.person(252, 28) };
  var R = { lens: G.lens(-168, 14), vdb: G.vdb(-28, -56), pod: G.podium(112, 14) };
  var N = { log: G.ledger(-84, 28) };

  function bot(lt, o) {  // the RAG bot of layout A
    var l1 = D.Connect(A.cust, A.app, { heads: 'both', variant: 'solid' }), l2 = D.Connect(A.vdb, A.app, { variant: 'solid' }), l3 = D.Connect(A.app, A.llm, { heads: 'both', variant: 'solid' });
    var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: o.hiC }) + D.App({ x: A.app.x, y: A.app.y, highlight: o.hiA }) +
      D.VectorDB({ x: A.vdb.x, y: A.vdb.y, hit: o.hit ? [o.hit] : null }) + D.Model({ x: A.llm.x, y: A.llm.y, mat: o.mat || 'blue', highlight: o.hiM, glow: o.hiM });
    var over = name(A.cust, 'Customer', 'user') + name(A.app, 'Your bot', 'server') + name(A.vdb, 'Hybrid search', 'database') + name(A.llm, 'LLM', 'zap');
    return { l1: l1, l2: l2, l3: l3, links: l1.svg + l2.svg + l3.svg, ents: ents, over: over };
  }
  function chain(lt, o) {  // layout Z: docs, chunker, search, app, model, customer
    var k = [D.Connect(Z.docs, Z.chunk, { variant: 'solid' }), D.Connect(Z.chunk, Z.vdb, { variant: 'solid' }), D.Connect(Z.vdb, Z.app, { variant: 'solid' }),
      D.Connect(Z.app, Z.llm, { heads: 'both', variant: 'solid' }), D.Connect(Z.cust, Z.app, { heads: 'both', variant: 'solid' })];
    var h = o.hi || {};
    var ents = D.Docs({ x: Z.docs.x, y: Z.docs.y, count: 34, highlight: h.ingest }) + D.Chunker({ x: Z.chunk.x, y: Z.chunk.y, highlight: h.ingest }) +
      D.VectorDB({ x: Z.vdb.x, y: Z.vdb.y, highlight: h.retrieval, hit: h.retrieval ? ['#9fd28f'] : null }) + D.App({ x: Z.app.x, y: Z.app.y }) +
      D.Model({ x: Z.llm.x, y: Z.llm.y, highlight: h.generation, glow: h.generation }) + D.Person({ x: Z.cust.x, y: Z.cust.y, role: 'customer', face: 'left' });
    var over = name(Z.docs, 'Docs', 'file') + name(Z.chunk, 'Chunker', 'zap') + name(Z.vdb, 'Search', 'database') + name(Z.app, 'Your bot', 'server') +
      name(Z.llm, 'LLM', 'zap') + name(Z.cust, 'Customer', 'user');
    return { k: k, links: k.map(function (x) { return x.svg; }).join(''), ents: ents, over: over };
  }
  function stageTags(lt, a1, a2, a3) {
    return pill(-252, -110, '1 · Ingest', 'sand', a1) + pill(-84, -110, '2 · Retrieval', 'sand', a2) + pill(140, -110, '3 · Generation', 'sand', a3);
  }

  var S = {
    ask: function (lt, L, E2) {
      var p = bot(lt, { hiC: lt < L[1], mat: 'orange', hiM: lt >= L[0] + 1 && lt < L[1], hit: '#9fd28f' });
      var over = p.over;
      over += chat('What is the cutoff for same-day posting?', 'ask', inA(lt, L[0]));
      over += chat('Pay by 8 pm.', 'bad', inA(lt, L[0] + 1.6), 1);
      over += pill(A.llm.x + 150, A.llm.y + 20, 'first urge: edit the prompt', 'danger', inA(lt, L[1]));
      over += rail('When the bot is wrong, which part do you fix first?', 'ink', inA(lt, L[2]), 2);
      var pk = ride(p.l1.pts, lt, L[0] + .2, .8, 'req') + ride(p.l2.pts, lt, L[0] + .5, .7, 'heavy') + ride(p.l3.pts, lt, L[0] + .9, .7, 'msg', false, 'rect') +
        ride(p.l1.pts, lt, L[0] + 1.6, .8, 'back', true);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    urge: function (lt, L, E2) {
      var p = bot(lt, { mat: lt >= L[2] && lt < L[3] ? 'orange' : 'blue', hiA: lt < L[1] });
      var f = D.Connect(A.form, A.app, { variant: 'solid' });
      var rows = [{ mark: 'ok' }, { mark: 'ok' }, { mark: lt >= L[1] ? 'ok' : null }];
      var ents = p.ents + D.Form({ x: A.form.x, y: A.form.y, title: 'Prompt', rows: rows, highlight: lt < L[2] });
      var over = p.over + name(A.form, 'System prompt', 'file');
      over += pill(A.form.x, G.under(A.form) + 34, '+ a stricter rule', 'violet', inA(lt, L[1]));
      over += chat('A similar question, a new wrong answer', 'bad', inA(lt, L[2]) * outA(lt, L[3] + 2), 1);
      over += pill(A.vdb.x + 170, A.vdb.y - 10, 'the right chunk never arrived', 'danger', inA(lt, L[3]));
      over += rail('A prompt change only moves the error around.', 'danger', inA(lt, L[3] + 1.4), 2);
      var pk = loop(f.pts, lt, L[1], L[2], 1.1, 'write') + loop(p.l3.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect');
      return { links: p.links + f.svg, ents: ents, packets: pk, over: over };
    },
    chef: function (lt, L, E2) {
      var a = D.Connect(C.shop, C.prep, { variant: 'solid' }), b = D.Connect(C.prep, C.cook, { variant: 'solid' }), c = D.Connect(C.cook, C.taste, { variant: 'solid' });
      var chk = function (i) { return lt >= L[3] + i * .9; };
      var ents = D.Shelf({ x: C.shop.x, y: C.shop.y, highlight: chk(0) && !chk(1) }) + D.Chunker({ x: C.prep.x, y: C.prep.y, highlight: chk(1) && !chk(2) }) +
        D.Gauge({ x: C.cook.x, y: C.cook.y, value: .8, highlight: chk(2) }) + D.Person({ x: C.taste.x, y: C.taste.y, role: 'person', face: 'left', highlight: lt >= L[2] && lt < L[3] });
      var over = name(C.shop, 'Shopping', 'file') + name(C.prep, 'Prep', 'zap') + name(C.cook, 'Cooking', 'zap') + name(C.taste, 'Taster', 'user');
      over += rail('A bad dish', 'ink', inA(lt, L[0]) * outA(lt, L[2]), 0);
      over += pill(C.taste.x + 120, C.taste.y - 70, 'something is wrong', 'danger', inA(lt, L[2]));
      over += pill(C.taste.x + 120, C.taste.y - 36, 'which step failed?', 'sand', inA(lt, L[2] + 1.4));
      over += pill(C.shop.x, G.under(C.shop) + 34, 'check 1', 'mint', inA(lt, L[3]));
      over += pill(C.prep.x, G.under(C.prep) + 34, 'check 2', 'mint', inA(lt, L[3] + .9));
      over += pill(C.cook.x, G.under(C.cook) + 34, 'check 3', 'mint', inA(lt, L[3] + 1.8));
      var pk = loop(a.pts, lt, L[1], 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .5, 99, 1.2, 'msg', false, 'rect') + loop(c.pts, lt, L[1] + 1, 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    stages: function (lt, L, E2) {
      var hi = { ingest: lt >= L[1] && lt < L[2], retrieval: lt >= L[2] && lt < L[3], generation: lt >= L[3] && lt < L[4] };
      var c = chain(lt, { hi: hi });
      var over = c.over + stageTags(lt, inA(lt, L[1]), inA(lt, L[2]), inA(lt, L[3]));
      over += pill(-252, 140, 'never indexed, or cut badly', 'violet', inA(lt, L[1] + 1));
      over += pill(-84, 140, 'missed the top K', 'violet', inA(lt, L[2] + 1));
      over += pill(140, 140, 'in the prompt, used badly', 'violet', inA(lt, L[3] + 1));
      over += rail('Each stage needs a different fix.', 'mint', inA(lt, L[4]), 2);
      var pk = loop(c.k[0].pts, lt, L[1], L[2], 1.1, 'write') + loop(c.k[1].pts, lt, L[1] + .5, L[2], 1.1, 'write') +
        loop(c.k[2].pts, lt, L[2], L[3], 1.1, 'heavy') + loop(c.k[3].pts, lt, L[3], L[4], 1.1, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    diagnose: function (lt, L, E2) {
      var a = D.Connect(R.lens, R.vdb, { variant: 'solid' }), b = D.Connect(R.vdb, R.pod, { variant: 'solid' });
      var verdict = lt >= L[3];
      var ents = D.Lens({ x: R.lens.x, y: R.lens.y, highlight: lt < L[1] }) + D.VectorDB({ x: R.vdb.x, y: R.vdb.y, hit: ['#efb041'], highlight: verdict && lt < L[4] }) +
        D.Podium({ x: R.pod.x, y: R.pod.y, highlight: lt >= L[1] && lt < L[3] });
      var over = name(R.lens, 'diagnose.py', 'eye') + name(R.vdb, 'Hybrid search', 'database') + name(R.pod, 'Ranks', 'zap');
      over += pill(R.pod.x + 150, R.pod.y - 60, 'keyword · vector · hybrid', 'sand', inA(lt, L[1]));
      over += pill(R.pod.x + 150, R.pod.y - 26, 'expected doc: rank 15', 'danger', inA(lt, L[2]));
      over += pill(R.pod.x + 150, R.pod.y + 8, 'the model sees: the top 4', 'sand', inA(lt, L[2] + 1));
      over += rail('Which stage failed?', 'ink', inA(lt, L[2] + 1.6) * outA(lt, L[3]), 0);
      over += rail('Retrieval. A stricter prompt cannot fix it.', 'mint', inA(lt, L[3]), 0);
      over += pill(-200, 150, 'in the top 4 and still wrong? then the prompt', 'violet', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[0] + .4, 99, 1.2, 'req') + loop(b.pts, lt, L[1], 99, 1.2, 'heavy');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L, E2) {
      var n = Math.min(9, Math.floor(cl((lt - L[1]) / Math.max(1, L[2] - L[1])) * 6) + (lt >= L[2] ? 4 : 0));
      var ents = D.Ledger({ x: N.log.x, y: N.log.y, rows: n, highlight: lt >= L[1] });
      var over = name(N.log, 'Bad answers, with stages', 'file');
      over += pill(160, -40, 'answer 1: retrieval', 'sand', inA(lt, L[1]));
      over += pill(160, -6, 'answer 2: ingest', 'sand', inA(lt, L[1] + .8));
      over += pill(160, 28, 'answer 3: retrieval', 'sand', inA(lt, L[1] + 1.6));
      over += pill(160, 76, 'after ten: the weak stage shows', 'mint', inA(lt, L[2]));
      over += pill(160, 110, '(example log)', 'plain', inA(lt, L[1] + 1.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L, E2) {
      var c = chain(lt, { hi: {} });
      var over = c.over;
      over += rail('You cannot plan your way to every failure.', 'ink', inA(lt, L[0]), 0);
      over += pill(-230, 140, 'a study of RAG projects: check it in real use', 'sand', inA(lt, L[1]));
      over += pill(200, 140, 'most failures come from real questions', 'violet', inA(lt, L[2]));
      over += rail('Keep the logs, and read them.', 'mint', inA(lt, L[3]), 2);
      var pk = loop(c.k[4].pts, lt, 0, 99, 1.3, 'req') + loop(c.k[3].pts, lt, .6, 99, 1.3, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var hi = { ingest: lt >= L[1] && lt < L[1] + 1, retrieval: lt >= L[1] + 1 && lt < L[3], generation: lt >= L[1] + 2 && lt < L[2] };
      var c = chain(lt, { hi: hi });
      var over = c.over + stageTags(lt, inA(lt, L[1]), inA(lt, L[1] + 1), inA(lt, L[1] + 2));
      over += rail('When the bot is wrong, which part do you fix first?', 'ink', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('The stage that failed', 'mint', inA(lt, L[1]), 2);
      over += pill(110, 140, 'check retrieval before the prompt', 'violet', inA(lt, L[2]));
      over += pill(-252, 140, 'like a chef: each step, in order', 'sand', inA(lt, L[3]));
      over += pill(-252, 174, 'next: ingest, and how it breaks', 'plain', inA(lt, L[4]));
      return { links: c.links, ents: c.ents, packets: '', over: over };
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
    big.innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[0]) / .4).toFixed(3) + '">Find the failing stage</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
