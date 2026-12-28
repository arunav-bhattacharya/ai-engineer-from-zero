/* Steps 9 to 15: the test, the calls, the path that nobody knows, the limits, which one, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, g = k.l4, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  // step 9: the test with a fake model
  S[9] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088, ln = [[C.c('# test the workflow\'s rule with a fake model. No model is called.'), 1, '@model', ['1@model']], [C.k('def') + ' ' + C.f('fake_chat') + '(messages, system):', 2, '@function', ['2@function']], ['    ' + C.k('return') + ' ' + C.s('"waiver"') + ' ' + C.k('if') + ' system.' + C.f('startswith') + '(' + C.s('"Label"') + ') ' + C.k('else') + ' ' + C.f('decision_in') + '(system)', 2, '@same', ['2@label']], [C.k('assert') + ' ' + C.f('handle') + '(' + C.s('"… late fee on ACC-1001."') + ') == ' + C.s('"approved"'), 3, '@test', ['3@approved', '3@first']], [C.k('assert') + ' ' + C.f('handle') + '(' + C.s('"… late fee on ACC-1002."') + ') == ' + C.s('"declined"'), 4, '@test', ['4@declined', '4@second']]];
    s += w.ide(X, 104, W, 254, 'test_waiver_rule.py, shortened', { on: 0, now: ['1@test'] }) + ln.map(function (q, i) { return w.src(X + 12, 180 + i * 38, W - 24, i + 1, q[0].replace(/^    /, nb('    ')), { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += w.term(X, 380, W, 132, 'Terminal', { on: 5, now: ['5@test'], wait: 0 }) + w.typ('ty9', X + 12, 450, W - 24, '$ uv run pytest -q test_waiver_rule.py', { on: 5, now: [], wait: 0 }, 200, 42) + w.cmd(X + 12, 490, W - 24, '1 passed', { on: 5, now: ['5@same'], wait: '@same' });
    s += t.duo(X, 534, 530, 'Workflow: one test', 'The same result each time', { on: 5, now: ['5@result'], wait: '@gives' }, GREEN, 0, { on: 5, wait: '@same' }) + t.duo(X + 558, 534, 530, 'Agent: many runs', 'Send each message often, and count', { on: 6, now: ['6@agent'], wait: '@agent' }, BAD, 0, { on: 6, wait: '@many' });
    return k.typed({ s: s }, 6);
  };

  // step 10: the calls. Each call of the agent is longer, because the whole text goes with it
  S[10] = function () {
    var s = '', X = 96, R1 = 184, R2 = 350, F = function (y) { return { x: 690, y: y + 62, z: 0, rx: -15, ry: -4 }; }, WB = [['a', 'Label', 170, 2, '@workflow'], ['b', 'Reply', 170, 2, '@calls']], AB = [['c', 'Call 1', 116, 4, '@new', 0], ['d', 'Call 2', 170, 4, '@tool', 0], ['e', 'Call 3', 226, 4, '@tool', 600], ['h', '?', 66, 4, '@nobody', 0]], x = 290, pos = {}, list = [{ id: 'g10f', at: function () { return F(R1); } }, { id: 'g10k', at: function () { return F(R2); } }];
    WB.forEach(function (b) { pos[b[0]] = { x: x + b[2] / 2, y: R1, z: 0, rx: -15, ry: -4 }; x += b[2] + 24; }); x = 290; AB.forEach(function (b) { pos[b[0]] = { x: x + b[2] / 2, y: R2, z: 0, rx: -15, ry: -4 }; x += b[2] + 24; });
    s += w.txt(X, R1 + 8, 'Workflow', { on: 0, now: ['2@workflow'] }, B) + w.txt(X, R2 + 8, 'Agent', { on: 0, now: ['4@agent'] }, B);
    s += v.scene(v.solid('g10f', '', 860, 16, 'slate', { d: 90, r: 8 }) + v.solid('g10k', '', 860, 16, 'slate', { d: 90, r: 8 }) + WB.map(function (b) { return v.solid('g10' + b[0], b[1], b[2], 92, 'mint', { d: 60, fs: 28, r: 16 }); }).join('') + AB.map(function (b, i) { return v.solid('g10' + b[0], b[1], b[2], 92, i === 3 ? 'slate' : 'sand', { d: 60, fs: 28, r: 16 }); }).join(''), { on: 0 }, 'g10', [2600, '50% 30%']);
    s += part(label(0, 128, 'Each call: time and money', null, { right: 1184 }), { on: 1, off: 2, now: ['1@time'], wait: '@time' }) + part(label(0, 128, '2 calls, never more', null, { right: 1184 }), { on: 2, now: ['2@two', '3@never'], wait: '@two' }) + part(label(0, 300, 'After each tool', null, { right: 1184 }), { on: 4, now: ['4@after'], wait: '@after' });
    s += t.duo(X, 446, 530, 'The price is known before', 'Two calls for each message', { on: 3, now: ['3@price'], wait: '@price' }, GREEN, 0, { on: 3, wait: '@before' }) + t.duo(X + 558, 446, 530, 'Each call is larger', 'The whole text goes with it again', { on: 5, now: ['5@whole', '5@larger'], wait: '@whole' }, BAD, 0, { on: 5, wait: '@again' });
    s += [['Workflow', '$3.36', GREEN], ['Agent', '$11.25', BAD]].map(function (q, i) { return t.duo(X + i * 279, 552, 260, q[1], q[0], { on: 6, now: ['6@three'], wait: i ? '@cost' : '@eight' }, q[2]); }).join('') + w.note(X + 558, 590, 'Run with 8, price for 1,000 messages:', { on: 6, wait: '@example' }) + w.note(X + 558, 620, 'example prices, a scripted model', { on: 6, wait: '@example' });
    var m10 = function (b) { var m = {}; m[b[3]] = function () { return v.drop(pos[b[0]], L(b[3], b[4], 0) + (b[5] || 0), 620, 130); }; if (b[0] === 'c' || b[0] === 'd' || b[0] === 'e') m[5] = function () { return hop(pos[b[0]], L(5, '@each', 0) + 'cde'.indexOf(b[0]) * 350); }; if (b[3] === 2) m[2] = function () { var d = v.drop(pos[b[0]], L(2, b[4], 0), 620, 130), e = Math.max(d[d.length - 1][0] + 200, L(2, b[0] === 'a' ? '@label' : '@reply', 0)); return d.concat(hop(pos[b[0]], e).slice(1)); }; return m; };
    return { s: s, dy: -6, go: t.act(6, list.concat(WB.concat(AB).map(function (b) { return { id: 'g10' + b[0], at: function (n) { return n >= b[3] && pos[b[0]]; }, m: m10(b) }; }))) };
  };

  // step 11: a trail with branches, and the agent that follows it
  S[11] = function () {
    var s = '', Y = [170, 300, 430], P0 = { x: 214, y: 300, z: 0, rx: -14, ry: 6 }, Q1 = Y.map(function (y) { return { x: 610, y: y, z: 0, rx: -14, ry: -3 }; }), Q2 = Y.map(function (y) { return { x: 1010, y: y, z: 0, rx: -14, ry: -8 }; }), CW = ['@bank', '@date', '@card'], AG = [{ x: 214, y: 190, z: 90, rx: -14, ry: 6 }, mix(Q1[0], { x: 794, y: 236, z: 90, s: .84 }), mix(Q1[2], { x: 794, y: 366, z: 90, s: .84 })];
    s += v.scene(v.solid('g11p', 'Payment<br>failed 3 times', 236, 130, 'clay', { d: 80, fs: 29, r: 20 }) + ['Account closed?', 'New due date?', 'Card limit?'].map(function (q, i) { return v.solid('g11q' + i, q, 250, 82, 'sand', { d: 50, fs: 27, r: 16 }); }).join('') + ['Read the bank link', 'Read the bill', 'Read the payments'].map(function (q, i) { return v.solid('g11r' + i, q, 270, 82, t.ICE, { d: 50, fs: 27, r: 16 }); }).join('') + v.solid('g11a', k.signed('agent', 'Agent', 26), 142, 58, 'violet', { d: 34, fs: 27, r: 14 }), { on: 0 }, 'g11', [2600, '50% 40%']);
    s += w.txt(96, 134, 'Why build an agent?', { on: 1, off: 2, wait: '@why' }, B) + w.txt(96, 134, 'Another job: find the cause', { on: 2, wait: '@another' }, B) + part(label(214, 412, 'Nobody knows why'), { on: 2, now: ['2@nobody'], wait: '@nobody' }) + Y.map(function (y, i) { return w.ar('M348,300 C400,300 400,' + y + ' 452,' + y, [466, y], { on: 3, wait: CW[i] }) + w.ar('M752,' + y + ' H842', [856, y], { on: 4, wait: L(4, '@leads') + i * 260 }); }).join('');
    s += t.duo(96, 520, 530, 'Each path by hand?', 'One case is always missing', { on: 5, now: ['5@hand'], wait: '@hand' }, BAD, 0, { on: 5, wait: '@missing' }) + t.duo(654, 520, 530, 'An agent follows the trail', 'The last result picks the next step', { on: 6, now: ['6@agent'], wait: '@agent' }, GREEN, 0, { on: 6, wait: '@follow' });
    return { s: s, go: t.act(6, [{ id: 'g11p', at: function (n) { return n > 1 && P0; }, m: { 2: function () { return v.slide(P0, L(2, '@payment', 0), 700, -240); } } }, { id: 'g11a', at: function (n) { return n > 5 && AG[2]; }, m: { 6: function () { var a = L(6, '@agent', 0), b = L(6, '@follow', 0); return [[0, mix(AG[0], { s: .001 })], [a, mix(AG[0], { s: .001 }), v.OUT], [a + 400, AG[0]], [b, AG[0], v.IO], [b + 600, AG[1]], [b + 800, AG[1], v.IO], [b + 1400, AG[2]]]; } } }].concat(Y.map(function (y, i) { return { id: 'g11q' + i, at: function (n) { return n > 2 && Q1[i]; }, m: { 3: function () { return v.slide(Q1[i], L(3, CW[i], 0), 640, -160); } } }; })).concat(Y.map(function (y, i) { return { id: 'g11r' + i, at: function (n) { return n > 3 && Q2[i]; }, m: { 4: function () { return v.slide(Q2[i], L(4, '@leads', 0) + 200 + i * 260, 640, -160); } } }; }))) };
  };

  // step 12: the agent in a box of glass, as one station of a workflow
  S[12] = function () {
    var s = '', X = 96, W = 1088, TW = 560, P = { x: 640, y: 250, rx: -14, ry: -4 }, CS = { x: 196, y: 250, z: 0, rx: -14, ry: -4 }, CE = { x: 1084, y: 250, z: 0, rx: -14, ry: -4 }, AG = v.on(P, { x: -168, y: 0, z: -14 }), TL = [0, 1, 2].map(function (i) { return v.on(P, { x: 100, y: -52 + i * 52, z: -14 }); });
    s += v.scene(v.shade('g12g', 1140, 70, .1) + v.solid('g12s', k.signed('source', 'Code', 28) + '<br>starts it', 176, 128, 'blue', { d: 74, fs: 28, r: 20 }) + v.glass('g12w', TW, 206, '', { d: 80, r: 26, e: 7 }) + v.solid('g12a', k.signed('agent', 'Agent', 32), 170, 120, 'violet', { d: 50, fs: 31, r: 20 }) + ['Read the bank link', 'Read the bill', 'Read the payments'].map(function (q, i) { return v.solid('g12t' + i, q, 266, 43, 'sand', { d: 34, fs: 23, r: 11 }); }).join('') + v.solid('g12e', k.signed('source', 'Code', 28) + '<br>checks it', 176, 128, 'blue', { d: 74, fs: 28, r: 20 }), { on: 0 }, 'g12', [2600, '50% 30%']);
    s += w.ar('M304,250 H332', [346, 250], { on: 5, wait: '@starts' }) + w.ar('M932,250 H962', [976, 250], { on: 5, wait: '@checks' });
    s += [['Tools that read', 'It cannot move money', 2, '@tools', '@money'], ['Eight steps', 'Then a person gets it', 3, '@eight', '@person'], ['A repair', 'A person must approve', 4, '@repair', '@approve']].map(function (q, i) { return t.duo(X + i * 369, 406, 350, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); }).join('');
    s += t.duo(X, 516, 1088, 'A fixed path outside', 'And an agent for one hard step', { on: 6, now: ['6@fixed'], wait: '@fixed' }, GREEN, 0, { on: 6, wait: '@agent' }) + part(label(0, 128, 'One step in a workflow', null, { left: 540 }), { on: 5, now: ['5@one'], wait: '@one' });
    return { s: s, go: t.act(6, [{ id: 'g12g', at: function () { return { x: 640, y: 376, z: -240 }; } }, { id: 'g12w', at: function () { return P; } }, { id: 'g12a', at: function () { return AG; }, m: { 3: function () { return hop(AG, L(3, '@stops', 0), 12); } } }, { id: 'g12s', at: function (n) { return n > 4 && CS; }, m: { 5: function () { return v.slide(CS, L(5, '@starts', 100), 700, -220); } } }, { id: 'g12e', at: function (n) { return n > 4 && CE; }, m: { 5: function () { return v.slide(CE, L(5, '@checks', 100), 700, 220); } } }].concat(TL.map(function (q, i) { return { id: 'g12t' + i, at: function (n) { return n > 1 && q; }, m: { 2: function () { return v.slide(q, L(2, '@tools', 0) + i * 200, 620, 240); } } }; }))) };
  };

  // step 13: three questions from top to bottom, and the best choice at the right
  S[13] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Can you write the steps down?', 'Before the first message', 'Yes', 'A workflow', 'Cheaper, and you can test it', 2, 3, '@write', '@workflow', '@cheaper', GREEN],
      ['Does a rule decide?', 'Money, access, a contract', 'Yes', 'The rule in code', 'Also if the rest is an agent', 4, 5, '@rule', '@code', '@also', GREEN],
      ['Does the next step depend', 'on what the last one finds?', 'Yes', 'An agent', 'Only for this part', 6, 7, '@depend', '@agent', '@only', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 14: two columns. Each rule has its reason under it
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Write the steps on paper first', 'Often a workflow is enough', 2, '@write', '@often'],
      ['Let the model do the language', 'Code cannot read a free text', 3, '@language', '@code'],
      ['Give an agent a limit of steps', 'It does not know when to stop', 4, '@limit', '@know'],
      ['Send the same cases to both', 'Then you can compare', 5, '@same', '@compare']]],
      ['Do not', '#F6E9E3', [
      ['Write a money rule only as text', 'The model can skip it', 7, '@money', '@skip'],
      ['Start with many agents', 'One is hard enough to test', 8, '@many', '@hard'],
      ['Trust one good run of an agent', 'The next one can be different', 9, '@trust', '@next']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 15: both designs, one above the other, and the task
  S[15] = function () {
    var SG = { Message: 'message', 'Rule in code': 'source', Reply: 'answer', Agent: 'agent', Tools: 'tool', Person: 'person' };      // the known signs of the things
    var s = '', X = 96, TY = 430, R1 = 168, R2 = 312, at = function (x, y) { return { x: x, y: y, z: 0, rx: -15, ry: -3 }; }, T1 = [['a', 'Message', 'sky', 160, 1, '@message', 316], ['b', 'Label', t.ICE, 160, 2, '@workflow', 528], ['c', 'Rule in code', 'blue', 210, 2, '@rule', 768], ['d', 'Reply', t.ICE, 160, 2, '@words', 1010]], T2 = [['e', 'Message', 'sky', 160, 1, '@message', 316], ['f', 'Agent', 'violet', 170, 3, '@model', 594], ['o', 'Tools', 'sand', 170, 3, '@goes', 812], ['h', 'Person', 'mint', 160, 3, '@limits', 1084]], G = at(703, R2), all = T1.map(function (b) { return b.concat(R1); }).concat(T2.map(function (b) { return b.concat(R2); }));
    s += w.txt(X, R1 + 8, 'Workflow', { on: 0, now: ['2@workflow'] }, B) + w.txt(X, R2 + 8, 'Agent', { on: 0, now: ['3@agent'] }, B);
    s += v.scene(v.shade('g15g', 1100, 60, .1) + v.glass('g15w', 450, 116, '', { d: 74, r: 24, e: 7 }) + all.map(function (b) { return v.solid('g15' + b[0], SG[b[1]] ? k.signed(SG[b[1]], b[1], 26) : b[1], b[3], 76, b[2], { d: 46, fs: 26, r: 15 }); }).join(''), { on: 0 }, 'g15', [2600, '50% 25%']);
    s += [[404, 432, R1, 2, '@workflow'], [616, 647, R1, 2, '@rule'], [882, 914, R1, 2, '@words'], [404, 458, R2, 3, '@model'], [940, 988, R2, 3, '@limits']].map(function (q) { return w.ar('M' + q[0] + ',' + q[2] + ' H' + (q[1] - 12), [q[1], q[2]], { on: q[3], wait: q[4] }); }).join('');
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: one job of your own app', NAVY), KP({ on: 4, now: [], wait: 0 }));
    [['Take one job', 'That uses a model', 4, '@one', '@model'], ['Write its steps', 'One below the other', 5, '@write', '@below'], ['Mark the money steps', 'Are they code?', 6, '@mark', '@code']].forEach(function (q, i) { var x = X + 26 + [0, 330, 690][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 2, go: t.act(6, [{ id: 'g15g', at: function () { return { x: 690, y: 384, z: -200 }; } }, { id: 'g15w', at: function (n) { return n > 2 && G; }, m: { 3: function () { var a = L(3, '@agent', 0); return [[0, mix(G, { s: .001 })], [a, mix(G, { s: .001 }), v.OUT], [a + 600, G]]; } } }].concat(all.map(function (b) { var q = at(b[6], b[7]), m = {}; if (b[0] === 'f' || b[0] === 'o') q = v.on(G, { x: b[6] - 703, y: 0, z: -16 }); m[b[4]] = function () { return v.drop(q, L(b[4], b[5], 0), 620, 110); }; return { id: 'g15' + b[0], at: function (n) { return n >= b[4] && q; }, m: m }; }))) };
  };
})();
