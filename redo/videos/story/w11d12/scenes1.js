/* Steps 1 to 10 */
(function () {
  var k = KIT, S = k.S, t = k.w6, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KP = t.KP, at = t.at, NORA = Object.assign({ pose: 'phone' }, t.NORA);
  var rect = function (x, y, w, h, c, o, s) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle' }) : ''), KP(o)); };
  k.w6.rect = rect; k.w6.PHONE = NORA;

  // step 1: the wrong amount
  S[1] = function () {
    var s = '', X = 440, W = 744;
    s += t.who(220, 500, 3.4, NORA, { on: 0, now: ['1@nora', '2@she'] }) + t.tag(220, 552, 'Nora', { on: 0, now: ['1@nora'] });
    s += t.paper(X, 108, W, 130, 'Bill 4999', '#5E86B0', { on: 0, now: [] }) + t.row(X, 212, W, 'Nora must pay', '$80.33', { on: 2, now: ['2@dollars'], wait: '@eighty' });
    s += t.bub(X, 280, 300, ['eighty thirty-three'], 'l', t.USER, { on: 3, now: ['3@short', '3@eighty'], wait: '@eighty' });
    s += t.app(X, 376, W, 152, 'Voice agent', 'model', { on: 4, now: ['4@agent'], wait: '@agent' }) + t.plain(X + 24, 484, 'I want to pay', { on: 4, wait: '@perfect' }) + t.block(X + 184, 452, 116, 50, '$8033', t.DATA, { on: 4, now: ['5@amount', '5@thousand'], wait: '@perfect' }) + t.plain(X + 318, 484, 'on bill 4999.', { on: 4, wait: '@perfect' });
    s += rect(X, 572, 7, 44, t.BOT, { on: 6, wait: '@one' }) + t.plain(X + 20, 602, '$80.33', { on: 6, wait: '@one' }) + rect(X + 130, 572, 614, 44, t.DATA, { on: 6, now: ['6@hundred'], wait: '@hundred' }, '$8,033: one hundred times as much');
    return { s: s };
  };

  // step 2: one yes
  S[2] = function () {
    var s = '';
    s += t.who(190, 440, 2.5, NORA, { on: 0, now: ['1@nora'] }) + t.tag(190, 488, 'Nora', { on: 0, now: ['1@nora'] }) + t.bub(330, 210, 130, ['Yes.'], 'l', t.USER, { on: 1, now: ['1@yes'], wait: '@yes' });
    s += t.app(520, 130, 330, 210, 'Voice agent', 'model', { on: 0, now: [] }) + t.plain(544, 230, 'I want to pay', { on: 0 }) + t.block(544, 256, 130, 54, '$8033', t.DATA, { on: 0, now: ['2@amount', '2@wrong'] });
    s += t.go('M862,235 H916', [930, 235], { on: 1, wait: '@pay' }, RED) + t.block(944, 180, 240, 110, 'Paid: $8,033', t.DATA, { on: 1, now: ['1@pay'], wait: '@pay' }) + t.mark(1174, 184, 'bad', { on: 1, wait: '@pay' });
    s += t.card(330, 420, 854, ['The question of this video', 'How do you stop a wrong amount that looks right?'], { on: 2, now: ['2@stop', '3@question'], wait: '@how' });
    return { s: s };
  };

  // step 3: an order by phone
  S[3] = function () {
    var s = '', X = 776, W = 408;
    s += t.kitchen(t.KIT, { on: 0 }, { room: ['1@kitchen'], rosa: ['2@rosa', '4@she'], cook: ['5@cook'], noteOn: { on: 3, wait: '@writes' } }, { on: 5, wait: '@yes' });
    s += t.who(1100, 612, 1.7, { top: '#F1EEE8', topD: '#C9CEDA', hair: '#6B4A35', pose: 'phone', flip: 1, wears: 'shirt' }, { on: 2, now: ['2@waiter', '5@his'], wait: '@waiter' }) + t.tag(0, 600, 'Waiter', { on: 2, now: ['2@waiter'], wait: '@waiter' }, { left: 930 });
    s += t.paper(X, 112, W, 170, 'Note', '#C07F6E', { on: 3, now: ['3@writes', '4@note'], wait: '@writes' }) + t.row(X, 212, W, 'Soups', '2', { on: 3, now: ['3@soups'], wait: '@two' }) + t.row(X, 258, W, 'Table', '9', { on: 3, now: ['3@table'], wait: '@table' });
    s += t.bub(X, 318, W, ['Two soups, table nine. Correct?'], 'l', t.BOT, { on: 4, now: ['4@reads'], wait: '@reads' }) + t.bub(X + 40, 420, 150, ['Yes.'], 'r', t.USER, { on: 5, now: ['5@yes'], wait: '@only' });
    return { s: s };
  };

  // step 4: four stages
  S[4] = function () {
    var s = '', W = 242, x = [96, 378, 660, 942], Y = 196, n = [['Speech to text', 4, '@speech', '#5E86B0'], ['Model', 5, '@model', '#84749B'], ['Your code', 6, '@code', '#7FA287'], ['Text to speech', 7, '@text', '#5E86B0']];
    s += t.who(190, 560, 2.2, NORA, { on: 0, off: '4@speech', now: ['1@phone'] }) + t.app(660, 250, 524, 250, 'The code that pays', 'code', { on: 0, off: '4@speech', now: ['1@code'] }) + t.plain(688, 372, 'It reads only text.', { on: 2, off: '4@speech', wait: '@text' }) + t.plain(330, 372, 'sound', { on: 0, off: '4@speech' }) + t.go('M310,400 H624', [640, 400], { on: 0, off: '4@speech' }) + t.tag(500, 366, 'text', { on: 2, off: '4@speech', now: ['2@text'], wait: '@text' });
    n.forEach(function (q, i) { s += t.paper(x[i], Y, W, 250, q[0], q[3], { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + (i ? t.go('M' + (x[i] - 34) + ',320 H' + (x[i] - 18), [x[i] - 6, 320], { on: q[1], wait: q[2] }) : ''); });
    s += t.wave(x[0] + 28, 300, 21, t.voice(22, 1), '#8DA3C4', { on: 4, wait: '@speech' }) + t.plain(x[0] + 24, 372, 'I want to pay', { on: 4, wait: '@writes' }) + t.plain(x[0] + 24, 408, 'my bill.', { on: 4, wait: '@writes' });
    s += part('<g transform="translate(' + (x[1] + W / 2) + ' 312) scale(.62)">' + k.net('n4') + '</g>', KP({ on: 5, wait: '@model' })) + part(k.mono(x[1] + 16, 408, 'request_payment'), KP({ on: 5, wait: '@tool', now: ['5@tool'] }));
    s += t.plain(x[2] + 24, 300, 'amount', { on: 6, wait: '@checks' }) + t.plain(x[2] + 24, 344, 'bill', { on: 6, wait: '@checks' }) + t.mark(x[2] + W - 34, 292, 'ok', { on: 6, wait: '@values' }) + t.mark(x[2] + W - 34, 336, 'ok', { on: 6, wait: '@values' }) + t.plain(x[2] + 24, 408, 'runs the tool', { on: 6, wait: '@runs' });
    s += t.plain(x[3] + 24, 300, 'Done. I paid …', { on: 7, wait: '@reads' }) + t.wave(x[3] + 28, 380, 21, t.voice(22, 2), '#7FA287', { on: 7, wait: '@aloud' });
    s += t.block(x[0], 486, W, 52, 'sound', t.USER, { on: 8, now: ['8@sound'], wait: '@sound' }) + t.block(x[1], 486, 524, 52, 'only text', t.EMPTY, { on: 8, wait: '@only' }) + t.block(x[3], 486, W, 52, 'sound', t.USER, { on: 8, now: ['8@ends'], wait: '@ends' }) + t.tag(640, 134, 'One turn', { on: 3, now: ['3@turn'], wait: '@turn' });
    return { s: s };
  };

  // step 5: who decides what
  S[5] = function () {
    var s = '', X = 664, W = 520;
    s += t.model(170, 206, .9, 'n5', { on: 0, now: ['2@model', '4@model'] }, 'Model') + t.card(290, 150, 326, ['What does Nora want?', 'to pay a bill'], { on: 2, now: ['2@wants'], wait: '@wants' });
    s += t.paper(X, 112, W, 176, 'Your code', '#7FA287', { on: 2, now: ['3@code'], wait: '@but' }) + t.row(X, 212, W, 'Amount', 'from the text', { on: 3, now: ['3@amount'], wait: '@amount' }) + t.row(X, 258, W, 'Bill', 'from the text', { on: 3, now: ['3@bill'], wait: '@bill' }) + t.tag(0, 142, 'The numbers', { on: 2, now: ['2@numbers'], wait: '@numbers' }, { left: X + 330 });
    s += t.who(190, 580, 2.3, NORA, { on: 0, off: '4@test', now: ['2@nora'] }) + t.bub(300, 430, 326, ['Pay my bill, number 911.'], 'l', t.USER, { on: 0, off: '4@test', now: ['3@text'] });
    s += t.block(96, 344, 150, 60, '911', t.USER, { on: 4, now: ['4@number'], wait: '@changed' }) + t.go('M256,374 H312', [326, 374], { on: 4, wait: '@changed' }, RED) + t.block(338, 344, 170, 60, '9111', t.DATA, { on: 4, now: ['4@four'], wait: '@three' }) + t.mark(500, 348, 'bad', { on: 4, wait: '@four' }) + t.plain(96, 444, 'The model changed the bill.', { on: 4, wait: '@four' });
    s += k.cells(X + 9, 330, 96, 24, function (i) { return i < 67 ? 'ok' : 'blue'; }, { on: 5, wait: '@sent', step: 14 }, 18, 21.8) + t.plain(X, 452, '67 right', { on: 5, wait: '@payment' }) + t.plain(X + 150, 452, '29 asked again', { on: 5, wait: '@payment' }) + t.say(X + 520, 452, '0 wrong', { on: 5, wait: '@wrong' }, 'end');
    s += t.card(96, 512, 1088, ['Test the tools and the checks with a keyboard', 'they see only text'], { on: 6, now: ['6@test'], wait: '@tools' }, GREEN);
    return { s: s };
  };

  // step 6: four waits. 352 units = one second
  S[6] = function () {
    var s = '', x0 = 96, u = 362, Y = 380, b = [[0, .8, 'pause', t.EMPTY, 5, '@waits', '0.8 s'], [.8, .28, 'hear', t.USER, 7, '@writes', '0.28'], [1.08, .74, 'model', t.RULE, 8, '@model', '0.74'], [1.82, 1.12, 'speak', t.BOT, 9, '@voice', '1.12']];
    s += t.who(190, 316, 1.9, NORA, { on: 0, now: ['1@nora', '2@she'] }) + t.bub(300, 170, 380, ['How much is due on my bill?'], 'l', t.USER, { on: 0, now: ['1@stops'] }) + t.tag(0, 199, 'and then: nothing', { on: 2, now: ['2@nothing', '3@why'], wait: '@nothing' }, { left: 730 });
    s += part('<path d="M' + x0 + ',' + (Y + 100) + ' H1170" stroke="#8793AC" stroke-width="2.4"/>' + [0, 1, 2].map(function (i) { return '<path d="M' + (x0 + i * u) + ',' + (Y + 92) + ' v16" stroke="#8793AC" stroke-width="2.4"/>' + text(x0 + i * u + (i ? 0 : 0), Y + 138, i + ' s', { a: i ? 'middle' : 'start' }); }).join(''), KP({ on: 0 })) + t.say(1184, Y + 138, '2.98 s', { on: 9, wait: '@made', now: [] }, 'end');
    b.forEach(function (q) { s += rect(x0 + q[0] * u, Y, q[1] * u - 5, 76, q[3], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, q[1] < .3 ? '' : q[2] + ': ' + q[6]) + (q[1] < .3 ? t.plain(x0 + (q[0] + q[1] / 2) * u, Y + 45, q[2], { on: q[4], wait: q[5] }, 'middle') : ''); });
    s += t.say(x0, Y - 24, 'Four waits, one after another', { on: 4, wait: '@four' }) + t.note(x0, 600, 'Seconds on the test Mac, for a question about a bill', { on: 0 });
    return { s: s };
  };

  // step 7: two time lines. 262 units = one second
  S[7] = function () {
    var s = '', x0 = 96, u = 272, ln = function (y, v, on, w) { var x = 0; return v.map(function (q, i) { var r = rect(x0 + x * u, y, q[0] * u - 5, 66, q[2], { on: on, wait: L(on, w) + i * 260, now: q[3] || [] }, q[1]); x += q[0]; return r; }).join(''); };
    s += t.say(x0, 142, 'All of the long answer first', { on: 0 }) + ln(160, [[.8, 'pause', t.EMPTY], [.28, '', t.USER], [1.41, 'the model writes all', t.RULE], [1.47, 'the voice is made', t.BOT]], 1, '@long') + t.say(x0 + 3.96 * u, 262, '3.95 seconds', { on: 1, now: [], wait: '@four' }, 'end');
    s += rect(x0, 290, .208 * u, 44, t.USER, { on: 2, now: ['2@gap', '2@fifth'], wait: '@gap' }) + t.plain(x0 + 76, 320, 'about 0.2 seconds: the gap between two persons', { on: 2, wait: '@fifth' });
    s += t.say(x0, 400, 'Sentence by sentence', { on: 5, wait: '@first' }) + ln(418, [[.8, 'pause', t.EMPTY], [.29, '', t.USER], [.39, 'first', t.RULE, ['5@first']], [1.14, 'voice', t.BOT]], 5, '@first') + t.say(x0 + 2.62 * u + 18, 460, '2.62 seconds', { on: 6, wait: '@two' });
    s += rect(x0 + 1.48 * u, 500, 1.02 * u, 50, t.RULE, { on: 5, now: ['5@next'], wait: '@model' }, 'next sentence');
    s += t.note(x0, 604, 'Seconds on the test Mac, the same questions in the two lines', { on: 0 });
    return { s: s };
  };

  // step 8: a pause that is too short
  S[8] = function () {
    var s = '', X = 96, Y = 240, sp = 28, gap = 26;
    s += t.say(X, 142, 'The voice of the caller', { on: 0 }) + t.wave(X + 6, Y, sp, t.voice(52, .6), '#8DA3C4', { on: 0 }) + t.wave(X + 6 + (sp + gap) * 9, Y, 40, t.voice(52, 2.2), '#8DA3C4', { on: 0 }) + t.plain(X, 330, 'I want to pay', { on: 0 });
    s += part('<path d="M' + (X + sp * 9 + 6) + ',172 V316 M' + (X + (sp + gap) * 9 - 6) + ',172 V316" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6"/>', KP({ on: 2, wait: '@stops' })) + t.tag(X + (sp + gap / 2) * 9, 330, 'thinks: 700 ms', { on: 2, now: ['2@think'], wait: '@stops' });
    s += t.block(X, 384, 520, 66, 'The agent waits only 500 ms', t.DATA, { on: 1, now: ['1@shorter', '1@price'], wait: '@shorter' }) + t.go('M626,417 H678', [692, 417], { on: 3, wait: '@agent' }, RED) + t.block(704, 384, 480, 66, 'heard: I want to pay', t.DATA, { on: 3, now: ['3@heard'], wait: '@heard' }) + t.mark(1176, 388, 'bad', { on: 3, wait: '@pay' }) + t.tag(944, 330, 'cut off', { on: 2, now: ['2@cut'], wait: '@cut' });
    s += t.card(X, 510, 1088, ['The caller waits for the first sentence', 'and not for the last one'], { on: 4, now: ['4@first'], wait: '@waits' }, GREEN);
    return { s: s };
  };

  // step 9: three lines
  S[9] = function () {
    var s = '', x = [96, 472, 848], W = 336, n = [['Quiet room', '@quiet', 2], ['Phone line', '@phone', 9], ['Loud street', '@loud', 30]];
    s += t.bub(96, 116, 720, ['I want to pay eighty thirty-three on bill four, nine, nine, nine.'], 'l', t.USER, { on: 0, now: ['1@amount', '2@requests'] }) + t.tag(0, 145, 'synthetic voices', { on: 2, now: ['2@synthetic'], wait: '@synthetic' }, { left: 890 });
    s += t.who(640, 560, 3.2, NORA, { on: 0, off: '2@tested', now: ['1@now'] });
    n.forEach(function (q, i) { s += t.paper(x[i], 216, W, 240, q[0], ['#7FA287', '#5E86B0', '#C07F6E'][i], { on: i ? 3 : 2, now: ['3' + q[1]], wait: i ? q[1] : '@tested' }) + t.wave(x[i] + 30, 366, 31, (function (v, z) { return function (j) { return v(j) + (z > 5 ? z * (.5 + .5 * Math.abs(Math.sin(j * 2.9 + 1))) : 0); }; })(t.voice(34, 1), q[2]), ['#7FA287', '#8DA3C4', '#C07F6E'][i], { on: i ? 3 : 2, wait: i ? q[1] : '@tested' }); });
    s += t.card(96, 504, 1088, ['Your guess', 'What breaks the amount: the noise, or the way to say it?'], { on: 4, now: ['4@guess', '5@amount'], wait: '@guess' });
    return { s: s };
  };

  // step 10: long form and short form
  S[10] = function () {
    var s = '', X = [96, 664], W = 520, bad = [0, 1, 3, 4, 6, 8, 9, 11, 13, 14, 16, 17, 19, 21, 22, 24, 25, 27, 29, 30, 32, 33, 35, 37, 38, 40, 42, 44, 46];
    s += t.paper(X[0], 112, W, 380, 'The long form', '#7FA287', { on: 0, now: ['2@long'] }) + t.plain(X[0] + 24, 206, 'forty-one dollars and seventy-five cents', { on: 0, now: [] }) + t.paper(X[1], 112, W, 380, 'The short form', '#C07F6E', { on: 0, now: ['3@short'] }) + t.plain(X[1] + 24, 206, 'eighty thirty-three', { on: 0 });
    s += k.cells(X[0] + 38, 250, 96, 16, function () { return 'ok'; }, { on: 2, wait: '@right', step: 14 }, 25, 29.6) + t.tag(X[0] + W / 2, 456, '96 of 96 right', { on: 2, now: ['2@time'], wait: '@time' });
    s += k.cells(X[1] + 42, 256, 48, 12, function (i) { return bad.indexOf(i) >= 0 ? 'bad' : 'ok'; }, { on: 3, wait: '@failed', step: 22 }, 34, 39.6) + t.tag(X[1] + W / 2, 456, '29 of 48 wrong', { on: 3, now: ['3@failed'], wait: '@tests' });
    s += t.block(96, 528, 300, 66, 'eighty', t.USER, { on: 4, wait: '@sound', now: ['4@sound'] }) + t.block(410, 528, 300, 66, 'thirty-three', t.USER, { on: 4, wait: '@sound', now: ['4@sound'] }) + t.tag(0, 561, 'Where do the cents begin?', { on: 4, now: ['4@cents'], wait: '@where' }, { left: 760 });
    return { s: s };
  };
})();
