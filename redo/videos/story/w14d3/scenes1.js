/* Steps 2 to 8: what is hard, the bank, the design, the router, the crash, the history */
(function () {
  var k = KIT, S = k.S, t = k.w, w4 = k.work, v = k.studio, o = t.o, L = t.L, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, bold = 'font-weight:650', ZOE = k.CAST.Zoe, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';
  var R = { x: 366, y: 380, f: 1.2, U: 134, V: 78 }, CLK = { top: '#EEF1F6', topD: '#CBD3E0', hair: '#5B4032', cut: 'short', wears: 'shirt', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };
  // step 2: a chat with one call, a run with many calls, and the three dangers
  S[2] = function () {
    var s = '', T = { rx: -10, ry: -8 }, i, html = v.solid('n2q', 'Question', 170, 76, 'sky', { d: 56, fs: 28, r: 14 }) + v.solid('n2c', 'Call', 120, 76, 'violet', { d: 56, fs: 28, r: 14 }) + v.solid('n2r', 'Reply', 150, 76, 'mint', { d: 56, fs: 28, r: 14 }) + v.glass('n2g', 880, 104, '', { d: 66, r: 22, e: 7 }), at = function (x, y) { return Object.assign({ x: x, y: y }, T); }, G = at(730, 352), th = [['n2q', [[2, at(390, 200), 'drop', L(2, '@question')]]], ['n2c', [[2, at(590, 200), 'drop', L(2, '@calls')]]], ['n2r', [[2, at(780, 200), 'drop', L(2, '@ready')]]], ['n2g', [[3, G, 'slide', L(3, '@agent') - 200, 600]]]];
    for (i = 0; i < 40; i++) { html += v.solid('n2s' + i, '', 17, 52, i % 3 === 2 ? 'sand' : 'violet', { d: 32, r: 6 }); th.push(['n2s' + i, [[i < 6 ? 3 : 4, v.on(G, { x: -409 + i * 21, y: 0, z: -12 }), 'drop', i < 6 ? L(3, '@loop') + i * 120 : L(4, '@forty') + (i - 6) * 34, 460]]]); }      // forty calls, as the voice says
    s += w4.txt(96, 196, 'A chat', { on: 2, wait: '@chatbot' }, B) + w4.txt(96, 230, 'Seconds', { on: 2, wait: '@seconds' }, { c: 'k' }) + w4.txt(96, 348, 'A run', { on: 3, wait: '@agent' }, B) + w4.txt(96, 382, 'Up to an hour', { on: 4, wait: '@hour' }, { c: 'k' }) + v.scene(html, { on: 0 }, 'n2z', k.cam3) + w4.who('Zoe', 1110, 220, 1.1, { on: 0, now: ['1@zoe'] }, {});
    s += k.duo(96, 170, 640, 'The interviewer asks', 'Design a platform for AI agents', { on: 1, off: 2, now: ['1@question'], wait: '@gets' }, NAVY, 0, { on: 1, off: 2, wait: '@question' });
    s += [['The machine can stop', 'Who knows what is done?', '@stop'], ['A secret key can leak', 'What can the agent reach?', '@leak'], ['The bill can grow', 'Who ends the run?', '@grow']].map(function (q, i) { return k.duo(96 + i * 372, 456, 344, q[0], q[1], { on: 5, now: ['5' + q[2], '6@answer'], wait: q[2] }, RED, 0, { on: 5, wait: q[2] }); }).join('') + part(label(0, 598, 'An answer for each of the three', null, { left: 96 }), { on: 6, now: ['6@answer'], wait: '@answer' });
    return { s: s, go: k.d3(6, th) };
  };
  S[3] = function () {
    var s = '', X = 720, ZP = [-6, -42], zp = t.at(R, ZP[0], ZP[1]), H = [zp[0] + 27, zp[1] - 62], CT = t.at(R, 23, 14, 42), dr = [CT[0] - H[0], CT[1] - H[1]];
    s += t.room('CityOffice', R, o(0)) + t.thing('HotelCounter', R, 4, 10, o(0, 0, ['3@clerk', '5@clerk']), { who: CLK, book: 'open', bell: 0 }, 0, 54);
    // Zoe gives the form to the clerk, the lights go out, she is away, and comes back the next day with the same form
    var zoe = function (op, pose) { return t.who(R, ZP[0], ZP[1], ZOE, op, { pose: pose }); }, sm = function (id, op) { return part('<g id="' + id + '"><g class="obj" transform="translate(' + H[0] + ' ' + H[1] + ') scale(1.55)"><path d="M-10,-8 H10 V8 H-10 Z" fill="#fff" stroke="#7F8CA6" stroke-width=".9" stroke-linejoin="round"/><path d="M-7,-4 H-1 M3,-4 H7" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/><path d="M-7,0 H7 M-7,3.800 H3" stroke="#9FB0CC" stroke-width="1.2" stroke-linecap="round"/></g></g>', KP(op)); };
    s += zoe(o(0, 0, ['1@zoe'], '2@paper'), 'stand') + zoe(o(2, '@paper', ['2@paper', '3@takes'], '3@lights'), 'type') + zoe(o(3, '@lights', [], '4@know'), 'stand') + zoe(o(4, '@back', ['4@back']), 'type');
    s += sm('f3', o(2, '@paper', [], '4@know')) + sm('f3b', o(4, '@back', []));
    s += t.tag('Zoe', 250, 602, o(0, 0, ['1@zoe'])) + t.tag('The clerk with the book', 440, 602, o(0, 0, ['3@clerk', '5@clerk']));
    s += t.form(X, 112, 226, '318', o(2, '@form', ['2@form', '2@number', '4@form'])) + t.tag('Its own number', X + 360, 150, o(2, '@number', ['2@number'])) + t.tag('The lights go out', X + 354, 216, o(3, '@lights', ['3@lights'])) + t.tag('Paid or not?', X + 125, 306, o(4, 0, ['4@money'], '4@comes')) + t.tag('The next day: the same form', X + 168, 306, o(4, '@comes', ['4@same']));
    s += t.paper(X, 350, 464, 250, 'The book of the clerk', TEAL, o(0, 0, ['5@book'])) + [['No. 316', 'gas'], ['No. 317', 'phone'], ['No. 318', 'rent']].map(function (q, i) { return k.part('<rect class="hl" x="' + (X + 12) + '" y="' + (418 + i * 54) + '" width="440" height="46" rx="8"/>' + k.text(X + 26, 449 + i * 54, q[0], B) + k.text(X + 170, 449 + i * 54, q[1]), t.KP(i < 2 ? o(0) : o(4, '@comes', ['5@finds']))) + t.txt(X + 420, 449 + i * 54, 'paid', i < 2 ? o(0) : o(4, '@comes'), { a: 'end' }) ; }).join('');
    s += k.part('<rect x="80" y="100" width="580" height="456" rx="24" fill="#26324F" opacity=".5"/>', { on: 3, wait: '@lights', off: '4@comes', cls: 'keep' });
    return { s: s, go: { 3: function (mv) { var a = L(3, '@takes'); k.fly('f3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 800, dr, 1]]); } } };
  };
  // step 4: the same form is paid one time, a new form two times; what makes a second try safe
  S[4] = function () {
    var s = '', X = [96, 654], W = 530, row = function (x, y, a, b, op, bad) { return part(k.hi(x + 12, y - 8, W - 24) + text(x + 26, y, a, { s: 'font-weight:650' }) + text(x + W - 26, y, b, { a: 'end', s: bad ? 'font-weight:650;fill:#8E4636' : '' }), KP(op)); };
    s += t.form(X[0] + 26, 112, 226, '318', o(0, 0, ['1@number'])) + t.txt(X[0] + 282, 160, 'The same form', o(0), B) + w4.win(X[0], 270, W, 178, 'The book', 'doc', { on: 0, now: ['1@answer'] }) + row(X[0], 362, 'No. 318, rent', 'paid', { on: 0 }) + row(X[0], 416, 'No. 318 again', 'known: no money', { on: 1, now: ['1@same'], wait: '@answer' });
    s += t.form(X[1] + 26, 112, 226, '319', o(2, '@form', ['2@form'])) + t.txt(X[1] + 282, 160, 'A new form', o(2, '@form'), B) + w4.win(X[1], 270, W, 178, 'The book', 'doc', { on: 2, wait: '@number' }) + row(X[1], 362, 'No. 318, rent', 'paid', { on: 2, wait: '@number' }) + row(X[1], 416, 'No. 319, rent', 'paid again', { on: 2, now: ['2@two'], wait: '@pays' }, 1);
    s += k.duo(X[0], 484, W, 'The old number', 'Later: the key', { on: 4, now: ['4@number', '5@both'], wait: '@old' }, NAVY, 0, { on: 5, wait: '@both' }) + k.duo(X[1], 484, W, 'Somebody keeps a book', 'Later: the history and the payments service', { on: 4, now: ['4@book', '5@both'], wait: '@somebody' }, GREEN, 0, { on: 5, wait: '@both' }) + part(label(0, 612, 'When is a second try safe?', null, { left: X[0] }), { on: 3, now: ['3@safe'], wait: '@safe' });
    return { s: s };
  };
  // step 5: the design grows, box after box
  S[5] = function () {
    var s = '', G = { x: 640, y: 284, rx: -11, ry: -9 }, m = k.map14('m5', G, { ask: [1, '@request'], rout: [2, '@router'], flow: [2, '@fixed'], agent: [2, '@agent'], work: [3, '@worker'], hist: [4, '@history'], gate: [5, '@gateway'], pay: [5, '@payments'] });
    s += v.scene(m.html, { on: 0 }, 'm5z', k.cam3);
    s += [['Router', 'A flow or an agent', 2, '@router', '@agent', NAVY], ['Worker', 'Does the steps', 3, '@worker', '@steps', NAVY], ['History', 'Saves each result', 4, '@history', '@saves', GREEN], ['Gateway', 'Holds the secrets', 5, '@gateway', '@keys', PLUM]].map(function (q, i) { return k.duo(96 + i * 278, 500, 254, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    s += part(label(0, 126, 'Each box needs a reason', null, { left: 96 }), { on: 6, now: ['6@reason'], wait: '@reason' });
    return { s: s, go: k.d3(6, m.th) };
  };
  // step 6: two requests on two paths, and what an agent costs
  S[6] = function () {
    var s = '', T = { rx: -10, ry: -8 }, i, html = '', th = [], R = [['A chat', 1, 5, 0, 'sky', 436], ['One agent', 4, 4, '@four', 'violet', 500], ['A group', 15, 5, '@fifteen', 'clay', 564]];
    ['Bill', 'Day', 'Pay'].forEach(function (q, j) { html += v.solid('f6a' + j, q, 120, 66, 'mint', { d: 50, fs: 27, r: 14 }); th.push(['f6a' + j, [[2, Object.assign({ x: 700 + j * 146, y: 172 }, T), 'drop', L(2, '@steps') + j * 200]]]); });
    ['?', '?', '?'].forEach(function (q, j) { html += v.solid('f6b' + j, q, 120, 66, 'violet', { d: 50, fs: 34, r: 14 }); th.push(['f6b' + j, [[3, Object.assign({ x: 700 + j * 146, y: 296 }, T), 'drop', L(3, '@nobody') + j * 200]]]); });
    R.forEach(function (q, r) { for (i = 0; i < q[1]; i++) { html += v.solid('f6c' + r + i, '', 42, 42, r === 2 ? 'sand' : q[4], { d: 30, r: 9 }); th.push(['f6c' + r + i, [[r ? q[2] : 4, Object.assign({ x: 330 + i * 52, y: q[5] }, T), 'drop', (r ? L(q[2], q[3]) : L(4, '@agent')) + i * 60, 460]]]); } s += w4.txt(96, q[5] + 9, q[0], { on: r ? q[2] : 4, wait: r ? q[3] : '@agent' }, B); });
    s += [['Pay my bill on the last day', 'A fixed flow in code', 140, 2, '@pay', '@code', '#DCE8FA'], ['Why is my bill so high?', 'An agent', 264, 3, '@find', '@agent', '#E9E2F2']].map(function (q) { return w4.block(96, q[2], 440, 62, q[0], q[6], '#7FA6E8', { on: q[3], now: [q[3] + q[4]], wait: q[4] }) + part(label(0, q[2] + 88, q[1], null, { left: 96 }), { on: q[3], now: [q[3] + q[5]], wait: q[5] }); }).join('');
    [['f6r', 'Router', 190, 'sky', 330, 330, '@router'], ['f6x', 'Fixed flow', 230, 'mint', 760, 250, '@cheapest'], ['f6y', 'Agent', 230, 'violet', 760, 410, '@agent']].forEach(function (q, i) { html += v.solid(q[0], q[1], q[2], 104, q[3], { d: 84, fs: 34, r: 16 }); th.push([q[0], [[1, Object.assign({ x: q[4], y: q[5] }, T), 'drop', L(1, q[6])], i === 2 ? [1, 0, 'cut', L(1, '@not')] : [2, 0, 'cut', 0]]]); });
    s += v.scene(html, { on: 0 }, 'f6z', k.cam3) + w4.note(96, 624, 'Tokens, compared with a chat. Source: Anthropic, 2025', { on: 4, wait: '@reported' }) + part(label(0, 624, 'Only for broad research', null, { right: 1184 }), { on: 5, now: ['5@research'], wait: '@research' });
    return { s: s, go: k.d3(5, th) };
  };
  // step 7: the real test: two terminals and the table
  S[7] = function () {
    var s = '', X = [96, 654], W = 530;
    s += w4.term(X[0], 108, W, 214, 'Worker 1', { on: 3, now: ['3@worker'], wait: 200 }) + [['find the bill: done', '@finds'], ['pay: attempt 1, rows 1', '@pays'], ['killed (exit -9)', '@kill']].map(function (q, i) { return w4.cmd(X[0] + 12, 192 + i * 46, W - 24, q[0], { on: 3, now: i === 2 ? ['3@kill'] : [], wait: q[1] }); }).join('') + w4.no(X[0] + W - 40, 284, { on: 3, wait: '@kill' });
    s += w4.term(X[1], 108, W, 214, 'Worker 2', { on: 4, now: ['4@worker'], wait: 0 }) + w4.cmd(X[1] + 12, 192, W - 24, 'started', { on: 4, wait: '@start' }) + w4.cmd(X[1] + 12, 238, W - 24, 'pay: attempt 2, rows 1', { on: 4, now: ['4@run'], wait: '@goes' }) + w4.cmd(X[1] + 12, 284, W - 24, 'run completed', { on: 5, now: ['5@ends'], wait: '@ends' });
    s += w4.win(X[0], 364, 1088, 146, 'The table of the payments', 'data', { on: 5, now: ['5@table'], wait: '@table' }) + w4.txt(X[0] + 26, 458, 'BILL-1001', { on: 5, wait: '@one' }, B) + w4.txt(X[0] + 300, 458, '$84.50', { on: 5, wait: '@one' }) + w4.txt(1158, 458, '1 row', { on: 5, wait: '@one' }, { a: 'end', s: bold }) + w4.txt(X[0] + 26, 494, 'No second payment', { on: 5, wait: '@two' }, { c: 'k' });
    s += part(label(0, 506, 'Temporal keeps the history of each run', null, { left: 300 }), { on: 2, off: 3, now: ['2@temporal'], wait: '@temporal' }) + part(label(0, 556, 'What did worker 2 know?', null, { left: 96 }), { on: 6, now: ['6@know'], wait: '@what' }) + w4.note(1184, 564, 'A real test with Temporal on our computer', { on: 1, wait: '@real' }, 'end') + v.scene(v.solid('t7w', 'Worker 1', 260, 130, 'blue', { d: 96, fs: 38, r: 18 }) + v.solid('t7h', 'History of the run', 520, 84, 'mint', { d: 110, fs: 36, r: 16 }), { on: 1, off: 3, wait: 0 }, 't7z', k.cam3);
    var T7 = { rx: -10, ry: -8 };
    return { s: s, go: k.d3(6, [['t7w', [[1, Object.assign({ x: 640, y: 236 }, T7), 'drop', L(1, '@crash')]]], ['t7h', [[2, Object.assign({ x: 640, y: 410 }, T7), 'slide', L(2, '@temporal'), 700]]]]) };
  };
  // step 8: the real history, and what the new worker does with each step
  S[8] = function () {
    var s = '', X = 96, W = 620, T = { rx: -10, ry: -10 }, at = function (y) { return Object.assign({ x: 868, y: y }, T); }, html = v.solid('h8a', 'Find the bill', 240, 92, 'slate', { d: 80, fs: 32, r: 16 }) + v.solid('h8b', 'Pay', 240, 92, 'blue', { d: 80, fs: 34, r: 16 }) + v.solid('h8h', 'History', 270, 56, 'mint', { d: 90, fs: 30, r: 14 }), th = [['h8a', [[2, at(196), 'drop', L(2, '@step') - 100]]], ['h8b', [[3, at(328), 'drop', L(3, '@step') - 100]]], ['h8h', [[4, Object.assign(at(456), { x: 884 }), 'slide', L(4, '@durable'), 700]]]];
    s += w4.term(X, 108, W, 330, 'temporal workflow show', { on: 1, now: ['1@history'], wait: '@read' }) + [['ActivityTaskScheduled   find_bill', 1, L(1, '@history'), []], ['ActivityTaskStarted', 1, L(1, '@history') + 150, []], ['ActivityTaskCompleted', 1, L(1, '@history') + 300, ['2@result']], ['ActivityTaskScheduled   pay', 1, L(1, '@history') + 450, []], ['(no result)', 3, '@no', ['3@no']], ['ActivityTaskStarted     attempt 2', 3, '@second', ['3@second', '5@two']]].map(function (q, i) { return w4.cmd(X + 12, 190 + i * 44, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += v.scene(html, { on: 0 }, 'h8z', k.cam3) + part(label(0, 196, 'Not again', null, { right: 1184 }), { on: 2, now: ['2@again'], wait: '@not' }) + part(label(0, 328, 'One more time', null, { right: 1184 }), { on: 3, now: ['3@time'], wait: '@second' });
    s += k.duo(X, 512, 530, 'Durable execution', 'The run does not live in one machine', { on: 4, now: ['4@durable'], wait: '@durable' }, GREEN, 0, { on: 4, wait: '@memory' }) + k.duo(654, 512, 530, 'But the payment ran two times', 'The history alone is not enough', { on: 5, now: ['5@payment', '6@alone'], wait: '@payment' }, RED, 0, { on: 6, wait: '@alone' }) + w4.note(X, 630, 'The real history, shortened', { on: 1, wait: '@history' });
    return { s: s, go: k.d3(6, th) };
  };
})();
