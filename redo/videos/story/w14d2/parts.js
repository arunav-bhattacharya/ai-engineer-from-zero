/* The helpers of this video: flat cards, rows, models, and places in 3D. New objects: ParcelShop (a shop where people collect parcels), ShopShelf (its shelves with parcels, hers with a blue label), TalkRoom {board: 1 a design on the board} */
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
  };  // the shop: a counter room with a notice; ShopShelf hangs on its back wall. o.gone: her parcels are not on the shelves
  K.ParcelShop = function (x, y) { var p = Q(x, y, 92, 50); return P.room(x, y, RW.U, RW.V, RW.H, P.T.blue, '', P.view(-34, 26, 56, 42, 3, {}), [-62, 72, -44, 24]) + P.plant(p[0], p[1]); };
  K.ShopShelf = function (x, y, o) {
    o = o || {}; var s = P.hang(-78, 14, 142, 62, 3) + r(-78, 14, 142, 62, '#EDE3D3', { s: 1, rx: 2 }), i, j, w = [22, 17, 24, 18, 21, 23, 19, 20, 24, 18, 22, 17], h = [17, 21, 14, 19, 16, 20, 18, 15, 20, 21, 14, 18], HER = { 1: 1, 5: 1, 10: 1 }, n = 0;
    for (j = 0; j < 2; j++) { var u = -74, base = 43 + j * 30; for (i = 0; i < 6; i++, n++) { if (!(o.gone && HER[n])) s += r(u, base - h[n], w[n], h[n], ['#DCC7A6', '#CDB48F', '#D6BE9B'][n % 3], { s: 1, w: .6, rx: 1 }) + r(u + 4, base - h[n] + 4, w[n] - 8, 6, HER[n] ? '#2C4273' : '#fff', { rx: .8 }); u += w[n] + 2; } s += r(-78, base, 142, 3, OAK.t, { s: 1, w: .6 }); }
    return '<g transform="' + onU(x, y, RW.V, RW.H) + '">' + s + '</g>';
  };

  // the sign on the left wall of the shop, beside the window
  K.WallSign = function (x, y) { return '<g transform="' + P.onV(x, y, -RW.U, RW.H) + '">' + P.hang(26, 16, 34, 62, 2) + r(26, 16, 34, 62, '#fff', { s: 1.2, rx: 2 }) + r(26, 16, 34, 5, '#C07F6E', {}) + ['Take', 'only', 'your', 'own'].map(function (q, i) { return '<text x="43" y="' + (33.5 + i * 12.6) + '" class="sign" text-anchor="middle" style="letter-spacing:0;font-size:12.6px;font-weight:700;fill:#1F2A44">' + q + '</text>'; }).join('') + '</g>'; };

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
