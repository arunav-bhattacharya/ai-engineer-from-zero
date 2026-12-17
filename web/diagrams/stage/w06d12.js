/* w06d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d12 · Graph search and graph memory in Postgres: the lesson stage. One story in six steps, one step for each part.
   1. The place: your help desk. A customer must know if a payment goes out today.
   2. The people: Nora, who finds the answers, and Leo, the customer.
   3. The stake: one bank is closed, and the water bill of Leo must be paid.
   4. The search: Nora takes the five cards nearest to the question.
   5. The first fix that fails: a better search in the box. The second card does not name the water company.
   6. The turn: a board with a pin for each name and a string for each fact. The box finds the start, the strings do the rest.
   7. The return: Leo at the desk again, and then the question with two facts in the app of the learner.

   The floor (x = 14i, y = 7j, i + j even) is a mirror image about x = 0. The board is flat, in the middle, and it is
   first the table where Nora puts the cards. The box and Nora are on the left, Leo and the helper on the right. On the
   board, four pins make a diamond: Metro Water (left), RiverPay (back), Harbor Bank (right), TrustWire (front).
   CardCabinet is a copy from the shared store of objects (iso-objects, things-jvm.js). The board, its pins, its strings
   and its flat cards are new.
   Each step is a run of beats (content/w06d12.tour.json): scene(step, beat) draws the moment a beat is spoken. */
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
  var NS = ' vector-effect="non-scaling-stroke"';
  var PAPER = { top: '#fdfaf5', side: '#e7ddd0' }, WOOD = { top: '#ecd2a6', side: '#d6ab72' }, DARK = { top: '#3d3947', side: '#2b2833' };
  // face transforms: local (a along U, z down) on the left face, (b along V, z down) on the right face, (a, b) on the top
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  var onRight = function (x, y, hu) { return 'matrix(1 -.5 0 1 ' + n(x + hu) + ' ' + n(y + hu / 2) + ')'; };
  var txt = function (x, y, t, fs, o) {
    o = o || {}; var w = (D.measure ? D.measure(String(t)) : String(t).length * 6.3) * fs / 10.5, f = o.max && w > o.max ? fs * o.max / w : fs;
    return '<text x="' + n(x) + '" y="' + n(y) + '" font-size="' + n(f) + '" font-weight="' + (o.weight || 700) + '" text-anchor="middle" fill="' + (o.fill || INK) + '">' + String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>';
  };
  // the green floor mark of an active thing, the same as in library.js (the page gives it the accent)
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  function CardCabinet(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 44, hv = 15, h = 58, s = '', out = {};
    (o.open || []).forEach(function (q) { out[q[0]] = q[1] == null ? '' : q[1]; });
    if (o.highlight) s += ring(x, y + h, hu + 9, hv + 12);
    s += prism(x, y, hu, hv, h, 'green', { sdy: 5, sw: 1.5 });
    var g = '', i, cx, ry;
    for (i = 0; i < 6; i++) { cx = -28 + (i % 3) * 28; ry = 4 + Math.floor(i / 3) * 26; g += '<rect x="' + n(cx - 12.4) + '" y="' + ry + '" width="24.8" height="23" rx="1.4" fill="' + (i in out ? '#3d3947' : PAPER.top) + '" stroke="' + INK + '" stroke-width="1.1"' + NS + '/>'; if (!(i in out)) g += '<rect x="' + n(cx - 7) + '" y="' + (ry + 4) + '" width="14" height="6" rx=".8" fill="#fff" stroke="' + INK + '" stroke-width=".8"' + NS + '/><path d="M' + n(cx - 5) + ',' + (ry + 16) + ' h10" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"' + NS + '/>'; }
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    for (i = 0; i < 6; i++) if (i in out) {
      cx = -28 + (i % 3) * 28; ry = 4 + Math.floor(i / 3) * 26;
      var c = Q(x, y + ry + 7, cx, -hv - 9);
      s += prism(c[0], c[1], 12, 9, 16, { top: '#3d3947', side: PAPER.side }, { shadow: false, sw: 1.3 });
      var k = [c[0], c[1] - 13];
      s += '<g transform="matrix(1 .5 0 1 ' + n(k[0]) + ' ' + n(k[1]) + ')"><rect x="-15" y="-7" width="30" height="20" rx="1.4" fill="#fff" stroke="' + INK + '" stroke-width="1.2"' + NS + '/>' + (out[i] !== '' ? txt(0, 7.6, out[i], 13, { weight: 800, max: 26 }) : '<path d="M-10,0 H10 M-10,5 H6" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.2"' + NS + '/>') + '</g>';
      s += '<g transform="' + onLeft(c[0], c[1], 9) + '"><path d="M-5,11 h10" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"' + NS + '/></g>';
    }
    return wrapG('ido-cardcabinet', s, o);
  }
  G.cardCabinet = function (x, y) { return { x: x, y: y, a: 60, t: 58, hu: 44, hv: 15 }; };
  // ---- copies from the store iso-objects: end ----

  var Pill = D.Pill, K = D.Packet;
  var CY = 14, PIN = 22;   // the middle of the board, and the height of a pin
  // The board: a flat slab with a frame. It is on the floor layer, so the names can lie on it.
  function Board() {
    var f = poly([Q(0, CY, -104, -104), Q(0, CY, -104, 104), Q(0, CY, 104, 104), Q(0, CY, 104, -104)]);
    return prism(0, CY, 112, 112, 9, WOOD, { sdy: 5, sw: 1.6 }) + '<path d="' + f + '" fill="#f7ead2" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.1"/>';
  }
  // A pin: kind 'payee' | 'network' | 'bank' | 'code' | 'person' | 'hub' | 'bad'
  var HEAD = { payee: '#f3b47f', network: '#a9c5e8', bank: '#cbbae6', code: '#a9c5e8', person: '#fdfaf5', hub: '#efb041', bad: '#e5534b' };
  function Pin(o) {
    var r = o.kind === 'person' ? 5.5 : o.kind === 'hub' ? 10 : 8, h = o.kind === 'person' ? 12 : PIN, x = o.x, y = o.y, s = '';
    if (o.highlight) s += ring(x, y, 15, 15);
    s += '<ellipse cx="' + n(x + 3) + '" cy="' + n(y + 1.5) + '" rx="7" ry="3" fill="#6b5236" opacity=".28"/><path d="M' + P([x, y]) + ' V' + n(y - h) + '" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="' + n(x) + '" cy="' + n(y - h) + '" r="' + r + '" fill="' + HEAD[o.kind] + '" stroke="' + INK + '" stroke-width="1.5"/><ellipse cx="' + n(x - r * .3) + '" cy="' + n(y - h - r * .35) + '" rx="' + n(r * .3) + '" ry="' + n(r * .22) + '" fill="#fff" opacity=".75"/>';
    return wrapG('ido-pin', s, o);
  }
  var top = function (p) { return [p.x, p.y - (p.kind === 'person' ? 12 : PIN)]; };
  // A string between two pins. tone: 'on' (the walk), 'old' (ended), 'bad', 'guess', or none. With an id, a packet can follow it.
  function Str(a, b, tone, id) {
    var A = top(a), B = top(b), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 5], d = 'M' + P(A) + ' Q' + P(m) + ' ' + P(B);
    var st = { on: ['#c2571a', 3.2, ''], old: ['#8d8377', 2.2, '5 5'], bad: ['#c0392b', 2.4, '3 5'], guess: ['#5d5466', 2.2, '2 5'], soft: ['#8d8377', 1, ''] }[tone] || ['#7a4a2a', 2, ''];
    return '<path d="' + d + '" fill="none" stroke="' + st[0] + '" stroke-width="' + st[1] + '" stroke-linecap="round"' + (st[2] ? ' stroke-dasharray="' + st[2] + '"' : '') + '/>' + (id ? '<path id="' + id + '" d="' + d + '" fill="none" stroke="none"/>' : '');
  }
  // A flat card on the table: two lines of text, or three grey lines. tone: 'good' | 'lost' | none
  function FlatCard(o) {
    var x = o.x, y = o.y, hu = 44, hv = 23, lost = o.tone === 'lost', f = lost ? '#fbe4e0' : o.tone === 'good' ? '#dff0de' : '#fff', g;
    var s = '<path d="' + poly([Q(x, y, -hu, -hv), Q(x, y, -hu, hv), Q(x, y, hu, hv), Q(x, y, hu, -hv)]) + '" fill="' + f + '" stroke="' + (lost ? '#c0392b' : INK) + '" stroke-width="1.5"' + (lost ? ' stroke-dasharray="5 4"' : '') + ' stroke-linejoin="round"/>';
    g = o.lines ? txt(0, -3, o.lines[0], 12.5, { weight: 700, max: 80 }) + txt(0, 13, o.lines[1], 12.5, { weight: 700, max: 80 })
      : '<path d="M-32,-9 H30 M-32,1 H32 M-32,11 H8" stroke="' + INK + '" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>';
    return '<g class="' + (o.enter ? 'ido-enter' : '') + '">' + s + '<g transform="matrix(1 .5 -1 .5 ' + n(x) + ' ' + n(y) + ')">' + g + '</g></g>';
  }
  var O = { box: G.cardCabinet(-308, 42), nora: G.person(-196, 98), leo: G.person(196, 98), helper: G.person(308, 42) };
  // the four places on the board
  var W = { x: -112, y: 28 }, N0 = { x: 0, y: -28 }, E = { x: 112, y: 28 }, F0 = { x: 0, y: 84 };
  var pinAt = function (p, kind) { return { x: p.x, y: p.y, kind: kind }; };
  var ROW = [[-300, -204], [-300, -172], [-300, -140], [300, -204], [300, -172], [300, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'The second card does not name the water company', short: 'A board', sec: 0 },
    { t: 'Two pins and one string hold one fact', short: 'No name', sec: 1 },
    { t: 'The box finds the pin, and the strings give the rest', short: 'A hub', sec: 2 },
    { t: 'One shared phone ties everybody together', short: 'A change', sec: 3 },
    { t: 'The old string gets an end date, and it stays', short: 'Your code', sec: 4 },
    { t: 'A board of your code shows who a change hits', short: '', sec: 5 }
  ];
  var NB = [5, 5, 5, 5, 5, 5];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + Pill({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  // the six places for flat cards: two columns along V
  var CARDS = [-56, 56].reduce(function (a, u) { return a.concat([-62, 0, 62].map(function (v) { return { x: u + v, y: CY + (u - v) / 2 }; })); }, []);
  // twelve people on the edge of the board, in order around it; the first one is the left corner
  var RINGP = [[-84, -84], [-84, -28], [-84, 28], [-84, 84], [-28, 84], [28, 84], [84, 84], [84, 28], [84, -28], [84, -84], [28, -84], [-28, -84]].map(function (q) { return { x: q[0] + q[1], y: CY + (q[0] - q[1]) / 2, kind: 'person' }; });

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}; [
      [['leo'], ['nora'], ['box'], ['nora'], ['box']],
      [['nora'], ['leo'], ['helper'], ['nora'], ['nora']],
      [['leo'], ['nora'], ['box'], ['nora'], ['nora']],
      [['nora'], ['nora'], [], ['nora'], []],
      [['box'], ['box'], ['leo'], ['nora'], ['nora']],
      [['helper'], ['helper'], ['nora'], ['helper'], ['leo']]
    ][s][b].forEach(function (k) { hi[k] = true; });
    var floor = Board(), strings = '', pins = [], over = '', pk = '', anims = [], links = '', paths = '';
    var boxHot = (s === 0 && b > 0) || (s === 2 && (b === 1 || b === 2)) || (s === 4 && b < 2);
    links += D.Connect(O.box, O.nora, { id: 'bn', variant: boxHot ? 'solid' : 'dashed' }).svg;
    var label = function (p, text, tone, up) { over += Pill({ x: p.x, y: up ? p.y - PIN - 24 : p.y + 19, text: text, tone: tone || 'plain' }); };
    var tag = function (x, y, text, tone, k) { over += '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + Pill({ x: x, y: y, text: text, tone: tone || 'plain' }) + '</g>'; };
    var go = function (id, kind, delay, duration, o) { var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ delay: delay, duration: duration }, o || {})]); };
    var say = function (k, i, text, tone) { if (at(k)) over += note(b, k, ROW[i], text, tone); };
    var pin = function (p, kind, o) { var q = Object.assign(pinAt(p, kind), o || {}); pins.push(q); return q; };
    var drawer = [];
    if (s === 0) {
      if (at(2) && b < 4) { [1, 0, 2, 3, 5].forEach(function (i, j) { floor += FlatCard({ x: CARDS[i].x, y: CARDS[i].y, lines: j === 0 ? ['Metro Water', 'RiverPay'] : null, tone: j === 0 ? 'good' : '', enter: now(2) }); }); }
      if (now(3)) floor += FlatCard({ x: CARDS[4].x, y: CARDS[4].y, lines: ['RiverPay', 'Harbor Bank'], tone: 'lost', enter: true });
      if (now(4)) { [1, 4].forEach(function (i) { floor += FlatCard({ x: CARDS[i].x, y: CARDS[i].y, lines: i === 1 ? ['Metro Water', 'RiverPay'] : ['RiverPay', 'Harbor Bank'], tone: i === 1 ? 'good' : 'lost' }); }); }
      drawer = at(2) ? [[0, '1']] : at(1) ? [[0, '']] : []; if (at(4)) drawer = [[0, '1'], [5, '2']];
      say(0, 3, 'Which bank, for Metro Water?', 'violet'); say(1, 0, 'The box: 106 cards', 'violet');
      say(2, 1, 'The five nearest cards', 'mint'); say(3, 4, 'The second card is not found', 'danger'); say(4, 5, 'Both cards: 10 of 24', 'danger');
      if (now(2)) go('bn', 'msg', 300, 1000);
    }
    if (s === 1 || s === 2 || s === 4) {
      var m = pin(W, 'payee', { highlight: (s === 2 && now(2)) || (s === 4 && now(0)) }), r = pin(N0, 'network', { highlight: s === 2 && now(3) }), h = pin(E, 'bank', { highlight: (s === 1 && now(1)) || (s === 2 && now(3)) });
      var walk = (s === 1 && now(1)) || (s === 2 && at(3)), old = s === 4 && at(3), oct = s === 4 && now(2);
      strings += Str(m, r, walk || oct ? 'on' : old ? 'old' : '', 'mr') + Str(r, h, walk ? 'on' : '', 'rh');
      label(W, 'Metro Water', m.highlight ? 'mint' : 'plain'); label(N0, 'RiverPay', r.highlight ? 'mint' : 'plain', true); label(E, 'Harbor Bank', h.highlight ? 'mint' : 'plain');
    }
    if (s === 1) {
      if (at(4)) { tag(-92, -30, 'card 1', 'sand', 4); tag(92, -30, 'card 2', 'sand', 4); }
      if (at(2)) {
        var pw = pin(F0, at(3) ? 'payee' : 'bad', { enter: now(2) });
        var net = pin({ x: 56, y: 56 }, 'network', { enter: now(2) });
        label(net, 'TrustWire', 'plain', true);
        if (at(3)) strings += Str(pw, net, '');
        else strings += Str(pw, { x: 30, y: 69, kind: 'payee' }, 'bad');
        label(F0, at(3) ? 'Pioneer Water' : 'Payments to Pioneer Water', at(3) ? 'mint' : 'danger');
      }
      say(0, 0, 'A pin for each name', 'mint'); say(1, 1, 'A string for each fact', 'mint');
      say(2, 3, 'A wrong name: the line breaks', 'danger'); say(3, 4, 'Known names only: 32 of 32', 'mint'); say(4, 5, 'Each string keeps its card', 'mint');
      if (now(1)) { go('mr', 'msg', 500, 900); go('rh', 'msg', 1500, 900); }
    }
    if (s === 2) {
      drawer = at(2) ? [[0, '1']] : [];
      say(0, 3, 'The water company of Northfield?', 'violet'); say(1, 4, 'Board alone 0, box alone 0', 'danger');
      say(2, 0, '1. The box finds the start', 'mint'); say(3, 1, '2. Follow two strings', 'mint'); say(4, 5, 'Both: 22 of 24', 'mint');
      paths += '<path id="nm" d="M-176,96 L' + P(top(W)) + '" fill="none" stroke="none"/>';
      if (now(2)) { go('bn', 'msg', 300, 900); go('nm', 'msg', 1600, 900); }
      if (now(3)) { go('mr', 'msg', 900, 1000); go('rh', 'msg', 2100, 1000); }
    }
    if (s === 3) {
      RINGP.forEach(function (p, i) { pins.push(Object.assign({}, p, { highlight: i === 0 && b < 2 })); });
      RINGP.forEach(function (p, i) { strings += Str(p, RINGP[(i + 1) % 12], now(1) && (i < 3 || i > 8) ? 'on' : at(2) ? 'soft' : ''); });
      [[0, 5], [2, 9], [3, 7], [1, 8], [4, 10], [6, 11]].forEach(function (e) { strings += Str(RINGP[e[0]], RINGP[e[1]], at(2) ? 'soft' : now(1) && e[0] === 0 ? 'on' : ''); });
      if (at(2)) {
        var hub = pin({ x: 0, y: CY }, 'hub', { highlight: true, enter: now(2) });
        RINGP.forEach(function (p, i) { var cut = at(3) && (i === 4 || i === 8); strings += Str(hub, p, cut ? 'old' : 'on', 'h' + i); });
        label({ x: 0, y: CY + 4 }, now(4) ? 'A hub' : 'Shared phone', 'mint');
      }
      say(0, 0, '2,000 people, 3 strings each', 'violet'); say(1, 1, '3 strings in a row: 35 paths', 'mint');
      say(2, 3, 'One shared phone: 14,030 paths', 'danger'); say(3, 4, 'At most 10 strings: 117 paths', 'mint'); say(3, 5, 'Some strings are not read', 'sand');
      if (now(2)) [0, 3, 6, 9].forEach(function (i) { go('h' + i, 'poison', 900, 1200); });
      if (now(3)) [1, 11, 5, 7].forEach(function (i) { go('h' + i, 'msg', 700, 1200); });
    }
    if (s === 4) {
      var tw = pin(F0, 'network', { enter: now(0), highlight: now(3) });
      drawer = [[0, 'old'], [2, 'new']];
      if (at(3)) { strings += Str(m, tw, 'on', 'mt'); tag(-98, -32, 'until 15 Nov', 'sand', 3); tag(-98, 78, 'from 15 Nov', 'mint', 3); }
      label(F0, 'TrustWire', tw.highlight ? 'mint' : 'plain');
      say(0, 0, 'Two cards disagree', 'danger'); say(1, 1, 'The old card comes first', 'danger');
      say(2, 3, 'October went through RiverPay', 'violet'); say(3, 4, 'An end date, and a new string', 'mint'); say(4, 5, 'Close one row, add one row', 'mint');
      if (now(1)) go('bn', 'poison', 500, 1000);
      if (now(2)) go('mr', 'msg', 1800, 1100);
      if (now(3)) go('mt', 'msg', 1500, 1100);
    }
    if (s === 5) {
      var c = pin(W, 'code', { highlight: now(0) }), c1 = pin(N0, 'code'), c2 = pin(E, 'code'), c3 = pin(F0, 'code');
      if (at(1)) strings += Str(c, c1, at(2) ? 'on' : '', 'c1') + Str(c1, c2, at(2) ? 'on' : '', 'c2') + Str(c2, c3, at(3) ? 'guess' : at(2) ? 'on' : '', 'c3');
      label(W, 'chat()', 'mint'); label(N0, at(2) ? '83 callers' : 'Function', 'plain', true); label(E, at(2) ? '58 callers' : 'Function'); label(F0, at(2) ? '40 callers' : 'Function');
      if (at(3)) tag(98, 78, 'a guess', 'danger', 3);
      say(0, 3, 'What breaks if I change it?', 'violet'); say(1, 0, 'A parser, and no model', 'mint');
      say(2, 1, 'Text search: only the first 83', 'danger'); say(3, 4, 'Check each guess in the file', 'sand'); say(4, 5, 'The water bill is paid', 'mint');
      if (now(2)) { go('c1', 'msg', 500, 900); go('c2', 'msg', 2300, 900); go('c3', 'msg', 3600, 900); }
    }
    pins.sort(function (p, q) { return p.y - q.y; });
    var bot = s === 1 && at(2), sam = s === 5;
    var ents = CardCabinet({ x: O.box.x, y: O.box.y, open: drawer, highlight: hi.box }) +
      pins.map(Pin).join('') +
      (bot ? D.Person({ x: O.helper.x, y: O.helper.y, role: 'bot', face: 'left', highlight: hi.helper, enter: now(2) }) : '') +
      (sam ? D.Person({ x: O.helper.x, y: O.helper.y, role: 'engineer', shirt: 'green', face: 'left', highlight: hi.helper, enter: now(0) }) : '') +
      D.Person({ x: O.nora.x, y: O.nora.y, role: 'agent', shirt: 'purple', headset: false, bun: true, face: 'right', highlight: hi.nora }) +
      (s === 3 || (s === 5 && b < 4) ? '' : D.Person({ x: O.leo.x, y: O.leo.y, role: 'customer', face: 'left', highlight: hi.leo, enter: s === 5 }));
    over += Pill({ x: O.box.x, y: G.under(O.box), text: 'Card box', tone: hi.box ? 'mint' : 'plain' }) + Pill({ x: O.nora.x, y: G.under(O.nora), text: 'Nora', tone: hi.nora ? 'mint' : 'plain' });
    if (!(s === 3 || (s === 5 && b < 4))) over += Pill({ x: O.leo.x, y: G.under(O.leo), text: 'Leo', tone: hi.leo ? 'mint' : 'plain' });
    if (bot || sam) over += Pill({ x: O.helper.x, y: G.under(O.helper), text: bot ? 'Small model' : 'Sam', tone: hi.helper ? 'mint' : 'plain' });
    return { floor: floor, links: links + strings + paths, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric help desk. Nora stands between a box of cards on the left and a large flat board in the middle. The board has a pin for each name and a string for each fact. Leo, the customer, waits on the right. Later a small model, a shared phone and a programmer come in.' };
  }

  function scene(s, b) { if (b == null || b >= NB[s]) b = NB[s] - 1; return iso(s, b); }
  // the same three questions in each step; the third one is the risk
  function chips(s) {
    return [
      ['Where does Nora look?', ['In the box', 'On the board', 'In both', 'On a test board', 'On the board', 'On a code board'][s], 'good'],
      ['What does Nora find?', ['One card of two', 'The bank', '22 of 24', '117 paths', 'Both answers', 'Who to check'][s], ['bad', 'good', 'good', 'warn', 'good', 'good'][s]],
      ['What can go wrong?', ['Card 2 stays hidden', 'A wrong name', 'No start', 'A hub', 'The old card wins', 'A guessed string'][s], 'bad']];
  }
  window.LESSON_STAGE = {
    id: 'w06d12', title: 'Graph search and graph memory in Postgres', level: 'Intermediate',
    legend: [['the search', '#efb041', 1], ['wrong or too much', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d12"] = { stage: window.LESSON_STAGE, tour: {"voices": [], "steps": [{"dur": 35.227, "beats": [{"t": 0.5, "d": 5.385, "text": "One bank is closed today, and Leo must pay the bill of Metro Water."}, {"t": 6.135, "d": 6.538, "text": "Leo asks your help desk which bank settles that payment. Nora has a box of 106 cards."}, {"t": 12.923, "d": 6.154, "text": "Nora takes the five cards nearest to the question. One says that Metro Water uses RiverPay."}, {"t": 19.327, "d": 6.538, "text": "Another card names the bank of RiverPay, but not Metro Water. Nora does not find that card."}, {"t": 26.115, "d": 8.462, "text": "In your code, the box is vector search. It found both cards for 10 of 24 questions. So Nora gets a board."}], "silent": true, "rule": ["insight", "Key idea", "Vector search finds texts near the question. The second fact is not near."]}, {"dur": 36.381, "beats": [{"t": 0.5, "d": 6.538, "text": "Nora puts a pin on the board for each name, and ties a string for each fact."}, {"t": 7.288, "d": 5.769, "text": "Metro Water, RiverPay and Harbor Bank are now on one line. Leo has the answer."}, {"t": 13.308, "d": 7.692, "text": "A small model helps. It makes a pin with the name \"Payments to Pioneer Water\", and the line breaks there."}, {"t": 21.25, "d": 6.154, "text": "So Nora compares each name with the known names. After that, all 32 strings were right."}, {"t": 27.654, "d": 8.077, "text": "In your code, these are two tables, and each string keeps its card number. What if a question has no name?"}], "silent": true, "rule": ["next", "Rule", "No link without a source."]}, {"dur": 34.842, "beats": [{"t": 0.5, "d": 6.154, "text": "Leo has one more question, about the water company of Northfield. No pin has that name."}, {"t": 6.904, "d": 6.154, "text": "The board alone has no start. The box alone finds the company, but not the bank."}, {"t": 13.308, "d": 7.692, "text": "So Nora uses both. First the box gives the card that sounds right. That card names the pin, Metro Water."}, {"t": 21.25, "d": 6.154, "text": "From the pin, Nora follows two strings: one to the network, and one to the bank."}, {"t": 27.654, "d": 6.538, "text": "Together, they completed 22 of 24 such questions. Each one alone completed none. So the board grows."}], "silent": true, "rule": ["tip", "Analogy", "A card from the box, and then the strings on the board."]}, {"dur": 33.304, "beats": [{"t": 0.5, "d": 5.769, "text": "Nora makes a test board with 2,000 people. Each person has strings to three others."}, {"t": 6.519, "d": 5.385, "text": "From one person, Nora follows three strings in a row, and finds 35 paths."}, {"t": 12.154, "d": 6.154, "text": "Then one shared phone gets a string to everybody. The same walk now has 14,030 paths."}, {"t": 18.558, "d": 7.692, "text": "So Nora follows at most ten strings at each pin, and 117 paths stay. Nora can now miss a string."}, {"t": 26.5, "d": 6.154, "text": "In your code, this pin is a hub. Then one fact on the real board changes."}], "silent": true, "rule": ["warn", "The trap", "A result with everybody in it says nothing."]}, {"dur": 35.227, "beats": [{"t": 0.5, "d": 5.0, "text": "In November, Metro Water moves from RiverPay to TrustWire. Two cards now disagree."}, {"t": 5.75, "d": 6.538, "text": "Nora asks the box, and the old card comes first. The box does not know the day."}, {"t": 12.538, "d": 7.692, "text": "Nora wants to cut the old string. But Leo asks about a payment from October, and that one used RiverPay."}, {"t": 20.481, "d": 6.538, "text": "So the old string stays, with an end date. The new string starts on the same day."}, {"t": 27.269, "d": 7.308, "text": "In your code, you close one row and add one row. Who else can use a board like this?"}], "silent": true, "rule": ["next", "Rule", "Close the old fact. Do not delete it."]}, {"dur": 35.996, "beats": [{"t": 0.5, "d": 5.769, "text": "Sam writes code, and wants to change one function, chat(). Sam asks Nora what breaks."}, {"t": 6.519, "d": 6.538, "text": "A parser reads the files and ties a string for each call. This work needs no model."}, {"t": 13.308, "d": 6.923, "text": "A text search shows 83 direct callers. The board shows 58 more behind them, and then 40 more."}, {"t": 20.481, "d": 6.538, "text": "Some strings are guesses, so each string has a tag. Sam checks a guess in the file."}, {"t": 27.269, "d": 8.077, "text": "Leo is back at the desk, and the water bill is paid. In your own app, which question needs two cards?"}], "silent": true, "rule": ["insight", "Key idea", "One guessed link makes the full path a guess."]}]} };
  window.LESSON_STAGE = keep;
})();
