/* The helpers of this video and the hat shop of the comparison: a room with wool and hats, hats from near, stacks of hats on a long table, the record of one answer.
   New objects (PRO.K): KnitRoom, YarnBall, WoolBasket, KnitHat, HatStack, LongTable, HatTape. Also used: objects-shop.js (Parcel, PackTable), objects-post.js (ParcelBox), objects-home.js (Armchair) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, r = P.r, n = P.n, mix = P.mix, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; }, ln = P.stroke;
  var WOOL = { teal: '#5E9698', blue: '#8DA3C4', navy: '#4D659A', plum: '#A394B8', olive: '#8E9F66', brick: '#C07F6E', sand: '#D9C3A6', sage: '#93AB90' };

  // ---- a ball of wool; (x, y) is where it lies. o.c: colour, o.r: radius
  K.YarnBall = function (x, y, o) {
    o = o || {}; var R = o.r || 8, c = WOOL[o.c] || o.c || WOOL.teal, d = mix(c, '#2B3A5C', .34), l = mix(c, '#FFFFFF', .4), g = P.rg(x - R * .35, y - R * 1.4, R * 1.7, [[0, l], [.5, c], [1, mix(c, '#2B3A5C', .2)]]), cy = y - R, A = function (a, q, col) { return '<g transform="rotate(' + a + ' ' + n(x) + ' ' + n(cy) + ')">' + ln('M' + n(x - R * .9) + ',' + n(cy - R * q * .5) + ' Q' + n(x) + ',' + n(cy + R * q) + ' ' + n(x + R * .9) + ',' + n(cy - R * q * .5), col, Math.max(.6, R * .085), .75) + '</g>'; };
    return '<defs>' + g.d + '</defs>' + (o.flat ? '' : '<ellipse cx="' + n(x + R * .15) + '" cy="' + n(y) + '" rx="' + n(R * .95) + '" ry="' + n(R * .34) + '" fill="#1B2B4D" fill-opacity=".18"/>') + '<circle cx="' + n(x) + '" cy="' + n(cy) + '" r="' + R + '" fill="url(#' + g.id + ')" stroke="' + d + '" stroke-width="' + n(Math.max(.6, R * .07)) + '"/>' + A(-28, .62, d) + A(-28, .2, d) + A(-28, -.24, d) + A(58, .5, l) + A(58, .1, l);
  };
  // ---- a round basket with balls of wool and two needles. o.c: list of three colours
  K.WoolBasket = function (x, y, o) {
    o = o || {}; var c = o.c || ['brick', 'sand', 'blue'], s = P.shadow(x, y, -11, 11, -11, 11) + P.cyl(x, y, 0, 0, 12, 0, 15, { t: '#CDB38E', l: '#DCC6A4', r: '#AE9068' }, { r0: 10, in: '#8D7455' });
    s += ln('M' + n(x + 3) + ',' + n(y - 17) + ' L' + n(x + 13) + ',' + n(y - 39) + ' M' + n(x - 1) + ',' + n(y - 17) + ' L' + n(x + 4) + ',' + n(y - 42), '#A98862', 1.4) + '<circle cx="' + n(x + 13) + '" cy="' + n(y - 39) + '" r="1.6" fill="#8A6A48"/><circle cx="' + n(x + 4) + '" cy="' + n(y - 42) + '" r="1.6" fill="#8A6A48"/>';
    return s + K.YarnBall(x - 5, y - 12, { r: 7, c: c[0], flat: 1 }) + K.YarnBall(x + 6, y - 12.5, { r: 6.6, c: c[1], flat: 1 }) + K.YarnBall(x + .5, y - 9, { r: 6.4, c: c[2], flat: 1 }) + ln('M' + n(x - 11.6) + ',' + n(y - 13.4) + ' A12,6 0 0 0 ' + n(x + 11.6) + ',' + n(y - 13.4), '#B79A72', 2.4);
  };
  // ---- one knitted hat from the front, 100 wide and 106 high; (x, y) is the middle of its lower edge
  //      o.s: size, o.c: colour, o.torn: a broken seam, o.buttons: two wooden buttons (o.loose: one hangs on a thread), o.pom: 0 no pompom, o.far: without the fine lines, o.flat: no shadow
  function hat(o) {
    var c = WOOL[o.c] || o.c || WOOL.teal, d = mix(c, '#2B3A5C', .42), l = mix(c, '#FFFFFF', .36), s = '', i, g = P.lin(-46, 46, [[0, mix(c, '#2B3A5C', .16)], [.4, mix(c, '#FFFFFF', .12)], [.7, c], [1, mix(c, '#2B3A5C', .2)]]), h = P.lin(-49, 49, [[0, mix(c, '#2B3A5C', .06)], [.4, mix(c, '#FFFFFF', .34)], [.75, mix(c, '#FFFFFF', .12)], [1, mix(c, '#2B3A5C', .14)]]), w = o.far ? 2 : 1.3;
    s += '<defs>' + g.d + h.d + '</defs>' + (o.flat ? '' : '<ellipse cx="3" cy="0" rx="50" ry="8" fill="#1B2B4D" fill-opacity=".2" filter="url(#soft2)"/>');
    if (o.pom !== 0) { var p = P.rg(-5, -98, 24, [[0, '#FFFFFF'], [.6, '#F1ECE3'], [1, '#D3CABB']]), a = ''; for (i = 0; i < 20; i++) { var t = i * Math.PI / 10, q = i % 2 ? 16.4 : 14.6; a += (i ? ' L' : 'M') + n(q * Math.cos(t)) + ',' + n(-93 + q * Math.sin(t)); } s += '<defs>' + p.d + '</defs><path d="' + a + ' Z" fill="url(#' + p.id + ')" stroke="#A99E8C" stroke-width="' + w + '" stroke-linejoin="round"/>' + (o.far ? '' : ln('M-8,-98 l3,3 M2,-103 l1,4 M7,-94 l-4,1 M-3,-90 l1,-4 M-9,-89 l3,-2 M5,-86 l-2,-3', '#B9AE9C', 1)); }
    s += '<path d="M-44,-20 C-47,-56 -30,-82 0,-82 C30,-82 47,-56 44,-20 Z" fill="url(#' + g.id + ')" stroke="' + d + '" stroke-width="' + w + '"/>';
    if (!o.far) {
      for (i = -3; i <= 3; i++) s += ln('M' + n(i * 12.6) + ',-24 Q' + n(i * 13.6) + ',-58 ' + n(i * 3.4) + ',-80', d, 1, .34);
      for (i = -3; i < 3; i++) for (var j = 0; j < 6; j++) { var f = 1 - Math.pow(j / 7.2, 2.4), X = (i + .5) * 13 * f, Y = -30 - j * 8.4, z = 3.6 * f; s += ln('M' + n(X - z) + ',' + n(Y - 3.4) + ' L' + n(X) + ',' + n(Y) + ' L' + n(X + z) + ',' + n(Y - 3.4), j === 2 || j === 3 ? '#FFFFFF' : l, 1.5, j === 2 || j === 3 ? .85 : .6); }
    }
    s += '<path d="M-45,-27 Q0,-20 45,-27 Q50,-27 50,-21 L49,-4 Q48.6,1 44,1.4 Q0,7 -44,1.4 Q-48.6,1 -49,-4 L-50,-21 Q-50,-27 -45,-27 Z" fill="url(#' + h.id + ')" stroke="' + d + '" stroke-width="' + w + '"/>';
    for (i = -7; i <= 7; i++) if (!o.far || i % 3 === 0) s += ln('M' + n(i * 6.1) + ',' + n(-22.4 - Math.abs(i) * .3) + ' V' + n(2.4 - Math.abs(i) * .3), d, 1, .34);
    if (o.torn) s += '<path d="M22,3.6 L19,-8 L24,-16 L20,-26 L26,-38 L25,-50 L33,-39 L31,-27 L36,-17 L31,-8 L34,2.6 Z" fill="#FBFAF7" stroke="' + d + '" stroke-width="1.6" stroke-linejoin="round"/>' + ln('M22,-16 h5 M20,-8 h6 M35,-17 h-5 M31,-27 h-5 M20,-26 h5 M26,-38 h3 M32,-38 h-3', d, 1.3);
    if (o.buttons) { var bt = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="7.4" fill="#C79A6B" stroke="#7F5C3A" stroke-width="1.4"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="none" stroke="#A47A50" stroke-width="1"/><circle cx="' + (x - 1.7) + '" cy="' + y + '" r="1.1" fill="#6B4A2E"/><circle cx="' + (x + 1.7) + '" cy="' + y + '" r="1.1" fill="#6B4A2E"/>'; }; s += bt(-16, -11) + (o.loose ? ln('M16,-13 q5,8 2,15 t3,12', '#F4EFE6', 3) + ln('M16,-13 q5,8 2,15 t3,12', '#8A7A66', 1.3) + ln('M13,-15 l5,4 M18,-15 l-5,4', '#8A7A66', 1.3) + bt(21, 21) : bt(16, -11)); }
    return s;
  }
  K.KnitHat = function (x, y, o) { o = o || {}; return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + (o.s || 1) + ')">' + hat(o) + '</g>'; };
  // ---- hats that stand one in the other: the height shows the number. o.n, o.s, o.c: a list of colours, o.d: the step from hat to hat
  K.HatStack = function (x, y, o) { var s = '', i, z = o.s || .7, d = o.d || 11, c = o.c || ['teal', 'blue', 'sand', 'plum', 'olive', 'brick']; for (i = 0; i < o.n; i++) s += K.KnitHat(x + [0, 1.4, -1, .6, -1.6][i % 5], y - i * d, { s: z, c: c[i % c.length], flat: i > 0, pom: i === o.n - 1 ? 1 : 0, far: i < o.n - 1 }); return s; };
  // ---- a long table. o.U, o.V: half of its length and depth
  K.LongTable = function (x, y, o) { o = o || {}; var U = o.U || 120, V = o.V || 26, s = P.shadow(x, y, -U, U, -V, V), L = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }; [[-U + 4, V - 8], [U - 8, V - 8], [-U + 4, -V + 4], [U - 8, -V + 4]].forEach(function (p) { s += box(x, y, p[0], p[0] + 4, p[1], p[1] + 4, 0, 36, L); }); return s + box(x, y, -U, U, -V, V, 35, 39, OAK); };
  // ---- the room of Rosa: shelves with wool, hats on hooks, a window, a rug. o.chair: 0 without her armchair and her basket
  K.KnitRoom = function (x, y, o) {
    o = o || {}; var U = 118, V = 76, H = 100, g, w, s, i, j, cs = ['teal', 'blue', 'sand', 'brick', 'plum', 'olive', 'navy', 'sage'], q;
    g = r(-92, 14, 78, 66, '#E9DDCD', { s: 1, rx: 1.4 }) + [0, 1, 2].map(function (a) { return r(-89, 17 + a * 21, 72, 18, '#C9B494', { rx: 1 }); }).join('');
    for (i = 0; i < 3; i++) for (j = 0; j < 5; j++) if (i * 5 + j !== 8) g += K.YarnBall(-81.6 + j * 14.2, 34.6 + i * 21, { r: 6.4, c: cs[(i * 3 + j * 2 + (j > 2 ? 1 : 0)) % 8], flat: 1 });
    g += r(18, 16, 60, 44, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M19,59 V47 h10 v-6 h9 v9 h12 v-12 h10 v7 h17 V59 Z" fill="#BCD0DD"/><path d="M48,16 V60" stroke="#F7F5F1" stroke-width="2.4"/>' + r(15, 60, 66, 2.8, '#fff', { s: 1 });
    w = r(-50, 22, 78, 5, '#C9B08F', { s: 1, rx: 1 }) + [['brick', -38], ['blue', -11], ['sand', 16]].map(function (a) { return ln('M' + a[1] + ',26 v6', '#8A6A48', 1.6) + '<g transform="translate(' + a[1] + ' 53) scale(.21)">' + hat({ c: a[0], far: 1, flat: 1 }) + '</g>'; }).join('');
    s = P.room(x, y, U, V, H, T.teal, g, w, [-62, 74, -50, 30]);
    if (o.chair !== 0) { q = Q(x, y, -88, 34); s += K.Armchair(q[0], q[1], { empty: 1, tone: 'brick' }); q = Q(x, y, -92, -8); s += K.WoolBasket(q[0], q[1]); }
    return s;
  };
  // ---- a tape measure that lies straight below a hat, w wide, from one edge to the other
  K.HatTape = function (x, y, o) { var w = o.w || 200, s = '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="24" rx="4" fill="#F3E9D6" stroke="#A98862" stroke-width="1.3"/><rect x="' + (x - w / 2 - 5) + '" y="' + (y - 3) + '" width="9" height="30" rx="2" fill="#A9B2C4" stroke="#6B7690" stroke-width="1"/>', i, d = ''; for (i = 1; i < w / 9; i++) d += 'M' + n(x - w / 2 + i * 9) + ',' + y + ' v' + (i % 5 ? 7 : 13) + ' '; return s + ln(d, '#7F6A4C', 1.1); };

  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, R: { x: 338, y: 384, f: 1.3 }, ln: ln,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // Rosa: (x, y) her feet, z her size
    rosa: function (x, y, z, o, f) { return k.solid(draw('Figure', x, y, z, Object.assign({}, k.CAST.Rosa, f)), o, halo(x, y, 30 * z, 14 * z)); },
    pic: function (name, x, y, z, o, f, h) { return part((h === 0 ? '' : halo(x, y, (h || 24) * z, (h || 24) * z * .42)) + draw(name, x, y, z, f || {}), KP(o)); },
    // a hat from near with its halo
    hat: function (x, y, s, o, f) { return part('<ellipse class="halo" cx="' + x + '" cy="' + (y - 40 * s) + '" rx="' + 66 * s + '" ry="' + 66 * s + '"/>' + K.KnitHat(x, y, Object.assign({ s: s }, f)), KP(o)); },
    // a note that Rosa writes by hand: a small sheet with a strip of tape
    memo: function (x, y, s, o, w) { w = w || k.tw(s) + 44; return part('<rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - 32) + '" width="' + (w + 12) + '" height="64" rx="8"/><rect class="sheet" x="' + (x - w / 2) + '" y="' + (y - 26) + '" width="' + w + '" height="52" rx="3" style="fill:#FFFDF5;stroke:#CDBFA6"/><rect x="' + (x - 19) + '" y="' + (y - 33) + '" width="38" height="13" rx="2" fill="#DCE5F4" fill-opacity=".9"/>' + text(x, y + 11, s, { a: 'middle', s: bold }), KP(o)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // one third of the record of an answer: its small grey name and its lines
    third: function (x, y, w, h, icon, name, rows, o, now) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/>' + k.icon(icon, x + 32, y + 32) + t.small(x + 58, y + 39, name) + rows.map(function (q, i) { return text(x + 22, y + 78 + i * 33, q, i ? {} : B); }).join(''), KP(o)); },
    // the model as a small network with its name
    model: function (x, y, z, id, o, name) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (name ? text(x, y + 74 * z + 26, name, { a: 'middle', s: bold }) : ''), KP(o)); },
    sq: function (x, y, st, z, o) { return part(k.cell(x, y, st, z), KP(o)); }
  };
  // the owner of the shop: a person of the comparison, with no name
  t.owner = function (x, y, z, o, f) { return k.solid(draw('Figure', x, y, z, Object.assign({ top: '#6F8F6B', topD: '#587455', hair: '#A9A59D', cut: 'crop', pants: '#4A4F5E', pantsD: '#3B404D' }, f)), o, halo(x, y, 30 * z, 14 * z)); };
  t = k.r7 = Object.assign({}, k.work, t);
  // a sheet with two lines: a name and what it means
  t.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  t.big = function (x, y, s, o, a, z) { return part('<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 36) + 'px;font-weight:650">' + s + '</text>', KP(o)); };
  // a table of two columns with rules and reasons. list: [title, line, beat, word of the title, word of the line]
  t.rules = function (Y, H, dos, donts) {
    var s = '', W = 532, X = [96, 652], HD = 56;
    [['Do', '#E3EFE3', dos], ['Do not', '#F6E9E3', donts]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? c[2][0][2] : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? c[2][0][2] : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return s;
  };
})();
