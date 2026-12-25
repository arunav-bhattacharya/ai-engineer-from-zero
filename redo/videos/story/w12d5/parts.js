/* The helpers of this video: flat cards, people, the office with the cheque (k.a1.office), the bank (k.a1.bank) and the cheque from the front (k.a1.cheque). Objects: objects-law.js (LawFirm, LawyerDesk), objects-print.js (ShopCounter), CashBook, BankHouse */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, cyl = P.cyl, onU = P.onU, onV = P.onV, ln = P.stroke, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E';
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, ln: ln,
    // people of the car story: they have no name
    MAKER: { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' },
    TRIPS: { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' },
    BUILD: { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'tee', pants: '#5B6478', pantsD: '#4A5265' },
    BOSS: { top: '#84749B', topD: '#6B5C82', hair: '#8C7A6B', cut: 'bob', wears: 'blazer', pants: '#465069', pantsD: '#394259' },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, h) { return part((h ? halo(x, y, h[0], h[1]) : '') + draw(name, x, y, z, f || {}), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"' + (c ? ' style="fill:' + c + '"' : '') + '/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    bar: function (x, y, w, h, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(6, w / 2) + '" fill="' + c + '"/>', KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  // the assistant (F2), the clerk of the bank (F1) and the other user (HOST) have no name
  t.HOST = { top: '#8C7A5E', topD: '#71624A', hair: '#5A4A42', cut: 'short', beard: 1, skin: '#D2A384', skinD: '#B98A6C', wears: 'shirt', pants: '#4E5A52', pantsD: '#3F4942' };
  t.F1 = { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'jumper', pants: '#4A5265', pantsD: '#3B4254' };
  t.F2 = { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' };
  // a small cheque that lies flat in a room
  K.SmallCheque = function (x, y) { var q = function (u, v) { return Q(x, y, u, v, .4); }; return P.face([q(-13, -7), q(13, -7), q(13, 7), q(-13, 7)], '#F7FAF5', { w: .9 }) + P.face([q(-13, -7), q(13, -7), q(13, -4.2), q(-13, -4.2)], '#A9BAD4', { w: .6 }) + ln('M' + q(-10, 0).join(',') + ' L' + q(3, 0).join(',') + ' M' + q(-10, 4).join(',') + ' L' + q(-2, 4).join(','), '#8793AC', 1); };
  var place = function (x, y, z) { t.at = function (u, v, h) { var q = Q(0, 0, u, v, h || 0); return [x + z * q[0], y + z * q[1]]; }; };
  // the office of Zoe: f = { zoe: times, help: times, desk: times, cheque: options of the cheque on the desk }
  t.office = function (x, y, z, f) {
    place(x, y, z); var a = t.at(34, 34), d = t.at(34, 2), c = t.at(24, 1, 28), p = t.at(-30, -44);
    return part(k.under(x, y, 134, 78, z) + draw('LawFirm', x, y, z), KP({ on: 0 })) + t.fig(t.F2, a[0], a[1], z * 1.05, { on: 0, now: f.help || [] }, { pose: 'type' }) + part(draw('LawyerDesk', d[0], d[1], z), { on: 0, now: f.desk || [] }) + part(draw('SmallCheque', c[0], c[1], z), KP(f.cheque || { on: 0 })) + t.fig(k.CAST.Zoe, p[0], p[1], z * 1.05, { on: 0, now: f.zoe || [] }, {});
  };
  // the bank: f = { clerk: times, book: times, cheque: options of the cheque on the counter }
  t.bank = function (x, y, z, f) {
    place(x, y, z); var a = t.at(4, 30), d = t.at(4, -6), b = t.at(-14, -6, 38), c = t.at(24, -6, 38);
    return part(k.under(x, y, 100, 70, z) + draw('Room', x, y, z, { tone: 'blue', door: 0 }), KP({ on: 0 })) + t.fig(t.F1, a[0], a[1], z * 1.05, { on: 0, now: f.clerk || [] }, { pose: 'type' }) + part(draw('ShopCounter', d[0], d[1], z * 1.12), { on: 0, now: f.desk || [] }) + part(draw('CashBook', b[0], b[1], z * .8), { on: 0, now: f.book || [], cls: 'keep' }) + part(draw('SmallCheque', c[0], c[1], z), KP(f.cheque || { on: 0 }));
  };
  // the cheque from the front, 470 x 230. f: the options of num, name, amount, date, sign; now: the times of the frame
  t.cheque = function (x, y, f, now, on) {
    var g = function (s, o) { return o ? part(s, KP(o)) : ''; }, L = '#9FB0CC', hl = function (a, b, w) { return '<rect class="hl" x="' + (x + a) + '" y="' + (y + b) + '" width="' + w + '" height="42" rx="7"/>'; }, rule = function (a, b, w) { return '<path d="M' + (x + a) + ',' + (y + b) + ' h' + w + '" stroke="' + L + '" stroke-width="1.8"/>'; };
    return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="484" height="244" rx="15"/><rect x="' + x + '" y="' + y + '" width="470" height="230" rx="10" fill="#FBFCF8" stroke="#A9BAD4" stroke-width="2"/><path d="M' + x + ',' + (y + 48) + ' V' + (y + 10) + ' a10,10 0 0 1 10,-10 H' + (x + 460) + ' a10,10 0 0 1 10,10 V' + (y + 48) + ' Z" fill="#DCE5F4"/>' + text(x + 20, y + 32, 'Cheque', B) + text(x + 20, y + 92, 'Pay') + rule(80, 98, 214) + text(x + 20, y + 142, 'Date') + rule(80, 148, 164) + '<rect x="' + (x + 316) + '" y="' + (y + 66) + '" width="134" height="44" rx="6" fill="#fff" stroke="' + L + '" stroke-width="1.8"/>' + text(x + 20, y + 200, 'Signed') + rule(104, 206, 222), KP({ on: on || 0, now: now || [] }))
      + g(hl(330, 4, 126) + text(x + 450, y + 32, 'No. 1042', { a: 'end', s: bold }), f.num) + g(hl(74, 62, 220) + text(x + 88, y + 92, 'City Power', B), f.name) + g(hl(322, 67, 122) + text(x + 383, y + 95, '$235.07', { a: 'middle', s: bold }), f.amount) + g(hl(74, 112, 170) + text(x + 88, y + 142, 'due date', B), f.date)
      + g('<path d="M' + (x + 112) + ',' + (y + 178) + ' h38 l-34,24 q26,-6 40,2 q4,-18 14,-14 q8,8 -6,14 q22,2 26,-12 q-12,2 -8,10 q10,8 30,-8 q20,-10 44,4" fill="none" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>', f.sign);
  };
  // a state on a coloured field: PENDING, EXPIRED
  t.state = function (x, y, s, c, o) { var w = k.tw(s) + 34; return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (y - 27) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="38" rx="8" fill="#fff" stroke="' + c + '" stroke-width="2.4"/>' + text(x, y + 4, s, { a: 'middle', s: bold }), KP(o)); };
  // a server box with its name; a small rounded word
  t.srv = function (x, y, name, o) { return part('<rect class="hl" x="' + (x - 88) + '" y="' + (y - 58) + '" width="176" height="116" rx="14"/><rect class="sheet" x="' + (x - 82) + '" y="' + (y - 52) + '" width="164" height="104" rx="10"/>' + k.icon('serve', x, y - 16, 1.3) + text(x, y + 34, name, { a: 'middle', s: bold }), KP(o)); };
  t.pill = function (x, y, s, c, o) { var w = k.tw(s) + 26; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 24) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + x + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="9" fill="' + c + '"/>' + text(x + w / 2, y + 7, s, { a: 'middle' }), KP(o)); };
  k.a1 = t;
})();
