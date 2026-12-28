/* Steps 2 to 11: the task, taxi or car (steps 3 and 4 only), the weights, open source or not, the license, the quality, the data, the cost, the future. */
(function () {
  var k = KIT, S = k.S, t = k.h7, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var NET = function (id, zz) { return '<svg class="a" style="left:-110px;top:-95px;overflow:visible;transform:translateZ(' + zz + 'px) scale(.8)" width="220" height="190" viewBox="-110 -95 220 190">' + k.net(id) + '</svg>'; };
  var R = { rx: -10, ry: -12 }, at = function (x, y, m) { return Object.assign({ x: x, y: y }, R, m); };

  // step 2: the task and the two ways
  S[2] = function () {
    var s = '', X = 254, W = 450, X2 = 728, V = 456;
    s += w.who('Kate', 150, 350, 2, { on: 0, now: ['1@kate', '4@she'] });
    s += w.issue(X, 106, W, 126, 'A summary for each dispute', 77, { on: 2, now: ['2@tool'], wait: '@needs' }, { repo: 'support / dispute-tool', by: 'for the support team' });
    s += w.paper(X, 256, W, 226, 'Notes of a dispute', '#8793AC', { on: 2, now: ['2@notes'], wait: '@notes' }) + w.row(X, 354, W, 'Customer', 'Ana Ruiz', { on: 3, now: ['3@names'], wait: '@names' }, w.BAD) + w.txt(X + 24, 402, 'Paid $62.40 at a store on May 3.', { on: 2, wait: '@reads' }) + w.txt(X + 24, 438, 'Says: I did not buy this.', { on: 2, wait: '@reads' });
    s += w.card(X, 506, W, ['Summary', 'Amount, date, wish of the customer'], { on: 2, now: ['2@summary'], wait: '@summary' }, GREEN);
    s += w.card(X2, 112, V, ['One: call a vendor', 'Send each text, pay for each call'], { on: 5, now: ['5@vendor', '5@pay'], wait: '@send' }, NAVY) + w.card(X2, 232, V, ['Two: download a model', 'Run it on your own computer'], { on: 6, now: ['6@download', '6@run'], wait: '@download' }, GREEN) + w.note(X, 634, 'Invented name and numbers', { on: 3, wait: '@names' });
    return { s: s, dy: 6 };
  };

  // step 3: a taxi, or a car of her own
  S[3] = function () {
    var C = { x: 392, y: 380, f: 1.42 }, a = function (u, z1) { return t.at(C, u, z1); }, tx = a(-98, 26), far = a(-132, 26), own = a(104, 26), kp = a(24, -32), X = 760, W = 424;
    var s = t.pic('StopStreet', C.x, C.y, C.f, { on: 0 }) + '<g id="tx3">' + t.pic('Taxi', tx[0], tx[1], 1.42, { on: 0, now: ['2@taxi'] }, {}, [54, 26]) + '</g>' + t.pic('Car', own[0], own[1], 1.42, { on: 0, now: ['3@car'] }, { c: 'blue' }, [54, 26]) + part(k.halo(kp[0], kp[1], 38, 18) + k.draw('Figure', kp[0], kp[1], 1.36, Object.assign({}, k.CAST.Kate)), KP({ on: 0, now: ['1@kate'] })) + t.tag('Kate', kp[0] - 10, kp[1] + 84, { on: 0, now: ['1@kate'] });
    s += t.tag('Taxi', tx[0], tx[1] - 108, { on: 2, now: ['2@taxi'], wait: '@taxi' }) + t.tag('Her own car', 610, 330, { on: 3, now: ['3@own'], wait: '@own' }) + t.tag('No paid passengers', 560, 616, { on: 5, now: ['5@passengers'], wait: '@may' });
    s += w.card(X, 112, W, ['She pays for each ride', 'The driver knows where she goes'], { on: 2, now: ['2@pays', '2@driver'], wait: '@pays' }, NAVY) + w.card(X, 230, W, ['She holds the key', 'Nobody else knows the way'], { on: 3, now: ['3@key', '3@nobody'], wait: '@key' }, GREEN) + w.card(X, 348, W, ['She pays for the garage', 'And for the repairs'], { on: 4, now: ['4@garage', '4@repairs'], wait: '@garage' }, BAD) + w.card(X, 466, W, ['The papers say what is allowed', 'Not each car may take paid guests'], { on: 5, now: ['5@papers', '5@paid'], wait: '@papers' }, NAVY);
    // the taxi comes to her, the key of her own car goes into her hand, and the papers of the car come
    var E = 'cubic-bezier(.45,0,.3,1)', hand = [kp[0] + 26, kp[1] - 50], door = [own[0] - 20, own[1] - 40], off = [far[0] - tx[0], far[1] - tx[1]], go = {};
    s += part('<g id="ky3">' + k.draw('Keys', hand[0], hand[1], .85) + '</g>', KP({ on: 3, wait: '@holds' })) + part(k.draw('Sheet', own[0] + 74, own[1] - 62, 1, { c: '#C07F6E' }), KP({ on: 5, wait: '@papers' }));
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { var u = L(2, '@taxi', 0); k.fly('tx3', mv && n === 2, n < 2 ? [[0, off, 1]] : n > 2 || !mv ? [[0, [0, 0], 1]] : [[0, off, 1], [u, off, 1, E], [u + 1000, [0, 0], 1]]); var h = L(3, '@holds', 0), dk = [door[0] - hand[0], door[1] - hand[1]]; k.fly('ky3', mv && n === 3, n === 3 && mv ? [[0, dk, 1], [h + 150, dk, 1, E], [h + 850, [0, 0], 1]] : [[0, [0, 0], 1]]); }; });
    return { s: s, go: go };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['The taxi', 'A closed model', 'With the vendor, pay for each call', 2, '@taxi', '@closed', 'llm'], ['Her own car', 'A model with open weights', 'She downloads it and runs it', 3, '@car', '@model', 'llm'], ['The key', 'The file with the weights', 'Who has it can run the model', 4, '@key', '@file', 'package'], ['The papers of the car', 'The license', 'It says what is allowed', 4, '@papers', '@license', 'document']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'On her way to work', B) + text(M + 40, Y + 35, 'The AI model', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.known(r[6], M + 504, y + 49, 40), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: one model can be much weaker', null, { left: X }), { on: 5, now: ['5@weaker'], wait: '@weaker' });
    return { s: s, dy: 6 };
  };

  // step 5: the weights come to the laptop, the cable goes away, and the answer still comes. With the vendor, only texts travel
  S[5] = function () {
    var s = '', LAP = at(300, 268), TX = at(966, 268), NU = at(652, 268), WT = at(300, 262, { z: -34 }), VEN = at(980, 268), VW = at(980, 262, { z: -34 });
    s += part(label(300, 418, 'Your computer'), { on: 0, now: ['2@laptop'] }) + part(label(980, 418, 'The vendor'), { on: 6, now: ['6@vendor'], wait: '@closed' });
    s += part(label(300, 134, 'Network off'), { on: 5, off: 6, now: ['5@network'], wait: '@network' });
    s += w.card(85, 474, 430, ['Weights', '4 billion numbers, from the training'], { on: 1, now: ['1@weights', '2@billion'], wait: '@weights' }, VIO) + w.card(541, 474, 300, ['You have the weights', 'You can run the model'], { on: 4, now: ['4@weights', '4@run'], wait: '@have' }, GREEN) + w.card(867, 474, 317, ['The weights stay there', 'Only texts travel'], { on: 6, now: ['6@text', '6@stay'], wait: '@text' }, NAVY);
    s += w.note(85, 602, 'qwen3.5:4b: 4.5 billion numbers', { on: 2, wait: '@billion' });
    // sentence 3: the text becomes numbers, and the numbers go to the weights
    s += part(label(300, 134, 'Ollama'), { on: 3, off: 4, now: ['3@ollama'], wait: '@ollama' }) + w.ar('M862,268 H800', [786, 268], { on: 3, off: 4, wait: '@into' }, NAVY, { a: 180 }) + w.ar('M516,268 H470', [456, 268], { on: 3, off: 4, wait: '@uses' }, NAVY, { a: 180 });
    s += v.scene(v.glass('l5', 250, 196, '', { d: 112, r: 28, e: 8, step: 5 }) + v.solid('w5', k.signed('package', 'Weights', 28), 184, 92, 'violet', { d: 54, fs: 30 }) + v.solid('q5', k.signed('question', 'Question', 26), 176, 58, 'sky', { d: 32, fs: 27 }) + v.solid('a5', k.signed('answer', 'Answer', 26), 164, 58, 'mint', { d: 32, fs: 27 }) + v.glass('g5', 250, 196, '', { d: 112, r: 28, e: 8, step: 5 }) + v.solid('u5', k.signed('package', 'Weights', 28), 184, 92, 'violet', { d: 54, fs: 30 }) + v.solid('p5', 'Text', 128, 58, 'sky', { d: 32, fs: 27 }) + v.solid('b5', k.signed('answer', 'Answer', 26), 164, 58, 'mint', { d: 32, fs: 27 }) + v.solid('t5', 'Your text', 170, 62, 'sky', { d: 32, fs: 27 }) + v.solid('n5', '318 · 42 · 977', 236, 62, 'sand', { d: 32, fs: 27 }), { on: 0 }, 'q5c', d.CAM);
    var set = function (n) { put('t5', n === 3, TX); put('n5', n === 3, NU); put('l5', 1, LAP); put('w5', n >= 1, WT); put('q5', 0, at(560, 232)); put('a5', n === 5, at(560, 312)); put('g5', n >= 6, VEN); put('u5', n >= 6, VW); put('p5', n >= 6, at(640, 224)); put('b5', n >= 6, at(640, 316)); };
    return { s: s, dy: 6, go: d.go(6, set, {
      1: function () { v.move('l5', true, [[0, at(300, 268, { ry: -50, z: -160 }), v.OUT], [1000, LAP]]); var a = L(1, '@weights', 0); v.move('w5', true, [[0, at(760, 180, { s: .001 })], [a, at(760, 180, { s: .001 }), v.OUT], [a + 360, at(700, 190), v.IO], [a + 1100, at(470, 160, { z: 60 }), v.IO], [a + 1700, WT]]); },
      3: function () { v.move('t5', true, v.drop(TX, L(3, '@your', 0), 620, 90)); var a = L(3, '@numbers', 0); v.move('n5', true, [[0, at(690, 268, { s: .001 })], [a, at(690, 268, { s: .001 }), v.OUT], [a + 600, NU]]); hop('w5', WT, L(3, '@weights', 0), 14); },
      4: function () { [['t5', TX], ['n5', NU]].forEach(function (q) { v.move(q[0], true, [[0, q[1]], [260, none(q[1])]]); }); },
      5: function () { var a = L(5, '@ask', 0), b = Math.max(a + 1300, L(5, '@answer', 0)); v.move('q5', true, [[0, at(600, 232, { s: .001 })], [a, at(600, 232, { s: .001 }), v.OUT], [a + 260, at(590, 232), v.IO], [a + 950, at(330, 262, { z: -20, s: .6 }), 'ease-in'], [a + 1100, at(320, 262, { z: -20, s: .001 })]]); v.move('a5', true, [[0, at(320, 262, { z: 10, s: .001 })], [b, at(320, 262, { z: 10, s: .001 }), v.OUT], [b + 180, at(340, 270, { z: 30, s: .6 }), v.IO], [b + 850, at(560, 312)]]); },
      6: function () { v.move('g5', true, v.slide(VEN, 200, 700, 240)); v.move('u5', true, v.slide(VW, 200, 700, 240)); var a = L(6, '@text', 0), b = a + 1200; v.move('p5', true, [[0, at(420, 224, { s: .001 })], [a, at(420, 224, { s: .001 }), v.OUT], [a + 240, at(450, 224), v.IO], [a + 1000, at(640, 224)]]); v.move('b5', true, [[0, at(880, 316, { s: .001 })], [b, at(880, 316, { s: .001 }), v.OUT], [b + 240, at(850, 316), v.IO], [b + 1000, at(640, 316)]]); }
    }) };
  };

  // step 6: three things that open source asks for. Most free models give one
  S[6] = function () {
    var s = '', N = ['Weights', 'Code', 'Training data'], SG = ['package', 'source', 'database'], X = [220, 640, 1060], P = function (i, m) { return at(X[i], 252, m); }, B1 = function (i, m) { return at(X[i], 266, m); };
    s += w.card(464, 190, 352, ['A free model', 'You can download it'], { on: 1, off: '2@three', now: ['1@model'], wait: '@each' }, VIO) + t.tag('Open source?', 640, 134, { on: 1, off: '2@three', now: ['1@open'], wait: '@open' });
    s += part(label(640, 134, 'Open source for AI: three things'), { on: 2, now: ['2@three', '2@rule'], wait: '@three' });
    s += X.map(function (x, i) { return part(k.small(x, 396, ['The numbers', 'To train and to run', 'Enough facts to build it again'][i], 'middle'), KP({ on: 3, wait: ['@weights', '@code', '@information'][i] })); }).join('');
    s += w.card(85, 444, 352, ['Most free models', 'Only the weights'], { on: 4, now: ['4@most', '4@only'], wait: '@most' }, BAD) + w.card(464, 444, 352, ['Like a program', 'You run it, no source code'], { on: 5, now: ['5@program', '5@source'], wait: '@program' }, NAVY) + w.card(843, 444, 341, ['The right name', 'Open weights'], { on: 6, now: ['6@open'], wait: '@name' }, GREEN);
    s += w.note(85, 574, 'Open Source AI Definition 1.0, from the Open Source Initiative', { on: 2, wait: '@rule' });
    s += v.scene(N.map(function (q, i) { return v.glass('g6' + i, 270, 172, '', { d: 108, r: 26, e: 8, step: 6 }) + v.solid('t6' + i, k.signed(SG[i], q, 28), 226, 92, i ? 'sky' : 'violet', { d: 50, fs: 28 }); }).join(''), { on: 0 }, 'q6c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { N.forEach(function (q, i) { put('g6' + i, n >= 2, B1(i)); put('t6' + i, n === 3 || n > 3 && !i, P(i, { z: -30 })); }); }, {
      2: function () { N.forEach(function (q, i) { v.move('g6' + i, true, v.drop(B1(i), L(2, '@three', 0) + i * 240, 480, 150)); }); },
      3: function () { ['@weights', '@code', '@information'].forEach(function (q, i) { v.move('t6' + i, true, v.drop(P(i, { z: -30 }), L(3, q, 0), 460, 190)); }); },
      4: function () { var a = L(4, '@only', 0); [1, 2].forEach(function (i) { var A = P(i, { z: -30 }); v.move('t6' + i, true, [[0, A], [a + i * 160, A, 'ease-in'], [a + i * 160 + 420, P(i, { y: 110, z: -30 }), 'ease-in'], [a + i * 160 + 520, P(i, { y: 90, z: -30, s: .001 })]]); }); }
    }) };
  };

  // step 7: three licenses
  S[7] = function () {
    var s = '', X = 85, W = 1099, M = 440, Y = 106, H = 104, Q = [['Apache 2.0', 'Change it, sell it', 'Keep the notices', 2, '@apache', '@notices', 1], ['Llama 4 license', 'Show “Built with Llama”', 'More than 700 million users: ask Meta', 3, '@llama', '@show', 1], ['Only for research', 'No paid product', 'Read this before you build', 5, '@other', '@paid', 0]];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 3 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'License', B) + text(M, Y + 35, 'What it says', B), KP({ on: 0 }));
    Q.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '') + part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 20) + '" width="300" height="64" rx="9"/>' + text(X + 28, y + 60, r[0], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + part('<rect class="hl" x="' + (M - 18) + '" y="' + (y + 9) + '" width="640" height="86" rx="9"/>' + (r[6] ? k.tick : k.xmark)(M + 8, y + 36) + text(M + 34, y + 45, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: i === 1 ? '@show' : r[4] })) + w.txt(M + 34, y + 79, r[2], { on: i === 1 ? 4 : r[3], now: [], wait: i === 1 ? '@big' : r[5] }, { c: 'k' }); });
    s += w.card(X, 498, W, ['Read the license before the first line of code', 'Not before the first sale'], { on: 6, now: ['6@read', '6@first'], wait: '@read' }, NAVY);
    return { s: s, dy: 6 };
  };

  // step 8: the best open model stands four months behind the best closed one; then the average falls apart
  S[8] = function () {
    var s = '', X0 = 170, U = 150, mx = function (m) { return X0 + m * U; };
    s += part('<path d="M120,330 H1160" stroke="#B9C5DA" stroke-width="3" stroke-linecap="round"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (m) { return '<path d="M' + mx(m) + ',322 v16" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' + k.small(mx(m), 366, ['', '1', '2', '3', '4', '5', '6'][m], 'middle'); }).join('') + k.small(1160, 366, 'months', 'end'), KP({ on: 1, wait: 0 }));
    s += part(label((mx(1) + mx(5)) / 2, 134, 'About 4 months'), { on: 3, now: ['3@four'], wait: '@four' }) + part('<path d="M' + mx(1) + ',164 H' + mx(5) + ' M' + mx(1) + ',154 v20 M' + mx(5) + ',154 v20" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 3, wait: '@four' }));
    s += w.card(85, 410, 352, ['Short summaries', 'The difference is often small'], { on: 5, now: ['5@summary', '5@small'], wait: '@small' }, GREEN) + w.card(459, 410, 352, ['Very long texts', 'Open models are weaker'], { on: 4, now: ['4@long'], wait: '@long' }, BAD) + w.card(832, 410, 352, ['Agents with many steps', 'Open models are weaker'], { on: 4, now: ['4@agents'], wait: '@agents' }, BAD);
    s += part(label(640, 552, 'For your own task: only a test can tell'), { on: 6, now: ['6@test'], wait: '@test' }) + w.note(85, 606, 'Epoch AI, May 2026, on average', { on: 2, wait: '@measured' });
    s += v.scene(v.solid('o8', k.signed('llm', 'Best open', 28), 216, 84, 'mint', { d: 46, fs: 28 }) + v.solid('c8', k.signed('llm', 'Best closed', 28), 226, 84, 'blue', { d: 46, fs: 28 }), { on: 0 }, 'q8c', d.CAM);
    var O = at(mx(1), 256), C1 = at(mx(5), 256);
    return { s: s, dy: 6, go: d.go(6, function (n) { put('o8', n >= 3, O); put('c8', n >= 3, C1); }, { 3: function () { var a = L(3, '@best', 0); v.move('c8', true, v.slide(C1, a + 500, 900, -500)); v.move('o8', true, v.slide(O, a, 700, -160)); } }) };
  };

  // step 9: one note with a name goes two ways
  S[9] = function () {
    var s = '', N0 = at(222, 262), V1 = at(1040, 190), I1 = at(1040, 400), MV = function (y) { return at(1036, y - 4, { z: -30, s: .78 }); };
    s += part('<path d="M640,120 V540" stroke="#B9C5DA" stroke-width="3" stroke-dasharray="10 9" stroke-linecap="round"/>', KP({ on: 2, wait: 0 })) + part(k.small(620, 140, 'Your company', 'end'), KP({ on: 2, wait: 0 })) + part(k.small(660, 140, 'Outside'), KP({ on: 2, wait: 0 }));
    s += part(label(1040, 296, 'Vendor'), { on: 2, now: ['2@leaves'], wait: '@closed' }) + part(label(462, 526, 'Your computer'), { on: 4, now: ['4@computer'], wait: '@local' }) + part(label(204, 340, 'A note with a name'), { on: 1, now: ['1@note', '1@name'], wait: '@note' });
    s += w.card(720, 344, 464, ['Many vendors: no training on it', 'But they can keep it for some weeks'], { on: 3, now: ['3@train', '3@keep'], wait: '@train' }, BAD);
    s += w.card(720, 454, 464, ['With a local model', 'The note stays inside'], { on: 4, now: ['4@stays'], wait: '@stays' }, GREEN) + part(label(640, 590, 'Ask the person for data before the first real text'), { on: 5, now: ['5@ask', '5@before'], wait: '@ask' });
    s += v.scene(v.solid('n9', 'Ana Ruiz', 170, 84, 'sand', { d: 34, fs: 28 }) + v.glass('g9', 230, 170, '', { d: 100, r: 26, e: 8, step: 5 }) + v.solid('m9', 'Ana Ruiz', 170, 84, 'clay', { d: 34, fs: 28 }) + v.glass('h9', 230, 170, '', { d: 100, r: 26, e: 8, step: 5 }) + v.solid('k9', 'Ana Ruiz', 170, 84, 'mint', { d: 34, fs: 28 }), { on: 0 }, 'q9c', d.CAM);
    var LOC = at(462, 398), INL = at(460, 394, { z: -30, s: .78 });
    return { s: s, dy: 6, go: d.go(5, function (n) { put('n9', n >= 1, N0); put('g9', n >= 2, V1); put('m9', n >= 2, MV(190)); put('h9', n >= 4, LOC); put('k9', n >= 4, INL); }, {
      1: function () { v.move('n9', true, v.drop(N0, L(1, '@note', 0), 460, 160)); },
      2: function () { v.move('g9', true, v.slide(V1, L(2, '@closed', 0), 700, 240)); var a = Math.max(L(2, '@closed', 0) + 700, L(2, '@leaves', 0) - 300); v.move('m9', true, [[0, at(222, 262, { z: 1, s: .001 })], [a, at(222, 262, { z: 1, s: .001 })], [a + 1, at(222, 262, { z: 1 }), v.IO], [a + 700, at(560, 220, { z: 60 }), v.IO], [a + 1400, MV(190)]]); },
      4: function () { var b = L(4, '@local', 0), a = Math.max(b + 700, L(4, '@stays', 0) - 200); v.move('h9', true, v.drop(LOC, b, 480, 160)); v.move('k9', true, [[0, at(222, 262, { z: 1, s: .001 })], [a, at(222, 262, { z: 1, s: .001 })], [a + 1, at(222, 262, { z: 1 }), v.IO], [a + 900, INL]]); }
    }) };
  };

  // step 10: two lines that meet at about three million messages
  S[10] = function () {
    var s = '', x0 = 180, y0 = 470, ux = 118, uy = 280 / 3000, X = function (m) { return x0 + m * ux; }, Y = function (c) { return y0 - c * uy; }, me = 2.92;
    s += part('<path d="M' + x0 + ',130 V' + y0 + ' H760" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' + [1000, 2000, 3000].map(function (c) { return '<path d="M' + x0 + ',' + Y(c) + ' H760" stroke="#E3E7EF" stroke-width="1.6"/>' + k.small(x0 - 14, Y(c) + 7, '$' + c / 1000 + ',000', 'end'); }).join('') + [1, 2, 3, 4].map(function (m) { return k.small(X(m), y0 + 30, m + ' million', 'middle'); }).join('') + k.small(470, y0 + 66, 'Messages in a month', 'middle'), KP({ on: 1, wait: 0 }));
    s += part('<path d="M' + x0 + ',' + y0 + ' L' + X(4.6) + ',' + Y(2300) + '" fill="none" stroke="#C07F6E" stroke-width="5" stroke-linecap="round"/>', { on: 1, cls: 'draw keep', now: ['1@grows'], wait: '@grows' }) + part(text(X(4.6) - 6, Y(2300) - 18, 'Vendor', { a: 'end', s: w.bold }), KP({ on: 1, wait: '@grows' }));
    s += part('<path d="M' + x0 + ',' + Y(1460) + ' H' + X(4.8) + '" fill="none" stroke="#4F83D9" stroke-width="5" stroke-linecap="round"/>', { on: 2, cls: 'draw keep', now: ['2@same'], wait: '@costs' }) + part(text(x0 + 16, Y(1460) - 14, 'Rented computer', B), KP({ on: 2, wait: '@costs' }));
    s += part('<circle cx="' + X(me) + '" cy="' + Y(1460) + '" r="11" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/><path d="M' + X(me) + ',' + (Y(1460) + 14) + ' V' + y0 + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6"/>', KP({ on: 4, wait: '@meet' }));
    s += w.paper(800, 112, 384, 170, 'Example prices', '#8793AC', { on: 3, now: ['3@example'], wait: '@example' }) + w.row(800, 212, 384, '1 million tokens', '$1', { on: 3, now: ['3@dollar'], wait: '@dollar' }) + w.row(800, 256, 384, 'The computer, 1 hour', '$2', { on: 3, now: ['3@hour'], wait: '@two' });
    s += w.card(800, 304, 384, ['They meet', 'About 3 million messages'], { on: 4, now: ['4@meet', '4@three'], wait: '@meet' }, NAVY) + w.card(800, 414, 384, ['Fewer messages', 'The vendor is cheaper'], { on: 5, now: ['5@below'], wait: '@below' }, '#C07F6E') + w.card(800, 524, 384, ['More messages', 'Your server, if somebody runs it'], { on: 6, now: ['6@above', '6@somebody'], wait: '@above' }, '#4F83D9') + w.note(180, 586, '500 tokens in each message', { on: 3, wait: '@tokens' });
    return { s: s, dy: 6 };
  };

  // step 11: the service of the vendor closes, the file stays
  S[11] = function () {
    var s = '', G = at(330, 256), GW = at(326, 252, { z: -34 }), D1 = at(950, 256), DW = at(946, 252, { z: -34 });
    s += part(label(330, 396, 'At the vendor'), { on: 2, now: ['2@vendor'], wait: 0 }) + part(label(950, 396, 'On your disk'), { on: 4, now: ['4@disk'], wait: '@weights' }) + part(label(330, 134, 'December 2026: stopped'), { on: 3, now: ['3@december'], wait: '@stopped' });
    s += w.card(85, 448, 536, ['A vendor can stop a service', 'Then you must move'], { on: 2, now: ['2@stop', '2@move'], wait: '@stop' }, BAD) + w.card(648, 448, 536, ['Your file stays, and does not change', 'But nobody repairs it for you'], { on: 4, now: ['4@stay', '5@nobody'], wait: '@stay' }, GREEN) + part(label(916, 588, 'A better model: a new download, a new test'), { on: 5, now: ['5@better', '5@download'], wait: '@better' }) + w.note(85, 594, 'OpenAI: training of your own version', { on: 3, wait: '@openai' });
    s += v.scene(v.glass('g11', 270, 190, '', { d: 112, r: 28, e: 8, step: 5 }) + v.solid('w11', k.signed('llm', 'Your version', 26), 222, 88, 'violet', { d: 50, fs: 27 }) + v.solid('x11', k.signed('llm', 'Your version', 26).replace(k.known('llm', 0, 0, 24), k.known('llm', 0, 0, 24, { state: 'dead' })), 222, 88, 'clay', { d: 50, fs: 27 }) + v.glass('h11', 270, 190, '', { d: 112, r: 28, e: 8, step: 5 }) + v.solid('u11', k.signed('package', 'Weights', 28), 188, 88, 'mint', { d: 50, fs: 29 }), { on: 0 }, 'q11c', d.CAM);
    return { s: s, dy: 6, go: d.go(5, function (n) { put('g11', n < 3, G); put('w11', n < 3, GW); put('x11', n >= 3, at(326, 296, { rz: 0, z: 20 })); put('h11', n >= 4, D1); put('u11', n >= 4, DW); }, {
      1: function () { v.move('g11', true, [[0, at(330, 256, { ry: -50, z: -160 }), v.OUT], [1000, G]]); v.move('w11', true, v.drop(GW, 700, 460, 160)); },
      3: function () { var a = L(3, '@stopped', 0); v.move('g11', true, [[0, G], [a, G, 'ease-in'], [a + 600, at(330, 90, { z: -40 }), 'ease-in'], [a + 760, at(330, 60, { z: -40, s: .001 })]]); d.swap('w11', 'x11', [[0, GW], [a + 380, GW, 'ease-in'], [a + 800, at(326, 300, { rz: 0, z: 20 }), v.OUT], [a + 1050, at(326, 296, { rz: 0, z: 20 })]], a + 600); },
      4: function () { var a = L(4, '@weights', 0); v.move('h11', true, v.drop(D1, a, 480, 150)); v.move('u11', true, v.drop(DW, a + 420, 460, 160)); }
    }) };
  };
})();
