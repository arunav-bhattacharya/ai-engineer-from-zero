/* House 3D frames for "Failure handling, evals and the close" (w14d2-close).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The provider times out', familiar: 'Timeouts and retries', fallback: 'A ladder of fallbacks', analogy: 'The kitchen stays open', break: 'A judge on every answer', predict: 'Two tiers', human: 'Always a human', evals: 'The eval plan', close: 'Three lines to close', moral: 'Never a dead end' };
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
  // Q: a user -V-> the gateway -U-> the model (it times out); the clock of the round
  var QL = { user: G.person(-294, 21), gate: G.gate(-196, -28), model: G.model(-98, 21), clock: G.stopwatch(196, 14) };
  // F: two clients -U-> / -V-> the model; a stopwatch for the timeout
  var FL = { a: G.app(-280, -42), b: G.app(-280, 56), model: G.model(-182, 7), clock: G.stopwatch(-56, -56) };
  // B: the ladder: the bot -U-> breaker -V-> provider A -U-> provider B -V-> search or cache -U-> a human
  var BL = { app: G.app(-322, -21), brk: G.gate(-224, 28), mA: G.model(-126, -21), mB: G.model(-28, 28), deg: G.docs(70, -21), hum: G.person(168, 28) };
  // A: oven 1 -U-> the dish <-(-U)- oven 2; the dish -V-> the guest; the cold menu -U-> the guest; the manager
  var AL = { o1: G.box(-266, -35, 44, 30), o2: G.box(-70, 63, 44, 30), dish: G.cake(-168, 14), guest: G.person(-70, -35), menu: G.form(-168, -84), mgr: G.person(28, 14) };
  // K: the model -U-> a judge -V-> the user; the judge model -V-> the judge
  var KL = { model: G.model(-266, -21), judge: G.scales(-168, 28), user: G.person(-70, -21), jm: G.model(-266, 77), clock: G.stopwatch(126, 21) };
  // T: the model -U-> a cheap check -V-> the user; the check -U-> the judge -V-> a human agent; the chunks -V-> the check
  var TL2 = { model: G.model(-294, -7), cheap: G.gauge(-196, 42), user: G.person(-98, -7), judge: G.scales(-98, 91), hum: G.person(0, 42), docs: G.docs(-294, 91) };
  // H: the bot -U-> the customer -V-> a human rep
  var HL = { bot: G.person(-238, -35), cust: G.person(-140, 14), rep: G.person(-42, -35) };
  // E: offline: the test set -U-> recall, -V-> the judge <-(-U)- human labels; online: traffic -U-> rates -V-> cost
  var EL = { tbl: G.table(-266, -21, 4, 3), recall: G.gauge(-168, 28), judge: G.scales(-168, -70), labels: G.person(-70, -21),
    belt: G.conveyor(84, -14, 6, 'U'), rates: G.gauge(210, 49), cost: G.coins(308, 0, 1) };
  // C: the close on a form; the clock
  var CL = { form: G.form(-238, -7), clock: G.stopwatch(-336, 42) };

  function above(o, text, tone, dy, a) { return pill(o.x, o.y - (dy || 58), text, tone, a); }
  function ladder(lt, t, o) {  // the fallback ladder; t = when each part comes in; o.fA, o.fB = when provider A, B fail
    o = o || {}; var at = function (k) { return t[k] == null ? 1 : inA(lt, t[k]); }, has = function (k) { return t[k] == null || lt >= t[k] + .3; };
    var fA = lt >= o.fA, fB = lt >= o.fB;
    var Lk = { ab: has('brk') ? D.Connect(BL.app, BL.brk, { variant: 'solid' }) : null, ba: has('mA') ? D.Connect(BL.brk, BL.mA, { variant: fA ? 'cut' : 'solid' }) : null,
      AB: has('mB') ? D.Connect(BL.mA, BL.mB, { variant: 'dashed' }) : null, Bd: has('deg') ? D.Connect(BL.mB, BL.deg, { variant: 'dashed' }) : null,
      dh: has('hum') ? D.Connect(BL.deg, BL.hum, { variant: 'dashed' }) : null };
    var ents = fade(D.App({ x: BL.app.x, y: BL.app.y }), at('app')) + fade(D.Gate({ x: BL.brk.x, y: BL.brk.y, state: fA ? 'closed' : 'open', highlight: o.hi === 'brk' }), at('brk')) +
      fade(D.Model({ x: BL.mA.x, y: BL.mA.y, mat: fA ? 'orange' : 'blue', dim: fA && o.dimDead }), at('mA')) +
      fade(D.Model({ x: BL.mB.x, y: BL.mB.y, mat: fB ? 'orange' : 'blue', highlight: o.hi === 'mB', dim: fB && o.dimDead }), at('mB')) +
      fade(D.Docs({ x: BL.deg.x, y: BL.deg.y, count: 3, highlight: o.hi === 'deg' }), at('deg')) +
      fade(D.Person({ x: BL.hum.x, y: BL.hum.y, role: 'agent', face: 'left', highlight: o.hi === 'hum' }), at('hum'));
    var over = fade(above(BL.app, 'the bot', 'plain', 50), at('app')) + fade(name(BL.brk, 'circuit breaker', null, fA ? 'danger' : 'plain', 4), at('brk')) +
      fade(above(BL.mA, 'provider A', fA ? 'danger' : 'plain', 40), at('mA')) + fade(name(BL.mB, 'provider B', null, fB ? 'danger' : 'plain', 4), at('mB')) +
      fade(above(BL.deg, 'search or cache', 'sand', 44), at('deg')) + fade(name(BL.hum, 'a human', null, 'mint', 4), at('hum'));
    return { Lk: Lk, ents: ents, over: over };
  }

  var S = {
    pickup: function (lt, L) {
      var tF = L[0] + 4.4, fail = lt >= tF;
      var Lk = { ug: D.Connect(QL.user, QL.gate, { variant: 'solid' }), gm: D.Connect(QL.gate, QL.model, { variant: fail ? 'cut' : 'solid' }) };
      var ents = D.Person({ x: QL.user.x, y: QL.user.y, role: 'customer', face: 'right' }) + D.Gate({ x: QL.gate.x, y: QL.gate.y, state: 'open' }) +
        D.Model({ x: QL.model.x, y: QL.model.y, mat: fail ? 'orange' : 'blue', highlight: fail && lt < L[1] }) +
        fade(D.Stopwatch({ x: QL.clock.x, y: QL.clock.y, value: Math.min(.95, .6 + .05 * Math.max(0, lt - L[1])), highlight: lt > L[1] + 2.4 }), inA(lt, L[1] + 2.2));
      var over = rail('Six steps, and any of them can fail', 'sand', inA(lt, .3)) +
        name(QL.user, 'a user') + above(QL.gate, 'gateway', 'plain', 62) + fade(name(QL.model, 'the provider times out', null, 'danger', 4), inA(lt, tF)) +
        bub(-270, -55, 'Anyone there?', 'person', null, inA(lt, L[1] + .3), 200, 'bl') +
        fade(name(QL.clock, 'the clock of the round') + pill(QL.clock.x, -40, 'how do you end it?', 'violet'), inA(lt, L[1] + 2.6));
      var pk = loop(Lk.ug.pts, lt, .4, 99, 1.4, 'req') + (fail ? '' : loop(Lk.gm.pts, lt, 1.0, 99, 1.4, 'req'));
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { am: D.Connect(FL.a, FL.model, { variant: 'solid' }), bm: D.Connect(FL.b, FL.model, { variant: 'solid' }) };
      var ents = D.App({ x: FL.a.x, y: FL.a.y }) + D.App({ x: FL.b.x, y: FL.b.y }) + D.Model({ x: FL.model.x, y: FL.model.y, mat: 'orange' }) +
        D.Stopwatch({ x: FL.clock.x, y: FL.clock.y, value: .7, highlight: lt > 2 && !on(1) });
      var over = above(FL.a, 'client 1', 'plain', 50) + name(FL.b, 'client 2', null, 'plain', 4) + name(FL.model, 'a slow provider', null, 'plain', 4) +
        name(FL.clock, 'a timeout on every hop', null, 'sand', 4) +
        col([['bounded: a few tries at most', 'violet'], ['jittered: a random wait', 'mint']], 220, -40, lt, L[1] + .6, 3.2) +
        pill(220, 50, 'so clients do not all retry at once', 'plain', inA(lt, L[1] + 7));
      var pk = '';
      if (on(1)) {  // three bounded tries each, at uneven times
        [0, 1.7, 4.4].forEach(function (d) { pk += ride(Lk.am.pts, lt, L[1] + .4 + d, 1.2, 'req'); });
        [0.8, 3.1, 5.9].forEach(function (d) { pk += ride(Lk.bm.pts, lt, L[1] + .4 + d, 1.2, 'req'); });
      } else pk += loop(Lk.am.pts, lt, .6, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    fallback: function (lt, L) {
      var T = { app: -1, brk: -1, mA: -1, mB: L[1] + .2, deg: L[1] + 3.4, hum: L[2] + .2 };
      var hi = lt < L[1] ? 'brk' : (lt < L[2] ? (lt < L[1] + 3.4 ? 'mB' : 'deg') : 'hum');
      var d = ladder(lt, T, { fA: L[0] + 1.6, fB: L[1] + 3.4, hi: hi });
      var over = d.over + fade(pill(280, -130, 'breaker: stop calls a while', 'danger'), inA(lt, L[0] + 2)) + fade(pill(280, -100, 'fail over: provider B', 'sand'), inA(lt, L[1] + .6)) +
        fade(pill(280, -70, 'degraded: search or cache', 'sand'), inA(lt, L[1] + 3.8)) + fade(pill(280, -40, 'handoff: always works', 'mint'), inA(lt, L[2] + .6));
      var pk = d.Lk.ab ? loop(d.Lk.ab.pts, lt, .4, 99, 1.4, 'req') : '';
      if (lt < L[0] + 1.6 && d.Lk.ba) pk += loop(d.Lk.ba.pts, lt, 1.0, 99, 1.4, 'req');
      if (d.Lk.AB) pk += loop(d.Lk.AB.pts, lt, L[1] + .6, 99, 1.4, 'req');
      if (d.Lk.Bd) pk += loop(d.Lk.Bd.pts, lt, L[1] + 3.8, 99, 1.4, 'req');
      if (d.Lk.dh) pk += loop(d.Lk.dh.pts, lt, L[2] + .6, 99, 1.4, 'req');
      return { links: links(d.Lk), ents: d.ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, f1 = L[0] + 1.6, f2 = L[1] + 2.4, tM = L[1] + 5.2;
      var Lk = { od: D.Connect(AL.o1, AL.dish, { variant: lt >= f1 ? 'cut' : 'solid' }), td: on(1) ? D.Connect(AL.o2, AL.dish, { variant: lt >= f2 ? 'cut' : 'solid' }) : null,
        dg: D.Connect(AL.dish, AL.guest, { variant: 'solid' }), mg: lt >= f2 + .3 ? D.Connect(AL.menu, AL.guest, { variant: 'solid' }) : null };
      var ents = D.Block({ x: AL.o1.x, y: AL.o1.y, a: 44, t: 30, mat: 'orange', icon: false, label: 'OVEN', dim: lt >= f1 }) +
        D.Block({ x: AL.o2.x, y: AL.o2.y, a: 44, t: 30, mat: 'orange', icon: false, label: 'OVEN', dim: lt >= f2, highlight: on(1) && lt < f2 }) +
        D.Cake({ x: AL.dish.x, y: AL.dish.y }) + D.Person({ x: AL.guest.x, y: AL.guest.y, role: 'customer', face: 'left' }) +
        fade(D.Form({ x: AL.menu.x, y: AL.menu.y, title: 'cold', rows: [{ label: 'salad', mark: 'ok' }, { label: 'bread', mark: 'ok' }], highlight: lt < tM }), inA(lt, f2)) +
        fade(D.Person({ x: AL.mgr.x, y: AL.mgr.y, role: 'agent', face: 'left' }), inA(lt, tM));
      var over = name(AL.o1, 'the main oven', null, lt >= f1 ? 'danger' : 'plain', 4) + fade(name(AL.o2, 'the second oven', null, lt >= f2 ? 'danger' : 'plain', 4), inA(lt, L[1])) +
        name(AL.dish, 'the dishes', null, 'plain', 6) + above(AL.guest, 'a guest', 'plain', 40) +
        fade(pill(-262, -84, 'the cold menu', 'sand'), inA(lt, f2 + .3)) +
        fade(name(AL.mgr, 'the manager', null, 'plain', 4), inA(lt, tM + .2)) +
        col([['oven = model provider', 'violet'], ['second oven = failover', 'violet'], ['cold menu = degraded mode', 'sand'], ['manager = human handoff', 'mint']], 260, -120, lt, L[2] + 1.2, 1.7) +
        pill(260, 40, 'a wrong answer can look fine', 'danger', inA(lt, L[3] + 4));
      var pk = (lt < f1 ? loop(Lk.od.pts, lt, .4, 99, 1.4, 'req') : '') + (Lk.td && lt < f2 ? loop(Lk.td.pts, lt, L[1] + .4, 99, 1.4, 'req') : '') +
        loop(Lk.dg.pts, lt, .8, 99, 1.4, 'back') + (Lk.mg ? loop(Lk.mg.pts, lt, f2 + .6, 99, 1.4, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, tJ = L[0] + 3.6;
      var Lk = { mj: D.Connect(KL.model, KL.judge, { variant: 'solid' }), ju: D.Connect(KL.judge, KL.user, { variant: 'solid' }),
        jj: lt >= tJ + .3 ? D.Connect(KL.jm, KL.judge, { variant: 'solid' }) : null };
      var ents = D.Model({ x: KL.model.x, y: KL.model.y }) + D.Scales({ x: KL.judge.x, y: KL.judge.y, tilt: 0, highlight: lt > 1.4 && lt < tJ }) +
        D.Person({ x: KL.user.x, y: KL.user.y, role: 'customer', face: 'left' }) + fade(D.Model({ x: KL.jm.x, y: KL.jm.y, mat: 'orange' }), inA(lt, tJ)) +
        fade(D.Stopwatch({ x: KL.clock.x, y: KL.clock.y, value: .75, highlight: lt > L[1] + 3 }), inA(lt, L[1] + 2.6));
      var over = above(KL.model, 'the model', 'plain', 40) + pill(-80, 66, 'an LLM judge', 'plain') + above(KL.user, 'a user', 'plain', 40) +
        fade(name(KL.jm, 'a second model call', null, 'sand', 4), inA(lt, tJ + .3)) +
        fade(name(KL.clock, 'latency on every reply', null, 'danger', 4), inA(lt, L[1] + 3)) +
        col([['46 answers a second', 'sand'], ['92 model calls a second', 'danger']], 250, -90, lt, L[1] + .4, 1.6);
      var pk = loop(Lk.mj.pts, lt, .4, 99, 1.4, 'back') + loop(Lk.ju.pts, lt, 1.4, 99, 1.4, 'back') + (Lk.jj ? loop(Lk.jj.pts, lt, tJ + .6, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, tC = L[1] + .8, tJ = L[1] + 4.6, tH = L[2] + 6.4;
      var Lk = { mc: on(1) ? D.Connect(TL2.model, TL2.cheap, { variant: 'solid' }) : null,
        cu: on(1) ? D.Connect(TL2.cheap, TL2.user, { variant: 'solid' }) : null,
        dc: lt >= tC + .3 ? D.Connect(TL2.docs, TL2.cheap, { variant: 'solid' }) : null,
        cj: lt >= tJ + .3 ? D.Connect(TL2.cheap, TL2.judge, { variant: 'solid' }) : null,
        jh: lt >= tH + .3 ? D.Connect(TL2.judge, TL2.hum, { variant: 'solid' }) : null };
      var ents = D.Model({ x: TL2.model.x, y: TL2.model.y }) + D.Person({ x: TL2.user.x, y: TL2.user.y, role: 'customer', face: 'left' }) +
        fade(D.Gauge({ x: TL2.cheap.x, y: TL2.cheap.y, value: .3, highlight: lt > tC && lt < tJ }) + D.Docs({ x: TL2.docs.x, y: TL2.docs.y, count: 3 }), inA(lt, tC)) +
        fade(D.Scales({ x: TL2.judge.x, y: TL2.judge.y, tilt: 1, highlight: lt > tJ && !on(2) }), inA(lt, tJ)) +
        fade(D.Person({ x: TL2.hum.x, y: TL2.hum.y, role: 'agent', face: 'left' }), inA(lt, tH));
      var over = rail('DoorDash, September 2024', 'sand', inA(lt, .4)) +
        above(TL2.model, 'an answer', 'plain', 40) + above(TL2.user, 'a user', 'plain', 40) +
        pill(-196, -60, 'no judge on every answer?', 'violet', span(lt, 3.6, L[1])) +
        fade(name(TL2.cheap, 'tier 1: a cheap check', null, 'mint', 4) + name(TL2.docs, 'the source chunks'), inA(lt, tC + .3)) +
        fade(name(TL2.judge, 'tier 2: a judge, if flagged', null, 'violet', 4), inA(lt, tJ + .3)) +
        fade(name(TL2.hum, 'a human agent', null, 'plain', 4), inA(lt, tH + .3)) +
        col([['hallucinations: down 90%', 'mint'], ['severe compliance issues: down 99%', 'mint']], 250, -100, lt, L[2] + 1.2, 3);
      var pk = on(1) ? loop(Lk.mc.pts, lt, L[1] + .4, 99, 1.4, 'back') + loop(Lk.cu.pts, lt, L[1] + 1.2, 99, 1.4, 'back') : '';
      if (Lk.dc) pk += loop(Lk.dc.pts, lt, tC + .6, 99, 1.4, 'mine');
      if (Lk.cj) pk += loop(Lk.cj.pts, lt, tJ + .6, 99, 1.8, 'poison');
      if (Lk.jh) pk += loop(Lk.jh.pts, lt, tH + .6, 99, 1.8, 'poison');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    human: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, tR = L[0] + 6.4;
      var Lk = { bc: D.Connect(HL.bot, HL.cust, { variant: 'solid' }), cr: lt >= tR + .3 ? D.Connect(HL.cust, HL.rep, { variant: 'solid' }) : null };
      var ents = D.Person({ x: HL.bot.x, y: HL.bot.y, role: 'bot', face: 'right' }) + D.Person({ x: HL.cust.x, y: HL.cust.y, role: 'customer', face: 'right', highlight: lt > 2 && lt < tR }) +
        fade(D.Person({ x: HL.rep.x, y: HL.rep.y, role: 'agent', face: 'left', highlight: lt > tR }), inA(lt, tR));
      var over = above(HL.bot, 'the bot', 'plain', 40) + name(HL.cust, 'a customer', null, 'plain', 4) + fade(above(HL.rep, 'a human rep', 'mint', 40), inA(lt, tR + .2)) +
        bub(-40, 125, 'That does not answer my question.', 'person', null, inA(lt, 2.4), 220, 'tl') +
        col([['May 2025: a large payments company', 'sand'], ['turned back to human reps', 'violet']], 230, -100, lt, 1.4, 4) +
        pill(230, -16, 'CEO: always an option to reach a human', 'mint', inA(lt, L[1] + 1.4));
      var pk = loop(Lk.bc.pts, lt, .4, 99, 1.4, 'back') + (Lk.cr ? loop(Lk.cr.pts, lt, tR + .6, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    evals: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, tJ = L[1] + 3, tO = L[2] + 3.6;
      var Lk = { tr: on(1) ? D.Connect(EL.tbl, EL.recall, { variant: 'solid' }) : null, tj: lt >= tJ + .3 ? D.Connect(EL.tbl, EL.judge, { variant: 'solid' }) : null,
        lj: lt >= tJ + .3 ? D.Connect(EL.labels, EL.judge, { variant: 'dashed' }) : null,
        br: lt >= tO + .3 ? D.Connect(EL.belt, EL.rates, { variant: 'solid' }) : null, rc: lt >= tO + .3 ? D.Connect(EL.rates, EL.cost, { variant: 'solid' }) : null };
      var items = []; for (var i = 0; i < 3; i++) items.push(((lt * .6 + i) % 3) < 1.5 ? 'blue' : 'orange');
      var ents = D.Table({ x: EL.tbl.x, y: EL.tbl.y, rows: 4, cols: 3, highlight: !on(1) }) +
        fade(D.Gauge({ x: EL.recall.x, y: EL.recall.y, value: .3 }), inA(lt, L[1])) +
        fade(D.Scales({ x: EL.judge.x, y: EL.judge.y, tilt: 0 }) + D.Person({ x: EL.labels.x, y: EL.labels.y, role: 'person', face: 'left' }), inA(lt, tJ)) +
        fade(D.Conveyor({ x: EL.belt.x, y: EL.belt.y, cells: 6, axis: 'U', items: items, highlight: on(2) && lt < tO }), inA(lt, L[2])) +
        fade(D.Gauge({ x: EL.rates.x, y: EL.rates.y, value: .35 }) + D.Coins({ x: EL.cost.x, y: EL.cost.y, stacks: [4] }), inA(lt, tO));
      var over = pill(-210, -150, 'offline: before a release', 'violet', inA(lt, .3)) + name(EL.tbl, 'a frozen test set', null, 'plain', 4) +
        fade(name(EL.recall, 'recall@k', null, 'mint', 4), inA(lt, L[1] + .3)) +
        fade(above(EL.judge, 'faithfulness judge', 'mint', 30) + above(EL.labels, 'human labels', 'plain', 40), inA(lt, tJ + .3)) +
        pill(200, -150, 'online: live traffic', 'violet', inA(lt, L[2] + .3)) + fade(above(EL.belt, 'live chats', 'plain', 30), inA(lt, L[2] + .6)) +
        fade(name(EL.rates, 'handoff and refusal rates', null, 'sand', 4) + pill(EL.cost.x - 24, EL.cost.y - 30, 'cost per successful answer', 'sand'), inA(lt, tO + .3));
      var pk = (Lk.tr ? loop(Lk.tr.pts, lt, L[1] + .6, 99, 1.4, 'req') : '') + (Lk.tj ? loop(Lk.tj.pts, lt, tJ + .6, 99, 1.4, 'req') : '') +
        (Lk.br ? loop(Lk.br.pts, lt, tO + .6, 99, 1.4, 'back') + loop(Lk.rc.pts, lt, tO + 1.2, 99, 1.4, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    close: function (lt, L) {
      var t1 = L[0] + 2, t2 = L[1] + .3, t3 = L[1] + 3.8;
      var ents = D.Form({ x: CL.form.x, y: CL.form.y, title: 'close', rows: [{ label: 'goal', mark: lt > t1 ? 'ok' : null }, { label: 'risk', mark: lt > t2 ? 'ok' : null }, { label: 'trade', mark: lt > t3 ? 'ok' : null }], highlight: true }) +
        D.Stopwatch({ x: CL.clock.x, y: CL.clock.y, value: .92 });
      var over = name(CL.form, 'three lines', null, 'plain', 4) + name(CL.clock, 'the last minutes', null, 'plain', 4) +
        pill(110, -70, '1. goal: $15,540 a day, down from $60,000', 'mint', inA(lt, t1)) +
        pill(110, -30, '2. risk: a wrong answer that sounds sure', 'danger', inA(lt, t2)) +
        pill(110, 10, '3. trade-off: judge latency, flagged answers only', 'sand', inA(lt, t3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var d = ladder(lt, {}, { fA: -1, fB: 1.8, dimDead: false, hi: lt < 4 ? 'mB' : (lt < 5.6 ? 'deg' : 'hum') });
      var over = d.over + rail('Never a dead end.', 'ink', inA(lt, 6.2)) +
        fade(pill(280, 150, 'the close: goal, risk, trade-off', 'violet'), inA(lt, L[1] + .4)) +
        pill(-60, 176, 'Next: System design: agent platform', 'violet', inA(lt, L[2] + .3));
      var pk = loop(d.Lk.ab.pts, lt, .3, 99, 1.4, 'req') + loop(d.Lk.AB.pts, lt, 1.0, 99, 1.4, 'req') + (lt > 1.8 ? loop(d.Lk.Bd.pts, lt, 2.2, 99, 1.4, 'req') + loop(d.Lk.dh.pts, lt, 3.6, 99, 1.4, 'req') : '');
      var ents = d.ents + fade(D.Form({ x: 294, y: 35, title: 'close', rows: [{ label: 'goal', mark: 'ok' }, { label: 'risk', mark: 'ok' }, { label: 'trade', mark: 'ok' }] }), inA(lt, L[1] + .2));
      return { links: links(d.Lk), ents: ents, packets: pk, over: over };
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
