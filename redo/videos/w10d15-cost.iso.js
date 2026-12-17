/* House 3D frames for "Count every run: the cheap van and the messy address" (w10d15-cost).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w10d15, parts 1, 3 and 5): cost per success = the tokens of every run / the runs that pass; the small model needed
   more tokens per success on the messy task, and still costs less in dollars at the example prices.
   Form: isometric, because the idea has places: the task set, two models, and the tokens that they use.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - The task set (0, -84) and the tokens per pass (0, 84), alone on the centre line.
   - The small model (-168, 0) and the large model (168, 0): a mirror pair.
   Highlight: the part in speech is at full strength with one accent bar under its name card; the rest stays at 0.45.
   Facts (w10d15, three runs of w10/cost_per_success.py on the test Mac): simple task 10 of 10 for both models; messy task,
   small model with rules only 1, 2 and 1 of 10, a success 13,320 tokens (median) against 3,462 for the large model; over
   all tasks 1,385 to 1,574 tokens per pass (small) against 1,197 to 1,316 (large); at the example prices the small model is
   15 to 18 times cheaper; with the failed runs dropped, 2,330 tokens per pass against 3,403 with every run. */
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

  var TS = G.docs(0, -84), SM = G.model(-168, 0), LG = G.model(168, 0), CO = G.coins(0, 84, 2);
  var NOTE_Y = 166, RAIL_Y = -184;
  var NAMES = { tasks: '30 tasks, 3 kinds', small: 'Small model', large: 'Large model', coins: 'Tokens per pass' };
  var NAMEAT = { tasks: [0, G.under(TS)], small: [-168, G.under(SM)], large: [168, G.under(LG)], coins: [0, G.under(CO)] };

  var NOW = { ask: ['tasks', 'coins'], count: ['coins', 'coins'], messy: ['tasks', 'small', 'small'], dollars: ['large', 'small'],
    trap: ['coins', 'coins'], moral: ['small', 'large'] };
  var RAIL = { ask: 'Which model costs less?', count: 'All runs / the runs that pass', messy: 'The messy task: 4 times the tokens',
    dollars: 'Fewer tokens, or fewer dollars', trap: 'Never drop the failed runs', moral: 'Count every run, divide by the passes' };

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
    var Lk = { a: D.Connect(TS, SM, {}), b: D.Connect(TS, LG, {}), c: D.Connect(SM, CO, {}), d: D.Connect(LG, CO, {}) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('tasks', 'small')) + fade(Lk.b.svg, lk('tasks', 'large')) + fade(Lk.c.svg, lk('small', 'coins')) + fade(Lk.d.svg, lk('large', 'coins'));
    var stacks = sid === 'messy' && k === 2 ? [8, 2] : sid === 'dollars' ? [5, 4] : [4, 4];
    var ents = fade(D.Docs({ x: TS.x, y: TS.y, count: 30 }), dim('tasks')) +
      fade(D.Model({ x: SM.x, y: SM.y, mat: sid === 'messy' && k > 0 ? 'orange' : 'blue', label: 'small' }), dim('small')) +
      fade(D.Model({ x: LG.x, y: LG.y, label: 'large' }), dim('large')) +
      fade(D.Coins({ x: CO.x, y: CO.y, stacks: stacks }), dim('coins'));
    var over = '';
    ['tasks', 'small', 'large', 'coins'].forEach(function (q) { over += fade(card(NAMES[q], NAMEAT[q][0], NAMEAT[q][1], now === q), dim(q)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'ask') over += pair('small: 1 times the price', 'large: 20 times the price', inA(1));
    if (sid === 'count') over += pair('the tokens of all runs', 'divided by the passes', inA(1), 'plain', 'mint');
    if (sid === 'messy') over += k < 1 ? pair('simple: 10 of 10', 'for both models', inA(0), 'mint', 'mint') : pair('small: 1 or 2 of 10', 'small 13,320, large 3,462', inA(1), 'danger', 'plain');
    if (sid === 'dollars') over += k < 1 ? pair('small: 1,385 to 1,574', 'large: 1,197 to 1,316', inA(0)) : pair('in dollars: small wins', '15 to 18 times less', inA(1), 'plain', 'mint');
    if (sid === 'trap') over += k < 1 ? pair('failed runs dropped: 2,330', 'every run: 3,403', inA(0), 'danger', 'mint') : pair('one run', 'repeat it 3 times', inA(1));
    if (sid === 'moral') over += pair('tokens and seconds', 'or dollars', inA(0), 'plain', 'mint');
    var pk = '';
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[1] + .2, .8, 'req') + ride(Lk.b.pts, lt, L[1] + .2, .8, 'req');
    if (sid === 'count') pk += ride(Lk.c.pts, lt, L[0] + .3, .8, 'back') + ride(Lk.d.pts, lt, L[0] + .3, .8, 'back');
    if (sid === 'messy') pk += ride(Lk.a.pts, lt, L[1] + .3, .8, 'poison');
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
