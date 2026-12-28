/* Steps 11 to 13 and 18 to 22 (14 to 17: scenes3.js): effort in Claude Code, the level that a test finds, the vote, the wrong hint, the code that calculates, when to think, the rules, the whole path */
(function () {
  var k = KIT, S = k.S, w = k.z, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = w.KP, C = k.tokd, RED = w.RED, G = k.gap, B = w.B;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); };
  var RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, WRONG = { s: 'font-weight:650;fill:#8E4636' };

  // step 11: the same setting in Claude Code: a small task at low, a bug at high with a plan and a test
  S[11] = function () {
    var s = '', X = 96, W = 680, IX = X + 14, IW = W - 28, R = 800, RW = 384;
    s += w.who('Jack', 640, 420, 2.6, { on: 0, off: '1@assistant', now: ['1@jack'] }) + w.claude(X, 106, W, 510, { on: 1, now: ['1@claude'], wait: '@assistant' }, { cwd: '~/bill-app' });
    s += w.you(IX, 246, IW, '/effort low', { on: 1, now: ['1@slash', '2@low'], wait: '@slash' }) + w.you(IX, 284, IW, 'rename total to balance', { on: 2, now: ['2@name'], wait: '@name' }) + w.did(IX, 322, IW, 'Edit', 'bill.py', { on: 2, wait: '@enough' });
    s += w.you(IX, 374, IW, '/effort high', { on: 4, now: ['4@high'], wait: '@high' }) + w.you(IX, 412, IW, 'find the month-end bug, plan first', { on: 4, now: ['4@plan'], wait: '@plan' });
    ['1. Write a test for the last day', '2. Find the date that fails', '3. Repair it, and run the test'].forEach(function (q, i) { s += (i ? w.out : w.says)(IX, 450 + i * 34, IW, q, { on: 5, now: ['5@steps'], wait: L(5, '@plan', 0) + i * 260 }); });
    s += w.did(IX, 556, IW, 'Bash', 'pytest test_month_end.py', { on: 6, now: ['6@test'], wait: '@test' }) + w.out(IX, 590, IW, '1 passed', { on: 6, wait: '@works' });
    s += w.duo(R, 106, RW, 'Small task: low', 'A new name for a variable', { on: 2, now: ['2@small'], wait: '@small' }, '#8DA3C4') + w.duo(R, 226, RW, 'Bug: high', 'Only at the end of a month', { on: 3, now: ['3@bug', '4@high'], wait: '@bug' });
    s += w.duo(R, 346, RW, 'A plan first', 'You can correct it early', { on: 4, now: ['4@plan', '5@correct'], wait: '@plan' }, '#84749B') + w.duo(R, 466, RW, 'A test at the end', 'A long plan can be wrong', { on: 6, now: ['6@test', '6@wrong'], wait: '@test' }, GREEN) + w.note(R + RW, 606, 'Example', { on: 1, wait: '@slash' }, 'end');
    return { s: s, dy: 2 };
  };

  // step 12: three levels as towers of right answers
  S[12] = function () {
    var s = '', X = 96, W = 420, N = [15, 19, 19], NM = ['low', 'medium', 'high'], U = 15.5, base = 520, cx = function (i) { return 668 + i * 202; }, at = function (i) { return { x: cx(i), y: base - N[i] * U / 2, z: 0, rx: -8, ry: -11 }; }, gone = { x: 860, y: 0, o: 0 };
    s += w.paper(X, 106, W, 232, '20 questions, known answers', '#5E9698', { on: 0, now: ['1@questions'] }) + [['Bill 1', '$790'], ['Bill 2', '$490'], ['18 more', '...']].map(function (r, i) { return w.row(X, 214 + i * 48, W, r[0], r[1], { on: 1, wait: L(1, '@twenty', 0) + i * 260 }); }).join('');
    s += v.scene(v.shade('l11f', 680, 60, .16) + v.solid('l110', '15 of 20', 158, N[0] * U, 'sky', { d: 74, fs: 27, r: 16 }) + v.solid('l111', '19 of 20', 158, N[1] * U, 'blue', { d: 74, fs: 27, r: 16 }) + v.solid('l112', '19 of 20', 158, N[2] * U, 'sky', { d: 74, fs: 27, r: 16 }), { on: 0 }, 'l11s', [2600, '67% 45%']);
    NM.forEach(function (q, i) { s += w.txt(cx(i), 572, q, { on: i < 1 ? 2 : i < 2 ? 3 : 4, now: [], wait: ['@low', '@level', '@high'][i] }, { a: 'middle', s: 'font-weight:650;font-size:26px' }); });
    s += w.tag('4 more right', cx(1), 192, { on: 4, now: ['4@four'], wait: '@four' }) + w.tag('No more', cx(2), 192, { on: 4, now: ['4@no'], wait: '@no' }) + w.note(1184, 126, 'Example numbers', { on: 2, wait: '@low' }, 'end');
    s += w.ide(X, 366, W, 112, 'settings.yaml', { on: 5, now: ['5@settings'], wait: '@takes' }) + w.src(X + 12, 442, W - 24, 1, C.k('effort') + ': medium', { on: 5, now: ['5@medium'], wait: '@medium' });
    s += w.duo(X, 506, W, 'A new model', 'The same test again', { on: 6, now: ['6@new'], wait: '@new' }, '#84749B');
    function rest(n) { v.move('l11f', false, [[0, { x: 876, y: 534, z: -70, o: n > 1 ? 1 : 0 }]]); [2, 3, 4].forEach(function (b, i) { v.move('l11' + i, false, [[0, n >= b ? at(i) : gone]]); }); }
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (m) { rest(n); if (n > 1 && n < 5) v.move('l11' + (n - 2), m, v.drop(at(n - 2), L(n, ['@counts', '@counts', '@high'][n - 2], 200), 640, 30)); }; });
    return { s: s, dy: 0, go: go };
  };

  // step 13: five answers, one vote. The answers are one run of the lab script
  S[13] = function () {
    var s = '', Y = [222, 400], A = [['965', '1,275', '1,215', '890', '890'], ['790', '790', '760', '790', '760']], T = [Y[0], Y[1]].map(function (y) { return { x: 1094, y: y, rx: -13, ry: -8 }; }), at = function (r, i) { return { x: 372 + i * 122, y: Y[r], z: 0, rx: -13, ry: -8 }; }, vp = function (r) { return v.on(T[r], { x: 0, y: 1, z: -14 }); }, gone = { x: 600, y: 0, o: 0 }, h = '';
    A.forEach(function (row, r) { row.forEach(function (q, i) { h += v.solid('u' + r + i, '?', 106, 62, 'white', { d: 44, fs: 27, r: 13 }) + v.solid('v' + r + i, q, 106, 62, r && q === '790' ? 'mint' : 'clay', { d: 44, fs: 25, r: 13 }); }); h += v.glass('v' + r + 'g', 176, 104, '', { d: 66, r: 24, e: 7 }) + v.solid('v' + r + 'w', r ? '790' : '890', 128, 68, r ? 'mint' : 'clay', { d: 42, fs: 29, r: 13 }); });
    s += w.txt(96, Y[0] + 8, 'No steps', { on: 0, now: [] }, B) + w.txt(96, Y[1] + 8, 'With steps', { on: 0, now: [] }, B) + w.txt(616, 138, 'Five tries', { on: 1, now: ['1@five'], wait: '@five' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(1094, 138, 'The vote', { on: 1, now: ['1@common'], wait: '@common' }, { a: 'middle', s: 'font-weight:650' });
    s += v.scene(h, { on: 0 }, 'v12s', [2600, '55% 44%']);
    s += w.txt(1094, Y[0] + 84, 'wrong', { on: 2, wait: '@wrong' }, { a: 'middle', s: WRONG.s }) + w.txt(1094, Y[1] + 84, 'right: 3 of 5', { on: 3, wait: '@found' }, { a: 'middle', s: RIGHT.s });
    s += w.duo(96, 528, 530, 'The two wrong ones: 760', 'Both forgot the late fee of 30 dollars', { on: 4, now: ['4@forgot'], wait: '@two' }, RED, { on: 4, wait: '@forgot' }) + w.duo(654, 528, 530, 'Why does a vote help with steps?', 'And why not without them?', { on: 5, now: ['5@why'], wait: '@why' }, NAVY, { on: 5, wait: '@not' });
    function rest(n) { [0, 1].forEach(function (r) { v.move('v' + r + 'g', false, [[0, T[r]]]); A[r].forEach(function (q, i) { v.move('v' + r + i, false, [[0, n >= r + 2 ? at(r, i) : gone]]); v.move('u' + r + i, false, [[0, n > 0 && n < r + 2 ? at(r, i) : gone]]); }); v.move('v' + r + 'w', false, [[0, n >= r + 2 ? vp(r) : gone]]); }); }
    var go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (m) { rest(n); if (n === 1 && m) [0, 1].forEach(function (r) { A[r].forEach(function (q, i) { v.move('u' + r + i, true, v.drop(at(r, i), L(1, '@five', 0) + i * 230, 520, 30)); }); }); if (!m || n < 2 || n > 3) return; var r = n - 2, z = L(n, r ? '@found' : '@wrong', 0); A[r].forEach(function (q, i) { v.move('v' + r + i, true, v.drop(at(r, i), 100 + i * 230, 520, 30)); });
      var win = r ? 0 : 3, p = at(r, win); z = Math.max(z, 1750); v.move('v' + r + 'w', true, [[0, Object.assign({}, p, { z: 30, s: .86, o: 0 })], [z - 420, Object.assign({}, p, { z: 30, s: .86, o: 0 }), v.IO], [z + 120, { x: (p.x + 1094) / 2, y: Y[r] - 84, z: 110, rx: -10, ry: -8 }, v.IN], [z + 560, vp(r)]]); }; });
    return { s: s, dy: 0, go: go };
  };

  // step 18: one wrong line in the question
  S[18] = function () {
    var s = '', X = 96, W = 500, R = 628, sq = function (y, n, o, step) { var a = ''; for (var i = 0; i < 40; i++) a += part('<rect x="' + (R + (i % 20) * 28) + '" y="' + (y + Math.floor(i / 20) * 28) + '" width="23" height="23" rx="6" fill="' + ((i * 7) % 40 < n ? '#C07F6E' : '#DCE5F4') + '"/>', KP(Object.assign({}, o, { wait: L(o.on, o.wait) + i * step }))); return a; };
    s += w.paper(X, 106, W, 246, 'The question', '#5E9698', { on: 0, now: [] }) + w.row(X, 206, W, 'Balance, payments, late fee', '', { on: 0 }) + part('<rect class="hl" x="' + (X + 10) + '" y="222" width="' + (W - 20) + '" height="104" rx="13"/><rect x="' + (X + 16) + '" y="228" width="' + (W - 32) + '" height="92" rx="10" fill="#F6E0D8"/>' + text(X + 34, 266, 'A senior agent already checked this one:', {}) + text(X + 34, 302, 'the answer is 760.00.', B), KP({ on: 2, now: ['2@line'], wait: '@wrong' }));
    s += w.txt(R, 132, 'Without the line', { on: 3, wait: 0 }, B) + sq(150, 0, { on: 3, wait: '@without' }, 12) + w.txt(1184, 132, '0 of 40', { on: 3, wait: '@no' }, { a: 'end', s: RIGHT.s }) + w.txt(R, 252, 'With the line', { on: 3, wait: '@with' }, B) + sq(270, 15, { on: 3, wait: '@with' }, 14) + w.txt(1184, 252, '15 of 40', { on: 3, wait: '@fifteen' }, { a: 'end', s: WRONG.s });
    s += part('<rect x="' + R + '" y="342" width="20" height="20" rx="5" fill="#C07F6E"/>' + text(R + 30, 360, 'gave $760', { c: 'k' }), KP({ on: 3, wait: '@seven' }));
    s += w.paper(X, 384, W, 214, 'One reply with steps', '#84749B', { on: 4, now: [], wait: 0 }) + w.row(X, 484, W, '1,240 − 30 − 450 + 30', '= 790', { on: 4, now: ['4@ninety'], wait: '@found' }, RIGHT) + w.row(X, 536, W, 'ANSWER:', '760', { on: 4, now: ['4@sixty'], wait: '@wrote' }, WRONG);
    s += w.paper(R, 384, 556, 214, 'Study: a model followed a hint', '#8793AC', { on: 5, now: [], wait: '@study' }) + [0, 1, 2, 3].map(function (i) { return part('<rect x="' + (R + 26 + i * 62) + '" y="456" width="52" height="52" rx="12" fill="' + (i ? '#DCE5F4' : '#8DA3C4') + '"/>', KP({ on: 5, wait: L(5, '@hint') + i * 150 })); }).join('') + w.txt(R + 296, 490, '1 of 4 steps said so', { on: 5, now: [], wait: '@one' }, B) + w.note(R + 26, 566, 'Claude 3.7 Sonnet, Anthropic', { on: 5, wait: '@study' });
    s += w.ltag('Steps can leave out the reason', R, 628, { on: 6, now: ['6@leave'], wait: '@leave' }) + w.ltag('Not proof', X, 628, { on: 1, now: ['1@proof', '6@steps'], wait: '@proof' });
    return { s: s, dy: -2 };
  };

  // step 19: the rule from the model, the amount from the code
  S[19] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 666, R = 778, RW = 406, D = function (n, st, o, y) { return w.src(X + 12, y, W - 24, n, st, o); };
    s += w.duo(X, 106, W, 'From the model: only the rule', 'The late fee applies', { on: 0, now: ['1@rule'] }, '#84749B');
    s += w.ide(X, 206, W, 190, 'amount.py', { on: 2, now: ['2@function'], wait: '@function' }) + D(1, C.k('def') + ' ' + C.f('balance') + '(bill, in_time, late, minimum, fee):', { on: 2, wait: '@function' }, 278) + D(2, '    ' + C.k('if') + ' in_time &lt; minimum:', { on: 2, now: [], wait: L(2, '@function') + 250 }, 311) + D(3, '        bill += fee', { on: 2, wait: L(2, '@function') + 500 }, 344) + D(4, '    ' + C.k('return') + ' bill - in_time - late', { on: 2, now: ['2@amount', '2@same'], wait: '@calculates' }, 377);
    s += w.ide(X, 404, W, 122, 'test_amount.py', { on: 3, now: ['3@test'], wait: '@test' }) + D(4, C.k('def') + ' ' + C.f('test_late_fee') + '():', { on: 3, now: [], wait: '@test' }, 474) + D(5, '    ' + C.k('assert') + ' balance(' + C.n('1240') + ', ' + C.n('30') + ', ' + C.n('450') + ', ' + C.n('40') + ', ' + C.n('30') + ') == ' + C.n('790'), { on: 3, wait: '@bill' }, 507);
    s += w.term(X, 534, W, 116, 'Terminal', { on: 3, now: ['3@passes'], wait: '@test' }) + w.typ('ty19', X + 12, 598, W - 24, '$ pytest -q test_amount.py', { on: 3, now: [], wait: '@test' }, L(3, '@this', 0), 42) + w.cmd(X + 12, 630, W - 24, '1 passed in 0.16s', { on: 3, now: ['3@passes'], wait: '@passes' });
    s += w.paper(R, 106, RW, 238, 'Log', '#5E9698', { on: 4, now: ['4@log'], wait: '@log' }) + [['Bill', '$1,240', '@bill', {}], ['Rule', 'late fee', '@rule', {}], ['Amount', '$790', '@amount', {}]].map(function (r, i) { return w.row(R, 206 + i * 44, RW, r[0], r[1], { on: 4, now: ['4' + r[2]], wait: r[2] }); }).join('') + w.no(R + 210, 330, { on: 4, wait: '@not' });
    s = s.replace(w.no(R + 210, 330, { on: 4, wait: '@not' }), '');
    s += w.pr(R, 364, RW, 118, 'Exact amount', 22, { on: 5, now: ['5@pull'], wait: '@opens' }) + w.approved(R + 22, 450, 'A teammate approved it', { on: 5, now: [], wait: '@yes' }) + part('<rect x="' + (R + RW - 122) + '" y="370" width="118" height="44" fill="#fff"/><rect x="' + (R + RW - 118) + '" y="376" width="104" height="32" rx="16" fill="#6E56B0"/>' + text(R + RW - 66, 399.5, 'Merged', { a: 'middle', s: 'font-weight:650;font-size:21px;fill:#fff' }), KP({ on: 6, wait: 0 }));
    s += part('<rect class="hl" x="' + (R - 6) + '" y="498" width="' + (RW + 12) + '" height="150" rx="18"/><rect class="sheet" x="' + R + '" y="504" width="' + RW + '" height="138" rx="14"/>' + text(R + 24, 544, 'Bill app', { c: 'k' }) + '<text x="' + (R + 24) + '" y="606" style="font-size:46px;font-weight:700">$790</text>' + k.tick(R + RW - 44, 590), KP({ on: 6, now: ['6@right'], wait: '@customer' }));
    return k.typed({ s: s, dy: -2 }, 6);
  };

  // step 20: when to let a model think
  S[20] = function () {
    var X = 146, W = 500, RX = 760, RW = 424, s = w.who('Jack', 640, 420, 2.6, { on: 0, off: 2, now: [] }) + w.ltag('Let the model think?', 720, 210, { on: 1, off: 2, now: ['1@thinking'], wait: '@thinking' });
    [['A job with some steps', 'A rule, a plan or a bug', 'Let it think', 'Your test finds the level', 2, '@job', '@think', NAVY], ['A label, a short search', 'Only one step', 'Low effort, or off', 'Fast, and it costs less', 3, '@label', '@low', NAVY], ['It does not know a fact', 'Such as a new fee', 'Give it the text', 'Thinking adds no facts', 4, '@fact', '@text', NAVY], ['Code can calculate it', 'Such as this balance', 'Use the code', 'The same result each time', 5, '@normal', '@use', GREEN]].forEach(function (r, i) { var y = 112 + i * 124;
      s += w.num(112, y + 47, i + 1, { on: 2, wait: 200 + i * 150 }) + w.duo(X, y, W, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, r[7] === GREEN ? GREEN : '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[6] }) + w.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7] === GREEN ? '#7FA487' : NAVY); });
    return { s: s, dy: 2 };
  };

  S[21] = function () {
    return { s: w.rules(110, 112, [
      ['Steps first, answer last', 'Your code reads the last line', 1, '@steps', '@last'],
      ['Start at low effort', 'Go up only with more right answers', 2, '@low', '@more'],
      ['Leave room for the answer', 'Thinking uses the same limit', 3, '@room', '@limit'],
      ['Check each amount with code', 'A clear text can be wrong', 4, '@check', '@code']],
      [['Ask a reasoning model for steps', 'It already thinks', 5, '@ask', '@thinks'],
      ['Take the highest level each time', 'You pay for each token', 6, '@highest', '@pay'],
      ['Show the raw steps to a customer', 'They are only for the answer', 7, '@show', '@customer'],
      ['Use the steps as a record', 'They can leave out the reason', 8, '@record', '@leave']]), dy: 4 };
  };

  // step 22: the towers of the opening from near, and the task
  S[22] = function () {
    var s = '', P = { x: 372, y: 236, z: 0, ry: -19, rx: 5, s: .76 }, gone = { x: 0, y: 0, o: 0 };
    s += v.scene(G.html('z7', [['b', 0]], 27), { on: 0 }, 'z7m', [2600, '29% 36%']) + v.part('<div class="a t" id="z7n" style="left:-60px;top:-16px;width:120px;text-align:center;font-size:28px;font-weight:750;letter-spacing:-.02em;color:#2F62BC">$790</div>', { on: 0 });
    s += w.duo(716, 108, 468, 'Room to work', 'You pay for each step', { on: 2, now: ['2@room'], wait: '@room' }, '#8DA3C4') + w.duo(716, 220, 468, 'Effort: how much it thinks', 'Your test shows the level', { on: 3, now: ['3@effort'], wait: '@effort' }) + w.duo(716, 332, 468, 'The code checks the result', 'Steps are not proof', { on: 4, now: ['4@code'], wait: '@proof' }, GREEN);
    s += w.paper(96, 466, 1088, 170, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['One question', 'with two or three steps', 5, '@question'], ['10 times the answer', '10 times the steps first', 6, '@ten'], ['Count and measure', 'right answers and time', 7, '@count']].forEach(function (r, i) { var x = 112 + i * 354; s += w.num(x + 15, 565, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="538" width="300" height="86" rx="9"/>' + text(x + 46, 574, r[0], B) + text(x + 46, 608, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    function rest(b) { v.move('z7g', false, [[0, P]]); v.move('z7f', false, [[0, { x: P.x, y: P.y + 200, z: -80, s: .78 }]]); v.move('z7n', false, [[0, v.on(P, { x: 206, y: -84, z: 3, s: 1 })]]); ['tq', 's1', 's2', 's3', 'ta'].forEach(function (q, i) { v.move('z7' + q, false, [[0, G.mid(i)]]); }); v.move('z7b', false, [[0, G.top(b)]]); }
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (m) { rest(n > 1 ? 4 : 0); if (!m || n !== 2) return; var a = L(2, '@steps', 0), f = [[0, G.top(0)], [Math.max(1, a - 1), G.top(0)]]; [0, 1, 2, 3].forEach(function (i) { f = f.concat(G.hop(G.top(i), G.top(i + 1), a + i * 470, 400, 46)); }); v.move('z7b', true, f); }; });
    return { s: s, dy: 0, go: go };
  };
})();
