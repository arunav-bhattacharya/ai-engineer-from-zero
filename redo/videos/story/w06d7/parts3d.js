/* The 3D things of this film: solid pieces, and the chain of three boxes of glass (pages, search, AI model) with a lamp at its end, which the opening and the later steps share.
   d.chain(p, P) gives {html, box(i, m), lamp(m), txt(i, m), rest(o)}: i is the box, 0 to 2. The lamp is white, mint (right) or clay (wrong); the small mint block is the right text. */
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
  var X = [-196, -48, 100], LX = 222, FL = 120, W = 128, NAME = ['Pages', 'Search', 'AI model'], SIGN = ['document', 'find', 'llm'];
  d.chain = function (p, P) {
    var f = { P: P }, s = '', c = function (t) { return '<div class="a" style="inset:0;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;white-space:nowrap;color:' + (t[1] || '#1B2438') + '"><span class="t">' + t[0] + '</span></div>'; };
    s += '<div class="a d3" id="' + p + '">' + d.piece(p + 'f', 560, 28, 150, 10, ['#FFFFFF', '#EAF1FB', '#DCE7F7', '#B4C6E4']) + d.piece(p + 'k', 420, 12, 16, 6, 'blue') + d.piece(p + 'p', 18, 74, 18, 6, 'sky');
    NAME.forEach(function (n, i) { s += d.piece(p + 'n' + i, W - 8, 40, 22, 10, 'sky', c([n])); });
    s += d.piece(p + 'nx', W - 8, 40, 22, 10, 'clay', c(['Search', '#fff'])) + d.piece(p + 't', 74, 40, 24, 10, 'mint', c(['Text'])) + d.piece(p + 'tx', 74, 40, 24, 10, 'clay', c(['Text', '#fff']));
    NAME.forEach(function (n, i) { s += v.glass(p + 'g' + i, W, 136, '<svg class="a own" style="left:-21px;top:-60px;overflow:visible" width="42" height="42" viewBox="-12 -12 24 24">' + k.known(SIGN[i], 0, 0, 24) + '</svg>', { d: 96, r: 24, e: 7, step: 6 }); });
    ['white', 'mint', 'clay'].forEach(function (q, i) { s += d.piece(p + 'l' + i, 66, 66, 42, 26, q, i ? '<svg class="a" style="left:0;top:0" width="66" height="66"><path d="' + (i === 1 ? 'M20,34 l9,10 17,-21' : 'M23,23 l20,20 m0,-20 l-20,20') + '" fill="none" stroke="' + (i === 1 ? '#2F6B47' : '#fff') + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''); });
    f.html = function (more) { return s + (more || '') + '</div>'; };
    f.box = function (i, m) { return Object.assign({ x: X[i], y: FL - 14 - 68, z: 0 }, m); };
    f.name = function (i, m) { return Object.assign({ x: X[i], y: FL + 2, z: 86 }, m); };
    f.txt = function (i, m) { return Object.assign({ x: X[i], y: FL - 14 - 44, z: -34 }, m); };
    f.lamp = function (m) { return Object.assign({ x: LX, y: FL - 14 - 74 - 30, z: 14 }, m); };
    // l: 0 white, 1 mint, 2 clay; t: the box with the right text; lost: the text is clay; bad: the name of the search is clay
    f.rest = function (o) { o = o || {}; var a = function (id, q, y) { v.move(p + id, false, [[0, y === false ? Object.assign({}, q, { o: 0 }) : q]]); }, i, has = o.t !== undefined; v.move(p, false, [[0, o.P || P]]); a('f', { x: 0, y: FL, z: 66 }); a('k', { x: 0, y: FL - 24, z: -58 }); a('p', { x: LX, y: FL - 14 - 37, z: 0 });
      for (i = 0; i < 3; i++) { a('g' + i, f.box(i)); a('n' + i, f.name(i), !(o.bad && i === 1)); a('l' + i, f.lamp(), (o.l || 0) === i); } a('nx', f.name(1), !!o.bad); a('t', f.txt(o.t || 0), has && !o.lost); a('tx', f.txt(o.t || 0, { rz: 0 }), has && !!o.lost); };
    // the lamp changes its colour at the time a, with a small jump
    f.light = function (from, to, a) { d.swap(p + 'l' + from, p + 'l' + to, [[0, f.lamp()], [a, f.lamp(), v.IO], [a + 220, f.lamp({ y: f.lamp().y - 22, s: 1.12 }), v.IO], [a + 560, f.lamp()]], a + 200); };
    // the right text goes from box to box; at: a list of [ms, box]
    f.walk = function (at) { var w = [[0, f.txt(at[0][1])]], i, A, Z; for (i = 1; i < at.length; i++) { A = f.txt(at[i - 1][1]); Z = f.txt(at[i][1]); w.push([at[i][0], A, v.IO], [at[i][0] + 420, Object.assign({}, A, { x: (A.x + Z.x) / 2, y: A.y - 14, z: 60 }), v.IO], [at[i][0] + 900, Z]); } return w; };
    f.shake = function (id, A, a) { v.move(p + id, true, [[0, A], [a, A, v.IO], [a + 90, Object.assign({}, A, { rz: 4, y: A.y - 4 }), v.IO], [a + 210, Object.assign({}, A, { rz: -4, y: A.y - 4 }), v.IO], [a + 330, Object.assign({}, A, { rz: 3, y: A.y - 2 }), v.IO], [a + 480, A]]); };
    return f;
  };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
