/* Steps 10 to 17: the word None, the post office, who is who, the repair, the counts and guards, the four drills, the clock, the end. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, ZOE = k.CAST.Zoe, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';
  var WOM = { top: '#7FA3A8', topD: '#5E8589', hair: '#8A5A3C', cut: 'long', wears: 'shirt', pants: '#3F4B66', pantsD: '#323D56' }, MAN = { top: '#C98A5E', topD: '#A86F47', hair: '#4A3A30', cut: 'crop', beard: 1, wears: 'hoodie', pants: '#46506A', pantsD: '#384158' };

  // step 10: the word None
  S[10] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 330, 236, 'The status tool', TEAL, o(0, 0, ['1@returns'])) + t.chip(120, 196, 282, 'None', 'bad', o(1, '@none', ['1@none']), { h: 60, mid: 1 }) + t.txt(122, 306, 'no sign of an error', o(1, '@sign')) + t.ar('M438,230 H494', [506, 230], o(2, '@model')) + t.net(610, 214, .95, 'm10', o(0, 0, ['2@model']), 'Small model') + t.ar('M716,230 H770', [782, 230], o(2, '@guess'));
    s += t.paper(796, 112, 388, 236, 'The answer', RED, o(0, 0, ['4@said'])) + t.txt(822, 218, 'The payment', o(2, '@guess'), B) + t.txt(822, 252, 'did not go through.', o(2, '@guess'), B) + t.txt(822, 310, 'a guess, and false', o(4, '@through'));
    s += t.sheet(X, 384, 1088, 96, o(0)) + t.cells(142, 432, 20, 20, function () { return 'off'; }, { on: 0, off: '3@wrong', step: 0 }, 36, 43) + t.cells(142, 432, 20, 20, function (i) { return i < 9 ? 'bad' : 'off'; }, { on: 3, wait: '@wrong', step: 0 }, 36, 43) + t.txt(1158, 438, '9 of 20', o(3, '@nine'), { a: 'end', s: 'font-size:30px;font-weight:650' });
    s += t.sheet(X, 508, 530, 90, o(0, 0, ['5@limit'])) + t.txt(122, 546, 'A higher step limit', o(5, '@limit'), B) + t.txt(122, 578, 'no run reached the limit', o(5, '@reached')) + t.no(580, 552, o(5, '@not')) + t.sheet(654, 508, 530, 90, o(0, 0, ['6@prompt'])) + t.txt(680, 546, 'A new line in the prompt', o(6, '@prompt'), B) + t.txt(680, 578, 'repairs only the symptom', o(6, '@symptom')) + t.no(1138, 552, o(6, '@symptom')) + t.note(X, 632, 'Real runs on our computer', o(3, '@first'));
    return { s: s };
  };

  // step 11: the post office and the depot
  var P = { x: 330, y: 380, f: 1.12, U: 134, V: 78 }, D = { x: 946, y: 376, f: 1.12, U: 112, V: 70 };
  S[11] = function () {
    var s = '';
    s += t.room('CityOffice', P, o(0)) + t.who(P, 4, 32, WOM, o(0, 0, ['2@woman', '3@woman', '5@woman']), {}) + t.thing('CityCounter', P, 0, 8, o(0, 0, ['2@counter']), {}, 0, 54) + t.who(P, 6, -40, ZOE, o(0, 0, ['1@zoe', '7@zoe']), { flip: 1 });
    s += t.room('Warehouse', D, o(0)) + t.who(D, 4, 4, MAN, o(0, 0, ['4@man']), {});
    s += t.tag('Post office', 200, 594, o(0, 0, ['1@office'])) + t.tag('The depot', 1094, 594, o(0, 0, ['3@depot', '4@depot']));
    s += t.msg(96, 104, ['Did my parcel leave?'], o(2, '@did', ['2@parcel']), { fill: '#DCE5F4' }) + t.msg(520, 128, ['Parcel 42?'], o(3, '@reads', ['3@number']), { fill: '#EEF1F7' }) + t.msg(1000, 104, ['Nothing.'], o(4, '@nothing', ['4@nothing']), { fill: '#F4E2DD' });
    s += t.ar('M556,470 C600,520 650,520 700,478', [708, 470], o(3, '@phones'), NAVY, { a: -45 }) + t.tag('Phone', 632, 546, o(3, '@phones', ['3@phones']));
    s += t.msg(316, 570, ['No, it did not leave.'], o(5, '@no', ['5@no']), { fill: '#F4E2DD' }) + t.tag('False', 622, 594, o(6, '@false', ['6@false'])) + t.tag('No parcel has this number', 846, 594, o(7, '@wrong', ['7@parcel']));
    return { s: s };
  };

  // step 12: who is who
  S[12] = function () {
    var s = '', X = [260, 640, 1020], F = 356, W = 330, up = function (i, op) { return t.ar('M' + X[i] + ',' + (F - 10) + ' V322', [X[i], 310], op, NAVY, { a: -90 }); };
    s += t.person(WOM, X[0], 236, 1.55, o(0, 0, ['1@woman', '6@woman']), {}, 0) + k.part('<ellipse class="halo" cx="' + X[1] + '" cy="238" rx="92" ry="22"/>' + k.draw('DeskPhone', X[1], 206, .8), t.KP(o(0, 0, ['2@phone']))) + t.person(MAN, X[2], 236, 1.55, o(0, 0, ['4@depot']), {}, 0) + t.msg(X[2] + 50, 116, ['Nothing.'], o(0, 0, ['3@nothing'], '4@good'), { fill: '#F4E2DD' });
    ['The woman at the counter', 'The phone call', 'The man in the depot'].forEach(function (q, i) { s += t.tag(q, X[i], 284, o(0)); });
    s += t.paper(X[0] - W / 2, F, W, 104, 'The model', NAVY, o(1, '@model', ['1@model'])) + t.txt(X[0] - W / 2 + 26, F + 88, 'answers the user', o(1, '@model')) + up(0, o(1, '@model')) + t.paper(X[1] - W / 2, F, W, 104, 'The tool call', TEAL, o(2, '@tool', ['2@tool'])) + t.txt(X[1] - W / 2 + 26, F + 88, 'asks for the status', o(2, '@tool')) + up(1, o(2, '@tool')) + t.paper(X[2] - W / 2, F, W, 104, 'The result', RED, o(3, '@word', ['3@none'])) + t.txt(X[2] - W / 2 + 26, F + 88, 'None', o(3, '@none'), B) + up(2, o(3, '@word'));
    s += t.sheet(96, 492, 1088, 116, o(0)) + t.txt(122, 558, 'A good depot:', o(0, 0, ['4@good']), B) + t.msg(290, 528, ['No parcel with this number.'], o(4, '@no', ['4@number']), { fill: '#E2ECE2' }) + t.msg(646, 528, ['Look at the list under her name.'], o(5, '@look', ['5@list']), { fill: '#E2ECE2' }) + t.ok(1070, 550, o(6, '@right')) + t.txt(1096, 558, 'found', o(6, '@right'), B);
    return { s: s, dy: 4 };
  };

  // step 13: the repaired tool
  S[13] = function () {
    var s = '', X = 96, W = 1088;
    s += t.win(X, 112, W, 150, 'The old tool', 'code', o(0)) + t.mono(122, 200, tok.k('if') + ' payment ' + tok.k('is None') + ':', o(0)) + t.mono(122, 238, '    ' + tok.k('return') + ' ' + tok.s('"None"') + ', False', o(0)) + t.txt(800, 222, 'no error, no next step', o(0)) + t.no(770, 214, o(0));
    s += t.win(X, 292, W, 190, 'The repaired tool', 'code', o(0, 0, ['1@tool'])) + t.mono(122, 380, tok.k('if') + ' payment ' + tok.k('is None') + ':', o(1, '@repairs')) + k.part('<rect class="hl" x="112" y="394" width="700" height="34" rx="6"/>' + k.mono(122, 418, '    ' + tok.k('return') + ' (' + tok.s('"No payment PAY-0042 for this user. "')), t.KP(o(2, '@payment', ['2@exist']))) + k.part('<rect class="hl" x="112" y="432" width="970" height="34" rx="6"/>' + k.mono(122, 456, '            ' + tok.s('"Call billpay_list_payments to see the real ids."') + '), True'), t.KP(o(2, '@names', ['2@tool'])));
    s += t.sheet(X, 512, W, 92, o(0)) + t.txt(122, 566, 'The model now:', o(0), B) + t.chip(310, 532, 250, 'reads the error', 'bad', o(2, L(2, '@exist') + 200), { h: 52, mid: 1 }) + t.ar('M570,558 h18', [600, 558], o(2, '@lists')) + t.chip(610, 532, 250, 'lists the payments', 'q', o(2, '@lists'), { h: 52, mid: 1 }) + t.ar('M870,558 h18', [900, 558], o(2, '@real')) + t.chip(910, 532, 250, 'finds PAY-0007', 'a', o(2, '@real'), { h: 52, mid: 1 }) + t.note(X, 634, 'Code of the lab, shortened', o(0));
    return { s: s };
  };

  // step 14: the counts, then the guards
  S[14] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 1088, 210, 'The small model after the repair', NAVY, o(0, 0, ['1@model'])) + t.cells(144, 212, 20, 20, function () { return 'off'; }, { on: 0, off: '1@eleven', step: 0 }, 40, 48) + t.cells(144, 212, 20, 20, function (i) { return i < 11 ? 'ok' : 'blue'; }, { on: 1, wait: '@eleven', step: 0 }, 40, 48);
    s += t.ok(136, 278, o(1, '@eleven')) + t.txt(164, 286, '11 of 20: the real payment', o(1, '@eleven'), B) + t.txt(530, 286, '9 of 20: only "does not exist"', o(2, '@only'), B) + t.tag('True, not complete', 1036, 278, o(3, '@complete', ['3@true', '3@complete']));
    s += t.win(X, 356, 700, 230, 'Guards in code', 'code', o(0, 0, ['4@guards'])) + [['Steps', '8 calls at most', '@steps'], ['Tokens', '40,000 at most', '@tokens'], ['Repeats', 'stop at the third equal call', '@repeated']].map(function (q, i) { return t.txt(122, 446 + i * 50, q[0], o(5, q[2]), B) + t.txt(270, 446 + i * 50, q[1], o(5, q[2])) + t.ok(752, 438 + i * 50, o(5, L(5, q[2]) + 250)); }).join('');
    s += t.card(840, 356, 344, ['1. Repair the tool', 'for the fault that you see'], o(6, '@repair', ['6@repair']), RED) + t.card(840, 490, 344, ['2. Add the guards', 'for the next fault'], o(6, '@guards', ['6@guards']), GREEN) + t.note(X, 622, 'Real runs on our computer', o(1, '@eleven'));
    return { s: s };
  };

  // step 15: the four drills
  S[15] = function () {
    var s = '', X = 96, D = [['Retry', 8, 'retries only', 'the right errors', 3, '@first', RED], ['Tiny search', 10, 'finds the best', 'pieces of text', 4, '@second', TEAL], ['Agent loop', 12, 'calls tools, with', 'a step limit', 5, '@third', NAVY], ['Answer check', 8, 'checks the answers', 'of a model', 6, '@last', GREEN]];
    s += D.map(function (d, i) { var x = X + i * 276; return t.paper(x, 112, 260, 380, d[0], d[6], o(0, 0, [d[4] + d[5]])) + t.clock(x + 130, 254, 58, d[1], o(2, L(2, '@minutes') + i * 160)) + t.txt(x + 130, 356, d[1] + ' minutes', o(2, L(2, '@minutes') + i * 160), { a: 'middle', s: t.bold }) + t.txt(x + 130, 412, d[2], o(d[4], d[5]), { a: 'middle' }) + t.txt(x + 130, 444, d[3], o(d[4], d[5]), { a: 'middle' }); }).join('');
    s += t.person(ZOE, 150, 602, .9, o(0, 0, ['1@zoe', '2@she']), {}, 0) + t.ltag('Zoe is still slow', 200, 566, o(1, '@slow', ['1@slow'])) + t.ltag('So she practices with a clock', 430, 566, o(2, '@practices', ['2@practices']));
    return { s: s, dy: 2 };
  };

  // step 16: one try on the clock
  S[16] = function () {
    var s = '', X = 96, a = 150, b = 1130, at = function (m) { return a + (b - a) * m / 8; };
    s += t.paper(X, 112, 1088, 200, 'One drill: 8 minutes', NAVY, o(0, 0, ['1@clock'])) + t.line('M' + a + ',230 H' + b, '#C3CAD8', 8, o(0)) + t.line('M' + a + ',230 H' + at(6.4), '#8DA3C4', 8, o(1, '@keeps')) + t.dot(a, 230, 12, NAVY, o(1, '@task')) + t.txt(a, 280, 'the task', o(1, '@task'), { a: 'middle', s: t.bold }) + t.dot(at(4), 230, 12, TEAL, o(2, '@half')) + t.txt(at(4), 280, 'voice: half time', o(2, '@half'), { a: 'middle', s: t.bold }) + t.dot(at(7), 230, 12, TEAL, o(2, '@minute')) + t.txt(at(7) + 10, 280, 'voice: one minute left', o(2, '@minute'), { a: 'middle', s: t.bold }) + t.tag('Zoe stops', at(5.6), 188, o(3, '@stops', ['3@stops']));
    s += t.win(X, 344, 530, 250, 'After the stop', 'code', o(0, 0, ['3@tests', '4@log'])) + t.mono(122, 436, '3 passed, 13 deselected', o(3, '@tests')) + t.txt(122, 478, 'only the tests of this drill', o(3, '@only')) + t.mono(122, 530, 'eval  6.4 of 8 min  pass', o(4, '@log')) + t.txt(122, 568, 'the log also says: over time', o(4, '@over'));
    s += t.paper(654, 344, 530, 250, 'Then the model answer', GREEN, o(0, 0, ['5@answer'])) + [['1. my own try, on the clock', 5, '@own'], ['2. open the model answer', 5, '@open'], ['3. explain each different line', 6, '@explains']].map(function (q, i) { return t.txt(680, 446 + i * 50, q[0], o(q[1], q[2]), i ? undefined : B) + t.ok(1140, 438 + i * 50, o(q[1], L(q[1], q[2]) + 300)); }).join('') + t.note(X, 630, 'Example time; the test line is a real run', o(3, '@tests'));
    return { s: s };
  };

  // step 17: the rules
  S[17] = function () {
    var s = '', X = 96, M = [['Read', 2, '@reads', NAVY], ['Run one test', 2, '@runs', RED], ['Smallest code', 2, '@writes', GREEN]], R = [['Own each line', 3, '@own'], ['False answer: check the tools', 4, '@check'], ['Practice with a clock', 5, '@practice']];
    s += t.person(ZOE, 180, 350, 1.8, o(0, 0, ['1@zoe']), {}, 'Zoe') + t.clock(320, 180, 52, 12, o(0, 0, ['1@clock', '5@clock']));
    s += t.paper(420, 112, 764, 146, 'How Zoe works', NAVY, o(0)) + M.map(function (m, i) { return t.chip(444 + i * 244, 190, 212, m[0], ['q', 'bad', 'a'][i], o(m[1], m[2], [m[1] + m[2]]), { h: 48, mid: 1 }) + (i < 2 ? t.ar('M' + (660 + i * 244) + ',214 h8', [680 + i * 244, 214], o(2, M[i + 1][2])) : ''); }).join('');
    s += t.paper(420, 286, 764, 200, 'Three rules', GREEN, o(0)) + R.map(function (r, i) { return t.ok(460, 368 + i * 44, o(r[1], r[2])) + t.txt(490, 376 + i * 44, r[0], o(r[1], r[2]), B); }).join('');
    s += t.sheet(X, 512, 1088, 90, o(0)) + t.txt(122, 565, 'Practice:', o(0), B) + t.chip(260, 532, 270, 'run with the fault', 'bad', o(7, '@fault', ['7@fault']), { h: 50, mid: 1 }) + t.ar('M540,557 h20', [572, 557], o(7, '@then')) + t.chip(584, 532, 270, 'run with the repair', 'a', o(7, '@repair', ['7@repair']), { h: 50, mid: 1 }) + t.txt(1158, 565, 'your counts can differ', o(8, '@counts'), { a: 'end' });
    return { s: s, dy: 4 };
  };
  t.lazy({"6": ["Candidate A", "Candidate B"], "14": ["Guards in code"], "3": ["1. Many files, and an assistant", "2. One problem in levels", "3. A small AI task", "4. A practical task"], "4": ["How to practice"], "5": ["Terminal"], "7": ["One import, two versions", "The old line today"], "8": ["You cannot explain a line?"], "15": ["Retry", "Tiny search", "Agent loop", "Answer check"], "16": ["After the stop", "Then the model answer"], "17": ["Three rules"]});
})();
