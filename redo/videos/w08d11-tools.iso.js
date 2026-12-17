/* House 3D frames for "Take the tool away: 16 of 44 operations become tools" (w08d11-tools).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w08d11 part 2): reject each operation unless a rule lets it in; with 16 safe tools a forbidden call is not possible.
   Form: isometric, because the idea has places: the API file, the rejected operations, the tool list and the model, and
   operations that move from the file to one side or the other.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - The OpenAPI file (0, -84) and the model (0, 84), alone on the centre line.
   - The rejected operations (-168, 0) and the tools (168, 0): a mirror pair of forms.
   - In the first two scenes the model gets all 44 operations: one straight link down the centre line.
   Highlight: the part in speech is at full strength with one accent bar under its name card; the rest stays at 0.45.
   Facts (w08d11 part 2): 44 operations; 8 risky requests, 3 times each; a forbidden operation in 18 of 24 tries;
   refundPayment each time; five rules (no right, a write not on WRITES, a secret, a file reply, deprecated); 16 safe
   tools; the refund then only read the payment; the API must still check the rights; the list is the first wall. */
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

  var F = G.docs(0, -84), R = G.form(-168, 0), T = G.form(168, 0), M = G.model(0, 84);
  var NOTE_Y = 150, RAIL_Y = -184;
  var NAMES = { f: 'OpenAPI file: 44 operations', r: 'Rejected: 28', t: 'Tools: 16', m: 'The model' };
  var NAMEAT = { f: [0, -122], r: [-168, 76], t: [168, 76], m: [0, G.under(M)] };

  var NOW = { ask: ['f', 'm'], all: ['m', 'm', 'm'], rules: ['r', 'r', 'r'], safe: ['t', 't', 'm'], api: ['f', 't'], moral: [null, 't'] };
  var RAIL = { ask: 'How many operations become tools?', all: 'All 44 operations as tools', rules: 'Reject, unless a rule lets it in',
    safe: '16 safe tools', api: 'The API still checks each call', moral: 'Take the tool away' };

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
    var whole = sid === 'ask' || sid === 'all';     // the first two scenes: every operation goes to the model
    var Lk = { a: D.Connect(F, R, {}), b: D.Connect(F, T, {}), c: D.Connect(T, M, {}) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = '';
    if (whole) links += fade(D.Link({ from: [0, -50], to: [0, 70], heads: 'end', variant: 'solid' }), lk('f', 'm'));
    else links += fade(Lk.a.svg, lk('f', 'r')) + fade(Lk.b.svg, lk('f', 't')) + fade(Lk.c.svg, lk('t', 'm'));
    var rrows = ['staff only', 'writes', 'secrets', 'files', 'old'].map(function (l, i) { return { label: l, mark: !whole && (sid !== 'rules' || i < [2, 4, 5][k]) ? 'bad' : null }; });
    var trows = ['bills', 'payments', 'receipts'].map(function (l) { return { label: l, mark: !whole && sid !== 'rules' ? 'ok' : null }; });
    var ents = fade(D.Docs({ x: F.x, y: F.y, count: 44 }), dim('f')) +
      fade(D.Form({ x: R.x, y: R.y, rows: rrows }), whole ? .3 : dim('r')) +
      fade(D.Form({ x: T.x, y: T.y, rows: trows, mat: 'green' }), whole ? .3 : dim('t')) +
      fade(D.Model({ x: M.x, y: M.y, mat: 'purple' }), dim('m'));
    var over = '';
    ['f', 'r', 't', 'm'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], now === p), (whole && (p === 'r' || p === 't')) ? .3 : dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'all') over += k === 0 ? pair('8 risky requests', '3 times each', inA(0)) : pair('a forbidden call: 18 of 24', 'refund: refundPayment', k === 1 ? inA(1) : 1, 'danger', 'danger');
    if (sid === 'rules') over += k < 2 ? pair('no right to it', 'a write not on the list', inA(1)) : pair('a secret or a file', 'deprecated', inA(2));
    if (sid === 'safe') over += k < 2 ? pair('16 tools', 'no refund tool', inA(1)) : pair('refund request', 'the model read the payment', inA(2), 'plain', 'mint');
    if (sid === 'api') over += pair('check the user', 'on each call', inA(0));
    if (sid === 'moral') over += pair('not a sentence in the prompt', 'no tool in the list', inA(1), 'plain', 'mint');
    var pk = '';
    if (sid === 'all' && k >= 1) pk += ride([[0, -50], [0, 70]], lt, L[1] + .3, 1, 'heavy');
    if (sid === 'rules') pk += ride(Lk.a.pts, lt, L[0] + .3, .8, 'req') + ride(Lk.b.pts, lt, L[0] + 1.2, .8, 'req');
    if (sid === 'safe' && k >= 2) pk += ride(Lk.c.pts, lt, L[2] + .3, .8, 'back');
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
