/* Steps 1 to 9: the full page, the two holes, five cases, the credit, the five parts, eight points, the driving test, who is who, the two halves. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, ZOE = k.CAST.Zoe, TEAL = '#5E9698', PLUM = '#84749B';
  t.ASK = { top: '#6F7F8F', topD: '#5A6875', hair: '#3A2C26', cut: 'short', wears: 'blazer', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };
  t.FIVE = ['Assumptions', 'Flow', 'Tests', 'Failures', 'Cost']; t.COL = [TEAL, NAVY, GREEN, RED, PLUM];
  // the line of twenty minutes. to: the part that is used
  t.min20 = function (x, y, w, op) { var i, s = t.line('M' + x + ',' + y + ' h' + w, '#C3CAD8', 8, op); for (i = 0; i < 5; i++) s += t.dot(x + w * i / 4, y, 9, '#8DA3C4', op) + t.txt(x + w * i / 4, y + 42, i * 5 + (i === 4 ? ' min' : ''), op, { a: 'middle' }); return s; };

  // step 1: the page is full, and two parts are not there
  S[1] = function () {
    var s = '', X = 400, W = 480, bx = [[430, 190, 'diff'], [590, 190, 'model'], [750, 190, 'notes'], [430, 290, 'queue'], [590, 290, 'logs'], [750, 290, 'cache'], [430, 390, 'retry'], [590, 390, 'store'], [750, 390, 'user']];
    s += t.person(ZOE, 150, 330, 1.6, o(0, 0, ['1@zoe', '4@zoe']), {}, 'Zoe') + t.person(t.ASK, 290, 330, 1.6, o(0, 0, ['1@interviewer', '3@interviewer']), { flip: 1 }, 'Interviewer') + t.msg(96, 424, ['Design an assistant', 'that reviews code.'], o(2, 0, ['2@assistant']), { fill: '#EEF1F7' });
    s += t.paper(X, 112, W, 476, 'The page of Zoe', NAVY, o(0, 0, ['6@drawing'])) + bx.map(function (b, i) { return t.chip(b[0], b[1], 112, b[2], 'q', i ? o(5, L(5, i < 2 ? '@arrow' : '@more') + i * 130) : o(2, '@code', ['5@box']), { h: 56, mid: 1 }) + (i % 3 < 2 ? t.ar('M' + (b[0] + 116) + ',' + (b[1] + 28) + ' h26', [b[0] + 155, b[1] + 28], o(5, L(5, '@arrow') + i * 130)) : ''); }).join('') + t.txt(X + W / 2, 550, 'the page is full', o(6, '@full'), { a: 'middle', s: t.bold });
    s += t.clock(1036, 220, 92, 20, o(0, 0, ['3@timer', '6@timer'])) + t.txt(1036, 350, '20 minutes', o(3, '@twenty'), { a: 'middle', s: t.bold }) + ['How do you test it?', 'What does it cost?'].map(function (q, i) { return t.chip(906, 396 + i * 84, 278, q, 'bad', o(7, i ? '@costs' : '@tests', i ? ['7@costs'] : ['7@tests']), { h: 62, mid: 1 }); }).join('');
    return { s: s, dy: 6 };
  };

  // step 2: two parts that show judgment
  S[2] = function () {
    var s = '', X = 96;
    s += t.person(ZOE, 180, 350, 1.8, o(0, 0, ['2@zoe']), {}, 'Zoe') + [['Tests', 'how you know that it works', GREEN], ['Cost', 'a number for one review', PLUM]].map(function (q, i) { return t.paper(330 + i * 436, 112, 418, 156, q[0], q[2], o(0, 0, ['1@parts'])) + t.txt(356 + i * 436, 212, q[1], o(0)); }).join('') + t.tag('A reviewer looks here first', 757, 312, o(1, '@reviewer', ['1@first']));
    s += t.sheet(X, 430, 1088, 160, o(0)) + t.min20(180, 500, 920, o(0)) + t.tag('Where do the minutes go?', 757, 390, o(2, '@how', ['2@twenty', '2@minutes']));
    return { s: s, dy: 6 };
  };

  // step 3: five cases and a talk
  S[3] = function () {
    var s = '', X = 96, C = ['Fact check', 'Incident', 'Code review', 'Workflow', 'Docs bot'];
    s += t.person(ZOE, 170, 280, 1.4, o(0, 0, ['1@zoe', '3@she']), {}, 'Zoe') + t.tag('What to say, and what not', 480, 160, o(1, '@choose', ['1@choose'])) + t.tag('This needs its own practice', 480, 230, o(2, '@practice', ['2@practice'])) + t.clock(1070, 214, 84, 20, o(0, 0, ['3@timer'])) + t.txt(860, 222, '20 minutes each', o(3, '@same'), { a: 'middle', s: t.bold });
    s += C.map(function (c, i) { return t.chip(X + i * 178, 380, 164, c, 'q', o(i ? 3 : 0, i ? L(3, '@five') + i * 180 : 0, ['3@cases'].concat(i === 2 ? ['4@one'] : [])), { h: 84, mid: 1 }); }).join('') + t.chip(X + 5 * 178 + 10, 380, 188, 'Talk, 10 min', 'a', o(4, '@talk', ['4@talk']), { h: 84, mid: 1 });
    s += t.sheet(X, 500, 1088, 90, o(0)) + t.txt(122, 554, '5 × 20 + 10 = 110 minutes', o(5, '@hundred'), B) + [0, 1, 2].map(function (i) { return t.chip(620 + i * 180, 520, 166, 'session ' + (i + 1), i < 2 ? 'sum' : 'off', o(5, L(5, '@splits') + i * 250), { h: 50, mid: 1, dash: i === 2 }); }).join('');
    return { s: s, dy: 6 };
  };

  // step 4: two cases from before
  S[4] = function () {
    var s = '', X = 96, col = function (x, a, b, w) { return t.paper(x, 112, 524, 180, a, TEAL, o(0, 0, ['1@cases'])) + t.txt(x + 26, 216, b, o(2, w), B) + t.txt(x + 26, 256, 'from an earlier lesson', o(1, '@earlier')); };
    s += col(X, 'Incident', 'a bad model update', '@bad') + col(660, 'Docs bot', 'a bot that writes documentation', '@bot');
    s += t.sheet(X, 330, 524, 180, o(0)) + t.txt(122, 384, 'A good design is there', o(3, '@good'), B) + t.chip(122, 416, 300, 'counts here, one time', 'a', o(3, '@counts', ['3@counts']), { h: 60, mid: 1 }) + t.ok(560, 446, o(3, '@counts')) + t.sheet(660, 330, 524, 180, o(0)) + t.txt(686, 384, 'Only a finished lesson', o(4, '@finished'), B) + t.chip(686, 416, 300, 'does not count', 'bad', o(4, '@count', ['4@count']), { h: 60, mid: 1 }) + t.no(1124, 446, o(4, '@count'));
    s += t.clock(330, 578, 34, 20, o(5, '@clock')) + t.tag('The clock is the hard part', 560, 578, o(5, '@clock', ['5@hard']));
    return { s: s, dy: 2 };
  };

  // step 5: the five parts
  S[5] = function () {
    var s = '', X = 330, W = 854, R = [['60 reviews a day', 3, '@assumptions'], ['the steps, in order', 4, '@flow'], ['how you know that it works', 5, '@tests'], ['what breaks, and what happens then', 6, '@breaks'], ['a price for one review', 7, '@cost']];
    s += t.person(ZOE, 180, 350, 1.8, o(0, 0, ['1@zoe']), {}, 'Zoe') + t.paper(X, 112, W, 480, 'The shape of each design', NAVY, o(0, 0, ['1@shape', '2@same'])) + t.FIVE.map(function (p, i) { var y = 190 + i * 78; return k.part('<rect class="hl" x="' + (X + 14) + '" y="' + y + '" width="' + (W - 28) + '" height="66" rx="10"/><rect x="' + (X + 26) + '" y="' + (y + 12) + '" width="8" height="42" rx="4" fill="' + t.COL[i] + '"/>' + k.text(X + 54, y + 41, (i + 1) + '. ' + p, B), t.KP(i ? o(2, L(2, '@five') + i * 200, [R[i][1] + R[i][2]]) : o(0, 0, [R[i][1] + R[i][2]]))) + t.txt(X + 310, y + 41, R[i][0], o(R[i][1], L(R[i][1], R[i][2]) + 300)); }).join('');
    return { s: s, dy: 6 };
  };

  // the sheet with the points. p: the points, the times
  t.points = function (x, y, w, title, c, rows, op) { return t.paper(x, y, w, 90 + rows.length * 62, title, c, op) + rows.map(function (r, i) { var Y = y + 76 + i * 62; return t.txt(x + 26, Y + 33, r[0], o(0), B) + (r[2] ? t.chip(x + w - 100, Y, 74, r[1], r[3] || 'a', r[2], { h: 50, mid: 1 }) : ''); }).join(''); };
  // step 6: eight points
  S[6] = function () {
    var s = '', X = 96, Y = 640;
    s += t.points(X, 112, 500, 'The sheet of the script', NAVY, t.FIVE.map(function (f, i) { return [f, i === 4 ? '0' : '2', i === 4 ? o(4, '@nothing', ['4@cost', '7@empty']) : o(1, L(1, '@two') + i * 220, []), i === 4 ? 'bad' : 'a']; }), o(0, 0, ['1@script']));
    s += t.paper(Y, 112, 544, 190, 'The rule', TEAL, o(0, 0, ['2@passes'])) + t.txt(Y + 26, 212, 'up to 2 points for each part', o(1, '@points')) + t.txt(Y + 26, 260, 'pass: 7 of 10', o(2, '@seven', ['2@seven']), B);
    s += t.paper(Y, 336, 544, 196, 'The design of Zoe', RED, o(0, 0, ['4@zoe'])) + t.txt(Y + 26, 450, '8 of 10', o(4, '@eight'), { s: 'font-size:38px;font-weight:650' }) + t.tag('Does it pass?', Y + 380, 440, o(5, 0, ['5@pass'], 6)) + t.chip(Y + 270, 408, 220, 'fails', 'bad', o(6, 0, ['6@fails']), { h: 62, mid: 1 }) + t.txt(Y + 26, 504, 'one empty part is enough', o(7, '@empty'), B);
    s += t.tag('Pass, or not?', Y + 272, 572, o(3, 0, ['3@guess'], 5)) + t.note(X, 556, 'Real score of the script, with no cost part', o(4, '@eight'));
    return { s: s, dy: 14 };
  };

  // step 7: the driving test
  var R = { x: 400, y: 372, f: 1.42 };
  t.DRIVE = ['Start', 'Speed', 'Signs', 'Park', 'Mirror'];
  S[7] = function () {
    var s = '', X = 780;
    s += t.room('StopStreet', { x: R.x, y: R.y, f: R.f, U: 176, V: 52 }, o(0)) + t.thing('Car', R, -6, 22, o(0, 0, ['3@drove', '3@parked']), { c: 'blue' }, 0, 50) + t.who(R, -96, -30, ZOE, o(0, 0, ['1@zoe', '4@she', '6@she']), {}) + t.who(R, 122, -30, t.ASK, o(0, 0, ['2@examiner']), { flip: 1 });
    s += t.tag('Zoe', 200, 470, o(0, 0, ['1@zoe'])) + t.tag('The examiner', 330, 560, o(0, 0, ['2@examiner'])) + t.clock(660, 180, 60, 20, o(0, 0, ['2@twenty']));
    s += t.points(X, 112, 404, 'The sheet', NAVY, t.DRIVE.map(function (f, i) { return [f, i === 4 ? '0' : '2', i === 4 ? o(4, '@mirror', ['4@mirror'], '6@look') : o(3, L(3, i === 3 ? '@parked' : '@drove') + (i === 3 ? 0 : i * 160)), i === 4 ? 'bad' : 'a']; }), o(0, 0, ['2@sheet'])) + t.chip(X + 304, 436, 74, '2', 'a', o(6, '@look', ['6@look']), { h: 50, mid: 1 });
    s += t.tag('Failed, with 8 good points', X + 202, 556, o(5, '@failed', ['5@failed'], 6)) + t.tag('Each look aloud: passed', X + 202, 556, o(6, '@aloud', ['6@aloud', '6@passed']));
    return { s: s, dy: 6 };
  };

  // step 8: who is who
  S[8] = function () {
    var s = '', X = 96, W = 440, Y = 744;
    s += t.paper(X, 112, W, 400, 'The driving test', TEAL, o(0, 0, ['1@drive'])) + t.DRIVE.map(function (f, i) { return t.chip(X + 24, 190 + i * 62, W - 48, f, i === 4 ? 'bad' : 'w', o(0, 0, i === 4 ? ['2@mirror'] : ['1@sheet']), { h: 50 }); }).join('');
    s += t.paper(Y, 112, W, 400, 'The design', NAVY, o(0, 0, ['1@design'])) + ['Assumptions', 'Flow', 'Failures', 'Tests', 'Cost'].map(function (f, i) { return t.chip(Y + 24, 190 + i * 62, W - 48, f, i > 2 ? 'bad' : 'w', i ? o(1, L(1, '@five') + i * 160, i > 2 ? ['2@' + ['tests', 'cost'][i - 3]] : ['1@parts']) : o(0), { h: 50 }); }).join('');
    s += t.ar('M548,300 H720', [732, 300], o(1, '@design')) + t.txt(640, 284, 'the same', o(1, '@same'), { a: 'middle' }) + t.ar('M548,463 H720', [732, 463], o(2, '@tests'), RED) + t.txt(640, 412, 'easy', o(2, '@easy'), { a: 'middle', s: t.bold }) + t.txt(640, 444, 'to forget', o(2, '@forget'), { a: 'middle', s: t.bold });
    s += t.person(t.ASK, 130, 606, .82, o(0, 0, ['4@examiner']), {}, 0) + t.txt(170, 582, 'The examiner = the script', o(4, '@script'), B) + t.txt(508, 582, 'it finds only words', o(5, '@words')) + t.tag('Same parts, same order', 1010, 574, o(6, '@same', ['6@same', '6@order']));
    return { s: s };
  };

  // step 9: two halves
  S[9] = function () {
    var s = '', X = 96, W = 524, Y = 660, c = function (x, ti, col, rows, on, w, now) { return t.paper(x, 212, W, 350, ti, col, o(0, 0, now)) + rows.map(function (r, i) { return t.chip(x + 200, 300 + i * 80, W - 226, r, on === 4 ? 'q' : 'a', o(on, L(on, w) + i * 250), { h: 60, mid: 1 }); }).join(''); };
    s += t.person(ZOE, 140, 184, .95, o(0, 0, ['1@zoe', '3@she']), {}, 0) + t.tag('What comes first?', 330, 148, o(2, '@first', ['2@first'], 3)) + t.tag('First: who does which work', 380, 148, o(3, 0, ['3@work']));
    s += c(X, 'The model: language', NAVY, ['read a text', 'write a comment', 'write a summary'], 4, '@language', ['3@model', '4@model']) + t.net(196, 420, .9, 'm9', o(0, 0, ['4@model']), 0) + c(Y, 'Code: the exact work', GREEN, ['add up the totals', 'compare with a table', 'run the tests'], 5, '@exact', ['3@code', '5@code']) + t.txt(760, 440, '{ }', o(0, 0, ['5@code']), { a: 'middle', s: 'font-size:60px;font-weight:650' });
    return { s: s, dy: 14 };
  };
})();
