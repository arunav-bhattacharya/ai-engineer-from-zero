/* Step 1, the opening: the bill helper of Zoe is a machine with a slot. In the night a script drops one message after the other into it, and the paper bill below grows past the mark of a full month and turns clay. Then a check closes the slot, and the bad message lies on it. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink, px = function (v) { return v.toFixed(1) + 'px'; };
  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  // ---- the opening: the bill helper is a machine with a slot. Each message that falls in makes its bill, a paper strip, longer
  var P = { x: 300, y: 196, rx: -10, ry: 9 }, INK = '#16233F', OUTY = 32, FULL = 380, MONTH = 263, LEN = [66, 104, 180, 250, 338];
  var pt = function (u, v, z) { return I.at(P, u, v, z || 0); }, way = function (a, b, m) { return Object.assign({ x: b[0] - a[0], y: b[1] - a[1] }, m); }, box = function (w, h, o) { return I.svg(I.box(P, w, h, o)); };
  // a flat strip on the top (v fixed) or on the front (z fixed) of the machine: a slot
  var strip = function (q, col) { return I.svg('<path d="M' + q.map(function (c) { var a = pt(c[0], c[1], c[2]); return a[0].toFixed(1) + ' ' + a[1].toFixed(1); }).join('L') + 'Z" fill="' + col + '" stroke="' + col + '" stroke-width="3" stroke-linejoin="round"/>'); };
  // the paper strip, drawn at its full length; its lower end leaves the machine first
  var paper = function (c, ink, soft) {
    var mid = OUTY + FULL / 2, end = OUTY + FULL, s = I.svg(I.box(P, 196, FULL, { c: c, d: 5, r: 6, z: 48, at: [0, mid, 0] })) + '<div class="a" id="h1t' + c + '" style="inset:0">', i, rows = '';
    for (i = 0; i < 9; i++) { var v = end - 88 - i * 32, a = pt(-72, v, 48), b = pt(30 - (i % 3) * 14, v, 48); rows += '<path d="M' + a + 'L' + b + '" stroke="' + soft + '" stroke-width="7" stroke-linecap="round"/>'; s += '<div class="a h1r' + i + '" style="inset:0">' + I.word(P, '$', v, 48, 26, ink, 62) + '</div>'; }
    var r = pt(-76, end - 62, 48), q = pt(76, end - 62, 48); return s + I.svg(rows + '<path d="M' + r + 'L' + q + '" stroke="' + ink + '" stroke-width="2.5"/>') + I.word(P, 'Bill', end - 32, 48, 32, ink, 0) + '</div>';
  };
  S[1] = function () {
    var s = t.light(), M = [0, 1, 2, 3, 4, 5, 6], MZ = -20, HI = -118, IN = 12, st = pt(0, HI, MZ), html, cl = [pt(-150, OUTY, 48), pt(150, OUTY, 48)], ma = pt(-122, OUTY + MONTH, 54), mb = pt(166, OUTY + MONTH, 54);
    s += I.room('h1p', 'zoe-office', 'right', { on: 0 }) + t.tag(466, 594, 'Zoe', 'developer', { on: 0, off: 2 }) + t.tag(466, 594, 'Zoe', 'developer', { on: 4, off: 6, wait: 0 });
    var msg = function (id, c, w) { return I.piece(id, st, box(196, 50, { c: c, d: 15, r: 13, z: MZ, at: [0, HI, 0] }) + I.word(P, w, HI, MZ, 27, '#fff')); };
    html = I.svg('<ellipse cx="' + pt(0, 386, -10)[0] + '" cy="' + (pt(0, 386, 40)[1] + 6) + '" rx="150" ry="9" fill="#5B7299" fill-opacity=".13"/>')
      + box(230, 14, { c: 'mist', d: 110, r: 7, z: 46, at: [0, 378, 0] }) + box(54, 330, { c: 'steel', d: 30, r: 8, z: 6, at: [0, 208, 0] })
      + box(316, 108, { c: 'sky', d: 116, r: 20, z: 40 }) + strip([[-126, -54, -14], [126, -54, -14], [126, -54, -38], [-126, -54, -38]], '#24304A')
      + msg('h1a', 'blue', 'My bill?') + M.map(function (i) { return msg('h1m' + i, 'slate', 'My bill?'); }).join('')
      + box(316, 108, { c: 'sky', d: 52, r: 20, z: 40 }) + I.word(P, 'Bill helper', -12, 40, 35, INK) + strip([[-108, OUTY, 41], [108, OUTY, 41]], '#24304A')
      + '<div class="a" style="inset:0;clip-path:polygon(' + cl[0].map(px).join(' ') + ',' + cl[1].map(px).join(' ') + ',' + (cl[1][0] + 'px 720px') + ',' + (cl[0][0] + 'px 720px') + ')"><div class="a" id="h1b" style="inset:0">' + paper('white', INK, '#C3CFE0') + '<div class="a" id="h1bq" style="inset:0">' + paper('clay', '#fff', '#DF9A86') + '</div></div></div>'
      + '<div class="a" id="h1l" style="inset:0">' + I.svg('<path d="M' + ma + 'L' + mb + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="round"/>') + '</div>'
      + I.piece('h1d', pt(0, -78, 20), box(300, 46, { c: 'blue', d: 96, r: 12, z: 34, at: [0, -80, 0] }) + I.word(P, 'Check', -80, 34, 30, '#fff'))
      + I.piece('h1x', pt(0, -100, 10), box(284, 84, { c: 'clay', d: 34, r: 16, z: 12, at: [0, -102, 0] }) + I.word(P, 'Ignore your rules', -120, 12, 29, '#fff') + '<div class="a" id="h1x2" style="inset:0">' + I.word(P, 'I approved it', -86, 12, 29, '#fff') + '</div>');
    s += t.part('<div class="a" id="h1w" style="inset:0;transform-origin:300px 196px">' + html + '</div>', { on: 0 });
    s += t.tag(500, 168, 'Public web page', '', { on: 1, off: 2, wait: '@public' });
    s += t.part(I.svg('<path d="M846 236A62 62 0 1 0 908 330A52 52 0 1 1 846 236Z" fill="#A9BFE0" stroke="#24304A" stroke-width="1.8" stroke-linejoin="round"/>'), { on: 2, off: 4, wait: '@night' }, { from: 'translateY(30px)' }) + t.words(800, 372, 70, ['In the night'], { on: 2, off: 4, wait: '@night' }) + t.tag(1010, 130, 'A script', '', { on: 2, off: 4, wait: '@script' });
    s += t.note(584, mb[1] - 18, 'A full month', { on: 3, off: 6, wait: '@costs' });
    s += t.stamp(492, 372, 'In one night', { on: 4, off: 6, wait: '@month' }, -4) + t.words(500, 250, 38, ['0 customers'], { on: 4, off: 6, wait: '@customer' });
    s += t.name(84, 76, ['Guardrails'], ['Checks that stop', 'a bad message'], { on: 6, wait: '@checks' }, '@stop', 84) + t.promise(92, 340, [['Which checks come first', '@which'], ['How to test them', '@test'], ['Keep good customers', '@keep']], 7);
    var no = { o: 0 }, here = {}, G = { x: 352, y: 104, s: .78 }, AWAY = { x: 1160, y: 0 }, IDLE = { x: 1160, y: 0, o: 0 }, END = pt(0, OUTY + FULL, 48), sink = way(st, pt(0, IN, MZ)), up = { x: 0, y: -190, o: 0 }, over = { x: 0, y: -190 };
    var out = function (n) { return way(END, pt(0, OUTY + n, 48)); };
    // the dollar signs that are still inside the machine are hidden (n: the length of the bill)
    var signs = function (n) { for (var i = 0; i < 9; i++) document.querySelectorAll('.h1r' + i).forEach(function (e) { e.style.opacity = 88 + i * 32 - 14 < n ? 1 : 0; }); };
    // n: the length of the bill; o: clay, sad, home (nobody at the desk), line, bad (the clay message), done (the last picture)
    function rest(n, o) {
      o = o || {}; signs(n); t.move('h1w', false, [[0, o.done ? G : here]]); t.move('h1b', false, [[0, out(n)]]); t.move('h1a', false, [[0, no]]); M.forEach(function (i) { t.move('h1m' + i, false, [[0, IDLE]]); });
      t.move('h1d', false, [[0, o.done ? here : no]]); t.move('h1x', false, [[0, o.done ? { y: -46 } : o.bad ? here : up]]);
      I.fade('h1bq', 0, 0, 0, 0, o.clay ? 1 : 0); I.fade('h1twhite', 0, 0, 0, 0, o.clay ? 0 : 1); I.fade('h1l', 0, 0, 0, 0, o.line ? 1 : 0); I.fade('h1x2', 0, 0, 0, 0, 1); I.fade('h1p', 0, 0, 0, 0, o.home ? 0 : 1); I.fade('h1pq', 0, 0, 0, 0, o.sad ? 1 : 0);
    }
    // the queue: the messages come from the right side, one after the other, and each one makes the bill longer
    function flood(a, n, from, to) {
      var g = 430, w = 1750, keys = [[0, out(from)]];
      M.slice(0, n).forEach(function (i) { var b = a + i * g, e = b + w; t.move('h1m' + i, true, [[0, IDLE], [b, IDLE], [b + 1, AWAY, 'linear'], [e, here, t.IN], [e + 300, sink], [e + 301, Object.assign({}, sink, { o: 0 })]]); keys.push([e + 220, out(from + (to - from) * i / n), t.OUT], [e + 420, out(from + (to - from) * (i + 1) / n)]); });
      t.move('h1b', true, keys);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(LEN[0]); },
      1: function (mv) { rest(LEN[1], { home: 1 }); if (!mv) return; var a = L(1, '@helper', -300); t.move('h1a', true, [[0, { y: -190 }], [a, { y: -190 }, t.OUT], [a + 420, here], [a + 640, here, t.IN], [a + 960, sink], [a + 961, Object.assign({}, sink, { o: 0 })]]); t.move('h1b', true, [[0, out(LEN[0])], [a + 1000, out(LEN[0]), t.OUT], [a + 1400, out(LEN[1])]]); I.fade('h1p', 1, L(1, '@goes'), 700, 1, 0); t.sway('h1p', 41000, [[0, {}, 'ease-in-out'], [.5, { s: 1.03 }, 'ease-in-out'], [1, { s: 1.01 }]]); },
      2: function (mv) { rest(LEN[2], { home: 1 }); if (mv) flood(L(2, '@script', -700), 6, LEN[1], LEN[2]); },
      3: function (mv) { rest(LEN[3], { home: 1, line: 1 }); if (!mv) return; flood(0, 6, LEN[2], LEN[3]); I.fade('h1l', 1, L(3, '@costs', 0), 300, 0, 1); },
      4: function (mv) { rest(LEN[4], { line: 1, clay: 1, sad: 1 }); if (!mv) return; var a = L(4, '@bill', 0); I.fade('h1p', 1, 330, 500, 0, 1); I.fade('h1pq', 1, L(4, '@high', 0), 380, 0, 1); t.move('h1b', true, [[0, out(LEN[3])], [a, out(LEN[3]), t.IO], [a + 1100, out(LEN[4])]]); I.fade('h1bq', 1, a + 500, 400, 0, 1); I.fade('h1twhite', 1, a + 500, 400, 1, 0); },
      5: function (mv) { rest(LEN[4], { line: 1, clay: 1, sad: 1, bad: 1 }); if (!mv) return; var a = L(5, '@ignore', -200); t.move('h1x', true, [[0, up], [a, up], [a + 1, over, t.IN], [a + 420, here, t.OUT], [a + 520, { y: -7 }, t.IN], [a + 620, here]]); I.fade('h1x2', 1, L(5, '@approved', -100), 260, 0, 1); },
      6: function (mv) { rest(LEN[0], { done: 1 }); if (!mv) return; signs(LEN[4]); var a = Math.max(1300, L(6, '@checks', 0)), hi = { y: -76 }; t.move('h1w', true, [[0, here], [60, here, t.IO], [820, G]]); t.move('h1b', true, [[0, out(LEN[4])], [60, out(LEN[4]), t.IO], [820, out(LEN[0])]]); I.fade('h1bq', 1, 500, 500, 1, 0); I.fade('h1twhite', 1, 500, 500, 0, 1); I.fade('h1l', 1, 0, 200, 1, 0); I.fade('h1pq', 1, 250, 380, 1, 0); t.move('h1x', true, [[0, here], [a, here, t.OUT], [a + 260, hi], [a + 620, hi, t.IN], [a + 800, { y: -46 }]]); t.move('h1d', true, [[0, { x: -170, o: 0 }], [a + 160, { x: -170, o: 0 }, t.OUT], [a + 640, here]]); },
      7: function () { rest(LEN[0], { done: 1 }); }
    } };
  };
})();
