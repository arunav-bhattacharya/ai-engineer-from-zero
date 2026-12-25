/* Steps 1 to 9: Emma at home, two faults, tokens, the shrink, the copy shop, the message, base64, the large photo, the guess. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP;
  var CLERK = { top: '#6E86AB', topD: '#566E93', hair: '#4A3325', cut: 'crop', wears: 'shirt' };

  S[1] = function () {
    var R = { x: 352, y: 396, f: 1.45 };
    var s = part(k.under(R.x, R.y, 104, 66, R.f) + draw('HomeKitchen', R.x, R.y, R.f), KP({ on: 0 }));
    s += h.who(R, 20, -18, 'Emma', { on: 0, now: ['1@emma', '2@she', '4@she'] }, { pose: 'phone' }) + h.tag('Emma', 352, 612, { on: 0, now: ['1@emma', '4@calls'] }, h.at(R, 20, -22, 0));
    s += h.win(700, 112, 484, 476, 'Payment app', 'chat', { on: 0, now: ['1@app', '2@app'] });
    s += h.slot(726, 178, 344, 240) + h.photo(726, 178, 344, 240, { on: 2, now: ['2@photo', '3@bill'], wait: '@photo' }) + part('<rect class="hl" x="942" y="314" width="96" height="42" rx="8"/><rect x="942" y="314" width="96" height="42" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 3, wait: '@eighty' }));
    s += h.slot(726, 444, 432, 118) + part(h.hl(726, 444, 432, 118, 12) + '<rect x="726" y="444" width="432" height="118" rx="10" fill="#EEF2F9"/>' + text(748, 484, 'Call from Emma', B) + text(748, 536, 'Stop autopay'), KP({ on: 4, now: ['4@calls'], wait: '@calls' })) + h.wave(954, 502, 16, { on: 4, wait: '@calls' });
    return { s: s };
  };

  S[2] = function () {
    var s = h.photo(85, 134, 210, 150, { on: 0, now: ['1@photo'] }) + h.ar('M308,209 H392', [404, 209], { on: 0 }) + h.net(510, 196, .86, 'a2', { on: 0, now: ['1@model', '2@one'] }, 'Reads the photo') + h.ar('M612,209 H706', [718, 209], { on: 2, wait: '@write' });
    s += h.paper(734, 134, 450, 150, 'Answer', '#5E9698', { on: 2, now: ['2@amount'], wait: '@write' }) + h.row(734, 244, 390, 'Amount', '$84.29', { on: 2, wait: '@wrong' }) + h.no(1146, 236, { on: 2, wait: '@amount' });
    s += h.line('M85,334 H1184', { on: 0 });
    s += part('<rect class="hl" x="78" y="371" width="224" height="164" rx="16"/><rect class="sheet" x="85" y="378" width="210" height="150" rx="10"/>' + text(190, 508, 'Her call', { a: 'middle' }), KP({ on: 0, now: ['1@call'] })) + h.wave(116, 434, 14, { on: 0 }) + h.ar('M308,453 H392', [404, 453], { on: 0 }) + h.net(510, 440, .86, 'b2', { on: 0, now: ['1@model#2', '3@one'] }, 'Hears the call') + h.ar('M612,453 H706', [718, 453], { on: 3, wait: '@put' });
    s += h.paper(734, 378, 450, 150, 'Log', '#84749B', { on: 3, now: ['3@log'], wait: '@put' }) + h.row(734, 488, 390, 'Card', '4111 1111 1111 1111', { on: 3, wait: '@number' }) + h.no(1146, 480, { on: 3, wait: '@log' });
    s += h.tag('How to trust the result?', 634, 606, { on: 4, now: ['4@trust', 5], wait: '@trust' });
    return { s: s, go: { 1: function (m) { if (m) { k.pulse('a2', m, [L(1, '@read')]); k.pulse('b2', m, [L(1, '@hear')]); } } } };
  };

  S[3] = function () {
    var X = 85, Y = 126, W = 480, H = 373.3, i, s = h.photo(X, Y, W, H, { on: 0, now: ['1@photo'] });
    s += h.grid(X, Y, W, H, 9, 7, { on: 3, wait: '@squares' }) + h.tag('What the model gets: squares', 325, 536, { on: 3, now: ['3@squares'], wait: '@squares' });
    s += part('<rect x="458.3" y="339.3" width="53.3" height="53.3" fill="none" stroke="' + RED + '" stroke-width="4"/>', KP({ on: 4, now: ['4@square'], wait: '@square' })) + h.ar('M524,366 C574,366 574,236 622,236', [634, 236], { on: 4, wait: '@turns' }, null, { a: 0 });
    s += h.slot(650, 166, 140, 140) + part(h.hl(650, 166, 140, 140, 8) + '<rect x="650" y="166" width="140" height="140" fill="#fff"/>' + text(720, 254, '4.20', { a: 'middle', s: 'font-weight:700;font-size:50px' }) + '<rect x="650" y="166" width="140" height="140" fill="none" stroke="' + RED + '" stroke-width="3"/>', KP({ on: 4, now: ['4@square', '5@square'], wait: '@turns' })) + h.txt(720, 340, '28 by 28 pixels', { on: 5, now: ['5@pixels'], wait: '@twenty' }, { a: 'middle', s: h.bold });
    s += h.ar('M804,236 H848', [860, 236], { on: 4, wait: '@list' }) + h.paper(876, 146, 308, 176, 'List of numbers', '#6E86AB', { on: 4, now: ['4@list', '4@numbers'], wait: '@list' });
    ['0.21  -0.07  0.88', '-0.45  0.13  ...'].forEach(function (t, j) { s += h.mono(904, 246 + j * 42, t, { on: 4, wait: '@numbers' }); });
    s += h.btxt(650, 424, 'Tokens', { on: 0, now: ['2@tokens'] }) + h.note(1184, 424, 'Example numbers', { on: 0 }, 'end');
    for (i = 0; i < 11; i++) s += part(k.cell(671 + i * 49, 467, 'off', 42), KP({ on: 0 })) + part(k.cell(671 + i * 49, 467, 'blue', 42), KP({ on: 2, wait: L(2, '@tokens') + i * 60 }));
    s += h.tag('You pay for each one', 770, 536, { on: 2, now: ['2@pay'], wait: '@pay' }) + h.tag('1 square = 1 token', 1066, 536, { on: 4, now: ['4@token', '5@square'], wait: '@token' });
    return { s: s };
  };

  S[4] = function () {
    var s = h.dash(85, 126, 440, 330, { on: 2, wait: '@shrinks' }) + part(h.hl(85, 126, 440, 330) + h.photoS(85, 126, 440, 330), KP({ on: 0, off: '2@shrinks', now: ['1@photo'] })) + h.photo(85, 214, 322, 242, { on: 2, now: ['2@shrinks'], wait: '@shrinks' });
    s += h.tag('Phone photo: 4032 by 3024 pixels', 305, 506, { on: 0, now: ['1@larger'] }) + h.tag('Sent: 2212 by 1659 pixels', 305, 562, { on: 2, now: ['2@shrinks'], wait: '@shrinks' });
    var bar = function (y, w, o, c) { return part('<rect x="620" y="' + y + '" width="564" height="44" rx="8" fill="#EEF0F5"/>', KP({ on: 0 })) + h.bar(620, y, w, 44, o, c); };
    s += h.btxt(620, 146, 'Tokens for this photo', { on: 0 });
    s += h.txt(620, 194, 'Newer Claude models', { on: 0, now: ['3@newer'] }) + bar(208, 564, { on: 3, wait: '@four' }) + h.txt(1184, 194, '4,740', { on: 3, wait: '@four' }, { a: 'end', s: h.bold });
    s += h.txt(620, 302, 'Older models', { on: 0, now: ['4@older'] }) + bar(316, 186, { on: 4, wait: '@sixteen' }, '#8DA3C4') + h.txt(1184, 302, '1,564', { on: 4, wait: '@sixteen' }, { a: 'end', s: h.bold });
    s += h.paper(620, 408, 564, 124, 'Other models, other sizes', '#84749B', { on: 5, now: ['5@other'], wait: '@other' }) + h.row(620, 510, 564, 'qwen3.5:4b on your Mac', '11,846', { on: 5, wait: '@cut' });
    s += h.tag('Count the tokens of your model', 902, 584, { on: 6, now: ['6@count'], wait: '@count' });
    return { s: s };
  };

  var shop = function (id) { var R = { x: 340, y: 388, f: 1.4 }; return { R: R, s: part(k.under(R.x, R.y, 104, 62, R.f) + draw('CopyShop', R.x, R.y, R.f), KP({ on: 0 })) + h.thing('ShopCopier', R, -48, 14, 0, { on: 0, now: id === 1 ? ['1@prints'] : [] }, { sheet: 1 }) }; };
  k.w6shop = shop; k.w6clerk = CLERK;
  S[5] = function () {
    var a = shop(1), R = a.R, s = a.s + h.who(R, 16, -14, CLERK, { on: 0, now: ['1@shop'] }) + h.tag('Clerk', 180, 604, { on: 0 }, h.at(R, 16, -18, 0)) + h.tag('Copy shop', 400, 604, { on: 0, now: ['1@shop'] });
    s += part(h.photoS(690, 120, 384, 256, { plain: 1 }), KP({ on: 0, off: '2@sheets' })) + h.photo(690, 120, 384, 256, { on: 2, now: ['1@poster', '2@sheets', '4@sheets'], wait: '@sheets' }, { plain: 1, n: [6, 4], gap: 1 });
    s += h.txt(1092, 156, '24', { on: 3, wait: '@pay' }, { s: h.bold }) + h.txt(1092, 188, 'sheets', { on: 3, wait: '@sheet' }) + h.slot(690, 420, 192, 128) + h.photo(690, 420, 192, 128, { on: 3, now: ['3@smaller', '5@smaller'], wait: '@smaller' }, { n: [3, 2], gap: 1 }) + h.txt(902, 456, '6', { on: 3, wait: '@smaller' }, { s: h.bold }) + h.txt(902, 488, 'sheets: costs less', { on: 3, wait: '@costs' });
    s += h.tag('1 sheet = 1 square of the photo', 936, 606, { on: 4, now: ['4@squares', '5@photo'], wait: '@squares' });
    return { s: s };
  };

  S[6] = function () {
    var s = h.win(85, 112, 590, 470, 'One message', 'chat', { on: 0, now: ['2@message'] });
    s += h.photo(111, 178, 300, 210, { on: 0, now: ['1@photo', '3@image'] }) + h.tag('First: the image', 546, 284, { on: 3, now: ['3@image'], wait: '@first' });
    s += h.msg(111, 424, ['Read this bill. Give the', 'company, date and amount.'], { on: 1, now: ['1@question', '3@question', '5@question'], wait: '@question' }, { fill: '#DCE5F4' }) + h.tag('Second: the question', 520, 544, { on: 3, now: ['3@second'], wait: '@second' });
    s += h.ar('M690,206 H798', [810, 206], { on: 1, wait: '@sends' }) + h.net(930, 200, .98, 'c6', { on: 0, now: ['1@model', '4@claude'] }, 'Model') + h.ar('M930,330 V350', [930, 362], { on: 5, wait: '@values' }, null, { a: 90 });
    s += h.paper(720, 378, 464, 204, 'Values for the app', '#5E9698', { on: 5, now: ['5@values'], wait: '@values' });
    [['Company', 'City Power Co', '@company'], ['Date', '2026-12-20', '@date'], ['Amount', '$84.20', '@amount']].forEach(function (q, i) { s += h.row(720, 476 + i * 44, 464, q[0], q[1], { on: 5, now: ['5' + q[2]], wait: q[2] }); });
    return { s: s, go: { 1: function (m) { if (m) k.pulse('c6', m, [L(1, '@model')]); } } };
  };

  S[7] = function () {
    var s = h.photo(85, 122, 230, 168, { on: 0, now: ['1@image'] }) + h.tag('35 KB', 200, 332, { on: 3, now: ['3@thirty'], wait: '@thirty' }) + h.ar('M328,206 H408', [420, 206], { on: 1, wait: '@travels' });
    s += h.paper(436, 116, 748, 180, 'The image as text, in the JSON', '#8793AC', { on: 1, now: ['1@text'], wait: '@travels' });
    ['iVBORw0KGgoAAAANSUhEUgAAA4QAAAIwCAIAAA', '...'].forEach(function (t, i) { s += h.mono(462, 212 + i * 42, t, { on: 1, wait: '@text' }); });
    s += h.tag('47 KB', 810, 332, { on: 3, now: ['2@larger', '3@forty'], wait: '@forty' }) + h.line('M85,376 H1184', { on: 0 });
    s += h.box('code', 'Request', 85, 456, 200, { on: 0, now: ['4@request', '5@request'] }, 72) + h.ar('M298,480 C350,480 350,446 398,446', [410, 446], { on: 4, wait: '@goes' }, null, { a: 0 }) + h.ar('M298,504 C350,504 350,552 398,552', [410, 552], { on: 5, wait: '@goes' }, null, { a: 0 });
    s += h.box('model', 'Model on your own Mac', 426, 410, 370, { on: 4, now: ['4@model', '4@mac'], wait: '@goes' }, 72) + h.ok(834, 446, { on: 4, wait: '@stays' }) + h.txt(862, 454, 'The photo stays there', { on: 4, now: ['4@stays'], wait: '@stays' });
    s += h.box('serve', 'Claude, with your own key', 426, 516, 370, { on: 5, now: ['5@claude'], wait: '@goes' }, 72) + h.txt(862, 560, 'The same request', { on: 5, wait: '@same' });
    s += h.tag('Image first, exact values', 640, 624, { on: 6, now: ['6@image', '6@exact'], wait: '@image' });
    return { s: s };
  };

  S[8] = function () {
    var s = h.photo(85, 126, 270, 200, { on: 0, now: ['1@photo', '2@photo'] }) + h.txt(85, 360, '4032 pixels', { on: 0 }, { s: h.bold }), i;
    s += h.btxt(420, 150, 'Five tries', { on: 0, now: ['2@tries'] });
    for (i = 0; i < 5; i++) s += part(k.cell(447 + i * 62, 195, 'off', 54), KP({ on: 0 })) + part(k.cell(447 + i * 62, 195, i < 4 ? 'bad' : 'ok', 54), KP({ on: i < 4 ? 2 : 3, wait: i < 4 ? L(2, '@failed') + i * 200 : '@good' }));
    s += h.tag('4 of 5 failed', 840, 194, { on: 2, now: ['2@four'], wait: '@four' });
    var bar = function (y, w, o, c) { return part('<rect x="420" y="' + y + '" width="640" height="40" rx="8" fill="#EEF0F5"/>', KP({ on: 0 })) + h.bar(420, y, w, 40, o, c); };
    s += bar(276, 640, { on: 3, wait: '@more' }) + h.btxt(1080, 304, '76.8 s', { on: 3, now: ['3@minute'], wait: '@minute' }) + h.line('M85,392 H1184', { on: 0 });
    s += h.photo(85, 430, 120, 88, { on: 0, now: ['4@pixels'] }) + h.txt(85, 554, '1000 pixels', { on: 0, now: ['4@pixels'] }, { s: h.bold }) + bar(456, 22, { on: 4, wait: '@two' }) + h.btxt(1080, 484, '2 to 3 s', { on: 4, now: ['4@seconds'], wait: '@two' });
    s += h.tag('$84.20', 470, 548, { on: 4, now: ['4@amount'], wait: '@amount' }) + h.ok(558, 548, { on: 4, wait: '@right' }) + h.note(1184, 596, 'On our test Mac, with a local model', { on: 0 }, 'end');
    return { s: s, dy: 4 };
  };

  S[9] = function () {
    var s = h.photo(85, 130, 342, 214, { on: 0, now: ['1@photo'] }) + h.txt(85, 382, '900 pixels', { on: 0 }), Q9 = [['It says: I cannot read it', 540], ['It gives an amount', 880]];
    s += h.ar('M444,240 H490', [502, 240], { on: 1, wait: '@smaller' }) + h.photo(520, 200, 114, 72, { on: 1, now: ['1@smaller'], wait: '@smaller' }) + h.txt(520, 382, '300 pixels', { on: 1, wait: '@smaller' });
    s += h.ar('M652,240 H698', [710, 240], { on: 3, wait: '@one' }) + h.photo(730, 224, 40, 26, { on: 3, now: ['2@small', '3@bill'], wait: '@one' }) + h.txt(692, 382, '100 pixels', { on: 3, now: ['3@pixels'], wait: '@one' }, { s: h.bold });
    s += h.ar('M790,240 H872', [884, 240], { on: 3, wait: '@asked' }) + h.net(1010, 230, 1.05, 'd9', { on: 0, now: ['3@asked', '5@model'] }, 'Model') + h.line('M85,424 H1184', { on: 0 });
    s += h.msg(85, 476, ['What is the amount?'], { on: 3, now: ['3@amount'], wait: '@asked' }, { fill: '#DCE5F4' }) + h.ar('M360,500 H456', [468, 500], { on: 5, wait: '@model' });
    s += h.dash(486, 464, 330, 76, { on: 5, wait: '@say' }) + h.txt(651, 510, 'I cannot read the bill', { on: 5, wait: '@say' }, { a: 'middle' }) + h.dash(854, 464, 330, 76, { on: 5, wait: '@bill' }) + h.txt(1019, 510, 'An amount', { on: 5, wait: '@bill' }, { a: 'middle' }) + h.tag('Your guess?', 834, 596, { on: 4, now: ['4@guess'], wait: '@guess' });
    return { s: s };
  };
})();
