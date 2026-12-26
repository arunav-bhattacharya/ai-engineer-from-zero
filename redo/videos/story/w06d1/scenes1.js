/* Steps 2 to 9: the issue, the hardware store (the comparison), search by meaning, search for words, where each one is blind, the scores, the places */
(function () {
  var k = KIT, S = k.S, t = k.w6, w = k.z, v = k.studio, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = w.KP, RED = w.RED, LN = k.lane;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, WRONG = { s: 'font-weight:650;fill:#8E4636' };

  // step 2: the issue, five tries, and the list of the search
  S[2] = function () {
    var s = '', X = 88, W = 470, R = 596, RW = 588;
    s += w.issue(X, 106, W, 276, 'Bot does not know R03', 17, { on: 0, now: ['1@issue'] }, { by: 'this morning', repo: 'pay-app / support-bot' }) + w.comment(X + 16, 236, W - 32, 'support', [['Help page', 'No account found', { on: 1, wait: '@shows' }, '#4C7A57'], ['Bot', 'I do not know', { on: 1, now: ['1@bad'], wait: '@bad' }, '#8E4636']], { on: 0 });
    s += w.who('Sam', 890, 420, 2.3, { on: 0, off: '3@prints', now: ['1@sam'] });
    s += w.txt(X, 432, 'Five tries', { on: 2, now: [], wait: '@five' }, B) + [0, 1, 2, 3, 4].map(function (i) { return part(k.cell(X + 24 + i * 58, 476, 'bad', 48), KP({ on: 2, wait: L(2, '@five') + i * 220 })); }).join('') + w.note(X, 536, 'Real answers, qwen3.5:4b', { on: 2, wait: '@bot' });
    s += w.paper(R, 106, RW, 490, 'What the search found', '#5E9698', { on: 3, now: ['3@prints'], wait: '@prints' });
    LN.MEAN.forEach(function (q, i) { var y = 208 + i * 58 + (i > 3 ? 26 : 0), e = i === 5, o = i < 4 ? { on: 3, now: ['4@four'], wait: L(3, '@four') + i * 200 } : { on: 5, now: e ? ['5@place'] : [], wait: L(5, e ? '@text' : '@twenty') }; s += part('<rect class="hl" x="' + (R + 12) + '" y="' + (y - 26) + '" width="' + (RW - 24) + '" height="52" rx="10"/>' + text(R + 30, y + 8, i + 1, { c: 'k' }) + text(R + 66, y + 8, q, B) + text(R + 136, y + 8, t.NAME[q], e ? B : {}), KP(o)); });
    s += part('<path d="M' + (R + 24) + ',416 H' + (R + RW - 24) + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="8 7"/>', KP({ on: 4, wait: '@four' })) + w.txt(R + RW - 28, 390, 'to the model', { on: 4, now: [], wait: '@four' }, { a: 'end', c: 'k' }) + w.ltag('None of them is about R03', R + 26, 468, { on: 4, off: '5@twenty', now: ['4@other'], wait: '@other' });
    return { s: s, dy: 4 };
  };

  // step 3: half a number, the computer and the clerk
  S[3] = function () {
    var s = '', X = 430, Y = 430, A = 640, C = 946, W2 = 250, y = t.ly;
    s += part(k.draw('BigTap', X, Y, 1.25, {}) + k.draw('TapPart', X, Y - 82, 1, { s: 1.22 }), { on: 0, off: 3, now: ['1@tap'] }) + t.drop('d3', X + 186, Y - 126, 1.7, { on: 0, off: 3 }) + w.tag('It drips', X + 200, 500, { on: 1, off: 3, now: ['1@drips'], wait: '@drips' }) + w.tag('Old part inside', X - 190, 348, { on: 1, off: 3, now: ['1@small'], wait: '@small' });
    s += part('<rect x="860" y="150" width="236" height="372" rx="24" fill="#2F3A52"/><rect x="872" y="172" width="212" height="328" rx="8" fill="#EEF2F9"/>' + t.near(978, 440, 2, '5831', 1), KP({ on: 2, off: 3, wait: '@photo' })) + w.tag('5  8  ?  ?', 978, 566, { on: 2, off: 3, now: ['2@half'], wait: '@half' });
    s += t.store({ on: 3, wait: 0 }) + t.screen({ on: 3, now: ['3@computer'], wait: 0 }, { on: 4 }) + t.counter({ on: 3, off: '4@names', now: [], wait: 0 }) + t.counter({ on: 4, now: ['4@she'], wait: '@names' }, { part: 3 });
    s += t.list(A, W2, 'The computer', t.W, 372, { on: 3, now: [], wait: '@computer' }) + t.list(C, W2, 'The clerk', t.M, 306, { on: 4, now: ['4@clerk'], wait: '@clerk' });
    s += t.COMP.map(function (a, i) { return part((i === 2 ? k.hi(A + 12, y(i), W2 - 24) : '') + t.item(A + 26, y(i), a, { name: 0 }), KP({ on: 3, now: i === 2 ? ['3@garden'] : [], wait: L(3, '@four') + i * 200 })); }).join('') + t.WOMAN.map(function (a, i) { return part(t.item(C + 26, y(i), a, { name: 0 }), KP({ on: 4, now: [], wait: L(4, '@three') + i * 200 })); }).join('');
    s += w.ltag('Digits: 5 8', A, 536, { on: 3, now: ['3@digits'], wait: '@digits' }) + w.ltag('“It drips”', C, 536, { on: 4, now: ['4@drip'], wait: '@drip' });
    return { s: s, go: { 1: function (mv) { t.drip('d3', mv, 150, 3); }, 2: function (mv) { t.drip('d3', mv, 150, 3); } } };
  };

  // step 4: one part on both lists, and the names in the software
  S[4] = function () {
    var s = '', A = 640, C = 946, W2 = 250, y = t.ly, X = 290, Y = 430;
    [{ on: 0, off: '2@take' }, { on: 3, wait: 0 }].forEach(function (o, i) { var q = function (now) { return Object.assign({ now: i ? now : [] }, o); }; s += t.store(q([])) + t.screen(q(['3@computer']), { on: 4 }) + t.counter(q(['4@clerk']), { part: 3 }); });
    // the end of the story: the part goes from the list into the tap, and the tap drips no more
    s += part(k.draw('BigTap', X, Y, 1.25, {}), KP({ on: 2, off: 3, now: ['2@take'], wait: '@take' })) + part('<g id="p4">' + k.draw('TapPart', X, Y - 82, 1, { s: 1.22 }) + '</g>', KP({ on: 2, off: 3, now: ['2@take'], wait: '@take' })) + part(k.tick(X + 146, 500) + text(X + 168, 508, 'No drip', B), KP({ on: 2, off: 3, now: ['2@stops'], wait: '@stops' }));
    s += t.list(A, W2, 'The computer', t.W, 372, { on: 0, now: ['3@computer'] }) + t.list(C, W2, 'The clerk', t.M, 306, { on: 0, now: ['4@clerk'] });
    s += t.COMP.map(function (a, i) { return part((i < 2 ? k.hi(A + 12, y(i), W2 - 24) : '') + t.item(A + 26, y(i), a, { name: 0 }), KP({ on: 0, now: i === 0 ? ['1@first'] : i === 1 ? ['2@second'] : [] })); }).join('') + t.WOMAN.map(function (a, i) { return part((i < 2 ? k.hi(C + 12, y(i), W2 - 24) : '') + t.item(C + 26, y(i), a, { name: 0 }), KP({ on: 0, now: i === 0 ? ['1@same'] : i === 1 ? ['2@second'] : [] })); }).join('');
    s += part('<path d="M' + (A + 176) + ',' + y(1) + ' H' + (C + 14) + '" stroke="' + GREEN + '" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="' + (A + 176) + '" cy="' + y(1) + '" r="5.5" fill="' + GREEN + '"/><circle cx="' + (C + 14) + '" cy="' + y(1) + '" r="5.5" fill="' + GREEN + '"/>', KP({ on: 2, wait: '@both' }));
    s += w.ltag('Search for words', A, 536, { on: 3, now: ['3@words'], wait: '@search' }) + w.ltag('Search by meaning', C, 536, { on: 4, now: ['4@meaning'], wait: '@search' }) + w.ltag('The merge: good on both lists', A, 596, { on: 5, now: ['5@merge'], wait: '@merge' });
    return { s: s, go: { 2: function (mv) { var a = L(2, '@take', 300), d = [A + 48 - X, y(1) + 24 - (Y - 82)]; k.fly('p4', mv, [[0, d, 1], [a, d, 1, 'ease-in-out'], [a + 850, [0, 0], 1]]); } } };
  };

  // step 5: texts as numbers; the dots of the return codes stand close together
  S[5] = function () {
    var s = '', X = 96, W = 560, MX = 700, MW = 484, dot = function (x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>'; };
    [['R03', 'No account found', '0.61  0.18 -0.42 ...', 1], ['R08', 'Payment stopped', '0.60  0.21 -0.40 ...', 1], ['Fee', 'When is a payment late?', '-0.12  0.73  0.05 ...', 2]].forEach(function (r, i) { var y = 112 + i * 112; s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="108" rx="17"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="96" rx="13"/>' + text(X + 24, y + 40, r[0], B) + text(X + 90, y + 40, r[1]), KP({ on: i ? 1 : 0, now: i ? [] : ['5@code'], wait: i ? L(1, '@each') + i * 200 : 0 })) + part(k.mono(X + 24, y + 76, r[2]), KP({ on: 1, now: i < 2 ? ['2@similar#2', '5@numbers'] : [], wait: L(1, '@numbers') + i * 200 })); });
    s += w.paper(MX, 112, MW, 434, 'Near means similar', '#5E9698', { on: 2, now: ['2@nearest'], wait: '@similar' });
    var P = [], i; for (i = 0; i < 20; i++) { var a = i * 2.4, q = 14 + 15.5 * Math.sqrt(i); P.push([MX + 306 + Math.cos(a) * q, 356 + Math.sin(a) * q * .92]); }
    s += part(P.map(function (p, i) { return i === 11 ? '' : dot(p[0], p[1], 9, '#A9B5CD'); }).join(''), KP({ on: 4, wait: '@twenty' })) + part(dot(P[11][0], P[11][1], 13, NAVY) + text(P[11][0] + 22, P[11][1] + 8, 'R03', B), KP({ on: 5, now: ['5@code'], wait: '@code' })) + part([[80, 180, 'late fee'], [104, 398, 'autopay']].map(function (q) { return dot(MX + q[0], 112 + q[1] - 26, 10, '#A394B8') + text(MX + q[0] + 20, 112 + q[1] - 18, q[2]); }).join(''), KP({ on: 2, now: ['3@everyday'], wait: '@nearest' })) + part('<path d="M' + (MX + 306) + ',332 l7,15 16,2 -12,11 3,16 -14,-8 -14,8 3,-16 -12,-11 16,-2 Z" fill="#3E7F80"/>', KP({ on: 4, now: [], wait: '@same' })) + w.txt(MX + 306, 254, 'The question', { on: 4, wait: '@same' }, { a: 'middle', s: 'font-weight:650;fill:#2F6A6B' });
    s += w.ltag('20 texts, almost the same place', MX, 584, { on: 4, now: ['4@same'], wait: '@almost' }) + w.duo(X, 462, W, 'It loses exact things', 'Codes, names, order numbers', { on: 6, now: ['6@loses'], wait: '@loses' }, RED) + w.note(X, 590, 'Example numbers', { on: 1, wait: '@numbers' });
    return { s: s, dy: 4 };
  };

  // step 6: the weight of a word: three solid weights on a floor
  S[6] = function () {
    var s = '', H = [234, 81, 14], CL = ['blue', 'sky', 'slate'], NM = ['R03', 'payment', 'bank'], base = 506, cx = function (i) { return 748 + i * 176; }, at = function (i) { return { x: cx(i), y: base - H[i] / 2, z: 0, rx: -9, ry: -12 }; }, gone = { x: 900, y: 0, o: 0 };
    s += w.txt(96, 134, 'The question, word by word', { on: 0 }, B) + ['my', 'payment', 'came', 'back', 'R03'].map(function (q, i) { var W = [58, 122, 82, 78, 74], x = 96 + W.slice(0, i).reduce(function (a, b) { return a + b + 10; }, 0); return part('<rect class="hl" x="' + (x - 5) + '" y="151" width="' + (W[i] + 10) + '" height="54" rx="14"/><rect class="sheet" x="' + x + '" y="156" width="' + W[i] + '" height="44" rx="12"/>' + text(x + W[i] / 2, 186, q, { a: 'middle', s: 'font-weight:600' }), KP({ on: 1, now: i === 4 ? ['2@r03'] : i === 1 ? ['3@payment'] : [], wait: L(1, '@word') + i * 160 })); }).join('');
    s += w.paper(96, 236, 488, 214, 'In how many texts?', '#5E9698', { on: 2, now: [], wait: '@rare' }) + [['R03', '1 of 20', 2, '@one'], ['payment', '8 of 20', 3, '@eight'], ['bank', '20 of 20', 4, '@twenty']].map(function (r, i) { return w.row(96, 336 + i * 44, 488, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }); }).join('');
    s += v.scene(v.shade('w6f', 620, 60, .16) + NM.map(function (q, i) { return v.solid('w6' + i, i === 2 ? '' : ['2.6', '0.9'][i], 132, H[i], CL[i], { d: 90, fs: 32, r: i === 2 ? 5 : 16 }); }).join(''), { on: 0 }, 'w6s', [2600, '72% 44%']);
    NM.forEach(function (q, i) { s += w.txt(cx(i), 566, q, { on: i + 2, now: [], wait: ['@r03', '@payment', '@bank'][i] }, { a: 'middle', s: 'font-weight:650;font-size:26px' }); });
    s += w.txt(cx(2), 452, 'almost 0', { on: 4, wait: '@nothing' }, { a: 'middle' }) + w.ltag('Weight of a word', 690, 134, { on: 2, now: ['2@weighs'], wait: '@weighs' });
    s += w.duo(96, 476, 488, 'BM25: it only counts', 'No model needed', { on: 5, now: ['5@bm25'], wait: '@name' }) + w.ltag('The right text: place 2', 96, 612, { on: 6, now: ['6@two'], wait: '@place' });
    function rest(n) { v.move('w6f', false, [[0, { x: 926, y: 520, z: -70, o: n > 1 ? 1 : 0 }]]); NM.forEach(function (q, i) { v.move('w6' + i, false, [[0, n >= i + 2 ? at(i) : gone]]); }); }
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (m) { rest(n); if (n > 1 && n < 5) v.move('w6' + (n - 2), m, v.drop(at(n - 2), L(n, ['@weighs', '@payment', '@bank'][n - 2], 100), [560, 640, 760][n - 2], 50)); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 7: a question with no word in common
  S[7] = function () {
    var s = '', R = 372, RW = 812;
    s += w.phone(96, 106, 244, { on: 0, now: ['1@customers'] }, { name: 'Support bot' }) + w.chat(96, 106, 244, [{ me: 1, t: 'Did you cancel it yourselves?', o: { on: 2, now: ['2@cancel'], wait: '@did' } }]);
    s += w.duo(R, 106, RW, 'Many customers write no code', 'Only everyday words', { on: 1, off: 3, now: ['1@write'], wait: '@many' }, '#84749B', { on: 1, off: 3, wait: '@code' });
    s += w.paper(R, 106, RW, 132, 'R06: the right text', '#5E9698', { on: 3, now: ['3@text'], wait: '@right' }) + w.txt(R + 24, 208, '“We asked the bank to send the payment back.”', { on: 3, now: [], wait: '@asked' });
    var col = function (x, title, c, o, rows) { return w.paper(x, 270, 394, 230, title, c, o) + rows; };
    s += col(R, 'Search for words', '#8DA3C4', { on: 4, now: [], wait: 0 }, w.row(R, 370, 394, 'Words in common', '0', { on: 4, now: ['4@common'], wait: '@common' }) + w.row(R, 420, 394, 'The right text', 'not found', { on: 4, now: ['4@not'], wait: '@not' }, WRONG));
    s += col(R + 418, 'Search by meaning', '#A394B8', { on: 5, now: [], wait: 0 }, w.row(R + 418, 370, 394, 'cancel, send back', 'similar', { on: 5, now: ['5@meaning'], wait: '@meaning' }) + w.row(R + 418, 420, 394, 'The right text', 'place 4', { on: 5, now: ['5@place'], wait: '@place' }, RIGHT));
    s += w.duo(R, 526, 394, 'Blind for other words', 'Sees codes and names', { on: 6, now: ['6@blind'], wait: '@each' }, '#8DA3C4') + w.duo(R + 418, 526, 394, 'Blind for codes', 'Sees the meaning', { on: 6, now: ['6@other'], wait: '@other' }, '#84749B');
    return { s: s, dy: 4 };
  };

  // step 8: two scores on two scales
  S[8] = function () {
    var s = '', U = 88, base = 420, at = function (x, H) { return { x: x, y: base - H / 2, z: 0, rx: -9, ry: -12 }; }, gone = { x: 300, y: 0, o: 0 };
    s += w.txt(96, 134, 'The right text: its two scores', { on: 0, now: [] }, B);
    s += v.scene(v.shade('s8f', 860, 60, .15) + v.solid('s8a', '2.5', 130, 2.5 * U, 'blue', { d: 84, fs: 32, r: 16 }) + v.solid('s8b', '0.7', 130, .7 * U, 'violet', { d: 84, fs: 28, r: 12 }) + v.solid('s8c', '2.5', 150, 2.5 * U, 'blue', { d: 84, fs: 32, r: 16 }) + v.solid('s8d', '0.7', 150, .7 * U, 'violet', { d: 84, fs: 28, r: 12 }), { on: 0 }, 's8s', [2600, '42% 40%']);
    s += w.txt(196, 474, 'words', { on: 1, wait: '@score' }, { a: 'middle', s: B.s }) + w.txt(424, 474, 'meaning', { on: 1, wait: '@add' }, { a: 'middle', s: B.s }) + w.txt(690, 474, 'added', { on: 4, wait: '@add' }, { a: 'middle', s: B.s }) + w.txt(314, 330, '+', { on: 1, now: ['1@add'], wait: '@add' }, { a: 'middle', s: 'font-weight:650;font-size:44px' }) + w.txt(560, 330, '=', { on: 4, wait: '@add' }, { a: 'middle', s: 'font-weight:650;font-size:44px' });
    s += w.duo(846, 118, 338, 'Two different scales', 'Like meters and kilograms', { on: 3, now: ['3@scales'], wait: '@scales' }, '#84749B') + w.duo(846, 236, 338, 'The words decide', 'Almost alone', { on: 4, now: ['4@larger'], wait: '@larger' }, RED);
    s += w.paper(96, 506, 1088, 128, 'The merge uses only the place', NAVY, { on: 5, now: ['5@place'], wait: '@forgets' }) + w.txt(130, 610, 'Search for words: place 2', { on: 5, now: [], wait: '@place' }, B) + w.txt(640, 610, 'Search by meaning: place 6', { on: 5, now: [], wait: L(5, '@place') + 300 }, B);
    function rest(n) { v.move('s8f', false, [[0, { x: 440, y: base + 14, z: -70, o: n > 0 ? 1 : 0 }]]); v.move('s8a', false, [[0, n > 0 ? at(196, 2.5 * U) : gone]]); v.move('s8b', false, [[0, n > 0 ? at(424, .7 * U) : gone]]); v.move('s8c', false, [[0, n > 3 ? at(690, 2.5 * U) : gone]]); var d = at(690, .7 * U); d.y -= 2.5 * U + 2; v.move('s8d', false, [[0, n > 3 ? d : gone]]); return d; }
    var go = {}; [0, 2, 3, 5].forEach(function (n) { go[n] = function (m) { rest(n); if (n === 2 && m) [['s8a', at(196, 2.5 * U), '@two'], ['s8b', at(424, .7 * U), '@zero']].forEach(function (q) { var a = L(2, q[2], 0); v.move(q[0], true, [[0, q[1]], [a, q[1], v.OUT], [a + 300, Object.assign({}, q[1], { y: q[1].y - 22 }), v.IO], [a + 1100, q[1]]]); }); }; });
    go[1] = function (m) { rest(1); v.move('s8a', m, v.drop(at(196, 2.5 * U), L(1, '@score', 100), 620, 36)); v.move('s8b', m, v.drop(at(424, .7 * U), L(1, '@add', 100))); };
    go[4] = function (m) { var d = rest(4), a = L(4, '@add', 0); v.move('s8c', m, v.drop(at(690, 2.5 * U), a, 600, 40)); v.move('s8d', m, v.drop(d, a + 520, 560, 36)); };
    return { s: s, dy: 0, go: go };
  };

  // step 9: one divided by sixty plus the place
  S[9] = function () {
    var s = '', U = 9400, a = 1 / 62 * U, b = 1 / 66 * U, c = 1 / 61 * U, base = 498, P = { rx: -9, ry: -12 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); }, gone = { x: 700, y: 0, o: 0 };
    s += part('<rect class="hl" x="90" y="106" width="400" height="92" rx="20"/><rect class="sheet" x="96" y="112" width="388" height="80" rx="16"/>' + text(290, 164, '1 / (60 + place)', { a: 'middle', s: 'font-weight:650;font-size:34px' }), KP({ on: 1, now: ['1@divided'], wait: '@divided' })) + w.txt(96, 230, 'For each list', { on: 1, wait: '@list' }, { c: 'k' });
    s += w.paper(96, 256, 388, 226, 'R03, the right text', '#5E9698', { on: 1, now: [], wait: '@place' }) + w.row(96, 356, 388, 'Place 2', '1/62 = 0.016', { on: 2, now: ['2@two'], wait: '@gives' }) + w.row(96, 404, 388, 'Place 6', '1/66 = 0.015', { on: 2, now: ['2@six'], wait: '@six' }) + w.row(96, 452, 388, 'Together', '0.031', { on: 3, now: ['3@together'], wait: '@together' }, RIGHT);
    s += v.scene(v.shade('p9f', 620, 60, .15) + v.solid('p9a', 'place 2', 158, a, 'blue', { d: 84, fs: 27, r: 14 }) + v.solid('p9b', 'place 6', 158, b, 'violet', { d: 84, fs: 27, r: 14 }) + v.solid('p9c', 'place 1', 158, c, 'slate', { d: 84, fs: 27, r: 14 }), { on: 0 }, 'p9s', [2600, '62% 42%']);
    s += w.txt(676, 556, 'R03: two lists', { on: 2, now: [], wait: '@two' }, { a: 'middle', s: B.s }) + w.txt(960, 556, 'First on one list', { on: 4, now: [], wait: '@first' }, { a: 'middle', s: B.s }) + w.tag('0.031', 676, 146, { on: 3, now: ['3@one', '5@wins'], wait: '@point' }) + w.tag('0.016', 960, 298, { on: 4, now: ['4@half'], wait: '@half' });
    s += w.duo(96, 506, 388, 'RRF', 'Reciprocal rank fusion', { on: 6, now: ['6@rrf'], wait: '@rrf' }) + w.ltag('Rank: place', 560, 612, { on: 6, now: ['6@rank'], wait: '@rank' }) + w.ltag('Fusion: merge', 730, 612, { on: 6, now: ['6@fusion#2'], wait: '@fusion#2' });
    var A = at(676, base - a / 2), Bb = at(676, base - a - 3 - b / 2), Cc = at(960, base - c / 2);
    function rest(n) { v.move('p9f', false, [[0, { x: 826, y: base + 12, z: -70, o: n > 1 ? 1 : 0 }]]); v.move('p9a', false, [[0, n > 1 ? A : gone]]); v.move('p9b', false, [[0, n > 1 ? Bb : gone]]); v.move('p9c', false, [[0, n > 3 ? Cc : gone]]); }
    var go = {}; [0, 1, 3, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (m) { rest(2); v.move('p9a', m, v.drop(A, L(2, '@two', 100), 620, 50)); v.move('p9b', m, v.drop(Bb, L(2, '@six', 100), 620, 40)); }; go[4] = function (m) { rest(4); v.move('p9c', m, v.drop(Cc, L(4, '@first', 100))); };
    return { s: s, dy: 0, go: go };
  };
})();
