/* The 3D things of this film: solid pieces, and the row of dominoes (the steps of a plan), which the opening and the later steps share.
   d.row(p, P, list) gives {html, tile(slot, angle, m), fall(i, slot, a, to), rest(...)}: a floor and thick standing tiles, one behind the other. A tile falls away from the viewer around its lower edge. */
(function () {
  var k = KIT, v = k.studio, d = k.d3 = {}, B = v.BLOCK;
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
  // list: [[id, number, word, colour, colour of the number]...]; o: {gap: the distance, w, h}
  d.row = function (p, P, list, o) {
    o = Object.assign({ gap: 100, w: 150, h: 118, n: list.length }, o); var f = { P: P }, H = o.h, D = 24, LEN = o.gap * (o.n - 1) + 150, s = '<div class="a d3" id="' + p + '">' + d.piece(p + 'f', o.fw || 210, LEN, 22, 22, ['#E4EAF4', '#D5DEEC', '#C6D2E5', '#8FA3C4']);
    var face = function (n, w, c) { return '<div class="a" style="left:0;right:0;top:' + (w ? 10 : 22) + 'px;text-align:center;font-size:' + (w ? 44 : 60) + 'px;line-height:1.1;font-weight:760;color:' + (c || '#1B2438') + '"><span class="t">' + n + '</span></div>' + (w ? '<div class="a" style="left:0;right:0;top:66px;text-align:center;font-size:25px;font-weight:650;white-space:nowrap;color:' + (c || '#1B2438') + '"><span class="t">' + w + '</span></div>' : ''); };
    list.slice().reverse().forEach(function (q) { s += d.piece(p + q[0], o.w, H, D, 14, q[3] || 'white', face(q[1], q[2], q[4])); });
    f.html = function (more) { return s + (more || '') + '</div>'; };
    // the middle of a tile whose lower edge stands in a slot; a: 0 stands, 90 lies
    f.tile = function (slot, a, m) { var r = (a || 0) * Math.PI / 180; return Object.assign({ x: 0, y: -Math.cos(r) * H / 2, z: LEN / 2 - 78 - slot * o.gap - Math.sin(r) * H / 2, rx: a || 0 }, m); };
    f.LEAN = Math.asin(Math.min(1, (o.gap - 4) / H)) * 180 / Math.PI;
    // the poses of one fall that starts at the time a: the push, the hit, and the end
    f.fall = function (slot, a, to) { return [[0, f.tile(slot, 0)], [a, f.tile(slot, 0), 'ease-in'], [a + 190, f.tile(slot, 18), 'ease-in'], [a + 330, f.tile(slot, to * .7), 'ease-in'], [a + 430, f.tile(slot, to), 'ease-out'], [a + 520, f.tile(slot, to - 4), 'ease-in'], [a + 610, f.tile(slot, to)]]; };
    f.floor = function () { v.move(p, false, [[0, f.P]]); v.move(p + 'f', false, [[0, { x: o.fx || 0, y: 1.5, z: 0, rx: 90 }]]); };
    f.set = function (id, q, y) { v.move(p + id, false, [[0, y === false ? Object.assign({}, q, { o: 0 }) : q]]); };
    return f;
  };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
