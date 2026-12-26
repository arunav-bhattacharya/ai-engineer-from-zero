/* The 3D things of this film: solid pieces, and the thick screen on its foot (d.screen). */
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
  // a thick screen on a foot. f.rest(pose): the frame; the picture on it is p + 's' (blue) or p + 'x' (clay); p + 'r' is the ring that turns
  d.screen = function (p, P, face, bad) {
    var W = 420, H = 262, f = { P: P, W: W, H: H }, pic = function (id, c, inner) { return d.piece(id, W - 44, H - 44, 6, 14, c, inner); };
    var s = '<div class="a d3" id="' + p + '">' + d.piece(p + 'n', 52, 74, 34, 8, 'sky', '') + d.piece(p + 'f', 210, 104, 18, 24, 'sky', '') + d.piece(p + 'b', W, H, 38, 24, 'white', '') + pic(p + 's', ['#DDE9FB', '#EEF4FE', '#C6D9F7', '#B4C6E4'], '<span></span>' + (face || '')) + pic(p + 'x', 'clay', bad || '');
    s += '<div class="a d3" id="' + p + 'r"><svg class="a" style="left:-46px;top:-46px;overflow:visible" width="92" height="92"><circle cx="46" cy="46" r="36" fill="none" stroke="#C3D4EF" stroke-width="13"/><path d="M46,10 a36,36 0 0 1 36,36" fill="none" stroke="#3F74D8" stroke-width="13" stroke-linecap="round"/></svg></div>';
    f.wrap = function (more) { return s + (more || '') + '</div>'; };
    f.pic = function (m) { return Object.assign({ x: 0, y: 0, z: 7 }, m); }; f.ring = function (m) { return Object.assign({ x: 0, y: 0, z: 12 }, m); };
    f.rest = function (o) { o = o || {}; var a = function (id, q, y) { v.move(p + id, false, [[0, y === false ? Object.assign({}, q, { o: 0 }) : q]]); }; v.move(p, false, [[0, o.P || P]]); a('b', {}); a('n', { y: H / 2 + 30, z: -14 }); a('f', { y: H / 2 + 66, z: 10, rx: 90 }); a('s', f.pic(), !o.bad); a('x', f.pic(), !!o.bad); a('r', f.ring(), !!o.ring); };
    f.turn = function (from, to, turns) { v.move(p + 'r', true, [[0, f.ring({ o: 1, s: .001 })], [from, f.ring({ s: .001 }), v.OUT], [from + 200, f.ring(), 'linear'], [to, f.ring({ rz: 360 * turns })]]); };
    return f;
  };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
