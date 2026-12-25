/* The 3D things of this film: solid pieces, a solid arrow (a vector), and the floor with the help pages, which the opening and the steps about directions share.
   d.floor(p, names) gives {html, P, aim(i), rest(...)}: a plate that lies on the floor, a standing page for each name, and arrows that turn around one point. */
(function () {
  var k = KIT, v = k.studio, d = k.d3 = {}, B = v.BLOCK, PALE = ['#FFFFFF', '#F6F9FE', '#E9F0FB', '#9DB4DC', '#1B2438'];
  d.CAM = [2600, '50% 40%'];
  d.piece = function (id, w, h, dep, r, c, inner) {
    c = B[c] || c; var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i;
    for (i = dep; i > 1; i -= 4) s += '<div class="lay" style="border-radius:' + r + 'px;background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="border-radius:' + r + 'px;background:' + v.face(c, 172) + ';box-shadow:inset 0 1.300px 0 rgba(255,255,255,.6),inset 0 0 0 1.600px rgba(122,148,198,.55)"></div>' + (inner || '') + '</div>';
  };
  // a solid arrow that lies on its plate. It starts at 0, 0 and points to the right; rz turns it
  d.arrow = function (id, len, w, c, dep) {
    c = B[c] || c; dep = dep || 22; var H = w * 1.25, n = w / 2, p = 'M0,' + -n + ' H' + (len - w * 1.9) + ' V' + -H + ' L' + len + ',0 L' + (len - w * 1.9) + ',' + H + ' V' + n + ' H0 a' + n + ',' + n + ' 0 0 1 0,' + -w + ' Z', s = '<div class="a d3" id="' + id + '">', i;
    var L = function (z, f) { return '<svg class="a" style="left:0;top:0;overflow:visible;transform:translateZ(' + z + 'px)" width="10" height="10"><path d="' + p + '" fill="' + f + '" stroke="' + f + '" stroke-width="7" stroke-linejoin="round"/></svg>'; };
    for (i = dep; i > 1; i -= 4) s += L(-i, c[3]); return s + L(0, c[1]) + '<svg class="a" style="left:0;top:0;overflow:visible;transform:translateZ(.5px)" width="10" height="10"><path d="' + p + '" fill="' + c[0] + '" fill-opacity=".55"/></svg></div>';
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
  d.show = function (id, a, ms) { v.move(id, true, [[0, { o: 0 }], [a, { o: 0 }], [a + (ms || 240), {}]]); };
  d.grid = function (w, h, nx, ny) { var s = '', i; for (i = 1; i < nx; i++) s += 'M' + i * w / nx + ',4 V' + (h - 4) + ' '; for (i = 1; i < ny; i++) s += 'M4,' + i * h / ny + ' H' + (w - 4) + ' '; return '<svg class="a" style="left:0;top:0" width="' + w + '" height="' + h + '"><path d="' + s + '" stroke="#D6E1F2" stroke-width="1.600"/></svg>'; };
  // the pages stand on the floor in a half circle around the arrow
  d.PAGES = ['Late fees', 'Debit card', 'AutoPay', 'Your PIN'];
  var AT = [[-98, -180], [256, 0], [98, -180], [-256, 0]], SW = 168, SH = 132, FOOT = [0, 226];
  d.floor = function (p, P, hot) {
    var f = { P: P, foot: FOOT }, rx = P.rx, c = Math.cos(rx * Math.PI / 180), n = Math.sin(rx * Math.PI / 180), s = '';
    var sheet = function (t, h) { return '<div class="a" style="left:16px;top:13px;font-size:28px;line-height:1.2;font-weight:700;white-space:nowrap;color:' + (h ? '#fff' : '#1B2438') + '"><span class="t">' + t + '</span></div>' + [112, 96, 66].map(function (w, j) { return '<div class="a" style="left:16px;top:' + (62 + j * 20) + 'px;width:' + w + 'px;height:7px;border-radius:4px;background:' + (h ? 'rgba(255,255,255,.55)' : '#D5E0F1') + '"></div>'; }).join(''); };
    s += '<div class="a d3" id="' + p + '">' + d.piece(p + 'p', 640, 560, 26, 34, PALE, d.grid(640, 560, 8, 7));
    d.PAGES.forEach(function (t, i) { s += d.piece(p + 's' + i, SW, SH, 14, 16, 'white', sheet(t)); });
    s += d.piece(p + 'sm', SW, SH, 14, 16, 'mint', sheet(d.PAGES[0])) + d.piece(p + 'sc', SW, SH, 14, 16, 'clay', sheet(d.PAGES[1], 1));
    f.html = s + (hot || '') + '</div>';
    f.sign = function (i, m) { return Object.assign({ x: AT[i][0], y: AT[i][1] - c * SH / 2, z: n * SH / 2 + 3, rx: -rx }, m); };
    f.deg = function (i) { return Math.atan2(AT[i][1] - FOOT[1], AT[i][0] - FOOT[0]) * 180 / Math.PI; };
    f.arrow = function (r, m) { return Object.assign({ x: FOOT[0], y: FOOT[1], z: 26, rz: r }, m); };
    // good: the late fees are mint; bad: the debit card is clay; n: how many pages stand there
    f.rest = function (o) { o = o || {}; v.move(p, false, [[0, o.P || P]]); [0, 1, 2, 3].forEach(function (i) { v.move(p + 's' + i, false, [[0, f.sign(i, o.none || i === 0 && o.good || i === 1 && o.bad ? { o: 0 } : {})]]); }); v.move(p + 'sm', false, [[0, f.sign(0, o.good ? {} : { o: 0 })]]); v.move(p + 'sc', false, [[0, f.sign(1, o.bad ? {} : { o: 0 })]]); };
    // a page turns to its colour with a small hop
    f.turn = function (i, a) { var A = f.sign(i), U = f.sign(i, { z: A.z + 34 }), to = p + (i ? 'sc' : 'sm'); v.move(p + 's' + i, true, [[0, A], [a, A, v.IO], [a + 220, U], [a + 221, Object.assign({}, U, { s: .001 })]]); v.move(to, true, [[0, Object.assign({}, U, { o: 0 })], [a + 219, Object.assign({}, U, { o: 0 })], [a + 220, U, v.IO], [a + 520, A]]); };
    f.up = function (a) { [0, 1, 2, 3].forEach(function (i) { var A = f.sign(i), D = f.sign(i, { z: 0, y: AT[i][1], rx: 0, o: 0 }), b = a + i * 130; v.move(p + 's' + i, true, [[0, D], [b, D, v.OUT], [b + 520, A]]); }); };
    return f;
  };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
