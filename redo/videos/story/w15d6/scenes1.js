/* Steps 2 to 6 and 9 to 11 (7 and 8 are in scenes3.js): the pull request, the used car, the names, before and after, the cases that she kept back, the letters, one wrong sentence, two numbers. */
(function () {
  var k = KIT, S = k.S, t = k.h7, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, q = C2.s, MIA = t.MIA;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 2: the question on the pull request
  S[2] = function () {
    var s = w.pr(X, 108, 640, 192, 'New version of the helper', 75, { on: 1, now: ['1@ship'], wait: '@helper' });
    s += w.comment(X + 16, 200, 608, 'team', [['Is it better? Can we trust it?', '', { on: 2, now: ['2@better', '2@trust'], wait: '@asks' }]], { on: 2, wait: '@team' });
    s += w.who('Mia', 1010, 268, 1.8, { on: 0, now: ['1@mia', '6@mia'] });
    s += w.card(X, 356, 330, ['The payment came back'], { on: 3, now: ['3@payment'], wait: '@payment' }, RE) + w.txt(X + 6, 458, 'City Power, account closed', { on: 3, now: ['3@closed'], wait: '@power' }, { c: 'k' });
    s += w.ar('M438,386 H474', [486, 386], { on: 4, wait: '@plan' }) + w.card(498, 356, 264, ['Reason and plan'], { on: 4, now: ['4@reason', '4@plan'], wait: '@reason' }, PL) + w.ar('M774,386 H810', [822, 386], { on: 4, wait: '@letter' }) + w.card(834, 356, 350, ['A letter to the customer'], { on: 4, now: ['4@letter'], wait: '@letter' }, BL);
    s += w.ar('M1009,428 V470', [1009, 482], { on: 5, wait: '@rules' }, NAVY, { a: 90 }) + w.card(834, 494, 350, ['Rules in code'], { on: 5, now: ['5@rules'], wait: '@rules' }, TE) + w.ltag('The number: 36 of 40', 834, 594, { on: 5, now: ['5@number'], wait: '@number' });
    s += w.ltag('A fair number', X, 520, { on: 6, now: ['6@fair'], wait: '@fair' }) + w.ltag('A person who looks behind it', 290, 520, { on: 6, now: ['6@person'], wait: '@person' });
    return { s: s };
  };

  // step 3: the used car
  S[3] = function () {
    var R = { x: 400, y: 380, f: 1.32 }, a = function (u, v) { return t.at(R, u, v, 0); }, c = a(-14, 6), i = a(-34, -56), s = '', Z = 780, W = 404;
    var IN = { on: 0, off: '2@drive', now: ['1@car'] }, BACK = { on: 6, wait: 0 };
    // the workshop: at the start, and again when the inspector signs
    [[IN, { on: 1, off: '2@drive', wait: '@inspector', now: ['1@inspector'] }], [BACK, { on: 6, wait: 0, now: ['6@inspector'] }]].forEach(function (o) {
      s += t.pic('Workshop', R.x, R.y, R.f, Object.assign({}, o[0], { now: [] })) + t.pic('Car', c[0], c[1], 2, o[0], {}, [90, 44]) + part(k.halo(i[0], i[1], 40, 19) + draw('Inspector', i[0], i[1], 1.6, {}), KP(o[1])) + part(k.label(250, 572, 'Inspector', [i[0], i[1] + 8]), o[1]);
    });
    // the road: the first drive, with the cold air from the heater
    var G = { x: 398, y: 420, f: 1.42 }, c0 = t.at(G, -112, 22), c1 = t.at(G, 44, 22), dr = [c0[0] - c1[0], c0[1] - c1[1]], on = [56 * G.f, 28 * G.f], RO = { on: 2, off: 6, wait: '@drive' }, vx = 366, vy = 122, E = 'ease-in-out';
    s += part(k.under(G.x, G.y, 178, 54, G.f) + draw('StopStreet', G.x, G.y, G.f), KP(RO)) + part('<g id="car3">' + k.halo(c1[0], c1[1], 100, 48) + draw('Car', c1[0], c1[1], 1.75, {}) + '</g>', KP(Object.assign({}, RO, { now: ['2@drive', '5@drive'] })));
    s += part('<path class="card" d="M' + (vx + 10) + ',' + vy + ' h210 a10,10 0 0 1 10,10 v152 a10,10 0 0 1 -10,10 h-92 l-16,34 l-12,-34 h-90 a10,10 0 0 1 -10,-10 v-152 a10,10 0 0 1 10,-10 Z"/>' + text(vx + 115, vy + 34, 'The heater', { a: 'middle', s: 'font-weight:650' }) + '<rect x="' + (vx + 45) + '" y="' + (vy + 48) + '" width="140" height="34" rx="9" fill="#46536E"/><path d="M' + (vx + 57) + ',' + (vy + 59) + ' h116 M' + (vx + 57) + ',' + (vy + 71) + ' h116" stroke="#8792A8" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, off: 5, wait: '@heater' }));
    s += part([0, 1, 2, 3].map(function (n) { return '<path d="M' + (vx + 67 + n * 32) + ',' + (vy + 91) + ' q-7,7 0,15 t0,15" fill="none" stroke="#5B93C9" stroke-width="4.4" stroke-linecap="round"/>'; }).join(''), KP({ on: 2, off: 5, wait: '@cold' })) + t.txt(vx + 115, vy + 154, 'Only cold air', { on: 2, off: 5, wait: '@cold' }, { a: 'middle', s: 'font-weight:650;fill:#2F6FAE' });
    s += t.paper(Z, 116, W, 356, 'The list: 40 points', PL, { on: 1, now: ['1@list', '3@list', '5@list'], wait: '@list' }) + ['Brakes', 'Lights', 'Tires'].map(function (n, j) { return t.txt(Z + 26, 216 + j * 48, n, { on: 1, wait: '@list' }) + t.ok(Z + W - 44, 208 + j * 48, { on: 1, wait: L(1, '@points') + j * 200 }); }).join('') + t.txt(Z + 26, 446, '36 ticks', { on: 1, wait: '@tick' }, B);
    s += t.txt(Z + 26, 372, 'Heater?', { on: 3, wait: '@heater' }, t.BAD) + t.txt(Z + W - 26, 372, 'no line', { on: 3, wait: '@no' }, Object.assign({ a: 'end' }, t.BAD));
    s += part('<path class="wire" pathLength="1" d="M932,418 c8,-28 20,-28 15,-6 c-3,14 9,8 13,-4 c3,-8 10,-6 8,4 c-2,8 8,6 12,-2 c4,-8 10,-4 10,3 c0,6 14,2 34,-4" stroke="' + NAVY + '" stroke-width="2.8" stroke-linecap="round"/>', { cls: 'draw keep', on: 6, wait: '@signs' });
    s += w.ltag('It sees only what is on it', Z, 506, { on: 4, now: ['4@only'], wait: '@only' }) + w.txt(Z + 150, 446, 'signed, with the date', { on: 6, now: ['6@signs'], wait: '@signs' }, { c: 'k' }) + w.ltag('A note with the open points', Z, 562, { on: 6, now: ['6@note'], wait: '@note' }) + t.note(1184, 630, 'Example points', { on: 1, wait: '@list' }, 'end');
    return { s: s, go: { 2: function (mv) { var a = L(2, '@drive'); k.fly('car3', mv, [[0, dr, 1], [a, dr, 1, E], [a + 2200, [0, 0], 1]]); }, 5: function (mv) { var a = L(5, '@drive'); k.fly('car3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 1000, on, 1]]); } } };
  };

  S[4] = function () {
    var s = w.txt(X + 24, 136, 'The used car', { on: 0 }, B) + w.txt(606, 136, 'Your release', { on: 1, wait: '@release' }, B);
    [['The list', 'Your rules in code', 'the score', 2, '@list', '@rules', PL], ['The drive', 'A person reads', 'each word', 3, '@drive', '@person', TE], ['The signature', 'A pass', 'good for that day', 4, '@signature', '@pass', OL], ['The note', 'Your list of limits', 'what is open', 5, '@note', '@limits', BL]].forEach(function (r, i) {
      var y = 200 + i * 92;
      s += w.card(X, y - 30, 380, [r[0]], { on: 0, now: [r[3] + r[4]] }, r[6]) + w.ar('M490,' + y + ' H564', [576, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="584" y="' + (y - 36) + '" width="606" height="72" rx="13"/><rect class="sheet" x="590" y="' + (y - 30) + '" width="594" height="60" rx="11"/>' + text(614, y + 8, r[1], B) + text(900, y + 8, r[2], { c: 'k' }) + k.known(['source', 'person', 'certificate', 'document'][i], 1156, y, 38), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] }));
    });
    s += w.ltag('The car stays the same', X, 578, { on: 6, now: ['6@same'], wait: '@same' }) + w.ltag('A new letter in each run', 590, 578, { on: 6, now: ['6@new'], wait: '@new' });
    return { s: s };
  };

  // step 5: before and after, 40 runs in one bar of solid blocks
  S[5] = function () {
    var s = '', Y = [226, 400], I = [], BAR = function (row, i, n, from, c, key, b, wt) { var U = 20.4, W = n * U - 8, x = 330 + (from + n / 2) * U; I.push({ k: 'b' + row + i + 'x', t: String(n), w: W, h: 72, c: c, fs: 34, d: 44, r: 14, p: Object.assign(P(x, Y[row]), { ry: -2 }), b: b, at: wt, way: 'drop', up: 70, hop: key || [] }); };
    s += w.txt(X, 236, 'The old helper', { on: 1, now: ['1@old'], wait: '@old' }, B) + w.txt(X, 410, 'The new helper', { on: 1, now: ['1@new'], wait: '@new' }, B) + w.txt(330, 142, '20 cases', { on: 1, now: ['1@cases'], wait: '@twenty' }) + w.txt(470, 142, '2 runs each', { on: 2, now: ['2@two'], wait: '@two' }) + w.txt(640, 142, '= 40 runs', { on: 2, wait: '@two' }, B);
    BAR(0, 0, 8, 0, 'mint', [], 3, L(3, '@eight')); BAR(0, 1, 20, 8, 'clay', [[5, L(5, '@wrong')]], 4, L(4, '@twenty')); BAR(0, 2, 12, 28, 'sand', [], 4, L(4, '@twenty', 500));
    BAR(1, 0, 36, 0, 'mint', [], 3, L(3, '@thirty')); BAR(1, 2, 4, 36, 'sand', [], 4, L(4, '@zero'));
    s += w.txt(330, 302, 'solved', { on: 3, now: ['3@solved'], wait: '@eight' }, { c: 'k' }) + w.txt(500, 302, 'wrong letters go out', { on: 4, now: ['4@wrong', '5@harms'], wait: '@twenty' }, { s: 'fill:' + BAD }) + w.txt(908, 302, 'stopped', { on: 4, wait: L(4, '@twenty') + 500 }, { c: 'k' }) + w.txt(330, 476, 'solved', { on: 3, wait: '@thirty' }, { c: 'k' }) + w.txt(1056, 476, 'stopped', { on: 4, wait: '@zero' }, { c: 'k' }) + w.txt(500, 476, 'wrong letters: 0 by the rules', { on: 4, now: ['4@zero', '5@number'], wait: '@zero' }, B);
    s += w.card(X, 530, 700, ['Tokens for one solved case: 40,128, now 1,660'], { on: 6, now: ['6@costs'], wait: '@solved' }, BL) + w.note(X, 632, 'Real runs with qwen3.5:4b', { on: 3, wait: 0 });
    var D = k.blocks('r5', I, { on: 0 }, [2800, '55% 45%']); return { s: s + D.s, go: D.all(6) };
  };

  // step 6: twelve cases for the work, eight are kept back
  S[6] = function () {
    var s = '', I = [], i, A = function (n) { return P(140 + (n % 6) * 76, 240 + Math.floor(n / 6) * 74); }, K2 = function (n) { return P(790 + (n % 4) * 92, 240 + Math.floor(n / 4) * 74); };
    s += w.paper(X, 116, 472, 262, 'Work cases', BL, { on: 0, now: ['2@repair', '4@work'] }) + w.paper(712, 116, 472, 262, 'Kept back', PL, { on: 3, now: ['3@back', '5@cases'], wait: L(3, '@reason') }, 1);
    for (i = 0; i < 12; i++) I.push({ k: 'a' + i + 'x', t: '', w: 58, h: 50, c: 'sky', d: 34, r: 12, p: A(i), b: 0, hop: [[2, L(2, '@pass') + i * 70]] });
    for (i = 0; i < 8; i++) I.push({ k: 'k' + i + 'x', t: '', w: 58, h: 50, c: 'violet', d: 34, r: 12, p: K2(i), b: 3, at: L(3, '@eight') + i * 110, way: 'drop', up: 80 });
    s += w.ltag('You repair until they pass', X, 412, { on: 2, now: ['2@repair', '2@good'], wait: '@repair' }) + w.ltag('Not used for a repair', 712, 412, { on: 3, now: ['3@did'], wait: '@did' });
    s += w.txt(X, 476, '12 cases × 2 runs = 24 runs', { on: 4, wait: '@two' }) + w.txt(712, 476, '8 cases × 2 runs = 16 runs', { on: 5, wait: '@two' });
    s += w.txt(X, 528, '20 of 24 runs', { on: 4, now: ['4@twenty'], wait: '@solves' }, { s: 'font-size:38px;font-weight:650' }) + w.txt(712, 528, '16 of 16 runs', { on: 5, now: ['5@sixteen'], wait: '@sixteen' }, { s: 'font-size:38px;font-weight:650' });
    s += w.txt(X, 596, 'It also helps with new cases', { on: 6, now: ['6@new'], wait: '@help' }) + w.txt(712, 596, 'It looks perfect', { on: 6, off: 7, now: ['6@perfect'], wait: '@looks' });
    s += w.txt(712, 224, '36 of 40 runs', { on: 0, off: 3, now: ['1@number'] }, { s: 'font-size:38px;font-weight:650' }) + w.ltag('Too good?', 712, 280, { on: 1, off: 3, now: ['1@good'], wait: '@good' });
    s += part('<rect class="own" x="996" y="490" width="64" height="52" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(1028, 526, '?', { a: 'middle', s: 'font-size:32px;font-weight:650' }), KP({ on: 7, wait: '@why' })) + w.ltag('Mia does not promise much. Why not?', 712, 592, { on: 7, now: ['7@promise'], wait: '@promise' });
    var D = k.blocks('c6', I, { on: 0 }, [2800, '50% 40%']); return { s: s + D.s, dy: 2, go: D.all(7) };
  };

  // step 9: 32 letters, and three are wrong
  S[9] = function () {
    var s = '', I = [], BADS = [6, 19, 28], i, A = function (n) { return P(500 + (n % 8) * 92, 196 + Math.floor(n / 8) * 84); };
    s += w.who('Mia', 200, 300, 2.1, { on: 0, now: ['1@mia', '3@guess'] });
    s += w.paper(456, 116, 560, 388, 'The letter to the customer', '#8DA3C4', { on: 0, off: 2, now: ['1@reads'] }) + part(text(486, 214, 'Dear customer,') + [452, 480, 410, 0, 468, 300].map(function (q, j) { return q ? '<path d="M488,' + (252 + j * 36) + ' h' + q + '" stroke="#C3CAD8" stroke-width="8" stroke-linecap="round"/>' : ''; }).join(''), KP({ on: 0, off: 2 })) + part([452, 480, 410].map(function (q, j) { return '<path d="M488,' + (252 + j * 36) + ' h' + q + '" stroke="#3767B8" stroke-width="8" stroke-linecap="round"/>'; }).join(''), KP({ on: 1, off: 2, wait: '@reads' }));
    for (i = 0; i < 32; i++) { var z = BADS.indexOf(i); I.push(Object.assign({ k: 'l' + i + 'x', t: '', w: 70, h: 52, c: 'mint', d: 28, r: 10, p: A(i), b: 2, at: L(2, '@thirty') + i * 45, way: 'drop', up: 60 }, z >= 0 ? { off: [4, L(4, '@three') + z * 300, A(i).x, A(i).y] } : {})); if (z >= 0) I.push({ k: 'w' + i + 'x', t: '', w: 70, h: 52, c: 'clay', d: 28, r: 10, p: A(i), b: 4, at: L(4, '@three') + z * 300 + 120, way: 'drop', up: 40, hop: [[5, L(5, '@heater') + z * 140]] }); }
    s += w.txt(456, 128, 'Each block is one letter', { on: 2, wait: '@letter' }, { c: 'k' }) + w.ltag('4 green runs: no letter, the payment is unknown', 456, 524, { on: 2, now: ['2@unknown'], wait: '@four' });
    s += w.txt(X, 440, 'Your guess?', { on: 3, off: 4, wait: '@guess' }, { s: 'font-size:34px;font-weight:650' }) + w.txt(X, 440, '3 are wrong', { on: 4, now: ['4@wrong'], wait: '@three' }, { s: 'font-size:34px;font-weight:650;fill:' + BAD }) + w.txt(X, 484, 'All rules passed', { on: 4, now: ['4@passed'], wait: '@passed' }, { c: 'k' });
    s += w.ltag('No rule asks, so no rule sees it', 456, 590, { on: 5, now: ['5@no'], wait: '@no' });
    var D = k.blocks('l7', I, { on: 0 }, [2800, '65% 40%']); return { s: s + D.s, go: D.all(5) };
  };

  // step 10: right fields, one wrong sentence
  S[10] = function () {
    var s = '', W = 520;
    s += w.ide(X, 108, W, 204, 'report, case C-16', { on: 1, now: ['1@report'], wait: 0 });
    [[q('"action"') + ': ' + q('"add_account"') + ',', 1, '@action', '1@account'], [q('"total_usd"') + ': 92.0,', 2, '@total', '2@total'], [q('"pay_date"') + ': null', 2, '@pay', '2@empty']].forEach(function (r, i) { s += w.src(X + 12, 196 + i * 42, W - 24, i + 1, r[0], { on: r[1], now: [r[3]], wait: r[2] }) + w.ok(X + W - 40, 196 + i * 42, { on: r[1], wait: L(r[1], r[2]) + 700 }); });
    s += w.paper(650, 108, 534, 204, 'The letter', RE, { on: 3, now: [], wait: 0 }) + w.txt(676, 212, '“... we propose a dispute ...”', { on: 3, now: ['3@dispute'], wait: '@sentence' }, B) + w.no(1144, 204, { on: 3, wait: '@dispute' }) + w.txt(676, 262, 'Nobody asked for one', { on: 3, wait: '@dispute' }, { c: 'k' });
    s += w.ide(X, 344, W, 128, 'a new rule', { on: 4, now: ['4@rule'], wait: '@rule' }, 'Python') + w.src(X + 12, 430, W - 24, 1, C2.k('if') + ' ' + q('"dispute"') + ' ' + C2.k('in') + ' letter: check(action)', { on: 4, now: ['4@compare'], wait: '@compare' });
    s += w.paper(650, 344, 534, 128, 'Another letter', RE, { on: 5, now: ['5@letter'], wait: '@another' }) + w.txt(676, 446, 'It calls a good account closed', { on: 5, now: ['5@closed'], wait: '@good' }, B);
    s += h.duo(X, 516, 520, 'A fault that you know', 'A rule stops it', { on: 6, now: ['6@rule'], wait: '@rule' }, TE) + h.duo(650, 516, 534, 'A fault that you do not know', 'You read to find it', { on: 6, now: ['6@read'], wait: '@read' }, PL);
    return { s: s };
  };

  // step 11: two numbers on the pull request
  S[11] = function () {
    var s = '', W = 1088;
    s += w.pr(X, 108, W, 360, 'New version of the helper', 75, { on: 0, now: ['1@request'] }) + w.txt(X + 24, 222, 'By the rules', { on: 2, now: ['2@rules'], wait: '@rules' }, B) + w.txt(X + 24, 296, 'After the reading', { on: 2, now: ['2@reading'], wait: '@after' }, B);
    s += w.txt(X + 24, 366, 'Who read the letters?', { on: 3, now: ['3@who'], wait: '@who' }) + w.txt(X + 330, 366, 'an AI model, no person from a bank', { on: 4, now: ['4@model', '4@person'], wait: '@model' }, B) + w.txt(X + 24, 424, '20 cases, 2 runs each', { on: 0 }, { c: 'k' });
    s += w.txt(720, 222, 'fields, dates, amounts', { on: 2, wait: '@forty' }, { c: 'k' }) + w.txt(720, 296, '3 wrong letters', { on: 2, wait: '@after' }, { c: 'k' });
    s += h.duo(X, 508, 530, 'Thousands of runs?', 'Read a part of them', { on: 5, now: ['5@part'], wait: '@thousands' }, BL) + h.duo(654, 508, 530, 'A rule changed?', 'Read again', { on: 5, now: ['5@again'], wait: '@again' }, PL);
    var D = k.blocks('t9', [{ k: 'a', t: '36 of 40', w: 200, h: 58, c: 'blue', fs: 30, d: 40, r: 14, p: P(510, 214), b: 2, at: L(2, '@thirty'), way: 'drop', up: 60 }, { k: 'b', t: '33 of 40', w: 200, h: 58, c: 'mint', fs: 30, d: 40, r: 14, p: P(510, 290), b: 2, at: L(2, '@thirty#2'), way: 'drop', up: 60 }], { on: 0 }, [2600, '40% 40%']);
    return { s: s + D.s, go: D.all(5) };
  };
})();
