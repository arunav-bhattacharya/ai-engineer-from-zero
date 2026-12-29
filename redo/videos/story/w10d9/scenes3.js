/* Steps 6, 8, 11, 12 and 13: the workflow and its jobs, the filter, and the luck in two runs (labs/w10/gate_luck.py).
   Colours: green = a right answer or a good result, clay = a lost answer or a fault, blue = one answer less. One kind of job has one sign: code = the fast tests, test = the eval */
(function () {
  var k = KIT, S = k.S, w = k.work, d = k.dw, n = k.nums, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, label = k.label, X = 96, MB = { a: 'middle', s: B.s }, T = k.tokd, G = { c: 'k' }, GM = { a: 'middle', c: 'k' }, AMB = '#C9973F';
  var tag = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); };
  var sgn = function (q, x, y) { return q === 'code' ? k.tile('code', x, y, 1.19) : k.known(q, x, y, 38); };
  // the grey sign of GitHub for a skipped job, and the yellow point of a check that waits
  var skip = function (x, y) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="12" fill="none" stroke="#6E7781" stroke-width="3"/><path d="M' + (x - 8) + ',' + (y + 8) + ' L' + (x + 8) + ',' + (y - 8) + '" stroke="#6E7781" stroke-width="3"/></g>'; }, waits = function (x, y) { return '<circle class="own" cx="' + x + '" cy="' + y + '" r="8" fill="' + AMB + '"/>'; };

  // step 6: the file, its jobs, their computers, the signs in the pull request
  S[6] = function () {
    var s = '', E = [[T.k('on') + ':', 1], ['  ' + T.k('pull_request') + ':', 1], [T.k('jobs') + ':', 2], ['  ' + T.f('test') + ':', 3], ['  ' + T.f('changes') + ':', 4], ['  ' + T.f('evals') + ':', 5], ['    ' + T.k('needs') + ': [test, changes]', 6]], X2 = 590, J = [['test', 'Fast tests', 'code', 614, 172], ['changes', 'Which files changed?', 'document', 614, 306], ['evals', 'The eval', 'test', 922, 239]], cw = 236;
    s += w.ide(X, 108, 466, 322, 'ci.yml, shortened', { on: 0, now: ['3@file'] }) + E.map(function (q, i) { return w.src(X + 12, 182 + i * 36, 442, i + 1, q[0].replace(/^ +/, function (m) { return m.replace(/ /g, '\u00a0'); }), { on: 0, now: i < 2 ? ['2@run', '2@pull'] : i === 2 ? ['2@do'] : i === 3 ? ['5@tests'] : i === 5 ? ['5@eval'] : i === 6 ? ['6@wait'] : [] }); }).join('');
    // the service, before the picture of the workflow
    s += part('<rect class="hl" x="' + (X2 - 6) + '" y="102" width="606" height="120" rx="16"/><rect class="sheet" x="' + X2 + '" y="108" width="594" height="108" rx="12"/>' + k.logo('actions', X2 + 56, 162, 58) + text(X2 + 106, 154, 'GitHub Actions', B) + text(X2 + 106, 188, 'It runs your commands', G), KP({ on: 0, off: 3, now: ['1@github'] }));
    s += w.ar('M' + (X2 + 297) + ',222 V268', [X2 + 297, 280], { on: 1, off: 3, wait: '@runs' }, 0, { a: 90 }) + part('<rect class="hl" x="' + (X2 - 6) + '" y="286" width="606" height="120" rx="16"/><rect class="sheet" x="' + X2 + '" y="292" width="594" height="108" rx="12"/>' + k.known('node', X2 + 56, 346, 58) + text(X2 + 106, 338, 'A computer of GitHub', B) + text(X2 + 106, 372, 'Not your own computer', G), KP({ on: 1, off: 3, now: ['1@computer'], wait: '@computer' }));
    // the workflow with its jobs
    s += d.sheet(X2, 108, 594, 322, { on: 3, now: ['3@workflow'], wait: 0 }) + d.tx(X2 + 24, 138, 'The workflow: the full file', { on: 3, now: ['3@workflow'], wait: 0 }, B);
    J.forEach(function (q, i) {
      var x = q[3], y = q[4], on = { on: 3, now: ['4@group'].concat(i === 0 ? ['5@tests', '6@pass'] : i === 2 ? ['5@eval', '6@eval'] : []), wait: L(3, '@workflow') + i * 160 };
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (cw + 12) + '" height="122" rx="15"/><rect class="own" x="' + x + '" y="' + y + '" width="' + cw + '" height="110" rx="11" fill="#F4F8FE" stroke="#A5BADD" stroke-width="1.800"/>' + sgn(q[2], x + 30, y + 32) + text(x + 60, y + 40.2, q[0], B), KP(on)) + d.tx(x + 14, y + 82, q[1] === 'Which files changed?' ? 'The changed files' : q[1], { on: 4, now: [], wait: L(4, '@group') + i * 160 }, G);
      s += part(k.known('node', x + cw - 30, y + 32, 38), KP({ on: 4, now: ['4@computer'], wait: L(4, '@computer') + i * 160 }));
    });
    s += tag(922, 380, 'Each block: a job', { on: 4, now: ['4@job'], wait: '@job' });
    s += [[J[0][4] + 55, 278], [J[1][4] + 55, 310]].map(function (q, i) { return w.ar('M856,' + q[0] + ' C890,' + q[0] + ' 880,' + q[1] + ' 902,' + q[1], [914, q[1]], { on: 6, wait: '@wait' }); }).join('');
    // the pull request with one sign for each job
    s += w.pr(X, 452, 1088, 184, 'Fewer answers off topic', 52, { on: 0, now: ['7@pull'] }) + [['test', 546], ['evals', 594]].map(function (q, i) { return part(waits(X + 40, q[1]) + text(X + 66, q[1] + 8.2, q[0], B) + text(X + 170, q[1] + 8.2, 'no sign yet', G), KP({ on: 0, off: '7@green', now: [] })) + part(text(X + 66, q[1] + 8.2, q[0], B), KP({ on: 7, now: [], wait: '@green' })); }).join('');
    s += w.ok(X + 40, 546, { on: 7, now: [], wait: '@green' }) + w.ok(X + 40, 594, { on: 7, now: [], wait: '@green' }) + d.tx(X + 170, 594, 'or', { on: 7, now: [], wait: '@red' }) + w.no(X + 216, 594, { on: 7, now: [], wait: '@red' }) + tag(X + 420, 570, 'This sign is a check', { on: 7, now: ['7@check'], wait: '@check' });
    return { s: s, dy: 0 };
  };

  // step 8: two places for the filter. Both halves have the same parts
  S[8] = function () {
    var s = '', XX = [96, 654], W = 530, bx = function (x, y, a, sg, fill, st, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="236" height="76" rx="14"/><rect class="own" x="' + x + '" y="' + y + '" width="224" height="64" rx="11" fill="' + fill + '" stroke="' + st + '" stroke-width="1.800"/>' + (sg ? sgn(sg, x + 32, y + 32) : skip(x + 32, y + 32)) + text(x + 62, y + 40.2, a, B), KP(o)); };
    var flt = function (x, y, wd, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (wd + 12) + '" height="50" rx="12"/><rect class="own" x="' + x + '" y="' + y + '" width="' + wd + '" height="38" rx="9" fill="#FBF3E1" stroke="' + AMB + '" stroke-width="2"/>' + text(x + wd / 2, y + 27.2, 'filter', MB), KP(o)); };
    s += k.duoI('test', XX[0], 106, W, 'Required check: evals', 'It must pass before the merge', { on: 2, now: ['2@check', '3@required'], wait: '@check' }, 0, { on: 2, now: [], wait: '@pass' }) + k.duoI('document', XX[1], 106, W, 'README.md: one word is new', 'The eval is not needed', { on: 4, now: ['4@readme'], wait: '@repairs' }, 0, { on: 4, now: ['4@not'], wait: '@not' });
    XX.forEach(function (x, j) {
      var f = j ? 7 : 5, go = j ? '7@skips' : '5@not', B1 = { on: 0, off: j ? 99 : '5@not', now: [] };
      s += d.sheet(x, 218, W, 212, { on: 0, now: ['1@filter', j ? '7@workflow' : '5@file'] }) + d.tx(x + 24, 248, 'ci.yml', { on: 0, off: f, now: [] }, B) + d.tx(x + 24, 248, j ? 'Second way' : 'First way', { on: f, now: [f + (j ? '@second' : '@first')], wait: 0 }, B);
      s += flt(j ? x + 278 : x + 24, 276, j ? 224 : 478, { on: f, now: [f + '@filter', '9@filter'].slice(0, j ? 2 : 1), wait: '@filter' }) + part('<rect class="own" x="' + (x + 24) + '" y="277" width="478" height="36" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + 263, 303.2, 'where does the filter stand?', { a: 'middle' }), KP({ on: 0, off: f, now: ['4@filter'] }));
      s += bx(x + 24, 338, 'test', 'code', '#F4F8FE', '#A5BADD', { on: 0, off: j ? 99 : go, now: j ? ['7@starts'] : [] }) + bx(x + 278, 338, 'evals', 'test', '#F4F8FE', '#A5BADD', { on: 0, off: go, now: ['3@eval'] });
      if (!j) s += bx(x + 24, 338, 'not started', 0, '#E6E9EF', '#B4BCCA', { on: 5, now: ['6@job'], wait: '@not' }) + bx(x + 278, 338, 'not started', 0, '#E6E9EF', '#B4BCCA', { on: 5, now: ['6@job'], wait: '@not' }); else s += w.ok(x + 222, 370, { on: 7, now: [], wait: L(7, '@starts') + 300 }) + bx(x + 278, 338, 'Skipped', 0, '#E6E9EF', '#B4BCCA', { on: 7, now: ['7@skips', '8@skipped'], wait: '@skips' });
      // the check, and the merge: first two open fields
      var c0 = j ? 8 : 6, OP = '" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>'; s += part('<rect class="own" x="' + x + '" y="470" width="' + W + '" height="56' + OP + text(x + 24, 506.2, 'evals', B) + text(x + 100, 506.2, 'which sign?'), KP({ on: 2, off: c0, now: ['3@check'], wait: '@check' })) + part('<rect class="own" x="' + x + '" y="541" width="' + W + '" height="52' + OP + text(x + W / 2, 575.2, 'Merge: open or closed?', { a: 'middle' }), KP({ on: 2, off: c0 + '@merge', now: ['2@merge'], wait: '@merge' }));
      var c = j ? 8 : 6; s += w.ar('M' + (x + 390) + ',434 V450', [x + 390, 462], { on: c, wait: j ? '@counts' : '@sign' }, 0, { a: 90 }) + d.sheet(x, 468, W, 60, { on: c, now: [c + (j ? '@success' : '@waits')], wait: 0 }) + part((j ? skip(x + 34, 498) : waits(x + 34, 498)) + text(x + 60, 506.2, 'evals', B) + text(x + 136, 506.2, j ? 'Skipped = a success' : 'waits for a sign that never comes'), KP({ on: c, now: [], wait: 0 }));
      s += part('<rect class="hl" x="' + (x - 6) + '" y="535" width="' + (W + 12) + '" height="64" rx="15"/><rect class="own" x="' + x + '" y="541" width="' + W + '" height="52" rx="11" fill="' + (j ? '#E3EFE3' : '#F4E2DD') + '" stroke="' + (j ? '#6E9A74' : '#C07F6E') + '" stroke-width="2"/>' + text(x + W / 2, 575.2, j ? 'Merge open' : 'Merge closed', MB), KP({ on: c, now: [c + '@merge'], wait: '@merge' }));
    });
    s += tag(XX[0], 626, 'Not on the whole workflow', { on: 9, now: ['9@never'], wait: '@never' }) + tag(XX[1], 626, 'The filter on the job', { on: 9, now: ['9@job'], wait: '@job' });
    return { s: s, dy: 0 };
  };

  // the table of four by four: rows = the first run, columns = the second run. The same place in steps 11 and 12
  var RUN = [8, 7, 7, 6], GX = 668, GY = 232, CW = 92, CH = 60, gx = function (c) { return GX + 146 + c * (CW + 4); }, gy = function (r) { return GY + 136 + r * (CH + 4); };
  function frame(o, x0, y0) { var dx = x0 - GX, dy = y0 - GY; return d.sheet(x0, y0, 516, 376, o) + d.tx(gx(1) + 48 + dx, y0 + 30, 'Second run', o, MB) + d.tx(x0 + 20, y0 + 30, 'First run', o, B) + RUN.map(function (v, i) { return d.at(gx(i) + dx, gy(0) - 52 + dy, v, C.navy, o, 60, 38) + d.at(x0 + 62, gy(i) + dy, v, C.navy, o, 60, 44); }).join(''); }

  // step 11: ten questions, two of them are coins; four cases
  S[11] = function () {
    var s = '', i, cx = function (i) { return 128 + i * 62; }, coin = function (x, y, z) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="#E7C573" stroke="#A9803F" stroke-width="2.500"/><circle cx="' + x + '" cy="' + y + '" r="' + (z - 6) + '" fill="none" stroke="#A9803F" stroke-width="1.500"/></g>'; };
    for (i = 0; i < 10; i++) s += part(k.cell(cx(i), 136, 'off', 52), KP({ on: 0, now: ['1@ten'] })) + (i < 8 ? part(k.cell(cx(i), 136, i < 6 ? 'ok' : 'bad', 52), KP({ on: 2, now: [i < 6 ? '2@always' : '2@never'], wait: L(2, i < 6 ? '@always' : '@never') + (i % 6) * 90 })) : part(coin(cx(i), 136, 22), KP({ on: 3, now: ['3@coin'], wait: L(3, '@coin') + (i - 8) * 200 })));
    s += d.tx(96, 190, '6 always pass', { on: 2, now: [], wait: '@always' }) + d.tx(cx(6) + 31, 190, '2 never', { on: 2, now: [], wait: '@never' }, { a: 'middle' }) + d.tx(cx(8) + 31, 190, '2 coins', { on: 3, now: [], wait: '@coin' }, { a: 'middle' });
    s += d.tx(GX + 90, 136, 'The limit of the gate', { on: 0, now: ['1@limit'] }, B) + [['0', '@zero', 0], ['1', '@one', C.blue], ['3', '@three', 0]].map(function (q, j) { return d.at(1040 + j * 62, 136, q[0], q[2] || 0, { on: 1, now: ['1' + q[1]], wait: q[1] }, 50, 46); }).join('');
    // the four cases
    var Y = function (r) { return 316 + r * 58; }, HX = [270, 358, 450, 560], CS = [[1, 1, 8, 5, '@both', '@eight'], [1, 0, 7, 5, '@first', '@seven'], [0, 1, 7, 5, '@second', '@seven'], [0, 0, 6, 6, '@none', '@six']];
    s += d.duo(X, 232, 1088, 'The gate counts the lost answers', 'More lost answers than the limit: it blocks the merge', { on: 0, off: 4, now: ['1@limit'] }, C.navy) + d.sheet(X, 232, 540, 312, { on: 4, now: [], wait: 0 }) + d.tx(X + 24, 262, 'One run', { on: 4, now: [], wait: 0 }, B) + ['Coin 1', 'Coin 2', 'Sure', 'Right'].map(function (q, i) { return d.tx(HX[i], 262, q, { on: 4, now: [], wait: 0 }, MB); }).join('') + d.rule(X + 20, 286, 500, { on: 4, wait: 0 });
    CS.forEach(function (q, r) { var y = Y(r), on = q[3]; s += d.tx(X + 24, y, 'Case ' + (r + 1), { on: 4, now: ['4@four'], wait: L(4, '@four') + r * 160 }) + [0, 1].map(function (j) { return part(coin(HX[j], y, 19), KP({ on: 4, off: on + q[4], now: [], wait: L(4, '@four') + r * 160 })) + part(k.cell(HX[j], y, q[j] ? 'ok' : 'bad', 42), KP({ on: on, now: [on + q[4]], wait: q[4] })); }).join('') + d.tx(HX[2], y, '6 +', { on: 4, now: [], wait: L(4, '@four') + r * 160 }, { a: 'middle' }) + d.ask(HX[3], y, { on: 4, off: on + q[5], now: [], wait: L(4, '@four') + r * 160 }, 64, 42) + d.at(HX[3], y, q[2], C.navy, { on: on, now: [on + q[5], '7' + ['@eight', '@seven', '@seven', '@six'][r]], wait: q[5] }, 64, 42); });
    // eight, seven, six: how often; then the table for two runs
    s += d.sheet(GX, 232, 516, 312, { on: 4, off: 8, now: [], wait: '@four' }) + d.tx(GX + 24, 262, 'Right answers', { on: 4, off: 8, now: [], wait: '@four' }, B) + d.tx(GX + 492, 262, 'How often in 4 cases', { on: 4, off: 8, now: [], wait: '@four' }, { a: 'end' }) + d.rule(GX + 20, 286, 476, { on: 4, off: 8, wait: '@four' }) + [[8, 1, '@eight', 1], [7, 2, '@seven', 2], [6, 1, '@six', 1]].map(function (q, r) { var y = 336 + r * 74; return d.at(GX + 62, y, q[0], C.navy, { on: 4, off: 8, now: ['7' + q[2]], wait: '@four' }, 76, 48) + d.ask(GX + 170, y, { on: 4, off: '7' + q[2], now: [], wait: '@four' }, 90, 48) + d.bar(GX + 124, y, q[1] * 140, 48, C.blue, q[1] === 1 ? '1 time' : '2 times', { on: 7, off: 8, now: ['7' + q[2]], wait: q[2] }); }).join('');
    s += frame({ on: 8, now: [], wait: 0 }, GX, 216) + RUN.map(function (_, r) { return RUN.map(function (_, c) { return part('<rect class="own" x="' + (gx(c) - CW / 2) + '" y="' + (gy(r) - 16 - CH / 2) + '" width="' + CW + '" height="' + CH + '" rx="9" fill="#E1EBFB" stroke="#A5BADD" stroke-width="1.500"/>' + text(gx(c), gy(r) - 7.8, r * 4 + c + 1, { a: 'middle', c: 'k' }), KP({ on: 8, now: [], wait: L(8, '@meet') + (r * 4 + c) * 60 })); }).join(''); }).join('');
    s += d.eq(X, 588, [{ v: 4, c: 0, o: { now: ['9@four'], wait: '@four' } }, '×', { v: 4, c: 0, o: { now: ['9@four#2'], wait: '@four#2' } }, '=', { v: 16, r: 1, w: 76, o: { now: ['9@sixteen'], wait: '@sixteen' } }], { on: 9 }) + d.tx(X + 294, 588, 'pairs of runs', { on: 9, now: ['9@pairs'], wait: '@pairs' }, B) + w.note(X, 638, 'An example: ten questions, nobody changed the bot', { on: 1, wait: '@example' });
    return { s: s, dy: 0 };
  };

  // step 12: count the pairs, then compare three limits
  S[12] = function () {
    var X = GX, X2 = 96, s = frame({ on: 0, now: [] }, X, 106), dx = X - GX, dy = 106 - GY, i, cell = function (r, c, t, fill, ink, o, st) { var x = gx(c) + dx, y = gy(r) + dy; return part('<rect class="hl" x="' + (x - CW / 2 - 5) + '" y="' + (y - CH / 2 - 5) + '" width="' + (CW + 10) + '" height="' + (CH + 10) + '" rx="13"/><rect class="own" x="' + (x - CW / 2) + '" y="' + (y - CH / 2) + '" width="' + CW + '" height="' + CH + '" rx="9" fill="' + fill + '" stroke="' + (st || fill) + '" stroke-width="1.500"/>' + text(x, y + 8.2, t, { a: 'middle', s: B.s + ';fill:' + ink }), KP(o)); };
    var W1 = { '01': [2, '@two'], '02': [2, '@two'], '13': [3, '@two'], '23': [3, '@two'], '03': [5, '@two'] };
    RUN.forEach(function (a, r) { RUN.forEach(function (b, c) { var g = a - b, q = W1['' + r + c], id = '' + r + c;
      if (q) { var o = { on: q[0], now: g === 1 ? [q[0] + (q[0] === 2 ? '@pairs' : '@pairs'), '4@four', '6@five'] : ['5@one', '6@five'], wait: q[0] === 5 ? '@eight' : L(q[0], q[0] === 3 ? '@meet' : '@meets') + (id === '02' || id === '23' ? 300 : 0) }; s += cell(r, c, '?', '#EAF1FD', '#33415F', { on: 0, off: q[0] + (q[0] === 5 ? '@eight' : q[0] === 3 ? '@meet' : '@meets'), now: ['1@many'] }, '#4680DB') + cell(r, c, g + ' less', g === 1 ? C.blue : C.clay, '#fff', o); }
      else s += cell(r, c, '?', '#EAF1FD', '#33415F', { on: 0, off: '5@pair', now: ['1@many'] }, '#4680DB') + cell(r, c, g ? 'more' : 'same', '#EEF0F4', '#5E6B85', { on: 5, now: [], wait: '@pair' }); }); });
    // the counts
    s += d.tx(X, 518, 'One less', { on: 2, now: [], wait: 0 }, B) + d.eq(X + 116, 518, [{ v: 2, c: C.blue, o: { now: ['2@two'], wait: '@two' } }], { on: 2 }) + d.sg(X + 200, 518, '+', { on: 3, wait: '@two#2' }) + d.at(X + 254, 518, 2, C.blue, { on: 3, now: ['3@two#2'], wait: '@two#2' }, 60, 44) + d.sg(X + 308, 518, '=', { on: 4, wait: '@four' }) + d.res(X + 364, 518, 4, { on: 4, now: ['4@four'], wait: '@four' }, 60) + d.tx(X + 408, 518, 'of 16', { on: 4, now: [], wait: '@sixteen' }, B);
    s += d.tx(X, 572, 'Two less', { on: 5, now: [], wait: 0 }, B) + d.at(X + 146, 572, 1, C.clay, { on: 5, now: ['5@one'], wait: '@one' }, 60, 44) + d.tx(X + 192, 572, 'of 16', { on: 5, now: [], wait: '@sixteen' }, B) + tag(X, 624, 'Nobody changed the bot', { on: 4, now: ['4@nobody'], wait: '@nobody' });
    // three limits
    var TB = n.table({ x: X2, y: 106, w: 544, head: 92, rh: 78, rows: ['Limit 0', 'Limit 1', 'Limit 3'], cols: [{ t: '', x: 24, a: 'start' }, { t: '', x: 150, w: 150 }, { t: '', x: 350, w: 160 }] }), M1 = X2 + 225, M2 = X2 + 430, on = [6, 8, 7], wd = ['@five', '@luck', '@three'];
    s += TB.sheet({ on: 0 }) + TB.names({ on: 0 }, [['6@zero'], ['8@one'], ['7@three']]) + part(text(M1, 138, 'Blocks the', MB) + text(M1, 168, 'same bot', MB), KP({ on: 0, now: [] })) + part(text(M2, 138, 'Sees that Sam', MB) + text(M2, 168, 'lost 2 answers', MB), KP({ on: 0, now: [] }));
    [['5 of 16', C.clay, '@five'], ['1 of 16', C.green, '@often'], ['0 of 16', C.green, '@three']].forEach(function (q, r) { s += d.ask(M1, TB.Y(r), { on: 0, off: on[r] + q[2], now: [] }, 130, 46) + d.at(M1, TB.Y(r), q[0], q[1], { on: on[r], now: [on[r] + q[2]], wait: q[2] }, 130, 46); });
    [['yes', C.green, '@pairs', 6], ['yes', C.green, '@two', 8], ['no', C.clay, '@not', 7]].forEach(function (q, r) { s += d.ask(M2, TB.Y(r), { on: 0, off: q[3] + q[2], now: [] }, 110, 46) + d.at(M2, TB.Y(r), q[0], q[1], { on: q[3], now: [q[3] + q[2]], wait: q[2] }, 110, 46); });
    s += tag(X2, 480, 'All five are only luck', { on: 6, off: 8, now: ['6@luck'], wait: '@luck' }) + tag(X2, 480, 'One is a good limit here', { on: 8, now: ['8@good'], wait: '@good' });
    s += k.duoI('agent', X2, 524, 544, 'The real bot has less luck in it', 'On main, three runs: 8, 8 and 8 of 10', { on: 9, now: ['9@less', '9@eight'], wait: '@real' }, 0, { on: 9, now: [], wait: '@eight' });
    return { s: s, dy: 0 };
  };

  // step 13: ten questions or one hundred
  S[13] = function () {
    var s = '', i, LX = 96, RX = 560, lx = function (i) { return LX + 52 + (i % 5) * 72; }, ly = function (i) { return 206 + Math.floor(i / 5) * 72; }, rx = function (i) { return RX + 34 + (i % 20) * 29; }, ry = function (i) { return 192 + Math.floor(i / 20) * 31; }, BR = [27, 54, 88];
    s += d.sheet(LX, 108, 392, 284, { on: 0 }) + d.tx(LX + 24, 142, '10 questions', { on: 0, now: ['1@ten', '2@ten'] }, B) + d.sheet(RX, 108, 624, 284, { on: 0 }) + d.tx(RX + 24, 142, '100 questions', { on: 0, now: ['4@hundred'] }, B);
    for (i = 0; i < 10; i++) s += part(k.cell(lx(i), ly(i), 'ok', 58), KP({ on: 0, now: [] })); s += d.ring(lx(0), ly(0), { on: 1, off: 2, wait: '@each' }, 70, 70) + d.tx(LX + 24, 352, 'One question = 10%', { on: 1, now: ['1@percent'], wait: '@percent' }, B);
    for (i = 0; i < 100; i++) { var b = BR.indexOf(i); s += part(k.cell(rx(i), ry(i), 'ok', 24), KP({ on: 0, off: b < 0 ? 99 : '4@loses', now: [] })) + (b < 0 ? '' : part('<rect class="own" x="' + (rx(i) - 12) + '" y="' + (ry(i) - 12) + '" width="24" height="24" rx="6" fill="' + C.clay + '"/>', KP({ on: 4, now: [], wait: L(4, '@loses') + b * 150 })) + d.ring(rx(i), ry(i), { on: 4, wait: L(4, '@loses') + b * 150 }, 34, 34, C.clay)); }
    s += d.tx(RX + 24, 362, '3 are lost: you see it', { on: 4, now: ['4@see'], wait: '@three' }, B);
    // what a change of 3% does to ten questions
    s += d.tx(96, 440, 'A change breaks', { on: 2, now: [], wait: '@change' }, B) + d.at(368, 440, '3 of 100', C.clay, { on: 2, now: ['2@three', '3@three'], wait: '@three' }, 120, 46) + d.tx(96, 502, 'With 10 questions', { on: 2, now: [], wait: '@what' }, B) + d.ask(368, 502, { on: 2, off: '3@less', now: ['2@what'], wait: '@what' }, 120, 46) + d.at(368, 502, '0.3 lost', 0, { on: 3, now: ['3@less'], wait: '@less' }, 120, 46) + tag(96, 560, 'Most of the time: nothing to see', { on: 3, now: ['3@nothing'], wait: '@nothing' });
    s += d.tx(RX, 440, 'Time on each pull request', { on: 5, now: [], wait: 0 }, B) + d.tx(RX, 486, '10', { on: 5, now: [], wait: 0 }) + d.bar(RX + 60, 486, 52, 34, C.blue, '1', { on: 5, now: [], wait: 0 }) + d.tx(RX, 534, '100', { on: 5, now: [], wait: '@hundred' }) + d.bar(RX + 60, 534, 520, 34, '#8793AC', '10 times as long', { on: 5, now: ['5@ten'], wait: '@ten' });
    // the way to grow
    s += d.tx(RX, 596, 'Start with 10', { on: 6, now: ['6@ten'], wait: '@start' }, B) + part(k.cell(RX + 208, 596, 'ok', 44) + text(RX + 238, 604.2, '+ 1 for each real fault', B), KP({ on: 6, now: ['6@add'], wait: '@add' }));
    s += w.note(96, 636, 'An example with small numbers', { on: 2, wait: '@three' });
    return { s: s, dy: 2 };
  };
})();
