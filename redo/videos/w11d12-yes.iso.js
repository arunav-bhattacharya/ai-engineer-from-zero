/* House 3D frames for "Read the values back, and pay only after a clear yes" (w11d12-yes).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w11d12 part 4): the record check cannot see each error; code reads the values back, and only a clear yes pays.
   Form: isometric, because the idea has places: the caller, speech to text, the bill records and your code, with the
   values moving between them.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - The caller (0, -112, feet at -72) and your code (0, 84), alone on the centre line.
   - Speech to text (-168, 0) and the bill records (168, 0): a mirror pair.
   Highlight: the part in speech is at full strength with one accent bar under its name card; the rest stays at 0.45.
   Facts (w11d12 part 4): $40.97 said, $14.97 in the text (small.en), less than the amount due, no record shows it; code
   writes the read-back from the values it pays; a new value needs a new read-back and a new yes; "Correct" clear in 14
   of 30, "Yes, that is right" in 28 of 30, the agent says which words to say; not a clear yes is a no; check, ask again,
   read back: 126 paid right, 0 wrong; the price is more turns (2.6, not 1.0). */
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

  var C = G.person(0, -98), M = G.mic(-168, 0), R = G.table(168, 0, 4, 3), KD = G.app(0, 84);
  var NOTE_Y = 166, RAIL_Y = -184;
  var NAMES = { c: 'Sam, the caller', m: 'Speech to text', r: 'Bill records', k: 'Your code' };
  var NAMEAT = { c: [0, -152], m: [-168, 62], r: [168, 62], k: [0, G.under(KD)] };

  var NOW = { ask: ['c', 'm'], check: ['r', 'r'], readback: ['k', 'k'], no: ['c', 'k'], words: ['c', 'c', 'k'], result: ['k', 'k'], moral: [null] };
  var RAIL = { ask: 'Said $40.97, written $14.97', check: 'The record check cannot see it', readback: 'Your code reads the values back',
    no: 'A new value needs a new yes', words: 'Only a clear yes pays', result: '126 right, 0 wrong', moral: 'Read back, then a clear yes' };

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
    var Lk = { a: D.Connect({ x: 0, y: -56, a: 24, t: 2 }, M, {}), b: D.Connect(M, KD, {}), c: D.Connect(KD, R, { heads: 'both' }) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('c', 'm')) + fade(Lk.b.svg, lk('m', 'k')) + fade(Lk.c.svg, lk('k', 'r'));
    var ents = fade(D.Person({ x: C.x, y: C.y, role: 'customer' }), dim('c')) + fade(D.Mic({ x: M.x, y: M.y }), dim('m')) +
      fade(D.Table({ x: R.x, y: R.y, rows: 4, cols: 3, hl: sid === 'check' ? [1] : [] }), dim('r')) + fade(D.App({ x: KD.x, y: KD.y }), dim('k'));
    var over = '';
    ['c', 'm', 'r', 'k'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], now === p), dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'ask') over += pair('said: $40.97', 'written: $14.97', inA(1), 'plain', 'danger');
    if (sid === 'check') over += pair('$14.97', 'less than the amount due', inA(1));
    if (sid === 'readback') over += k === 0 ? pair('read back: $14.97', 'to the caller', inA(0)) : pair('the values from code', 'not from the model', inA(1));
    if (sid === 'no') over += k === 0 ? pair('read back: $14.97', 'Sam: no', inA(0)) : pair('a new value', 'a new read-back, a new yes', inA(1));
    if (sid === 'words') over += k < 2 ? pair('"Correct": 14 of 30', '"Yes, that is right": 28 of 30', inA(0), 'plain', k >= 1 ? 'mint' : 'plain') : pair('not a clear yes', 'no payment', inA(2));
    if (sid === 'result') over += k === 0 ? pair('126 paid right', '0 paid wrong', inA(0), 'mint', 'mint') : pair('turns: 2.6', 'not 1.0', inA(1));
    if (sid === 'moral') over += pair('read back from code', 'pay after a clear yes', inA(0), 'mint', 'mint');
    var pk = '';
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[0] + .3, .8, 'req') + ride(Lk.b.pts, lt, L[1] + .2, .8, 'req');
    if (sid === 'check') pk += ride(Lk.c.pts, lt, L[0] + .3, .8, 'req');
    if (sid === 'no') pk += ride(Lk.a.pts, lt, L[0] + .8, .8, 'req');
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
