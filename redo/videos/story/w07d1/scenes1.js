/* Steps 2 to 9: the pull request, the vibe check, the test payment, the list, twenty trials, the repair, ninety percent, the test set */
(function () {
  var k = KIT, w4 = k.work, v = k.studio, C = k.tokd, bold = 'font-weight:650', S = k.S, t = k.h7, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, OL = k.CAST.Olivia;
  var R = t.HOME = { x: 336, y: 392, f: 1.62 }, G = { s: 'font-weight:650;fill:#4C7A57' }, BAD = { s: 'font-weight:650;fill:#8E4636' };
  var PPL = [{ top: '#93AB90', topD: '#748D72', hair: '#8A5A36', cut: 'pony' }, { top: '#D9C7AC', topD: '#B9A582', hair: '#2B2E3B', cut: 'crop', skin: '#8A5F47', skinD: '#744D38' }, { top: '#B98D8A', topD: '#99706D', hair: '#4A3A33', cut: 'bob' }, { top: '#8DA3C4', topD: '#6E86AB', hair: '#8C9099', cut: 'short', wears: 'shirt' }, { top: '#A99BBF', topD: '#84749B', hair: '#C2A27E', cut: 'long' }];
  // Olivia at her desk at home
  t.olivia = function (now, kind) { var d = [R.x - 6, R.y + 6]; return t.pic('Study', R.x, R.y, R.f, { on: 0 }) + part(k.halo(d[0], d[1], 100, 48) + draw('WorkDesk', d[0], d[1], 1.7, { kind: kind || 'laptop', who: OL, full: 1 }), KP({ on: 0, now: now })) + t.tag('Olivia', R.x, 612, { on: 0, now: now }); };

  // step 2: the pull request with green tests, three easy questions, then the page and the real wrong answer
  S[2] = function () {
    var s = '', X = 96, W = 520, R = 648, RW = 536;
    s += w4.pr(X, 108, W, 250, 'Make the help bot friendly', 41, { on: 2, now: ['2@pull'], wait: '@pull' }).replace(/<rect [^>]*height="32" rx="16"[^>]*>[\s\S]*?Open<\/text>/, '') + w4.src(X + 14, 202, W - 28, ' ', 'You are the help bot ...', { on: 2, now: ['2@red'], wait: '@red' }, 'del') + w4.src(X + 14, 246, W - 28, ' ', 'You are the friendly help bot ...', { on: 2, now: ['2@green'], wait: '@green' }, 'add') + part(k.hi(X + 14, 312, W - 28) + k.tick(X + 38, 312) + text(X + 62, 320, 'All tests pass', t.B), KP({ on: 3, now: ['3@tests'], wait: '@pass' })) + part(label(0, 312, 'Nobody tests the answers', null, { left: R }), { on: 3, off: 4, now: ['3@answers'], wait: '@answers' })
      + [['Open', '#1F883D', 104, { on: 2, off: '4@merges', now: [], wait: '@pull' }], ['Merged', '#8250DF', 122, { on: 4, now: [], wait: '@merges' }]].map(function (q) { var x = X + W - 12 - q[2]; return part('<rect x="' + x + '" y="120" width="' + q[2] + '" height="32" rx="16" fill="' + q[1] + '"/>' + k.real.pull(x + 20, 136, '#fff') + '<text x="' + (x + 35) + '" y="143" style="font-size:20px;fill:#fff;font-weight:600">' + q[0] + '</text>', KP(q[3])); }).join('');
    s += w4.who('Olivia', 180, 520, 1.5, { on: 0, now: ['1@olivia', '4@she'] }) + part(k.dev('bill', 640, 300, 1.7) + label(640, 412, 'It pays the bills of its customers'), { on: 1, off: 2, now: ['1@pays'], wait: '@company' });
    [['When does AutoPay run?', '2 days before your due date'], ['How much is the late fee?', '$30'], ['A fee for a debit card?', '$3 per payment']].forEach(function (q, i) { var y = 108 + i * 108; s += w4.card(R, y, RW, [q[0], q[1]], { on: 4, now: ['4@questions'], wait: L(4, '@three') + i * 200 }, GREEN) + w4.ok(R + RW - 40, y + 42, { on: 4, wait: L(4, '@right') + i * 120 }); });
    s += w4.win(R, 436, RW, 116, 'Help page: Cutoff times', 'doc', { on: 5, now: ['5@page'], wait: '@page' }) + w4.txt(R + 24, 528, 'After 8 pm: posts the next business day', { on: 5, wait: '@payment' });
    s += w4.card(288, 400, 328, ['No, not late as long as', 'it posts by 11:59 pm ...'], { on: 6, now: ['6@bot'], wait: '@bot' }, k.BAD) + part(label(0, 526, '9 pm: late', null, { left: 288 }), { on: 6, now: ['6@nine'], wait: '@nine' }) + w4.no(588, 426, { on: 6, wait: '@midnight' }) + w4.note(R, 590, 'Real answers of qwen3.5:4b, shortened', { on: 4, wait: '@three' });
    return { s: s };
  };
  // step 3: a tray with all the questions of the customers: three have a tick, the others are open
  S[3] = function () {
    var s = '', G = { x: 366, y: 340, rx: -10, ry: -10 }, th = [], html = v.glass('u3g', 520, 300, '', { d: 80, r: 24, e: 7 }), i, at = function (i) { return v.on(G, { x: -210 + (i % 6) * 84, y: -96 + Math.floor(i / 6) * 96, z: -16 }); };
    for (i = 0; i < 18; i++) { var g = i < 3; html += v.solid('u3b' + i, g ? '' : '?', 70, 78, g ? 'mint' : 'white', { d: 34, r: 11, fs: 30 }); th.push(['u3b' + i, g ? [[0, at(i)], [2, at(i), 'hop', L(2, '@few') + i * 160]] : [[0, at(i)], [4, at(i), 'hop', L(4, '@old') + (i % 5) * 90]]]); }
    s += w4.txt(108, 134, 'The questions of your customers', { on: 0 }, t.B) + v.scene(html, { on: 0 }, 'u3c', k.cam3) + part(label(0, 560, '3 tested', null, { left: 108 }), { on: 2, now: ['2@few'], wait: '@few' }) + part(label(0, 560, 'The others: nobody knows', null, { left: 236 }), { on: 3, now: ['3@only', '4@broke'], wait: '@only' });
    s += part(label(0, 126, 'Vibe check', null, { left: 730 }), { on: 1, now: ['1@vibe'], wait: '@vibe' }) + w4.card(730, 176, 454, ['Try a few questions', 'Ship if it feels right'], { on: 2, now: ['2@try'], wait: '@try' });
    s += w4.card(730, 296, 454, ['Only questions in her mind', 'Customers ask other ones'], { on: 3, now: ['3@only'], wait: '@only' }, k.BAD) + w4.card(730, 416, 454, ['No old question ran again', 'She cannot see what broke'], { on: 4, now: ['4@old'], wait: '@old' }, k.BAD) + w4.card(730, 536, 454, ['It writes so well', 'A wrong answer feels right too'], { on: 5, now: ['5@writes'], wait: '@writes' }, k.BAD);
    return { s: s, go: k.d3(5, [['u3g', [[0, G]]]].concat(th)) };
  };
  S[4] = function () {
    var s = t.olivia(['1@olivia', '3@she'], 'laptop'), X = 700;
    s += t.win(X, 116, 230, 190, 'Payment app', 'code', { on: 2, now: ['2@app', '4@app'], wait: '@app' }) + t.block(X + 24, 186, 182, 50, '10 dollars', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@ten'], wait: '@ten' }) + t.pic('BankHouse', 1076, 262, 1, { on: 3, now: ['3@arrives'], wait: '@money' }, {}, [60, 28]) + t.tag('Bank of the choir', 1076, 334, { on: 3, wait: '@money' }) + t.ar('M942,212 H976', [988, 212], { on: 3, wait: '@money' }, GREEN);
    s += t.tag('Tested: only one bank', 860, 388, { on: 4, now: ['4@many'], wait: '@many' }) + t.tag('It works', X + 115, 334, { on: 4, now: ['4@fine'], wait: '@fine' }) + t.ok(X + 192, 272, { on: 3, wait: '@arrives' });
    s += PPL.map(function (p, i) { return part(k.halo(716 + i * 60, 538, 28, 13) + draw('Figure', 716 + i * 60, 538, 1, p), KP({ on: 1, wait: L(1, '@choir') + i * 110, now: ['1@choir', '4@singers'] })); }).join('') + t.tag('Her choir', 836, 580, { on: 1, off: '4@forty', now: ['1@choir'], wait: '@choir' }) + t.tag('40 singers', 836, 580, { on: 4, now: ['4@forty'], wait: '@forty' });
    s += [0, 1, 2].map(function (i) { return t.pic('BankHouse', 1064 + (i === 1 ? 88 : i === 2 ? 20 : 0), [454, 500, 546][i], .55, { on: 4, now: ['4@banks'], wait: L(4, '@many') + i * 160 }, {}, [60, 28]); }).join('') + t.tag('Many banks', 1100, 610, { on: 4, now: ['4@banks'], wait: '@banks' }) + t.note(690, 632, 'Example numbers', { on: 4, wait: '@forty' });
    return { s: s };
  };
  // step 5: the list with two missing payments, then the list and the eval
  S[5] = function () {
    var s = t.olivia(['1@she'], 'exam'), X = 690, W = 494, y = function (i) { return 196 + i * 42; };
    s += t.paper(X, 108, W, 262, 'List of the month', '#5E9698', { on: 0, now: ['1@list', '4@list'] }) + [['Singer 1', 1], ['Singer 17', 0], ['Singer 31', 0], ['Singer 40', 1]].map(function (q, i) { return t.row(X, y(i) + 12, W, q[0], '', { on: 1, wait: L(1, '@forty') + i * 100, now: q[1] ? [] : ['2@missing'] }) + (q[1] ? t.ok(X + W - 60, y(i) + 4, { on: 1, wait: L(1, '@account') + i * 150 }) : t.no(X + W - 60, y(i) + 4, { on: 2, wait: '@missing' })); }).join('');
    s += t.txt(X + W - 26, 150, 'In the bank account', { on: 1, wait: '@bank' }, { a: 'end', s: t.bold || '' });
    s += t.tag('38 paid, 2 missing', X + 130, 402, { on: 2, now: ['2@two'], wait: '@two' });
    [['One payment', '3 questions', 3, '@payment', '@questions', '#F1F3F7', '#8793AC'], ['The list', 'The eval', 4, '@list', '@eval', '#DCE5F4', '#8DA3C4']].forEach(function (q, i) { var yy = 446 + i * 82; s += t.block(X, yy, 210, 58, q[0], '#fff', '#AEB8CB', { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + t.ar('M' + (X + 222) + ',' + (yy + 29) + ' H' + (X + 270), [X + 284, yy + 29], { on: q[2], wait: q[4] }) + t.block(X + 296, yy, 198, 58, q[1], q[5], q[6], { on: q[2], now: [q[2] + q[4]], wait: q[4] }); });
    s += t.note(X, 620, 'Example numbers', { on: 1, wait: '@forty' });
    return { s: s };
  };
  // steps 6 and 7: trays with twenty trials. bad ones turn to clay; the first good ones are mint
  function tray(id, G, good, b, a, hop, step) { var th = [], html = v.glass(id + 'g', 640, 116, '', { d: 64, r: 20, e: 7 }), i, at = function (i) { return v.on(G, { x: -279 + (i % 10) * 62, y: -25 + Math.floor(i / 10) * 50, z: -14 }); }; for (i = 0; i < 20; i++) { html += v.solid(id + 'b' + i, '', 52, 42, good.indexOf(i) >= 0 ? 'mint' : 'clay', { d: 26, r: 8 }); th.push([id + 'b' + i, [[b, at(i), 'drop', a + i * (step || 70), 520, 0, 100]].concat(hop && good.indexOf(i) >= 0 ? [[hop[0], at(i), 'hop', hop[1]]] : [])]); } return { html: html, th: [[id + 'g', [[0, G]]]].concat(th) }; }
  S[6] = function () {
    var s = '', T = { rx: -10, ry: -8 }, G1 = Object.assign({ x: 700, y: 318 }, T), G2 = Object.assign({ x: 700, y: 490 }, T), A6 = tray('u6a', G1, [11, 15], 4, L(4, '@friendly') - 200), B6 = tray('u6b', G2, [2, 5, 9, 10, 15, 19], 5, L(5, '@old') - 100, [7, L(7, '@good')], 60);
    s += w4.card(96, 108, 700, ['I paid at 9 pm on my due date. Is that late?', 'Right answer: yes, it is late'], { on: 1, now: ['1@question'], wait: '@question' });
    s += part(label(0, 156, '20 trials', null, { left: 830 }), { on: 2, now: ['2@twenty', '3@trial'], wait: '@twenty' });
    s += w4.txt(96, 312, 'Friendly prompt', { on: 4, wait: '@friendly' }, t.B) + w4.txt(96, 484, 'Old prompt', { on: 5, now: ['6@before'], wait: '@old' }, t.B) + v.scene(A6.html + B6.html, { on: 0 }, 'u6c', k.cam3);
    s += w4.txt(96, 346, '2 of 20 right', { on: 4, wait: '@two' }) + w4.txt(96, 518, '6 of 20 right', { on: 5, wait: '@six' });
    s += part(label(0, 596, 'Weak before the change too', null, { left: 96 }), { on: 6, now: ['6@weak'], wait: '@weak' }) + part(label(0, 596, 'One trial can be luck', null, { left: 462 }), { on: 7, now: ['7@one'], wait: '@one' }) + w4.note(1184, 604, 'Real runs of qwen3.5:4b', { on: 4, wait: '@two' }, 'end');
    A6.th[0][1] = [[3, G1, 'slide', L(3, '@trial') - 300, 700]]; B6.th[0][1] = [[5, G2, 'slide', L(5, '@tries') - 200, 700]];
    return { s: s, go: k.d3(7, A6.th.concat(B6.th)) };
  };
  S[7] = function () {
    var s = '', X = 96, W = 1088, G1 = { x: 700, y: 512, rx: -10, ry: -8 }, good = [], i; for (i = 0; i < 20; i++) if (i !== 3 && i !== 9) good.push(i);
    var A7 = tray('u7a', G1, good, 6, L(6, '@runs') - 100); A7.th[0][1] = [[6, G1, 'slide', 0, 600]];
    s += w4.ide(X, 108, W, 272, 'docs/cutoff-times.md', { on: 0, now: ['2@page'] }) + [['## After the cutoff', 0, 0, []], ['After 8 pm Eastern, payments post the next business day.', 0, 0, ['2@rules', '4@two']], ['## On-time rule', 0, 0, []], ['On time: it posts by 11:59 pm Eastern on the due date.', 0, 0, ['2@rules', '3@one']]].map(function (q, i) { return w4.src(X + 12, 186 + i * 38, W - 24, i + 1, i % 2 ? q[0] : C.k(q[0]), { on: q[1], now: q[3] }); }).join('') + w4.src(X + 12, 342, W - 24, 5, 'So a payment made after 8 pm Eastern on the due date is late.', { on: 5, now: ['5@adds', '5@late'], wait: '@sentence' }, 'add');
    s += part(label(0, 412, 'The model must connect two rules', null, { left: X }), { on: 2, now: ['2@connect'], wait: '@connect' }) + part(label(0, 412, 'Now one sentence says it', null, { right: 1184 }), { on: 5, now: ['5@late'], wait: '@late' });
    s += w4.txt(X, 506, 'Old prompt, new page', { on: 6, wait: '@runs' }, t.B) + v.scene(A7.html, { on: 6, wait: 0 }, 'u7c', k.cam3) + w4.txt(X, 540, '18 of 20 right', { on: 6, wait: '@eighteen' }) + w4.note(X, 628, 'Page shortened. Real runs of qwen3.5:4b', { on: 0 });
    return { s: s, go: k.d3(6, A7.th) };
  };
  // step 8: three answers in a row. The tower of one hundred customers gets lower: 90, 81, 73
  S[8] = function () {
    var s = '', T = { rx: -8, ry: -12 }, V = [90, 81, 73], P = V.map(function (q, i) { return Object.assign({ x: 340 + i * 270, y: 318 }, T); }), b4 = L(4, '@multiply');
    s += w4.txt(96, 134, 'Of 100 customers who ask three times', { on: 2, wait: '@customer' }, t.B) + part(label(0, 126, '18 of 20 = 90 %', null, { right: 1184 }), { on: 0, now: ['1@ninety'] });
    s += v.scene(P.map(function (p, i) { return v.glass('u8g' + i, 190, 216, '', { d: 80, r: 20, e: 7 }); }).join('') + V.map(function (q, i) { return v.solid('u8b' + i, q, 164, Math.round(q * 1.9), i === 2 ? 'blue' : 'mint', { d: 48, fs: 40, r: 14 }); }).join(''), { on: 2, wait: 0 }, 'u8c', k.cam3) + v.scene(Array.from({ length: 20 }, function (_, i) { return v.solid('u8t' + i, '', 64, 58, i === 7 || i === 15 ? 'clay' : 'mint', { d: 44, r: 12 }); }).join(''), { on: 1, off: 3, wait: 0 }, 'u8s', k.cam3);
    s += ['First answer right', 'First two right', 'All three right'].map(function (q, i) { return w4.txt(P[i].x, 466, q, { on: i ? 3 : 2, wait: i ? L(3, '@three') + i * 120 : '@three' }, Object.assign({ a: 'middle' }, i === 2 ? t.B : {})); }).join('') + w4.txt(475, 498, '\u00d7 90 %', { on: 4, wait: b4 }, { a: 'middle', c: 'k' }) + w4.txt(745, 498, '\u00d7 90 %', { on: 4, wait: b4 + 900 }, { a: 'middle', c: 'k' });
    s += w4.card(96, 524, 520, ['pass^k : all k trials are right', 'k = 3: about 73 %'], { on: 5, now: ['5@pass', '7@pass'], wait: '@pass' }) + w4.card(664, 524, 520, ['pass@k : at least one is right', 'k = 3: about 99.9 %'], { on: 6, now: ['6@pass'], wait: '@pass' }) + part(label(0, 250, 'Money', null, { right: 1184 }), { on: 7, now: ['7@money'], wait: '@money' }) + part(label(0, 296, 'Right each time', null, { right: 1184 }), { on: 7, now: ['7@each'], wait: '@each' });
    var fl = V.map(function (q, i) { return v.on(P[i], { x: 0, y: 100 - Math.round(q * .95), z: -16 }); });
    return { s: s, go: k.d3(7, Array.from({ length: 20 }, function (_, i) { return ['u8t' + i, [[1, { x: 294 + (i % 10) * 77, y: 270 + Math.floor(i / 10) * 74, rx: -10, ry: -8 }, 'drop', L(1, '@eighteen') + i * 60, 480], [2, 0, 'cut', L(2, '@three') - 700]]]; }).concat(P.map(function (p, i) { return ['u8g' + i, [[2, p, 'slide', L(2, '@three') + i * 200 - 300, 700]]]; })).concat(fl.map(function (p, i) { return ['u8b' + i, [[i ? 4 : 2, p, 'drop', i ? b4 + (i - 1) * 900 : L(2, '@three') + 300, 600]]]; }))) };
  };
  // step 9: one line of the test set, and its three parts
  S[9] = function () {
    var s = '', X = 96, W = 760, R = 900;
    s += w4.ide(X, 108, W, 212, 'evals/testset.jsonl', { on: 1, now: ['1@test', '2@file'], wait: '@test' }) + w4.src(X + 12, 190, W - 24, 1, '{' + C.s('"question"') + ': ' + C.s('"how much is the late fee"') + ',', { on: 2, now: ['2@line', '3@question'], wait: '@file' }) + w4.src(X + 12, 232, W - 24, ' ', ' ' + C.s('"must_include"') + ': [' + C.s('"$30"') + '],', { on: 2, now: ['2@line', '3@fact'], wait: '@file' }) + w4.src(X + 12, 274, W - 24, ' ', ' ' + C.s('"expected_sources"') + ': [' + C.s('"late-fees.md > Fee amount"') + ']}', { on: 2, now: ['2@line', '4@page'], wait: '@file' });
    s += [['The question', 190, 3, '@question'], ['The fact', 232, 3, '@fact'], ['The help page', 274, 4, '@page']].map(function (q) { return w4.ar('M' + (R - 4) + ',' + q[1] + ' H870', [860, q[1]], { on: q[2], wait: q[3] }, NAVY, { a: 180 }) + part(label(0, q[1], q[0], null, { left: R + 8 }), { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += part(label(0, 126, '21 questions', null, { left: R + 8 }), { on: 2, now: ['2@twenty'], wait: '@twenty' });
    s += w4.card(X, 364, 520, ['available credit hasnt changed', 'Real people make typing errors'], { on: 5, now: ['5@typing'], wait: '@typing' }) + w4.card(664, 364, 520, ['What is the interest rate on my card?', 'The help pages do not say it'], { on: 5, now: ['5@pages'], wait: '@things' }) + w4.ar('M924,470 V516', [924, 530], { on: 6, wait: '@right' }, GREEN, { a: 90 }) + w4.card(664, 542, 520, ['Right answer: I don\'t know'], { on: 6, now: ['6@know'], wait: '@answer' }, GREEN);
    return { s: s };
  };
})();
