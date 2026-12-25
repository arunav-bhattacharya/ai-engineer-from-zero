/* Steps 10 to 17: the code review and the fee bot, the talk, the weak design, the size, the filter, the checks, the small run, the rules. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, ZOE = k.CAST.Zoe, TEAL = '#5E9698', PLUM = '#84749B';

  // step 10: two cases
  S[10] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 1088, 190, 'The code review', NAVY, o(0, 0, ['1@review'])) + [['1. Code runs the tests', 'a', 1, '@tests'], ['2. The model comments', 'q', 2, '@comments'], ['3. A person approves', 'sum', 2, '@approves']].map(function (q, i) { return t.chip(122 + i * 352, 206, 320, q[0], q[1], i ? o(q[2], q[3], [q[2] + q[3]]) : o(0, 0, ['1@tests']), { h: 66, mid: 1 }) + (i < 2 ? t.ar('M' + (448 + i * 352) + ',239 h8', [468 + i * 352, 239], o(2, i ? '@approves' : '@comments')) : ''); }).join('');
    s += t.paper(X, 336, 500, 250, 'The fee bot', TEAL, o(0, 0, ['3@bot'])) + t.msg(122, 420, ['What is the late fee?'], o(3, '@questions', ['3@questions']), { fill: '#DCE5F4' }) + t.msg(330, 480, ['$30.'], o(4, '@fee'), { fill: '#E2ECE2' }) + t.txt(122, 562, 'No row fits? It says so.', o(5, '@says'), B);
    s += t.win(636, 336, 548, 250, 'The fee table', 'data', o(0, 0, ['4@table']), '#F6EBE7') + [['late fee', '$30'], ['returned payment', '$25'], ['no row', 'not a guess']].map(function (q, i) { return k.part('<rect class="hl" x="648" y="' + (404 + i * 54) + '" width="524" height="46" rx="8"/>' + k.text(662, 435 + i * 54, q[0], i < 2 ? B : {}) + k.text(1158, 435 + i * 54, q[1], { a: 'end' }), t.KP(i < 2 ? o(0, 0, i ? [] : ['4@match']) : o(5, '@row', ['5@row']))) + (i === 2 ? t.no(960, 427 + i * 54, o(5, '@guessed')) : ''); }).join('') + t.note(X, 622, 'Example fees', o(3, '@fees'));
    return { s: s };
  };

  // step 11: ten minutes
  S[11] = function () {
    var s = '', X = 330, u = 81, P = [[0, 2, 'Problem', 'and its numbers', TEAL, 3, '@problem', 'q'], [2, 5, 'Flow', 'and the one failure that matters', NAVY, 4, '@flow', 'a'], [7, 3, 'Tests, cost', 'and the next step', PLUM, 5, '@tests', 'sum']], i;
    s += t.person(ZOE, 180, 350, 1.9, o(0, 0, ['1@zoe', '2@she']), {}, 'Zoe') + t.sheet(X, 112, 854, 200, o(0)) + t.txt(X + 26, 160, 'The talk: ten minutes', o(0, 0, ['2@ten']), B);
    for (i = 0; i <= 10; i++) s += t.txt(X + 22 + i * u, 292, String(i), o(0), { a: 'middle' });
    s += P.map(function (p) { return t.chip(X + 22 + p[0] * u + 2, 190, p[1] * u - 4, p[1] + ' min', p[7], o(p[0] ? p[5] : 2, p[0] ? p[6] : '@three', [p[5] + p[6]]), { h: 66, mid: 1 }); }).join('');
    s += P.map(function (p, j) { var x = [330, 560, 900][j], w = [214, 324, 284][j]; return t.paper(x, 350, w, 160, p[2], p[4], o(p[5], p[6], [p[5] + p[6]])) + (j === 1 ? t.txt(x + 26, 446, 'and the one failure', o(4, '@failure')) + t.txt(x + 26, 480, 'that matters most', o(4, '@matters')) : t.txt(x + 26, 446, p[3], o(p[5], [j ? '@next' : '@numbers'][0]))); }).join('');
    s += t.tag('Half of the talk', 722, 552, o(4, '@half', ['4@half'])) + t.note(1184, 600, 'The example talk of the page', o(3, '@first'), 'end');
    return { s: s, dy: 10 };
  };

  // step 12: a weak design
  S[12] = function () {
    var s = '', X = 96, P = [['Assumptions', '0'], ['Flow', '1'], ['Tests', '0'], ['Failures', '1'], ['Cost', '0']];
    s += t.paper(X, 112, 560, 340, 'A weak design', RED, o(0, 0, ['1@weak'])) + [['A strong model reads the code', 0, 0, '2@reads'], ['and writes comments.', 0, 0, '2@writes'], ['If it fails, it tries again.', 3, 0, '3@tries']].map(function (q, i) { return t.txt(122, 222 + i * 48, q[0], o(q[1], q[2], [q[3]])); }).join('') + t.tag('That sounds fine', 250, 396, o(4, '@sounds', ['4@fine']));
    s += t.points(700, 112, 484, 'Its points', NAVY, P.map(function (p, i) { return [p[0], p[1], p[1] === '0' ? o(4, L(4, '@gets') + i * 150, ['5@' + ['assumptions', '', 'tests', '', 'cost'][i]]) : o(4, L(4, '@gets') + i * 150), p[1] === '0' ? 'bad' : 'w']; }), o(0, 0, ['4@points'])) + t.txt(1158, 158, '2 of 10', o(4, '@two'), { a: 'end', s: t.bold });
    s += t.person(ZOE, 150, 596, 1.0, o(0, 0, ['1@she']), {}, 0) + t.msg(200, 500, ['60 reviews a day,', '$0.04 for each.'], o(6, '@numbers', ['6@aloud']), { fill: '#E2ECE2' }) + t.txt(440, 544, 'no number: only an opinion', o(7, '@opinion'), B) + t.note(1184, 606, 'Real score of the script; example numbers', o(4, '@two'), 'end');
    return { s: s };
  };

  // step 13: calculate the size
  S[13] = function () {
    var s = '', X = 96, bar = function (y, n, w, v, on, wt, c) { return t.txt(122, y + 8, n, o(2, L(2, '@million') + (on === 8 ? 300 : 700)), B) + k.part('<rect x="400" y="' + (y - 20) + '" width="' + w + '" height="40" rx="8" fill="' + c + '"/>', t.KP(o(on, wt))) + t.txt(416 + w, y + 8, v, o(on, wt), B); };
    s += t.sheet(X, 108, 700, 84, o(0)) + t.txt(122, 159, 'One search box', o(0, 0, ['2@search']), B) + t.chip(330, 124, 440, 'payment rules', 'w', o(0, 0, ['2@box']), { h: 52 }) + t.person(ZOE, 860, 186, .95, o(0, 0, ['4@zoe', '5@she']), {}, 0) + t.tag('Only what each may open', 1040, 214, o(3, '@only', ['3@open'], 5)) + t.tag('No box yet: she calculates', 1040, 214, o(5, 0, ['5@calculates']));
    s += t.paper(X, 256, 1088, 134, 'The calculation', NAVY, o(0)) + [['10 million', 'documents', 0, 0, 'q'], ['3 pieces', 'each', 6, '@three', 'sum'], ['30 million', 'vectors', 7, '@vector', 'a']].map(function (q, i) { return t.chip(122 + i * 360, 330, 190, q[0], q[4], o(q[2], q[3], i === 2 ? ['8@thirty'] : [i ? '6@pieces' : '2@ten']), { h: 48, mid: 1 }) + t.txt(322 + i * 360, 362, q[1], o(q[2], q[3])) + (i < 2 ? t.txt(462 + i * 360, 362, i ? '=' : '×', i ? o(7, '@vector') : o(6, '@three'), { a: 'middle', s: t.bold }) : ''); }).join('');
    s += t.paper(X, 420, 1088, 178, 'The memory', TEAL, o(2, '@million', ['8@gigabytes'])) + bar(516, 'full numbers', 560, '92 GB', 8, '@ninety', '#8DA3C4') + bar(566, 'one bit each', 19, '3 GB', 9, '@three', '#93AB90') + t.txt(540, 574, 'some detail is lost: sort the best again', o(10, '@detail')) + t.note(X, 632, 'Calculated, 768 numbers in each vector', o(8, '@ninety'));
    return { s: s };
  };

  // step 14: filter first
  S[14] = function () {
    var s = '', X = 96, row = function (y, ti, c, a, b, on, w1, w2, bad, now) { return t.paper(X, y, 1088, 206, ti, c, o(0, 0, now)) + t.chip(122, y + 94, 250, a, bad ? 'q' : 'a', o(0), { h: 66, mid: 1 }) + t.ar('M382,' + (y + 127) + ' h30', [424, y + 127], o(on, w1)) + t.chip(438, y + 94, 250, b, bad ? 'a' : 'q', o(on, w1), { h: 66, mid: 1 }) + t.ar('M698,' + (y + 127) + ' h30', [740, y + 127], o(on, w2)); };
    s += row(112, 'The common way', RED, 'search', 'remove secret ones', 2, '@removes', '@empty', 1, ['1@weak', '2@after']) + t.chip(754, 206, 300, 'an empty page', 'off', o(2, '@empty', ['2@empty']), { h: 66, mid: 1, dash: 1 }) + t.no(1110, 239, o(2, '@page'));
    s += row(350, 'The good way: in the database', GREEN, 'filter by user', 'search', 3, '@filter', '@first', 0, ['3@database']) + t.chip(754, 444, 300, 'documents to open', 'a', o(3, '@first', ['3@filter']), { h: 66, mid: 1 }) + t.ok(1110, 477, o(3, '@first'));
    s += t.tag('First the size, then the boxes', 640, 594, o(4, '@size', ['4@size', '4@draw']));
    return { s: s, dy: 4 };
  };

  // step 15: the checks come first
  S[15] = function () {
    var s = '', X = 96, x = [96, 470, 844], w = 340;
    s += t.paper(x[0], 112, w, 260, 'The research paper', TEAL, o(0, 0, ['1@paper'])) + t.txt(122, 212, 'one result', o(0, 0, ['1@result']), B) + t.txt(122, 262, 'The study: 20 papers', o(3, '@study')) + t.txt(122, 298, 'the best agent: 21 %', o(3, '@best'), B) + t.tag('Hard', 376, 206, o(2, '@hard', ['2@hard']));
    s += t.ar('M446,300 H452', [464, 300], o(5, '@writes')) + t.paper(x[1], 112, w, 260, 'The list of checks', GREEN, o(5, '@list', ['5@list', '6@list'])) + ['Same data? yes or no', 'Same model? yes or no', 'Same score? yes or no'].map(function (q, i) { return t.txt(530, 214 + i * 50, q, o(5, L(5, '@checks') + i * 220)) + t.ok(506, 206 + i * 50, o(6, L(6, '@approves') + i * 150)); }).join('');
    s += t.paper(x[2], 112, w, 260, 'The agent', NAVY, o(0, 0, ['1@agent', '6@agent'])) + t.net(1014, 226, .8, 'm15', o(0, 0, ['1@agent']), 0) + t.txt(1014, 312, 'reads the list', o(6, '@from'), { a: 'middle' }) + t.txt(1014, 346, 'cannot change it', o(6, '@cannot', ['6@change']), { a: 'middle', s: t.bold }) + t.ar('M834,300 H824', [816, 300], o(6, '@from'), NAVY, { a: 180 });
    s += t.person(ZOE, 150, 584, 1.25, o(0, 0, ['4@zoe']), {}, 0) + t.tag('Plan for a run that fails', 370, 500, o(4, '@fails', ['4@fails'])) + t.person(t.ASK, 640, 584, 1.25, o(0, 0, ['6@researcher']), {}, 0) + t.tag('The researcher approves', 616, 430, o(6, '@approves', ['6@approves']));
    s += t.paper(790, 420, 394, 170, 'The agent picks its checks', RED, o(7, 0, ['7@own'])) + t.txt(816, 514, 'at the end', o(7, '@end')) + t.txt(816, 554, 'each run looks like a success', o(7, '@success'), B);
    return { s: s, dy: 6 };
  };

  // step 16: the small run
  S[16] = function () {
    var s = '', X = 96;
    s += t.paper(X, 130, 330, 210, 'A small run', TEAL, o(0, 0, ['1@run'])) + t.net(180, 260, .7, 'm16', o(0, 0, ['1@agent']), 0) + t.txt(270, 250, 'costs little', o(1, '@small'), B) + t.ar('M438,235 H500', [512, 235], o(2, '@good')) + t.chip(526, 200, 228, 'a good result?', 'sum', o(0, 0, ['2@result']), { h: 70, mid: 1 }) + t.ar('M766,235 H828', [840, 235], o(2, '@starts'), GREEN) + t.txt(800, 214, 'yes', o(2, '@starts'), { a: 'middle', s: t.bold }) + t.paper(854, 130, 330, 210, 'The full run', NAVY, o(2, '@full', ['2@full'])) + t.txt(880, 236, 'the full data', o(2, '@full')) + t.txt(880, 280, 'costs much more', o(2, L(2, '@full') + 300));
    s += t.ar('M640,280 V390', [640, 402], o(3, '@report'), RED, { a: 90 }) + t.txt(660, 350, 'no', o(3, '@report'), B) + t.paper(X, 416, 1088, 170, 'The report', GREEN, o(0, 0, ['3@report'])) + t.chip(122, 504, 250, 'reproduced', 'a', o(0), { h: 58, mid: 1 }) + t.chip(396, 504, 250, 'not reproduced', 'bad', o(3, '@reproduced', ['3@reproduced']), { h: 58, mid: 1 }) + t.txt(680, 541, 'both are results', o(4, '@result'), B) + t.ok(888, 533, o(4, '@result'));
    s += t.tag('First the checks, then the code', 960, 446, o(5, '@checks', ['5@checks', '5@code']));
    return { s: s, dy: 4 };
  };

  // step 17: the rules
  S[17] = function () {
    var s = '', X = 96, a = 122, u = 51.8, P = [['Assumptions', 4], ['Flow', 6], ['Tests', 5], ['Failures', 3], ['Cost', 2]], at = 0, R = [['1. Assumptions with numbers', 4, '@assumptions'], ['2. Split: model and code', 5, '@split'], ['3. Five minutes for failures and cost', 6, '@five'], ['4. No part is empty', 7, '@empty']];
    s += t.paper(X, 112, 1088, 200, 'Twenty minutes', NAVY, o(0, 0, ['1@twenty'])) + P.map(function (p, i) { var x = a + at * u; at += p[1]; return t.chip(x, 196, p[1] * u - 5, p[0], ['q', 'a', 'sum', 'bad', 'w'][i], o(i ? 2 : 0, i ? L(2, '@time') + i * 250 : 0, i > 2 ? ['6@' + ['failures', 'cost'][i - 3]] : i ? [] : ['4@assumptions']), { h: 62, mid: 1 }) + t.txt(x + p[1] * u / 2, 292, p[1] + ' min', o(i ? 2 : 0, i ? L(2, '@time') + i * 250 : 0), { a: 'middle' }); }).join('');
    s += t.person(ZOE, 170, 540, 1.3, o(0, 0, ['2@she']), {}, 0) + t.paper(270, 346, 560, 240, 'Four rules', GREEN, o(3, 0, ['3@rules'])) + R.map(function (r, i) { return t.txt(296, 440 + i * 40, r[0], o(r[1], r[2]), B) + t.ok(794, 432 + i * 40, o(r[1], L(r[1], r[2]) + 250)); }).join('');
    s += t.clock(930, 450, 62, 20, o(8, '@page', ['9@timer'])) + t.txt(1012, 420, 'Your turn:', o(8, '@now'), B) + t.txt(1012, 458, 'one case', o(8, '@case')) + t.txt(1012, 496, 'five parts', o(9, '@five')) + t.txt(1012, 534, 'then the score', o(9, '@score')) + t.note(X, 622, 'Example split of the minutes', o(0));
    return { s: s };
  };
  t.lazy({"1": ["The page of Zoe"], "6": ["The design of Zoe"], "10": ["The fee bot"]});
})();
