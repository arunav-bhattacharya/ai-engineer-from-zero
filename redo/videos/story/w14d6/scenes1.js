/* Steps 2 to 9: the first try, two flats (one time), the repository, the order, the four proofs, the card, the size of the number, the failure */
(function () {
  var k = KIT, S = k.S, t = k.h, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd, ZO = k.CAST.Zoe;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, q, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(q)); };

  S[2] = function () {
    var s = '', base = 540, F = [['f2', '13', 13, v.KIND.hot, 800, 'Fillers', 3, '@thirteen'], ['w2', '7', 7, 'sand', 950, '“we”', 4, '@seven'], ['i2', '4', 4, 'sky', 1100, '“I”', 4, '@four']], CP = function (c) { return P(c[4], base - c[2] * 13); };
    s += w.who('Zoe', 170, 330, 1.9, { on: 0, now: ['1@zoe'] }) + w.term(290, 106, 400, 300, 'Terminal', { on: 2, now: ['2@script'], wait: '@records' }) + [['$ … w14/fillers.py', 2, '@script'], ['156 words in 1.0 min', 2, '@counts'], ['Fillers: 13', 3, '@finds'], ["'I' 4 times,", 4, '@says'], ["'we' 7 times", 4, '@says']].map(function (r, i) { return w.cmd(302, 184 + i * 42, 376, r[0], { on: r[1], now: i === 2 ? ['3@thirteen'] : i > 2 ? ['4@seven'] : [], wait: r[2] }); }).join('');
    s += part('<path d="M716,' + (base + 2) + ' H1190" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 3, wait: 0 })) + v.scene(F.map(function (c) { return v.solid(c[0], c[1], 120, c[2] * 26, c[3], { d: 66, fs: 42, r: 20 }); }).join(''), { on: 0 }, 'c2', CAM) + F.map(function (c) { return head(c[4], base + 42, c[5], { on: c[6], wait: c[7] }); }).join('');
    s += u.duo(96, 440, 594, '“I built a chat bot with Claude and …”', 'Your first sentence names tools', { on: 5, now: ['5@first', '5@list'], wait: '@list' }, RED) + part(label(393, 584, 'The problem comes too late'), { on: 6, now: ['6@problem'], wait: '@who' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { F.forEach(function (c) { put(c[0], n >= c[6] ? CP(c) : off(CP(c))); if (n === c[6]) v.move(c[0], mv, v.drop(CP(c), Math.max(100, L(n, c[7]) - 200), 660, 110)); }); }) };
  };

  // the two flats, one time
  S[3] = function () {
    var s = '', X = 372, Y = 372, Z = 1.3, O1 = { top: '#A8604F', topD: '#8E4F41', hair: '#2F2624', wears: 'blazer', flip: 1 }, O2 = { top: '#4C5B7A', topD: '#3B4863', hair: '#8C9099', wears: 'cardigan', flip: 1 }, PX = 760, W = 424;
    s += part(k.under(X, Y, 110, 66, Z) + draw('NewFlat', X, Y, Z), KP({ on: 0, now: [] })) + part(k.halo(X - 60, Y + 48, 44, 20) + draw('Figure', X - 60, Y + 48, 1.5, ZO), { on: 0, now: ['1@zoe', '5@zoe'] }) + part(label(X - 60, Y + 84, 'Zoe'), { on: 0, now: ['1@zoe'] });
    s += part(k.halo(X + 74, Y + 44, 44, 20) + draw('Figure', X + 74, Y + 44, 1.5, O1), { on: 2, off: '3@second', now: ['2@owner'], wait: '@owner' }) + part(k.halo(X + 74, Y + 44, 44, 20) + draw('Figure', X + 74, Y + 44, 1.5, O2), { on: 3, now: ['3@owner'], wait: L(3, '@second') + 200 }) + part(label(X + 84, Y + 80, 'Owner'), { on: 2, now: [], wait: '@owner' });
    s += u.duo(PX, 116, W, '“The heating is new”', '“And the walls are dry”', { on: 2, now: ['2@heating'], wait: '@heating' }, '#8DA3C4') + u.duo(PX, 232, W, 'Nothing to show', 'Only words', { on: 2, now: ['2@nothing'], wait: '@nothing' }, RED);
    s += w.paper(PX, 352, W, 246, 'The folder', '#7FA487', { on: 3, now: ['3@folder'], wait: '@folder' }) + [['New heating', 'May', 4, '@paper'], ['Kitchen door', 'June', 4, '@date'], ['Wet wall: repaired', 'July', 4, '@wet']].map(function (r, i) { return w.row(PX, 456 + i * 52, W, r[0], r[1], { on: r[2], now: i === 2 ? ['4@wet', '5@wet'] : [], wait: r[3] }); }).join('');
    return { s: s, dy: 2 };
  };

  S[4] = function () {
    var s = '', Y = function (i) { return 112 + i * 128; };
    [['The owner', 'He wants your trust', 'Zoe in the interview', 'She wants the trust too', 1, '@owner', '@zoe', '#7FA487'], ['The folder', 'Papers with a date', 'The repository', 'Files and changes', 2, '@folder', '@repository', '#8FAFE3'], ['One paper', 'For each repair', 'One file', 'For each sentence', 3, '@paper', '@file', '#BBA7DB'], ['The wet wall', 'And its repair', 'The failure log', 'And the test that guards it', 4, '@wet', '@failure', '#CDB88E']].forEach(function (r, i) {
      var y = Y(i); s += u.duo(96, y, 474, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, '#8DA3C4') + w.ar('M586,' + (y + 47) + ' H646', [660, y + 47], { on: r[4], wait: r[6] }) + u.duo(676, y, 508, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]);
    });
    return { s: s, dy: 6 };
  };

  // step 5: six sentences on a line of two minutes
  S[5] = function () {
    var s = '', D = [['Problem', 'mint', 2, '@customers'], ['Built', 'sky', 3, '@built'], ['Decision', 'sky', 3, '@decision'], ['Failure', 'violet', 4, '@failure'], ['Numbers', 'sand', 4, '@numbers'], ['Next step', 'mint', 5, '@next']], X = function (i) { return 176 + i * 186; }, AT = function (i) { return P(X(i), 300); };
    s += v.scene(D.map(function (r, i) { return v.solid('d5' + i, r[0], 160, 130, r[1], { d: 76, fs: 28, r: 26 }); }).join(''), { on: 0 }, 'c5', CAM) + part('<path d="M96,420 H1184" stroke="#B4C1D6" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="420" r="9" fill="' + NAVY + '"/><circle cx="1184" cy="420" r="9" fill="' + NAVY + '"/>' + text(96, 458, '0:00', { c: 'k' }) + text(1184, 458, '2:00', { c: 'k', a: 'end' }), KP({ on: 0 }));
    s += D.map(function (r, i) { return part('<circle cx="' + X(i) + '" cy="420" r="8" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: r[2], wait: r[3] })); }).join('');
    s += u.duo(96, 498, 520, 'People first', 'Many questions, and bills by hand', { on: 1, now: ['1@people', '2@customers'], wait: '@people' }, '#7FA487') + u.duo(664, 498, 520, 'Tools come later', 'Each one with a reason', { on: 6, now: ['6@reason'], wait: '@reason' }, '#8FA3C2');
    s += part(label(640, 156, 'Six sentences, two minutes'), { on: 1, now: [], wait: '@first' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { put('d5' + i, n >= r[2] ? AT(i) : off(AT(i))); if (n === r[2]) v.move('d5' + i, mv, v.drop(AT(i), Math.max(80, L(n, r[3]) - 200), 640, 110)); if (n === 6) up(mv, 'd5' + i, AT(i), L(6, '@order') + i * 170, 60); }); }) };
  };

  // step 6: the repository, and a file under each sentence
  S[6] = function () {
    var s = '', D = [['Decision', 'sky', 'adr/0001.md', 'The reason', 2, '@decision', '@record'], ['Failure', 'violet', 'FAILURES.md', 'What broke', 3, '@failure', '@log'], ['Repair', 'mint', 'late-fee test', 'Each release', 4, '@repair', '@test'], ['Number', 'sand', 'helper_results/', 'The last run', 5, '@numbers', '@file']], X = function (i) { return 200 + i * 222; }, AT = function (i) { return P(X(i), 218); }, BAD = P(1090, 218), OUT = P(1130, 420, { rz: 16, z: 60 });
    s += v.scene(D.map(function (r, i) { return v.solid('d6' + i, r[0], 180, 116, r[1], { d: 76, fs: 28, r: 26 }); }).join('') + v.solid('u6', 'Users love it', 188, 116, 'slate', { d: 76, fs: 26, r: 26 }) + v.solid('x6', 'Users love it', 188, 116, v.KIND.hot, { d: 76, fs: 26, r: 26 }), { on: 0 }, 'c6', CAM);
    s += D.map(function (r, i) { return part('<rect class="hl" x="' + (X(i) - 108) + '" y="308" width="216" height="108" rx="18"/><rect class="sheet" x="' + (X(i) - 102) + '" y="314" width="204" height="96" rx="16"/>' + '<text x="' + (X(i) - 86) + '" y="354" style="font:600 20px \'JetBrains Mono\',monospace;fill:#1B2C52">' + r[2] + '</text>' + '<text x="' + (X(i) - 86) + '" y="388" class="k" style="font-size:20px">' + r[3] + '</text>', KP({ on: r[4], now: [r[4] + r[6]], wait: r[6] })); }).join('');
    s += w.ide(96, 446, 870, 166, 'bill-helper', { on: 1, now: ['1@repository'], wait: '@opens' }) + ['helper/docs/adr/0001-workflow-first.md  helper/FAILURES.md', 'evals/helper_tasks.jsonl                evals/helper_results/'].map(function (q, i) { return w.src(110, 532 + i * 42, 842, 0, q, { on: 1, now: [], wait: L(1, '@repository') + i * 260 }); }).join('') + part(label(1084, 330, 'No file'), { on: 6, now: ['6@nothing'], wait: '@nothing' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { put('d6' + i, n >= 1 ? AT(i) : off(AT(i))); if (n === 1) v.move('d6' + i, mv, v.drop(AT(i), 300 + i * 220, 600, 100)); if (n === r[4]) up(mv, 'd6' + i, AT(i), L(n, r[5]), 70); }); put('u6', n >= 1 && n < 6 ? BAD : off(BAD)); put('x6', off(OUT)); if (n === 1) v.move('u6', mv, v.drop(BAD, 1200, 600, 100));
      if (n === 6 && mv) { var a = L(6, '@nothing'), c = Math.max(a + 900, L(6, '@takes')), way = b.hid([[0, BAD], [a, BAD, v.IO], [a + 260, Object.assign({}, BAD, { z: 60 }), v.IO], [a + 700, BAD], [c, BAD, v.IN], [c + 800, off(OUT)]]); v.move('u6', true, way); v.tint('u6', 'x6', way, a, 300); } }) };
  };

  S[7] = function () {
    var s = '', X = 96, W = 760, c = function (i, q, o) { return w.cmd(108, 224 + i * 40, W - 24, q, o); };
    s += w.term(X, 106, W, 420, 'Terminal', { on: 0 }) + w.cmd(108, 178, W - 24, '$ uv run python w14/story_card.py', { on: 1, now: ['1@script'], wait: '@script' }) + [['1. Problem: [who asks what …]', 3, '@problem'], ['2. Built: a router, a policy path, …', 2, '@seven'], ['3. Key decision: workflow first; …', 2, '@seven+200'], ['4. What broke: late-fee answered …', 2, '@seven+400'], ['5. Measured: pass^3 91% on 23 tasks', 4, '@number'], ['6. Not built, on purpose: …', 2, '@one'], ['7. Next: fix max-payment, cutoff-9pm', 2, '@one+600']].map(function (r, i) { return c(i, r[0], { on: r[1] === 3 || r[1] === 4 ? 2 : r[1], now: i === 0 ? ['3@first'] : i === 4 ? ['4@number'] : i === 5 ? ['2@build'] : [], wait: r[1] === 3 ? '@seven' : r[1] === 4 ? L(2, '@seven') + 600 : r[2] }); }).join('');
    s += u.duo(884, 118, 300, 'No script knows it', 'Zoe writes line 1', { on: 3, now: ['3@zoe'], wait: '@fills' }, '#8FAFE3') + u.duo(884, 238, 300, 'From the file', 'The date is in its name', { on: 4, now: ['4@file'], wait: '@file' }, '#7FA487') + u.duo(884, 358, 300, 'One command', 'She can show it', { on: 5, now: ['5@command'], wait: '@command' }, '#7FA487');
    s += part(label(476, 566, '20270214-101500.jsonl: the last run'), { on: 4, now: ['4@date'], wait: '@date' }) + w.note(1184, 610, 'Real output for the sample of the course', { on: 2, wait: '@card' }, 'end');
    return { s: s, dy: 2 };
  };

  // step 8: 23 tasks
  S[8] = function () {
    var s = '', T = N(23), BAD = [15, 21], tp = function (i) { return P(150 + (i % 8) * 80, 198 + Math.floor(i / 8) * 88); }, NX = 9;
    s += v.scene(T.map(function (i) { return v.solid('t8' + i, '', 68, 62, b.PALE, { d: 42, r: 15 }) + v.solid('u8' + i, BAD.indexOf(i) >= 0 ? '!' : '', 68, 62, BAD.indexOf(i) >= 0 ? v.KIND.hot : 'mint', { d: 42, r: 15, fs: 28 }); }).join('') + v.solid('y8', '?', 68, 62, v.KIND.hot, { d: 42, r: 15, fs: 28 }), { on: 0 }, 'c8', CAM) + part(label(430, 452, '23 tasks, each one 3 times'), { on: 2, now: ['2@twenty'], wait: '@times' });
    s += [['21 of 23', '91%', 3, '@twenty', '#4C7A57', 0], ['20 of 23', '87%', 4, '@number', '#8E4636', 1]].map(function (r) { var x = 830 + r[5] * 184; return part('<rect class="hl" x="' + (x - 6) + '" y="124" width="182" height="164" rx="18"/><rect class="sheet" x="' + x + '" y="130" width="170" height="152" rx="16"/>' + text(x + 85, 176, r[0], { a: 'middle', c: 'k' }) + text(x + 85, 240, r[1], { a: 'middle', s: 'font-size:48px;font-weight:700;fill:' + r[4] }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join('') + part(label(1008, 330, 'One task: 4 points'), { on: 4, now: ['4@points'], wait: '@points' });
    s += u.duo(830, 370, 354, 'All three runs right', 'Only then a task counts', { on: 3, now: ['3@all'], wait: '@counts' }, '#8FAFE3') + part('<rect class="hl" x="90" y="494" width="1100" height="112" rx="18"/><rect class="sheet" x="96" y="500" width="1088" height="100" rx="16"/>' + text(122, 542, '“91 percent, on 23 tasks with three runs each. It is a small test.', B) + text(122, 578, 'Two tasks still fail: the largest payment, and the payment at 9 pm.”', B), KP({ on: 5, now: ['5@says', '6@size'], wait: '@says' }));
    return { s: s, dy: 2, go: each(7, function (n, mv) { T.forEach(function (i) { var p = tp(i); put('t8' + i, n === 2 ? p : off(p)); put('u8' + i, n >= 3 && !(n === 4 && i === NX) ? p : off(p)); if (n === 2) v.move('t8' + i, mv, v.drop(p, L(2, '@twenty') + i * 50, 460, 90)); if (n === 3 && mv) { var a = L(3, '@twenty') + i * 45 + (BAD.indexOf(i) >= 0 ? 700 : 0), way = [[0, p], [a, p, v.IO], [a + 220, Object.assign({}, p, { z: 50 }), v.IO], [a + 640, p]]; v.move('t8' + i, true, way); v.tint('t8' + i, 'u8' + i, way, a, 240); } });
      var q = tp(NX); put('y8', n === 4 ? q : off(q)); if (n === 4 && mv) { var c = L(4, '@fails'), wy = [[0, q], [c, q, v.IO], [c + 300, Object.assign({}, q, { z: 80 }), v.IO], [c + 900, q]]; v.move('u8' + NX, true, wy); v.tint('u8' + NX, 'y8', wy, c, 300); } if (n === 5) BAD.forEach(function (i, j) { up(mv, 'u8' + i, tp(i), L(5, '@two') + j * 200, 70); }); }) };
  };

  S[9] = function () {
    var s = '', D = [['What', v.KIND.hot, 2, '@see', 'No answer', ['In one run of three:', '“I do not know.”']], ['Why', 'sand', 3, '@reason', 'A wrong source', ['The model named #9.', 'It never got it.']], ['Repair', 'sky', 4, '@change', 'One more try', ['With the list of', 'the right sources']], ['Guard', 'mint', 5, '@test', 'A test', ['Three times, before', 'each release']]], X = function (i) { return 220 + i * 280; }, AT = function (i) { return P(X(i), 196); };
    s += v.scene(D.map(function (r, i) { return v.solid('d9' + i, r[0], 216, 112, r[1], { d: 76, fs: 34, r: 28 }); }).join(''), { on: 0 }, 'c9', CAM) + N(3).map(function (i) { return w.ar('M' + (X(i) + 124) + ',196 H' + (X(i) + 140), [X(i) + 154, 196], { on: i + 3, wait: D[i + 1][3] }); }).join('');
    s += D.map(function (r, i) { return part('<rect class="hl" x="' + (X(i) - 130) + '" y="290" width="260" height="164" rx="18"/><rect class="sheet" x="' + (X(i) - 124) + '" y="296" width="248" height="152" rx="16"/>' + text(X(i) - 102, 338, r[4], B) + text(X(i) - 102, 382, r[5][0], { c: 'k', s: 'font-size:21px' }) + text(X(i) - 102, 416, r[5][1], { c: 'k', s: 'font-size:21px' }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join('');
    s += w.ide(96, 480, 760, 126, 'helper/FAILURES.md', { on: 1, now: ['1@failure'], wait: '@failure' }) + w.src(110, 564, 732, 3, '## late-fee answered "I don\'t know"', { on: 1, now: [], wait: '@end' }) + u.duo(880, 496, 304, '20 seconds', 'It shows how she works', { on: 6, now: ['6@twenty'], wait: '@twenty' }, '#7FA487');
    return { s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { put('d9' + i, n >= r[2] ? AT(i) : off(AT(i))); if (n === r[2]) v.move('d9' + i, mv, v.drop(AT(i), Math.max(80, L(n, r[3]) - 200), 640, 100)); if (n === 6) up(mv, 'd9' + i, AT(i), L(6, '@shows') + i * 160, 50); }); }) };
  };
})();
