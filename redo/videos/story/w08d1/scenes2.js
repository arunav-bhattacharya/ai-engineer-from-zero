/* Steps 10 to 17: the coding assistant, two bills, a lost result, the words of an error, a guessed ID, when to use a tool, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.g, KP = t.KP, B = t.B, part = k.part, draw = k.draw, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, when = k.when;
  var msg = function (x, y, L, o, f) { return part(k.msg(x, y, L, f).s, KP(o)); };

  // step 11: the same trip in a coding assistant
  S[11] = function () {
    var s = '', X = 96, W = 520, y = function (i) { return 184 + i * 38; }, NX = 1066, G0 = 640, G1 = 956, ar = function (yy, back, lb, o, lb2) { return t.ar(back ? 'M' + (G1 - 8) + ',' + yy + ' H' + (G0 + 12) : 'M' + (G0 + 8) + ',' + yy + ' H' + (G1 - 12), [back ? G0 : G1, yy], o, back ? NAVY : GREEN, back ? { a: 180 } : {}) + t.mid((G0 + G1) / 2, yy - 12, lb, Object.assign({}, o, { now: [] })); };
    var w = k.work, IX = X + 14, IW = W - 28;
    s += w.claude(X, 106, W, 354, { on: 0, now: ['1@claude', '4@claude', '6@claude'] }, { cwd: '~/bill-app' }) + w.ask(IX, 246, IW, { on: 0, off: '2@why' }) + w.you(IX, 242, IW, 'why does this test fail?', { on: 2, wait: '@why' });
    s += w.did(IX, 288, IW, 'Bash', 'uv run pytest', { on: 4, now: ['4@command'], wait: '@runs' }, 1) + w.out(IX, 322, IW, 'FAILED test_tool_calls.py', { on: 4, now: ['5@output'], wait: '@command' }, 1) + w.out(IX, 356, IW, '1 failed, 3 passed', { on: 4, wait: '@command+300' });
    s += w.did(IX, 398, IW, 'Read', 'w08/bills.py', { on: 6, now: ['6@file'], wait: '@reads' }) + w.out(IX, 432, IW, 'return TOOLS[name](**args), False', { on: 6, wait: '@text' });
    s += t.net(NX, 270, .95, 'm10', { on: 1, now: ['3@model', '5@model'], wait: 0 }, 'Model');
    s += ar(180, 1, '1. Run the tests', { on: 3, now: ['3@request'], wait: '@request' }) + ar(250, 0, '2. The output', { on: 5, now: ['5@output'], wait: '@output' }) + ar(320, 1, '3. Read a file', { on: 5, now: ['5@file'], wait: '@asks' }) + ar(390, 0, '4. The text', { on: 6, now: ['6@text'], wait: '@sends' });
    s += t.duo(96, 500, 532, 'In Claude Code', 'The model asks, Claude Code runs it', { on: 7, now: ['7@model'], wait: '@model' }, NAVY, {}) + t.duo(652, 500, 532, 'In the bill app', 'The model asks, your code runs it', { on: 7, now: ['7@bill'], wait: '@same' }, '#7FA487', {});
    s += part(label(1054, 430, 'It cannot see the laptop'), { on: 3, off: 5, now: ['3@cannot'], wait: '@cannot' });
    return { s: s, dy: 6, go: { 3: function (mv) { k.pulse('m10', mv, [when(3, '@writes')]); }, 5: function (mv) { k.pulse('m10', mv, [when(5, '@model#2')]); } } };
  };

  // steps 11 and 12: two requests and their two results
  var RQ = [['call_u2qtca2p', 'BILL-1001', '$84.20'], ['call_9vmsvsej', 'BILL-1002', '$41.75']], Y2 = [270, 420];
  function sheet(x, y, w, a, b, id, o, c, f, n2) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="124" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="112" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v92" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 44, a, B) + text(x + w - 24, y + 44, b, Object.assign({ a: 'end' }, f)), KP(o)) + part('<rect class="hl" x="' + (x + 14) + '" y="' + (y + 60) + '" width="' + (w - 28) + '" height="40" rx="7"/>' + text(x + 24, y + 88, id, { c: 'k' }), KP(n2)); }
  S[12] = function () {
    var s = '', W = 450, RX = 734;
    s += part(k.msg(0, 108, ['What do I owe on BILL-1001 and BILL-1002?'], { right: 1184 }).s, KP({ on: 1, wait: 0 })) + t.txt(96, 138, 'One question', { on: 0 }, B);
    s += t.txt(96, 236, 'The model writes', { on: 2, wait: '@model' }, B) + t.txt(RX, 236, 'Your code sends back', { on: 3, wait: '@code' }, B);
    RQ.forEach(function (r, i) {
      s += sheet(96, Y2[i], W, 'get_bill', r[1], r[0], { on: 2, now: ['2@requests'], wait: k.when(2, '@two', 0) + i * 400 }, NAVY, {}, { on: 2, now: ['2@number', '4@request'], wait: '@own' });
      s += sheet(RX, Y2[i], W, 'Result', r[2], r[0], { on: 3, now: ['3@results'], wait: k.when(3, '@two', 0) + i * 400 }, '#7FA487', t.G, { on: 3, now: ['4@number'], wait: '@results' });
      s += t.ar('M' + (96 + W + 12) + ',' + (Y2[i] + 56) + ' H' + (RX - 26), [RX - 14, Y2[i] + 56], { on: 3, now: ['4@belongs'], wait: k.when(3, '@two', 0) + 300 + i * 400 }, GREEN) + t.mid((96 + W + RX) / 2, Y2[i] + 42, 'same number', { on: 4, wait: k.when(4, '@same#1'.replace('same#1', 'belongs'), 0) + i * 300 });
    });
    s += part(label(640, 592, '2 requests, 2 results'), { on: 5, now: ['5@one'], wait: '@each' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', W = 330, RX = 500, y = [150, 260];
    RQ.forEach(function (r, i) {
      s += t.duo(96, y[i], W, 'get_bill', r[1], { on: 0, now: [] }) + part('<rect x="' + RX + '" y="' + y[i] + '" width="230" height="94" rx="10" fill="none" stroke="#C07F6E" stroke-width="2" stroke-dasharray="8 7"/>' + text(RX + 115, y[i] + 55, 'No result', { a: 'middle', s: t.BAD.s }), KP({ on: 1, wait: k.when(1, '@result', 0) + i * 200 })) + t.ar('M436,' + (y[i] + 47) + ' H476', [488, y[i] + 47], { on: 1, wait: '@result' }, k.BAD, { dash: 1 });
    });
    s += t.txt(96, 132, 'Two requests', { on: 0 }, B);
    s += t.duo(826, 150, 358, 'The database is too slow', 'No row comes in time', { on: 2, now: ['2@database'], wait: '@database' }, '#C07F6E') + t.duo(826, 260, 358, 'A bug in your code', 'It forgets one request', { on: 2, now: ['2@bug'], wait: '@code' }, '#C07F6E');
    s += t.win(96, 386, 540, 230, 'No results, 20 times', 'qwen', { on: 3, now: ['3@test', '4@model'], wait: '@test' }) + t.runs(120, 468, 'xxxxxxxxoooooooooooo', 10, { x: [4, '@eight'], o: [4, '@amounts'] }) + t.txt(120, 594, '8 invent the amounts', { on: 4, now: [], wait: '@invents' }, t.BAD);
    s += t.note(612, 594, 'Real runs', { on: 3, wait: '@twenty' }, 'end');
    s += t.duo(668, 392, 516, 'One answer', 'You owe $45 and $120', { on: 5, now: ['5@answer'], wait: '@answer' }, '#C07F6E', t.BAD, { on: 5, wait: '@forty' }) + t.no(1150, 438, { on: 5, wait: '@looks' }) + t.duo(668, 516, 516, 'The real amounts', '$84.20 and $41.75', { on: 6, now: ['6@real'], wait: '@real' }, '#7FA487', t.G, { on: 6, wait: '@eighty' });
    return { s: s, dy: 6 };
  };

  // step 14: three versions of the words, and a bar for each count
  S[14] = function () {
    var s = '', X = 96, W = 1088, Y = 196, HD = 56, H = 118, C = [122, 566, 852], bar = function (v, b, w) { return function (yy) { return part('<rect class="bar" x="' + C[2] + '" y="' + (yy - 16) + '" width="' + Math.max(4, v * 10) + '" height="32" rx="6"/><rect x="' + C[2] + '" y="' + (yy - 16) + '" width="200" height="32" rx="6" fill="none" stroke="#B9C1D0" stroke-width="1.4"/>', KP({ on: b, wait: w })) + part(text(C[2] + 214, yy + 8.4, v + ' of 20', B), KP({ on: b, now: [], wait: w })); }; };
    s += t.duo(96, 108 - 14, 520, 'The request is wrong', 'Your code does not run the tool', { on: 0, now: ['1@request'] }, '#C07F6E', 0, { on: 1, wait: '@code' }) + t.duo(664, 108 - 14, 520, 'Your code still sends a result', 'Its words are important', { on: 2, now: ['2@result'], wait: '@still' }, '#7FA487', 0, { on: 2, wait: '@words' });
    s += t.grid(X, Y + 20, W, HD, H, C, [['The result says', { on: 3, wait: '@compares' }], ['Rule for the model', { on: 3, wait: '@three' }], ['It invents an amount', { on: 3, wait: '@twenty' }]], [[0, 0, bar(6, 4, '@six')], [0, 0, bar(4, 5, '@four')], [0, 0, bar(0, 6, '@say')]], { on: 3, wait: 0 });
    var two = function (i, a, b, o, o2) { var y = Y + 20 + HD + 2 + i * H; return part('<rect class="hl" x="' + (C[0] - 12) + '" y="' + (y + 16) + '" width="420" height="86" rx="9"/>' + text(C[0], y + (b ? 50 : 67), a), KP(o)) + (b ? t.txt(C[0], y + 84, b, o2) : ''); };
    s += two(0, 'Wrong arguments', '', { on: 4, now: ['4@wrong'], wait: '@says' }) + two(1, 'The tool did not run.', 'Call get_bill again with bill_id.', { on: 5, now: ['5@call'], wait: '@says' }, { on: 5, wait: '@call' }) + two(2, 'The tool did not run.', 'Call get_bill again with bill_id.', { on: 6, now: ['6@words'], wait: '@same' }, { on: 6, wait: '@words' });
    [0, 1].forEach(function (i) { s += t.txt(C[1], Y + 20 + HD + i * H + 67, 'None', { on: 4 + i, wait: '@says' }, t.GREY); });
    s += part('<rect class="hl" x="' + (C[1] - 12) + '" y="' + (Y + 20 + HD + 2 * H + 18) + '" width="270" height="86" rx="9"/>' + text(C[1], Y + 20 + HD + 2 * H + 52, 'If you have no') + text(C[1], Y + 20 + HD + 2 * H + 86, 'result, say so.'), KP({ on: 6, now: ['6@rule', '7@rule'], wait: '@rule' }));
    s += t.ok(C[2] + 314, Y + 20 + HD + 2.5 * H, { on: 7, wait: '@nothing' });
    return { s: s, dy: 6 };
  };

  // step 15: a guessed ID, and the second tool
  S[15] = function () {
    var s = '', X = 96, W = 532, RX = 652;
    s += part(k.msg(0, 104, ['How much is my water bill?'], { right: 628 }).s, KP({ on: 0, now: ['1@customer'] })) + t.txt(96, 134, 'No ID', { on: 1, wait: '@no' }, t.BAD);
    s += t.win(X, 176, W, 300, 'Only get_bill, 20 times', 'qwen', { on: 2, now: ['2@model'], wait: 0 }) + t.runs(X + 24, 262, '?????????xxxxxxxxvvv', 10, { '?': [2, '@nine'], x: [3, '@eleven'], v: [3, '@three'] });
    s += t.txt(X + 24, 374, '9 ask for the ID', { on: 2, wait: '@asks' }, B) + t.txt(X + 24, 410, '8 guess the wrong bill', { on: 3, wait: '@guesses' }, t.BAD) + t.txt(X + 24, 446, '3 guess the water bill', { on: 3, wait: '@three' }, t.G);
    s += t.duo(X, 508, W, 'A wrong guess passes the checks', 'A real ID, and a bill of this customer', { on: 4, now: [4], wait: '@guess' }, '#C07F6E', 0, { on: 4, wait: '@real' });
    s += t.paper(RX, 104, W, 158, 'New tool: list_bills', '#7FA487', { on: 5, now: ['5@tool', '6@list'], wait: '@tool' }) + t.txt(RX + 28, 206, 'BILL-1001', { on: 5, wait: '@id' }) + t.txt(RX + 210, 206, 'City Power', { on: 5, wait: '@company' }) + t.txt(RX + 28, 242, 'BILL-1002', { on: 5, wait: '@id+200' }) + t.txt(RX + 210, 242, 'Metro Water', { on: 5, now: [], wait: '@company+200' }, B);
    s += t.num(RX + 20, 304, 1, { on: 6, wait: '@list' }) + t.txt(RX + 48, 312, 'list_bills', { on: 6, wait: '@list' }, B) + t.ar('M' + (RX + 170) + ',304 H' + (RX + 224), [RX + 236, 304], { on: 6, wait: '@then' }) + t.num(RX + 266, 304, 2, { on: 6, wait: '@then' }) + t.txt(RX + 294, 312, 'get_bill 1002', { on: 6, wait: '@then' }, B);
    s += t.win(RX, 346, W, 256, 'Both tools, 20 times', 'qwen', { on: 7, now: ['7@runs'], wait: 0 }) + t.runs(RX + 24, 432, 'vvvvvvvvvvvvvvvvv---', 10, { v: [7, '@seventeen'], '-': [7, '@three'] }) + t.txt(RX + 24, 544, '17 right, 3 with no answer', { on: 7, wait: '@answers' }, t.G) + t.txt(RX + 24, 580, '0 guess a bill', { on: 7, wait: '@guesses' }, B);
    return { s: s, dy: 6 };
  };

  // step 16
  S[16] = function () {
    return { s: t.ask3([
      ['Is the text enough for the model?', 'To translate, to make it short', 'Yes', 'Use no tool', 'The model does it alone', 2, 3, 3 && k.when(2, '@text', 0), '@yes', '@itself', 0, 4],
      ['Does your code know the fact?', 'The app shows one open bill', 'Yes', 'Your code reads it first', 'It goes into the prompt', 4, 5, '@fact', '@yes', '@prompt', 0, 6],
      ['Must the model choose?', 'What to look up, or an action', 'Yes', 'Use a tool', 'The model asks, your code checks', 6, 7, '@look', '@tool', '@tool+400', 1]
    ], 0, '@three') + t.duo(146, 510, 1038, 'The price of a tool', 'One more call to the model, and more text in each call: 354 tokens, not 27', { on: 7, now: ['7@price'], wait: '@price' }, '#C07F6E', {}, { on: 7, wait: '@more' }), dy: 6 };
  };

  // step 17
  S[17] = function () {
    return { s: t.dos([
      ['Check each request in your code', 'The model can fill in a wrong ID', 2, '@check', '@wrong'],
      ['Send one result for each request', 'Or the model can invent it', 3, '@one', '@invent'],
      ['Say what to do next', 'The model can repair its request', 4, '@say', '@repair'],
      ['Give the rule: no result? Say so', 'Then it does not invent one', 5, '@tell', '@no']], [
      ['Ask the model who the customer is', 'Only the login can prove it', 6, '@ask', '@login'],
      ['Let a tool pay with no yes', 'Money is hard to get back', 7, '@let', '@money'],
      ['Offer a tool that nobody needs', 'Its text goes with each call', 8, '@offer', '@description'],
      ['Trust one good run', 'The next one can be different', 9, '@trust', '@next']]), dy: 4 };
  };

  // step 18: the full trip, and the three things for the own project
  S[18] = function () {
    var s = '', Y = 236, TY = 442, V = [124, 480, 836];
    s += t.duo(96, 128, 250, 'Customer', 'Asks a question', { on: 1, now: [], wait: 0 });
    s += t.block(520, Y - 70, 240, 140, 'Your code', t.SKY[0], t.SKY[1], { on: 0, now: ['2@app', '3@code'] }, 'code') + t.net(196, 322, .7, 'm17', { on: 1, now: ['3@model', '4@model'], wait: 200 }, 'Model') + t.win(924, Y - 70, 260, 140, 'Database', 'data', { on: 1, now: [], wait: 400 }) + t.row(924, Y + 36, 260, 'BILL-1001', '', { on: 1, wait: 400 });
    s += t.ar('M358,200 C420,200 440,204 496,204', [508, 204], { on: 1, now: [], wait: '@trip' });
    s += t.ar('M508,236 C420,236 370,288 292,293', [280, 293], { on: 2, now: ['2@sends'], wait: '@sends' }, NAVY, { a: 176 }) + t.num(456, 242, 1, { on: 2, wait: '@sends' });
    s += t.ar('M280,322 C370,322 430,262 496,260', [508, 260], { on: 3, now: ['3@request'], wait: '@writes' }, NAVY, { a: -2 }) + t.num(396, 296, 2, { on: 3, wait: '@writes' });
    s += t.ar('M772,216 H900', [912, 216], { on: 3, now: ['3@runs'], wait: '@runs' }, GREEN) + t.num(842, 192, 3, { on: 3, wait: '@checks' }) + t.ar('M912,256 H784', [772, 256], { on: 3, now: [], wait: '@function' }, GREEN, { a: 180 });
    s += t.ar('M560,318 C540,372 400,376 292,352', [281, 349], { on: 4, now: ['4@result'], wait: '@result' }, GREEN, { a: 194 }) + t.num(470, 362, 4, { on: 4, wait: '@number' });
    s += t.ar('M508,176 C450,176 430,150 370,150', [358, 150], { on: 4, now: ['4@answer'], wait: '@answer' }, GREEN, { a: 180 }) + t.num(434, 160, 5, { on: 4, wait: '@answer' }) + t.mid(434, 130, 'Answer', { on: 4, wait: '@answer' }, B);
    s += part(k.paper(96, TY, 1088, 190, '', NAVY) + text(V[0], TY + 44, 'Your turn: find one fact that the model cannot know', B), KP({ on: 5, now: [], wait: '@open' })) + part('<path class="rule" d="M124,' + (TY + 62) + ' H1156"/>', KP({ on: 6, wait: 0 }));
    [['1. A function', 'get_bill', '@function'], ['2. A description', 'Name, job, input', '@description'], ['3. A check of the user', 'From the login', '@check']].forEach(function (r, i) { s += part('<rect class="hl" x="' + (V[i] - 12) + '" y="' + (TY + 76) + '" width="330" height="92" rx="9"/>' + text(V[i], TY + 110, r[0], B), KP({ on: 6, now: ['6' + r[2]], wait: r[2] })) + t.txt(V[i], TY + 148, r[1], { on: 6, wait: r[2] + '+300' }, t.GREY); });
    return { s: s, dy: 4, go: { 3: function (mv) { k.pulse('m17', mv, [when(3, '@writes')]); }, 4: function (mv) { k.pulse('m17', mv, [when(4, '@model')]); } } };
  };
})();
