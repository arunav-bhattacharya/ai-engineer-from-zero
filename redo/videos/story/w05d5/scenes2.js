/* Steps 10 to 18: top k, the question about Paris, three medals on a slow day, the threshold, the own limit, the index, its recall, the small bot, the end. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, NINA = k.CAST.Nina, tok = k.tok, TEAL = '#5E9698';
  var WEAK = [['Payments after 8 pm ...', '0.48'], ['A savings account ...', '0.41'], ['The cafeteria ...', '0.31']];

  // step 10: the name and the defaults
  S[10] = function () {
    var s = '', X = 96, W = 1088;
    s += t.paper(X, 112, W, 292, 'What a framework keeps, if you change nothing', NAVY, o(0, 0, ['1@number'])) + [['LangChain4j', 3, '@three'], ['Spring AI', 4, '@four'], ['Quarkus Easy RAG', 5, '@five']].map(function (q, i) { var y = 196 + i * 66, z = t.txt(X + 26, y + 34, q[0], o(2, '@java'), B), j; for (j = 0; j < q[1]; j++) z += t.chip(X + 290 + j * 126, y, 112, 'chunk ' + (j + 1), 'a', o(2, L(2, q[2]) + j * 90, ['2' + q[2]]), { mid: 1, h: 50 }); return z + t.txt(X + W - 40, y + 34, String(q[1]), o(2, q[2]), { a: 'end', s: t.bold }); }).join('');
    s += t.tag('Top k', X + W - 80, 139, o(1, '@top', ['1@top'])) + t.card(X, 446, 520, ['Start here', 'Three to five short chunks'], o(3, 0, ['3@three', '3@five'])) + t.card(664, 446, 520, ['Then measure', 'With your own questions'], o(3, '@measure', ['3@measure']), GREEN);
    return { s: s, dy: 20 };
  };

  // step 11: no document has the answer
  S[11] = function () {
    var C = k.chatPlace({ name: 'Nina', app: 'Help bot', x: 236, y: 108, w: 394, h: 500 }), s = '', X = 700, W = 484, i;
    s += t.person(NINA, 146, 470, 1.4, o(0, 0, ['1@nina']), { pose: 'phone' }, 'Nina') + C.win({ on: 0 }) + C.q(182, ['What is the weather', 'in Paris?'], o(1, '@weather', ['1@paris']));
    s += t.paper(X, 108, W, 290, 'What the search returns', TEAL, o(0, 0, ['4@search'])); for (i = 0; i < 3; i++) s += t.chip(X + 20, 188 + i * 64, W - 40, '?', 'off', o(4, L(4, '@many') + i * 200, [], '5@same'), { h: 50, dash: 1, mid: 1 }) + t.li(X + 20, 188 + i * 64, W - 40, WEAK[i][0], WEAK[i][1], 'bad', o(5, L(5, '@same') + i * 240, ['5@number', '6@none']));
    s += t.ltag('No document has the answer', X, 440, o(2, '@document', ['2@answer'])) + t.ltag('Three again', X, 496, o(5, '@number', ['5@number', '6@same'])) + t.ltag('None is good', X + 180, 496, o(6, '@none', ['6@good']));
    s += C.a(300, ['An answer from', 'the wrong text'], o(7, '@answer', ['7@wrong']), '#F4E2DD') + t.note(X, 604, 'Example scores', o(5, '@same'));
    return { s: s };
  };

  // step 12: three medals on a slow day
  S[12] = function () {
    var s = t.pool([]), X = 744, W = 440;
    s += t.tag('A slow day', 230, 520, o(2, '@slow', ['2@slow', '4@slow'])) + t.tag('Nina', 380, 606, o(0));
    s += t.paper(X, 108, W, 236, 'Race: seconds', '#8DA3C4', o(0, 0, ['1@medals'])) + [['3', '71'], ['1', '74'], ['5', '80']].map(function (q, i) { var y = 184 + i * 50; return t.chip(X + 20, y, W - 40, '', 'w', o(0), { h: 42 }) + t.txt(X + 80, y + 29, 'Swimmer ' + q[0], o(0)) + t.txt(X + W - 36, y + 29, q[1], o(0), { a: 'end', s: t.bold }) + t.medal(X + 48, y + 21, i + 1, o(1, L(1, '@three') + i * 220, ['2@three'])); }).join('');
    s += t.paper(X, 372, W, 236, 'National final', NAVY, o(3, '@national', ['3@final'])) + t.txt(X + 26, 470, 'Limit: faster than 60 seconds', o(3, '@limit', []), B) + t.no(X + 40, 512, o(4, '@nobody')) + t.txt(X + 66, 520, 'Nobody goes to the final', o(4, '@nobody'), {});
    s += t.txt(X + 26, 572, 'A longer race: 300 seconds', o(5, '@long'), B) + t.tag('Own limit', X + W - 78, 398, o(5, '@own', ['5@own'])) + t.note(X, 634, 'Example numbers', o(0));
    return { s: s };
  };

  // step 13: a threshold in the bot, and a number that does not travel
  S[13] = function () {
    var s = '', X = 96, W = 480, Y = 624, V = 560, sx = function (v) { return Y + 40 + v * 470; };
    s += t.paper(X, 112, W, 306, 'Search result', TEAL, o(0)) + WEAK.map(function (q, i) { return t.li(X + 20, 188 + i * 74, W - 40, q[0], q[1], 'bad', o(0, 0, [], 2)) + t.chip(X + 20, 188 + i * 74, W - 40, q[0], 'off', o(2, L(2, '@dropped') + i * 160), { h: 48, dash: 1 }) + t.txt(X + W - 36, 220 + i * 74, q[1], o(2, L(2, '@dropped') + i * 160), { a: 'end', s: t.bold }); }).join('') + t.tag('Threshold 0.55', X + W - 104, 139, o(1, '@threshold', ['1@threshold', '2@minimum']));
    s += t.msg(X, 456, ['I do not know.'], o(3, '@say', ['3@know']), { fill: '#E1ECE2' }) + t.note(X, 560, 'Example scores and threshold', o(0));
    s += t.paper(Y, 112, V, 380, 'Each model has its own range', '#84749B', o(0, 0, ['5@range'])) + [['Older model', .85, 230, 5, '@model'], ['Newer models', .45, 360, 6, '@newer']].map(function (q) { return t.txt(Y + 26, q[2], q[0], o(q[3], q[4]), B) + t.scale(Y + 40, q[2] + 36, 470, undefined, o(q[3], q[4])) + t.dot(sx(q[1]), q[2] + 36, 12, NAVY, o(q[3], q[3] === 6 ? '@point' : q[4], q[3] === 6 ? ['6@point'] : [])) + t.txt(sx(q[1]) - 10, q[2] + 10, 'about ' + q[1], o(q[3], q[3] === 6 ? '@point' : q[4])); }).join('');
    s += t.line('M' + sx(.8) + ',200 V446', '#A06353', 3, o(4, '@number'), 1) + t.tag('Copied limit: 0.8', sx(.8) - 60, 530, o(4, '@copy', ['4@copy', '7@limit'])) + t.tag('Drops almost everything', sx(.8) - 60, 584, o(7, '@drops', ['7@drops'])) + t.note(Y, 636, 'One published test, a few pairs of words', o(6, '@test'));
    return { s: s };
  };

  // step 14: two groups and the gap
  S[14] = function () {
    var s = '', X = 96, W = 1088, sx = function (v) { return X + 40 + (v - .2) * 1330; }, A = [.62, .66, .7, .73, .77, .81], N = [.31, .36, .4, .44, .48];
    s += t.paper(X, 112, W, 330, 'The best score of each question', NAVY, o(0, 0, ['2@score'])) + t.line('M' + sx(.2) + ',330 H' + sx(.95), '#C3CAD8', 8, o(0)) + [.2, .4, .6, .8].map(function (v) { return t.txt(sx(v), 376, v.toFixed(1), o(0), { a: 'middle' }); }).join('');
    s += t.tag('The documents do not answer', sx(.4), 226, o(1, '@not', ['1@not'])) + t.tag('The documents answer', sx(.715), 226, o(1, '@answer', ['1@answer']));
    s += N.map(function (v, i) { return t.dot(sx(v), 330, 13, RED, o(2, L(2, '@note') + i * 120)); }).join('') + A.map(function (v, i) { return t.dot(sx(v), 330, 13, GREEN, o(2, L(2, '@best') + i * 120)); }).join('');
    s += t.line('M' + sx(.55) + ',270 V402', NAVY, 3.4, o(3, '@limit'), 1) + t.tag('Limit 0.55', sx(.55), 480, o(3, '@limit', ['3@limit', '3@between'])) + t.tag('A new model: do it again', 900, 560, o(3, '@again', ['3@again'])) + t.note(X, 610, 'Example numbers', o(0));
    return { s: s };
  };

  // the dots of a large set; the five best ones near the question
  var PT = (function () { var a = [], i, j, r = function (n) { var v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); }; for (i = 0; i < 12; i++) for (j = 0; j < 7; j++) a.push([24 + i * 38 + r(i * 7 + j) * 20, 20 + j * 34 + r(i * 31 + j * 3 + 5) * 16]); return a; })(), Q0 = [262, 126], ORD = PT.map(function (p, i) { return [Math.hypot(p[0] - Q0[0], p[1] - Q0[1]), i]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (q) { return q[1]; });
  var field = function (x, y, f, op) { return k.part(PT.map(function (p, i) { var z = f(ORD.indexOf(i), p, i); return '<circle cx="' + (x + p[0]) + '" cy="' + (y + p[1]) + '" r="' + z[1] + '" fill="' + z[0] + '"/>'; }).join(''), t.KP(op)); };
  // step 15: exact search and an index
  S[15] = function () {
    var s = '', X = 96, Y = 664, W = 520, y = 178, q = function (x, op) { return k.part('<path d="M' + (x + Q0[0]) + ',' + (y + Q0[1] - 11) + ' l4,8 8,1 -6,6 2,8 -8,-4 -8,4 2,-8 -6,-6 8,-1 Z" fill="' + NAVY + '"/>', t.KP(op)); }, seen = function (n, p) { return p[0] > 150 && p[0] < 372 && p[1] < 172; }, idx = o(3, '@miss'), five = ORD.slice(0, 5), lost = five.filter(function (i) { return !seen(0, PT[i]); });
    var hide = function (n) { return n === 4; };
    s += t.win(X, 112, W, 330, 'Exact search', 'data', o(0, 0, ['1@comparison', '4@exact'])) + field(X + 14, y - 6, function () { return ['#8DA3C4', 5.5]; }, o(0)) + q(X + 14, o(0));
    s += t.win(Y, 112, W, 330, 'An index', 'data', o(2, '@index', ['2@index', '5@index'])) + field(Y + 14, y - 6, function (n, p) { return seen(n, p) && !hide(n) ? ['#8DA3C4', 5.5] : ['#E1E5EC', 4.5]; }, o(2, '@skips')) + q(Y + 14, o(2, '@index'));
    s += t.tag('Slow with a million', X + W - 124, 138, o(1, '@slow', ['1@slow'], '4@exact')) + t.tag('The true result', X + W - 104, 138, o(4, '@true', ['4@true'])) + t.tag('Fast', Y + W - 50, 138, o(3, '@fast', ['3@fast']));
    s += field(X + 14, y - 6, function (n) { return n < 5 ? [GREEN, 9] : ['none', 1]; }, o(4, '@everything')) + field(Y + 14, y - 6, function (n) { return n < 4 ? [GREEN, 9] : ['none', 1]; }, o(5, '@compare')) + k.part('<circle cx="' + (Y + 14 + PT[ORD[4]][0]) + '" cy="' + (y - 6 + PT[ORD[4]][1]) + '" r="11" fill="#F4E2DD" stroke="' + RED + '" stroke-width="2.4"/>', t.KP(o(3, '@miss', [])));
    s += t.txt(X, 490, 'The true best five', o(4, '@everything'), B) + [0, 1, 2, 3, 4].map(function (i) { return k.part(k.cell(X + 24 + i * 56, 528, 'ok', 44), t.KP(o(4, L(4, '@everything') + i * 120))); }).join('') + t.txt(Y, 490, 'The index finds', o(5, '@compare'), B) + [0, 1, 2, 3, 4].map(function (i) { return k.part(k.cell(Y + 24 + i * 56, 528, i < 4 ? 'ok' : 'bad', 44), t.KP(o(6, L(6, '@four') + i * 150))); }).join('');
    s += t.tag('4 of 5: recall 80 %', Y + 402, 528, o(6, '@recall', ['6@recall'])) + t.note(X, 610, 'The star is the question', o(0));
    return { s: s, dy: 8 };
  };

  // step 16: a longer list of candidates
  S[16] = function () {
    var s = '', X = 96, W = 1088, bx = X + 330, bw = 680, y = [232, 352], range = function (i, a, b, c, op) { return k.part('<rect x="' + (bx + bw * a) + '" y="' + (y[i] - 20) + '" width="' + Math.max(12, bw * (b - a)) + '" height="40" rx="7" fill="' + c + '"/>', t.KP(op)); };
    s += t.paper(X, 112, W, 350, 'Recall: the share of the true best that the index finds', NAVY, o(0)) + [0, 1].map(function (i) { return k.part('<rect x="' + bx + '" y="' + (y[i] - 20) + '" width="' + bw + '" height="40" rx="7" fill="#EEF0F4"/>', t.KP(o(0))); }).join('');
    s += t.txt(X + 26, y[0] - 4, 'Default list', o(0), B) + t.txt(X + 26, y[0] + 26, '40 candidates', o(1, '@candidates')) + t.txt(X + 26, y[1] - 4, 'Long list', o(1, '@more'), B) + t.txt(X + 26, y[1] + 26, '200 candidates', o(1, '@candidates'));
    s += range(0, .64, .88, '#8DA3C4', o(3, '@between')) + t.txt(bx + bw * .64 - 12, y[0] + 8, '64 %', o(3, '@sixty'), { a: 'end', s: t.bold }) + t.txt(bx + bw * .88 + 12, y[0] + 8, '88 %', o(3, '@eighty'), B) + range(1, .98, 1, NAVY, o(4, '@longer')) + t.txt(bx + bw * .98 - 12, y[1] + 8, '98 % or more', o(4, '@ninety'), { a: 'end', s: t.bold });
    s += t.txt(bx, 426, '0 %', o(0)) + t.txt(bx + bw, 426, '100 %', o(0), { a: 'end' }) + t.ltag('Finds more', X, 516, o(2, '@more', ['2@more'])) + t.ltag('Slower', X + 170, 516, o(2, '@slower', ['2@slower'])) + t.note(X, 606, 'Real runs on our computer: 10,000 random vectors in Postgres', o(3, '@tests'));
    return { s: s, dy: 10 };
  };

  // step 17: the small bot
  S[17] = function () {
    var s = '', X = 96, Y = 664, W = 520, i;
    s += t.win(X, 116, W, 250, 'The help bot of Nina', 'chat', o(0, 0, ['1@bot'])) + t.person(NINA, X + 74, 334, 1.2, o(0), { pose: 'phone' }); for (i = 0; i < 6; i++) s += k.part(k.page(X + 210 + (i % 3) * 86, 222 + (i > 2 ? 78 : 0), 1.15, i ? 0 : GREEN), t.KP(o(0))); s += t.txt(X + 466, 262, '6 texts', o(0), { a: 'middle', s: t.bold });
    s += t.ltag('No index', X, 412, o(1, '@index', ['1@index'])) + t.ltag('Exact search', X + 146, 412, o(2, '@exact', ['2@exact'])) + t.ok(X + 20, 480, o(2, '@instant')) + t.txt(X + 46, 488, 'Instant', o(2, '@instant'), B) + t.ok(X + 200, 480, o(2, '@misses')) + t.txt(X + 226, 488, 'Misses nothing', o(2, '@misses'), B);
    s += t.paper(Y, 116, W, 250, 'With an index', NAVY, o(0, 0, ['3@index'])) + t.card(Y + 30, 200, 210, ['1. Measure', 'against exact'], o(3, '@measure', ['3@measure', '3@exact'])) + t.card(Y + 280, 200, 210, ['2. Tune', 'after that'], o(3, '@tune', ['3@tune']), GREEN) + t.ar('M' + (Y + 246) + ',247 H' + (Y + 262), [Y + 274, 247], o(3, '@tune'));
    return { s: s, dy: 40 };
  };

  // step 18: the whole way, and the task
  S[18] = function () {
    var s = '', y = 150, H = 96, bx = [[96, 214, ['Question', 'and its vector']], [356, 214, ['Scores', 'one for each text']], [616, 214, ['Sort', 'best first']], [876, 308, ['The best few', 'go to the model']]];
    s += bx.map(function (q, i) { return t.card(q[0], y, q[1], q[2], o(0, 0, [['1@question', '3@vector'], ['1@scores', '4@number'], ['1@sorts'], ['1@best', '5@keep']][i]), i === 3 ? GREEN : NAVY) + (i < 3 ? t.ar('M' + (q[0] + q[1] + 8) + ',197 H' + (bx[i + 1][0] - 20), [bx[i + 1][0] - 8, 197], o(0)) : ''); }).join('');
    s += t.sheet(96, 280, 1088, 164, o(0)) + [['A minimum score stops the weak ones', 2, '@minimum'], ['Normalize each vector', 3, '@normalize'], ['Distance or similarity: know it', 4, '@distance'], ['Three to five chunks at the start', 5, '@three'], ['Your own threshold for each model', 6, '@threshold']].map(function (q, i) { var x = i > 2 ? 640 : 110, yy = 316 + (i % 3) * 50; return t.ok(x, yy - 8, o(q[1], q[2])) + t.txt(x + 28, yy, q[0], o(q[1], q[2]), B); }).join('');
    s += t.tag('Your task', 160, 520, o(7, '@task', ['7@task'])) + t.chip(240, 498, 346, '+ 2 questions with an answer', 'a', o(8, '@two', ['8@two']), { h: 46 }) + t.chip(604, 498, 270, '+ 1 without an answer', 'bad', o(8, '@one', ['8@one']), { h: 46 }) + t.tag('Does the limit move?', 1050, 521, o(8, '@limit', ['8@limit']));
    return { s: s };
  };
  t.lazy({"1": ["Six documents"], "4": ["Two vectors"], "6": [], "7": ["Diving: points"], "8": ["Clear names", "One place converts"], "9": ["An answer that needs two"], "11": ["What the search returns"], "13": ["Each model has its own range"], "17": ["With an index"]});
})();
