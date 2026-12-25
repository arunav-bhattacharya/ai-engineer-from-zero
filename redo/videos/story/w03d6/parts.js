/* The places of this video: the tea shop at the left, the page of the cash book at the right, and the flat things of a prompt. Objects: objects-tea.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, bold = 'font-weight:650', B = { s: bold };
  var F = 1.5, CX = 334, CY = 412, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var KEEPER = { hair: '#8C9099', glasses: 1, top: '#7C6A5E', topD: '#65564C' };
  // what stands in the book: text, amount, balance; and the balance after the change in line one
  var BOOK = [['Start of the day', '100', 100, 90], ['Green tea', '+ 40', 140, 130], ['Black tea', '+ 25', 165, 155], ['Paper bags', '− 15', 150, 140], ['Tea for an office', '+ 60', 210, 200], ['Mint tea', '+ 20', 230, 220], ['New sale', '+ 12', 242, 232]];
  var PX = 650, PY = 106, PW = 540, RY = function (i) { return 232 + i * 45; }, AX = PX + 372, BX = PX + 512;
  var IN = '#8DA3C4', QC = NAVY, AC = '#93AB90', SYS = '#B9B1A3';
  k.t3 = {
    B: B, bold: bold, at: at, F: F, KEEPER: KEEPER, BOOK: BOOK, RY: RY, AX: AX, BX: BX, PX: PX, IN: IN, QC: QC, AC: AC, SYS: SYS,
    shop: function (o, f) { var c = at(-72, -14); return part(draw('TeaShop', CX, CY, F, f || { hour: 180, min: 0 }) + draw('TeaCounter', c[0], c[1], F), Object.assign({ cls: 'keep' }, o)); },
    keeper: function (o) { var p = at(38, 2); return k.solid(draw('BookTable', p[0], p[1], F, { who: KEEPER }), o, halo(p[0], p[1] + 6, 78, 38)); },
    kate: function (o, f) { var p = at(-22, -34); return k.solid(draw('Figure', p[0], p[1], F, Object.assign({}, k.CAST.Kate, f)), o, halo(p[0], p[1], 36, 18)); },
    tagKate: function (o) { var p = at(-22, -34); return part(label(0, 612, 'Kate', [p[0], p[1] + 3], { left: 160, from: [196, 592] }), o); },
    tagKeeper: function (o) { var p = at(38, 2); return part(label(0, 612, 'Bookkeeper', [p[0] - 30, p[1] - 2], { left: 262, from: [320, 592] }), o); },
    // the page of the book: the head, and one line of it
    page: function (o, t) { return part(k.paper(PX, PY, PW, 448, t || 'Cash book', '#5B7195') + text(AX, 200, 'Amount', { a: 'end', c: 'k' }) + text(BX, 200, 'Balance', { a: 'end', c: 'k' }), Object.assign({ cls: 'keep' }, o)); },
    row: function (i, o, f) { var y = RY(i), r = BOOK[i]; f = f || {}; return part('<rect class="hl" x="' + (PX + 12) + '" y="' + (y - 21) + '" width="' + (PW - 24) + '" height="42" rx="7"/>' + text(PX + 26, y + 8.2, r[0]) + (f.amount === 0 ? '' : text(AX, y + 8.2, r[1], { a: 'end' })) + (f.balance === 0 ? '' : text(BX, y + 8.2, String(r[f.after ? 3 : 2]), { a: 'end', s: bold })), Object.assign({ cls: 'keep' }, o)); },
    cell: function (x, i, t, c, o) { return part(text(x, RY(i) + 8.2, t, { a: 'end', s: bold + (c ? ';fill:' + c : '') }), Object.assign({ cls: 'keep' }, o)); },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 16, t || 'Model')), o); },
    tile: function (cx, cy, t, o) { o = o || {}; var w = o.w || k.tw(t) + 28, c = o.c || '#8793AC'; return '<rect class="hl" x="' + (cx - w / 2 - 5) + '" y="' + (cy - 27) + '" width="' + (w + 10) + '" height="54" rx="12"/><rect x="' + (cx - w / 2) + '" y="' + (cy - 22) + '" width="' + w + '" height="44" rx="8" fill="' + (o.f || '#fff') + '" stroke="' + c + '" stroke-width="' + (o.c ? 2 : 1.3) + '"/>' + (t ? text(cx, cy + 8.2, t, { a: 'middle', s: o.b ? bold : '' }) : ''); },
    row2: function (x, L2, g) { return L2.map(function (t) { var w = k.tw(t) + 28, c = x + w / 2; x += w + (g || 10); return { t: t, x: c, w: w }; }); },
    strip: function (cx, y, w, seed) { var d = '', i, m = Math.max(3, Math.floor((w - 14) / 9)), x = cx - m * 4.5; for (i = 0; i < m; i++) d += 'M' + (x + 4.5 + i * 9) + ',' + (y - 5 - (i * 37 * seed + 11) % 13) + ' V' + (y + 5 + (i * 53 * seed + 7) % 12) + ' '; return '<rect class="hl" x="' + (cx - w / 2 - 5) + '" y="' + (y - 29) + '" width="' + (w + 10) + '" height="58" rx="12"/><rect x="' + (cx - w / 2) + '" y="' + (y - 24) + '" width="' + w + '" height="48" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.3"/><path d="' + d + '" stroke="#5E9698" stroke-width="3.6" stroke-linecap="round"/>'; },
    bar: function (x, y, w, v, c, h, bg) { h = h || 24; return (bg === 0 ? '' : '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="#EEF0F4"/>') + '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + Math.max(3, w * v) + '" height="' + h + '" rx="' + Math.min(5, w * v / 2) + '" fill="' + c + '"/>'; },
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="9" rx="4.5" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    // one block of a prompt: a wide box with its name
    block: function (x, y, w, h, t, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/><rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + text(x + 26, y + h / 2 + 8.2, t, { s: f.b ? bold : '' }), Object.assign({ cls: 'keep' }, o)); },
    small: function (x, y, t, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; }
  };
})();
