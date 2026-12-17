/* w06d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d11 · Ingest documents with a queue: the lesson stage. One story in six steps, one step for each part of the page.
   1. The place: the mail room of your help office. You want each new page on the shelf, for the customer who asks.
   2. The people: Ines and Omar, two clerks. A writer brings the pages, and a customer reads the cards.
   3. The stake: the customer asks for the late fee, and the shelf has no card, or the same card two times.
   4. The search: you follow one ticket, from the rail to the shelf.
   5. The first fix that fails: a rail of tickets. Both clerks take the same ticket, and a lost clerk fills the shelf twice.
   6. The turn: a lock on the ticket, a clock, and a fixed place for each card. So a second run changes nothing.
   7. The return: the same customer at the shelf, and then the worker in the code of the learner.

   The floor (x = 14i, y = 7j, i + j even) is a mirror image about x = 0. The rail is on the left and the shelf on the
   right. Ines is above the centre line and Omar below it, so each clerk is between the rail and the shelf. The machine
   that makes the numbers is in the middle. The front door and the customer are the lower pair, your desk and the row of
   pages of Kafka are the upper pair.
   FrontDoor, Rail and MailDesk are copies from the shared store of objects (iso-objects, things-jvm.js). CardRack and
   PageRow are new.
   Each step is a run of beats (content/w06d11.tour.json): scene(step, beat) draws the moment a beat is spoken. */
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
  function FrontDoor(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 22, hv = 3, h = 66, s = '';
    if (o.highlight) s += ring(x, y + h, hu + 9, 20);
    s += prism(x, y, hu, hv, h, { top: '#e8d4b4', side: '#d0b083' }, { sdy: 4, sw: 1.5 });
    var g = '<rect x="-16" y="7" width="32" height="' + (h - 7) + '" fill="' + (o.open ? '#ffe9b8' : '#4f8f6b') + '" stroke="' + INK + '" stroke-width="1.3"' + NS + '/>';
    if (!o.open) g += '<rect x="-11" y="12" width="22" height="16" rx="1" fill="#cfe6f1" stroke="' + INK + '" stroke-width="1.1"' + NS + '/><path d="M0,12 V28" stroke="' + INK + '" stroke-width="1"' + NS + '/><rect x="-11" y="35" width="22" height="18" rx="1" fill="none" stroke="' + INK + '" stroke-opacity=".55" stroke-width="1.1"' + NS + '/><circle cx="12" cy="36" r="2.2" fill="#efb041" stroke="' + INK + '" stroke-width="1"' + NS + '/>';
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    if (o.open) { var a = Q(x, y + 7, -16, -hv), b = Q(x, y + 7, -16, -hv - 24); s += '<path d="' + poly([a, b, [b[0], b[1] + h - 7], [a[0], a[1] + h - 7]]) + '" fill="#4f8f6b" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/><circle cx="' + n(b[0] + 5) + '" cy="' + n(b[1] + 26) + '" r="2.2" fill="#efb041" stroke="' + INK + '" stroke-width="1"/>'; }
    var m = Q(x, y + h, 0, -14); s += '<path d="' + poly([Q(m[0], m[1], -15, -7), Q(m[0], m[1], -15, 7), Q(m[0], m[1], 15, 7), Q(m[0], m[1], 15, -7)]) + '" fill="#b98a6a" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>';
    if (o.parcel) { var q = Q(x, y + h, 2, -14, 13); s += prism(q[0], q[1], 9, 8, 13, { top: '#f3d3a4', side: '#dcae72' }, { shadow: false, sw: 1.3 }) + '<path d="M' + P(Q(q[0], q[1], 0, -8)) + ' L' + P(Q(q[0], q[1], 0, 8)) + '" stroke="#e5534b" stroke-width="2.4"/>'; }
    return wrapG('ido-frontdoor', s, o);
  }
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
  function MailDesk(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 34, hv = 16, s = '';
    if (o.highlight) s += ring(x, y + 30, hu + 7, hv + 7);
    s += prism(x, y + 4, hu - 3, hv - 3, 26, WOOD, { sdy: 4 });
    s += '<g transform="' + onLeft(x, y + 4, hv - 3) + '"><rect x="-27" y="5" width="24" height="9" rx="1" fill="' + PAPER.side + '" stroke="' + INK + '" stroke-width=".9"' + NS + '/><rect x="3" y="5" width="24" height="9" rx="1" fill="' + PAPER.side + '" stroke="' + INK + '" stroke-width=".9"' + NS + '/><path d="M-18,9.5 H-12 M12,9.5 H18" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"' + NS + '/></g>';
    s += prism(x, y, hu, hv, 4, o.mat || { top: '#f6e3c0', side: '#d6ab72' }, { shadow: false });
    if (o.note) {
      var c = Q(x, y, 0, -6);
      s += prism(c[0], c[1] - 19, 21, 1.2, 19, { top: '#ffe08a', side: '#ffd45e' }, { shadow: false, sw: 1.3 });
      s += '<g transform="' + onLeft(c[0], c[1] - 19, 1.2) + '">' + txt(0, 14, o.note, 13, { weight: 800, max: 37 }) + '</g>';
    }
    return wrapG('ido-maildesk', s, o);
  }
  G.frontDoor = function (x, y) { return { x: x, y: y, a: 14, t: 66, parts: [{ hu: 22, hv: 3, t: 66 }] }; };
  G.rail = function (x, y) { return { x: x, y: y, a: 38.5, t: 50, parts: [{ hu: 36, hv: 2.5, t: 34 }] }; };
  G.mailDesk = function (x, y) { return { x: x, y: y, a: 50, t: 30, hu: 34, hv: 16 }; };
  // ---- copies from the store iso-objects: end ----

  // CardRack: a board with six places for cards, along V, so its face looks at the customer. In this lesson: the table of
  // chunks, the search index. o: cards (up to 6: {t: a text of 3 characters, tone: 'good' | 'bad' | 'link'}; an empty text draws three lines), highlight, dim.
  // (x, y) is the top-face centre; floor at y + 56. Outline G.cardRack(x, y).
  function CardRack(o) {
    var x = o.x, y = o.y, hu = 3, hv = 36, h = 50, s = '', g = '', L = o.cards || [], F = { good: '#cfeac0', bad: '#f3a79f', link: '#e7ddf5', plain: '#fcd4ad' };
    if (o.highlight) s += ring(x, y + 56, 17, hv + 7);
    [-1, 1].forEach(function (e) { var c = Q(x, y + h, 0, e * (hv - 6)); s += prism(c[0], c[1] + 2, 9, 4, 4, 'slab', { sdy: 2, sw: 1.2 }); });
    s += prism(x, y, hu, hv, h, WOOD, { shadow: false, sw: 1.5 });
    for (var i = 0; i < 6; i++) {
      var cx = -22 + (i % 3) * 22, ry = 4 + Math.floor(i / 3) * 22, c = L[i];
      g += c ? '<rect x="' + (cx - 10) + '" y="' + ry + '" width="20" height="19" rx="1.4" fill="' + (F[c.tone] || F.plain) + '" stroke="' + INK + '" stroke-width="1.1"' + NS + '/>' + (c.tone === 'link'
        ? '<path d="M' + (cx + 5) + ',' + (ry + 9.5) + ' H' + (cx - 5) + ' m4,-4 l-4,4 l4,4" fill="none" stroke="' + INK + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"' + NS + '/>'
        : c.t === '' ? '<path d="M' + (cx - 5.5) + ',' + (ry + 5.5) + ' h11 m-11,4 h11 m-11,4 h6" stroke="' + INK + '" stroke-opacity=".65" stroke-width="1.5" stroke-linecap="round"' + NS + '/>'
        : txt(cx, ry + 13.8, c.t, 11.5, { weight: 800, max: 14.5 }))
        : '<rect x="' + (cx - 9.5) + '" y="' + (ry + .5) + '" width="19" height="18" rx="1.4" fill="' + PAPER.top + '" fill-opacity=".5" stroke="' + INK + '" stroke-opacity=".35" stroke-width="1" stroke-dasharray="2 2"' + NS + '/>';
    }
    return wrapG('ido-cardrack', s + '<g transform="' + onRight(x, y, hu) + '">' + g + '</g>', o);
  }
  G.cardRack = function (x, y) { return { x: x, y: y, a: 39, t: 56, parts: [{ hu: 3, hv: 36, t: 50 }] }; };
  // PageRow: five pages that stand in a row on a board, and one red bookmark. In this lesson: one partition of Kafka with
  // its offset. o: at (the page with the bookmark, 0 to 4), bad (the red page), second (true: a second row with a copy of
  // the bad page), highlight, enter, dim. (x, y) is the top-face centre of the board. Outline G.pageRow(x, y).
  function PageRow(o) {
    var x = o.x, y = o.y, s = '', i;
    var board = function (cx, cy, hu) { return prism(cx, cy, hu, 8, 6, WOOD, { sdy: 4, sw: 1.4 }); };
    var page = function (cx, cy, bad, mark) {
      var t = '<rect x="-6" y="0" width="12" height="20" rx="1" fill="' + (bad ? '#f3a79f' : '#fff') + '" stroke="' + INK + '" stroke-width="1.1"' + NS + '/>' +
        (bad ? '<path d="M-3,7 l6,6 M3,7 l-6,6" stroke="#8f2a22" stroke-width="1.9" stroke-linecap="round"' + NS + '/>' : '<path d="M-3.6,6 H3.6 M-3.6,10 H3.6 M-3.6,14 H1" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.1"' + NS + '/>') +
        (mark ? '<path d="M-3.6,-13 H3.6 V3 L0,-1 L-3.6,3 Z" fill="#e5534b" stroke="' + INK + '" stroke-width="1.1" stroke-linejoin="round"' + NS + '/>' : '');
      return '<g transform="' + onLeft(cx, cy - 20, 0) + '">' + t + '</g>';
    };
    if (o.highlight) s += ring(x, y + 6, 49, 15);
    if (o.second) { var b = Q(x, y, 0, 48); s += board(b[0], b[1], 14) + page(b[0], b[1], true, false); }
    s += board(x, y, 42);
    for (i = 0; i < 5; i++) { var q = Q(x, y, -32 + i * 16, 0); s += page(q[0], q[1], i === o.bad, i === o.at); }
    return wrapG('ido-pagerow', s, o);
  }
  G.pageRow = function (x, y) { return { x: x, y: y, a: 50, t: 6, hu: 42, hv: 8 }; };

  var Pill = D.Pill, K = D.Packet;
  var O = {
    rail: G.rail(-196, 0), ines: G.person(0, -98), omar: G.person(0, 98), rack: G.cardRack(196, 0), model: G.embedder(0, -14),
    door: G.frontDoor(-308, 56), cust: G.person(308, 56), desk: G.mailDesk(-336, -70), row: G.pageRow(336, -70), writer: G.person(-378, 91)
  };
  var ROW = [[-300, -204], [-300, -172], [-300, -140], [300, -204], [300, -172], [300, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'The writer gets a ticket, and does not wait', short: 'Two clerks', sec: 0 },
    { t: 'Both clerks take the same ticket', short: 'A lost clerk', sec: 1 },
    { t: 'Ines goes home, and the shelf has each card two times', short: 'A bad page', sec: 2 },
    { t: 'After three tries, the bad page leaves the rail', short: 'Copies', sec: 3 },
    { t: 'Three copies push a useful card off the list', short: 'A new house', sec: 4 },
    { t: 'The names change in the cloud, and the rules stay', short: '', sec: 5 }
  ];
  var NB = [5, 5, 5, 5, 5, 5];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + Pill({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var good = function (list) { return list.map(function (t) { return { t: t, tone: 'good' }; }); };
  var LINKED = { tone: 'link' }, FEE = { t: '$30' };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}; [
      [['writer'], ['model'], ['door'], ['rail'], ['rail']],
      [['ines', 'omar'], ['model'], ['ines'], ['ines', 'omar'], ['rail']],
      [['rail'], ['omar'], ['cust'], ['rack'], ['rack']],
      [['omar'], ['omar'], ['rail'], ['desk'], ['desk']],
      [['rack'], ['cust'], ['omar'], ['rack'], ['rack']],
      [['door', 'rail', 'ines', 'omar'], ['row'], ['row'], ['cust'], ['omar']]
    ][s][b].forEach(function (k) { hi[k] = true; });
    var hot = {}; [
      [['dr'], ['ri', 'ns'], ['dr'], ['dr'], ['ro']],
      [['ri', 'ro'], ['ri', 'ro'], ['ri'], ['ri', 'ro'], ['ri']],
      [['ns'], ['ro', 'os'], ['sc'], ['os'], ['os']],
      [['ro'], ['ro'], ['ro', 'os'], ['rk'], ['rk']],
      [['sc'], ['sc'], ['os'], ['os'], ['ns', 'os']],
      [['dr', 'ri', 'ro'], [], [], ['sc'], ['ro', 'os']]
    ][s][b].forEach(function (k) { hot[k] = true; });
    var hasOmar = s > 0 || at(4), sick = (s === 2 && at(1)) || s === 3, wr = s === 0 && b < 4, kafka = s === 5 && at(1), desk = s > 3 || (s === 3 && at(3));
    var L = {}, link = function (id, p, q, o) { L[id] = D.Connect(p, q, Object.assign({ id: id, variant: hot[id] ? 'solid' : 'dashed' }, o || {})); };
    link('dr', O.door, O.rail);
    if (!sick) { link('ri', O.rail, O.ines); link('ns', O.ines, O.rack); }
    if (hasOmar) { link('ro', O.rail, O.omar, s === 3 && b < 2 ? { heads: 'both' } : null); link('os', O.omar, O.rack); }
    if (desk) { if (s === 3 && now(4)) link('rk', O.desk, O.rail); else link('rk', O.rail, O.desk); }
    link('sc', O.rack, O.cust);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var T = [
      [[], [], [], ['1'], ['1', '2', '3']],
      [['1', '2', '3'], ['1', '2', '3'], ['1', '2', '3'], ['1', '2', '3'], ['1', '2', '3']],
      [['1'], ['1'], [], [], []],
      [[{ kind: 'stop' }], [{ kind: 'stop' }], [{ kind: 'stop' }, '5'], [], ['2']],
      [['6', '7', '8'], ['6', '7', '8'], ['7', '8'], ['8'], []],
      [['1', '2', '3'], [], [], [], ['1']]
    ][s][b];
    var one = good(['1', '2', '3']), bad = ['1', '2', '3'].map(function (t) { return { t: t, tone: 'bad' }; });
    var C = [
      [[], [], [], [], []],
      [[], [], [], [], []],
      [one, one.concat(bad), [one[0], one[1], one[2], bad[0], bad[1], bad[2]], one, one],
      [one, one, good(['1', '2', '3', '4']), good(['1', '2', '3', '4']), good(['1', '2', '3', '4', '5'])],
      [[FEE, FEE, FEE], [FEE, FEE, FEE], [{ t: '$30', tone: 'good' }, LINKED, LINKED, { t: '', tone: 'good' }], [{ t: '$30', tone: 'good' }, LINKED, LINKED, { t: '', tone: 'good' }, { t: '$25', tone: 'bad' }], [{ t: '$30', tone: 'good' }, LINKED, LINKED, { t: '', tone: 'good' }, { t: '$25', tone: 'good' }]],
      [0, 1, 2, 3, 4].map(function () { return [{ t: '$30', tone: 'good' }, LINKED, LINKED, { t: '', tone: 'good' }, { t: '$25', tone: 'good' }]; })
    ][s][b];
    var ents =
      (desk ? MailDesk({ x: O.desk.x, y: O.desk.y, note: s === 3 ? (now(3) ? 'error' : 'fixed') : '', highlight: hi.desk, enter: s === 3 && now(3) }) : '') +
      (kafka ? PageRow({ x: O.row.x, y: O.row.y, bad: 2, at: b === 1 ? 2 : 3, second: at(2), highlight: hi.row, enter: now(1) }) : '') +
      (sick ? '' : D.Person({ x: O.ines.x, y: O.ines.y, role: 'person', shirt: 'orange', bun: true, face: 'right', hold: 'none', highlight: hi.ines })) +
      Rail({ x: O.rail.x, y: O.rail.y, slots: 3, orders: T, highlight: hi.rail, dim: s === 0 && b < 3 }) +
      D.Embedder({ x: 0, y: O.model.y, highlight: hi.model }) +
      CardRack({ x: O.rack.x, y: O.rack.y, cards: C, highlight: hi.rack }) +
      FrontDoor({ x: O.door.x, y: O.door.y, open: true, highlight: hi.door }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', shirt: 'purple', face: 'left', highlight: hi.cust }) +
      (wr ? D.Person({ x: O.writer.x, y: O.writer.y, role: 'person', shirt: 'green', face: now(3) ? 'left' : 'right', hold: at(2) ? 'none' : 'book', highlight: hi.writer }) : '') +
      (hasOmar ? D.Person({ x: 0, y: O.omar.y, role: 'person', shirt: 'blue', hair: '#1f1a17', skin: 'deep', face: 'right', hold: 'none', highlight: hi.omar, enter: s === 0 && now(4) }) : '');
    var cloud = s === 5 && !kafka;
    var N = { door: cloud ? 'S3' : 'Front door', rail: cloud ? 'SQS' : 'Ticket rail', rack: 'Card shelf', model: 'Model: numbers', cust: 'Customer' };
    if (!sick) N.ines = cloud ? 'Lambda' : 'Ines';
    if (hasOmar) N.omar = cloud ? 'Lambda' : 'Omar';
    if (desk) N.desk = s === 5 ? 'Dead letters' : 'Your desk';
    if (kafka) N.row = 'Kafka partition';
    if (wr) N.writer = 'Writer';
    if (s === 2) N.rack = ['3 cards', '6 cards', '6 cards', '3 cards', '3 cards'][b];
    var TONE = { rack: (s === 2 && (b === 1 || b === 2)) || (s === 4 && b < 2) ? 'danger' : null };
    var over = Object.keys(N).map(function (k) { return Pill({ x: O[k].x, y: k === 'ines' ? O.ines.y - 48 : G.under(O[k]), text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') }); }).join('');
    var pk = '', anims = [];
    var go = function (id, kind, delay, duration, o) { if (!L[id]) return; var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ delay: delay, duration: duration }, o || {})]); };
    var say = function (k, i, text, tone) { if (at(k)) over += note(b, k, ROW[i], text, tone); };
    if (s === 0) {
      say(0, 0, 'A page about late fees', 'violet'); say(1, 3, 'The slow step: the model', 'sand');
      say(2, 1, 'The writer waits at the door', 'danger'); say(3, 2, 'Page kept, ticket on the rail', 'mint'); say(4, 4, 'Page and ticket: one transaction', 'mint');
      if (now(0)) go('dr', 'msg', 900, 900);
      if (now(1)) { go('ri', 'msg', 300, 1000); go('ns', 'write', 2600, 1100); }
      if (now(3)) go('dr', 'msg', 900, 900);
      if (now(4)) go('ro', 'msg', 2600, 1000);
    }
    if (s === 1) {
      say(0, 0, 'Two clerks, one ticket', 'danger'); say(1, 3, '169 of 200 ran more than once', 'danger');
      say(2, 1, 'Lock it first', 'mint'); say(3, 4, 'SKIP LOCKED: 200 runs', 'mint'); say(4, 2, 'Free again after 30 seconds', 'sand');
      if (now(0)) { go('ri', 'msg', 900, 1100); go('ro', 'msg', 900, 1100); }
      if (now(2)) go('ri', 'msg', 400, 1100);
      if (now(3)) { go('ri', 'msg', 400, 1100); go('ro', 'mine', 700, 1100); }
    }
    if (s === 2) {
      say(0, 0, 'The ticket stays', 'sand'); say(1, 1, 'Omar starts again', 'sand');
      say(2, 3, 'The same card two times', 'danger'); say(3, 4, 'A fixed place for each card', 'mint'); say(4, 5, 'Upsert: 3 stay 3', 'mint');
      if (now(0)) go('ns', 'write', 500, 1100);
      if (now(1)) { go('ro', 'msg', 300, 1000); go('os', 'write', 1600, 1100); }
      if (now(2)) go('sc', 'poison', 900, 1000);
      if (now(3)) go('os', 'write', 900, 1100);
    }
    if (s === 3) {
      say(0, 3, 'One broken letter', 'danger'); say(1, 4, 'No limit: no end', 'danger');
      say(2, 5, 'Wait longer, try again', 'sand'); say(3, 0, 'Out after 3 tries', 'mint'); say(4, 1, 'Repair, then hang it back', 'mint');
      if (now(0)) { go('ro', 'poison', 400, 1000); go('ro', 'poison', 2200, 1000, { back: true }); }
      if (now(1)) { go('ro', 'poison', 300, 900); go('ro', 'poison', 1500, 900, { back: true }); }
      if (now(2)) { go('ro', 'msg', 1600, 900); go('os', 'write', 2700, 1000); }
      if (now(3)) go('rk', 'poison', 500, 1100);
      if (now(4)) go('rk', 'msg', 700, 1100);
    }
    if (s === 4) {
      say(0, 3, 'One question, three copies', 'danger'); say(1, 4, 'The useful card is out', 'danger');
      say(2, 0, 'A link, and no vector', 'mint'); say(3, 5, '$25 and $30: 0.80 the same', 'danger'); say(4, 1, 'Check numbers and "not"', 'mint');
      if (now(0)) go('sc', 'poison', 1800, 1000);
      if (now(2)) go('os', 'write', 600, 1100);
      if (now(3)) go('os', 'write', 500, 1100);
      if (now(4)) { go('ns', 'write', 500, 1100); go('os', 'write', 500, 1100); }
    }
    if (s === 5) {
      say(0, 0, 'New names, same rules', 'violet'); say(1, 3, 'One bookmark for all pages', 'danger');
      say(2, 4, 'Bad page: to a second topic', 'mint'); say(3, 1, 'Late fee: one card', 'mint'); say(4, 2, 'What does a second run change?', 'violet');
      if (now(0)) { go('dr', 'msg', 400, 900); go('ri', 'msg', 1600, 1000); go('ro', 'msg', 2000, 1000); }
      if (now(3)) go('sc', 'write', 900, 1000);
      if (now(4)) { go('ro', 'msg', 500, 1000); go('os', 'write', 1800, 1000); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric mail room. A page comes in at the front door on the left, and its ticket hangs on a rail. Two clerks, Ines and Omar, take tickets and put cards on a shelf on the right. A machine in the middle makes the numbers. A customer reads the shelf. Later your desk gets the bad pages, and a row of pages with one bookmark shows Kafka.' };
  }

  function scene(s, b) { if (b == null || b >= NB[s]) b = NB[s] - 1; return iso(s, b); }
  // the same three questions in each step; the third one is the risk
  function chips(s) {
    return [
      ['Who works now?', ['Ines, then Omar', 'Ines and Omar', 'Only Omar', 'Omar, then you', 'Omar', 'Lambda, or yours'][s], 'good'],
      ['What keeps it safe?', ['One transaction', 'A lock, a clock', 'A fixed place', 'Three tries', 'A check of facts', 'The same rules'][s], 'good'],
      ['What can go wrong?', ['The writer waits', 'A ticket runs twice', 'Cards come twice', 'It tries with no end', '$25 becomes $30', 'One page stops all'][s], 'bad']];
  }
  window.LESSON_STAGE = {
    id: 'w06d11', title: 'Ingest documents with a queue', level: 'Intermediate',
    legend: [['ticket', '#efb041', 1], ['card', '#5d5466', 1], ['bad or double', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d11"] = { stage: window.LESSON_STAGE, tour: {"voices": [], "steps": [{"dur": 36.765, "beats": [{"t": 0.5, "d": 6.538, "text": "You run the mail room of a help office. A writer brings a page about late fees."}, {"t": 7.288, "d": 9.231, "text": "A customer waits for it at the shelf. But Ines must cut it into cards, and a slow model turns each card into numbers."}, {"t": 16.769, "d": 5.0, "text": "So the writer stands at the door until the last card is ready."}, {"t": 22.019, "d": 6.154, "text": "Now you keep the page, hang a ticket on the rail, and let the writer go."}, {"t": 28.423, "d": 7.692, "text": "In your code, the page and its ticket go into one transaction. The rail fills, and Omar comes to help."}], "silent": true, "rule": ["insight", "Key idea", "The user waits for the save, not for the model."]}, {"dur": 34.458, "beats": [{"t": 0.5, "d": 6.154, "text": "Ines and Omar look at the rail at the same moment, and both take ticket 1."}, {"t": 6.904, "d": 6.538, "text": "You expect 200 runs for 200 tickets. In our test, 169 tickets ran more than one time."}, {"t": 13.692, "d": 5.0, "text": "So a clerk now locks a ticket first. The other clerk skips it."}, {"t": 18.942, "d": 6.154, "text": "In your code, this is SKIP LOCKED. In the same test, each ticket ran one time."}, {"t": 25.346, "d": 8.462, "text": "A ticket also has a clock. After 30 seconds, it is free again. But what if Ines goes home in the middle?"}], "silent": true, "rule": ["tip", "Analogy", "Two clerks at one rail of tickets. Each one takes the next free ticket."]}, {"dur": 35.612, "beats": [{"t": 0.5, "d": 6.923, "text": "Ines puts three cards on the shelf, and goes home sick. The ticket still hangs on the rail."}, {"t": 7.673, "d": 5.769, "text": "After 30 seconds, Omar does the same work again. Now the shelf has six cards."}, {"t": 13.692, "d": 6.538, "text": "The customer asks for the late fee, and gets the same card two times. No alarm rings."}, {"t": 20.481, "d": 5.769, "text": "So each card gets a fixed place. Omar's card now replaces the card of Ines."}, {"t": 26.5, "d": 8.462, "text": "In your code, this is an upsert: three cards stay three cards. The next morning, a page comes that nobody can read."}], "silent": true, "rule": ["next", "Rule", "Accept that a job runs two times, and make the second run harmless."]}, {"dur": 34.073, "beats": [{"t": 0.5, "d": 6.923, "text": "The page is from a café, and one letter in it is broken. Omar hangs the ticket back."}, {"t": 7.673, "d": 5.0, "text": "You hope that the next try helps. But a broken page stays broken."}, {"t": 12.923, "d": 5.385, "text": "So Omar waits longer after each try. In that time, another page goes in."}, {"t": 18.558, "d": 8.077, "text": "After three tries, the ticket comes to your desk, with its error. In your code, this desk is the dead-letter queue."}, {"t": 26.885, "d": 6.538, "text": "You repair the cause, and the café page goes in too. Now the shelf fills with copies."}], "silent": true, "rule": ["warn", "The trap", "With no limit, a broken file runs again without end."]}, {"dur": 35.612, "beats": [{"t": 0.5, "d": 7.308, "text": "Four brands send almost the same page. The customer asks one question, and gets three copies of one card."}, {"t": 8.058, "d": 2.692, "text": "A useful card does not get in."}, {"t": 11.0, "d": 8.846, "text": "So a near copy now gets only a link to the first card. In your code, MinHash finds it with no model call."}, {"t": 20.096, "d": 6.538, "text": "But one brand has a fee of $25, not $30. MinHash calls this card a copy too."}, {"t": 26.885, "d": 8.077, "text": "So Omar also checks the numbers and the word \"not\". Both fees stay, and the office moves to a larger house."}], "silent": true, "rule": ["warn", "The trap", "\"You can\" and \"you cannot\" are almost the same text."]}, {"dur": 35.227, "beats": [{"t": 0.5, "d": 6.538, "text": "In the cloud, the front door is S3, the rail is SQS, and each clerk is Lambda."}, {"t": 7.288, "d": 6.538, "text": "Kafka has a row of pages and one bookmark. The bookmark cannot jump over a bad page."}, {"t": 14.077, "d": 6.154, "text": "So your code copies the bad page to a second row, and the bookmark moves on."}, {"t": 20.481, "d": 5.385, "text": "The customer comes back for the late fee. Each card is there one time."}, {"t": 26.115, "d": 8.462, "text": "In your own code, stop a worker in the middle of a job. What is on the shelf after the second run?"}], "silent": true, "rule": ["insight", "Key idea", "A queue takes out one job. A partition moves one position."]}]} };
  window.LESSON_STAGE = keep;
})();
