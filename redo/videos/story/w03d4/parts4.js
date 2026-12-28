/* The parts of the steps that calculate chances (7, 8, 9, 14 and 15; the numbers of labs/w03/schema_block.py). One reply line and one table, always at the same place. One kind of piece has one colour:
   words violet, the digit 1 blue, the digit 4 teal, null ochre. */
(function () {
  var k = KIT, w = k.work, KP = w.KP, part = k.part, text = k.text, n = k.nums, C = n.C, L = k.when, bold = 'font-weight:650';
  var mix = function (a, b) { return Object.assign({}, a, b); }, PC = { about: C.violet, maybe: C.violet, 'not given': C.violet, 1: C.blue, 4: C.teal, 'null': C.ochre };
  var b = k.sb = {
    PC: PC, mix: mix,
    // one piece of a reply: a block with code letters. c: its colour, or 0 for a piece that stands there already
    piece: function (x, y, W, s, c, o, H) { H = H || 52; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - H / 2 - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="14"/><rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="10" fill="' + (c || '#E7ECF5') + '"/><text class="mono" x="' + (x + W / 2) + '" y="' + (y + 7) + '" text-anchor="middle" style="font-weight:600;fill:' + (c ? '#fff' : '#1F2A44') + '">' + s + '</text>', KP(o)); },
    // the reply, piece by piece: [text, x, width]
    R: [['{', 230, 46], ['"amount"', 282, 136], [':', 424, 46], ['1', 476, 52], ['2', 534, 46], ['0', 586, 46], ['.', 638, 46], ['5', 690, 46], [',', 742, 46], ['"pay_date"', 794, 162], [':', 962, 46], ['…', 1014, 46], ['}', 1066, 46]], RY: 144,
    put: function (i, c, o) { var q = b.R[i]; return b.piece(q[1], b.RY, q[2], q[0], c, o); },
    slot: function (x, W, s, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (b.RY - 32) + '" width="' + (W + 12) + '" height="64" rx="14"/><rect class="own" x="' + x + '" y="' + (b.RY - 26) + '" width="' + W + '" height="52" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, b.RY + 8.2, s || '?', { a: 'middle', s: bold }), KP(o)); },
    reply: function (m, o) { var s = w.txt(96, b.RY + 8, 'The reply', { on: 0 }, w.B); for (var i = 0; i < m; i++) s += b.put(i, 0, o || { on: 0 }); return s; },
    // the table: the piece, its chance, what the schema says, what is left, the division, the new chance
    table: function (names) { return n.table({ x: 96, y: 196, w: 1088, head: 50, rh: 52, rows: names.map(function () { return ''; }), cols: [{ t: 'Piece', x: 28 }, { t: 'Chance', x: 216, w: 96 }, { t: 'The schema', x: 366, w: 150 }, { t: 'Left', x: 580, w: 80 }, { t: 'Left ÷ sum', x: 716, w: 150 }, { t: 'New chance', x: 922, w: 110 }] }); },
    names: function (T, names, o, now) { return names.map(function (q, r) { return b.piece(T.X(0), T.Y(r), 144, q, PC[q], mix(typeof o === 'function' ? o(r) : o, { now: (now || [])[r] || [] }), 40); }).join(''); },
    cell: function (T, r, c, W, v, col, o) { var x = T.mid(c) - W / 2, y = T.Y(r); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 25) + '" width="' + (W + 12) + '" height="50" rx="13"/>' + n.chip(x, y, W, v, col, 40), KP(o)); },
    // what the schema says about a piece
    ok: function (T, r, o) { return part(k.tick(T.X(2) + 10, T.Y(r)) + text(T.X(2) + 34, T.Y(r) + 8.2, 'Can come', w.G), KP(o)); },
    no: function (T, r, o) { return part(k.xmark(T.X(2) + 10, T.Y(r)) + text(T.X(2) + 34, T.Y(r) + 8.2, 'Blocked', w.BAD), KP(o)); },
    div: function (T, r, s, o) { return part('<rect class="hl" x="' + (T.X(4) + 4) + '" y="' + (T.Y(r) - 24) + '" width="142" height="48" rx="10"/>' + text(T.mid(4), T.Y(r) + 8.4, s, { a: 'middle' }), KP(o)); },
    sum: function (T, v, o) { return T.sum(3, v, o); },
    // one bar for all chances together: [name, share, options]
    strip: function (x, y, W, q) { var p = 0; return q.map(function (z) { var a = x + W * p / 100, v = W * z[1] / 100; p += z[1]; if (!z[0]) return ''; return part('<rect class="hl" x="' + (a - 4) + '" y="' + (y - 24) + '" width="' + (v + 8) + '" height="48" rx="11"/><rect class="own" x="' + (a + 1.5) + '" y="' + (y - 18) + '" width="' + (v - 3) + '" height="36" rx="8" fill="' + (z[3] || PC[z[0]]) + '"/>' + (v < k.tw(z[0]) + 14 ? '' : text(a + v / 2, y + 8.2, z[0], { a: 'middle', s: bold + ';fill:' + (z[3] ? '#4A5876' : '#fff') })), KP(z[2])); }).join(''); },
    open: function (x, y, W, s, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 24) + '" width="' + (W + 12) + '" height="48" rx="12"/><rect class="own" x="' + x + '" y="' + (y - 18) + '" width="' + W + '" height="36" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 8.2, s, { a: 'middle', s: bold }), KP(o)); }
  };
})();
