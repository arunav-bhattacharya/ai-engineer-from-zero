/* The helpers of this video: flat cards, rows, models, and places in 3D. New objects: ClubRoom (the room of a sports club with cups on a shelf), TalkRoom (a room for interviews), CloseDesk (a desk with the person behind it), ClubBook (an open or closed book for the cash) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';

  var onU = P.onU, r = P.r, pn = P.n, OAK = P.OAK, FL = ['#8DA3C4', '#C48C7D', '#93AB90'], RW = { U: 104, V: 62, H: 100 };
  // the room of a sports club: a shelf with three cups, a pennant and a picture of the team on the back wall
  function cup(x, y, z, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-7,-20 H7 C7,-10 4,-7 1.6,-6 V-3 H5 V0 H-5 V-3 H-1.6 V-6 C-4,-7 -7,-10 -7,-20 Z" fill="' + c + '" stroke="#8A7A5E" stroke-width=".6"/><path d="M-7,-17 C-12,-17 -11,-10 -5,-10 M7,-17 C12,-17 11,-10 5,-10" fill="none" stroke="' + c + '" stroke-width="1.8"/></g>'; }
  K.ClubRoom = function (x, y) {
    var p = Q(x, y, 92, 50), w = P.hang(-60, 50, 84, 5, 3) + cup(-46, 50, 1, '#D8C6A4') + cup(-18, 50, 1.25, '#C5CEDB') + cup(10, 50, 1, '#D9B9A0') + r(-60, 50, 84, 5, OAK.t, { s: 1, rx: 1 });
    w += P.hang(44, 18, 42, 32, 2) + r(44, 18, 42, 32, '#fff', { s: 1, rx: 2 }) + r(47, 21, 36, 26, '#DCE6DA', { rx: 1 }) + [54, 65, 76].map(function (u, i) { return '<circle cx="' + u + '" cy="30" r="3.4" fill="#B98B6C"/><path d="M' + (u - 5) + ',44 v-6 q0,-4 5,-4 q5,0 5,4 v6 Z" fill="' + ['#6E86AB', '#6E86AB', '#6E86AB'][i] + '"/>'; }).join('');
    return P.room(x, y, RW.U, RW.V, RW.H, P.T.sage, w, P.view(-34, 26, 56, 42, 3, { green: 1 }), [-62, 72, -44, 24]) + P.plant(p[0], p[1]);
  };
  // a room for interviews: a board with a simple chart on the back wall
  K.TalkRoom = function (x, y) {
    var p = Q(x, y, 92, 50), w = P.hang(-52, 18, 92, 48, 2) + r(-52, 18, 92, 48, '#CBD2DF', { s: 1, rx: 2 }) + r(-49, 21, 86, 42, '#fff', { rx: 1 }) + P.stroke('M-40,30 h30 M-40,37 h22 M-40,44 h26', '#C3CAD8', 2) + [10, 17, 22].map(function (h, i) { return r(4 + i * 10, 56 - h, 6, h, ['#C3D3E8', '#8DA3C4', '#5B7195'][i], { rx: 1 }); }).join('');
    return P.room(x, y, RW.U, RW.V, RW.H, P.T.plum, w, P.view(-34, 26, 56, 42, 3, {}), [-62, 72, -44, 24]) + P.plant(p[0], p[1]);
  };
  // a desk with the person behind it. o.who
  K.CloseDesk = function (x, y, o) {
    o = o || {}; var p = Q(x, y, -2, 18), s = P.shadow(x, y, -52, 52, -15, 15);
    if (o.who) s += '<g transform="translate(' + pn(p[0]) + ' ' + pn(p[1] + 9) + ')">' + K.Figure(0, 0, Object.assign({ pose: 'type' }, o.who)) + '</g>';
    return s + box(x, y, -48, 48, -11, 12, 0, 25, { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }) + box(x, y, -52, 52, -14, 14, 25, 28, OAK);
  };
  // a book for the cash. o.closed; o.line: the last line is new (green)
  K.ClubBook = function (x, y, o) {
    o = o || {}; var C = { t: '#8E4F45', l: '#7A4239', r: '#683830' };
    if (o.closed) return box(x, y, -11, 11, -9, 9, 0, 1, C, { w: .6 }) + box(x, y, -10.4, 10.4, -8.4, 8.4, 1, 4, { t: '#fff', l: '#F1EEE8', r: '#DDD8CE' }, { w: .5 }) + box(x, y, -11, 11, -9, 9, 4, 5, C, { w: .6 });
    var W = { t: '#fff', l: '#F1EEE8', r: '#DDD8CE' }, s = box(x, y, -21, 21, -11.5, 11.5, 0, 1, C, { w: .6 }) + box(x, y, -20, -.6, -10.5, 10.5, 1, 2.8, W, { w: .5 }) + box(x, y, .6, 20, -10.5, 10.5, 1, 2.8, W, { w: .5 }), i, j, a, b;
    for (j = 0; j < 2; j++) for (i = 0; i < 4; i++) { if (j && i === 3 && !o.line) continue; a = Q(x, y, (j ? 3 : -17.5), 7 - i * 4.6, 2.9); b = Q(x, y, (j ? 17.5 : -3), 7 - i * 4.6, 2.9); s += '<path d="M' + pn(a[0]) + ',' + pn(a[1]) + ' L' + pn(b[0]) + ',' + pn(b[1]) + '" stroke="' + (j && i === 3 ? '#4C8A5C' : '#9FB0CC') + '" stroke-width="' + (j && i === 3 ? 2.2 : 1.4) + '" stroke-linecap="round"/>'; }
    return s;
  };
  // a long table with the people who sit behind it. o.who: up to three Figures; o.box: the cash box (open: its lid is up); o.note: a note on it
  K.MeetTable = function (x, y, o) {
    o = o || {}; var L = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, s = P.shadow(x, y, -56, 56, -16, 15), leg = function (u, v) { return box(x, y, u, u + 4, v, v + 4, 0, 25, L); }, a;
    s += leg(-52, 9) + leg(48, 9);
    (o.who || []).map(function (w, i) { return [w, i]; }).reverse().forEach(function (q) { var p = Q(x, y, -34 + q[1] * 32, 17); if (q[0]) s += '<g transform="translate(' + pn(p[0]) + ' ' + pn(p[1] + 11) + ')">' + K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, q[0], { flip: 1 })) + '</g>'; });
    s += leg(-52, -13) + leg(48, -13) + box(x, y, -56, 56, -16, 15, 25, 28, OAK);
    (o.papers || [-34, -2, 30]).forEach(function (u, i) { a = Q(x, y, u, -4, 28.2); s += K.Sheet(a[0], a[1], { s: .42, c: FL[i] }); });
    return s;
  };  // a cash box; o.open: the lid is up and shows notes and coins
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


/* The helpers of this video: parts of a place, flat cards, a terminal, message chips. No new object. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E', FILL = { q: ['#DCE5F4', '#8DA3C4'], a: ['#E1ECE2', '#8FB296'], bad: ['#F4E2DD', RED], off: ['#F3F2EE', '#C3CAD8'], sum: ['#E2DAEA', '#84749B'], w: ['#fff', '#C3CAD8'] };
  var glow = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, NAVY: NAVY, GREEN: GREEN, at: at, FILL: FILL,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // options in a short form: sentence, word, the sentences of the highlight, the end
    o: function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; },
    // ---- places. R: { x, y, f, U, V }
    room: function (name, R, o, f) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(name, R.x, R.y, R.f, f), KP(o)); },
    thing: function (name, R, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 40) * R.f, (hw || 40) * .46 * R.f)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 28 * R.f, 13 * R.f)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z) + draw(name, x, y, z, f || {}), o); },
    // ---- flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(glow(m.x, y, m.w, m.h, 16) + m.s, KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(glow(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(glow(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // a message chip: kind q, a, bad, off, sum, w; dash: it is gone
    chip: function (x, y, w, s, kind, o, f) { f = f || {}; var c = FILL[kind], h = f.h || 42; return part(glow(x, y, w, h, 13) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (f.dash ? 'none' : c[0]) + '" stroke="' + c[1] + '" stroke-width="1.5"' + (f.dash ? ' stroke-dasharray="6 6"' : '') + '/>' + text(f.mid ? x + w / 2 : x + 16, y + h / 2 + 8.2, s, f.mid ? { a: 'middle', s: f.s } : { s: f.s }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); }, cut: function (x, y, o) { return part(k.cross(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  // a number in a circle, a sheet with two lines, the dos and don'ts, a row of small squares: one square is one request
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', k.work.KP(o)); };
  // a sheet with a name and one line under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 42 > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), k.work.KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), k.work.KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), k.work.KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  k.squares = function (x, y, n, col, z, c, o, dt, w0) { var s = '', i; for (i = 0; i < n; i++) s += part('<rect x="' + (x + i % col * (z + 6)) + '" y="' + (y + Math.floor(i / col) * (z + 6)) + '" width="' + z + '" height="' + z + '" rx="' + z / 4 + '" fill="' + c + '"/>', k.work.KP(Object.assign({}, o, { wait: (w0 || 0) + i * (dt || 40) }))); return s; };
  k.w = t;
})();

