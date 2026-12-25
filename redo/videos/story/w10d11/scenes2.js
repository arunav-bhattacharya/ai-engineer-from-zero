/* Steps 11 to 20: a real quote, the needed words, three verdicts, the conflict, the written rule, the trace, the wrong fee, the open claims, the office again, the command. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  S[11] = function () {
    var s = h.paper(96, 130, 480, 230, 'The claim', NAVY, o(0, '2@claim')) + h.txt(122, 236, 'A late fee cannot be', o(0)) + h.b(122, 278, 'more than 5%', o(0, '2@five'));
    s += h.paper(660, 130, 524, 330, 'Bill Rules Board: late fees', C.teal, o(0, '4@page')) + h.txt(686, 236, 'A late fee may not exceed 5%', o(0)) + h.txt(686, 270, 'of the overdue amount.', o(0)) + h.quote(676, 300, 492, ['The Board reviews', 'fee rules each year.'], o('3@quote', '3@board 4@quote'), '#DCE5F4');
    s += h.paper(96, 400, 480, 180, 'The quote', C.sand, o('3@quote', '3@quote')) + h.txt(122, 500, '"The Board reviews', o('3@quote')) + h.txt(122, 534, 'fee rules each year."', o('3@quote'));
    s += h.badge(690, 520, 1, o('4@right')) + h.txt(720, 529, 'the right page', o('4@right')) + h.badge(690, 574, 1, o('4@word')) + h.txt(720, 583, 'word for word', o('4@word'));
    return { s: s };
  };
  S[12] = function () {
    var s = h.paper(96, 112, 340, 200, 'The quote', C.sand, o(0, '2@quote 4@quote')) + h.txt(122, 214, '"The Board reviews', o(0)) + h.txt(122, 248, 'fee rules each year."', o(0)) + h.paper(470, 112, 340, 200, 'The claim', C.teal, o(0, '2@claim')) + h.txt(496, 214, 'A late fee cannot be', o(0)) + h.b(496, 248, 'more than 5%', o(0)) + h.tag('Does it support the claim?', 640, 348, o('2@support', '.')) + h.tag('No', 838, 348, o('3@not', '.'));
    s += h.paper(844, 112, 340, 200, 'The words it needs', NAVY, o('5@writes', '5@words')) + h.b(870, 220, '"may not exceed 5%"', o('5@writes')) + h.badge(1152, 212, 0, o('6@not')) + h.txt(870, 270, 'not in the quote: reject', o('6@rejects')) + h.tag('Nothing about 5%', 266, 348, o('4@nothing', '.'));
    var R = [0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1], N = { 0: 'old page', 2: 'not found', 7: 'no support', 11: 'no support' }, i;
    s += h.b(96, 420, 'The 15 rows of the agent', o(0));
    for (i = 0; i < 15; i++) { var x = 128 + i * 73; s += part('<rect x="' + (x - 28) + '" y="446" width="56" height="56" rx="7" fill="#F1F3F7" stroke="#C3CAD8" stroke-width="1.2"/>', KP(o(0))) + h.sq(x, 474, 56, R[i], o(R[i] ? '8@eleven' : '8@four')); if (N[i]) s += h.txt(i ? x : x + 8, 536, N[i], o('8@four'), { a: 'middle' }); }
    s += h.b(96, 604, 'Real, and it carries the claim', o('9@real')) + h.b(1184, 604, '4 fail, 11 pass', o('8@pass'), 'end');
    return { s: s };
  };
  S[13] = function () {
    var X = [96, 470, 844], W = 340, s = '', T = ['Supported', 'Refuted', 'Unresolved'], c = [GREEN, h.RED, C.sand], a = [0, '1@checks', '2@true'], w = ['4@supported', '5@refuted', '6@unresolved'];
    for (var j = 0; j < 12; j++) { if (j < 11) s += h.sq(330 + j * 46, 134, 36, 1, o(0)); s += part('<rect x="' + (96 + j * 91) + '" y="560" width="87" height="46" rx="8" fill="#EDF1F8"/>' + text(139 + j * 91, 591, 'C' + (j < 9 ? '0' : '') + (j + 1), { a: 'middle' }), KP(o(0))); }
    s += h.tag('11 good rows', 200, 134, o(0, '1@eleven 3@rows')) + h.tag('Are the 12 claims true?', 1010, 134, o('2@claims', '.'));
    var chip = function (x, y, t, on, p) { return part('<rect x="' + x + '" y="' + y + '" width="134" height="46" rx="8" fill="' + (on ? '#E1ECE2' : '#F6E9E4') + '"/>' + text(x + 67, y + 31, t, { a: 'middle' }), KP(p)); };
    X.forEach(function (x, i) { s += h.paper(x, 190, W, 300, T[i], c[i], o('2@claims', w[i])) + h.txt(x + 26, 290, 'for', o('2@claims')) + h.txt(x + 180, 290, 'against', o('2@claims')); });
    s += chip(X[0] + 22, 312, 'a row', 1, o('4@supports')) + h.txt(X[0] + 222, 343, 'none', o('4@none')) + h.b(X[0] + 26, 446, 'at least one for it', o('4@least'));
    s += h.txt(X[1] + 50, 343, 'none', o('5@other')) + chip(X[1] + 176, 312, 'a row', 0, o('5@other')) + h.b(X[1] + 26, 446, 'the other way', o('5@way'));
    s += chip(X[2] + 22, 312, 'a row', 1, o('6@other')) + chip(X[2] + 176, 312, 'a row', 0, o('6@other')) + h.b(X[2] + 26, 410, 'or no row at all', o('6@cases')) + h.txt(X[2] + 26, 452, 'a person decides', o('6@unresolved'));
    s += h.tag('Only rows that passed count', 640, 524, o('3@count', '.'));
    return { s: s };
  };
  S[14] = function () {
    var s = h.sheet(290, 104, 700, 76, o(0, '1@claim')) + h.b(640, 150, 'Claim: Aqua Water waives the first late fee', o(0), 'middle');
    s += h.paper(96, 226, 440, 190, 'A blog', C.plum, o(0, '2@blog 4@pages')) + h.quote(118, 306, 396, ['"waives the first late fee', 'each year if you ask"'], o(0, '2@says'), '#E1ECE2') + h.tag('for', 480, 260, o('2@waives', '.'));
    s += h.paper(744, 226, 440, 190, 'The page of Aqua Water', C.teal, o('2@late', '3@page 4@pages')) + h.quote(766, 306, 396, ['"does not offer', 'late fee waivers"'], o('2@late', '3@page'), '#F6E9E4') + h.tag('against', 1112, 260, o('3@offers', '.'));
    s += h.win(560, 260, 160, 120, 'Script', 'code', o('4@both', '5@script')) + h.txt(640, 352, 'no side', o('5@not'), { a: 'middle' });
    s += h.ar('M640,392 V446', [640, 458], o('6@gives'), { a: 90 }) + h.person('Helen', 640, 570, 1.05, o('6@gives', '6@helen'), {}, 0) + h.tag('Helen decides', 780, 540, o('6@helen', '.')) + h.tag('Both are real and current', 316, 480, o('4@real', '.')) + h.tag('Unresolved', 420, 540, o('5@pick', '.'));
    return { s: s };
  };
  S[15] = function () {
    var s = h.person('Helen', 160, 390, 1.45, o(0, '1@she 2@she'), {});
    s += h.paper(290, 112, 420, 330, 'A rule on paper', C.teal, o(0, '1@official 2@rule')) + h.txt(316, 218, 'Official pages', o('1@decide')) + h.txt(316, 254, 'win against blogs.', o('1@win')) + h.txt(316, 332, 'Helen', o('2@write')) + h.pic('<path d="M316,344 h90" stroke="' + NAVY + '" stroke-width="2"/>', o('2@write')) + h.badge(670, 400, 1, o('2@good')) + h.txt(500, 409, 'all can see it', o('2@write'), { a: 'start' }).replace('>all can see it', ' text-anchor="middle">all can see it');
    s += h.paper(764, 112, 420, 330, 'No rule', h.RED, o('3@if', '3@model')) + h.net(974, 256, .9, '', o('3@if', '3@model')) + h.txt(790, 409, 'nobody sees why', o('3@nobody')) + h.badge(1144, 400, 0, o('3@nobody'));
    s += h.ar('M700,520 H812', [824, 520], o('4@goes')) + h.card(290, 473, 396, ['A conflict', 'two good rows, two answers'], o(0, '4@conflict'), h.RED) + h.card(840, 473, 344, ['A person', 'decides by the rule'], o('4@person', '.'), C.teal);
    return { s: s };
  };
  var CL = { s: ['C02', 'C03', 'C05', 'C08', 'C10'], r: ['C01', 'C04', 'C11', 'C12'], u: ['C06', 'C07', 'C09'] };
  S[16] = function () {
    var s = '', X = [96, 470, 844], W = 340, T = ['Supported: 5', 'Refuted: 4', 'Unresolved: 3'], c = [GREEN, h.RED, C.sand], f = ['#E1ECE2', '#F6E9E4', '#F3E9DA'], w = ['2@supported', '2@refuted', '2@unresolved'];
    ['s', 'r', 'u'].forEach(function (g, i) { s += h.paper(X[i], 112, W, 200, T[i], c[i], o(0, w[i])) + part(CL[g].map(function (t, j) { var x = X[i] + 24 + (j % 3) * 100, y = 192 + Math.floor(j / 3) * 56; return '<rect x="' + x + '" y="' + y + '" width="90" height="44" rx="8" fill="' + f[i] + '"/>' + text(x + 45, y + 30, t, { a: 'middle' }); }).join(''), KP(o(0))); });
    s += part('<rect x="490" y="188" width="98" height="52" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP(o('3@verdict'))) + h.ar('M538,324 V372', [538, 384], o('3@points'), { a: 90 });
    s += h.paper(380, 398, 320, 130, 'Its row', NAVY, o('3@points', '3@rows 3@row')) + h.txt(406, 498, 'P03, version 2', o('3@points')) + h.ar('M712,463 H770', [782, 463], o('3@version')) + h.paper(796, 398, 388, 130, 'City Power, version 2', C.teal, o('3@version', '3@page')) + h.txt(822, 498, 'A late fee of 2% applies', o('3@version'));
    s += h.person('Helen', 200, 500, 1.2, o(0, '1@she 1@helen'), {}) + h.card(380, 552, 320, ['Rejected row', 'reason: old page'], o('4@rejected', '4@rejected 4@reason'), h.RED) + h.tag('She checks it in minutes', 990, 596, o('1@minutes', '1@minutes'));
    return { s: s };
  };
  S[17] = function () {
    var s = h.person('Helen', 750, 510, 1.1, o(0), {}) + h.paper(96, 130, 400, 200, 'What the agent said', C.sand, o(0, '2@agent')) + h.txt(122, 236, 'City Power', o(0)) + h.b(122, 282, '1.5%', o(0, '2@fee')) + h.tag('old page', 400, 280, o('3@old', '.'));
    s += h.paper(96, 380, 400, 200, 'The current page', C.teal, o('3@page', '4@current')) + h.txt(122, 486, 'City Power', o('3@page')) + h.b(122, 532, '2%', o('4@current')) + h.ar('M508,480 H590 V372', [590, 360], o('4@refutes'), { a: -90 });
    s += h.ar('M508,230 H556', [568, 230], o(0)) + h.paper(582, 130, 250, 218, 'Ledger', NAVY, o(0, '1@verdict')) + h.txt(608, 236, 'C01', o(0)) + h.b(608, 282, 'supported', o(0, '', '4@refutes')) + h.b(608, 282, 'refuted', o('4@refutes'));
    s += h.pic('<path d="M844,230 H900" stroke="' + h.RED + '" stroke-width="2.6" stroke-dasharray="8 7"/>', o('4@wrong')) + h.badge(872, 230, 0, o('4@never')) + h.win(930, 130, 254, 330, 'Bill app', 'chat', o(0, '4@app')) + h.txt(956, 236, 'Late fee', o(0)) + h.txt(956, 340, 'City Power', o(0)) + h.b(956, 282, '?', o(0, '', '4@app')) + h.b(956, 282, '2%', o('4@app'));
    s += h.tag('The wrong fee stays out', 1030, 516, o('4@app', '.'));
    return { s: s };
  };
  S[18] = function () {
    var s = '', X = [96, 470, 844], W = 340, T = ['Weekend payments', 'Days before a late fee', 'The first late fee'], G = ['Unresolved: C06', 'Unresolved: C09', 'Unresolved: C07'], N = ['no good row', 'no good row', 'rows on both sides'];
    X.forEach(function (x, i) { s += h.paper(x, 112, W, 230, G[i], C.sand, o(0, i < 2 ? '1@three 3@two' : '1@three')) + h.txt(x + 26, 218, T[i], o(0)) + h.b(x + 26, 286, N[i], Object.assign(o('3@evidence'), i < 2 ? {} : { wait: k.when(3, '@evidence') + 300 })); });
    s += h.tag('Not a failure', 266, 396, o('2@failure', '.')) + h.tag('Much better than a guess', 640, 396, o('4@better', '.')) + h.tag('A result', 1014, 396, o('5@result', '.'));
    s += h.paper(96, 450, 1088, 150, 'What Helen writes down', C.teal, o('2@failure', '6@write')) + h.txt(122, 552, 'C09: read the pages of NetFast. No page says how many days.', o('2@failure'));
    return { s: s };
  };
  S[19] = function () {
    var X = 720, W = 464, s = h.office('1@helen 2@she', '');
    s += h.paper(X, 112, W, 300, 'A quote counts if it is', NAVY, o(0, '1@trust 2@quote'));
    [['real', '4@real'], ['current', '4@current'], ['about the claim', '4@claim']].forEach(function (q, i) { s += h.b(X + 80, 226 + i * 64, q[0], o(0)) + h.pic('<circle cx="' + (X + 46) + '" cy="' + (217 + i * 64) + '" r="15" fill="none" stroke="#C3CAD8" stroke-width="1.6"/>', o(0, '', q[1])) + h.badge(X + 46, 217 + i * 64, 1, o(q[1])); });
    s += h.ltag('One row for each quote, with its version', X, 456, o('3@row', '.')) + h.ltag('A conflict goes to a person', X, 512, o('5@conflict', '.')) + h.ltag('An open claim is a result', X, 568, o('6@open', '.'));
    return { s: s };
  };
  S[20] = function () {
    var s = h.person('Helen', 150, 390, 1.45, o(0), {}) + h.code(260, 112, 924, 'The lab', [[tok.d('$') + ' uv run python -m research.ledger research/ledger_agent.jsonl', 0, '2@run']], o(0, '1@lab 2@run'), 50);
    s += h.paper(260, 300, 924, 260, 'The four rows that fail', h.RED, o('1@page', '2@four')) + ['C01 P03 v1 REJECT: stale: P03 is at version 2', 'C02 P05 v1 REJECT: quote not found on the page', 'C06 P01 v1 REJECT: the quote does not support the claim', 'C10 P15 v1 REJECT: the quote does not support the claim'].map(function (t, i) { return h.mono(286, 402 + i * 42, t, i ? Object.assign(o('2@checker'), { wait: k.when(2, '@checker') + i * 200 }) : o('1@page')); }).join('');
    s += h.tag('Why do they fail?', 722, 606, o('2@why', '.'));
    return { s: s };
  };
})();
