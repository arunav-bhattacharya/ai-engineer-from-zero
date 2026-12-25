/* Steps 1 to 8: one minute for the page, the order of the questions, the numbers. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, KA = k.CAST.Kate, ZO = k.CAST.Zoe;

  S[1] = function () {
    var s = '', X = 262, V = 400;
    s += t.person(KA, 160, 400, 2.1, { on: 0, now: ['1@kate', '3@run'] }, { pose: 'phone' }, 'Kate') + t.card(96, 508, 566, ['Kate looks for a person', 'who can build helpers with language models'], { on: 0, now: [1] }, C.blue);
    s += t.win(X, 104, V, 366, 'The repo of Zoe', 'code', { on: 2, now: ['2@repo'], wait: '@opens' }) + t.clock(160, 168, 40, .02, { on: 2, off: 4, now: ['2@minute'], wait: '@one' });
    [['README.md', C.navy], ['The code', C.grey], ['The tests', C.grey], ['The live demo', C.grey]].forEach(function (q, i) { s += t.srow(X, 218 + i * 62, V, q[1], q[0], { on: 2, now: i ? (i === 1 ? ['3@run', '3@read'] : []) : ['4@page'], wait: '@opens' }) + (i ? t.txt(X + V - 24, 218 + i * 62, 'closed', { on: 3, wait: '@not' }, { a: 'end', s: 'fill:#6B7690' }) : ''); });
    s += t.paper(724, 104, 460, 480, 'One page: the README', NAVY, { on: 4, now: ['4@page'], wait: '@reads' }) + t.ar('M672,210 H704', [716, 210], { on: 4, wait: '@reads' }) + t.clock(160, 168, 40, .5, { on: 4, wait: 0 });
    s += part(k.text(954, 390, '?', { a: 'middle', s: 'font-size:150px;font-weight:700;fill:#8DA3C4' }), KP({ on: 5, now: ['5@what'], wait: '@what' })) + t.tag('What must a stranger find?', 954, 500, { on: 5, now: [5, 6], wait: '@stranger' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 256, V = 400;
    s += t.person(ZO, 160, 330, 2.1, { on: 0, now: ['1@zoe'] }, { pose: 'stand' }, 'Zoe') + t.paper(X, 104, V, 366, 'The helper of Zoe', C.olive, { on: 0, now: ['1@helper'] });
    [['Questions about bills', 1, '@answers'], ['Prepares payments', 1, '@payments'], ['Tests', 2, '@tests'], ['Guards', 2, '@guards'], ['Traces', 2, '@traces']].forEach(function (q, i) { s += t.srow(X, 210 + i * 54, V, 'ok', q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += t.paper(740, 104, 300, 200, 'The first page', RED(), { on: 3, now: ['3@page'], wait: '@if' }) + t.srow(740, 226, 300, 'bad', 'No word about it', { on: 3, now: ['3@say'], wait: '@not' }) + t.person(KA, 1116, 330, 2.1, { on: 0, now: ['3@kate'] }, { pose: 'phone', flip: 1 }, 'Kate') + t.tag('She does not know it', 960, 440, { on: 3, now: ['3@know'], wait: '@kate' });
    s += t.paper(96, 510, 1088, 124, 'The test of the page', NAVY, { on: 4, now: ['4@test'], wait: '@test' }) + t.bar(124, 582, 620, 30, C.blue, { on: 5, wait: '@judge' }) + t.txt(764, 605, 'She can judge it in about 60 seconds', { on: 5, wait: '@judge' }, B);
    return { s: s };
  };
  function RED() { return C.red; }

  S[3] = function () {
    var s = '', X = 730, V = 454;
    s += t.street({ on: 0 }) + t.eat({ on: 0, now: ['1@restaurants', '3@kitchen'] }) + t.put(t.R, 'DoorBoard', 100, -8, { on: 0, now: ['2@board', '4@board', '6@board'] }) + t.who(t.R, 78, -44, KA, { on: 0, now: ['1@kate', '2@stands'] }, { pose: 'stand', flip: 0 });
    s += t.tag('Kate', 300, 612, { on: 0, now: ['1@kate'] }) + t.tag('Kitchen: closed to her', 480, 612, { on: 3, now: ['3@kitchen'], wait: '@kitchen' });
    s += t.paper(X, 104, V, 270, 'The board at the door', C.teal, { on: 4, now: ['2@reads'], wait: 0 });
    [['What they cook', 'soup and fish', '@cook'], ['How good it is', '92% happy guests', '@good'], ['What they do not have', 'no meat', '@not']].forEach(function (q, i) { s += t.row(X, 216 + i * 58, V, q[0], q[1], { on: 4, now: ['4' + q[2]], wait: q[2] }); });
    s += t.card(X, 412, V, ['No help on the board?', 'She goes to the next door'], { on: 5, now: ['5@next'], wait: '@help' }, C.red) + t.card(X, 526, V, ['Your README', 'is this board'], { on: 6, now: ['6@board'], wait: '@your' }, NAVY);
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 270, V = 914;
    s += t.person(KA, 164, 360, 2.2, { on: 0, now: ['1@questions'] }, { pose: 'phone' }, 'Kate') + t.paper(X, 104, V, 500, 'Her questions, and the parts of the page', NAVY, { on: 0, now: ['1@order'] });
    [['What is it?', 'Title, one sentence, "All data is fake"', 2, 0, '@title'], ['Does it work?', 'A short film of the screen', 3, 0, '@short'], ['How good is it?', 'Results', 4, 0, '@results'], ['Can I run it?', 'How it works, Run it', 5, '@works', '@commands'], ['Where does it fail?', 'Guardrails, Known limitations', 6, 0, '@guards'], ['At the end', 'Design decisions, Next steps', 7, 0, '@design']].forEach(function (q, i) {
      var y = 218 + i * 66; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 38) + '" width="' + (V - 24) + '" height="58" rx="9"/><circle cx="' + (X + 46) + '" cy="' + (y - 8) + '" r="18" fill="#DCE5F4"/>' + k.text(X + 46, y, String(i + 1), { a: 'middle', s: 'font-weight:650' }) + k.text(X + 82, y, q[0], B), KP({ on: q[2], now: [q[2]], wait: q[3] })) + t.txt(X + 380, y, q[1], { on: q[2], wait: q[4] });
    });
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 270, V = 500;
    s += t.person(KA, 164, 360, 2.2, { on: 0, now: ['1@readers'] }, { pose: 'phone' }, 'Kate') + t.win(X, 104, V, 500, 'The repo of Zoe', 'code', { on: 0, now: ['1@scroll', '2@screen'] });
    s += part('<path d="M' + (X + 2) + ',476 H' + (X + V - 2) + '" stroke="#C07F6E" stroke-width="2.5" stroke-dasharray="9 7"/>', KP({ on: 2, wait: '@first' })) + t.note(X + 24, 506, 'Below: only for a reader who scrolls', { on: 2, wait: '@first' }) + t.txt(X + 24, 556, 'Results, How it works, Run it ...', { on: 2, wait: '@first' }, { s: 'fill:#6B7690' });
    s += t.txt(X + 24, 200, 'Bill helper: answers and payments', { on: 3, now: ['3@summary'], wait: '@summary' }, B) + t.srow(X - 12, 246, V + 24, C.plum, 'All data is fake', { on: 3, now: ['3@fake'], wait: '@line' }) + part('<rect class="hl" x="' + (X + 18) + '" y="270" width="272" height="188" rx="14"/><rect x="' + (X + 24) + '" y="276" width="260" height="176" rx="10" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="2"/><circle cx="' + (X + 154) + '" cy="364" r="32" fill="#fff"/><path d="M' + (X + 145) + ',347 L' + (X + 172) + ',364 L' + (X + 145) + ',381 Z" fill="' + NAVY + '"/>', KP({ on: 3, now: ['3@film'], wait: '@film' }));
    s += t.txt(X + 310, 340, 'Live demo', { on: 4, now: ['4@demo'], wait: '@demo' }, B) + t.txt(X + 310, 374, 'wakes up in', { on: 4, wait: '@say' }) + t.txt(X + 310, 406, 'a minute', { on: 4, wait: '@say' });
    s += t.card(820, 104, 364, ['The first screen', 'title, fake data, film'], { on: 3, now: ['3@there'], wait: '@summary' }, NAVY) + t.card(820, 262, 364, ['The demo needs a minute', 'say it, or it looks broken'], { on: 4, now: ['4@say', '5@broken'], wait: '@minute' }, C.red) + t.card(820, 420, 364, ['Long text', 'its own page, with a link'], { on: 6, now: ['6@page'], wait: '@long' }, C.teal);
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 270, V = 420;
    s += t.person(KA, 164, 360, 2.2, { on: 0, now: ['1@kate', '2@she'] }, { pose: 'phone' }, 'Kate') + t.paper(X, 150, V, 330, 'A page', C.grey, { on: 0, now: ['1@page'] }) + t.txt(X + V / 2, 290, 'Accuracy', { on: 1, wait: '@accuracy' }, { a: 'middle', s: 'font-weight:650' }) + part(k.text(X + V / 2, 386, '92%', { a: 'middle', s: 'font-size:88px;font-weight:700;fill:' + NAVY }), KP({ on: 1, now: ['1@ninety', 3], wait: '@ninety' })) + t.tag('Why does she not believe it?', X + V / 2, 530, { on: 2, now: [2, 3], wait: 0 });
    [['Of how many cases?', 'The page does not say it', 4, '@cases'], ['Measured how?', 'The page does not say it', 5, '@measured'], ['Better than before?', 'The page does not say it', 6, '@better']].forEach(function (q, i) { s += t.card(770, 150 + i * 134, 414, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: 0 }, C.red); });
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 96, V = 500, Y = [230, 312, 394, 476], num = function (i, on, w) { return part('<circle cx="656" cy="' + (Y[i] - 8) + '" r="20" fill="' + NAVY + '"/>' + k.text(656, Y[i], String(i + 1), { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: on, now: [], wait: w })) + t.ar('M632,' + (Y[i] - 8) + ' H604', [596, Y[i] - 8], { on: on, wait: w }, NAVY, { a: 180 }); };
    s += t.paper(X, 104, V, 420, 'The results on the page of Zoe', C.teal, { on: 0, now: [] });
    [['Tasks', '23, with 3 trials each', 2, '@cases', 'How many cases, how many times'], ['All 3 trials pass', '96%', 3, '@number', 'What the number means'], ['The first run', '87%', 4, '@baseline', 'A baseline to compare with'], ['Version of the code', 'b27dbfe', 5, '@version', 'The version that the run tested']].forEach(function (q, i) {
      s += t.row(X, Y[i], V, q[0], q[1], { on: i === 1 ? 0 : q[2], now: [q[2]].concat(i === 1 ? ['1@number', 6] : []), wait: i === 1 ? 0 : q[3] }) + num(i, q[2], 0) + t.txt(696, Y[i], q[4], { on: q[2], wait: q[3] }, B);
    });
    s += t.note(X, 554, 'Example of the page: a run with recorded replies', { on: 0 }) + t.txt(696, 134, 'Beside each number', { on: 1, now: [], wait: '@four' }, { s: 'fill:#6B7690' }) + t.tag('Now the number says something', 900, 590, { on: 6, now: ['6@something'], wait: '@number' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 730, V = 454;
    s += t.street({ on: 0 }) + t.eat({ on: 0, now: [] }) + t.put(t.R, 'DoorBoard', 100, -8, { on: 0, now: ['1@board', 2] }) + t.who(t.R, 78, -44, KA, { on: 0, now: [3] }, { pose: 'think' }) + t.tag('Kate', 300, 612, { on: 0, now: [] });
    s += t.paper(X, 104, V, 226, 'Board: 92% happy guests', C.teal, { on: 2, now: ['2@happy'], wait: 0 }) + t.tag('Of how many?', X + 350, 206, { on: 3, off: 4, now: [3], wait: '@how' }) + t.txt(X + 24, 206, 'Only 12 guests', { on: 4, wait: '@twelve' }, B) + t.cells(X + 24, 226, 12, 11, GREEN, { on: 4, now: [], wait: '@twelve' }, 5, 29) + part('<rect x="' + (X + 24 + 11 * 34) + '" y="226" width="29" height="29" rx="6" fill="#C07F6E"/>', KP({ on: 4, wait: '@bad' })) + t.txt(X + 24, 300, 'One bad soup: 8 points', { on: 4, wait: '@eight' }, { s: 'font-weight:650;fill:#8C3B2B' });
    s += t.paper(X, 362, V, 176, 'Your test: 23 tasks', NAVY, { on: 5, now: ['5@test', '6@tasks'], wait: '@test' }) + t.cells(X + 24, 440, 23, 22, C.blue, { on: 6, now: [], wait: '@tasks' }, 3.6, 14) + part('<rect x="' + (X + 24 + 22 * 17.6) + '" y="440" width="14" height="14" rx="6" fill="#C07F6E"/>', KP({ on: 6, wait: '@one' })) + t.txt(X + 24, 504, 'One task: about 4 points', { on: 6, wait: '@four' }, B) + t.tag('Say that the test is small', X + V / 2, 580, { on: 7, now: [7], wait: '@say' });
    return { s: s };
  };
})();
