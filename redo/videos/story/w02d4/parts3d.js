/* The map of the texts as a 3D diagram: a solid plate that stands in space, and one small block for each text at its real place. The help pages of the opening come back here. */
(function () {
  var k = KIT, v = k.studio, d = k.d3 = {}, B = v.BLOCK, PALE = ['#FFFFFF', '#F6F9FE', '#E9F0FB', '#9DB4DC', '#1B2438'];
  d.CAM = [2600, '50% 40%'];
  d.piece = function (id, w, h, dep, r, c, inner) {
    c = B[c] || c; var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i;
    for (i = dep; i > 1; i -= 4) s += '<div class="lay" style="border-radius:' + r + 'px;background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="border-radius:' + r + 'px;background:' + v.face(c, 172) + ';box-shadow:inset 0 1.300px 0 rgba(255,255,255,.6),inset 0 0 0 1.600px rgba(122,148,198,.62)"></div>' + (inner || '') + '</div>';
  };
  // the plate: a grid on it, and what lies flat on it
  d.plate = function (id, w, h, flat, stand) { var s = '', i; for (i = 1; i < 9; i++) s += 'M' + i * w / 9 + ',4 V' + (h - 4) + ' '; for (i = 1; i < 6; i++) s += 'M4,' + i * h / 6 + ' H' + (w - 4) + ' ';
    return '<div class="a d3" id="' + id + '">' + d.piece(id + 'p', w, h, 26, 26, PALE, '<svg class="a" style="left:0;top:0" width="' + w + '" height="' + h + '"><path d="' + s + '" stroke="#DCE5F3" stroke-width="1.500"/></svg>') + flat + stand + '</div>'; };
  // a name that lies on the plate, x, y = its middle; hl = the pale blue behind it when the voice names it
  d.name = function (id, x, y, t) { var w = k.tw(t) + 26; return '<div class="a" id="' + id + 'h" style="left:' + (x - w / 2) + 'px;top:' + (y - 20) + 'px;width:' + w + 'px;height:40px;border-radius:12px;background:#CFE0FA"></div><div class="a" style="left:' + (x - w / 2) + 'px;top:' + (y - 15) + 'px;width:' + w + 'px;text-align:center;font-size:24px;line-height:30px;font-weight:600;white-space:nowrap;color:#1B2438"><span class="t">' + t + '</span></div>'; };
  // state 0 (the title, before the first sentence) takes the first pose of the moves of sentence 1, so that nothing stands there, vanishes and comes again
  d.go = function (n, rest, moves) {
    var g = {}, i, first = function (f) { var mv = v.move; v.move = function (id, m, w) { mv(id, false, [[0, w[0][1]]]); }; try { f(); } finally { v.move = mv; } };
    for (i = 0; i <= n; i++) (function (b) { g[b] = function (mv) { rest(b); if (!b && moves[1]) first(moves[1]); if (mv && moves[b]) moves[b](); }; })(i); return g;
  };

  // the map of steps 13 and 14: p = prefix of its ids, q: 1 = with the question
  d.map = function (p, q) {
    var t = k.t4, CX = 855, CY = 356, m = {}, loc = function (a) { var c = t.dot(a); return [c[0] - CX, c[1] - CY]; }, Q = loc(t.QP), flat = '', stand = '', lines = '';
    m.P = { x: 850, y: 348, rx: 16, ry: -10, s: .9 }; m.F = { x: 850, y: 348, rx: 58, ry: -10, s: .9 }; m.Q = Q;
    t.PAGES.forEach(function (g, i) { var a = loc(g[1]), w = k.tw(g[0]) + 26, x = g[2] === 1 ? a[0] + 20 + w / 2 : a[0], y = a[1] + (g[2] === 0 ? 38 : g[2] === 3 ? -38 : 0); flat += '<div class="a" id="' + p + 'n' + i + '">' + d.name(p + 'n' + i, x, y, g[0]) + '</div>'; stand += d.piece(p + 'c' + i, 28, 28, 22, 8, 'sky') + (i || !q ? '' : d.piece(p + 'cx', 32, 32, 26, 9, 'mint')); });
    if (q) { t.PAGES.forEach(function (g, i) { var a = loc(g[1]); lines += '<svg class="a" id="' + p + 'l' + i + '" style="left:-339px;top:-244px" width="678" height="488"><path d="M' + (Q[0] + 339) + ',' + (Q[1] + 244) + ' L' + (a[0] + 339) + ',' + (a[1] + 244) + '" stroke="#8597B8" stroke-width="2.400" stroke-dasharray="6 7"/></svg>'; }); var z = loc(t.PAGES[0][1]); lines += '<svg class="a" id="' + p + 'lx" style="left:-339px;top:-244px" width="678" height="488"><path d="M' + (Q[0] + 339) + ',' + (Q[1] + 244) + ' L' + (z[0] + 339) + ',' + (z[1] + 244) + '" stroke="#4F9E73" stroke-width="5" stroke-linecap="round"/></svg>'; stand += d.piece(p + 'cq', 40, 40, 34, 11, 'blue'); flat += '<div class="a" id="' + p + 'nq">' + d.name(p + 'nq', Q[0] + 34, Q[1] + 44, 'Question') + '</div>'; }
    m.html = d.plate(p, 678, 488, lines + flat, stand);
    m.at = function (i) { var a = loc(t.PAGES[i][1]); return { x: a[0], y: a[1], z: 24 }; }; m.q = { x: Q[0], y: Q[1], z: 36 };
    var on = function (id, y) { v.move(id, false, [[0, { o: y ? 1 : 0 }]]); };
    // st: pages, hi = the pages that the voice names, q = the question is there, lines, best = the nearest page is found
    m.rest = function (st) {
      v.move(p, false, [[0, st.P || m.P]]); var hi = st.hi || [];
      t.PAGES.forEach(function (g, i) { on(p + 'n' + i, st.pages); on(p + 'n' + i + 'h', hi.indexOf(i) >= 0); v.move(p + 'c' + i, false, [[0, Object.assign(m.at(i), st.pages && !(q && !i && st.best) ? {} : { o: 0 })]]); if (q) on(p + 'l' + i, st.lines); });
      if (q) { on(p + 'lx', st.best); on(p + 'nq', st.q); on(p + 'nqh', 0); v.move(p + 'cx', false, [[0, Object.assign(m.at(0), { z: 28 }, st.best ? {} : { o: 0 })]]); v.move(p + 'cq', false, [[0, Object.assign({}, m.q, st.q ? {} : { o: 0 })]]); }
    };
    m.show = function (id, a, ms) { v.move(id, true, [[0, { o: 0 }], [a, { o: 0 }], [a + (ms || 240), {}]]); }; m.hide = function (id, a) { v.move(id, true, [[0, {}], [a, {}], [a + 240, { o: 0 }]]); };
    m.drop = function (id, A, a, up) { var U = Object.assign({}, A, { z: A.z + (up || 230), o: 0 }); v.move(id, true, [[0, U], [a, U, v.IN], [a + 420, A, v.OUT], [a + 500, Object.assign({}, A, { z: A.z + 9 }), v.IN], [a + 580, A]]); };
    m.hop = function (id, A, a) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 260, Object.assign({}, A, { z: A.z + 54 }), v.IO], [a + 620, A]]); };
    return m;
  };
})();
