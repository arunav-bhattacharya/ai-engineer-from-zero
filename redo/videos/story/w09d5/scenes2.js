/* Steps 11 to 18 */
(function () {
  var S = KIT.S, k = KIT, t = k.r9, v = k.studio, w = k.work, d = k.d3, P0 = PRO, draw = k.draw, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, at = t.at, RED = t.RED, L = k.when, ln = t.ln, C = k.tokd, ROSA = k.CAST.Rosa, GONE = { x: 0, y: 0, o: 0 }, FAR = { x: -3000, y: 0 };
  var bold = 'font-weight:650', hop = function (id, p, a) { v.move(id, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { y: p.y - 12, z: (p.z || 0) + 56 }), v.IO], [a + 880, p]]); };
  // the payments table: head and rows. rows: [id, on, now, wait]
  function pays(x, y, ww, title, rows, o, bad) { return w.win(x, y, ww, 62 + rows.length * 46 + 10, title, 'data', o) + rows.map(function (r, i) { var Y = y + 88 + i * 46; return part('<rect class="hl' + (r[4] ? ' hbad' : '') + '" x="' + (x + 12) + '" y="' + (Y - 21) + '" width="' + (ww - 24) + '" height="42" rx="8"/>' + text(x + 28, Y + 8, r[0]) + text(x + ww - 28, Y + 8, '$96.50', { a: 'end', s: bold + (r[4] ? ';fill:' + BAD : '') }), KP({ on: r[1], now: r[2] || [], wait: r[3] })); }).join(''); }

  // step 11: the money is out, and the server does not know it
  S[11] = function () {
    var s = '', P = { x: 360, y: 300, rx: -12, ry: -6 }, N = [['a', 'Bill', 'sand', 92], ['b', 'Yes', 'sky', 92], ['c', 'Pay', 'slate', 110]], X = [-122, -20, 98], pos = function (i) { return v.on(P, { x: X[i], y: 6, z: -26 }); }, WK = { x: 780, y: 290, z: 20, rx: -12, ry: 4 }, M = { x: 1080, y: 290, rx: -12, ry: 8 }, M2 = { x: 1080, y: 404, rx: -12, ry: 8 };
    s += w.txt(190, 150, 'History on the server', { on: 0 }, B) + w.txt(700, 150, 'Worker', { on: 0 }, B) + w.txt(1000, 150, 'Money', { on: 2, wait: '@money' }, B);
    s += v.scene(v.glass('o1w', 400, 170, '', { d: 78, r: 28, e: 9 }) + N.map(function (n) { return v.solid('o1' + n[0], n[1], n[3], 96, n[2], { d: 40, fs: 25 }); }).join('') + v.solid('o1k', 'Worker', 180, 100, 'slate', { d: 44, fs: 26, r: 18 }) + v.solid('o1m', '$96.50', 170, 74, 'mint', { d: 32, fs: 28 }) + v.solid('o1n', '$96.50', 170, 74, 'clay', { d: 32, fs: 28 }), { on: 0 }, 'o1z', [2600, '50% 40%']);
    s += w.tag('Finished', 306, 432, { on: 1, now: ['1@finished'], wait: '@finished' }) + w.tag('Open step', 460, 432, { on: 3, now: ['3@open', '4@step'], wait: '@open' }) + w.tag('It is out', 1080, 226, { on: 2, off: 5, now: ['2@money'], wait: '@money' });
    s += part('<path d="M680,300 H600" stroke="' + BAD + '" stroke-width="2.8" stroke-dasharray="8 7" stroke-linecap="round"/>' + k.xmark(640, 300), KP({ on: 2, off: '4@worker', wait: '@before' })) + w.txt(640, 268, 'no result', { on: 2, off: '4@worker', wait: '@before' }, { a: 'middle', s: bold + ';fill:' + BAD });
    s += part('<path d="M130,524 H700" stroke="#A9B8CF" stroke-width="3" stroke-linecap="round"/><circle cx="130" cy="524" r="7" fill="#5B7195"/><circle cx="700" cy="524" r="7" fill="#CF6D57"/>' + text(130, 560, 'The step starts', { c: 'k' }) + text(700, 560, 'Time limit', { a: 'middle', c: 'k' }), KP({ on: 4, wait: '@waits' })) + w.tag('Again to a worker', 880, 524, { on: 4, now: ['4@again'], wait: '@again' }) + w.tag('It can run two times', 1060, 588, { on: 5, now: ['5@two'], wait: '@two' });
    function rest(n) { v.move('o1w', false, [[0, P]]); N.forEach(function (q, i) { v.move('o1' + q[0], false, [[0, pos(i)]]); }); v.move('o1k', false, [[0, n < 2 || n > 3 ? WK : GONE]]); v.move('o1m', false, [[0, n > 1 ? M : GONE]]); v.move('o1n', false, [[0, n > 4 ? M2 : GONE]]); }
    var pay = function (id, to, a) { var o = Object.assign({}, WK, { z: 60, s: .5, o: 0 }); v.move(id, true, [[0, o], [a, o], [a + 100, Object.assign({}, o, { o: 1 }), v.IO], [a + 800, to]]); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) { hop('o1a', pos(0), L(1, '@finished', 0)); hop('o1b', pos(1), L(1, '@finished', 0) + 200); } },
      2: function (mv) { rest(2); if (mv) { pay('o1m', M, L(2, '@sends', 0)); var a = L(2, '@stops', 0); v.move('o1k', true, [[0, WK], [a, WK, v.IN], [a + 700, Object.assign({}, WK, { y: 860, rz: -16 })]]); } },
      3: function (mv) { rest(3); if (mv) hop('o1c', pos(2), L(3, '@open', 0)); }, 4: function (mv) { rest(4); if (mv) v.move('o1k', true, v.slide(WK, L(4, '@worker', 0), 640, 200)); }, 5: function (mv) { rest(5); if (mv) pay('o1n', M2, L(5, '@two', 0)); } } };
  };

  // step 12: the key
  S[12] = function () {
    var s = '', K = [['user', 'violet', '@user'], ['bill', 'sand', '@bill'], ['amount', 'sky', '@amount'], ['pay day', 'mint', '@day']], pos = function (i) { return { x: 190 + i * 172, y: 190, rx: -12, ry: -6 }; }, KEY = { x: 1040, y: 190, rx: -12, ry: -6 };
    s += v.scene(K.map(function (q, i) { return v.solid('k12' + i, q[0], 156, 68, q[1], { d: 34, fs: 25 }); }).join('') + v.solid('k12k', 'key 7f860f …', 220, 76, 'blue', { d: 36, fs: 26 }), { on: 0 }, 'k12z', [2600, '50% 28%']) + w.txt(112, 132, 'What the key is made of', { on: 0 }, B) + w.ar('M808,190 H902', [914, 190], { on: 2, wait: '@same' }, NAVY);
    s += w.ide(96, 262, 1088, 148, 'billpay_tools.py', { on: 3, now: [], wait: 0 }, 'Python') + w.src(108, 340, 1064, 1, C.k('SELECT') + ' payment_id ' + C.k('FROM') + ' payments ' + C.k('WHERE') + ' idem_key = ?', { on: 3, now: ['3@first'], wait: '@looks' }) + w.src(108, 378, 1064, 2, C.k('INSERT INTO') + ' payments ' + C.k('VALUES') + ' (…, key)', { on: 3, now: ['3@saves'], wait: '@saves' });
    s += pays(96, 432, 532, 'payments: without a key', [['1    Hill Wool', 4, [], '@without'], ['2    Hill Wool', 4, ['4@two'], '@two', 1]], { on: 4, now: [], wait: '@without' }) + pays(652, 432, 532, 'payments: with the key', [['1    Hill Wool', 5, ['5@first', '6@one'], '@key']], { on: 5, now: [], wait: 0 }) + w.ok(690, 580, { on: 6, wait: '@one' }) + w.txt(716, 588, '2 tries, 1 payment', { on: 6, wait: '@one' }, w.G) + w.note(96, 636, 'Real runs with example money', { on: 4, wait: '@without' });
    function rest(n) { K.forEach(function (q, i) { v.move('k12' + i, false, [[0, n > 1 ? pos(i) : GONE]]); }); v.move('k12k', false, [[0, n > 0 ? KEY : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('k12k', true, v.drop(KEY, L(1, '@key', 0), 620, 110)); }, 2: function (mv) { rest(2); if (mv) { K.forEach(function (q, i) { v.move('k12' + i, true, v.drop(pos(i), L(2, q[2], 0), 560, 110)); }); hop('k12k', KEY, L(2, '@same', 0)); } }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };

  // step 13: the wait is on the server
  S[13] = function () {
    var s = '', X = 420, W = 764, px = function (h) { return X + 40 + h * 28.5; };
    s += w.phone(96, 104, 280, { on: 1, now: ['1@customer'], wait: 0 }, { name: 'Bill app', h: 500 }) + w.chat(96, 104, 280, [{ t: ['Pay $96.50 to', 'Hill Wool?'], o: { on: 1, wait: '@answer' } }, { me: 1, t: ['Yes'], o: { on: 3, now: ['3@yes'], wait: '@yes' } }], { at: 180, gap: 14 });
    s += w.win(X, 110, W, 236, 'Temporal server', 'serve', { on: 2, now: ['2@server'], wait: 0 }) + w.txt(X + 28, 206, 'Waits for the yes', { on: 2, wait: '@wait' }, B) + w.txt(X + W - 28, 206, 'Workers: 0', { on: 2, wait: '@worker' }, { a: 'end', c: 'k' });
    s += part('<path d="M' + px(0) + ',262 H' + px(24) + '" stroke="#A9B8CF" stroke-width="4" stroke-linecap="round"/>' + [[0, 'Request'], [9, 'Evening'], [24, '24 hours']].map(function (q) { return '<circle cx="' + px(q[0]) + '" cy="262" r="8" fill="#5B7195"/>' + text(px(q[0]) + (q[0] === 24 ? 18 : q[0] ? 0 : -18), 304, q[1], { a: q[0] === 24 ? 'end' : q[0] ? 'middle' : 'start', c: 'k' }); }).join(''), KP({ on: 2, wait: '@limit' }));
    s += [['yes, request 3b1c', 'Accepted, the run goes on', 1, 3, '@number', 'number'], ['yes, request 91aa', 'Refused: an old number', 0, 4, '@old', 'refused'], ['no answer', 'Means no: nothing is paid', 0, 5, '@no', 'nothing']].map(function (q, i) { var y = 402 + i * 76; return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 36) + '" width="' + (W + 12) + '" height="72" rx="17"/><rect class="sheet" x="' + X + '" y="' + (y - 30) + '" width="' + W + '" height="60" rx="13"/>' + text(X + 28, y + 8, q[0], B) + (q[2] ? k.tick(X + 330, y) : k.xmark(X + 330, y)) + text(X + 356, y + 8, q[1]), KP({ on: q[3], now: [q[3] + '@' + q[5]], wait: q[4] })); }).join('') + w.note(1184, 636, 'Example numbers', { on: 3, wait: '@number' }, 'end');
    return { s: s };
  };

  // step 14: the tries, with longer waits (from the log of the worker)
  S[14] = function () {
    var s = '', T = [0, 2, 6, 14, 30, 60], WT = ['2 s', '4 s', '8 s', '16 s', '30 s'], X = function (q) { return 140 + q * 15.2; }, Y = 300;
    s += w.block(96, 116, 170, 64, 'Worker', d.LOC[0], d.LOC[1], { on: 1, now: ['1@worker'], wait: '@worker' }) + w.ar('M276,148 H416', [428, 148], { on: 1, wait: '@model' }, NAVY) + k.brain(520, 144, .62, 'n14', { on: 1, now: ['1@model'], wait: '@model' }, 0) + w.txt(596, 156, 'Model server: down', { on: 1, off: '3@again', wait: '@down' }, w.BAD) + w.txt(596, 156, 'Model server: there again', { on: 3, wait: '@again' }, w.G);
    s += part('<path d="M' + X(0) + ',' + Y + ' H1184" stroke="#A9B8CF" stroke-width="3" stroke-linecap="round"/>' + text(96, 250, 'The tries of one step', B), KP({ on: 2, wait: '@tries' })) + T.map(function (q, i) { var o = { on: 2, wait: i < 1 ? '@tries' : ['@two', '@four', '@eight', '@sixteen', '@thirty'][i - 1] }; return part(k.xmark(X(q), Y), KP(o)) + (i ? part(text((X(q) + X(T[i - 1])) / 2, i < 3 ? Y + (i === 1 ? 58 : 34) : Y + 34, WT[i - 1], { a: 'middle', c: 'k' }), KP(o)) : ''); }).join('');
    s += part(k.tick(1150, Y), KP({ on: 3, wait: '@went' })) + w.tag('The same run goes on', 1050, 372, { on: 3, now: ['3@same'], wait: '@went' });
    s += d.duo(96, 432, 532, 'The model server is down', 'Try again, with longer waits', { on: 4, now: [], wait: 0 }, '#7FA487', { c: 'k' }, { on: 4, wait: 0 }) + d.duo(652, 432, 532, 'A request with a mistake', 'Stop at once: it stays wrong', { on: 4, now: ['4@stops'], wait: '@mistake' }, '#C79C8C', { c: 'k' }, { on: 4, wait: '@stops' });
    s += w.ide(96, 548, 1088, 92, 'activities.py', { on: 5, now: [], wait: 0 }, 'Python') + w.src(108, 622, 1064, 1, 'client.' + C.f('with_options') + '(max_retries=' + C.n('0') + ')   ' + C.c('# only Temporal tries again'), { on: 5, now: ['5@switches'], wait: '@switches' });
    return { s: s, go: { 3: function (mv) { k.pulse('n14', mv, [L(3, '@again', 0)]); } } };
  };

  // step 15: the release
  S[15] = function () {
    var s = '', X = 96, R = 652, W = 532, P = { x: 380, y: 480, rx: -12, ry: -6 }, N = [['a', 'Bill', 'sand', 92], ['b', 'Yes', 'sky', 92], ['c', 'Pay', 'blue', 104]], Xs = [-116, -14, 94], pos = function (i) { return v.on(P, { x: Xs[i], y: 6, z: -26 }); }, WK = { x: 760, y: 474, z: 20, rx: -12, ry: 4 };
    s += w.pr(X, 110, W, 186, 'Survive a deploy', 209, { on: 1, now: ['1@pull'], wait: '@pull' }) + [['Workflow and activities', '@workflow'], ['A key for each payment', '@key']].map(function (q, i) { return w.ok(134, 204 + i * 42, { on: 1, wait: q[1] }) + w.txt(162, 212 + i * 42, q[0], { on: 1, wait: q[1] }); }).join('');
    s += w.term(R, 110, W, 186, 'The test', { on: 2, now: [], wait: 0 }) + w.cmd(R + 12, 184, W - 24, '1. start a payment', { on: 2, now: ['2@starts'], wait: '@starts' }) + w.cmd(R + 12, 220, W - 24, '2. stop the worker, start a new one', { on: 2, now: ['2@stops'], wait: '@stops' }) + w.cmd(R + 12, 256, W - 24, '3. count the rows: must be 1', { on: 2, now: ['2@counts', '3@one'], wait: '@counts' });
    s += w.txt(X + 90, 366, 'History on the server', { on: 4, wait: 0 }, B) + v.scene(v.glass('r5w', 380, 160, '', { d: 76, r: 28, e: 9 }) + N.map(function (n) { return v.solid('r5' + n[0], n[1], n[3], 92, n[2], { d: 40, fs: 25 }); }).join('') + v.solid('r5k', 'Old worker', 176, 84, 'slate', { d: 40, fs: 24, r: 18 }) + v.solid('r5l', 'New worker', 176, 84, 'slate', { d: 40, fs: 24, r: 18 }), { on: 4, wait: 0 }, 'r5z', [2600, '46% 66%']);
    s += w.tag('Deploy', 760, 372, { on: 4, now: ['4@deploy'], wait: '@deploy' }) + pays(900, 396, 284, 'payments', [['1', 5, ['5@one'], '@customer']], { on: 5, now: [], wait: '@customer' }) + w.ok(930, 572, { on: 6, wait: '@closes' }) + w.txt(956, 580, 'Issue 204 is closed', { on: 6, wait: '@closes' }, w.G);
    function rest(n) { v.move('r5w', false, [[0, P]]); N.forEach(function (q, i) { v.move('r5' + q[0], false, [[0, n > 3 && (i < 2 || n > 4) ? pos(i) : GONE]]); }); v.move('r5k', false, [[0, GONE]]); v.move('r5l', false, [[0, n > 4 ? WK : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) { var a = L(4, '@stops', 0); v.move('r5k', true, [[0, WK], [a, WK, v.IN], [a + 700, Object.assign({}, WK, { y: 860, rz: 16 })]]); } },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@new', 0); v.move('r5l', true, v.slide(WK, a, 640, 200)); v.move('r5c', true, v.drop(pos(2), a + 800, 600, 120)); } }, 6: function () { rest(6); } } };
  };

  // step 16: the choice
  S[16] = function () {
    return { s: d.when([['Does it only read?', 'And is it short', 'Yes', 'Start it again', 'It costs some model calls', 2, 2, '@short', '@start', '@costs', 'No'], ['Does it pay, write or send?', 'Something in the outside world', 'Yes', 'A key for each step', 'It can run two times', 3, 3, '@something', '@key', '@key', 'No'], ['Does it wait for a person?', 'Or does it run for hours', 'Yes', 'A saved history too', 'Temporal, or LangGraph', 4, 4, '@hours', '@saved', '@history']], { n: 2, nw: 200 }) + k.person('Nina', 640, 420, 2.2, { on: 0, off: 2 }) + w.tag('Do you need all of this?', 850, 230, { on: 1, off: 2, now: ['1@all'], wait: '@needs' }) + w.ltag('Temporal: each result', 96, 540, { on: 5, now: ['5@temporal'], wait: '@temporal' }) + w.ltag('LangGraph: the state after each step', 420, 540, { on: 5, now: ['5@langgraph'], wait: '@langgraph' }) };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: d.dos([['One activity for each call', 'Each model call, each write', 1, '@activity', '@activity'], ['A key for each write', 'An open step can run two times', 2, '@key', '@open'], ['A time limit for each step', 'Or the server waits too long', 3, '@limit', '@waits'], ['Stop the worker in a test', 'Before a deploy does it', 4, '@stop', '@deploy']],
      [['Call the model in the workflow', 'Replay can get another answer', 5, '@model', '@workflow'], ['Put an API key into the input', 'The history keeps it', 6, '@key', '@history'], ['Change the order of the steps', 'While old runs wait', 7, '@order', '@old']]) };
  };

  // step 18: the whole picture, and your turn
  S[18] = function () {
    var s = '', P = { x: 940, y: 222, rx: -12, ry: -6 }, N = [['a', 'Step 1', 'violet', 104], ['b', 'Step 2', 'sand', 104], ['c', 'Step 3', 'blue', 104]], X = [-116, 0, 116], pos = function (i) { return v.on(P, { x: X[i], y: 6, z: -26 }); };
    s += w.block(96, 178, 180, 64, 'Workflow', d.GIT[0], d.GIT[1], { on: 2, now: ['2@workflow'], wait: '@workflow' }) + w.ar('M286,210 H346', [358, 210], { on: 2, wait: '@worker' }, NAVY) + w.block(370, 178, 180, 64, 'Worker', d.LOC[0], d.LOC[1], { on: 2, now: ['2@worker', '3@worker'], wait: '@worker' }) + w.ar('M560,196 H692', [704, 196], { on: 2, wait: '@result' }, NAVY) + w.txt(630, 180, 'results', { on: 2, wait: '@result' }, { a: 'middle', c: 'k' }) + part('<path d="M704,232 H566" stroke="' + GREEN + '" stroke-width="2.6"/><path d="M6,-8 L-6,0 L6,8" transform="translate(562 232)" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' + text(636, 264, 'replay', { a: 'middle', c: 'k' }), KP({ on: 3, wait: '@takes' }));
    s += w.txt(748, 116, 'Server: the history', { on: 0 }, B) + v.scene(v.glass('q8w', 420, 146, '', { d: 74, r: 28, e: 9 }) + N.map(function (n) { return v.solid('q8' + n[0], n[1], n[3], 82, n[2], { d: 38, fs: 24 }); }).join(''), { on: 0 }, 'q8z', [2600, '70% 30%']) + w.tag('Key', 1056, 332, { on: 4, now: ['4@key'], wait: '@key' });
    s += part('<rect class="sheet" x="96" y="372" width="1088" height="200" rx="14"/>' + text(124, 414, 'Your turn: one program of yours', B), KP({ on: 5, wait: 0 })) + [['Write down its steps', 5, '@steps'], ['Ask at each step: what if it stops here, and starts again?', 6, '@ask']].map(function (q, i) { return d.num(140, 462 + i * 52, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 470 + i * 52, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('q8w', false, [[0, P]]); N.forEach(function (q, i) { v.move('q8' + q[0], false, [[0, n > 1 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) N.forEach(function (q, i) { v.move('q8' + q[0], true, v.drop(pos(i), L(2, '@keeps', 0) + i * 260, 560, 100)); }); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) hop('q8c', pos(2), L(4, '@key', 0)); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
