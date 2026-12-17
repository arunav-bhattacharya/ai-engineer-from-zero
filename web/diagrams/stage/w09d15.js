/* w09d15: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d15 · A code-review agent that starts from a webhook: the lesson stage. One story in six steps, one step for each part.
   1. The place: your laboratory. It tests code changes, and you want no fault to go out.
   2. The people: Iris at the front desk (the webhook) and Omar in the test room (the worker). Ada comes after a crash.
   3. The stake: one change skipped the first bill, and no person saw it.
   4. The search: you follow one sample from the door to the report.
   5. The first fix that fails: Iris tests at the desk. The courier waits 10 seconds at most.
   6. The turn: Iris writes the sample in a book and gives a receipt. The book keeps each finished test, so a crash costs little.
   7. The return: the courier comes again with a change of the first bill, and a person looks at it. Who counts the false alarms?

   The floor (x = 14i, y = 7j, i + j even) is a mirror image about x = 0. The book is at the top of the centre line. Iris is
   left and Omar is right. The courier comes in at the left, and the archive and the microscope are at the right. The place at
   the front of the centre line has the thing of the step: a clock, the secret, the label, the report, the reader.
   PackDesk, Parcel and Cabinet are copies from the shared store of objects (iso-objects, things-jvm.js). Microscope is new,
   and it is in the store as things-afz-agents.js.
   Each step is a run of beats (content/w09d15.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  'use strict';
  // ---- the helpers and the objects, as in the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism, cyl = D.cyl;
  var INK = '#211e1b';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var NS = ' vector-effect="non-scaling-stroke"';
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  // the left face (front, along U) of a prism at (x, y): local (a along U, z down from the top edge)
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  // the green floor mark of an active thing, the same as in library.js (the page gives it the accent)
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
  function PackDesk(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 38, hv = 16, s = '', c, i, m = Math.max(0, Math.min(9, o.boxes || 0));
    if (o.highlight) s += ring(x, y + 26, hu + 5, hv + 10);
    if (o.person !== false) { c = Q(x, y + 26, -16, hv + 8); s += D.Person({ x: c[0], y: c[1] - 40, shirt: o.shirt || 'blue', skin: o.skin || 'mid', hair: o.hair || '#3b2a20', bun: o.bun, glasses: o.glasses, face: o.face || 'right', hold: 'none' }); }
    [[-hu + 4, hv - 4], [-hu + 4, -hv + 4], [hu - 4, hv - 4], [hu - 4, -hv + 4]].forEach(function (q) { var k = Q(x, y + 5, q[0], q[1]); s += prism(k[0], k[1], 2.4, 2.4, 21, WOOD, { shadow: false, sw: 1.2 }); });
    s += prism(x, y, hu, hv, 5, o.mat || PAPER, { sdy: 4, sw: 1.5 });
    for (i = 0; i < m; i++) { c = Q(x, y, 6 + Math.floor(i / 3) * 13, 4); s += prism(c[0], c[1] - 10 * (i % 3 + 1), 6, 8, 10, { top: '#d9a679', side: '#8a5a3b' }, { shadow: false, sw: 1.2 }) + '<path d="M' + P(Q(c[0], c[1] - 10 * (i % 3 + 1), 0, -8)) + ' L' + P(Q(c[0], c[1] - 10 * (i % 3 + 1), 0, 8)) + '" stroke="#f0796d" stroke-width="2.2"/>'; }
    if (o.tray) { c = Q(x, y, 22, 0); s += prism(c[0], c[1] - 5, 12, 10, 5, 'purple', { shadow: false, sw: 1.3 }); s += '<path d="' + poly([Q(c[0], c[1] - 7, -9, -7), Q(c[0], c[1] - 7, -9, 7), Q(c[0], c[1] - 7, 9, 7), Q(c[0], c[1] - 7, 9, -7)]) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M' + P(Q(c[0], c[1] - 7, -9, -7)) + ' L' + P(Q(c[0], c[1] - 7, 0, 1)) + ' L' + P(Q(c[0], c[1] - 7, 9, -7)) + '" fill="none" stroke="' + INK + '" stroke-opacity=".6" stroke-width="1.1"/>'; }
    if (o.water) { c = Q(x, y, 7, -10); s += cyl(c[0], c[1] - 18, 5, 18, { top: '#e3f3fb', side: '#a9d4ea' }, { sw: 1.3 }) + cyl(c[0], c[1] - 24, 2.6, 5, 'blue', { sw: 1.2 }); }
    if (o.pad != null && o.pad !== '') { c = Q(x, y, -17, -11); s += prism(c[0], c[1] - 20, 18, 1.6, 20, { top: '#efb041', side: '#ffe9a8' }, { shadow: false, sw: 1.4 });
      s += '<g transform="' + onLeft(c[0], c[1] - 20, 1.6) + '">' + txt(0, 15, o.pad, 13, { weight: 800, max: 32 }) + '<path d="M-14,3 H14" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="1.6 2.4"/></g>'; }
    return wrapG('ido-packdesk', s, o);
  }
  G.packDesk = function (x, y) { return { x: x, y: y, a: 56, t: 26, hu: 40, hv: 18 }; };
  function Parcel(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 29, hv = 21, h = 40, s = '', g = '', T = { plain: '#fff', mint: '#cfeac0', sand: '#ffe08a', violet: '#d9c8f2' };
    if (o.highlight) s += ring(x, y + h, hu + 9, hv + 9);
    s += prism(x, y, hu, hv, h, { top: '#ecd2a6', side: '#d2a56b' }, { sdy: 4, sw: 1.6 });
    if (o.empty) {
      s += '<path d="' + poly([Q(x, y, -hu + 4, -hv + 4), Q(x, y, -hu + 4, hv - 4), Q(x, y, hu - 4, hv - 4), Q(x, y, hu - 4, -hv + 4)]) + '" fill="#3d3947" stroke="' + INK + '" stroke-width="1.3" stroke-linejoin="round"/>';
      s += '<path d="' + poly([Q(x, y, -hu, hv), Q(x, y, hu, hv), Q(x, y + 3, hu - 2, hv + 12), Q(x, y + 3, -hu + 2, hv + 12)]) + '" fill="#ecd2a6" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>';
    } else {
      s += '<path d="M' + P(Q(x, y, 0, -hv)) + ' L' + P(Q(x, y, 0, hv)) + ' M' + P(Q(x, y, -hu, 0)) + ' L' + P(Q(x, y, hu, 0)) + '" stroke="#d8443b" stroke-width="3"/>';
      s += '<path d="M' + P([x, y]) + ' q-13,-13 -15,-3 q1,6 15,3 q13,-13 15,-3 q-1,6 -15,3" fill="none" stroke="#d8443b" stroke-width="2.6" stroke-linejoin="round"/>';
    }
    var r = Q(x, y, hu, 0); s += '<path d="M' + P(r) + ' V' + n(r[1] + h) + '" stroke="#d8443b" stroke-width="3"/>';
    g += '<path d="M0,0 V' + h + '" stroke="#d8443b" stroke-width="3"/>';
    if (o.label) g += '<rect x="-23" y="10" width="46" height="20" rx="2" fill="' + (T[o.tone] || '#fff') + '" stroke="' + INK + '" stroke-width="1.5"' + NS + '/>' + txt(0, 24.6, o.label, 14, { weight: 700 });
    return wrapG('ido-parcel', s + '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>', o);
  }
  G.parcel = function (x, y) { return { x: x, y: y, a: 50, t: 40, hu: 29, hv: 21 }; };
  function Cabinet(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 16, hv = 14, h = 56, s = '';
    if (o.highlight) s += ring(x, y + h, hu + 8, hv + 8);
    s += prism(x, y, hu, hv, h, o.mat || 'blue', { sdy: 4 });
    var face = function (k, full) {
      return '<rect x="' + n(-hu + 2.5) + '" y="' + n(3.5 + k * 17) + '" width="' + n(2 * hu - 5) + '" height="14.5" rx="1.2" fill="' + (full ? PAPER.top : PAPER.side) + '" stroke="' + INK + '" stroke-width="1"' + NS + '/>' +
        '<rect x="-5" y="' + n(6 + k * 17) + '" width="10" height="4" rx=".6" fill="#fff" stroke="' + INK + '" stroke-width=".7"' + NS + '/>' +
        '<path d="M-5,' + n(14 + k * 17) + ' H5" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"' + NS + '/>';
    };
    s += '<g transform="' + onLeft(x, y, hv) + '">' + face(0) + face(1) + face(2) + '</g>';
    var k = o.open ? Math.max(1, Math.min(3, o.open)) - 1 : -1;
    if (k >= 0) {
      // the open drawer: a low box in front of the face, with the tops of the papers in it
      var c = Q(x, y, 0, -hv - 7, 0), dy = c[1] + 4 + k * 17;
      s += prism(c[0], dy, hu - 2.5, 7, 14, { top: '#3d3947', side: PAPER.side }, { shadow: false, sw: 1.2 });
      for (var i = 0; i < 4; i++) { var q = Q(c[0], dy, -hu + 6.5 + i * 6.4, 0); s += '<path d="' + poly([Q(q[0], q[1], 0, -5), Q(q[0], q[1], 0, 5), Q(q[0], q[1], 0, 5, 5), Q(q[0], q[1], 0, -5, 5)]) + '" fill="#fff" stroke="' + INK + '" stroke-width=".9" stroke-linejoin="round"/>'; }
      s += '<g transform="' + onLeft(c[0], dy, 7) + '"><rect x="-5" y="3" width="10" height="4" rx=".6" fill="#fff" stroke="' + INK + '" stroke-width=".7"' + NS + '/><path d="M-5,10.5 H5" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"' + NS + '/></g>';
    }
    return wrapG('ido-cabinet', s, o);
  }
  G.cabinet = function (x, y) { return { x: x, y: y, a: 30, t: 56, hu: 16, hv: 14 }; };
  function Microscope(o) {
    o = o || {}; var x = o.x, y = o.y, s = '', k = o.small ? .6 : .8, g = '', S = ' stroke="' + INK + '" stroke-linejoin="round" stroke-linecap="round" ';
    if (o.highlight) s += ring(x, y + 24, 29, 27);
    s += prism(x, y, 20, 18, 24, WOOD, { sdy: 4, sw: 1.5 });
    g += '<ellipse cx="0" cy="0" rx="15" ry="7.4" fill="#4a4558"' + S + 'stroke-width="1.5"/><ellipse cx="0" cy="-2.6" rx="15" ry="7.4" fill="#6b6480"' + S + 'stroke-width="1.5"/>';
    g += '<path d="M9,-4 C20,-14 19,-34 5,-40" fill="none"' + S + 'stroke-width="8"/><path d="M9,-4 C20,-14 19,-34 5,-40" fill="none" stroke="#e3e7ed" stroke-width="5" stroke-linecap="round"/>';
    g += '<path d="M-13,-15 L-1,-21 L12,-15 L0,-9 Z" fill="#3d3947"' + S + 'stroke-width="1.4"/>';
    if (o.slide !== false) g += '<path d="M-10,-15.6 L-1.5,-19.8 L3.5,-17.4 L-5,-13.2 Z" fill="#cfe8f7"' + S + 'stroke-width="1"/><circle cx="-3.4" cy="-16.5" r="1.7" fill="#e5534b"/>';
    g += '<g transform="rotate(-18 0 -34)"><rect x="-3.2" y="-27" width="6.4" height="7.4" rx="1" fill="#9aa3b2"' + S + 'stroke-width="1.2"/><rect x="-5.2" y="-46" width="10.4" height="20" rx="2" fill="#e3e7ed"' + S + 'stroke-width="1.5"/><rect x="-4" y="-55" width="8" height="10" rx="1.6" fill="#6b6480"' + S + 'stroke-width="1.4"/><path d="M-5,-38 H5" stroke="#efb041" stroke-width="2.6"/></g>';
    g += '<circle cx="14" cy="-18" r="3.4" fill="#efb041"' + S + 'stroke-width="1.2"/>';
    return wrapG('ido-microscope', s + '<g transform="translate(' + n(x) + ' ' + n(y + 1) + ') scale(' + k + ')">' + g + '</g>', o);
  }
  G.microscope = function (x, y) { return { x: x, y: y, a: 38, t: 24, hu: 20, hv: 18 }; };
  // ---- the helpers and the objects: end ----

  var Pill = D.Pill, K = D.Packet;
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var NB = [5, 5, 5, 5, 5, 5];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + Pill({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var O = {
    cour: G.person(-308, -84), other: G.person(-308, 70), iris: G.packDesk(-154, -7), book: G.ledger(0, -84),
    omar: G.person(154, -7), git: G.cabinet(308, -84), scope: G.microscope(308, 70), slot: G.person(0, 70)
  };
  O.key = G.key(0, 70); O.form = G.form(0, 70); O.clock = G.stopwatch(0, 70); O.tag = G.parcel(0, 70);
  var STEPS = [
    { t: 'The desk takes the sample, and another room tests it', short: 'Check the seal', sec: 0 },
    { t: 'The seal proves the sender, and not the sample', short: 'One number', sec: 1 },
    { t: 'The number comes from the label, so one sample gets one test', short: 'Read the pieces', sec: 2 },
    { t: 'Omar tests one piece at a time, and code counts the lines', short: 'Omar is gone', sec: 3 },
    { t: 'After a crash, only the lost tests run again', short: 'Count the alarms', sec: 4 },
    { t: 'A test that finds a fault in each sample tells you nothing', short: '', sec: 5 }
  ];

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}; [
      [['git'], ['cour', 'iris'], ['slot'], ['book', 'omar'], ['iris', 'book', 'omar']],
      [['other'], ['slot'], ['iris', 'cour'], ['other'], ['cour']],
      [['cour'], ['slot'], ['book'], ['book'], ['iris']],
      [['git'], ['git'], ['scope'], ['omar'], ['omar']],
      [['omar'], ['book'], ['slot'], ['omar'], ['slot']],
      [['slot'], ['scope'], ['scope'], ['slot'], ['cour', 'slot']]
    ][s][b].forEach(function (k) { hi[k] = true; });
    var hot = {}; [
      [[], ['ci'], ['ci'], ['ib', 'bo'], ['ib', 'bo']],
      [['oi'], ['si'], ['ci', 'si'], ['oi'], []],
      [['ci'], ['si'], ['ib'], ['ib'], ['ib']],
      [['og'], ['og'], ['os'], ['od'], []],
      [[], [], ['cb'], ['bo', 'os'], ['od']],
      [['od'], ['os'], ['os'], ['od'], ['ci', 'od']]
    ][s][b].forEach(function (k) { hot[k] = true; });
    // the thing in the middle of the front: the clock, the secret, the label, the report, the time limit, the reader
    var slot = [['', '', 'clock', 'clock', 'clock'], ['', 'key', 'key', 'key', 'key'], ['', 'tag', 'tag', 'tag', 'tag'], ['', '', '', 'form', ''],
      ['', '', 'clock', 'clock', 'form'], ['form', 'form', 'form', 'you', 'you']][s][b];
    var stranger = s === 1, gone = (s === 3 && at(4)) || (s === 4 && b < 3), ada = s > 4 || (s === 4 && at(3)), noBook = s === 2 && at(4), far = s > 2;
    var mid = slot === 'key' ? O.key : slot === 'form' ? O.form : slot === 'tag' ? O.tag : slot === 'clock' ? O.clock : O.slot;
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('ci', O.cour, O.iris); link('ib', O.iris, O.book); link('bo', O.book, O.omar); link('og', O.git, O.omar); link('os', O.omar, O.scope);
    if (stranger) link('oi', O.other, O.iris);
    if (slot === 'key' || slot === 'tag') link('si', mid, O.iris);
    if (slot === 'form' || slot === 'you') link('od', O.omar, mid);
    var rows = s === 0 ? (at(3) ? 1 : 0) : s === 1 ? 1 : s === 2 ? 2 : s === 3 ? 3 : s === 4 ? (b < 3 ? 4 : b < 4 ? 6 : 7) : 8;
    var ents =
      D.Person({ x: O.cour.x, y: O.cour.y, role: 'customer', shirt: 'orange', hold: 'books', face: 'right', highlight: hi.cour, dim: far && !(s === 5 && at(4)) }) +
      D.Ledger({ x: O.book.x, y: O.book.y, rows: rows, highlight: hi.book, dim: noBook }) +
      Cabinet({ x: O.git.x, y: O.git.y, open: s === 3 && at(0) && b < 2 ? 1 : 0, highlight: hi.git, dim: s === 1 || s === 2 }) +
      PackDesk({ x: O.iris.x, y: O.iris.y, shirt: 'green', hair: '#9aa0aa', glasses: true, bun: true, skin: 'deep', tray: s === 0 && at(3), highlight: hi.iris, dim: far && !(s === 5 && at(4)) }) +
      (ada ? D.Person({ x: O.omar.x, y: O.omar.y, role: 'agent', headset: false, shirt: 'yellow', hold: 'none', face: 'right', highlight: hi.omar, enter: s === 4 && now(3) })
        : D.Person({ x: O.omar.x, y: O.omar.y, role: 'engineer', hold: 'none', face: 'right', highlight: hi.omar, dim: gone })) +
      (stranger ? D.Person({ x: O.other.x, y: O.other.y, role: 'person', shirt: 'purple', hold: 'books', face: 'right', highlight: hi.other, enter: now(0) }) : '') +
      (slot === 'clock' ? D.Stopwatch({ x: 0, y: 70, value: s === 0 ? 0.17 : 1, highlight: hi.slot, enter: now(2) }) : '') +
      (slot === 'key' ? D.Key({ x: 0, y: 70, highlight: hi.slot, enter: now(1) }) : '') +
      (slot === 'tag' ? Parcel({ x: 0, y: 70, label: '4f6d6', tone: 'sand', highlight: hi.slot, enter: now(1) }) : '') +
      (slot === 'form' ? D.Form({ x: 0, y: 70, rows: [{ mark: 'bad' }, {}, {}, { short: true }], highlight: hi.slot, enter: (s === 3 && now(3)) || (s === 4 && now(4)) }) : '') +
      (slot === 'you' ? D.Person({ x: 0, y: 70, role: 'teacher', glasses: false, hold: 'book', face: 'right', highlight: hi.slot, enter: now(3) }) : '') +
      Microscope({ x: O.scope.x, y: O.scope.y, small: s === 5 && b < 2, slide: s !== 1 && s !== 2, highlight: hi.scope, dim: s === 1 || s === 2 });
    var N = { cour: 'Courier', iris: 'Iris: front desk', book: 'The book', omar: 'Omar: tests', git: 'Archive', scope: 'Microscope' };
    if (s === 0 && at(4)) { N.iris = 'Iris: the webhook'; N.book = 'Temporal'; N.omar = 'Omar: the worker'; N.cour = 'GitHub'; }
    if (stranger) N.other = at(3) ? 'Stranger: 403' : 'Stranger';
    if (s === 1 && at(2)) N.cour = 'Courier: 202';
    if (s === 2) { N.cour = 'Second delivery'; if (at(2)) N.cour = 'Courier: 200'; if (at(3)) N.book = 'Workflow ID'; if (noBook) { N.cour = 'Courier: 503'; N.book = 'No book'; } }
    if (s === 3) { N.git = 'Archive: git diff'; if (at(2)) N.scope = 'Local model'; }
    if (gone) N.omar = 'Omar is gone';
    if (ada) N.omar = 'Ada: tests';
    if (s === 5) N.scope = b < 2 ? 'Small model' : 'Large model';
    if (slot) N.slot = { clock: s === 0 ? '10 seconds' : 'Limit: 2 minutes', key: 'Shared secret', tag: 'Label: the commit', form: s === 5 ? '36 and 36 tests' : s === 3 ? 'One finding' : 'The report', you: 'You decide' }[slot];
    var TONE = { other: stranger && at(3) ? 'danger' : null, cour: noBook ? 'danger' : null, book: noBook ? 'danger' : null, omar: gone ? 'danger' : null, slot: s === 0 && now(2) ? 'danger' : null };
    var over = Object.keys(N).map(function (k) { var o = k === 'slot' ? mid : O[k]; return Pill({ x: o.x, y: G.under(o), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') }); }).join('');
    var pk = '', anims = [];
    var go = function (id, kind, delay, duration, o) { if (!L[id]) return; var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ delay: delay, duration: duration }, o || {})]); };
    var say = function (k, i, text, tone) { if (at(k)) over += note(b, k, ROW[i], text, tone); };
    if (s === 0) {
      say(0, 3, 'One change skipped a bill', 'danger'); say(1, 0, 'A test at the desk?', 'sand'); say(2, 1, 'The courier does not wait', 'danger'); say(3, 2, 'A receipt at once', 'mint'); say(3, 4, 'The test: in another room', 'mint');
      if (now(1)) go('ci', 'msg', 900, 1300);
      if (now(3)) { go('ib', 'write', 500, 1100); go('ci', 'back', 1700, 1000, { back: true }); go('bo', 'msg', 2900, 1200); }
    }
    if (s === 1) {
      say(0, 0, 'The address is public', 'sand'); say(1, 3, 'Seal: secret and sample', 'violet'); say(2, 4, 'The two seals agree', 'mint'); say(3, 1, 'Another seal: 403', 'danger'); say(4, 5, 'A list of repositories, too', 'sand');
      if (now(0)) go('oi', 'poison', 900, 1300);
      if (now(1)) go('si', 'mine', 900, 1300);
      if (now(2)) { go('ci', 'msg', 300, 1200); go('si', 'mine', 1500, 1200); }
      if (now(3)) go('oi', 'kill', 500, 1200, { back: true });
    }
    if (s === 2) {
      say(0, 0, 'The same change again', 'sand'); say(1, 3, 'Repository, number, commit', 'mint'); say(2, 1, '200 already known', 'mint'); say(3, 4, 'One workflow for one ID', 'mint'); say(4, 2, 'Temporal is down: 503', 'danger');
      if (now(0)) go('ci', 'msg', 600, 1300);
      if (now(1)) go('si', 'ping', 900, 1300);
      if (now(2)) { go('ib', 'ping', 300, 1100); go('ci', 'back', 1700, 1200, { back: true }); }
      if (now(4)) go('ci', 'kill', 900, 1200, { back: true });
    }
    if (s === 3) {
      say(0, 3, 'What changed?', 'violet'); say(1, 4, '@@ -42,2 +42,3 @@', 'mint'); say(2, 0, 'One piece, one faulty line', 'mint'); say(3, 1, 'Code finds the line number', 'mint'); say(4, 5, 'Two places: not found', 'danger');
      if (now(0) || now(1)) go('og', 'msg', 700, 1300);
      if (now(2)) { go('os', 'msg', 300, 1200); go('os', 'back', 1900, 1200, { back: true }); }
      if (now(3)) go('od', 'write', 900, 1300);
    }
    if (s === 4) {
      say(0, 3, 'Two tests lost', 'danger'); say(1, 0, 'Archive step: done', 'mint'); say(2, 1, 'Then it waits', 'sand'); say(3, 4, 'Lost tests: attempt 2', 'mint'); say(3, 5, 'The last test: attempt 1', 'mint'); say(4, 2, 'Is it correct?', 'violet');
      if (now(3)) { go('bo', 'msg', 300, 1200); go('os', 'msg', 1700, 1200); }
      if (now(4)) go('od', 'write', 900, 1300);
    }
    if (s === 5) {
      say(0, 0, '36 with a fault, 36 good', 'plain'); say(1, 3, 'Small: 33 faults', 'sand'); say(1, 4, 'and 28 false alarms', 'danger'); say(2, 5, 'Large: 19 faults, 2 false', 'mint'); say(3, 1, 'A comment, not an approval', 'mint');
      if (now(1) || now(2)) go('os', 'msg', 700, 1300);
      if (now(3)) go('od', 'write', 700, 1300);
      if (now(4)) go('ci', 'msg', 600, 1300);
    }
    return { links: Object.keys(L).map(function (k) { return L[k].svg; }).join(''), ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric laboratory. A courier on the left brings a sample to Iris at the front desk. Iris writes it in a book in the middle. Omar takes the work from the book, gets the change from the archive, and looks at one piece at a time with a microscope on the right. A report goes to the front, where you read it.' };
  }
  function scene(s, b) { if (b == null || b >= NB[s]) b = NB[s] - 1; return iso(s, b); }
  // the same three questions in each step; the third one is the risk
  function chips(s) {
    return [
      ['Who works now?', ['Iris, then Omar', 'Iris', 'Iris', 'Omar', 'Ada, after Omar', 'Two models'][s], 'good'],
      ['What is kept?', ['The sample', 'The secret', 'One number', 'The line number', 'Each finished test', 'Two counts'][s], 'good'],
      ['What can go wrong?', ['A test at the desk', 'A stranger', 'Two reports', 'A wrong number', 'A long wait', 'False alarms'][s], 'bad']];
  }
  window.LESSON_STAGE = {
    id: 'w09d15', title: 'A code-review agent that starts from a webhook', level: 'Advanced',
    legend: [['sample or work', '#efb041', 1], ['refused', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d15"] = { stage: window.LESSON_STAGE, tour: {"voices": [], "steps": [{"dur": 36.765, "beats": [{"t": 0.5, "d": 6.923, "text": "You run a laboratory that tests code changes. One change skipped the first bill, and nobody saw it."}, {"t": 7.673, "d": 6.538, "text": "So a courier brings each change to the front desk, and Iris wants to test it there."}, {"t": 14.462, "d": 5.385, "text": "But the courier waits 10 seconds at most, and a test takes much longer."}, {"t": 20.096, "d": 7.308, "text": "So Iris only writes the sample in a book, and gives a receipt. Omar tests it in another room."}, {"t": 27.654, "d": 8.462, "text": "In your code, Iris is the webhook, the book is Temporal, and Omar is the worker. Who can come to the desk?"}], "silent": true, "rule": ["next", "Rule", "The hook starts the work. The worker does it."]}, {"dur": 34.073, "beats": [{"t": 0.5, "d": 4.615, "text": "The desk is public, so a stranger comes with a sample too."}, {"t": 5.365, "d": 7.308, "text": "So the courier and Iris share a secret. The courier makes a seal from the secret and the sample."}, {"t": 12.923, "d": 3.846, "text": "Iris makes the same seal again, and the two agree."}, {"t": 17.019, "d": 9.615, "text": "The seal of the stranger is different, so the stranger gets a 403. In your code, the seal is an HMAC of the raw bytes."}, {"t": 26.885, "d": 6.538, "text": "A good seal does not make the sample safe. And what if the courier comes two times?"}], "silent": true, "rule": ["next", "Rule", "Check the raw bytes before you read the event."]}, {"dur": 33.688, "beats": [{"t": 0.5, "d": 5.769, "text": "The same sample comes again. You expect two tests and two reports for one change."}, {"t": 6.519, "d": 6.154, "text": "But Iris makes the number from the label: the repository, the pull request and the commit."}, {"t": 12.923, "d": 6.154, "text": "The number is in the book already. So Iris says 200, already known, and starts nothing."}, {"t": 19.327, "d": 4.231, "text": "In your code, this number is the ID of the workflow."}, {"t": 23.808, "d": 9.231, "text": "And if the book is away, Iris says 503. Iris never takes a sample and loses it. So what does Omar do with it?"}], "silent": true, "rule": ["insight", "Key idea", "Make the ID of the work from the work."]}, {"dur": 35.996, "beats": [{"t": 0.5, "d": 6.154, "text": "Omar asks the archive what changed. In your code, that is git diff, with no shell."}, {"t": 6.904, "d": 7.308, "text": "The change comes in pieces. The label of each piece says where it starts, and how long it is."}, {"t": 14.462, "d": 5.769, "text": "The microscope is the model. It looks at one piece, and copies the faulty line."}, {"t": 20.481, "d": 7.308, "text": "Omar finds the number of that line in code. When the model gave the number, it was often wrong."}, {"t": 28.038, "d": 7.308, "text": "A fault that needs two pieces stays hidden. And then, in the middle of a test, Omar is gone."}], "silent": true, "rule": ["next", "Rule", "Give git a list of arguments, and no shell."]}, {"dur": 36.765, "beats": [{"t": 0.5, "d": 5.385, "text": "Two tests were in work. You expect that the laboratory starts again from zero."}, {"t": 6.135, "d": 3.846, "text": "But the book has the result of each finished test."}, {"t": 10.231, "d": 8.462, "text": "The book cannot see that Omar is gone. It waits for the time limit of a test, and that is two minutes."}, {"t": 18.942, "d": 7.692, "text": "Then Ada comes in. Ada does the two lost tests again, and after that the one that did not start."}, {"t": 26.885, "d": 9.231, "text": "In your code, Omar is a worker that you killed, and each test is an activity. Now the report is ready. Is it correct?"}], "silent": true, "rule": ["warn", "The trap", "A long limit means a long wait after a crash."]}, {"dur": 36.765, "beats": [{"t": 0.5, "d": 6.154, "text": "You run 36 tests on samples with a known fault, and 36 tests on good samples."}, {"t": 6.904, "d": 7.308, "text": "The small microscope finds 33 faults, and that looks best. But it also reports 28 of the good ones."}, {"t": 14.462, "d": 6.154, "text": "The large one finds 19, with 2 false alarms. In your code, they are two models."}, {"t": 20.865, "d": 5.0, "text": "So a report is only a comment. You read it, and you decide."}, {"t": 26.115, "d": 10.0, "text": "The courier comes again with a change of the first bill. This time, a person looks at it. Who counts the false alarms of your reviewer?"}], "silent": true, "rule": ["insight", "Key idea", "A reviewer needs a measured quality, as a test does."]}]} };
  window.LESSON_STAGE = keep;
})();
