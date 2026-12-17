/* House 3D frames for "A hung tool, an empty ok and a crash: the harness decides" (w08d12-harness).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   Claim (w08d12, all parts): the model picks the step, and the harness decides how a run ends: a limit for each tool call,
   FAILED for an empty ok, a save before each model call.
   Form: isometric, because the idea has places: the model, the tool, the time limits and the trace, joined by calls.
   One layout for the whole video, a diamond that is a mirror image about x = 0:
   - The model (0, -84) and the trace (0, 84), alone on the centre line.
   - The tool (-168, 0) and the time limits (168, 0): a mirror pair.
   Highlight: the part in speech is at full strength with one accent bar under its name card; the rest stays at 0.45.
   Facts (w08d12, qwen3.5:4b on the test Mac): with a run limit of 60 s and no tool limit, a hung tool ran until we
   stopped it at 120 s; with 5 s for each tool, 5 of 5 runs said that the data was not available; an empty ok with no
   check left no failure in the trace in 5 of 5 runs, with the check 5 of 5 and 1.3 s against 7.3 s; a crash at call 2
   resumed at call 2 in 5 of 5 runs; the save comes before the model call, so the step of the crash runs again. */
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

  var MO = G.model(0, -84), TO = G.tool(-168, 0), SW = G.stopwatch(168, 0), TR = G.ledger(0, 84);
  var NOTE_Y = 166, RAIL_Y = -184;
  var NAMES = { model: 'The model', tool: 'The tool', watch: 'The time limits', trace: 'The trace' };
  var NAMEAT = { model: [0, G.under(MO)], tool: [-168, G.under(TO)], watch: [168, G.under(SW)], trace: [0, G.under(TR)] };

  var NOW = { ask: ['model', 'tool'], hang: ['tool', 'watch'], limit: ['watch', 'model', 'model'], empty: ['tool', 'trace', 'trace'],
    crash: ['trace', 'model', 'tool'], moral: ['tool', 'model'] };
  var RAIL = { ask: 'A tool that never answers', hang: 'The run clock waits too', limit: 'A limit for each tool call',
    empty: 'An empty ok leaves no mark', crash: 'A save before each model call', moral: 'The harness decides how a run ends' };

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
    var Lk = { a: D.Connect(MO, TO, {}), b: D.Connect(SW, MO, {}), c: D.Connect(TO, TR, {}), d: D.Connect(SW, TR, { variant: 'dashed' }) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('model', 'tool')) + fade(Lk.b.svg, lk('watch', 'model')) + fade(Lk.c.svg, lk('tool', 'trace')) + fade(Lk.d.svg, lk('watch', 'trace'));
    var hung = sid === 'ask' || sid === 'hang', failed = sid === 'limit' || (sid === 'empty' && k === 2);
    var ents = fade(D.Model({ x: MO.x, y: MO.y, mat: hung ? 'orange' : 'blue' }), dim('model')) +
      fade(D.Tool({ x: TO.x, y: TO.y, mat: failed ? 'orange' : 'green' }), dim('tool')) +
      fade(D.Stopwatch({ x: SW.x, y: SW.y, value: sid === 'hang' ? .99 : sid === 'limit' ? .5 : .3 }), dim('watch')) +
      fade(D.Ledger({ x: TR.x, y: TR.y, rows: sid === 'crash' ? 5 : 3 }), dim('trace'));
    var over = '';
    ['model', 'tool', 'watch', 'trace'].forEach(function (q) { over += fade(card(NAMES[q], NAMEAT[q][0], NAMEAT[q][1], now === q), dim(q)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    var inA = function (i, d) { return cl((lt - L[i] - (d || .3)) / .4); };
    if (sid === 'ask') over += pair('run limit: 60 s', 'tool: no answer', inA(1));
    if (sid === 'hang') over += pair('after 2 minutes', 'still no end', inA(0), 'plain', 'danger');
    if (sid === 'limit') over += k < 2 ? pair('after 5 s', 'FAILED, to the model', inA(0)) : pair('5 of 5 runs', '"not available"', inA(2), 'plain', 'mint');
    if (sid === 'empty') over += k < 2 ? pair('status ok, no amount', 'trace: 0 of 5 marked', inA(1), 'plain', 'danger') : pair('FAILED: no data', 'trace: 5 of 5, 1.3 s', inA(2), 'plain', 'mint');
    if (sid === 'crash') over += k < 2 ? pair('crash at call 2', 'resume at call 2', inA(1), 'plain', 'mint') : pair('the step of the crash', 'runs again: make it safe', inA(2));
    if (sid === 'moral') over += pair('the model picks the step', 'the harness ends the run', inA(1), 'plain', 'mint');
    var pk = '';
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[1] + .2, .8, 'req');
    if (sid === 'limit') pk += ride(Lk.b.pts, lt, L[1] + .2, .8, 'kill');
    if (sid === 'empty') pk += ride(Lk.c.pts, lt, L[k] + .3, .8, k === 2 ? 'kill' : 'empty');
    if (sid === 'crash') pk += ride(Lk.c.pts, lt, L[0] + .3, .8, 'write');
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
