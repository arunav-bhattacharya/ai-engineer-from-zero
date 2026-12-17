/* w08d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d12 · Harness engineering: the lesson stage. One story in five steps, one step for each part of the page.
   1. The place: your kitchen at dinner time. Each order must leave as a plate, or as a clear "sorry".
   2. The people: Ben, the cook (the model), and Anna, the manager (your harness: all the code that is not the model).
   3. The stake: one evening the fish supplier takes the call and never answers, and a guest waits at the counter.
   4. The search: you follow one order: the ticket, the phone, the stove, the log book.
   5. The first fix that fails: one clock for the whole evening. Anna reads it only between two dishes, and Ben is still on the line.
   6. The turn: a timer for each call, a red FAILED note, a photo of the order board before each step, and a fire drill.
   7. The return: the same guest gets a clear answer, and then the tools in the code of the learner.

   The floor (x = 14i, y = 7j, i + j even) is a mirror image about x = 0. Ben and his stove are on the centre line, the
   guest at the front of it. The rail with the orders is back left, with the camera next to it; the telephone of the
   supplier is back right, with the timer next to it. Anna and the log book are on the left. The box of the bill service
   lands in front of the stove.
   Cook, Rail and Telephone are copies from the shared store of objects (iso-objects, things-jvm.js).
   Each step is a run of beats (content/w08d12.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism, cyl = D.cyl;
  var INK = '#211e1b';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var NS = ' vector-effect="non-scaling-stroke"';
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' }, DARK = { top: '#3d3947', side: '#2b2833' };
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  var onTop = function (x, y) { return 'matrix(1 .5 1 -.5 ' + n(x) + ' ' + n(y) + ')'; };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  function txt(x, y, t, size, o) {
    o = o || {}; t = String(t); var fit = '';
    if (o.max) {
      var w = (D.measure ? D.measure(t) : t.length * 6.3) / 10.5;
      if (w * size > o.max) { var s2 = Math.max(size * .8, o.max / w); y -= .35 * (size - s2); size = +n(s2); if (w * size > o.max + .05) fit = '" textLength="' + n(o.max) + '" lengthAdjust="spacingAndGlyphs'; }
    }
    return '<text x="' + n(x) + '" y="' + n(y) + '" class="ido-t-obj" text-anchor="middle" font-size="' + size + '" font-weight="' + (o.weight || 700) + '" fill="' + INK + fit + '">' + esc(t) + '</text>';
  }
  // Cook: a cook with a white hat behind a stove (state idle | work, order: the ticket number on the front).
  function Cook(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 16, hv = 16, h = 22, st = o.station || 'stove', work = o.state === 'work', s = '';
    if (o.highlight) s += st === 'none' ? ring(x, y + 2, 22, 22) : ring(x, y + h - 4, hu + 11, hv + 11);
    // the cook: the Person of the library, one step behind the station, and the hat
    var py = y - 38, hx = x + (o.face === 'left' ? -.6 : .6), hy = py - 14.5;
    if (o.person !== false) {
    s += D.Person({ x: x, y: py, role: 'person', shirt: o.shirt || 'green', skin: o.skin || 'mid', hair: o.hair || '#3b2a20', glasses: o.glasses, face: o.face, hold: 'none' });
    var band = hy - 5.4, puff = band - 6.6;
    s += '<path d="M' + P([hx - 7.4, band]) + ' V' + n(puff + 1) + ' C' + P([hx - 14, puff - 1]) + ' ' + P([hx - 10.5, puff - 9.6]) + ' ' + P([hx - 4.6, puff - 7.4]) + ' C' + P([hx - 2.6, puff - 11.4]) + ' ' + P([hx + 2.6, puff - 11.4]) + ' ' + P([hx + 4.6, puff - 7.4]) +
      ' C' + P([hx + 10.5, puff - 9.6]) + ' ' + P([hx + 14, puff - 1]) + ' ' + P([hx + 7.4, puff + 1]) + ' V' + n(band) + ' A7.4,2.6 0 0 1 ' + P([hx - 7.4, band]) + ' Z" fill="' + PAPER.top + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>';
    s += '<path d="M' + P([hx - 3, band - 2]) + ' V' + n(puff + 1) + ' M' + P([hx + 3, band - 2]) + ' V' + n(puff + 1) + '" stroke="' + INK + '" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/>';
    if (o.scarf) s += '<path d="M' + P([x - 6.5, py - 5]) + ' Q' + P([x, py - .6]) + ' ' + P([x + 6.5, py - 5]) + ' L' + P([x + 5.4, py - 1.4]) + ' Q' + P([x + 3, py + .8]) + ' ' + P([x + 1.6, py + 1]) + ' L' + P([x, py + 7]) + ' L' + P([x - 1.6, py + 1]) + ' Q' + P([x - 3, py + .8]) + ' ' + P([x - 5.4, py - 1.4]) + ' Z" fill="#f08a3c" stroke="' + INK + '" stroke-width="1.1" stroke-linejoin="round"/>';
    }
    if (st === 'none') return wrapG('ido-cook', s, o);
    s += prism(x, y, hu, hv, h, st === 'board' ? WOOD : 'slab', { sdy: 3, sw: 1.5 });
    if (st === 'board') {
      // a pale board with a knife; chopped pieces when the cook works
      s += prism(x, y - 2, 11, 12, 2.4, { top: '#f7e8c8', side: '#d9bd8c' }, { shadow: false, sw: 1.1 });
      var k0 = Q(x, y - 2, 7, -8), k1 = Q(x, y - 2, 7, 1.5), k2 = Q(x, y - 2, 7, 8);
      s += '<path d="M' + P(k0) + ' L' + P(k1) + '" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M' + P(k1) + ' L' + P(k2) + '" stroke="' + INK + '" stroke-width="4.4" stroke-linecap="round"/><path d="M' + P(k1) + ' L' + P(k2) + '" stroke="#dfe6ee" stroke-width="2.4" stroke-linecap="round"/>';
      (work ? [[-6, -8], [-6, -3.4], [-6, 1.2], [-1, -6], [-1, -1]] : []).forEach(function (q) { var c = Q(x, y - 2, q[0], q[1]); s += '<ellipse cx="' + n(c[0]) + '" cy="' + n(c[1] - .8) + '" rx="2.5" ry="1.5" fill="#f08a3c" stroke="' + INK + '" stroke-width=".8"/>'; });
      if (!work) { var c0 = Q(x, y - 2, -4, -8), c1 = Q(x, y - 2, -4, 4); s += '<path d="M' + P(c0) + ' L' + P(c1) + '" stroke="' + INK + '" stroke-width="5.4" stroke-linecap="round"/><path d="M' + P(c0) + ' L' + P(c1) + '" stroke="#f08a3c" stroke-width="3.2" stroke-linecap="round"/>'; }
    } else {
      // the hob, the flames, the pan with its handle, and the steam
      s += '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="13" ry="6.5" fill="#3d3947" stroke="' + INK + '" stroke-width="1"/>';
      if (work) s += '<path d="' + [-9, -4.5, 0, 4.5, 9].map(function (d) { var b = y + 4.6 - Math.abs(d) * .22; return 'M' + P([x + d - 2.2, b]) + ' Q' + P([x + d - 1.6, b - 4]) + ' ' + P([x + d, b - 6]) + ' Q' + P([x + d + 1.6, b - 4]) + ' ' + P([x + d + 2.2, b]) + ' Z'; }).join(' ') + '" fill="#f39a3d" stroke="#b5521b" stroke-width=".9" stroke-linejoin="round"/>';
      s += '<path d="M' + P([x + 8, y - 6]) + ' L' + P([x + 20, y - 11]) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
      s += cyl(x, y - 8, 9.5, 6, DARK, { shadow: false, sw: 1.2 });
      s += '<ellipse cx="' + n(x) + '" cy="' + n(y - 8) + '" rx="7.2" ry="3.5" fill="' + (work ? '#f3b47f' : '#57525f') + '" stroke="' + INK + '" stroke-width=".9"/>';
      if (work) s += '<path d="M' + P([x - 3, y - 14]) + ' q-2.6,-3 0,-6 M' + P([x + 3, y - 14]) + ' q-2.6,-3 0,-6" fill="none" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/>';
    }
    // the front of the station (along U): the ticket of the order, or two knobs
    var g = '';
    if (o.order != null && o.order !== '') g += '<rect x="-12" y="3" width="' + (String(o.order).length > 1 ? 20 : 14) + '" height="16" rx="1.2" fill="#fcd4ad" stroke="' + INK + '" stroke-width="1"' + NS + '/>' + txt(String(o.order).length > 1 ? -2 : -5, 15.6, o.order, 12.6, { weight: 800 });
    else if (st === 'stove') g += [-9, -2, 5].map(function (q) { return '<circle cx="' + q + '" cy="7" r="2.2" fill="' + PAPER.side + '" stroke="' + INK + '" stroke-width=".9"' + NS + '/>'; }).join('');
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    // the note of the manager, on the other face (along V)
    if (o.note) s += '<g transform="matrix(1 -.5 0 1 ' + n(x + hu) + ' ' + n(y + hu / 2) + ')"><rect x="-9" y="3" width="18" height="15" rx="1" fill="#e5534b" stroke="#5e1b16" stroke-width="1.2"' + NS + '/><path d="M-5,7.6 H5 M-5,11 H5 M-5,14.4 H1" stroke="#fff" stroke-width="1.5" stroke-linecap="round"' + NS + '/></g>';
    return wrapG('ido-cook', s, o);
  }
  G.cook = function (x, y) { return { x: x, y: y, a: 32, t: 22, hu: 16, hv: 16 }; };
  // Rail: the rail of a kitchen, with the tickets of the orders (orders: texts or {n, kind: "stop" | "late"}).
  function Rail(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 36, hv = 2.5, h = 34, s = '', list = o.orders || [];
    var k = Math.max(0, Math.min(6, o.slots == null ? 6 : o.slots)), step = (2 * hu - 6) / Math.max(1, k), w = Math.min(19, step - 1);
    if (o.highlight) s += ring(x, y + 50, hu + 7, 17);
    [-1, 1].forEach(function (e) { var c = Q(x, y + h, e * (hu - 6), 0); s += prism(c[0], c[1] + 12, 4, 8, 4, 'slab', { sdy: 2, sw: 1.2 }) + prism(c[0], c[1], 2, 2, 13, DARK, { shadow: false, sw: 1.1 }); });
    s += prism(x, y, hu, hv, h, 'slab', { shadow: false, sw: 1.4 });
    var g = '';
    for (var i = 0; i < k; i++) {
      var cx = -hu + 3 + step * (i + .5), it = list[i], has = it != null && it !== '';
      if (has) {
        var kind = it.kind, t = it.n != null ? it.n : typeof it === 'object' ? '' : it, stop = kind === 'stop';
        g += '<rect x="' + n(cx - w / 2) + '" y="8" width="' + n(w) + '" height="20" rx="1.1" fill="' + (stop ? '#e5534b' : '#fcd4ad') + '" stroke="' + (stop ? '#5e1b16' : kind === 'late' ? '#c0392b' : INK) + '" stroke-width="' + (kind === 'late' ? 2 : 1) + '"' + NS + '/>';
        if (stop) g += '<path d="M' + n(cx - 2.8) + ',15.4 l5.6,5.6 M' + n(cx + 2.8) + ',15.4 l-5.6,5.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"' + NS + '/>';
        else if (t !== '') g += txt(cx, 23, t, 12.6, { weight: 800 });
      } else g += '<rect x="' + n(cx - w / 2) + '" y="9" width="' + n(w) + '" height="18" rx="1.1" fill="none" stroke="' + INK + '" stroke-opacity=".28" stroke-width="1" stroke-dasharray="2 2"' + NS + '/>';
      }
    g += '<rect x="' + n(-hu + 1) + '" y="3" width="' + n(2 * hu - 2) + '" height="7" rx="1.5" fill="' + DARK.top + '" stroke="' + INK + '" stroke-width="1"' + NS + '/>';   // the bar that holds the tickets
    if (o.closed) g += '<path d="M0,-6 V3" stroke="' + INK + '" stroke-width="2"' + NS + '/><circle cx="0" cy="-12" r="9" fill="#d8443b" stroke="' + INK + '" stroke-width="1.3"' + NS + '/><rect x="-5.6" y="-14" width="11.2" height="4" rx="1" fill="#fff"/>';
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    return wrapG('ido-rail', s, o);
  }
  G.rail = function (x, y) { return { x: x, y: y, a: 38.5, t: 50, parts: [{ hu: 36, hv: 2.5, t: 34 }] }; };
  // Telephone: a telephone on a small table (state down | ring | up: somebody is on the line).
  function Telephone(o) {
    o = o || {}; var x = o.x, y = o.y, s = '', RED = { top: '#8fbbe8', side: '#5d8fc7' };
    if (o.highlight) s += ring(x, y + 38, 28, 24);
    [[-15, 11], [-15, -11], [15, 11], [15, -11]].forEach(function (q) { var c = Q(x, y + 14, q[0], q[1]); s += prism(c[0], c[1], 1.8, 1.8, 24, WOOD, { shadow: false, sw: 1.1 }); });
    s += prism(x, y + 11, 20, 16, 4, WOOD, { sw: 1.3 });
    s += prism(x, y, 13, 10, 11, RED, { shadow: false, sw: 1.4 });
    var g = '<circle cx="0" cy="2" r="5.6" fill="#fff" stroke="' + INK + '" stroke-width="1.1"' + NS + '/><circle cx="0" cy="2" r="1.7" fill="' + INK + '"/>';
    s += '<g transform="' + onTop(x, y) + '">' + g + '</g>';
    if (o.state !== 'up') {
      var a = Q(x, y, -14, 5, 6), b = Q(x, y, 14, 5, 6), lift = o.state === 'ring' ? 4 : 0;
      s += '<path d="M' + P([a[0], a[1] - lift]) + ' L' + P([b[0], b[1] - lift]) + '" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M' + P([a[0], a[1] - lift]) + ' L' + P([b[0], b[1] - lift]) + '" stroke="#5d8fc7" stroke-width="6.2" stroke-linecap="round"/>';
      [a, b].forEach(function (p) { s += '<ellipse cx="' + n(p[0]) + '" cy="' + n(p[1] + 2.4 - lift) + '" rx="6.6" ry="4.4" fill="#5d8fc7" stroke="' + INK + '" stroke-width="1.3"/>'; });
    }
    if (o.state === 'ring') s += '<path d="M' + P([x - 22, y - 22]) + ' q-5,7 -2.4,15 M' + P([x - 28, y - 25]) + ' q-7,10 -3.4,21 M' + P([x + 22, y - 18]) + ' q5,7 2.4,15 M' + P([x + 28, y - 21]) + ' q7,10 3.4,21" fill="none" stroke="#d98a1f" stroke-width="1.9" stroke-linecap="round"/>';
    return wrapG('ido-telephone', s, o);
  }
  G.telephone = function (x, y) { return { x: x, y: y, a: 18, t: 38, hu: 20, hv: 16 }; };
  // ---- copies from the store iso-objects: end ----

  var Pill = D.Pill, K = D.Packet;
  var O = {
    rail: G.rail(-154, -147), phone: G.telephone(154, -147), ben: G.cook(0, -84),
    anna: G.person(-196, 14), box: G.tool(112, -28), book: G.ledger(-126, 105), guest: G.person(0, 70),
    camera: G.camera(-266, -91), clock: G.stopwatch(266, -91)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'The cook picks the next dish. The kitchen decides how the evening ends', short: 'A call with no answer', sec: 0 },
    { t: 'A timer on each call turns silence into a clear FAILED', short: 'An empty box', sec: 1 },
    { t: 'An empty box marked ok leaves no mark in the log book', short: 'The power goes out', sec: 2 },
    { t: 'A photo of the board lets the next cook go on', short: 'A fire drill', sec: 3 },
    { t: 'Break each part on purpose, more than one time', short: '', sec: 4 }
  ];
  var NB = [5, 5, 5, 5, 5];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + Pill({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  // the notes of each beat: [row, text, tone]; a note stays for the rest of its step
  var NOTES = [
    [[0, 'Ben picks the next dish', 'mint'], [1, 'Anna runs the rest', 'mint'], [3, 'Agent = model + harness', 'violet'], [4, '10 turns, no limit, or 10,000', 'sand'], [5, 'The phone says nothing', 'danger']],
    [[0, 'No answer after 2 minutes', 'danger'], [1, 'The evening clock waits too', 'danger'], [2, 'Read only between calls', 'sand'], [3, 'After 5 s: FAILED', 'mint'], [4, '5 of 5: "not available"', 'mint']],
    [[0, 'Status ok, and no amount', 'danger'], [1, 'Log book: no failure', 'danger'], [3, 'The check adds a red note', 'mint'], [4, 'A study: 45.3% against 0.0%', 'violet'], [5, '5 of 5 marked, 1.3 s', 'mint']],
    [[0, 'A photo before each call', 'mint'], [1, 'Power cut at order 2', 'danger'], [3, 'Go on at order 2', 'mint'], [4, 'The step of the crash runs again', 'sand'], [5, 'Photo = saved messages', 'violet']],
    [[0, '5 faults, 5 runs each', 'violet'], [1, 'Hang, error, empty, crash', 'sand'], [3, 'Each guard: 4 or 5 of 5', 'mint'], [4, 'Loops: 15.7% of failures', 'sand'], [5, 'The same guest: a clear answer', 'mint']]
  ];

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}; [
      [['rail', 'ben'], ['anna', 'book'], ['ben', 'anna'], ['anna'], ['phone']],
      [['phone', 'guest'], ['anna'], ['anna'], ['clock'], ['guest']],
      [['box'], ['book'], ['anna', 'box'], ['box'], ['book']],
      [['camera'], ['ben'], ['rail'], ['ben'], ['camera']],
      [['anna', 'phone'], ['clock'], ['book'], ['book'], ['guest']]
    ][s][b].forEach(function (k) { hi[k] = true; });
    var hot = {}; [
      [['rb'], ['ak'], ['ab'], ['ak'], ['bp']],
      [['bp'], [], [], ['bp'], []],
      [['xb'], ['ak'], ['xb'], [], ['ak']],
      [['cr'], [], ['rb'], ['rb'], ['cr']],
      [['bp'], ['ak'], ['ak'], [], []]
    ][s][b].forEach(function (k) { hot[k] = true; });
    var hasClock = s > 1 || (s === 1 && at(3)), hasBox = s === 2, hasCam = s > 2;
    var dark = s === 3 && b === 1, waiting = (s === 0 && at(4)) || (s === 1 && b <= 2) || (s === 4 && b === 0);
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('rb', O.rail, O.ben); link('bp', O.ben, O.phone); link('ak', O.anna, O.book);
    if (s === 0) link('ab', O.anna, O.ben);
    if (hasCam) link('cr', O.camera, O.rail);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      Rail({ x: O.rail.x, y: O.rail.y, orders: s === 3 && at(2) ? ['2', '3', '4'] : ['1', '2', '3', '4'], slots: 5, highlight: hi.rail }) +
      Telephone({ x: O.phone.x, y: O.phone.y, state: waiting ? 'up' : 'down', highlight: hi.phone }) +
      Cook({ x: 0, y: O.ben.y, state: dark ? 'idle' : 'work', order: s === 3 && at(2) ? '2' : '1', note: s === 1 && at(3), face: 'left', highlight: hi.ben, dim: dark }) +
      D.Person({ x: O.anna.x, y: O.anna.y, role: 'teacher', face: 'right', hold: 'book', highlight: hi.anna, dim: dark }) +
      (hasClock ? D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: s === 1 && b === 3 ? .99 : .4, highlight: hi.clock, enter: s === 1 && now(3) }) : '') +
      (hasBox ? D.Tool({ x: O.box.x, y: O.box.y, mat: at(2) ? 'orange' : 'green', highlight: hi.box, enter: now(0) }) : '') +
      (hasCam ? D.Camera({ x: O.camera.x, y: O.camera.y, rec: true, highlight: hi.camera, enter: s === 3 && now(0) }) : '') +
      D.Ledger({ x: O.book.x, y: O.book.y, rows: s === 4 && at(1) ? 10 : 3 + s, highlight: hi.book }) +
      D.Person({ x: 0, y: O.guest.y, role: 'customer', face: 'left', highlight: hi.guest });
    var N = { rail: 'Orders', phone: 'Supplier: a tool', ben: 'Ben: the model', anna: 'Anna: your harness', book: 'Log book: the trace', guest: 'Guest' };
    if (s === 0 && b <= 1) { N.ben = 'Ben, the cook'; N.anna = 'Anna, the manager'; N.book = 'Log book'; N.phone = 'Supplier'; }
    if (hasClock) N.clock = 'Timer: 5 s';
    if (hasBox) N.box = at(2) ? 'FAILED: no data' : 'Box: "ok"';
    if (hasCam) N.camera = 'Photo';
    var TONE = { phone: waiting ? 'danger' : null, box: hasBox && b < 2 ? 'danger' : null };
    var over = Object.keys(N).map(function (k) { return Pill({ x: O[k].x, y: k === 'guest' ? O.guest.y + 58 : G.under(O[k]), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') }); }).join('');
    NOTES[s].forEach(function (q, k) { if (at(k)) over += note(b, k, ROW[q[0]], q[1], q[2]); });
    var pk = '', anims = [];
    var go = function (id, kind, delay, duration) { if (!L[id]) return; var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, { delay: delay, duration: duration }]); };
    // one packet for the link that the beat names
    var PK = [
      [['rb', 'msg'], ['ak', 'write'], ['ab', 'msg'], ['ak', 'write'], ['bp', 'msg']],
      [['bp', 'msg'], null, null, ['bp', 'kill'], null],
      [['xb', 'empty'], ['ak', 'write'], ['xb', 'kill'], null, ['ak', 'write']],
      [['cr', 'write'], null, ['rb', 'msg'], ['rb', 'msg'], ['cr', 'write']],
      [['bp', 'kill'], ['ak', 'write'], ['ak', 'write'], null, null]
    ][s][b];
    if (PK) go(PK[0], PK[1], 600, 1200);
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric kitchen. Ben the cook stands at his stove in the middle, with the rail of orders behind him on the left and the telephone of the supplier on the right. Anna the manager stands on the left, with the log book in front of her. A camera stands next to the rail, and a timer next to the telephone. The box of the bill service arrives in front of the stove. A guest waits at the front.' };
  }

  function scene(s, b) { if (b == null || b >= NB[s]) b = NB[s] - 1; return iso(s, b); }
  // the same three questions in each step; the third one is the risk
  function chips(s) {
    return [
      ['What do you add?', ['A kitchen around Ben', 'A timer for each call', 'A check of each box', 'A photo before each call', 'A fire drill'][s], 'good'],
      ['What do you see?', ['Who decides what', 'No end, then FAILED', 'No mark, then 5 of 5', 'Order 1 does not repeat', 'Each guard fires'][s], ['good', 'warn', 'warn', 'good', 'good'][s]],
      ['What can go wrong?', ['No closing time', 'The run clock waits', 'A 200 with no data', 'A step runs two times', 'One run is luck'][s], 'bad']];
  }
  window.LESSON_STAGE = {
    id: 'w08d12', title: 'Harness engineering: the code around the agent loop', level: 'Intermediate',
    legend: [['order', '#efb041', 1], ['FAILED', '#c0392b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d12"] = { stage: window.LESSON_STAGE, tour: {"voices": [], "steps": [{"dur": 35.612, "beats": [{"t": 0.5, "d": 7.308, "text": "You run a busy kitchen. Ben, the cook, decides which dish comes next. Anna, the manager, runs everything else."}, {"t": 8.058, "d": 7.692, "text": "Anna keeps the orders on the rail, writes each step in the log book, and decides when the kitchen closes."}, {"t": 16.0, "d": 6.154, "text": "Ben stands for the model. Anna stands for your harness: all the code around the loop."}, {"t": 22.404, "d": 5.769, "text": "Each framework closes at a different hour: 10 turns, no limit, or about 10,000 steps."}, {"t": 28.423, "d": 6.538, "text": "Then one evening, Ben calls the fish supplier. The supplier picks up the phone, and says nothing."}], "silent": true, "rule": ["insight", "Key idea", "The model picks the step. The harness decides how a run ends."]}, {"dur": 36.765, "beats": [{"t": 0.5, "d": 7.308, "text": "Ben waits at the phone. The guest at the counter waits too. After two minutes, nobody has an answer."}, {"t": 8.058, "d": 5.769, "text": "Anna has a clock for the whole evening. She reads it only between two dishes."}, {"t": 14.077, "d": 6.923, "text": "In your code, the run limit is that clock. The loop reads it only before a model call."}, {"t": 21.25, "d": 6.538, "text": "So Anna puts a timer on each call. After 5 seconds, Ben hangs up and writes FAILED."}, {"t": 28.038, "d": 8.077, "text": "In 5 of 5 runs, the model told the guest that the data was not available. No run invented a status."}], "silent": true, "rule": ["warn", "The trap", "The run clock cannot stop a hung tool."]}, {"dur": 36.381, "beats": [{"t": 0.5, "d": 6.154, "text": "Next, a box arrives from the bill service. The label says ok. The box is empty."}, {"t": 6.904, "d": 8.077, "text": "Ben did not guess an amount this time. But the log book shows no failure, so Anna thinks all is well."}, {"t": 15.231, "d": 5.769, "text": "So Anna checks each box. An empty box gets a red note: FAILED, no data."}, {"t": 21.25, "d": 8.077, "text": "A study found the same rule: an ok with no data made the model invent an answer 45.3% of the time."}, {"t": 29.577, "d": 6.154, "text": "With the red note, 5 of 5 runs show the failure, and each run ends sooner."}], "silent": true, "rule": ["next", "Rule", "Check the data in your code. Send FAILED when it is empty."]}, {"dur": 34.073, "beats": [{"t": 0.5, "d": 4.231, "text": "Before each dish, Anna takes a photo of the order board."}, {"t": 4.981, "d": 5.769, "text": "One evening, the power goes out in the middle of order 2. Ben goes home."}, {"t": 11.0, "d": 6.538, "text": "The next cook reads the photo and starts at order 2. Order 1 does not run again."}, {"t": 17.788, "d": 8.462, "text": "A dish that was on the stove at the crash starts again. So each step must be safe to do two times."}, {"t": 26.5, "d": 6.923, "text": "In your code, the photo is the list of messages, saved to a file before each model call."}], "silent": true, "rule": ["insight", "Key idea", "Save before each call. Make each tool safe to run two times."]}, {"dur": 35.612, "beats": [{"t": 0.5, "d": 6.154, "text": "Once a week, Anna unplugs the phone on purpose, and she checks that each timer rings."}, {"t": 6.904, "d": 6.538, "text": "She breaks each part 5 times: a hung call, an error, an empty box and a crash."}, {"t": 13.692, "d": 7.308, "text": "Each guard fired in 4 or 5 of 5 runs. The empty ok with no check left no mark."}, {"t": 21.25, "d": 6.538, "text": "Loops are the failure that research measured best: step repetition was 15.7% of failures in one study."}, {"t": 28.038, "d": 6.923, "text": "Now the same guest gets a clear answer each time. Which tool in your code has no timer?"}], "silent": true, "rule": ["next", "Rule", "Break each part on purpose, more than one time."]}]} };
  window.LESSON_STAGE = keep;
})();
