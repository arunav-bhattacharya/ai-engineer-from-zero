/* k.d3: a diagram with depth from the pieces of the studio: a box or a tray of glass with solid blocks in it. The object of the opening comes back in the steps that explain it.
     q: { id, o (when the scene comes), cam, P (pose of the glass), W, H, g (options of the glass, 0 = no glass), pre (html behind), title, items, more: { n: function (mv) } }
     item: { k: its name, t: words, sub, w, h, c: a colour of BLOCK, f: options of the block, x, y, z: its place in the glass (or at: a pose on the page), c2: its colour after a swap,
             path: [[sentence, how, ms, duration, to, swap], ...] }   how: drop | slide | fall | go | hop | out. to: a pose on the page. The first entry brings the block in; [0] = it is there from the start
   Each entry of go sets each block for the end of its sentence first, so a still is right too. Result: { s, go } */
(function () {
  var k = KIT, v = k.studio, GONE = { x: 0, y: 0, o: 0 };
  // a white block with a pale side, so that each edge stands clear of the white page
  k.PALE = ['#F6F9FE', '#EAF1FB', '#DDE7F6', '#A9BDDD', '#1F2A44'];
  k.d3 = function (q) {
    var g = q.g === 0 ? 0 : Object.assign({ d: 64, r: 24, e: 8 }, q.g), html = (q.pre || '') + (g ? v.shade(q.id + 'S', q.W * 1.05, 46, .13) + v.glass(q.id + 'G', q.W, q.H, '', g) : ''), go = {}, n;
    q.items.forEach(function (b) { var f = Object.assign({ d: 40, fs: 24 }, b.f), tx = b.sub ? b.t + '</span><span class="t" style="font-size:21.5px;font-weight:500;opacity:.8">' + b.sub : b.t; html += v.solid(q.id + b.k, tx, b.w, b.h, b.c, f) + (b.c2 ? v.solid(q.id + b.k + 'Z', tx, b.w, b.h, b.c2, f) : ''); b.P = b.at || v.on(q.P, { x: b.x, y: b.y, z: b.z === undefined ? -8 : b.z }); });
    var on = (q.o && q.o.on) || 0, s = v.scene(html, on ? Object.assign({}, q.o, { on: 0, wait: 0 }) : q.o || { on: 0 }, q.id + 'C', q.cam || [2600, '50% 40%']);
    if (q.title) s += v.part('<div class="a" id="' + q.id + 'T" style="left:0;top:0;font-size:24px;font-weight:650;white-space:nowrap;color:#1F2A44"><span class="t">' + q.title + '</span></div>', q.o || { on: 0 });
    // where a block is when sentence n has ended, and if it has its second colour
    var state = function (b, n) { var r = { p: GONE, two: 0 }; b.path.forEach(function (e) { if (e[0] > n) return; if (r.p === GONE) r.p = b.P; if (e[4]) r.p = e[4]; if (e[1] === 'out') r.p = GONE; if (e[5]) r.two = 1; }); return r; };
    var set = function (b, r) { if (r.p.s < .01) r = { p: GONE, two: r.two }; v.move(q.id + b.k, false, [[0, r.two && b.c2 ? GONE : r.p]]); if (b.c2) v.move(q.id + b.k + 'Z', false, [[0, r.two ? r.p : GONE]]); };
    var small = function (p) { return Object.assign({}, p, { s: .001 }); };
    // a solid block comes and goes by its size: an opacity takes its thickness away
    var solid = function (way) { var r = []; way.forEach(function (w, i) { if (w[1].o !== 0) { r.push(w); return; } var full = Object.assign({}, w[1], { o: undefined }); r.push([w[0], small(full), 'linear']); if (i && way[i + 1]) r.push([w[0] + 110, full, w[2]]); }); return r; };
    var run = function (n) { return function (mv) {
      if (g && n < on) { v.move(q.id + 'G', false, [[0, GONE]]); v.move(q.id + 'S', false, [[0, GONE]]); }
      else if (g) { v.move(q.id + 'G', !!(mv && on && n === on), mv && on && n === on ? [[0, small(q.P), v.OUT], [420, q.P]] : [[0, q.P]]); v.move(q.id + 'S', false, [[0, { x: q.P.x + 6, y: q.P.y + q.H / 2 + 30, z: -160 }]]); }
      if (q.title) v.move(q.id + 'T', false, [[0, v.on(q.P, { x: -q.W / 2 + 26, y: -q.H / 2 + 17, z: 6 })]]);
      q.items.forEach(function (b) {
        var R = state(b, n), A = state(b, n - 1), e = b.path.filter(function (e) { return e[0] === n; })[0]; set(b, R); if (!mv || !e || !n || !e[1]) return;
        var at = Math.max(e[2] || 0, 20), ms = e[3] || 640, how = e[1], way = how === 'drop' ? v.drop(R.p, at, ms, b.up) : how === 'slide' ? v.slide(R.p, at, ms, b.dx) : how === 'fall' ? v.fall(A.p, R.p, at, ms) : how === 'out' ? [[0, A.p], [at, A.p], [at + 260, small(A.p)]]
          : how === 'hop' ? [[0, A.p], [at, A.p, v.IO], [at + 300, Object.assign({}, A.p, { y: A.p.y - 12, z: (A.p.z || 0) + 60 }), v.IO], [at + 760, A.p]] : [[0, A.p], [at, A.p, v.IO], [at + ms, R.p]]; way = solid(way);
        if (!e[5] || !b.c2) { v.move(q.id + b.k + (R.two && b.c2 ? 'Z' : ''), true, way); return; }
        // the blue block goes away by its size at the moment of the change, and the second one stands at the same place
        v.move(q.id + b.k, true, [[0, A.p], [at, A.p], [at + 12, small(A.p)]]);
        v.move(q.id + b.k + 'Z', true, [[0, small(A.p)], [at, small(A.p)], [at + 12, A.p]].concat(way.slice(1).map(function (w) { return [w[0] + 14, w[1], w[2]]; })));
      });
      if (q.more && q.more[n]) q.more[n](mv);
    }; };
    for (n = 0; n <= (q.n || 8); n++) go[n] = run(n);
    return { s: s, go: go };
  };
  // a known sign over its word, for the front of a solid block. st: 'dead' or 'new'
  k.over = function (name, s, z, st) { return '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:5px;line-height:1.15"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.known(name, 0, 0, 24, { state: st }) + '</svg>' + s + '</span>'; };
  // two sets of go in one step
  k.both = function (a, b) { var r = {}, n; for (n in a) r[n] = a[n]; for (n in b) (function (n) { var f = r[n], h = b[n]; r[n] = f ? function (mv) { f(mv); h(mv); } : h; })(n); return r; };
})();
