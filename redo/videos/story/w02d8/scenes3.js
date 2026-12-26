/* The 3D diagrams: the glass of the opening comes back. Step 8 (the texts end at the cutoff, a new page finds no place), step 13 (the prompt is a tray, and the docs go in), step 18 (the whole picture) */
(function () {
  var k = KIT, S = k.S, t = k.work, v = k.studio, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, CAM = [2600, '40% 30%'], GONE = { x: 0, y: 0, o: 0 }, RED = k.COL.RED;
  var lift = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 16, z: (q.z || 0) + 30 }), v.IO], [a + 640, q]]); };
  // a block changes its colour at the key n of its way: the first one gets small, the second one stands at the same place. The size does it, because an opacity takes the depth away
  var swap = function (a, b, way, n) { var t0 = way[n][0], tiny = Object.assign({}, way[n][1], { s: .001 }); v.move(a, true, way.slice(0, n + 1).concat([[t0 + 1, tiny]])); v.move(b, true, [[0, tiny], [t0 - 1, tiny]].concat(way.slice(n))); };
  var sway = function (id, mv) { if (mv) v.sway(id, 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 2.5 }, 'ease-in-out'], [1, { ry: -1 }]]); };

  // step 8: the texts of the model stand in the glass; the page of June 2026 comes too late, turns to clay and falls
  S[8] = function () {
    var s = '', X = 96, W = 700, H = 78, P = { x: X + W / 2 + 10, y: 206, rx: -15, ry: -8 }, N = ['Books', 'Web pages', 'Code', 'Old docs'], bw = 158, at = function (i) { return v.on(P, { x: -W / 2 + 24 + bw / 2 + i * (bw + 7), y: 1, z: -16 }); };
    var WAIT = { x: 1060, y: 200, z: 20, rx: -15, ry: -8 }, LAND = { x: 926, y: 250, z: 0, rx: -15, ry: -8, rz: 6, s: .94 }, WX = 96, WW = 620, RX = 748, RW = 436;
    s += t.txt(X, 126, 'Texts that the model read', { on: 0, now: ['1@texts'] }, B) + v.scene(v.shade('g8s', W, 46, .12) + v.glass('g8w', W + 22, H + 26, '', { d: 74, r: 22, e: 7 }) + N.map(function (q, i) { return v.solid('g8' + i, q, bw, H, 'sand', { fs: 24, d: 46 }); }).join('') + v.solid('g8n', 'NumPy 2.5', 168, H, 'mint', { fs: 24, d: 46 }) + v.solid('g8x', 'NumPy 2.5', 168, H, 'clay', { fs: 24, d: 46 }), { on: 0 }, 'g8cam', CAM);
    s += t.txt(X + W + 34, 126, 'Data cutoff', { on: 1, now: ['1@cutoff'], wait: '@cutoff' }, B) + part('<path d="M' + (X + W + 22) + ',112 V296" stroke="#4680DB" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round"/>', KP({ on: 1, wait: '@cutoff' }));
    s += t.txt(1034, 260, 'Too late', { on: 3, wait: 0 }, t.BAD);
    s += t.term(WX, 312, WW, 284, 'ollama run qwen3.5:4b', { on: 2, now: [], wait: 0 }) + t.cmd(WX + 14, 388, WW - 28, '&gt;&gt;&gt; What is the newest NumPy?', { on: 2, now: ['2@newest'], wait: 200 }) + t.cmd(WX + 14, 428, WW - 28, '<tspan fill="#8FE3A0">... is version 2.1.3 ...</tspan>', { on: 2, now: ['2@version'], wait: '@named' });
    s += t.cmd(WX + 14, 500, WW - 28, '&gt;&gt;&gt; What is your cutoff date?', { on: 4, now: ['4@asked'], wait: 0 }) + t.cmd(WX + 14, 540, WW - 28, '<tspan fill="#8FE3A0">... is October 2026.</tspan>', { on: 4, now: ['4@october'], wait: '@said' }) + part(k.note(WX, 624, 'Real answers'), KP({ on: 2, wait: '@named' }));
    s += k.duo(RX, 312, RW, 'The real one: 2.5.4', 'Version 2.5 is from June 2026', { on: 3, now: [3, '5@version'], wait: 0 }, '#7FA487') + t.block(RX, 432, RW, 62, 'The two answers do not fit', RED[0], RED[1], { on: 5, now: ['5@fit'], wait: '@two' });
    s += part(k.xmark(RX + 14, 540) + text(RX + 38, 548, 'Ask the model for its cutoff'), KP({ on: 6, now: [], wait: '@ask' })) + part(k.tick(RX + 14, 590) + text(RX + 38, 598, 'Look at its model card', B), KP({ on: 6, wait: '@look' }));
    function rest(n) { v.move('g8w', false, [[0, P]]); v.move('g8s', false, [[0, { x: P.x, y: P.y + H / 2 + 34, z: -160 }]]); N.forEach(function (q, i) { v.move('g8' + i, false, [[0, at(i)]]); }); v.move('g8n', false, [[0, n > 0 && n < 3 ? WAIT : GONE]]); v.move('g8x', false, [[0, n > 2 ? LAND : GONE]]); }
    var go = { 0: function () { rest(0); },
      1: function (mv) { rest(1); sway('g8cam', mv); v.move('g8n', mv, v.slide(WAIT, L(1, '@newest', 100), 700)); v.glow('g8wr', mv, L(1, '@cutoff', 0), 1700); },
      2: function () { rest(2); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@two', 200), hit = Object.assign({}, WAIT, { x: 922 }), way = [[0, WAIT], [a, WAIT, v.IN], [a + 420, hit, v.OUT], [a + 640, Object.assign({}, WAIT, { x: 962, rz: 5 }), v.IN], [a + 1080, LAND, v.OUT], [a + 1180, Object.assign({}, LAND, { y: LAND.y - 8 }), v.IN], [a + 1280, LAND]]; swap('g8n', 'g8x', way, 2); } };
    [4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 13: the prompt is a tray. The version goes in and is not enough; the page of the docs takes its place
  S[13] = function () {
    var s = '', X = 96, W = 548, H = 110, RX = 688, RW = 496, P = { x: X + W / 2 + 10, y: 240, rx: -15, ry: -8 }, at = function (x) { return v.on(P, { x: x, y: 2, z: -18 }); }, Q = at(132), D = at(-140), OUT = { x: 236, y: 372, z: 0, rx: -15, ry: -8, rz: -5, s: .82 };
    var bar = function (i, name, n, o, c) { var y = 172 + i * 92; return part('<rect class="hl" x="' + (RX + 10) + '" y="' + (y - 34) + '" width="' + (RW - 20) + '" height="82" rx="10"/>' + text(RX + 24, y, name) + text(RX + RW - 24, y, n + ' of 20', { a: 'end', s: t.bold }) + '<rect x="' + (RX + 24) + '" y="' + (y + 14) + '" width="' + (RW - 48) + '" height="22" rx="6" fill="#EEF0F4"/><rect x="' + (RX + 24) + '" y="' + (y + 14) + '" width="' + ((RW - 48) * n / 20) + '" height="22" rx="6" fill="' + c + '"/>', KP(o)); };
    s += t.txt(X, 128, 'The prompt of Victor', { on: 0, now: ['1@line'] }, B);
    s += v.scene(v.shade('gds', W, 52, .12) + v.glass('gdw', W + 24, H + 34, '', { d: 88, r: 26, e: 8 }) + v.solid('gdq', 'The question', 258, H, 'sky', { fs: 25, d: 54, sub: 'Energy of one server' }) + v.solid('gdv', 'We use NumPy 2.5', 256, H, 'white', { fs: 24, d: 54 }) + v.solid('gdd', 'NumPy docs', 262, H, 'mint', { fs: 25, d: 54, sub: 'version 2.5' }), { on: 0 }, 'gdcam', CAM);
    s += t.chip(X, 388, W + 10, 'numpy.trapezoid(y, x=None, dx=1.0)', { on: 4, now: ['4@docs', '6@text'], wait: '@function' }) + t.txt(X, 438, 'This line is now in the prompt', { on: 5, wait: '@name' }, B);
    s += part('<rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="306" rx="12"/>', KP({ on: 0 })) + bar(0, 'Only the question', 1, { on: 0, now: [] }, '#C79C8C') + bar(1, 'With the version', 3, { on: 3, now: ['3@three'], wait: '@three' }, '#C79C8C') + bar(2, 'With the docs', 20, { on: 5, now: ['5@twenty'], wait: '@twenty' }, '#5E9698') + part(k.note(RX + RW, 444, 'Answers with the new name, two small models', 'end'), KP({ on: 0 }));
    s += part('<rect class="sheet" x="' + X + '" y="464" width="1088" height="160" rx="12"/>', KP({ on: 6, wait: 0 })) + k.model(X + 90, 536, .66, 'm12', { on: 6, now: ['6@model'], wait: 0 }, 0) + t.txt(X + 176, 520, 'The same parameters', { on: 6, wait: '@parameters' }, B) + t.txt(X + 176, 560, 'It did not learn', { on: 6, wait: '@learn' }, { c: 'k' });
    s += t.txt(536, 502, 'No docs', { on: 6, wait: '@name' }, { c: 'k' }) + k.odd(684, 494, 250, 'trapezoid', 13.3, '13%', { on: 6, now: [], wait: '@name' }, '#C79C8C') + t.txt(536, 576, 'With docs', { on: 6, wait: '@text' }, B) + k.odd(684, 568, 250, 'trapezoid', 99, '99%', { on: 6, now: [], wait: '@text' }, '#5E9698');
    function rest(n) { v.move('gdw', false, [[0, P]]); v.move('gds', false, [[0, { x: P.x, y: P.y + 92, z: -160 }]]); v.move('gdq', false, [[0, Q]]); v.move('gdv', false, [[0, n === 2 || n === 3 ? D : GONE]]); v.move('gdd', false, [[0, n > 3 ? D : GONE]]); }
    return { s: s, dy: 2, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); sway('gdcam', mv); lift('gdq', mv, Q, L(1, '@line', 0)); },
      2: function (mv) { rest(2); v.move('gdv', mv, v.drop(D, L(2, '@writes', 100), 620, 40)); }, 3: function () { rest(3); },
      4: function (mv) { rest(4); var a = L(4, '@docs', 500); v.move('gdv', mv, mv ? [[0, D], [a, D, v.IO], [a + 420, Object.assign({}, D, { y: D.y - 40, x: D.x - 60, o: 0 })]] : [[0, GONE]]); v.move('gdd', mv, v.drop(D, a + 420, 620, 40)); },
      5: function (mv) { rest(5); v.glow('gdwr', mv, L(5, '@twenty', 0), 1500); }, 6: function (mv) { rest(6); lift('gdd', mv, D, L(6, '@text', 200)); }
    } };
  };

  // step 18: three stages before the first word; the prompt is the tray that brings the new page
  S[18] = function () {
    var s = '', X = 96, H = 80, ST = [['a', 'Old text', 'Pre-training', 'sand', 206], ['b', 'Good answers', 'Fine-tuning', 'sky', 466], ['c', 'Rewards', 'People and tests', 'violet', 726]], sp = function (q) { return { x: q[4], y: 164, rx: -15, ry: -8 }; };
    var W = 560, P = { x: X + W / 2 + 10, y: 412, rx: -15, ry: -8 }, D = v.on(P, { x: -138, y: 1, z: -16 }), Q = v.on(P, { x: 138, y: 1, z: -16 });
    s += v.scene(ST.map(function (q) { return v.solid('gh' + q[0], q[1], 216, H, q[3], { fs: 24, d: 46, sub: q[2] }); }).join('') + v.shade('ghs', W, 46, .12) + v.glass('ghw', W + 22, H + 26, '', { d: 74, r: 22, e: 7 }) + v.solid('ghd', 'The new docs', 262, H, 'mint', { fs: 24, d: 46 }) + v.solid('ghq', 'Your question', 262, H, 'sky', { fs: 24, d: 46 }), { on: 0 }, 'ghcam', CAM);
    s += t.ar('M322,170 H338', [350, 170], { on: 3, wait: 0 }) + t.ar('M582,170 H598', [610, 170], { on: 3, wait: '@rewards' }) + t.ar('M846,170 H980', [992, 170], { on: 4, wait: 0 }) + k.model(1096, 168, .8, 'm17', { on: 0, now: [] });
    s += part('<path d="M96,246 H838" stroke="#8793AC" stroke-width="2.4"/><path d="M838,236 v20" stroke="#8793AC" stroke-width="2.4"/>' + text(96, 280, 'All before your first word', { c: 'k' }), KP({ on: 4, now: [], wait: '@ends' })) + t.txt(X, 318, 'Your prompt', { on: 1, now: ['5@prompt'], wait: 400 }, B);
    s += t.ar('M694,412 C980,412 1096,400 1096,300', [1096, 288], { on: 5, now: ['5@prompt'], wait: '@prompt' }, NAVY, { a: -90 }) + t.txt(760, 458, 'Read now, for this chat only', { on: 5, wait: '@prompt' });
    s += part('<rect x="96" y="516" width="1088" height="114" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 556, 'Your turn', B), KP({ on: 6, wait: 0 })) + k.num(286, 548, 1, { on: 6, wait: '@open' }) + t.txt(314, 556, 'Find a library in your lock file that changed this year', { on: 6, now: [], wait: '@find' }) + k.num(286, 600, 2, { on: 7, wait: 0 }) + t.txt(314, 608, 'Ask for a line with it, and compare it with the docs', { on: 7, wait: '@compare' });
    function rest(n) { ST.forEach(function (q, i) { v.move('gh' + q[0], false, [[0, n > i + (i ? 1 : 1) || n > 2 ? sp(q) : GONE]]); }); if (n === 2) v.move('gha', false, [[0, sp(ST[0])]]); v.move('ghw', false, [[0, P]]); v.move('ghs', false, [[0, { x: P.x, y: P.y + H / 2 + 34, z: -160 }]]); v.move('ghq', false, [[0, Q]]); v.move('ghd', false, [[0, n > 4 ? D : GONE]]); }
    var go = { 0: function () { rest(0); }, 1: function (mv) { rest(1); sway('ghcam', mv); lift('ghq', mv, Q, 900); }, 2: function (mv) { rest(2); v.move('gha', mv, v.drop(sp(ST[0]), L(2, '@reads', 200), 620, 36)); },
      3: function (mv) { rest(3); v.move('ghb', mv, v.drop(sp(ST[1]), L(3, '@answers', 200), 620, 36)); v.move('ghc', mv, v.drop(sp(ST[2]), L(3, '@rewards', 200), 620, 36)); }, 4: function () { rest(4); },
      5: function (mv) { rest(5); v.move('ghd', mv, v.drop(D, L(5, '@bring', 100))); k.pulse('m17', mv, [L(5, '@bring') + 900]); } };
    [6, 7].forEach(function (n) { go[n] = function () { rest(n); }; });
    return { s: s, dy: 6, go: go };
  };
})();
