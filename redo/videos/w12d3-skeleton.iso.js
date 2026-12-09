/* House 3D frames for "A walking skeleton, and a router that fails safe" (w12d3-skeleton).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question, built alone, the joins (ask, alone, joins): five parts on one zigzag (U, V, U, V): the router, the
     RAG bot, the agent, the approval gate and the payments. The joins start dashed, then carry the first full run.
   - The analogy (screen): a laptop screen (U) talks to a fake back end; the back end (V) writes the click log.
   - One turn (slice, guard, moral): the user (U) asks the router; the router (V) sends to a stub; the stub (U) writes
     the trace. The RAG bot replaces the stub; an eval table (V of the stub) checks quality.
   - Fails safe (safe): the router model (U) replies to the label match; policy (V), account (U), other (-V).
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var FLAT = {};
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70, -40, -10];                                        // notes on the right
  function note(text, tone, a, r, x) { return fade(P({ x: x || X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, dim) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, dim: dim }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  var BEAT = { ask: 'The question', alone: 'Built alone', joins: 'More tests per part?', screen: 'A fake back end',
    slice: 'One turn', safe: 'Name it: a walking skeleton', guard: 'What it does not prove', moral: 'The moral' };
  var blkAt = function (x, y) { return { x: x, y: y, a: 30, t: 24 }; };
  var stub = function (o, h, dim) { return D.Block({ x: o.x, y: o.y, a: 30, t: 24, mat: 'slab', icon: 'file', highlight: h, dim: dim }); };

  // ---- five parts on one zigzag
  var Z = { route: G.signpost(-280, -42), rag: G.shelf(-168, 14), agent: G.person(-56, -42), gate: G.gate(56, 14), pay: dbAt(168, -42) };
  function parts(lt, o) {
    var v = o.joined ? 'solid' : 'dashed';
    var Lk = { rr: D.Connect(Z.route, Z.rag, { variant: v, busy: o.hot }), ra: D.Connect(Z.rag, Z.agent, { variant: v, busy: o.hot }), ag: D.Connect(Z.agent, Z.gate, { variant: v, busy: o.hot }), gp: D.Connect(Z.gate, Z.pay, { variant: v }) };
    var hi = o.hi || {}, bad = o.bad || {};
    var ents = D.Signpost({ x: Z.route.x, y: Z.route.y, highlight: hi.route, arms: [{ dir: 'U', label: 'policy' }] }) + D.Shelf({ x: Z.rag.x, y: Z.rag.y, highlight: hi.rag }) +
      bot(Z.agent, hi.agent) + D.Gate({ x: Z.gate.x, y: Z.gate.y, state: 'closed', highlight: hi.gate }) + db(Z.pay, hi.pay);
    var lab = function (k, o2, t) { return name(o2, bad[k] ? t + ': fails' : (o.ok ? t + ': tests pass' : t), null, bad[k] ? 'danger' : (o.ok ? 'mint' : 'plain')); };
    var over = lab('route', Z.route, 'Router') + lab('rag', Z.rag, 'RAG') + lab('agent', Z.agent, 'Agent') + lab('gate', Z.gate, 'Approval') + lab('pay', Z.pay, 'Payments');
    return { Lk: Lk, links: joined(Lk), ents: ents, over: over };
  }
  // ---- the analogy
  var Sc = { dev: G.device(-224, -28), back: srvAt(-84, 42), log: G.ledger(56, -28) };
  // ---- one turn
  var T = { user: G.person(-280, -42), route: G.signpost(-140, 28), stub: blkAt(0, -42), log: G.ledger(140, 28), evals: G.table(140, -112, 4, 2) };
  function turn(lt, o) {
    var Lk = { ur: D.Connect(T.user, T.route, {}), rs: D.Connect(T.route, T.stub, {}), sl: D.Connect(T.stub, T.log, {}), se: D.Connect(T.stub, T.evals, { variant: 'dashed' }) };
    var ents = D.Person({ x: T.user.x, y: T.user.y, role: 'customer', face: 'right', highlight: o.hiUser }) +
      D.Signpost({ x: T.route.x, y: T.route.y, highlight: o.hiRoute, arms: [{ dir: 'V', label: 'policy', on: o.hiRoute }, { dir: 'U', label: 'account' }] }) +
      (o.real ? D.Shelf({ x: T.stub.x, y: T.stub.y, highlight: o.hiStub }) : stub(T.stub, o.hiStub)) +
      D.Ledger({ x: T.log.x, y: T.log.y, rows: o.rows || 1, highlight: o.hiLog }) +
      fade(D.Table({ x: T.evals.x, y: T.evals.y, rows: 4, cols: 2, status: ['ok', 'ok', 'bad', 'ok'], highlight: true }), o.evals || 0);
    var over = name(T.user, 'User') + name(T.route, 'Router') + name(T.stub, o.real ? 'The RAG bot' : (o.stubName || 'Stub: fixed text'), null, o.real ? 'mint' : (o.stubTone || 'plain')) +
      name(T.log, 'Trace: one line per turn', null, o.hiLog ? 'mint' : 'plain') + fade(name(T.evals, 'Evals: quality', null, 'mint'), o.evals || 0);
    return { Lk: Lk, links: joined(Lk, { ur: 1, rs: 1, sl: 1, se: o.evals || 0 }), ents: ents, over: over };
  }
  // ---- fails safe
  var R = { llm: G.model(-252, -70), match: G.signpost(-112, 0), pol: G.shelf(28, -70), acc: G.person(28, 70), oth: G.person(-252, 70) };

  var S = {
    ask: function (lt, L) {
      var g = parts(lt, { ok: lt >= L[1], hi: { route: lt >= L[1], rag: lt >= L[1], agent: lt >= L[1], gate: lt >= L[1], pay: lt >= L[1] } });
      var over = g.over + rail('The night before the demo', 'ink', inA(lt, L[0] + .3));
      over += note('Five parts, built alone', 'sand', inA(lt, L[0] + 1.6), 0);
      over += rail('How many fail together?', 'sand', inA(lt, L[1] + 1), 1);
      return { links: g.links, ents: g.ents, packets: '', over: over };
    },
    alone: function (lt, L) {
      var run = lt >= L[2], k = [L[0] + .5, L[0] + 1.6, L[0] + 2.7, L[0] + 3.8, L[0] + 4.9];
      var g = parts(lt, { joined: run, ok: lt >= L[1] && !run, bad: run ? { rag: lt >= L[2] + 1, agent: lt >= L[2] + 1.6, gate: lt >= L[2] + 2.2 } : {},
        hi: { route: lt >= k[0] && lt < k[1], rag: lt >= k[1] && lt < k[2], agent: lt >= k[2] && lt < k[3], gate: lt >= k[3] && lt < k[4], pay: lt >= k[4] && lt < L[1] } });
      var over = g.over;
      over += note('Each part: its own tests', 'mint', inA(lt, L[1] + .3), 0);
      over += note('First full run: at the end', 'sand', inA(lt, L[2] + .2), 1);
      over += note('Each error hides the next', 'danger', inA(lt, L[2] + 2.8), 2);
      over += rail('Which part broke first?', 'danger', inA(lt, L[3]));
      var pk = ride(g.Lk.rr.pts, lt, L[2] + .2, .8, 'req') + ride(g.Lk.ra.pts, lt, L[2] + 1, .8, 'poison');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    joins: function (lt, L) {
      var hot = lt >= L[2];
      var g = parts(lt, { joined: hot, hot: lt >= L[2] + 1.2, ok: true, hi: {} });
      var over = g.over + rail('Obvious fix: more tests per part', 'sand', inA(lt, L[0] + .3));
      over += note('First full run works now?', 'ink', inA(lt, L[1] + .3), 0);
      over += note('Still no', 'danger', inA(lt, L[2] + .2), 1);
      ['A label?', 'A field name?', 'A path?'].forEach(function (t, i) { over += note(t, 'danger', inA(lt, L[2] + 1.4 + i * .8), 2 + i); });
      over += rail('The joins get tested last', 'danger', inA(lt, L[3] + .3), 1);
      var pk = ride(g.Lk.rr.pts, lt, L[2] + .3, .9, 'poison') + ride(g.Lk.ag.pts, lt, L[2] + 1.2, .9, 'poison');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    screen: function (lt, L) {
      var Lk = { db: D.Connect(Sc.dev, Sc.back, { heads: 'both' }), bl: D.Connect(Sc.back, Sc.log, {}) };
      var m = function (k) { return lt >= L[k] + 2.2; };
      var ents = D.Device({ x: Sc.dev.x, y: Sc.dev.y, highlight: lt < L[1] }) + D.Server({ x: Sc.back.x, y: Sc.back.y, units: 2, highlight: lt >= L[2] && lt < L[4] }) +
        D.Ledger({ x: Sc.log.x, y: Sc.log.y, rows: 4, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Sc.dev, 'New bill-pay screen') + name(Sc.back, m(3) ? 'One real service at a time' : (m(2) ? 'Fixed text = the stubs' : 'Fake back end'), null, m(2) ? 'violet' : 'plain') +
        name(Sc.log, m(1) ? 'Click log = the trace' : 'Click log', null, m(1) ? 'violet' : 'plain');
      over += rail('A screen on a fake back end', 'ink', inA(lt, L[0] + .3));
      over += note('Every button works', 'mint', inA(lt, L[1] + .3), 0);
      over += note('Swap = one lesson, one stub', 'violet', inA(lt, L[3] + 2.6), 1);
      over += note('The break: the router is a model', 'sand', inA(lt, L[4] + 1.6), 2);
      over += note('So it gets its own tests', 'danger', inA(lt, L[4] + 4), 3);
      var pk = ride(Lk.db.pts, lt, L[1] + .6, 1, 'req') + ride(Lk.bl.pts, lt, L[1] + 1.6, 1, 'write') + ride(Lk.db.pts, lt, L[2] + .8, 1, 'back', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    slice: function (lt, L) {
      var real = lt >= L[3] + .6;
      var g = turn(lt, { real: real, hiUser: lt < L[1], hiRoute: lt >= L[1] && lt < L[2], hiStub: lt >= L[2] && lt < L[2] + 1.4 || real, hiLog: lt >= L[2] + 1.4 && lt < L[3], rows: lt >= L[3] + 2 ? 2 : 1 });
      var over = g.over + fade(Say({ x: -255, y: -150, text: 'When does AutoPay run?', from: 'person', tail: 'bl', max: 200 }), span(lt, L[0] + .3));
      over += fade(Say({ x: 52, y: -168, text: real ? 'AutoPay runs 3 days before the due date [doc 4].' : 'Policy answers arrive later.', from: 'bot', tail: 'bl', max: 230 }), span(lt, L[2] + .3));
      over += note('Route, message, answer, ms', 'mint', inA(lt, L[2] + 1.6), 0);
      over += note('One part changed', 'violet', inA(lt, L[3] + 1.4), 1);
      var pk = ride(g.Lk.ur.pts, lt, L[0] + 1, 1, 'req') + ride(g.Lk.rs.pts, lt, L[1] + .4, 1, 'req') + ride(g.Lk.sl.pts, lt, L[2] + 1.4, 1, 'write') +
        ride(g.Lk.rs.pts, lt, L[3] + 1.6, 1, 'req') + ride(g.Lk.sl.pts, lt, L[3] + 2.6, 1, 'write');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    safe: function (lt, L) {
      var two = lt >= L[1], safe = lt >= L[2] + .8;
      var Lk = { lm: D.Connect(R.llm, R.match, {}), mp: D.Connect(R.match, R.pol, { variant: 'dashed' }), ma: D.Connect(R.match, R.acc, { variant: 'dashed' }), mo: D.Connect(R.match, R.oth, { variant: safe ? 'solid' : 'dashed' }) };
      var ents = D.Model({ x: R.llm.x, y: R.llm.y, mat: 'orange', highlight: two && !safe }) +
        D.Signpost({ x: R.match.x, y: R.match.y, highlight: lt >= L[2] && !safe, arms: [{ dir: 'V', label: 'policy', on: two && !safe }, { dir: 'U', label: 'account', on: two && !safe }, { dir: '-V', label: 'other', on: safe }] }) +
        D.Shelf({ x: R.pol.x, y: R.pol.y, dim: safe }) + bot(R.acc, false, safe) + D.Person({ x: R.oth.x, y: R.oth.y, role: 'person', face: 'right', highlight: safe });
      var over = name(R.llm, 'Router model') + name(R.match, 'Match the label') + name(R.pol, 'Policy') + name(R.acc, 'Account') + name(R.oth, 'Other: no action', null, safe ? 'mint' : 'plain');
      over += rail('A walking skeleton: end to end, first day', 'ink', inA(lt, L[0] + .3));
      over += fade(Say({ x: -240, y: -150, text: 'This is about policy, or maybe account.', from: 'bot', tail: 'bl', max: 240 }), span(lt, L[1] + .2));
      over += note('Two labels match', 'danger', inA(lt, L[2] + .2), 0);
      over += note('Unclear: other', 'mint', inA(lt, L[2] + 1.2), 1);
      over += rail('A router that fails safe', 'violet', inA(lt, L[3]), 1);
      var pk = ride(Lk.lm.pts, lt, L[1] + .4, 1, 'msg') + ride(Lk.mo.pts, lt, L[2] + 1, 1, 'msg');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var lie = lt >= L[2] && lt < L[3];
      var g = turn(lt, { hiStub: lie, stubName: lie ? 'Stub: "Payment done!"' : 'Stub: fixed text', stubTone: lie ? 'danger' : 'plain', evals: inA(lt, L[3]), rows: 3 });
      var over = g.over + rail('Does the skeleton prove it works?', 'ink', inA(lt, L[0] + .3));
      over += note('Proves: the parts connect', 'mint', inA(lt, L[1] + .3), 0);
      over += note('Not: the quality', 'danger', inA(lt, L[1] + 2.4), 1);
      over += note('A lying stub hides a check', 'danger', inA(lt, L[2] + 1.6), 2);
      over += note('Quality: evals, part by part', 'violet', inA(lt, L[3] + .4), 3);
      var pk = ride(g.Lk.se.pts, lt, L[3] + .8, 1, 'back', true);
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var g = turn(lt, { real: true, hiLog: lt < L[1], rows: 4 });
      var over = g.over;
      over += note('That night never comes', 'mint', inA(lt, L[0] + 2.4), 0);
      over += note('Run it whole first', 'violet', inA(lt, L[1] + .2), 1);
      over += note('Then make it good', 'violet', inA(lt, L[1] + 1.4), 2);
      over += note('Honest stubs, one trace line', 'mint', inA(lt, L[2] + .3), 3);
      over += rail('Next: the RAG bot replaces the policy stub', 'ink', inA(lt, L[3]), 1);
      var pk = ride(g.Lk.ur.pts, lt, L[0] + .4, 1, 'req') + ride(g.Lk.rs.pts, lt, L[0] + 1.3, 1, 'req') + ride(g.Lk.sl.pts, lt, L[0] + 2.3, 1, 'write');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = !FLAT[s.id]; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
