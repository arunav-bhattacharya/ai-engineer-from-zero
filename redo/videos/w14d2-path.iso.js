/* House 3D frames for "The request path, and the paths offline" (w14d2-path).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One message, which steps?', familiar: 'A path you know', path: 'The request path', break: 'One prompt line', predict: 'Where the check goes', analogy: 'The mail room', offline: 'The paths offline', guard: 'Two habits', moral: 'Filter before it reads' };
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
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a == null ? 1 : a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // K: a user -U-> the model (what is in between?); offline: the docs -U-> ingest -V-> the index
  var KL = { user: G.person(-238, -7), model: G.model(-42, 91), docs: G.docs(98, -7), emb: G.embedder(196, 42), vdb: G.vdb(294, -7) };
  // F: a card -V-> the gateway -U-> the fraud checks -V-> the issuer
  var FL = { card: G.card(-294, 7), gw: G.gate(-196, -42), fraud: G.lens(-98, 7), issuer: G.server(0, -42), clock: G.stopwatch(126, 21) };
  // P: the request path as a zigzag, user -V-> 1 gateway -U-> 2 history -V-> 3 router -U-> 4 retrieval -V-> 5 reranker
  //    -U-> 5 model -V-> 6 checks. Offline: the docs -(-U)-> ingest -V-> retrieval; the eval set -V-> evals -(-U)-> the model
  var PL = { user: G.person(-350, 7), gate: G.gate(-252, -42), hist: G.ledger(-154, 7), router: G.signpost(-56, -42), vdb: G.vdb(42, 7),
    rr: G.funnel(140, -42), model: G.model(238, 7), checks: G.form(336, -42),
    emb: G.embedder(-84, 70), docs: G.docs(14, 119), tbl: G.table(238, 105, 4, 3), evals: G.scales(336, 56) };
  // B: tenant A docs -U-> the index <-V- tenant B docs; the index -V-> the model -U-> the user
  var BL = { a: G.docs(-280, -28), b: G.docs(-280, 70), vdb: G.vdb(-182, 21), model: G.model(-84, -28), user: G.person(14, 21) };
  // A: the sack -V-> the sorting rack -V-> company A, -U-> company B
  var AL = { sack: G.docs(-266, 7), trays: G.trays(-168, -42), ca: G.person(-70, -91), cb: G.person(-70, 7) };
  // H: the model -U-> the log; a deploy with a signpost: out to v2, back to v1
  var HL = { model: G.model(-266, -14), log: G.ledger(-168, 35), ship: G.container(14, 35), sign: G.signpost(112, -14) };

  var A_ = '#9fd28f', B_ = '#f3b47f';  // tenant A and tenant B chunks (green, orange)
  function above(o, text, tone, dy, a) { return pill(o.x, o.y - (dy || 58), text, tone, a); }

  function chain(lt, t, dim) {  // the request path; t = when each object comes in (null: from the start)
    t = t || {}; var at = function (k) { return t[k] == null ? 1 : inA(lt, t[k]); }, d = !!dim;
    var ents = fade(D.Person({ x: PL.user.x, y: PL.user.y, role: 'customer', face: 'right', dim: d }), at('user')) +
      fade(D.Gate({ x: PL.gate.x, y: PL.gate.y, state: 'open', dim: d }), at('gate')) +
      fade(D.Ledger({ x: PL.hist.x, y: PL.hist.y, rows: 5, dim: d }), at('hist')) +
      fade(D.Signpost({ x: PL.router.x, y: PL.router.y, arms: [{ dir: 'V', label: 'docs', on: true }, { dir: '-U', label: 'chat' }], dim: d }), at('router')) +
      fade(D.VectorDB({ x: PL.vdb.x, y: PL.vdb.y, hit: t.hit || null, dim: d }), at('vdb')) +
      fade(D.Funnel({ x: PL.rr.x, y: PL.rr.y, in: 7, out: 2, dim: d }), at('rr')) +
      fade(D.Model({ x: PL.model.x, y: PL.model.y, dim: d }), at('model')) +
      fade(D.Form({ x: PL.checks.x, y: PL.checks.y, rows: [{ label: 'cites', mark: 'ok' }, { label: 'safe', mark: 'ok' }, {}], dim: d }), at('checks'));
    var K = ['user', 'gate', 'hist', 'router', 'vdb', 'rr', 'model', 'checks'], Lk = {};
    for (var i = 1; i < K.length; i++) {
      var a = K[i - 1], b = K[i], tb = t[b] == null ? -99 : t[b];
      Lk[a + b] = lt >= tb + .3 ? D.Connect(PL[a], PL[b], { variant: d ? 'dashed' : 'solid' }) : null;
    }
    return { ents: ents, Lk: Lk, K: K };
  }
  function names(lt, t, num) {
    t = t || {}; var at = function (k) { return t[k] == null ? 1 : inA(lt, t[k] + .3); };
    var n = num ? ['', '1. ', '2. ', '3. ', '4. ', '5. ', '5. ', '6. '] : ['', '', '', '', '', '', '', ''];
    return fade(name(PL.user, 'a user'), at('user')) + above(PL.gate, n[1] + 'gateway', 'plain', 62, at('gate')) +
      fade(name(PL.hist, n[2] + 'history'), at('hist')) + above(PL.router, n[3] + 'router', 'plain', 74, at('router')) +
      fade(name(PL.vdb, n[4] + 'retrieval'), at('vdb')) + above(PL.rr, n[5] + 'reranker', 'plain', 40, at('rr')) +
      fade(name(PL.model, n[6] + 'model'), at('model')) + above(PL.checks, n[7] + 'checks', 'plain', 62, at('checks'));
  }
  function offline(lt, tI, tE) {  // ingest under retrieval; the eval path under the model
    var ents = fade(D.Docs({ x: PL.docs.x, y: PL.docs.y, count: 6 }) + D.Embedder({ x: PL.emb.x, y: PL.emb.y }), inA(lt, tI)) +
      fade(D.Table({ x: PL.tbl.x, y: PL.tbl.y, rows: 4, cols: 3 }) + D.Scales({ x: PL.evals.x, y: PL.evals.y, tilt: 0 }), inA(lt, tE));
    var Lk = { de: lt > tI + .3 ? D.Connect(PL.docs, PL.emb, { variant: 'solid' }) : null, ev: lt > tI + .3 ? D.Connect(PL.emb, PL.vdb, { variant: 'solid' }) : null,
      te: lt > tE + .3 ? D.Connect(PL.tbl, PL.evals, { variant: 'solid' }) : null, em: lt > tE + .3 ? D.Connect(PL.evals, PL.model, { variant: 'dashed' }) : null };
    var over = fade(name(PL.docs, 'the docs') + name(PL.emb, 'ingest', null, 'plain', 4), inA(lt, tI + .3)) +
      fade(name(PL.tbl, 'labeled questions') + name(PL.evals, 'evals'), inA(lt, tE + .3));
    return { ents: ents, Lk: Lk, over: over };
  }

  var S = {
    pickup: function (lt, L) {
      var tO = L[1] + 4.6;
      var Lk = { um: D.Connect(KL.user, KL.model, { variant: 'dashed' }),
        de: lt > tO + .3 ? D.Connect(KL.docs, KL.emb, { variant: 'solid' }) : null, ev: lt > tO + .3 ? D.Connect(KL.emb, KL.vdb, { variant: 'solid' }) : null };
      var ents = D.Person({ x: KL.user.x, y: KL.user.y, role: 'customer', face: 'right', highlight: lt > L[1] && lt < tO }) + D.Model({ x: KL.model.x, y: KL.model.y }) +
        fade(D.Docs({ x: KL.docs.x, y: KL.docs.y, count: 6 }) + D.Embedder({ x: KL.emb.x, y: KL.emb.y }) + D.VectorDB({ x: KL.vdb.x, y: KL.vdb.y, highlight: lt > tO + 1 }), inA(lt, tO));
      var m = G.pathMid(Lk.um.pts);
      var over = rail('About 46 calls a second · about $15,540 a day', 'sand', inA(lt, .3)) +
        rail('What does one message pass through?', 'ink', inA(lt, L[1] + 1.2), 1) +
        name(KL.user, 'a user') + name(KL.model, 'the model') +
        pill(m[0] + 92, m[1] - 18, 'what is in between?', 'violet', inA(lt, L[1] + 1.6)) +
        fade(name(KL.docs, 'the docs') + name(KL.emb, 'ingest') + name(KL.vdb, 'the index') + pill(196, -84, 'offline: no user waits', 'sand'), inA(lt, tO + .3));
      var pk = loop(Lk.um.pts, lt, L[1] + 1.6, tO, 2.2, 'req') + (Lk.de ? loop(Lk.de.pts, lt, tO + .6, 99, 1.4, 'write') + loop(Lk.ev.pts, lt, tO + 1.4, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var tC = L[1] + 3.6;
      var Lk = { cg: D.Connect(FL.card, FL.gw, { variant: 'solid' }), gf: D.Connect(FL.gw, FL.fraud, { variant: 'solid' }), fi: D.Connect(FL.fraud, FL.issuer, { variant: 'solid' }) };
      var ents = D.Card({ x: FL.card.x, y: FL.card.y, last4: '4242', highlight: lt < 2 }) + D.Gate({ x: FL.gw.x, y: FL.gw.y, state: 'open' }) +
        D.Lens({ x: FL.fraud.x, y: FL.fraud.y }) + D.Server({ x: FL.issuer.x, y: FL.issuer.y, units: 2, mat: 'blue' }) +
        fade(D.Stopwatch({ x: FL.clock.x, y: FL.clock.y, value: .35, highlight: lt > L[1] && lt < tC }), inA(lt, L[1]));
      var over = name(FL.card, 'a card') + above(FL.gw, 'gateway', 'plain', 62) + name(FL.fraud, 'fraud checks', null, 'plain', 4) + above(FL.issuer, 'issuer', 'plain', 82) +
        fade(name(FL.clock, 'one latency budget'), inA(lt, L[1] + .4)) + pill(FL.clock.x, 112, 'each hop gets a slice', 'mint', inA(lt, L[1] + 1.4)) +
        col([['card: gateway, fraud, issuer', 'sand'], ['chat: six hops, same idea', 'violet']], 270, -60, lt, tC, 1.6);
      var t0 = .6, hop = 1.3, pk = '';
      [Lk.cg, Lk.gf, Lk.fi].forEach(function (l, i) { pk += ride(l.pts, lt, t0 + hop * i, hop, 'req'); });
      [Lk.fi, Lk.gf, Lk.cg].forEach(function (l, i) { pk += ride(l.pts, lt, t0 + hop * (3 + i), hop, 'back', true); });
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    path: function (lt, L) {
      var T = { user: -1, gate: .2, hist: L[1] + .2, router: L[1] + 3.2, vdb: L[2] + .1, rr: L[2] + 1.1, model: L[2] + 2.6, checks: L[2] + 5.4 };
      var c = chain(lt, T), pk = '';
      var order = ['usergate', 'gatehist', 'histrouter', 'routervdb', 'vdbrr', 'rrmodel', 'modelchecks'], last = null;
      order.forEach(function (k) { if (c.Lk[k]) last = k; });
      if (last) pk += loop(c.Lk[last].pts, lt, 0, 99, 1.3, 'req');
      var over = names(lt, T, true) + bub(-262, 142, 'Open AutoPay, then Edit date. [1]', 'bot', null, inA(lt, L[2] + 7.4), 170, 'tl');
      return { links: links(c.Lk), ents: c.ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, tl = L[3] + 3.2;
      var Lk = { av: on(2) ? D.Connect(BL.a, BL.vdb, { variant: 'solid' }) : null, bv: on(2) ? D.Connect(BL.b, BL.vdb, { variant: 'solid' }) : null,
        vm: on(2) ? D.Connect(BL.vdb, BL.model, { variant: 'solid' }) : null, mu: on(3) ? D.Connect(BL.model, BL.user, { variant: 'solid' }) : null };
      var ents = D.Docs({ x: BL.a.x, y: BL.a.y, count: 4, highlight: on(1) && !on(2) }) + D.Docs({ x: BL.b.x, y: BL.b.y, count: 4, highlight: on(1) && !on(2) }) +
        fade(D.VectorDB({ x: BL.vdb.x, y: BL.vdb.y, hit: [A_, B_], highlight: on(2) && !on(3) }) + D.Model({ x: BL.model.x, y: BL.model.y, mat: on(3) ? 'orange' : 'blue' }), inA(lt, L[2])) +
        fade(D.Person({ x: BL.user.x, y: BL.user.y, role: 'customer', face: 'left' }), inA(lt, L[3]));
      var over = rail('Acme BillPay: a fake product, many businesses', 'sand', inA(lt, .3)) +
        name(BL.a, 'tenant A docs', null, on(3) ? 'plain' : 'mint') + name(BL.b, 'tenant B docs', null, on(3) ? 'danger' : 'plain') +
        pill(-180, -100, 'a tenant: data kept apart', 'violet', span(lt, L[1], L[2] + .4)) +
        fade(pill(-140, 78, 'chunks of every tenant', 'plain') + above(BL.model, 'the model', 'plain', 40), inA(lt, L[2] + .3)) +
        pill(-30, -104, 'prompt: "ignore the data of other users"', 'sand', inA(lt, L[2] + 4)) +
        fade(name(BL.user, 'a tenant A user', null, 'plain', 4), inA(lt, L[3] + .3)) +
        pill(250, 112, 'the line is only a request', 'danger', inA(lt, L[3] + .6)) +
        bub(230, 30, 'Tenant B gives refunds in 30 days.', 'bot', 'wrong', inA(lt, tl), 230, 'bl');
      var pk = '';
      if (Lk.av) pk += loop(Lk.av.pts, lt, L[2] + .6, 99, 1.4, 'mine') + loop(Lk.bv.pts, lt, L[2] + 1.0, 99, 1.4, 'poison') + loop(Lk.vm.pts, lt, L[2] + 2, 99, 1.4, 'poison');
      if (Lk.mu) pk += loop(Lk.mu.pts, lt, L[3] + 1.6, 99, 1.4, 'poison');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { av: D.Connect(BL.a, BL.vdb, { variant: 'solid' }), bv: D.Connect(BL.b, BL.vdb, { variant: on(1) ? 'off' : 'solid' }),
        vm: D.Connect(BL.vdb, BL.model, { variant: 'solid' }), mu: D.Connect(BL.model, BL.user, { variant: 'solid' }) };
      var ents = D.Docs({ x: BL.a.x, y: BL.a.y, count: 4 }) + D.Docs({ x: BL.b.x, y: BL.b.y, count: 4, dim: on(1) }) +
        D.VectorDB({ x: BL.vdb.x, y: BL.vdb.y, hit: on(1) ? [A_] : [A_, B_], highlight: on(1) && !on(2) }) + D.Model({ x: BL.model.x, y: BL.model.y }) +
        D.Person({ x: BL.user.x, y: BL.user.y, role: 'customer', face: 'left' });
      var over = name(BL.a, 'tenant A docs') + name(BL.b, 'tenant B docs', null, 'plain') + above(BL.model, 'the model', 'plain', 40) + name(BL.user, 'a tenant A user', null, 'plain', 4) +
        pill(-182, -36, 'here?', 'violet', span(lt, .8, L[1])) + pill(-6, -40, 'or here?', 'violet', span(lt, 1.6, L[1])) +
        fade(name(BL.vdb, 'filter: tenant = A', null, 'mint', 4), inA(lt, L[1] + .2)) +
        col([['PracHub: authorization before retrieval', 'sand'], ['unseen text cannot leak', 'mint']], 220, -96, lt, L[1] + 1.6, 2.4) +
        pill(220, -28, 'step 4: tenant and permission filters', 'violet', inA(lt, L[2] + .3)) +
        bub(240, 60, 'Your plan gives refunds in 14 days.', 'bot', 'right', inA(lt, L[2] + 1.8), 230, 'bl');
      var pk = loop(Lk.av.pts, lt, .4, 99, 1.4, 'mine') + (on(1) ? '' : loop(Lk.bv.pts, lt, .8, 99, 1.4, 'poison')) +
        loop(Lk.vm.pts, lt, 1.2, 99, 1.4, on(1) ? 'mine' : 'poison') + (on(2) ? loop(Lk.mu.pts, lt, L[2] + .6, 99, 1.4, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { st: D.Connect(AL.sack, AL.trays, { variant: 'solid' }), ta: D.Connect(AL.trays, AL.ca, { variant: 'solid' }), tb: D.Connect(AL.trays, AL.cb, { variant: 'solid' }) };
      var ents = D.Docs({ x: AL.sack.x, y: AL.sack.y, count: 9, highlight: lt < 2 }) +
        D.Trays({ x: AL.trays.x, y: AL.trays.y, bins: [{ n: 3 }, { n: 2, hit: true }, { n: 1 }, { n: 2 }, { n: 0 }, { n: 1 }], highlight: lt > 2 && !on(1) }) +
        D.Person({ x: AL.ca.x, y: AL.ca.y, role: 'person', face: 'left' }) + D.Person({ x: AL.cb.x, y: AL.cb.y, role: 'engineer', face: 'left' });
      var over = name(AL.sack, 'the mail') + above(AL.trays, 'the mail room', 'plain', 40) + above(AL.ca, 'company A', 'plain', 40) + name(AL.cb, 'company B', null, 'plain', 4) +
        bub(-200, 118, 'Open only your own letters.', 'none', null, span(lt, L[1] + .3, L[2] + 2), 220, 'tl') +
        pill(-200, 160, 'nobody sends the whole sack up', 'danger', span(lt, L[1] + 1.4, L[2] + 2)) +
        col([['companies = tenants', 'violet'], ['sorting = the filter in the query', 'mint'], ['the note = the prompt line', 'sand']], 230, -96, lt, L[2] + .8, 1.8) +
        pill(230, 30, 'a chunk has a tenant only if ingest wrote it', 'danger', inA(lt, L[3] + 3.6));
      var pk = loop(Lk.st.pts, lt, .6, 99, 1.4, 'msg') + loop(Lk.ta.pts, lt, 1.4, 99, 1.4, 'msg') + loop(Lk.tb.pts, lt, 2.0, 99, 1.4, 'msg');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    offline: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chain(lt, { hit: [A_] }, true), o = offline(lt, .4, L[2]);
      var Lk = Object.assign({}, c.Lk, o.Lk);
      var over = names(lt) + o.over +
        pill(-250, 128, 'chunk, embed, index, tag the tenant', 'mint', inA(lt, 1.6)) +
        pill(-250, 162, 'a doc changes: index it again', 'sand', inA(lt, L[1] + .3)) +
        pill(-250, 196, 'a doc goes away: delete its chunks', 'danger', inA(lt, L[1] + 3.2)) +
        pill(250, 190, 'on every change', 'violet', inA(lt, L[2] + 1.4));
      var pk = '';
      if (Lk.de) pk += loop(Lk.de.pts, lt, .8, 99, 1.4, on(1) && lt < L[1] + 3.2 ? 'write' : (on(1) ? 'empty' : 'write')) + loop(Lk.ev.pts, lt, 1.4, 99, 1.4, on(1) && lt >= L[1] + 3.2 ? 'empty' : 'write');
      if (Lk.te) pk += loop(Lk.te.pts, lt, L[2] + .6, 99, 1.4, 'req') + loop(Lk.em.pts, lt, L[2] + 1.2, 99, 1.4, 'req');
      return { links: links(Lk), ents: c.ents + o.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ml: D.Connect(HL.model, HL.log, { variant: 'solid' }), cs: on(1) ? D.Connect(HL.ship, HL.sign, { variant: 'solid' }) : null };
      var ents = D.Model({ x: HL.model.x, y: HL.model.y }) + D.Ledger({ x: HL.log.x, y: HL.log.y, rows: Math.min(9, 4 + Math.floor(lt / 1.5)), highlight: !on(1) }) +
        fade(D.Container({ x: HL.ship.x, y: HL.ship.y, label: 'v2' }) +
          D.Signpost({ x: HL.sign.x, y: HL.sign.y, arms: [{ dir: 'V', label: 'out', on: lt < L[1] + 3 }, { dir: '-U', label: 'back', on: lt >= L[1] + 3 }], highlight: on(1) }), inA(lt, L[1]));
      var over = rail('DataTalks Club: two habits', 'sand', inA(lt, .3)) +
        above(HL.model, 'each answer', 'plain', 40) + name(HL.log, 'the log', null, 'plain', 4) +
        col([['chunk ids: c-4812, c-977', 'violet'], ['scores: 0.82, 0.77', 'violet']], -200, 120, lt, 1.8, 1.6) +
        fade(name(HL.ship, 'a prompt or index change', null, 'plain', 4) + above(HL.sign, 'a plan', 'plain', 74), inA(lt, L[1] + .3)) +
        col([['roll out: v2', 'mint'], ['roll back: v1', 'sand']], 270, -40, lt, L[1] + 1.2, 1.8);
      var pk = loop(Lk.ml.pts, lt, .6, 99, 1.4, 'write') + (Lk.cs ? loop(Lk.cs.pts, lt, L[1] + .6, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c = chain(lt, { hit: [A_] }), o = offline(lt, -1, -1);
      var Lk = Object.assign({}, c.Lk, o.Lk);
      var over = names(lt, null, true) + o.over + fade(pill(PL.vdb.x, -62, 'filter: tenant = A', 'mint'), inA(lt, .6)) +
        rail('Filter before the model reads.', 'ink', inA(lt, L[1] + 4.2)) +
        pill(-250, 196, 'Next: failures, evals, the close', 'violet', inA(lt, L[2] + .3));
      var pk = loop(c.Lk.routervdb.pts, lt, .4, 99, 1.4, 'req') + loop(c.Lk.vdbrr.pts, lt, 1.2, 99, 1.4, 'mine') +
        loop(o.Lk.ev.pts, lt, L[1] + .4, 99, 1.4, 'write') + loop(o.Lk.em.pts, lt, L[1] + 1.4, 99, 1.4, 'req');
      return { links: links(Lk), ents: c.ents + o.ents, packets: pk, over: over };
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
