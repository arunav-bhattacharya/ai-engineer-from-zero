/* Steps 1 to 10: the wrong label, the office of Kate, the three tools, the eval, the late fee, facts and habits. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L;
  // the new colleague of Kate: he works in the story and has no name
  var COL = { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'curly', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  var MATE = { top: '#A394B8', topD: '#84749B', hair: '#2B2523', cut: 'crop', skin: '#8A5F47', skinD: '#744D38', wears: 'jumper', pants: '#465069', pantsD: '#394259' };
  var R = { x: 400, y: 402, f: 1.8, n: 'Study', U: 92, V: 60, o: { tone: 'blue' } };

  // step 1: the message of Kate and the wrong label
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Kate', app: 'Pay River', x: 262, y: 104, w: 380, h: 500, nx: 160, ny: 480 });
    s += C.who({ on: 0, now: ['1@kate', '3@she'] }) + C.win({ on: 0 }) + C.q(186, ['I paid a bill twice.', 'Please send one back.'], { on: 1, wait: '@please' });
    s += t.net(850, 240, .95, 'n1', { on: 2, now: ['2@bot'], wait: '@bot' }, 'Ticket bot') + t.ar('M656,222 H736', [748, 222], { on: 2, wait: '@reads' });
    s += t.ar('M952,240 H1006', [1018, 240], { on: 2, wait: '@gives' }) + t.sheet(1028, 192, 156, 96, { on: 2, now: ['2@label'], wait: '@gives' }, 'fill:#F4E2DD;stroke:' + RED) + t.txt(1106, 230, 'Label', { on: 2, wait: '@gives' }, { a: 'middle', c: 'k' }) + t.txt(1106, 264, 'late fee', { on: 2, wait: '@wrong' }, { a: 'middle', s: t.BADT.s }) + t.no(1184, 194, { on: 2, wait: L(2, '@wrong', 300) });
    s += t.ar('M1106,300 V414', [1106, 426], { on: 3, wait: '@goes' }, NAVY, { a: 90 }) + t.card(992, 438, 192, ['Team for', 'late fees'], { on: 3, now: ['3@place'], wait: '@wrong' }, RED);
    s += t.card(724, 438, 192, ['Team for', 'refunds'], { on: 3, wait: '@wrong' }, GREEN) + t.tag('No ticket here', 820, 580, { on: 3, wait: '@waits', now: ['3@waits'] });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('n1', mv, [L(2, '@reads')]); } } };
  };

  // step 2: one in five, and the idea of a teammate
  S[2] = function () {
    var s = t.txt(96, 134, 'Five refund tickets', { on: 0 }, B), i;
    for (i = 0; i < 5; i++) { var x = 96 + i * 220, bad = i === 3; s += t.sheet(x, 158, 200, 118, { on: 0, now: bad ? ['1@alone', '2@wrong'] : [] }) + t.txt(x + 20, 198, 'Refund ticket', { on: 0 }) + part('<rect x="' + (x + 16) + '" y="218" width="168" height="42" rx="8" fill="' + (bad ? '#F4E2DD' : '#E6EFE6') + '"/>' + text(x + 34, 247, bad ? 'late fee' : 'refund', bad ? t.BADT : t.GOODT) + (bad ? k.xmark(x + 162, 239) : k.tick(x + 160, 240)), KP({ on: 2, wait: L(2, '@refund', i * 110) })); }
    s += t.tag('1 of 5 is wrong', 856, 312, { on: 2, now: ['2@wrong'], wait: '@wrong' });
    s += t.person(MATE, 170, 548, 1.45, { on: 0, now: ['3@teammate'] }, {}, 'A teammate') + t.msg(240, 420, ['Let us train a model', 'on our old tickets.'], { on: 3, now: ['3@train'], wait: '@train' }, { fill: '#F0EDE6' });
    s += t.card(560, 408, 250, ['The slowest fix', 'and the most expensive'], { on: 4, now: ['4@slowest', '4@expensive'], wait: '@slowest' }, RED).replace('width="250"', 'width="300"').replace('width="262"', 'width="312"') + t.ar('M502,458 H534', [546, 458], { on: 4, wait: '@slowest' });
    s += t.tag('What do you fix first?', 1040, 430, { on: 5, now: ['5@first', '6@question'], wait: '@first' }) + t.tag('When is training right?', 1040, 494, { on: 5, now: ['5@training', '6@question'], wait: '@training' });
    return { s: s };
  };

  // step 3: the colleague and the three trays
  S[3] = function () {
    var s = '', X = 756, W = 428, wrong = [['blue', 2, 0], ['sage', 3, 1], ['sand', 1, 0]], right = [['blue', 3, 0], ['sage', 2, 0], ['sand', 1, 0]], d = [6, 0];
    s += t.room(R, { on: 0 });
    s += t.thing(R, 'SortDesk', d[0], d[1], 0, { on: 0, now: ['2@colleague'], off: '3@goes' }, { who: COL, trays: wrong }, 52) + t.thing(R, 'SortDesk', d[0], d[1], 0, { on: 3, now: ['4@he'], off: '4@list', wait: '@goes' }, { who: COL, trays: right }, 52) + t.thing(R, 'SortDesk', d[0], d[1], 0, { on: 4, now: ['5@he'], wait: '@list' }, { who: COL, trays: right, list: 1 }, 52);
    s += t.who(R, -68, -22, KA, { on: 0, now: ['1@kate', '3@she', '5@she'] }) + part(label(264, 606, 'Kate', t.at(R, -68, -22, -2), {}), { on: 0, now: ['1@kate', '3@she', '5@she'] }) + t.tag('New colleague', 610, 606, { on: 2, now: ['2@colleague', '4@he'], wait: '@colleague' });
    s += t.tag('A bill in the wrong tray', X + 150, 152, { on: 2, now: ['2@wrong'], off: 3, wait: '@wrong' });
    s += t.num(X + 6, 142, '1', { on: 3, wait: '@rule' }) + t.card(X + 40, 112, W - 40, ['One clear rule', 'An amount to pay: blue tray'], { on: 3, now: ['3@rule', '3@blue'], wait: '@rule' }, '#8DA3C4');
    s += t.num(X + 6, 278, '2', { on: 4, wait: '@list' }) + t.card(X + 40, 248, W - 40, ['The price list', 'He looks there first'], { on: 4, now: ['4@list', '4@looks'], wait: '@list' }, '#5E9698');
    s += t.num(X + 6, 414, '3', { on: 5, wait: '@course' }, RED) + t.card(X + 40, 384, W - 40, ['A course of some weeks', 'Slow and expensive', 'Only if he still makes mistakes'], { on: 5, now: ['5@course', '5@mistakes'], wait: '@course' }, RED);
    return { s: s };
  };

  // step 4: the three tools
  S[4] = function () {
    var s = '', X = 96, W = 470;
    s += t.win(X, 112, W, 262, 'The call to the model', 'code', { on: 0, now: [] }) + t.net(900, 226, 1.05, 'n4', { on: 0, now: ['4@model'] }, 0) + part(label(900, 344, 'The model'), { on: 0, off: '4@train', now: ['3@model'] }) + t.tag('A trained model', 900, 344, { on: 4, now: ['4@itself'], wait: '@train' }) + t.ar('M580,226 H772', [786, 226], { on: 0 });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="174" width="' + (W - 28) + '" height="84" rx="10"/><rect x="' + (X + 20) + '" y="180" width="' + (W - 40) + '" height="72" rx="8" fill="#DCE5F4"/>' + text(X + 38, 210, 'Prompt', B) + text(X + 38, 240, 'Give each ticket one label.'), KP({ on: 2, now: ['2@prompt', '2@send'], wait: '@prompt' }));
    s += part('<rect class="hl" x="' + (X + 14) + '" y="270" width="' + (W - 28) + '" height="84" rx="10"/><rect x="' + (X + 20) + '" y="276" width="' + (W - 40) + '" height="72" rx="8" fill="#DCE9E8"/>' + text(X + 38, 306, 'Found text', B) + text(X + 38, 336, 'Rules of Pay River for refunds'), KP({ on: 3, now: ['3@text'], wait: '@text' }));
    [['Rules', '#5E9698'], ['Fees', '#5E9698'], ['Help', '#5E9698']].forEach(function (q, i) { s += part(k.page(X + 60 + i * 66, 510, 1.25, '#9CC0C0'), KP({ on: 3, wait: '@read' })); });
    s += t.txt(X + 126, 582, 'Your documents', { on: 3, wait: '@read' }, { a: 'middle' }) + t.ar('M' + (X + 240) + ',470 V396', [X + 240, 384], { on: 3, wait: '@finds' }, NAVY, { a: -90 }) + t.tag('Your code', X + 340, 446, { on: 3, now: ['3@code'], wait: '@code' });
    for (var i = 0; i < 5; i++) s += part(k.page(804 + i * 48, 510, 1.05, '#D9A598'), KP({ on: 4, wait: L(4, '@examples', i * 90) }));
    s += t.txt(900, 582, 'Your own examples', { on: 4, wait: '@examples' }, { a: 'middle' }) + t.ar('M900,466 V384', [900, 372], { on: 4, wait: '@train' }, NAVY, { a: -90 });
    s += t.tag('1 Prompt', X + 62, 412, { on: 2, off: 3, now: ['2@changes'], wait: '@changes' }) + t.tag('RAG', X + 52, 446, { on: 3, now: ['3@rag'], wait: '@rag' }) + t.tag('Fine-tuning', 1090, 446, { on: 4, now: ['4@fine'], wait: '@fine' });
    return { s: s };
  };

  // step 5: each tool and its thing in the office
  S[5] = function () {
    var s = t.txt(96, 134, 'In the office of Kate', { on: 0 }, B) + t.txt(700, 134, 'In the ticket bot', { on: 0 }, B), y = [232, 388, 544], o = function (n, w) { return { on: n, wait: w || 0, now: [n + '@' + ['prompt', 'rag', 'fine'][n - 2], n + '@' + ['rule', 'list', 'course'][n - 2]] }; };
    s += t.line('M96,310 H1184 M96,466 H1184', { on: 0 }, '#E3E0D9');
    s += t.obj('Figure', 134, y[0] + 46, 1.3, { on: 0, now: ['2@she'] }, KA) + t.obj('Figure', 212, y[0] + 46, 1.3, { on: 0, now: ['2@him'] }, Object.assign({ flip: 1 }, COL)) + t.msg(264, y[0] - 38, ['An amount to pay:', 'blue tray'], { on: 2, now: ['2@rule'], wait: '@rule' }, { fill: '#DCE5F4' });
    s += t.obj('SortDesk', 166, y[1] + 30, 1, { on: 3, now: ['3@he'], wait: '@price' }, { who: COL, list: 2, trays: [] }, 46) + t.txt(300, y[1] + 8, 'Price list', { on: 3, wait: '@price' }, B);
    s += t.obj('TeacherDesk', 134, y[2] + 36, 1.05, { on: 4, now: ['4@course'], wait: '@course' }, { who: MATE, h: 3 }, 40) + t.obj('Figure', 226, y[2] + 50, 1.2, { on: 4, now: ['4@colleague'], wait: '@course' }, Object.assign({ flip: 1 }, COL)) + t.txt(300, y[2] + 8, 'A course', { on: 4, wait: '@course' }, B);
    [['Prompt', 'What you send', '#8DA3C4', 2, '@prompt', '@rule'], ['RAG', 'What it can read', '#5E9698', 3, '@rag', '@price'], ['Fine-tuning', 'The model itself', RED, 4, '@fine', '@course']].forEach(function (q, i) {
      s += t.card(700, y[i] - 47, 270, [q[0], q[1]], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, q[2]) + t.ar('M' + (i ? 460 : 524) + ',' + y[i] + ' H672', [686, y[i]], { on: q[3], wait: L(q[3], q[5], 250) });
    });
    s += t.tag('1 minute', 1080, y[0], { on: 5, now: ['5@minute'], wait: '@minute' }) + t.tag('Weeks', 1080, y[2], { on: 5, now: ['5@weeks'], wait: '@weeks' });
    return { s: s };
  };

  // step 6: the eval, then a better prompt
  S[6] = function () {
    var s = '', X = 96, W = 560, Q4 = [['I paid a bill twice.', 'refund'], ['Why did I pay 35 dollars?', 'late fee'], ['Send my money back.', 'refund'], ['I cannot log in.', 'login']], Z = 720, V = 464;
    s += t.paper(X, 112, W, 366, 'Eval: test tickets', '#5E9698', { on: 0, now: ['1@eval', '2@eval'] }) + t.txt(X + 24, 204, 'Ticket', { on: 0 }, { c: 'k' }) + t.txt(X + 336, 204, 'Right label', { on: 0 }, { c: 'k' });
    Q4.forEach(function (q, i) { var y = 254 + i * 56; s += t.row(X, y, W, q[0], '', { on: 2, wait: L(2, '@tickets', i * 160) }) + t.txt(X + 336, y, q[1], { on: 2, wait: L(2, '@labels', i * 160) }, B); });
    Q4.forEach(function (q, i) { var y = 246 + i * 56; s += i ? t.ok(X + 512, y, { on: 2, wait: L(2, '@score', i * 130) }) : t.no(X + 512, y, { on: 2, off: '6@repairs', wait: '@score' }) + t.ok(X + 512, y, { on: 6, wait: '@repairs' }); });
    s += part(label(0, 526, 'Score: 3 of 4', null, { left: X }), { on: 2, off: '6@repairs', now: ['2@score', '3@helped'], wait: '@score' }) + part(label(0, 526, 'Score: 4 of 4', null, { left: X }), { on: 6, now: ['6@repairs'], wait: '@repairs' }) + t.note(X, 588, 'Example tickets', { on: 2, wait: '@tickets' });
    s += t.paper(Z, 112, V, 290, 'Prompt', '#8DA3C4', { on: 4, now: ['4@prompt'] }) + [['Rule', 'money back: label refund', '@rule'], ['Reason', 'another team pays it back', '@reason'], ['Example', 'I paid a bill twice: refund', '@example']].map(function (q, i) { return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (182 + i * 70) + '" width="' + (V - 24) + '" height="66" rx="8"/>' + text(Z + 26, 210 + i * 70, q[0], B) + text(Z + 26, 238 + i * 70, q[1]), KP({ on: 5, now: ['5' + q[2]], wait: q[2] })); }).join('');
    s += t.tag('Did it help?', X + 300, 526, { on: 3, off: '6@repairs', now: ['3@helped'], wait: '@know' }) + t.tag('Minutes, and no training', Z + 170, 448, { on: 6, now: ['6@minutes'], wait: '@minutes' });
    s += t.person(KA, 950, 400, 2, { on: 0, off: 4, now: [] }, {}, 'Kate');
    return { s: s };
  };

  // step 7: the hidden cost, and the order
  S[7] = function () {
    var s = '', y = 214;
    s += t.txt(96, 134, 'After you train a model', { on: 0 }, B) + t.net(206, y, .72, '', { on: 0, now: [] }, 'Model of the vendor') + t.ar('M300,' + y + ' H372', [386, y], { on: 0 }) + t.net(480, y, .72, '', { on: 0, now: ['1@fine'] }, 'Your trained model');
    s += t.ar('M574,' + y + ' H678', [692, y], { on: 2, wait: '@replaces' }) + t.net(790, y, .72, '', { on: 2, now: ['2@replaces', '2@model'], wait: '@replaces' }, 'A new model') + t.no(548, 160, { on: 2, wait: L(2, '@replaces', 500) }) + t.ar('M884,' + y + ' H980', [994, y], { on: 2, wait: '@train' }, RED) + t.card(1004, 168, 180, ['Train again', 'pay again'], { on: 2, now: ['2@again'], wait: '@train' }, RED);
    [['1', 'Prompt', 'minutes', 70, '#8DA3C4'], ['2', 'RAG', 'one document', 130, '#5E9698'], ['3', 'Fine-tuning', 'slowest', 220, RED]].forEach(function (q, i) { var x = 96 + i * 370, W = 348; s += t.card(x, 580 - q[3], W, [], { on: 0 }, q[4]).replace(/height="26"/, 'height="' + q[3] + '"').replace(/height="38"/, 'height="' + (q[3] + 12) + '"').replace(/v6"/, 'v' + (q[3] - 20) + '"') + t.num(x + 42, 580 - q[3] + 35, q[0], { on: 0 }, i ? '#8793AC' : NAVY) + t.txt(x + 76, 580 - q[3] + 43, q[1] + ': ' + q[2], { on: 0 }, B); });
    s += t.tag('Start here', 270, 616, { on: 3, now: ['3@cheapest'], wait: '@cheapest' });
    return { s: s };
  };

  // step 8: the late fee
  S[8] = function () {
    var s = '', a = 210, b = 470;
    s += t.paper(96, 118, 330, 172, 'Fees of Pay River', '#5E9698', { on: 0, now: ['1@late', '5@fact', '6@document'] }) + t.txt(120, 218, 'Late fee', { on: 0 }) + t.txt(402, 218, '35 dollars', { on: 0, off: '1@twenty' }, { a: 'end', s: t.bold }) + t.txt(402, 218, '25 dollars', { on: 1, wait: '@twenty' }, { a: 'end', s: t.GOODT.s }) + t.txt(120, 262, 'A fact can change', { on: 5, wait: '@facts' }, { c: 'k' });
    s += t.tag('Train the bot on the new fee?', 640, 380, { on: 3, off: '4@no', now: [3], wait: '@training' });
    s += t.ar('M440,204 H534', [548, 204], { on: 6, wait: '@rag' }) + t.net(640, 200, .8, 'n8a', { on: 6, now: ['6@rag'], wait: '@rag' }, 'RAG: same model') + t.ar('M740,200 H820', [834, 200], { on: 6, wait: '@answer' }, GREEN) + t.msg(846, 174, ['The late fee is 25 dollars.'], { on: 6, now: ['6@new'], wait: '@answer' }, { fill: '#E1ECE2' });
    for (var i = 0; i < 4; i++) s += part(k.page(150 + i * 58, 476, 1.15, '#D9A598'), KP({ on: 0 }));
    s += t.txt(238, 546, 'Old examples: 35 dollars', { on: 0 }, { a: 'middle' }) + t.ar('M396,476 H534', [548, 476], { on: 0 }) + t.net(640, 466, .8, 'n8b', { on: 0, now: ['4@no', '7@model'] }, 'Trained model');
    s += t.no(730, 400, { on: 4, off: 7, wait: L(4, '@no', 500) }) + t.ar('M740,466 H820', [834, 466], { on: 7, wait: '@old' }, RED) + t.msg(846, 440, ['The late fee is 35 dollars.'], { on: 7, now: ['7@fee'], wait: '@old' }, { fill: '#F4E2DD' }) + t.tag('Each change: train again', 1000, 546, { on: 7, now: ['7@change'], wait: '@each' });
    return { s: s };
  };

  // step 9: a new price list
  S[9] = function () {
    var s = '', X = 756, W = 428;
    s += t.room(R, { on: 0 }) + t.thing(R, 'SortDesk', 6, 0, 0, { on: 0, off: '3@new', now: ['2@colleague'] }, { who: COL, trays: [], list: 2, listC: '#C3CAD8' }, 52) + t.thing(R, 'SortDesk', 6, 0, 0, { on: 3, now: ['3@list', '3@he', '4@he'], wait: '@new' }, { who: COL, trays: [], list: 2, listC: '#2C4273' }, 52);
    s += t.who(R, -68, -22, KA, { on: 0, now: ['1@kate', '2@she', '3@she'] }) + part(label(264, 606, 'Kate', t.at(R, -68, -22, -2), {}), { on: 0, now: ['1@kate', '2@she', '3@she'] }) + t.tag('New colleague', 610, 606, { on: 0, now: ['2@colleague', '3@he', '4@he'] });
    s += t.paper(X, 112, W, 186, 'Price list', '#5E9698', { on: 0, now: ['1@prices', '3@list'] }) + t.txt(X + 24, 212, 'Small box', { on: 0 }) + t.txt(X + 24, 260, 'Large box', { on: 0 }) + [['12 dollars', '14 dollars', 212], ['20 dollars', '23 dollars', 260]].map(function (q) { return t.txt(X + W - 24, q[2], q[0], { on: 0, off: '3@new' }, { a: 'end', s: t.bold }) + t.txt(X + W - 24, q[2], q[1], { on: 3, wait: '@new' }, { a: 'end', s: t.GOODT.s }); }).join('');
    s += t.note(X, 330, 'Example numbers', { on: 0 }) + t.card(X, 366, W, ['A new course'], { on: 2, now: ['2@course'], wait: '@course' }, RED) + t.no(X + W - 34, 396, { on: 2, wait: L(2, '@course', 300) });
    s += t.card(X, 466, W, ['In his head: 12 dollars', 'He can still say the old price'], { on: 4, now: ['4@heart', '4@say'], wait: '@old' }, RED);
    return { s: s };
  };

  // step 10: a habit
  S[10] = function () {
    var s = '', X = 96, W = 440, Z = 620, V = 564;
    s += t.paper(X, 112, W, 312, 'A habit: the same in every reply', '#84749B', { on: 0, now: ['1@label', '2@habit', '2@every'] }) + [['A fixed set of labels', 'refund', '@labels'], ['A format', '2 sentences', '@format'], ['A tone', 'calm', '@tone']].map(function (q, i) { return t.row(X, 220 + i * 66, W, q[0], q[1], i ? { on: 3, now: ['3' + q[2]], wait: q[2] } : { on: 0, now: ['1@label', '3@labels'] }); }).join('');
    s += t.card(Z, 112, 250, ['1 Better prompt', 'rule and example'], { on: 5, now: ['5@prompt', '6@prompt'], wait: '@prompt' }, '#8DA3C4') + t.card(Z + 314, 112, 250, ['2 Eval', 'still a gap?'], { on: 6, now: ['6@eval', '6@gap'], wait: '@eval' }, '#5E9698') + t.ar('M' + (Z + 262) + ',159 H' + (Z + 290), [Z + 304, 159], { on: 6, wait: '@eval' });
    s += t.card(Z + 314, 290, 250, ['3 Training', 'teaches the habit'], { on: 4, now: ['4@training', '6@train'], wait: '@training' }, RED) + t.ar('M' + (Z + 439) + ',220 V266', [Z + 439, 280], { on: 6, wait: '@gap' }, NAVY, { a: 90 });
    s += t.card(X, 480, 500, ['RAG', 'changes what the model knows'], { on: 0, now: ['7@rag', '7@knows'] }, '#5E9698') + t.card(Z + 24, 480, 540, ['Fine-tuning', 'changes how the model behaves'], { on: 0, now: ['8@fine', '8@behaves'] }, RED);
    return { s: s };
  };
})();
