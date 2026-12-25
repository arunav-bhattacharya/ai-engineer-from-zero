/* Steps 10 to 17: the word synthetic, the ten postings and their gaps, the plan of four weeks, the rules. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, X = 96, BAD = { s: 'font-weight:650;fill:#8E4636' };
  var SK = [['Python', 1], ['RAG', 1], ['Evals', 1], ['Tracing', 0], ['Cost control', 0]];   // posting P01 of career/postings.json
  var FAKE = { top: '#B4BCCB', topD: '#98A2B5', hair: '#8C96A9', skin: '#D5DAE3', skinD: '#BCC4D1', pants: '#8C96A9', pantsD: '#78839A' }, HAIR = ['short', 'long', 'curly', 'bun', 'crop'];

  // step 10: real people in the head of the interviewer, invented users in the test
  S[10] = function () {
    var s = '', w = 524, x = 660;
    s += t.paper(X, 112, 700, 150, 'Résumé of Zoe', t.PLUM, { on: 0, now: ['1@line'] }) + t.txt(X + 28, 224, 'A bill-pay helper:', { on: 0 }) + t.txt(X + 240, 224, '10 of 10 access cases hold', { on: 0, now: ['2@ten'] }, B);
    s += t.pers(t.BOSS, 1000, 262, 1.55, { on: 0, now: ['3@interviewer'] }, { flip: 1 }) + t.tag('Interviewer', 1106, 200, { on: 0, now: ['3@interviewer'] });
    s += t.sheet(x, 320, w, 270, { on: 3, now: ['3@real'], wait: '@pictures' }) + t.txt(x + 26, 362, 'What the interviewer pictures', { on: 3, wait: '@pictures' }, B) + [0, 1, 2, 3, 4].map(function (i) { return t.pers(t.CAST(i), x + 68 + i * 97, 510, 1.4, { on: 3, wait: L(3, '@pictures') + 150 + i * 120 }); }).join('') + t.txt(x + w / 2, 566, 'real users', { on: 3, wait: '@real' }, { a: 'middle' });
    s += t.sheet(X, 320, w, 270, { on: 4, now: ['4@program'], wait: '@program' }) + t.txt(X + 26, 362, 'What the test used', { on: 4, wait: '@program' }, B) + [0, 1, 2, 3, 4].map(function (i) { return t.pers(Object.assign({ cut: HAIR[i] }, FAKE), X + 68 + i * 97, 510, 1.4, { on: 4, wait: L(4, '@program') + 150 + i * 120 }); }).join('') + t.txt(X + w / 2, 566, 'users that a program made up', { on: 4, wait: '@users' }, { a: 'middle', s: BAD.s });
    return { s: s };
  };

  // step 11: on synthetic users
  S[11] = function () {
    var s = '', w = 760, W = 530, x = 654;
    s += t.paper(X, 112, w, 150, 'Résumé of Zoe', t.PLUM, { on: 0, now: ['2@line'] }) + t.txt(X + 28, 224, '10 of 10 access cases hold', { on: 0 }, B) + t.tag('on synthetic users', X + 480, 216, { on: 2, now: ['2@synthetic', '7@data'], wait: L(2, '@synthetic') - 500 });
    s += t.pers('Zoe', 1010, 262, 1.55, { on: 4, now: ['4@zoe'] }) + t.pers('Zoe', 440, 572, 1.9, { on: 0, off: 4, now: ['2@zoe'] }) + t.tag('Zoe', 440, 618, { on: 0, off: 4, now: ['2@zoe'] }) + t.pers(t.BOSS, 840, 572, 1.9, { on: 0, off: 4 }, { flip: 1 }) + t.tag('Interviewer', 840, 618, { on: 0, off: 4 }) + t.txt(X, 312, 'Synthetic: made up by a program', { on: 1, wait: '@synthetic' }, B) + t.txt(x, 312, 'Does it look smaller?', { on: 3, wait: '@smaller' }, B);
    s += t.card(X, 344, W, ['Zoe says it first', 'An honest engineer'], { on: 4, now: ['4@honest'], wait: '@hears' }, GREEN) + t.ok(X + W - 40, 391, { on: 4, wait: '@honest' }) + t.card(x, 344, W, ['The interviewer finds it alone', 'The résumé hid it'], { on: 5, now: ['5@hid'], wait: '@find' }, t.RED) + t.no(x + W - 40, 391, { on: 5, wait: '@hid' });
    s += t.box(X, 490, 560, 'code', 'The check runs her own real code', { on: 6, now: ['6@check'], wait: '@check' }) + t.ltag('No label', X + 584, 490, { on: 6, now: ['6@no'], wait: L(6, '@check') + 200 });
    s += t.card(X, 550, 1088, ['Name the data before somebody asks for it.'], { on: 7, now: ['7@name'], wait: '@name' });
    return { s: s };
  };

  // step 12: ten postings, and posting P01: 3 of 5 skills
  S[12] = function () {
    var s = '', x = 480, w = 330, x2 = 880, W = 304;
    s += t.txt(X, 144, 'Ten job postings', { on: 0, now: [] }, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return t.doc(X + (i % 4) * 66, 172 + Math.floor(i / 4) * 78, 0, { on: 0 }); }).join('') + t.tag('Skills that each one requires', X + 156, 450, { on: 3, now: ['3@skills'], wait: '@skills' });
    s += t.pers('Zoe', 1032, 330, 2, { on: 0, off: 4, now: ['2@zoe', '3@she'] }) + t.tag('Which jobs fit?', 1032, 384, { on: 2, off: 4, now: ['2@fit'], wait: '@fit' });
    s += t.right(X + 270, x - 14, 276, { on: 3, wait: '@lists' }) + t.paper(x, 112, w, 390, 'Posting P01', '#B98D5E', { on: 3, now: ['3@each', '4@skills'], wait: '@lists' }) + SK.map(function (q, i) { var y = 214 + i * 58; return t.row(x, y, w, q[0], '', { on: 3, wait: L(3, '@skills') + i * 90 }) + (q[1] ? t.ok(x + w - 36, y - 8, { on: 5, wait: L(5, '@counts') + i * 120 }) : t.no(x + w - 36, y - 8, { on: 5, wait: L(5, '@shows') + i * 60 })); }).join('');
    s += t.left(x2 - 12, x + w + 14, 276, { on: 4, wait: '@compares' }, NAVY) + t.paper(x2, 112, W, 280, 'Her runs', t.TEAL, { on: 4, now: ['4@runs'], wait: '@compares' }) + ['The helper', 'The search', 'The research agent'].map(function (q, i) { return t.row(x2, 214 + i * 58, W, q, '', { on: 4, wait: L(4, '@compares') + 150 + i * 120 }); }).join('');
    s += t.card(X, 546, 1088, ['A skill counts only if at least one run shows it.'], { on: 5, now: ['5@skill'], wait: '@one' });
    return { s: s };
  };

  // step 13: 6, 5 and 4 of ten postings (career.check)
  S[13] = function () {
    var s = t.txt(X, 140, 'Which postings does each gap block?', { on: 0 }, B);
    [['Tracing', 6, 2, '@tracing', '@six'], ['Cost control', 5, 4, '@cost', '@five'], ['Automatic checks', 4, 5, '@automatic', '@four']].forEach(function (q, i) {
      var y = 176 + i * 116; s += part('<rect class="hl" x="' + (X - 12) + '" y="' + (y - 14) + '" width="1112" height="78" rx="12"/>' + text(X, y + 33, q[0], B), KP({ on: 0, now: [q[2] + q[3]].concat(i ? [] : ['3@tracing']) }));
      for (var j = 0; j < 10; j++) s += t.doc(360 + j * 64, y, 0, { on: 0 }) + (j < q[1] ? t.doc(360 + j * 64, y, i ? '#6E86AB' : NAVY, { on: q[2], wait: L(q[2], q[4]) + j * 70 }) : '');
      s += t.txt(1184, y + 33, q[1] + ' of 10', { on: q[2], wait: q[4] }, { a: 'end', s: t.bold });
    });
    s += t.note(360, 262, 'Tracing: a record of each step of a request', { on: 3, wait: '@records' });
    s += t.card(X, 540, 1088, ['Learn first what blocks the most postings.'], { on: 6, now: ['6@learn'], wait: '@learn' });
    return { s: s };
  };

  // step 14: samples, and your own ten
  S[14] = function () {
    var s = '', w = 470, x = 714, G = function (x0, c, on, w8) { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return t.doc(x0 + 40 + (i % 5) * 88, 190 + Math.floor(i / 5) * 72, c, { on: on, wait: w8 ? L(on, w8) + i * 60 : 0 }); }).join(''); };
    s += t.sheet(X, 116, w, 220, { on: 0, now: ['1@samples'] }) + t.txt(X + 26, 158, 'Samples of the lab', { on: 0 }, B) + G(X, 0, 0);
    s += t.right(X + w + 14, x - 14, 226, { on: 2, wait: '@replace' }) + t.sheet(x, 116, w, 220, { on: 2, now: ['2@saved'], wait: '@replace' }) + t.txt(x + 26, 158, 'Ten that you saved yourself', { on: 2, wait: '@replace' }, B) + G(x, '#6E86AB', 2, '@ten');
    s += t.pers('Zoe', 180, 580, 1.75, { on: 0 }) + t.tag('Ten is a small number', 420, 420, { on: 3, now: ['3@small'], wait: '@small' });
    s += t.box(270, 520, 430, '', 'The counts show a direction', { on: 4, now: ['4@direction'], wait: '@direction' }) + t.ok(670, 520, { on: 4, wait: '@direction' }) + t.box(724, 520, 460, '', 'Not the full market', { on: 4, now: ['4@market'], wait: '@not' }) + t.no(1150, 520, { on: 4, wait: '@market' });
    return { s: s };
  };

  // steps 15 and 16: the plan of career.check
  var plan = function (o) { return t.paper(X, 112, 600, 380, 'The plan', t.TEAL, { on: 0, now: o.now }) + [['Week 1', 'Tracing', 2, '@largest'], ['Week 2', 'Cost control', 6, '@two'], ['Week 3', 'Automatic checks', 6, '@weeks'], ['Week 4', 'New lines, and the check', 0, 0]].map(function (q, i) { var y = 222 + i * 76; return t.row(X, y, 600, q[0], '', { on: 0, now: o.row[i] || [] }) + t.txt(X + 170, y, q[1], { on: 0 }, B); }).join(''); };
  S[15] = function () {
    var x = 790, w = 394, m = x + w / 2, s = plan({ now: ['1@week'], row: [['2@largest', '3@first'], ['6@two'], ['6@weeks']] });
    s += t.pers('Zoe', m, 350, 2.1, { on: 0, off: 3, now: ['1@zoe'] }) + t.tag('One week for each gap', m, 406, { on: 1, off: 3, now: ['1@one'], wait: '@one' });
    s += t.right(710, x - 14, 160, { on: 3, wait: '@takes' }) + t.box(x, 160, w, '', 'The lesson on tracing', { on: 3, now: ['3@lesson'], wait: '@takes' }) + t.tag('Not the end', m, 232, { on: 4, now: ['4@stop'], wait: '@not' });
    s += t.down(m, 262, 304, { on: 5, wait: '@ends' }) + t.sheet(x, 314, w, 100, { on: 5, now: ['5@run'], wait: '@ends' }) + t.txt(x + 26, 356, 'A new run', { on: 5, wait: '@ends' }, B) + t.txt(x + 26, 392, 'It prints a result', { on: 5, wait: '@prints' }) + t.down(m, 426, 468, { on: 5, wait: '@adds' }) + t.box(x, 510, w, 'data', 'Her list of runs', { on: 5, now: ['5@list'], wait: '@adds' });
    s += t.tag('The same way each week', X + 300, 550, { on: 6, now: ['6@same'], wait: '@same' });
    return { s: s };
  };
  S[16] = function () {
    var x = 790, w = 394, m = x + w / 2, s = plan({ now: ['3@plan'], row: [['4@week'], ['4@week'], ['4@week'], ['1@fourth']] });
    s += t.right(710, x - 14, 160, { on: 1, wait: '@writes' }) + t.box(x, 160, w, '', 'New lines for the résumé', { on: 1, now: ['1@lines'], wait: '@writes' }) + t.down(m, 200, 236, { on: 1, wait: '@checks' }) + t.box(x, 276, w, 'code', 'The check of all lines', { on: 1, now: ['1@checks'], wait: '@checks' }) + t.down(m, 316, 352, { on: 2, wait: '@practice' }) + t.box(x, 392, w, 'chat', 'A practice interview', { on: 2, now: ['2@practice'], wait: '@practice' });
    s += t.tag('A week without a result: FAIL', X + 414, 146, { on: 4, now: ['4@fails'], wait: '@fails' });
    s += t.box(X, 570, 240, 'code', 'The script', { on: 3, now: ['3@script', '5@script'], wait: '@script' }) + t.ar('M' + (X + 252) + ',570 H' + (X + 372), [X + 384, 570], { on: 5, wait: '@sends' }, t.RED, { dash: 1 }) + t.no(X + 312, 570, { on: 5, wait: '@never' }) + t.box(X + 396, 570, 204, '', 'Employers', { on: 5, now: ['5@application'], wait: '@sends' });
    s += t.pers('Zoe', x + 70, 618, 1.4, { on: 0, now: ['6@zoe'] }) + t.ltag('Zoe decides', x + 130, 570, { on: 6, now: ['6@decides'], wait: '@decides' });
    return { s: s };
  };

  // step 17: the answer, the four rules, the task
  S[17] = function () {
    var s = '', w = 660, x = 780;
    s += t.pers('Zoe', x + 90, 360, 1.9, { on: 0, now: ['1@zoe', '2@she'] }) + t.pers(t.BOSS, x + 300, 360, 1.9, { on: 0 }, { flip: 1 }) + t.msg(0, 112, ['How did you measure it?'], { on: 0, now: ['1@question'] }, { right: 1184, fill: '#E1ECE2' });
    s += t.paper(X, 112, w, 230, 'Résumé of Zoe', t.PLUM, { on: 0, off: 3, now: ['1@line'] }) + t.txt(X + 28, 222, 'The search finds the right text: 8 of 8', { on: 0, off: 3 }, B) + part('<rect x="' + (X + 28) + '" y="250" width="' + (w - 56) + '" height="62" rx="10" fill="#EDF1F8" stroke="#C3CAD8" stroke-width="1.4"/>' + k.mono(X + 48, 289, 'recall@2 8/8', { fill: GREEN }) + k.tick(X + w - 60, 281), KP({ on: 2, off: 3, wait: '@run' }));
    s += t.paper(X, 112, w, 330, 'Four rules', t.TEAL, { on: 3, now: ['3@rules'], wait: '@four' }) + [['1. Quote only numbers that a run prints', '4@quote'], ['2. Say when the data is synthetic', '5@synthetic'], ['3. Start with the gap that blocks the most', '6@gap'], ['4. Finish each week with a new run', '7@run']].map(function (q, i) { return t.row(X, 218 + i * 62, w, q[0], '', { on: +q[1][0], now: [q[1]], wait: i ? q[1].slice(1) : 0 }); }).join('');
    s += t.txt(X, 494, 'The task on the page', { on: 8, wait: '@task' }, B);
    [['1. Write your lines', '@write', 320], ['2. Link each one to a run', '@link', 356], ['3. Correct each FAIL', '@correct', 320]].forEach(function (q, i) { s += t.box(X + [0, 366, 768][i], 556, q[2], '', q[0], { on: 9, now: ['9' + q[1]], wait: q[1] }); });
    return { s: s };
  };
})();
