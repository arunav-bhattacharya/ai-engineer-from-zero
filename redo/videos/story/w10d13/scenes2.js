/* Steps 9 to 15: two ideas, no winner, the approval, the canary, the licence again, the repair, the rules. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, ZOE = k.CAST.Zoe, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#B98D5E', OLIVE = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, LINE = '#E3E0D9';
  t.EXAM = { top: '#6E86AB', topD: '#566D92', hair: '#8A8F9B', cut: 'short', wears: 'blazer', skin: '#E9C4A4', skinD: '#CFA685', pants: '#465069', pantsD: '#394259' };

  S[9] = function () {
    var s = '', X = 96, c = 500;
    s += t.sheet(X, 112, 1088, 474, { on: 0, now: [] }) + t.txt(X + 24, 154, 'The prompt', { on: 0 }, B) + t.txt(c, 154, 'Choice set', { on: 0 }, B) + t.txt(1160, 154, 'Result', { on: 0 }, { a: 'end', s: t.bold }) + t.line('M96,178 H1184 M96,314 H1184 M96,450 H1184', { on: 0 }, LINE);
    [['One example', 'for each queue', 19, '19', 0, 0, 1, '@nineteen', 'current', 2, '@current', ['1@version', '2@current']], ['A friendlier tone', 'the same rules', 19, '19', 4, '@friendlier', 5, '@nineteen', 'not better', 5, '@same', ['4@first', '5@same']], ['Without one line', '"other" when not sure', 16, '16', 6, '@removes', 7, '@sixteen', 'worse', 7, '@only', ['6@second', '7@sixteen']]].forEach(function (q, i) {
      var y = 178 + i * 136; s += part('<rect class="hl" x="104" y="' + (y + 8) + '" width="1072" height="120" rx="10"/>', KP({ on: 0, now: q[11] })) + t.txt(X + 24, y + 60, q[0], { on: 0 }, B) + t.txt(X + 24, y + 96, q[1], { on: 0 }) + t.squares(c, y + 34, 20, 10, q[2], { on: q[6], wait: q[7] }, 30) + t.txt(c + 380, y + 76, q[3], { on: q[6], wait: q[7] }, B) + t.txt(1160, y + 76, q[8], { on: q[9], wait: q[10] }, { a: 'end', s: i ? t.BADT.s : t.GOODT.s });
    });
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 96, W = 640, Z = 780, V = 404;
    s += t.paper(X, 112, W, 340, 'The record of round 2', BLUE, { on: 0, now: ['2@writes', '8@record'] }) + t.row(X, 226, W, 'Current prompt', 'stays', { on: 0, now: ['1@current'] }) + t.row(X, 280, W, 'Friendlier tone', '19: changes nothing', { on: 2, now: ['3@tone'], wait: '@writes' }) + t.row(X, 334, W, 'Without the "other" line', '16: the line is useful', { on: 2, now: ['3@other'], wait: '@win' }) + part('<rect class="hl" x="' + (X + 12) + '" y="372" width="' + (W - 24) + '" height="50" rx="8"/>' + k.mono(X + 24, 404, 'result: no improvement, v2 stays'), KP({ on: 2, now: ['7@improvement'], wait: '@care' }));
    s += t.sheet(X, 488, W, 104, { on: 4, now: ['4@next'] }) + t.txt(X + 24, 530, 'The next person reads the record', { on: 4 }, B) + t.txt(X + 24, 568, 'and does not lose an afternoon', { on: 4, wait: '@lose' });
    s += t.sheet(Z, 112, V, 480, { on: 0, now: ['5@holdout', '6@sealed'] }) + t.txt(Z + 24, 154, 'Holdout: 20 messages', { on: 0 }, B) + t.squares(Z + 56, 186, 20, 5, 0, { on: 0 }, 52).replace(/#F0D5CC/g, '#E4EAF5').replace(/#D3A294/g, '#B9C9E2') + t.lock(Z + 202, 480, 1.8, { on: 0 }) + t.txt(Z + 202, 564, 'closed, it keeps its value', { on: 5, wait: '@closed' }, BM);
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 96;
    s += t.card(X, 150, 280, ['The version that won', '19 of 20, choice set'], { on: 0, now: ['1@version'] }, TEAL) + t.ar('M390,197 H436', [450, 197], { on: 2, wait: '@also' }) + t.card(466, 150, 280, ['Holdout, opened once', '19 of 20, not 13'], { on: 2, now: ['2@holdout'], wait: '@also' }, NAVY) + t.ar('M760,197 H806', [820, 197], { on: 3, wait: '@live' }, RED) + t.card(906, 150, 278, ['Live', 'for all customers'], { on: 0, now: ['3@live'] }, BLUE) + t.no(862, 197, { on: 4, off: '6@puts', wait: 0 }) + t.ok(862, 197, { on: 6, wait: '@name' });
    s += t.person(ZOE, 220, 500, 2.1, { on: 0, now: ['5@person', '6@zoe'] }, {}, 'Zoe') + t.tag('A person must approve', 226, 284, { on: 5, now: ['5@approve'], wait: '@approve' });
    s += t.paper(466, 292, 718, 306, 'The release', PLUM, { on: 0, now: ['5@approve'] }) + t.row(466, 400, 718, 'The scores', '19 of 20, the old prompt 13', { on: 0, now: ['6@scores'] }) + t.row(466, 452, 718, 'The change', 'one example for each queue', { on: 0, now: ['6@changes'] }) + t.row(466, 504, 718, 'The cost', '$0.32, example price', { on: 0, now: ['6@cost'] }) + t.txt(490, 564, 'Approved by', { on: 0 }, B) + t.line('M640,570 H900', { on: 0 }, '#8793AC', 2) + t.txt(660, 562, 'Zoe', { on: 6, now: ['6@name'], wait: '@name' }, { s: t.bold + ';font-style:italic;font-size:28px' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 96;
    s += t.person({ top: '#C48C7D', topD: '#A87265', hair: '#5B4636', cut: 'bun', skin: '#C99873', skinD: '#AE7F5C', pants: '#5A6884', pantsD: '#465069' }, 160, 262, 1.6, { on: 0, now: ['3@customers'] }, {}, 'Customer') + t.txt(230, 140, 'New messages arrive', { on: 0, off: '3@please' }, B) + t.msg(230, 164, ['Please refund the late fee.'], { on: 3, now: ['3@refund'], wait: '@please' });
    s += t.ar('M600,190 H666', [680, 190], { on: 4, wait: '@prompt' }) + t.card(696, 130, 488, ['The new prompt', 'learned: refund means a dispute'], { on: 0, now: ['4@prompt', '4@dispute'] }, TEAL) + t.txt(696, 276, 'Queue: dispute', { on: 5, wait: '@sends' }, B) + t.no(890, 268, { on: 5, wait: '@wrong' }) + t.txt(916, 276, 'right: late fee', { on: 5, wait: '@wrong' }, t.GOODT);
    s += t.sheet(X, 356, 1088, 240, { on: 0, now: ['1@check', '2@check'] }) + t.txt(X + 24, 398, 'Canary: a small check after the release, 6 newer messages', { on: 0 }, B) + t.txt(X + 24, 466, 'New prompt', { on: 0 }) + t.txt(X + 24, 548, 'Old prompt', { on: 0 });
    s += t.squares(340, 436, 6, 6, 0, { on: 0, off: '5@five' }, 48).replace(/#F0D5CC/g, '#E4EAF5').replace(/#D3A294/g, '#B9C9E2') + t.squares(340, 518, 6, 6, 0, { on: 0, off: '6@old' }, 48).replace(/#F0D5CC/g, '#E4EAF5').replace(/#D3A294/g, '#B9C9E2');
    s += t.squares(340, 436, 6, 6, 1, { on: 5, now: ['5@five'], wait: '@five' }, 48) + t.txt(720, 470, '1 of 6 right', { on: 5, wait: '@five' }, t.BADT) + t.squares(340, 518, 6, 6, 4, { on: 6, now: ['6@four'], wait: '@old' }, 48) + t.txt(720, 552, '4 of 6 right', { on: 6, wait: '@four' }, t.GOODT);
    return { s: s };
  };

  S[13] = function () {
    var R = { x: 392, y: 396, f: 1.62, n: 'TestRoom', U: 98, V: 62, o: { kind: 'centre' } }, X = 744, W = 440, c2 = X + 230, s = t.room(R, { on: 0 });
    s += t.thing(R, 'CloseDesk', -14, -4, 0, { on: 0, now: ['2@examiner', '5@signature'] }, { who: t.EXAM }, 56) + t.thing(R, 'Sheet', -4, -8, 28.4, { on: 0, now: ['1@licence', '2@signs', '4@licence'] }, { z: .7, c: BLUE }, 0) + t.who(R, 66, -24, ZOE, { on: 0, now: ['2@driver', '4@mistake'] }, { flip: 1 }) + t.tag('Examiner', 190, 620, { on: 0, now: ['2@examiner'] }) + t.tag('Zoe', 540, 620, { on: 0, now: ['2@driver'] });
    s += t.sheet(X, 112, W, 270, { on: 0, now: [] }) + t.txt(X + 22, 152, 'The licence', { on: 0 }, B) + t.txt(c2, 152, 'The prompt', { on: 0 }, B) + t.line('M' + X + ',174 H' + (X + W), { on: 0 }, LINE);
    [['Signature', 'approval', 2, '@signs', 5, '@approval'], ['Trial period', 'canary', 3, '@trial', 5, '@canary'], ['It goes back', 'the old prompt', 4, '@goes', 5, L(5, '@canary', 500)]].forEach(function (q, i) { var y = 220 + i * 62; s += t.txt(X + 22, y, q[0], { on: q[2], wait: q[3] }) + t.ar('M' + (X + 168) + ',' + (y - 8) + ' H' + (c2 - 26), [c2 - 14, y - 8], { on: q[4], wait: q[5] }) + part('<rect class="hl" x="' + (c2 - 8) + '" y="' + (y - 32) + '" width="206" height="46" rx="8"/>' + text(c2, y, q[1], B), KP({ on: q[4], now: i < 2 ? [q[4] + q[5]] : [], wait: q[5] })); });
    return { s: s + t.card(X, 416, W, ['One difference', 'A person still learns some rules', 'A prompt can learn only the words'], { on: 6, now: ['6@person', '7@prompt'], wait: '@person' }, RED) };
  };

  S[14] = function () {
    var s = '', X = 96, fl = [['Repair set', '@repair', OLIVE], ['Choice set', '@same', TEAL], ['Holdout', '@three', NAVY], ['Zoe approves', '@sets', PLUM]];
    s += t.sheet(X, 112, 1088, 176, { on: 0, now: ['4@back'] }) + t.num(X + 44, 154, 1, { on: 0 }, TEAL) + t.txt(X + 78, 162, 'Go back: the safe first move', { on: 0 }, B) + t.card(X + 78, 188, 260, ['New prompt'], { on: 0 }, RED) + t.no(X + 310, 218, { on: 1, wait: '@goes' }) + t.ar('M' + (X + 352) + ',218 h60', [X + 426, 218], { on: 1, wait: '@goes' }) + t.card(X + 442, 188, 320, ['Old prompt is live again'], { on: 1, now: ['1@old'], wait: '@back' }, TEAL);
    s += t.sheet(X, 324, 1088, 270, { on: 0, now: ['4@repair'] }) + t.num(X + 44, 368, 2, { on: 0 }, OLIVE) + t.txt(X + 78, 376, 'Then repair', { on: 0 }, B) + t.squares(X + 78, 414, 6, 6, 1, { on: 0, now: ['3@six'] }, 34) + t.txt(X + 330, 440, 'the six messages', { on: 0 });
    fl.forEach(function (q, i) { var x = X + 60 + i * 252; s += t.card(x, 502, 212, [q[0]], { on: 3, now: ['3' + q[1]], wait: L(3, q[1], i === 3 ? 500 : 0) }, q[2]) + (i ? t.ar('M' + (x - 34) + ',532 h10', [x - 10, 532], { on: 3, wait: L(3, q[1], i === 3 ? 500 : 0) }) : ''); });
    return { s: s + t.ar('M' + (X + 180) + ',462 V474', [X + 180, 490], { on: 3, wait: '@go' }, NAVY, { a: 90 }) };
  };

  S[15] = function () {
    var X = 744, W = 440, s = t.at('TalkRoom', {}, 'LapDesk', { on: 0 }, ['1@zoe']) + t.tag('Zoe', 392, 620, { on: 0, now: ['1@zoe'] });
    s += t.card(X, 112, W, ['Why did 20 of 20 tell her nothing?', 'The same messages shaped it'], { on: 0, now: ['1@score', '2@same'] }, RED);
    [['Three sets, one of them sealed', 3, '@three', OLIVE], ['Limits before the first run', 4, '@margin', TEAL], ['Record a round with no winner', 5, '@record', BLUE], ['A person approves', 6, '@person', PLUM]].forEach(function (q, i) { var y = 258 + i * 58; s += t.num(X + 30, y - 8, i + 1, { on: q[1], wait: q[2] }, q[3]) + part('<rect class="hl" x="' + (X + 54) + '" y="' + (y - 32) + '" width="' + (W - 58) + '" height="46" rx="8"/>' + text(X + 66, y, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += t.win(X, 470, W, 142, 'Now you', 'code', { on: 7, now: ['7@lab'] }) + t.txt(X + 24, 554, 'Move the 6 new messages', { on: 7, wait: '@page' }) + t.txt(X + 24, 590, 'Write a version that sorts them', { on: 8, wait: '@write' });
    return { s: s };
  };
})();
