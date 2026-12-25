/* The 3D things of this film: solid pieces, a change of colour on the way, and the pile of help pages of the opening (d.pile). */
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
  // the pile of the opening: six thick help pages, one behind the other, in the real order of the search. Slot 0 is the front
  d.PAGES = ['Permission taken back', 'Funds not ready', 'Wrong payment type', 'Payment refused', 'Insufficient funds', 'Payment does not match'];
  d.pile = function (p, P) {
    var f = {}, s = '<div class="a d3" id="' + p + '">' + d.piece(p + 'f', 440, 24, 470, 12, ['#FFFFFF', '#EAF1FB', '#DCE7F7', '#B4C6E4']), i;
    var face = function (t, w) { return '<div class="a" style="left:18px;top:10px;font-size:23.500px;line-height:1.2;font-weight:700;white-space:nowrap;color:' + (w || '#1B2438') + '"><span class="t">' + t + '</span></div>' + [240, 200, 226, 130].map(function (q, j) { return '<div class="a" style="left:18px;top:' + (62 + j * 26) + 'px;width:' + q + 'px;height:9px;border-radius:5px;background:' + (w ? 'rgba(255,255,255,.55)' : '#D5E0F1') + '"></div>'; }).join(''); };
    for (i = 5; i >= 0; i--) s += d.piece(p + 'c' + i, 322, 178, 20, 16, 'white', face(d.PAGES[i]));
    f.html = s + d.piece(p + 's', 322, 178, 20, 16, 'sky', face(d.PAGES[0])) + d.piece(p + 'x', 322, 178, 20, 16, 'clay', face(d.PAGES[0], '#fff')) + d.piece(p + 'm', 322, 178, 20, 16, 'mint', face(d.PAGES[5])) + '</div>';
    f.at = function (n, m) { return Object.assign({ x: -46 + n * 14, y: 74 - n * 37, z: 60 - n * 76 }, m); };
    f.OUT = { x: -66, y: 92, z: 150 };                       // the front page, taken out of the pile
    // front: 0 in the pile, 1 taken (blue), 2 wrong (clay); right: the right page is mint; sorted: it stands in front
    f.rest = function (o) { o = o || {}; var a = function (id, q, y) { v.move(p + id, false, [[0, y === false ? Object.assign({}, q, { o: 0 }) : q]]); }, i; v.move(p, false, [[0, o.P || P]]); a('f', { x: -10, y: 176, z: 130 });
      for (i = 0; i < 6; i++) a('c' + i, f.at(o.sorted ? (i + 1) % 6 : i), !(i === 0 && o.front && !o.sorted) && !(i === 5 && (o.right || o.sorted))); a('s', f.OUT, o.front === 1); a('x', f.OUT, o.front === 2 && !o.sorted); a('m', f.at(o.sorted ? 0 : 5), !!(o.right || o.sorted)); };
    return f;
  };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
