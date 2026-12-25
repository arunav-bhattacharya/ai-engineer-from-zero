/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.w6, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = t.KP, IO = 'ease-in-out';
  var N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; };
  t.N = N;

  // step 1: the bot knows nothing
  S[1] = function () {
    var s = '', X = 226, C = 612, W = 440, m, R = C + W - 14;
    s += part(k.halo(140, 420, 40, 19) + k.draw('Figure', 140, 420, 1.22, Object.assign({ pose: 'phone' }, k.CAST.Sam)) + label(140, 462, 'Sam'), { on: 1, now: ['1@sam', '3@he'] });
    s += part(k.win(X, 106, 340, 172, 'Bill app', 'data', '#F6EBE7'), KP({ on: 1, wait: '@app' })) + part(text(X + 22, 194, 'Electricity') + text(X + 318, 194, '$84.20', { a: 'end' }), KP({ on: 1, wait: '@app' })) + part(text(X + 22, 244, 'Sent back', { s: 'font-weight:650;fill:' + BAD }), KP({ on: 1, wait: '@back' }));
    s += part(k.hi(X + 238, 236, 88) + text(X + 318, 244, 'R03', { a: 'end', s: t.bold }), KP({ on: 2, now: ['2@r03', '5@code'], wait: '@code' }));
    s += part(k.win(C, 106, W, 400, 'Support bot') + k.input(C + 16, 444, W - 32), KP({ on: 3, wait: '@bot' })) + part(k.msg(0, 172, ['My payment came back with', 'the code R03. What is', 'the reason?'], { right: R }).s, KP({ on: 3, wait: '@what' }));
    m = k.msg(C + 14, 296, ['Your code is not in my list;', 'please contact support for', 'details about code R03.']); s += part('<rect class="hl" x="' + (C + 6) + '" y="288" width="' + (m.w + 16) + '" height="' + (m.h + 16) + '" rx="14"/>' + m.s, KP({ on: 4, now: ['4@code'], wait: '@bot' }));
    s += part(k.paper(X, 318, 340, 188, 'Help pages', '#93AB90'), KP({ on: 5, wait: '@pages' })) + part(k.hi(X + 14, 406, 312) + text(X + 26, 414, 'R03: No account found', B) + text(X + 26, 450, 'The bank could not find an') + text(X + 26, 480, 'account with that number.'), KP({ on: 5, now: ['5@exactly'], wait: '@text' }));
    s += N(5).map(function (i) { return part(k.cross(C + 24 + i * 42, 558), KP({ on: 6, wait: L(6, '@five', 0) + i * 260 })); }).join('') + part(label(0, 558, 'Five tries, no reason', null, { left: C + 222 }), { on: 6, now: ['6@nothing'], wait: '@nothing' });
    return { s: s };
  };

  // step 2: twenty texts, four places
  S[2] = function () {
    var s = '', g = function (i) { return [122 + i * 54.6, 150]; }, c = function (i) { return [150 + i * 128, 342]; }, D = 700, ids = t.MEAN, go = {};
    s += N(20).map(function (i) { return part(t.chip(g(i)[0], 150), KP({ on: 1, off: '3@code', wait: L(1, '@pages', 0) + i * 40 })) + part(t.chip(g(i)[0], 150, t.CODES[i]), KP({ on: 3, wait: '@code' })); }).join('');
    s += part(text(96, 226, '20 texts, one for each code of the bank', B), KP({ on: 3, wait: '@twenty' }));
    s += N(8).map(function (i) { return part('<rect x="' + (c(i)[0] - 34) + '" y="' + (c(i)[1] - 43) + '" width="68" height="86" rx="9" fill="' + (i < 4 ? '#EEF2F9' : 'none') + '" stroke="#B9C5DA" stroke-width="1.4"' + (i < 4 ? '' : ' stroke-dasharray="5 5"') + '/>' + text(c(i)[0], 288, i + 1, { a: 'middle', s: t.bold }), KP({ on: i < 4 ? 2 : 4, wait: i < 4 ? L(2, '@four', 0) + i * 120 : L(4, '@question', 0) + 200 })); }).join('');
    s += part('<path d="M' + (c(3)[0] + 64) + ',262 V400" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="8 6"/>', KP({ on: 2, wait: '@only' })) + part(arrow('M342,396 V434', [342, 446], NAVY, { a: 90 }), KP({ on: 2, cls: 'draw keep', wait: '@reads' })) + t.model(342, 510, .72, 'n2', { on: 2, now: ['2@model', '5@model'], wait: '@model' }, 0) + part(label(0, 510, 'The model reads four texts', null, { left: 440 }), { on: 2, off: 4, now: ['2@only'], wait: '@only' });
    s += ids.map(function (q, i) { return part('<g id="f2' + i + '">' + t.chip(0, 0, q, 0, q === 'R03') + '</g>', KP({ on: 4, wait: 0 })); }).join('');
    s += part(label(0, 440, 'The right text: place 6', null, { left: c(5)[0] - 34 }), { on: 4, now: ['4@six'], wait: '@six' }) + part(label(0, 510, 'The model never saw R03', null, { left: 440 }), { on: 5, now: ['5@never'], wait: '@never' });
    s += part(t.small(96, 622, 'Real run on our computer: search by meaning with nomic-embed-text, the model is qwen3.5:4b'), KP({ on: 3, wait: '@test' }));
    go[2] = function (mv) { k.pulse('n2', mv, [L(2, '@reads', 0)]); };
    go[4] = function (mv) { ids.forEach(function (q, i) { var a = g(t.CODES.indexOf(q)), z = c(i), T = q === 'R03' ? L(4, '@place', 0) : L(4, '@question', 0) + i * 170; k.fly('f2' + i, mv, [[0, a, 0], [T, a, 0], [T + 60, a, 1, IO], [T + 800, z, 1]]); }); };
    go[5] = function (mv) { ids.forEach(function (q, i) { k.fly('f2' + i, false, [[0, c(i), 1]]); }); k.pulse('n2', mv, [200]); };
    return { s: s, go: go };
  };

  // step 3: search by meaning. The points are the two main axes of the real numbers
  var MAP = [[-.149, -.032], [-.197, -.01], [-.209, .065], [-.217, -.024], [-.201, .081], [-.2, -.025], [-.202, .007], [-.197, 0], [-.125, -.081], [-.235, -.009], [-.198, .034], [-.177, .027], [-.165, .133], [-.15, -.011], [-.18, .021], [-.194, -.021], [-.17, .001], [-.203, -.003], [-.196, -.048], [-.123, -.122]], OTHER = [[.438, -.028], [.434, -.549], [.456, .291], [.56, -.14], [.489, .382], [.487, -.116], [.405, .031], [.419, .148]];
  S[3] = function () {
    var s = '', X = 700, xy = function (p) { return [X + 80 + (p[0] + .235) * 440, 128 + (.382 - p[1]) * 360]; }, dot = function (p, c, r) { var q = xy(p); return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="1.6"/>'; };
    s += part('<rect class="sheet" x="96" y="106" width="520" height="150" rx="10"/>' + text(120, 184, 'The bank could not find an account') + text(120, 216, 'with that number. Check the numbers.') + text(178, 148, 'No account found', B), KP({ on: 1, wait: '@compares' })) + part(k.hi(112, 140, 60) + text(120, 148, 'R03', B), KP({ on: 1, now: ['5@code', '6@exact'], wait: '@compares' }));
    s += part(arrow('M180,262 V300', [180, 312], NAVY, { a: 90 }), KP({ on: 2, cls: 'draw keep', wait: '@turns' })) + t.model(180, 372, .68, 'n3', { on: 2, now: ['2@model'], wait: '@model' }, 0) + part(arrow('M252,372 H288', [300, 372], NAVY), KP({ on: 2, cls: 'draw keep', wait: '@into' }));
    s += part(['0.038', '0.003', '−0.154'].map(function (q, i) { return '<rect x="' + (312 + i * 88) + '" y="355" width="84" height="34" rx="5" fill="#E9E3EF"/>' + text(354 + i * 88, 380, q, { a: 'middle' }); }).join('') + text(580, 380, '…'), KP({ on: 2, wait: '@list' })) + part(label(0, 428, '768 numbers', null, { left: 312 }), { on: 2, off: 5, now: ['2@numbers'], wait: '@numbers' });
    s += part('<rect class="sheet" x="' + X + '" y="106" width="490" height="396" rx="12"/>', KP({ on: 3, wait: '@texts' })) + OTHER.map(function (p, i) { return part(dot(p, '#B9B1A3', 7), KP({ on: 3, wait: L(3, '@similar', 0) + i * 90 })); }).join('') + part(text(X + 340, 172, 'Other themes', { a: 'end' }), KP({ on: 3, wait: '@similar' }));
    s += MAP.map(function (p, i) { return i === 2 ? '' : part(dot(p, t.M, 6.4), KP({ on: 4, wait: L(4, '@twenty', 0) + i * 60 })); }).join('') + part(dot(MAP[2], GREEN, 8), KP({ on: 4, wait: '@twenty' })) + part(label(0, 384, '20 bank texts, all close together', null, { left: X + 36 }), { on: 4, off: 6, now: ['4@same'], wait: '@same' });
    s += part(label(0, 466, 'The code is a small part of the text', null, { left: 96 }), { on: 5, now: ['5@small'], wait: '@small' });
    s += part(text(96, 560, 'Lost here:', B), KP({ on: 6, wait: '@lost' })) + [['Codes: R03', '@codes'], ['Names: Oak Street 12', '@names'], ['Numbers: order 48213', '@order']].map(function (q, i) { return part(label(0, 552, q[0], null, { left: [232, 405, 693][i] }), { on: 6, now: ['6' + q[1]], wait: q[1] }); }).join('');
    s += part(t.small(96, 622, 'Real numbers of nomic-embed-text, drawn on their two main axes'), KP({ on: 3, wait: '@numbers' }));
    return { s: s, go: { 2: function (mv) { k.pulse('n3', mv, [L(2, '@turns', 0)]); } } };
  };

  // step 4: search by words
  S[4] = function () {
    var s = '', x = 96, y = [268, 342, 416], W = ['My', 'payment', 'came', 'back', 'with', 'the', 'code', 'R03.', 'What', 'is', 'the', 'reason?'], z = 128, Q = [['R03', 1, 2.64, '3', '@r03'], ['payment', 8, .9, '4', '@payment'], ['bank', 20, .02, '5', '@bank']];
    s += part(k.msg(96, 112, W.join(' ')).s, KP({ on: 1, off: '2@cuts', wait: '@words' }));
    s += W.map(function (w, i) { var q = k.tw(w.replace(/[.?]/, '')) + 26, r = '<rect x="' + x + '" y="112" width="' + q + '" height="46" rx="8" fill="' + (w === 'R03.' ? '#EAF1E8' : '#fff') + '" stroke="' + (w === 'R03.' ? GREEN : '#8793AC') + '" stroke-width="1.5"/>' + text(x + q / 2, 143, w.replace(/[.?]/, ''), { a: 'middle', s: w === 'R03.' ? t.bold : '' }); x += q + 9; return part(r, KP({ on: 2, wait: '@cuts' })); }).join('');
    s += part(text(96, 214, 'Word', B), KP({ on: 2, wait: '@each' })) + part(text(262, 214, 'In how many of the 20 texts?', B), KP({ on: 2, wait: '@looks' })) + part(text(760, 214, 'Weight', B), KP({ on: 3, wait: '@weighs' }));
    s += Q.map(function (q, i) { var sq = function (n, o) { return N(20).slice(o ? n : 0, o ? 20 : n).map(function (j) { return '<rect x="' + (262 + j * 23) + '" y="' + (y[i] - 9) + '" width="18" height="18" rx="4" fill="' + (o ? '#fff' : t.W) + '" stroke="' + (o ? '#C3CAD8' : t.W) + '" stroke-width="1.3"/>'; }).join(''); };
      return part(text(96, y[i] + 8.2, q[0], B), KP({ on: +q[3], wait: q[4] })) + part(sq(q[1], 1), KP({ on: 2, wait: '@text' })) + part(sq(0, 1).split('<rect').slice(1, q[1] + 1).map(function (r) { return '<rect' + r; }).join(''), KP({ on: 2, off: q[3] + ['@only', '@eight', '@twenty'][i], wait: '@text' })) + part(sq(q[1]), KP({ on: +q[3], wait: ['@only', '@eight', '@twenty'][i] })) + part(t.bar(760, y[i], q[2] * z, i ? t.W : t.G, 34) + text(760 + Math.max(3, q[2] * z) + 14, y[i] + 8.2, q[2].toFixed(2), B), KP({ on: +q[3], wait: '@weighs' })); }).join('');
    s += part(label(0, 492, 'In few texts: a large weight', null, { left: 760 }), { on: 3, now: ['3@lot'], wait: '@lot' });
    s += part(text(96, 572, 'BM25', { s: 'font-weight:650;font-size:30px' }), KP({ on: 6, wait: '@name' })) + part(label(0, 562, 'BM: best matching', null, { left: 200 }), { on: 6, now: ['6@best'], wait: '@best' }) + part(label(0, 562, '25: its number in a long series', null, { left: 450 }), { on: 6, now: ['6@number'], wait: '@number' });
    s += part(t.small(96, 622, 'Real weights in our 20 texts'), KP({ on: 3, wait: '@weighs' }));
    return { s: s };
  };

  // step 5: a question without the right words
  S[5] = function () {
    var s = '', X = 500, WL = [['R06', '3.00'], ['R03', '2.55'], ['R07', '1.88'], ['R08', '1.41']], y = function (i) { return 200 + i * 52; };
    s += part(k.paper(96, 106, 340, 288, 'Sam’s question, by words', t.W), KP({ on: 1, wait: 0 })) + WL.map(function (q, i) { return part((i === 1 ? k.hi(110, y(i), 312) : '') + text(122, y(i) + 8.2, (i + 1) + '') + text(166, y(i) + 8.2, q[0], B) + text(360, y(i) + 8.2, q[1], { a: 'end' }) + (i === 1 ? k.tick(396, y(i)) : ''), KP({ on: 1, now: i === 1 ? ['1@two'] : [], wait: i === 1 ? '@right' : 300 + i * 160 })); }).join('');
    s += part(label(0, 126, 'No code in the question', null, { left: X }), { on: 2, now: ['2@not'], wait: '@not' }) + part(k.msg(X, 164, 'Did you cancel it yourselves?', { fill: '#DCE5F4' }).s, KP({ on: 3, wait: '@did' }));
    s += part('<rect class="sheet" x="' + X + '" y="236" width="560" height="104" rx="10"/>' + text(X + 24, 276, 'R06: Returned at our request', B) + text(X + 24, 312, 'We asked the bank to send the payment back.'), KP({ on: 4, wait: '@right' }));
    s += part(label(0, 384, 'No word is the same', null, { left: X }), { on: 5, now: ['5@share'], wait: '@share' }) + part(text(X, 448, 'Search by words', B) + k.cross(X + 260, 440) + text(X + 290, 448, 'Not found'), KP({ on: 5, wait: '@search' })) + part(text(X, 500, 'Search by meaning', B) + '<circle cx="' + (X + 260) + '" cy="492" r="15" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/><g transform="translate(' + (X + 259) + ' 492) scale(.72)">' + k.tick(0, 0) + '</g>' + text(X + 290, 500, 'Place 4'), KP({ on: 6, wait: '@meaning' }));
    s += part(label(0, 566, 'Words miss the meaning', null, { left: 96 }), { on: 7, now: ['7@blind'], wait: '@blind' }) + part(label(0, 566, 'Meaning misses the code', null, { left: X }), { on: 7, now: ['7@other'], wait: '@other' });
    return { s: s };
  };

  // step 6: the tap at home
  S[6] = function () {
    var s = '', X = 742, Y = 400, sp = t.at.apply(0, PRO.SPOUT), p = t.at(-34, 8);
    s += t.kitchen({ on: 1, wait: 0 }) + t.drop('d6', sp[0], sp[1], .8, { on: 1, wait: 0 }) + part(k.halo(p[0], p[1], 30, 15) + k.draw('Figure', p[0], p[1], t.F, k.CAST.Sam), { on: 1, off: 4, now: ['1@sam'], wait: 0 }) + part(k.halo(p[0], p[1], 30, 15) + k.draw('Figure', p[0], p[1], t.F, Object.assign({ pose: 'phone' }, k.CAST.Sam)), { on: 4, now: ['4@his', '6@he'], wait: 0 }) + part(label(0, 520, 'Sam', [p[0], p[1]], { left: 270, from: [p[0], 500] }), { on: 1, off: 6, now: ['1@sam'], wait: '@sam' });
    s += part(k.draw('BigTap', X, Y, 1, {}), { on: 2, now: ['2@tap'], wait: '@tap' }) + part(k.draw('TapPart', X, Y - 66, 1, { s: .98 }), KP({ on: 2, wait: '@part' })) + t.drop('b6', X + 150, Y - 100, 1.5, { on: 2, wait: '@drips' }) + part(label(0, 520, 'The old part', [X, Y - 90], { left: 660, from: [X, 500] }), { on: 2, off: 5, now: ['2@part'], wait: '@old' });
    s += part(t.near(1080, 330, 1.5, '5831', 0), { on: 3, off: '4@lime', now: ['3@number'], wait: '@part' }) + part(label(1080, 384, 'Its number', null), { on: 3, off: 4, now: ['3@number'], wait: '@number' });
    s += part('<rect x="988" y="122" width="184" height="292" rx="20" fill="#2F3A52"/><rect x="998" y="140" width="164" height="256" rx="6" fill="#EEF2F9"/>' + t.near(1080, 346, 1.5, '5831', 1), KP({ on: 4, wait: '@lime' })) + part(label(1080, 446, '5  8  ?  ?', null), { on: 4, now: ['4@five', '6@half'], wait: '@five' });
    s += part(label(0, 520, 'It holds the water back', [X, Y - 90], { left: 660, from: [X, 500] }), { on: 5, now: ['5@holds'], wait: '@holds' }) + part(label(0, 520, 'To the hardware store', null, { left: 200 }), { on: 6, now: ['6@store'], wait: '@store' }) + part(arrow('M490,520 H532', [544, 520], NAVY), KP({ on: 6, cls: 'draw keep', wait: '@store' }));
    var dr = function (n) { return function (mv) { t.drip('d6', mv, 21, n); if (n) t.drip('b6', mv, 118, n); }; };
    return { s: s, go: { 1: function (mv) { t.drip('d6', mv, 21, 3); }, 2: dr(3), 3: dr(2), 4: dr(4), 5: dr(3), 6: dr(3) } };
  };

  // the two lists, one line each. X: left edge, w: width
  function list(X, w, head, c, h, o) { return part(k.paper(X, 106, w, h, head, c), KP(o)); }
  t.list = list; t.ly = function (i) { return 206 + i * 66; };

  // step 7: the computer of the store
  S[7] = function () {
    var s = '', X = 700, y = t.ly;
    s += t.store({ on: 1, wait: 0 }) + t.counter({ on: 1, wait: 0 }) + t.screen({ on: 1, off: 3, now: ['1@screen'], wait: 0 }) + t.screen({ on: 3, now: ['3@lists', '5@computer'], wait: 0 }, { on: 4 }) + t.sam(-86, -10, { pose: 'raise' }, { on: 1, now: ['2@sam'], wait: 0 }) + t.tag('A screen for customers', -52, 14, 62, 180, { on: 1, off: 6, now: ['1@search'], wait: '@screen' });
    s += list(X, 470, 'The computer', t.W, 372, { on: 2, wait: '@computer' }) + part('<rect x="' + (X + 300) + '" y="122" width="146" height="36" rx="8" fill="#EEF2F9"/>' + text(X + 373, 148, '5 8', { a: 'middle', s: t.bold }), KP({ on: 2, wait: '@five' }));
    s += t.COMP.map(function (a, i) { return part((i === 0 || i === 2 ? k.hi(X + 14, y(i), 442) : '') + t.item(X + 30, y(i), a), KP({ on: 3, now: i === 0 ? ['4@first'] : i === 2 ? ['4@garden'] : [], wait: L(3, '@four', 0) + i * 260 })); }).join('');
    s += part(label(0, 520, 'It compares only digits', null, { left: X }), { on: 5, now: ['5@not', '6@digits'], wait: '@not' }) + part(label(0, 520, 'It does not know about the drip', null, { left: 180 }), { on: 6, now: ['6@never'], wait: '@never' });
    return { s: s };
  };

  // step 8: the clerk
  S[8] = function () {
    var s = '', X = 700, y = t.ly;
    s += t.store({ on: 1, wait: 0 }) + t.screen({ on: 1, wait: 0 }, { on: 4 }) + t.counter({ on: 1, off: 3, now: ['1@clerk'], wait: 0 }) + t.counter({ on: 3, now: ['3@she', '5@she'], wait: 0 }, { part: 3 }) + t.sam(12, -10, { pose: 'hold' }, { on: 1, now: ['1@sam', '2@he'], wait: 0 }) + t.tag('The clerk', 34, 42, 62, 420, { on: 1, now: ['1@clerk'], wait: '@clerk' });
    s += part(k.msg(X, 112, 'It has one handle.', { fill: '#DCE5F4' }).s, KP({ on: 2, off: 3, wait: '@one' })) + part(k.msg(X, 170, 'Water drips from the end.', { fill: '#DCE5F4' }).s, KP({ on: 2, off: 3, wait: '@water' }));
    s += list(X, 470, 'The clerk', t.M, 306, { on: 3, wait: '@names' }) + t.WOMAN.map(function (a, i) { return part(t.item(X + 30, y(i), a, { no: 0 }) + text(X + 446, y(i) + 8.2, 'stops a drip', { a: 'end' }), KP({ on: 3, wait: L(3, '@three', 0) + i * 300 })); }).join('');
    s += part(label(0, 452, 'All three fit the problem', null, { left: X }), { on: 4, now: ['4@three'], wait: '@three' }) + part(label(0, 520, 'Which one is in his tap?', null, { left: X }), { on: 5, now: ['5@which'], wait: '@which' });
    return { s: s };
  };
})();
