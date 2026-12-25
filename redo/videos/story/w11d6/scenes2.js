/* Steps 10 to 18: the wrong amount, the stamp, the call, the lost digit, the masks, the three stages, the wait, the false claim, the rules. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP, NO = { fill: '#F4E2DD' }, Q = { fill: '#DCE5F4' };

  S[10] = function () {
    var s = h.btxt(85, 136, 'First model, ten runs', { on: 0 }) + h.cells(85, 156, 10, 10, function (i) { return i === 6 ? 'ok' : 'bad'; }, { on: 2, wait: '@nine' }, 42) + h.tag('Wrong in 9 of 10', 188, 238, { on: 2, now: ['2@nine'], wait: '@nine' });
    s += h.btxt(85, 312, 'Second model, ten runs', { on: 0, now: ['4@second'] }) + h.cells(85, 332, 10, 10, function () { return 'bad'; }, { on: 4, wait: '@second' }, 42) + h.tag('The same wrong amount', 236, 414, { on: 4, now: ['4@same', '5@equal'], wait: '@same' });
    s += h.paper(660, 112, 524, 262, 'Answer of the model', '#5E9698', { on: 2, now: ['2@amount'], wait: '@gave' }) + h.row(660, 216, 524, 'Date', '2026-12-20', { on: 2, wait: '@runs' }) + h.row(660, 262, 524, 'Amount', '$84.29', { on: 2, now: ['2@eighty'], wait: '@eighty' });
    s += h.line('M686,292 H1158', { on: 2, wait: '@gave' }) + h.txt(686, 336, 'Check of the form: nothing found', { on: 3, now: ['3@check'], wait: '@check' }) + h.ok(1142, 328, { on: 3, wait: '@found' });
    s += h.card(85, 482, 360, ['From the image', '$84.29'], { on: 6, now: ['6@value'], wait: '@value' }, RED) + h.card(530, 482, 360, ['Trusted record', '$84.20'], { on: 6, now: ['6@record'], wait: '@trusted' }, GREEN) + h.btxt(487, 540, '≠', { on: 6, wait: '@record' }, 'middle') + h.tag('Stop: no money moves', 1046, 529, { on: 6, now: ['6@money'], wait: '@money' });
    return { s: s };
  };

  S[11] = function () {
    var a = k.w6shop(2), R = a.R, s = a.s + h.who(R, 16, -14, k.w6clerk, { on: 0, now: ['1@shop', '3@clerk'] }) + h.tag('Clerk', 180, 604, { on: 0, now: ['3@clerk'] }, h.at(R, 16, -18, 0)) + h.tag('Copy shop', 400, 604, { on: 0, now: ['1@shop'] });
    s += h.dash(700, 120, 170, 130, { on: 2, wait: '@poster' }) + h.photo(762, 169, 45, 30, { on: 2, now: ['2@poster', '2@stamp'], wait: '@poster' }) + h.txt(785, 284, 'Like a stamp', { on: 2, wait: '@stamp' }, { a: 'middle' });
    s += h.msg(908, 146, ['I cannot read this.', 'It is too small.'], { on: 3, now: ['3@tells'], wait: '@cannot' }, Q) + h.tag('The clerk tells you', 1026, 270, { on: 3, now: ['3@tells'], wait: '@tells' }) + h.line('M680,330 H1184', { on: 0 });
    s += h.net(784, 436, .92, 'e11', { on: 0, now: ['4@model', '5@writes'] }, 'Model') + h.ar('M886,436 H936', [948, 436], { on: 5, wait: '@writes' });
    s += h.paper(964, 372, 220, 130, 'Amount', RED, { on: 5, now: ['5@number'], wait: '@writes' }) + h.btxt(990, 474, '$84.29', { on: 5, wait: '@number' }) + h.tag('No warning', 1074, 552, { on: 5, now: ['5@warning'], wait: '@warning' });
    return { s: s, go: { 5: function (m) { if (m) k.pulse('e11', m, [L(5, '@writes')]); } } };
  };

  S[12] = function () {
    var s = h.person('Emma', 160, 330, 1.75, { on: 0, now: ['1@emma', '2@her'] }, { pose: 'phone' }) + h.wave(256, 236, 12, { on: 0, now: ['1@calls'] }) + h.ar('M404,236 H452', [464, 236], { on: 2, wait: '@speech' });
    s += h.net(576, 226, 1, 'f12', { on: 0, now: ['2@model', '3@model'] }, 'Speech model') + h.tag('Whisper', 576, 394, { on: 3, now: ['3@whisper'], wait: '@whisper' }) + h.ar('M686,236 H734', [746, 236], { on: 2, wait: '@writes' });
    s += h.paper(764, 124, 420, 226, 'Transcript', '#5E9698', { on: 2, now: ['2@words', '2@text'], wait: '@writes' });
    ['Hi, I want to stop', 'autopay on my', 'phone bill.'].forEach(function (t, i) { s += h.txt(790, 228 + i * 42, t, { on: 2, wait: L(2, '@words') + i * 350 }); });
    s += h.tag('Now it is normal text', 974, 394, { on: 2, now: ['2@normal'], wait: '@normal' }) + h.line('M85,440 H1184', { on: 0 });
    s += h.txt(85, 500, 'Her call', { on: 0 }) + part('<rect x="290" y="474" width="700" height="40" rx="8" fill="#EEF0F5"/><rect x="290" y="552" width="700" height="40" rx="8" fill="#EEF0F5"/>', KP({ on: 0 })) + h.bar(290, 474, 700, 40, { on: 4, wait: '@call' }, '#8DA3C4') + h.btxt(1012, 502, '10 seconds', { on: 4, now: ['4@ten'], wait: '@ten' });
    s += h.txt(85, 580, 'Time of Whisper', { on: 0 }) + h.bar(290, 552, 70, 40, { on: 4, wait: '@one' }) + h.btxt(1012, 580, 'About 1 second', { on: 4, now: ['4@one'], wait: '@one' });
    return { s: s, go: { 2: function (m) { if (m) k.pulse('f12', m, [L(2, '@writes')]); } } };
  };

  var D = '4111111111111111'.split(''), dx = function (i) { return 300 + i * 53 + Math.floor(i / 4) * 12; };
  S[13] = function () {
    var s = h.person('Emma', 160, 344, 1.75, { on: 0, now: ['1@emma'] }, { pose: 'phone' }) + h.btxt(300, 146, 'Emma reads her card number', { on: 0, now: ['1@reads'] });
    D.forEach(function (d, i) { s += (i ? '' : part('<rect class="hl" x="293" y="161" width="60" height="70" rx="12"/>', KP({ on: 0, now: ['3@four'] }))) + h.digit(dx(i), 168, d, { on: 1, wait: L(1, '@digit') + i * 110 }); });
    s += h.ar('M740,248 V292', [740, 304], { on: 3, wait: '@hears' }, null, { a: 90 }) + h.btxt(300, 336, 'Whisper writes', { on: 0, now: ['3@whisper'] });
    D.forEach(function (d, i) { s += h.digit(dx(i), 358, i ? d : 'for', { on: 3, now: i ? [] : ['3@word', '4@one'], wait: i ? L(3, '@for') + i * 60 : '@for' }, 46, i ? '#fff' : '#F4E2DD'); });
    s += h.tag('A word, not a 4', 366, 460, { on: 3, now: ['3@word'], wait: '@word' }) + h.tag('Only 15 digits stay', 800, 460, { on: 4, now: ['4@lost'], wait: '@lost' });
    s += h.card(300, 516, 420, ['The job of the app', 'Hide the card number'], { on: 2, now: ['2@app', '2@hide'], wait: '@app' }, NAVY) + h.no(766, 563, { on: 4, wait: '@lost' }) + h.txt(796, 571, 'The number looks different now', { on: 4, wait: '@lost' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = [85, 660];
    [['Old mask', 1, '@old', 'Looks for 16 digits', 1, '@sixteen'], ['New mask', 4, '@new', 'Hides 12 digits or more', 4, '@twelve']].forEach(function (q, i) { var x = X[i];
      s += h.win(x, 112, 524, 416, q[0], 'code', { on: 0, now: i ? ['4@mask'] : ['1@mask', '3@mask'] }) + h.txt(x + 26, 206, q[3], { on: q[4], wait: q[5] }, { s: h.bold });
      s += h.cells(x + 26, 234, 8, 32, function (n) { return i || n % 7 === 3 || n % 5 === 1 ? 'ok' : 'bad'; }, { on: i ? 5 : 3, wait: '@left' }, 40, i ? 12 : 40); });
    s += h.tag('Finds only 15', 470, 198, { on: 1, now: ['1@fifteen'], wait: '@fifteen' }) + h.tag('32 transcripts of fake calls', 347, 472, { on: 2, now: ['2@thirty'], wait: '@thirty' }) + h.tag('Digits left in 23', 347, 566, { on: 3, now: ['3@twenty'], wait: '@twenty' });
    s += h.tag('Digits left in none', 922, 566, { on: 5, now: ['5@none'], wait: '@none' }) + h.mono(690, 480, 'My card is for ****1111.', { on: 5, now: [], wait: '@none' });
    s += h.tag('Count the digits', 634, 624, { on: 7, now: ['7@count'], wait: '@count' });
    return { s: s, dy: -6 };
  };

  S[15] = function () {
    var s = h.person('Emma', 150, 330, 1.7, { on: 0, now: ['1@emma', '3@her'] }, { pose: 'phone' }), P = [['Speech to text', 3, '@first', 'data', 'Her words'], ['Language model', 4, '@second', 'model', 'A reply'], ['Text to speech', 5, '@third', 'chat', 'Sound']];
    P.forEach(function (q, i) { var x = 290 + i * 319, a = q[1];
      s += h.win(x, 126, 256, 250, 'Stage ' + (i + 1), q[3], i ? { on: a, now: [a + q[2]], wait: q[2] } : { on: 0, now: ['2@three', a + q[2]] }) + h.txt(x + 128, 356, q[0], { on: a, wait: q[2] }, { a: 'middle', s: h.bold });
      if (i === 0) s += h.wave(x + 26, 232, 7, { on: 3, wait: '@speech' }, null, 1) + h.ar('M' + (x + 114) + ',232 H' + (x + 140), [x + 152, 232], { on: 3, wait: '@into' }) + part(k.page(x + 202, 234, 1.4), KP({ on: 3, wait: '@text' }));
      if (i === 1) s += part('<g transform="translate(' + (x + 128) + ' 242) scale(.86)">' + k.net('g15') + '</g>', KP({ on: 4, wait: '@language' }));
      if (i === 2) s += part(k.page(x + 52, 234, 1.4), KP({ on: 5, wait: '@reply' })) + h.ar('M' + (x + 88) + ',232 H' + (x + 114), [x + 126, 232], { on: 5, wait: '@into' }) + h.wave(x + 148, 232, 7, { on: 5, wait: '@sound' }, '#5E9698');
      s += (i ? h.ar('M' + (x - 52) + ',250 H' + (x - 24), [x - 12, 250], { on: a, wait: q[2] }) : ''); });
    s += h.card(290, 418, 256, ['Hi, I want to', 'stop autopay.'], { on: 3, now: ['3@text'], wait: '@text' }, '#6E86AB', 1) + h.card(609, 418, 256, ['Sure, I can help', 'with that.'], { on: 4, now: ['4@reply'], wait: '@reply' }, GREEN, 1) + h.slot(928, 418, 256, 94) + h.wave(960, 465, 17, { on: 5, now: ['5@sound'], wait: '@sound' }, '#5E9698');
    s += h.ar('M1056,528 V588 H150 V436', [150, 424], { on: 5, wait: '@sound' }, null, { a: -90 }) + h.tag('Emma hears the reply', 634, 588, { on: 5, wait: L(5, '@sound') + 400 }) + h.note(1184, 634, 'Example reply', { on: 4, wait: '@reply' }, 'end');
    return { s: s, dy: -10, go: { 4: function (m) { if (m) k.pulse('g15', m, [L(4, '@decides')]); } } };
  };

  S[16] = function () {
    var s = h.person('Emma', 150, 330, 1.7, { on: 0, now: ['1@emma'] }, { pose: 'phone' }), x0 = 480, Z = 210, P = [['Hear', 1.1, 0, '#5B7195'], ['Think', .6, 1.1, '#3A4F7E'], ['Speak', 1.1, 1.7, '#47787B']];
    for (var i = 0; i < 4; i++) s += h.line('M' + (x0 + i * Z) + ',140 V' + 370, { on: 0 }, '#DFE3EB') + h.txt(x0 + i * Z, 402, i + ' s', { on: 0 }, { a: 'middle' });
    P.forEach(function (q, j) { var y = 156 + j * 72, x = x0 + q[2] * Z, w = q[1] * Z; s += h.btxt(330, y + 32, q[0], { on: 0 }) + part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="8" fill="#EEF0F5"/>', KP({ on: 0 })) + h.bar(x + 0, y, w, 46, { on: 2, wait: L(2, '@that') + j * 500 }, q[3]) + h.txt(x + w / 2, y + 32, q[1] + ' s', { on: 2, wait: L(2, '@that') + j * 500 + 200 }, { a: 'middle', s: 'font-weight:650;fill:#fff' }); });
    s += h.tag('About 3 seconds', 774, 450, { on: 2, now: ['2@three'], wait: '@three' }) + h.note(1184, 456, 'With the models already loaded', { on: 2, wait: '@models' }, 'end') + h.line('M330,496 H1184', { on: 0 });
    s += h.btxt(330, 556, 'As a stream', { on: 0, now: ['3@stream'] }) + part('<rect x="' + x0 + '" y="524" width="630" height="46" rx="8" fill="#F1F2F6"/>', KP({ on: 0 })) + ['#8DA3C4', '#3A4F7E', '#5E9698'].map(function (c, j) { return h.bar(x0, 526 + j * 15, 180 - (2 - j) * 20, 12, { on: 3, wait: L(3, '@stream') + j * 250 }, c); }).join('') + h.tag('Less than 1 second', 830, 547, { on: 3, now: ['3@less'], wait: '@less' }) + h.note(1184, 606, 'Says a vendor of voice software', { on: 3, wait: '@vendor' }, 'end');
    return { s: s };
  };

  S[17] = function () {
    var s = h.win(85, 112, 540, 296, 'Voice bot', 'chat', { on: 0, now: ['1@bot'] }) + h.msg(0, 180, ['Is my power bill paid?'], { on: 0, now: ['1@caller'] }, { right: 604, fill: '#DCE5F4' }) + h.slot(106, 262, 286, 104);
    s += h.msg(106, 262, ['I can confirm that you', 'have paid your $84.20', 'power bill successfully.'], { on: 1, now: ['1@told', '1@paid'], wait: '@told' }, NO) + h.no(560, 320, { on: 2, wait: '@nothing' });
    s += h.paper(700, 112, 484, 190, 'Tools of the bot', '#84749B', { on: 2, wait: '@tool', now: ['2@tool'] }) + h.row(700, 226, 484, 'Payment', 'no tool', { on: 2, now: ['2@payments'], wait: '@payments' }) + h.tag('Nothing was paid', 942, 356, { on: 2, now: ['2@nothing'], wait: '@nothing' });
    s += h.line('M85,440 H1184', { on: 0 }) + h.box('code', 'The same checks as for text', 85, 482, 400, { on: 3, now: ['3@checks'], wait: '@checks' }, 72) + h.ok(526, 518, { on: 3, wait: '@same' });
    s += h.paper(600, 470, 300, 130, 'Transcript', '#5E9698', { on: 4, now: ['4@card', '4@numbers'], wait: '@hide' }) + h.mono(628, 572, 'card ****1111', { on: 4, wait: '@numbers' }) + h.ar('M914,508 H978', [990, 508], { on: 4, wait: '@model' }) + h.ar('M914,574 H978', [990, 574], { on: 4, wait: '@log' });
    s += h.box('model', 'Model', 1006, 474, 178, { on: 4, now: ['4@model'], wait: '@model' }, 58) + h.box('data', 'Log', 1006, 546, 178, { on: 4, now: ['4@log'], wait: '@log' }, 58);
    return { s: s };
  };

  S[18] = function () {
    var s = h.person('Emma', 160, 356, 1.75, { on: 0, now: ['1@you'].slice(1) }), X = [306, 756], q = [['1  Shrink, but keep it readable', 4, '@shrink'], ['2  Compare with the record', 5, '@compare'], ['3  Hide each long run of digits', 6, '@hide'], ['4  Check a spoken reply', 7, '@check']];
    q.forEach(function (r, i) { var x = X[i % 2], y = 116 + Math.floor(i / 2) * 174, o = { on: r[1], now: [r[1] + r[2]], wait: r[2] }, w = { on: r[1], wait: L(r[1], r[2]) + 500 };
      s += h.paper(x, y, 428, 156, r[0], ['#5E9698', '#93AB90', '#84749B', '#6E86AB'][i], o);
      if (i === 0) s += h.photo(x + 30, y + 66, 108, 76, w) + h.ar('M' + (x + 152) + ',' + (y + 104) + ' h36', [x + 200, y + 104], w) + h.photo(x + 214, y + 76, 76, 54, w) + h.ok(x + 340, y + 104, w);
      if (i === 1) s += h.btxt(x + 26, y + 112, '$84.29', w) + h.btxt(x + 140, y + 112, '≠', w) + h.btxt(x + 182, y + 112, '$84.20', w) + h.txt(x + 290, y + 112, 'record', w);
      if (i === 2) s += h.mono(x + 28, y + 112, 'card ****1111', w);
      if (i === 3) s += h.wave(x + 34, y + 104, 15, w, '#5E9698') + h.ok(x + 240, y + 104, w); });
    s += h.tag('Can I trust it?', 176, 512, { on: 1, now: ['1@trust', '2@check'], wait: '@trust' });
    s += h.slot(306, 478, 878, 122) + h.photo(320, 150, 384, 288, { on: 0, off: 4, now: ['1@result'] }) + h.ar('M722,294 H784', [796, 294], { on: 0, off: 4 }) + h.net(906, 280, .95, 'm18', { on: 0, off: 4 }, 'Model') + h.card(1010, 230, 174, ['Amount', '$84.29'], { on: 2, off: 4, now: ['2@value'], wait: '@value' }, RED) + h.no(1097, 366, { on: 2, off: 4, wait: '@wrong' }) + h.tag('Looks correct', 1092, 430, { on: 2, off: 4, now: ['2@correct'], wait: '@look' }) + part('<rect class="hl" x="299" y="471" width="892" height="136" rx="14"/><rect x="306" y="478" width="878" height="122" rx="10" fill="#EEF2F9"/>', KP({ on: 8, now: ['8@task'], wait: '@task' })) + h.btxt(332, 520, 'Your task', { on: 8, wait: '@task' }) + h.txt(332, 566, 'The smallest size that reads $84.20', { on: 9, now: [], wait: '@find' });
    [[108, 0], [72, 1], [44, 2], [26, 3]].forEach(function (z, i) { s += h.photo([780, 916, 1020, 1100][i], 540 - z[0] * .33, z[0], z[0] * .66, { on: 9, wait: L(9, '@shrink') + i * 350 }); });
    return { s: s };
  };
})();
