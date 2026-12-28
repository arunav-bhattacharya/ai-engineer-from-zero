/* Steps 9 to 16: AI or a query, the scope file, a goal with a number, three levels, broken on purpose, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, st = k.studio;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; }, H1 = function (q) { return '<tspan style="fill:#6FA8F5;font-weight:700">' + q + '</tspan>'; };

  // step 9: a query or a model, and the canvas
  S[9] = function () {
    var s = '';
    s += w.who('Zoe', 640, 420, 2.4, { on: 0, off: '1@ai', now: ['1@zoe'] });
    s += w.card(X, 116, 470, ['When is my bill due?'], { on: 1, now: ['2@bill'], wait: '@ai' }, BL) + w.ar('M576,146 H644', [656, 146], { on: 2, wait: '@query' }) + w.block(668, 112, 250, 68, 'A query', '#E3EFE3', '#7FA487', { on: 2, now: ['2@query'], wait: '@query' }, 'database') + w.ok(944, 146, { on: 2, wait: '@always' }) + w.txt(972, 154, 'always right', { on: 2, wait: '@always' });
    s += w.card(X, 212, 470, ['Why did my payment fail?'], { on: 1, now: ['3@payment'], wait: L(1, '@ai') + 250 }, PL) + w.ar('M576,242 H644', [656, 242], { on: 3, wait: '@model' }) + w.block(668, 208, 250, 68, 'A model', '#ECE4F6', '#84749B', { on: 3, now: ['3@model'], wait: '@model' }, 'llm') + w.txt(944, 250, 'with the rules', { on: 3, wait: '@rules' });
    s += w.paper(X, 316, 1088, 292, 'The canvas: nine fields', NAVY, { on: 4, now: ['4@canvas'], wait: '@page' });
    ['Problem', 'Users', 'Job', 'Data', 'Approach'].forEach(function (n, i) { s += w.txt(X + 26 + i * 212, 418, n, { on: 4, wait: L(4, '@nine') + i * 90 }, { c: 'k' }); });
    [['Risks', 'What does a mistake cost?', 6, '@wrong'], ['A person', 'Who checks it?', 6, '@checks'], ['Cost', 'What does one answer cost?', 7, '@cost'], ['Upkeep', 'Who tests it again?', 7, '@tests']].forEach(function (r, i) { s += w.block(X + 26 + (i % 2) * 530, 442 + Math.floor(i / 2) * 80, 506, 66, '', '#F6EFDF', '#CDB88E', { on: 5, now: [r[2] + r[3]], wait: L(5, '@four') + i * 160 }) + w.txt(X + 48 + (i % 2) * 530, 483 + Math.floor(i / 2) * 80, r[0], { on: 5, wait: L(5, '@four') + i * 160 }, B) + w.txt(X + 180 + (i % 2) * 530, 483 + Math.floor(i / 2) * 80, r[1], { on: r[2], wait: r[3] }); });
    return { s: s };
  };

  // step 10: the file
  S[10] = function () {
    var s = '', W = 700, U = W - 24, y = function (i) { return 182 + i * 34; }, R = 830;
    s += w.ide(X, 104, W, 480, 'SCOPE.md', { on: 0, now: ['1@file'] });
    [[H1('## Problem'), 3, '@problem'], ['Customers ask the same questions every day.', 3, '@trouble'], [H1('## Users'), 3, '@users'], ['A customer who is signed in', 3, '@who'], [H1('## Jobs'), 4, '@jobs'], ['1. Answer  2. Look up  3. Prepare one payment', 4, '@three'], [H1('## Success metrics'), 5, '@success'], ['- 80% of questions solved with no person', 5, '@number'], [H1('## Out of scope'), 6, '@out'], ['- Refunds, voice, more agents', 6, '@leaves'], [H1('## Data'), 7, '@data'], ['All data is fake.', 7, '@real']].forEach(function (r, i) { s += w.src(X + 12, y(i), U, i + 1, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }); });
    s += w.note(X, 616, 'Short form of the file on the page', { on: 3, wait: 0 });
    s += h.duo(R, 108, 354, 'The canvas', 'helps her to think', { on: 1, now: ['1@canvas'], wait: '@canvas' }, NAVY) + h.duo(R, 222, 354, 'The scope', 'is for all', { on: 1, now: ['1@scope'], wait: '@scope' }, OL) + w.txt(R, 372, 'Six short parts', { on: 2, now: ['2@six'], wait: '@six' }, B);
    ['Problem', 'Users', 'Jobs', 'Metrics', 'Out of scope', 'Data'].forEach(function (n, i) { var b = [3, 3, 4, 5, 6, 7][i], q = ['@problem', '@users', '@jobs', '@metrics', '@out', '@data'][i]; s += w.ok(R + 14 + (i % 2) * 196, 412 + Math.floor(i / 2) * 52, { on: b, wait: q }) + w.txt(R + 40 + (i % 2) * 196, 420 + Math.floor(i / 2) * 52, n, { on: b, wait: q }); });
    return { s: s };
  };

  // step 11: a goal with no number
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', W = 1088, U = W - 24;
    s += w.ide(X, 108, W, 168, 'SCOPE.md', { on: 0, now: ['1@goal'] }) + w.src(X + 12, 194, U, 14, '- System: fast answers', { on: 1, now: ['1@fast', '4@goal'], wait: '@fast' }, 'del') + w.src(X + 12, 236, U, 15, '- System: p95 under 4 seconds per turn', { on: 5, now: ['5@under', '5@four'], wait: '@changes' }, 'add');
    s += w.txt(X, 336, 'The demo', { on: 2, wait: '@demo' }, B) + part('<rect x="250" y="310" width="640" height="38" rx="10" fill="#8DA3C4"/>', KP({ on: 2, wait: '@nine' })) + w.txt(910, 338, '9 seconds', { on: 2, now: ['2@nine'], wait: '@nine' }, B) + w.txt(1060, 338, 'Fast?', { on: 2, now: ['2@fast'], wait: '@fast' }, { s: w.bold + ';fill:' + BAD });
    s += w.term(X, 376, W, 226, 'Terminal of Zoe', { on: 3, now: ['3@script'], wait: '@script' }) + w.typ('ty11a', X + 12, 452, U, '$ uv run python helper/scope_lint.py', { on: 3, now: ['3@runs'], wait: '@script' }, L(3, '@script', 60), 45) + w.cmd(X + 12, 490, U, '<tspan fill="#FFA39A">FAIL  Success metric has no number: - System: fast answers</tspan>', { on: 4, now: ['4@fail'], wait: '@fail' }, 1) + w.typ('ty11b', X + 12, 532, U, '$ uv run python helper/scope_lint.py', { on: 6, wait: 0 }, L(6, '@she'), 45) + w.cmd(X + 12, 572, U, 'PASS  SCOPE.md: 3 jobs, scope looks testable', { on: 6, now: ['6@pass'], wait: '@pass' });
    s += w.ltag('p95: 95 of 100 answers are faster', X, 630, { on: 5, now: ['5@ninety'], wait: '@ninety' }) + w.ltag('A test can say yes or no', 640, 630, { on: 7, now: ['7@yes'], wait: '@test' });
    return k.typed({ s: s, dy: -6 }, 7);
  };

  // step 12: three levels, and the guardrails
  S[12] = function () {
    var s = '', R = 612, V = 572;
    [['The result', '30% fewer calls, only a guess', 4, '@result', 132], ['The use', '8 of 10 questions with no person', 3, '@use', 268], ['The system', '9 of 10 tests, under 4 s, under $0.01', 2, '@system', 404]].forEach(function (r) { s += h.duo(R, r[4], V, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[2] === 4 ? OL : r[2] === 3 ? BL : PL); });
    s += w.paper(X, 526, 1088, 112, 'Guardrails: never worse', RE, { on: 5, now: ['5@guardrails'], wait: '@guardrails' }) + w.txt(X + 26, 616, 'Payments without a yes: 0', { on: 6, now: ['6@payments'], wait: '@payments' }) + w.txt(640, 616, 'Full card numbers in a reply: 0', { on: 6, wait: '@zero' });
    var D = k.blocks('l12', [{ k: 's', t: 'System', w: 410, h: 100, c: 'violet', fs: 34, d: 90, p: P(316, 460), b: 2, at: L(2, '@system'), way: 'side', dx: -200, hop: [] }, { k: 'u', t: 'Use', w: 330, h: 100, c: 'sky', fs: 34, d: 90, p: P(316, 338), b: 3, at: L(3, '@use'), way: 'drop', up: 100 }, { k: 'r', t: 'Result', w: 250, h: 100, c: 'mint', fs: 34, d: 90, p: P(316, 216), b: 4, at: L(4, '@result'), way: 'drop', up: 80 }], { on: 0 }, [2600, '40% 40%']);
    s += w.block(191, 290, 250, 84, 'One number', '#F1F3F7', '#8793AC', { on: 1, off: '1@three', now: ['1@number'], wait: '@one' }) + [[410, 460, 2], [330, 338, 3], [250, 216, 4]].map(function (q, i) { return w.block(316 - q[0] / 2, q[1] - 44, q[0], 88, '?', '#F1F3F7', '#C3CAD8', { on: 1, off: q[2], wait: L(1, '@three', 300) + i * 220 }); }).join('');
    s += w.txt(X, 118, 'Three levels', { on: 1, now: [], wait: '@three' }, B);
    return { s: s + D.s, dy: -6, go: D.all(6) };
  };

  // step 13: broken on purpose
  S[13] = function () {
    k.dir = 'bill-app';
    var s = '', W = 1088, U = W - 24;
    // the last run of step 11 stands here until she breaks the file
    s += w.term(X, 108, W, 262, 'Terminal of Zoe', { on: 0, now: ['1@script'] }) + w.cmd(X + 12, 184, U, '$ uv run python helper/scope_lint.py', { on: 0, off: '1@purpose+900', now: [] }) + w.cmd(X + 12, 224, U, 'PASS  SCOPE.md: 3 jobs, scope looks testable', { on: 0, off: '1@purpose+900', now: [] });
    [['# two more jobs', 'FAIL  Jobs: 5 numbered jobs (want 1 to 3)', 2, '@adds', '@fail'], ['# no guardrail', 'FAIL  Success metrics: add a \'- Guardrail:\' line', 3, '@takes', '@fails'], ['# a full card number', 'FAIL  a full card number appears in the file; keep only the last 4 digits', 4, '@writes', '@fails']].forEach(function (r, i) { var y = 184 + i * 62; s += w.cmd(X + 12, y, U, r[0], { on: r[2], wait: r[3] }) + w.cmd(X + 12, y + 30, U, '<tspan fill="#FFA39A">' + r[1] + '</tspan>', { on: r[2], now: [r[2] + r[4]], wait: r[4] }, 1); });
    s += w.txt(X, 430, 'Does the script find a bad scope?', { on: 1, off: 2, now: [], wait: '@find' }, B) + w.txt(X, 472, 'Zoe breaks SCOPE.md on purpose', { on: 1, off: 2, now: ['1@breaks'], wait: '@breaks' });
    s += w.txt(X, 430, 'Not in the project', { on: 5, wait: '@data' }, { s: w.bold + ';fill:' + BAD });
    [['Documents of an employer', '@documents'], ['Real customers', '@customers'], ['Real cards', '@cards']].forEach(function (r, i) { s += w.no(X + 14 + [0, 400, 700][i], 474, { on: 6, wait: r[1] }) + w.txt(X + 42 + [0, 400, 700][i], 482, r[0], { on: 6, now: ['6' + r[1]], wait: r[1] }); });
    s += w.card(X, 522, W, ['A script invents the users and the bills. They are the same in each run.'], { on: 7, now: ['7@script', '7@same'], wait: '@users' }, OL);
    return { s: s };
  };

  S[14] = function () {
    return { s: h.ask3([['Only an idea for a day?', 'A small try for yourself', 'Yes', 'One sentence', 'With a goal', 2, 2, '@idea', '@sentence', '@goal'],
      ['Do other people wait?', 'A new feature', 'Yes', 'One page, the scope', 'Show it to them', 3, 3, '@feature', '@page', '@show', 'Also'],
      ['Money, or private data?', 'A payment, an account', 'Yes', 'And the guardrails', 'A yes, and data that is not real', 4, 5, '@money', '@guardrails', '@person']], '@three', { y: [118, 272, 426] }) + w.ltag('The script can check the scope in each pull request', 146, 580, { on: 6, now: ['6@pull'], wait: '@check' }), dy: 2 };
  };

  S[15] = function () {
    return { s: h.dos([['Choose what you need yourself', 'Then you see its faults', 2, '@choose', '@faults'], ['Give each goal a number', 'Before you write the code', 3, '@give', '@before'], ['Write why it is out of scope', 'A manager will ask you', 4, '@write', '@manager'], ['Keep notes when it breaks', 'It is a part of your story', 5, '@keep', '@story']],
      [['Add a second write action', 'The first one must be safe', 6, '@add', '@first'], ['Use a model for a query', 'The query is always right', 7, '@use', '@right'], ['Change a goal later', 'Only because it looks bad', 8, '@change', '@only'], ['Take data from your work', 'Also not for one demo', 9, '@take', '@demo']]), dy: 4 };
  };

  // step 16: the whole picture
  S[16] = function () {
    var s = '', G = { x: 460, y: 216, rx: -13, ry: -8 }, on = function (x) { return st.on(G, { x: x, y: 2, z: -14 }); };
    s += w.txt(X, 134, 'The scope of Zoe', { on: 0 }, B) + w.txt(862, 134, 'Out of scope', { on: 3, wait: '@left' }, B) + ['Refunds', 'A voice', 'More agents'].map(function (n, i) { return w.txt(862, 180 + i * 38, n, { on: 3, now: [], wait: L(3, '@left') + i * 160 }, { c: 'k' }); }).join('');
    s += w.ltag('Each goal has a number', X, 358, { on: 3, now: ['3@number'], wait: '@goal' }) + w.txt(700, 322, 'writes', { on: 2, now: ['2@change'], wait: '@change' }, { a: 'middle', s: w.bold });
    s += w.chip(470, 358, 320, 'PASS  SCOPE.md: 3 jobs', { on: 4, now: ['4@pass'], wait: '@pass' }) + part(k.label(0, 358, 'First commit', null, { left: 862, icon: 'commit' }), { on: 4, now: ['4@commit'], wait: '@commit' });
    s += w.paper(X, 416, 1088, 196, 'Your turn', NAVY, { on: 6, now: [], wait: 0 });
    [['Write all your ideas', 'And keep three', 6, '@write', '@keep'], ['Write the scope', 'And run the script', 7, '@write', '@run'], ['Break it on purpose', 'Does it find the fault?', 7, '@break', '@purpose']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 522, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 530, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 568, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    var D = k.blocks('w16', [{ k: 'g', glass: 1, w: 720, h: 118, d: 62, p: G, b: 0 }, { k: 'a', t: k.signed('answer', 'Answer', 30), w: 204, h: 80, c: 'violet', fs: 29, d: 40, p: on(-228), b: 0, hop: [[2, L(2, '@three')]] }, { k: 'b', t: k.signed('database', 'Look up', 30), w: 204, h: 80, c: 'sky', fs: 29, d: 40, p: on(0), b: 0, hop: [[2, L(2, '@three', 150)]] }, { k: 'd', t: k.signed('cost', 'Prepare', 30), w: 204, h: 80, c: 'mint', fs: 29, d: 40, p: on(228), b: 0, hop: [[2, L(2, '@only')]] }], { on: 0 }, [2600, '40% 35%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
