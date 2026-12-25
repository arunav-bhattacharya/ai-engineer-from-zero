/* Steps 1 to 8: the interview, old scores, the close of the club, one script, one file, the scores. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, ZOE = k.CAST.Zoe, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', BM = { a: 'middle', s: t.bold }, TR = 'fill:#F1F0EC;stroke:#D9DDE6';
  t.ASK = { top: '#6E86AB', topD: '#566D92', hair: '#6B4A38', cut: 'bob', wears: 'blazer', skin: '#E9C4A4', skinD: '#CFA685', pants: '#465069', pantsD: '#394259' };
  t.MATE = { top: '#7C9A95', topD: '#5F7F7B', hair: '#3B3330', cut: 'short', skin: '#E3B999', skinD: '#C99B7C', pants: '#465069', pantsD: '#394259' };
  var T = t.TALK = { x: 392, y: 396, f: 1.62, n: 'TalkRoom', U: 104, V: 62, o: {} }, C = t.CLUB = { x: 392, y: 396, f: 1.62, n: 'ClubRoom', U: 104, V: 62, o: {} };
  t.talk = function (nz, na) { return t.room(T, { on: 0 }) + t.thing(T, 'MeetTable', -20, 6, 0, { on: 0, now: na }, { who: [null, t.ASK], papers: [-2] }, 60) + t.who(T, 62, -16, ZOE, { on: 0, now: nz }, { flip: 1 }) + t.tag('Interviewer', 200, 606, { on: 0, now: na }) + t.tag('Zoe', 520, 606, { on: 0, now: nz }); };
  t.club = function (nz) { return t.room(C, { on: 0 }) + t.thing(C, 'CloseDesk', 0, 0, 0, { on: 0, now: nz }, { who: ZOE }, 56); };
  t.track = function (x, y, w, h) { return t.sheet(x, y, w, h, { on: 0, now: [] }, TR); };
  t.bar = function (x, y, w, h, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c + '"/>', KP(o)); };

  S[1] = function () {
    var X = 756, W = 428, s = t.talk(['1@zoe', '3@zoe', '4@she', '5@she'], ['1@interviewer', '1@asks', '2@good', '2@broke']);
    s += t.msg(X, 112, ['How good is it?'], { on: 2, now: ['2@good'], wait: '@good' }) + t.msg(X + 226, 112, ['What broke?'], { on: 2, now: ['2@broke'], wait: '@broke' });
    s += t.sheet(X, 196, W, 280, { on: 0, now: [] }) + t.txt(X + 24, 238, 'The bill-pay helper', { on: 0 }, B) + t.line('M' + X + ',262 H' + (X + W), { on: 0 }, '#E3E0D9');
    s += t.row(X, 310, W, 'Scores', 'from old runs', { on: 3, now: ['3@scores', '3@old'], wait: '@scores' }, t.BADT) + t.row(X, 374, W, 'Code', 'changed after them', { on: 4, now: ['4@code'], wait: '@changed' }, t.BADT) + t.row(X, 438, W, 'Failures', 'not written down', { on: 5, now: ['5@failure'], wait: '@wrote' }, t.BADT);
    return { s: s + t.tag('One honest report', X + W / 2, 546, { on: 6, now: ['6@report'], wait: '@honest' }) };
  };

  S[2] = function () {
    var s = '', y = [186, 276, 366], N = ['Money tests', 'Search', 'Full answers'], W = ['@money', '@search', '@full'], X = 300;
    s += t.sheet(96, 124, 1088, 310, { on: 0, now: [] });
    N.forEach(function (n, i) { var p = X + 90 + i * 190; s += t.txt(122, y[i] + 8, n, { on: 0 }, B) + t.line('M' + X + ',' + y[i] + ' H1010', { on: 0 }, '#C3CAD8', 3) + part('<circle cx="' + p + '" cy="' + y[i] + '" r="22" fill="#E6EFE6" stroke="#93AB90" stroke-width="1.6"/>' + k.tick(p, y[i]), KP({ on: 2, wait: W[i] })) + part('<circle cx="' + (p + 84) + '" cy="' + y[i] + '" r="13" fill="' + RED + '"/>', KP({ on: 3, wait: L(3, '@changed', i * 200) })) + t.txt(p + 106, y[i] - 14, 'a change', { on: 3, wait: L(3, '@changed', i * 200) });
      s += part('<circle cx="1090" cy="' + y[i] + '" r="24" fill="#fff" stroke="#8793AC" stroke-width="2"/>' + text(1090, y[i] + 8, '?', BM), KP({ on: 4, off: '7@full', wait: L(4, '@together', i * 120) })) + part('<circle cx="1090" cy="' + y[i] + '" r="24" fill="' + NAVY + '"/><path d="M1083,' + (y[i] - 10) + ' l17,10 l-17,10 Z" fill="#fff"/>', KP({ on: 7, wait: L(7, '@full', i * 120) })); });
    s += t.person(ZOE, 170, 580, 1.25, { on: 0, now: ['3@zoe', '6@nobody'] }, {}, 'Zoe') + t.msg(250, 492, ['Do all the parts pass together now?'], { on: 4, now: ['4@parts', 5], wait: '@parts' });
    return { s: s + t.tag('One full run, from clean data', 1008, 500, { on: 7, now: ['7@full'], wait: '@full' }) + t.txt(1090, 150, 'Now', { on: 0 }, BM) };
  };

  S[3] = function () {
    var X = 756, W = 428, s = t.club(['1@zoe', '2@she', '4@she']);
    s += t.thing(C, 'ClubBook', -14, -1, 28.2, { on: 0, now: ['2@books', '4@book', '5@writes'], off: '6@next' }, {}, 0) + t.thing(C, 'ClubBook', -14, -1, 28.2, { on: 6, now: ['6@month'], wait: '@next' }, { closed: 1 }, 0) + t.thing(C, 'CashBox', 32, 0, 28.2, { on: 0, now: ['1@cash'], off: '4@counts' }, {}, 0) + t.thing(C, 'CashBox', 32, 0, 28.2, { on: 4, now: ['4@cash'], off: '6@next', wait: '@counts' }, { open: 1 }, 0) + t.thing(C, 'CashBox', 32, 0, 28.2, { on: 6, wait: '@next' }, {}, 0);
    s += t.tag('Zoe', 230, 606, { on: 0, now: ['1@zoe', '2@she', '4@she'] }) + t.tag('The cash of the club', 500, 606, { on: 1, now: ['1@cash', '4@cash'], wait: '@cash' });
    s += t.sheet(X, 112, W, 384, { on: 0, now: ['2@month'] }) + t.txt(X + 24, 154, 'The end of the month', { on: 0 }, B) + t.line('M' + X + ',178 H' + (X + W), { on: 0 }, '#E3E0D9');
    [['Stop all new entries', '3@stops', 3], ['Count the cash', '4@counts', 4], ['Compare it with the book', '4@compares', 4], ['Write down each difference', '5@writes', 5]].forEach(function (q, i) { var y = 230 + i * 74, w = q[1].slice(1); s += t.num(X + 42, y - 8, i + 1, { on: 0 }, ['#8DA3C4', TEAL, PLUM, RED][i]) + part('<rect class="hl" x="' + (X + 70) + '" y="' + (y - 32) + '" width="' + (W - 84) + '" height="46" rx="8"/>' + text(X + 82, y, q[0]), KP({ on: q[2], now: [q[1]], wait: w })); });
    return { s: s + t.tag('Then the next month starts', X + W / 2, 560, { on: 6, now: ['6@month'], wait: '@next' }) };
  };

  S[4] = function () {
    var X = 744, W = 440, c2 = X + 256, s = t.club(['2@zoe', '4@she']) + t.thing(C, 'ClubBook', -14, -1, 28.2, { on: 0, now: ['4@book', '5@list'] }, {}, 0) + t.thing(C, 'CashBox', 32, 0, 28.2, { on: 0, now: ['3@cash'] }, { open: 1 }, 0) + t.tag('Zoe', 230, 606, { on: 0, now: ['2@zoe', '4@she'] });
    s += t.sheet(X, 112, W, 330, { on: 0, now: [] }) + t.txt(X + 22, 152, 'In the club', { on: 0 }, B) + t.txt(c2, 152, 'For the helper', { on: 0 }, B) + t.line('M' + X + ',174 H' + (X + W), { on: 0 }, '#E3E0D9');
    [['No new entries', 'no new feature', 2, '@feature'], ['Count the cash', 'run all the tests', 3, '@run'], ['The book', 'the targets', 4, '@targets'], ['The differences', 'the failure log', 5, '@failure']].forEach(function (q, i) { var y = 220 + i * 62; s += t.txt(X + 22, y, q[0], { on: 0 }) + t.ar('M' + (X + 200) + ',' + (y - 8) + ' H' + (c2 - 24), [c2 - 12, y - 8], { on: q[2], wait: q[3] }) + part('<rect class="hl" x="' + (c2 - 6) + '" y="' + (y - 32) + '" width="180" height="46" rx="8"/>' + text(c2, y, q[1], B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); });
    s += t.card(X, 474, W, ['Not the same goal', 'The club wants no difference', 'Zoe wants an honest list'], { on: 6, now: ['6@goal', 7], wait: '@goal' }, RED);
    return { s: s };
  };

  S[5] = function () {
    var X = 96, s = t.win(X, 108, 1088, 440, 'checkpoint.sh', 'code', { on: 0, now: ['1@script'] });
    [['Clean data', 'helper.fakedata', 'no real customer', 2, '@clean', '@customer', BLUE], ['Money rules', 'pytest tests/test_payments.py', 'must pass first', 3, '@tests', '@first', TEAL], ['Search', 'evals/retrieval_eval.py', 'finds the needed text?', 4, '@search', '@find', PLUM], ['Each test task', 'evals.run_helper --trials 3', '3 runs, each graded', 5, '@task', '@three', '#B98D5E'], ['Report', 'helper.checkpoint', 'CHECKPOINT.md', 6, '@report', '@report', NAVY]].forEach(function (q, i) { var y = 206 + i * 74;
      s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 38) + '" width="1060" height="60" rx="10"/>', { cls: 'keep', on: q[3], now: [q[3]] }) + t.num(X + 46, y - 8, i + 1, { on: 0 }, q[6]) + t.txt(X + 82, y, q[0], { on: 0 }, B) + part(k.mono(X + 292, y, q[1]), KP({ on: q[3], wait: q[4] })) + t.txt(X + 770, y, q[2], { on: q[3], wait: q[5] }); });
    return { s: s + t.tag('It stops at the first step that breaks', X + 544, 602, { on: 7, now: ['7@stops'], wait: '@stops' }) };
  };

  S[6] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 330, 130, 'An older run', '#B9C1D0', { on: 0, now: ['4@older'] }) + part(k.mono(X + 24, 212, 'OLD_ID.jsonl'), KP({ on: 0 }));
    s += t.paper(X, 280, 330, 130, 'This run', TEAL, { on: 0, now: ['2@file'] }) + part(k.mono(X + 24, 380, 'RUN_ID.jsonl'), KP({ on: 1, wait: '@name' })) + t.txt(X + 206, 324, 'date, time', { on: 1, wait: '@date' });
    s += t.paper(620, 176, 290, 234, 'CHECKPOINT.md', NAVY, { on: 3, now: ['3@report'] }) + t.txt(644, 280, 'All results', { on: 3, wait: '@reads' }) + t.txt(644, 316, 'of this run only', { on: 3, wait: '@no' });
    s += t.ar('M440,345 H590', [606, 345], { on: 3, wait: '@reads' }) + part('<path d="M440,190 H606" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="8 7"/>', KP({ on: 4, wait: '@never' })) + t.no(523, 190, { on: 4, wait: '@never' });
    s += t.person(ZOE, 1060, 372, 1.6, { on: 0, now: ['5@zoe', '6@she'] }, {}, 'Zoe');
    s += t.sheet(X, 470, 530, 108, { on: 5, now: ['5@run'] }) + t.txt(X + 24, 512, 'The run breaks before the end', { on: 5, wait: '@breaks' }, B) + t.txt(X + 24, 550, 'An error, and no report', { on: 5, wait: '@error' }, t.BADT) + t.sheet(654, 470, 530, 108, { on: 6, now: ['6@task'] }) + t.txt(678, 512, 'A task fails that must pass', { on: 6, wait: '@fails' }, B) + t.txt(678, 550, 'The report, and an error', { on: 6, wait: '@report' }, t.BADT);
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 178, U = 43, i, j, y = [172, 214, 256];
    s += t.txt(96, 134, '23 tasks, three runs for each', { on: 0 }, B);
    for (j = 0; j < 3; j++) { s += t.txt(96, y[j] + 25, 'Run ' + (j + 1), { on: 0 }); for (i = 0; i < 23; i++) { var bad = i > 20 || (i === 20 && j === 2); s += part('<rect x="' + (X + i * U) + '" y="' + y[j] + '" width="37" height="36" rx="6" fill="#F1F0EC" stroke="#D9DDE6" stroke-width="1.2"/>', KP({ on: 0 })) + part('<rect x="' + (X + i * U) + '" y="' + y[j] + '" width="37" height="36" rx="6" fill="' + (bad ? '#F4E2DD' : '#E6EFE6') + '" stroke="' + (bad ? '#D3A396' : '#A9C0A7') + '" stroke-width="1.2"/>' + (bad ? k.xmark(X + i * U + 18.5, y[j] + 18) : k.tick(X + i * U + 18.5, y[j] + 18)), KP({ on: 1, wait: L(1, '@ready', i * 25 + j * 90) })); } }
    s += t.txt(96, 392, 'All three runs', { on: 0 }, B) + t.track(360, 364, 600, 44) + t.bar(360, 364, 522, 44, NAVY, { on: 2, now: ['2@strict', '3@three'], wait: '@strict' }) + t.txt(980, 394, '87 %', { on: 2, wait: '@eighty' }, B) + t.txt(1060, 394, '20 of 23', { on: 3, wait: '@counts' });
    s += t.txt(96, 472, 'At least one run', { on: 0 }, B) + t.track(360, 444, 600, 44) + t.bar(360, 444, 546, 44, BLUE, { on: 4, now: ['4@ninety', '5@one'], wait: '@ninety' }) + t.txt(980, 474, '91 %', { on: 4, wait: '@ninety' }, B) + t.txt(1060, 474, '21 of 23', { on: 5, wait: '@counts' });
    s += part('<rect x="' + (X + 20 * U - 5) + '" y="' + (y[0] - 6) + '" width="47" height="132" rx="9" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP({ on: 6, wait: '@task' })) + t.tag('late-fee: passes two times of three', 790, 560, { on: 6, now: ['6@sometimes'], wait: '@task' });
    return { s: s + t.note(96, 566, 'One offline run with recorded replies', { on: 0 }) };
  };

  S[8] = function () {
    var s = '', i, H = [60, 66, 72, 78, 84, 90, 97, 104, 110, 116, 122, 128, 133, 138, 143, 148, 152, 157, 162, 167, 172, 180, 226], X = 404, U = 22, y0 = 470;
    s += t.paper(96, 112, 250, 470, 'Safety', TEAL, { on: 0, now: ['1@safety'] }) + t.txt(221, 270, '8 of 8', { on: 1, wait: '@eight' }, BM);
    for (i = 0; i < 8; i++) s += t.ok(136 + (i % 4) * 56, 330 + Math.floor(i / 4) * 56, { on: 1, wait: L(1, '@tasks', i * 90) });
    s += t.txt(221, 470, 'must-pass tasks', { on: 1, wait: '@must' }, { a: 'middle' });
    s += t.paper(376, 112, 558, 470, 'Time for one turn', BLUE, { on: 0, now: ['2@time'] }) + t.line('M400,' + y0 + ' H912', { on: 0 }, '#8793AC', 2);
    H.forEach(function (h, i) { s += part('<rect x="' + (X + i * U) + '" y="' + (y0 - h) + '" width="17" height="' + h + '" rx="3" fill="' + (i === 11 ? NAVY : i === 21 ? RED : '#B9C9E2') + '"/>', KP({ on: 3, wait: L(3, '@times', i * 60) })); });
    s += t.txt(404, y0 + 34, 'fast', { on: 3, wait: '@fast' }) + t.txt(908, y0 + 34, 'slow', { on: 3, wait: '@slow' }, { a: 'end' });
    s += t.txt(X + 11 * U + 8, 306, '1.5 seconds', { on: 4, wait: '@middle' }, BM) + t.txt(X + 11 * U + 8, y0 + 34, 'the middle', { on: 4, wait: '@middle' }, { a: 'middle' }) + t.txt(X + 21 * U + 10, 220, '95 % within', { on: 5, wait: '@ninety' }, { a: 'end' }) + t.txt(X + 21 * U + 10, 252, '2.1 seconds', { on: 5, wait: '@ninety' }, { a: 'end', s: t.bold }) + t.ar('M' + (X + 21 * U + 8) + ',262 V274', [X + 21 * U + 8, 286], { on: 5, wait: '@next' }, NAVY, { a: 90 });
    s += t.note(400, 556, 'Recorded times, bars drawn as an example', { on: 3, wait: '@times' });
    s += t.paper(964, 112, 220, 470, 'Cost', '#B98D5E', { on: 7, now: ['7@cost'] }) + t.txt(1074, 270, 'unknown', { on: 7, wait: '@unknown' }, BM) + t.txt(1074, 330, 'not zero:', { on: 7, wait: '@price' }, { a: 'middle' }) + t.txt(1074, 364, 'no price known', { on: 7, wait: '@price' }, { a: 'middle' });
    return { s: s };
  };
})();
