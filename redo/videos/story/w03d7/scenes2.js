/* Steps 11 to 19: old pairs go out, the wrong date, the half reply, the line that drops, the retry, the stop, the trace file, the end. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, SAM = k.CAST.Sam, tok = k.tok;

  // step 11: two together
  S[11] = function () {
    var s = '', X = 96, w = 116, g = 128, C = function (x, y, n, i, op, f) { return t.chip(x, y, w, (i ? 'answer ' : 'question ') + n, i ? 'a' : 'q', op, Object.assign({ mid: 1, h: 48, s: 'font-size:21px' }, f)); }, i;
    s += t.txt(X, 160, 'The app drops two together', o(0), B);
    s += C(X, 184, 1, 0, o(0, 0, ['1@old', '2@question'], '2@together')) + C(X + g, 184, 1, 1, o(0, 0, ['1@old', '2@answer'], '2@together')) + C(X, 184, 1, 0, o(2, '@together', ['2@question']), { dash: 1 }) + C(X + g, 184, 1, 1, o(2, '@together', ['2@answer']), { dash: 1 });
    for (i = 2; i < 5; i++) s += C(X + (i - 1) * 2 * g, 184, i, 0, o(0)) + C(X + ((i - 1) * 2 + 1) * g, 184, i, 1, o(0));
    s += t.sheet(X - 10, 312, 1100, 268, o(0)) + t.txt(X, 344, 'Only the question goes', o(3, 0, [], 5), B) + C(X, 368, 1, 0, o(3, 0, [], 5), { dash: 1 }) + C(X + g, 368, 1, 1, o(3, '@answer', ['3@answer'], 5)) + C(X + 2 * g, 368, 2, 0, o(3, 0, [], 5)) + C(X + 3 * g, 368, 2, 1, o(3, 0, [], 5)) + t.no(X + 4 * g + 16, 392, o(4, '@expects', [], 5)) + t.ltag('A provider expects a question first', X + 4 * g + 44, 392, o(4, '@provider', ['4@provider'], 5));
    s += t.txt(X + 14, 358, 'Our test: 4 messages at most', o(5, 0), B);
    for (i = 1; i < 6; i++) s += t.txt(X + 14 + (i - 1) * 214, 408, 'Turn ' + i, o(i < 2 ? 5 : 7, i < 2 ? 0 : L(7, '@more') + i * 120), {});
    s += t.msg(X + 14, 430, ['My bill is due', 'on the 20th.'], o(6, '@bill', ['6@twentieth']), { fill: '#DCE5F4' });
    for (i = 2; i < 5; i++) s += t.chip(X + 14 + (i - 1) * 214, 430, 190, 'a question', 'q', o(7, L(7, '@more') + i * 120), { h: 76, mid: 1 });
    s += t.msg(X + 14 + 4 * 214, 430, ['When is my', 'bill due?'], o(7, '@five', ['7@five', '7@date']), { fill: '#DCE5F4' }) + t.note(X + 14, 556, 'Real test on our computer, shortened', o(6, '@bill'));
    return { s: s };
  };

  // step 12: the wrong date
  S[12] = function () {
    var s = '', X = 96, Y = 640, W = 544;
    s += t.win(X, 116, 500, 220, 'Terminal, turn 5', 'code', o(0)) + t.mono(X + 24, 208, tok.d('you&gt;') + ' When is my bill due?', o(0)) + t.mono(X + 24, 254, tok.d('bot&gt;'), o(0)) + t.mono(X + 93, 254, '?', o(0, 0, [], 3)) + t.mono(X + 93, 254, 'Your bill is due on the', o(3, '@answered')) + t.mono(X + 93, 292, '5th of every month.', o(3, '@fifth'));
    s += t.ltag('Wrong: the user said the 20th', X, 382, o(3, '@fifth', ['3@fifth', '3@month'])) + t.ltag('No sign of a doubt', X, 436, o(4, '@say', ['4@say', '4@know'])) + t.note(X, 636, 'Real test on our computer: a limit of 4 messages', o(0));
    s += t.paper(Y, 116, W, 352, 'The request of turn 5', NAVY, o(0, 0, ['4@request']));
    s += t.chip(Y + 24, 194, W - 48, 'Turn 1: due on the 20th', 'off', o(0, 0, ['4@date'], '5@app'), { dash: 1 }) + t.ltag('gone', Y + W - 104, 215, o(4, '@longer', ['4@longer'], '5@app')) + ['Turn 3: a question', 'Turn 3: the answer', 'Turn 4: a question', 'Turn 4: the answer'].map(function (q, i) { return t.chip(Y + 24 + (i % 2) * 252, 252 + (i >> 1) * 56, 240, q, i % 2 ? 'a' : 'q', o(0)); }).join('') + t.chip(Y + 24, 376, W - 48, 'When is my bill due?', 'q', o(0));
    s += t.chip(Y + 24, 194, W - 48, 'Summary: the bill is due on the 20th', 'sum', o(5, L(5, '@app') + 700, ['5@summary', '5@facts']));
    s += t.ltag('A short summary', Y, 520, o(5, '@summary', ['5@summary'])) + t.ltag('Or always the facts', Y + 232, 520, o(5, '@facts', ['5@facts']));
    s += t.ltag('Low cost', Y, 584, o(6, '@low', ['6@low'])) + t.ltag('But it forgets', Y + 232, 584, o(6, '@forgets', ['6@forgets']));
    return { s: s };
  };

  // step 13: the question of the start, and its answer
  S[13] = function () {
    var s = '', X = 96, W = 560, Y = 700, V = 484;
    s += t.win(X, 112, W, 232, 'Your chat app', 'code', o(0)) + t.mono(X + 24, 200, tok.d('you&gt;') + ' How does a card payment', o(0)) + t.mono(X + 24 + 69, 232, 'clear?', o(0)) + k.part('<rect class="hl" x="' + (X + 12) + '" y="250" width="' + (W - 24) + '" height="40" rx="8"/>' + k.mono(X + 24, 277, tok.d('bot&gt;') + ' First, the bank'), t.KP(o(0, 0, ['1@question', '2@half']))) + t.mono(X + 24, 318, '[the reply was cut; ask again]', o(4, '@tells'));
    s += t.paper(Y, 112, V, 232, 'History', '#5E9698', o(0, 0, [])) + t.chip(Y + 24, 188, 206, 'Turn 1', 'q', o(0), { mid: 1 }) + t.chip(Y + 246, 188, 206, 'its answer', 'a', o(0), { mid: 1 });
    s += t.chip(Y + 24, 240, V - 48, 'How does a card payment clear?', 'q', o(0, 0, ['4@question'], '4@drops')) + t.chip(Y + 24, 240, V - 48, 'the question goes out', 'off', o(4, '@drops', ['4@drops']), { dash: 1 }) + t.chip(Y + 24, 290, V - 48, 'the half reply is not saved', 'off', o(3, '@not', ['3@save']), { dash: 1 });
    s += t.sheet(X, 380, 1088, 236, o(0)) + t.txt(X + 24, 420, 'The next turn, if the half reply stays', o(0), B) + t.chip(X + 24, 444, 470, 'How does a card payment clear?', 'q', o(5, L(5, '@keep'))) + t.chip(X + 24, 498, 470, 'First, the bank', 'bad', o(5, '@half', ['5@half', '6@reads'])) + t.chip(X + 24, 552, 470, 'And who sends the money?', 'q', o(6, '@next'));
    s += t.ar('M604,522 H676', [688, 522], o(6, '@model')) + t.net(784, 500, .72, 'm13', o(0, 0, ['6@model']), 'Model') + t.tag('"A full answer"', 1040, 480, o(6, '@full', ['6@full'])) + t.txt(1040, 540, 'But it is half of one', o(6, L(6, '@answer') + 300), { a: 'middle' }) + t.note(1160, 636, 'Example chat', o(0), 'end');
    return { s: s };
  };

  // step 14: the line drops at the hospital
  S[14] = function () {
    var s = '', H = Object.assign({}, t.H, { x: 340, y: 360, f: 1.42 }), N = Object.assign({}, t.N, { x: 1016, y: 268, f: .92 });
    s += t.room('WardOffice', H, o(0)) + t.thing('PhoneDesk', H, -12, 14, o(0, 0, ['2@man', '6@man']), { who: t.MAN, off: 1 }, 0, 50) + t.who(H, 64, -24, SAM, o(0, 0, ['5@sam']), { flip: 1 }) + t.tag('Man at the desk', 210, 580, o(0, 0, ['2@man', '6@man'])) + t.tag('Sam', 366, 580, o(0, 0, ['5@sam']));
    s += t.room('Study', N, o(0)) + t.who(N, 8, -8, t.I2, o(0, 0, [], 4), { pose: 'phone', flip: 1 }) + t.who(N, 8, -8, t.I1, o(4, '@next', ['4@interpreter']), { pose: 'phone', flip: 1 }) + t.tag('Interpreter', N.x, 392, o(0, 0, [], '4@next')) + t.tag('The next interpreter', N.x, 392, o(4, '@next', ['4@interpreter']));
    s += t.ar('M456,148 C560,104 720,104 822,146', [834, 152], o(0, 0, [], '1@drops'), NAVY, { a: 26 }) + t.ar('M456,148 C520,120 560,112 610,110', null, o(1, '@drops'), RED) + t.ar('M678,111 C730,114 780,130 826,150', null, o(1, '@drops'), RED) + t.cut(644, 110, o(1, '@drops'));
    s += t.txt(620, 468, 'What the man heard', o(2, 0), B) + t.chip(620, 486, 176, 'Do not eat', 'bad', o(2, '@not', ['2@eat', '4@half'], 6), { mid: 1, h: 50 }) + t.chip(620, 486, 176, 'Do not eat', 'off', o(6, 0), { mid: 1, h: 50 }) + t.chip(808, 486, 290, 'before the blood test', 'off', o(3, '@end', ['3@before']), { mid: 1, h: 50, dash: 1 }) + t.tag('Lost', 1144, 511, o(3, '@before', ['3@before']));
    s += t.tag('Read as the full advice', 760, 580, o(4, '@full', ['4@full'], 6)) + t.tag('No food for days', 1020, 580, o(5, '@nothing', ['5@nothing'], 6)) + t.tag('Writes nothing', 720, 580, o(6, '@writes', ['6@writes'])) + t.tag('Asks again', 912, 580, o(6, '@again', ['6@again']));
    return { s: s };
  };

  // step 15: two moments
  S[15] = function () {
    var s = '', col = function (X, a, b) {
      var W = 520, z = t.paper(X, 112, W, 480, a ? 'After some text' : 'Before the first text', a ? RED : GREEN, o(0, 0, a ? ['4@text'] : ['2@first'])), y = 214;
      z += k.part('<path d="M' + (X + 40) + ',' + y + ' H' + (X + W - 40) + '" stroke="#C3CAD8" stroke-width="6" stroke-linecap="round"/><circle cx="' + (X + 40) + '" cy="' + y + '" r="9" fill="#8DA3C4"/>', t.KP(o(0))) + t.txt(X + 26, y + 42, 'start', o(0));
      if (a) z += k.part('<path d="M' + (X + 200) + ',' + y + ' H' + (X + 320) + '" stroke="#8FB296" stroke-width="12" stroke-linecap="round"/>', t.KP(o(0))) + t.txt(X + 190, y + 42, 'text comes', o(0));
      return z + t.cut(X + (a ? 340 : 130), y, a ? o(4, '@text') : o(2, '@breaks'));
    }, X = 96, Y = 664;
    s += col(X, 0) + col(Y, 1) + t.tag('The moment decides', 640, 624, o(1, '@decides', ['1@moment', '1@decides']));
    s += t.txt(X + 26, 318, 'The screen of Sam', o(0), B) + t.sheet(X + 26, 334, 468, 134, o(0)) + t.mono(X + 46, 374, 'bot&gt;', o(0)) + t.ltag('Nothing to see', X + 200, 366, o(3, '@nothing', ['3@nothing'], '3@safe')) + t.mono(X + 115, 374, 'First, the bank ...', o(3, '@safe'));
    s += t.ltag('One more time', X + 26, 516, o(2, '@time', ['2@time'])) + t.ltag('A retry is safe', X + 230, 516, o(3, '@safe', ['3@safe'])) + t.ok(X + 440, 516, o(3, '@safe'));
    s += t.txt(Y + 26, 318, 'The screen of Sam', o(0), B) + t.sheet(Y + 26, 334, 468, 134, o(0)) + t.mono(Y + 46, 374, 'bot&gt; First, the bank', o(4, '@text')) + k.part('<rect class="hl hbad" x="' + (Y + 36) + '" y="404" width="448" height="46" rx="8"/>' + k.mono(Y + 46, 434, 'A payment has three ...'), t.KP(o(4, '@prints', ['4@second', '5@app'])));
    s += t.ltag('Two answers', Y + 26, 516, o(4, '@different', ['4@different'])) + t.ltag('No retry', Y + 230, 516, o(5, '@not', ['5@retry'])) + t.no(Y + 376, 516, o(5, '@not')) + t.note(X, 632, 'Example replies', o(0));
    return { s: s };
  };

  // step 16: Sam stops the reply
  S[16] = function () {
    var s = '', X = 270, W = 560;
    s += t.person(SAM, 160, 440, 1.4, o(0, 0, ['2@sam']), { pose: 'phone' }, 'Sam') + t.win(X, 116, W, 220, 'Your chat app', 'code', o(0)) + t.mono(X + 24, 208, tok.d('you&gt;') + ' How does a card payment', o(0)) + t.mono(X + 93, 240, 'clear?', o(0)) + t.mono(X + 24, 286, tok.d('bot&gt;') + ' First, the bank', o(0)) + t.mono(X + 24 + 13.8 * 21, 286, '[stopped]', o(2, '@stops'));
    s += t.chip(110, 560, 100, 'Ctrl', 'w', o(2, '@stops', ['2@stops']), { mid: 1, h: 48 }) + t.chip(222, 560, 60, 'C', 'w', o(2, '@stops', ['2@stops']), { mid: 1, h: 48 });
    s += t.paper(X + 60, 372, W, 240, 'History', '#5E9698', o(0)) + t.chip(X + 84, 448, W - 48, 'How does a card payment clear?', 'q', o(0)) + t.chip(X + 84, 502, W - 48, 'First, the bank', 'a', o(2, '@keeps', ['2@text', '4@half'])) + t.chip(X + 84 + 220, 508, 210, '[stopped by user]', 'sum', o(2, '@mark', ['2@mark', '3@cut']), { h: 30, mid: 1, s: 'font-size:21px' });
    s += t.net(1050, 300, 1, 'm16', o(0, 0, ['3@model']), 'Model') + t.ar('M898,492 H920 V340 H930', [942, 340], o(3, '@model')) + t.tag('Knows that it was cut', 1050, 480, o(3, '@cut', ['3@cut'])) + t.tag('Half, and marked', 1050, 540, o(4, '@full', ['4@full']));
    return { s: s };
  };

  // step 17: the trace file
  S[17] = function () {
    var s = '', X = 400, W = 784, F = [['question', 'Can I pay with a debit card?', '@question'], ['reply', 'Yes, you can pay with a debit card.', '@reply'], ['tokens', '31 in, 10 out', '@tokens'], ['cost', '0 dollars', '@cost']];
    s += t.person(SAM, 200, 470, 1.6, o(0, 0, ['1@sam']), { pose: 'phone' }, 'Sam') + t.msg(96, 190, ['One answer', 'was strange.'], o(1, '@one', ['1@strange']), { fill: '#DCE5F4' }) + t.tag('Which turn?', 200, 580, o(2, '@find', ['2@find']));
    s += t.paper(X, 116, W, 190, 'turns.jsonl, the trace file', '#84749B', o(0, 0, ['3@trace'])) + t.mono(X + 24, 214, '{"user": "...", "reply": "...", "in": ...}', o(0, 0, ['4@line'])) + '';
    s += k.part('<rect class="hl" x="' + (X + 12) + '" y="230" width="' + (W - 24) + '" height="46" rx="8"/>' + k.mono(X + 24, 260, '{"user": "Can I pay with a debit card?" ...}'), t.KP(o(3, '@write', ['4@line', '4@record'])));
    s += t.paper(X, 350, W, 270, 'One record', NAVY, o(0, 0, ['4@record'])) + t.ar('M792,284 V326', [792, 338], o(4, '@record'), NAVY, { a: 90 }) + F.map(function (q, i) { return t.row(X, 450 + i * 46, W, q[0], q[1], o(5, q[2], ['5' + q[2]])); }).join('');
    s += t.tag('2 turns, 2 lines', X + W - 110, 146, o(6, '@two', ['6@two'])) + t.note(96, 634, 'Real record of our test', o(3, '@write'));
    return { s: s };
  };

  // step 18: private words, and the places that add a message
  S[18] = function () {
    var s = '', X = 96, W = 440, Y = 600, V = 584;
    s += t.paper(X, 116, W, 150, 'turns.jsonl', '#84749B', o(0, 0, ['1@trace', '6@trace'])) + t.txt(X + 26, 224, 'The words of your users', o(1, '@words'), B) + t.win(X, 400, W, 200, 'git: stores your code', 'data', o(2, '@git', ['2@git']), '#F6EBE7') + t.txt(X + 26, 490, 'chat_cli.py', o(2, '@code')) + t.txt(X + 26, 526, 'providers.py', o(2, '@code')) + t.ar('M316,276 V376', [316, 388], o(2, '@keep'), NAVY, { a: 90, dash: 1 }) + t.cut(316, 326, o(2, '@out')) + t.ltag('Stays out', 346, 326, o(2, '@out', ['2@out']));
    s += t.paper(Y, 116, V, 322, 'Your own code', '#8793AC', o(0, 0, ['3@code'])) + [['history.append(question)', 4, '@adds'], ['reply = call_model(history)', 0, 0], ['history.append(reply)', 4, '@message']].map(function (q, i) { return k.part('<rect class="hl" x="' + (Y + 12) + '" y="' + (186 + i * 50) + '" width="' + (V - 24) + '" height="42" rx="8"/>' + k.mono(Y + 24, 215 + i * 50, q[0]), t.KP(o(0, 0, q[1] ? ['4' + q[2]] : ['5@call']))); }).join('');
    s += t.ltag('Adds one', Y + 420, 208, o(4, '@adds', ['4@adds'])) + t.ltag('Adds one', Y + 420, 308, o(4, '@message', ['4@message'])) + t.txt(Y + 24, 376, 'The call fails here. What is in the history?', o(5, '@failed'), B) + t.ltag('A question without an answer', Y + 24, 410, o(5, L(5, '@failed') + 500, ['5@failed']));
    s += t.card(Y, 490, V, ['After a bad turn', 'Read its line in the trace file first'], o(6, '@after', ['6@line']), '#84749B');
    return { s: s, dy: 10 };
  };

  // step 19: the whole app, the rules, the task
  S[19] = function () {
    var s = '', y = 128, h = 188;
    s += t.person(SAM, 130, 276, 1.2, o(0, 0, ['1@sam']), { pose: 'phone' }, 'Sam') + t.ar('M176,222 H214', [226, 222], o(0)) + t.win(236, y, 250, h, 'chat_cli.py', 'code', o(0, 0, ['3@loop'])) + t.txt(258, 218, 'The loop', o(0), B) + t.ar('M496,222 H540', [552, 222], o(0)) + t.win(562, y, 250, h, 'providers.py', 'code', o(0, 0, ['3@provider']), '#E4EDE4') + t.txt(584, 218, 'The provider', o(0), B) + t.ar('M822,222 H1006', [1018, 222], o(0)) + t.net(1098, 210, .74, 'm19', o(0), 'Model');
    s += t.paper(236, 356, 340, 172, 'History', '#5E9698', o(0, 0, ['1@history', '2@saves'])) + t.ar('M361,324 V338', [361, 350], o(0), NAVY, { a: 90 }) + t.chip(256, 432, 140, 'question', 'q', o(0, 0, ['4@pairs']), { mid: 1 }) + t.chip(410, 432, 140, 'full reply', 'a', o(0, 0, ['2@complete', '4@pairs']), { mid: 1 }) + t.txt(258, 510, 'No half reply', o(1, '@not'), B);
    s += t.sheet(612, 338, 572, 206, o(0));
    [['Save only a complete reply', 2, '@complete'], ['One file for each job', 3, '@file'], ['Drop old messages in pairs', 4, '@pairs'], ['Retry only before the first text', 5, '@retry']].forEach(function (q, i) { s += t.ok(640, 372 + i * 48, o(q[1], q[2])) + t.txt(668, 380 + i * 48, q[0], o(q[1], q[2]), B); });
    s += t.tag('Your task', 160, 594, o(6, '@task', ['6@task'])) + [['Build the app', '@build'], ['Stop a long reply', '@stop'], ['Ask: what did I ask you?', '@ask']].map(function (q, i) { return t.ltag(q[0], [250, 446, 676][i], 594, o(7, q[1], ['7' + q[1]])); }).join('');
    return { s: s };
  };
  t.lazy({"3": ["The app of this lesson"], "9": ["History"], "17": ["One record"]});
})();
