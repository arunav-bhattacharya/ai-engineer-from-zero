/* Steps 9 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.w6, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = t.KP, N = t.N, IO = 'ease-in-out';

  // step 9: one part is on both lists
  S[9] = function () {
    var s = '', A = 640, C = 946, w = 250, y = t.ly, p = t.at(-34, 8);
    s += t.store({ on: 1, off: 5, wait: 0 }) + t.screen({ on: 1, off: 5, wait: 0 }, { on: 4 }) + t.counter({ on: 1, off: 5, wait: 0 }, { part: 3 }) + t.sam(2, -32, { pose: 'phone' }, { on: 1, off: '4@takes', now: ['1@sam', '4@sam'], wait: 0 }) + t.sam(2, -32, { pose: 'carry' }, KP({ on: 4, off: 5, wait: '@takes' }));
    var hand = t.at(2, -32); s += part(k.draw('TapPart', hand[0] + 24, hand[1] - 58, 1, { s: .22, plain: 1 }), KP({ on: 4, off: 5, wait: '@takes' }));
    s += t.list(A, w, 'The computer', t.W, 372, { on: 1, wait: '@two' }) + t.list(C, w, 'The clerk', t.M, 306, { on: 1, wait: '@two' });
    s += t.COMP.map(function (a, i) { return part((i < 2 ? k.hi(A + 12, y(i), w - 24) : '') + t.item(A + 26, y(i), a, { name: 0 }), KP({ on: 1, now: i === 0 ? ['2@first'] : i === 1 ? ['3@computer', '4@only'] : [], wait: L(1, '@two', 0) + 200 + i * 130 })); }).join('');
    s += t.WOMAN.map(function (a, i) { return part((i < 2 ? k.hi(C + 12, y(i), w - 24) : '') + t.item(C + 26, y(i), a, { name: 0 }), KP({ on: 1, now: i === 0 ? ['2@same'] : i === 1 ? ['3@clerk', '4@only'] : [], wait: L(1, '@lists', 0) + 200 + i * 130 })); }).join('');
    s += part('<path d="M' + (A + 176) + ',' + y(1) + ' H' + (C + 14) + '" stroke="' + GREEN + '" stroke-width="3" fill="none"/><circle cx="' + (A + 176) + '" cy="' + y(1) + '" r="4.5" fill="' + GREEN + '"/><circle cx="' + (C + 14) + '" cy="' + y(1) + '" r="4.5" fill="' + GREEN + '"/>', KP({ on: 3, wait: '@clerk' }));
    s += part(label(0, 520, 'First places: not the same', null, { left: A }), { on: 2, off: 3, now: ['2@not'], wait: '@not' }) + part(label(0, 520, 'On both lists: 5831', null, { left: A }), { on: 4, now: ['4@both'], wait: '@both' });
    s += t.kitchen({ on: 5, wait: 0 }) + part(k.halo(p[0], p[1], 30, 15) + k.draw('Figure', p[0], p[1], t.F, k.CAST.Sam), { on: 5, now: ['5@he'], wait: 0 }) + part(label(0, 520, 'No drip', t.at.apply(0, PRO.SPOUT), { left: 337, from: [t.at.apply(0, PRO.SPOUT)[0], 500] }), { on: 5, now: ['5@stops'], wait: '@drip' });
    return { s: s };
  };

  // step 10: the same in search
  S[10] = function () {
    var s = '', y = [196, 354, 512], X = 622, G = 852, li = function (yy, c, hot, n) { return '<rect x="' + G + '" y="' + (yy - 50) + '" width="130" height="100" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.5"/><path d="M' + G + ',' + (yy - 42) + ' a8,8 0 0 1 8,-8 h114 a8,8 0 0 1 8,8 Z" fill="' + c + '"/>' + N(4).map(function (i) { return t.bar(G + 14, yy - 27 + i * 20, n[i], i === hot ? GREEN : '#C9D1DF', 10); }).join(''); };
    s += part(k.halo(196, y[0] + 56, 40, 18) + k.draw('StoreScreen', 196, y[0] + 58, 1.6, { on: 4 }), { on: 2, now: ['2@computer'], wait: '@computer' }) + part(label(0, y[0], 'The computer', null, { left: 290 }), { on: 2, now: ['2@store'], wait: '@computer' });
    s += part(k.halo(196, y[1] + 56, 34, 16) + k.draw('Cook', 196, y[1] + 58, 1.42, Object.assign({ apron: '#5E9698' }, t.CLERK)), { on: 3, now: ['3@clerk'], wait: '@clerk' }) + part(label(0, y[1], 'The clerk', null, { left: 290 }), { on: 3, now: ['3@clerk'], wait: '@clerk' });
    s += part(k.halo(196, y[2] + 56, 34, 16) + k.draw('Figure', 196, y[2] + 58, 1.42, Object.assign({ pose: 'phone' }, k.CAST.Sam)), { on: 5, now: ['5@sam'], wait: '@merge' }) + part(label(0, y[2], 'Sam, with both lists', null, { left: 290 }), { on: 5, now: ['5@sam'], wait: '@merge' });
    s += [['2@word', 2, 'Search by words', '@is'], ['3@meaning', 3, 'By meaning', '@is'], ['5@merge', 5, 'The merge', '@merge']].map(function (q, i) { return part(arrow('M' + [478, 430, 536][i] + ',' + y[i] + ' H' + (X - 46), [X - 34, y[i]], NAVY), KP({ on: q[1], cls: 'draw keep', wait: q[3] })) + part(label(0, y[i], q[2], null, { left: X }), { on: q[1], now: [q[0]], wait: q[3] }); }).join('');
    s += part(li(y[0], t.W, 1, [92, 80, 96, 70]), KP({ on: 4, wait: '@list' })) + part(li(y[1], t.M, 1, [84, 80, 62, 90]), KP({ on: 4, wait: L(4, '@list', 0) + 350 })) + part(li(y[2], t.G, 0, [80, 92, 84, 62]), KP({ on: 5, wait: '@one' }));
    s += part(arrow('M' + (G + 138) + ',' + y[0] + ' H1052 V' + (y[2] - 16) + ' H' + (G + 150), [G + 138, y[2] - 16], NAVY, { a: 180 }), KP({ on: 5, cls: 'draw keep', wait: '@makes' })) + part(arrow('M' + (G + 138) + ',' + y[1] + ' H1020 V' + (y[2] - 46) + '', 0, NAVY) + arrow('M1020,' + (y[2] - 46) + ' V' + (y[2] + 14) + ' H' + (G + 150), [G + 138, y[2] + 14], NAVY, { a: 180 }), KP({ on: 5, cls: 'draw keep', wait: '@makes' }));
    s += part('<rect x="602" y="102" width="476" height="482" rx="16" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="8 7"/>', KP({ on: 6, wait: '@together' })) + part(label(0, 612, 'Hybrid search', null, { left: 602 }), { on: 6, now: ['6@hybrid'], wait: '@hybrid' }) + part(label(0, 612, 'Hybrid: two kinds work as one', null, { left: 800 }), { on: 6, now: ['6@different'], wait: '@means' });
    return { s: s };
  };

  // step 11: two scales
  S[11] = function () {
    var s = '', X = 330, z = 220, y = [188, 262, 400];
    s += part(t.chip(146, 226, 'R03', 0, 1), KP({ on: 1, wait: '@text' })) + part(text(X - 126, y[0] + 8.2, 'Words', B) + text(X - 126, y[1] + 8.2, 'Meaning', B), KP({ on: 1, wait: '@score' }));
    s += part(t.bar(X, y[0], 2.55 * z, t.W, 40), KP({ on: 2, wait: '@two' })) + part(text(X + 2.55 * z + 14, y[0] + 8.2, '2.55', B), KP({ on: 2, wait: '@two' })) + part(t.bar(X, y[1], .7 * z, t.M, 40) + text(X + .7 * z + 14, y[1] + 8.2, '0.70', B), KP({ on: 2, wait: '@zero' }));
    s += part(label(0, y[0], 'like meters', null, { left: 978 }), { on: 3, now: ['3@meters'], wait: '@meters' }) + part(label(0, y[1], 'like kilograms', null, { left: 578 }), { on: 3, now: ['3@kilograms'], wait: '@kilograms' });
    s += part(text(X - 126, y[2] + 8.2, 'Added', B), KP({ on: 4, wait: '@add' })) + part(t.bar(X, y[2], 2.55 * z, t.W, 40) + t.bar(X + 2.55 * z, y[2], .7 * z, t.M, 40), KP({ on: 4, wait: '@add' })) + part(label(0, y[2] + 58, 'The words decide almost alone', null, { left: X }), { on: 4, now: ['4@larger'], wait: '@larger' });
    s += part('<path d="M' + (X - 134) + ',' + y[2] + ' H' + (X + 3.25 * z + 8) + '" stroke="#A8503F" stroke-width="3" stroke-linecap="round"/>', KP({ on: 5, cls: 'draw keep', wait: '@forgets' }));
    s += part(text(96, 560, 'Only the places:', B), KP({ on: 5, wait: '@only' })) + part(label(0, 552, 'By words: place 2', null, { left: X }), { on: 5, now: ['5@place'], wait: '@place' }) + part(label(0, 552, 'By meaning: place 6', null, { left: X + 250 }), { on: 5, now: ['5@each'], wait: '@each' });
    return { s: s };
  };

  // step 12: one divided by the place
  S[12] = function () {
    var s = '', X = 330, z = 19000, a = 1 / 62, b = 1 / 66, c = 1 / 61, y = [250, 346], f = function (v) { return v.toFixed(3); };
    s += part('<rect class="hl" x="90" y="100" width="332" height="72" rx="14"/><rect x="96" y="106" width="320" height="60" rx="10" fill="#fff" stroke="' + NAVY + '" stroke-width="1.6"/>' + text(256, 146, '1 / (60 + place)', { a: 'middle', s: 'font-weight:650;font-size:28px' }), KP({ on: 1, now: ['1@divided'], wait: '@divided' })) + part(text(444, 145, 'for each list'), KP({ on: 1, wait: '@divided' }));
    s += part(t.chip(146, y[0], 'R03', 0, 1) + text(192, y[0] + 8.2, 'The right', B), KP({ on: 2, wait: '@right' }));
    s += part(t.bar(X, y[0], a * z, t.W, 44) + text(X + a * z / 2, y[0] + 8.2, 'place 2', { a: 'middle' }), KP({ on: 2, wait: '@two' })) + part(t.bar(X + a * z, y[0], b * z, t.M, 44) + text(X + a * z + b * z / 2, y[0] + 8.2, 'place 6', { a: 'middle' }), KP({ on: 2, wait: '@six' })) + part(text(X + (a + b) * z + 16, y[0] + 8.2, f(a + b), B), KP({ on: 3, wait: '@point' }));
    s += part(t.chip(146, y[1], '') + text(192, y[1] + 8.2, 'Another', B), KP({ on: 4, wait: '@text' })) + part(t.bar(X, y[1], c * z, '#B9B1A3', 44) + text(X + c * z / 2, y[1] + 8.2, 'place 1', { a: 'middle' }), KP({ on: 4, wait: '@first' })) + part(text(X + c * z + 16, y[1] + 8.2, f(c), B), KP({ on: 4, wait: '@gets' })) + part(label(0, y[1], 'On one list only', null, { left: X + c * z + 104 }), { on: 4, now: ['4@one'], wait: '@one' });
    s += part(label(0, 428, 'Two good places beat one first place', null, { left: X }), { on: 5, now: ['5@beat'], wait: '@two' });
    s += part(text(96, 548, 'RRF', { s: 'font-weight:650;font-size:30px' }), KP({ on: 6, wait: '@rrf' })) + [['Reciprocal', 'one divided by', '@reciprocal', '@one'], ['Rank', 'the place', '@rank', '@place'], ['Fusion', 'the merge', '@fusion', '@merge']].map(function (q, i) { var x = 200 + i * 250; return part('<rect class="hl" x="' + (x - 6) + '" y="490" width="236" height="104" rx="13"/><rect x="' + x + '" y="496" width="224" height="92" rx="9" fill="#fff" stroke="#8793AC" stroke-width="1.5"/>' + text(x + 112, 532, q[0], { a: 'middle', s: t.bold }), KP({ on: 6, now: ['7' + (i ? q[2] : '@reciprocal')], wait: q[2] })) + part(text(x + 112, 568, q[1], { a: 'middle' }), KP({ on: 7, wait: q[3] })); }).join('');
    return { s: s };
  };

  // step 13: the merged list for the question of Sam
  S[13] = function () {
    var s = '', A = ['R08', 'R23', 'R11', 'R06', 'R05', 'R03'], Z = ['R06', 'R08', 'R03', 'R23', 'R05', 'R11'], y = function (i) { return 170 + i * 58 + (i > 3 ? 14 : 0); }, X = 134, C = 664, W = 376, go = {}, R = C + W - 14;
    var row = function (q) { var h = q === 'R03'; return '<rect x="0" y="-23" width="372" height="46" rx="8" fill="' + (h ? '#EAF1E8' : '#fff') + '" stroke="' + (h ? GREEN : '#8793AC') + '" stroke-width="' + (h ? 2 : 1.4) + '"/>' + text(18, 8.2, q, B) + text(76, 8.2, t.NAME[q]); };
    s += part(text(96, 126, 'By meaning', B), KP({ on: 1, off: '1@merge', wait: 0 })) + part(text(96, 126, 'The merged list', B), KP({ on: 1, wait: '@merge+450' })) + N(6).map(function (i) { return part(text(104, y(i) + 8.2, i + 1, B), KP({ on: 1, wait: 0 })); }).join('') + part('<path d="M96,' + (y(3) + 36) + ' H520" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="8 6"/>', KP({ on: 1, wait: 0 }));
    s += A.map(function (q) { return part('<g id="m' + q + '">' + row(q) + '</g>', KP({ on: 1, wait: 0 })); }).join('');
    s += part(label(0, 560, 'From place 6 to place 3', null, { left: 96 }), { on: 2, now: ['2@three'], wait: '@three' });
    s += part(arrow('M512,258 H526', [538, 258], NAVY), KP({ on: 3, cls: 'draw keep', wait: '@reads' })) + t.model(594, 258, .56, 'n13', { on: 3, now: ['3@model', '4@model'], wait: '@model' }, 0);
    s += part(k.win(C, 106, W, 384, 'Support bot'), KP({ on: 4, wait: '@question' })) + part(k.msg(0, 170, ['My payment came back', 'with the code R03.', 'What is the reason?'], { right: R }).s, KP({ on: 4, wait: '@question' }));
    var m = k.msg(C + 14, 292, ['The bank could not find an', 'account with that number;', 'please check your routing', 'and account numbers.']); s += part('<rect class="hl" x="' + (C + 6) + '" y="284" width="' + (m.w + 16) + '" height="' + (m.h + 16) + '" rx="14"/>' + m.s, KP({ on: 5, now: ['5@bank'], wait: '@bot' }));
    s += part(k.halo(1120, 440, 40, 19) + k.draw('Figure', 1120, 440, 1.22, Object.assign({ pose: 'phone', flip: 1 }, k.CAST.Sam)) + label(1120, 482, 'Sam'), { on: 6, now: ['6@sam'], wait: '@sam' }) + part('<rect class="sheet" x="' + C + '" y="534" width="' + W + '" height="60" rx="10"/>' + text(C + 20, 572, 'Account'), KP({ on: 6, wait: '@account' })) + part(text(C + 132, 572, '4021 77'), KP({ on: 6, wait: '@account' })) + part('<rect x="' + (C + 227) + '" y="547" width="24" height="34" rx="5" fill="#F3DDD6"/>' + text(C + 239, 572, '3', { a: 'middle', s: 'font-weight:650;fill:' + BAD }) + text(C + 254, 572, '6'), KP({ on: 6, wait: '@account' })) + part(label(0, 564, 'One wrong digit', null, { left: 434 }), { on: 6, now: ['6@wrong'], wait: '@wrong' });
    s += part(t.small(96, 630, 'Real run: five of five answers were right, the model is qwen3.5:4b'), KP({ on: 5, wait: '@says' }));
    go[1] = function (mv) { var T = L(1, '@merge', 0); A.forEach(function (q, i) { var a = [X, y(i)], b = [X, y(Z.indexOf(q))]; if (q === 'R03') k.fly('m' + q, false, [[0, a, 1]]); else k.fly('m' + q, false, [[0, a, 1]]); }); };
    go[2] = function (mv) { var T = L(2, '@moves', 0); A.forEach(function (q, i) { var a = [X, y(i)], b = [X, y(Z.indexOf(q))]; k.fly('m' + q, mv, [[0, a, 1], [T, a, 1, IO], [T + 1100, b, 1]]); }); };
    var stay = function (f) { return function (mv) { A.forEach(function (q) { k.fly('m' + q, false, [[0, [X, y(Z.indexOf(q))], 1]]); }); if (f) f(mv); }; };
    go[3] = stay(function (mv) { k.pulse('n13', mv, [L(3, '@reads', 0)]); }); go[4] = stay(); go[5] = stay(function (mv) { k.pulse('n13', mv, [0]); }); go[6] = stay();
    return { s: s, go: go };
  };

  // step 14: forty questions
  S[14] = function () {
    var s = '', X = [386, 640, 894], y = [250, 344, 452], H = ['Words', 'Meaning', 'Merge'], V = [[20, 12, 20], [11, 14, 13]], col = [t.W, t.M, t.G];
    s += part(text(96, 134, '40 questions', B), KP({ on: 1, wait: '@forty' })) + part(text(96, y[0] + 8.2, '20 with a code', B), KP({ on: 2, wait: '@code' })) + part(text(96, y[1] + 8.2, '20 in everyday words', B), KP({ on: 2, wait: '@everyday' })) + part(text(X[0], 134, 'The right text is in the first four', B), KP({ on: 3, wait: '@right' }));
    s += H.map(function (q, i) { return part(text(X[i], 196, q, B), KP({ on: 3, wait: L(3, '@four', 0) + i * 200 })); }).join('');
    s += V.map(function (r, j) { return r.map(function (n, i) { var w = i === 2 ? [6, ['@twenty', '@thirteen'][j]] : j ? [5, ['@eleven', '@fourteen'][i]] : [4, ['@twenty', '@twelve'][i]]; return part(t.twenty(X[i], y[j], 0, col[i]), KP({ on: 3, off: w[0] + w[1], wait: '@counted' })) + part('<rect class="hl" x="' + (X[i] - 10) + '" y="' + (y[j] - 30) + '" width="232" height="62" rx="10"/>' + t.twenty(X[i], y[j], n, col[i]) + text(X[i] + 184, y[j] + 8.2, n, B), KP({ on: w[0], now: [w[0] + w[1]], wait: w[1] })); }).join(''); }).join('');
    s += part('<path d="M96,' + (y[2] - 40) + ' H1124" stroke="#8793AC" stroke-width="1.6"/>' + text(96, y[2] + 8.2, 'Together', B), KP({ on: 6, wait: '@best' })) + [31, 26, 33].map(function (n, i) { return part((i === 2 ? '<rect class="hl" x="' + (X[i] - 10) + '" y="' + (y[2] - 26) + '" width="232" height="52" rx="10"/>' : '') + t.bar(X[i], y[2], n * 3.2, col[i], 30) + text(X[i] + n * 3.2 + 12, y[2] + 8.2, n + ' of 40', B), KP({ on: 6, now: i === 2 ? ['6@total'] : [], wait: '@best' })); }).join('');
    s += part(label(0, 534, 'The merge has the best total', null, { left: X[1] }), { on: 6, now: ['6@best'], wait: '@best' }) + part(t.small(96, 622, 'Our own test: 20 bank texts, 40 questions that we wrote, nomic-embed-text and BM25'), KP({ on: 1, wait: '@tried' }));
    return { s: s };
  };

  // step 15: count it yourself
  S[15] = function () {
    var s = '', X = 690, y = [212, 290, 368], chk = function (i) { return '<rect x="' + (X + 26) + '" y="' + (y[i] - 14) + '" width="28" height="28" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>'; };
    s += part(text(96, 134, 'The limits', B), KP({ on: 1, wait: 0 }));
    s += part(text(96, 186, 'Weak text: place 3 and place 3'), KP({ on: 2, wait: '@weak' })) + part(t.bar(96, 218, 2 / 63 * 10500, '#B9B1A3', 28) + text(96 + 2 / 63 * 10500 + 14, 226, (2 / 63).toFixed(3), B), KP({ on: 2, wait: '@both' })) + part(text(96, 270, 'Good text: place 1, on one list'), KP({ on: 2, wait: '@good' })) + part(t.bar(96, 302, 1 / 61 * 10500, t.G, 28) + text(96 + 1 / 61 * 10500 + 14, 310, (1 / 61).toFixed(3), B), KP({ on: 2, wait: '@one' })) + part(label(0, 352, 'The weak text wins', null, { left: 96 }), { on: 2, now: ['2@pass'], wait: '@pass' });
    s += part(text(96, 418, 'A shorter code question', B), KP({ on: 3, wait: '@shorter' })) + part(text(96, 462, 'Words') + t.bar(196, 454, 31 * 7, t.W, 28) + text(196 + 31 * 7 + 12, 462, '31 of 40', B), KP({ on: 3, wait: '@thirty' })) + part(text(96, 502, 'Merge') + t.bar(196, 494, 28 * 7, t.G, 28) + text(196 + 28 * 7 + 12, 502, '28 of 40', B), KP({ on: 3, wait: '@against' }));
    s += part(k.paper(X, 106, 500, 306, 'Do it for your own bot', '#5B7195'), KP({ on: 4, wait: '@collect' })) + [['Collect real questions, and count', 4, '@real', '@count'], ['Add codes, names and numbers', 5, '@codes', '@list'], ['Merge by place, keep four texts', 6, '@merge', '@four']].map(function (q, i) { return part(k.hi(X + 14, y[i], 472) + chk(i) + text(X + 74, y[i] + 8.2, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })) + part(k.tick(X + 39, y[i]), KP({ on: q[1], cls: 'draw keep', wait: q[3] })); }).join('');
    s += part(label(0, 466, 'By words', null, { left: X }), { on: 6, now: ['6@both'], wait: '@both' }) + part(label(0, 526, 'By meaning', null, { left: X }), { on: 6, now: ['6@both'], wait: '@both' }) + part(arrow('M' + (X + 140) + ',466 C' + (X + 180) + ',466 ' + (X + 176) + ',488 ' + (X + 200) + ',488', [X + 212, 488], NAVY) + arrow('M' + (X + 164) + ',526 C' + (X + 184) + ',526 ' + (X + 180) + ',504 ' + (X + 200) + ',504', [X + 212, 504], NAVY), KP({ on: 6, cls: 'draw keep', wait: '@merge' })) + part(label(0, 496, 'Merge', null, { left: X + 216 }), { on: 6, now: ['6@merge'], wait: '@merge' }) + part(arrow('M' + (X + 316) + ',496 H' + (X + 356), [X + 368, 496], NAVY), KP({ on: 6, cls: 'draw keep', wait: '@four' })) + t.model(X + 432, 496, .66, 'n15', { on: 6, now: ['6@model'], wait: '@model' }, 0);
    return { s: s, go: { 6: function (mv) { k.pulse('n15', mv, [L(6, '@model', 0)]); } } };
  };
})();
