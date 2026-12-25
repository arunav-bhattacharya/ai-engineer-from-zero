/* The concept video of w08d14 (Harness, loop and graph: build an agent in order): one beat of the story as an isometric
   scene. The same floor as the lesson stage (redo/site/scenes/w08d14.js): the pottery workshop. The plan on the wall (the
   graph) at the back on the centre line, Mia the potter (the model) in front of it, the kiln (the harness) back left, the
   order form (the run contract) back right, the teapot (one answer) front left, Sam at the stamp desk (the check of the
   loop) front right, the hotel buyer (the user) at the front. The gate of the owner (an approval gate) and the book of
   labeled pots (the labeled answers) come in when the story needs them.
   PlanBoard, TickForm, StampDesk, Teapot and Kiln are copies from the shared store of objects (iso-objects), the same
   copies as in the lesson stage.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, notes, bubble, move, and
   the step keys of the base: names, pot, board, form, stamp, back). A step key {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism, cyl = D.cyl;
  var INK = '#211e1b', SHADOW = '#6b5236';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  // (x, y) moved u px along U (down-right), v px along V (up-right), z px up
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var NS = ' vector-effect="non-scaling-stroke"';
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' }, DARK = { top: '#3d3947', side: '#2b2833' };
  var PEN = '#b79ce6';   // the colour of the pen, and of the packet "mine": the thing that moves is the pen
  // the left face (front, along U) of a prism at (x, y): local (a along U, z down from the top edge)
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  var onTop = function (x, y) { return 'matrix(1 .5 1 -.5 ' + n(x) + ' ' + n(y) + ')'; };
  // the green floor mark of an active thing, the same as in library.js (the page gives it the accent)
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  // a text that stays on its shape: wider than max, it first gets smaller (to 80%), then squeezes to fit
  function txt(x, y, t, size, o) {
    o = o || {}; t = String(t); var fit = '';
    if (o.max) {
      var w = (D.measure ? D.measure(t) : t.length * 6.3) / 10.5;
      if (w * size > o.max) { var s2 = Math.max(size * .8, o.max / w); y -= .35 * (size - s2); size = +n(s2); if (w * size > o.max + .05) fit = '" textLength="' + n(o.max) + '" lengthAdjust="spacingAndGlyphs'; }
    }
    return '<text x="' + n(x) + '" y="' + n(y) + '" class="ido-t-obj" text-anchor="middle" font-size="' + size + '" font-weight="' + (o.weight || 700) + '" fill="' + INK + fit + '">' + esc(t) + '</text>';
  }

  /* ---- short ways to draw: each thing below is drawn from the middle of its floor (x, F) ----
     made(cls, geo, H, hu, hv, a, up, draw): the function of a thing, and its outline in G. H: the height of (x, y) over the floor.
     up: how far the drawing goes over (x, y), so that a name above the thing does not touch it. */
  function made(cls, geo, H, hu, hv, a, up, draw) {
    var b = Math.max(a, 2 * up - 2);
    G[geo] = function (x, y) { return { x: x, y: y, a: b, t: H - (b - a) / 2, parts: [{ hu: hu, hv: hv, t: H }] }; };
    return function (o) { o = o || {}; var F = o.y + H; return wrapG('ido-' + cls, (o.highlight ? ring(o.x, F, hu + 8, hv + 8) : '') + draw(o, o.x, F), o); };
  }
  // a box on the floor (or z px over it), its middle at (u, v); `g` is drawn on its front face (a along U, z down from the top edge)
  function bx(x, F, u, v, z, hu, hv, h, mat, g, sw) { var c = Q(x, F, u, v, z + h); return prism(c[0], c[1], hu, hv, h, mat, { shadow: z === 0, sdy: 3, sw: sw || 1.4 }) + (g ? '<g transform="' + onLeft(c[0], c[1], hv) + '">' + g + '</g>' : ''); }
  function rect(a, b, w, h, fill, r, sw) { return '<rect x="' + n(a) + '" y="' + n(b) + '" width="' + n(w) + '" height="' + n(h) + '" rx="' + (r || 0) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw || 1.2) + '"' + NS + '/>'; }
  function line(d, w, c, op) { return '<path d="' + d + '" fill="none" stroke="' + (c || INK) + '" stroke-width="' + (w || 1.4) + '"' + (op ? ' stroke-opacity="' + op + '"' : '') + ' stroke-linecap="round" stroke-linejoin="round"/>'; }
  function shape(d, fill, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || 1.3) + '" stroke-linejoin="round"/>'; }
  function dot(c, r, fill, w) { return '<circle cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" r="' + r + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || 1.2) + '"/>'; }
  function sized(c, k, s) { return '<g transform="translate(' + P(c) + ') scale(' + k + ') translate(' + P([-c[0], -c[1]]) + ')">' + s + '</g>'; }
  // a person whose feet are at (u, v); w: the options of Person
  function who(x, F, u, v, w, k) { var c = Q(x, F, u, v); return sized(c, k || .9, D.Person(Object.assign({ x: c[0], y: c[1] - 40, hold: 'none' }, w))); }
  function look(o, d) { var r = Object.assign({}, d); ['shirt', 'skin', 'hair', 'bun', 'glasses', 'face', 'sad'].forEach(function (k) { if (o[k] != null) r[k] = o[k]; }); return r; }
  var WALL = { top: '#f6ead6', side: '#dcc7a4' }, STONE = { top: '#dcd9d3', side: '#b3aea5' }, GREY = { top: '#e6e9ef', side: '#b9c0ca' }, GREENM = { top: '#8fc07a', side: '#5d9150' }, REDM = { top: '#f0796d', side: '#b84a40' }, BROWN = { top: '#b07a45', side: '#8a5a34' }, GOLD = { top: '#ffd45e', side: '#d39a2b' }, STEEL = { top: '#b9c8da', side: '#7f93ab' }, BLUEM = { top: '#a9c9ea', side: '#5d8fc7' };
  // TickForm: a large paper form on a stand with a row of boxes to tick. In this course: the arguments of a call.
  // o: ticks (a list of 1 and 0, seven at most), names (true: each box has its own word), stamp (true: the check is done), bad, note (6 characters at most), highlight, enter, dim.
  // Floor at y + 56. Outline G.tickForm(x, y).
  var TickForm = made('tickform', 'tickForm', 56, 27, 10, 36, 16, function (o, x, F) {
    var t = o.ticks || [0, 0, 0, 0, 0, 0, 0], g = rect(-25, 3, 50, 46, '#fffdf7', 1.5), i;
    for (i = 0; i < t.length; i++) { var a = -21 + (i % 4) * 11, b = 9 + Math.floor(i / 4) * 17; g += rect(a, b, 8, 8, t[i] ? (o.bad ? '#f8c9c2' : '#cfeab8') : '#fff', 1, 1) + (t[i] ? line('M' + n(a + 1.6) + ',' + n(b + 4.2) + ' l2,2.4 l3.6,-5', 1.7, o.bad ? '#b84a40' : '#2f6b2a') : '') + (o.names ? line('M' + n(a) + ',' + n(b + 11.5) + ' h8', 2, '#5d8fc7') : ''); }
    if (o.note) g += txt(0, 47, o.note, 12.6, { max: 46, weight: 800 });
    if (o.stamp) g += '<circle cx="15" cy="33" r="8" fill="none" stroke="#b84a40" stroke-width="2.4"/>' + line('M11,33 l3,3.4 l5.4,-6.8', 2.2, '#b84a40');
    return bx(x, F, 0, 0, 0, 20, 9, 4, 'slab') + bx(x, F, 0, 0, 4, 27, 2.5, 52, WOOD, g);
  });
  // StampDesk: a person at a desk with a large stamp. In this course: the code that checks, through which each object must go.
  // o: down (the stamp is on the paper), paper (default true), the options of Person, highlight, enter, dim. Floor at y + 30. Outline G.stampDesk(x, y).
  var StampDesk = made('stampdesk', 'stampDesk', 30, 34, 17, 46, 42, function (o, x, F) {
    var s = who(x, F, 3, 25, look(o, { shirt: 'purple', face: 'left' })), c;
    s += bx(x, F, 0, 0, 0, 34, 15, 28, WOOD, rect(-28, 7, 56, 15, '#f6e2bd', 1.5));
    if (o.paper !== false) s += shape(poly([Q(x, F, -27, -9, 28.6), Q(x, F, -27, 9, 28.6), Q(x, F, 0, 9, 28.6), Q(x, F, 0, -9, 28.6)]), '#fffdf7', 1.1);
    c = Q(x, F, o.down ? -13 : 17, 0, o.down ? 29 : 28); s += bx(c[0], c[1], 0, 0, 0.1, 7, 5, 5, REDM, '', 1.2) + line('M' + P([c[0], c[1] - 6]) + ' v-9', 5.4) + line('M' + P([c[0], c[1] - 6]) + ' v-9', 3, '#c98a2e') + dot([c[0], c[1] - 18], 4.6, '#d99a5b');
    return s;
  });

  // Teapot: a teapot on a small table. In this course: the thing that a request is about.
  // o: crack (true), wrap (true: it is in paper), n (1 or 2 teapots), m (its colour), gone (true: an empty table), highlight, enter, dim. Floor at y + 24. Outline G.teapot(x, y).
  var Teapot = made('teapot', 'teapot', 24, 28, 18, 40, 30, function (o, x, F) {
    var s = '', m = o.m || '#a9c9ea', pot = function (c) { var r = line('M' + P([c[0] + 11, c[1] - 14]) + ' q12,-3 10,7 q-2,7 -11,5', 5) + line('M' + P([c[0] + 11, c[1] - 14]) + ' q12,-3 10,7 q-2,7 -11,5', 2.4, m) + shape('M' + P([c[0] - 11, c[1] - 5]) + ' q-9,-1 -12,-13 l5,-1 q3,7 9,7 Z', m, 1.3) + shape('M' + P([c[0] - 13, c[1] - 9]) + ' q0,-13 13,-13 q13,0 13,13 q0,11 -8,12 h-10 q-8,-1 -8,-12 Z', m, 1.5) + shape('M' + P([c[0] - 8, c[1] - 20]) + ' q8,-6 16,0 q-8,4 -16,0 Z', '#fffdf7', 1.2) + dot([c[0], c[1] - 25], 2.4, '#ffd45e', 1.1); if (o.crack) r += line('M' + P([c[0] - 3, c[1] - 19]) + ' l5,5 l-5,4 l4,5', 2, '#b84a40'); return r; };
    [[-23, 13], [-23, -13], [23, 13], [23, -13]].forEach(function (q) { s += bx(x, F, q[0], q[1], 0, 2.2, 2.2, 20, WOOD, '', 1.1); });
    s += bx(x, F, 0, 0, 20, 28, 17, 4, WOOD);
    if (o.gone) return s;
    if (o.n === 2) return s + sized(Q(x, F, 14, 4, 26), .8, pot(Q(x, F, 14, 4, 26))) + sized(Q(x, F, -14, -3, 26), .8, pot(Q(x, F, -14, -3, 26)));
    return s + pot(Q(x, F, 0, -2, 26)) + (o.wrap ? line('M' + P([x - 12, F - 37]) + ' l24,0', 2.2, '#f0796d') : '');
  });
  // PlanBoard: a board with five columns and one card. In this course: the states of an order, and the transition function.
  // o: at (1 to 5: the column of the card), bad (true: the card is red), card (6 characters at most: a name under the columns), highlight, enter, dim. Floor at y + 60. Outline G.planBoard(x, y).
  var PlanBoard = made('planboard', 'planBoard', 60, 36, 10, 44, 22, function (o, x, F) {
    var g = rect(-33, 4, 66, 46, '#fffdf7', 1.5), i, C = ['#cde0f5', '#fff3d6', '#f9c697', '#cfeab8', '#e7ddf5'];
    for (i = 0; i < 5; i++) g += rect(-31 + i * 12.6, 6, 11.6, 7, C[i], 1, 1) + (i ? line('M' + n(-32 + i * 12.6) + ',15 v' + (o.card ? 17 : 33), 1, INK, .35) : '');
    if (o.at) g += rect(-30.4 + (o.at - 1) * 12.6, 17, 10.4, 13, o.bad ? '#e5534b' : '#ffd45e', 1.2, 1.3) + line('M' + n(-28 + (o.at - 1) * 12.6) + ',22 h5.6', 1.6);
    if (o.card) g += txt(0, 46, o.card, 12.6, { max: 60, weight: 800 });
    return bx(x, F, -24, 0, 0, 5, 9, 4, 'slab') + bx(x, F, 24, 0, 0, 5, 9, 4, 'slab') + bx(x, F, 0, 0, 4, 36, 2.5, 56, WOOD, g);
  });

  // begin Kiln
  // Kiln: a brick oven for clay cups, with a round opening and ten places. In this course: a resource with a limit, such as a connection pool.
  // o: cups (0 to 10 cups in it), count (a text of 3 characters at most on its sign), hot (false: no fire), highlight, enter, dim.
  // Its front is along U. (x, y) is the top-face centre (56 x 36, 56 high); floor at y + 56. Outline G.kiln(x, y).
  function Kiln(o) {
    o = o || {}; var x = o.x, y = o.y, s = '', g = '', i, j, m = Math.max(0, Math.min(10, o.cups || 0)), a, b, c = Q(x, y, 14, -6), hot = o.hot !== false;
    if (o.highlight) s += ring(x, y + 56, 37, 27);
    s += prism(x, y, 28, 18, 56, { top: '#e9a183', side: '#c9694a' }, { sdy: 4, sw: 1.6 }) + prism(c[0], c[1] - 15, 7, 7, 15, { top: '#7a3f2c', side: '#b55a3d' }, { shadow: false, sw: 1.4 });
    for (i = 1; i < 7; i++) { g += 'M-28,' + i * 8 + ' H28 '; for (j = -21 + (i % 2) * 7; j < 28; j += 14) g += 'M' + j + ',' + (i - 1) * 8 + ' v8 '; }
    g = '<path d="' + g + '" stroke="#8d3f28" stroke-opacity=".55" stroke-width="1" fill="none"/>';
    g += '<path d="M-24,52 V31 Q-24,15 0,15 Q24,15 24,31 V52 Z" fill="#8d8d93" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/><path d="M-20.5,50 V32 Q-20.5,18.5 0,18.5 Q20.5,18.5 20.5,32 V50 Z" fill="' + (hot ? '#f59a3c' : '#4a3a34') + '" stroke="' + INK + '" stroke-width="1.2"/>';
    if (hot) g += '<path d="M-17,50 q2,-9 5,-3 q3,-10 6,-2 q3,-10 6,-1 q3,-10 6,-1 q3,-9 6,-1 q3,-5 5,8 Z" fill="#ffd45e" opacity=".85"/>';
    g += '<path d="M-20.5,35.5 H20.5" stroke="' + INK + '" stroke-width="1.4"/>';
    for (i = 0; i < m; i++) { a = -15 + (i % 5) * 7.5; b = i < 5 ? 49.4 : 35; g += '<path d="M' + (a - 2.9) + ',' + (b - 8) + ' h5.8 l-.7,8 h-4.4 Z" fill="#fff" stroke="' + INK + '" stroke-width="1" stroke-linejoin="round"/>'; }
    if (o.count) g += '<rect x="-12" y="1.5" width="24" height="12.5" rx="2" fill="#26222b" stroke="' + INK + '" stroke-width="1.1"/>' + txt(0, 12.4, o.count, 12.5, { weight: 700, max: 21 }).replace(INK, '#ffd45e');
    s += '<g transform="' + onLeft(x, y, 18) + '">' + g + '</g>';
    return wrapG('ido-kiln', s, o);
  }
  G.kiln = function (x, y) { return { x: x, y: y, a: 46, t: 56, hu: 28, hv: 18 }; };
  // end Kiln
  // ---- copies from the store iso-objects: end ----

  // ---- the concept scene: the floor of the lesson stage, driven by the state of a beat ----
  var Pill = D.Pill, K = D.Packet;
  var O = {
    board: G.planBoard(0, -182), kiln: G.kiln(-168, -140), form: G.tickForm(168, -140), mia: G.person(0, -84),
    pot: G.teapot(-126, -7), sam: G.stampDesk(126, -7), buyer: G.person(0, 70), gate: G.gate(-224, 63), book: G.ledger(252, 84)
  };
  var SLOT = { tl1: [-318, -200], tl2: [-318, -166], tl3: [-318, -132], tr1: [318, -200], tr2: [318, -166], tr3: [318, -132] };
  var SAY_AT = { buyer: [236, 40] };
  var NAMES = {
    story: { board: 'Plan', kiln: 'Kiln', form: 'Order form', mia: 'Mia, the potter', pot: 'Teapot', sam: 'Sam, the inspector',
      buyer: 'Hotel buyer', gate: 'Owner signs', book: '40 labeled pots' },
    code: { board: 'Plan: the graph', kiln: 'Kiln: the harness', form: 'Order form: the contract', mia: 'Mia: the model',
      pot: 'Teapot: one answer', sam: 'Sam: the check', buyer: 'Buyer: the user', gate: 'Owner: a gate', book: '40 labeled answers' }
  };
  var POT = { story: { blue: 'Blue pot: good', crack: 'White pot: a crack' }, code: { blue: 'Good answer, odd format', crack: 'Bad answer, right fields' } };
  window.CONCEPT_VIEWBOX = [-440, -256, 880, 436];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var on = {}, hi = {}, hot = {}, was = {};
    (st.show || []).forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    ((prev ? prev.show : st.show) || []).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return !!prev && !was[k]; };
    var mode = v('names') || 'story', pot = v('pot') || 'white', board = v('board') || 'one', form = v('form') || 'ticked';
    var blocked = form === 'blocked', back = !!v('back');
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    // straight links where a routed link would bend under Mia or through the buyer (as on the lesson stage)
    var line2 = function (id, a, b) { L[id] = { svg: D.Link({ from: a, to: b, heads: 'end', variant: hot[id] ? 'solid' : 'dashed' }) + '<path id="' + id + '" d="M' + a + ' L' + b + '" fill="none" stroke="none"/>' }; };
    link('fm', O.form, O.mia); link('km', O.kiln, O.mia); link('sb', O.sam, O.buyer);
    line2('mp', [-14, -37], [-72, -8]); line2('ps', [-74, 12], [68, 12]);
    if (back) line2('sm', [72, -8], [16, -36]);
    if (on.gate) link('gb', O.gate, O.buyer);
    if (on.book) link('bs', O.book, O.sam);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      PlanBoard({ x: O.board.x, y: O.board.y, at: board === 'five' ? 5 : 1, bad: board === 'five', card: board === 'five' ? '5 at once' : 'one pot', highlight: hi.board }) +
      Kiln({ x: O.kiln.x, y: O.kiln.y, cups: 3, count: '3', highlight: hi.kiln }) +
      TickForm({ x: O.form.x, y: O.form.y, ticks: form === 'blank' ? [0, 0, 0, 0, 0, 0] : [1, 1, 1, 1, 1, 1], names: true, stamp: form === 'ticked', bad: blocked, note: blocked ? 'no glaze' : '', highlight: hi.form }) +
      D.Person({ x: O.mia.x, y: O.mia.y, role: 'person', shirt: 'green', face: 'right', highlight: hi.mia, dim: blocked }) +
      Teapot({ x: O.pot.x, y: O.pot.y, m: pot === 'blue' ? '#a9c9ea' : '#fffdf7', crack: pot === 'crack', gone: pot === 'gone' || blocked, highlight: hi.pot }) +
      StampDesk({ x: O.sam.x, y: O.sam.y, down: !v('stampUp'), highlight: hi.sam }) +
      (on.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate, enter: enter('gate') }) : '') +
      (on.book ? D.Ledger({ x: O.book.x, y: O.book.y, rows: 6, highlight: hi.book, enter: enter('book') }) : '') +
      D.Person({ x: O.buyer.x, y: O.buyer.y, role: 'customer', face: 'left', hold: 'none', highlight: hi.buyer });
    var N = Object.assign({}, NAMES[mode]);
    if (POT[mode][pot]) N.pot = POT[mode][pot];
    if (!on.gate) delete N.gate;
    if (!on.book) delete N.book;
    var TONE = { pot: pot === 'blue' || pot === 'crack' ? 'danger' : null, form: blocked ? 'danger' : null };
    var over = Object.keys(N).map(function (k) {
      return Pill({ x: k === 'sam' ? O.sam.x - 22 : O[k].x, y: k === 'buyer' ? O.buyer.y + 58 : k === 'board' ? O.board.y - 44 : G.under(O[k]), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') });
    }).join('');
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]] || SAY_AT.buyer;
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 200, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1200, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric pottery workshop. Mia the potter stands in the middle, in front of a plan on the wall. A kiln stands back left and an order form back right. A teapot on a small table is front left, and Sam at his stamp desk is front right. A hotel buyer waits at the front. In some steps a gate for the owner stands on the left and a book of labeled pots on the right.' };
  };
})();
