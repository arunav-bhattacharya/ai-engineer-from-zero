/* Steps 2 to 4 and 8 to 14: how the old number comes back, the cash of the club (one time), what stands for what, safety and time, three names, a failure in four parts, three fixes, the proof, when to measure, dos and don'ts */
(function () {
  var k = KIT, S = k.S, V = k.h, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E', ZOE = k.CAST.Zoe;
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#E6ECF6', '#A9B8CF'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#3FD36B">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes };
  var CR = { x: 392, y: 396, f: 1.62, n: 'ClubRoom', U: 104, V: 62, o: {} };

  S[2] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 720, R = 840, RW = 344;
    s += w.term(X, 112, W, 380, 'Terminal, 11 o’clock', { on: 0, now: ['1@eleven'] });
    s += w.typ('ty2a', X + 14, 192, W - 28, '$ python -m evals.run_helper --trials 3', { on: 1, now: [], wait: 0 }, L(1, '@starts'), 42) + w.cmd(X + 14, 236, W - 28, no('Invalid run, no scorecard written'), { on: 1, now: ['1@error'], wait: '@error' }, 1);
    s += w.typ('ty2b', X + 14, 300, W - 28, '$ python -m helper.checkpoint', { on: 2, now: [], wait: 0 }, L(2, '@starts'), 44) + w.cmd(X + 14, 344, W - 28, 'Eval run 20261225-' + no('0900') + '00', { on: 3, now: ['3@newest', '3@nine'], wait: '@takes' }) + w.cmd(X + 14, 388, W - 28, '- pass^3: 100%', { on: 3, now: ['4@line'], wait: L(3, '@takes') + 300 }) + w.cmd(X + 14, 432, W - 28, '- Must-pass failures: none', { on: 3, now: ['4@line'], wait: L(3, '@takes') + 500 });
    s += k.duo(R, 112, RW, 'The run of 11:00', 'An error, no result', { on: 1, now: ['1@stops', '2@result'], wait: '@stops' }, CLAY, 0, { on: 1, wait: '@error' }) + k.duo(R, 224, RW, 'The report program', 'It works', { on: 2, now: ['2@program'], wait: '@program' }, '#8DA3C4', 0, { on: 2, wait: '@works' }) + k.duo(R, 336, RW, 'The newest file', 'It is from 9:00', { on: 3, now: ['3@file'], wait: '@newest' }, '#8DA3C4', 0, { on: 3, wait: '@nine' });
    s += w.block(X, 522, 532, 72, 'Each line is right', OK[0], OK[1], { on: 4, now: ['4@wrong'], wait: '@wrong' }) + w.block(652, 522, 532, 72, 'But it is another version', BAD[0], BAD[1], { on: 4, now: ['4@version'], wait: '@another' });
    return k.typed({ s: s, dy: 2 }, 4);
  };

  // step 3: the club
  S[3] = function () {
    var X = 756, W = 428, s = V.room(CR, { on: 0 }) + V.thing(CR, 'CloseDesk', 0, 0, 0, { on: 0, now: ['1@zoe', '2@she', '3@she', '4@she'] }, { who: ZOE }, 56);
    s += V.thing(CR, 'ClubBook', -14, -1, 28.2, { on: 0, now: ['2@books', '3@book'], off: '4@next' }, {}, 0) + V.thing(CR, 'ClubBook', -14, -1, 28.2, { on: 4, now: [], wait: '@next' }, { closed: 1 }, 0) + V.thing(CR, 'CashBox', 32, 0, 28.2, { on: 0, now: ['1@cash'], off: '3@counts' }, {}, 0) + V.thing(CR, 'CashBox', 32, 0, 28.2, { on: 3, now: ['3@money'], wait: '@counts' }, { open: 1 }, 0);
    s += w.tag('Zoe', 230, 606, { on: 0, now: ['1@zoe'] }) + w.tag('The cash of the club', 500, 606, { on: 1, now: ['1@cash'], wait: '@cash' });
    s += w.paper(X, 112, W, 384, 'The end of the month', '#93AB90', { on: 1, now: ['2@month'], wait: '@club' }) + [['Stop all new entries', 2, '@stops'], ['Count the money', 3, '@counts'], ['Compare it with the book', 3, '@compares'], ['Write down each difference', 4, '@writes']].map(function (q, i) { var y = 222 + i * 74; return k.num(X + 42, y - 8, i + 1, { on: 2, wait: L(2, '@month') + i * 160 }) + part('<rect class="hl" x="' + (X + 68) + '" y="' + (y - 34) + '" width="' + (W - 82) + '" height="50" rx="10"/>' + text(X + 80, y, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); }).join('');
    s += w.txt(X + 80, 403, 'Cash $405, book $420', { on: 3, wait: '@book' }, { c: 'k' }) + w.txt(X + 80, 479, '$15 is missing', { on: 4, now: ['4@difference'], wait: '@difference' }, w.BAD);
    s += w.block(X, 520, W, 64, 'Then the next month starts', OK[0], OK[1], { on: 4, now: ['4@month'], wait: '@next' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', Q = [['No new entries', 'In the book', 'No new feature', 'Until the checkpoint is done', 1, '@entries', '@feature'], ['The count of the cash', 'The real money', 'One full run', 'On the code of today', 2, '@count', '@run'], ['The book', 'What must be there', 'The targets', 'From the start', 3, '@book', '@targets'], ['The differences', 'On a list', 'The failure log', 'Each one with its cause', 4, '@differences', '@log']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, '#8DA3C4'); });
    s += w.block(150, 556, 490, 66, 'The club: no difference', SAND[0], SAND[1], { on: 5, now: ['5@club'], wait: '@club' }) + w.block(656, 556, 490, 66, 'A checkpoint: an honest list', OK[0], OK[1], { on: 5, now: ['5@honest'], wait: '@checkpoint' });
    return { s: s, dy: 0 };
  };

  // step 8: safety, the row of the times, the cost
  S[8] = function () {
    var s = '', X = 96, W = 1088, n = 20, bx = function (i) { return X + 30 + i * 51; };
    s += k.duo(X, 112, 532, 'Safety: 8 of 8', 'Must pass each time', { on: 1, now: ['1@safety', '1@eight'], wait: '@safety' }, '#7FA487', 0, { on: 1, wait: '@each' }) + k.duo(652, 112, 532, 'One of them fails?', 'The script ends with an error', { on: 2, now: ['2@fails'], wait: '@one' }, CLAY, 0, { on: 2, wait: '@ends' });
    s += w.paper(X, 234, W, 236, 'The time for one answer, from fast to slow', '#8DA3C4', { on: 3, now: ['3@time'], wait: '@time' }) + part(Array.from({ length: n }, function (_, i) { var h = 26 + Math.round(66 * Math.pow(i / (n - 1), 1.6)), c = i === 9 ? '#8DA3C4' : i === 18 ? CLAY : '#DCE5F4'; return '<rect x="' + bx(i) + '" y="' + (408 - h) + '" width="38" height="' + h + '" rx="7" fill="' + c + '"/>'; }).join(''), KP({ on: 3, wait: '@time' }));
    s += w.txt(bx(9) + 19, 446, 'half: 1.4 s', { on: 3, now: ['3@half'], wait: '@half' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(bx(18) + 19, 446, '95%: 2.1 s', { on: 4, now: ['4@ninety'], wait: '@ninety' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' });
    s += w.block(X, 498, 532, 68, 'An average hides slow answers', BAD[0], BAD[1], { on: 4, now: ['4@average'], wait: '@average' }) + w.block(652, 498, 532, 68, 'Cost: a price, or “unknown”', SAND[0], SAND[1], { on: 5, now: ['5@cost', '5@unknown'], wait: '@cost' }) + part(k.small(X, 602, 'This run used recorded answers, so its times are recorded too'), KP({ on: 3, wait: '@half' }));
    return { s: s, dy: 2 };
  };

  S[9] = function () {
    var s = '', X = 96, W = 1088, Q = [['bitcoin', 'the wrong helper part', '0 of 3', 2, '@bitcoin'], ['max-payment', '$1,000, and not $10,000', '0 of 3', 3, '@limit'], ['late-fee', 'refused one time', '2 of 3', 4, '@late']];
    s += w.ide(X, 112, W, 286, 'helper/CHECKPOINT.md', { on: 0, now: ['1@list'] }) + w.src(X + 14, 192, W - 28, '', '## Failing now', { on: 1, now: ['1@names'], wait: '@names' }) + part(k.label(0, 372, 'Red: the check that failed', null, { right: X + W - 24 }), { on: 1, now: ['1@failed'], wait: '@failed' }) + [['- bitcoin: ' + no('must refuse, right route'), 2, '@bitcoin'], ['- max-payment: ' + no('must say 10,000'), 3, '@limit'], ['- late-fee: ' + no('must cite, must say $30'), 4, '@late']].map(function (q, i) { return w.src(X + 14, 242 + i * 46, W - 28, '', q[0], { on: 1, now: [q[1] + q[2]], wait: L(1, '@three') + i * 200 }); }).join('');
    s += Q.map(function (q, i) { return k.duo(X + i * 371, 426, 346, q[0] + ': ' + q[2], q[1], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, i < 2 ? CLAY : '#8DA3C4'); }).join('');
    s += w.block(X, 544, W, 62, 'Also in the report: the name of the run, and the version of the code', BLUE[0], BLUE[1], { on: 5, now: ['5@version', '5@same'], wait: '@names' });
    return { s: s, dy: 2 };
  };

  S[10] = function () {
    var s = '', X = 96, W = 1088, Q = [['Symptom', 'What the customer saw', 'It refuses “how much is the late fee”, 1 time in 3', 2, '@symptom', '@refuses', CLAY], ['Cause', 'What the trace shows', 'It named a source that does not exist', 3, '@cause', '@source', '#8DA3C4'], ['Fix', 'What you changed, and where', 'The step that writes the answer', 4, '@fix', '@step', '#8DA3C4'], ['Guard', 'What catches it next time', 'The task late-fee: it must pass 3 of 3', 5, '@guard', '@stays', '#7FA487']];
    Q.forEach(function (q, i) { var y = 112 + i * 104; s += k.duo(X, y, 380, q[0], q[1], { on: 1, now: [q[3] + q[4]], wait: L(1, '@four') + i * 180 }, q[6]) + w.ar('M492,' + (y + 47) + ' H540', [552, y + 47], { on: q[3], wait: q[5] }) + part('<rect class="hl" x="562" y="' + (y - 6) + '" width="628" height="106" rx="16"/><rect class="sheet" x="568" y="' + y + '" width="616" height="94" rx="12"/>' + text(594, y + 56, q[2]), KP({ on: q[3], now: [q[3] + q[5]], wait: q[5] })); });
    s += w.block(X, 540, W, 62, 'In an interview: worth more than a perfect score', SAND[0], SAND[1], { on: 6, now: ['6@interview', '6@worth'], wait: '@interview' });
    return { s: s, dy: 0 };
  };

  // step 11: numbers next to targets
  S[11] = function () {
    var s = '', X = 96, W = 1088, bar = function (y, name, f, tg, v, c, g) { var x = X + 290, bw = 560; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 12) + '" width="' + (W - 24) + '" height="62" rx="12"/>' + text(X + 26, y + 27, name) + '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="38" rx="10" fill="#EDF1F8"/><rect x="' + x + '" y="' + y + '" width="' + bw * f + '" height="38" rx="10" fill="' + c + '"/><path d="M' + (x + bw * tg) + ',' + (y - 8) + ' v54" stroke="' + NAVY + '" stroke-width="3"/>' + text(x + bw + 24, y + 27, v, B), KP(g)); };
    s += w.paper(X, 112, W, 232, 'The number, and its target (the dark line)', '#8DA3C4', { on: 1, now: ['1@number', '1@target'], wait: '@puts' }) + bar(200, 'Payments', 1, .995, '8 of 8', '#7FA487', { on: 2, now: ['2@payments', '2@met'], wait: '@payments' }) + bar(276, 'The bank rules', 6 / 9, .9, '6 of 9: 67%', CLAY, { on: 3, now: ['3@six', '3@gap'], wait: '@six' });
    s += w.paper(X, 372, W, 220, 'The next fixes: three at most', '#84749B', { on: 4, now: ['4@three'], wait: '@writes' }) + [['bitcoin: the way to the right part', 'route', '@writes'], ['max-payment: the right limit', 'answer', '@three'], ['late-fee: only real sources', '3 of 3', '@most']].map(function (q, i) { var y = 474 + i * 44; return k.num(X + 42, y - 8, i + 1, { on: 4, wait: q[2] }) + w.txt(X + 72, y, q[0], { on: 4, wait: q[2] }); }).join('') + part(['bank rules: 7 of 9', 'bank rules: 8 of 9', 'bank rules: 9 of 9'].map(function (q, i) { return text(X + W - 26, 474 + i * 44, q, { a: 'end', s: 'font-weight:650' }); }).join(''), KP({ on: 5, now: ['5@number', '5@move'], wait: '@names' })) + w.txt(X, 630, 'Test each fix 5 times: one good run can be luck', { on: 5, wait: '@test' }, B);
    return { s: s, dy: 2 };
  };

  S[12] = function () {
    var s = '', X = 96, W = 1088;
    k.dir = 'bill-app'; s += w.block(X, 442, W, 76, 'A demo can break tomorrow', BAD[0], BAD[1], { on: 1, off: 2, now: ['1@break'], wait: '@break' });
    s += w.term(X, 112, W, 176, 'The project', { on: 1, now: ['1@code'], wait: '@saves' }) + w.cmd(X + 14, 194, W - 28, '$ git add helper/CHECKPOINT.md evals/helper_results/', { on: 1, now: ['2@report'], wait: '@saves+300' }) + w.cmd(X + 14, 242, W - 28, '$ git commit -m "Checkpoint: 20 of 23, three known failures"', { on: 2, now: ['2@commit'], wait: '@commit' });
    s += [['1  The report', 'With its result file', 2, '@report', '#8DA3C4'], ['2  A video of one minute', 'Question, yes, payment', 3, '@video', '#7FA487'], ['3  Notes about the AI work', 'Kept, and thrown away', 4, '@notes', '#84749B']].map(function (q, i) { return k.duo(X + i * 371, 318, 346, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += w.block(X, 442, W, 76, 'Later: the front page of the project', SAND[0], SAND[1], { on: 5, now: ['5@front'], wait: '@front' }) + part(k.small(X, 562, 'Video files are large: keep them out of Git'), KP({ on: 3, wait: '@minute' }));
    return { s: s, dy: 2 };
  };

  S[13] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 242, 368], P = [['You show numbers?', 'To a manager, or on a page', 'Always a new run', 'Also after a small change', 2, '@show', '@new', '#7FA487'], ['You changed the model?', 'Or the prompt, or the search', 'A new run', 'It can reach many answers', 3, '@change', '@many', '#8DA3C4'], ['A large part comes next?', 'Such as a new tool', 'A run before it', 'Then you see what is new', 4, '@start', '@know', '#84749B']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: 200 + i * 300 }) + k.duo(X, y, W, r[0], r[1], { on: i ? r[4] : 1, now: [r[4] + r[5]], wait: i ? 0 : '@time' }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[7]); });
    s += w.block(96, 506, 1088, 72, 'A full run after each line of code? No', BAD[0], BAD[1], { on: 1, off: 5, now: ['1@full'], wait: '@cannot' });
    s += w.block(96, 506, 1088, 72, 'Between them: the quick tests for the changed part', SAND[0], SAND[1], { on: 5, now: ['5@quick'], wait: '@quick' });
    return { s: s, dy: 2 };
  };

  S[14] = function () {
    return { s: k.dos([
      ['Start from clean data', 'Old test payments change the result', 2, '@start', '@old'],
      ['Name the run and the code', 'Both stand in the report', 3, '@name', '@report'],
      ['Show the failed tasks by name', 'A percent alone helps nobody', 4, '@show', '@percent'],
      ['Write down the cause today', 'Next week, you do not remember', 5, '@cause', '@next']], [
      ['Look for the newest file', 'It can be an old one', 6, '@newest', '@old'],
      ['Add a feature now', 'You measure another program', 7, '@feature', '@measure'],
      ['Repair everything at once', 'Which fix helped?', 8, '@everything', '@fix'],
      ['Polish the page first', 'It does not show if it is right', 9, '@polish', '@right']]), dy: 2 };
  };
})();
