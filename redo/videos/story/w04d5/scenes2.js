/* Steps 10 to 17: the log line and the hash, the copy, the golden set, the red check, the switch, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, C = k.tokd, RED = h.RED, NONE = { x: 0, y: 0, o: 0 };
  var BR = { s: 'font-weight:650;fill:#8E4636' }, GR = { s: 'font-weight:650;fill:#4C7A57' }, LN = [[.9], [.7], [.82], [.6], [.88]], P45 = { ry: -30, rx: 2 };

  // step 10: the fields of a log line, and the hash of a text
  S[10] = function () {
    var s = '', X = 96, W = 1088, y1 = 416, y2 = 540, T = { rx: -14, ry: 0 }, a = { x: 336, y: y1, z: 0, rx: -14 }, b = { x: 336, y: y2, z: 0, rx: -14 }, ha = { x: 980, y: y1, z: 0, rx: -14 }, hb = { x: 980, y: y2, z: 0, rx: -14 };
    s += w.term(X, 112, W, 176, 'calls.jsonl', { on: 0, now: ['1@log'] });
    [['{"ts": 1798208268,', 1, '@writes', ['1@line']], [' "prompt": "ticket_summary",  "version": 3,', 2, '@name', ['2@name', '2@version', '6@line']], [' "sha": "6db41d02",  "model": "qwen3.5:4b",', 2, '@model', ['2@model', '2@hash', '6@line']], [' "reply": "{ \\"issue\\": ... }"}', 2, L(2, '@hash', 0) + 500, ['6@reply']]].forEach(function (r, i) { s += w.cmd(X + 8, 172 + i * 33, W - 16, r[0], { on: r[1], now: r[3], wait: r[2] }); });
    s += w.note(X + W, 314, 'A real line, shortened', { on: 2, wait: '@name' }, 'end');
    s += w.txt(X, 344, 'The text of the prompt', { on: 3, wait: '@text' }, B) + w.txt(980, 344, 'Its hash', { on: 3, wait: '@hash' }, { a: 'middle', s: h.B.s });
    s += v.scene(v.solid('c0a', '... shown in a pager <b>alert</b>.', 480, 66, 'sky', { d: 36, fs: 25 }) + v.solid('c0b', '... shown in a pager <b>message</b>.', 480, 66, 'sky', { d: 36, fs: 25 }) + v.solid('c0x', '6db41d02', 250, 66, 'violet', { d: 36, fs: 28 }) + v.solid('c0y', 'f91f5878', 250, 66, 'clay', { d: 36, fs: 28 }), { on: 3, wait: 0 }, 'c0c', [2600, '50% 70%']);
    s += w.ar('M600,' + y1 + ' H826', [838, y1], { on: 3, wait: '@calculates' }) + w.ar('M600,' + y2 + ' H826', [838, y2], { on: 4, wait: '@hash' }) + w.txt(716, y1 - 16, 'a program', { on: 3, wait: '@program' }, { a: 'middle', c: 'k' });
    s += w.ltag('One word changed', X, 616, { on: 4, now: ['4@word'], wait: '@word' }) + w.ltag('The number is still 3', 360, 616, { on: 5, now: ['5@number'], wait: '@forgets' }) + w.tag('Another hash: an edit', 980, 616, { on: 5, now: ['5@edit'], wait: '@edit' });
    function rest(n) { v.move('c0a', false, [[0, n >= 3 ? a : NONE]]); v.move('c0x', false, [[0, n >= 3 ? ha : NONE]]); v.move('c0b', false, [[0, n >= 4 ? b : NONE]]); v.move('c0y', false, [[0, n >= 4 ? hb : NONE]]); }
    var go = {}; [0, 1, 2, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[3] = function (mv) { rest(3); v.move('c0a', mv, v.slide(a, Math.max(20, L(3, '@hash', 0)), 700, -260)); v.move('c0x', mv, v.drop(ha, Math.max(600, L(3, '@calculates', 0) + 500), 600, 110)); };
    go[4] = function (mv) { rest(4); v.move('c0b', mv, v.slide(b, Math.max(20, L(4, '@change', 0)), 700, -260)); v.move('c0y', mv, v.drop(hb, Math.max(700, L(4, '@hash', 0) + 300), 600, 110)); };
    return { s: s, go: go };
  };

  // the two plates of the versions, and the rows of version four
  var V3 = Object.assign({ x: 232, y: 326, z: 0 }, P45), V4 = Object.assign({ x: 498, y: 326, z: 0 }, P45);
  function pl(id, name, kind) { return k.plate3(id, name, 236, 310, kind, [], 34); }
  function row(id, t, kind) { return v.solid(id, t, 204, 50, kind, { d: 14, fs: 21, r: 14 }); }
  var ry = function (i) { return -76 + i * 60; }, onP = function (P, i, m) { return v.on(P, Object.assign({ x: 0, y: ry(i), z: 14 }, m)); }, RW = ['Only the ticket', 'Missing: unknown', 'Issue: 15 words', 'JSON only'];

  // step 11: a copy, and one rule goes out of the copy
  S[11] = function () {
    var s = '', X = 700, W = 484, LV = { x: 232, y: 132, z: 40, ry: -14 };
    s += v.scene(v.shade('d1u', 270, 46, .17) + v.shade('d1v', 270, 46, .17) + pl('d1a', 'v3', 'white') + pl('d1b', 'v4', 'white') + RW.map(function (q, i) { return row('d1r' + i, q, 'violet') + row('d1s' + i, q, 'violet'); }).join('') + row('d1x', RW[1], 'clay') + row('d1n', 'Be concise', 'sky') + k.live3('d1l'), { on: 0 }, 'd1c', [2600, '28% 44%']);
    s += d.duo(X, 112, W, 'The alarms are too long', 'The screen of a phone is small', { on: 1, now: ['1@shorter'], wait: '@shorter' }, '#8DA3C4', { on: 1, wait: '@screen' });
    s += w.pr(X, 242, W, 236, 'Shorter alarms', 52, { on: 4, now: ['4@pull'], wait: '@pull' }) + w.src(X + 14, 332, W - 28, 7, 'Write "unknown" for any', { on: 4, wait: '@page' }, 'del') + w.src(X + 14, 366, W - 28, 8, 'missing fact, because ...', { on: 4, wait: '@page' }, 'del') + w.src(X + 14, 400, W - 28, 9, 'Be concise.', { on: 4, wait: '@page' }, 'add') + w.txt(X + 24, 456, 'Test: not run yet', { on: 4, wait: '@check' }, { c: 'k' });
    s += d.duo(X, 516, W, 'The change looks small and good', 'Nobody can see what it breaks', { on: 5, now: ['5@change'], wait: '@change' }, RED, { on: 5, wait: '@nobody' });
    s += w.ltag('Version 3: not touched', 120, 560, { on: 2, now: ['2@three'], wait: '@three' });
    var F = { x: 566, y: 574, z: 120, rx: 0, rz: 0, s: .92 };
    function rest(n) {
      var c = n >= 2; v.move('d1a', false, [[0, V3]]); v.move('d1b', false, [[0, c ? V4 : NONE]]); v.move('d1u', false, [[0, { x: 232, y: 506 }]]); v.move('d1v', false, [[0, c ? { x: 498, y: 506 } : NONE]]); v.move('d1l', false, [[0, LV]]);
      RW.forEach(function (q, i) { v.move('d1r' + i, false, [[0, onP(V3, i)]]); v.move('d1s' + i, false, [[0, c && !(i === 1 && n >= 3) ? onP(V4, i) : NONE]]); }); v.move('d1x', false, [[0, n >= 3 ? F : NONE]]); v.move('d1n', false, [[0, n >= 3 ? onP(V4, 1) : NONE]]);
    }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('d1l', mv, v.drop(LV, 500, 560, 80)); },
      // the copy comes out of version three
      2: function (mv) { rest(2); if (!mv) return; var a = Math.max(20, L(2, '@copies', 0)), all = [['d1b', { x: 0, y: 0, z: 0 }]].concat(RW.map(function (q, i) { return ['d1s' + i, { x: 0, y: ry(i), z: 14 }]; })), M = Object.assign({}, V3, { x: 360, z: 150 }); all.forEach(function (q) { v.move(q[0], true, [[0, Object.assign(v.on(V3, q[1]), { o: 0 })], [a, Object.assign(v.on(V3, q[1]), { o: 0 }), 'linear'], [a + 60, v.on(V3, q[1]), v.IO], [a + 560, v.on(M, q[1]), v.IO], [a + 1100, v.on(V4, q[1])]]); }); v.move('d1v', true, [[0, { x: 498, y: 506, o: 0 }], [a + 700, { x: 498, y: 506, o: 0 }], [a + 1100, { x: 498, y: 506 }]]); },
      3: function (mv) { rest(3); if (!mv) return; var p = onP(V4, 1), a = Math.max(20, L(3, '@goes', 0)), way = [[0, p], [a, p, v.OUT], [a + 340, onP(V4, 1, { z: 90 }), v.IN], [a + 1000, F, v.OUT], [a + 1100, Object.assign({}, F, { y: F.y - 9 }), v.IN], [a + 1220, F]]; v.move('d1s1', true, way); v.tint('d1s1', 'd1x', way, a + 80, 260); v.move('d1n', true, v.slide(p, Math.max(a + 1200, L(3, '@come', 0)), 640, 220)); },
      4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 12: four tickets, each with the right answer; three runs each
  S[12] = function () {
    var s = '', R = [['Paid $142.50 for electric, ref BP-20931 ...', '142.50', 'BP-20931', 2, '@first', '@both'], ['Autopay paid my water bill of $58.00 two times.', '58.00', 'unknown', 2, '@two', '@only'], ['Ref BP-77120: my phone payment ... processing', 'unknown', 'BP-77120', 2, '@two', '@only'], ['I cannot log in to the app at all.', 'unknown', 'unknown', 3, '@last', '@unknown']];
    s += d.table(96, 112, 1088, [124, 776, 976], ['The ticket', 'Amount', 'Reference'], R.map(function (r) { return [[r[0], 1, '@tickets'], [r[1], r[3], r[5], B], [r[2], r[3], r[5], B]]; }), { h: 58 });
    s += w.txt(96, 442, 'A short program checks each reply', { on: 4, wait: '@program' }, B) + w.block(96, 458, 150, 56, 'Ticket', '#DCE5F4', '#8DA3C4', { on: 4, now: ['4@ticket'], wait: '@sends' }, 'ticket') + w.ar('M256,486 H284', [296, 486], { on: 4, wait: '@sends' }) + w.block(306, 458, 150, 56, 'Model', '#E6E0EE', '#84749B', { on: 4, now: ['4@model'], wait: '@model' }, 'llm') + w.ar('M466,486 H494', [506, 486], { on: 4, wait: '@compares' }) + w.block(516, 458, 260, 56, 'Same fields?', '#E3EFE3', '#7FA487', { on: 4, now: ['4@compares'], wait: '@compares' }, 'test');
    s += w.txt(96, 564, '4 tickets, 3 runs each', { on: 5, wait: '@three' }, B) + w.txt(1184, 624, '12 runs', { on: 5, wait: '@twelve' }, { a: 'end', s: h.B.s });
    var at = function (i) { return { x: 130 + i * 77 + Math.floor(i / 3) * 24, y: 612, z: 0, rx: -16 }; }, i, N = []; for (i = 0; i < 12; i++) N.push(i);
    s += v.scene(N.map(function (i) { return v.solid('e2r' + i, Math.floor(i / 3) + 1, 66, 50, ['sky', 'violet', 'sand', 'mint'][Math.floor(i / 3)], { d: 28, fs: 24 }); }).join(''), { on: 5, wait: 0 }, 'e2c', [2600, '46% 84%']);
    function rest(n) { N.forEach(function (i) { v.move('e2r' + i, false, [[0, n >= 5 ? at(i) : NONE]]); }); }
    var go = {}; [0, 1, 2, 3, 4].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[5] = function (mv) { rest(5); if (mv) N.forEach(function (i) { v.move('e2r' + i, true, v.drop(at(i), Math.max(20, L(5, '@three', 200)) + i * 110, 520, 110)); }); };
    return { s: s, dy: 4, go: go };
  };

  // step 13: twelve runs of each version, and the check of the pull request
  S[13] = function () {
    var s = '', X0 = 282, at = function (i, y, m) { return Object.assign({ x: X0 + i * 57, y: y, z: 0, rx: -16 }, m); }, Y3 = 166, Y4 = 274, N = [], i, BAD3 = [5], BAD4 = [10, 11], X = 96, W = 640; for (i = 0; i < 12; i++) N.push(i);
    s += w.txt(X, Y3 + 9, 'Version 3', { on: 0 }, B) + w.txt(X, Y4 + 9, 'Version 4', { on: 0 }, B);
    var mk = function (id, bad) { return N.map(function (i) { var b = bad.indexOf(i) >= 0; return v.solid(id + i, b ? v.icon('<path d="M6 6l12 12M18 6L6 18"/>', 26, '#fff').replace('margin-left:auto', '') : v.icon('<path d="M5 12.500l4.600 4.600L19 7.500"/>', 26, '#2F6B4C').replace('margin-left:auto', ''), 48, 50, b ? 'clay' : 'mint', { d: 28 }); }).join(''); };
    s += v.scene(mk('f3a', BAD3) + mk('f3b', BAD4), { on: 0 }, 'f3c', [2600, '46% 30%']);
    s += w.txt(960, Y3 + 9, '11 of 12: 92%', { on: 2, now: [], wait: '@eleven' }, B) + w.ok(1160, Y3 + 1, { on: 2, wait: '@enough' }) + w.txt(960, Y4 + 9, '10 of 12: 83%', { on: 3, wait: '@ten' }, B) + w.no(1160, Y4 + 1, { on: 3, wait: '@ten' }) + w.txt(1184, 332, 'The team asks for 90%', { on: 2, wait: '@asks' }, { a: 'end', c: 'k' });
    s += w.term(X, 362, W, 196, 'golden_check.py', { on: 4, now: ['4@report'], wait: '@report' }) + w.cmd(X + 8, 426, W - 16, "FAIL reference 'app'         I cannot log ...", { on: 4, now: ['4@app'], wait: '@log' }, 1) + w.cmd(X + 8, 460, W - 16, "FAIL reference 'app ticket'  I cannot log ...", { on: 4, now: ['4@app'], wait: '@times' }, 1) + w.cmd(X + 8, 500, W - 16, 'v4 (a06c22e3): 10/12 runs passed (83%)', { on: 4, wait: '@names' });
    s += w.pr(768, 362, 416, 196, 'Shorter alarms', 52, { on: 1, now: ['1@pull'], wait: '@github' }) + w.txt(792, 456, 'golden-check', { on: 1, wait: '@test' }, B) + w.txt(1160, 456, 'running', { on: 1, off: '5@red', wait: '@test' }, { a: 'end', c: 'k' }) + w.txt(1160, 456, 'failed', { on: 5, now: [], wait: '@red' }, { a: 'end', s: BR.s }) + w.txt(792, 506, 'Merge', { on: 1, wait: '@test' }, B) + w.txt(1160, 506, 'blocked', { on: 5, wait: '@cannot' }, { a: 'end', s: BR.s });
    s += w.note(X, 598, 'Real runs, shortened: qwen3.5:4b on a laptop. Twelve runs are a small test', { on: 2, wait: '@eleven' });
    function rest(n) { N.forEach(function (i) { v.move('f3a' + i, false, [[0, n >= 2 ? at(i, Y3) : NONE]]); v.move('f3b' + i, false, [[0, n >= 3 ? at(i, Y4) : NONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (mv) N.forEach(function (i) { v.move('f3a' + i, true, v.drop(at(i, Y3), 100 + i * 110, 500, 100)); }); },
      3: function (mv) { rest(3); if (mv) N.forEach(function (i) { v.move('f3b' + i, true, v.drop(at(i, Y4), 60 + i * 80, 480, 100)); }); },
      4: function (mv) { rest(4); if (mv) BAD4.forEach(function (i, n) { var a = Math.max(20, L(4, '@failed', 0)) + n * 200, p = at(i, Y4); v.move('f3b' + i, true, [[0, p], [a, p, v.OUT], [a + 260, at(i, Y4 - 18, { z: 50 }), v.IO], [a + 640, p]]); }); },
      5: function () { rest(5); } } };
  };

  // step 14: the rule comes back, and the sign "live" goes from one version to the other
  S[14] = function () {
    var s = '', X = 700, W = 484, l3 = { x: 232, y: 132, z: 40, ry: -14 }, l4 = { x: 498, y: 132, z: 40, ry: -14 }, r4 = ['Only the ticket', 'Missing: unknown', 'Issue: 10 words', 'JSON only'];
    s += v.scene(v.shade('g4u', 270, 46, .17) + v.shade('g4v', 270, 46, .17) + pl('g4a', 'v3', 'white') + pl('g4b', 'v4', 'white') + RW.map(function (q, i) { return row('g4r' + i, q, 'violet') + row('g4s' + i, r4[i], i === 1 || i === 2 ? 'mint' : 'violet'); }).join('') + row('g4n', 'Be concise', 'sky') + k.live3('g4l'), { on: 0 }, 'g4c', [2600, '28% 44%']);
    s += w.pr(X, 112, W, 176, 'Shorter alarms', 52, { on: 0, now: ['2@check'] }) + w.txt(X + 24, 208, 'golden-check', { on: 0 }, B) + w.txt(X + W - 50, 208, 'failed', { on: 0, off: '2@eleven' }, { a: 'end', s: BR.s }) + w.txt(X + W - 50, 208, '11 of 12: passed', { on: 2, wait: '@eleven' }, { a: 'end', s: GR.s }) + w.approved(X + 24, 256, 'Sam approved these changes', { on: 3, wait: '@approves' });
    s += part('<rect x="' + (X + W - 134) + '" y="124" width="122" height="32" rx="16" fill="#8250DF"/>' + k.real.pull(X + W - 114, 140, '#fff') + '<text x="' + (X + W - 99) + '" y="147" style="font-size:20px;fill:#fff;font-weight:600">Merged</text>', KP({ on: 4, wait: 0 }));      // approved: merged before customers get it
    s += w.ide(X, 314, W, 130, 'config.toml', { on: 4, now: ['4@config', '6@line'], wait: '@config' }) + w.src(X + 8, 386, W - 16, 1, 'prompt_live = ' + C.n('3'), { on: 4, off: '5@customers', wait: '@settings' }) + w.src(X + 8, 420, W - 16, 2, 'prompt_try = ' + C.n('4') + '   ' + C.c('# 10% of calls'), { on: 4, off: '5@customers', now: ['4@switches'], wait: '@switches' }) + w.src(X + 8, 386, W - 16, 1, 'prompt_live = ' + C.n('4'), { on: 5, off: '6@switches', now: ['5@all'], wait: '@customers' }) + w.src(X + 8, 386, W - 16, 1, 'prompt_live = ' + C.n('3'), { on: 6, now: ['6@switches'], wait: '@switches' });
    var pe = function (x, y, c) { return '<circle cx="' + (x + 13) + '" cy="' + (y + 8) + '" r="7" fill="' + c + '"/><path d="M' + (x + 1) + ',' + (y + 30) + ' a12,12 0 0 1 24,0 Z" fill="' + c + '"/>'; }, i;
    s += w.txt(X, 490, 'Customers with version 4', { on: 4, wait: '@customers' }, B); for (i = 0; i < 20; i++) { var x = X + (i % 10) * 46, y = 510 + Math.floor(i / 10) * 44; s += part(pe(x, y, '#CBD3E1'), KP({ on: 4, wait: '@customers' })) + part(pe(x, y, GREEN), KP(i < 2 ? { on: 4, off: '6@switches', wait: '@few' } : { on: 5, off: '6@switches', wait: L(5, '@all', 0) + i * 30 })); }
    s += w.ltag('Version 3 stays', 146, 560, { on: 5, now: ['5@stays'], wait: '@stays' }) + w.note(X, 628, 'Example config', { on: 4, wait: '@config' });
    var F = { x: 566, y: 574, z: 120, rx: 0, rz: 0, s: .92 };
    function rest(n) { v.move('g4a', false, [[0, V3]]); v.move('g4b', false, [[0, V4]]); v.move('g4u', false, [[0, { x: 232, y: 506 }]]); v.move('g4v', false, [[0, { x: 498, y: 506 }]]); v.move('g4l', false, [[0, n === 5 ? l4 : l3]]); RW.forEach(function (q, i) { v.move('g4r' + i, false, [[0, onP(V3, i)]]); v.move('g4s' + i, false, [[0, n < 1 && (i === 1 || i === 2) ? NONE : onP(V4, i)]]); }); v.move('g4n', false, [[0, n < 1 ? onP(V4, 1) : NONE]]); }
    function jump(mv, from, to, a) { if (mv) v.move('g4l', true, [[0, from], [a, from, v.OUT], [a + 380, { x: (from.x + to.x) / 2, y: 98, z: 90, ry: -14 }, v.IN], [a + 800, to]]); }
    return { s: s, go: { 0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; var a = Math.max(20, L(1, '@puts', 0)), p = onP(V4, 1); v.move('g4n', true, [[0, p], [a, p, v.OUT], [a + 420, Object.assign({}, p, { x: p.x + 170, z: 120, o: 0 })]]); v.move('g4s1', true, v.slide(p, a + 300, 660, 220)); v.move('g4s2', true, v.drop(onP(V4, 2), Math.max(a + 1100, L(1, '@short', 0)), 600, 120)); },
      2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@three', 0)); v.move('g4l', true, [[0, l3], [a, l3, v.OUT], [a + 260, Object.assign({}, l3, { y: 116 }), v.IN], [a + 560, l3]]); } },
      4: function () { rest(4); }, 5: function (mv) { rest(5); jump(mv, l3, l4, Math.max(20, L(5, '@customers', 0))); }, 6: function (mv) { rest(6); jump(mv, l4, l3, Math.max(20, L(6, '@switches', 0))); } } };
  };

  // step 15: how much of this do you need?
  S[15] = function () {
    return { s: d.ask([['An idea in a chat window?', 'You try it alone', 'Yes', 'No version, no test', 'A chat is enough', 1, 1, '@alone', '@need', '@test'], ['Does your app send it?', 'Each day, to customers', 'Yes', 'File, version, golden set', 'In the repo, with a pull request', 2, 2, '@day', '@needs', '@repo', NAVY], ['Do others change it?', 'People who write no code', 'Yes', 'A prompt registry', 'For example Langfuse', 3, 3, '@code', '@registry', L(4, '@langfuse', 0) ? '@registry' : 0, NAVY]], { w: 440 }) + w.ltag('The same tests', 146, 610, { on: 5, now: ['5@tests'], wait: '@tests' }) + w.ltag('A rule for the live version', 360, 610, { on: 5, now: ['5@rule'], wait: '@rule' }) };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: d.dos([['One file, one builder', 'Everybody finds the prompt', 1, '@one', '@everybody'], ['Log version and hash', 'Then you can explain a reply', 2, '@log', '@explain'], ['Run the golden set', 'New prompt or new model', 3, '@run', '@model'], ['Read the runs that fail', 'Sometimes the test is wrong', 4, '@read', '@sometimes']],
      [['Edit the live text', 'You have no way back', 5, '@edit', '@without'], ['Cut a rule that looks long', 'Test it first', 6, '@take', '@test'], ['Put secrets into a prompt', 'People copy prompts', 7, '@put', '@people'], ['Trust one store only', 'OpenAI closed its store', 8, '@leave', '@closed']]) };
  };

  // step 17: the way of a change, and the work for today
  S[17] = function () {
    var s = '', Y = 226, PO = function (x) { return { x: x, y: Y, z: 0, ry: -26, rx: 2 }; }, a = PO(170), b = PO(338), lv = function (x) { return { x: x, y: 126, z: 40, ry: -14 }; };
    s += v.scene(v.shade('h7u', 170, 30, .16) + v.shade('h7v', 170, 30, .16) + k.plate3('h7a', 'v3', 130, 168, 'white', LN, 26) + k.plate3('h7b', 'v4', 130, 168, 'sky', LN, 26) + k.live3('h7l'), { on: 0 }, 'h7c', [2600, '20% 28%']);
    s += w.ltag('Files in the repo', 158, 350, { on: 1, now: ['1@file'], wait: '@file' }) + w.ar('M428,' + Y + ' H470', [482, Y], { on: 2, wait: '@golden' }) + d.duo(496, Y - 47, 200, 'Golden set', '11 of 12', { on: 2, now: ['2@golden'], wait: '@golden' }, '#7FA487', { on: 2, wait: '@tests' }) + w.ar('M706,' + Y + ' H742', [754, Y], { on: 3, wait: '@line' }) + d.duo(768, Y - 47, 180, 'Config', 'live = 4', { on: 3, now: ['3@line'], wait: '@line' }, NAVY, { on: 3, wait: '@live' }) + w.ar('M958,' + Y + ' H994', [1006, Y], { on: 3, wait: '@log' }) + d.duo(1020, Y - 47, 164, 'Log', 'v4, hash', { on: 3, now: ['3@log'], wait: '@log' }, '#8DA3C4', { on: 3, wait: '@version' });
    s += w.ltag('The text, the test, the way back', 496, 350, { on: 4, now: ['4@text'], wait: '@text' });
    s += w.paper(96, 396, 1088, 210, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['1', 'One prompt', 'out of your code', 5, '@take', '@code'], ['2', 'Its own file', 'with a version number', 5, '@file', '@version'], ['3', 'Three real inputs', 'with the right answers', 6, '@three', '@right']].forEach(function (r, i) { var x = 128 + i * 344; s += d.num(x + 6, 506, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + w.txt(x + 34, 514, r[1], { on: r[3], wait: r[4] }, B) + w.txt(x + 34, 552, r[2], { on: r[3], wait: r[5] }, { c: 'k' }); });
    function rest(n) { v.move('h7a', false, [[0, a]]); v.move('h7u', false, [[0, { x: 170, y: 322 }]]); v.move('h7b', false, [[0, n >= 2 ? b : NONE]]); v.move('h7v', false, [[0, n >= 2 ? { x: 338, y: 322 } : NONE]]); v.move('h7l', false, [[0, lv(n >= 3 ? 338 : 170)]]); }
    var go = {}; [0, 1, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (mv) { rest(2); if (mv) { var q = Math.max(20, L(2, '@copy', 0) - 400); v.move('h7b', true, [[0, Object.assign({}, a, { o: 0 })], [q, Object.assign({}, a, { o: 0 }), 'linear'], [q + 60, a, v.IO], [q + 700, b]]); v.move('h7v', true, [[0, { x: 338, y: 322, o: 0 }], [q + 400, { x: 338, y: 322, o: 0 }], [q + 700, { x: 338, y: 322 }]]); } };
    go[3] = function (mv) { rest(3); if (mv) { var q = Math.max(20, L(3, '@live', 0)); v.move('h7l', true, [[0, lv(170)], [q, lv(170), v.OUT], [q + 360, { x: 254, y: 98, z: 80, ry: -14 }, v.IN], [q + 760, lv(338)]]); } };
    return { s: s, go: go };
  };
})();
