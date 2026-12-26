/* Steps 1 to 7: the short request and its ten tries, the note for the neighbor (one time), the four parts of a prompt, ten tries with it */
(function () {
  var S = KIT.S, k = KIT, t = k.pp, w4 = k.work, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = k.keep, C = k.tokd, IO = 'ease-in-out';
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var X2 = 96, Y2 = 116;

  // step 2: the issue, the request, the change in the wrong file, and the two bugs
  S[2] = function () {
    var s = '', X = 96, W = 482, R = 606, RW = 578, I = X + 14, IW = W - 28;
    s += w4.who('Helen', 896, 322, 2.3, { on: 0, off: '5@changes', now: ['1@helen', '4@helen'] });
    s += w4.issue(X, 106, W, 236, 'Wrong last day to pay', 61, { on: 0, now: ['3@github', '3@issues'] }, { repo: 'bill-app / web' }) + w4.comment(X + 16, 238, W - 32, 'customer', [['Right day', 'March 17', { on: 2, now: ['2@right'], wait: '@march' }, '#4C7A57']], { on: 0, now: ['2@customer'] });
    s += w4.claude(X, 362, W, 252, { on: 4, now: ['4@opens'], wait: '@opens' }, { cwd: '~/bill-app' }) + w4.you(I, 502, IW, 'fix the date bug', { on: 4, now: ['4@types'], wait: '@types' });
    s += w4.says(I, 546, IW, 'The bug was in the bank_day', { on: 5, now: ['5@says'], wait: '@says' }) + w4.says(I, 580, IW, 'function ...', { on: 5, wait: '@says' }).replace(/<circle[^>]*>/, '');
    s += w4.ide(R, 106, RW, 246, 'bank.py', { on: 5, now: ['5@file'], wait: '@changes' }) + w4.src(R + 12, 184, RW - 24, 0, C.k('def') + ' ' + C.f('bank_day') + '(paid):', { on: 5, wait: '@changes' });
    s += w4.src(R + 12, 226, RW - 24, ' ', '  ' + C.k('while') + ' day.weekday() &gt; ' + C.n('4') + ':', { on: 5, wait: '@file' }, 'del') + w4.src(R + 12, 268, RW - 24, ' ', '  ' + C.k('while') + ' day.weekday() &gt; ' + C.n('5') + ':', { on: 5, now: ['6@moves'], wait: L(5, '@file') + 300 }, 'add') + w4.src(R + 12, 310, RW - 24, ' ', '    day += timedelta(days=' + C.n('1') + ')', { on: 5, wait: '@changes' });
    s += w4.win(R, 392, RW, 200, 'The bill app', 'web', { on: 0, now: ['1@app', '2@app'] }) + w4.row(R, 490, RW, 'Last day to pay', 'March 18', { on: 0, now: ['2@eighteen'] }, w4.BAD) + w4.row(R, 548, RW, 'The money moves on a', 'Saturday', { on: 6, now: ['6@saturday'], wait: '@moves' }, w4.BAD);
    s += t.note(X, 640, 'Real reply of a small model, shorter', { on: 5, wait: '@says' });
    return { s: s };
  };

  // step 3: ten tries of the one line
  S[3] = function () {
    var s = '', X = X2, Y = Y2, i, R = 836, W = 348, q = function (a, w, y) { return part(k.slot(R, y, W, a), KP({ on: 7, off: '8@fills', wait: w })) + part('<rect x="' + R + '" y="' + (y - 21) + '" width="' + W + '" height="42" rx="8" fill="#F4E2DD" stroke="' + BAD + '" stroke-width="1.8"/>' + text(R + W / 2, y + 8.2, a, { a: 'middle' }), KP({ on: 8, wait: '@fills' })); };
    // the way of the request
    s += w4.claude(96, 164, 330, 176, { on: 0, off: 2, now: ['1@line'] }, { cwd: '~/bill-app' }) + w4.you(108, 302, 306, 'fix the date bug', { on: 0, off: 2 });
    for (i = 0; i < 5; i++) s += part('<rect class="hl" x="' + (114 + (i % 3) * 104) + '" y="' + (356 + (i > 2 ? 84 : 0)) + '" width="0" height="0"/>' + k.page(150 + i * 60, 400, .9), KP({ on: 1, off: 2, wait: L(1, '@files') + i * 90 }));
    s += part(text(270, 466, 'Five files of the app', { a: 'middle' }), KP({ on: 1, off: 2, wait: '@files' }));
    s += w4.ar('M432,256 C480,256 480,320 524,320', [536, 320], { on: 1, off: 2, wait: L(1, '@model') }) + w4.ar('M444,400 C490,400 490,350 524,350', [536, 350], { on: 1, off: 2, wait: '@files' }) + k.brain(640, 330, 1.1, 'n2', { on: 1, off: 2, now: ['1@model'], wait: '@model' }, 'Model') + w4.ar('M752,330 H846', [858, 330], { on: 1, off: 2, wait: '@writes' }, GREEN) + w4.ide(876, 260, 290, 140, 'bank.py', { on: 1, off: 2, now: ['1@change'], wait: '@writes' }) + w4.src(888, 340, 266, ' ', 'day &gt; 4', { on: 1, off: 2, wait: '@change' }, 'del') + w4.src(888, 376, 266, ' ', 'day &gt; 5', { on: 1, off: 2, wait: '@change' }, 'add');
    // the table of the tries
    var M = [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [4, 3], [5, 4], [7, 3], [8, 3], [9, 3]], bad = { '1,2': 1, '5,4': 1, '8,3': 1 };
    s += k.tries(X, Y, { on: 2, wait: 0 });
    M.forEach(function (m) { var b = bad[m]; s += k.mark4(X, Y, m[1], m[0], 'on', { on: 2, off: b ? '5@broke' : 99, wait: L(2, '@ten') - 400 + m[0] * 110 }); if (b) s += k.mark4(X, Y, m[1], m[0], 'bad', { on: 5, wait: '@broke' }); });
    s += k.mark4(X, Y, 0, 10, 'on', { on: 2, off: '3@corrected', wait: L(2, '@ten') + 700 }) + k.mark4(X, Y, 0, 10, 'ok', { on: 3, wait: '@corrected' });
    s += k.col4(X, Y, 10, { on: 3, off: 4, wait: '@one' }) + k.col4(X, Y, 1, { on: 4, off: '4@nothing', wait: '@one' }) + k.col4(X, Y, 6, { on: 4, off: 5, wait: '@nothing' });
    [['on', 'The try changed this file', 2, '@ten'], ['ok', 'Right date', 3, '@corrected'], ['bad', 'This part broke', 5, '@broke']].forEach(function (g, i) { var gx = X + [0, 312, 500][i], y = 480; s += part({ on: '<rect x="' + gx + '" y="464" width="32" height="32" rx="7" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.8"/><circle cx="' + (gx + 16) + '" cy="480" r="5" fill="#5B77A8"/>', ok: '<rect x="' + gx + '" y="464" width="32" height="32" rx="7" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + k.tick(gx + 15, 480), bad: '<rect x="' + gx + '" y="464" width="32" height="32" rx="7" fill="#F4E2DD" stroke="' + BAD + '" stroke-width="1.8"/>' + k.xmark(gx + 16, 480) }[g[0]] + text(gx + 42, 488, g[1]), KP({ on: g[2], wait: g[3] })); });
    s += w4.ltag('1 good try of 10', X, 552, { on: 3, now: ['3@one'], wait: '@one' }) + w4.ltag('3 tries broke a part', X + 224, 552, { on: 5, now: ['5@three'], wait: '@three' }) + t.note(X, 610, t.REAL, { on: 2, wait: '@small' });
    // the prompt and its gaps
    s += w4.card(R, Y, W, ['Request', 'Fix the date bug.'], { on: 2, off: '6@prompt', wait: '@line' }) + w4.card(R, Y, W, ['Prompt', 'Fix the date bug.'], { on: 6, now: ['6@prompt', '7@prompt'], wait: '@prompt' });
    s += q('Which date is wrong?', '@which', 280) + q('What is the right date?', '@what', 346) + q('What must not change?', '@must', 412);
    s += w4.tag('Each gap becomes a guess', R + W / 2, 488, { on: 8, now: ['8@guess'], wait: '@fills' });
    return { s: s, go: { 1: function (mv) { k.pulse('n2', mv, [L(1, '@model'), L(1, '@writes')]); } } };
  };

  // step 4: the note and the watering can
  S[4] = function () {
    var s = '', X = 716, i, d = '', a = t.at(-10, -34), door = t.at(48, 58), h = t.at(56, 4), nb = t.at(-46, -34);
    s += t.flat({ on: 0 }) + t.plants({ on: 0, now: ['3@plants', '4@plants', '5@plant'] });
    s += t.table({ on: 0 }, { on: 3, now: ['3@note', '4@note'], wait: '@note' });
    s += t.who('Helen', 56, 4, { on: 0, off: 4 }, { flip: 1 }, 'he3') + part(k.draw('Trolley', h[0] + 48, h[1] + 14, 1.1, {}), KP({ on: 2, off: '3@table', wait: 0 }));
    s += part(label(0, 612, 'Helen', null, { left: 440 }), { on: 1, now: ['1@helen', '2@she', '3@she'], off: '3@plants', wait: '@helen' });
    s += t.who('NB', -46, -34, { on: 5, wait: '@neighbor' }, { flip: 1, pose: 'carry', hand: 'fist', behind: PRO.CAN }, 'nb3') + part(label(0, 612, 'Neighbor', null, { left: 180 }), { on: 5, now: ['5@neighbor', '5@he'], wait: '@neighbor' });
    // the time that she is away: three rows of seven days
    s += part(text(X, 368, 'Three weeks', t.B), KP({ on: 2, wait: '@three' }));
    for (i = 0; i < 21; i++) { var x = X + (i % 7) * 58, y = 386 + Math.floor(i / 7) * 58; s += part('<rect class="sheet" x="' + x + '" y="' + y + '" width="50" height="50" rx="8"/>', KP({ on: 2, wait: L(2, '@three') + i * 30 })); d += part('<path d="M' + (x + 25) + ',' + (y + 11) + ' c6,8 10,12.4 10,17.4 a10,10 0 0 1 -20,0 c0,-5 4,-9.4 10,-17.4 Z" fill="#8FB0C8" stroke="#46667E" stroke-width="1.2"/>', KP({ on: 5, wait: L(5, '@watered') + i * 55 })); }
    s += d + part(label(0, 592, 'Water, every day', null, { left: X }), { on: 5, now: ['5@every'], wait: '@every' });
    s += part(KEY(X + 24, 134), KP({ on: 2, off: '3@note', wait: '@key' })) + part(text(X + 70, 142, 'The neighbor has the key'), KP({ on: 2, off: '3@note', wait: '@key' }));
    s += t.paper(X, 112, 440, 132, 'Note', '#C9B08F', { on: 3, now: ['3@note', '4@note'], wait: L(3, '@note') + 450 }) + part(text(X + 28, 212, 'Please water the plants.'), KP({ on: 3, wait: '@water' }));
    s += part(label(0, 288, 'Helen: complete', null, { left: X }), { on: 4, now: ['4@complete'], wait: '@complete' }) + part(label(0, 288, 'New for him', null, { left: X + k.tw('Helen: complete') + 48 }), { on: 5, now: ['5@not'], wait: '@not' });
    return { s: s, go: {
      0: function () { k.fly('he3', false, [[0, [0, 0], 1]]); }, 1: function () { k.fly('he3', false, [[0, [0, 0], 1]]); }, 2: function () { k.fly('he3', false, [[0, [0, 0], 1]]); },
      3: function (mv) { var T = L(3, '@table'), to = t.at(44, 48); k.fly('he3', mv, [[0, [0, 0], 1], [T + 1200, [0, 0], 1, IO], [T + 2300, [to[0] - h[0], to[1] - h[1]], 0]]); },
      5: function (mv) { var T = L(5, '@neighbor'); k.fly('nb3', mv, [[0, [door[0] - nb[0], door[1] - nb[1]], 1], [T + 100, [door[0] - nb[0], door[1] - nb[1]], 1, IO], [T + 1900, [0, 0], 1]]); }
    } };
  };

  // step 5: the cactus, and what each thing stands for
  S[5] = function () {
    var s = '', X = 716;
    s += t.flat({ on: 0 }) + t.put('PotLarge', 'large', { on: 0, now: ['1@large'] }) + t.put('PotCactus', 'cactus', { on: 0, now: ['2@cactus', '3@cactus', '5@cactus'] }, { bad: 1 });
    s += t.table({ on: 0 }, { on: 0, now: ['3@note', '5@note'] });
    s += t.who('Helen', 60, 6, { on: 0, now: ['1@helen'] }, { flip: 1, mood: 'sad' }) + part(label(0, 612, 'Helen', null, { left: 440 }), { on: 1, now: ['1@helen'], wait: 0 });
    s += t.who('NB', 0, -52, { on: 3, now: ['3@neighbor', '4@neighbor'], wait: 0 }, { flip: 1 }) + part(label(0, 612, 'Neighbor', null, { left: 250 }), { on: 3, now: ['3@neighbor', '4@neighbor'], wait: 0 });
    var p = t.pos('large'), c = t.pos('cactus');
    s += t.mark(p[0] - 44, p[1] + 16, 1, { on: 1, wait: '@fine' }) + t.mark(c[0] + 48, c[1] + 4, 0, { on: 2, wait: '@brown' });
    s += t.card(X, 118, 440, ['Large plant: fine'], { on: 1, wait: '@large' }, { c: GREEN }) + t.card(X, 192, 440, ['Cactus: wet roots, brown and soft'], { on: 2, now: ['2@cactus'], wait: '@cactus' }, { c: BAD });
    s += t.card(X, 266, 440, ['Note: not a word about the cactus'], { on: 3, now: ['3@note'], wait: '@note' }, { c: '#C9B08F' });
    [['Neighbor', 'Model', 4, '@neighbor', '@model', 'model'], ['Note', 'Prompt', 5, '@note', '@prompt', 'chat'], ['Cactus', 'Gap', 5, '@cactus', '@gap', 'data']].forEach(function (q, i) {
      var y = 416 + i * 76, w = 150; s += part(label(0, y, q[0], null, { left: X }), { on: q[2], now: [q[2] + q[3]], wait: q[3] });
      s += part('<path d="M' + (X + 160) + ',' + (y - 5) + ' h34 m-34,10 h34" stroke="' + NAVY + '" stroke-width="2.6" stroke-linecap="round"/>', KP({ on: q[2], wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) }));
      s += part(i < 2 ? label(0, y, q[1], null, { left: X + 222, icon: q[5] }) : label(0, y, 'Gap in the prompt', null, { left: X + 222 }), { on: q[2], now: [q[2] + q[4]], wait: q[4] });
    });
    return { s: s };
  };

  // step 6: the note that answers the questions, with the name of each part
  S[6] = function () {
    var s = '', X = 700, W = 484, R = [['Task', 'Water the plants, so', 'that all stay alive.', 2, '@task', '@water'], ['Fact', 'Large plant: one glass', 'of water each Sunday.', 3, '@fact', '@large'], ['Rule', 'Cactus: no water, because', 'water rots its roots.', 4, '@rule', '@no'], ['Check', 'Send me one photo', 'each Sunday.', 5, '@check', '@send']];
    s += t.flat({ on: 0 }) + t.put('PotLarge', 'large', { on: 0, now: ['3@large'] }) + t.put('PotCactus', 'cactus', { on: 0, now: ['4@cactus'] });
    s += t.table({ on: 0 }, { on: 1, now: ['1@note'], wait: '@writes' });
    s += t.who('Helen', 56, 4, { on: 0, now: ['1@helen'] }, { flip: 1 }) + part(label(0, 612, 'Helen', null, { left: 440 }), { on: 0, now: ['1@helen'] });
    s += t.paper(X, 112, W, 456, 'The new note', '#C9B08F', { on: 1, now: ['1@note'], wait: '@writes' });
    R.forEach(function (r, i) { var y = 222 + i * 90; s += (i ? part('<path d="M' + (X + 26) + ',' + (y - 38) + ' h' + (W - 52) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: r[3], wait: 0 })) : '') + part(t.hl(X + 14, y - 28, 96, 40) + text(X + 28, y, r[0], t.B), KP({ on: r[3], now: [r[3] + r[4], '6@parts'], wait: r[4] })) + part(text(X + 134, y, r[1]) + text(X + 134, y + 32, r[2]), KP({ on: r[3], wait: r[5] })); });
    s += w4.tag('The same four parts in a prompt', X + W / 2, 612, { on: 6, now: ['6@prompt'], wait: '@prompt' });
    return { s: s };
  };

  // step 7: the second prompt, word for word, part by part
  S[7] = function () {
    var s = '', X = 316, W = 868, Y = 108, y = Y + 76, H = 35;
    s += w4.who('Helen', 128, 440, 1.1, { on: 0, now: ['1@helen'] }) + w4.ide(X, Y, W, 530, 'prompt.md', { on: 1, now: ['1@prompt'], wait: '@second' });
    [['Task', 2, '@task', [['Task: correct the due date in due.py.', 2, '@correct']]],
      ['Facts', 3, '@facts', [['Facts:', 3, '@facts'], ['- A customer has 14 days to pay. This is the rule of the company.', 3, '@customer'], ['- Now: due_date(date(2026, 3, 3)) returns March 18.', 4, '@wrong', 1], ['- Right: it returns March 17.', 4, '@right']]],
      ['Rules', 5, '@rules', [['Rules:', 5, '@rules'], ['- Change only due.py, because the other files are correct', 5, '@limits'], ['  and a teammate works on them.', 5, '@reason'], ['- Keep the name of the function, because the app calls it.', 5, '@works']]],
      ['Check', 6, '@check', [['Done when: this test passes.', 6, '@done'], ['assert due_date(date(2026, 3, 3)) == date(2026, 3, 17)', 6, '@test']]]].forEach(function (g) {
        s += part(label(0, y, g[0], null, { right: 262 }) + '<path class="lead" d="M262,' + y + ' H' + (X - 6) + '"/>', { on: g[1], now: [g[1] + g[2]].concat(g[0] === 'Facts' ? ['4@they'] : []), wait: g[2] });
        g[3].forEach(function (l) { s += w4.src(X + 12, y, W - 24, 0, l[0].replace(/^(Task:|Facts:|Rules:|Done when:)/, C.k('$1')), { on: l[1], now: [l[1] + l[2]], wait: l[2] }); y += H; });
        y += 14; });
    return { s: s };
  };

  // step 8: ten tries of the second prompt, and the change
  S[8] = function () {
    var s = '', X = X2, Y = Y2, j, R = 836, W = 348, bar = function (y, a, n, o) { return part(text(R, y, a) + '<rect x="' + R + '" y="' + (y + 16) + '" width="280" height="36" rx="7" fill="#EEF0F4"/><rect class="bar" x="' + R + '" y="' + (y + 16) + '" width="' + 28 * n + '" height="36" rx="7"/>' + text(R + 296, y + 43, n, t.B), KP(o)); };
    s += k.tries(X, Y, { on: 0 });
    for (j = 1; j < 11; j++) s += k.mark4(X, Y, 0, j, 'ok', { on: 2, wait: L(2, '@ten') + j * 110 });
    s += part('<rect x="' + (X + 14) + '" y="' + (Y + 114) + '" width="672" height="210" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP({ on: 3, off: 4, wait: '@four' }));
    s += part(text(R, Y + 28, 'Tries with the right date, of 10', { s: t.bold + ';font-size:22px' }), KP({ on: 1, wait: 0 })) + bar(Y + 74, 'First prompt', 1, { on: 1, wait: 300 }) + bar(Y + 164, 'Second prompt', 10, { on: 2, now: ['2@ten'], wait: '@ten' });
    s += w4.tag('No other file changed', R + 140, Y + 262, { on: 3, now: ['3@no'], wait: '@no' });
    s += w4.ide(X, 470, 700, 134, 'due.py', { on: 4, now: ['4@file'], wait: '@old' }) + w4.src(X + 12, 546, 676, ' ', C.k('return') + ' bill_date + timedelta(days=' + C.n('15') + ')', { on: 4, now: ['4@fifteen'], wait: '@old' }, 'del') + w4.src(X + 12, 582, 676, ' ', C.k('return') + ' bill_date + timedelta(days=' + C.n('14') + ')', { on: 4, now: ['4@fourteen'], wait: '@new' }, 'add');
    s += w4.card(R, 470, W, ['Only one thing is new', 'Same model, same files', 'New prompt'], { on: 5, now: ['5@prompt'], wait: '@model' }) + t.note(R, 630, 'Real run: qwen3.5:4b', { on: 2, wait: '@ten' });
    return { s: s };
  };
  function KEY(x, y) { return '<g fill="none" stroke="#5A6884" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="' + (x - 10) + '" cy="' + y + '" r="9"/><path d="M' + x + ',' + y + ' h26 v8 m-9,-8 v6"/></g>'; }
})();
