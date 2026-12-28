/* Steps 2 to 8: the first version, the front desk of the hospital (one time), the two files, the pieces of an answer, the six steps, the moment of the break */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, SAM = k.CAST.Sam, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };
  var MAN = { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  var I1 = { top: '#B4848C', topD: '#966A72', hair: '#3A2C26', cut: 'bob', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' };
  var I2 = { top: '#8E9F66', topD: '#72824E', hair: '#8C8A88', cut: 'crop', wears: 'shirt', skin: '#A97C5F', skinD: '#946A50', pants: '#5B6478', pantsD: '#4A5265' };
  // one message of the history: q = a question, a = an answer, bad = half an answer
  t.hist = function (x, y, W, who, q, kind, op) { var c = kind === 'q' ? BLUE : kind === 'bad' ? BAD : OK; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="66" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + W + '" height="54" rx="11" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>' + text(x + 18, y + 35, who, { c: 'k' }) + text(x + 112, y + 35, q), KP(op)); };

  // step 2: ten lines, a demo, half an answer, a question with no answer
  S[2] = function () {
    var s = '', X = 270, W = 440, R = 736, RW = 448, src = function (i, n, q, op) { return w.src(X + 12, 194 + i * 36, W - 24, n, q, op); };
    s += w.who('Sam', 166, 420, 1.6, { on: 0, now: ['1@sam', '3@he'] }) + w.ide(X, 112, W, 238, 'chat.py', { on: 0, now: ['1@program'] });
    s += src(0, 4, kw('while') + ' True:', { on: 1, wait: L(1, '@program', 0) + 200 }) + src(1, 5, '    text = input("you&gt; ")', { on: 1, now: ['2@read'], wait: L(1, '@program', 0) + 450 }) + src(2, 7, '    reply = ask(history)', { on: 1, now: ['2@call'], wait: L(1, '@program', 0) + 700 }) + src(3, 9, '    print(reply)', { on: 1, now: ['2@print'], wait: L(1, '@program', 0) + 950 });
    s += w.term(R, 112, RW, 238, 'The demo', { on: 3, now: ['3@team'], wait: 0 }) + w.cmd(R + 12, 188, RW - 24, 'you&gt; Can I pay later?', { on: 3, wait: '@works' }) + w.cmd(R + 12, 224, RW - 24, 'bot&gt; Yes, you can pay', { on: 3, now: ['3@answer'], wait: '@network' }) + w.cmd(R + 12, 260, RW - 24, no('APIConnectionError'), { on: 4, now: ['4@error'], wait: '@error' }, 1) + w.cmd(R + 12, 296, RW - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">card-app</tspan>', { on: 4, wait: '@stops' });
    s += w.win(X, 378, 914, 246, 'The history: the list of all messages', 'message', { on: 4, now: ['4@history', '5@history'], wait: '@what' }) + t.hist(X + 24, 444, 520, 'user', 'Can I pay later?', 'q', { on: 4, now: ['5@list'], wait: '@what+200' }) + t.hist(X + 24, 512, 520, 'model', '?', 'bad', { on: 4, now: ['4@now', '6@wrong'], wait: '@now' });
    s += w.block(X + 716, 474, 170, 60, 'The model', BLUE[0], BLUE[1], { on: 5, now: ['5@model'], wait: '@model' }, 'llm') + w.ar('M' + (X + 566) + ',504 H' + (X + 690), [X + 702, 504], { on: 5, wait: '@sends' }) + w.txt(X + 628, 484, 'each turn', { on: 5, wait: '@turn' }, { a: 'middle' }) + w.txt(X + 716, 578, 'Again and again', { on: 6, wait: '@again' }, w.BAD);
    return { s: s, dy: 2 };
  };

  // step 3: the interpreter on the telephone. The line drops in the middle of a sentence
  S[3] = function () {
    var s = '', H = { x: 340, y: 360, f: 1.42, U: 104, V: 66 }, N = { x: 1010, y: 274, f: .96, U: 92, V: 60 };
    s += t.room('WardOffice', H, o(0)) + t.thing('PhoneDesk', H, -12, 14, o(0, 0, ['2@man'], '2@phones'), { who: MAN }, 0, 50) + t.thing('PhoneDesk', H, -12, 14, o(2, '@phones', ['2@phones', '3@man', '4@he', '5@he', '6@he']), { who: MAN, off: 1 }, 0, 50) + t.who(H, 64, -24, SAM, o(0, 0, ['1@sam']), { flip: 1 });
    s += t.tag('Front desk', 210, 580, o(0, 0, ['2@desk'])) + t.tag('Sam', 400, 580, o(0, 0, ['1@sam']));
    s += t.room('Study', N, o(0)) + t.who(N, 8, -8, I1, o(2, '@interpreter', ['2@interpreter'], '3@another'), { pose: 'phone', flip: 1 }) + t.who(N, 8, -8, I2, o(3, '@another', ['3@another', '5@interpreter']), { pose: 'phone', flip: 1 }) + t.tag('Interpreter', N.x, 402, o(2, '@interpreter', ['2@interpreter'], '3@another')) + t.tag('Another interpreter', N.x, 402, o(3, '@another', ['3@another', '5@next']));
    s += t.ar('M456,148 C560,104 720,104 822,146', [834, 152], o(2, '@phones', [], '4@drops'), NAVY, { a: 26 }) + t.ar('M456,148 C520,120 560,112 610,110', null, o(4, '@drops', [], '6@asks'), CLAY) + t.ar('M678,111 C730,114 780,130 826,150', null, o(4, '@drops', [], '6@asks'), CLAY) + t.cut(644, 110, o(4, '@drops', [], '6@asks')) + t.ar('M456,148 C560,104 720,104 822,146', [834, 152], o(6, '@asks'), GREEN, { a: 26 });
    s += k.duo(600, 470, 584, 'The doctor and Sam', 'They do not speak the same language', o(1, '@speak', [], '2@interpreter'), CLAY, w.BAD);
    s += w.paper(600, 456, 584, 170, 'His notes', '#8E9F66', { on: 3, now: ['3@notes'], wait: '@notes' }) + t.txt(626, 554, 'Sam, ill, on holiday', o(3, '@aloud'));
    s += t.chip(626, 572, 150, 'Do not eat', 'bad', o(4, '@not', ['4@eat', '5@half'], '6@nothing'), { mid: 1, h: 42 }) + t.chip(790, 572, 260, 'before the blood test', 'off', o(4, '@end', ['4@before'], '6@nothing'), { mid: 1, h: 42, dash: 1 });
    s += t.tag('Read as the full advice', 1040, 486, o(5, '@full', ['5@full'], 6)) + t.txt(626, 602, 'He writes no half sentence', o(6, '@nothing', ['6@nothing']), B);
    return { s: s };
  };

  // step 4: each part gets its place; then the count of a real run
  S[4] = function () {
    var s = '';
    [['The notes', 'The man reads them aloud', 'The history', 'The app sends it again', 1, '@notes', 1, '@history', 2, '@sends'], ['The interpreter', 'Another one in each call', 'The model', 'It forgets each call', 1, '@interpreter', 1, '@model', 2, '@forgets'], ['The man at the desk', 'He writes the notes', 'The chat loop', 'The code of each turn', 3, '@man', 3, '@loop', 3, '@code']].forEach(function (q, i) { var y = 112 + i * 112;
      s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[6], wait: q[7] }) + k.duoI(['message', 'llm', 'source'][i], 726, y, 420, q[2], q[3], { on: q[6], now: [q[6] + q[7]], wait: q[7] }, 0, { on: q[8], wait: q[9] }); });
    s += part('<rect class="sheet" x="150" y="456" width="996" height="176" rx="12"/>' + text(176, 496, 'The rule: write down only a complete answer', B), KP({ on: 4, now: ['4@rule'], wait: '@rule' }));
    [['After the half answer', 12, '12 of 20: no extra fee', '@twelve', CLAY, '@half'], ['After the full answer', 1, '1 of 20', '@one', '#7FA487', '@full']].forEach(function (q, i) { var y = 544 + i * 50; s += part(text(176, y, q[0]), KP({ on: 4, wait: '@complete' })) + part('<rect x="440" y="' + (y - 24) + '" width="400" height="32" rx="8" fill="#EEF0F4"/><rect x="440" y="' + (y - 24) + '" width="' + q[1] * 20 + '" height="32" rx="8" fill="' + q[4] + '"/>' + text(858, y, q[2], B), KP({ on: 6, wait: q[3] })); });
    s += part(k.small(1124, 496, 'qwen3.5:4b, a real run', 'end'), KP({ on: 5, wait: '@small' }));
    return { s: s, dy: 0 };
  };

  // step 5: two files
  S[5] = function () {
    var s = '', X = [96, 652], W = 532, src = function (j, i, n, q, op) { return w.src(X[j] + 12, 194 + i * 38, W - 24, n, q, op); };
    s += w.chip(96, 138, 470, 'chat.py   ' + no('no place for a failed turn'), { on: 0, off: '1@starts', now: ['1@fails'] });
    s += w.ide(X[0], 112, W, 210, 'providers.py', { on: 1, now: ['2@providers', '5@first'], wait: '@two' }) + src(0, 0, 1, kw('def') + ' stream_reply(messages, ...):', { on: 2, now: ['2@talks'], wait: '@providers' }) + src(0, 1, 2, '    ' + kw('for') + ' text ' + kw('in') + ' s.text_stream:', { on: 2, wait: '@answer' }) + src(0, 2, 3, '        ' + kw('yield') + ' text', { on: 2, now: ['2@pieces'], wait: '@pieces' });
    s += w.ide(X[1], 112, W, 210, 'chat_cli.py', { on: 3, now: ['3@second'], wait: 0 }) + src(1, 0, 1, 'text = input("you&gt; ")', { on: 3, now: ['3@reads'], wait: '@reads' }) + src(1, 1, 2, 'print(piece, end="")', { on: 3, now: ['3@prints'], wait: '@prints' }) + src(1, 2, 3, 'history.append(message)', { on: 3, now: ['3@history'], wait: '@keeps' });
    s += k.duo(X[0], 350, W, 'Talks to the model', 'It gives small pieces of text', { on: 2, now: ['2@talks'], wait: '@talks' }) + k.duo(X[1], 350, W, 'Runs the turn', 'It does not know which model answers', { on: 3, wait: '@loop' }, '#5E9698', 0, { on: 4, wait: '@know' });
    s += w.ar('M' + (X[0] + W / 2) + ',458 V506', [X[0] + W / 2, 518], { on: 5, wait: '@local' }, NAVY, { a: 90 }) + w.block(X[0] + 4, 530, 252, 60, 'Local model', OK[0], OK[1], { on: 5, now: ['5@local'], wait: '@local' }, 'llm') + w.block(X[0] + 276, 530, 252, 60, 'Paid model, later', BLUE[0], BLUE[1], { on: 5, now: ['5@paid'], wait: '@paid' }, 'llm');
    s += w.txt(X[1] + 24, 568, 'No change in this file', { on: 5, now: [], wait: '@changes' }, w.G) + w.txt(X[1] + 24, 500, 'It works for each model', { on: 4, wait: '@which' }, B);
    return { s: s, dy: 2 };
  };

  // step 6: one real answer in pieces; its two ends


  // step 7: the six steps, and the exit after step three
  S[7] = function () {
    var s = '', X = 96, W = 560, R = 716, RW = 468, H = 80, Q = [['Read the line', '@read'], ['Add the question', '@question'], ['Print and collect the pieces', '@print'], ['Add the full answer', '@answer'], ['Cut the history', '@cut'], ['Print tokens and cost', '@tokens']];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="506" rx="12"/>', KP({ on: 0 })) + Q.map(function (q, i) { var y = 126 + i * H; return (i ? part('<path d="M' + (X + 24) + ',' + (y - 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: 0 })) : '') + part('<rect class="hl" x="' + (X + 10) + '" y="' + (y + 6) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="10"/>' + text(X + 78, y + 48, q[0], B), KP({ on: i + 2, now: [i + 2 + q[1]], wait: q[1] })) + k.num(X + 42, y + 40, i + 1, { on: 1, wait: 200 + i * 160 }); }).join('');
    s += w.term(R, 112, RW, 150, 'No call to the model', { on: 2, off: 3, wait: '@command' }) + w.cmd(R + 14, 188, RW - 28, 'you&gt; /reset', { on: 2, off: 3, now: ['2@reset'], wait: '@reset' }) + w.cmd(R + 14, 226, RW - 28, 'History cleared.', { on: 2, off: 3, wait: '@no' });
    s += w.win(R, 112, RW, 300, 'The history', 'message', { on: 3, now: ['3@history', '5@history'], wait: 0 }) + t.hist(R + 20, 178, RW - 40, 'user', 'Can I pay later?', 'q', { on: 3, now: ['3@question'], wait: '@question' }) + t.hist(R + 20, 246, RW - 40, 'model', 'Yes, but it costs $39', 'a', { on: 5, now: ['5@answer'], wait: '@answer' }) + w.txt(R + 26, 360, 'At most 20 messages', { on: 6, now: ['6@cut'], wait: '@grow' }, B);
    s += w.chip(R, 450, RW, '[32 in, 0 cached, 19 out, $0.00]', { on: 7, now: ['7@tokens'], wait: '@tokens' }).replace('</text>', '</text>');
    s += w.ar('M' + (X + W + 12) + ',330 C' + (X + W + 38) + ',330 ' + (R - 40) + ',540 ' + (R - 24) + ',540', [R - 12, 540], { on: 8, wait: '@leaves' }, CLAY) + w.block(R, 508, RW, 64, 'A failed turn: out, after step 3', BAD[0], BAD[1], { on: 8, now: ['8@fails'], wait: '@fails' });
    return { s: s, dy: 2 };
  };

  // step 8: the moment of the break
  S[8] = function () {
    var s = '', X = [96, 652], W = 532, ln = function (j, i, q, op, bad) { return w.cmd(X[j] + 14, 190 + i * 40, W - 28, q, op, bad); };
    s += part('<path d="M120,132 H1160" stroke="#AEB8CB" stroke-width="3" stroke-linecap="round"/>' + '<circle cx="640" cy="132" r="9" fill="' + NAVY + '"/>' + text(626, 112, 'The first word', { a: 'end', s: 'font-weight:650' }), KP({ on: 1, off: 2, wait: 0 }));
    s += k.duo(150, 176, 420, 'It breaks before', 'The screen is empty', { on: 1, off: 2, now: [1], wait: '@broken' }, '#7FA487') + k.duo(710, 176, 420, 'It breaks after', 'Words are on the screen', { on: 1, off: 2, now: [1], wait: '@moment' }, CLAY);
    s += w.term(X[0], 112, W, 246, 'Before the first word', { on: 2, now: ['2@before'], wait: 0 }) + ln(0, 0, 'you&gt; Can I pay later?', { on: 2, wait: 0 }) + ln(0, 1, 'bot&gt; ' + no('[broke]'), { on: 2, now: ['2@breaks'], wait: '@breaks' }) + ln(0, 2, '[one retry]', { on: 3, now: ['3@tries'], wait: '@tries' }) + ln(0, 3, yes('bot&gt; Yes, but it costs $39.'), { on: 3, wait: '@one' });
    s += k.duo(X[0], 384, W, 'The user saw nothing', 'A new try is safe', { on: 2, now: ['2@nothing'], wait: '@saw' }, '#7FA487', 0, { on: 3, wait: '@tries' });
    s += w.term(X[1], 112, W, 246, 'After it', { on: 4, now: ['4@half'], wait: 0 }) + ln(1, 0, 'you&gt; Can I pay later?', { on: 4, wait: 0 }) + ln(1, 1, 'bot&gt; Yes, you can pay later', { on: 4, now: ['4@answer', '6@answers'], wait: '@half' }) + ln(1, 2, no('bot&gt; That costs a late fee of ...'), { on: 5, now: ['5@words', '6@answers'], wait: '@new', off: '7@drops' }, 1) + ln(1, 2, '[the reply was cut; ask again]', { on: 7, now: ['7@ask'], wait: '@drops+200' });
    s += k.duo(X[1], 384, W, 'Two different answers', 'One below the other', { on: 6, off: '7@drops', now: ['6@two'], wait: '@two' }, CLAY, 0, { on: 6, off: '7@drops', wait: '@below' }) + k.duo(X[1], 384, W, 'Drop the turn', 'And tell the user', { on: 7, now: ['7@drops'], wait: '@drops+200' });
    s += part('<rect class="sheet" x="96" y="510" width="1088" height="104" rx="12"/>', KP({ on: 7, wait: '@drops' })) + w.txt(124, 572, 'No word on the screen:', { on: 7, wait: '@drops' }) + w.txt(400, 572, 'try again, one time', { on: 7, wait: '@drops' }, w.G) + w.txt(680, 572, 'Words on the screen:', { on: 7, wait: '@ask' }) + w.txt(936, 572, 'do not try again', { on: 7, wait: '@ask' }, w.BAD);
    return { s: s, dy: 2 };
  };
})();
