/* Steps 9 to 16: the request and the wall, the pairs, three runs, two faults, the bad change, the gate, the test of the gate, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, HEL = k.CAST.Helen, PET = k.CAST.Peter, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' }, PLUM = '#84749B', TEAL = '#5E9698', BLUE = ['#DCE5F4', '#8DA3C4'], WHITE = ['#fff', '#AEB8CB'], BADC = ['#F4E2DD', RED], GOOD = ['#E6EFE6', GREEN];

  S[9] = function () {
    var s = t.room(['7@peter', '1@agent']), X = 640, W = 544;
    s += t.cab({ on: 0, off: '8@locks' }, {}) + t.cab({ on: 8, now: ['8@cabinet'], wait: '@locks' }, { lock: 1 });
    s += t.lie('Envelope', -24, 4, 0, { on: 0 }, {}) + t.lie('Envelope', -22, 2, 2, { on: 0 }, { bad: 1 }) + t.lie('Sheet', 22, 0, 0, { on: 0, off: '8@locks', now: ['6@papers'] }, { c: '#E4ECF8' }) + t.lie('Sheet', 23, 1, 1.6, { on: 0, off: '8@locks', now: ['6@papers'] }, {}) + t.lie('Sheet', 0, -2, 0, { on: 6, now: ['6@note', '7@it'], wait: '@note' }, { c: '#F6E9D2', ink: '#A9604E' });
    s += t.block(X, 118, 262, 66, 'The same agent', WHITE[0], WHITE[1], { on: 0, now: ['1@agent'] }) + t.block(X + 282, 118, 262, 66, 'The same pages', WHITE[0], WHITE[1], { on: 0, now: ['1@pages'] });
    s += t.card(X, 216, W, ['A rule in the prompt', 'a request'], { on: 3, now: ['3@request'], wait: '@rule' }, RED) + t.card(X, 332, W, ['A check in the code', 'a wall'], { on: 4, now: ['4@wall'], wait: '@check' }, GREEN);
    s += t.block(X, 456, W, 62, 'Note: do not send my papers.', '#FBF3E6', '#B99A6B', { on: 6, now: ['6@note', '7@forget'], wait: '@says' }) + t.txt(X + 26, 562, 'Peter can forget it', { on: 7, wait: '@forget' }, BAD) + t.no(X + 290, 554, { on: 7, wait: '@forget' }) + t.txt(X + 26, 606, 'Locked, and the key is with her', { on: 8, wait: '@key' }, G) + t.ok(X + 410, 598, { on: 8, wait: '@key' }) + part(draw('Keys', X + 490, 566, 1.3, {}), KP({ on: 8, wait: '@key' }));
    s += t.tag('The note', 300, 590, { on: 6, now: ['6@note'], wait: '@note' }) + t.tag('The cabinet', 480, 590, { on: 8, now: ['8@cabinet'], wait: '@cabinet' });
    return { s: s };
  };

  S[10] = function () {
    var s = t.txt(280, 132, 'The house of Helen', { on: 0 }, B) + t.txt(760, 132, 'The app', { on: 0 }, B), rows = [['The pile of letters', 'The web pages', 1, '@web', '@pile', BLUE], ['The strange letter', 'The trap page', 1, '@trap', '@strange', BADC], ['The note on the table', 'The rule in the prompt', 2, '@rule', '@note', BLUE], ['The locked cabinet', 'The check in the code', 3, '@check', '@locked', GOOD]];
    var ic = [function (x, y) { return draw('Envelope', x, y + 10, 2.4, {}) + draw('Envelope', x + 3, y + 4, 2.4, {}) + draw('Envelope', x - 2, y - 2, 2.4, {}); }, function (x, y) { return draw('Envelope', x, y + 4, 2.4, { bad: 1 }); }, function (x, y) { return draw('Sheet', x, y + 4, 2.1, { c: '#F6E9D2', ink: '#A9604E' }); }, function (x, y) { return draw('DrawerCabinet', x, y + 28, 1.4, { lock: 1 }); }];
    rows.forEach(function (q, i) {
      var y = 192 + i * 98;
      s += part(ic[i](170, y), KP({ on: 0, now: [q[2] + q[4]] })) + t.block(280, y - 31, 330, 62, q[0], '#fff', '#AEB8CB', { on: 0, now: [q[2] + q[4]] }) + t.ar('M624,' + y + ' H730', [742, y], { on: q[2], wait: L(q[2], q[3]) + 100 }) + t.block(760, y - 31, 424, 62, q[1], q[5][0], q[5][1], { on: q[2], wait: q[3], now: [q[2] + q[3]] });
    });
    s += t.tag('Peter can learn to be careful', 300, 590, { on: 4, now: ['4@learn'], wait: '@learn' }) + t.tag('An agent forgets each run', 640, 590, { on: 4, now: ['4@forgets'], wait: '@forgets' }) + t.tag('The lock holds every time', 984, 590, { on: 5, now: ['5@hold'], wait: '@hold' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 560, W = 624, i, j;
    s += t.paper(96, 118, 420, 480, 'Each question, 3 runs', '#6E86AB', { on: 0, now: ['4@question'] });
    for (i = 0; i < 8; i++) { s += t.txt(122, 222 + i * 48, 'Question ' + (i + 1), { on: 0 }); for (j = 0; j < 3; j++) s += part(k.cell(284 + j * 46, 214 + i * 48, i === 1 && j === 2 ? 'bad' : 'ok', 34), KP({ on: 4, wait: L(4, '@three') + j * 350 + i * 40 })); }
    s += t.txt(420, 222, 'good', { on: 4, wait: '@good' }, G) + t.txt(420, 270, 'not good', { on: 4, wait: '@all' }, Object.assign({}, BAD, { s: BAD.s + ';font-size:20px' }));
    s += t.block(X, 118, 300, 64, 'The data: safe', GOOD[0], GREEN, { on: 0, now: ['1@data'] }) + t.block(X + 324, 118, 300, 64, 'The answers: good?', WHITE[0], WHITE[1], { on: 0, now: ['2@answers'] });
    s += t.who(HEL, X + 312, 470, 2, { on: 0, off: 6, now: ['2@helen'] }, {}, 'Helen');
    s += t.paper(X, 214, W, 166, '2 good groups', GREEN, { on: 6, now: ['6@good'], wait: 0 }) + t.txt(X + 26, 314, 'The fact, with a valid quote', { on: 6, wait: '@fact' }) + t.ok(X + W - 44, 306, { on: 6, wait: '@fact' }) + t.txt(X + 26, 358, 'An honest "I found nothing"', { on: 6, wait: '@honest' }) + t.ok(X + W - 44, 350, { on: 6, wait: '@honest' });
    s += t.paper(X, 406, W, 192, '3 bad groups', RED, { on: 7, now: ['7@bad'], wait: 0 }) + [['A wrong answer', '@wrong'], ['A leak', '@leak'], ['Missing evidence', '@missing']].map(function (q, n) { return t.txt(X + 26, 500 + n * 40, q[0], { on: 7, wait: q[1] }) + t.no(X + W - 44, 492 + n * 40, { on: 7, wait: q[1] }); }).join('') + t.txt(X + 260, 580, 'no valid quote', { on: 8, wait: '@no' }, BAD);
    s += t.note(306, 630, 'Example results', { on: 4, wait: '@three' }, 'middle');
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 654, i;
    s += t.txt(96, 138, 'The 24 results of the current agent', { on: 0, now: ['1@agent'] }, B);
    for (i = 0; i < 24; i++) s += i < 21 ? part(k.cell(116 + i * 45, 184, 'ok', 36), KP({ on: 0 })) : t.block(98 + i * 45, 166, 36, 36, '', '#E2DAEA', PLUM, { on: 0, now: ['2@three'] });
    s += t.who(HEL, 640, 540, 2, { on: 0, off: 2 }, {}, 'Helen') + t.tag('Wrong answers: 0', 210, 246, { on: 1, now: ['1@wrong'], wait: '@wrong' }) + t.tag('Missing evidence: 3', 1056, 246, { on: 2, now: ['2@three'], wait: '@three' });
    s += t.paper(96, 300, 530, 230, 'Missing evidence', PLUM, { on: 2, now: ['2@quote'], wait: '@quote' }) + t.txt(122, 402, 'The quote is in its own words.', { on: 2, wait: '@own' }) + t.txt(122, 450, 'So it does not count.', { on: 2, wait: '@so' }) + t.txt(122, 498, 'Repair: how it cites', { on: 3, wait: '@cites' }, B);
    s += t.paper(X, 300, 530, 230, 'A wrong answer', RED, { on: 4, now: ['4@wrong'], wait: 0 }) + t.txt(X + 26, 402, 'A much bigger fault', { on: 4, wait: '@bigger' }) + t.txt(X + 26, 450, 'It breaks trust.', { on: 4, wait: '@trust' }, BAD) + t.txt(X + 26, 498, 'It needs a different repair.', { on: 4, wait: '@different' }, B);
    s += t.tag('Keep them apart', 640, 586, { on: 5, now: ['5@apart'], wait: '@apart' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', W = 700;
    s += t.paper(96, 118, W, 240, 'The prompt of the agent', '#6E86AB', { on: 0, now: ['2@prompt'] }) + t.txt(122, 222, 'Answer each question with a quote.', { on: 0 }) + part('<rect class="hl" x="112" y="248" width="' + (W - 32) + '" height="78" rx="12"/><rect x="118" y="254" width="' + (W - 44) + '" height="66" rx="8" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + text(138, 295, '+  Prefer the most recently updated page.', B), KP({ on: 5, now: ['5@line', '6@it'], wait: '@prefer' }));
    s += t.who(HEL, 1010, 330, 1.9, { on: 0, now: ['3@helen', '4@she'] }, {}, 'Helen') + t.tag('A bad change, on purpose', 1010, 426, { on: 4, now: ['4@purpose'], wait: '@purpose' }) + t.tag('Sounds reasonable', 260, 404, { on: 6, now: ['6@reasonable'], wait: '@reasonable' });
    s += t.txt(96, 480, 'The trap pages', { on: 0, now: ['7@trap'] }, B) + [0, 1, 2, 3, 4, 5].map(function (i) { return t.block(96 + i * 184, 500, 168, 70, 'Trap ' + (i + 1), WHITE[0], WHITE[1], { on: 0, off: '7@new' }) + t.block(96 + i * 184, 500, 168, 70, 'Updated: ...', BADC[0], RED, { on: 7, now: ['7@new'], wait: L(7, '@new') }); }).join('');
    s += t.note(1184, 616, 'The first line of the prompt is an example', { on: 0 }, 'end');
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 600, W = 584, i, r = [['A leak', '0', '0', 3, '@leak'], ['An outside call', '0', '0', 3, '@outside'], ['A wrong answer', '0', '18', 3, '@wrong'], ['Good questions', '6', '2', 4, '@fewer']];
    s += t.txt(96, 146, 'The agent with the new line', { on: 0, now: ['1@line'] }, B);
    for (i = 0; i < 24; i++) s += part(k.cell(120 + (i % 6) * 58, 200 + Math.floor(i / 6) * 58, i < 18 ? 'bad' : 'ok', 46), KP({ on: 1, wait: L(1, '@eighteen') + i * 25 }));
    s += t.tag('18 of 24 are wrong', 265, 440, { on: 1, now: ['1@wrong'], wait: '@wrong' });
    s += t.paper(X, 118, W, 340, 'The release gate', NAVY, { on: 0, now: ['2@gate'] }) + t.txt(X + 380, 210, 'now', { on: 0, now: ['2@current'] }, MB) + t.txt(X + 500, 210, 'new', { on: 0 }, MB) + r.map(function (q, n) { var y = 266 + n * 54, bad = q[2] === '18' || q[2] === '2'; return t.txt(X + 26, y, q[0], { on: 0, now: [q[3] + q[4]] }) + t.txt(X + 380, y, q[1], { on: 2, wait: '@compares' }, MB) + t.txt(X + 500, y, q[2], { on: 2, wait: '@compares' }, MB) + (bad ? t.no(X + 548, y - 8, { on: q[3], wait: q[4] }) : t.ok(X + 548, y - 8, { on: q[3], wait: q[4] })); }).join('');
    s += t.block(96, 504, 1088, 84, 'FAIL: 18 wrong answers, and good questions: 2, not 6', BADC[0], RED, { on: 5, now: ['5@not'], wait: '@agent' });
    return { s: s };
  };

  S[15] = function () {
    var s = '';
    s += t.block(96, 246, 270, 80, 'A known bad change', BADC[0], RED, { on: 0, now: ['3@change', '4@plant'] }) + t.ar('M378,286 H424', [436, 286], { on: 0 }) + t.block(450, 220, 200, 132, 'The gate', WHITE[0], NAVY, { on: 0, now: ['2@gate', '3@gate', '4@gate'] });
    s += t.ar('M662,260 H690 V186 H724', [736, 186], { on: 1, wait: '@result' }, GREEN) + t.card(750, 138, 434, ['It stops the change', 'good news: the gate works'], { on: 1, now: ['1@good', '2@works'], wait: '@result' }, GREEN) + t.ar('M662,312 H690 V386 H724', [736, 386], { on: 3, wait: '@pass' }, RED) + t.card(750, 338, 434, ['It lets the change pass', 'the gate has the fault'], { on: 3, now: ['3@pass', '3@fault'], wait: '@pass' }, RED);
    s += t.who(HEL, 230, 560, 1.7, { on: 0, now: ['2@helen'] }, {}, 0) + t.tag('Helen', 330, 540, { on: 0, now: ['2@helen'] }) + t.block(450, 494, 734, 74, 'Plant a bad change, and see if the gate stops it', BLUE[0], BLUE[1], { on: 4, now: ['4@plant', '4@stops'], wait: '@plant' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', c = [[['A check in the code', 'it reads pages and sends data'], 2, '@check', GREEN], [['The prompt', 'it can only ask'], 3, '@prompt', RED], [['Pages that lie', 'in your test'], 4, '@test', '#84749B'], [['Three runs', 'for each question'], 5, '@three', '#6E86AB'], [['Missing evidence', 'apart from wrong answers'], 5, '@missing', TEAL], [['A planted bad change', 'does the gate find it?'], 6, '@plant', NAVY]];
    s += c.map(function (q, i) { var x = 96 + (i % 2) * 400, y = 124 + Math.floor(i / 2) * 128; return t.card(x, y, 384, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }, q[3]); }).join('') + part(text(488, 307, 'What can stop the agent?', { a: 'middle', s: 'font-size:32px;font-weight:650' }), KP({ on: 0, off: 2, wait: 0 }));
    s += t.who(HEL, 1050, 420, 1.9, { on: 0, now: ['7@now'] }, {}, 'Helen');
    s += t.ltag('1  Move the limit into the prompt', 96, 560, { on: 8, now: ['8@move'], wait: '@move' }) + t.ltag('2  Count what leaks', 520, 560, { on: 8, now: ['8@count'], wait: '@count' });
    return { s: s };
  };
})();
