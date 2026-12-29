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
    s += w.issue(X, 110, W, 132, 'A customer paid two times', 204, { on: 1, now: ['1@issue'], wait: '@issue' }, { by: 'the support team', repo: 'billbird / assistant' }) + w.who('Nina', 170, 364, 1.24, { on: 0, now: ['1@nina', '2@she', '3@she'] });
    s += pays(R, 110, W, 'payments', [['1    Hill Wool', 2, ['2@two'], '@two'], ['2    Hill Wool', 2, ['2@two'], '@two+260', 1]], { on: 2, wait: '@table' });
    s += w.term(X, 436, 1088, 166, 'Log of the assistant', { on: 3, now: [], wait: 0 }) + [['14:02:10  run 1  yes, send the payment', '3@middle', '@first'], ['14:02:10  deploy: stop the old program', '4@deploy', '@deploy'], ['14:02:41  run 2  step 1: ask the model', '5@second', '@deploy+500']].map(function (q, i) { return w.cmd(X + 12, 508 + i * 36, 1064, q[0], { on: 3, now: [q[1]], wait: q[2] }); }).join('');
    s += w.tag('Like a crash', 640, 316, { on: 4, now: ['4@crash'], wait: '@crash' }) + w.tag('Nobody saved the finished steps', 760, 368, { on: 5, now: ['5@nobody'], wait: '@nobody' }) + w.note(1184, 636, 'Example', { on: 3, wait: '@log' }, 'end');
    return { s: s };
  };

  // step 3: the loop of the agent, and the list in its memory
  S[3] = function () {
    var s = '', P = { x: 470, y: 440, rx: -12, ry: -8 }, N = [['a', 'Model: find it', 'violet', 176], ['b', 'Bill: $96.50', 'sand', 164], ['c', 'Yes', 'sky', 84], ['d', 'Payment', 'blue', 132]], X = [-196, -22, 106, 218], pos = function (i) { return v.on(P, { x: X[i], y: 6, z: -26 }); }, T = [['Ask the model', '@model'], ['Look for the bill', '@bill'], ['Wait for a yes', '@yes'], ['Pay', '@pays']], x = 96;
    s += w.block(560, 388, 220, 64, 'The program', '#F1F3F7', '#8793AC', { on: 1, off: 3, now: ['1@program', '1@runs'], wait: '@program' }) + w.ar('M960,420 H806', [794, 420], { on: 1, off: 3, wait: '@picks' }, NAVY, { a: 180 }) + w.txt(880, 398, 'next tool', { on: 1, off: 3, wait: '@tool' }, { a: 'middle' });
    s += k.llm(1070, 430, .86, 'n3', { on: 0, now: ['1@model', '3@model'] });
    T.forEach(function (q, i) { var W = k.tw2(q[0], 24, 650) + 56; s += (i ? w.ar('M' + (x - 42) + ',170 H' + (x - 20), [x - 8, 170], { on: 2, wait: q[1] }, NAVY) : '') + w.block(x, 138, W, 64, q[0], k.RUN[[0, 1, 3, 4][i]][3], k.RUN[[0, 1, 3, 4][i]][2], { on: 2, now: ['2' + q[1]], wait: q[1] }); x += W + 56; });
    s += w.txt(150, 316, 'messages = [ … ]   a variable', { on: 3, wait: '@list' }, B) + v.scene(v.glass('m3w', 640, 176, '', { d: 80, r: 30, e: 9 }) + N.map(function (n) { return v.solid('m3' + n[0], n[1], n[3], 100, n[2], { d: 42, fs: 24 }); }).join(''), { on: 3, wait: 0 }, 'm3z', [2600, '40% 60%']);
    s += w.ar('M806,440 H944', [956, 440], { on: 3, off: '4@goes', wait: '@reads' }, NAVY) + w.tag('Gone, together with the program', 470, 570, { on: 4, now: ['4@goes'], wait: '@goes' }) + w.tag('Who starts the run again, and where?', 940, 570, { on: 5, now: ['5@who'], wait: '@who' }) + w.tag('A file can keep the list', 470, 440, { on: 5, now: ['5@file'], wait: '@save' });
    function rest(n) { v.move('m3w', false, [[0, n > 3 ? Object.assign({}, P, { s: .001 }) : P]]); N.forEach(function (q, i) { v.move('m3' + q[0], false, [[0, n === 3 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) N.forEach(function (q, i) { v.move('m3' + q[0], true, v.drop(pos(i), L(3, '@puts', 0) + i * 420, 600, 120)); }); },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@goes', 0); v.move('m3w', true, [[0, P], [a, P, v.IN], [a + 260, Object.assign({}, P, { s: .001 })]]); N.forEach(function (q, i) { var p = pos(i), c = a + 80 + i * 100; v.move('m3' + q[0], true, [[0, p], [c, p, v.IN], [c + 700, Object.assign({}, p, { y: 860})]]); }); } }, 5: function () { rest(5); } } };
  };

  // step 4: Rosa, her pattern, and her sister
  S[4] = function () {
    var s = '', X = 770, ww = 410, y = [210, 256, 302, 384, 430];
    s += t.room(R, { on: 0 }) + t.basket({ on: 0 }) + t.knits(ROSA, { on: 0, off: '4@sister', now: ['1@rosa', '2@rosa', '4@hurts'] }) + t.knits(t.SIS, { on: 4, now: ['4@sister', '5@the', '6@she'], wait: '@sister' });
    // the hand of Rosa hurts: three short lines at her hand
    s += part(ln('M' + (seat[0] - 40) + ',' + (seat[1] - 62) + ' l-13,-7 M' + (seat[0] - 34) + ',' + (seat[1] - 70) + ' l-6,-14 M' + (seat[0] - 43) + ',' + (seat[1] - 52) + ' h-15', BAD, 3.4), KP({ on: 4, off: '4@sister', wait: '@hand' }));
    s += part(label(0, 606, 'Rosa', null, { left: 330 }), { on: 1, off: '4@sister', now: ['1@rosa'], wait: '@rosa' }) + w.ltag('Her hand hurts', 424, 606, { on: 4, off: '4@sister', now: ['4@hurts'], wait: '@hand' }) + part(label(0, 606, 'Her sister', null, { left: 330 }), { on: 4, now: ['4@sister', '5@sister'], wait: '@sister' });
    s += t.pat(X, 118, ww, 348, 'Pattern: 120 rows', { on: 2, now: ['5@ticks'], wait: '@blanket' }) + [1, 2, 3].map(function (n, i) { return t.prow(X, y[i], ww, n, { on: 2, wait: '@rows' }); }).join('') + t.dots(X + 150, 343, { on: 2, wait: '@rows' }) + t.prow(X, y[3], ww, 63, { on: 2, wait: '@rows' }) + t.prow(X, y[4], ww, 64, { on: 2, now: ['4@row', '6@row'], wait: '@rows' });
    s += [0, 1, 2, 3].map(function (i) { return t.ptick(X, y[i], ww, { on: 2, wait: L(2, '@tick', 0) + i * 220 }); }).join('') + t.ptick(X, y[4], ww, { on: 6, wait: '@again' });
    s += w.tag('Three weeks of work', 975, 530, { on: 3, off: 4, now: ['3@three'], wait: '@three' }) + w.tag('Nobody remembers the row', 975, 586, { on: 3, off: 4, now: ['3@nobody'], wait: '@nobody' }) + w.tag('Half of row 64', 880, 530, { on: 4, off: '6@out', now: ['4@middle', '6@half'], wait: '@middle' }) + w.tag('63 rows stay', 1080, 530, { on: 5, now: ['5@not'], wait: '@not' }) + w.tag('Only this row again', 975, 586, { on: 6, now: ['6@only'], wait: '@only' });
    return { s: s };
  };

  // step 11: the pairs
  S[11] = function () {
    return { s: d.table(96, 104, 1088, [132, 500], ['With the blanket', 'In the program'], [
      [['The pattern', 1, '@pattern'], ['The workflow: what comes next', 1, '@workflow']], [['One row', 2, '@row'], ['An activity: one call, or one payment', 2, '@activity']], [['The ticks', 3, '@ticks'], ['The history: the finished steps', 3, '@history']],
      [['Who has the needles', 4, '@person'], ['The worker: it does the steps', 4, '@worker']], [['A half row is in the room', 5, '@half'], ['Half a payment can be out already', 5, '@payment']]], { H: 88, HD: 58 }) };
  };



  // step 12: the page of Temporal in the browser: the run is open, and its history
  S[12] = function () {
    var s = '', X = 96, W = 1088, H = [['7', 'call_llm', 'find the bill', '@model'], ['13', 'run_tool', 'BILL-1001, Hill Wool, $96.50', '@bill'], ['19', 'call_llm', 'pay this bill', '@model'], ['23', 'TimerStarted', 'the wait for a yes', '@bill+500']]; k.dir = 'bill-agent';
    s += w.term(X, 104, W, 130, 'Terminal of Nina', { on: 1, now: [], wait: 0 }) + w.typ('ty12a', X + 12, 176, W - 24, '$ uv run python start.py --ui "Pay my wool bill in full on its due date"', { on: 1, now: ['1@starts'], wait: 0 }, 60, 42) + w.cmd(X + 12, 212, W - 24, "approval needed: billpay_schedule_payment {'amount_usd': 96.5, 'bill_id': 'BILL-1001', …", { on: 1, now: ['1@waits'], wait: '@waits' }) + w.term(X, 240, W, 94, 'Another terminal', { on: 2, now: [], wait: 0 }) + w.typ('ty12b', X + 12, 312, W - 24, '$ pkill -9 -f worker.py', { on: 2, now: ['2@stops'], wait: 0 }, 200, 46);
    s += w.win(X, 342, W, 268, 'localhost:8233', 'web', { on: 3, now: ['3@page'], wait: '@page' }) + w.txt(X + 28, 420, 'billpay-agent-20859034', { on: 3, wait: '@page' }, B) + part('<rect x="' + (X + 330) + '" y="396" width="118" height="34" rx="17" fill="#DCE8FC"/>' + text(X + 389, 421, 'Running', { a: 'middle', s: bold + ';fill:#3767B8' }), KP({ on: 3, now: ['3@open'], wait: '@open' })) + w.txt(X + W - 28, 420, 'Workers: 0', { on: 3, wait: '@still' }, { a: 'end', s: bold + ';fill:' + BAD });
    s += w.txt(X + 28, 460, 'Event', { on: 4, wait: '@history' }, { c: 'k' }) + w.txt(X + 130, 460, 'Step', { on: 4, wait: '@history' }, { c: 'k' }) + w.txt(X + 380, 460, 'Saved result', { on: 4, wait: '@history' }, { c: 'k' });
    s += H.map(function (r, i) { var y = 490 + i * 32; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 16) + '" width="' + (W - 24) + '" height="32" rx="8"/>' + text(X + 28, y + 8, r[0]) + text(X + 130, y + 8, r[1], B) + text(X + 380, y + 8, r[2]), KP({ on: 4, now: ['4' + r[3].replace('+500', '')], wait: i < 2 ? r[3] : L(4, '@bill', 0) + 200 + i * 160 })); }).join('');
    s += w.tag('A worker is missing', 1040, 454, { on: 5, now: ['5@missing'], wait: '@missing' }) + w.note(X, 640, 'A real run of the lab, shortened', { on: 1, wait: '@waits' });
    return k.typed({ s: s }, 5);
  };


})();
