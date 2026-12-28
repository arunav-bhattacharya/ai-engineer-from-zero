/* The 3D diagrams: each hard limit is a gate of glass, and the models are solid blocks that go through it, or turn to clay and stay outside. */
(function () {
  var k = KIT, S = k.S, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN;
  // ---- a small stage for the 3D diagrams. things: [id, function (n) { the pose at the end of sentence n, or 0 when it is not there }]; acts: {n: function () { its motion }}
  var GONE = { x: 0, y: 0, o: 0 };
  function stage(things, acts, last) { var go = {}, n; for (n = 0; n <= last; n++) (function (n) { go[n] = function (mv) { things.forEach(function (q) { v.move(q[0], false, [[0, q[1](n) || GONE]]); }); if (mv && acts[n]) acts[n](); }; })(n); return go; }
  var T = function (b, w, later) { return Math.max(0, k.when(b, w, 0) + (later || 0)); };
  var lift = function (id, P, a) { v.move(id, true, [[0, P], [a + 1, P, v.IO], [a + 260, Object.assign({}, P, { y: P.y - 12, z: (P.z || 0) + 30 }), v.IO], [a + 640, P]]); };
  // a way through some places: [[ms at the start, pose], ...], each part takes `ms`
  var way = function (id, list, ms, hide) { var K = [], i, a = list[0]; K.push([0, hide ? Object.assign({}, a[1], { o: 0 }) : a[1]]); if (hide) { K.push([a[0] + 1, Object.assign({}, a[1], { o: 0 })]); K.push([a[0] + 160, a[1]]); } for (i = 1; i < list.length; i++) { K.push([Math.max(list[i][0], K[K.length - 1][0] + 1), list[i - 1][1], v.IO]); K.push([K[K.length - 1][0] + (list[i][2] || ms || 600), list[i][1]]); } v.move(id, true, K); };
  var logo = function (n, z, dead) { return '<svg width="' + z + '" height="' + z + '" viewBox="' + [-z / 2, -z / 2, z, z].join(' ') + '" style="vertical-align:-' + z * .22 + 'px;margin-right:10px;overflow:visible">' + (n === 'data' || n === 'serve' ? k.icon(n, 0, 0) : n === 'embedding' ? k.known(n, 0, 0, z, { state: dead }) : k.logo(n, 0, 0, z)) + '</svg>'; };
  var name3 = function (id, s, z) { return '<div class="a" id="' + id + '" style="left:0;top:0;width:0;height:0"><div class="a t" style="left:0;top:0;white-space:nowrap;font-size:' + (z || 24) + 'px;font-weight:650;color:#1F2A44">' + s + '</div></div>'; };
  var up = function (n, p) { return function (m) { return m >= n && p; }; }, plain = function (x, y, z, more) { return Object.assign({ x: x, y: y, z: z || 0, rx: -8, ry: -10 }, more); };

  // the block changes its colour at key i of its way: the first one goes and the second one comes at the same place, so both keep their sides
  var swap = function (id, id2, W, i) { var q = W[i], tiny = function (p) { return Object.assign({}, p, { s: .001 }); }; v.move(id, true, W.slice(0, i + 1).concat([[q[0] + 1, tiny(q[1])]])); v.move(id2, true, [[0, tiny(q[1])], [q[0], tiny(q[1])], [q[0] + 1, q[1], q[2]]].concat(W.slice(i + 1))); };

  // step 7: three gates. A model goes through a gate, or it is out
  S[7] = function () {
    var h = k.h, w = k.work, o = h.o, B = h.B, s = '', GX = [384, 664, 944], Y = [182, 240, 298, 356], PX = [204, 522, 802, 1102], W = 172, M = [['claude', 'Claude', 0], ['embedding', 'nomic', 1], ['qwen', 'qwen3.5:9b', 3], ['qwen', 'qwen3.5:4b', 3]];
    s += v.scene(v.shade('f7s', 1000, 44, .12) + M.map(function (m, i) { var b = logo(m[0], 22) + m[1]; return v.solid('f7m' + i, b, W, 48, 'sky', { d: 30, fs: 22, r: 10 }) + (m[2] < 3 ? v.solid('f7x' + i, (i ? logo(m[0], 22, 'dead') : '') + m[1], W, 48, 'clay', { d: 30, fs: 22, r: 10 }) : ''); }).join('') + GX.map(function (x, i) { return v.glass('f7g' + i, 74, 262, '', { d: 84, r: 20, e: 8 }); }).join(''), { on: 0 }, 'f7cam', [2400, '50% 34%']);
    [['Data', 2, '@data'], ['Work', 4, '@work'], ['Window', 6, '@window']].forEach(function (q, i) { s += h.tag((i + 1) + '. ' + q[0], GX[i], 122, { on: 2, now: [q[1] + q[2]], wait: k.when(2, '@limit') + i * 160 }); });
    s += h.tag('Out', 218, 122, o('3@out', '3@out')) + h.tag('Out', 522, 122, o('5@out', '5@out'));
    k.dir = 'bot';
    s += h.shell(96, 414, 536, 3, 'Terminal', [['$ ollama show nomic-embed-text', { on: 4, now: ['4@command'], wait: '@work' }, 0, ['ty7', k.when(4, '@command', 0) - 500, 44]], ['  Capabilities', { on: 4, wait: '@lists' }], ['    embedding', { on: 4, now: ['5@numbers'], wait: '@lists' }]], { on: 4, wait: '@work' });
    s += h.duo(664, 414, 520, 'The window of qwen3.5', '262,144 tokens, small pieces of text', o('6@window', '6@most'), NAVY, {}) + h.duo(664, 526, 520, 'One question and its answer', '2,300 tokens: they fit', o('7@message', '7@fit'), GREEN, {}, o('7@fit'));
    // where model i stands after sentence n: 0 = in front of the first gate
    var place = function (i, n) { var g = n >= 7 ? 3 : n >= 5 ? 2 : n >= 3 ? 1 : 0; return Math.min(g, M[i][2]); }, P = function (i, g) { return plain(PX[g], Y[i], 0); }, OUT = function (i) { return plain(PX[M[i][2]], Y[i], 20); }, outAt = [3, 5];
    var things = [['f7s', up(2, { x: 640, y: 398, z: -200 })]]; GX.forEach(function (x, i) { things.push(['f7g' + i, up(2, plain(x, 266, 40, { ry: -24 }))]); });
    M.forEach(function (m, i) { things.push(['f7m' + i, function (n) { return n >= 1 && !(i < 2 && n >= outAt[i]) && P(i, place(i, n)); }]); if (i < 2) things.push(['f7x' + i, up(outAt[i], OUT(i))]); });
    var walk = function (i, g, a) { way('f7m' + i, [[0, P(i, g)], [a, P(i, g + 1), 1000]], 1000); };
    var fail = function (i, a) { var p = P(i, M[i][2]), e = OUT(i), W1 = [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { x: p.x + 46 }), v.OUT], [a + 640, Object.assign({}, p, { x: p.x + 4 }), v.IO], [a + 900, e]]; swap('f7m' + i, 'f7x' + i, W1, 2); };
    return k.typed({ s: s, dy: 2, go: stage(things, {
      1: function () { M.forEach(function (m, i) { v.move('f7m' + i, true, v.slide(P(i, 0), i === 0 ? T(1, '@claude', -200) : T(1, '@three', -100 + i * 160), 600, -160)); }); },
      2: function () { GX.forEach(function (x, i) { v.move('f7g' + i, true, v.drop(plain(x, 266, 40, { ry: -24 }), T(2, '@limit', -300 + i * 160), 640, 170)); }); v.glow('f7g0r', true, T(2, '@data', 300), 1500); },
      3: function () { fail(0, T(3, '@vendor', 0)); [1, 2, 3].forEach(function (i) { walk(i, 0, T(3, '@out', -200 + i * 130)); }); },
      4: function () { v.glow('f7g1r', true, T(4, '@work', -100), 1500); },
      5: function () { fail(1, T(5, '@cannot', -100)); [2, 3].forEach(function (i) { walk(i, 1, T(5, '@out', -500 + i * 130)); }); },
      6: function () { v.glow('f7g2r', true, T(6, '@window', -100), 1500); },
      7: function () { [2, 3].forEach(function (i) { walk(i, 2, T(7, '@fit', -500 + i * 130)); }); },
      8: function () { lift('f7m3', P(3, 3), T(8, '@small', -100)); lift('f7m2', P(2, 3), T(8, '@larger', -100)); }
    }, 8) }, 8);
  };

  // step 18: the whole way. Two gates, four models, one pick
  S[18] = function () {
    var h = k.h, w = k.work, o = h.o, B = h.B, KP = h.KP, s = '', GX = [420, 850], Y = [142, 204, 266, 328], PX = [204, 636, 1078], N = [['claude', 'Claude', 0], ['embedding', 'nomic', 0], ['qwen', 'qwen3.5:9b', 2], ['qwen', 'qwen3.5:4b', 2]];
    s += v.scene(v.shade('f18s', 1000, 44, .12) + N.map(function (m, i) { var b = logo(m[0], 24) + m[1], q = { d: 32, fs: 22, r: 11 }; return v.solid('f18m' + i, b, 208, 50, 'sky', q) + (i !== 2 ? v.solid('f18x' + i, i === 3 ? b : (i ? logo(m[0], 24, 'dead') : '') + m[1], 208, 50, i === 3 ? 'mint' : 'clay', q) : ''); }).join('') + GX.map(function (x, i) { return v.glass('f18g' + i, 128, 276, '', { d: 84, r: 22, e: 8 }); }).join(''), { on: 0 }, 'f18cam', [2400, '50% 34%']);
    s += h.tag('Hard limits', GX[0], 402, o('1@way', '2@limits')) + h.tag('Your own test', GX[1], 402, o('1@way+300', '3@test'));
    s += h.tag('Out', 226, 402, o('2@remove', '2@remove')) + h.tag('The pick', 1078, 402, o('4@wins', '4@wins')) + h.tag('settings.py', 640, 152, o('5@settings', '5@settings')) + h.tag('test_model.py', 640, 204, o('5@test', '5@test'));
    s += part(k.paper(96, 432, 1088, 186, '', NAVY) + text(124, 476, 'Your turn: one task of your own', B) + '<path class="rule" d="M124,494 H1156"/>', KP({ on: 6, wait: 0 })) + [['1', 'Write 8 messages, each with its right answer', 6, '@write'], ['2', 'Run two models, and read each wrong answer', 7, '@run']].map(function (r, i) { var q = 530 + i * 50; return h.num(142, q - 8, r[0], { on: r[2], wait: r[3] }) + part('<rect class="hl" x="168" y="' + (q - 30) + '" width="640" height="44" rx="8"/>' + text(180, q, r[1]), KP({ on: r[2], now: [r[2]], wait: r[3] })); }).join('');
    var P = function (i, g) { return plain(PX[g], Y[i], 0); }, OUT = function (i) { return plain(PX[0] + 14, Y[i], 20); }, G = function (i) { return plain(GX[i], 234, 40, { ry: -24 }); };
    var things = [['f18s', up(0, { x: 640, y: 374, z: -200 })], ['f18g0', up(0, G(0))], ['f18g1', up(0, G(1))], ['f18x0', up(2, OUT(0))], ['f18x1', up(2, OUT(1))], ['f18x3', up(4, P(3, 2))]];
    N.forEach(function (m, i) { things.push(['f18m' + i, function (n) { return i < 2 ? n < 2 && P(i, 0) : (n < 4 || i === 2) && P(i, n >= 3 ? 2 : n >= 2 ? 1 : 0); }]); });
    return { s: s, dy: 2, go: stage(things, {
      1: function () { [0, 1].forEach(function (i) { v.move('f18g' + i, true, v.slide(G(i), 200 + i * 200, 640, 160)); }); },
      2: function () { var a = T(2, '@remove', -300); [0, 1].forEach(function (i) { var p = P(i, 0), b = a + i * 160, W1 = [[0, p], [b, p, v.IO], [b + 380, Object.assign({}, p, { x: p.x + 40 }), v.OUT], [b + 600, Object.assign({}, p, { x: p.x + 4 }), v.IO], [b + 860, OUT(i)]]; swap('f18m' + i, 'f18x' + i, W1, 2); }); [2, 3].forEach(function (i) { way('f18m' + i, [[0, P(i, 0)], [T(2, '@limits', -200 + i * 140), P(i, 1), 1000]], 1000); }); },
      3: function () { v.glow('f18g1r', true, T(3, '@test', -200), 1400); [2, 3].forEach(function (i) { way('f18m' + i, [[0, P(i, 1)], [T(3, '@both', -300 + i * 140), P(i, 2), 1000]], 1000); }); },
      4: function () { var p = P(3, 2), a = T(4, '@wins', -300), W1 = [[0, p], [a, p, v.IO], [a + 280, Object.assign({}, p, { y: p.y - 14, z: 44 }), v.IO], [a + 700, p]]; swap('f18m3', 'f18x3', W1, 2); },
      5: function () { lift('f18x3', P(3, 2), T(5, '@name', -100)); }
    }, 7) };
  };
})();
