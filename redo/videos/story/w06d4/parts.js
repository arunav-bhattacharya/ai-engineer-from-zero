/* The helpers of this video: a list of costs, receipts, an envelope, ids, flat cards.
   No new object. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, onU = P.onU, shadow = P.shadow, line = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', WOOD = { t: '#B98A6A', l: '#A5785A', r: '#855C44' };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };

  var A = { x: 330, y: 404, f: 1.22 }, at = function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; };
  var SINGER = { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'short', skin: '#A97C5F', skinD: '#946A50', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' };
  var OTHER = { top: '#C48C7D', topD: '#A06F60', hair: '#C2A27E', cut: 'pony', wears: 'tee', pants: '#4A5568', pantsD: '#3A4456' };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, A: A, SINGER: SINGER, OTHER: OTHER,
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    small: function (x, y, s, a) { return k.note(x, y, s, a); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // an id in the letters of code; (x, y): its left edge and its middle. The width is t.iw(id)
    iw: function (id) { return id.length * 13.8 + 22; },
    id: function (x, y, id, o, bad) { return part('<rect class="card" x="' + x + '" y="' + (y - 19) + '" width="' + t.iw(id) + '" height="38" rx="8"' + (bad ? ' style="fill:#F4E2DD;stroke:' + RED + '"' : '') + '/><text class="mono" x="' + (x + 11) + '" y="' + (y + 8) + '"' + (bad ? ' style="fill:#8E4636"' : '') + '>' + id + '</text>', KP(o)); },
    // the list of costs: columns cost, amount, number of the receipt
    LX: 650, LW: 530,
    list: function (y, h, o, x, w) { return t.paper(x || t.LX, y, w || t.LW, h, 'Travel costs', '#84749B', o); },
    cost: function (y, a, b, o, x, w) { x = x || t.LX; w = w || t.LW; return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 29) + '" width="' + (w - 24) + '" height="42" rx="8"/>' + text(x + 26, y, a) + text(x + 212, y, b, { a: 'end' }), KP(o)); },
    // the number of a receipt in a circle
    num: function (x, y, s, o, c) { return part('<circle class="card" cx="' + x + '" cy="' + y + '" r="17"' + (c ? ' style="stroke:' + c + ';stroke-width:2.2"' : '') + '/>' + text(x, y + 8.2, s, { a: 'middle', s: bold }), KP(o)); },
    // a receipt from near: a till slip with a number. (x, y): its left upper corner, 146 wide, 128 high
    slip: function (x, y, no, a, b, o, z) {
      var d = 'M0,6 a6,6 0 0 1 6,-6 H140 a6,6 0 0 1 6,6 V122', i; for (i = 0; i < 12; i++) d += ' l-6.08,' + (i % 2 ? -7 : 7) + ' l-6.08,' + (i % 2 ? 7 : -7);
      return part('<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><path class="pick" d="' + d + ' Z" fill="#fff" stroke="#AEB8CB" stroke-width="1.5" stroke-linejoin="round" filter="url(#lift)"/>' + text(16, 36, a) + text(130, 74, b, { a: 'end', s: bold }) + '<path d="M16,92 H98 M16,104 H74" stroke="#D3D8E3" stroke-width="4" stroke-linecap="round"/>' + (no ? '<circle cx="122" cy="28" r="15" fill="#E3EAF6" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(122, 36.2, no, { a: 'middle', s: bold }) : '') + '</g>', KP(o));
    },
    // a large envelope: its back first, then the slips, then t.envF in front. w wide, h high
    envB: function (x, y, w, h, o) { return part('<path d="M' + x + ',' + (y + 12) + ' L' + (x + w / 2) + ',' + (y - 40) + ' L' + (x + w) + ',' + (y + 12) + ' Z" fill="#E2C89E" stroke="#B08F5E" stroke-width="1.5" stroke-linejoin="round"/>', KP(o)); },
    envF: function (x, y, w, h, o, s) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" style="fill:#EFDCBB;stroke:#B08F5E;stroke-width:1.5"/><path d="M' + (x + 5) + ',' + (y + 4) + ' L' + (x + w / 2) + ',' + (y + h * .56) + ' L' + (x + w - 5) + ',' + (y + 4) + '" fill="none" stroke="#CDB183" stroke-width="1.4" stroke-linecap="round"/>' + (s ? text(x + w / 2, y + h - 18, s, { a: 'middle' }) : ''), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    // small squares, cols in a row: bad(i) marks one
    grid: function (x, y, m, cols, bad, o, z, from) { var s = '', i; z = z || 26; for (i = 0; i < m; i++) s += part('<rect x="' + (x + (i % cols) * (z + 5)) + '" y="' + (y + Math.floor(i / cols) * (z + 5)) + '" width="' + z + '" height="' + z + '" rx="5" fill="' + (bad(i) ? '#EBC9BF' : '#E3EBE2') + '" stroke="' + (bad(i) ? '#A06353' : '#93AB90') + '" stroke-width="' + (bad(i) ? 2 : 1.2) + '"/>', KP(Object.assign({}, o, { wait: from + i * 12 }))); return s; },
    man: function (x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, SINGER, f)) + (tag ? label(x, y + 40, tag) : ''), o); }
  };
  // two columns: a part of the comparison, and the real part. R: [left, right, a small line, sentence, word left, word right, colour]
  t.pairs = function (R, h1, h2) {
    var w = k.work, s = '', X = 96, X2 = 560, H = Math.min(100, 500 / R.length), y = function (i) { return 200 + i * H; };
    s += w.txt(X + 20, 140, h1, { on: 0 }, w.B) + w.txt(X2 + 24, 140, h2, { on: 0 }, w.B);
    R.forEach(function (q, i) { var Y = y(i);
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (Y - 40) + '" width="332" height="80" rx="16"/><rect class="sheet" x="' + X + '" y="' + (Y - 34) + '" width="320" height="68" rx="12"/>' + text(X + 24, Y + 8, q[0]), w.KP({ on: i ? q[3] : 0, now: [q[3] + q[4]], wait: i ? q[4] : 0 }));
      s += w.ar('M430,' + Y + ' H532', [544, Y], { on: q[3], wait: q[5] }) + part('<rect class="hl" x="' + (X2 - 6) + '" y="' + (Y - 40) + '" width="636" height="80" rx="16"/><rect x="' + X2 + '" y="' + (Y - 34) + '" width="624" height="68" rx="12" fill="' + q[6] + '"/>' + text(X2 + 24, Y + 8, q[1], w.B) + text(X2 + 240, Y + 8, q[2]), w.KP({ on: q[3], now: [q[3] + q[5]], wait: q[5] })); });
    return s;
  };
  k.o4 = t;
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };

})();
