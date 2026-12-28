/* The parts of the calculations (steps 7, 8 and 11 to 18). One thing has one colour in the whole film: k.TC the tokens (Start, Fresh, Today, Warm, others), k.WC the words of the small example. */
(function () {
  var k = KIT, t = k.work, KP = t.KP, part = k.part, text = k.text, n = k.nums, C = n.C, L = k.when, bold = 'font-weight:650', BIG = bold + ';font-size:26px';
  k.TC = [C.blue, C.teal, '#9DBCEB', '#C9D3E4', '#A9B5CB'];
  k.WC = { hot: C.ochre, good: C.violet, blue: '#6F7E98', Start: C.blue, Fresh: C.teal, Today: '#9DBCEB', Warm: '#C9D3E4' };
  var mix = function (a, b) { return Object.assign({}, a, b); };
  var c4 = k.c4 = {
    BAR: [['Start', 37], ['Fresh', 20], ['Today', 14], ['Warm', 6.5], ['All others', 22.5]],
    // the tray of the bar with its five blocks (steps 7 and 8). path(i): how block i comes
    tray: function (id, y, o, path) {
      var X = 96, W = 1088, h = 66, at = X, COL = ['blue', ['#7DB2B4', '#69A0A2', '#5A8F91', '#487779', '#FFFFFF'], 'sky', 'white', 'slate'];
      return k.d3({ id: id, P: { x: 640, y: y, rx: -14 }, W: W + 14, H: h + 18, g: { d: 56, r: 18, e: 6 }, o: o, cam: [2600, '50% 30%'], n: 10, items: c4.BAR.map(function (q, i) { var v = W * q[1] / 100, x = at + v / 2 - 640; at += v; return { k: 't' + i, t: q[0], w: v - 5, h: h - 6, c: COL[i], f: { d: 44, r: 11, fs: i === 3 ? 20 : 24 }, x: x, y: 0, z: -8, path: path(i) }; }) });
    },
    px: function (v) { return 96 + 1088 * v / 100; },
    // a number below the bar with its small line
    mark: function (v, y, o, t0) { return part('<path d="M' + c4.px(v) + ',' + (y - 24) + ' v10" stroke="#8793AC" stroke-width="2.5" stroke-linecap="round"/><rect class="hl" x="' + (c4.px(v) - (v === 100 ? 38 : 30)) + '" y="' + (y - 13) + '" width="60" height="34" rx="9"/>' + text(c4.px(v) - (v === 100 ? 8 : 0), y + 12, t0 || v, { a: 'middle', s: bold }), KP(o)); },
    // a number in the field (r, c) of a table: pale, or in the colour of its word. It has a light of its own
    cell: function (T, r, c, w, v, col, o) { var x = T.mid(c) - w / 2, y = T.Y(r); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 26) + '" width="' + (w + 12) + '" height="52" rx="13"/>' + n.chip(x, y, w, v, col, 40), KP(o)); },
    // the names of the rows with the colour of the word
    dots: function (T, X, L0, o) { return L0.map(function (w, r) { return part('<rect class="own" x="' + (X + 24) + '" y="' + (T.Y(r) - 9) + '" width="18" height="18" rx="5" fill="' + k.WC[w] + '"/>', KP(typeof o === 'function' ? o(r) : o)); }).join(''); },
    // the text that goes on: The soup is ?
    soup: function (o, slot) { var a = k.words(96, 136, ['The', 'soup', 'is'], { gap: 7, pad: 22 }), e = a[2]; return a.map(function (q) { return part(q.s, KP(o)); }).join('') + part(k.slot(e.x + e.w + 7, 136, 64, '?'), KP(mix(o, slot))); },
    // the bar that must be full: an empty strip
    full: function (y, o) { return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="1100" height="60" rx="14"/><rect class="own" x="96" y="' + y + '" width="1088" height="48" rx="10" fill="#F6F9FE" stroke="#4680DB" stroke-width="2" stroke-dasharray="7 6"/>' + text(640, y + 32, 'All chances together: 100%', { a: 'middle', s: bold }), KP(o)); },
    // two words that share one bar: the share of the first one from 0 to 1
    pair: function (x, y, w, v, A, Z, o) { var a = w * v; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="56" rx="13"/>' + [[x, a, A], [x + a, w - a, Z]].map(function (z) { return '<rect class="own" x="' + (z[0] + 1.5) + '" y="' + y + '" width="' + (z[1] - 3) + '" height="44" rx="8" fill="' + k.WC[z[2]] + '"/>' + (z[1] < 80 ? '' : text(z[0] + z[1] / 2, y + 30, z[2], { a: 'middle', s: bold + ';fill:#fff' })); }).join(''), KP(o)); },
    // a small bar on a line with a zero in the middle: x = the place of zero, u = units for 1
    side: function (x, y, v, u, col, o) { var w = Math.abs(v) * u; return part('<rect class="hl' + (v < 0 ? ' hbad' : '') + '" x="' + ((v < 0 ? x - w : x) - 5) + '" y="' + (y - 22) + '" width="' + (w + 10) + '" height="44" rx="10"/><rect class="own" x="' + (v < 0 ? x - w : x) + '" y="' + (y - 16) + '" width="' + w + '" height="32" rx="6" fill="' + (v < 0 ? C.clay : col) + '"/>', KP(o)); },
    axis: function (x, y0, y1, o) { return part('<path d="M' + x + ',' + y0 + ' V' + y1 + '" stroke="#4A5876" stroke-width="2.5"/>' + text(x, y0 - 10, '0', { a: 'middle', s: bold }), KP(o)); },

    // ---- steps 14 and 15: the scores as steps of a ladder at the left, the table of two pairs at the right
    LY: function (v) { return 446 - 80 * v; },
    ladder: function () { return part('<path d="M140,' + (c4.LY(3) - 4) + ' V' + c4.LY(0) + '" stroke="#C3CAD8" stroke-width="4" stroke-linecap="round"/>' + text(140, 140 + 8, 'Score', { a: 'middle', s: bold }), KP({ on: 0 })) + [3, 2, 1, 0].map(function (v) { return part('<rect class="sheet" x="106" y="' + (c4.LY(v) - 21) + '" width="68" height="42" rx="10"/>' + text(140, c4.LY(v) + 9, v, { a: 'middle', s: BIG }), KP({ on: 0 })); }).join(''); },
    rung: function (id, w, v, o) { var y = c4.LY(v); return part('<g id="' + id + '"><rect class="hl" x="198" y="' + (y - 24) + '" width="104" height="48" rx="12"/><path d="M178,' + y + ' h24" stroke="' + k.WC[w] + '" stroke-width="4" stroke-linecap="round"/><rect class="own" x="204" y="' + (y - 18) + '" width="92" height="36" rx="9" fill="' + k.WC[w] + '"/>' + text(250, y + 8.2, w, { a: 'middle', s: bold + ';fill:#fff' }) + '</g>', KP(mix({ cls: 'keep plain' }, o))); },
    gap: function (id, a, b, t0, o) { var p = c4.LY(a), q = c4.LY(b); return part('<g id="' + id + '"><path d="M310,' + p + ' h10 V' + q + ' h-10" fill="none" stroke="#4680DB" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><rect class="hl" x="326" y="' + ((p + q) / 2 - 22) + '" width="58" height="44" rx="10"/>' + text(355, (p + q) / 2 + 9, t0, { a: 'middle', s: BIG }) + '</g>', KP(o)); },
    // T: the table; val(...) puts a line that lies below two columns, as 7.4 ÷ 2.7 = 2.7
    two: function () { return n.table({ x: 400, y: 172, w: 784, head: 52, rh: 57, rows: ['hot', 'good', 'Gap', 'Hot ÷ good'], cols: [{ t: 'Word', x: 56 }, { t: 'Score', x: 196, w: 74 }, { t: 'e to the power', x: 316, w: 90 }, { t: 'Score', x: 502, w: 74 }, { t: 'e to the power', x: 622, w: 90 }] }); },
    val: function (T, r, side, a, v, o, o2, c, wide) { wide = wide || 0; var x = (T.mid(side) + T.mid(side + 1)) / 2, y = T.Y(r); return part('<rect class="hl" x="' + (x - 100 - wide) + '" y="' + (y - 25) + '" width="' + (218 + wide) + '" height="50" rx="10"/>' + text(x + 22, y + 8.4, a + ' =', { a: 'end' }), KP(o)) + part(n.chip(x + 34, y, 76, v, c, 40), KP(mix(o, mix({ now: [] }, o2)))); },
    open: function (T, r, side, o) { var x = (T.mid(side) + T.mid(side + 1)) / 2; return part('<rect class="own" x="' + (x + 34) + '" y="' + (T.Y(r) - 19) + '" width="76" height="38" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + 72, T.Y(r) + 8.2, '?', { a: 'middle', s: bold }), KP(o)); },

    // ---- steps 16 to 18: one table with three temperatures, and below it four lines of a calculation, always at the same place
    temps: function () { return n.table({ x: 96, y: 112, w: 1088, head: 52, rh: 52, rows: ['1', '0.2', '1.5'], cols: [{ t: 'Temperature', x: 36 }, { t: 'Score of Start', x: 260, w: 90 }, { t: 'Score of Fresh', x: 480, w: 90 }, { t: 'Gap', x: 680, w: 90 }, { t: 'Chance of Start', x: 860, w: 110 }] }); },
    ROW: function (i) { return 400 + 54 * i; },
    // one line: a name at the left, and the calculation from x
    line: function (i, name, items, o, x, nx) { return t.txt(nx || 96, c4.ROW(i) + 8.2, name, o) + n.eq(x || 420, c4.ROW(i), items, o); }
  };
  c4.mix = mix;
})();
