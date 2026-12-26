/* The 3D things of this film: solid pieces, and the thick board with two sides (d.board). */
(function () {
  KIT.CAST.Mia = { top: '#6F87B0', topD: '#58709A', hair: '#5A3A28', cut: 'bob', wears: 'hoodie', skin: '#E2BFA4', skinD: '#C79E82', pants: '#465069', pantsD: '#394259' };
  var k = KIT, v = k.studio, d = k.d3 = {}, B = v.BLOCK, c = function (s, z, f) { return '<div class="a" style="inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:' + (z || 26) + 'px;line-height:1.15;font-weight:700;white-space:nowrap;color:' + (f || '#1B2438') + '"><span class="t">' + s + '</span></div>'; };
  d.CAM = [2600, '50% 40%'];
  d.piece = function (id, w, h, dep, r, c, inner) {
    c = B[c] || c; var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i;
    for (i = dep; i > 1; i -= 4) s += '<div class="lay" style="border-radius:' + r + 'px;background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="border-radius:' + r + 'px;background:' + v.face(c, 172) + ';box-shadow:inset 0 1.300px 0 rgba(255,255,255,.6),inset 0 0 0 1.600px rgba(122,148,198,.55)"></div>' + (inner || '') + '</div>';
  };
  // state 0 (the title, before the first sentence) takes the first pose of the moves of sentence 1, so that nothing stands there, vanishes and comes again
  d.go = function (n, rest, moves) {
    var g = {}, i, first = function (f) { var mv = v.move; v.move = function (id, m, w) { mv(id, false, [[0, w[0][1]]]); }; try { f(); } finally { v.move = mv; } };
    for (i = 0; i <= n; i++) (function (b) { g[b] = function (mv) { rest(b); if (!b && moves[1]) first(moves[1]); if (mv && moves[b]) moves[b](); }; })(i); return g;
  };
  // a thing changes its colour on its way: at `at` ms the first one is gone and the second one goes on at the same place. No opacity, so both keep their thickness
  d.swap = function (id, id2, way, at) {
    var i, q, j = way.length - 1, mix, a, b, f, e = v.IO; for (i = 0; i < way.length - 1; i++) if (at >= way[i][0] && at < way[i + 1][0]) j = i;
    a = way[j]; b = way[Math.min(j + 1, way.length - 1)]; f = b[0] > a[0] ? (at - a[0]) / (b[0] - a[0]) : 0; f = f * f * (3 - 2 * f); mix = Object.assign({}, a[1]); for (q in b[1]) if (typeof b[1][q] === 'number') mix[q] = (a[1][q] === undefined ? b[1][q] : a[1][q]) + (b[1][q] - (a[1][q] === undefined ? b[1][q] : a[1][q])) * f;
    v.move(id, true, way.slice(0, j + 1).concat([[at, mix], [at + 1, Object.assign({}, mix, { s: .001 })]])); v.move(id2, true, [[0, Object.assign({}, mix, { s: .001 })], [at, Object.assign({}, mix, { s: .001 })], [at + 1, mix, v.OUT]].concat(way.slice(j + 1)));
  };
  // a thick board on a foot, with a front and a back. face(id, colour): a side; o.back: 1 the back side. The board is p + 'b', so v.move(p + 'b', ... ry) turns it
  d.board = function (p, P, front, back) {
    var W = 430, H = 250, D = 46, f = { P: P };
    var side = function (id, c, inner) { return d.piece(p + id, W - 34, H - 34, 6, 18, c, inner); }, foot = d.piece(p + 'n', 44, 70, 30, 8, 'sky', '') + d.piece(p + 'f', 220, 104, 18, 24, 'sky', '');
    f.wrap = function () { return '<div class="a d3" id="' + p + '">' + foot + '<div class="a d3" id="' + p + 'b">' + d.piece(p + 'm', W, H, D, 26, 'white', '') + front.map(function (q, i) { return side('a' + i, q[0], q[1]); }).join('') + back.map(function (q, i) { return side('z' + i, q[0], q[1]); }).join('') + '</div></div>'; };
    f.F = function (m) { return Object.assign({ x: 0, y: 0, z: 7 }, m); }; f.Z = function (m) { return Object.assign({ x: 0, y: 0, z: -D - 7, ry: 180 }, m); };
    f.rest = function (o) { o = o || {}; var a = function (id, q, y) { v.move(p + id, false, [[0, y ? q : Object.assign({}, q, { o: 0 })]]); }; v.move(p, false, [[0, o.P || P]]); a('n', { y: H / 2 + 28, z: -10 }, 1); a('f', { y: H / 2 + 62, z: 14, rx: 90 }, 1); a('b', { ry: o.turn || 0, z: D / 2 }, 1); a('m', {}, 1); front.forEach(function (q, i) { a('a' + i, f.F(), !o.turn && i === (o.a || 0)); }); back.forEach(function (q, i) { a('z' + i, f.Z(), !!o.turn && i === (o.b || 0)); }); };
    // at half of the turn the front goes and the back comes: both stand on their edge then
    f.turn = function (from, to, a, ms, ia, ib) { var h = a + ms / 2, S = function (q, z) { return Object.assign({}, q, { s: z }); }; v.move(p + 'a' + (ia || 0), true, [[0, f.F()], [h, f.F()], [h + 1, S(f.F(), .001)]]); v.move(p + 'z' + (ib || 0), true, [[0, S(f.Z(), .001)], [h, S(f.Z(), .001)], [h + 1, f.Z()], [h + 20, f.Z()]]); v.move(p + 'b', true, [[0, { ry: from, z: D / 2 }], [a, { ry: from, z: D / 2 }, v.IO], [a + ms, { ry: to, z: D / 2 }]]); };
    return f;
  };
  d.big = function (n, t, col) { return '<div class="a" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:' + col + '"><div style="font-size:78px;line-height:1;font-weight:760;white-space:nowrap"><span class="t">' + n + '</span></div><div style="font-size:32px;font-weight:700;white-space:nowrap"><span class="t">' + t + '</span></div></div>'; };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
