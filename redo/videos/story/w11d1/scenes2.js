/* Steps 12 to 17: the full job in four questions, which kind and when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.h7, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['May the notes leave?', 'Only with a contract', 'doc'], ['May she use the model?', 'Yes: Apache 2.0', 'term'], ['Is it good enough?', '26 of 30, close to 28', 'pytest'], ['What about a change?', 'One setting', 'code']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 14: the two questions that can stop everything
  S[14] = function () {
    var s = list([{ now: ['2@one'], q: [2, '@one'], a: [2, '@contract'] }, { now: ['3@two'], q: [3, '@two'], a: [4, '@yes'] }, {}, {}]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); };
    s += w.paper(PX, 106, PW, 132, 'Rule of the company', BAD, { on: 2, now: ['2@rule'], wait: '@rule' }) + w.txt(PX + 24, 206, 'Names of customers: only with a contract', { on: 2, wait: '@company' }, B);
    k.dir = 'disputes';
    s += w.term(PX, 256, PW, 196, 'Terminal', { on: 3, now: ['3@terminal'], wait: '@asks-500' }) + w.typ('ty12', PX + 12, 332, PW - 24, '$ ollama show qwen3.5:4b --license', { on: 3, now: ['3@license'], wait: '@asks-500' }, L(3, '@asks', 0), 44) + l(376, 'Apache License', { on: 4, now: ['4@apache'], wait: 0 }) + l(412, 'Version 2.0, January 2004', { on: 4, now: ['4@two'], wait: 0 });
    s += w.card(PX, 470, 302, ['Closed model', 'First a contract'], { on: 5, now: ['5@closed', '5@contract'], wait: '@closed' }, BAD) + w.card(PX + 316, 470, 302, ['Open model', 'It can start today'], { on: 5, now: ['5@open', '5@today'], wait: '@open' }, GREEN);
    s += w.note(PX, 594, 'The output is shortened to its first two lines', { on: 4, wait: 0 });
    s += part(label(0, 590, 'First the questions that can stop it', null, { left: LX }), { on: 1, now: ['1@hard', '1@stop'], wait: '@hard' });
    return k.typed({ s: s, dy: 2 }, 5);
  };

  // step 15: thirty cases, two models
  S[15] = function () {
    var s = list([DONE, DONE, { now: ['1@enough'], q: [1, '@open'], a: [7, '@close'] }, {}]), sq = function (y, n, on, wt) { return Array.from({ length: 30 }, function (q, i) { return part('<rect x="' + (PX + 24 + (i % 15) * 38) + '" y="' + (y + (i > 14 ? 34 : 0)) + '" width="30" height="26" rx="6" fill="' + (i < n ? '#CDE5D5' : '#F3D9D0') + '" stroke="' + (i < n ? GREEN : BAD) + '" stroke-width="1.6"/>', KP({ on: on, wait: L(on, wt, 0) + i * 35 })); }).join(''); };
    // the thirty old cases as thirty small papers; they go to the two models in sentence 5
    s += w.paper(PX, 248, PW, 326, '30 old cases', '#8793AC', { on: 2, off: '5@both', now: ['2@cases', '3@each', '5@cases'], wait: '@thirty' }) + Array.from({ length: 30 }, function (q, i) { var x = PX + 37 + (i % 10) * 56, y = 324 + Math.floor(i / 10) * 80; return part('<rect x="' + x + '" y="' + y + '" width="44" height="62" rx="5" fill="#F4F7FC" stroke="#8DA3C4" stroke-width="1.6"/><path d="M' + (x + 9) + ',' + (y + 15) + ' h16" stroke="#4F6A9C" stroke-width="4" stroke-linecap="round"/><path d="M' + (x + 9) + ',' + (y + 28) + ' h26 M' + (x + 9) + ',' + (y + 38) + ' h22 M' + (x + 9) + ',' + (y + 48) + ' h26" stroke="#BAC6DA" stroke-width="3" stroke-linecap="round"/>', KP({ on: 2, off: '5@both', wait: L(2, '@thirty', 0) + 150 + i * 30 })); }).join('');
    s += w.paper(PX, 106, PW, 124, 'One case: a good summary has', NAVY, { on: 3, now: ['3@good'], wait: '@each' }) + [['the amount', '@amount'], ['the date', '@date'], ['the wish', '@wish']].map(function (q, i) { return part(k.tick(PX + 40 + i * 196, 192) + text(PX + 64 + i * 196, 200, q[0], B), KP({ on: 4, now: ['4' + q[1]], wait: q[1] })); }).join('');
    s += w.paper(PX, 248, PW, 154, 'Closed model', '#8793AC', { on: 5, now: ['6@closed'], wait: '@both' }) + sq(320, 28, 6, '@closed') + part(text(PX + PW - 24, 286, '28 of 30', { a: 'end', s: w.bold }), KP({ on: 6, wait: '@twenty' }));
    s += w.paper(PX, 420, PW, 154, 'Open model, on her computer', '#8793AC', { on: 5, now: ['6@open'], wait: '@both' }) + sq(492, 26, 6, '@open') + part(text(PX + PW - 24, 458, '26 of 30', { a: 'end', s: w.bold }), KP({ on: 6, wait: '@open' }));
    s += part(label(0, 606, 'The two are close', null, { left: PX }), { on: 7, now: ['7@close'], wait: '@close' }) + part(label(0, 606, 'The data stays inside', null, { left: PX + 232 }), { on: 7, now: ['7@inside'], wait: '@data' }) + w.note(LX, 578, 'Example numbers, invented names', { on: 2, wait: '@invented' });
    return { s: s, dy: 0 };
  };

  // step 16: one function, one setting, and the pull request
  S[16] = function () {
    var s = list([DONE, DONE, DONE, { now: ['1@later'], q: [1, '@what'], a: [3, '@setting'] }]), l = function (y, n, a, o, c) { return w.src(PX + 12, y, PW - 24, n, a, o, c); };
    s += w.ide(PX, 106, PW, 112, 'summary.py', { on: 2, now: ['2@function'], wait: '@file' }, 'all calls') + l(184, 8, 'text = chat(messages, system=RULES)', { on: 2, now: ['2@one'], wait: '@calls' });
    s += w.ide(PX, 236, PW, 152, '.env', { on: 3, now: ['3@setting'], wait: '@setting' }, 'one setting') + l(314, 1, 'LLM_PROVIDER=' + C.s('ollama'), { on: 3, now: ['3@model'], wait: '@setting' }) + l(352, '', C.c('# LLM_PROVIDER=claude'), { on: 3, now: ['3@change', '3@line'], wait: '@change' });
    s += w.pr(PX, 406, PW, 204, 'Dispute summaries, open model', 78, { on: 4, now: ['4@pull'], wait: '@pull' }) + w.row(PX, 492, PW, 'Data: stays inside', 'License: Apache 2.0', { on: 4, now: ['4@data', '4@license'], wait: '@data' }) + w.row(PX, 534, PW, 'Results: 26 and 28 of 30', 'Cost: our own computer', { on: 4, now: ['4@results', '4@cost'], wait: '@results' }) + w.approved(PX + 20, 580, 'Tom approved these changes', { on: 5, wait: '@yes' });
    s += part(label(0, 590, 'Live, on a company server', null, { left: LX }), { on: 5, now: ['5@live'], wait: '@live' });
    return { s: s, dy: 0 };
  };

  // step 17: four questions, each with its answer
  S[17] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['You need the best quality', 'An agent with many steps', 'A closed model', 'Claude, GPT', 2, '@best', '@closed', NAVY], ['Your texts must stay inside', 'Names, contracts, health', 'An open model', 'On your own computer', 3, '@inside', '@open', GREEN], ['A small task, millions of times', 'Labels, short summaries', 'Test an open model', 'The cost can be lower', 4, '@small', '@test', GREEN], ['You do not know yet', 'The first version', 'Start with one of them', 'Keep the change easy', 5, '@know', '@start', NAVY]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 18: two columns. Each rule has its reason under it
  S[18] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Read the license first', 'One line can stop your product', 2, '@read', '@line'], ['Test with your own cases', 'An average does not know your task', 3, '@test', '@average'], ['Keep the model behind one setting', 'Better models come often', 4, '@keep', '@better']]],
      ['Do not', '#F6E9E3', [['Choose only from a public list', 'The first place can still fail', 5, '@choose', '@first'], ['Say that an open model is free', 'The computer and the work cost', 6, '@say', '@computer'], ['Send real names to a vendor', 'First somebody must say yes', 7, '@send', '@yes']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 19: the gift box, now with a license that says yes
  S[19] = function () {
    var s = '', P = { x: 630, y: 302, rx: -15, ry: -24, s: .8 }, F = d.gift('g17', P);
    s = '';
    s += w.card(85, 122, 330, ['Closed: with the vendor', 'Pay for each call'], { on: 2, now: ['2@closed', '2@pay'], wait: '@closed' }, NAVY) + w.card(85, 236, 330, ['Open weights: your file', 'The work is yours'], { on: 3, now: ['3@open', '3@work'], wait: '@open' }, GREEN);
    s += w.card(884, 122, 300, ['Rules first', 'License, data, cost'], { on: 4, now: ['4@license', '4@future'], wait: '@license' }, NAVY) + w.card(884, 236, 300, ['Then your test', 'It decides'], { on: 4, now: ['4@test'], wait: '@test' }, GREEN);
    s += w.who('Kate', 150, 556, 1.25, { on: 0, now: [] }) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Take a model', 'on your computer', 5, '@take'], ['2', 'Read its license', 'in the terminal', 5, '@read'], ['3', 'Write one line', 'may you sell with it?', 6, '@write']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="272" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(F.html, { on: 0 }, 'q17c', d.CAM);
    return { s: s, dy: 2, go: d.go(6, function (n) { F.rest({ P: P, lid: n < 1, up: n >= 1, app: n >= 4 ? 1 : 0 }); }, {
      1: function () { v.move('g17', true, [[0, Object.assign({}, P, { ry: -56, z: -180 }), v.OUT], [1000, P]]); var a = 1200; v.move('g17l', true, [[0, F.LID()], [a, F.LID(), v.IO], [a + 160, F.LID({ y: -18 }), 'ease-out'], [a + 700, F.LID({ y: -150, x: 60, rz: 18 }), 'ease-in'], [a + 860, F.LID({ y: -190, x: 80, rz: 24, s: .001 })]]); v.move('g17m', true, [[0, F.MOD(0, { s: .001 })], [a + 200, F.MOD(0, { s: .001 })], [a + 201, F.MOD(0), v.OUT], [a + 1000, F.MOD(1)]]); },
      4: function () { v.move('g17a', true, v.drop(F.APP(1), L(4, '@decides', 0), 460, 120)); }
    }) };
  };
})();
