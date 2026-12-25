/* The wall of the opening in the other steps: small solid blocks that stand in rows, turn over at a word, and fall. One block has up to three faces:
   'off' (no result yet), 'ok' (a tick) and 'bad' (a cross, clay). d.grid(prefix, n, cols, size, pitch, bad) gives the html and the functions that move it. */
(function () {
  var k = KIT, v = k.studio, d = k.d3 = {}, B = v.BLOCK;
  var sign = function (path, z) { return '<svg class="a" style="left:0;top:0" width="' + z + '" height="' + z + '" viewBox="0 0 30 30"><path d="' + path + '" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  d.TICK = 'M8.500 15.800l4.500 4.500L21.800 10.500'; d.CROSS = 'M10 10l10 10M20 10l-10 10';
  // a small solid piece with few layers, so that sixty of them stay light
  d.piece = function (id, w, h, dep, r, c, inner) {
    c = B[c] || c; var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i;
    for (i = dep; i > 1; i -= 4) s += '<div class="lay" style="border-radius:' + r + 'px;background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="border-radius:' + r + 'px;background:' + v.face(c, 172) + ';box-shadow:inset 0 1.300px 0 rgba(255,255,255,.55),inset 0 0 0 1px rgba(150,170,205,.28)"></div>' + (inner || '') + '</div>';
  };
  d.grid = function (p, n, cols, z, g, bad, o) {
    o = o || {}; var rows = Math.ceil(n / cols), r = z * .26, dep = o.d || 14, q = {}, has = {}, i, h = '';
    var KIND = { off: [o.off || 'slate', ''], ok: ['blue', sign(d.TICK, z)], bad: ['clay', sign(d.CROSS, z)] };
    for (i = 0; i < n; i++) (o.kinds || ['off', 'ok', 'bad']).forEach(function (t) { if (t === 'bad' && bad.indexOf(i) < 0) return; if (t === 'ok' && o.fixed && bad.indexOf(i) >= 0) return; has[t + i] = 1; h += d.piece(p + t + i, z, z, dep, r, KIND[t][0], KIND[t][1]); });
    q.html = '<div class="a d3" id="' + p + '">' + h + '</div>'; q.w = cols * g; q.h = rows * g;
    q.at = function (i, m) { return Object.assign({ x: (i % cols - (cols - 1) / 2) * g, y: (Math.floor(i / cols) - (rows - 1) / 2) * g, z: 0 }, m); };
    // a wrong one leans out of its row, so that it is seen without its colour
    q.pose = function (i, t) { return t === 'bad' ? q.at(i, { z: 16, rz: i % 2 ? 9 : -9, y: q.at(i).y + 3 }) : q.at(i); };
    var each = function (i, f) { ['off', 'ok', 'bad'].forEach(function (t) { if (has[t + i]) f(t); }); };
    q.rest = function (P, f) { v.move(p, false, [[0, P]]); for (var i = 0; i < n; i++) (function (i) { var now = f(i); each(i, function (t) { v.move(p + t + i, false, [[0, t === now ? q.pose(i, t) : q.at(i, { o: 0 })]]); }); })(i); };
    // block i turns over from one face to the other
    q.turn = function (mv, i, from, to, a) { if (!mv) return; var A = q.pose(i, from), Z = q.pose(i, to); v.move(p + from + i, true, [[0, A], [a, A, v.IN], [a + 130, Object.assign({}, A, { rx: 88, z: 22 })], [a + 131, Object.assign({}, A, { rx: 88, z: 22, s: .001 })]]); v.move(p + to + i, true, [[0, Object.assign({}, Z, { rx: -88, z: 22, o: 0 })], [a + 129, Object.assign({}, Z, { rx: -88, z: 22, o: 0 })], [a + 130, Object.assign({}, Z, { rx: -88, z: 22 }), v.OUT], [a + 340, Z]]); };
    q.drop = function (mv, i, t, a, up) { if (mv) v.move(p + t + i, true, v.drop(q.pose(i, t), a, 460, up || 90)); };
    q.hop = function (mv, i, t, a) { if (!mv) return; var A = q.pose(i, t); v.move(p + t + i, true, [[0, A], [a, A, v.IO], [a + 220, Object.assign({}, A, { z: A.z + 34 }), v.IO], [a + 480, A]]); };
    return q;
  };
  // the entries of `go`: each one sets everything to the end of its sentence, then it moves
  d.go = function (n, rest, moves) { var g = {}, i; for (i = 0; i <= n; i++) (function (b) { g[b] = function (mv) { rest(b); if (mv && moves[b]) moves[b](); }; })(i); return g; };
  d.CAM = [2600, '50% 40%'];
  d.LOCK = '<svg width="54" height="54" viewBox="0 0 54 54"><circle cx="27" cy="27" r="26" fill="#22345F"/><rect x="16.500" y="25" width="21" height="16" rx="4.500" fill="#fff"/><path d="M20.500 25v-5a6.500 6.500 0 0 1 13 0v5" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/></svg>';
})();
