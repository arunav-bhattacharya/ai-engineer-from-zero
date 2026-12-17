/* House 3D frames for "A model call is one request out and one reply back" (w03d1-call).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - Your code (-168, 0) and the local model in the Ollama app (168, 0): a mirror pair.
   - The request (0, -84), alone on the centre line at the top; the reply (0, 84), alone on the centre line at the bottom.
   Links run on the grid axes: code -> request -> model along the top, model -> reply -> code along the bottom.
   Highlight (explainer-video rules): the part in speech is at full strength with one accent bar under its name card;
   the other parts stay visible at 0.45. One part in speech per line; a line with none keeps every part at full strength.
   Facts (w03d1 part 1): the request sends model and messages (each with role and content); the reply gives the text,
   the stop reason and the token counts; on the test Mac 19 tokens in, 17 out; the first call 3.3 s (Ollama loads the
   model), the next calls under 1 s; a paid API has another address, a key and a price for each token. */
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

  // ---- the places ------------------------------------------------------------------------------------------------------
  var CODE = G.app(-168, 0), OLL = G.model(168, 0), REQ = G.form(0, -84), REP = G.form(0, 84);
  var NOTE_Y = 150, RAIL_Y = -184;
  var NAMES = { code: 'Your code', oll: 'Ollama: the local model', req: 'Request: JSON', rep: 'Reply: JSON' };
  var NAMEAT = { code: [-168, 70], oll: [168, 70], req: [0, -112], rep: [0, G.under(REP)] };

  // The part in speech for each line of each scene.
  var NOW = { ask: ['code', null], call: ['req', 'rep'], send: ['req', 'req', 'req'], reply: ['rep', 'rep', 'rep', 'rep'],
    numbers: ['rep', 'oll', 'oll'], paid: ['oll', 'req'], moral: ['req', 'rep', null] };
  var RAIL = { ask: 'Your code asks the model', call: 'One request out, one reply back', send: 'The request: model and messages',
    reply: 'The reply: text, stop reason, tokens', numbers: 'Measured on the test Mac', paid: 'A paid API works the same way',
    moral: 'One request out, one reply back' };

  function card(text, x, y, now) {   // a name card; the part in speech gets the accent bar under it
    var s = P({ x: x, y: y, text: text, tone: 'plain' });
    if (now) s += '<rect x="' + (x - 17.5) + '" y="' + (y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return s;
  }
  function pair(a, b, al) {           // two notes on the bottom row, a mirror pair
    return fade(P({ x: -250, y: NOTE_Y, text: a, tone: 'plain' }) + P({ x: 250, y: NOTE_Y, text: b, tone: 'plain' }), al);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k];
    var dim = function (p) { return now == null || now === p ? 1 : .45; };
    var Lk = { a: D.Connect(CODE, REQ, {}), b: D.Connect(REQ, OLL, {}), c: D.Connect(OLL, REP, {}), d: D.Connect(REP, CODE, {}) };
    var top = Math.max(dim('code'), dim('req')) < 1 ? .6 : 1, bot = Math.max(dim('rep'), dim('code')) < 1 ? .6 : 1;
    var links = fade(Lk.a.svg + Lk.b.svg, top) + fade(Lk.c.svg + Lk.d.svg, bot);
    // the rows of the two forms: a row gets its tick when the voice names it
    var reqRows = [{ label: 'model' }, { label: 'messages' }], repRows = [{ label: 'text' }, { label: 'stop' }, { label: 'tokens' }];
    if (sid === 'send') { if (k >= 1) reqRows[0].mark = 'ok'; if (k >= 2) reqRows[1].mark = 'ok'; }
    if (sid === 'reply') repRows.forEach(function (r, i) { if (k >= i + 1) r.mark = 'ok'; });
    if (sid === 'moral') { reqRows.forEach(function (r) { r.mark = 'ok'; }); repRows.forEach(function (r) { r.mark = 'ok'; }); }
    var ents = fade(D.App({ x: CODE.x, y: CODE.y }), dim('code')) +
      fade(D.Model({ x: OLL.x, y: OLL.y, mat: 'purple' }), dim('oll')) +
      fade(D.Form({ x: REQ.x, y: REQ.y, title: 'request', rows: reqRows, mat: 'blue' }), dim('req')) +
      fade(D.Form({ x: REP.x, y: REP.y, title: 'reply', rows: repRows, mat: 'green' }), dim('rep'));
    var over = '';
    ['code', 'oll', 'req', 'rep'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], now === p), dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    // values: mirror pairs on the bottom row, both cards at once
    if (sid === 'numbers') over += k === 0 ? pair('19 tokens in', '17 tokens out', cl((lt - L[0] - .3) / .4))
      : pair('first call: 3.3 s', 'next calls: under 1 s', k === 1 ? cl((lt - L[1] - .3) / .4) : 1);
    if (sid === 'paid') over += pair('a key in the request', 'a price for each token', cl((lt - L[1] - .3) / .4));
    // packets: a request out along the top, an answer back along the bottom
    var pk = '';
    var trip = function (t0) { return ride(Lk.a.pts, lt, t0, .7, 'req') + ride(Lk.b.pts, lt, t0 + .7, .7, 'req') +
      ride(Lk.c.pts, lt, t0 + 1.6, .7, 'back') + ride(Lk.d.pts, lt, t0 + 2.3, .7, 'back'); };
    if (sid === 'ask') pk += trip(L[0] + .6);
    if (sid === 'call') pk += ride(Lk.a.pts, lt, L[0] + .3, .7, 'req') + ride(Lk.b.pts, lt, L[0] + 1, .7, 'req') +
      ride(Lk.c.pts, lt, L[1] + .2, .7, 'back') + ride(Lk.d.pts, lt, L[1] + .9, .7, 'back');
    if (sid === 'numbers' && k >= 1) pk += trip(L[1] + .4) + (k === 2 ? trip(L[2] + .2) : '');
    if (sid === 'moral') pk += ride(Lk.a.pts, lt, L[0] + .3, .7, 'req') + ride(Lk.b.pts, lt, L[0] + 1, .7, 'req') +
      ride(Lk.c.pts, lt, L[1] + .2, .7, 'back') + ride(Lk.d.pts, lt, L[1] + .9, .7, 'back');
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
    document.getElementById('beat').innerHTML = '';   // no corner label: the frame stays a mirror image
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
