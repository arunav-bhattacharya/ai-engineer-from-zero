/* Steps 1 to 9: the interview, the measurement, the search, the answer, the three ways, the car, the table of symptoms, faults before the search, two studies. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, KATE = k.CAST.Kate, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', PL = '#84749B';
  var lock = function (x, y) { return '<path d="M' + (x - 6) + ',' + (y - 3) + ' v-5 a6,6 0 0 1 12,0 v5" fill="none" stroke="' + RED + '" stroke-width="2.6"/><rect x="' + (x - 9) + '" y="' + (y - 3) + '" width="18" height="14" rx="3" fill="' + RED + '"/>'; };

  // step 1: the room, the question, the bot, the list without an order
  S[1] = function () {
    var X = 660, s = t.talk(330, 370, 1.22, ['1@kate', '5@kate', '7@she'], ['1@question']), F = ['Keywords', 'Reranking', 'Rewrites', 'Chunking', 'Citations', 'A cache', 'A new model', 'Permissions'];
    s += t.tag('Kate', 200, 600, { on: 0, now: ['1@kate', '5@kate', '7@she'] }) + t.tag('Interviewer', 420, 600, { on: 0, now: ['1@question'] });
    s += t.card(X, 112, 524, ['Your RAG bot gives wrong answers.', 'How do you improve it?'], { on: 2, now: ['2@wrong', '3@improve'], wait: '@your' }, RED);
    s += t.sheet(X, 244, 524, 150, { on: 4, now: [], wait: '@rag' }, '#F6F8FC') + part(k.page(700, 306, 1.1, CB) + k.page(748, 306, 1.1, CB) + text(724, 372, 'Docs', { a: 'middle' }), KP({ on: 4, wait: '@docs' })) + t.ar('M784,306 H846', [858, 306], { on: 4, wait: '@searches' }) + part('<rect x="868" y="270" width="108" height="72" rx="10" fill="#fff" stroke="#C3CAD8" stroke-width="1.6"/>' + text(922, 314, 'RAG bot', { a: 'middle', s: t.bold }), KP({ on: 4, wait: '@rag' })) + t.ar('M986,306 H1034', [1046, 306], { on: 4, wait: '@model' }) + t.net(1112, 300, .58, 'n1', { on: 4, now: [], wait: '@model' }, 0) + t.txt(1112, 378, 'Model', { on: 4, wait: '@model' }, { a: 'middle' });
    F.forEach(function (q, i) { var x = X + (i % 3) * 178, y = 440 + Math.floor(i / 3) * 56; if (i > 5) x += 0; s += part('<rect class="sheet" x="' + x + '" y="' + (y - 21) + '" width="168" height="42" rx="8"/>' + text(x + 84, y + 8, q, { a: 'middle' }), KP({ on: 5, wait: L(5, '@many') + i * 130 })); });
    s += t.tag('Which one?', X + 445, 552, { on: 6, now: ['6@list', '7@right'], wait: '@list' }) + t.tag('How does she choose?', X + 262, 614, { on: 7, now: ['7@choose', '8@question'], wait: '@choose' });
    return { s: s, go: { 4: function (mv) { if (mv) k.pulse('n1', mv, [L(4, '@answers')]); } } };
  };

  // step 2: the log, the questions with their docs, the number to beat
  S[2] = function () {
    var s = '', X = 420, W = 764, Q = [['What does error R03 mean?', 'codes.md'], ['How much is the late fee?', 'fees.md'], ['Can I cancel a payment?', 'payments.md'], ['When is the cutoff time?', 'cutoff.md']], i;
    s += t.fig(KATE, 150, 330, 1.5, { on: 0, now: ['1@kate'] }, { pose: 'type' }, 'Kate') + t.tag('First a number', 186, 460, { on: 1, now: ['1@measurement'], wait: '@measurement' }) + t.paper(96, 500, 250, 130, 'The log', '#8793AC', { on: 0, now: ['2@logs'] }) + part('<path d="M122,582 h180 M122,604 h130" stroke="#D3D8E3" stroke-width="6" stroke-linecap="round"/>', KP({ on: 0 })) + t.ar('M356,566 H382 V300 H396', [408, 300], { on: 2, wait: '@questions' });
    s += t.paper(X, 112, W, 330, 'Labeled questions', TEAL, { on: 0, now: [] }) + t.txt(X + W - 24, 155, 'The doc with the answer', { on: 3, wait: '@doc' }, { a: 'end', s: t.bold });
    Q.forEach(function (q, j) { var y = 212 + j * 50; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="44" rx="8"/>' + text(X + 24, y, q[0]), KP({ on: 2, now: j ? [] : ['2@questions'], wait: L(2, '@twenty') + j * 200 })) + part(k.page(X + W - 192, y - 8, .5, CB) + text(X + W - 24, y, q[1], { a: 'end' }), KP({ on: 3, wait: L(3, '@holds') + j * 180 })); });
    s += t.note(X + 24, 420, '... 20 to 30 in all. Example questions', { on: 2, wait: '@thirty' });
    s += t.txt(X, 496, 'Questions with the right doc in the results', { on: 4, wait: 0 }, B);
    for (i = 0; i < 24; i++) s += part(k.cell(X + 16 + i * 32, 534, i % 3 === 1 ? 'bad' : 'ok', 24), KP({ on: 4, wait: 200 + i * 45 }));
    s += t.tag('The number to beat', X + 125, 596, { on: 4, now: ['4@beat'], wait: '@number' }) + t.note(X + W, 602, 'A sketch, no measured values', { on: 4, wait: '@number' }, 'end');
    return { s: s };
  };

  // step 3: rewrite, filter, two lists, one list, a second model
  S[3] = function () {
    var s = '', head = function (x, w, n, a, on) { return part(text(x, 148, n + '. ' + a, B), KP(on)); };
    s += head(96, 0, 1, 'Full question', { on: 0 }) + part(k.msg(96, 176, ['And for a business?'], { fill: '#DCE5F4' }).s, KP({ on: 0 })) + t.ar('M200,232 V270', [200, 282], { on: 2, wait: '@turns' }, NAVY, { a: 90 }) + part(k.msg(96, 294, ['How much is the late', 'fee for a business?'], { fill: '#E1ECE2' }).s, KP({ on: 2, wait: '@full' }));
    s += head(420, 0, 2, 'Allowed docs', { on: 0 });
    for (var i = 0; i < 6; i++) { var x = 446 + (i % 3) * 70, y = 212 + Math.floor(i / 3) * 84, bad = i === 2 || i === 3; s += part('<g' + (bad ? ' opacity=".5"' : '') + '>' + k.page(x, y, 1.1, bad ? '#D3D8E3' : CB) + '</g>' + (bad ? lock(x, y) : ''), KP({ on: 3, wait: L(3, '@docs') + i * 80 })); }
    s += t.tag('Locked: not for this user', 545, 364, { on: 3, off: 5, now: ['3@user'], wait: '@user' }) + t.ar('M364,316 H396', [408, 316], { on: 3, wait: '@keeps' });
    var li = function (x, name, ids, w) { return t.sheet(x, 176, 130, 176, { on: 0, now: ['4' + w] }) + t.txt(x + 65, 208, name, { on: 0 }, { a: 'middle', s: t.bold }) + ids.map(function (q, j) { return t.txt(x + 65, 248 + j * 40, q, { on: 4, wait: L(4, w) + 200 + j * 120 }, { a: 'middle' }); }).join(''); };
    s += head(740, 0, 3, 'Wide search', { on: 0 }) + li(740, 'Keywords', ['A', 'B', 'C'], '@keywords') + li(886, 'Meaning', ['B', 'D', 'A'], '@meaning') + t.ar('M640,270 H708', [720, 270], { on: 4, wait: '@searches' });
    s += t.sheet(1062, 176, 122, 216, { on: 0, now: ['4@joins'] }) + t.txt(1123, 208, 'Joined', { on: 0 }, { a: 'middle', s: t.bold }) + ['B', 'A', 'D', 'C'].map(function (q, j) { return t.txt(1123, 248 + j * 40, q, { on: 4, wait: L(4, '@joins') + 150 + j * 100 }, { a: 'middle' }); }).join('') + t.ar('M1022,270 H1040', [1054, 270], { on: 4, wait: '@joins' });
    s += t.ar('M1123,402 V432 H972 V452', [972, 464], { on: 5, wait: '@second' }, NAVY, { a: 90 }) + part(text(740, 440, '4. Reranking', B), KP({ on: 0 })) + t.net(972, 540, .7, 'n3', { on: 0, now: ['5@model', '6@reranking'] }, 0) + t.ar('M1046,540 H1090', [1102, 540], { on: 5, wait: '@sorts' }) + t.sheet(1112, 450, 72, 180, { on: 0 }) + ['D', 'B', 'A', 'C'].map(function (q, j) { return t.txt(1148, 490 + j * 40, q, { on: 5, wait: L(5, '@results') + j * 100 }, { a: 'middle', s: j ? '' : t.bold }); }).join('');
    s += t.card(96, 470, 560, ['Only if the numbers support it', 'Run the test with reranking and without it.'], { on: 5, now: ['5@numbers'], wait: '@numbers' }, OL) + t.tag('Reranking', 810, 540, { on: 6, now: ['6@reranking'], wait: '@reranking' }) + t.note(96, 620, 'Example question and results', { on: 0 });
    return { s: s, go: { 5: function (mv) { if (mv) k.pulse('n3', mv, [L(5, '@model')]); } } };
  };

  // step 4: refuse or answer, check, log; the whole list at the right
  S[4] = function () {
    var s = '', X = 96, W = 520, Z = 690, V = 494, R = [['Measure on real questions', 5], ['Make a full question', 5], ['Filter and search wide', 5], ['Rerank, if it helps', 5], ['Refuse when nothing fits', 2], ['Answer with checked sources', 3], ['Log, and measure again', 4]];
    s += t.sheet(X, 112, W, 150, { on: 0, now: ['2@refuses'] }) + part(text(X + 24, 152, 'No text fits', B), KP({ on: 0 })) + part(k.msg(X + 24, 180, ["I don't know based on the docs."]).s, KP({ on: 2, wait: '@refuses' }));
    s += t.sheet(X, 286, W, 196, { on: 0, now: ['3@answers'] }) + part(text(X + 24, 326, 'A text fits', B), KP({ on: 0 })) + part(k.msg(X + 24, 352, ['The late fee is $30 [fees.md#1].'], { fill: '#E1ECE2' }).s, KP({ on: 3, wait: '@answers' })) + part(k.icon('code', X + 42, 442, 1.1) + text(X + 72, 450, 'Code: did we send fees.md#1?'), KP({ on: 3, wait: '@code' })) + t.ok(X + W - 40, 442, { on: 3, wait: '@exist' });
    s += t.ar('M' + (X + W / 2) + ',492 V514', [X + W / 2, 526], { on: 4, wait: '@logs' }, NAVY, { a: 90 }) + t.sheet(X, 536, W, 72, { on: 4, now: ['4@logs'], wait: '@logs' }) + part(text(X + 24, 580, 'Log', B) + text(X + 92, 580, 'question, results, answer, checks'), KP({ on: 4, wait: '@logs' }));
    s += t.paper(Z, 112, V, 430, 'The answer of Kate, in order', TEAL, { on: 0, now: ['5@steps'] }) + R.map(function (q, i) { var y = 212 + i * 48, m = i === 0 ? ['6@measure'] : i === 6 ? ['6@again'] : []; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 31) + '" width="' + (V - 24) + '" height="44" rx="8"/>' + text(Z + 26, y, (i + 1) + '.', B) + text(Z + 58, y, q[0]), KP(i < 4 ? { on: 0, now: m } : { on: q[1], now: m, wait: q[1] === 2 ? '@refuses' : q[1] === 3 ? '@answers' : '@logs' })); }).join('');
    s += t.tag('Say them aloud', Z + V / 2, 590, { on: 5, off: 6, now: ['5@aloud'], wait: '@aloud' }) + t.tag('Measure first, and again', Z + V / 2, 590, { on: 6, now: [6], wait: 0 }) + t.note(X, 630, 'The examples are from the lab of the page', { on: 2, wait: '@refuses' });
    return { s: s };
  };

  // step 5: three ways
  S[5] = function () {
    var s = '', X = [96, 472, 848], W = 336, C = [['No doc has it', '4@doc', '@doc', 'Write the doc', '4@writes', OL], ['The search missed it', '5@search', '@doc', 'Repair the search', '5@repairs', NAVY], ['The model had it', '6@model', '@model', 'Repair the answer step', '6@repairs', RED]];
    s += t.fig(KATE, 130, 250, 1.4, { on: 0, now: ['1@kate', '2@she'] }, {}) + t.card(200, 112, 330, ['One wrong answer', 'No change of the code yet'], { on: 1, now: ['1@wrong'], wait: '@wrong' }, RED) + t.tag('Where is the right text?', 850, 160, { on: 2, now: ['2@where'], wait: '@where' });
    C.forEach(function (c, i) { var x = X[i], m = x + W / 2, o = { on: 3, wait: L(3, '@three') + i * 220 }, n = +c[1][0], y0 = 412;
      s += t.ar('M850,190 V226 H' + m + ' V262', [m, 274], o, NAVY, { a: 90 }) + t.sheet(x, 286, W, 232, { on: 0, now: [c[1]] });
      ['Docs', 'Search', 'Model'].forEach(function (w, j) { var cx = x + 62 + j * 106; s += part((j === 0 ? k.page(cx, y0 - 24, .95, CB) : j === 1 ? '<circle cx="' + (cx - 4) + '" cy="' + (y0 - 28) + '" r="16" fill="#fff" stroke="' + CB + '" stroke-width="4"/><path d="M' + (cx + 8) + ',' + (y0 - 16) + ' l12,12" stroke="' + CB + '" stroke-width="5" stroke-linecap="round"/>' : '<g transform="translate(' + cx + ' ' + (y0 - 24) + ') scale(.4)">' + k.net('') + '</g>') + text(cx, y0 + 38, w, { a: 'middle' }), KP({ on: 0 })); var ok = i > j; s += part(ok ? k.tick(cx, y0 + 74) : i === j ? k.xmark(cx, y0 + 74) : '', KP({ on: n, wait: L(n, c[2]) + j * 150 })); });
      s += t.tag(c[0], m, 318, { on: n, now: [c[1]], wait: c[2] }) + t.ar('M' + m + ',528 V550', [m, 562], { on: n, wait: '@' + c[4].split('@')[1] }, GREEN, { a: 90 }) + t.tag(c[3], m, 590, { on: n, now: [c[4]], wait: '@' + c[4].split('@')[1] }); });
    return { s: s };
  };

  // step 6: the car of Kate
  S[6] = function () {
    var f = 1.5, X = 420, Y = 398, s = '', Q = PRO.Q, at = function (u, v) { var q = Q(0, 0, u, v); return [X + f * q[0], Y + f * q[1]]; }, c = at(-14, 14), a = at(76, 6), b = at(-66, -44), w = [c[0] + 1.9 * (25 - 15), c[1] + 1.9 * (12.5 + 7.5 - 7.6)], Z = 860;
    s += t.pic('Workshop', X, Y, f, { on: 0 }) + t.pic('Car', c[0], c[1], 1.9, { on: 0, now: ['1@car', '2@car'], off: '6@looked' }, {}, [90, 44]) + t.pic('Car', c[0], c[1], 1.9, { on: 6, now: ['6@brakes'], wait: '@looked' }, { wheel: 0 }, [90, 44]);
    s += part('<g fill="none" stroke="' + RED + '" stroke-width="3.4" stroke-linecap="round"><path d="M' + (w[0] + 30) + ',' + (w[1] + 10) + ' q10,8 6,20 M' + (w[0] + 42) + ',' + (w[1] + 2) + ' q18,14 10,36 M' + (w[0] + 54) + ',' + (w[1] - 6) + ' q26,20 14,52"/></g>', KP({ on: 2, wait: '@noise' }));
    s += t.fig(KATE, b[0], b[1], 1.5, { on: 0, now: ['1@kate', '5@kate'] }, {}) + t.fig(t.MAKER, a[0], a[1], 1.5, { on: 2, now: ['2@mechanic', '4@asked', '6@he'], wait: '@mechanic' }, { flip: 0 });
    s += t.tag('Kate', 176, 570, { on: 0, now: ['1@kate', '5@kate'] }) + t.tag('Mechanic', 300, 610, { on: 2, now: ['2@mechanic', '4@asked'], wait: '@mechanic' });
    s += t.card(Z, 118, 324, ['Change every part?'], { on: 3, now: ['3@every'], wait: '@change' }, RED) + t.no(Z + 296, 149, { on: 3, wait: '@every' });
    s += t.card(Z, 206, 324, ['When does the noise', 'come?'], { on: 4, now: ['4@noise'], wait: '@when' }, NAVY) + t.card(Z, 330, 324, ['Only at the brakes'], { on: 5, now: ['5@brakes'], wait: '@only' }, OL);
    s += t.sheet(Z, 424, 324, 170, { on: 6, now: ['6@pad'], wait: '@found' }) + part('<g transform="translate(' + (Z + 162) + ' 500) scale(1.7)">' + draw('BrakePad', 0, 0, 1, { thin: 1 }) + '</g>' + text(Z + 162, 566, 'A worn brake pad', { a: 'middle', s: t.bold }), KP({ on: 6, wait: '@found' }));
    return { s: s };
  };

  // step 7: symptom, stage, repair
  S[7] = function () {
    var X = 96, W = 1088, xs = [122, 580, 850], H = 78, Y = 112, s = t.sheet(X, Y, W, 380, { on: 0 }) + part('<path class="rule" d="M' + X + ',' + (Y + 98) + ' h' + W + '"/>', KP({ on: 0 }));
    s += t.txt(xs[0], 152, 'Symptom', { on: 0 }, B) + t.txt(xs[1], 152, 'Stage', { on: 0 }, B) + t.txt(xs[2], 152, 'Repair', { on: 0 }, B) + t.note(xs[0], 188, 'the noise of the car', { on: 1, wait: '@noise' }) + t.note(xs[1], 188, 'the part of the car', { on: 1, wait: '@part' }) + t.note(xs[2], 188, 'the new brake pad', { on: 2, wait: '@repair' });
    [['Misses the exact code R03', 'Search', 'Add a keyword search', 3, '@misses', 4, '@add'], ['The right text is in place 8', 'Search', 'Search wider, and rerank', 5, '@right', 6, '@search'], ['Invents sources', 'Answer', 'Check them in code', 7, '@invents', 8, '@check']].forEach(function (r, i) { var y = Y + 98 + H * (i + .5) + 10; s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 30) + '" width="' + (W - 20) + '" height="60" rx="8"/>' + text(xs[0], y + 8, r[0], B), KP({ on: r[3], now: [r[3] + r[4], r[5] + r[6]], wait: r[4] })) + t.txt(xs[1], y + 8, r[1], { on: r[3], wait: L(r[3], r[4]) + 500 }) + t.txt(xs[2], y + 8, r[2], { on: r[5], wait: r[6] }); });
    s += t.fig(KATE, 150, 634, 1.25, { on: 0, now: [] }, {}) + t.pic('Car', 280, 604, 1.2, { on: 0, now: ['1@noise'], off: 3 }, {}, [56, 27]) + t.tag('One symptom points to one stage', 640, 580, { on: 2, now: ['2@points'], wait: '@points' });
    return { s: s };
  };

  // step 8: an old page, a cut answer, no page
  S[8] = function () {
    var s = '', X = [96, 472, 848], W = 336, T = ['An old page in the index', 'Cut across two pieces', 'Nobody wrote it'], o = [{ on: 2, now: ['2@old'], wait: '@old' }, { on: 2, now: ['2@pieces'], wait: '@answer' }, { on: 3, now: ['3@nobody'], wait: '@page' }], m = X.map(function (x) { return x + W / 2; }), F = ['Rebuild the index', 'Repair the pieces', 'Write the page'];
    s += t.sheet(96, 112, 1088, 92, { on: 0 }, '#F6F8FC') + part(text(122, 166, 'Before the search', B), KP({ on: 0, })) + [['Write the docs', 430], ['Cut into pieces', 680], ['Build the index', 930]].map(function (q, i) { return part(label(0, 158, q[0], null, { left: q[1] }), { on: 1, wait: L(1, '@start') + i * 200, now: i === 0 ? ['3@wrote'] : i === 1 ? ['2@pieces'] : ['2@index'] }) + (i < 2 ? t.ar('M' + (q[1] + k.tw(q[0]) + 38) + ',158 H' + (q[1] + 230), [q[1] + 242, 158], { on: 1, wait: L(1, '@start') + 250 + i * 200 }) : ''); }).join('');
    T.forEach(function (q, i) { s += t.sheet(X[i], 236, W, 292, { on: 0, now: o[i].now }) + t.txt(m[i], 278, q, { on: 1, wait: L(1, '@start') + i * 200 }, { a: 'middle', s: t.bold }); });
    s += part(k.page(m[0] - 62, 372, 1.8, '#D3D8E3') + k.page(m[0] + 62, 372, 1.8, CB) + text(m[0] - 62, 458, 'fee: $25', { a: 'middle' }) + text(m[0] + 62, 458, 'fee: $30', { a: 'middle' }) + text(m[0] - 62, 494, 'old', { a: 'middle', s: t.bold }) + text(m[0] + 62, 494, 'new', { a: 'middle', s: t.bold }), KP({ on: 2, wait: '@page' }));
    s += part('<rect class="sheet" x="' + (m[1] - 132) + '" y="306" width="264" height="74" rx="9"/><rect class="sheet" x="' + (m[1] - 132) + '" y="412" width="264" height="74" rx="9"/>' + text(m[1], 351, 'You can ask for one', { a: 'middle' }) + text(m[1], 457, 'waiver a year.', { a: 'middle' }) + '<path d="M' + (m[1] - 146) + ',396 h292" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="8 7"/>', KP({ on: 2, wait: '@sit' }));
    s += part('<rect x="' + (m[2] - 42) + '" y="318" width="84" height="112" rx="8" fill="none" stroke="#B9C1D0" stroke-width="2.2" stroke-dasharray="8 7"/>' + text(m[2], 382, '?', { a: 'middle', s: 'font-size:30px;font-weight:650' }) + text(m[2], 480, 'No search finds it', { a: 'middle' }), KP({ on: 3, wait: '@page' }));
    F.forEach(function (q, i) { s += t.tag(q, m[i], 572, { on: i < 2 ? 2 : 3, now: [], wait: i < 2 ? L(2, '@pieces') + 200 + i * 200 : '@wrote' }); });
    return { s: s + t.note(96, 630, 'Example texts', { on: 2, wait: '@page' }) };
  };

  // step 9: the question about reranking, and two studies
  S[9] = function () {
    var s = '', Z = 520, W = 316, Z2 = 868, bar = function (x, y, h, c, o) { return part('<rect x="' + x + '" y="' + (y - h) + '" width="70" height="' + h + '" rx="6" fill="' + c + '"/>', KP(o)); };
    s += t.talk(276, 390, .92, [], ['1@interviewer', '2@reranking']) + t.tag('Kate', 176, 572, { on: 0 }) + t.tag('Interviewer', 330, 572, { on: 0, now: ['1@interviewer'] });
    s += t.card(Z, 112, 664, ['Does reranking help every search?'], { on: 2, now: ['2@reranking', '4@honest'], wait: '@does' }, NAVY) + part(['Always', 'Never', 'It depends'].map(function (q, i) { return label(0, 234, q, null, { left: Z + i * 130 }); }).join(''), { on: 3, off: 5, now: [], wait: '@guess' }) + t.tag('It depends on your data', Z + 332, 234, { on: 5, now: ['5@depends'], wait: '@depends' });
    s += t.sheet(Z, 290, W, 270, { on: 0, now: ['6@study'] }) + t.txt(Z + 24, 330, 'Study of Anthropic', { on: 0 }, B) + bar(Z + 60, 486, 110, '#C3CAD8', { on: 6, wait: '@saw' }) + bar(Z + 186, 486, 62, GREEN, { on: 6, wait: '@cut' }) + t.txt(Z + 158, 526, 'Fewer failures', { on: 6, wait: '@failures' }, { a: 'middle' });
    s += t.sheet(Z2, 290, W, 270, { on: 0, now: ['7@study'] }) + t.txt(Z2 + 24, 330, 'Study FinRAG-QA', { on: 0 }, B) + bar(Z2 + 60, 486, 110, '#C3CAD8', { on: 7, wait: '@saw' }) + bar(Z2 + 186, 486, 128, RED, { on: 7, wait: '@hurt' }) + t.txt(Z2 + 158, 526, 'More failures', { on: 7, wait: '@search' }, { a: 'middle' });
    s += t.note(Z, 596, 'Left: without reranking. Right: with it. A sketch, not to scale.', { on: 6, wait: '@cut' });
    return { s: s };
  };
})();
