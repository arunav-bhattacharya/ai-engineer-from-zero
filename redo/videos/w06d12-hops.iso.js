/* House 3D frames for "Two hops: vector search finds the start, and the links give the rest" (w06d12-hops).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w06d12 part 3): for a question with two hops and no known name, vector search finds the start and the links
   give the rest; each method alone completed none of 24, together 22 of 24.
   Form: isometric, because the idea has places: the question, two stores (the vector index and the link tables) and the
   answer, with the question moving between them. The path of names is a flat row of cards above the drawing.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - Your code with the question (0, -84) and the answer (0, 84), alone on the centre line.
   - Vector search (-168, 0) and the graph tables (168, 0): a mirror pair.
   - The path Metro Water, RiverPay, Harbor Bank: three cards on the centre line row y = -140, RiverPay in the middle.
   Highlight: the part in speech is at full strength with one accent bar under its name card; the rest stays at 0.45.
   Facts (w06d12 parts 1 to 3): two notes, one link each; Metro Water -> RiverPay -> Harbor Bank; two Postgres tables;
   "the water company of Northfield" has no name the graph knows; vector alone 0 of 24, graph alone 0 of 24, both 22 of
   24; the nearest note gives the start; one recursive query follows the links; one hop: the graph gives nothing more. */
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

  var Q = G.app(0, -84), V = G.vdb(-168, 0), GR = G.table(168, 0, 4, 3), A = G.form(0, 84);
  var NOTE_Y = 166, RAIL_Y = -184, PATH_Y = -142;
  var NAMES = { q: 'The question', v: 'Vector search', g: 'Graph: two tables', a: 'The answer' };
  var NAMEAT = { q: [0, G.under(Q)], v: [-168, 78], g: [168, 78], a: [0, G.under(A)] };
  var PATH = { mw: [-150, 'Metro Water'], rp: [0, 'RiverPay'], hb: [150, 'Harbor Bank'] };

  var NOW = { ask: ['q', 'q'], notes: ['path', 'path', 'g'], vector: ['v', 'v'], graph: ['g', 'g'], both: ['v', 'mw', 'g'],
    result: ['a', 'g'], moral: [null, 'a'] };
  var RAIL = { ask: 'A question with two hops and no known name', notes: 'Two notes, one link each', vector: 'Vector search alone: 0 of 24',
    graph: 'The graph alone: 0 of 24', both: 'Find the start, then follow the links', result: 'Together: 22 of 24', moral: 'The start, then the links' };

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
    var has = function (p) { return now === p || ((now === 'path' || (now === 'g' && sid === 'both')) && PATH[p]); };
    var dim = function (p) { return now == null || has(p) ? 1 : .45; };
    var Lk = { a: D.Connect(Q, V, {}), b: D.Connect(Q, GR, {}), c: D.Connect(V, A, {}), d: D.Connect(GR, A, {}) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('q', 'v')) + fade(Lk.b.svg, lk('q', 'g')) + fade(Lk.c.svg, lk('v', 'a')) + fade(Lk.d.svg, lk('g', 'a'));
    var done = sid === 'result' || sid === 'moral' || (sid === 'both' && k === 2);
    var ents = fade(D.App({ x: Q.x, y: Q.y }), dim('q')) + fade(D.VectorDB({ x: V.x, y: V.y }), dim('v')) +
      fade(D.Table({ x: GR.x, y: GR.y, rows: 4, cols: 3, hl: done ? [0, 1] : [] }), dim('g')) +
      fade(D.Form({ x: A.x, y: A.y, title: 'answer', rows: [{ label: done ? 'Harbor Bank' : '?', mark: done ? 'ok' : null }], mat: 'green' }), dim('a'));
    var over = '';
    ['q', 'v', 'g', 'a'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], now === p), dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    // the path of names: shown from scene 2; the arrows are bare cards between the three name cards
    if (sid !== 'ask') {
      var pa = sid === 'notes' ? cl((lt - L[1]) / .4) : 1;
      ['mw', 'rp', 'hb'].forEach(function (p) { over += fade(card(PATH[p][1], PATH[p][0], PATH_Y, now === p), pa * dim(p)); });
      over += fade(P({ x: -75, y: PATH_Y, text: '→', bare: true }) + P({ x: 75, y: PATH_Y, text: '→', bare: true }), pa * (now === 'path' || now === 'g' || now == null ? 1 : .45));
    }
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'notes') over += pair('note 1: one link', 'note 2: one link', inA(0));
    if (sid === 'vector') over += pair('finds near notes', '0 of 24 completed', inA(0), 'plain', k >= 1 ? 'danger' : 'plain');
    if (sid === 'graph') over += pair('no known name: no start', '0 of 24 completed', inA(0), 'plain', k >= 1 ? 'danger' : 'plain');
    if (sid === 'both') over += pair('the nearest note', 'two links to the bank', inA(0));
    if (sid === 'result') over += k === 0 ? pair('each alone: 0 of 24', 'together: 22 of 24', inA(0), 'plain', 'mint') : pair('one hop', 'the graph adds nothing', inA(1));
    if (sid === 'moral') over += pair('vector search: the start', 'the links: the rest', inA(0), 'mint', 'mint');
    var pk = '';
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[1] + .3, .8, 'req') + ride(Lk.b.pts, lt, L[1] + .3, .8, 'req');
    if (sid === 'both') pk += ride(Lk.a.pts, lt, L[0] + .3, .8, 'req') + ride(Lk.c.pts, lt, L[0] + 1.2, .8, 'back') + ride(Lk.d.pts, lt, L[2] + .4, .8, 'heavy');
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
