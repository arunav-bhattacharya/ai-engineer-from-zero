/* House 3D frames for "The ship check, a tagged release, and telling people" (w13d7-ship).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred. The notes R(i) of a scene form two columns at the same distance NL[scene][0]
  // from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][i] = [side, row] puts note i in the left
  // (-1) or right (1) column, or on the centre line (0); the columns split at a line. TOP sits on the centre line just
  // above the drawing (NL[scene][2]), LOW just under the notes (NL[scene][3]).
  window.CEN = { ask: [-103, 60], pilot: [-116, 23], checks: [-175, 79], predict: [-103, 60], break: [-182, 38], tag: [-103, 57], guard: [-103, 13], moral: [-103, 11] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 121, -109, 187], pilot: [190, 107, -123, 203], checks: [190, 165, -109, 261], predict: [190, 121, -109, 187], break: [190, 154, -109, 220], tag: [190, 121, -109, 217], guard: [190, 121, -167, 187], moral: [190, 121, -167, 187] };
  var SLOT = { ask: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0] }, pilot: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1], 4: [1, 2] }, checks: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1] }, predict: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] }, break: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] }, tag: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1], 4: [1, 2] }, guard: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] }, moral: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pilot: 'A pilot', checks: 'The ship check', predict: 'Make a guess',
    break: 'A key in git', tag: 'A tag with evidence', guard: 'The limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }

  // you run the ship check 8 cells down U; the live service or a leaked key 8 cells further down U; the release 8 cells
  // up V from the check; the scorecard reaches it from 10 cells down its U line; the pinned profile 10 cells up its V line
  var Sy = { you: G.person(-280, -56), list: G.form(-168, 0), live: G.container(-56, 56), key: G.key(-56, 56),
    rel: G.container(-56, -56), card: G.table(84, 14, 6, 2), pin: G.podium(84, -126) };
  // the analogy: a pilot, the checklist 8 cells down U, the logbook 8 cells up V from it, a passenger further along U
  var An = { pilot: G.person(-280, -70), list: G.form(-168, -14), log: G.ledger(-56, -70), pax: G.person(84, -14) };
  var TOP = function () { var m = NL[NS] || []; return { x: CX, y: m[2] != null ? m[2] : -188 }; };
  var LOW = function () { var m = NL[NS] || []; return { x: CX, y: m[3] != null ? m[3] : 214 }; };
  var R = function (i) { var q = (SLOT[NS] || {})[i] || [1, i], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function npill(at, text, tone, a) { return fade('<g class="sym-note">' + P({ x: at.x, y: at.y, text: text, tone: tone }) + '</g>', a); }
  var CHECKS = ['money rules', 'evals', 'README', 'git', 'Dockerfile'];

  // the floor; o: hi {...}, k (checks ticked, 0 to 5), bad (index of a failing check), live, key ('gold' | 'green'),
  // rel (the release shows), card (the scorecard shows), pin (the podium shows)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, k = o.k == null ? 5 : o.k;
    var rows = CHECKS.map(function (c, i) { return { label: c, mark: i === o.bad ? 'bad' : (i < k ? 'ok' : '') }; });
    var yl = D.Connect(Sy.you, Sy.list, { heads: 'end', variant: hi.yl ? 'solid' : 'dashed' }),
      lv = D.Connect(Sy.list, o.key ? Sy.key : Sy.live, { heads: 'end', variant: hi.lv ? 'solid' : 'dashed' }),
      lr = D.Connect(Sy.list, Sy.rel, { heads: 'end', variant: hi.lr ? 'solid' : 'dashed' }),
      cr = D.Connect(Sy.card, Sy.rel, { heads: 'end', variant: hi.cr ? 'solid' : 'dashed' }),
      rp = D.Connect(Sy.rel, Sy.pin, { heads: 'end', variant: hi.rp ? 'solid' : 'dashed' });
    var links = yl.svg + (o.live || o.key ? lv.svg : '') + (o.rel ? lr.svg : '') + (o.rel && o.card ? cr.svg : '') + (o.pin ? rp.svg : '');
    var ents = '';
    if (o.pin) ents += D.Podium({ x: Sy.pin.x, y: Sy.pin.y, highlight: hi.pin });
    if (o.rel) ents += fade(D.Container({ x: Sy.rel.x, y: Sy.rel.y, label: 'v1.0.0', highlight: hi.rel }), o.relA == null ? 1 : o.relA);
    ents += D.Person({ x: Sy.you.x, y: Sy.you.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.you });
    if (o.card) ents += D.Table({ x: Sy.card.x, y: Sy.card.y, rows: 6, cols: 2, status: ['ok', 'ok', 'bad', 'ok', 'ok', 'bad'], highlight: hi.card });
    ents += D.Form({ x: Sy.list.x, y: Sy.list.y, rows: rows, highlight: hi.list });
    if (o.live) ents += D.Container({ x: Sy.live.x, y: Sy.live.y, label: 'live', highlight: hi.live });
    if (o.key) ents += D.Key({ x: Sy.key.x, y: Sy.key.y, mat: o.key, highlight: hi.key });
    var tone = function (n) { return hi[n] ? 'mint' : 'plain'; };
    var over = P({ x: Sy.you.x - 50, y: Sy.you.y + 20, text: 'you', tone: 'plain' }) +
      P({ x: Sy.list.x - 6, y: G.under(Sy.list) + 4, text: 'ship_check.py', tone: tone('list') });
    if (o.rel) over += fade(P({ x: Sy.rel.x - 92, y: Sy.rel.y - 12, text: 'the release', tone: tone('rel') }), o.relA == null ? 1 : o.relA);
    if (o.card) over += P({ x: Sy.card.x + 6, y: G.under(Sy.card) + 6, text: 'the scorecard', tone: tone('card') });
    if (o.live) over += P({ x: Sy.live.x + 6, y: G.under(Sy.live) + 4, text: 'the live service', tone: tone('live') });
    if (o.key) over += P({ x: Sy.key.x + 6, y: G.under(Sy.key) + 8, text: o.key === 'green' ? 'a new key' : '.env.leak', tone: o.key === 'green' ? 'mint' : 'danger' });
    if (o.pin) over += P({ x: Sy.pin.x - 96, y: Sy.pin.y + 4, text: 'pinned first', tone: tone('pin') });
    return { links: links, ents: ents, over: over, yl: yl, lv: lv, lr: lr, cr: cr, rp: rp };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { rel: lt >= L[1], relA: .35, card: true, hi: { card: lt < L[1], yl: lt < L[1] } });
      var over = npill(R(0), 'the evals pass', 'mint', inA(lt, L[0] + .6));
      over += npill(R(1), 'the demo is recorded', 'mint', inA(lt, L[0] + 2.4));
      over += npill(R(2), 'almost done, forever?', 'sand', inA(lt, L[1] + .4));
      over += npill(LOW(), 'what does shipped mean?', 'ink', inA(lt, L[2] + 1.4));
      var pk = ride(F.yl.pts, lt, L[0] + .4, 1.0, 'req');
      return out(F, pk, over);
    },
    pilot: function (lt, L) {
      var k = Math.max(0, Math.min(5, Math.floor((lt - L[0] - 2.4) / 1.0)));
      var rows = ['fuel', 'flaps', 'doors', 'radio', 'lights'].map(function (c, i) { return { label: c, mark: i < k ? 'ok' : '' }; });
      var fl = D.Connect(An.list, An.log, { heads: 'end', variant: lt >= L[1] + 4 ? 'solid' : 'dashed' });
      var pl = D.Connect(An.pilot, An.list, { heads: 'end', variant: lt < L[1] ? 'solid' : 'dashed' });
      var ents = fade(D.Ledger({ x: An.log.x, y: An.log.y, rows: 5, highlight: lt >= L[1] + 4 && lt < L[2] }), inA(lt, L[1] + 4)) +
        D.Person({ x: An.pilot.x, y: An.pilot.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        fade(D.Person({ x: An.pax.x, y: An.pax.y, role: 'customer', face: 'left', highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2] + .4)) +
        D.Form({ x: An.list.x, y: An.list.y, rows: rows, highlight: lt >= L[1] && lt < L[1] + 4 });
      var over = P({ x: An.pilot.x - 58, y: An.pilot.y + 20, text: 'a pilot', tone: 'plain' }) +
        P({ x: An.list.x - 6, y: G.under(An.list) + 4, text: 'the checklist', tone: 'plain' }) +
        pill({ x: An.log.x + 6, y: G.under(An.log) + 6 }, 'the logbook', 'plain', inA(lt, L[1] + 4)) +
        pill({ x: An.pax.x + 6, y: G.under(An.pax) + 8 }, 'a passenger', 'plain', inA(lt, L[2] + .4));
      over += npill(TOP(), 'the same checklist, every flight', 'sand', inA(lt, L[0] + .4));
      over += npill(R(0), 'each item = one check', 'violet', inA(lt, L[1] + 1.0));
      over += npill(R(1), 'the logbook = the release', 'violet', inA(lt, L[1] + 5.2));
      over += npill(R(2), 'breaks: passengers trust the airline', 'danger', inA(lt, L[2] + 1.4));
      over += npill(R(3), 'a stranger trusts what they see', 'sand', inA(lt, L[2] + 4.6));
      over += npill(R(4), 'so the evidence ships with it', 'mint', inA(lt, L[3] + .4));
      var pk = ride(fl.pts, lt, L[1] + 4.4, 1.0, 'msg');
      return { links: pl.svg + fl.svg, ents: ents, packets: pk, over: over };
    },
    checks: function (lt, L) {
      var k = Math.max(0, Math.min(5, Math.floor((lt - L[0] - 3.0) / 1.1) + 1));
      var F = floor(lt, { k: k, live: lt >= L[1], hi: { list: lt < L[1] || lt >= L[2], live: lt >= L[1] && lt < L[2], lv: lt >= L[1] && lt < L[2], yl: lt < 2 } });
      var over = npill(R(0), 'five checks that code can run', 'violet', inA(lt, L[0] + 2.4));
      over += npill(R(1), 'HELPER_URL: the smoke test too', 'sand', inA(lt, L[1] + .6));
      over += npill(R(2), 'links · release · pin: by hand', 'violet', inA(lt, L[1] + 5.0));
      over += npill(R(3), 'release check: live, clean, full run', 'sand', inA(lt, L[2] + .4));
      over += npill(R(4), 'all pass: the release commands', 'mint', inA(lt, L[2] + 3.6));
      var pk = ride(F.yl.pts, lt, L[0] + .4, 1.0, 'req') + ride(F.lv.pts, lt, L[1] + 1.4, 1.0, 'req');
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var ship = lt >= L[1];
      var F = floor(lt, { card: true, rel: ship, relA: inA(lt, L[1] + .2), hi: { card: !ship || lt >= L[2], rel: ship && lt < L[2], lr: ship } });
      var over = npill(R(0), 'pass^3 91% on 23 tasks', 'sand', inA(lt, L[0] + 1.0));
      over += npill(R(1), 'two tasks still fail', 'danger', inA(lt, L[0] + 3.4));
      over += npill(LOW(), 'ship, or hold the release?', 'ink', span(lt, L[0] + 5.6, L[1]));
      over += npill(R(2), 'no must-pass failure: ship', 'mint', inA(lt, L[1] + .6));
      over += npill(R(3), 'known limits go in the README', 'violet', inA(lt, L[2] + 2.0));
      var pk = ride(F.lr.pts, lt, L[1] + .6, 1.0, 'msg');
      return out(F, pk, over);
    },
    break: function (lt, L) {
      var rotated = lt >= L[2] + 1.2, gone = lt >= L[2] + 5.0;
      var F = floor(lt, { key: gone ? null : (rotated ? 'green' : 'gold'), bad: gone ? null : 3, hi: { key: !gone, lv: lt < L[1] + 2, list: gone, yl: gone } });
      var over = npill(TOP(), 'delete the file and commit?', 'sand', inA(lt, L[0] + 2.0));
      over += npill(R(0), 'git history keeps every version', 'danger', inA(lt, L[1] + .4));
      over += npill(R(1), 'the key still sits in the repo', 'danger', inA(lt, L[1] + 3.0));
      over += npill(R(2), '1. rotate the key', 'sand', inA(lt, L[2] + 1.2));
      over += npill(R(3), '2. remove the file · 3. check again', 'mint', inA(lt, L[2] + 5.0));
      var pk = ride(F.lv.pts, lt, L[0] + .6, 1.0, 'poison') + ride(F.yl.pts, lt, L[2] + 5.4, 1.0, 'req');
      return out(F, pk, over);
    },
    tag: function (lt, L) {
      var F = floor(lt, { rel: true, card: true, hi: { rel: lt < L[1], lr: lt < L[2], cr: lt >= L[1], card: lt >= L[2] } });
      var over = npill(R(0), 'a tag names one commit', 'violet', inA(lt, L[0] + 1.4));
      over += npill(R(1), 'v1.0.0 = the code you tested', 'mint', inA(lt, L[0] + 4.4));
      over += npill(R(2), 'commit README, scorecard, manifest', 'sand', inA(lt, L[1] + .4));
      over += npill(R(3), 'then tag · push · release', 'sand', inA(lt, L[1] + 3.4));
      over += npill(R(4), 'every number has its evidence', 'mint', inA(lt, L[2] + .4));
      var pk = ride(F.lr.pts, lt, L[0] + 1.4, 1.0, 'msg') + ride(F.cr.pts, lt, L[1] + 3.4, 1.0, 'msg') + ride(F.lr.pts, lt, L[1] + 4.6, 1.0, 'msg');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { rel: true, card: true, pin: true, hi: { list: lt < L[1], pin: lt >= L[0] + 3.2 && lt < L[1], card: lt >= L[1] } });
      var over = npill(R(0), 'code checks only what code can check', 'violet', inA(lt, L[0] + 1.4));
      over += npill(R(1), 'links · pin · post: by hand', 'sand', inA(lt, L[0] + 3.2));
      over += npill(R(2), 'only numbers from your own runs', 'mint', inA(lt, L[1] + .6));
      over += npill(R(3), 'both task counts when they differ', 'mint', inA(lt, L[1] + 4.0));
      return out(F, '', over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { rel: true, card: true, pin: lt >= L[2], hi: { list: lt < L[0] + 4, rel: lt >= L[0] + 4 && lt < L[1], card: lt >= L[1] && lt < L[2], pin: lt >= L[2], rp: lt >= L[2] } });
      var over = npill(TOP(), 'what does shipped mean?', 'ink', inA(lt, L[0] + .4));
      over += npill(R(0), 'the check passes', 'mint', inA(lt, L[0] + 2.6));
      over += npill(R(1), 'the tag carries its evidence', 'mint', inA(lt, L[0] + 4.0));
      over += npill(R(2), 'known failures, listed', 'violet', inA(lt, L[1] + .4));
      over += npill(LOW(), 'Next: pin it, and post one number and one failure', 'sand', inA(lt, L[2]));
      var pk = ride(F.rp.pts, lt, L[2] + .4, 1.0, 'msg');
      return out(F, pk, over);
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 6.2); };
})();
