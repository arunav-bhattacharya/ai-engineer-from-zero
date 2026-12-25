/* The 3D things of this film: solid pieces, and the chip with its holes (d.chip): the blocks are the questions of the users (d.q). */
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
  // a thick chip that lies on the table, with cols x rows holes. It has small metal feet. f.hole(i, z): the pose of a block in hole i; f.line(i): a place in front of the chip
  d.chip = function (p, cols, rows, P, C, inner) {
    var G = 104, W = cols * G + 40, H = rows * G + 40, f = { P: P, W: W, H: H, C: C || 'blue' }, s = '', i, hx = function (i) { return ((i % cols) - (cols - 1) / 2) * G; }, hy = function (i) { return (Math.floor(i / cols) - (rows - 1) / 2) * G; };
    var hole = function (i) { return '<div class="a" style="left:' + (W / 2 + hx(i) - 43) + 'px;top:' + (H / 2 + hy(i) - 43) + 'px;width:86px;height:86px;border-radius:16px;background:linear-gradient(165deg,#C3D3EE,#E3ECFA);box-shadow:inset 0 5px 9px rgba(38,70,130,.34),inset 0 0 0 1.500px rgba(90,122,184,.5);transform:translateZ(1px)"></div>'; };
    for (i = 0; i < rows * 2 + 1; i++) s += d.piece(p + 'h' + i, W + 40, 13, 9, 4, 'sand', '');
    for (i = 0; i < cols * 2 + 1; i++) s += d.piece(p + 'w' + i, 13, H + 40, 9, 4, 'sand', '');
    s += d.piece(p + 'b', W, H, 44, 26, 'white', Array.from({ length: cols * rows }, function (q, i) { return hole(i); }).join('') + (inner || ''));
    f.wrap = function (more) { return '<div class="a d3" id="' + p + '">' + s + (more || '') + '</div>'; };
    f.hole = function (i, m) { return Object.assign({ x: hx(i), y: hy(i), z: 30 }, m); };
    f.line = function (i, m) { return Object.assign({ x: 104 - i * 104, y: H / 2 + 88, z: 0 }, m); };
    f.rest = function (o) { v.move(p, false, [[0, o || P]]); v.move(p + 'b', false, [[0, { z: 0 }]]); for (var i = 0; i < rows * 2 + 1; i++) v.move(p + 'h' + i, false, [[0, { y: (i - rows) * (H - 60) / (rows * 2), z: -22 }]]); for (i = 0; i < cols * 2 + 1; i++) v.move(p + 'w' + i, false, [[0, { x: (i - cols) * (W - 60) / (cols * 2), z: -22 }]]); };
    return f;
  };
  // a block for a hole: a question of one user
  d.q = function (id, col, t, z) { return d.piece(id, 74, 74, 42, 14, col, c(t || '?', z || 40, col === 'clay' || col === 'blue' ? '#fff' : 0)); };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
