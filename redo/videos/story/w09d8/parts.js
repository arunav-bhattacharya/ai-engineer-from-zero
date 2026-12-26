/* The helpers of this video: flat cards, rows, models, and places in 3D. New objects: PartyHall, TicketBoard, HallClock, MeetTable, CashBox */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';

  // the room for the plan of a street party: a day window, flags, a free back wall for the board and the clock
  var onU = P.onU, onV = P.onV, r = P.r, pn = P.n, OAK = P.OAK, FL = ['#8DA3C4', '#C48C7D', '#93AB90', '#A394B8', '#5E9698', '#D3B48C'], RW = { U: 104, V: 62, H: 100 };
  function flags(a, b, y, d, m) { var i, p, x, s = '<path d="M' + a + ',' + y + ' Q' + (a + b) / 2 + ',' + (y + 2 * d) + ' ' + b + ',' + y + '" fill="none" stroke="#8792A8" stroke-width="1"/>'; for (i = 0; i < m; i++) { p = (i + .5) / m; x = a + (b - a) * p; s += '<path d="M' + pn(x - 4.6) + ',' + pn(y + 4 * d * p * (1 - p)) + ' h9.2 l-4.6,9 Z" fill="' + FL[i % 6] + '"/>'; } return s; }
  K.PartyHall = function (x, y) { var p = Q(x, y, 92, 50); return P.room(x, y, RW.U, RW.V, RW.H, P.T.navy, flags(-98, 98, 5, 5, 18), P.view(-34, 26, 56, 42, 3, { green: 1 }) + flags(-56, 56, 6, 4, 10), [-62, 72, -44, 24]) + P.plant(p[0], p[1]); };
  // things on the back wall of PartyHall, with the same origin. TicketBoard {done: how many tickets are ready, m: how many tickets}
  K.TicketBoard = function (x, y, o) {
    o = o || {}; var i, s = P.hang(-88, 24, 84, 46, 2) + r(-88, 24, 84, 46, '#D9C3A2', { s: 1, rx: 2 }) + r(-85, 27, 78, 40, '#EDE1CE', { rx: 1 }), m = o.m === undefined ? 3 : o.m;
    for (i = 0; i < m; i++) { var u = -81 + i * 25, d = i < (o.done || 0); s += r(u, 32, 20, 29, d ? '#DDEBDA' : '#fff', { s: 1, w: .6, rx: 1 }) + '<circle cx="' + (u + 10) + '" cy="33.6" r="1.7" fill="' + FL[i] + '"/><path d="M' + (u + 4) + ',42 h12 M' + (u + 4) + ',47 h9" stroke="#9FB0CC" stroke-width="1.8" stroke-linecap="round"/>' + (d ? '<path d="M' + (u + 5.4) + ',54 l3.4,3.4 l6,-7" fill="none" stroke="#5E8B6A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' : ''); }
    return '<g transform="' + onU(x, y, RW.V, RW.H) + '">' + s + '</g>';
  };
  K.HallClock = function (x, y, o) { o = o || {}; var a = (o.a || 0) * Math.PI / 180, i, t = ''; for (i = 0; i < 12; i++) { var q = i * Math.PI / 6; t += 'M' + pn(34 + Math.sin(q) * 13) + ',' + pn(42 - Math.cos(q) * 13) + ' L' + pn(34 + Math.sin(q) * 10.8) + ',' + pn(42 - Math.cos(q) * 10.8); } return '<g transform="' + onU(x, y, RW.V, RW.H) + '"><circle cx="35.4" cy="44" r="17.4" fill="#1B2B4D" fill-opacity=".16"/><circle cx="34" cy="42" r="17" fill="#2C4273"/><circle cx="34" cy="42" r="14.8" fill="#fff"/>' + P.stroke(t, '#8F9CB4', 1.1) + P.stroke('M34,42 V31', '#2C4273', 2) + P.stroke('M34,42 L' + pn(34 + Math.sin(a) * 8) + ',' + pn(42 - Math.cos(a) * 8), '#C07F6E', 2) + '</g>'; };
  // a long table with the people who sit behind it. o.who: up to three Figures; o.box: the cash box (open: its lid is up); o.note: a note on it
  K.MeetTable = function (x, y, o) {
    o = o || {}; var L = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, s = P.shadow(x, y, -56, 56, -16, 15), leg = function (u, v) { return box(x, y, u, u + 4, v, v + 4, 0, 25, L); }, a;
    s += leg(-52, 9) + leg(48, 9);
    (o.who || []).map(function (w, i) { return [w, i]; }).reverse().forEach(function (q) { var p = Q(x, y, -34 + q[1] * 32, 17); if (q[0]) s += '<g transform="translate(' + pn(p[0]) + ' ' + pn(p[1] + 11) + ')">' + K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, q[0], { flip: 1 })) + '</g>'; });
    s += leg(-52, -13) + leg(48, -13) + box(x, y, -56, 56, -16, 15, 25, 28, OAK);
    (o.papers || [-34, -2, 30]).forEach(function (u, i) { a = Q(x, y, u, -4, 28.2); s += K.Sheet(a[0], a[1], { s: .42, c: FL[i] }); });
    return s;
  };
  // a cash box; o.open: the lid is up and shows notes and coins
  K.CashBox = function (x, y, o) {
    o = o || {}; var C = { t: '#7F97BE', l: '#5B7195', r: '#46597F' }, s = P.shadow(x, y, -17, 17, -12, 12), i, q;
    if (o.open) s += box(x, y, -16, 16, 9, 11, 12, 34, C, { w: .8 });
    s += box(x, y, -16, 16, -11, 11, 0, 14, C, { w: .8 });
    if (o.open) { s += box(x, y, -14, 14, -9, 9, 13.4, 14.2, { t: '#36425C', l: '#36425C', r: '#36425C' }, { w: .5 }) + box(x, y, -12, 0, -7, 7, 14.2, 17, { t: '#C9DAC7', l: '#93AB90', r: '#748D72' }, { w: .5 }); for (i = 0; i < 3; i++) { q = Q(x, y, 7, -4 + i * 4, 15); s += '<ellipse cx="' + pn(q[0]) + '" cy="' + pn(q[1]) + '" rx="4" ry="2.2" fill="#E6D5BC" stroke="#B59A73" stroke-width=".7"/>'; } }
    else s += box(x, y, -4, 4, -3, 3, 14, 17, { t: '#C3D3E8', l: '#A9BEDC', r: '#8DA3C4' }, { w: .7 });
    q = Q(x, y, 0, -11, 7); return s + '<circle cx="' + pn(q[0]) + '" cy="' + pn(q[1]) + '" r="2.3" fill="#E6D5BC" stroke="#36425C" stroke-width=".6"/>';
  };

  var at = function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; }, GRAD = { s: bold + ';fill:#4C7A57' }, BADT = { s: bold + ';fill:#8E4636' };
  k.h = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, GOODT: GRAD, BADT: BADT,
    // a pencil; (x, y): its tip, l: its length, a: 0 = it stands on the tip, more = it leans to the right
    pencil: function (x, y, l, a) { var f = l / 60; return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + f + ')" stroke="#3B3328" stroke-width="1.2" stroke-linejoin="round"><path d="M0,0 L-5,-13 H5 Z" fill="#F1DFC4"/><path d="M-5,-13 V-50 H5 V-13 Z" fill="#E3B95B"/><path d="M1.600,-13.600 V-49.400 H4.400 V-13.600 Z" fill="#C99A3C" stroke="none"/><path d="M-5,-50 V-54 H5 V-50 Z" fill="#C5CCD8"/><path d="M-5,-54 V-58 Q-5,-61 -2,-61 H2 Q5,-61 5,-58 V-54 Z" fill="#CF8172"/><path d="M0,0 L-2,-5 H2 Z" fill="#2B2B2F" stroke="none"/></g>'; },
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
