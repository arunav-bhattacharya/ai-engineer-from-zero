/* Step 1, the opening: Nina carries text between an AI chat and her computer, again and again, and the test stays red. Then the text goes round without her, and the test is green; one card asks for too much. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 344, H = 352;
  var C0 = { x: 236, y: 266, z: -170, ry: 62, rx: 3 }, K0 = { x: 1044, y: 266, z: -170, ry: -62, rx: 3 }, C = { x: 262, y: 266, ry: 30, rx: 3 }, K = { x: 1018, y: 266, ry: -30, rx: 3 }, C1 = { x: 742, y: 292, ry: 30, rx: 3, s: .74 }, K1 = { x: 1062, y: 292, ry: -30, rx: 3, s: .74 }, NINA = { x: 640, y: 1010, z: 8.4 };
  function slab(id, d, dark, inside) {
    var s = '<div class="a d3" id="' + id + '" style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px;border-radius:36px">', i;
    for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + (dark ? (i > d - 5 || i < 4 ? '#55617A' : '#39445B') : (i > d - 5 || i < 4 ? '#BCCCE8' : '#D5E1F4')) + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="background:' + (dark ? 'linear-gradient(165deg,#1A2130,#0C1018)' : 'linear-gradient(165deg,#FFFFFF,#F1F6FD)') + ';box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.45)"></div><div class="a" style="inset:0;transform:translateZ(8px)">' + inside + '</div></div>';      // one flat sheet for the content: planes that lie 1 to 3 units apart lose their order in single frames
  }
  var at = function (x, y, more, s, id) { return '<div class="a t"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + x + 'px;top:' + y + 'px;' + (id ? '' : 'transform:translateZ(3px);') + more + '">' + s + '</div>'; }, bub = 'padding:11px 19px 13px;border-radius:24px;font-size:26px;font-weight:600;white-space:nowrap;';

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
  S[1] = function () {
    var hide = { x: 0, y: 0, o: 0 }, on = { x: 0, y: 0, z: 4 }, s = t.light();
    var chat = at(30, 26, 'font-size:28px;font-weight:700', 'AI chat', 'n1a') + at(30, 26, 'font-size:28px;font-weight:700', 'AI model', 'n1b') + '<div class="a" style="left:12px;top:78px;width:320px;height:1.5px;background:#DCE5F2;transform:translateZ(2px)"></div>'
      + at(92, 112, bub + 'color:#fff;background:' + t.face('me'), 'Why is it red?', 'n1q') + at(26, 194, bub + 'color:#1B2438;background:#E6EEFA', 'Maybe the date?', 'n1g') + at(30, 118, bub + 'color:#fff;background:' + t.face('me'), 'Run the test', 'n1y');
    var badge = function (id, c, l) { return at(30, 178, 'padding:13px 24px 15px;border-radius:24px;font-size:33px;font-weight:700;color:#fff;background:' + c, l, id); };
    var comp = at(30, 26, 'font-size:28px;font-weight:700;color:#fff', 'Your computer') + '<div class="a" style="left:12px;top:78px;width:320px;height:1.5px;background:#39445B;transform:translateZ(2px)"></div>' + at(30, 112, "font:600 25px/1.2 'JetBrains Mono',monospace;color:#28FE14", '$ pytest') + badge('n1r', t.face('hot'), '1 failed') + badge('n1k', 'linear-gradient(168deg,#7CC29A,#4F9E73)', '2 passed');
    s += t.person('n1p', Object.assign({}, k.CAST.Nina, { pose: 'stand' }), { on: 0, off: 5 }, NINA) + t.person('n1s', Object.assign({}, k.CAST.Nina, { pose: 'stand', mood: 'sad' }), { on: 3, off: 5, wait: '@still' }, NINA) + t.tag(590, 604, 'You', '', { on: 1, off: 5, wait: '@you' });
    s += t.scene(t.shade('n1f', 460, 70, .13) + t.shade('n1h', 460, 70, .13) + slab('n1c', 96, 0, chat) + slab('n1m', 96, 1, comp) + t.card('n1e', 'Error', { kind: 'hot', icon: 'bug', fs: 30, h: 78, w: 190, r: 27, d: 14, pad: 26 }) + t.card('n1i', 'Idea', { kind: 'you', fs: 30, h: 78, w: 150, r: 27, d: 14 }) + t.card('n1t', 'Run the test', { kind: 'me', fs: 25, h: 62, w: 190, r: 23, d: 12, pad: 20 }) + t.card('n1o', 'The result', { kind: 'you', fs: 25, h: 62, w: 170, r: 23, d: 12, pad: 20 }) + t.card('n1x', 'Delete all files', { kind: 'hot', fs: 27, h: 72, w: 238, r: 26, d: 14, pad: 24 }), { on: 0 }, 'n1z');
    s += t.stamp(92, 402, 'A guess', { on: 2, off: 5, wait: '@guess' }) + t.words(548, 44, 66, ['1 hour'], { on: 4, off: 5, wait: '@hour' }, '#C15E4A');
    s += t.name(84, 92, ['Agent'], ['The model asks,', 'the program does it'], { on: 5, wait: 1000 }, '@asks', 136) + t.promise(92, 440, [['How the loop works', '@works'], ['How to give it tools', '@tools'], ['How to keep control', '@control']], 7);
    s += t.stamp(950, 556, 'Not allowed', { on: 6, wait: '@allow' }, 4);
    // a card flies in front of Nina from one block to the other; up = the height of its way
    var from = function (P, z) { return t.on(P, { x: P.ry > 0 ? 62 : -46, y: 122, z: z }); }, MID = { x: 640, y: 520, z: 170 };
    function fly(P, Q, a, ms, mid) { var u = Object.assign(from(P, 24), { o: 0 }), v = Object.assign(from(Q, 24), { o: 0 }), p = Object.assign(from(P, 60), {}), q = Object.assign(from(Q, 60), {}); return [[a, u], [a + ms * .12, p, t.IO], [a + ms * .5, Object.assign({ s: P.s ? .9 : 1 }, mid || MID), t.IO], [a + ms * .88, q], [a + ms, v]]; }
    function many(id, mv, list, last) { var q = [[0, Object.assign({}, list[0][0][1])]]; list.forEach(function (f) { q = q.concat(f); }); if (mv) t.move(id, true, q); else t.move(id, false, [[0, last || hide]]); }
    function lean(mv, keys) { ['n1p', 'n1s'].forEach(function (id) { t.move(id, mv, keys.map(function (q) { return [q[0], { x: q[1], y: 0 }, t.IO]; })); }); }
    function rest(o) {
      var P = o.loop ? C1 : C, Q = o.loop ? K1 : K; t.move('n1c', false, [[0, P]]); t.move('n1m', false, [[0, Q]]); t.move('n1f', false, [[0, { x: P.x + 10, y: o.loop ? 470 : 500, z: -240, s: P.s || 1 }]]); t.move('n1h', false, [[0, { x: Q.x - 10, y: o.loop ? 470 : 500, z: -240, s: P.s || 1 }]]);
      [['n1a', !o.loop], ['n1b', o.loop], ['n1q', o.q && !o.loop], ['n1g', o.g && !o.loop], ['n1y', o.loop], ['n1r', !o.good], ['n1k', o.good]].forEach(function (q) { t.move(q[0], false, [[0, q[1] ? on : hide]]); }); ['n1e', 'n1i', 'n1t', 'n1o'].forEach(function (id) { t.move(id, false, [[0, hide]]); }); t.move('n1x', false, [[0, o.x ? BAD : hide]]); lean(false, [[0, 0]]);
    }
    var BAD = { x: 906, y: 470, z: 190, ry: -6, rz: -3 }, UP = { x: 902, y: 120, z: 150 }, LOW = { x: 902, y: 350, z: 150 };
    var show = function (id, mv, a, back) { t.move(id, mv, back ? [[0, on], [a, on], [a + 300, hide]] : [[0, { x: 0, y: 0, z: 4, o: 0 }], [a, { x: 0, y: 14, z: 4, o: 0 }, t.OUT], [a + 320, on]]); };
    // n rounds of the loop from the time a on, each `ms` long
    function round(mv, a, ms, n) { var x = [], y = [], i; for (i = 0; i < n; i++) { x.push(fly(C1, K1, a + i * ms, ms * .5, LOW)); y.push(fly(K1, C1, a + (i + .5) * ms, ms * .48, UP)); } many('n1t', mv, x); many('n1o', mv, y); }
    return { s: s, bare: 1, go: {
      0: function () { rest({}); t.move('n1c', false, [[0, C0]]); t.move('n1m', false, [[0, K0]]); },
      1: function (mv) { rest({ q: 1 }); t.move('n1c', mv, [[0, C0, t.OUT], [1500, C]]); t.move('n1m', mv, [[0, K0, t.OUT], [1500, K]]); var a = Math.max(1000, L(1, '@ask', -400)); many('n1e', mv, [fly(K, C, a, 1500)]); lean(mv, [[0, 0], [a, 34], [a + 1400, -34], [a + 2000, 0]]); show('n1q', mv, a + 1350); },
      2: function (mv) { rest({ q: 1, g: 1 }); show('n1g', mv, L(2, '@guess', -500)); },
      3: function (mv) { rest({ q: 1, g: 1 }); var a = L(3, '@try', 0), b = Math.max(a + 1900, L(3, '@copy', -100)); many('n1i', mv, [fly(C, K, a, 1500)]); many('n1e', mv, [fly(K, C, b, 1600)]); lean(mv, [[0, 0], [a, -34], [a + 1400, 34], [b, 34], [b + 1500, -34], [b + 2100, 0]]); },
      4: function (mv) { rest({ q: 1, g: 1 }); var m = 1000, x = [], y = [], l = [[0, 0]], i; for (i = 0; i < 3; i++) { x.push(fly(C, K, i * 2 * m + 100, m)); y.push(fly(K, C, (i * 2 + 1) * m + 100, m)); l.push([i * 2 * m + 100, -34], [(i * 2 + 1) * m + 100, 34]); } l.push([6 * m + 100, 0]); many('n1i', mv, x); many('n1e', mv, y); lean(mv, l); },
      5: function (mv) {
        rest({ loop: 1, good: 1 }); [['n1c', C, C1], ['n1m', K, K1]].forEach(function (q) { t.move(q[0], mv, [[0, q[1]], [200, q[1], t.IO], [1200, q[2]]]); }); [['n1f', C, C1, 10], ['n1h', K, K1, -10]].forEach(function (q) { t.move(q[0], mv, [[0, { x: q[1].x + q[3], y: 500, z: -240 }], [200, { x: q[1].x + q[3], y: 500, z: -240 }, t.IO], [1200, { x: q[2].x + q[3], y: 470, z: -240, s: .74 }]]); });
        ['n1q', 'n1g', 'n1a'].forEach(function (id) { if (mv) show(id, mv, 0, 1); }); show('n1b', mv, 300); var a = Math.max(1300, L(5, '@asks', 0)); round(mv, a, 1700, 2); show('n1y', mv, a - 250); show('n1r', mv, a + 2650, 1); show('n1k', mv, a + 2700); if (!mv) { t.move('n1r', false, [[0, hide]]); }
      },
      6: function (mv) { rest({ loop: 1, good: 1, x: 1 }); round(mv, 0, 900, 4); var a = L(6, '@or', 0), u = Object.assign(from(C1, 24), { o: 0 }); t.move('n1x', mv, [[0, u], [a, u], [a + 200, from(C1, 70), t.OUT], [a + 1000, BAD]]); },
      7: function () { rest({ loop: 1, good: 1, x: 1 }); }
    } };
  };
})();
