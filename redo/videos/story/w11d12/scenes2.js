/* Steps 11 to 20 */
(function () {
  var k = KIT, S = k.S, t = k.w6, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KP = t.KP, at = t.at, NORA = t.PHONE, rect = t.rect;
  var SAM = Object.assign({ pose: 'phone' }, k.CAST.Sam);
  var big = function (x, y, w, h, s, c, o, z) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.7"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + (z || 38) * .35) + '" text-anchor="middle" style="font-size:' + (z || 38) + 'px;font-weight:700">' + s + '</text>', KP(o)); };

  // step 11: the bill number
  S[11] = function () {
    var s = '', X = 96, d = ['1', '8', '6', '1'], h = ['1', 'A', '6', '1'];
    s += t.say(X, 142, 'said', { on: 0 }) + d.map(function (q, i) { return big(X + 120 + i * 104, 108, 90, 78, q, t.USER, { on: 0, now: ['1@number'] }); }).join('');
    s += t.wave(X + 126, 226, 45, function (i) { return 6 + 15 * Math.abs(Math.sin(i * 2.9) * Math.cos(i * .7)); }, '#C07F6E', { on: 2, now: [], wait: '@noise' }) + t.tag(0, 226, 'noise', { on: 2, now: ['2@noise'], wait: '@noise' }, { left: X });
    s += t.say(X, 312, 'heard', { on: 2, wait: '@breaks' }) + h.map(function (q, i) { return big(X + 120 + i * 104, 268, 90, 78, q, i === 1 ? t.DATA : t.USER, { on: 2, wait: L(2, '@breaks') + i * 120, now: i === 1 ? ['2@digit', '4@letter'] : [] }); }).join('');
    s += t.who(860, 360, 2.7, NORA, { on: 0, off: '3@errors', now: [] }) + t.tag(0, 230, 'on a loud street', { on: 2, off: '3@errors', now: ['2@noise'], wait: '@noise' }, { left: 940 });
    s += t.card(640, 108, 544, ['A letter in a bill number', 'the code sees it and asks again'], { on: 3, now: ['3@safe', '4@asks'], wait: '@errors' }, GREEN) + t.mark(1174, 112, 'ok', { on: 3, wait: '@safe' });
    s += t.card(640, 252, 544, ['$8033 on bill 4999', 'looks good, and is wrong'], { on: 5, now: ['5@good'], wait: '@dangerous' }, RED) + t.mark(1174, 256, 'bad', { on: 5, wait: '@dangerous' });
    s += t.paper(X, 400, 1088, 206, 'A strict form', '#5E86B0', { on: 6, now: ['6@strict'], wait: '@rules' }) + t.plain(X + 24, 500, 'A bill has four digits.', { on: 6, wait: '@strict' }) + t.block(470, 470, 170, 50, '1A61', t.DATA, { on: 7, wait: '@wrong', now: ['7@wrong'] }) + t.go('M650,495 H712', [726, 495], { on: 7, wait: '@into' }) + t.block(740, 470, 420, 50, 'Please say the bill again.', t.BOT, { on: 7, now: ['7@question'], wait: '@question' }) + t.note(X + 24, 578, '288 texts: no wrong bill number came through', { on: 7, wait: '@question' });
    return { s: s };
  };

  // step 12: the records
  S[12] = function () {
    var s = '', X = 330, W = 854;
    s += t.who(170, 290, 1.75, NORA, { on: 0, now: ['4@her'] }) + t.tag(170, 326, 'Nora', { on: 0, now: ['4@her'] });
    s += t.paper(X, 112, 330, 176, 'The records', '#5E86B0', { on: 0, now: ['2@records'] }) + t.row(X, 214, 330, 'Nora, to pay', '$80.33', { on: 0, now: ['3@bill'] });
    s += t.block(X + 380, 160, 180, 76, '$8033', t.DATA, { on: 0, now: ['1@amount', '3@thousand'] }) + t.note(X + 470, 268, 'in the text', { on: 0 }, 'middle') + t.go('M' + (X + 570) + ',198 H' + (X + 604), [X + 618, 198], { on: 3, wait: '@cannot' }) + t.block(X + 630, 160, 224, 76, 'refused: ask again', t.BOT, { on: 3, now: ['3@cannot', '4@asks'], wait: '@cannot' }) + t.mark(X + 846, 164, 'ok', { on: 4, wait: '@asks' });
    s += rect(96, 390, 11, 60, t.BOT, { on: 0, off: '6@sam', now: ['3@bill'] }) + t.plain(124, 428, '$80.33', { on: 0, off: '6@sam' }) + rect(230, 390, 954, 60, t.DATA, { on: 0, off: '6@sam', now: ['3@thousand'] }, '$8,033') + t.bub(230, 502, 700, ['How much do you want to pay on bill four, nine, nine, nine?'], 'l', t.BOT, { on: 4, off: '6@sam', now: ['4@asks'], wait: '@code' });
    s += part('<path d="M96,352 H1184" stroke="#D5DBE6" stroke-width="1.6"/>', KP({ on: 6, wait: '@sam' }));
    s += t.who(170, 552, 1.75, SAM, { on: 6, now: ['6@sam', '9@sam'], wait: '@sam' }) + t.tag(170, 588, 'Sam', { on: 6, now: ['6@sam', '9@sam'], wait: '@sam' });
    s += t.bub(X, 380, 330, ['forty ninety-seven'], 'l', t.USER, { on: 6, now: ['6@forty'], wait: '@forty' }) + t.paper(X, 466, 330, 130, 'The records', '#5E86B0', { on: 6, now: ['8@bill'], wait: '@forty' }) + t.row(X, 566, 330, 'Sam, to pay', '$40.97', { on: 6, now: ['6@dollars'], wait: '@dollars' });
    s += t.block(X + 380, 420, 180, 76, '$14.97', t.DATA, { on: 7, now: ['7@fourteen'], wait: '@fourteen' }) + t.note(X + 470, 528, 'in the text', { on: 7, wait: '@text' }, 'middle') + t.go('M' + (X + 570) + ',458 H' + (X + 604), [X + 618, 458], { on: 8, wait: '@less' }) + t.block(X + 630, 420, 224, 76, 'less: it passes', t.DATA, { on: 8, now: ['8@possible'], wait: '@less' }) + t.mark(X + 846, 424, 'bad', { on: 8, wait: '@possible' }) + t.tag(X + 610, 584, 'Only Sam can hear it', { on: 9, now: ['9@hear'], wait: '@only' });
    return { s: s };
  };

  // step 13: table five
  S[13] = function () {
    var s = '', X = 776, W = 408;
    s += t.kitchen(t.KIT, { on: 0 }, { room: ['1@kitchen'], rosa: ['1@rosa', '6@rosa'], cook: ['5@cook'], noteOn: { on: 0, now: [] } });
    s += t.bub(X, 112, 250, ['… table nine.'], 'r', t.USER, { on: 2, now: ['2@nine'], wait: '@says', off: '5@text' }) + t.who(1130, 262, 1.5, { top: '#F1EEE8', topD: '#C9CEDA', hair: '#6B4A35', pose: 'phone', flip: 1, wears: 'shirt' }, { on: 2, now: ['2@waiter', '4@waiter'], wait: '@waiter', off: '5@text' });
    s += t.paper(X, 286, W, 124, 'Note', '#C07F6E', { on: 2, now: ['2@writes', '3@note'], wait: '@writes' }) + t.row(X, 386, W, 'Table', '5', { on: 2, now: ['2@five', '3@five'], wait: '@five' }) + t.mark(X + W - 8, 290, 'bad', { on: 4, wait: '@error' });
    s += t.bub(X, 446, 270, ['Table five. Correct?'], 'l', t.BOT, { on: 4, now: ['4@reads'], wait: '@reads' }) + t.bub(X + 298, 446, 110, ['No.'], 'r', t.USER, { on: 4, now: [], wait: '@him' });
    s += t.tag(0, 134, 'Note = text', { on: 5, now: ['5@text'], wait: '@text' }, { left: X, icon: 'data' }) + t.tag(0, 192, 'Cook = code that pays', { on: 5, now: ['5@code'], wait: '@cook' }, { left: X, icon: 'code' });
    s += t.card(X, 540, W, ['The agent has only the text', 'so your code needs a rule'], { on: 7, now: ['7@rule'], wait: '@agent' }, RED);
    return { s: s };
  };

  // step 14: the read-back
  S[14] = function () {
    var s = '', X = 96, W = 420, RX = 580, RW = 604;
    s += t.paper(X, 112, W, 176, 'What your code will pay', '#7FA287', { on: 0, now: ['2@code', '2@values'] }) + t.row(X, 212, W, 'Amount', '$80.33', { on: 0 }) + t.row(X, 258, W, 'Bill', '4999', { on: 0 });
    s += t.go('M526,200 H556', [570, 200], { on: 1, wait: '@reads' }) + t.bub(RX, 112, RW - 20, ['You want to pay eighty dollars and', 'thirty-three cents, on bill', 'four, nine, nine, nine.'], 'l', t.BOT, { on: 1, now: ['1@reads', '2@sentence'], wait: '@reads' }) + t.bub(RX + 340, 260, 244, ['Yes, that is right.'], 'r', t.USER, { on: 1, now: ['1@yes'], wait: '@waits' });
    s += t.who(860, 610, 2.4, NORA, { on: 0, off: '3@if', now: ['1@waits'] }) + t.tag(0, 540, 'Nora', { on: 0, off: '3@if', now: [] }, { left: 950 });
    s += t.model(190, 402, .72, 'n14', { on: 3, now: ['3@model'], wait: '@model' }, 'Model') + t.block(RX - 280, 380, 340, 60, 'says: $80.33', t.BOT, { on: 3, now: ['3@say'], wait: '@say' }) + t.block(RX + 90, 380, 340, 60, 'sends: another amount', t.DATA, { on: 3, now: ['3@another'], wait: '@send' }) + t.mark(RX + 422, 384, 'bad', { on: 3, wait: '@another' });
    s += t.card(X, 524, 1088, ['A new value needs a new read-back', 'and a new yes'], { on: 4, now: ['4@corrected', '4@new'], wait: '@corrected' }, GREEN);
    return { s: s };
  };

  // step 15: the numbers. 144 requests = 1088 units
  S[15] = function () {
    var s = '', x0 = 96, u = 1088 / 144, bar = function (y, v, on, w) { var x = 0; return v.map(function (q, i) { var r = q[0] ? rect(x0 + x * u, y, q[0] * u - 4, 84, q[2], { on: on, wait: typeof w === 'string' ? L(on, w) + i * 260 : 0, now: q[3] || [] }, q[1]) : ''; x += q[0]; return r; }).join(''); };
    s += t.say(x0, 146, 'Pay what you heard', { on: 0 }) + bar(166, [[91, '91 paid right', t.BOT], [6, '6', t.DATA, ['2@six', '2@wrong']], [47, '47 to a person', t.EMPTY]], 1, '@rules') + t.tag(x0 + 94 * u, 290, '6 paid wrong', { on: 2, now: ['2@six', '2@wrong'], wait: '@six' });
    s += t.say(x0, 372, 'Check the records, ask again, read back', { on: 3, wait: '@both' }) + bar(392, [[126, '126 paid right', t.BOT, ['3@more']], [18, '18 to a person', t.EMPTY]].map(function (q, i) { return i ? [18, '18', t.EMPTY] : q; }), 3, '@both') + t.tag(x0 + 63 * u, 514, '0 paid wrong', { on: 3, now: ['3@none'], wait: '@none' }) + t.note(1184, 512, 'to a person', { on: 3, wait: '@both' }, 'end');
    s += t.card(x0, 548, 700, ['Not a clear yes? Then it is a no.'], { on: 4, now: ['4@no', '4@clear'], wait: '@reply' }, RED) + t.note(1184, 600, '144 recorded requests', { on: 0 }, 'end');
    return { s: s };
  };

  // step 16: an early yes
  S[16] = function () {
    var s = '', X = 330, p = [['You want to pay eighty dollars and thirty-three cents,', 1, '@reads'], ['on bill four, nine, nine, nine.', 6, '@reads'], ['If so, say: yes, that is right.', 6, '@waits']];
    s += t.who(190, 470, 2.8, NORA, { on: 0, now: ['2@she', '5@she'] }) + t.tag(190, 518, 'Nora', { on: 0, now: ['5@she'] });
    s += t.app(X, 112, 854, 336, 'The agent speaks', 'model', { on: 0, now: ['1@agent', '6@agent'] });
    s += t.block(X + 24, 178, 640, 60, p[0][0], t.BOT, { on: 1, now: ['1@payment'], wait: '@reads' }) + t.mark(X + 700, 208, 'ok', { on: 1, wait: '@back' });
    s += t.block(X + 24, 262, 420, 60, p[1][0], t.EMPTY, { on: 2, off: '6@reads', now: ['2@bill', '5@hear'], wait: '@bill' }, 1) + t.block(X + 24, 262, 420, 60, p[1][0], t.BOT, { on: 6, now: ['6@values'], wait: '@reads' }) + t.tag(0, 292, 'not heard', { on: 2, off: '6@reads', now: ['2@before', '5@not'], wait: '@number' }, { left: X + 480 }) + t.mark(X + 480, 292, 'ok', { on: 6, wait: '@values' });
    s += t.block(X + 24, 346, 420, 60, p[2][0], t.BOT, { on: 6, now: ['6@waits'], wait: '@waits' });
    s += t.bub(X, 486, 120, ['Yes!'], 'l', t.USER, { on: 2, now: ['2@yes', '3@yes', '5@yes'], wait: '@yes' }) + t.block(X + 170, 486, 330, 58, 'early: it does not pay', t.DATA, { on: 4, now: ['4@not'], wait: '@not' }) + t.mark(X + 492, 490, 'bad', { on: 4, wait: '@not' });
    s += t.tag(0, 588, 'A yes counts only for the values that she heard', { on: 5, now: ['5@something'], wait: '@something' }, { left: X });
    return { s: s };
  };

  // step 17: a cough. 1.5 units = one ms
  S[17] = function () {
    var s = '', X = 330, u = 1.35, lx = X + 200 * u;
    s += t.say(96, 238, 'A cough', { on: 0, now: ['2@cough'] }) + t.say(96, 428, '“No, wait”', { on: 0, now: ['5@wait'] });
    s += part('<path d="M' + X + ',300 H1184 M' + X + ',490 H1184" stroke="#B9C1D0" stroke-width="2"/>', KP({ on: 0 })) + t.wave(X + 6, 230, 24, function (i) { return 56 * Math.exp(-i / 9) * (.55 + .45 * Math.abs(Math.sin(i * 2.1))) + 3; }, '#C07F6E', { on: 2, now: [], wait: '@cough' }) + t.wave(X + 6, 420, 92, function (i) { return i > 38 && i < 50 ? 4 : t.voice(50, .9)(i); }, '#8DA3C4', { on: 5, now: [], wait: '@words' });
    s += part('<path d="M' + lx + ',130 V520" stroke="' + NAVY + '" stroke-width="3" stroke-dasharray="8 6"/>', KP({ on: 3, wait: '@two' })) + t.tag(lx, 118, '200 ms', { on: 3, now: ['3@two', '3@milliseconds'], wait: '@two' });
    s += t.tag(0, 230, '160 ms: the agent goes on', { on: 4, now: ['4@shorter', '4@goes'], wait: '@shorter' }, { left: 660 }) + t.tag(0, 536, 'longer: the agent stops', { on: 5, now: ['5@longer', '5@stops'], wait: '@longer' }, { left: 660 });
    s += t.card(96, 552, 500, ['Any sound for 200 ms stops the voice'], { on: 3, now: ['1@stop'], wait: '@stops' }) + t.note(X, 330, 'The width shows the time', { on: 0 });
    return { s: s };
  };

  // step 18: the history
  S[18] = function () {
    var s = '', X = 330, W = 854, r = [['You want to pay forty-one dollars and seventy-five cents,', 212], ['on bill one, zero, zero, two, to Metro Water.', 284], ['If so, say: yes, that is right.', 356]];
    s += t.model(196, 236, 1.1, 'n18', { on: 0, now: ['1@model', '3@model'] }, 'Model');
    s += t.paper(X, 112, W, 300, 'The history of the call', '#84749B', { on: 0, now: ['1@history'] });
    r.forEach(function (q, i) { s += t.block(X + 24, q[1] - 30, 664, 56, q[0], i ? t.EMPTY : t.BOT, { on: 0, off: i ? '2@keep' : 99, now: i ? [] : ['2@one'] }, i); });
    s += t.tag(0, 210, 'heard', { on: 2, now: ['2@heard', '2@keep'], wait: '@heard' }, { left: X + 712 }) + [1, 2].map(function (i) { return t.tag(0, r[i][1] - 2, 'not heard: out', { on: 2, now: ['2@only'], wait: '@keep' }, { left: X + 24 }); }).join('');
    s += t.card(96, 456, 1088, ['With all three phrases in the history', 'the model thinks that Nora knows the bill number'], { on: 3, now: ['3@thinks'], wait: '@not' }, RED);
    s += t.tag(640, 596, 'A yes belongs to the values that the caller heard', { on: 4, now: ['4@yes'], wait: '@yes' });
    return { s: s };
  };

  // step 19: the results
  S[19] = function () {
    var s = '', g = { x: 296, y: 330, f: .96 }, X = 560, W = 624, r = [['Check and read back', 'then a clear yes', 2, '@checks', GREEN], ['Numbers', 'from code, never the model', 3, '@code', NAVY], ['First sentence', 'speak it early', 4, '@first', NAVY], ['A strict form', 'ask again if it does not fit', 5, '@ask', NAVY], ['A yes', 'only for what the caller heard', 6, '@yes', RED]];
    s += t.kitchen(g, { on: 0 }, { room: [], rosa: ['2@reads'], noteOn: { on: 0 } }, { on: 0 }) + part(text(296, 560, 'Write it, read it back, wait', { a: 'middle', s: t.bold }), KP({ on: 1, wait: '@stop' }));
    r.forEach(function (q, i) { var y = 112 + i * 98; s += part('<rect class="hl" x="' + (X - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="94" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="80" rx="10"/><path d="M' + X + ',' + (y + 12) + ' v56" stroke="' + q[4] + '" stroke-width="5" stroke-linecap="round"/>' + text(X + 26, y + 49, q[0], t.B) + text(X + 278, y + 49, q[1]), KP({ on: q[2], wait: q[3], now: [q[2] + q[3]] })); });
    return { s: s };
  };

  // step 20: the task
  S[20] = function () {
    var s = '', X = 440, W = 744;
    s += t.desk(236, 370, 2.1, t.NORA, { on: 0, now: ['2@caller'] }) + t.tag(236, 506, 'You are the caller', { on: 0, now: ['2@caller'] });
    s += t.app(X, 112, W, 420, 'uv run python w11/voice_loop.py', 'code', { on: 0, now: ['1@lab'] });
    s += t.block(X + 24, 184, 480, 56, 'I want to pay $41.75 on bill 1002.', t.USER, { on: 0, now: ['2@keyboard'] }) + t.block(X + 24, 262, 480, 56, 'Yes, but make it twenty dollars.', t.USER, { on: 2, now: ['2@yes'], wait: '@try' }) + t.block(X + 316, 340, 404, 56, 'You want to pay twenty dollars, …', t.BOT, { on: 2, wait: '@pay' }) + t.block(X + 24, 442, 696, 60, 'Is anything paid?', t.EMPTY, { on: 2, now: ['2@clear'], wait: '@clear' });
    return { s: s };
  };
})();
