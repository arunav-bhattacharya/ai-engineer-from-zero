/* The 3D things of this film: solid pieces, a solid shape from a path, the boat of the opening (d.boat) and a row of glass boxes (d.line).
   d.boat(p, P) gives {html, pose(m), rest(o), plug(i)}: one side of the boat looks perfect, the other side has five holes; five plugs close them. */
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
  // a solid thing with the outline of a path; its middle is 0, 0. mid: the depth is the same to the front and to the back
  d.shape = function (id, path, c, dep, inner) {
    c = B[c] || c; var s = '<div class="a d3" id="' + id + '">', i, L = function (z, f, e) { return '<svg class="a" style="left:0;top:0;overflow:visible;transform:translateZ(' + z + 'px)" width="10" height="10"><path d="' + path + '" fill="' + f + '" stroke="' + (e || f) + '" stroke-width="' + (e ? 2 : 6) + '" stroke-linejoin="round"/></svg>'; };
    for (i = -dep / 2 + 5; i < dep / 2; i += 5) s += L(i, c[3]); return s + L(dep / 2, c[1], '#B9CAE8') + L(-dep / 2, c[1], '#B9CAE8') + (inner || '') + '</div>';
  };
  var HULL = 'M-232,-46 H232 L188,58 Q178,84 150,84 H-152 Q-182,84 -192,58 Z', DEP = 116, HX = function (i) { return -148 + i * 74; };
  var dot = function (r, fill, edge) { return '<svg class="a" style="left:' + -r + 'px;top:' + -r + 'px;overflow:visible" width="' + 2 * r + '" height="' + 2 * r + '"><circle cx="' + r + '" cy="' + r + '" r="' + (r - 2) + '" fill="' + fill + '" stroke="' + edge + '" stroke-width="3"/></svg>'; };
  d.boat = function (p, P) {
    var f = { P: P }, i, s = '<div class="a d3" id="' + p + '">', back = '';
    for (i = 0; i < 5; i++) back += '<div class="a" style="left:' + -HX(i) + 'px;top:16px;transform:translateZ(' + (-DEP / 2 - 1.5) + 'px) rotateY(180deg)">' + dot(25, '#24365E', '#8FA6CF') + '</div>';
    s += d.shape(p + 'h', HULL, 'white', DEP, '<div class="a" style="left:-214px;top:-34px;width:428px;height:12px;border-radius:6px;background:#5B8DEA;transform:translateZ(' + (DEP / 2 + 1.5) + 'px)"></div>' + back);
    s += d.piece(p + 'c', 150, 76, 70, 16, 'white', [0, 1, 2].map(function (q) { return '<div class="a" style="left:' + (20 + q * 40) + 'px;top:22px;width:28px;height:28px;border-radius:9px;background:#24365E;transform:translateZ(1.5px)"></div>'; }).join('') + '<div class="lay" style="border-radius:16px;background:' + v.face(B.white, 172) + ';box-shadow:inset 0 0 0 1.600px rgba(122,148,198,.55);transform:translateZ(-71.500px)"></div>' + [0, 1, 2].map(function (q) { return '<div class="a" style="left:' + (20 + q * 40) + 'px;top:22px;width:28px;height:28px;border-radius:9px;background:#24365E;transform:translateZ(-73px)"></div>'; }).join('')) + d.piece(p + 'u', 44, 62, 40, 12, 'blue');
    for (i = 0; i < 5; i++) s += '<div class="a d3" id="' + p + 'g' + i + '">' + [0, 5, 10, 15].map(function (z) { return '<div class="a" style="left:0;top:0;transform:translateZ(' + z + 'px)">' + dot(27, z === 15 ? '#A9DDC0' : '#5FA57E', z === 15 ? '#5FA57E' : '#5FA57E') + '</div>'; }).join('') + '</div>';
    f.html = function (more) { return s + (more || '') + '</div>'; };
    f.plug = function (i, m) { return Object.assign({ x: -HX(i), y: 16, z: -DEP / 2 - 3, ry: 180 }, m); };
    // plugs: how many holes are closed
    f.rest = function (o) { var i; v.move(p, false, [[0, o.P || P]]); v.move(p + 'h', false, [[0, {}]]); v.move(p + 'c', false, [[0, { x: -40, y: -90, z: 34 }]]); v.move(p + 'u', false, [[0, { x: -58, y: -156, z: 20 }]]); for (i = 0; i < 5; i++) v.move(p + 'g' + i, false, [[0, f.plug(i, i < (o.plugs || 0) ? {} : { o: 0 })]]); };
    return f;
  };
  // a row of glass boxes with a solid name plate in front of each: d.line(p, names, xs, y) -> {html, box(i, m), name(i, m), at(i, m)}
  // the signs of the five stations; the gate has the shield of step 6
  var SG = { Tools: 'tool', Gate: 'guardrail', Crash: 'restart', Log: 'log', Test: 'test' };
  d.line = function (p, names, xs, y) {
    var R = { rx: -10, ry: -12 }, f = { html: names.map(function (n, i) { var q = SG[n] ? k.signed(SG[n], n, 26) : n; return v.glass(p + 'g' + i, 168, 146, '', { d: 88, r: 26, e: 7, step: 6 }) + v.solid(p + 'n' + i, q, 150, 44, 'sky', { d: 24, fs: 25 }) + v.solid(p + 'm' + i, q, 150, 44, 'mint', { d: 24, fs: 25 }); }).join('') };
    f.box = function (i, m) { return Object.assign({ x: xs[i], y: y }, R, m); }; f.name = function (i, m) { return Object.assign({ x: xs[i] + 4, y: y + 112, z: 20 }, R, m); }; f.at = function (i, m) { return Object.assign({ x: xs[i] - 6, y: y + 6, z: -30 }, R, m); };
    return f;
  };
  // the sea: a clear blue pane in front of the boat, with waves at its upper edge
  d.sea = function (id, w, h) { var x, q = 'M0,14'; for (x = 0; x < w; x += 60) q += ' q15,-14 30,0 t30,0'; q += ' V' + (h - 24) + ' q0,24 -24,24 H24 q-24,0 -24,-24 Z'; return '<div class="a" id="' + id + '" style="left:' + -w / 2 + 'px;top:0"><svg width="' + w + '" height="' + h + '" style="overflow:visible"><defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CC4F6" stop-opacity=".62"/><stop offset="1" stop-color="#5F93E2" stop-opacity=".8"/></linearGradient></defs><path d="' + q + '" fill="url(#' + id + 'g)" stroke="#7FAAE8" stroke-width="2"/></svg></div>'; };
})();
/* a flat card with two lines, the second one quiet (steps 14) */
(function () { var k = KIT, KP = k.work.KP; k.e6 = k.e5 = function (x, y, W, a, b, o, c) { if (k.tw2(a, 24, 650) + 46 > W || k.tw(b) + 46 > W) throw new Error('card too narrow: ' + a); return k.part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + k.text(x + 24, y + 39, a, k.work.B) + k.text(x + 24, y + 73, b, { c: 'k' }), KP(o)); }; })();
