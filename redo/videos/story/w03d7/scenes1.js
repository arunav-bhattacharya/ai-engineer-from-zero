/* Steps 1 to 10: the half reply, the history, the two files, the front desk of the hospital, the six steps of a turn. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, SAM = k.CAST.Sam, tok = k.tok;
  var MAN = { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  var I1 = { top: '#B4848C', topD: '#966A72', hair: '#3A2C26', cut: 'bob', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' };
  var I2 = { top: '#8E9F66', topD: '#72824E', hair: '#8C8A88', cut: 'crop', wears: 'shirt', skin: '#A97C5F', skinD: '#946A50', pants: '#5B6478', pantsD: '#4A5265' };
  t.MAN = MAN; t.I1 = I1; t.I2 = I2;
  t.H = { x: 352, y: 366, f: 1.46, U: 104, V: 66 }; t.N = { x: 986, y: 300, f: 1.06, U: 92, V: 60 };

  // step 1: half a reply
  S[1] = function () {
    var C = k.chatPlace({ name: 'Sam', app: 'Your chat app', x: 262, y: 108, w: 470, h: 500, nx: 160, ny: 470 }), s = '', y = 296, X = 292;
    s += C.win({ on: 0, now: ['1@app'] }) + t.person(SAM, 160, 470, 1.4, o(1, '@sam', ['1@sam']), { pose: 'phone' }, 'Sam') + C.q(182, ['How does a card payment clear?'], o(1, '@question'));
    s += t.net(976, 300, 1.15, 'm1', { on: 0, now: ['2@model'] }, 'Model') + t.ar('M744,232 H852', [864, 232], o(2, 0, [], 3));
    s += k.part('<rect class="hl" x="270" y="276" width="454" height="60" rx="16"/><rect x="276" y="282" width="' + (k.tw('First, the bank') + 40) + '" height="48" rx="14" fill="#F0EDE6"/>', { on: 2, now: ['2@word', '4@half'], wait: '@reply', cls: 'keep' });
    ['First,', 'the', 'bank'].forEach(function (w, i, a) { s += t.txt(X + (i ? k.tw(a.slice(0, i).join(' ') + ' |') - k.tw('|') : 0), y + 17, w, o(2, L(2, '@word') + i * 420)); });
    s += t.ar('M852,306 H752', [740, 306], o(2, '@reply', [], '3@network'), GREEN, { a: 180 }) + t.ar('M852,306 H822', null, o(3, '@network'), RED) + t.ar('M772,306 H744', null, o(3, '@network'), RED) + t.cut(797, 306, o(3, '@drops'));
    s += t.tag('The network drops', 976, 500, o(3, '@network', ['3@network'])) + t.ltag('Half a reply', 292, 378, o(4, 0, ['4@half'])) + t.ltag('Nothing more comes', 292, 436, o(4, '@nothing', ['4@nothing']));
    return { s: s, go: { 2: function (m) { if (m) k.pulse('m1', m, [L(2, '@word')]); } } };
  };

  // step 2: the history goes to the model
  S[2] = function () {
    var s = '', X = 470, W = 400, y = [200, 254, 308, 362];
    s += t.win(90, 118, 320, 392, 'Your chat app', 'chat', o(0)) + k.part(k.msg(0, 190, ['How does a card', 'payment clear?'], { right: 396 }).s, t.KP(o(0))) + t.msg(106, 290, ['First, the bank'], o(0, 0, ['2@now', '3@half']));
    s += t.paper(X, 118, W, 392, 'History of the chat', NAVY, o(0, 0, ['1@history', '2@history']));
    [['Can I pay with a card?', 'q'], ['Yes, you can.', 'a'], ['How does a card payment ...', 'q']].forEach(function (q, i) { s += t.chip(X + 24, y[i], W - 48, q[0], q[1], o(1, L(1, '@history') + i * 260)); });
    s += t.net(1050, 270, 1, 'm2', o(0, 0, ['1@model']), 'Model') + t.ar('M884,270 H938', [950, 270], o(1, '@sends')) + t.tag('In each turn', 1050, 434, o(1, '@turn', ['1@turn']));
    s += t.chip(X + 24, y[3], W - 48, '?', 'w', o(2, '@what', ['2@what', '3@save']), { dash: 1, mid: 1 }) + t.ar('M300,314 H440 V383 H468', [482, 383], o(3, '@save'), NAVY, { dash: 1 });
    s += t.tag('Save the half reply?', X + 80, 566, o(3, '@save', ['3@save', 4])) + t.tag('Or drop it?', X + 316, 566, o(3, '@drop', ['3@drop', 4])) + t.note(90, 634, 'Example chat', o(0));
    return { s: s };
  };

  // step 3: ten lines look complete
  S[3] = function () {
    var s = '', X = 96, W = 600, K = tok.k, lines = [K('while') + ' True:', '    text = input(' + tok.s('"you&gt; "') + ')', '    history.append(question)', '    reply = stream(history)', '    history.append(reply)'];
    s += t.paper(X, 116, W, 300, 'A chat loop, shortened', '#8793AC', o(0, 0, ['1@loop'])) + lines.map(function (l, i) { return t.mono(X + 26, 212 + i * 42, l, o(i < 2 ? 0 : 1, i < 2 ? 0 : 300 + i * 200)); }).join('') + t.tag('Looks complete', X + W - 110, 146, o(1, '@complete', ['1@complete']));
    [['Turn 1', 'ok'], ['Turn 2', 'ok'], ['Turn 3', 'bad']].forEach(function (q, i) { var y = 116 + i * 104; s += t.chip(760, y, 420, q[0], q[1] === 'ok' ? 'a' : 'bad', i < 2 ? o(0) : o(2, '@turn', ['2@turn', '2@wrong', '3@turn']), { h: 88 }) + (i < 2 ? t.ok(1140, y + 44, o(0)) + t.txt(880, y + 52, 'full reply', o(0)) : t.no(1140, y + 44, o(2, '@wrong')) + t.txt(880, y + 52, 'the network drops', o(2, '@wrong'))); });
    s += t.win(X, 462, 1084, 150, 'The app of this lesson', 'chat', o(0, 0, ['3@app'])) + [['In the terminal', '@terminal'], ['On a local model', '@local'], ['No key', '@key']].map(function (q, i) { var x = [136, 480, 850][i]; return t.ok(x, 562, o(4, q[1])) + t.txt(x + 26, 570, q[0], o(4, q[1]), B); }).join('');
    return { s: s };
  };

  // step 4: the reply, the tokens, the cost line
  S[4] = function () {
    var s = '', X = 96, W = 1088, T = ['Yes', ',', 'you', 'can', 'pay', 'with', 'a', 'debit', 'card', '.'], ws = k.words(X, 462, T, { gap: 9, pad: 26 }), R = ['Yes, ', 'you can ', 'pay with ', 'a debit ', 'card.'], n = 5;
    s += t.win(X, 112, W, 264, 'Terminal', 'code', o(0)) + t.mono(X + 26, 204, tok.d('you&gt;') + ' Can I pay with a debit card?', o(0)) + t.mono(X + 26, 254, tok.d('bot&gt;'), o(0));
    R.forEach(function (r, i) { s += t.mono(X + 26 + 13.8 * (n + R.slice(0, i).join('').length), 254, r, o(1, L(1, '@reply') + i * 300)); });
    s += k.part('<rect class="hl" x="' + (X + 14) + '" y="291" width="' + (W - 28) + '" height="50" rx="8"/>' + k.mono(X + 26, 324, '[31 in, 29 cached, 10 out, $0.00000 this turn, $0.0000 total]'), t.KP(o(2, '@prints', ['2@tokens', '2@cost', '4@survive'])));
    s += t.txt(X, 420, 'The reply in tokens', o(1, 0), B) + ws.map(function (w, i) { return k.part(w.s, t.KP(o(1, L(1, '@reply') + i * 150 + 400, i === 1 ? [] : ['3@pieces']))); }).join('');
    s += t.ltag('Read: 31 new, 29 from the cache', X, 540, o(3, '@reads', ['3@reads'])) + t.ltag('Written: 10', X + 400, 540, o(3, '@writes', ['3@writes'])) + t.ltag('Complete: it survives a bad turn', 700, 540, o(4, '@complete', ['4@complete', '4@survive']));
    s += t.note(X, 612, 'Real run on our computer, local model', o(2, '@prints'));
    return { s: s, dy: 16 };
  };

  // the two files with Sam and the model. a: the loop, b: the first file
  function files(n, a, b) {
    return t.person(SAM, 140, 440, 1.3, o(0), { pose: 'phone' }, 'Sam') + t.win(250, 126, 350, 380, 'chat_cli.py', 'code', o(0, 0, a)) + t.win(724, 126, 236, 380, 'providers.py', 'code', o(0, 0, b), '#E4EDE4') + t.ar('M190,390 H234', [246, 390], o(0));
  }
  // step 5: one job for each file
  S[5] = function () {
    var s = files(5, ['1@files', '4@second'], ['1@files', '2@first']), P = ['You', 'can', 'pay', 'a', 'credit'];
    s += t.net(1096, 280, .8, 'm5', o(2, '@model', ['2@model']), 'Model') + t.ar('M972,250 H1008', [1020, 250], o(2, '@model')) + t.ar('M1020,310 H984', [972, 310], o(3, '@hands'), GREEN, { a: 180 });
    s += t.txt(748, 222, 'Talks to', o(2, '@talks'), B) + t.txt(748, 254, 'the model', o(2, '@talks'), B);
    P.forEach(function (w, i) { s += t.chip(616, 214 + i * 50, 94, w, 'a', o(3, L(3, '@small') + i * 170, ['3@pieces']), { mid: 1, h: 40 }); });
    s += t.ar('M716,482 H626', [614, 482], o(3, '@hands'), GREEN, { a: 180 }) + t.txt(748, 316, 'Gives the reply', o(3, '@hands'), B) + t.txt(748, 348, 'in pieces', o(3, '@small'), B);
    s += t.txt(274, 222, 'The chat loop', o(0), B) + [['Reads the question', '@reads'], ['Keeps the history', '@keeps'], ['Prints the pieces', '@prints'], ['Counts the cost', '@counts']].map(function (q, i) { return t.row(250, 282 + i * 52, 350, q[0], '', o(5, q[1], ['5' + q[1]])); }).join('');
    s += t.tag('One job', 425, 554, o(1, '@job', ['1@job'])) + t.tag('One job', 842, 554, o(1, '@job', ['1@job'])) + t.note(616, 626, 'Real pieces of a reply on our computer', o(3, '@small'));
    return { s: s };
  };

  // step 6: another model, and the special error
  S[6] = function () {
    var s = files(6, ['1@loop', '5@loop'], ['2@first', '3@first', '6@file']);
    s += t.net(1096, 220, .66, 'm6a', o(0, 0, ['1@model', '2@local']), 'Local model') + t.net(1096, 430, .66, 'm6b', o(2, '@paid', ['2@paid']), 'Paid model') + t.ar('M972,220 H1016', [1028, 220], o(0, 0, [], '2@paid')) + t.ar('M972,430 H1016', [1028, 430], o(2, '@paid'));
    s += t.txt(748, 222, 'Talks to', o(0), B) + t.txt(748, 254, 'the model', o(0), B) + t.tag('Change here', 842, 554, o(2, '@only', ['2@only', '6@one'])) + t.tag('No change', 425, 554, o(2, '@only', ['2@only']));
    s += t.txt(748, 330, 'Reports', o(4, '@reports'), B) + t.txt(748, 362, 'the cut', o(4, '@reports'), B) + t.ar('M716,440 H626', [614, 440], o(4, '@special'), RED, { a: 180 });
    s += t.txt(274, 222, 'The chat loop', o(0), B) + t.chip(274, 414, 302, 'StreamBroke', 'bad', o(4, '@special', ['4@special', '5@broken'])) + t.txt(274, 396, 'The stream broke', o(5, '@broken')) + t.chip(274, 286, 302, 'APIError', 'off', o(5, '@other', ['5@other'])) + t.txt(274, 268, 'Another error', o(5, '@other'));
    return { s: s };
  };

  // the hospital desk and the interpreter
  t.desk = function (now, off) { var H = t.H; return t.room('WardOffice', H, o(0)) + t.thing('PhoneDesk', H, -12, 14, o(0, 0, now), { who: MAN, off: off }, 0, 50); };
  t.far = function (who, op) { var N = t.N; return t.who(N, 8, -8, who, op, { pose: 'phone', flip: 1 }); };
  // step 7: the front desk
  S[7] = function () {
    var s = '', H = t.H, N = t.N;
    s += t.room('WardOffice', H, o(0)) + t.thing('PhoneDesk', H, -12, 14, { on: 0, now: ['1@desk'], off: '3@phones' }, { who: MAN }, 0, 50) + t.thing('PhoneDesk', H, -12, 14, o(3, '@phones', ['3@man', '5@man']), { who: MAN, off: 1 }, 0, 50);
    s += t.tag('Front desk of a hospital', 250, 572, o(0, 0, ['1@hospital'])) + t.who(H, 64, -24, SAM, o(2, '@sam', ['2@sam', '4@sam']), { flip: 1 });
    s += t.tag('Sam', 440, 572, o(2, '@sam', ['2@sam'])) + t.tag('Speaks another language', 300, 620, o(2, '@language', ['2@language']));
    s += t.room('Study', N, o(0)) + t.far(I1, o(3, '@interpreter', ['3@interpreter'], '4@another')) + t.far(I2, o(4, '@another', ['4@another'])) + t.tag('Interpreter', N.x, 440, o(3, '@interpreter', ['3@interpreter'], '4@another')) + t.tag('Another interpreter', N.x, 440, o(4, '@another', ['4@another']));
    s += t.ar('M470,150 C560,104 700,104 790,150', [802, 156], o(3, '@interpreter'), NAVY, { a: 28 }) + t.tag('Knows nothing about Sam', N.x, 490, o(4, '@nothing', ['4@nothing']));
    s += t.paper(640, 530, 260, 112, 'Notes', '#8E9F66', o(5, '@notes', ['5@notes'])) + t.txt(666, 622, 'Sam, ill, on holiday', o(5, '@aloud')) + t.msg(934, 572, ['Can he eat?'], o(5, '@question', ['5@question']), { fill: '#DCE5F4' });
    return { s: s };
  };

  // step 8: each real part under its object
  S[8] = function () {
    var s = '', X = [214, 498, 782, 1066], y = 262, F = 424, W = 236;
    s += t.pic('NotePad', X[0], y - 20, 3.6, o(0, 0, ['2@notes', '5@notes']), {}, 22) + t.pic('PhoneDesk', X[1], y - 30, 1.7, o(0, 0, ['1@man', '5@desk']), { who: MAN }, 46) + k.part('<ellipse class="halo" cx="' + X[2] + '" cy="' + (y - 4) + '" rx="110" ry="24"/>' + k.draw('DeskPhone', X[2], y, 1.05), t.KP(o(0, 0, ['4@telephone'])));
    s += t.person(I1, X[3], y - 4, 1.7, o(0, 0, ['3@interpreter'], '5@another'), { pose: 'phone' }) + t.person(I2, X[3], y - 4, 1.7, o(5, '@another', ['5@another']), { pose: 'phone' });
    ['Notes', 'Man at the desk', 'Telephone', 'Interpreter'].forEach(function (q, i) { s += t.tag(q, X[i], 330, o(0)); });
    var up = function (i, op) { return t.ar('M' + X[i] + ',' + (F - 12) + ' V368', [X[i], 356], op, NAVY, { a: -90 }); };
    s += t.win(X[1] - W / 2, F, W, 150, 'chat_cli.py', 'code', o(1, '@chat', ['1@chat', '5@desk'])) + t.txt(X[1] - 94, F + 100, 'The chat loop', o(1, '@loop'), B) + up(1, o(1, '@chat'));
    s += t.paper(X[0] - W / 2, F, W, 150, 'History', NAVY, o(2, '@history', ['2@history', '5@notes'])) + t.chip(X[0] - 92, F + 76, 90, 'q', 'q', o(2, '@history'), { mid: 1, h: 34 }) + t.chip(X[0] + 4, F + 76, 90, 'a', 'a', o(2, '@history'), { mid: 1, h: 34 }) + up(0, o(2, '@history'));
    s += t.net(X[3], F + 66, .72, 'm8', o(3, '@model', ['3@model']), 'Model') + up(3, o(3, '@model')) + t.win(X[2] - W / 2, F, W, 150, 'providers.py', 'code', o(4, '@file', ['4@file']), '#E4EDE4') + t.txt(X[2] - 94, F + 100, 'Carries the words', o(4, '@words'), B) + up(2, o(4, '@file'));
    s += t.tag('The same desk, the same notes', 356, 618, o(5, '@stay', ['5@stay'])) + t.tag('This part can change', X[3] - 40, 618, o(5, '@another', ['5@another']));
    return { s: s, dy: 8 };
  };

  var SIX = ['Read the line', 'Add the question', 'Stream the reply', 'Add the full reply', 'Keep the last 20 messages', 'Print the cost line'];
  function six(st) { var s = t.paper(96, 112, 440, 420, 'One turn', NAVY, o(0, 0, [])); SIX.forEach(function (q, i) { var y = 216 + i * 56; s += k.part('<rect class="hl" x="108" y="' + (y - 31) + '" width="416" height="46" rx="8"/><circle cx="138" cy="' + (y - 8) + '" r="16" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + k.text(138, y, String(i + 1), { a: 'middle', s: t.bold }) + k.text(170, y, q), t.KP(st(i))); }); return s; }
  // step 9: read, add, stream
  S[9] = function () {
    var s = six(function (i) { return i < 3 ? o(0, 0, [['3@first', '4@command'], ['5@second'], ['6@third']][i]) : o(2, L(2, '@same') + i * 160); }), X = 572, W = 616;
    s += t.win(X, 112, W, 210, 'Terminal', 'code', o(0)) + t.mono(X + 24, 204, tok.d('you&gt;'), o(0)) + t.mono(X + 24 + 69, 204, 'Can I pay with a debit card?', o(1, '@types')) + t.mono(X + 24, 250, tok.d('bot&gt;'), o(6, '@streams'));
    ['Yes, ', 'you can ', 'pay with ', 'a debit ', 'card.'].forEach(function (r, i, a) { s += t.mono(X + 93 + 13.8 * a.slice(0, i).join('').length, 250, r, o(6, L(6, '@streams') + i * 330)); });
    s += t.ltag('/reset: no model runs', X, 366, o(4, '@reset', ['4@reset', '4@model'])) + t.paper(X, 410, W, 200, 'History', '#5E9698', o(0, 0, ['5@history'])) + t.chip(X + 24, 486, W - 48, 'Can I pay with a debit card?', 'q', o(5, '@question', ['5@question']));
    s += t.txt(X + 24, 582, 'The full text waits for the end of the stream', o(6, '@collects'));
    return { s: s };
  };
  // step 10: add, cut, count; and the way out of a turn that fails
  S[10] = function () {
    var s = six(function (i) { return o(0, 0, [[], [], ['4@three'], ['1@fourth'], ['2@fifth'], ['3@sixth']][i]); }), X = 572, W = 616;
    s += t.win(X, 112, W, 210, 'Terminal', 'code', o(0)) + t.mono(X + 24, 204, tok.d('you&gt;') + ' Can I pay with a debit card?', o(0)) + t.mono(X + 24, 250, tok.d('bot&gt;') + ' Yes, you can pay with a debit card.', o(0)) + k.part('<rect class="hl" x="' + (X + 14) + '" y="272" width="' + (W - 28) + '" height="42" rx="8"/>' + k.mono(X + 24, 300, '[31 in, 29 cached, 10 out ...]'), t.KP(o(3, '@tokens', ['3@cost'])));
    s += t.paper(X, 350, W, 260, 'History', '#5E9698', o(0, 0, ['5@history'])) + t.chip(X + 24, 428, W - 48, 'Can I pay with a debit card?', 'q', o(0)) + t.chip(X + 24, 482, W - 48, 'Yes, you can pay with a debit card.', 'a', o(1, '@reply', ['1@reply']));
    s += t.ltag('20 messages at most', X + 24, 570, o(2, '@twenty', ['2@twenty'])) + t.ar('M110,320 H88 V586 H118', [130, 586], o(4, '@fails'), RED) + t.ltag('A failed turn goes out here', 140, 586, o(4, '@fails', ['4@fails', '5@failed'])) + t.tag('Never in the history', X + 440, 570, o(5, '@never', ['5@never']));
    return { s: s };
  };
})();
