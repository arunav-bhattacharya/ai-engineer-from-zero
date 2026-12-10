/* House 3D frames for "Better RAG, in one picture" (w06d7-review).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pipeline: 'The pipeline in one breath', mechanic: 'A mechanic', search: 'Symptom to stage',
    before: 'Before search', name: 'Symptom, stage, fix', guard: 'Not every technique', moral: 'The moral' };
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
  var span = function (lt, a, b) { return inA(lt, a) * outA(lt, b); };   // shown from a until b
  var LX = -300, RX = 300;  // note columns, clear of every name pill

  // layouts (top-face centres on grid nodes)
  // P: the bot of this week, as on the lesson stage. Customer -(-V, 8)-> App -(U, 8)-> LLM. Retrieval diamond on the left:
  // App -(-U, 7)-> Filter -(-V, 7)-> Hybrid search -(U, 7)-> Reranker -(V, 7)-> App. Docs feed hybrid search along U (8 cells).
  // The log book sits under the app; the compare table stands at the lower left. Neither has a link.
  var PL = { cust: G.person(168, -56), app: G.app(56, 0), llm: G.model(168, 56), gate: G.gate(-42, -49), vdb: G.vdb(-140, 0),
    rr: G.funnel(-42, 49), log: G.ledger(56, 112), docs: G.docs(-252, -56), tbl: G.table(-252, 98, 3, 3),
    watch: G.stopwatch(294, 91), coins: G.coins(294, -42, 2) };
  // A: the interview. An interviewer on the left; the six pieces of the week in two rows of three on the right.
  var AK = { who: G.person(-280, 14), vdb: G.vdb(-98, -35), rw: G.model(42, -35), rr: G.funnel(182, -35),
    gate: G.gate(-98, 77), cite: G.app(42, 77), log: G.ledger(182, 77) };
  // M: the mechanic. Mechanic and toolbox on the left; a signpost points each noise to one part.
  var MK = { mech: G.person(-252, -14), box: G.tool(-168, 42), post: G.signpost(-14, -42) };
  // N: three stages in a zigzag: Ingest -(U, 8)-> Retrieval -(V, 8)-> Generation.
  var NK = { ing: G.docs(-112, -14), ret: G.vdb(0, 42), gen: G.model(112, -14) };

  // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it (in ents), over the ring
  function pipe(lt, o) {  // the bot of layout P
    o = o || {}; var h = o.hi || {}, on = o.rr !== false, dim = o.dim || {};
    var k = {
      ca: D.Connect(PL.cust, PL.app, { heads: 'both', variant: 'solid' }), al: D.Connect(PL.app, PL.llm, { heads: 'both', variant: 'solid' }),
      ag: D.Connect(PL.app, PL.gate, { heads: 'both', variant: dim.gate ? 'dashed' : 'solid' }),
      gv: D.Connect(PL.gate, PL.vdb, { heads: 'both', variant: dim.gate ? 'dashed' : 'solid' }),
      vr: D.Connect(PL.vdb, PL.rr, { variant: on && !dim.rr ? 'solid' : 'dashed' }), ra: D.Connect(PL.rr, PL.app, { variant: on && !dim.rr ? 'solid' : 'dashed' })
    };
    if (o.docs) k.dv = D.Connect(PL.docs, PL.vdb, { variant: 'solid' });
    var ents = (o.docs ? D.Docs({ x: PL.docs.x, y: PL.docs.y, count: 6, highlight: h.docs }) : '') +
      D.VectorDB({ x: PL.vdb.x, y: PL.vdb.y, highlight: h.vdb, hit: o.hit ? [o.hit] : null }) +
      D.Gate({ x: PL.gate.x, y: PL.gate.y, state: 'open', highlight: h.gate, dim: dim.gate }) + k.ag.svg + k.gv.svg +
      D.Funnel({ x: PL.rr.x, y: PL.rr.y, in: 7, out: o.out == null ? 2 : o.out, highlight: h.rr, dim: dim.rr }) +
      D.App({ x: PL.app.x, y: PL.app.y, highlight: h.app }) +
      D.Ledger({ x: PL.log.x, y: PL.log.y, rows: o.rows == null ? 5 : o.rows, fresh: !!o.fresh, highlight: h.log }) +
      D.Model({ x: PL.llm.x, y: PL.llm.y, mat: 'blue', highlight: h.llm, glow: h.llm, dim: dim.llm }) +
      D.Person({ x: PL.cust.x, y: PL.cust.y, role: 'customer', face: 'left', highlight: h.cust }) +
      (o.tbl ? fade(D.Table({ x: PL.tbl.x, y: PL.tbl.y, rows: 3, cols: 3, status: o.tstat || null, highlight: h.tbl }), o.tbl) : '');
    var tone = function (id) { return h[id] ? 'mint' : 'plain'; };
    var over = name(PL.cust, 'Customer', 'user', tone('cust')) + name(PL.app, 'Your app', 'server', tone('app')) + name(PL.llm, 'LLM', 'zap', tone('llm')) +
      name(PL.gate, 'Filter by user', 'shield', tone('gate')) + name(PL.vdb, 'Hybrid search', 'database', tone('vdb')) +
      name(PL.rr, 'Reranker', 'zap', tone('rr')) + name(PL.log, 'Log', 'file', tone('log')) +
      (o.docs ? name(PL.docs, 'Docs', 'file', tone('docs')) : '') + (o.tbl ? fade(name(PL.tbl, 'compare.py', 'file', tone('tbl')), o.tbl) : '');
    var links = Object.keys(k).map(function (x) { return x === 'ag' || x === 'gv' ? '' : k[x].svg; }).join('');  // gate links go in ents
    return { k: k, links: links, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E2) {
      var show = function (i) { return inA(lt, L[1] + i * .35); };
      var ents = D.Person({ x: AK.who.x, y: AK.who.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        fade(D.VectorDB({ x: AK.vdb.x, y: AK.vdb.y }), show(0)) + fade(D.Model({ x: AK.rw.x, y: AK.rw.y, mat: 'blue' }), show(1)) +
        fade(D.Funnel({ x: AK.rr.x, y: AK.rr.y, in: 7, out: 2 }), show(2)) + fade(D.Gate({ x: AK.gate.x, y: AK.gate.y, state: 'open' }), show(3)) +
        fade(D.App({ x: AK.cite.x, y: AK.cite.y }), show(4)) + fade(D.Ledger({ x: AK.log.x, y: AK.log.y, rows: 5 }), show(5));
      var q = lt >= L[2];
      var nm = function (o, i, text) { return fade(name(o, text, q ? 'eye' : 'check', q ? 'sand' : 'mint'), show(i)); };
      var over = name(AK.who, 'Interviewer', 'user');
      over += fade(Say({ x: AK.who.x + 50, y: AK.who.y - 96, text: 'How do you improve a basic RAG bot?', tone: 'ask', tail: 'bl', max: 190 }), inA(lt, L[0] + .4));
      over += nm(AK.vdb, 0, 'Hybrid search') + nm(AK.rw, 1, 'Rewrite') + nm(AK.rr, 2, 'Reranker') + nm(AK.gate, 3, 'Filter by user') +
        nm(AK.cite, 4, 'Citation check') + nm(AK.log, 5, 'Log');
      over += rail('you built every piece in Better RAG', 'sand', span(lt, L[1], L[2]), 0);
      over += rail('An answer goes wrong. Which piece do you fix?', 'ink', inA(lt, L[2]), 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    pipeline: function (lt, L, E2) {
      var hi = {};
      if (lt >= L[1] && lt < L[2]) hi.tbl = true; else if (lt >= L[2] && lt < L[3]) { if (lt < L[2] + 1.6) hi.llm = true; else if (lt < L[2] + 3) hi.gate = true; else hi.vdb = true; }
      else if (lt >= L[3] && lt < L[4]) hi.rr = true; else if (lt >= L[4]) { hi.llm = lt < L[4] + 2.4; hi.log = lt >= L[4] + 2.4; }
      var p = pipe(lt, { hi: hi, docs: true, tbl: inA(lt, L[1]), rows: lt >= L[4] + 2.4 ? 6 : 5, fresh: lt >= L[4] + 2.4, hit: hi.vdb ? '#9fd28f' : null });
      var over = p.over;
      over += rail('the pipeline, in one breath', 'ink', span(lt, L[0], L[1]), 0);
      over += rail('measure first: 20 to 30 labeled questions, from real logs', 'sand', span(lt, L[1], L[2]), 0);
      over += rail('rewrite · filter by user · BM25 + vectors, fused by RRF', 'violet', span(lt, L[2], L[3]), 0);
      over += rail('rerank if the numbers say so · refuse when nothing is close', 'violet', span(lt, L[3], L[4]), 0);
      over += rail('answer with chunk ids · check the ids in code · log', 'mint', inA(lt, L[4]), 0);
      var pk = ride(p.k.ca.pts, lt, L[2] - .2, .9, 'req') + ride(p.k.al.pts, lt, L[2] + .6, .8, 'msg', false, 'rect') +
        ride(p.k.ag.pts, lt, L[2] + 1.6, .7, 'req') + ride(p.k.gv.pts, lt, L[2] + 2.3, .7, 'req') + loop(p.k.dv.pts, lt, L[2] + 3, L[3] - .2, 1, 'heavy') +
        ride(p.k.vr.pts, lt, L[3] + .2, .9, 'heavy') + ride(p.k.ra.pts, lt, L[3] + 1.2, .9, 'heavy') +
        ride(p.k.al.pts, lt, L[4] + .1, .8, 'msg', false, 'rect') + ride(p.k.al.pts, lt, L[4] + 1, .8, 'back', true) + ride(p.k.ca.pts, lt, L[4] + 1.9, .9, 'back', true);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    mechanic: function (lt, L, E2) {
      var sq = lt >= L[1] && lt < L[1] + 2, ck = lt >= L[1] + 2 && lt < L[2];
      var ents = D.Person({ x: MK.mech.x, y: MK.mech.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Tool({ x: MK.box.x, y: MK.box.y, mat: 'green' }) +
        fade(D.Signpost({ x: MK.post.x, y: MK.post.y, highlight: lt >= L[1] && lt < L[3],
          arms: [{ dir: 'V', on: sq || lt >= L[2] }, { dir: 'U', on: ck || lt >= L[2] }] }), inA(lt, L[1]));
      var over = name(MK.mech, 'Mechanic', 'user') + name(MK.box, 'Toolbox', 'file') + fade(name(MK.post, 'Which part?', 'eye', 'sand'), inA(lt, L[1]));
      over += fade(Say({ x: MK.post.x + 4, y: MK.post.y - 74, text: 'squeal!', tone: 'note', tail: 'bl' }), span(lt, L[1], L[1] + 2));
      over += fade(Say({ x: MK.post.x + 4, y: MK.post.y - 74, text: 'clunk!', tone: 'note', tail: 'bl' }), span(lt, L[1] + 2, L[2]));
      over += pill(110, -96, 'squeal → brakes', 'sand', inA(lt, L[1] + .4));
      over += pill(110, 30, 'clunk → suspension', 'sand', inA(lt, L[1] + 2.2));
      over += rail('one noise → one part → its own fix', 'ink', inA(lt, L[2]), 0);
      over += pill(RX - 20, 74, 'noise = symptom', 'violet', inA(lt, L[3]));
      over += pill(RX - 20, 108, 'part = stage', 'violet', inA(lt, L[3] + .6));
      over += pill(RX - 20, 142, 'fix = the fix for that stage', 'violet', inA(lt, L[3] + 1.2));
      over += rail('A symptom points to a stage.', 'mint', inA(lt, L[3] + 1.8), 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    search: function (lt, L, E2) {
      var at = function (i) { return lt >= L[i] && (i === 4 || lt < L[i + 1]); };
      var hi = { vdb: at(0), rr: at(1), llm: at(2), gate: at(3), app: at(4) };
      var p = pipe(lt, { hi: hi, hit: at(0) ? '#9fd28f' : null });
      var over = p.over;
      var row = [['missed exact codes', 'add BM25, fuse with RRF'], ['the right chunk at rank 8', 'retrieve wider, then rerank'],
        ['follow-ups fail', 'a standalone rewrite'], ['off-topic answers', 'a similarity gate + an exact refusal'],
        ['invented sources', 'a citation check in code']];
      row.forEach(function (r, i) {
        var a = i === 4 ? inA(lt, L[i]) : span(lt, L[i], L[i + 1]);
        over += rail('symptom: ' + r[0], 'danger', a, 0) + rail('fix: ' + r[1], 'mint', a * inA(lt, L[i] + 1.2), 2);
      });
      var pk = at(0) ? loop(p.k.gv.pts, lt, L[0], L[1], 1.1, 'heavy', true) : '';
      if (at(1)) pk += loop(p.k.vr.pts, lt, L[1], L[2], 1.1, 'heavy') + loop(p.k.ra.pts, lt, L[1] + .6, L[2], 1.1, 'heavy');
      if (at(2)) pk += loop(p.k.al.pts, lt, L[2], L[3], 1.1, 'msg', false, 'rect');
      if (at(3)) pk += loop(p.k.ag.pts, lt, L[3], L[4], 1.1, 'req');
      if (at(4)) pk += loop(p.k.al.pts, lt, L[4], 99, 1.1, 'back', true);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    before: function (lt, L, E2) {
      var hi = { vdb: lt >= L[1] && lt < L[2], docs: lt >= L[2] && lt < L[4] || lt >= L[4], gate: lt >= L[4] + 1.6 };
      var p = pipe(lt, { hi: hi, docs: true, hit: hi.vdb ? '#e8a39a' : null });
      var over = p.over;
      over += rail('Now the picture breaks a little.', 'ink', span(lt, L[0], L[1]), 0);
      over += rail('Can a better search find a doc that nobody wrote?', 'ink', span(lt, L[1], L[2]), 0);
      over += rail('No. Some failures happen before search runs.', 'danger', inA(lt, L[2]), 0);
      ['split answers', 'missing docs', 'stale facts', 'two-fact questions', 'leaked docs'].forEach(function (t, i) {
        over += pill(LX, 20 + i * 34, t, 'danger', inA(lt, L[3] + i * .55));
      });
      over += rail('Fix these in ingest, and in permissions.', 'mint', inA(lt, L[4]), 2);
      var pk = lt >= L[2] && lt < L[4] ? loop(p.k.dv.pts, lt, L[2], L[4], 1.2, 'write', false, 'rect') : '';
      if (lt >= L[4] + 1.6) pk += loop(p.k.ag.pts, lt, L[4] + 1.6, 99, 1.2, 'req');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    name: function (lt, L, E2) {
      var a = D.Connect(NK.ing, NK.ret, { variant: 'solid' }), b = D.Connect(NK.ret, NK.gen, { variant: 'solid' });
      var step = lt >= L[1] ? Math.min(2, Math.floor((lt - L[1] - 1.6) / .9)) : -1, fix = lt >= L[2];
      var hi = function (i) { return fix ? i === 1 : step === i; }, dm = function (i) { return fix && i !== 1; };
      var ents = D.Docs({ x: NK.ing.x, y: NK.ing.y, count: 6, highlight: hi(0), dim: dm(0) }) +
        D.VectorDB({ x: NK.ret.x, y: NK.ret.y, highlight: hi(1), dim: dm(1), hit: fix ? ['#9fd28f'] : null }) +
        D.Model({ x: NK.gen.x, y: NK.gen.y, mat: 'blue', highlight: hi(2), dim: dm(2) });
      var nm = function (o, i, text) { return name(o, text, hi(i) ? 'check' : 'zap', hi(i) ? 'mint' : 'plain'); };
      var over = nm(NK.ing, 0, 'Ingest') + nm(NK.ret, 1, 'Retrieval') + nm(NK.gen, 2, 'Generation');
      over += pill(LX + 20, -60, 'symptom: missed exact codes', 'danger', inA(lt, L[1]));
      over += pill(RX - 30, 60, 'fix this stage, and only this one', 'mint', inA(lt, L[2]));
      var pk = loop(a.pts, lt, 0, 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, .6, 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L, E2) {
      var lean = lt >= L[2], cost = lt >= L[1];
      var p = pipe(lt, { hi: { vdb: lean && lt < L[2] + 3, app: lean && lt < L[2] + 3, log: lt >= L[2] + 3 },
        dim: lean ? { rr: true, gate: false } : {}, out: lean ? 0 : 2 });
      var ents = p.ents + (cost ? fade(D.Stopwatch({ x: PL.watch.x, y: PL.watch.y, value: cl((lt - L[1]) / 4) * .6 + .1, highlight: !lean }), inA(lt, L[1])) +
        fade(D.Coins({ x: PL.coins.x, y: PL.coins.y, stacks: [4, 8], highlight: !lean }), inA(lt, L[1] + .5)) : '');
      var over = p.over + (cost ? fade(name(PL.watch, 'latency', 'clock', 'sand'), inA(lt, L[1])) + fade(name(PL.coins, 'cost', 'zap', 'sand'), inA(lt, L[1] + .5)) : '');
      over += rail('every technique, on every bot?', 'danger', span(lt, L[0], L[2]), 0);
      over += pill(LX, 40, 'more moving parts', 'danger', span(lt, L[1] + 1, L[2]));
      over += rail('start with hybrid search and citations', 'mint', inA(lt, L[2]), 0);
      over += rail('Add the rest when your logs show the failure.', 'violet', inA(lt, L[2] + 3), 2);
      var pk = loop(p.k.ca.pts, lt, 0, 99, 1.4, 'req') + (lean ? loop(p.k.gv.pts, lt, L[2], 99, 1.4, 'heavy', true) : loop(p.k.ra.pts, lt, .7, 99, 1.4, 'heavy'));
      return { links: p.links, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var pt = lt >= L[1], ms = lt >= L[2];
      var p = pipe(lt, { hi: { vdb: pt, tbl: ms }, hit: pt ? '#9fd28f' : null, tbl: inA(lt, L[2]), tstat: ms && lt >= L[2] + 1.2 ? ['ok', 'ok', 'ok'] : null });
      var over = p.over;
      over += rail('An answer goes wrong. Which piece do you fix?', 'ink', inA(lt, L[0]), 0);
      over += pill(RX - 30, 140, 'the one the symptom points to', 'mint', inA(lt, L[1]));
      over += rail('Fix that stage. Measure the change.', 'mint', inA(lt, L[2]), 2);
      over += pill(RX - 30, 174, 'next: Why gut feel fails', 'plain', inA(lt, L[3]));
      var pk = loop(p.k.gv.pts, lt, L[1], 99, 1.3, 'heavy', true) + (ms ? loop(p.k.ca.pts, lt, L[2], 99, 1.3, 'req') : '');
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
    big.innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[0]) / .4).toFixed(3) + '">Symptom, stage, fix</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
