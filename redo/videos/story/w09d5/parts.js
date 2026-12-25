/* The helpers of this video and the world of Rosa. YarnBall, WoolBasket, KnitHat and KnitRoom are copies from w07d2.
   New objects (PRO.K): KnitChair (a person who knits in an armchair), KnitWork (the blanket from near, on two needles), FoldedBlanket, ClothBag */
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

  // ---- the colours of the blanket, from row to row, and the first letters of their names on the pattern
  var ROWS = ['blue', 'sand', 'teal', 'brick', 'plum'], LINE = function (c) { return mix(WOOL[c] || c, '#2B3A5C', .4); };
  // ---- a person in an armchair who knits a striped blanket and looks to the left. o.who: a Figure, o.tone: the chair
  K.KnitChair = function (x, y, o) {
    var c = T[o.tone || 'teal'], s = P.shadow(x, y, -17, 17, -16, 16) + box(x, y, -16, 16, -13, 14, 3, 17, { t: c.t, l: c.m, r: c.d }) + box(x, y, -16, 16, 8, 15, 17, 54, { t: c.t, l: c.g, r: c.d }) + box(x, y, -18, -13, -13, 9, 3, 27, { t: c.t, l: c.m, r: c.d });
    var f = '<g transform="translate(-1 17)">' + K.Figure(0, 0, Object.assign({ pose: 'type' }, o.who, { sit: 'legs' })) + '</g>', cs = ['teal', 'sand', 'blue', 'brick', 'plum', 'sand', 'teal', 'blue', 'sand'], i, N = cs.length, b = '', id = 'kc' + (K.KnitChair.n = (K.KnitChair.n || 0) + 1);
    // the blanket: from the needles over the knees and down to the floor
    var out = 'M5,-24 Q14,-27 24,-25 Q29,-22 29.4,-14 L30.5,6 Q31,11 27,12.4 Q16,16 7,13.4 Q3.6,12.6 3.6,8 L4,-14 Z';
    for (i = 0; i < N; i++) { var a = -26 + i * 4.7; b += '<path d="M0,' + n(a) + ' Q16,' + n(a - 2 + i * .55) + ' 34,' + n(a + .6) + ' V' + n(a + 5.6) + ' Q16,' + n(a + 3 + i * .55) + ' 0,' + n(a + 5) + ' Z" fill="' + WOOL[cs[i]] + '"/>'; }
    f += '<defs><clipPath id="' + id + '"><path d="' + out + '"/></clipPath></defs><path d="' + out + '" fill="none" stroke="#5B6B88" stroke-width="1.6" stroke-linejoin="round"/><g clip-path="url(#' + id + ')">' + b + '<path d="M20,-26 Q25,-8 24,14 L34,14 V-28 Z" fill="#1F2A44" fill-opacity=".1"/><path d="M8,-20 Q6,0 8,14" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="2" fill="none"/></g>';
    f += ln('M8,-22.6 L27,-31 M25,-22.6 L9.6,-31.6', '#8A6A48', 1.5) + '<circle cx="27" cy="-31" r="1.3" fill="#8A6A48"/><circle cx="9.6" cy="-31.6" r="1.3" fill="#8A6A48"/>';
    return s + '<g transform="translate(' + n(x) + ' ' + n(y - 2) + ') scale(-1 1)">' + f + '</g>' + box(x, y, 13, 18, -13, 9, 3, 27, { t: c.t, l: c.m, r: c.d });
  };
  // ---- the blanket from near: rows with stitches, the newest row at the top. (x, y): the middle of its upper edge; o.w: width, o.h: the height of a row
  //      stripe(i, colour, from, to): one row, i = 0 is the last full row, -1 is the row above it; from and to are shares of the width
  var W0 = 420, H0 = 34;
  function stripe(x, y, i, c, a, b, o) {
    o = o || {}; var w = o.w || W0, h = o.h || H0, m = Math.round(w / 21), st = w / m, x0 = x - w / 2 + Math.round(a * m) * st, x1 = x - w / 2 + Math.round(b * m) * st, y0 = y + i * h, col = WOOL[c], d = '', q, l = mix(col, '#FFFFFF', .42), k2 = LINE(c);
    for (q = x0; q < x1 - 1; q += st) d += 'M' + n(q + 2.6) + ',' + n(y0 + 5) + ' L' + n(q + st / 2) + ',' + n(y0 + h - 6) + ' L' + n(q + st - 2.6) + ',' + n(y0 + 5) + ' ';
    return '<rect x="' + n(x0) + '" y="' + n(y0) + '" width="' + n(x1 - x0) + '" height="' + (h + .6) + '" rx="3" fill="' + col + '" stroke="' + k2 + '" stroke-width=".9"/>' + ln(d, l, 4.4, .85) + ln(d, k2, .8, .4);
  }
  function needle(x0, y0, x1, y1) { return ln('M' + x0 + ',' + y0 + ' L' + x1 + ',' + y1, '#7F5C3A', 10) + ln('M' + x0 + ',' + y0 + ' L' + x1 + ',' + y1, '#CDA477', 7.4) + ln('M' + x0 + ',' + (y0 - 1.6) + ' L' + x1 + ',' + (y1 - 1.6), '#E8CDA8', 1.8) + '<circle cx="' + x0 + '" cy="' + y0 + '" r="10" fill="#A97C52" stroke="#7F5C3A" stroke-width="1.4"/>'; }
  // the loops that hold the edge on a needle, from a to b (shares of the width)
  function loops(x, y, a, b, c, o) { o = o || {}; var w = o.w || W0, m = Math.round(w / 21), st = w / m, d = '', q; for (q = Math.round(a * m); q < Math.round(b * m); q++) d += 'M' + n(x - w / 2 + q * st + 4) + ',' + n(y + 5) + ' q-2,-20 ' + n(st / 2 - 4) + ',-20 q' + n(st / 2 - 2) + ',0 ' + n(st / 2 - 4) + ',20 '; return ln(d, LINE(c), 5.6) + ln(d, WOOL[c], 4); }
  // ---- a folded blanket with stripes; (x, y) the middle of its floor. o.n: layers
  K.FoldedBlanket = function (x, y, o) {
    o = o || {}; var i, s = P.shadow(x, y, -21, 21, -15, 15), L = [['blue', 0], ['sand', 1], ['teal', 2], ['brick', 3]], z = 0;
    for (i = 0; i < 4; i++) { var c = WOOL[L[i][0]]; s += box(x, y, -20 + i * .4, 20 - i * .4, -14, 14, z, z + 5, { t: mix(c, '#FFFFFF', .2), l: c, r: mix(c, '#2B3A5C', .22) }); z += 5; }
    s += [['blue', -14], ['sand', -7], ['teal', 0], ['plum', 7]].map(function (q) { var a = Q(x, y, q[1], -13.4, z + .2), b = Q(x, y, q[1] + 4, -13.4, z + .2), c1 = Q(x, y, q[1] + 4, 13.4, z + .2), d = Q(x, y, q[1], 13.4, z + .2); return '<path d="M' + a.map(n) + ' L' + b.map(n) + ' L' + c1.map(n) + ' L' + d.map(n) + ' Z" fill="' + WOOL[q[0]] + '"/>'; }).join('');
    return s;
  };
  // ---- a cloth bag with two handles. o.full: the blanket and the pattern look out of it
  K.ClothBag = function (x, y, o) {
    o = o || {}; var C = { t: '#D9CDB8', l: '#EFE6D6', r: '#CDBFA6' }, a = Q(x, y, -19, 9, 30), b = Q(x, y, 13, 9, 30), h = function (v, c) { var p = Q(x, y, -9, v, 30), q = Q(x, y, 9, v, 30); return ln('M' + n(p[0]) + ',' + n(p[1]) + ' C' + n(p[0] + 1) + ',' + n(p[1] - 26) + ' ' + n(q[0] - 1) + ',' + n(q[1] - 28) + ' ' + n(q[0]) + ',' + n(q[1]), c, 2.6); };
    var s = P.shadow(x, y, -19, 19, -10, 10) + h(10, '#B7A586');
    s += box(x, y, -19, 19, -10, 10, 0, 28, C) + box(x, y, -17, 17, -8.4, 8.4, 28, 28.4, { t: '#8F7D60', l: '#8F7D60', r: '#8F7D60' });
    if (o.full) s += box(x, y, -15, 15, -7, 7, 26, 33, { t: WOOL.sand, l: WOOL.teal, r: '#4C7C7E' }) + box(x, y, -15, 15, -7, 7, 33, 38, { t: WOOL.blue, l: WOOL.brick, r: '#A3695A' }) + (function () { var p = Q(x, y, 4, 5, 36); return '<g transform="' + P.onU(x, y, 5, 36) + '"><rect x="0" y="-13" width="13" height="16" rx="1" fill="#FFFDF5" stroke="#B9A888" stroke-width=".8"/>' + ln('M2.4,-9 h5 M2.4,-5.6 h5 M2.4,-2.2 h5', '#8793AC', 1) + ln('M9,-9.4 l1,1 l1.8,-2.2 M9,-6 l1,1 l1.8,-2.2', '#5C8A67', .9) + '</g>'; })();
    return s + '<g transform="' + P.onU(x, y, -10, 28) + '"><circle cx="0" cy="13" r="6.6" fill="' + WOOL.teal + '"/>' + ln('M-5.6,10.4 q5.6,5 11,-.6 M-6,14 q6,5 12,-.6 M-3,7.6 q-3,6 1,11', '#D5E6E5', .9) + '</g>' + h(-10, '#CDBFA6');
  };

  var CN = { teal: 'Green', sand: 'Cream', blue: 'Blue', plum: 'Purple', brick: 'Red' }, colour = function (i) { return ['brick', 'teal', 'sand', 'blue', 'plum'][i % 5]; };
  // rows of the blanket down from row number `top`, cnt rows
  function knit(x, y, top, cnt, w, h) { var s = '', i; for (i = 0; i < cnt; i++) s += stripe(x, y, i, colour(top - i), 0, 1, { w: w, h: h }); return s; }
  // the sister of Rosa: a story person without a name
  var SIS = { top: '#7D97B8', topD: '#637C9C', hair: '#B08D72', cut: 'bob', glasses: 1, wears: 'jumper', skin: '#C79A78', skinD: '#AF8262', pants: '#5A5468', pantsD: '#494457' };
  // a bandage on the hand of the far arm in the pose 'carry'
  var BAND = '<g transform="rotate(-16 14.6 -48)"><rect x="11.2" y="-51.2" width="7.2" height="6" rx="2" fill="#FFFFFF" stroke="#8F9CB4" stroke-width=".7"/><path d="M13.4,-51 v5.6 M15.8,-51 v5.6" stroke="#C3CAD8" stroke-width=".7"/></g>';
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, ln: ln, WOOL: WOOL, SIS: SIS, BAND: BAND, stripe: stripe, knit: knit, colour: colour, CN: CN, needle: needle, loops: loops, W0: W0, H0: H0,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    man: function (c, x, y, z, o, f) { return k.solid(draw('Figure', x, y, z, Object.assign({}, c, f)), o, halo(x, y, 30 * z, 14 * z)); },
    pic: function (name, x, y, z, o, f, h) { return part((h === 0 ? '' : halo(x, y, (h || 24) * z, (h || 24) * z * .46)) + draw(name, x, y, z, f || {}), KP(o)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, a, b) { return part(text(x, y, s, { a: a || 'start', s: b ? bold : '' }), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    // a card: the first line is bold, a coloured edge at the left
    card: function (x, y, w, rows, o, c) { rows = [].concat(rows); var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    model: function (x, y, z, id, o, name) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (name ? text(x, y + 74 * z + 26, name, { a: 'middle', s: bold }) : ''), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({}, o, { cls: 'draw keep' })); },
    // the pattern of Rosa: a cream sheet. rows: [number, colour of the wool, name]; the ticks are parts of their own
    pat: function (x, y, w, h, title, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" style="fill:#FFFDF5;stroke:#CDBFA6"/>' + text(x + 24, y + 40, title || 'Pattern', B) + '<path d="M' + (x + 24) + ',' + (y + 56) + ' H' + (x + w - 24) + '" stroke="#CDBFA6" stroke-width="1.4"/>', KP(o)); },
    prow: function (x, y, w, i, o, name) { var q = typeof i === 'number' ? [i, colour(i), CN[colour(i)]] : i; return part('<rect class="hl" x="' + (x + 10) + '" y="' + (y - 21) + '" width="' + (w - 20) + '" height="42" rx="7"/>' + text(x + 26, y + 8, name || 'Row ' + q[0]) + '<rect x="' + (x + 130) + '" y="' + (y - 13) + '" width="42" height="26" rx="6" fill="' + WOOL[q[1]] + '" stroke="' + LINE(q[1]) + '" stroke-width="1.2"/>' + text(x + 186, y + 8, q[2]) + '<rect x="' + (x + w - 54) + '" y="' + (y - 14) + '" width="28" height="28" rx="5" fill="#fff" stroke="#B9A888" stroke-width="1.4"/>', KP(o)); },
    ptick: function (x, y, w, o) { return part('<g transform="translate(' + (x + w - 40) + ' ' + y + ')">' + k.tick(0, 0) + '</g>', KP(o)); },
    pick: function (x, y, o) { return part('<g transform="translate(' + x + ' ' + y + ')">' + k.tick(0, 0) + '</g>', KP(o)); },
    dots: function (x, y, o) { return part('<g fill="#8793AC"><circle cx="' + x + '" cy="' + (y - 9) + '" r="3"/><circle cx="' + x + '" cy="' + y + '" r="3"/><circle cx="' + x + '" cy="' + (y + 9) + '" r="3"/></g>', KP(o)); },
    room: function (R, o) { return part(draw('KnitRoom', R.x, R.y, R.f, { chair: 0 }), KP(o)); }
  };
  k.r9 = t;
})();
