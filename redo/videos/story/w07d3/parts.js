/* The world of Zoe: her room, the driving school, the test center, the exercise sheet with its pictures of a crossing; and flat cards for the study bot.
   New objects (PRO.K): ZoeRoom, TestRoom {kind: 'school' | 'centre'}, SheetDesk {who, books}, TabletDesk {who, score}, TestBooth {who}, RoadPic {from: 'left' | 'right' | 'ring'}.
   For other videos of Zoe: ZoeRoom is her room in the flat; TestRoom 'centre' has a clock, a door and lockers, and TestBooth is one desk of the test. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, ln = P.stroke, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var STEEL = { t: '#D5DAE4', l: '#A9B2C4', r: '#8792A8' }, WHITE = { t: '#F3F6FA', l: '#CBD5E3', r: '#9DACC3' }, DARK = { t: '#5A6884', l: '#46536E', r: '#36425C' };
  // three road signs, about 20 wide, around 0,0
  var SIGN = [
    '<path d="M0,-10 L10.5,8 H-10.5 Z" fill="#fff" stroke="#B4604F" stroke-width="2.6" stroke-linejoin="round"/><path d="M-3.6,3.6 L3.6,-1.4 M-3.6,-1.4 L3.6,3.6" stroke="#36425C" stroke-width="1.6" stroke-linecap="round"/>',
    '<circle r="10" fill="#fff" stroke="#B4604F" stroke-width="2.8"/><path d="M-5,0 H5" stroke="#36425C" stroke-width="2.4" stroke-linecap="round"/>',
    '<circle r="10.4" fill="#4D659A"/><path d="M0,6 V-5 M-4,-1.4 L0,-5.6 L4,-1.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'];
  var board = function (x, y, w, h, list, z) { return P.hang(x, y, w, h, 2) + r(x, y, w, h, '#F6F8FB', { s: 1, rx: 1.6 }) + list.map(function (i, j) { return '<g transform="translate(' + n(x + w * (j + .5) / list.length) + ' ' + n(y + h / 2) + ') scale(' + z + ')">' + SIGN[i] + '</g>'; }).join(''); };
  var clock = function (x, y, R) { return P.hang(x - R, y - R, 2 * R, 2 * R, R) + '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="#fff" stroke="#4A5A7A" stroke-width="1.6"/>' + ln('M' + x + ',' + y + ' V' + n(y - R * .66) + ' M' + x + ',' + y + ' h' + n(R * .48), '#2C4273', 1.5); };

  // ---- the room of Zoe: a shelf with books, a board with road signs, a window, a rug
  K.ZoeRoom = function (x, y) {
    var g = board(-76, 14, 60, 30, [0, 1, 2], .68), w, i, H = [13, 11, 14, 10, 12, 13], C = ['#8DA3C4', '#C07F6E', '#93AB90', '#D9C3A6', '#A394B8', '#5E9698'], p = Q(x, y, 82, 44);
    for (i = 0; i < 6; i++) g += r(8 + i * 6.4, 38 - H[i], 5.4, H[i], C[i], { s: 1 });
    g += r(2, 38, 74, 3, '#C0AD95', { s: 1 }) + r(54, 26, 14, 12, '#fff', { s: 1 }) + ln('M57,35 l3.4,-5 l3,3.6 l2,-1.8', '#93AB90', 1.3);
    w = P.view(-36, 14, 62, 40, 2);
    return P.room(x, y, 98, 62, 94, T.sage, g, w, [-62, 62, -46, 30], { ground: 'wood' }) + P.plant(p[0], p[1]);
  };
  // ---- a room with bare desks. 'school': the driving school with its signs; 'centre': the test center with a clock, a door and lockers
  K.TestRoom = function (x, y, o) {
    o = o || {}; var c = o.kind === 'centre', g, w, i, j;
    if (c) {
      g = clock(4, 24, 10); w = r(20, 20, 32, 74, '#8792A8', { s: 1, rx: 1.4 }) + r(23, 23, 26, 71, '#4D659A') + '<circle cx="45" cy="60" r="1.6" fill="#D5DAE4"/>';
      g += r(38, 34, 50, 60, '#A9B2C4', { s: 1, rx: 1.4 }); for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) g += r(40 + i * 15.8, 36.4 + j * 19, 14.4, 17.4, (i + j) % 2 ? '#DCE4EE' : '#EEF2F7', { s: 1 }) + '<circle cx="' + n(51.4 + i * 15.8) + '" cy="' + n(45.6 + j * 19) + '" r="1.1" fill="#5A6884"/>';
      w += P.view(-46, 18, 48, 34, 2);
    } else { g = board(-74, 14, 92, 38, [0, 1, 2], .95) + clock(52, 28, 9); w = P.view(-42, 16, 66, 38, 2); }
    return P.room(x, y, 98, 62, 94, c ? T.blue : T.teal, g, w, 0, { ground: 'tile' });
  };
  // a desk with a person behind it (o.who). top(a): what lies on it, a = the middle of its plate
  function desk(x, y, o, C, top) {
    var p = Q(x, y, -4, 15), a = Q(x, y, 0, -1, 28), s = P.shadow(x, y, -34, 34, -15, 15);
    if (o.who) s += '<g transform="translate(' + n(p[0]) + ' ' + n(p[1] + 11) + ')">' + K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, o.who, { flip: 1 })) + '</g>';
    return s + box(x, y, -31, 31, -11, 12, 0, 25, C[0]) + box(x, y, -34, 34, -14, 14, 25, 28, C[1]) + top(a);
  }
  var plate = function (a, u0, u1, v0, v1, f, z) { return P.face([Q(a[0], a[1], u0, v0, z || .3), Q(a[0], a[1], u1, v0, z || .3), Q(a[0], a[1], u1, v1, z || .3), Q(a[0], a[1], u0, v1, z || .3)], f, { w: .8 }); };
  var rows = function (a, u, v, l, c) { return l.map(function (w, i) { var p = Q(a[0], a[1], u, v - i * 3.4, .5), q = Q(a[0], a[1], u + w, v - i * 3.4, .5); return ln('M' + n(p[0]) + ',' + n(p[1]) + ' L' + n(q[0]) + ',' + n(q[1]), c, 1.1); }).join(''); };
  // ---- a desk at home with the exercise sheet and a pile of books
  K.SheetDesk = function (x, y, o) {
    o = o || {}; return desk(x, y, o, [{ t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, OAK], function (a) {
      var s = plate(a, -14, 5, -10, 10, '#FFFFFF') + rows(a, -11, 7, [12, 9, 12, 7, 11], '#9AA8C0'), i;
      for (i = 0; i < 3; i++) s += box(x, y, 14, 29, -8 + i % 2, 7 + i % 2, 28 + i * 4, 32 + i * 4, [{ t: '#C9D3E6', l: '#8DA3C4', r: '#6E86AB' }, { t: '#EBD3CB', l: '#C07F6E', r: '#A06353' }, { t: '#DCE6DA', l: '#93AB90', r: '#748D72' }][i], { w: .7 });
      return s;
    });
  };
  // ---- a desk of the driving school with a tablet
  K.TabletDesk = function (x, y, o) { o = o || {}; return desk(x, y, o, [WHITE, OAK], function (a) { return box(a[0], a[1], -16, 10, -10, 9, 0, 1.6, DARK, { R: 2, f: .4 }) + plate(a, -13.6, 7.6, -7.8, 6.8, '#EAF1FA', 1.8) + rows([a[0], a[1] - 1.5], -10, 4, [14, 10, 13], '#4D659A'); }); };
  // ---- one desk of the test center: two screens at its sides, so that nobody looks at the neighbour
  K.TestBooth = function (x, y, o) {
    o = o || {}; var G = { t: '#C9D3E6', l: '#A9B9D3', r: '#8DA3C4' };
    return box(x, y, -36, -34, -14, 14, 0, 52, G, { R: .8 }) + desk(x, y, o, [WHITE, WHITE], function (a) { return box(a[0], a[1], -16, 10, -10, 9, 0, 1.6, DARK, { R: 2, f: .4 }) + plate(a, -13.6, 7.6, -7.8, 6.8, '#EAF1FA', 1.8) + rows([a[0], a[1] - 1.5], -10, 4, [14, 10, 13], '#4D659A'); }) + box(x, y, 34, 36, -14, 14, 0, 52, G, { R: .8 });
  };
  // ---- a crossing from above, 300 wide and 220 high, (x, y) its middle: the picture of a question. o.from: where the other car comes from; 'ring' = a roundabout
  K.RoadPic = function (x, y, o) {
    o = o || {}; var id = 'rd' + (P.roadId = (P.roadId || 0) + 1), R = '#C3C9D4', s, car = function (cx, cy, a, c, d) { return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + a + ')"><rect x="-15" y="-27" width="33" height="58" rx="10" fill="#1B2B4D" fill-opacity=".18"/><rect x="-16" y="-29" width="32" height="58" rx="10" fill="' + c + '" stroke="' + d + '" stroke-width="1.6"/><path d="M-11.5,-10 Q0,-17 11.5,-10 L9.5,-2 H-9.5 Z" fill="#E4ECF6"/><path d="M-9.5,14 H9.5 L11,20 Q0,24 -11,20 Z" fill="#E4ECF6"/><rect x="-10" y="0" width="20" height="12" rx="3" fill="#fff" fill-opacity=".22"/><path d="M-11,-25.4 h5 M6,-25.4 h5" stroke="#FFF4D2" stroke-width="3" stroke-linecap="round"/></g>'; }, dash = function (d) { return '<path d="' + d + '" stroke="#fff" stroke-width="2.6" stroke-dasharray="11 9" fill="none"/>'; }, way = function (d, tx, ty, a) { return '<path d="' + d + '" fill="none" stroke="#2C4273" stroke-width="3" stroke-linecap="round"/><path d="M0,0 L-13,-7 L-13,7 Z" transform="translate(' + tx + ' ' + ty + ') rotate(' + a + ')" fill="#2C4273"/>'; };
    s = '<clipPath id="' + id + '"><rect x="-150" y="-110" width="300" height="220" rx="10"/></clipPath><g clip-path="url(#' + id + ')"><rect x="-150" y="-110" width="300" height="220" fill="#D6E2D1"/><path d="M-150,0 H150 M0,-110 V110" stroke="#EDEFF3" stroke-width="102"/><path d="M-150,0 H150 M0,-110 V110" stroke="' + R + '" stroke-width="88"/>';
    if (o.from === 'ring') s += '<circle r="88" fill="' + R + '" stroke="#EDEFF3" stroke-width="7"/><path d="M-150,0 H-80 M80,0 H150 M0,-110 V-78 M0,78 V110" stroke="' + R + '" stroke-width="88"/><circle r="34" fill="#D6E2D1" stroke="#EDEFF3" stroke-width="6"/><circle r="12" fill="#A9C2A3"/>' + car(24, 78, 0, '#A3A86F', '#6A6F41') + car(-58, -26, 200, RED, '#8E5546');
    else {
      s += dash('M-150,0 H-52 M52,0 H150 M0,-110 V-52 M0,52 V110') + car(23, 76, 0, '#A3A86F', '#6A6F41') + (o.from === 'right' ? car(106, -22, -90, RED, '#8E5546') + way('M70,-22 H44', 32, -22, 180) : car(-106, 22, 90, RED, '#8E5546') + way('M-70,22 H-46', -32, 22, 0)) + way('M23,40 V24', 23, 10, -90);
    }
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + (o.s || 1) + ')">' + s + '</g><rect x="-150" y="-110" width="300" height="220" rx="10" fill="none" stroke="#AEB8CB" stroke-width="1.6"/></g>';
  };

  var Z = function (f) { return Object.assign({}, k.CAST.Zoe, f); };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, R: { x: 345, y: 392, f: 1.62 }, Z: Z,
    FRIEND: { top: '#6484A4', topD: '#4D6C8A', hair: '#A0683F', cut: 'pony', skin: '#D3A588', skinD: '#B98B6E', wears: 'tee', pants: '#5A5046', pantsD: '#483F38' },
    // the real results of the twenty first questions, in their order (facts/run-first-repair.jsonl), and of the twenty of the friends (run-patched-friends.jsonl)
    FIRST: [1,1,1,1,1,0,0,1,0,0,1,0,1,1,1,0,1,0,0,0], FRIENDS: [1,1,1,1,1,1,0,1,1,0,0,1,1,0,1,1,1,1,1,1],
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    zoe: function (x, y, z, o, f) { return k.solid(draw('Figure', x, y, z, Z(f)), o, halo(x, y, 30 * z, 14 * z)); },
    // a room with Zoe at a desk, at the left of the frame. kind: ZoeRoom, school, centre; o: options; now: when she has the highlight
    room: function (kind, o, now) { var g = t.R, home = kind === 'home', p = at(g, 4, -6); return part(draw(home ? 'ZoeRoom' : 'TestRoom', g.x, g.y, g.f, { kind: kind }), KP(o)) + part(halo(p[0], p[1], 84, 42) + draw(home ? 'SheetDesk' : kind === 'centre' ? 'TestBooth' : 'TabletDesk', p[0], p[1], g.f * 1.06, { who: Z({}) }), KP(Object.assign({}, o, { now: now || [] }))); },
    pic: function (name, x, y, z, o, f, h) { return part((h === 0 ? '' : halo(x, y, (h || 24) * z, (h || 24) * z * .42)) + draw(name, x, y, z, f || {}), KP(o)); },
    road: function (x, y, s, from, o) { return part('<rect class="hl" x="' + (x - 150 * s - 7) + '" y="' + (y - 110 * s - 7) + '" width="' + (300 * s + 14) + '" height="' + (220 * s + 14) + '" rx="14"/>' + K.RoadPic(x, y, { s: s, from: from }), KP(o)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return t.paper(x, y, w, 80 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 90 + i * H; return part(k.hi(x + 12, ly, w - 24, l[4]) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    // twenty squares in two rows of ten; st: list of 1 and 0, or a kind; (x, y): the middle of the first one
    twenty: function (x, y, st, o, z, g) { return k.cells(x, y, 20, 10, function (i) { return typeof st === 'string' ? st : st[i] ? 'ok' : 'bad'; }, Object.assign({ step: 30 }, o), z || 34, g || 44); },
    model: function (x, y, z, id, o, name) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (name ? text(x, y + 74 * z + 26, name, { a: 'middle', s: bold }) : ''), KP(o)); },
    ar: function (d, tip, o, a, c) { return part(arrow(d, tip, c || NAVY, { a: a || 0 }), Object.assign({}, o, { cls: 'draw keep' })); },
    badge: function (x, y, ok, o) { return part(k.cell(x, y, ok ? 'ok' : 'bad', 40), KP(o)); },
    lab: function (x, y, s, o, to) { return part(label(0, y, s, to, { left: x }), o); },
    big: function (x, y, s, o, a) { return part('<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:36px;font-weight:650">' + s + '</text>', KP(o)); },
    // the lines of a prompt as grey strokes, then nine navy ones: the special lines
    strokes: function (x, y, w, c, m, o, wait, step) { var s = '', i; for (i = 0; i < m; i++) s += part('<path d="M' + x + ',' + (y + i * 11) + ' h' + (w - (i * 37) % 46) + '" stroke="' + c + '" stroke-width="4.4" stroke-linecap="round"/>', KP(Object.assign({}, o, { wait: (wait || 0) + i * (step || 0) }))); return s; }
  };
  // a sheet with two lines: a name and what it means. c: the color of its edge; o2: options of the second line
  t.duo = function (x, y, w, a, b, o, c, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // the number of a question
  t.num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  // n squares: bad = the list of the wrong ones, counted from 0
  t.many = function (x, y, m, cols, bad, o, z, g) { return k.cells(x, y, m, cols, function (i) { return typeof bad === 'string' ? bad : bad.indexOf(i) >= 0 ? 'bad' : 'ok'; }, Object.assign({ step: 30 }, o), z || 34, g || 44); };
  // the five questions of the full job at the left. Each row: num, q, who, ans = [beat, word]
  var LX = 85, LW = 452, LY = 112, RH = 102, QS = [['Does the test see the fault?', 'Yes: the new case fails', 'python'], ['How to repair the rule?', 'A clear list on the page', 'code'], ['Which version is better?', 'The clear rule: 19, not 15', 'python'], ['Better, or only lucky?', 'Better: 75 of 80, not 57', 'python'], ['Is the bot ready?', 'Yes: 18 of 20', 'github']];
  t.list = function (rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (5 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: t.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.ans) s += part(text(LX + 62, y + 79, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 71), KP({ on: r.ans[0], wait: r.ans[1] })); });
    return s;
  };
  k.z7 = t;
})();
