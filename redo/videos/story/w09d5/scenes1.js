/* Steps 2 to 10 */
(function () {
  var S = KIT.S, k = KIT, t = k.r9, v = k.studio, w = k.work, d = k.d3, P0 = PRO, draw = k.draw, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, at = t.at, RED = t.RED, L = k.when, ln = t.ln, C = k.tokd, ROSA = k.CAST.Rosa, GONE = { x: 0, y: 0, o: 0 }, FAR = { x: -3000, y: 0 };
  var bold = 'font-weight:650', hop = function (id, p, a) { v.move(id, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { y: p.y - 12, z: (p.z || 0) + 56 }), v.IO], [a + 880, p]]); };
  // the payments table: head and rows. rows: [id, on, now, wait]
  function pays(x, y, ww, title, rows, o, bad) { return w.win(x, y, ww, 62 + rows.length * 46 + 10, title, 'data', o) + rows.map(function (r, i) { var Y = y + 88 + i * 46; return part('<rect class="hl' + (r[4] ? ' hbad' : '') + '" x="' + (x + 12) + '" y="' + (Y - 21) + '" width="' + (ww - 24) + '" height="42" rx="8"/>' + text(x + 28, Y + 8, r[0]) + text(x + ww - 28, Y + 8, '$96.50', { a: 'end', s: bold + (r[4] ? ';fill:' + BAD : '') }), KP({ on: r[1], now: r[2] || [], wait: r[3] })); }).join(''); }
  var R = t.R = { x: 372, y: 392, f: 1.34 }, seat = t.seat = at(R, 2, 8), CH = 1.62;
  // the chair with a person who knits; who: Rosa or her sister. The empty chair stands at the same place
  t.knits = function (who, o) { return k.solid(draw('KnitChair', seat[0], seat[1], CH, { who: who, tone: 'brick' }), o, k.halo(seat[0], seat[1] + 6, 60, 30)); };
  t.chair = function (o) { return part(draw('Armchair', seat[0], seat[1], CH, { empty: 1, tone: 'brick' }), KP(o)); };
  t.basket = function (o) { var p = at(R, 48, 20); return part(draw('WoolBasket', p[0], p[1], 1.5), KP(o)); };


  // step 2: the issue, the table, the log
  S[2] = function () {
    var s = '', X = 96, R = 652, W = 532;
    s += w.issue(X, 110, W, 132, 'A customer paid two times', 204, { on: 1, now: ['1@issue'], wait: '@issue' }, { by: 'the support team', repo: 'billbird / assistant' }) + k.person('Nina', 170, 374, 1.28, { on: 0, now: ['1@nina', '2@she', '3@she'] });
    s += pays(R, 110, W, 'payments', [['1    Hill Wool', 2, ['2@two'], '@two'], ['2    Hill Wool', 2, ['2@two'], '@two+260', 1]], { on: 2, wait: '@table' });
    s += w.term(X, 436, 1088, 166, 'Log of the assistant', { on: 3, now: [], wait: 0 }) + [['14:02:10  run 1  yes, send the payment', '3@middle', '@first'], ['14:02:10  deploy: stop the old program', '4@deploy', '@deploy'], ['14:02:41  run 2  step 1: ask the model', '5@second', '@deploy+500']].map(function (q, i) { return w.cmd(X + 12, 508 + i * 36, 1064, q[0], { on: 3, now: [q[1]], wait: q[2] }); }).join('');
    s += w.tag('Like a crash', 640, 316, { on: 4, now: ['4@crash'], wait: '@crash' }) + w.tag('Nobody saved the finished steps', 760, 368, { on: 5, now: ['5@nobody'], wait: '@nobody' }) + w.note(1184, 636, 'Example', { on: 3, wait: '@log' }, 'end');
    return { s: s };
  };

  // step 3: the loop of the agent, and the list in its memory
  S[3] = function () {
    var s = '', P = { x: 470, y: 440, rx: -12, ry: -8 }, N = [['a', 'Model: find it', 'violet', 176], ['b', 'Bill: $96.50', 'sand', 164], ['c', 'Yes', 'sky', 84], ['d', 'Payment', 'blue', 132]], X = [-196, -22, 106, 218], pos = function (i) { return v.on(P, { x: X[i], y: 6, z: -26 }); }, T = [['Ask the model', '@model'], ['Look for the bill', '@bill'], ['Wait for a yes', '@yes'], ['Pay', '@pays']], x = 96;
    s += w.block(560, 388, 220, 64, 'The program', '#F1F3F7', '#8793AC', { on: 1, off: 3, now: ['1@program', '1@runs'], wait: '@program' }) + w.ar('M960,420 H806', [794, 420], { on: 1, off: 3, wait: '@picks' }, NAVY, { a: 180 }) + w.txt(880, 398, 'next tool', { on: 1, off: 3, wait: '@tool' }, { a: 'middle' });
    s += k.brain(1070, 420, .76, 'n3', { on: 0, now: ['1@model', '3@model'] });
    T.forEach(function (q, i) { var W = k.tw2(q[0], 24, 650) + 56; s += (i ? w.ar('M' + (x - 42) + ',170 H' + (x - 20), [x - 8, 170], { on: 2, wait: q[1] }, NAVY) : '') + w.block(x, 138, W, 64, q[0], i === 0 ? d.GIT[0] : i === 3 ? d.WARM[0] : d.LOC[0], i === 0 ? d.GIT[1] : i === 3 ? d.WARM[1] : d.LOC[1], { on: 2, now: ['2' + q[1]], wait: q[1] }); x += W + 56; });
    s += w.txt(150, 316, 'messages = [ … ]   a variable', { on: 3, wait: '@list' }, B) + v.scene(v.glass('m3w', 640, 176, '', { d: 80, r: 30, e: 9 }) + N.map(function (n) { return v.solid('m3' + n[0], n[1], n[3], 100, n[2], { d: 42, fs: 24 }); }).join(''), { on: 3, wait: 0 }, 'm3z', [2600, '40% 60%']);
    s += w.ar('M806,440 H944', [956, 440], { on: 3, off: '4@goes', wait: '@reads' }, NAVY) + w.tag('Gone, together with the program', 470, 570, { on: 4, now: ['4@goes'], wait: '@goes' }) + w.tag('Who starts the run again, and where?', 940, 570, { on: 5, now: ['5@who'], wait: '@who' }) + w.tag('A file can keep the list', 470, 440, { on: 5, now: ['5@file'], wait: '@save' });
    function rest(n) { v.move('m3w', false, [[0, n > 3 ? Object.assign({}, P, { s: .001 }) : P]]); N.forEach(function (q, i) { v.move('m3' + q[0], false, [[0, n === 3 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); k.pulse('n3', mv, [L(1, '@model', 0)]); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) N.forEach(function (q, i) { v.move('m3' + q[0], true, v.drop(pos(i), L(3, '@puts', 0) + i * 420, 600, 120)); }); },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@goes', 0); v.move('m3w', true, [[0, P], [a, P, v.IN], [a + 260, Object.assign({}, P, { s: .001 })]]); N.forEach(function (q, i) { var p = pos(i), c = a + 80 + i * 100; v.move('m3' + q[0], true, [[0, p], [c, p, v.IN], [c + 700, Object.assign({}, p, { y: 860, rz: i % 2 ? 20 : -18 })]]); }); } }, 5: function () { rest(5); } } };
  };

  // step 4: Rosa, her pattern, and her sister
  S[4] = function () {
    var s = '', X = 770, ww = 410, y = [210, 256, 302, 384, 430];
    s += t.room(R, { on: 0 }) + t.basket({ on: 0 }) + t.knits(ROSA, { on: 0, off: '4@sister', now: ['1@rosa', '2@rosa', '4@hurts'] }) + t.knits(t.SIS, { on: 4, now: ['4@sister', '5@the', '6@she'], wait: '@sister' });
    // the hand of Rosa hurts: three short lines at her hand
    s += part(ln('M' + (seat[0] - 40) + ',' + (seat[1] - 62) + ' l-13,-7 M' + (seat[0] - 34) + ',' + (seat[1] - 70) + ' l-6,-14 M' + (seat[0] - 43) + ',' + (seat[1] - 52) + ' h-15', BAD, 3.4), KP({ on: 4, off: '4@sister', wait: '@hand' }));
    s += part(label(0, 606, 'Rosa', null, { left: 330 }), { on: 1, off: '4@sister', now: ['1@rosa'], wait: '@rosa' }) + part(label(0, 606, 'Her hand hurts', null, { left: 424 }), { on: 4, off: '4@sister', now: ['4@hurts'], wait: '@hand' }) + part(label(0, 606, 'Her sister', null, { left: 330 }), { on: 4, now: ['4@sister', '5@sister'], wait: '@sister' });
    s += t.pat(X, 118, ww, 348, 'Pattern: 120 rows', { on: 2, now: ['5@ticks'], wait: '@blanket' }) + [1, 2, 3].map(function (n, i) { return t.prow(X, y[i], ww, n, { on: 2, wait: '@rows' }); }).join('') + t.dots(X + 150, 343, { on: 2, wait: '@rows' }) + t.prow(X, y[3], ww, 63, { on: 2, wait: '@rows' }) + t.prow(X, y[4], ww, 64, { on: 2, now: ['4@row', '6@row'], wait: '@rows' });
    s += [0, 1, 2, 3].map(function (i) { return t.ptick(X, y[i], ww, { on: 2, wait: L(2, '@tick', 0) + i * 220 }); }).join('') + t.ptick(X, y[4], ww, { on: 6, wait: '@again' });
    s += w.tag('Three weeks of work', 975, 530, { on: 3, off: 4, now: ['3@three'], wait: '@three' }) + w.tag('Nobody remembers the row', 975, 586, { on: 3, off: 4, now: ['3@nobody'], wait: '@nobody' }) + w.tag('Half of row 64', 880, 530, { on: 4, off: '6@out', now: ['4@middle', '6@half'], wait: '@middle' }) + w.tag('63 rows stay', 1080, 530, { on: 5, now: ['5@not'], wait: '@not' }) + w.tag('Only this row again', 975, 586, { on: 6, now: ['6@only'], wait: '@only' });
    return { s: s };
  };

  // step 5: the pairs
  S[5] = function () {
    return { s: d.table(96, 104, 1088, [132, 500], ['With the blanket', 'In the program'], [
      [['The pattern', 1, '@pattern'], ['The workflow: what comes next', 1, '@workflow']], [['One row', 2, '@row'], ['An activity: one call, or one payment', 2, '@activity']], [['The ticks', 3, '@ticks'], ['The history: the finished steps', 3, '@history']],
      [['Who has the needles', 4, '@person'], ['The worker: it does the steps', 4, '@worker']], [['A half row is in the room', 5, '@half'], ['Half a payment can be out already', 5, '@payment']]], { H: 88, HD: 58 }) };
  };

  // step 6: the server and the worker
  var N6 = [['a', 'Model: find it', 'violet', 178], ['b', 'Bill: $96.50', 'sand', 164], ['c', 'Model: pay it', 'violet', 172]], X6 = [-184, -4, 173];
  S[6] = function () {
    var s = '', P = { x: 400, y: 460, rx: -12, ry: -8 }, pos = function (i) { return v.on(P, { x: X6[i], y: 6, z: -26 }); }, WK = { x: 1010, y: 450, z: 30, rx: -12, ry: 10 };
    s += k.person('Nina', 250, 400, 2, { on: 0, off: 2, now: ['1@nina'] }) + w.block(440, 190, 480, 72, 'A list by hand', '#F1F3F7', '#8793AC', { on: 1, off: 2, now: ['1@list'], wait: '@list' }) + part(k.xmark(960, 226), KP({ on: 1, off: 2, wait: '@hand' })) + w.block(440, 300, 480, 72, 'Temporal: open source', '#E3EFE3', '#7FA487', { on: 1, off: 2, now: ['1@temporal'], wait: '@temporal' });
    s += w.term(96, 108, 532, 130, 'Terminal 1: the server', { on: 3, now: [], wait: '@both' }) + w.cmd(108, 182, 508, '$ temporal server start-dev', { on: 3, now: ['3@terminal'], wait: '@both' }) + w.cmd(108, 218, 508, 'Temporal UI: localhost:8233', { on: 3, now: [], wait: '@both+500' });
    s += w.term(652, 108, 532, 130, 'Terminal 2: the worker', { on: 3, now: [], wait: '@each' }) + w.cmd(664, 182, 508, '$ uv run python worker.py', { on: 3, now: ['3@terminal'], wait: '@each' }) + w.cmd(664, 218, 508, 'worker running', { on: 3, now: [], wait: '@each+500' });
    s += w.txt(140, 316, 'Temporal server: the history', { on: 2, wait: '@server' }, B) + w.txt(900, 316, 'Worker: her program', { on: 2, wait: '@worker' }, B);
    s += v.scene(v.shade('v6f', 620, 70, .14) + v.glass('v6w', 600, 176, '', { d: 80, r: 30, e: 9 }) + N6.map(function (n) { return v.solid('v6' + n[0], n[1], n[3], 100, n[2], { d: 42, fs: 24 }); }).join('') + v.solid('v6k', 'Worker', 210, 120, 'slate', { d: 50, fs: 28, r: 20, sub: 'does the steps' }), { on: 0 }, 'v6z', [2600, '50% 60%']);
    s += w.tag('A result after each step', 740, 588, { on: 4, now: ['4@result'], wait: '@sends' }) + w.tag('Still there', 400, 588, { on: 5, now: ['5@still'], wait: '@still' });
    function rest(n) { v.move('v6f', false, [[0, { x: 400, y: 566, z: -60, o: n > 1 ? 1 : 0 }]]); v.move('v6w', false, [[0, n > 1 ? P : Object.assign({}, P, { s: .001 })]]); N6.forEach(function (q, i) { v.move('v6' + q[0], false, [[0, n > 3 ? pos(i) : GONE]]); }); v.move('v6k', false, [[0, n > 1 && n < 5 ? WK : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { var a = L(2, '@server', 0), z = Object.assign({}, P, { s: .001 }); v.move('v6w', true, [[0, z], [a, z, v.OUT], [a + 520, P]]); v.move('v6k', true, v.slide(WK, L(2, '@worker', 0), 640, 200)); } }, 3: function () { rest(3); },
      4: function (mv) { rest(4); if (mv) N6.forEach(function (q, i) { var o = Object.assign({}, WK, { x: WK.x - 60, z: 80, s: .5, o: 0 }), a = 300 + i * 900; v.move('v6' + q[0], true, [[0, o], [a, o, v.IO], [a + 120, Object.assign({}, o, { o: 1 }), v.IO], [a + 880, pos(i)]]); }); },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@stops', 0); v.move('v6k', true, [[0, WK], [a, WK, v.IN], [a + 700, Object.assign({}, WK, { y: 860, rz: 18 })]]); v.glow('v6wr', true, L(5, '@still', 0), 1500); } } } };
  };

  // step 7: the code (shortened from w09/workflow.py and w09/activities.py)
  S[7] = function () {
    var s = '', X = 96, W = 700, y = function (i) { return 186 + i * 36; }, ea = C.k('await') + ' ' + C.f('execute_activity') + '(', T = [[C.k('while') + ' True:', '2@loop', 1, 0], ['    reply = ' + ea + 'call_llm, …)', '2@model', 2, '@model'], ['    ' + C.k('if') + ' needs_yes(reply):', '2@yes', 2, '@yes'], ['        ' + C.k('await') + ' ' + C.f('ask_human') + '(reply)', '2@yes', 2, '@yes'], ['    result = ' + ea + 'run_tool, …)', '2@tool', 2, '@tool'], ['    messages.append(result)', '2@again', 2, '@again']];
    s += w.ide(X, 110, W, 306, 'workflow.py', { on: 1, now: ['2@workflow'], wait: 0 }, 'Python') + T.map(function (q, i) { return w.src(X + 12, y(i), W - 24, i + 1, q[0], { on: q[2], now: i === 1 || i === 4 ? [q[1], '3@execute'] : [q[1]], wait: q[3] }); }).join('');
    s += w.ide(820, 110, 364, 306, 'activities.py', { on: 1, now: ['4@activity'], wait: '@two' }, 'Python') + [[C.k('def') + ' ' + C.f('call_llm') + '():', '4@one'], ['  ' + C.c('# ask the model'), '4@one'], ['', 0], [C.k('def') + ' ' + C.f('run_tool') + '():', '4@one'], ['  ' + C.c('# find a bill, pay'), '4@one']].map(function (q, i) { return q[0] ? w.src(832, y(i), 340, i + 1, q[0], { on: i === 0 || i === 3 ? 2 : 4, now: q[1] ? [q[1]] : [], wait: i === 0 ? '@model' : i === 3 ? '@tool' : L(4, '@one', 0) + i * 120 }) : ''; }).join('');
    s += d.duo(X, 452, 532, 'Workflow', 'Holds the order', { on: 5, now: ['5@workflow'], wait: '@workflow' }, d.GIT[1], { c: 'k' }, { on: 5, wait: '@order' }) + d.duo(652, 452, 532, 'Activities', 'Do the work, and the server saves it', { on: 5, now: ['5@activities'], wait: '@activities' }, d.LOC[1], { c: 'k' }, { on: 5, wait: '@work' });
    s += w.note(X, 604, 'Shortened from the code of the lesson', { on: 2, wait: 0 });
    return { s: s };
  };

  // step 8: the page of Temporal in the browser: the run is open, and its history
  S[8] = function () {
    var s = '', X = 96, W = 1088, H = [['7', 'call_llm', 'find the bill', '@model'], ['13', 'run_tool', 'BILL-1001, City Power, $84.20', '@bill'], ['19', 'call_llm', 'pay this bill', '@model'], ['23', 'TimerStarted', 'the wait for a yes', '@bill+500']];
    s += w.term(X, 108, W, 130, 'Terminal of Nina', { on: 1, now: [], wait: 0 }) + w.cmd(X + 12, 180, W - 24, 'approval needed: billpay_schedule_payment', { on: 1, now: ['1@waits'], wait: '@waits' }) + w.cmd(X + 12, 214, W - 24, '$ kill -9 (the worker)', { on: 2, now: ['2@stops'], wait: '@stops' });
    s += w.win(X, 252, W, 350, 'localhost:8233', 'web', { on: 3, now: ['3@page'], wait: '@page' }) + w.txt(X + 28, 344, 'billpay-agent', { on: 3, wait: '@page' }, B) + part('<rect x="' + (X + 220) + '" y="320" width="118" height="34" rx="17" fill="#DCE8FC"/>' + text(X + 279, 345, 'Running', { a: 'middle', s: bold + ';fill:#3767B8' }), KP({ on: 3, now: ['3@open'], wait: '@open' })) + w.txt(X + W - 28, 344, 'Workers: 0', { on: 3, wait: '@still' }, { a: 'end', s: bold + ';fill:' + BAD });
    s += w.txt(X + 28, 394, 'Event', { on: 4, wait: '@history' }, { c: 'k' }) + w.txt(X + 130, 394, 'Step', { on: 4, wait: '@history' }, { c: 'k' }) + w.txt(X + 380, 394, 'Saved result', { on: 4, wait: '@history' }, { c: 'k' });
    s += H.map(function (r, i) { var y = 436 + i * 42; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 20) + '" width="' + (W - 24) + '" height="40" rx="8"/>' + text(X + 28, y + 8, r[0]) + text(X + 130, y + 8, r[1], B) + text(X + 380, y + 8, r[2]), KP({ on: 4, now: ['4' + r[3].replace('+500', '')], wait: i < 2 ? r[3] : L(4, '@bill', 0) + 200 + i * 160 })); }).join('');
    s += w.tag('A worker is missing', 1040, 570, { on: 5, now: ['5@missing'], wait: '@missing' }) + w.note(X, 636, 'Another bill, from a real run of the lab, shortened', { on: 4, wait: '@history' });
    return { s: s };
  };

  // step 9: replay. The new worker goes along the tray of the server
  S[9] = function () {
    var s = '', P = { x: 640, y: 262, rx: -12, ry: -4 }, N = N6.concat([['e', 'Wait for the yes', 'sky', 200]]), X = [-306, -118, 66, 268], pos = function (i) { return v.on(P, { x: X[i], y: 6, z: -26 }); }, over = function (i) { return v.on(P, { x: X[i], y: 118, z: 20 }); }, TXT = ['saved', 'saved', 'saved'];
    s += w.txt(210, 134, 'The history on the server', { on: 0 }, B) + v.scene(v.shade('y9f', 860, 80, .14) + v.glass('y9w', 860, 150, '', { d: 80, r: 30, e: 9 }) + N.map(function (n, i) { return v.solid('y9' + n[0], n[1], n[3], 92, n[2], { d: 42, fs: 24 }); }).join('') + v.solid('y9k', 'New worker', 170, 52, 'slate', { d: 26, fs: 24, r: 16 }), { on: 0 }, 'y9z', [2600, '50% 38%']);
    s += w.tag('Takes the saved result', 300, 420, { on: 2, now: ['2@saved'], wait: '@saved' }) + w.tag('Replay', 560, 420, { on: 3, now: ['3@replay'], wait: '@replay' });
    s += part('<rect class="sheet" x="96" y="446" width="1088" height="140" rx="14"/>' + text(124, 488, '30 tries', B), KP({ on: 4, wait: '@thirty' })) + part([].concat.apply([], [Array.apply(null, Array(30)).map(function (_, i) { return '<rect x="' + (260 + i * 30) + '" y="468" width="24" height="24" rx="6" fill="' + (i < 28 ? '#7FA487' : '#DDE4F0') + '"/>'; })]).join(''), KP({ on: 4, wait: '@thirty' }));
    s += w.txt(1156, 540, '2: only a question', { on: 4, wait: '@question' }, { a: 'end', c: 'k' }) + w.txt(260, 540, '28: the model was asked 0 times again', { on: 5, wait: '@not' }, w.G) + w.tag('Else: maybe another answer', 640, 620, { on: 6, now: ['6@another'], wait: '@another' });
    function rest(n) { v.move('y9f', false, [[0, { x: 640, y: 354, z: -60 }]]); v.move('y9w', false, [[0, P]]); N.forEach(function (q, i) { v.move('y9' + q[0], false, [[0, pos(i)]]); }); v.move('y9k', false, [[0, n < 1 ? GONE : n === 1 ? over(0) : over(3)]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('y9k', true, v.slide(over(0), L(1, '@new', 0), 700, -240)); },
      2: function (mv) { rest(2); if (!mv) return; var a = 300, st = 900, K = [[0, over(0)]]; [0, 1, 2, 3].forEach(function (i) { if (i) K.push([a + i * st - 380, over(i - 1), v.IO], [a + i * st, over(i)]); if (i < 3) hop('y9' + N[i][0], pos(i), a + i * st + 40); }); v.move('y9k', true, K); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };

  // step 10: the code changed while the run waited
  S[10] = function () {
    var s = '', Y = [226, 312], A = [['History', [['call_llm', 'violet'], ['run_tool', 'sand'], ['call_llm', 'violet']]], ['New code', [['run_tool', 'clay'], ['call_llm', 'violet'], ['run_tool', 'sand'], ['call_llm', 'violet']]]], html = '', pos = function (j, i) { return { x: 350 + i * 200, y: Y[j] - 6, rx: -12, ry: -6 }; };
    A.forEach(function (r, j) { r[1].forEach(function (q, i) { html += v.solid('x' + j + i + 'z', q[0], 184, 60, q[1], { d: 34, fs: 24 }); }); }); html += v.solid('xoldz', 'run_tool', 184, 60, 'sand', { d: 34, fs: 24 });
    s += w.ltag('The same way each time', 96, 126, { on: 1, now: ['1@same'], wait: '@same' }) + w.txt(96, Y[0] + 2, 'History', { on: 0 }, B) + w.txt(96, Y[1] + 2, 'Code', { on: 0 }, B) + v.scene(html, { on: 0 }, 'x10c', [2600, '45% 38%']);
    s += w.tag('A new first step', 350, 374, { on: 2, off: 4, now: ['2@added'], wait: '@added' }) + part('<rect x="244" y="168" width="212" height="184" rx="18" fill="none" stroke="' + BAD + '" stroke-width="2.8" stroke-dasharray="9 7"/>', KP({ on: 3, off: '4@old', wait: '@compared' }));
    s += w.term(96, 408, 1088, 92, 'Log of the worker', { on: 3, now: [], wait: '@stopped' }) + part('<text class="mono" x="120" y="478" style="font-size:20px;fill:#FF8E7A">[TMPRL1100] Nondeterminism error</text>', { on: 3, cls: 'code dark', wait: '@error' });
    s += w.ok(112, 540, { on: 4, wait: '@paid' }) + w.txt(138, 548, 'Nothing was paid', { on: 4, wait: '@paid' }) + w.ok(420, 540, { on: 4, wait: '@went' }) + w.txt(446, 548, 'With the old code, the run goes on', { on: 4, wait: '@went' }) + w.tag('New code: new runs', 1040, 540, { on: 5, now: ['5@new'], wait: '@new' });
    s += w.ltag('Clock and random numbers: take both from Temporal', 96, 604, { on: 6, now: ['6@clock'], wait: '@clock' });
    function rest(n) { A[0][1].forEach(function (q, i) { v.move('x0' + i + 'z', false, [[0, pos(0, i)]]); }); var ch = n > 1 && n < 4; A[1][1].forEach(function (q, i) { v.move('x1' + i + 'z', false, [[0, ch ? pos(1, i) : i ? pos(1, i - 1) : GONE]]); }); v.move('xoldz', false, [[0, GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { var a = L(2, '@added', 0); [1, 2, 3].forEach(function (i) { v.move('x1' + i + 'z', true, [[0, pos(1, i - 1)], [a, pos(1, i - 1), v.IO], [a + 560, pos(1, i)]]); }); v.move('x10z', true, v.drop(pos(1, 0), a + 420, 620, -120)); } }, 3: function () { rest(3); },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@old', 0); v.move('x10z', true, [[0, pos(1, 0)], [a, pos(1, 0), v.IN], [a + 420, Object.assign({}, pos(1, 0), { x: 40, o: 0 })]]); [1, 2, 3].forEach(function (i) { v.move('x1' + i + 'z', true, [[0, pos(1, i)], [a + 300, pos(1, i), v.IO], [a + 860, pos(1, i - 1)]]); }); } }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
