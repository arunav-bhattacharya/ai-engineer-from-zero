/* Steps 1 to 9 */
(function () {
  var k = KIT, S = k.S, t = k.o4, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP;
  var b = function (s) { return '<tspan style="font-weight:700">' + s + '</tspan>'; };
  // the rows of the list of costs, from the first one at y: [name, amount, number]
  t.ROWS = [['Train', '$38', '1'], ['Hotel', '$140', '2'], ['Dinner', '$24', '3']];
  // the room with the two people and their names
  t.place = function (on, who, on2, w2, o) { return t.room({ on: 0 }) + t.singer(Object.assign({ on: 0, now: who }, o), null) + t.olivia({ on: 0, now: on }); };

  // step 1: the answer with a page that is not there
  S[1] = function () {
    var C = k.chatPlace({ name: 'Olivia', app: 'Bill app', x: 280, y: 104, w: 430, h: 500, nx: 168, ny: 470 }), X = 800, W = 384, s = '';
    var P = ['AutoPay', 'Bank return codes', 'Cutoff times', 'Failed payments', 'Late fees', 'Payment methods', 'Scheduled payments', 'Security'];
    s += C.who({ on: 0, now: ['1@olivia', '5@olivia'] }) + C.win({ on: 0 });
    s += part('<path d="M306,186 h170 M640,186 h46 M306,226 h130 M640,226 h46 M306,266 h190 M640,266 h46" stroke="#DDE2EB" stroke-width="9" stroke-linecap="round"/>', KP({ on: 0, off: 2 }));
    s += t.row(280, 192, 430, 'Late fee', '$30', { on: 2, now: ['2@fee'], wait: '@late#2' });
    s += C.q(220, ['I paid a late fee.', 'Can I get it back?'], { on: 3, wait: '@asks' });
    s += part('<rect class="hl" x="288" y="306" width="414" height="178" rx="14"/><rect x="294" y="312" width="402" height="166" rx="14" fill="#F0EDE6"/>' + ['Unfortunately, we do not offer', 'refunds for late fees under our', 'current policy. You can view these', 'details on the ' + b('Refunds &amp; Credits'), 'page.'].map(function (q, i) { return text(312, 343 + i * 30, q); }).join(''), KP({ on: 4, now: ['4@names'], wait: '@says' })) + t.note(296, 634, 'Real answer of a small model that has no help pages', { on: 4, wait: '@says' });
    s += t.paper(X, 104, W, 404, 'Help pages', '#6B87B5', { on: 5, wait: '@looks' }) + P.map(function (p, i) { return t.txt(X + 26, 200 + i * 41, p, { on: 5, wait: L(5, '@looks') + 200 + i * 90 }); }).join('');
    s += part('<rect x="' + X + '" y="526" width="' + W + '" height="52" rx="10" fill="#FBF1EE" stroke="' + RED + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(X + 26, 560, 'Refunds &amp; Credits') + k.xmark(X + W - 34, 552), KP({ on: 5, wait: '@no' }));
    s += part(label(X + W / 2, 618, 'Can she believe it?'), { on: 6, off: 7, now: [6], wait: '@believe' }) + part(label(X + W / 2, 618, 'Nobody can check it'), { on: 7, now: [7], wait: '@nobody' });
    return { s: s };
  };

  // step 2: the list of costs and the receipts
  S[2] = function () {
    var X = t.LX, W = t.LW, s = '', y = [216, 262, 308], trig = [L(3, '@list'), L(3, '@line'), L(3, '@cost')];
    s += t.room({ on: 0 }) + t.olivia({ on: 0, now: ['1@olivia', '7@olivia'] }, { env: 0, list: 0 }) + t.tag('Olivia', 480, 584, { on: 0, now: ['1@olivia', '7@olivia'] });
    s += t.singer({ on: 2, now: ['2@singer', '3@singer', '5@singer'], wait: '@singer' }) + t.tag('A singer', 190, 584, { on: 2, now: ['2@singer', '3@singer', '5@singer'], wait: '@singer' });
    s += t.list(112, 226, { on: 2, wait: '@travel' }) + t.ROWS.map(function (q, i) { return t.cost(y[i], q[0], q[1], { on: 3, now: i === 1 ? ['4@hotel'] : [], wait: trig[i] }); }).join('') + t.txt(X + W - 26, 155, 'Receipt', { on: 6, wait: '@behind' }, { a: 'end', s: t.bold });
    s += part(label(X + 340, 254, 'Is it true?'), { on: 4, off: 5, now: ['4@alone'], wait: '@proves' });
    s += t.ROWS.map(function (q, i) { return t.slip(X + 12 + i * 176, 392, '', q[0], q[1], { on: 5, off: '5@number', wait: L(5, '@receipts') + i * 160 }) + t.slip(X + 12 + i * 176, 392, q[2], q[0], q[1], { on: 5, wait: L(5, '@number') + i * 160 }) + t.num(X + W - 62, y[i] - 8, q[2], { on: 6, now: ['6@number'], wait: L(6, '@number') + i * 160 }) + t.ok(X + W - 118, y[i] - 8, { on: 7, wait: L(7, '@check') + i * 200 }); }).join('');
    s += t.note(X + 12, 566, 'Example costs', { on: 5, wait: '@receipts' });
    return { s: s };
  };

  // step 3: the parts of the list, and the parts of the bot
  S[3] = function () {
    var s = '', Y = 246, m = 640;
    s += t.txt(96, 128, 'In the choir', { on: 0 }, B) + t.txt(680, 128, 'In the bot', { on: 1, wait: '@bot' }, B) + part('<path class="rule" d="M' + m + ',112 V636"/>', KP({ on: 0 }));
    s += t.man(158, 330, 1.35, { on: 0, now: ['2@singer'] }, {}, 'Singer') + t.sheet(272, Y - 34, 320, 58, { on: 0 }) + part('<rect class="hl" x="278" y="' + (Y - 28) + '" width="308" height="46" rx="8"/>' + text(294, Y + 4, 'Hotel') + text(470, Y + 4, '$140', { a: 'end' }), KP({ on: 0, now: ['3@line'] })) + t.num(552, Y - 5, '2', { on: 0, now: ['6@number'] });
    s += part(arrow('M552,276 V388', [552, 400], NAVY, { a: 90 }), KP({ on: 0 })) + t.slip(440, 412, '2', 'Hotel', '$140', { on: 0, now: ['4@receipts'] }) + part(label(330, 474, 'Receipt'), { on: 0, now: ['4@receipts'] });
    s += k.brain(746, 262, .72, 'm3', { on: 2, now: ['2@model'], wait: '@model' }) + t.sheet(846, Y - 58, 340, 106, { on: 3, wait: '@claim' }) + part('<rect class="hl" x="852" y="' + (Y - 52) + '" width="328" height="46" rx="8"/>' + text(868, Y - 20, 'The late fee is $30.'), KP({ on: 3, now: ['3@claim', '7@claim'], wait: '@claim' })) + part(label(0, 160, 'Claim', null, { left: 846 }), { on: 3, now: ['3@claim'], wait: '@claim' });
    s += t.id(868, Y + 20, 'late-fees.md#1', { on: 6, now: ['6@citation'], wait: '@number' }) + part(label(0, 344, 'Citation', null, { left: 846 }), { on: 6, now: ['6@citation'], wait: '@citation' }) + part(arrow('M1040,302 V400', [1040, 412], NAVY, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@points' });
    s += part('<rect class="hl" x="839" y="417" width="354" height="126" rx="14"/>' + '<rect class="sheet" x="846" y="424" width="340" height="112" rx="10"/><path d="M846,434 v92" stroke="#6B87B5" stroke-width="4" stroke-linecap="round"/>' + text(868, 464, 'Fee amount', B) + text(868, 506, 'The late fee is $30.'), KP({ on: 4, now: ['4@pieces', '5@chunk'], wait: '@pieces' }));
    s += [0, 1, 2].map(function (i) { return part(k.page(704 + i * 46, 480, .78, i === 1 ? '#8DA3C4' : ''), KP({ on: 4, wait: L(4, '@help') + i * 90 })); }).join('') + t.note(684, 540, 'Help pages', { on: 4, wait: '@help' });
    s += part(label(1016, 564, 'Chunk'), { on: 5, now: ['5@chunk', '6@chunk'], wait: '@chunk' });
    s += part(label(0, 622, 'Grounded: it stands on its sources', null, { left: 684 }), { on: 7, now: ['7@grounded'], wait: '@grounded' });
    return { s: s, go: { 2: function (mv) { k.pulse('m3', mv, [L(2, '@writes')]); } } };
  };

  // step 4: the prompt, from top to bottom
  S[4] = function () {
    var s = '', X = 96, W = 660, R = 806, ids = ['late-fees.md#1', 'late-fees.md#2', 'late-fees.md#0'], y = [282, 338, 428], T = [['The late fee is $30.'], ['You can ask us to waive one', 'late fee every 12 months.'], ['If at least the minimum due …']];
    s += t.sheet(X, 104, W, 442, { on: 2, wait: 0 }) + t.ROWS.map(function (q, i) { return t.slip(X + 30 + i * 212, 196, q[2], q[0], q[1], { on: 0, off: 2, now: ['1@number'] }, 1.2); }).join('');
    s += part('<rect class="hl" x="' + (X + 10) + '" y="112" width="' + (W - 20) + '" height="126" rx="8"/>' + text(X + 24, 146, 'Rules', B) + text(X + 24, 184, 'Use only the sources.'), KP({ on: 2, now: ['5@rules'], wait: 0 })) + t.txt(X + 24, 222, 'End every sentence with the id of its source.', { on: 5, wait: '@rules' }) + part('<path class="rule" d="M' + X + ',246 H' + (X + W) + '"/>', KP({ on: 2, wait: 0 }));
    s += T.map(function (q, i) { return t.id(X + 24, y[i], ids[i], { on: 2, now: ['2@name'].concat(i === 1 ? ['4@id'] : []), wait: L(2, '@name') + i * 200 }) + part(q.map(function (u, j) { return text(X + 258, y[i] + 8 + j * 32, u); }).join(''), KP({ on: 2, wait: L(2, '@puts') - 300 + i * 120 })); }).join('');
    s += part('<path class="rule" d="M' + X + ',470 H' + (X + W) + '"/><rect class="hl" x="' + (X + 10) + '" y="478" width="' + (W - 20) + '" height="60" rx="8"/>' + text(X + 24, 516, 'Question', B) + text(X + 150, 516, 'I paid a late fee. Can I get it back?'), KP({ on: 6, now: ['6@question'], wait: '@question' }));
    s += part(label(X + W / 2, 588, 'Prompt: the text that the model reads'), { on: 7, now: ['7@prompt'], wait: '@text' });
    // at the right: Olivia with a receipt, then the id from near
    s += t.person(868, 300, 1.5, { on: 0, now: ['1@olivia'] }) + t.slip(980, 168, '2', 'Hotel', '$140', { on: 2, wait: 0 }, 1.15);
    s += part('<rect class="card" x="' + R + '" y="404" width="216" height="46" rx="8"/><text class="mono" x="' + (R + 16) + '" y="435">late-fees.md</text>', KP({ on: 3, now: ['3@file'], wait: '@id' })) + part('<rect class="card" x="' + (R + 226) + '" y="404" width="60" height="46" rx="8"/><text class="mono" x="' + (R + 242) + '" y="435">#2</text>', KP({ on: 3, now: ['3@place'], wait: '@id' }));
    s += t.txt(R + 108, 486, 'the file', { on: 3, wait: '@file' }, { a: 'middle' }) + t.txt(R + 226, 486, 'the place in it', { on: 3, wait: '@place' }) + part(label(0, 548, 'The same id, the same text', null, { left: R }), { on: 4, now: ['4@same'], wait: '@same' });
    return { s: s };
  };

  // step 5: one example in the rule
  S[5] = function () {
    var s = '', X = 620, W = 564, bar = function (y, v, w, tx, o) { return part('<rect x="' + X + '" y="' + y + '" width="' + W + '" height="40" rx="7" fill="#EEF0F4"/>', KP(Object.assign({}, o, { now: [] }))) + part('<rect class="bar" x="' + X + '" y="' + y + '" width="' + W * v + '" height="40" rx="7"/>', KP(Object.assign({}, o, { wait: w }))) + t.txt(X, y + 74, tx, Object.assign({}, o, { now: [], wait: w }), B); };
    s += part(label(0, 128, 'End each sentence with an id', null, { left: X }), { on: 0, off: 4, now: ['1@rule'] }) + part(label(0, 184, 'Does the model do it?', null, { left: X }), { on: 1, off: 4, now: ['1@follow'], wait: '@follow' });
    s += t.person(168, 470, 1.6, { on: 0, now: ['2@olivia'] }) + t.paper(268, 112, 290, 412, 'Travel costs', '#84749B', { on: 0 });
    s += part('<rect class="hl" x="280" y="186" width="266" height="80" rx="8"/>' + k.note(294, 212, 'Example') + text(294, 248, 'Bus') + text(430, 248, '$5', { a: 'end' }), KP({ on: 2, now: ['2@first'], wait: '@first' })) + t.num(516, 240, '1', { on: 2, wait: '@first' });
    s += [312, 364, 416, 468].map(function (y) { return part('<path d="M294,' + y + ' H532" stroke="#C9CFDB" stroke-width="1.6" stroke-linecap="round"/>', KP({ on: 0 })); }).join('');
    s += t.card(X, 236, W, ['A model needs an example too', 'Test: ten questions, a small model'], { on: 3, off: 4, now: ['3@example'], wait: '@model' });
    s += t.txt(X, 132, 'Rule 1', { on: 4, wait: '@rule' }, B) + t.txt(X + 90, 132, 'Cite your sources.', { on: 4, wait: '@cite' }) + bar(156, 28 / 117, '@twenty', '28 of 117 sentences have an id', { on: 5, now: ['5@twenty'], wait: 0 });
    s += t.txt(X, 330, 'Rule 2', { on: 6, wait: '@rule' }, B) + t.txt(X + 90, 330, 'End every sentence with the id of its', { on: 6, wait: '@rule' }) + t.txt(X + 90, 370, 'source, like', { on: 6, wait: '@rule' }) + t.id(X + 226, 362, '[autopay.md#2]', { on: 6, now: ['6@id'], wait: '@showed' });
    s += bar(406, 96 / 106, '@ninety', '96 of 106 sentences have an id', { on: 7, now: ['7@ninety'], wait: 0 }) + t.note(X, 540, 'Real test on our computer, each question three times', { on: 5, wait: '@twenty' });
    return { s: s };
  };

  // step 6: the new answer, and its source
  S[6] = function () {
    var C = k.chatPlace({ name: 'Olivia', app: 'Bill app', x: 280, y: 104, w: 430, h: 500, nx: 168, ny: 470 }), X = 774, W = 412, s = '';
    s += C.who({ on: 0, now: ['1@olivia', '5@olivia'] }) + C.win({ on: 0 }) + C.q(172, ['I paid a late fee.', 'Can I get it back?'], { on: 1, wait: '@asks' });
    s += part('<rect class="hl" x="288" y="266" width="414" height="138" rx="14"/><rect x="294" y="272" width="392" height="126" rx="14" fill="#F0EDE6"/>' + text(312, 304, 'You can ask us to waive one') + text(312, 336, 'late fee every 12 months'), KP({ on: 2, now: ['2@says'], wait: '@says' })) + t.id(312, 368, '[late-fees.md#2]', { on: 4, now: ['4@id', '5@piece'], wait: '@id' }) + t.note(296, 634, 'Real answer of the same small model', { on: 2, wait: '@says' });
    s += part(label(0, 436, 'Waive: they do not take the fee', null, { left: 294 }), { on: 3, now: ['3@waive'], wait: '@waive' });
    s += t.paper(X, 104, W, 474, 'Late fees', '#6B87B5', { on: 1, wait: '@chunks' });
    s += [['#0', 'When a late fee applies', 206], ['#1', 'Fee amount', 262], ['#2', 'Courtesy waiver', 330], ['#3', 'Credit reporting', 520]].map(function (q, i) { return i === 2 ? part('<rect class="hl" x="' + (X + 12) + '" y="' + (q[2] - 36) + '" width="' + (W - 24) + '" height="174" rx="10"/>' + '<text class="mono" x="' + (X + 28) + '" y="' + q[2] + '">#2</text>' + text(X + 78, q[2], q[1], B), KP({ on: 1, now: ['5@piece'], wait: '@chunks' })) : part('<text class="mono" x="' + (X + 28) + '" y="' + q[2] + '">' + q[0] + '</text>' + text(X + 78, q[2], q[1]), KP({ on: 1, wait: '@chunks' })); }).join('');
    s += t.txt(X + 28, 376, 'You can ask us to waive one', { on: 5, wait: '@reads' }) + t.txt(X + 28, 408, 'late fee every 12 months. Go to', { on: 5, wait: '@reads' }) + t.txt(X + 28, 440, 'Help > Fees > Request a waiver.', { on: 5, wait: '@reads' });
    s += part('<path d="M' + (X + 28) + ',368 h300 M' + (X + 28) + ',400 h330 M' + (X + 28) + ',432 h260" stroke="#DDE2EB" stroke-width="9" stroke-linecap="round"/>', KP({ on: 1, off: '5@reads', wait: '@chunks' })) + part(arrow('M566,368 H752', [764, 368], NAVY), { on: 5, cls: 'draw keep', wait: '@opens' });
    s += part(label(0, 500, 'First bot: no word of a waiver', null, { left: 294 }), { on: 6, now: ['6@first'], wait: '@first' });
    return { s: s };
  };

  // step 7: I lost the receipt
  S[7] = function () {
    var X = t.LX, W = t.LW, s = '', y = [210, 254, 298], nx = X + W - 62;
    s += t.room({ on: 0 }) + t.singer({ on: 0, now: ['1@singer', '2@singer'] }) + t.olivia({ on: 0, now: ['4@olivia', '6@olivia'] }) + t.tag('A singer', 190, 584, { on: 0, now: ['1@singer', '2@singer'] }) + t.tag('Olivia', 480, 584, { on: 0, now: ['4@olivia', '6@olivia'] });
    s += t.list(108, 212, { on: 0 }) + t.txt(X + W - 26, 151, 'Receipt', { on: 0 }, { a: 'end', s: t.bold }) + [0, 1].map(function (i) { return t.cost(y[i], t.ROWS[i][0], t.ROWS[i][1], { on: 0 }) + t.num(nx, y[i] - 8, t.ROWS[i][2], { on: 0 }) + t.ok(X + 252, y[i] - 8, { on: 4, wait: L(4, '@believe') + i * 200 }); }).join('');
    s += t.cost(y[2], 'Taxi', '$18', { on: 1, now: ['1@taxi', '3@taxi'], wait: '@taxi' }) + part('<circle cx="' + nx + '" cy="' + (y[2] - 8) + '" r="17" fill="none" stroke="' + RED + '" stroke-width="2" stroke-dasharray="5 5"/>', KP({ on: 1, off: '3@lost', wait: '@gone' })) + t.txt(X + W - 26, y[2], 'I lost the receipt', { on: 3, wait: '@lost' }, { a: 'end', s: t.bold });
    s += t.card(X, 346, 254, ['A false number', 'Taxi, receipt 7'], { on: 2, now: ['5@false'], wait: '@false' }, RED) + t.card(X + 276, 346, 254, ['The truth', 'I lost the receipt'], { on: 2, now: ['2@truth', '6@sentence'], wait: '@truth' }, GREEN);
    s += part(label(X + 127, 472, 'It looks like a proof'), { on: 5, now: ['5@proof'], wait: '@looks' }) + part(label(X + 403, 472, 'You can write that'), { on: 6, now: ['6@write'], wait: '@you' });
    s += part('<g transform="translate(' + (X + 52) + ' 550) scale(.5)">' + k.net('') + '</g>', KP({ on: 7, wait: '@bot' })) + part('<rect class="hl" x="' + (X + 110) + '" y="502" width="426" height="96" rx="14"/><rect x="' + (X + 116) + '" y="508" width="414" height="84" rx="14" fill="#F0EDE6"/>' + text(X + 134, 544, 'I don\'t know based on the Acme') + text(X + 134, 576, 'BillPay docs.'), KP({ on: 7, now: ['7@know'], wait: '@know' })) + part(label(X + 420, 622, 'Refusal'), { on: 8, now: ['8@refusal'], wait: '@refusal' });
    return { s: s };
  };

  // step 8: gate one
  S[8] = function () {
    var s = '', X = 96, W = 470, y = [332, 378, 424, 470], N = ['Same-day posting', 'Waiver code', 'Not accepted', 'Duplicate check'];
    s += part(k.msg(X, 112, ['Which train goes to the concert hall?'], { fill: '#DCE5F4' }).s, KP({ on: 2, wait: '@which' })) + t.person(1130, 566, 1.3, { on: 0, now: ['2@olivia'] }, { pose: 'phone', flip: 1 });
    s += t.card(X, 208, 236, ['A question', 'to the bill app'], { on: 0, off: '2@which' }) + part(arrow('M344,256 H646', [658, 256], NAVY) + arrow('M908,256 H976', [988, 256], NAVY), { on: 0, off: '2@which', cls: 'keep' });
    s += t.card(664, 208, 236, ['Your code', 'runs first'], { on: 0, off: 6, now: ['1@code'] }) + k.brain(1080, 262, .85, 'm8', { on: 0, now: ['1@model'] });
    s += part(arrow('M200,164 V218', [200, 230], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@search' }) + t.txt(222, 206, 'Search', { on: 3, wait: '@search' });
    s += t.paper(X, 236, W, 256, 'Chunks that came back', '#6B87B5', { on: 3, wait: '@brings' }) + N.map(function (q, i) { return t.row(X, y[i], W, q, '', { on: 4, wait: L(4, '@four') + i * 180 }) + t.txt(X + W - 24, y[i], '0.45', { on: 5, wait: L(5, '@score') + i * 120 }, { a: 'end', s: t.bold }); }).join('') + t.note(X, 524, 'Real scores on our computer', { on: 5, wait: '@score' });
    s += t.card(664, 208, 236, ['Best score: 0.45', 'Our limit: 0.50'], { on: 6, now: ['6@best'], wait: '@best' }) + part(arrow('M578,256 H646', [658, 256], NAVY), { on: 6, cls: 'draw keep', wait: 0 });
    s += part(arrow('M908,256 H948', null, RED, { dash: 1 }) + k.cross(966, 256), KP({ on: 7, wait: '@does' })) + part(label(782, 174, 'Gate 1'), { on: 8, now: ['8@gate'], wait: '@gate' });
    s += part(arrow('M782,314 V400', [782, 412], GREEN, { a: 90 }), { on: 7, cls: 'draw keep', wait: '@sends' }) + part('<rect class="hl" x="618" y="414" width="396" height="96" rx="14"/><rect x="624" y="420" width="384" height="84" rx="14" fill="#F0EDE6"/>' + text(642, 456, 'I don\'t know based on the Acme') + text(642, 488, 'BillPay docs.'), KP({ on: 7, now: ['7@refusal'], wait: '@refusal' }));
    return { s: s };
  };

  // step 9: twenty questions on one scale
  S[9] = function () {
    var s = '', x0 = 120, x1 = 1160, X = function (v) { return x0 + (v - .4) / .55 * (x1 - x0); }, IN = [.62, .75, .76, .79, .79, .80, .81, .81, .82, .90], OUT = [.43, .46, .51, .52, .55, .61, .64, .64, .67, .71];
    var dots = function (A, y, c, o, step, hot) { var seen = {}; return A.map(function (v, i) { var q = Math.round(X(v) / 22), m = seen[q] = (seen[q] || 0) + 1; return part('<circle class="' + (hot === v ? 'card' : '') + '" cx="' + X(v) + '" cy="' + (y - 14 - (m - 1) * 25) + '" r="11" ' + (hot === v ? 'style="stroke:' + c[1] + ';stroke-width:2.4"' : 'fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"') + '/>', KP(Object.assign({}, o, { now: hot === v ? o.now : [], wait: o.wait + i * step }))); }).join(''); };
    var ax = function (y, o) { return part('<path d="M' + x0 + ',' + y + ' H' + x1 + '" stroke="#8793AC" stroke-width="2" stroke-linecap="round"/>', KP(o)); };
    s += part('<rect x="' + (X(.62) - 13) + '" y="192" width="' + (X(.71) - X(.62) + 26) + '" height="304" rx="8" fill="#F6E9E4"/>', KP({ on: 5, wait: '@divides' }));
    s += ax(300, { on: 0 }) + ax(480, { on: 0 }) + [.4, .5, .6, .7, .8, .9].map(function (v) { return part(text(X(v), 530, v.toFixed(1), { a: 'middle' }), KP({ on: 0 })); }).join('') + t.txt(x0, 566, 'Best score of the question', { on: 0 });
    s += part(label(640, 390, 'Where is the limit?'), { on: 1, off: 2, now: ['1@limit'], wait: '@where' });
    s += t.txt(x0, 164, 'The help pages answer these ten questions', { on: 2, wait: '@ten' }, B) + dots(IN, 300, ['#CFE0CC', '#6F8F6B'], { on: 2, now: ['3@lowest'], wait: L(2, '@ten') }, 60, .62);
    s += t.txt(x0, 372, 'No help page answers these ten', { on: 2, wait: '@not' }, B) + dots(OUT, 480, ['#EBD3CB', '#A06353'], { on: 2, now: ['4@phone'], wait: L(2, '@ten#2') }, 60, .71);
    s += part(label(0, 278, '0.62', null, { right: X(.62) - 24 }), { on: 3, now: ['3@zero'], wait: '@zero' }) + part(label(0, 424, '0.71 Phone number of the support', null, { left: X(.71) + 24 }), { on: 4, now: ['4@phone'], wait: '@phone' });
    s += part(label(0, 212, 'Both groups are here', null, { left: X(.71) + 24 }), { on: 5, off: 6, now: ['5@divides'], wait: '@divides' });
    s += part('<path d="M' + X(.5) + ',236 V308 M' + X(.5) + ',396 V494" stroke="' + NAVY + '" stroke-width="2.6" stroke-dasharray="8 6"/>', KP({ on: 6, wait: '@limit' })) + part(label(X(.5), 212, 'Our limit: 0.50'), { on: 6, now: ['6@limit'], wait: '@limit' });
    s += part(label(0, 612, 'The model refused in 42 of 50 replies', null, { left: x0 }), { on: 7, now: ['7@refuse'], wait: '@refuse' }) + t.note(x1, 566, 'Real test on our computer', { on: 2, wait: '@looked' }, 'end');
    return { s: s };
  };
})();
