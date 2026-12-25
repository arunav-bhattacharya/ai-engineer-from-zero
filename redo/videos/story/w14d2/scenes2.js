/* Steps 9 to 16: the work offline, the search in depth, the cache, the failures, real systems, the close. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, ZOE = k.CAST.Zoe, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#B98D5E', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, LINE = '#E3E0D9';

  S[9] = function () {
    var s = t.path({ i: ['4@search'] });
    s += t.line('M96,376 H1184', { on: 0 }, '#C3CAD8', 2) + t.txt(1184, 364, 'while the customer waits', { on: 0 }, { a: 'end' }) + t.txt(1184, 406, 'offline', { on: 1, wait: '@offline' }, { a: 'end', s: t.bold });
    s += t.card(96, 446, 210, ['Document', 'a new version'], { on: 2, now: ['2@document'], wait: '@document' }, SAND) + t.ar('M320,494 H352', [366, 494], { on: 2, wait: '@changes' }) + t.card(382, 446, 130, ['Queue', 'one job'], { on: 2, wait: '@changes' }, BLUE) + t.ar('M526,494 H560', [574, 494], { on: 2, wait: '@worker' }) + t.card(590, 446, 210, ['Worker', 'writes the text'], { on: 2, now: ['2@worker'], wait: '@worker' }, PLUM) + t.ar('M713,434 V292', [713, 276], { on: 2, wait: '@index' }, NAVY, { a: -90 });
    s += t.sheet(848, 430, 336, 162, { on: 3, now: ['3@tests'], wait: '@tests' }) + t.txt(872, 472, 'Tests on every change', { on: 3, wait: '@tests' }, B) + [0, 1, 2, 3, 4].map(function (i) { return t.ok(890 + i * 62, 514, { on: 3, wait: L(3, '@known', i * 120) }); }).join('') + t.txt(872, 564, 'with known answers', { on: 3, wait: '@answers' });
    return { s: s + t.tag('The filter sits here', 420, 326, { on: 4, now: ['4@filter'], wait: '@filter' }) + t.ar('M530,326 H650 V292', [650, 276], { on: 4, wait: '@inside' }, NAVY, { a: -90 }) };
  };

  S[10] = function () {
    var s = '', i, list = function (x, y, w, m, o) { var q = ''; for (var i = 0; i < m; i++) q += '<rect x="' + x + '" y="' + (y + i * 30) + '" width="' + (w - (i * 37) % 50) + '" height="14" rx="7" fill="#C9D3E6"/>'; return part(q, KP(o)); };
    s += t.paper(96, 150, 230, 390, 'Document', SAND, { on: 0, now: ['3@documents'] });
    for (i = 0; i < 3; i++) s += t.txt(120, 256 + i * 98, 'Heading ' + (i + 1), { on: 0 }, B) + part('<rect x="120" y="' + (272 + i * 98) + '" width="170" height="10" rx="5" fill="#D9DDE6"/><rect x="120" y="' + (290 + i * 98) + '" width="130" height="10" rx="5" fill="#D9DDE6"/>', KP({ on: 0 })) + (i ? part('<path d="M84,' + (226 + i * 98) + ' H338" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="8 7"/>', KP({ on: 3, wait: L(3, '@cuts', i * 250) })) : '');
    s += t.paper(400, 118, 240, 216, 'By words', BLUE, { on: 0, now: ['4@words'] }) + t.txt(424, 212, 'the same words', { on: 0 }) + list(424, 238, 180, 3, { on: 4, wait: '@words' }) + t.paper(400, 356, 240, 216, 'By meaning', PLUM, { on: 0, now: ['4@meaning'] }) + t.txt(424, 450, 'a close meaning', { on: 0 }) + list(424, 476, 180, 3, { on: 4, wait: '@meaning' });
    s += t.ar('M340,300 C366,300 362,226 374,226', [388, 226], { on: 4, wait: '@searches' }, NAVY, { a: 0 }) + t.ar('M340,390 C366,390 362,460 374,460', [388, 460], { on: 4, wait: '@searches' }, NAVY, { a: 0 });
    s += t.paper(712, 180, 200, 320, 'Best 50', TEAL, { on: 0, now: ['4@merges', '5@fifty'] }) + t.txt(736, 268, 'one list', { on: 0 }) + list(736, 290, 150, 6, { on: 4, wait: '@merges' }) + t.ar('M654,226 C684,226 672,300 686,300', [700, 300], { on: 4, wait: '@merges' }, NAVY, { a: 0 }) + t.ar('M654,460 C684,460 672,390 686,390', [700, 390], { on: 4, wait: '@merges' }, NAVY, { a: 0 });
    s += t.ar('M926,340 H962', [976, 340], { on: 5, wait: '@ranks' }) + t.paper(990, 230, 194, 262, 'Keep 5', NAVY, { on: 0, now: ['5@five'] }) + t.txt(1014, 318, 'for the model', { on: 0 }) + list(1014, 340, 140, 4, { on: 5, wait: '@keeps' }) + part('<rect x="1014" y="460" width="96" height="14" rx="7" fill="#C9D3E6"/>', KP({ on: 5, wait: '@keeps' }));
    return { s: s + t.tag('The search decides the quality', 300, 608, { on: 2, now: ['2@search', '2@quality'], wait: '@search' }) + t.tag('A second model ranks them again', 940, 556, { on: 5, now: ['5@model'], wait: '@model' }) };
  };

  S[11] = function () {
    var s = '', X = 96, W = 400, Z = 520, V = 664;
    s += t.paper(X, 112, W, 380, 'Does the right text arrive?', TEAL, { on: 0, now: ['1@measure', '8@measure'] });
    s += part('<rect x="' + (X + 14) + '" y="356" width="' + (W - 28) + '" height="46" rx="9" fill="#F4E2DD" fill-opacity=".6"/>', KP({ on: 3, wait: '@not' }));
    for (var i = 0; i < 5; i++) { s += t.txt(X + 24, 226 + i * 54, 'Question ' + (i + 1), { on: 2, wait: L(2, '@test', i * 120) }) + (i === 3 ? t.no(X + 364, 218 + i * 54, { on: 2, wait: L(2, '@arrive', i * 120) }) : t.ok(X + 364, 218 + i * 54, { on: 2, wait: L(2, '@arrive', i * 120) })); }
    s += t.txt(X + 160, 388, 'no prompt helps', { on: 3, wait: '@prompt' }, t.BADT) + t.note(X, 526, 'Example questions', { on: 2, wait: '@test' });
    s += t.paper(Z, 112, V, 380, 'A cache for old answers', PLUM, { on: 4, now: ['4@cache'] });
    s += t.card(Z, 250, 176, ['Question', 'of the test'], { on: 0, off: 4 }, BLUE) + t.ar('M' + (Z + 188) + ',297 h30', [Z + 232, 297], { on: 0, off: 4 }) + t.card(Z + 246, 250, 140, ['Search', 'the index'], { on: 0, off: 4 }, TEAL) + t.ar('M' + (Z + 398) + ',297 h30', [Z + 442, 297], { on: 0, off: 4 }) + t.paper(Z + 456, 170, 208, 270, 'Results', NAVY, { on: 0, off: 4, now: ['2@results'] }) + [0, 1, 2, 3].map(function (i) { return t.rect(Z + 480, 240 + i * 46, 150, 36, i === 2 ? TEAL : '#D3DBE9', { on: 0, off: 4 }); }).join('') + t.white(Z + 494, 357, 'right text', { on: 2, off: 4, wait: '@right' });
    s += t.msg(Z + 24, 202, ['How do I turn on AutoPay?'], { on: 5, now: ['6@on'], wait: '@old' }) + t.ar('M' + (Z + 372) + ',226 H' + (Z + 408), [Z + 422, 226], { on: 5, wait: '@answer' }) + t.card(Z + 438, 186, 200, ['Old answer', 'the steps'], { on: 5, now: ['5@answer'], wait: '@answer' }, TEAL);
    s += t.msg(Z + 24, 330, ['How do I turn off AutoPay?'], { on: 6, now: ['6@off'], wait: '@off' }) + t.txt(Z + 24, 412, 'Almost equal: 0.71', { on: 6, wait: '@equal' }, B) + t.ar('M' + (Z + 372) + ',354 H' + (Z + 538) + ' V308', [Z + 538, 294], { on: 7, wait: '@wrong' }, RED, { a: -90 }) + t.txt(Z + 438, 400, 'The wrong steps', { on: 7, wait: '@wrong' }, t.BADT) + t.txt(Z + 438, 434, 'very fast', { on: 7, wait: '@fast' }, t.BADT);
    return { s: s + t.tag('Measure the search, then the prompt', 640, 580, { on: 8, now: [8], wait: '@measure' }) };
  };

  S[12] = function () {
    var s = '', Q = [['Try again', 'with random waits', 3, '@tries', BLUE], ['Stop the calls', 'for a while', 4, '@stops', PLUM], ['2nd provider', 'another model', 5, '@second', TEAL], ['Search results', 'with no answer', 6, '@search', SAND], ['A person', 'always there', 7, '@person', NAVY]];
    s += t.dev('serve', 1040, 190, 1.25, { on: 0, now: ['1@provider'] }) + t.txt(1040, 296, 'Model provider', { on: 0 }, BM) + t.no(1106, 134, { on: 1, wait: '@off' });
    Q.forEach(function (q, i) { var x = 96 + i * 213, y = 126 + i * 96; s += t.sheet(x, y, 236, 88, { on: 0, now: [q[2] + q[3]] }) + t.num(x + 28, y + 34, i + 1, { on: 0 }, q[4]) + t.txt(x + 54, y + 40, q[0], { on: q[2], wait: q[3] }, B) + t.txt(x + 22, y + 72, q[1], { on: q[2], wait: q[3] }); if (i) s += t.ar('M' + (x - 60) + ',' + (y - 4) + ' v44 H' + (x - 26), [x - 12, y + 40], { on: q[2], wait: q[3] }, '#8793AC'); });
    return { s: s + t.person(t.CUST, 160, 530, 1.7, { on: 0, now: ['2@customer', '6@customer', '7@customer'] }, {}, 'Customer') + t.msg(230, 446, ['What do I get now?'], { on: 2, now: ['2@what'], wait: '@what' }) };
  };

  S[13] = function () {
    var s = '', i;
    s += t.txt(96, 134, 'All answers', { on: 0 }, B);
    for (i = 0; i < 10; i++) s += part('<rect x="' + (96 + (i % 5) * 48) + '" y="' + (156 + Math.floor(i / 5) * 56) + '" width="40" height="46" rx="7" fill="' + (i === 7 ? '#F4E2DD' : '#E4EAF5') + '" stroke="' + (i === 7 ? RED : '#B9C9E2') + '" stroke-width="1.4"/>', KP({ on: 0 }));
    s += t.ar('M350,208 H416', [430, 208], { on: 4, wait: '@cheap' }) + t.sheet(446, 142, 270, 134, { on: 4, now: ['4@cheap'], wait: '@cheap' }) + t.txt(470, 188, 'A cheap check', { on: 4, wait: '@cheap' }, B) + t.txt(470, 226, 'sees every answer', { on: 4, wait: '@every' }) + t.ar('M732,208 H798', [812, 208], { on: 4, wait: '@judge' }, RED) + part('<rect x="744" y="146" width="40" height="46" rx="7" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.4"/>', KP({ on: 4, wait: '@judge' }));
    s += t.sheet(828, 142, 356, 134, { on: 2, now: ['2@model', '4@judge'], wait: '@second' }) + t.txt(852, 188, 'The judge: a second model', { on: 2, wait: '@second' }, B) + t.txt(852, 226, 'costs time and money', { on: 2, off: '4@judge', wait: '@costs' }, t.BADT) + t.txt(852, 226, 'sees only suspicious ones', { on: 4, wait: '@judge' });
    s += t.sheet(96, 330, 1088, 210, { on: 0, now: ['5@company'] }) + t.txt(120, 372, 'False statements of the model', { on: 0 }, B) + t.note(1160, 372, 'Reported by DoorDash', { on: 3, wait: '@doordash' }, 'end') + t.txt(120, 432, 'Before', { on: 0 }) + t.bar(250, 402, 760, 44, '#B9C1D0', { on: 0 }) + t.txt(120, 500, 'After', { on: 0 }) + t.track(250, 470, 760, 44) + t.bar(250, 470, 76, 44, TEAL, { on: 5, now: ['5@ninety'], wait: '@ninety' }) + t.txt(346, 500, '90 % fewer', { on: 5, wait: '@ninety' }, B);
    return { s: s + t.tag('Always keep a way to a person', 640, 596, { on: 6, now: ['6@person'], wait: '@keep' }) };
  };

  S[14] = function () {
    var s = '', X = 96, W = 532, Z = 652;
    s += t.paper(X, 112, W, 440, 'Dropbox: search in the apps of a company', BLUE, { on: 0, now: ['2@dropbox'] }) + t.row(X, 236, W, 'First', 'keyword search', { on: 3, now: ['3@keyword'], wait: '@keyword' }) + t.row(X, 300, W, 'Then', 'a second ranking', { on: 3, now: ['3@ranking'], wait: '@second' }) + t.line('M' + X + ',340 H' + (X + W), { on: 0 }, LINE) + t.track(X + 24, 392, 484, 44) + t.bar(X + 24, 392, 460, 44, TEAL, { on: 4, now: ['4@queries'], wait: '@ninety' }) + t.white(X + 42, 422, 'Over 95 % of the queries', { on: 4, wait: '@queries' }) + t.txt(X + 24, 488, 'under 1 to 2 seconds', { on: 4, wait: '@under' }, B);
    s += t.paper(Z, 112, W, 440, 'Uber: a helper for its engineers', PLUM, { on: 0, now: ['5@uber'] }) + [['Measure', '@measured', TEAL], ['Repair the documents', '@repaired', SAND], ['Change the prompt', '@prompt', BLUE]].map(function (q, i) { var y = 250 + i * 104; return t.num(Z + 50, y - 8, i + 1, { on: 0 }, q[2]) + part('<rect class="hl" x="' + (Z + 80) + '" y="' + (y - 34) + '" width="' + (W - 100) + '" height="52" rx="9"/>' + text(Z + 94, y, q[0], B), KP({ on: 6, now: ['6' + q[1]], wait: q[1] })) + (i < 2 ? t.ar('M' + (Z + 50) + ',' + (y + 20) + ' v38', [Z + 50, y + 70], { on: 6, wait: q[1] }, '#8793AC', { a: 90 }) : ''); }).join('');
    return { s: s };
  };

  S[15] = function () {
    var s = t.person(ZOE, 180, 430, 2, { on: 0, now: ['1@zoe'] }, {}, 'Zoe'), X = 330, W = 854;
    [['What did I optimize?', 'The price: about $15,500 a day', 2, '@optimized', '@number', TEAL], ['What is the main risk?', 'A wrong answer that sounds right', 3, '@risk', '@risk', RED], ['What did I give up?', 'The large model for most turns', 4, '@gave', '@gave', PLUM]].forEach(function (q, i) { var y = 112 + i * 148; s += t.sheet(X, y, W, 124, { on: 0, now: [q[2]] }) + t.num(X + 48, y + 62, i + 1, { on: 0 }, q[5]) + t.txt(X + 92, y + 52, q[0], { on: q[2], wait: q[3] }, B) + t.txt(X + 92, y + 92, q[1], { on: q[2], wait: q[4] }); });
    return { s: s + t.note(X, 584, 'Example answers', { on: 0 }) + t.tag('A real system shows that it can work', 900, 596, { on: 5, now: ['5@system'], wait: '@real' }) };
  };

  S[16] = function () {
    var X = 744, W = 440, s = t.talk(['1@zoe', '2@she'], [], 1);
    s += t.sheet(X, 112, W, 74, { on: 0, now: [] }) + [['Ask', '@asks', 44, 56], ['Count', '@counts', 118, 82], ['Draw', '@draws', 200, 74], ['Go deep', '@deep', 295, 108], ['Break', '@breaks', 392, 80]].map(function (q) { return part('<rect class="hl" x="' + (X + q[2] - q[3] / 2) + '" y="126" width="' + q[3] + '" height="46" rx="8"/>' + text(X + q[2], 157, q[0], BM), KP({ on: 2, now: ['2' + q[1]], wait: q[1] })); }).join('');
    s += t.sheet(X, 210, W, 246, { on: 0, now: [] }) + [['Each number is an assumption', 3, '@say', BLUE], ['Put the filter inside the search', 4, '@put', TEAL], ['Measure the search first', 5, '@measure', PLUM], ['Keep a path to a person', 6, '@keep', RED]].map(function (q, i) { var y = 256 + i * 56; return t.num(X + 38, y - 8, i + 1, { on: 0 }, q[3]) + part('<rect class="hl" x="' + (X + 62) + '" y="' + (y - 31) + '" width="' + (W - 74) + '" height="44" rx="8"/>' + text(X + 74, y, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); }).join('');
    s += t.win(X, 482, W, 112, 'Now you', 'code', { on: 7, now: ['7@practice'] }) + t.txt(X + 24, 566, 'Sketch this chatbot in 10 minutes', { on: 8, wait: '@sketch' });
    return { s: s };
  };
})();
