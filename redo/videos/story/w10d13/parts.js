/* The helpers of this video: flat cards, rows, and places in 3D. Copied from other videos of this course: ZoeRoom, TestRoom, SheetDesk, TabletDesk, TestBooth, LapDesk, TalkRoom, CloseDesk. No new object. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';

  var onU = P.onU, r = P.r, pn = P.n, OAK = P.OAK, FL = ['#8DA3C4', '#C48C7D', '#93AB90'], RW = { U: 104, V: 62, H: 100 };
  // a room for interviews: a board with a simple chart on the back wall
  K.TalkRoom = function (x, y, o) {
    var p = Q(x, y, 92, 50), w = P.hang(-52, 18, 92, 48, 2) + r(-52, 18, 92, 48, '#CBD2DF', { s: 1, rx: 2 }) + r(-49, 21, 86, 42, '#fff', { rx: 1 }) + (o && o.board ? r(-42, 28, 18, 12, '#C3D3E8', { rx: 1.5 }) + r(-15, 28, 18, 12, '#C9DAC7', { rx: 1.5 }) + r(12, 28, 18, 12, '#C3D3E8', { rx: 1.5 }) + r(-15, 47, 18, 11, '#E6D5BC', { rx: 1.5 }) + P.stroke('M-23,34 h7 M4,34 h7 M-6,46 v-5', '#5B7195', 1.6) : '');
    return P.room(x, y, RW.U, RW.V, RW.H, P.T.plum, w, P.view(-34, 26, 56, 42, 3, {}), [-62, 72, -44, 24]) + P.plant(p[0], p[1]);
  };
  // a desk with the person behind it. o.who
  K.CloseDesk = function (x, y, o) {
    o = o || {}; var p = Q(x, y, -2, 18), s = P.shadow(x, y, -52, 52, -15, 15);
    if (o.who) s += '<g transform="translate(' + pn(p[0]) + ' ' + pn(p[1] + 9) + ')">' + K.Figure(0, 0, Object.assign({ pose: 'type' }, o.who)) + '</g>';
    return s + box(x, y, -48, 48, -11, 12, 0, 25, { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }) + box(x, y, -52, 52, -14, 14, 25, 28, OAK);
  };
  // a long table with the people who sit behind it. o.who: up to three Figures; o.box: the cash box (open: its lid is up); o.note: a note on it
  K.MeetTable = function (x, y, o) {
    o = o || {}; var L = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, s = P.shadow(x, y, -56, 56, -16, 15), leg = function (u, v) { return box(x, y, u, u + 4, v, v + 4, 0, 25, L); }, a;
    s += leg(-52, 9) + leg(48, 9);
    (o.who || []).map(function (w, i) { return [w, i]; }).reverse().forEach(function (q) { var p = Q(x, y, -34 + q[1] * 32, 17); if (q[0]) s += '<g transform="translate(' + pn(p[0]) + ' ' + pn(p[1] + 11) + ')">' + K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, q[0], { flip: 1 })) + '</g>'; });
    s += leg(-52, -13) + leg(48, -13) + box(x, y, -56, 56, -16, 15, 25, 28, OAK);
    (o.papers || [-34, -2, 30]).forEach(function (u, i) { a = Q(x, y, u, -4, 28.2); s += K.Sheet(a[0], a[1], { s: .42, c: FL[i] }); });
    return s;
  };
  (function () {
  var T = P.T, n = P.n, ln = P.stroke;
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
  // ---- a room with bare desks. 'school': the driving school with its signs; 'centre': the test centre with a clock, a door and lockers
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
  // ---- one desk of the test centre: two screens at its sides, so that nobody looks at the neighbour
  K.TestBooth = function (x, y, o) {
    o = o || {}; var G = { t: '#C9D3E6', l: '#A9B9D3', r: '#8DA3C4' };
    return box(x, y, -36, -34, -14, 14, 0, 52, G, { R: .8 }) + desk(x, y, o, [WHITE, WHITE], function (a) { return box(a[0], a[1], -16, 10, -10, 9, 0, 1.6, DARK, { R: 2, f: .4 }) + plate(a, -13.6, 7.6, -7.8, 6.8, '#EAF1FA', 1.8) + rows([a[0], a[1] - 1.5], -10, 4, [14, 10, 13], '#4D659A'); }) + box(x, y, 34, 36, -14, 14, 0, 52, G, { R: .8 });
  };
  K.LapDesk = function (x, y, o) {
    o = o || {}; var OAK = P.OAK, p = Q(x, y, 2, 18), s = P.shadow(x, y, -36, 36, -15, 15), S1 = { t: '#C9D1DE', l: '#AEB8CB', r: '#93A0B7' }, S2 = { t: '#5B6882', l: '#4A5670', r: '#36425C' };
    if (o.who) s += '<g transform="translate(' + p[0].toFixed(1) + ' ' + (p[1] + 9).toFixed(1) + ')">' + K.Figure(0, 0, Object.assign({ pose: 'type', flip: 1 }, o.who)) + '</g>';
    s += box(x, y, -33, 33, -11, 12, 0, 25, { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }) + box(x, y, -36, 36, -14, 14, 25, 28, OAK);
    return s + box(x, y, -12, 10, -5, 8, 28, 29.2, S1, { w: .7 }) + box(x, y, -12, 10, -6.6, -5, 28, 42, S2, { w: .7 });
  };

  })();

  var at = function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; }, GRAD = { s: bold + ';fill:#4C7A57' }, BADT = { s: bold + ';fill:#8E4636' };
  k.h = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, GOODT: GRAD, BADT: BADT,
    // 3D: a room R = {x, y, f, n: name of the drawing, U, V, o}, a person and a thing in it (u, v on its floor, z above it)
    room: function (R, o) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(R.n, R.x, R.y, R.f, R.o || {}), KP(o)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 30 * R.f, 14 * R.f)); },
    thing: function (R, n, u, v, z, o, f, hw) { var p = at(R, u, v, z); return k.solid(draw(n, p[0], p[1], R.f * ((f || {}).z || 1), f || {}), o, hw ? halo(p[0], p[1], hw * R.f, hw * .5 * R.f) : ''); },
    obj: function (n, x, y, z, o, f, hw) { return part((hw === 0 ? '' : halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z)) + draw(n, x, y, z, f || {}), o); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 40, tag) : ''), o); },
    // flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag || 0); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o, st) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (st ? ' style="' + st + '"' : '') + '/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // a number in a circle, for an order
    num: function (x, y, s, o, c) { return part('<circle cx="' + x + '" cy="' + y + '" r="19" fill="' + (c || NAVY) + '"/><text x="' + x + '" y="' + (y + 8.2) + '" text-anchor="middle" style="' + bold + ';fill:#fff">' + s + '</text>', KP(o)); },
    dev: function (kind, x, y, z, o) { return part(halo(x, y + 4 * z, 74 * z, 56 * z) + k.dev(kind, x, y, z), o); },
    rect: function (x, y, w, h, fill, o, st) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '"' + (st || '') + '/>', KP(o)); },
    line: function (d, o, c, w) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#C3CAD8') + '" stroke-width="' + (w || 1.6) + '"/>', KP(o)); },
    // a laptop from the front; its screen is x-w/2 .. x+w/2, y .. y+h
    laptop: function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - w / 2 - 20) + '" y="' + (y - 18) + '" width="' + (w + 40) + '" height="' + (h + 56) + '" rx="20"/><rect x="' + (x - w / 2 - 10) + '" y="' + (y - 10) + '" width="' + (w + 20) + '" height="' + (h + 20) + '" rx="12" fill="#36425C"/><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#fff"/><path d="M' + (x - w / 2 - 42) + ',' + (y + h + 12) + ' h' + (w + 84) + ' l-10,16 h' + -(w + 64) + ' Z" fill="#AEB8CB"/>', KP(o)); }
  };
  k.L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
})();
