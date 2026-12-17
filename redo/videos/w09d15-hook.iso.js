/* House 3D frames for "The same event, two times: one ID from the commit, one review" (w09d15-hook).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w09d15 part 3): make the ID of the work from the work; then a second delivery finds the first review.
   Form: isometric, because the idea has places: the sender, the hook, Temporal and the worker, and an event that moves.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - The sender (0, -84) and the worker (0, 84), alone on the centre line.
   - The hook (-168, 0) and Temporal (168, 0): a mirror pair; one straight link joins them across the middle.
   Highlight: the part in speech is at full strength with one accent bar under its name card; the rest stays at 0.45.
   Facts (w09d15 part 3): a person can press a button to send again, and a sender can lose the reply; the ID holds the
   repository, the number and the commit (review-acme-billpay-7-4f6d6c220d51); it is the workflow ID; Temporal runs only
   one open workflow with one ID; first delivery 202 accepted, second 200 and "already known"; both are good for the
   sender; Temporal down: 503; never reply with a 2xx code for an event that you lost. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450], ACCENT = '#F5B400';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}; TL.scenes.forEach(function (s, i) { SC[s.id] = s; s.i = i; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= .999 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }

  var S = G.server(0, -84), H = G.app(-168, 0), T = G.ledger(168, 0), W = G.server(0, 84);
  var NOTE_Y = 166, RAIL_Y = -184, MID = [[-118, 0], [126, 0]];
  var NAMES = { s: 'The sender', h: 'The hook', t: 'Temporal: workflows', w: 'The worker' };
  var NAMEAT = { s: [0, -146], h: [-168, 62], t: [168, 62], w: [0, G.under(W)] };

  var NOW = { ask: ['s', 's'], twice: ['s', 's'], id: ['h', 'h', 't'], first: ['t', 'w'], second: ['t', 'h', 's'], down: ['h', 'h'], moral: [null, 't'] };
  var RAIL = { ask: 'One event, then the same event again', twice: 'The same event can come two times', id: 'The ID of the work comes from the work',
    first: 'First delivery: 202 accepted', second: 'Second delivery: 200 already known', down: 'Temporal down: 503', moral: 'One commit, one review' };

  function card(text, x, y, now) {
    var s = P({ x: x, y: y, text: text, tone: 'plain' });
    if (now) s += '<rect x="' + (x - 17.5) + '" y="' + (y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return s;
  }
  function pair(a, b, al, ta, tb) {
    return fade(P({ x: -250, y: NOTE_Y, text: a, tone: ta || 'plain' }) + P({ x: 250, y: NOTE_Y, text: b, tone: tb || 'plain' }), al);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k];
    var dim = function (p) { return now == null || now === p ? 1 : .45; };
    var Lk = { a: D.Connect(S, H, {}), c: D.Connect(T, W, {}) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var down = sid === 'down';
    var links = fade(Lk.a.svg, lk('s', 'h')) + fade(D.Link({ from: MID[0], to: MID[1], heads: 'end', variant: down ? 'cut' : 'solid' }), lk('h', 't')) + fade(Lk.c.svg, lk('t', 'w'));
    var nwf = (sid === 'first' || sid === 'second' || sid === 'moral') ? 1 : 0;
    var ents = fade(D.Server({ x: S.x, y: S.y, mat: 'blue' }), dim('s')) + fade(D.App({ x: H.x, y: H.y }), dim('h')) +
      fade(D.Ledger({ x: T.x, y: T.y, rows: nwf, mat: 'purple' }), down ? .3 : dim('t')) + fade(D.Server({ x: W.x, y: W.y, mat: 'green' }), dim('w'));
    var over = '';
    ['s', 'h', 't', 'w'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], now === p), (down && p === 't') ? .3 : dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'twice') over += pair('a button: send again', 'a lost reply', inA(0));
    if (sid === 'id') over += fade(P({ x: 0, y: 192, text: 'review-acme-billpay-7-4f6d6c220d51', tone: 'sand' }), inA(1));
    if (sid === 'first') over += pair('202 accepted', 'the review runs', inA(1), 'mint', 'plain');
    if (sid === 'second') over += k === 0 ? pair('same commit', 'same ID', inA(0)) : pair('200 already known', 'nothing new starts', k === 1 ? inA(1) : 1, 'mint', 'plain');
    if (sid === 'down') over += pair('the hook: 503', 'never a 2xx for a lost event', inA(0), 'danger', 'plain');
    if (sid === 'moral') over += pair('the ID: from the commit', 'one review for each commit', inA(1), 'mint', 'mint');
    var pk = '';
    var mid = [MID[0], MID[1]];
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[0] + .3, .8, 'req') + ride(Lk.a.pts, lt, L[1] + .3, .8, 'req');
    if (sid === 'first') pk += ride(Lk.a.pts, lt, L[0] + .2, .8, 'req') + ride(mid, lt, L[0] + 1.1, .8, 'req') + ride(Lk.c.pts, lt, L[1] + 1.2, .8, 'heavy');
    if (sid === 'second') pk += ride(Lk.a.pts, lt, L[0] + .2, .8, 'req') + ride(mid, lt, L[0] + 1.1, .8, 'req');
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = frame(s.id, lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = RAIL[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '';
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
