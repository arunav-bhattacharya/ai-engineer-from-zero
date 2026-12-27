/* Steps 2 to 9: what good examples need, the phrase book (one time), the export, the personal data, the agreement, the pipeline, the near copy */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd, JACK = k.CAST.Jack;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, q, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(q)); };

  S[2] = function () {
    var s = '', D = [['Quality', 'The label is right', 'mint', 4, '@quality'], ['Coverage', 'Many ways to write', 'violet', 5, '@coverage'], ['Quantity', 'Enough examples', 'sky', 6, '@quantity']], DP = function (i) { return P(474 + i * 290, 506); };
    s += w.ide(96, 106, 1088, 254, 'train.jsonl', { on: 0, now: ['2@file'] }) + [['power', 190], ['water', 232], ['phone', 274]].map(function (q, i) { return w.src(110, q[1], 1060, i + 1, '{' + C.p('"text"') + ': ' + C.s('"There\'s a penalty on my ' + q[0] + ' bill. Why?"') + ', ' + C.p('"label"') + ': ' + C.s('"late_fee"') + '}', { on: i ? 3 : 1, now: i ? [] : ['1@message', '2@one'], wait: i ? L(3, '@sentences') + i * 260 : '@message' }); }).join('') + w.src(110, 322, 1060, 0, C.c('   … 5 more, with another company'), { on: 3, now: ['3@company'], wait: '@changed' });
    s += w.who('Olivia', 186, 570, 2.1, { on: 0, now: ['1@olivia'] }) + v.scene(D.map(function (r, i) { return v.solid('d2' + i, r[0], 254, 122, r[2], { d: 76, fs: 32, r: 26, sub: r[1] }); }).join(''), { on: 0 }, 'c2', CAM);
    return { s: s, dy: 2, go: each(8, function (n, mv) { D.forEach(function (r, i) { put('d2' + i, n >= r[3] ? DP(i) : off(DP(i))); if (n === r[3]) v.move('d2' + i, mv, v.drop(DP(i), Math.max(0, L(n, r[4]) - 100), 640, 100)); }); if (n === 7) { up(mv, 'd20', DP(0), L(7, '@quality'), 60); up(mv, 'd21', DP(1), L(7, '@coverage'), 80); } }) };
  };

  // Jack in Rome, one time
  S[3] = function () {
    var s = '', R = { x: 300, y: 396, f: 1.2, U: 92, V: 60 }, F = { x: 846, y: 384, f: 1.38, U: 116, V: 76 };
    s += t.room('Study', R, o(0)) + t.thing('StudyDesk', R, 6, 4, o(0, 0, ['1@jack', '2@book', '3@he'], '4@sat'), { who: JACK, kind: 'read' }, 0, 50) + t.thing('StudyDesk', R, 6, 4, o(4, '@sat'), { who: JACK, kind: 'read' }, 0, 50).replace(/<image[^>]*>/g, '') + t.tag('Jack at home', 300, 568, o(0, 0, ['1@jack']));
    s += t.msg(96, 112, ['Where is the', 'station in Milan?'], o(3, '@said', [], '3@name'), { fill: '#DCE5F4' }) + t.msg(96, 112, ['Where is the', 'station in Turin?'], o(3, '@name', ['3@name'], '3@town'), { fill: '#DCE5F4' }) + t.msg(96, 112, ['Where is the', 'station in Naples?'], o(3, '@town', ['3@town']), { fill: '#DCE5F4' }) + t.tag('24 sentences from a book', 300, 616, o(2, '@sentences', ['2@sentences'], '3@eight')) + t.tag('24 sentences, 8 times each', 300, 616, o(3, '@eight', ['3@eight']));
    s += t.room('Cafe', F, o(0)) + t.seat(F, -4, 6, JACK, o(4, '@sat', ['4@he'])) + t.cloth(F, 12, 20, o(0, 0, [])) + t.thing('Waiter', F, 62, 10, o(4, '@waiter', ['4@waiter']), { pose: 'stand', flip: 1 }, 0, 40);
    s += t.tag('A café in Rome', 846, 612, o(0, 0, ['4@sat'])) + t.msg(960, 100, ['Quick, quick,', 'what can I get you?'], o(4, '@fast', ['4@fast']), { fill: '#F4E2DD' }) + t.tag('Not in the book', 1080, 580, o(4, '@none', ['4@none'], '5@needed')) + t.tag('Hear many people', 1080, 580, o(5, '@needed', ['5@many']));
    return { s: s, dy: 4 };
  };

  S[4] = function () {
    var s = '', Y = function (i) { return 112 + i * 124; };
    [['Jack', 'He learns what he gets', 'The small model', 'It learns what is in the file', 1, '@jack', '@model', '#7FA487'], ['The phrase book', 'Only 24 sentences', 'The training file', '24 sentences in 192 rows', 1, '@book', '@file', '#8FAFE3'], ['Eight rounds', 'The same sentence again', 'Copies', 'The same words, 8 times', 2, '@rounds', '@copies', '#BBA7DB'], ['The waiter', 'He uses other words', 'The customer', 'New words each time', 3, '@waiter', '@customer', '#CDB88E']].forEach(function (r, i) {
      var y = Y(i); s += u.duo(96, y, 474, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, '#8DA3C4') + w.ar('M586,' + (y + 47) + ' H646', [660, y + 47], { on: r[4], wait: r[6] }) + u.duo(676, y, 508, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]);
    });
    return { s: s + part(label(640, 624, 'A model cannot doubt a wrong label'), { on: 4, now: ['4@doubt'], wait: '@model' }), dy: 0 };
  };

  S[5] = function () {
    var s = '', X = 96, W = 720, RW = [['email me at sam77@example.com', 'payment_status', 'Personal data', 3, '@card', RED], ['Please pay my credit card bill', 'other', 'Wrong label', 4, '@wrong', RED], ['Hey. Turn off autopay for gas.', 'autopay', 'Copies', 5, '@copies', '#CDB88E'], ['Hi, Turn off autopay for gas.', 'autopay', '', 5, '@another', ''], ['?', 'other', 'No text', 6, '@question', '#8FA3C2']];
    s += part('<rect class="hl" x="' + (X - 6) + '" y="106" width="' + (W + 12) + '" height="458" rx="18"/><rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="446" rx="16"/><path d="M' + X + ',172 H' + (X + W) + '" stroke="#DCE5F2" stroke-width="2"/>' + text(X + 26, 151, 'Message', { c: 'k' }) + text(X + 500, 151, 'Label', { c: 'k' }), KP({ on: 1, now: ['1@export'], wait: '@needs' }));
    RW.forEach(function (r, i) { var y = 222 + i * 74; s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 36) + '" width="' + (W - 20) + '" height="56" rx="10"/>' + text(X + 26, y, r[0]) + text(X + 500, y, r[1], { s: 'font-weight:650' + (r[4] === '@wrong' ? ';fill:#8E4636' : '') }), KP({ on: 1, now: [r[3] + r[4]], wait: L(1, '@export') + i * 220 })); if (r[2]) s += u.duo(852, 112 + [0, 1, 2, 0, 3][i] * 118, 332, r[2], ['A model can repeat it', 'The team was in a hurry', 'Only the greeting is new', '', 'Nothing to learn'][i], { on: r[3], now: [r[3] + r[4]], wait: r[4] }, r[5]); });
    s += part(label(456, 602, '1,200 rows, each one needs a check'), { on: 6, now: ['6@check'], wait: '@check' }) + w.note(1184, 606, 'Fake data of the lab', { on: 1, wait: '@export' }, 'end');
    return { s: s, dy: 2 };
  };

  // step 6: fixed words take the place of the personal data
  S[6] = function () {
    var s = '', D = [['[CARD]', 'sky'], ['[ACCOUNT]', 'violet'], ['[PHONE]', 'sand'], ['[EMAIL]', 'mint']], DP = function (i) { return P(212 + i * 286, 384); }, ln = function (i, a, q, tr) { return w.src(110, 184 + i * 40, 1060, i + 1, a + ' = re.' + C.f('compile') + '(r' + C.s('"' + q + '"') + ')', { on: 1, now: ['2' + tr], wait: L(1, '@code') + i * 220 }); };
    s += w.ide(96, 106, 1088, 226, 'scrub.py', { on: 0, now: ['1@code'] }) + ln(0, 'CARD   ', '(?&lt;!\\d)(?:\\d[ -]?){11,18}\\d(?!\\d)', '@card') + ln(1, 'ACCOUNT', '\\bAC-\\d{6,10}\\b', '@account') + ln(2, 'PHONE  ', '… \\d{3}[ .-]\\d{4}(?!\\d)', '@phone') + ln(3, 'EMAIL  ', '[\\w.+-]+@[\\w-]+\\.[\\w.]+', '@email');
    s += v.scene(D.map(function (r, i) { return v.solid('d6' + i, r[0], 234, 72, r[1], { d: 52, fs: 28, r: 18 }); }).join(''), { on: 0 }, 'c6', CAM);
    s += part('<rect class="hl" x="90" y="448" width="1100" height="70" rx="18"/><rect class="sheet" x="96" y="454" width="1088" height="58" rx="16"/>' + text(122, 491, 'Before', { c: 'k' }) + text(236, 491, 'This is Mei Lin, card 4111 1111 1111 1111, mei7@example.com'), KP({ on: 1, now: ['1@personal'], wait: '@personal' }));
    s += part('<rect class="hl" x="90" y="526" width="1100" height="70" rx="18"/><rect class="sheet" x="96" y="532" width="1088" height="58" rx="16"/>' + text(122, 569, 'After', { c: 'k' }) + text(236, 569, 'This is [NAME], card [CARD], [EMAIL]', { s: 'font-weight:650' }), KP({ on: 3, now: ['4@sentence', '5@same'], wait: '@place' })) + w.note(1184, 632, 'A public test card number', { on: 1, wait: '@personal' }, 'end') + part(label(0, 624, 'The same words in the live app', null, { left: 96 }), { on: 5, now: ['5@live'], wait: '@same' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { D.forEach(function (r, i) { put('d6' + i, n >= 3 ? DP(i) : off(DP(i))); if (n === 3) v.move('d6' + i, mv, v.drop(DP(i), L(3, '@fixed') + i * 220, 620, 90)); if (n === 5) up(mv, 'd6' + i, DP(i), L(5, '@words') + i * 130, 50); }); }) };
  };

  // step 7: twenty messages, two people. 17 are equal, all with the common label
  S[7] = function () {
    var s = '', h = '', A = N(20).map(function (i) { return i === 17 ? 'f' : i === 18 ? 'a' : 'p'; }), D = N(20).map(function (i) { return i === 16 || i === 18 ? 'f' : 'p'; }), ORD = N(16).concat([19, 16, 17, 18]), COL = { p: 'sky', f: 'sand', a: 'violet' }, X = function (i) { return 236 + i * 48 + (i > 16 ? 14 : 0); }, YR = [176, 262], TP = function (r, i) { return P(X(i), YR[r], { ry: -8 }); };
    [A, D].forEach(function (row, r) { ORD.forEach(function (q, i) { h += v.solid('m7' + r + 'x' + i, '', 38, 56, COL[row[q]], { d: 36, r: 9 }); }); });
    s += v.scene(h, { on: 0 }, 'c7', CAM) + w.txt(96, 184, 'Olivia', { on: 0 }, B) + w.txt(96, 270, 'Colleague', { on: 0 }, B);
    s += w.ar('M640,322 H222', [212, 322], { on: 2, wait: '@seventeen' }, GREEN, { a: 180 }) + w.ar('M640,322 H1014', [1026, 322], { on: 2, wait: '@seventeen' }, GREEN) + part(label(620, 322, '17 of 20 are equal'), { on: 2, now: ['2@seventeen'], wait: '@agree' });
    s += [['Payment status', '#9DC0F5', 96, 3, '@common'], ['Late fee', '#E5D2A8', 330, 4, '@late'], ['Autopay', '#CDB9EA', 496, 4, '@late']].map(function (r) { return part('<rect x="' + r[2] + '" y="366" width="22" height="22" rx="6" fill="' + r[1] + '"/>' + text(r[2] + 34, 385, r[0]), KP({ on: r[3], now: [], wait: r[4] })); }).join('') + part(label(1074, 378, 'Late fee: never equal'), { on: 4, now: ['4@agree'], wait: '@agree' });
    s += [['Agreement', '85%', 96, 2, '@good', '#4C7A57', '17 of 20'], ['Kappa', '0.19', 466, 5, '@kappa', '#8E4636', '1 is perfect, 0 is luck']].map(function (r) { return part('<rect class="hl" x="' + (r[2] - 6) + '" y="420" width="358" height="172" rx="18"/><rect class="sheet" x="' + r[2] + '" y="426" width="346" height="160" rx="16"/>' + text(r[2] + 26, 466, r[0], B) + text(r[2] + 26, 526, r[1], { s: 'font-size:46px;font-weight:700;fill:' + r[5] }) + text(r[2] + 26, 564, r[6], { c: 'k' }), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); }).join('');
    s += u.duo(836, 426, 348, 'One clear rule', 'A fee question is late_fee', { on: 7, now: ['7@rule'], wait: '@rule' }, '#7FA487') + part(label(1010, 562, 'Then twenty new messages'), { on: 7, now: ['7@new'], wait: '@new' });
    return { s: s, dy: 2, go: each(8, function (n, mv) { [0, 1].forEach(function (r) { ORD.forEach(function (q, i) { var id = 'm7' + r + 'x' + i, p = TP(r, i); put(id, n >= 1 ? p : off(p)); if (n === 1) v.move(id, mv, v.drop(p, 500 + r * 900 + i * 110, 460, 60)); if (n === 4 && i > 16) up(mv, id, p, L(4, '@late') + (i - 17) * 160, 70); }); }); }) };
  };

  // step 8: the rows that are left, as layers that get shorter
  S[8] = function () {
    var s = '', X = 430, Z = .5, F = [[1200, 'sky', 1, '@rows', 'An export of the chat'], [931, 'sky', 3, '@exact', '− 269 exact copies'], [884, 'sky', 4, '@text', '− 47 no text, no label, or missed'], [579, 'sky', 5, '@near', '− 305 near copies'], [533, 'sky', 6, '@person', '− 46 to a person'], [526, 'mint', 7, '@left', '− 7 too close to a test']], Y = function (i) { return 146 + i * 84; }, FP = function (i) { return P(X, Y(i)); };
    s += v.scene(F.map(function (r, i) { return v.solid('f8' + i, r[0].toLocaleString('en-US'), r[0] * Z, 60, i < 5 ? 'sky' : 'mint', { d: 62, fs: 28, r: 16 }); }).join(''), { on: 0 }, 'c8', CAM);
    F.forEach(function (r, i) { s += part('<rect class="hl" x="778" y="' + (Y(i) - 28) + '" width="412" height="56" rx="12"/><rect class="sheet" x="784" y="' + (Y(i) - 22) + '" width="400" height="44" rx="12"/>' + text(804, Y(i) + 8, r[4], i === 0 || i === 5 ? {} : B), KP({ on: r[2], off: i ? 99 : '2@hides', now: [r[2] + r[3]], wait: r[3] })); });
    s += part('<rect class="hl" x="778" y="' + (Y(0) - 28) + '" width="412" height="56" rx="12"/><rect class="sheet" x="784" y="' + (Y(0) - 22) + '" width="400" height="44" rx="12"/>' + text(804, Y(0) + 8, 'Personal data is hidden', B), KP({ on: 2, now: ['2@hides'], wait: '@hides' }));
    s += part(label(430, 624, 'Rows that are left'), { on: 7, off: '7@four', now: ['7@left'], wait: '@left' }) + part(label(430, 624, '419 for the training, 107 for tests'), { on: 7, now: ['7@four'], wait: '@four' });
    s += w.note(784, 640, 'Real output of the lab script', { on: 3, wait: '@removes' });
    return { s: s, dy: -4, go: each(8, function (n, mv) { F.forEach(function (r, i) { put('f8' + i, n >= r[2] ? FP(i) : off(FP(i))); if (n === r[2]) { var g = Object.assign({}, FP(Math.max(0, i - 1)), {}); v.move('f8' + i, mv, i ? [[0, off(g)], [Math.max(0, L(n, r[3]) - 100), off(g)], [L(n, r[3]) + 40, g, v.IO], [L(n, r[3]) + 760, FP(i)]] : v.drop(FP(0), 200, 700, 100)); } }); if (n === 2) up(mv, 'f80', FP(0), L(2, '@hides'), 80); }) };
  };

  // step 9: runs of three words
  S[9] = function () {
    var s = '', A = ['turn off autopay', 'off autopay for', 'autopay for gas'], X = [258, 520, 782], Y1 = 262, Y2 = 440, HX = 1050, AP = function (i) { return P(X[i], Y1); }, BP = function (i) { return P(X[i], Y2); }, HP = P(HX, Y2);
    s += w.txt(96, 144, '“Turn off autopay for gas.”', { on: 1, now: [], wait: 0 }, B) + w.txt(830, 372, '“Hey. Turn off autopay for gas.”', { on: 1, now: [], wait: '@two' }, B) + w.txt(1184, 144, 'Runs of three words', { on: 2, wait: '@runs' }, { c: 'k', a: 'end' });
    s += v.scene(A.map(function (q, i) { return v.solid('a9' + i, q, 236, 80, 'sky', { d: 52, fs: 25, r: 18 }) + v.solid('b9' + i, q, 236, 80, 'sky', { d: 52, fs: 25, r: 18 }); }).join('') + v.solid('h9', 'hey turn off', 236, 80, 'sand', { d: 52, fs: 25, r: 18 }), { on: 0 }, 'c9', CAM) + X.map(function (x, i) { return part('<path d="M' + x + ',' + (Y1 + 52) + ' V' + (Y2 - 62) + '" stroke="#7FA487" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>', KP({ on: 4, wait: Math.max(0, L(4, '@same') - 300) + i * 200 })); }).join('');
    s += [['3 of 4', 'runs are the same', 96, 5, '@three', ''], ['75%', 'above the limit of 70%', 396, 5, '@seventy', ''], ['One stays', 'the other one goes', 696, 6, '@one', '']].map(function (r) { return part('<rect class="hl" x="' + (r[2] - 6) + '" y="514" width="292" height="112" rx="18"/><rect class="sheet" x="' + r[2] + '" y="520" width="280" height="100" rx="16"/>' + text(r[2] + 24, 564, r[0], { s: 'font-size:32px;font-weight:700' }) + text(r[2] + 24, 598, r[1], { c: 'k' }), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); }).join('') + part(label(1090, 570, 'Faster: MinHash'), { on: 7, now: ['7@minhash'], wait: '@minhash' });
    return { s: s, dy: 2, go: each(8, function (n, mv) { [0, 1, 2].forEach(function (i) { put('a9' + i, n >= 2 ? AP(i) : off(AP(i))); put('b9' + i, n >= 4 ? BP(i) : off(BP(i))); if (n === 2) v.move('a9' + i, mv, v.drop(AP(i), L(2, '@runs') - 200 + i * 700, 560, 90)); if (n === 3) up(mv, 'a9' + i, AP(i), Math.max(0, L(3, '@three') - 300) + i * 220, 60); if (n === 4) v.move('b9' + i, mv, v.drop(BP(i), L(4, '@message') + i * 200, 560, 60)); if (n === 5) { up(mv, 'a9' + i, AP(i), L(5, '@three') + i * 130, 60); up(mv, 'b9' + i, BP(i), L(5, '@three') + i * 130, 60); } }); put('h9', n >= 4 ? HP : off(HP)); if (n === 4) v.move('h9', mv, v.drop(HP, L(4, '@hello') , 560, 60)); }) };
  };
})();
