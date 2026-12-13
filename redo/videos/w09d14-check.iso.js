/* House 3D frames for "Check the whole plan before the first step runs" (w09d14-check).
   draw(t) renders the frame at time t from window.TL alone. The viewBox is centred on (0, 0), the middle of the frame.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), and every link comes from Connect along U or V.
   Three layouts, each symmetrical about the centre line x = 0:
   - The chevron (ask, flight, reject, moral): three objects, the middle one on the centre line, the outer two a mirror
     pair 4 cells along U and V from it.
   - The run floor (late, obvious, graph, order): propose on the centre line; find and balance (left) mirror the payment
     requests and notify (right); the gate, or the plan inputs, at the left end mirrors the user at the right end.
   - The cross (four): the checker (a lens) on the centre line, and the four problems 4 cells from it, one on each axis.
   Notes sit in two columns at x = -210 and x = 210, or in one centred column. Every link that a packet rides is built on
   every frame and faded, so its points always exist. */
(function () {
  var BEAT = { ask: 'The question', late: 'A plan that fails late', obvious: 'A check for each step', flight: 'A flight plan',
    graph: 'References make a graph', order: 'The order comes from the graph', four: 'Four plans that never start',
    reject: 'One rejection', moral: 'The moral' };
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -225, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function name(o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  var COLX = 210, ROWS = [-150, 144];   // row 0 above the drawing, row 1 below it
  function note(text, tone, a, side, r) { return fade(P({ x: side * COLX, y: ROWS[r || 0], text: text, tone: tone }), a); }
  function mid(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? 178 : y, text: text, tone: tone }), a); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -182, text: text, tone: tone }), a); }
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  var cyl = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };

  // the run floor: propose on the centre line, two mirror pairs, and the two ends
  var F = { gate: G.gate(-224, -14), find: G.person(-112, -70), bal: cyl(-112, 42), prop: G.tool(0, -14),
    reqs: G.ledger(112, -70), note: G.person(112, 42), user: G.person(224, -14), inp: G.form(-224, -14) };
  function floorLinks(o) {
    o = o || {}; var v = o.v || {}, src = o.inputs ? F.inp : F.gate;
    var c = function (a, b, id) { return D.Connect(a, b, { variant: v[id] || 'solid' }); };
    return { gf: c(src, F.find, 'gf'), gb: c(src, F.bal, 'gb'), fp: c(F.find, F.prop, 'fp'), bp: c(F.bal, F.prop, 'bp'),
      pr: c(F.prop, F.reqs, 'pr'), pn: c(F.prop, F.note, 'pn'), nu: c(F.note, F.user, 'nu') };
  }
  // hi: lit objects; dim: grey objects; tone/text: name pills; rows: payment requests in the ledger
  function floorEnts(o) {
    var hi = o.hi || {}, dim = o.dim || {};
    var first = o.inputs ? D.Form({ x: F.inp.x, y: F.inp.y, title: 'inputs', rows: [{ label: 'user' }, { label: 'payee' }], highlight: hi.inp })
      : D.Gate({ x: F.gate.x, y: F.gate.y, state: o.gate || 'open', mat: o.gateMat || 'orange', highlight: hi.gate });
    return first +
      D.Person({ x: F.find.x, y: F.find.y, role: 'bot', face: 'right', highlight: hi.find, dim: dim.find }) +
      D.Ledger({ x: F.reqs.x, y: F.reqs.y, rows: o.rows || 0, highlight: hi.reqs, dim: dim.reqs }) +
      D.Tool({ x: F.prop.x, y: F.prop.y, highlight: hi.prop, dim: dim.prop }) +
      D.Cylinder({ x: F.bal.x, y: F.bal.y, rx: 34, h: 30, icon: 'database', highlight: hi.bal, dim: dim.bal }) +
      D.Person({ x: F.note.x, y: F.note.y, role: 'bot', face: 'left', highlight: hi.note, dim: dim.note }) +
      D.Person({ x: F.user.x, y: F.user.y, role: 'customer', face: 'left', highlight: hi.user, dim: dim.user });
  }
  function floorNames(o) {
    var t = o.text || {}, tn = o.tone || {};
    var s = o.inputs ? name(F.inp, t.inp || 'Plan inputs', tn.inp) : name(F.gate, t.gate || 'Runner', tn.gate);
    s += above(F.find, t.find || 'find', tn.find, 30) + above(F.reqs, t.reqs || 'Payment requests', tn.reqs, 30) +
      name(F.prop, t.prop || 'propose', tn.prop) + name(F.bal, t.bal || 'balance', tn.bal) + name(F.note, t.note || 'notify', tn.note) +
      name(F.user, t.user || 'User', tn.user);
    return s;
  }
  // the chevron: a mirror pair at (-112, 28) and (112, 28), and the middle object at (0, -28)
  var CH = { l: { x: -112, y: 14 }, m: { x: 0, y: -42 }, r: { x: 112, y: 14 } };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var M = G.model(CH.l.x, CH.l.y), PL = G.form(CH.m.x, CH.m.y), R = G.person(CH.r.x, CH.r.y);
      var Lk = { mp: D.Connect(M, PL, {}), pr: D.Connect(PL, R, {}) };
      var bad = lt >= L[1];
      var ents = D.Model({ x: M.x, y: M.y, mat: 'blue', highlight: lt < f(0, .5), glow: lt < f(0, .5) }) +
        fade(D.Form({ x: PL.x, y: PL.y, rows: [{ label: 'find' }, { label: 'balance' }, { label: 'propose' }, { label: 'notify', mark: bad ? 'bad' : null }], highlight: bad && lt < L[2] }), inA(lt, f(0, .25))) +
        fade(D.Person({ x: R.x, y: R.y, role: 'bot', face: 'left', highlight: lt >= f(0, .6) && lt < L[1] }), inA(lt, f(0, .55)));
      var over = name(M, 'Planner model') + fade(above(PL, bad ? 'Step 4: wrong' : 'Plan: 4 steps', bad ? 'danger' : 'sand', 44), inA(lt, f(0, .3))) +
        fade(name(R, 'Runner'), inA(lt, f(0, .6)));
      over += note('At step four?', 'danger', inA(lt, f(2, .3)), -1) + note('Before step one?', 'mint', inA(lt, f(2, .5)), 1);
      over += mid('Make a guess', 'sand', inA(lt, f(2, .75)));
      var pk = ride(Lk.mp.pts, lt, f(0, .2), 1, 'msg') + ride(Lk.pr.pts, lt, f(0, .6), 1, 'msg');
      return { links: joined(Lk, { mp: inA(lt, f(0, .25)), pr: inA(lt, f(0, .55)) }), ents: ents, packets: pk, over: over };
    },
    late: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var failed = lt >= L[3], end = lt >= L[4];
      var Lk = floorLinks({ v: { nu: end ? 'cut' : 'solid', pn: failed ? 'cut' : 'solid' } });
      var on = inA(lt, L[1]);
      var hi = { user: lt < L[1], find: lt >= f(2, .2) && lt < f(2, .45), bal: lt >= f(2, .45) && lt < f(2, .7), prop: lt >= f(2, .7) && lt < L[3], reqs: end, note: failed && !end };
      var ents = fade(floorEnts({ hi: hi, rows: lt >= f(2, .85) ? 1 : 0, gateMat: 'orange' }), 1);
      var over = floorNames({ text: { gate: 'Runner: no check', note: failed ? 'notify: reads approve' : 'notify', user: 'User' },
        tone: { gate: 'sand', note: failed ? 'danger' : null, reqs: end ? 'danger' : null } });
      over += fade(Say({ x: 224, y: -90, text: 'Pay the City Power bill.', from: 'person', tail: 'br', max: 200 }), span(lt, f(0, .45), L[2]));
      over += note('The written order', 'sand', inA(lt, L[2]), -1);
      over += note('No step called approve', 'danger', inA(lt, f(3, .5)), 1);
      over += note('REQ-1 written anyway', 'danger', inA(lt, f(4, .3)), -1, 1) + note('The user hears nothing', 'danger', inA(lt, f(4, .6)), 1, 1);
      var pk = ride(Lk.gf.pts, lt, f(2, .15), .9, 'mine') + ride(Lk.gb.pts, lt, f(2, .4), .9, 'mine') +
        ride(Lk.fp.pts, lt, f(2, .6), .8, 'back') + ride(Lk.bp.pts, lt, f(2, .6), .8, 'back') + ride(Lk.pr.pts, lt, f(2, .78), .8, 'write') +
        ride(Lk.pn.pts, lt, f(3, .1), .9, 'poison');
      return { links: fade(joined(Lk), on), ents: ents, packets: pk, over: over };
    },
    obvious: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt < L[2] ? 0 : Math.min(4, 1 + Math.floor((lt - L[2]) / ((f(2, .7) - L[2]) / 4)));   // steps checked so far (the 4th fails)
      var Lk = floorLinks({ v: { pn: k >= 4 ? 'cut' : 'solid', nu: k >= 4 ? 'cut' : 'solid' } });
      var hi = { find: k === 1, bal: k === 2, prop: k === 3, note: k === 4 };
      var ents = floorEnts({ hi: hi, rows: k >= 3 ? 1 : 0, gateMat: 'orange' });
      var ok = function (i, t) { return k > i ? t + ': ok' : t; };   // k > i: step i was checked
      var over = floorNames({ text: { gate: 'Runner', find: ok(0, 'find'), bal: ok(1, 'balance'), prop: ok(2, 'propose'), note: k >= 4 ? 'notify: fails' : 'notify',
        reqs: k >= 4 ? 'REQ-1 already written' : 'Payment requests' },
        tone: { find: k > 0 ? 'mint' : null, bal: k > 1 ? 'mint' : null, prop: k > 2 ? 'mint' : null, reqs: k >= 4 ? 'danger' : null, note: k >= 4 ? 'danger' : null } });
      over += rail('Check each step, just before it runs', 'sand', span(lt, L[0] + .2, L[3]));
      over += note('Agent patterns: one step at a time', 'violet', inA(lt, f(1, .2)), -1);
      over += note('A real tool, the right arguments', 'plain', inA(lt, f(1, .5)), 1);
      over += note('Caught at step four: too late', 'danger', inA(lt, f(2, .75)), -1, 1);
      over += rail('Check the whole plan, before the first step', 'mint', inA(lt, f(3, .55)));
      over += note('The problem: between the steps', 'sand', inA(lt, f(3, .2)), 1, 1);
      var pk = ride(Lk.fp.pts, lt, f(2, .3), .8, 'back') + ride(Lk.bp.pts, lt, f(2, .3), .8, 'back') + ride(Lk.pr.pts, lt, f(2, .5), .8, 'write');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    flight: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var pilot = G.person(CH.l.x, CH.l.y), plan = G.form(CH.m.x, CH.m.y), ctl = G.person(CH.r.x, CH.r.y);
      var Lk = { pp: D.Connect(pilot, plan, {}), pc: D.Connect(plan, ctl, {}) };
      var r = function (i) { return lt >= f(1, .3 + i * .22) ? 'ok' : null; };
      var ents = D.Person({ x: pilot.x, y: pilot.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        fade(D.Form({ x: plan.x, y: plan.y, title: 'flight', rows: [{ label: 'waypoints', mark: r(0) }, { label: 'route', mark: r(1) }, { label: 'fuel', mark: r(2) }], highlight: lt >= L[1] && lt < L[2] }), inA(lt, f(0, .3))) +
        fade(D.Person({ x: ctl.x, y: ctl.y, role: 'agent', face: 'left', highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1]));
      var over = name(pilot, 'Pilot') + fade(above(plan, 'Flight plan, before takeoff', 'sand', 44), inA(lt, f(0, .4))) + fade(name(ctl, 'Controller, on the ground', 'mint'), inA(lt, L[1] + .2));
      over += note('Flight plan = your plan', 'violet', inA(lt, f(2, .45)), -1) + note('Waypoints = steps', 'violet', inA(lt, f(2, .7)), 1);
      over += note('Fuel = your budget', 'violet', inA(lt, f(2, .9)), -1, 1);
      over += note('Not checked over the ocean', 'sand', inA(lt, f(2, .1)), 1, 1);
      over += rail('A model can name a step that does not exist', 'danger', inA(lt, f(3, .55)));
      var pk = ride(Lk.pp.pts, lt, f(0, .45), 1, 'msg') + ride(Lk.pc.pts, lt, L[1] + .1, 1, 'msg');
      return { links: joined(Lk, { pp: inA(lt, f(0, .3)), pc: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    graph: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var Lk = floorLinks({ inputs: true, v: { gf: 'dashed', gb: 'dashed', fp: 'dashed', bp: 'dashed', pn: 'dashed', pr: 'dashed', nu: 'dashed' } });
      var Ls = floorLinks({ inputs: true });
      var a = { gf: inA(lt, f(2, .1)), gb: inA(lt, f(2, .1)), fp: inA(lt, f(2, .5)), bp: inA(lt, f(2, .75)), pn: inA(lt, f(3, .15)) };
      var links = joined(Lk, { gf: 1 - a.gf, gb: 1 - a.gb, fp: 1 - a.fp, bp: 1 - a.bp, pn: 1 - a.pn, pr: .5, nu: .5 }) +
        fade(Ls.gf.svg + Ls.gb.svg, a.gf) + fade(Ls.fp.svg, a.fp) + fade(Ls.bp.svg, a.bp) + fade(Ls.pn.svg, a.pn);
      var hi = { find: lt >= f(2, .5) && lt < L[3], bal: lt >= f(2, .75) && lt < L[3], prop: lt >= L[1] && lt < L[3], note: lt >= L[3], inp: lt >= L[2] && lt < f(2, .5) };
      var ents = floorEnts({ inputs: true, hi: hi, dim: { reqs: true, user: true } });
      var over = floorNames({ inputs: true, text: { reqs: 'Payment requests', user: 'User' } });
      over += note('Plain value: "City Power"', 'plain', inA(lt, f(1, .35)), -1) + note('Reference: a value from elsewhere', 'violet', inA(lt, f(1, .7)), 1);
      over += note('propose reads find and balance', 'violet', inA(lt, f(2, .8)), -1, 1);
      over += note('notify reads propose', 'violet', inA(lt, f(3, .3)), 1, 1);
      over += rail('Each reference is an arrow. The arrows make a graph.', 'mint', inA(lt, f(3, .65)));
      var pk = ride(Ls.fp.pts, lt, f(2, .5), .9, 'back') + ride(Ls.bp.pts, lt, f(2, .75), .9, 'back') + ride(Ls.pn.pts, lt, f(3, .15), .9, 'back');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var Lk = floorLinks({ inputs: true, v: { pr: 'dashed', nu: 'dashed' } });
      var r0 = f(3, .5), dr = (f(3, .95) - r0) / 4, k = lt < r0 ? 0 : Math.min(4, 1 + Math.floor((lt - r0) / dr));   // steps placed in the order
      var hi = { note: lt < L[2] || k === 4, find: k === 1, bal: k === 2, prop: k === 3 };
      var ents = floorEnts({ inputs: true, hi: hi, dim: { reqs: true, user: true } });
      var n = function (i, t) { return k > i ? (i + 1) + ' ' + t : t; };
      var over = floorNames({ inputs: true, text: { find: n(0, 'find'), bal: n(1, 'balance'), prop: n(2, 'propose'), note: n(3, 'notify'), reqs: 'Payment requests' },
        tone: { find: k > 0 ? 'mint' : null, bal: k > 1 ? 'mint' : null, prop: k > 2 ? 'mint' : null, note: k > 3 ? 'mint' : (lt < L[2] ? 'sand' : null) } });
      over += rail('Written order: notify, find, balance, propose', 'sand', span(lt, f(0, .2), r0));
      over += mid('Broken?', 'danger', span(lt, f(1, .1), f(2, .1)), -140);
      over += note('Forward dependency: valid', 'mint', inA(lt, f(2, .55)), -1);
      over += note('Ready when its sources are done', 'violet', inA(lt, f(3, .25)), 1);
      over += rail('Run order: find, balance, propose, notify', 'mint', inA(lt, f(3, .95)));
      over += note('Topological sort', 'violet', inA(lt, f(4, .25)), -1, 1) + note('GitHub Actions: needs', 'plain', inA(lt, f(4, .65)), 1, 1);
      var pk = ride(Lk.pn.pts, lt, f(0, .5), .9, 'back') + ride(Lk.fp.pts, lt, r0 + dr * 2, .8, 'back') + ride(Lk.bp.pts, lt, r0 + dr * 2, .8, 'back') + ride(Lk.pn.pts, lt, r0 + dr * 3, .8, 'back');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    four: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      // the checker (a lens: it reads the whole plan) on the centre line, one problem 4 cells out on each axis
      var C = { chk: G.lens(0, -14), cyc: G.form(-112, -70), unk: G.signpost(112, -70), inp: G.form(-112, 42), cost: G.coins(112, 42, 2) };
      var t = [L[1], f(2, .05), f(2, .5), L[3]];
      var Lk = { c: D.Connect(C.cyc, C.chk, {}), u: D.Connect(C.unk, C.chk, {}), i: D.Connect(C.inp, C.chk, {}), k: D.Connect(C.cost, C.chk, {}) };
      var ents = D.Lens({ x: C.chk.x, y: C.chk.y, highlight: true }) +
        fade(D.Form({ x: C.cyc.x, y: C.cyc.y, title: 'cycle', rows: [{ label: 'balance', mark: 'bad' }, { label: 'notify', mark: 'bad' }, { label: 'propose', mark: 'bad' }], highlight: lt >= t[0] && lt < t[1] }), inA(lt, t[0])) +
        fade(D.Signpost({ x: C.unk.x, y: C.unk.y, arms: [{ dir: 'U', label: 'approve' }], highlight: lt >= t[1] && lt < t[2] }), inA(lt, t[1])) +
        fade(D.Form({ x: C.inp.x, y: C.inp.y, title: 'inputs', rows: [{ label: 'user', mark: 'ok' }, { label: 'payee', mark: 'ok' }, { label: 'phone', mark: 'bad' }], highlight: lt >= t[2] && lt < t[3] }), inA(lt, t[2])) +
        fade(D.Coins({ x: C.cost.x, y: C.cost.y, stacks: [4, 6], highlight: lt >= t[3] }), inA(lt, t[3]));
      var over = name(C.chk, 'Checker', 'plain');
      over += fade(above(C.cyc, 'A cycle', 'danger', 44), inA(lt, t[0] + .3)) + fade(above(C.unk, 'Unknown step: approve', 'danger', 30), inA(lt, t[1] + .3)) +
        fade(name(C.inp, 'Unbound input: phone', 'danger'), inA(lt, t[2] + .3)) + fade(name(C.cost, 'Cost: $0.06 of $0.05', 'danger'), inA(lt, t[3] + .3));
      over += rail('Some plans must never start', 'sand', inA(lt, f(0, .5)));
      var pk = ride(Lk.c.pts, lt, t[0] + .3, .9, 'poison') + ride(Lk.u.pts, lt, t[1] + .3, .9, 'poison') + ride(Lk.i.pts, lt, t[2] + .3, .9, 'poison') + ride(Lk.k.pts, lt, t[3] + .3, .9, 'poison');
      return { links: joined(Lk, { c: inA(lt, t[0]), u: inA(lt, t[1]), i: inA(lt, t[2]), k: inA(lt, t[3]) }), ents: ents, packets: pk, over: over };
    },
    reject: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var M = G.model(CH.l.x, CH.l.y), GT = G.gate(CH.m.x, CH.m.y), W = G.person(CH.r.x, CH.r.y);
      var Lk = { mg: D.Connect(M, GT, { heads: 'both' }), gw: D.Connect(GT, W, { variant: 'cut' }) };
      var ents = D.Model({ x: M.x, y: M.y, mat: 'blue', highlight: lt >= L[2] && lt < L[3] }) +
        D.Gate({ x: GT.x, y: GT.y, state: 'closed', mat: 'blue', highlight: lt < L[2] }) +
        D.Person({ x: W.x, y: W.y, role: 'bot', face: 'left', dim: true, highlight: lt >= L[3] });
      var over = name(M, 'Planner model') + above(GT, 'Checker', 'plain', 44) + name(W, 'Workers', lt >= L[3] ? 'mint' : 'plain');
      over += note('One rejection: 4 problems', 'danger', inA(lt, f(0, .6)), -1);
      over += note('balance → notify → propose → balance', 'violet', inA(lt, f(1, .25)), 1);
      over += note('Fix it all in one try', 'mint', inA(lt, f(2, .4)), -1, 1);
      over += note('Workers that ran: none', 'mint', inA(lt, f(3, .35)), 1, 1);
      over += rail('Collect every problem, then reject once', 'sand', inA(lt, f(0, .2)));
      var pk = ride(Lk.mg.pts, lt, f(0, .55), 1.1, 'poison', true) + ride(Lk.mg.pts, lt, f(2, .35), 1.1, 'poison', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PL = G.form(CH.l.x, CH.l.y), GT = G.gate(CH.m.x, CH.m.y), T = G.table(CH.r.x, CH.r.y, 4, 2);
      var Lk = { pg: D.Connect(PL, GT, {}), gt: D.Connect(GT, T, {}) };
      var ents = D.Form({ x: PL.x, y: PL.y, rows: [{ label: 'notify' }, { label: 'find' }, { label: 'balance' }, { label: 'propose' }], highlight: lt >= L[1] && lt < L[2] }) +
        D.Gate({ x: GT.x, y: GT.y, state: 'open', mat: 'blue', highlight: lt < L[1] || lt >= L[2] }) +
        fade(D.Table({ x: T.x, y: T.y, rows: 4, cols: 2, status: ['ok', 'ok', 'ok', 'ok'], highlight: lt >= f(1, .5) && lt < L[2] }), inA(lt, f(1, .4)));
      var over = name(PL, 'The plan, as written') + above(GT, 'Checker', 'plain', 44) + fade(name(T, 'Run order', 'mint'), inA(lt, f(1, .45)));
      over += rail('Find out before step one runs', 'mint', inA(lt, f(0, .6)));
      over += note('References make a graph', 'violet', inA(lt, f(1, .2)), -1);
      over += note('The graph sets the order', 'violet', inA(lt, f(1, .5)), 1);
      over += note('Reject the whole plan at once', 'mint', inA(lt, f(2, .3)), -1, 1);
      over += note('Before any worker runs', 'mint', inA(lt, f(2, .6)), 1, 1);
      over += mid('Next: a plan that still hangs', 'sand', inA(lt, f(3, .3)), 196);
      var pk = ride(Lk.pg.pts, lt, f(1, .1), 1, 'msg') + ride(Lk.gt.pts, lt, f(1, .4), 1, 'back');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    }
  };
  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.end - .3); };
})();
