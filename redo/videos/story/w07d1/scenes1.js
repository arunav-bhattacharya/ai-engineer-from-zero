/* Steps 1 to 9: three questions, the vibe check, the trials, the two numbers, the test set, the payment, the list, the pairs. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, OL = k.CAST.Olivia;
  var R = t.HOME = { x: 336, y: 392, f: 1.62 }, G = { s: 'font-weight:650;fill:#4C7A57' }, BAD = { s: 'font-weight:650;fill:#8E4636' };
  var PPL = [{ top: '#93AB90', topD: '#748D72', hair: '#8A5A36', cut: 'pony' }, { top: '#D9C7AC', topD: '#B9A582', hair: '#2B2E3B', cut: 'crop', skin: '#8A5F47', skinD: '#744D38' }, { top: '#B98D8A', topD: '#99706D', hair: '#4A3A33', cut: 'bob' }, { top: '#8DA3C4', topD: '#6E86AB', hair: '#8C9099', cut: 'short', wears: 'shirt' }, { top: '#A99BBF', topD: '#84749B', hair: '#C2A27E', cut: 'long' }];
  // Olivia at her desk at home
  t.olivia = function (now, kind) { var d = [R.x - 6, R.y + 6]; return t.pic('Study', R.x, R.y, R.f, { on: 0 }) + part(k.halo(d[0], d[1], 100, 48) + draw('WorkDesk', d[0], d[1], 1.7, { kind: kind || 'laptop', who: OL, full: 1 }), KP({ on: 0, now: now })) + t.tag('Olivia', R.x, 612, { on: 0, now: now }); };

  // step 1
  S[1] = function () {
    var s = '', X = 262, W = 430, q = ['When does AutoPay run?', 'How much is the late fee?', 'When is my bill due?'];
    s += t.who(OL, 150, 440, 1.4, { on: 0, now: ['1@olivia', '2@she'] }, { pose: 'phone' }, 'Olivia') + t.win(X, 112, W, 340, 'Help bot of Acme BillPay', 'chat', { on: 0, now: ['1@bot', '3@live'] });
    s += t.block(X + 24, 180, W - 48, 50, 'New prompt', '#DCE5F4', '#8DA3C4', { on: 1, now: ['1@prompt'], wait: '@changes' }) + q.map(function (z, i) { return t.row(X, 284 + i * 56, W, z, '', { on: 2, wait: L(2, '@three') + i * 250, now: ['2@questions'] }) + t.ok(X + W - 40, 276 + i * 56, { on: 2, wait: L(2, '@fine') + i * 150 }); }).join('');
    s += t.tag('Live', X + W / 2, 490, { on: 3, now: ['3@live'], wait: '@live' }) + t.note(X + 4, 540, 'Example questions', { on: 2, wait: '@three' });
    s += PPL.slice(0, 4).map(function (p, i) { var x = 776 + i * 118; return part(k.halo(x, 400, 36, 17) + draw('Figure', x, 400, 1.2, Object.assign({ pose: 'phone', flip: 1 }, p)), KP({ on: 4, wait: L(4, '@customers') + i * 120, now: ['4@customers'] })) + part(k.bubble(x, 236, '?', x), { on: 4, wait: L(4, '@ask') + i * 180, now: ['4@questions'] }); }).join('');
    s += t.tag('Hundreds of other questions', 953, 162, { on: 4, now: ['4@hundreds'], wait: '@hundreds' }) + t.tag('No number tells her what broke', 953, 460, { on: 5, now: ['5@number'], wait: '@number' }) + t.tag('What takes the place of the three questions?', 900, 560, { on: 6, now: ['6@what', 7], wait: '@what' });
    return { s: s };
  };

  // step 2
  S[2] = function () {
    var s = '', X = 116, Y = 168, g = 42, pick = [23, 47, 65];
    s += t.txt(98, 134, 'One hundred questions of customers', { on: 0 }, B) + t.cells(X, Y, 100, 'off', { on: 0, step: 0 }, 34, g, 10) + pick.map(function (i, j) { var x = X + (i % 10) * g, y = Y + Math.floor(i / 10) * g; return part(k.cell(x, y, 'ok', 34), KP({ on: 1, wait: L(1, '@three') + j * 200 })); }).join('');
    s += t.note(98, 600, 'Example numbers', { on: 0 }) + t.tag('No others', 420, 594, { on: 1, now: ['1@others'], wait: '@others' });
    s += t.paper(600, 112, 584, 132, 'Vibe check', '#84749B', { on: 2, now: ['2@vibe'], wait: '@vibe' }) + t.txt(626, 212, 'Try a few questions. If they feel right, ship.', { on: 3, wait: '@few' });
    s += t.txt(604, 296, 'What it hides', { on: 4, wait: '@hides' }, B) + t.card(600, 316, 280, ['Only her own ideas', 'those in her mind'], { on: 5, now: ['5@mind'], wait: '@only' }, RED) + t.card(904, 316, 280, ['No old questions', 'a break stays hidden'], { on: 6, now: ['6@old'], wait: '@not' }, RED);
    s += t.block(600, 480, 220, 64, 'It writes well', '#DCE5F4', '#8DA3C4', { on: 7, now: ['7@writes', '8@fluent'], wait: '@writes' }) + t.block(964, 480, 220, 64, 'It is right', '#E6EFE6', GREEN, { on: 8, now: ['8@right'], wait: '@right' }) + part('<path d="M872,502 h40 M872,522 h40 M906,488 l-28,48" stroke="' + k.BAD + '" stroke-width="3.6" stroke-linecap="round" fill="none"/>', KP({ on: 8, wait: '@feels' }));
    return { s: s };
  };

  // step 3
  S[3] = function () {
    var s = '', y = function (i) { return 180 + i * 96; }, a = ['30 dollars', '30 dollars', '20 dollars', '30 dollars'], ok = [1, 1, 0, 1];
    s += part(k.msg(96, 292, ['How much is', 'the late fee?'], { fill: '#DCE5F4' }).s, KP({ on: 0 })) + t.note(100, 400, 'Example answers', { on: 1, wait: '@four' });
    s += a.map(function (z, i) { var w = L(1, '@four') + i * 250, v = i === 2 ? L(3, '@wrong') : L(3, '@three') + i * 150; return t.ar('M296,328 H330 V' + y(i) + ' H372', [384, y(i)], { on: 1, wait: w }) + t.block(396, y(i) - 30, 150, 60, 'Run ' + (i + 1), '#fff', '#AEB8CB', { on: 1, off: '2@trial', wait: w }) + t.block(396, y(i) - 30, 150, 60, 'Trial ' + (i + 1), '#fff', '#AEB8CB', { on: 2, wait: '@trial', now: ['2@trial'] }) + t.txt(576, y(i) + 8, z, { on: 3, wait: v }, ok[i] ? G : BAD) + (ok[i] ? t.ok(724, y(i), { on: 3, wait: v }) : t.no(724, y(i), { on: 3, wait: v })); }).join('');
    s += t.card(800, 150, 384, ['The same question', 'right now, and wrong later'], { on: 4, now: ['4@question'], wait: '@same' }) + t.txt(800, 300, 'Right: 75 %', { on: 5, wait: '@seventy' }, { s: 'font-weight:650' });
    s += [0, 1, 2, 3].map(function (i) { return part(k.cell(832 + i * 84, 360, i < 3 ? 'ok' : 'bad', 68), KP({ on: 5, wait: L(5, '@seventy') + i * 130 })); }).join('');
    s += t.who(PPL[0], 846, 560, 1.15, { on: 6, now: ['6@customer'], wait: '@customer' }, { pose: 'phone' }, 'A customer') + [0, 1, 2].map(function (i) { return part(k.bubble(960 + i * 84, 476, '?', 960 + i * 84), { on: 6, now: ['6@three'], wait: L(6, '@asks') + i * 220 }); }).join('');
    return { s: s };
  };

  // step 4
  S[4] = function () {
    var s = '', X = 330, W = 850, y = [330, 392, 454, 516], v = [1, .75, .5625, .4219], n = ['100 customers', 'First answer right', 'First two right', 'All three right'], c = ['#C3CAD8', '#93AB90', '#93AB90', GREEN], tx = ['100', '75', '56', '42'];
    s += [0, 1, 2].map(function (i) { return part(k.cell(500 + i * 130, 190, 'off', 92) + text(500 + i * 130, 200, '?', { a: 'middle', s: 'font-size:34px;font-weight:650' }), KP({ on: 0, off: '3@about' })) + part(k.cell(500 + i * 130, 190, 'ok', 92), KP({ on: 3, wait: L(3, '@about') + i * 150 })); }).join('') + t.txt(180, 198, 'All three right?', { on: 0 }, B);
    s += t.tag('About 42 %', 940, 190, { on: 3, now: ['3@forty'], wait: '@forty' });
    s += v.map(function (q, i) { var w = i ? L(4, '@multiply') + (i - 1) * 500 : 0; return part(text(X - 18, y[i] + 8, n[i], { a: 'end' }) + '<rect x="' + X + '" y="' + (y[i] - 21) + '" width="' + W * q + '" height="42" rx="7" fill="' + c[i] + '"/>' + text(X + 16, y[i] + 8, tx[i], { s: 'font-weight:650;fill:' + (i === 3 ? '#fff' : '#1F2A44') }), KP(i ? { on: 4, wait: w } : { on: 0 })) + (i ? t.txt(X + W * q + 16, y[i] + 8, '\u00d7 0.75', { on: 4, wait: w }, { c: 'k' }) : ''); }).join('');
    s += t.ltag('pass^k : all k trials are right', X, 590, { on: 5, now: ['5@pass'], wait: '@pass' }) + t.tag('k = 3 trials', 860, 590, { on: 5, now: ['5@trials'], wait: '@number#2' });
    return { s: s };
  };

  // step 5
  S[5] = function () {
    var s = '', W = 520, col = function (x, title, c, cs, val, note, on, w, now, w2) {
      return t.paper(x, 112, W, 316, title, c, { on: on, wait: w, now: now }) + cs.map(function (q, i) { return part(k.cell(x + 74 + i * 92, 228, q, 74), KP({ on: on, wait: (typeof w === 'string' ? L(on, w) : 0) + i * 130 })); }).join('') + t.txt(x + 330, 236, note, { on: on, wait: w }) + part('<rect x="' + (x + 36) + '" y="304" width="448" height="44" rx="8" fill="#EEF0F4"/><rect x="' + (x + 36) + '" y="304" width="' + 448 * val / 100 + '" height="44" rx="8" fill="' + c + '"/>' + text(x + 54, 334, val + ' %', { s: 'font-weight:650;fill:#fff' }), KP({ on: on === 0 ? 0 : 3, wait: w2 }));
    };
    s += col(96, 'pass^k', NAVY, ['ok', 'ok', 'ok'], 42, 'all three', 0, 0, ['6@pass']) + col(664, 'pass@k', '#5E9698', ['ok', 'bad', 'bad'], 98, 'one is enough', 1, '@another', ['4@pass'], '@ninety');
    s += t.txt(132, 396, 'All answers must be right', { on: 0 }) + t.txt(700, 396, 'At least one right answer', { on: 2, wait: '@least' });
    s += t.block(205, 500, 300, 66, 'An answer about money', '#F4E2DD', RED, { on: 6, now: ['6@money'], wait: '@money' }) + t.ar('M355,490 V446', [355, 436], { on: 6, wait: '@every' }, NAVY, { a: -90 }) + t.tag('Which risk?', 640, 533, { on: 5, now: ['5@risk'], wait: '@risk' }) + t.tag('Right every time', 355, 604, { on: 6, now: ['6@every'], wait: '@every' });
    return { s: s };
  };

  // step 6
  S[6] = function () {
    var s = '', q = ['When does AutoPay run?', 'How much is the late fee?', 'When is my bill due?', 'How do I stop AutoPay?', 'Can I pay by card?'], ok = [1, 1, 0, 1, 1], y = function (i) { return 210 + i * 54; };
    s += t.paper(96, 118, 410, 350, 'Test set', '#5E9698', { on: 0, now: ['1@more', '2@set'] }) + q.map(function (z, i) { return t.txt(122, y(i) + 8, z, i < 3 ? { on: 0 } : { on: 1, wait: L(1, '@more') + (i - 3) * 250 }); }).join('');
    s += t.net(660, 262, .95, 'm6', { on: 2, now: ['2@run'], wait: '@run' }, 'Help bot') + t.ar('M520,262 H552', [564, 262], { on: 2, wait: '@run' }) + t.ar('M754,262 H790', [802, 262], { on: 4, wait: '@scores' }, GREEN);
    s += t.paper(814, 118, 370, 350, 'Scores', GREEN, { on: 4, now: ['4@scores'], wait: '@it' }) + ok.map(function (z, i) { return t.txt(840, y(i) + 8, 'Question ' + (i + 1), { on: 4, wait: L(4, '@scores') + i * 180 }) + (z ? t.ok : t.no)(1130, y(i), { on: 4, wait: L(4, '@scores') + i * 180 }); }).join('');
    s += t.tag('Pass rate: 4 of 5', 999, 514, { on: 4, now: ['4@rate'], wait: '@rate' }) + t.tag('An eval: a test that you can repeat', 500, 612, { on: 3, now: ['3@eval'], wait: '@eval' });
    s += t.ar('M660,496 V540 H301 V496', [301, 484], { on: 2, wait: '@again' }, NAVY, { a: -90, dash: 1 }) + part('<rect x="396" y="522" width="170" height="36" fill="#FBFAF7"/>' + text(481, 548, 'after a change', { a: 'middle' }), KP({ on: 2, wait: '@change' })) + t.note(1184, 616, 'Example questions', { on: 4, wait: '@scores' }, 'end');
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m6', mv, [L(2, '@run')]); } } };
  };

  // step 7
  S[7] = function () {
    var s = t.olivia(['1@olivia', '3@olivia'], 'laptop'), X = 700;
    s += t.win(X, 116, 230, 190, 'Payment app', 'code', { on: 2, now: ['2@app', '4@app'], wait: '@app' }) + t.block(X + 24, 186, 182, 50, '10 dollars', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@ten'], wait: '@ten' }) + t.pic('BankHouse', 1076, 262, 1, { on: 3, now: ['3@arrives'], wait: '@money' }, {}, [60, 28]) + t.tag('Bank of the choir', 1076, 334, { on: 3, wait: '@money' }) + t.ar('M942,212 H976', [988, 212], { on: 3, wait: '@money' }, GREEN);
    s += t.tag('It works', X + 115, 334, { on: 4, now: ['4@fine'], wait: '@fine' }) + t.ok(X + 192, 272, { on: 3, wait: '@arrives' });
    s += PPL.map(function (p, i) { return part(k.halo(716 + i * 60, 500, 28, 13) + draw('Figure', 716 + i * 60, 500, 1, p), KP({ on: 5, wait: L(5, '@forty') + i * 110, now: ['5@singers'] })); }).join('') + t.tag('40 singers', 836, 542, { on: 5, now: ['5@forty'], wait: '@forty' });
    s += [0, 1, 2].map(function (i) { return t.pic('BankHouse', 1064 + (i === 1 ? 88 : i === 2 ? 20 : 0), [454, 500, 546][i], .55, { on: 5, now: ['5@banks'], wait: L(5, '@many') + i * 160 }, {}, [60, 28]); }).join('') + t.tag('Many banks', 1100, 610, { on: 5, now: ['5@banks'], wait: '@banks' }) + t.note(690, 616, 'Example numbers', { on: 5, wait: '@forty' });
    return { s: s };
  };

  // step 8
  S[8] = function () {
    var s = t.olivia(['1@olivia', '2@she'], 'exam'), X = 690, W = 494, y = function (i) { return 214 + i * 46; }, rows = [['Singer 1', 1], ['Singer 2', 1], ['...', 2], ['Singer 17', 0], ['...', 2], ['Singer 31', 0], ['Singer 40', 1]];
    s += t.paper(X, 116, W, 402, 'List of the month', '#5E9698', { on: 0, now: ['1@list', '5@list'] }) + t.txt(X + W - 26, 159, 'Account', { on: 2, wait: '@account' }, { a: 'end', c: 'k' });
    s += rows.map(function (q, i) { var o = { on: 1, wait: L(1, '@forty') + i * 100, now: q[1] ? [] : ['3@missing', '4@singers'] }, z = { on: 2, wait: L(2, '@compares') + i * 200 }; return t.row(X, y(i) + 8, W, q[0], '', o) + (q[1] === 2 ? '' : t.txt(X + 180, y(i) + 8, '20 dollars', { on: 1, wait: L(1, '@forty') + i * 100 }) + (q[1] ? t.ok(X + W - 60, y(i), z) : t.no(X + W - 60, y(i), { on: 3, wait: '@missing' }))); }).join('');
    s += t.tag('38 are there', 790, 560, { on: 3, now: ['3@thirty'], wait: '@thirty' }) + t.tag('2 are missing', 970, 560, { on: 3, now: ['3@two'], wait: '@two' }) + t.tag('Bank in another country', 1036, 612, { on: 4, now: ['4@country'], wait: '@country' }) + t.note(690, 618, 'Example numbers', { on: 1, wait: '@forty' });
    return { s: s };
  };

  // step 9
  S[9] = function () {
    var s = t.txt(230, 136, 'The money of the choir', { on: 0 }, B) + t.txt(740, 136, 'The help bot', { on: 0 }, B), rows = [['One test payment', 'Three questions by hand', 1, '@questions', '@payment', '#F1F3F7', '#8793AC'], ['The full list', 'Test set', 2, '@set', '@list', '#DCE5F4', '#8DA3C4'], ['One line of the list', 'One question, one score', 3, '@question', '@line', '#E6EFE6', GREEN], ['The missing payments', 'Wrong answers to read', 4, '@wrong', '@missing', '#F4E2DD', RED]];
    rows.forEach(function (q, i) {
      var y = 204 + i * 114, X = 150, pic = i === 0 ? '<rect x="' + (X - 38) + '" y="' + (y - 24) + '" width="76" height="48" rx="8" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"/>' + text(X, y + 8, '$10', { a: 'middle', s: 'font-weight:650' }) : '<rect x="' + (X - 27) + '" y="' + (y - 38) + '" width="54" height="76" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + [0, 1, 2, 3, 4].map(function (j) { var yy = y - 26 + j * 13, hot = i === 2 && j === 1, bad = i === 3 && (j === 1 || j === 3); return '<path d="M' + (X - 18) + ',' + yy + ' h24" stroke="' + (hot ? NAVY : bad ? RED : '#B9C5DA') + '" stroke-width="' + (hot || bad ? 5.5 : 4) + '" stroke-linecap="round"/><circle cx="' + (X + 17) + '" cy="' + yy + '" r="3.4" fill="' + (bad ? RED : '#93AB90') + '"/>'; }).join('');
      s += part(pic, KP({ on: 0 })) + t.block(230, y - 30, 280, 60, q[0], '#fff', '#AEB8CB', { on: 0, now: [q[2] + q[4]] }) + t.ar('M530,' + y + ' H702', [716, y], { on: q[2], wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) + 150 }) + t.block(740, y - 30, 400, 60, q[1], q[5], q[6], { on: q[2], wait: q[3], now: [q[2] + q[3]] });
    });
    return { s: s };
  };
})();
