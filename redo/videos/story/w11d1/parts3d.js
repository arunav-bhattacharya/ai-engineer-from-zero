/* The 3D things of this film: solid pieces, and the gift box of the opening (d.gift): a thick box with a lid and a ribbon, a model that comes out of it, a product on top of the model, and the paper with the license. */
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
  d.gift = function (p, P) {
    var f = { P: P }, W = 250, H = 150, D = 176, rib = '<div class="a" style="left:' + (W / 2 - 17) + 'px;top:0;width:34px;height:' + H + 'px;background:linear-gradient(#5E93EE,#3F74D8);transform:translateZ(1.5px)"></div>';
    var lines = [150, 128, 142, 96, 0, 136, 110].map(function (w, i) { return w ? '<div class="a" style="left:22px;top:' + (58 + i * 24) + 'px;width:' + w + 'px;height:8px;border-radius:4px;background:#D5E0F1"></div>' : ''; }).join('');
    var rule = function (bad) { return '<div class="a" style="left:14px;top:146px;width:178px;height:40px;border-radius:9px;background:' + (bad ? '#C9604A' : '#EEF3FB') + ';transform:translateZ(1.5px);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;white-space:nowrap;color:' + (bad ? '#fff' : '#1B2438') + '"><span class="t">Not for paid use</span></div>'; };
    var paper = function (id, bad) { return d.piece(p + id, 206, 250, 14, 14, 'white', '<div class="a" style="left:22px;top:16px;font-size:26px;font-weight:750;color:#1B2438"><span class="t">License</span></div>' + lines + rule(bad)); };
    var s = '<div class="a d3" id="' + p + '">' + d.piece(p + 'm', 184, 92, 84, 18, 'violet', c(k.signed('llm', 'AI model', 28))) + d.piece(p + 'a', 178, 84, 70, 18, 'sky', c('Your app', 28)) + d.piece(p + 'x', 178, 84, 70, 18, 'clay', c('Your app', 28, '#fff')) + d.piece(p + 'b', W, H, D, 16, 'white', rib + '<div class="a" style="left:0;top:' + (H - 58) + 'px;width:' + (W / 2 - 17) + 'px;text-align:center;font-size:32px;font-weight:760;color:#1B2438"><span class="t">Free</span></div>');
    s += '<div class="a d3" id="' + p + 'l">' + d.piece(p + 'l0', W + 22, 44, D + 22, 14, 'sky', '') + d.piece(p + 'l1', 34, 46, D + 24, 6, 'blue', '') + [-1, 1].map(function (q) { return '<div class="a" style="left:' + (q < 0 ? -62 : 4) + 'px;top:-66px;width:58px;height:44px;border-radius:24px ' + (q < 0 ? '24px 8px 24px' : '24px 24px 8px') + ';background:#4F85E6;box-shadow:inset 0 0 0 9px #3F74D8;transform:translateZ(-80px) rotate(' + q * 14 + 'deg)"></div>'; }).join('') + '</div>';
    f.html = s + paper('p', 0) + paper('q', 1) + '</div>';
    f.BOX = { x: 0, y: 70, z: 0 }; f.LID = function (m) { return Object.assign({ x: 0, y: -26, z: 11 }, m); }; f.MOD = function (up, m) { return Object.assign({ x: 0, y: up ? -56 : 66, z: -46 }, m); }; f.APP = function (up, m) { return Object.assign({ x: 0, y: up ? -146 : 60, z: -52 }, m); }; f.PAP = function (m) { return Object.assign({ x: 236, y: -18, z: 70, ry: 14 }, m); };
    // up: the model stands out of the box; app 0, 1 (blue), 2 (clay); lid 0 off, 1 on; paper 0, 1, 2 (with the red line)
    f.rest = function (o) { var a = function (id, q, y) { v.move(p + id, false, [[0, y === false ? Object.assign({}, q, { o: 0 }) : q]]); }; v.move(p, false, [[0, o.P || P]]); a('b', f.BOX); a('l', f.LID(), !!o.lid); a('l0', {}); a('l1', { z: 1.5 }); a('m', f.MOD(o.up), !!o.up); a('a', f.APP(o.up), o.app === 1); a('x', f.APP(o.up), o.app === 2); a('p', f.PAP(), o.paper === 1); a('q', f.PAP(), o.paper === 2); };
    return f;
  };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
