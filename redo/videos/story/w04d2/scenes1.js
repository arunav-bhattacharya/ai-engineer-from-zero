/* Steps 1 to 8: the labels, the sheet with ten rules, the finished box, the example, the bear */
(function () {
  var S = KIT.S, k = KIT, t = k.fs, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = k.keep;
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  // a label in two parts: navy in its own sentence, calm after it (one part that changes its colour can blink in the film)
  var two = function (h, b, w, n) { return part(h, { on: b, off: b + 1, now: [b + n], wait: w }) + part(h, { on: b + 1, wait: 0 }); };
  var NONAME = [1, 5, 6, 8, 9, 11, 12, 13, 17, 18, 19, 22, 23, 24, 26, 27, 28, 29, 30, 33, 36, 37, 41, 42, 43, 46, 47, 48, 49];

  // step 1: fifty labels in many forms
  S[1] = function () {
    var s = '', W = 336, X = 226, m = [['Ella is allergic to nuts.'], ['Ida has a new address:', '12 Mill Road.'], ['Max paid the camp fee', 'in cash.']], y = 170;
    s += k.person('Jack', 140, 300, 1.22, { on: 0, now: ['1@jack', '6@jack'] }, { pose: 'phone' });
    s += part(k.win(X, 108, W, 292, 'Messages', 'chat'), KP({ on: 0 }));
    m.forEach(function (l, i) { var q = k.msg(X + 14, y, l); s += part(q.s, KP({ on: 1, wait: L(1, '@parents') + i * 350 })); y += q.h + 10; });
    s += t.paper(640, 108, 400, 222, 'What he wants', '#5E9698', { on: 2, off: 3, wait: '@label' }) + part(text(668, 206, 'Child', { c: 'k' }), KP({ on: 2, off: 3, wait: '@name' })) + part(text(800, 206, 'Subject', { c: 'k' }), KP({ on: 2, off: 3, wait: '@subject' }));
    [['Ella', 'allergy'], ['Ida', 'address'], ['Max', 'payment']].forEach(function (q, i) { s += t.put(668, 242 + i * 34, q[0], { on: 2, off: 3, wait: '@name' }, t.B) + t.put(800, 242 + i * 34, q[1], { on: 2, off: 3, wait: '@subject' }); });
    s += t.wire('M574,300 H616', [630, 300], { on: 3, wait: '@program' }) + t.prog(640, 300, { on: 3, now: ['3@program'], wait: '@program' }) + t.wire('M822,300 H872', [886, 300], { on: 3, wait: '@model' }) + k.brain(976, 290, .84, 'n1', { on: 3, now: ['3@model'], wait: '@model' });
    s += t.card(640, 112, 530, ['Rule: write one short label for each message.'], { on: 3, off: '6@ten', now: ['3@rule'], wait: '@rule' }, { c: NAVY });
    s += t.fifty(92, 452, function () { return 'off'; }, { on: 4, off: '6@ten', wait: '@five' }) + t.note(92, 628, t.REAL, { on: 4, wait: '@five' });
    s += t.over(92, 452, NONAME, 'bad', { on: 5, off: '6@ten', wait: '@twenty' }) + part(label(0, 484, '29 of 50: no name', null, { left: 420 }), { on: 5, off: '6@ten', now: ['5@missing'], wait: '@twenty' });
    var cx = 420; ['Allergy Alert: Nuts', 'Address Change', 'Fee Paid'].forEach(function (q, i) { var w = k.tw(q) + 32; s += t.chip(cx, 556, w, q, { on: 5, off: '6@ten', wait: L(5, '@labels') + i * 200 }); cx += w + 16; }); cx = 92;
    s += t.card(640, 112, 530, ['Ten rules: one line, first the name, …'], { on: 6, now: ['6@rules', '8@rule'], wait: '@ten' }, { c: NAVY });
    s += t.put(92, 470, 'Labels with ten rules', { on: 6, wait: '@now' }, t.B);
    [['Tim', ' gear', '@two', 92], ['Finn', ': missing trip', '@colon', 210], ['Ella', ', allergies', '@comma', 420], ['Sara', ' Piano Lesson Monday 6PM', '@five', 590]].forEach(function (q, i) { var w = k.tw(q[0] + q[1]) + 38; q[3] = cx; cx += w + 16; s += part(t.hl(q[3] - 6, 505, w + 12, 54) + '<rect x="' + q[3] + '" y="511" width="' + w + '" height="42" rx="8" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/><text x="' + (q[3] + 15) + '" y="540"><tspan style="font-weight:650">' + q[0] + '</tspan>' + q[1] + '</text>', KP({ on: 6, now: ['7' + q[2]], wait: L(6, '@now') + i * 200 })); });
    s += part(label(0, 598, 'What helps?', null, { left: 640 }), { on: 8, now: ['8@helps'], wait: '@helps' });
    return { s: s, go: { 3: function (mv) { k.pulse('n1', mv, [L(3, '@model')]); } } };
  };

  // the sheet with the rules, large, at the right
  var sheet = function (x, y, o, n) { var r = ['Cans at the bottom', 'Bread on top', 'Card at the front', 'Milk upright', '…'], s = t.paper(x, y, 400, 292, 'How to pack: 10 rules', '#C07F6E', o); return s + r.map(function (a, i) { return part(k.hi(x + 14, y + 92 + i * 40, 372) + text(x + 30, y + 100 + i * 40, i === 4 ? '…' : (i + 1) + '.', { c: 'k' }) + text(x + 66, y + 100 + i * 40, i === 4 ? '' : a), KP(Object.assign({}, o, { now: n ? n[i] || [] : [], wait: o.wait }))); }).join(''); };

  // step 2: nobody reads the sheet
  S[2] = function () {
    var s = '', crush = [['CreamBox', -13, 10, 12, {}], ['FoodPasta', -2, 11, 13], ['FoodCan', 12, 8, 12, { c: 'teal' }], ['FoodBread', 0, -6, 21, { flat: 1 }], ['FoodCan', 0, -6, 25, { c: 'brick' }]];
    s += t.room({ on: 0 }) + part((function () { var R = t.R; return k.draw('WallSheet', R.x, R.y, R.f); })(), KP({ on: 0 }));
    s += t.who('Jack', -58, 22, { on: 0, now: ['1@jack'], off: 4 }, {});
    s += t.who('H1', 6, 22, { on: 2, now: ['2@group', '4@helpers'], wait: '@group' }, {}) + t.who('H2', 56, 22, { on: 2, now: ['2@group', '4@helpers'], wait: L(2, '@group') + 200 }, { flip: 1 });
    s += t.table({ on: 0 }) + t.food({ on: 0 }) + t.onTable(-44, { on: 2, now: ['2@boxes'], wait: '@boxes' }, { things: [] }) + t.onTable(-4, { on: 2, now: ['2@boxes'], wait: L(2, '@boxes') + 200 }, { things: [] });
    s += part(label(0, 616, 'Jack', null, { left: 200 }), { on: 1, off: 4, now: ['1@jack'], wait: '@jack' }) + part(label(0, 616, 'Helpers', null, { left: 420 }), { on: 2, now: ['4@helpers'], wait: '@group' });
    s += sheet(740, 112, { on: 3, wait: '@sheet' }, [['3@cans'], ['3@bread'], ['3@card']]);
    s += part(label(0, 128, 'Nobody reads to the end', null, { left: 440 }), { on: 9, wait: 0 });
    s += part('<rect x="754" y="306" width="372" height="86" fill="#fff" fill-opacity=".72"/>', KP({ on: 4, wait: '@nobody' })) + part(label(1066, 352, 'Not read'), { on: 4, now: ['4@nobody'], wait: '@nobody' });
    s += t.box(834, 552, 1.65, { on: 5, now: ['5@first'], wait: '@first' }, { things: crush, who: [2, 1] }) + two(label(834, 626, 'Bread pressed flat'), 5, '@lies', '@bread');
    s += t.box(1084, 552, 1.65, { on: 6, now: ['6@second'], wait: '@second' }, {}) + part(label(1084, 626, 'No card'), { on: 6, now: ['6@card'], wait: '@card' });
    return { s: s };
  };

  // step 3: one finished box
  S[3] = function () {
    var s = '', bx = 940, by = 330;
    s += t.room({ on: 0 }) + part(k.draw('WallSheet', t.R.x, t.R.y, t.R.f), KP({ on: 0 }));
    s += t.who('Jack', -58, 22, { on: 0, now: ['1@jack', '2@he'] }, {}) + t.who('H1', 6, 22, { on: 0, now: ['3@helpers', '4@they'] }, {}) + t.who('H2', 56, 22, { on: 0, now: ['3@helpers', '4@they'] }, { flip: 1 });
    s += t.table({ on: 0 }) + t.food({ on: 0, off: 4 });
    s += t.onTable(-2, { on: 2, now: ['2@box', '4@his', '5@finished'], wait: '@box' }, { who: [2, 2], toy: 1 });
    s += t.onTable(-50, { on: 4, now: ['4@next'], wait: '@next' }, { who: [1, 1], toy: 1 }) + t.onTable(46, { on: 4, now: ['4@next'], wait: L(4, '@next') + 400 }, { who: [2, 1], toy: 1 });
    s += part(label(0, 616, 'Jack', null, { left: 200 }), { on: 1, now: ['1@jack', '2@he'], wait: 0 }) + part(label(0, 616, 'Helpers', null, { left: 420 }), { on: 3, now: ['3@helpers', '4@they'], wait: '@helpers' });
    s += t.box(bx, by, 2.5, { on: 2, off: 5, now: ['2@himself'], wait: '@packs' }, { who: [2, 2], toy: 1 });
    s += part(label(790, 116, 'Bread on top', [904, 240], { from: [812, 137] }), { on: 3, off: 5, now: ['3@bread'], wait: '@bread' }) + part(label(1078, 440, 'Cans at the bottom', [998, 256], { from: [1066, 419] }), { on: 3, off: 5, now: ['3@cans'], wait: '@cans' }) + part(label(800, 470, 'Card at the front', [884, 346], { from: [820, 449] }), { on: 3, off: 5, now: ['3@card'], wait: '@card' });
    s += part(label(940, 548, 'The next boxes: the same form'), { on: 4, off: 5, now: ['4@compare'], wait: '@compare' });
    s += t.box(940, 260, 1.7, { on: 5, now: ['5@finished'], wait: 0 }, { who: [2, 2], toy: 1 }) + part(label(940, 352, 'One finished box'), { on: 5, now: ['5@finished'], wait: 0 }) + t.wire('M940,382 V412', [940, 426], { on: 5, wait: '@work' }, NAVY, { a: 90 }) + t.card(760, 440, 360, ['Cans, bread, card, milk, …', 'Ten rules in one look'], { on: 5, now: ['5@rules'], wait: '@rules' }, { c: '#C07F6E' });
    return { s: s };
  };

  // step 4: one solved message in the prompt
  S[4] = function () {
    var s = '', X = 640, y = [], good = function (i) { return i === 11 || i === 31 ? 'off' : 'blue'; };
    s += t.fig('H1', 150, 236, 1.32, { on: 0, now: ['1@helper'] }) + t.wire('M208,176 H268', [282, 176], { on: 1, wait: '@model' }, NAVY) + k.brain(372, 162, .74, 'n4', { on: 1, now: ['1@model'], wait: '@model' });
    s += part('<g transform="translate(118 306) scale(2.3)"><rect class="sheet" x="0" y="0" width="28" height="38" rx="2"/>' + k.P.r(3, 4, 15, 2.6, '#C07F6E', { rx: 1 }) + '<path d="M3,11 h20 M3,15 h17 M3,19 h21 M3,23 h15 M3,27 h19 M3,31 h12" stroke="#8793AC" stroke-width="1.3" stroke-linecap="round"/></g>', KP({ on: 1, wait: '@prompt' })) + t.wire('M208,350 H268', [282, 350], { on: 1, wait: '@rules' }) + t.card(296, 320, 262, ['Rule: write one', 'short label …'].slice(0, 2), { on: 1, now: ['1@rules'], wait: '@rules' }, { c: NAVY, h: 88 });
    s += t.box(150, 556, 1.24, { on: 0, now: ['2@box'] }, { who: [2, 2], toy: 1 }) + t.wire('M220,530 H268', [282, 530], { on: 2, wait: '@example' }) + t.card(296, 486, 262, ['Example: a message', 'and its label'], { on: 2, now: ['2@example', '3@example'], wait: '@example' }, { c: GREEN, h: 88 });
    s += t.paper(X, 108, 544, 216, 'The example', GREEN, { on: 3, now: ['3@example'], wait: '@example' }) + t.put(X + 28, 206, 'Mia has a cold and stays at home', { on: 3, wait: '@message' }) + t.put(X + 28, 238, 'on Friday. Can you call me?', { on: 3, wait: '@message' }) + t.lab(X + 28, 286, ['Mia', 'absent', 'call back'], { on: 3, now: ['4@label'], wait: '@label' });
    [['Tim', 'supplies', 'inform'], ['Max', 'payment received', 'cash']].forEach(function (q, i) { s += t.lab(X, 374 + i * 54, q, { on: 6, wait: L(6, '@labels') + i * 250 }); });
    s += t.fifty(X, 472, good, { on: 5, wait: '@fifty' }, 22, 27) + part(label(0, 492, '48 of 50: one form', null, { left: 926 }), { on: 6, now: ['6@forty'], wait: '@forty' }) + t.note(X, 632, t.REAL, { on: 5, wait: '@fifty' });
    s += t.put(926, 552, 'Zero-shot: only rules', { on: 7, wait: '@zero' }, t.B) + t.put(926, 592, 'Few-shot: examples too', { on: 8, wait: '@few' }, t.B);
    return { s: s, go: { 1: function (mv) { k.pulse('n4', mv, [L(1, '@model')]); } } };
  };

  // step 5: the likely next text
  S[5] = function () {
    var s = '', X = 92, W = 600, x0 = X + 150, U = 3.6;
    s += t.paper(X, 108, W, 292, 'The text that the model gets', '#8793AC', { on: 0 });
    var row = function (y, a, lines, o) { return part(text(X + 28, y, a, { c: 'k' }) + lines.map(function (l, i) { return text(x0, y + i * 32, l); }).join(''), KP(o)); };
    s += row(206, 'Message', ['Mia has a cold and stays at home', 'on Friday. Can you call me?'], { on: 1, wait: 0 }) + t.put(X + 28, 286, 'Label', { on: 1, wait: 0 }, { c: 'k' }) + t.lab(x0, 278, ['Mia', 'absent', 'call back'], { on: 1, now: ['3@label'], wait: 0 });
    s += row(332, 'Message', ['Ella is allergic to nuts.'], { on: 1, wait: 0 }) + t.put(X + 28, 376, 'Label', { on: 1, wait: 0 }, { c: 'k' });
    s += part(k.slot(x0, 368, 414, ''), KP({ on: 1, off: '4@next', wait: 0 }));
    s += part(k.halo(1000, 210, 100, 84), { on: 0, now: ['2@model', '6@model'], cls: 'keep' }) + k.brain(1000, 210, 1.06, 'n5', { on: 0, cls: 'keep' }) + t.wire('M890,250 C830,300 790,352 688,366', [672, 367], { on: 2, wait: '@next' }, GREEN, { a: 176 });
    s += t.lab(x0, 368, ['Ella', 'allergy alert', 'avoid peanuts'], { on: 4, now: ['4@label'], wait: '@next' }) + part(label(1000, 386, 'The same form'), { on: 4, now: ['4@form'], wait: '@form' });
    s += t.fig('H1', 146, 596, 1.2, { on: 5, now: ['5@helpers'], wait: '@helpers' }) + t.box(268, 590, 1.0, { on: 5, now: ['5@box'], wait: '@box' }, { who: [2, 2], toy: 1 }) + part(label(0, 500, 'Next day: she still knows it', null, { left: 350 }), { on: 5, now: ['5@day'], wait: '@know' });
    s += part(label(0, 560, 'The model: nothing stays', null, { left: 350 }), { on: 6, now: ['6@nothing'], wait: '@nothing' });
    s += t.put(730, 470, 'Tokens in one call', { on: 7, wait: '@pay' }, t.B) + [['Rule', 45, '@forty'], ['With example', 79, '@seventy']].map(function (q, i) { var y = 512 + i * 50; return part(text(730, y + 8, q[0]) + '<rect class="bar" x="906" y="' + (y - 16) + '" width="' + q[1] * 3 + '" height="32" rx="6"/>' + text(906 + q[1] * 3 + 12, y + 8, String(q[1]), t.B), KP({ on: 7, now: ['7' + q[2]], wait: q[2] })); }).join('') + t.note(730, 612, 'Average with one message, qwen3.5:4b', { on: 7, wait: '@forty' });
    return { s: s, go: { 2: function (mv) { k.pulse('n5', mv, [L(2, '@writes')]); }, 4: function (mv) { k.pulse('n5', mv, [0]); } } };
  };

  // step 6: two places in the request
  S[6] = function () {
    var s = '', A = 92, B = 664, W = 520, H = 440;
    var frame = function (x, title, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="101" width="' + (W + 14) + '" height="' + (H + 14) + '" rx="17"/>' + k.win(x, 108, W, H, title, 'chat'), KP(o)); };
    var role = function (x, y, s0, o) { return part(text(x + 22, y, s0, { c: 'k' }), KP(o)); };
    [A, B].forEach(function (x, i) { var o = { on: i ? 1 : 0, wait: 0 }; s += frame(x, i ? 'Request, way 2' : 'Request, way 1', Object.assign({ now: [i ? '3@second' : '2@first'] }, o)) + role(x, 192, 'System prompt', o) + part(text(x + 22, 224, 'Write one short label for each message.'), KP(o)); });
    s += part(t.hl(A + 12, 240, W - 24, 182) + text(A + 22, 266, t.tag('&lt;example&gt;')) + text(A + 48, 297, 'Mia has a cold and stays at home') + text(A + 48, 326, 'on Friday. Can you call me?'), KP({ on: 2, now: ['2@tags'], wait: '@system' })) + t.lab(A + 48, 362, ['Mia', 'absent', 'call back'], { on: 2, wait: '@system' }) + part(text(A + 22, 411, t.tag('&lt;/example&gt;')), KP({ on: 2, wait: '@system' }));
    s += role(B, 268, 'User', { on: 3, wait: '@user' }) + part(k.msg(0, 246, ['Mia has a cold and stays at home', 'on Friday. Can you call me?'], { right: B + W - 18 }).s, KP({ on: 3, wait: '@user' })) + role(B, 366, 'Reply', { on: 3, wait: '@reply' }) + t.lab(B + 112, 358, ['Mia', 'absent', 'call back'], { on: 3, now: ['3@reply', '4@reply'], wait: '@reply' });
    s += part(label(0, 414, 'Its own earlier reply', null, { left: B + 112 }), { on: 4, now: ['4@own'], wait: '@own' });
    s += t.note(A, 580, 'Right form: 50 of 50. Real runs, two examples', { on: 5, wait: '@form' }) + t.note(B, 580, 'Right form: 49 of 50. Real runs, two examples', { on: 5, wait: '@form' });
    [A, B].forEach(function (x, i) { s += part('<path class="rule" d="M' + (x + 20) + ',446 H' + (x + W - 20) + '"/>', KP({ on: i ? 1 : 0, wait: 0 })) + part(t.hl(x + 12, 456, W - 24, 78) + text(x + 22, 502, 'User', { c: 'k' }) + k.msg(0, 472, ['Ella is allergic to nuts.'], { right: x + W - 24 }).s, KP({ on: i ? 1 : 0, now: ['6@last'], wait: 0 })); });
    s += part(label(0, 622, 'Your own reply at the end: error 400', null, { left: B }), { on: 7, now: ['7@reject'], wait: '@ends' });
    return { s: s };
  };

  // step 7: the bears
  S[7] = function () {
    var s = '', X = [470, 750, 1030], Y = 276, who = [[2, 2], [2, 0], [1, 0]];
    who[0] = [1, 2];
    s += t.fig('Jack', 170, 330, 1.7, { on: 0, now: ['1@jack', '6@he'] }) + part(label(170, 376, 'Jack'), { on: 0, now: ['1@jack', '6@he'] });
    X.forEach(function (x, i) { s += t.box(x, Y, 1.9, { on: i ? 1 : 0, now: ['1@boxes', '2@bear', ['3@family', '4@box', 0][i] || '1@finished'], wait: L(1, '@finished') + i * 200 }, { who: who[i], toy: 1 }); });
    s += part(label(X[0], 386, 'Two children: right'), { on: 3, now: ['3@children'], wait: '@children' }) + part(label(X[1], 386, 'Two adults: wrong'), { on: 4, now: ['4@adults'], wait: '@adults' }) + part(label(X[2], 386, 'One adult: wrong'), { on: 4, now: ['4@too'], wait: '@too' });
    s += t.box(470, 548, 1.5, { on: 5, now: ['5@box', '6@packed', '7@copied'], wait: '@box' }, { who: [2, 2], toy: 1 }) + two(label(470, 618, 'The box of Jack'), 5, '@box', '@jack');
    s += t.card(630, 490, 420, ['For a family with children.', 'Jack did not say that.'], { on: 6, now: ['6@family'], wait: '@family' }, { c: '#C07F6E' });
    s += part(label(0, 616, 'Copied: also the bear', null, { left: 630 }), { on: 7, now: ['7@copied'], wait: '@copied' });
    return { s: s };
  };

  // step 8: the third part of the labels
  S[8] = function () {
    var s = '', X = 92, R = 680, no = [11, 24, 31, 45];
    s += t.paper(X, 108, 520, 228, 'The example', GREEN, { on: 0, now: ['1@example'] }) + part(text(X + 28, 206, 'Mia has a cold and stays at home') + text(X + 28, 238, 'on Friday. Can you call me?'), KP({ on: 0 }));
    s += t.lab(X + 28, 290, ['Mia', 'absent', 'call back'], { on: 0, off: '1@call' }) + t.lab(X + 28, 290, ['Mia', 'absent', 'call back'], { on: 1, now: ['1@call', '2@third'], wait: '@call' }, { bad: 2 });
    s += part(k.halo(474, 312, 36, 16) + k.draw('ToyBear', 474, 312, 2.1), { on: 1, now: ['1@bear'], cls: 'keep', wait: '@bear' });
    s += t.put(R, 136, 'Labels for the ten new messages', { on: 3, wait: '@messages' }, t.B) + t.fifty(R, 160, function () { return 'off'; }, { on: 3, wait: '@messages' }, 28, 35);
    s += t.over(R, 160, t.seq(0, 50).filter(function (i) { return no.indexOf(i) < 0; }), 'bad', { on: 4, wait: '@forty' }, 28, 35) + part(label(0, 366, '46 of 50: a third part', null, { left: R }), { on: 4, now: ['4@third'], wait: '@third' }) + t.note(R, 420, t.REAL, { on: 4, wait: '@forty' });
    s += part(text(X, 382, 'Real labels', t.B), KP({ on: 4, wait: '@labels' })) + t.lab(X, 424, ['Omar', 'absent', 'no follow-up needed'], { on: 4, wait: '@labels' }, { bad: 2 });
    s += t.lab(X, 486, ['Ella', 'allergy alert', 'avoid peanuts'], { on: 5, now: ['5@avoid'], wait: '@nut' }, { bad: 2 }) + t.lab(X, 548, ['Ida', 'contact info update', 'confirm delivery address'], { on: 6, now: ['6@confirm'], wait: '@address' }, { bad: 2 });
    s += part(label(0, 486, 'Form: copied', null, { left: 730 }), { on: 7, now: ['7@form'], wait: '@form' }) + part(label(0, 548, 'Accident: copied too', null, { left: 730 }), { on: 7, now: ['7@accident'], wait: '@accident' });
    return { s: s };
  };
})();
