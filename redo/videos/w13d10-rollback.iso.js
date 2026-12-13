/* House 3D frames for "Roll back: stop the harm first, then prove it is clean" (w13d10-rollback).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The path (ask, obvious, switch, restore): the lesson stage diamond about the centre. The router (-112, 0) and the
     kill switch (112, 0) are a mirror pair; version 1.0.0 (0, -56) and 1.1.0 (0, 56) sit on the centre line; the users
     (-224, -56) and the payment requests (224, 56) are a pair turned about the centre.
   - Chains of four (trap, kitchen): x = -210, -70, 70, 210, at y = 35 and -35 in turn (V, U, V).
   - A hub with a mirror pair (where, clean, inventory): the hub on the centre line at (0, -56), the pair at (-140, 14)
     and (140, 14), and one lone object on the centre line at (0, 84) when the scene needs it.
   - Chains of three (record, moral): (-140, 14), (0, -56), (140, 14).
   Notes go in two columns at x = -250 and 250, or in one centred column. Rails are centred at the top.
   Facts (w13d10): the canary gets 25%; the client reads 8420 cents as dollars, so $84.20 becomes $8,420.00, under
   the $10,000 limit; the alert comes 10 s after the release; a traffic change takes 30 s and lets 3 more wrong
   proposals in; the kill switch takes 1 s; the release added the tag canary and the job reminder-sweep; REQ-9 is the
   one bad proposal before the alert; recovery 41 s, of which 30 s is the traffic change. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trap: 'A wrong result that passes', kitchen: 'A bad batch of sauce', obvious: 'The obvious fix',
    switch: 'The kill switch', where: 'Where the switch lives', restore: 'Go back', clean: 'Clean up and repair',
    inventory: 'Compare inventories', record: 'Test, resume, record', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  // one packet over several links in a row: segment k runs from t0 + k * dur
  function chain(segs, lt, t0, dur, kind) { return segs.map(function (s, k) { return ride(s && s.pts, lt, t0 + k * dur, dur, kind); }).join(''); }
  // the same run again and again from t0 to t1
  function loop(segs, lt, t0, t1, dur, kind, gap) {
    if (lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, per = dur * segs.length + g, k = (lt - t0) % per;
    return k > per - g ? '' : chain(segs, k, 0, dur, kind);
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var ROWY = [150, 184];
  function note(text, tone, a, side, row) { return fade(P({ x: side * 250, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function mid(text, tone, a, row) { return fade(P({ x: 0, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function links(L, al) { return Object.keys(L).map(function (k) { return !L[k] ? '' : (al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg); }).join(''); }

  // ---- the path: the lesson stage diamond -------------------------------------------------------------------------
  var O = { users: G.person(-224, -56), router: G.signpost(-112, 0), v1: G.container(0, -56), v2: G.container(0, 56),
    gate: G.gate(112, 0), reqs: G.ledger(224, 56) };
  // st: v2a (alpha of version 1.1.0), split ('100' | '75' | 'back'), paused, dim2, hi {id: true}, var {link: variant},
  // rows, names {id: text}, tones {id: tone}
  function path(st) {
    var hi = st.hi || {}, vv = st.vars || {};
    var Lk = {
      ur: D.Connect(O.users, O.router, { variant: vv.ur || 'solid' }),
      r1: D.Connect(O.router, O.v1, { variant: vv.r1 || 'solid' }),
      r2: D.Connect(O.router, O.v2, { variant: vv.r2 || 'solid' }),
      g1: D.Connect(O.v1, O.gate, { variant: vv.g1 || 'solid' }),
      g2: D.Connect(O.v2, O.gate, { variant: vv.g2 || 'solid' }),
      gq: D.Connect(O.gate, O.reqs, { variant: vv.gq || (st.paused ? 'cut' : 'solid') })
    };
    var arms = st.split === '100' ? [{ dir: 'V', label: '100%', on: true }] :
      st.split === 'back' ? [{ dir: 'V', label: '100%', on: true }, { dir: 'U', label: '0%', on: false }] :
        [{ dir: 'V', label: '75%', on: true }, { dir: 'U', label: '25%', on: true }];
    var v2a = st.v2a == null ? 1 : st.v2a;
    var ents = D.Person({ x: O.users.x, y: O.users.y, role: 'customer', face: 'right', highlight: hi.users }) +
      D.Signpost({ x: O.router.x, y: O.router.y, arms: arms, highlight: hi.router }) +
      D.Container({ x: O.v1.x, y: O.v1.y, mat: 'blue', label: '1.0.0', highlight: hi.v1 }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: st.paused ? 'closed' : 'open', mat: st.paused ? 'orange' : 'blue', highlight: hi.gate }) +
      fade(D.Container({ x: O.v2.x, y: O.v2.y, mat: 'orange', label: '1.1.0', highlight: hi.v2, dim: st.dim2 }), v2a) +
      D.Ledger({ x: O.reqs.x, y: O.reqs.y, rows: st.rows == null ? 2 : st.rows, highlight: hi.reqs });
    var N = Object.assign({ users: 'Users', router: 'Router', v1: 'helper-00001', v2: 'helper-00002',
      gate: st.paused ? 'Kill switch: on' : 'Kill switch: off', reqs: 'Payment requests' }, st.names || {});
    var T = Object.assign({ gate: st.paused ? 'danger' : 'plain' }, st.tones || {});
    var over = name(O.users, N.users, T.users) + name(O.router, N.router, T.router) + above(O.v1, N.v1, T.v1 || 'plain', 34) +
      fade(name(O.v2, N.v2, T.v2), v2a) + name(O.gate, N.gate, T.gate) + name(O.reqs, N.reqs, T.reqs);
    var al = { r2: v2a, g2: v2a };
    return { Lk: Lk, links: links(Lk, al), ents: ents, over: over };
  }
  var GOOD = function (Lk) { return [Lk.ur, Lk.r1, Lk.g1, Lk.gq]; }, BAD = function (Lk) { return [Lk.ur, Lk.r2, Lk.g2, Lk.gq]; };

  // ---- other layouts ----------------------------------------------------------------------------------------------
  var C4 = [[-210, 35], [-70, -35], [70, 35], [210, -35]];          // a chain of four: V, U, V
  var HUB = [0, -56], PAIR = [[-140, 14], [140, 14]], LONE = [0, 84];  // a hub, its mirror pair, one lone object
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };

  var S = {
    ask: function (lt, L) {
      var two = lt >= L[1], alert = lt >= L[2] + 1.2;
      var p = path({ v2a: inA(lt, L[1]), split: two ? '75' : '100', rows: alert ? 3 : 2,
        hi: { users: lt < L[1], v2: lt >= L[2] && lt < L[3], reqs: alert && lt < L[3] },
        names: { v2: 'helper-00002: new client' }, tones: { v2: lt >= L[2] ? 'danger' : 'plain' } });
      var over = p.over;
      over += rail('Version 1.0.0 serves all the users', 'ink', span(lt, .3, L[1]));
      over += rail('Version 1.1.0 gets a quarter of the traffic', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('+10 s: an alert. A wrong amount.', 'danger', inA(lt, L[2] + 1.2));
      over += rail('What do you do first?', 'violet', inA(lt, L[3] + .3), 1);
      var pk = loop(GOOD(p.Lk), lt, .4, L[3] + 9, .7, 'req', .4) + (two ? ride(p.Lk.ur.pts, lt, L[2], .6, 'poison') +
        chain([p.Lk.r2, p.Lk.g2, p.Lk.gq], lt, L[2] + .6, .6, 'poison') : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var B = G.receipt(C4[0][0], C4[0][1]), V2 = G.container(C4[1][0], C4[1][1]), LM = G.gate(C4[2][0], C4[2][1]), CK = G.lens(C4[3][0], C4[3][1]);
      var Lk = { bv: D.Connect(B, V2, {}), vl: D.Connect(V2, LM, {}), lc: D.Connect(LM, CK, {}) };
      var ents = D.Receipt({ x: B.x, y: B.y, lines: 2, total: '$84.20', highlight: lt < L[1] }) +
        D.Container({ x: V2.x, y: V2.y, mat: 'orange', label: '1.1.0', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Gate({ x: LM.x, y: LM.y, state: 'open', highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Lens({ x: CK.x, y: CK.y, highlight: lt >= L[3] && lt < L[4] }), inA(lt, L[3]));
      var over = name(B, 'Bill: $84.20') + above(V2, 'New client: cents read as dollars', lt >= L[0] + 2.4 ? 'danger' : 'plain', 34) +
        fade(name(LM, 'Limit $10,000: it passes', 'sand'), inA(lt, L[2] + .4)) +
        fade(above(CK, 'Result check: amount = amount due', 'mint', 40), inA(lt, L[3] + .3));
      over += fade(name(V2, 'Proposes $8,420.00', 'danger'), inA(lt, L[1] + 1));
      over += rail('Look at the fault', 'ink', span(lt, .3, L[1]));
      over += rail('$84.20 becomes $8,420.00', 'danger', span(lt, L[1] + .3, L[2]));
      over += rail('Under the limit, so every rule lets it through', 'sand', span(lt, L[2] + .3, L[3]));
      over += rail('Only the result check sees it', 'mint', span(lt, L[3] + .3, L[4]));
      over += rail('A canary: a fault reaches a few users', 'violet', inA(lt, L[4] + .3));
      over += note('25%: version 1.1.0', 'sand', inA(lt, L[4] + 1.2), -1) + note('75%: version 1.0.0', 'plain', inA(lt, L[4] + 1.2), 1);
      var pk = ride(Lk.bv.pts, lt, L[0] + .6, 1, 'req') + ride(Lk.vl.pts, lt, L[2] + .2, 1, 'poison') + ride(Lk.lc.pts, lt, L[3] + .2, 1, 'poison');
      return { links: links(Lk, { vl: inA(lt, L[2]), lc: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    kitchen: function (lt, L) {
      var CK = G.person(C4[0][0], C4[0][1]), PS = G.gate(C4[1][0], C4[1][1]), RC = G.docs(C4[2][0], C4[2][1]), PL = G.ledger(C4[3][0], C4[3][1]);
      var Lk = { cp: D.Connect(CK, PS, {}), pr: D.Connect(PS, RC, {}), rp: D.Connect(RC, PL, {}) };
      var stop = lt >= L[1] + .6, open = lt >= L[3] + 1.6;
      var ents = D.Person({ x: CK.x, y: CK.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Gate({ x: PS.x, y: PS.y, state: stop && !open ? 'closed' : 'open', mat: stop && !open ? 'orange' : 'blue', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Docs({ x: RC.x, y: RC.y, highlight: lt >= L[2] && lt < L[2] + 2.2 || lt >= L[3] && lt < L[4] }), inA(lt, L[2])) +
        fade(D.Ledger({ x: PL.x, y: PL.y, rows: 4, highlight: lt >= L[2] + 2.2 && lt < L[3] }), inA(lt, L[2] + 2));
      var over = name(CK, 'The cook') + name(PS, open ? 'Orders: open again' : stop ? 'Orders: stopped' : 'Orders', open ? 'mint' : stop ? 'danger' : 'plain') +
        fade(name(RC, 'The old recipe'), inA(lt, L[2] + .3)) + fade(above(PL, 'Plates that went out', 'plain', 34), inA(lt, L[2] + 2.3));
      over += rail('A bad batch of sauce', 'ink', span(lt, .3, L[4]));
      over += note('Stop orders = kill switch', 'violet', inA(lt, L[1] + 1.2), -1, 0) + note('Old recipe = last good revision', 'violet', inA(lt, L[2] + 1.2), -1, 1) +
        note('Plates out = open requests', 'violet', inA(lt, L[2] + 3), 1, 0) + note('Taste = repeat tests', 'violet', inA(lt, L[3] + .6), 1, 1);
      over += rail('Where it breaks: a guest eats a plate', 'danger', span(lt, L[4] + .3, L[4] + 3.4));
      over += rail('A payment request waits, so you can cancel it', 'mint', inA(lt, L[4] + 3.6));
      var pk = ride(Lk.cp.pts, lt, L[1] + .1, .9, 'msg') + ride(Lk.pr.pts, lt, L[2] + .1, .9, 'msg') + ride(Lk.rp.pts, lt, L[2] + 2.3, .9, 'back');
      return { links: links(Lk, { pr: inA(lt, L[2]), rp: inA(lt, L[2] + 2) }), ents: ents, packets: pk, over: over };
    },
    obvious: function (lt, L) {
      var n = lt < L[3] ? 3 : 3 + Math.min(3, Math.floor((lt - L[3]) / 1));
      var p = path({ rows: n, hi: { router: lt < L[2], v2: lt >= L[2] && lt < L[3], reqs: lt >= L[3] },
        tones: { v2: 'danger', router: lt >= L[1] ? 'sand' : 'plain' } });
      var over = p.over;
      over += rail('The obvious fix: move the traffic back', 'sand', inA(lt, .3));
      over += note('Traffic change: 30 s', 'sand', inA(lt, L[1] + 1.4), -1);
      over += note('Still 25% to helper-00002', 'danger', inA(lt, L[2] + 1.6), 1);
      over += mid('3 more wrong payment requests', 'danger', inA(lt, L[3] + 1.2), 1);
      var pk = loop(GOOD(p.Lk), lt, .4, 99, .6, 'req', .3) + loop(BAD(p.Lk), lt, L[2] + .3, 99, .6, 'poison', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    switch: function (lt, L) {
      var on = lt >= L[2] + .4;
      var p = path({ paused: on, rows: 3, hi: { gate: lt < L[3], reqs: lt >= L[3] },
        names: { gate: on ? 'Kill switch: on' : 'Kill switch' }, tones: { v2: 'danger' } });
      var over = p.over;
      over += rail('Start with the kill switch', 'ink', inA(lt, .3));
      over += note('One setting, read on each request', 'violet', inA(lt, L[1] + .3), -1);
      over += note('Questions: still answered', 'mint', inA(lt, L[2] + 2.6), 1);
      over += rail('1 s later: the harm stops, on every version', 'mint', inA(lt, L[3] + .3), 1);
      var pk = loop([p.Lk.ur, p.Lk.r1, p.Lk.g1], lt, .4, 99, .6, 'req', .4) + loop(BAD(p.Lk), lt, .6, L[2] + .3, .6, 'poison', .5) +
        loop([p.Lk.ur, p.Lk.r2, p.Lk.g2], lt, L[2] + 1.4, 99, .6, 'req', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    where: function (lt, L) {
      var ST = dbAt(HUB[0], HUB[1]), A = G.container(PAIR[0][0], PAIR[0][1]), B = G.container(PAIR[1][0], PAIR[1][1]), NW = G.container(LONE[0], LONE[1]);
      var Lk = { sa: D.Connect(ST, A, {}), sb: D.Connect(ST, B, {}) };
      var ents = D.Cylinder({ x: ST.x, y: ST.y, rx: 34, h: 30, icon: 'database', highlight: lt < L[1] }) +
        D.Container({ x: A.x, y: A.y, mat: 'blue', label: '1.0.0' }) + D.Container({ x: B.x, y: B.y, mat: 'orange', label: '1.1.0' }) +
        fade(D.Container({ x: NW.x, y: NW.y, mat: 'orange', label: 'new', highlight: lt >= L[1] + 2 && lt < L[2] + 3 }), inA(lt, L[1] + 2));
      var over = above(ST, 'Settings store: kill switch', 'mint', 44) + name(A, 'helper-00001') + name(B, 'helper-00002') +
        fade(name(NW, 'A new revision: a deploy', 'danger'), inA(lt, L[1] + 2.3));
      over += rail('Every revision reads the store', 'ink', span(lt, .3, L[1]));
      over += rail('Not an environment variable', 'danger', inA(lt, L[1] + .3));
      over += note('Settings store: about 1 s', 'mint', inA(lt, L[2] + .6), -1, 1) + note('A deploy: the slow step', 'danger', inA(lt, L[2] + 1.4), 1, 1);
      var pk = loop([Lk.sa], lt, .4, 99, .9, 'back', .5) + loop([Lk.sb], lt, .4, 99, .9, 'back', .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    restore: function (lt, L) {
      var back = lt >= L[1] + 2.2;
      var p = path({ paused: true, split: back ? 'back' : '75', dim2: lt >= L[2], rows: 3,
        vars: back ? { r2: 'off', g2: 'off' } : {},
        hi: { v1: lt < L[1] + 2.2 || lt >= L[3], router: back && lt < L[2], v2: lt >= L[2] && lt < L[3] },
        names: { v1: 'helper-00001: the last good version', v2: lt >= L[2] ? 'helper-00002: kept, 0%' : 'helper-00002' },
        tones: { v1: 'mint', v2: lt >= L[2] ? 'plain' : 'danger' } });
      var over = p.over;
      over += rail('A revision never changes', 'ink', span(lt, .3, L[3]));
      over += note('All traffic: 1.0.0', 'mint', inA(lt, L[1] + 2.4), -1);
      over += note('Kept for debugging', 'plain', inA(lt, L[2] + 1.4), 1);
      over += rail('The traffic stays pinned to 1.0.0', 'sand', inA(lt, L[3] + 1.6));
      over += mid('Next release: move it on purpose', 'violet', inA(lt, L[3] + 4), 1);
      var pk = back ? loop([p.Lk.ur, p.Lk.r1, p.Lk.g1], lt, L[1] + 2.4, 99, .6, 'req', .4) :
        loop([p.Lk.ur, p.Lk.r1, p.Lk.g1], lt, .4, L[1] + 2.2, .6, 'req', .4) + loop([p.Lk.ur, p.Lk.r2, p.Lk.g2], lt, .7, L[1] + 2.2, .6, 'req', .8);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    clean: function (lt, L) {
      var V = G.container(HUB[0], HUB[1]), TG = G.key(PAIR[0][0], PAIR[0][1]), JB = G.hourglass(PAIR[1][0], PAIR[1][1]), RQ = G.ledger(LONE[0], LONE[1]);
      var gone = lt >= L[1] + 3.6, done = lt >= L[3] + 2;
      var Lk = { tv: D.Connect(TG, V, { variant: gone ? 'off' : 'solid' }), jv: D.Connect(JB, V, { variant: gone ? 'off' : 'solid' }) };
      var pa = inA(lt, L[1]) * (gone ? .4 : 1);
      var ents = D.Container({ x: V.x, y: V.y, mat: 'orange', label: '1.1.0', dim: true, highlight: lt < L[1] }) +
        fade(D.Key({ x: TG.x, y: TG.y, highlight: lt >= L[1] && lt < L[1] + 3.6 }), pa) +
        fade(D.Hourglass({ x: JB.x, y: JB.y, highlight: lt >= L[1] && lt < L[1] + 3.6 }), pa) +
        fade(D.Ledger({ x: RQ.x, y: RQ.y, rows: 3, highlight: lt >= L[2] && !done }), inA(lt, L[2]));
      var over = above(V, 'helper-00002: 0% traffic', 'plain', 34) +
        fade(P({ x: TG.x, y: PAIR[0][1] + 62, tone: gone ? 'mint' : 'sand', text: gone ? 'Tag canary: removed' : 'Tag: canary' }), inA(lt, L[1] + .3)) +
        fade(P({ x: JB.x, y: PAIR[1][1] + 62, tone: gone ? 'mint' : 'sand', text: gone ? 'Job: deleted' : 'Job: reminder-sweep' }), inA(lt, L[1] + .8)) +
        fade(name(RQ, done ? 'REQ-9: cancelled' : 'REQ-9: $8,420.00, pending', done ? 'mint' : 'danger'), inA(lt, L[2] + .4));
      over += rail('The traffic is back. Done? Not yet.', 'sand', span(lt, .3, L[2]));
      over += rail('Repair the data', 'ink', inA(lt, L[2] + .3));
      over += note('No money moved', 'mint', inA(lt, L[3] + 1), -1, 0) + note('Good requests: left alone', 'plain', inA(lt, L[3] + 1.4), 1, 0);
      var pk = gone ? '' : loop([Lk.tv], lt, L[1] + .4, L[1] + 3.4, .9, 'req', .4) + loop([Lk.jv], lt, L[1] + .9, L[1] + 3.4, .9, 'req', .4);
      return { links: links(Lk, { tv: inA(lt, L[1]), jv: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    inventory: function (lt, L) {
      var SCL = G.scales(HUB[0], HUB[1]), BF = G.docs(PAIR[0][0], PAIR[0][1]), AF = G.docs(PAIR[1][0], PAIR[1][1]);
      var Lk = { bs: D.Connect(BF, SCL, {}), as: D.Connect(AF, SCL, {}) };
      var ents = D.Scales({ x: SCL.x, y: SCL.y, highlight: lt < L[1] || lt >= L[3] }) +
        fade(D.Docs({ x: BF.x, y: BF.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Docs({ x: AF.x, y: AF.y, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = above(SCL, 'Compare', 'plain', 30) + fade(name(BF, 'Before the release'), inA(lt, L[1] + .3)) + fade(name(AF, 'After the recovery'), inA(lt, L[2] + .3));
      over += rail('How do you know that you got everything?', 'violet', span(lt, .3, L[2]));
      over += fade(P({ x: 0, y: 118, text: 'revisions · traffic · tags · settings · jobs', tone: 'plain' }), inA(lt, L[1] + 1.4));
      over += rail('Every difference needs a reason', 'ink', inA(lt, L[2] + 1.6));
      over += mid('1 difference: helper-00002 at 0%, allowed', 'mint', inA(lt, L[3] + .8), 1);
      var pk = ride(Lk.bs.pts, lt, L[2] + .6, 1, 'msg') + ride(Lk.as.pts, lt, L[2] + .6, 1, 'msg') + ride(Lk.bs.pts, lt, L[3] + .3, 1, 'msg') + ride(Lk.as.pts, lt, L[3] + .3, 1, 'msg');
      return { links: links(Lk, { bs: inA(lt, L[1]), as: inA(lt, L[2]) }), ents: ents, packets: pk, over: over };
    },
    record: function (lt, L) {
      var TS = G.form(PAIR[0][0], PAIR[0][1]), GT = G.gate(HUB[0], HUB[1]), RQ = G.ledger(PAIR[1][0], PAIR[1][1]), SW = G.stopwatch(LONE[0], LONE[1]);
      var off = lt >= L[1] + 2.6;
      var Lk = { tg: D.Connect(TS, GT, {}), gr: D.Connect(GT, RQ, { variant: off ? 'solid' : 'cut' }) };
      var marks = [lt >= L[0] + 1.2 ? 'ok' : null, lt >= L[0] + 2 ? 'ok' : null];
      var ents = D.Form({ x: TS.x, y: TS.y, title: 'Tests', rows: [{ label: 'amount', mark: marks[0] }, { label: 'proposal', mark: marks[1] }], highlight: lt < L[1] }) +
        D.Gate({ x: GT.x, y: GT.y, state: off ? 'open' : 'closed', mat: off ? 'blue' : 'orange', highlight: lt >= L[1] && lt < L[2] }) +
        D.Ledger({ x: RQ.x, y: RQ.y, rows: off ? 4 : 3 }) +
        fade(D.Stopwatch({ x: SW.x, y: SW.y, value: .7, highlight: lt >= L[2] }), inA(lt, L[2]));
      var over = name(TS, 'Repeat tests: write nothing') + above(GT, off ? 'Kill switch: off' : 'Kill switch: on', off ? 'mint' : 'danger', 36) +
        name(RQ, off ? 'Payments: on again' : 'Payments: paused', off ? 'mint' : 'plain') + fade(name(SW, 'Recovery: 41 s', 'mint'), inA(lt, L[2] + .3));
      over += rail('Test the restored version', 'ink', span(lt, .3, L[1]));
      over += rail('A test fails? Stop. Payments stay paused.', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('From the alert to the resume', 'ink', inA(lt, L[2] + .3));
      over += note('Traffic change: 30 s', 'sand', inA(lt, L[3] + .4), -1) + note('Everything else: 11 s', 'plain', inA(lt, L[3] + 1.2), 1);
      var pk = ride(Lk.tg.pts, lt, L[1] + 1.6, .9, 'msg') + (off ? loop([Lk.gr], lt, L[1] + 2.8, 99, .9, 'req', .6) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var GT = G.gate(PAIR[0][0], PAIR[0][1]), V1 = G.container(HUB[0], HUB[1]), SW = G.stopwatch(PAIR[1][0], PAIR[1][1]);
      var Lk = { gv: D.Connect(GT, V1, {}), vs: D.Connect(V1, SW, {}) };
      var ents = fade(D.Gate({ x: GT.x, y: GT.y, state: 'closed', mat: 'orange', highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Container({ x: V1.x, y: V1.y, mat: 'blue', label: '1.0.0', highlight: lt >= L[2] && lt < L[2] + 2.4 }), inA(lt, L[2])) +
        fade(D.Stopwatch({ x: SW.x, y: SW.y, value: .7, highlight: lt >= L[2] + 4.6 && lt < L[3] }), inA(lt, L[2] + 4.4));
      var over = fade(name(GT, '1. Kill switch: 1 s', 'mint'), inA(lt, L[1] + .3)) + fade(above(V1, '2. Restore the old revision', 'plain', 34), inA(lt, L[2] + .3)) +
        fade(name(SW, 'Write the time down', 'mint'), inA(lt, L[2] + 4.6));
      over += rail('What do you do first?', 'violet', span(lt, .3, L[3]));
      over += rail('Not the traffic change', 'danger', span(lt, L[1] + .2, L[3]), 1);
      over += note('Clean up · cancel', 'plain', inA(lt, L[2] + 2.6), -1) + note('Test · resume', 'plain', inA(lt, L[2] + 3.6), 1);
      over += rail('Stop the harm first. Then go back.', 'mint', inA(lt, L[3] + .3));
      var pk = ride(Lk.gv.pts, lt, L[2] + .3, 1, 'msg') + ride(Lk.vs.pts, lt, L[2] + 4.5, 1, 'msg');
      return { links: links(Lk, { gv: inA(lt, L[2]), vs: inA(lt, L[2] + 4.4) }), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
