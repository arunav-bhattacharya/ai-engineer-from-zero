/* Steps 1 to 8: the choice, the two kinds, the weights, the taxi and the car, the pairs, the license, the gap. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, KATE = k.CAST.Kate, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };
  // the file with the weights
  t.file = function (x, y, w, h, title, o) { return t.paper(x, y, w, h, title, '#5E9698', o); };
  var NUM = ['0.12  -0.87', '1.04   0.33', '-0.56  0.09'];

  S[1] = function () {
    var s = t.home('Kate', ['1@kate', '7@kate']), X = 690, W = 494;
    s += t.win(X, 112, W, 200, 'Dispute tool', 'code', { on: 0, now: ['1@tool', '2@tool'] }) + t.txt(X + 26, 206, 'Dispute of a card payment', { on: 1, wait: '@card' }) + part([0, 1].map(function (i) { return '<path d="M' + (X + 28) + ',' + (236 + i * 24) + ' h' + [420, 180][i] + '" stroke="#B9C5DA" stroke-width="7" stroke-linecap="round"/>'; }).join(''), KP({ on: 1, wait: '@disputes' })) + t.tag('A language model?', X + 350, 286, { on: 2, now: ['2@model'], wait: '@model' });
    s += t.card(X, 340, 238, ['Pay a vendor', 'for each call'], { on: 3, now: ['3@pay'], wait: '@pay' }, '#6E86AB') + t.card(X + 256, 340, 238, ['Download', 'free, on her Mac'], { on: 4, now: ['4@download', '5@free'], wait: '@download' }, GREEN);
    s += t.txt(X, 490, 'What can break', { on: 6, wait: '@break' }, B) + [['Data rule', '@rule'], ['License', '@license'], ['Budget', '@budget']].map(function (q, i) { return t.block(X + i * 168, 508, 158, 52, q[0], '#F4E2DD', RED, { on: 6, now: ['6' + q[1]], wait: q[1] }); }).join('') + t.tag('How does Kate decide?', X + W / 2, 606, { on: 7, now: ['7@decide', 8], wait: '@how' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', Y = 340;
    s += part('<path d="M96,' + Y + ' H1184" stroke="#D5DAE5" stroke-width="2"/>', KP({ on: 0 })) + t.txt(96, 134, 'A closed model', { on: 0, now: ['1@closed'] }, B) + t.laptop(130, 166, 180, { on: 0, now: ['3@kate'] }, text(220, 228, 'Kate', MB));
    s += t.rack(1020, 150, { on: 0, now: ['1@model', '2@servers'] }) + t.txt(1070, 312, 'The vendor', { on: 2, wait: '@servers' }, MID) + t.net(890, 216, .8, 'c2', { on: 0, now: ['2@stays', '4@claude'] }, 0) + t.txt(890, 312, 'Claude', { on: 4, wait: '@claude' }, MB);
    s += t.ar('M350,196 H790', [802, 196], { on: 3, wait: '@sends' }) + part('<rect x="484" y="176" width="150" height="40" rx="8" fill="#DCE5F4"/>' + text(559, 204, 'her text', MID), KP({ on: 3, wait: '@text' })) + t.ar('M806,248 H366', [354, 248], { on: 3, wait: '@summary' }, GREEN, { a: 180 }) + part('<rect x="484" y="228" width="150" height="40" rx="8" fill="#E6EFE6"/>' + text(559, 256, 'a summary', MID), KP({ on: 3, wait: '@summary' }));
    s += t.txt(96, 384, 'Open weights', { on: 0, now: ['5@open'] }, B) + t.file(840, 384, 344, 206, 'Weights', { on: 5, wait: '@weights', now: ['5@weights', '6@weights', '7@file'] }) + part(NUM.map(function (q, i) { return k.mono(866, 486 + i * 34, q); }).join(''), KP({ on: 6, wait: '@numbers' }));
    s += t.ar('M826,490 H386', [374, 490], { on: 7, wait: '@downloads' }, GREEN, { a: 180 }) + part('<rect x="505" y="470" width="190" height="40" rx="8" fill="#E6EFE6"/>' + text(600, 498, 'one download', MID), KP({ on: 7, wait: '@one' })) + t.laptop(130, 420, 180, { on: 0, now: ['7@kate', '8@laptop'] }, '') + part(text(220, 482, 'Kate', MB), KP({ on: 0, off: '8@fits' })) + t.net(220, 474, .56, 'o2', { on: 8, wait: '@fits' }, 0);
    s += t.tag('About 4 billion numbers', 600, 570, { on: 8, now: ['8@four'], wait: '@four' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('c2', mv, [L(3, '@api')]); } } };
  };

  S[3] = function () {
    var s = '';
    s += t.block(96, 146, 200, 64, 'Text', '#DCE5F4', '#8DA3C4', { on: 0, now: ['1@text'] }) + t.ar('M306,178 H348', [360, 178], { on: 1, wait: '@turns' }) + t.block(374, 146, 180, 64, 'Numbers', '#fff', '#AEB8CB', { on: 1, now: ['1@numbers'], wait: '@numbers' }) + t.txt(588, 188, '\u00d7', { on: 1, wait: '@multiplies' }, { a: 'middle', s: 'font-size:34px;font-weight:650' });
    s += t.block(624, 146, 200, 64, 'Weights', '#E6EFE6', GREEN, { on: 0, now: ['1@weights', '3@weights', '7@weights'] }) + t.ar('M834,178 H888', [900, 178], { on: 1, wait: L(1, '@weights') + 500 }) + t.block(914, 146, 270, 64, 'Answer', '#DCE5F4', '#8DA3C4', { on: 1, wait: L(1, '@weights') + 500 });
    s += t.tag('The program: free for everybody', 380, 252, { on: 2, now: ['2@program'], wait: '@program' }) + t.tag('The part that matters', 760, 252, { on: 3, now: ['3@only'], wait: '@only' });
    s += t.win(96, 306, 700, 300, 'Ollama on her Mac', 'chat', { on: 0, now: ['4@mac'] }) + t.tag('Network: off', 670, 330, { on: 5, now: ['5@off'], wait: '@off' }) + part(k.msg(0, 384, ['What is a card dispute?'], { fill: '#DCE5F4', right: 772 }).s, KP({ on: 5, wait: '@ask' })) + part('<rect x="120" y="452" width="440" height="122" rx="12" fill="#E6EFE6"/>' + [0, 1, 2].map(function (i) { return '<path d="M142,' + (482 + i * 30) + ' h' + [380, 340, 250][i] + '" stroke="#A9C0AC" stroke-width="7" stroke-linecap="round"/>'; }).join(''), KP({ on: 6, wait: '@reply' })) + t.ok(590, 512, { on: 6, wait: '@arrives' }) + t.net(700, 500, .62, 'n3', { on: 0, now: ['4@test'] }, 0) + t.txt(700, 580, 'the weights', { on: 0 }, MID);
    s += t.who(KATE, 1000, 480, 1.7, { on: 0, now: ['7@whoever'] }, { pose: 'phone' }, 0) + t.tag('Holds the weights', 1000, 540, { on: 7, now: ['7@holds'], wait: '@holds' }) + t.tag('Can run the model', 1000, 590, { on: 7, now: ['7@run'], wait: '@run' });
    return { s: s };
  };

  var C = { x: 388, y: 392, f: 1.36 };
  S[4] = function () {
    var a = function (u, v) { return t.at(C, u, v); }, tx = a(-108, 26), own = a(104, 26), kp = a(24, -32), X = 760, W = 424;
    var s = t.pic('StopStreet', C.x, C.y, C.f, { on: 0 }) + t.pic('Taxi', tx[0], tx[1], 1.42, { on: 0, now: ['2@taxi', '3@car'] }, {}, [54, 26]) + t.pic('Car', own[0], own[1], 1.42, { on: 0, now: ['4@car'] }, { c: 'blue' }, [54, 26]) + part(k.halo(kp[0], kp[1], 38, 18) + draw('Figure', kp[0], kp[1], 1.36, Object.assign({}, KATE)), KP({ on: 0, now: ['1@kate', '5@she'] })) + t.tag('Kate', kp[0] - 10, kp[1] + 84, { on: 0, now: ['1@kate'] });
    s += t.tag('Taxi', tx[0] + 10, 176, { on: 2, now: ['2@taxi'], wait: '@taxi' }) + t.tag('Her own car', 610, 330, { on: 4, now: ['4@own'], wait: '@own' });
    s += t.paper(X, 116, W, 220, 'Taxi', '#748D72', { on: 1, now: ['3@company'], wait: '@choice' }) + t.txt(X + 26, 216, 'She pays for each ride', { on: 2, wait: '@pays' }) + t.txt(X + 26, 258, 'The car is not hers', { on: 3, wait: '@belongs' }) + t.txt(X + 26, 300, 'The company knows the trip', { on: 3, wait: '@knows' });
    s += t.paper(X, 366, W, 220, 'Her own car', '#6E86AB', { on: 4, now: ['4@own', '5@key'], wait: 0 }) + t.txt(X + 26, 466, 'She holds the key', { on: 5, wait: '@holds' }) + t.txt(X + 26, 508, 'She pays for the garage', { on: 5, wait: '@garage' }) + t.txt(X + 26, 550, 'and for the repairs', { on: 5, wait: '@repairs' });
    s += part(draw('Keys', X + 366, 436, 1.4, {}), KP({ on: 5, wait: '@key' }));
    return { s: s };
  };

  S[5] = function () {
    var s = t.txt(270, 130, 'Her way to work', { on: 0 }, B) + t.txt(740, 130, 'Her model', { on: 0 }, B), rows = [['The taxi', 'Closed model, pay for each call', '@closed', '@taxi', ['#DCE5F4', '#8DA3C4']], ['Her own car', 'Model with open weights', '@model', '@car', ['#E6EFE6', GREEN]], ['The key', 'The file with the weights', '@file', '@key', ['#E6EFE6', GREEN]], ['The papers of the car', 'The license', '@license', '@papers', ['#F1F3F7', '#8793AC']], ['Trips that nobody sees', 'Data that stays on her laptop', '@data', '@trips', ['#F1F3F7', '#8793AC']]];
    rows.forEach(function (q, i) {
      var y = 188 + i * 98, x = 170, pic = i < 2 ? draw(i ? 'Car' : 'Taxi', x, y + 20, .92, { c: 'blue' }) : i === 2 ? draw('Keys', x, y - 14, 1.0, {}) : i === 3 ? '<rect x="' + (x - 26) + '" y="' + (y - 34) + '" width="52" height="68" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/><path d="M' + (x - 16) + ',' + (y - 18) + ' h32 M' + (x - 16) + ',' + (y - 4) + ' h32 M' + (x - 16) + ',' + (y + 10) + ' h20" stroke="#B9C5DA" stroke-width="5" stroke-linecap="round"/>' : '<path d="M' + (x - 34) + ',' + (y + 20) + ' q14,-44 34,-20 t34,-20" fill="none" stroke="#8DA3C4" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/><circle cx="' + (x - 34) + '" cy="' + (y + 20) + '" r="7" fill="' + NAVY + '"/><circle cx="' + (x + 34) + '" cy="' + (y - 20) + '" r="7" fill="' + GREEN + '"/>';
      s += part(pic, KP({ on: 0 })) + t.block(270, y - 30, 290, 60, q[0], '#fff', '#AEB8CB', { on: 0, now: [(i + 1) + q[3]] }) + t.ar('M580,' + y + ' H702', [716, y], { on: i + 1, wait: Math.max(L(i + 1, q[2]), L(i + 1, q[3])) + 150 }) + t.block(740, y - 30, 444, 60, q[1], q[4][0], q[4][1], { on: i + 1, wait: q[2], now: [(i + 1) + q[2]] });
    });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 640, W = 544;
    s += t.file(96, 118, 300, 226, 'A free model', { on: 0, now: ['1@model', '5@download'] }) + part(NUM.map(function (q, i) { return k.mono(122, 222 + i * 38, q); }).join(''), KP({ on: 0 })) + t.ar('M246,360 V424', [246, 436], { on: 3, wait: '@product' }, NAVY, { a: 90 }) + t.block(96, 450, 300, 70, 'A product that she sells', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@product'], wait: '@product' }) + part(text(292, 410, '?', { s: 'font-size:34px;font-weight:650' }), KP({ on: 3, wait: '@sells', off: '4@license' })) + t.ltag('The license decides', 270, 400, { on: 4, now: ['4@license'], wait: '@license' });
    s += t.paper(X, 118, W, 402, 'Open source: the definition', '#84749B', { on: 0, now: ['6@definition'] }) + part(text(X + W / 2, 320, 'Is each free download open source?', MB), KP({ on: 0, off: '6@definition' }));
    s += [['The weights', 6, '@weights', 1], ['The code', 7, '@code', 0], ['Detail about the training data', 7, '@training', 0]].map(function (q, i) { var y = 244 + i * 72; return t.txt(X + 26, y, q[0], { on: q[1], wait: q[2] }, B) + (q[3] ? t.ok : t.no)(X + W - 60, y - 8, { on: q[1], wait: L(q[1], q[2]) + 500 }); }).join('') + t.txt(X + 26, 470, 'Often only the first part is there', { on: 7, wait: '@data' });
    s += t.tag('So this course says: open weights', 640, 590, { on: 8, now: ['8@open'], wait: '@open' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', W = 350, col = function (i, title, sub, c, rows, on, w, now) { var x = 96 + i * 369; return t.paper(x, 118, W, 344, title, c, { on: on, wait: w, now: now }) + t.txt(x + 26, 212, sub, { on: on, wait: w }, { c: 'k' }) + rows.map(function (q, j) { return (q[3] ? t.ok : t.no)(x + 42, 262 + j * 58, { on: q[1], wait: q[2] }) + t.txt(x + 68, 270 + j * 58, q[0], { on: q[1], wait: q[2] }); }).join(''); };
    s += col(0, 'Apache 2.0', 'gpt-oss, Gemma 4', GREEN, [['Change the model', 3, '@change', 1], ['Sell a product', 3, '@sell', 1], ['Keep the notices', 3, '@notices', 1]], 0, 0, ['2@apache']);
    s += col(1, 'Llama 4', 'its own license', '#84749B', [['Show the words', 5, '@words', 1], ['Very large company:', 6, '@large', 0]], 0, 0, ['4@llama']) + t.txt(96 + 369 + 68, 356, 'ask Meta', { on: 6, wait: '@separate' }) + t.tag('Built with Llama', 96 + 369 + 175, 418, { on: 5, now: ['5@built'], wait: '@built' });
    s += col(2, 'Some others', 'non-commercial', RED, [['No paid product', 7, '@paid', 0]], 0, 0, ['7@other']);
    s += t.block(300, 510, 320, 66, 'Read the license', '#DCE5F4', '#8DA3C4', { on: 0, now: ['8@read'] }) + t.ar('M632,543 H686', [698, 543], { on: 0 }) + t.block(712, 510, 280, 66, 'Write the code', '#fff', '#AEB8CB', { on: 0, now: ['8@write'] });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X0 = 150, Y0 = 560, px = function (m) { return X0 + m * 56; }, py = function (v) { return Y0 - v; }, f = function (m) { return 60 + m * 21; }, P = function (d) { var r = '', m; for (m = d; m <= 16; m++) r += (r ? ' L' : 'M') + px(m) + ',' + py(f(m - d) - (m % 3 ? 0 : 8)); return r; };
    s += part('<path d="M' + X0 + ',130 V' + Y0 + ' H1080" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linejoin="round"/>' + text(X0 + 16, 144, 'Score') + text(1080, Y0 + 36, 'Time', { a: 'end' }), KP({ on: 0 }));
    s += part('<path class="wire" pathLength="1" d="' + P(0) + '" fill="none" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/>', { on: 0, cls: 'draw keep' }) + t.txt(px(16) + 12, py(f(16)) - 14, 'Best closed', { on: 0 }, { a: 'end', s: 'font-weight:650' }) + part('<path class="wire" pathLength="1" d="' + P(4) + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linejoin="round"/>', { on: 1, cls: 'draw keep', wait: '@open' }) + t.txt(px(16) + 14, py(f(12)) + 34, 'Best open', { on: 1, wait: '@open' }, G);
    var y = py(f(10)), y2 = y;
    s += t.tag('How much quality does she give up?', 420, 190, { on: 1, now: ['1@quality'], wait: '@quality' }) + t.ar('M' + px(10) + ',' + y2 + ' H' + (px(14) - 20), [px(14) - 8, y2], { on: 3, wait: '@four' }, RED) + part('<circle cx="' + px(10) + '" cy="' + y + '" r="8" fill="' + NAVY + '" stroke="#fff" stroke-width="2"/><circle cx="' + px(14) + '" cy="' + y + '" r="8" fill="' + GREEN + '" stroke="#fff" stroke-width="2"/>', KP({ on: 3, wait: '@four' })) + t.tag('About 4 months', px(14) + 118, y + 36, { on: 3, now: ['3@four', '4@four'], wait: '@months' });
    s += t.tag('The same score', px(10) - 100, y - 34, { on: 4, now: ['4@scores'], wait: '@scores' }) + t.note(X0, 634, 'Epoch AI, May 2026: about 4 months on average. The lines are an example.', { on: 2, wait: '@epoch' });
    return { s: s };
  };
})();
