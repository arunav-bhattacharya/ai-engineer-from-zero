/* Steps 10 to 17: the old text, the normal results, the old plan, the pinned hash, the price, what stays open, the yard, the task. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  var policy = function (x, title, c, fee, wait, p, a, b) { return h.paper(x, 130, 428, 280, title, c, p) + h.txt(x + 26, 234, 'Returned payment', o(0)) + h.txt(x + 26, 286, 'Fee', o(0)) + h.b(x + 402, 286, fee, a, 'end') + h.txt(x + 26, 332, 'Wait', o(0)) + h.b(x + 402, 332, wait, b, 'end') + h.skel(x + 30, 368, [300], o(0)); };
  S[10] = function () {
    var s = policy(290, 'Policy text', C.teal, '$25', '3 days', o(0, '2@right'), o('2@fee'), o('2@wait')) + policy(756, 'Policy text', C.teal, '$15', '1 day', o(0, '1@old 3@old 4@it'), o('3@fifteen'), o('3@one'));
    s += h.tag('the right text', 504, 446, o('2@right', '2@right')) + h.tag('the old text', 970, 446, o('3@old', '3@old')) + h.tag('No date, no note', 970, 500, o('4@nothing', '.'));
    s += h.person('Mia', 160, 400, 1.45, o(0, '6@mia'), {}) + h.card(290, 520, 440, ['What does Mia see', 'in her results?'], o('6@what', '.'));
    return { s: s };
  };
  var grid = function (x, y, ok, p, w) { var s = '', i; for (i = 0; i < 12; i++) { var a = x + (i % 6) * 72, b = y + Math.floor(i / 6) * 66; s += i < ok ? h.sq(a, b, 50, 1, p) : part('<rect x="' + (a - 25) + '" y="' + (b - 25) + '" width="50" height="50" rx="6" fill="#F3E9DA" stroke="#C9B08F" stroke-width="1.4"/><path d="M' + (a - 6) + ',' + (b - 9) + ' v18 M' + (a + 6) + ',' + (b - 9) + ' v18" stroke="#8A6F46" stroke-width="3.6" stroke-linecap="round"/>', KP(p)); } return s; };
  S[11] = function () {
    var s = h.paper(96, 112, 526, 270, 'No fault', C.teal, o(0, '2@ten')) + grid(150, 222, 10, o(0)) + h.b(122, 350, '10 solved', o(0)) + h.b(596, 350, '0 wrong out', o(0), 'end');
    s += h.paper(658, 112, 526, 270, 'Old policy text', h.RED, o(0, '1@nine 2@nine')) + grid(712, 222, 9, o('1@nine')) + h.b(684, 350, '9 solved', o('1@nine')) + h.b(1158, 350, '0 wrong out', o('1@wrong'), 'end');
    s += h.paper(96, 420, 700, 170, 'What code does with the old text', NAVY, o('3@code', '3@code 4@code'));
    s += h.txt(122, 520, 'fee: $15 in the text', o('3@fee')) + h.ar('M400,512 H466', [478, 512], o('3@gets')) + h.b(494, 520, '$25 in the letter', o('3@gets')) + h.txt(122, 564, 'day: too early', o('4@rule')) + h.ar('M400,556 H466', [478, 556], o('4@corrects')) + h.b(494, 564, 'the right day', o('4@corrects'));
    s += h.person('Mia', 900, 520, 1.35, o(0, '1@mia 5@mia'), {}) + h.msg(960, 436, ['All good?'], o('1@nothing', '.')) + h.tag('Nobody told her', 1074, 540, o('5@nobody', '.'));
    return { s: s };
  };
  S[12] = function () {
    var X = 760, W = 424, s = h.hall(o(0), { b: 'wood' }) + part(k.draw('SchoolHall', 372, 408, 1.3, { b: 'wood', date: 1 }), KP(o('6@date')));
    s += h.kids([[-84, 26], [-62, 2], [-26, 14], [6, -2]], o(0, '3@children'), {}) + h.man(h.TEACH, 60, -20, o(0, '3@teacher'), { flip: 1 }) + h.tag('Teacher', 540, 600, o(0, '3@teacher')) + h.tag('The class', 210, 600, o(0, '3@children'));
    s += h.paper(X, 112, W, 300, 'The plan on the wall', C.sand, o(0, '1@plan 2@it 4@plan'));
    s += h.pic('<rect x="800" y="196" width="344" height="186" rx="6" fill="#EDF1F8" stroke="#9FB0CC" stroke-width="1.6"/><path d="M800,276 H1144 M915,196 V276 M1030,196 V276" stroke="#9FB0CC" stroke-width="1.6"/>', o(0));
    s += h.pic(k.arrow('M972,330 H860 V222', [860, 210], GREEN, { a: -90 }), o(0)) + h.pic(k.arrow('M972,330 H1086 V222', [1086, 210], GREEN, { a: -90 }), o('2@way', '')) + h.badge(1118, 236, 0, o('2@closed'));
    s += h.b(1130, 366, 'Date: checked', o('6@date'), 'end') + h.tag('Everybody comes out', X + W / 2, 464, o('3@come', '.')) + h.tag('Nobody corrects the plan', X + W / 2, 520, o('4@nobody', '.')) + h.tag('A new teacher will trust it', X + W / 2, 576, o('5@trust', '.'));
    return { s: s };
  };
  S[13] = function () {
    var s = '', Y = [150, 330], N = [['The right text', C.teal, '$25, 3 days', 'f811b685fff6'], ['The old text', h.RED, '$15, 1 day', 'another code']], t = [['2@text', '2@code'], ['3@one', '3@changes+400']];
    N.forEach(function (q, i) { var y = Y[i]; s += h.paper(96, y, 330, 150, q[0], q[1], o(0, i ? '3@text 6@old' : '1@policy 2@text')) + h.txt(122, y + 104, q[2], o(0)) + h.ar('M438,' + (y + 75) + ' H506', [518, y + 75], o(t[i][1])) + h.sheet(530, y + 30, 270, 90, o(t[i][1], i ? '3@hash' : '2@hash 4@hash')) + h.mono(556, y + 84, q[3], o(t[i][1])); });
    s += h.tag('Hash', 665, 144, o('2@hash', '2@hash 3@hash')) + h.card(860, 180, 324, ['In the code of Mia', 'APPROVED =', '"f811b685fff6"'], o('4@writes', '4@writes 4@pinned'), NAVY) + h.person('Mia', 1022, 330, 1.45, o(0, '1@mia', '4@writes'), {});
    s += h.tag('Pinned hash', 1022, 144, o('4@pinned', '.')) + h.badge(830, 225, 1, o('5@compares')) + h.badge(830, 405, 0, o('6@another'));
    s += h.card(860, 344, 324, ['The run stops', 'before the model call'], o('6@stop', '.'), h.RED);
    s += h.paper(96, 502, 1088, 128, 'The reason on the screen', h.RED, o('6@stop', '6@say')) + h.mono(122, 602, 'the policy is not the one that the rules in code were written for', o('6@say'));
    return { s: s };
  };
  S[14] = function () {
    var s = h.paper(96, 112, 1088, 200, '12 runs with no fault', C.teal, o(0, '1@case 2@runs')), W = 1036, a = W * 17238 / 22718;
    s += part('<rect x="122" y="196" width="' + (a - 4) + '" height="54" rx="7" fill="#8DA3C4"/>' + text(140, 231, '10 solved runs: 17,238', { s: h.bold + ';fill:#fff' }), KP(o('2@tokens'))) + part('<rect x="' + (122 + a) + '" y="196" width="' + (W - a) + '" height="54" rx="7" fill="#C9B08F"/>' + text(122 + a + 12, 231, '2 stopped: 5,480', { s: h.bold }), KP(o('2@two')));
    s += h.b(122, 290, 'All: 22,718 tokens', o('2@tokens')) + h.b(1158, 290, '22,718 / 10 = 2,272 tokens', o('3@divides', '3@divides'), 'end');
    s += h.paper(96, 350, 1088, 250, 'The price of one solved case', NAVY, o('4@one', '.'));
    [['No fault', '2,272 tokens', '4@two', 0], ['Crash, then a resume', '2,573 tokens', '5@crash', 1], ['Old policy text', '2,581 tokens', '5@old', 2], ['Slow, empty or pinned: stop at the start', 'no price', '6@runs', 3]].forEach(function (q, i) { s += h.row(96, 442 + i * 47, 1088, q[0], q[1], o(q[2], '.')); });
    return { s: s };
  };
  S[15] = function () {
    var X = [96, 470, 844], W = 340, s = '';
    [['The person', C.sand], ['Both are old', h.RED], ['A new policy', C.teal]].forEach(function (q, i) { s += h.paper(X[i], 130, W, 360, q[0], q[1], o(i < 2 ? 0 : '4@bank', ['1@show 2@person', '3@text', '4@bank'][i])); });
    s += h.fig('Mia', 180, 366, 1.35, o(0, '2@person'), {}) + h.pic('<circle cx="330" cy="300" r="46" fill="#fff" stroke="#9FB0CC" stroke-width="3"/><path d="M330,300 V270 M330,300 H352" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>', o('2@time')) + h.txt(122, 452, 'Her time is not in it', o('2@price'));
    s += h.pic(k.page(566, 290, 2), o(0)) + h.pic(k.page(714, 290, 2), o(0)) + h.txt(566, 390, 'text', o(0), { a: 'middle' }) + h.txt(714, 390, 'rules', o(0), { a: 'middle' }) + h.txt(496, 452, 'No check finds it', o('3@check'));
    s += h.b(870, 250, 'Change together:', o('4@together')) + h.badge(888, 302, 1, o('4@rules')) + h.txt(918, 311, 'the rules in code', o('4@rules')) + h.badge(888, 362, 1, o('4@hash')) + h.txt(918, 371, 'the pinned hash', o('4@hash')) + h.txt(870, 452, 'A person does it', o('4@person'));
    s += h.tag('This test does not show everything', 640, 552, o(0, '1@test'));
    return { s: s };
  };
  S[16] = function () {
    var X = 372, Y = 392, F = 1.26, A = h.at(X, Y, F), s = h.place('SchoolYard', X, Y, F, o(0)), L = [[-70, -10], [-34, -14], [2, -18], [38, -22]], Z = 1.3, P0 = 760, W = 424;
    s += k.solid(L.map(function (q, i) { var m = A(q[0], q[1]); return k.draw('Pupil', m[0], m[1], Z, h.KIDS[i]); }).join(''), o(0, '6@drill'), '');
    s += (function () { var m = A(-104, -40), q = A(90, -58); return h.fig(h.TEACH, m[0], m[1], Z, o(0, '6@drill'), {}) + h.fig('Mia', q[0], q[1], Z, o('6@mia', '.'), {}); })();
    s += h.tag('All out', 210, 590, o(0, '6@drill')) + h.tag('Mia', 316, 590, o('6@mia', '.'));
    s += h.paper(P0, 130, W, 460, 'When one part breaks', NAVY, o(0, '1@app'));
    [['Slow or empty service', 'stop, with a reason', '2@slow', '2@stops'], ['Crash', 'go on from the saved state', '3@crash', '3@saved'], ['Old text', 'the pinned hash stops it', '4@old', '4@pinned'], ['84 runs', '0 wrong reports out', '5@eighty', '5@wrong']].forEach(function (q, i) { var y = 232 + i * 92; s += h.b(P0 + 26, y, q[0], o(q[2])) + h.txt(P0 + 26, y + 34, q[1], o(q[3])); });
    return { s: s };
  };
  S[17] = function () {
    var P = tok.d('$') + ' uv run python -m w15.d5_faults ' + tok.s('"slow customer"'), s = h.person('Mia', 150, 400, 1.45, o(0, ''), {});
    s += h.paper(260, 112, 924, 280, 'My guess, before the run', C.sand, o(0, '2@write'));
    [['The end', '2@end'], ['The calls', '2@calls'], ['The tokens', '2@tokens']].forEach(function (q, i) { var y = 222 + i * 60; s += h.row(260, y, 924, q[0], '', o(0, q[1])) + h.pic('<rect x="560" y="' + (y - 30) + '" width="560" height="42" rx="8" fill="#FBFAF7" stroke="#C3CAD8" stroke-width="1.4" stroke-dasharray="6 5"/>', o(0)) + h.b(584, y - 1, '?', o(q[1])); });
    s += h.code(260, 430, 924, 'The task: break the customer data', [[P, 0, '1@task 3@run']], o(0, '1@task'), 50) + h.tag('Was your guess right?', 722, 606, o('3@guess', '.'));
    return { s: s };
  };
})();
