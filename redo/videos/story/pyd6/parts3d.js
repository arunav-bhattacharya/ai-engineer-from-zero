/* The 3D things of this film: solid pieces, and the thick keyboard with its keys (d.board). */
(function () {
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
  // a thick keyboard with solid keys. f.key(letter, down): the pose of a key; f.press(letter, a): the key goes down and up again
  d.board = function (p, P, fs) {
    var G = 64, ROWS = ['qwertyui', 'asdfghjk', 'zxcvbnm'], OFF = [0, 24, 54], W = 8 * G + 66, H = 4 * G + 40, f = { P: P }, all = [], x0 = -W / 2 + 22 + G / 2, y0 = -H / 2 + 20 + G / 2;
    ROWS.forEach(function (r, j) { r.split('').forEach(function (l, i) { all.push([l, x0 + OFF[j] + i * G, y0 + j * G, 54]); }); }); all.push(['_', x0 + 3.5 * G, y0 + 3 * G, 300]);
    var hot = { m: 1, a: 1, s: 1, k: 1 };
    f.html = function (more) { return '<div class="a d3" id="' + p + '">' + d.piece(p + 'b', W, H, 34, 24, 'white', '') + all.map(function (q) { return d.piece(p + '_' + q[0], q[3], 54, 26, 12, 'sky', q[0] === '_' ? '' : c(q[0].toUpperCase(), fs || 38)); }).join('') + (more || '') + '</div>'; };
    f.key = function (l, dn) { var q = all.filter(function (z) { return z[0] === l; })[0]; return { x: q[1], y: q[2], z: dn ? 14 : 30 }; };
    f.rest = function (P2) { v.move(p, false, [[0, P2 || P]]); v.move(p + 'b', false, [[0, {}]]); all.forEach(function (q) { v.move(p + '_' + q[0], false, [[0, f.key(q[0])]]); }); };
    f.press = function (l, at) { var L0 = [].concat(at), w = [[0, f.key(l)]]; L0.forEach(function (a) { w.push([a, f.key(l), 'ease-out'], [a + 110, f.key(l, 1)], [a + 190, f.key(l, 1), 'ease-in'], [a + 330, f.key(l)]); }); v.move(p + '_' + l, true, w); };
    f.type = function (word, a, dt) { var m = {}; word.split('').forEach(function (l, i) { (m[l] = m[l] || []).push(a + i * dt); }); Object.keys(m).forEach(function (l) { f.press(l, m[l]); }); };
    return f;
  };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
