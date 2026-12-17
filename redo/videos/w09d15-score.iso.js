/* Flat frames for "Count the false alarms with the faults" (w09d15-score), drawn by the House 3D pipeline with no floor.
   draw(t) renders the frame at time t from window.TL alone.
   Claim (w09d15 part 6): the small model finds more faults because it reports almost everything; count false alarms too.
   Form: a bar chart, because the viewer compares four numbers (two models, two counts each). Nothing in the idea has a
   place, so the frame has no isometric floor.
   Layout, a mirror image about x = 0: two panels of the same size, the small model (left) and the larger model (right).
   Each panel has two bars on one scale of 36: faults found (blue) and false alarms (red), with the value above each bar
   and its name under it. The model names sit above the panels.
   Highlight: the part in speech (a bar, or a whole panel) is at full strength with one accent bar under its name; the
   rest stays at 0.45. A line with no part keeps everything at full strength.
   Facts (w09d15 part 6): 24 changes, 12 with one known fault, 12 good, 3 runs each (36 of each kind); found = the report
   points at the faulty line; qwen3.5:4b 33 of 36 faults and 28 of 36 good changes reported; qwen3.5:9b with the copied
   line 19 of 36 faults and 2 of 36 false alarms; "a long first bar and a short second one"; a comment for a person,
   never an approval. */
(function () {
  var D = window.IsoDiagram, P = D.Pill;
  var VB = [-400, -214, 800, 450], ACCENT = '#F5B400', INK = '#17233F';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}; TL.scenes.forEach(function (s, i) { SC[s.id] = s; s.i = i; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= .999 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }

  var NOW_PART = null, BASE = 118, HMAX = 190, BW = 58, RAIL_Y = -184, HEAD_Y = -118;
  var PANEL = { s: { x: -170, name: 'Small model: qwen3.5:4b', f: 33, a: 28 }, l: { x: 170, name: 'Larger model: qwen3.5:9b', f: 19, a: 2 } };
  var FILL = { f: ['#dfebf9', '#a9c5e8'], a: ['#fbebe7', '#e5a397'] };
  var NOW = { ask: [null, null, null], count: [null, null], small: ['s.f', 's.a'], large: ['l.f', 'l.a'], why: ['s', 'l'], rule: ['l', 'l'], moral: [null, 's'] };
  var RAIL = { ask: 'Two reviewers, 36 faults, 36 good changes', count: 'Faults found and false alarms', small: 'The small model reports almost everything',
    large: 'The larger model is quiet', why: 'A long first bar, a short second one', rule: 'A comment for a person, never an approval', moral: 'Count both numbers' };

  function bar(p, key, grow, now, al) {
    var mark = now && NOW_PART === p + '.' + key;
    var P0 = PANEL[p], x = P0.x + (key === 'f' ? -45 : 45), v = P0[key], h = HMAX * v / 36 * grow, s = '';
    s += '<rect x="' + (x - BW / 2) + '" y="' + (BASE - h + 2.5) + '" width="' + BW + '" height="' + Math.max(h, .1) + '" rx="4" fill="#1c1a17"/>';
    s += '<rect x="' + (x - BW / 2) + '" y="' + (BASE - h) + '" width="' + BW + '" height="' + Math.max(h, .1) + '" rx="4" fill="' + FILL[key][now ? 1 : 0] + '" stroke="' + INK + '" stroke-width="1.4"/>';
    s += D.Pill({ x: x, y: BASE - h - 16, text: v + ' of 36', bare: true });
    s += D.Pill({ x: x, y: BASE + 20, text: key === 'f' ? 'faults found' : 'false alarms', tone: 'plain' });
    if (mark) s += '<rect x="' + (x - 17.5) + '" y="' + (BASE + 34) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return fade(s, al);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k]; NOW_PART = now;
    var on = function (part) { return now == null || now === part || now === part.split('.')[0]; };
    var grow = sid === 'ask' ? ease((lt - L[2]) / 1.2) : 1;   // the bars grow on the question line, so the guess comes first
    if (sid === 'ask' && k < 2) grow = 0;
    var s = '';
    ['s', 'l'].forEach(function (p) {
      var P0 = PANEL[p], pn = now === p;
      s += '<line x1="' + (P0.x - 110) + '" y1="' + BASE + '" x2="' + (P0.x + 110) + '" y2="' + BASE + '" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>';
      s += fade(P({ x: P0.x, y: HEAD_Y, text: P0.name, tone: 'plain' }) + (pn ? '<rect x="' + (P0.x - 17.5) + '" y="' + (HEAD_Y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>' : ''), on(p) ? 1 : .45);
      ['f', 'a'].forEach(function (key) { s += bar(p, key, grow, now === p + '.' + key || now === p, on(p + '.' + key) ? 1 : .45); });
    });
    var over = P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    return { ents: s, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = frame(s.id, lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = false; spec.label = RAIL[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '';
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
