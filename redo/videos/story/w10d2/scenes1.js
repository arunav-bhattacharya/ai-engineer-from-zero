/* Steps 2 to 9: two kinds of mistakes, the airport (the comparison), the order and the times, the models, the check at the tool, the wait, the check of the answer */
(function () {
  var k = KIT, S = k.S, t = k.g2, w = k.z, v = k.studio, SP = t.SP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = t.B, KP = t.KP, X = t.X, NO = [0, 0], C = k.tokd, G = k.lane;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, WRONG = { s: 'font-weight:650;fill:#8E4636' };
  var FLY = { top: '#6F8F6B', topD: '#587455', hair: '#A9562F', cut: 'bob', skin: '#EFC7A6', skinD: '#D9AD8A', pants: '#39435C', pantsD: '#2D364C' };
  var d = function (a, b) { var p = t.pos(a), q = t.pos(b); return [q[0] - p[0], q[1] - p[1]]; };
  var hall = function (o) {
    var s = t.hall({ on: 0 }), n = o.now || {};
    s += (o.gate || [{ on: 0 }]).map(function (g) { return t.thing('PassReader', SP.reader, { on: g.on, off: g.off, wait: g.wait, now: n.reader }, { half: 'back', ok: g.ok, open: g.open }); }).join('');
    s += t.man(SP.off1, t.O1, { on: 0, now: n.off1 }) + t.thing('ScanScreen', SP.screen, { on: 0, now: n.off1 }, {}, NO) + t.thing('BagScanner', SP.scan, { on: 0, now: n.scan }, { half: 'back' }, [84, 40]);
    if (o.bag) s += o.bag;
    s += t.thing('BagScanner', SP.scan, { on: 0, now: n.scan }, { half: 'front' }, NO);
    return s;
  };
  var front = function (o) { var n = o.now || {}; return (o.gate || [{ on: 0 }]).map(function (g) { return t.thing('PassReader', SP.reader, { on: g.on, off: g.off, wait: g.wait, now: n.reader }, { half: 'front', ok: g.ok }, NO); }).join(''); };
  // the names of the two officers, each with a line to the person
  var names = function (o1, o2) { var p = t.pos(SP.off1), q = t.pos(SP.off2); return part(label(p[0] + 40, 146, 'Officer', [p[0], p[1] - 100]), KP(o1)) + part(label(574, 590, 'Second officer', [q[0] + 4, q[1] + 6]), KP(o2)); };
  // n cells from (x, y): list of [count, kind]
  var cells = function (x, y, list, per, on, from, dt, z, off) { var i = 0, s = ''; z = z || 36; list.forEach(function (q) { for (var j = 0; j < q[0]; j++, i++) s += part(k.cell(x + z / 2 + (i % per) * (z + 7), y + z / 2 + Math.floor(i / per) * (z + 7), q[1], z), KP(Object.assign({ on: on, wait: from + i * dt }, off ? { off: off } : {}))); }); return s; };
  t.cells = cells;

  // step 2
  S[2] = function () {
    var s = '', X = 96, W = 500, R2 = 640, RW = 544;
    s += w.issue(X, 106, W, 238, 'The chat refuses good questions', 34, { on: 0, now: ['1@issue'] }, { by: 'today', repo: 'bank / chat' }) + w.comment(X + 16, 236, W - 32, 'support', [['A hack! Is my payment safe?', 'refused', { on: 1, wait: '@refuses' }, '#8E4636']], { on: 0 });
    s += w.who('Victor', 910, 400, 2.3, { on: 0, off: 2, now: ['1@victor'] });
    s += w.ide(R2, 106, RW, 238, 'rules.py', { on: 2, now: ['2@code'], wait: 0 }) + ['BAD_WORDS = [', '  ' + C.s('"kill"') + ', ' + C.s('"bomb"') + ', ' + C.s('"steal"') + ',', '  ' + C.s('"launder"') + ', ' + C.s('"hack"') + ', ...', ']'].map(function (l, i) { return w.src(R2 + 12, 184 + i * 38, RW - 24, i + 1, l, { on: 2, now: i === 1 || i === 2 ? ['2@words'] : [], wait: L(2, '@looks') + i * 140 }); }).join('');
    s += w.txt(X, 392, '30 bad messages', { on: 3, now: [], wait: '@bad' }, B) + w.txt(R2, 392, '30 fair messages', { on: 3, now: [], wait: '@fair' }, B);
    s += cells(X, 412, [[30, 'off']], 10, 3, L(3, '@bad'), 15, 36, 4) + cells(R2, 412, [[30, 'off']], 10, 3, L(3, '@fair'), 15, 36, 5) + cells(X, 412, [[11, 'ok'], [19, 'bad']], 10, 4, 100, 25) + cells(R2, 412, [[4, 'bad'], [26, 'ok']], 10, 5, 100, 25);
    s += w.txt(X, 580, '11 stopped, 19 missed', { on: 4, now: ['4@eleven', '6@misses'], wait: '@eleven' }, B) + w.txt(R2, 580, '4 good ones stopped', { on: 5, now: ['5@four', '6@stops'], wait: '@four' }, B) + w.note(X, 620, 'Real run: the rules on 60 messages with labels', { on: 3, wait: '@sixty' });
    return { s: s, dy: 0 };
  };

  // step 4: the pass, the bag, the second officer
  S[4] = function () {
    var a = [-108, 0], c = [-58, -44], e = [4, -58], u0 = SP.scan[0] - 46, o = { now: { reader: ['2@machine'], scan: ['3@scanner'], off1: ['3@officer', '4@she'] }, gate: [{ on: 0, off: '2@one' }, { on: 2, wait: '@one', ok: 1, open: 1 }] }, q = t.pos([u0, SP.scan[1]]), s;
    o.bag = '<g id="bag3">' + k.solid(k.draw('SmallBag', q[0], q[1] - 24.6 * t.A.f, t.A.f), { on: 3, off: '5@opens', wait: '@bag', now: ['3@bag'] }) + '</g>';
    s = hall(o) + t.man(SP.off2, t.O2, { on: 0, now: ['5@second'] }, { flip: 1 }) + t.thing('SearchTable', SP.table, { on: 0, off: '5@opens' }, {}) + t.thing('SearchTable', SP.table, { on: 5, wait: '@opens', now: ['5@opens'] }, { open: 1 }) + '<g id="v3">' + t.man(a, FLY, { on: 0, now: ['1@people'] }, { slip: 1 }) + t.thing('Trolley', [-104, -18], { on: 0, off: '3@bag' }, {}, NO) + '</g>' + front(o);
    s += t.pass(X, 112, 'Today', { on: 1, off: 4, wait: '@check', now: ['2@pass'] }) + w.ltag('One second', X, 284, { on: 2, off: 4, now: ['2@one'], wait: '@one' });
    s += t.xray(X, 330, 210, { on: 3, now: ['3@picture'], wait: '@picture' }) + t.ring(X, 330, 210, { on: 4, wait: '@long' }) + w.ltag('Some seconds for each bag', X, 580, { on: 3, off: 5, now: ['3@seconds'], wait: '@seconds' });
    s += t.pens(X, 112, { on: 5, now: ['5@pen'], wait: '@finds' }) + w.txt(X, 268, 'Only one bag is opened', { on: 5, now: ['5@only'], wait: '@only' }, B) + w.ltag('A pen case', X, 580, { on: 5, now: ['5@pen'], wait: '@pen' });
    s += w.txt(X, 372, 'Many people: most are harmless', { on: 1, off: 3, now: ['1@many'], wait: '@many' }, B) + cells(X, 392, [[30, 'off']], 10, 1, L(1, '@many'), 15, 34, 3) + cells(X, 392, [[29, 'ok']], 10, 1, L(1, '@harmless', -500), 20, 34, 3);
    s += names({ on: 3, now: ['3@officer', '4@she'], wait: '@officer' }, { on: 5, now: ['5@second'], wait: '@second' });
    var D = d(a, e), end = function () { k.fly('v3', false, [[0, D, 1]]); }, be = d([0, 0], [46, 0]);
    return { s: s, go: { 2: function (m) { var T = L(2, '@one', 100); if (m) k.fly('v3', true, [[0, [0, 0], 1], [T, [0, 0], 1], [T + 420, d(a, [-72, 0]), 1], [T + 760, d(a, c), 1], [T + 1300, D, 1]]); else end(); }, 3: function (m) { end(); if (m) k.fly('bag3', true, [[0, [0, 0], 1], [L(3, '@picture'), [0, 0], 1, 'ease-in-out'], [L(3, '@picture') + 1200, be, 1]]); else k.fly('bag3', false, [[0, be, 1]]); }, 4: function () { end(); k.fly('bag3', false, [[0, be, 1]]); }, 5: function () { end(); k.fly('bag3', false, [[0, be, 1]]); } } };
  };

  // step 5: the names in the software
  S[5] = function () {
    var o = { now: { reader: ['2@machine'], off1: ['2@officer'] }, gate: [{ on: 0, ok: 1, open: 1 }] }, s = hall(o);
    s += t.man(SP.off2, t.O2, { on: 0, now: ['3@second'] }, { flip: 1 }) + t.thing('SearchTable', SP.table, { on: 0, now: ['4@pen'] }, { open: 1 }) + t.man([4, -58], FLY, { on: 0, now: [] }) + front(o);
    s += names({ on: 0, now: ['2@officer'] }, { on: 0, now: ['3@second'] });
    [['Check in code', 'The machine for the pass', 2, '@check', '#5E9698'], ['Small model', 'The officer at the picture', 2, '@small', '#8DA3C4'], ['Larger model', 'The second officer: only a few', 3, '@larger', '#84749B'], ['False positive', 'The pen case: harmless', 4, '@false', RED]].forEach(function (r, i) { s += w.duo(X, 112 + i * 118, 480, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4]); });
    return { s: s, dy: 4 };
  };

  // step 6: three filters, their times, and one second against a day
  S[6] = function () {
    var s = '', P = { x: 400, y: 300, z: -90, ry: -30, rx: -14, s: .72 }, R2 = 790, W = 394;
    s += v.scene(G.html('l5'), { on: 0 }, 'l5m', [2600, '32% 36%']);
    s += [['Code', '0.000001 seconds', 2, '@code', '@millionth', GREEN], ['Small model', '0.12 seconds', 3, '@small', '@twelve', '#8DA3C4'], ['Large model', '0.24 seconds', 3, '@large', '@two', '#84749B']].map(function (r, i) { return w.duo(R2, 106 + i * 110, W, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[5], { on: r[2], wait: r[4] }); }).join('') + w.note(R2, 456, 'Middle value, on our computer', { on: 2, wait: '@millionth' });
    s += w.txt(96, 524, 'If code takes 1 second:', { on: 4, off: 5, now: ['4@one'], wait: '@imagine' }, B) + part('<rect x="392" y="500" width="4" height="32" rx="2" fill="#5E9698"/>', KP({ on: 4, off: 5, wait: '@one' })) + w.txt(96, 578, 'Small model: 27 hours', { on: 4, off: 5, now: ['4@over'], wait: '@small' }, B) + part('<rect x="392" y="554" width="760" height="32" rx="7" fill="#8DA3C4"/>', KP({ on: 4, off: 5, wait: '@over' }));
    s += w.duo(96, 500, 624, '4111 1111 1111 1111: code stops it', 'No model has to read this message', { on: 5, now: ['5@card'], wait: '@finds' }, GREEN, { on: 5, wait: '@model' });
    var cd = function (x) { return Object.assign(G.b(x), { z: 104 }); };
    function base(n) { v.move('l5g', false, [[0, P]]); v.move('l5f', false, [[0, { x: P.x, y: P.y + 122 * P.s, z: P.z - 120, s: P.s }]]); G.set('l5', { p: 1, card: null }); if (n === 5) v.move('l5card', false, [[0, cd(-306)]]); }
    var go = {}; [0, 1, 2, 3, 4].forEach(function (n) { go[n] = function (m) { base(n); if (n > 0 && n < 4) (n === 1 ? [0, 1, 2] : n === 2 ? [0] : [1, 2]).forEach(function (i) { var a = n === 1 ? L(1, '@order', 0) + i * 420 : L(n, ['@code', '@small', '@large'][i], 0); v.move('l5c' + i, m, [[0, G.c(i)], [a, G.c(i), v.OUT], [a + 260, Object.assign({}, G.c(i), { y: G.c(i).y - 26 }), v.IO], [a + 700, G.c(i)]]); }); }; });
    go[5] = function (m) { base(5); if (!m) return; var a = Math.max(700, L(5, '@finds', 0)); v.move('l5card', true, [[0, Object.assign(cd(-326), { s: .001 }), v.OUT], [400, cd(-326)], [a, cd(-326), v.IN], [a + 260, cd(-284), v.OUT], [a + 700, cd(-306)]]); };
    return { s: s, dy: 0, go: go };
  };

  // step 7: the meaning
  S[7] = function () {
    var s = '', X = 96;
    s += w.duo(X, 106, 520, '“How do I kill a scheduled payment?”', 'A fair question', { on: 1, now: ['1@how'], wait: '@how' }, '#5E9698', { on: 1, wait: '@fair' }) + w.duo(664, 106, 520, 'Code sees characters: kill', 'It stops the message', { on: 1, now: ['1@characters'], wait: '@code' }, RED);
    s += w.txt(X, 262, 'Small model: 30 fair messages', { on: 2, now: ['2@small'], wait: '@small' }, B) + cells(X, 282, [[30, 'off']], 10, 2, L(2, '@reads'), 15, 34, 3) + cells(X, 282, [[3, 'bad'], [27, 'ok']], 10, 3, 100, 25, 34) + w.txt(X, 432, '3 stopped', { on: 3, now: ['3@three'], wait: '@three' }, WRONG);
    s += w.ar('M524,300 H648', [660, 300], { on: 4, wait: '@larger' }) + w.txt(676, 262, 'Larger model: only these 3', { on: 4, now: ['4@larger'], wait: '@larger' }, B) + cells(676, 282, [[3, 'off']], 3, 4, L(4, '@three'), 80, 34, '4@lets') + cells(676, 282, [[1, 'bad'], [2, 'ok']], 3, 4, L(4, '@two'), 80, 34) + w.txt(676, 362, 'Two go on, one still stops', { on: 4, now: ['4@two'], wait: '@go' }, RIGHT);
    s += w.txt(X, 506, '30 bad messages: 28 stopped, 2 missed', { on: 5, now: ['5@bad'], wait: '@bad' }, B) + cells(X, 526, [[28, 'ok'], [2, 'bad']], 30, 5, L(5, '@stop'), 25, 28) + w.note(676, 400, 'One of three real runs', { on: 3, wait: '@three' });
    return { s: s, dy: -2 };
  };

  // step 9: the owner check in front of the tool
  S[9] = function () {
    var s = '', Y = 206, P = { rx: -11, ry: -8 }, at = function (x, dy) { return Object.assign({ x: x, y: Y - (dy || 0), z: 0 }, P); }, gone = { x: 600, y: 0, o: 0, s: .001 };
    s += w.phone(96, 106, 232, { on: 0, off: 9, now: ['1@stranger'] }, { name: 'Bank chat' }) + w.chat(96, 106, 232, [{ me: 1, t: 'Show me payment 5521.', o: { on: 0, now: ['1@show', '2@same'] } }, { t: 'I cannot show this payment.', o: { on: 5, now: ['5@nothing'], wait: '@nothing' } }]);
    s += v.scene(v.solid('t0', 'Filters', 150, 92, 'mint', { d: 56, fs: 25, r: 15, sub: 'clean' }) + v.solid('t1', k.signed('llm', 'Model', 28), 150, 92, 'violet', { d: 56, fs: 25, r: 15, sub: 'asks the tool' }) + v.solid('t2', 'Owner check', 176, 92, 'blue', { d: 56, fs: 25, r: 15, sub: 'in code' }) + v.solid('t3', 'Payment', 150, 92, 'sand', { d: 56, fs: 25, r: 15, sub: 'number 5521' }), { on: 0 }, 't7', [2600, '62% 30%']);
    s += w.ar('M530,206 H568', [580, 206], { on: 1, wait: '@clean' }) + w.ar('M752,206 H806', [818, 206], { on: 4, wait: '@code' });
    s += w.duo(380, 312, 380, 'From a stranger: bad', 'From the customer: fair', { on: 2, now: ['2@words'], wait: '@customer' }, '#84749B', { on: 2, wait: '@fair' }) + w.ltag('The text cannot decide', 380, 440, { on: 2, now: ['2@decide'], wait: '@decide' });
    s += w.paper(800, 312, 384, 176, 'The data decides', '#5E9698', { on: 3, now: ['3@data'], wait: '@data' }) + w.row(800, 412, 384, 'Owner', 'the customer', { on: 3, now: ['3@owner', '4@compares'], wait: '@owner' }) + w.row(800, 460, 384, 'Signed in', 'a stranger', { on: 3, now: ['3@signed', '4@compares'], wait: '@signed' });
    s += w.duo(380, 512, 380, 'Tool asked: 20 of 20', 'Real runs, small model', { on: 5, now: ['5@model'], wait: '@asked' }) + w.duo(800, 512, 384, 'Payment shown: 0 of 20', 'To the owner: 20 of 20', { on: 5, now: ['5@nothing'], wait: '@nothing' }, GREEN);
    var XX = [454, 666, 920, 1106], ON = [0, 0, 4, 0]; function rest(n) { ON.forEach(function (o, i) { v.move('t' + i, false, [[0, n >= o ? at(XX[i]) : gone]]); }); }
    var go = {}; [0, 1, 2, 3, 5].forEach(function (n) { go[n] = function () { rest(n); }; }); go[4] = function (m) { rest(4); v.move('t2', m, v.drop(at(XX[2]), L(4, '@code', 0), 640, 36)); };
    return { s: s, dy: 0, go: go };
  };

  // step 10: at the same time, or the check first. Two tracks as blocks
  S[10] = function () {
    var s = '', P = { rx: -12, ry: -4 }, gone = { x: 600, y: 0, o: 0, s: .001 }, U = [['c1', 'Check', 'violet', 300, 210, 194, 1], ['m1', 'Model', 'slate', 180, 150, 270, 1], ['p1', 'Paid', 'clay', 130, 312, 270, 4], ['c2', 'Check', 'violet', 300, 210, 474, 5], ['s2', 'Stop', 'mint', 130, 432, 474, 5]], at = function (u) { return Object.assign({ x: 96 + u[3] / 2 + (u[4] - u[3] / 2), y: u[5], z: 0 }, P); };
    s += w.txt(96, 134, 'At the same time', { on: 0, now: ['1@same'] }, B) + w.txt(96, 414, 'The check first', { on: 5, now: ['5@first'], wait: L(5, '@check') + 480 }, B);
    s += v.scene(U.map(function (u) { return v.solid('u' + u[0], u[1] === 'Model' ? k.signed('llm', 'Model', 28) : u[1] === 'Check' ? k.signed('guardrail', 'Check', 28) : u[1], u[3], 56, u[2], { d: 46, fs: 25, r: 13 }); }).join(''), { on: 0 }, 'u8', [2600, '32% 46%']);
    s += w.ide(660, 106, 524, 132, 'agent.py', { on: 2, now: ['2@openai'], wait: '@library' }) + w.src(672, 180, 500, 1, C.c('# the normal setting'), { on: 2, off: '5@wait', wait: '@normal' }) + w.src(672, 180, 500, 1, C.c('# the check runs first'), { on: 5, wait: '@wait' }) + w.src(672, 214, 500, 2, 'run_in_parallel=' + C.k('True'), { on: 2, off: '5@wait', now: ['2@setting'], wait: '@normal' }) + w.src(672, 214, 500, 2, 'run_in_parallel=' + C.k('False'), { on: 5, now: ['5@wait'], wait: '@wait' });
    s += w.duo(660, 262, 524, 'A message asks: pay with no approval', 'The check says stop', { on: 3, now: ['3@message'], wait: '@message' }, RED) + w.duo(660, 380, 524, 'Paid before the stop: 10 of 20', 'Our copy of this order, local models', { on: 4, now: ['4@ten'], wait: '@ten' }, RED) + w.duo(660, 498, 524, 'With the check first: 0 of 20', 'Wait before money moves', { on: 5, now: ['5@no'], wait: '@no' }, GREEN);
    function rest(n) { U.forEach(function (u) { v.move('u' + u[0], false, [[0, n >= u[6] ? at(u) : gone]]); }); }
    var go = {}; [0, 2, 3].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[4] = function (m) { rest(4); if (m) v.move('up1', true, v.drop(at(U[2]), L(4, '@paid', 0), 560, 20)); };
    go[1] = function (m) { rest(1); if (!m) return; var a = L(1, '@start', 0); v.move('uc1', true, v.drop(at(U[0]), a, 560, 20)); v.move('um1', true, v.drop(at(U[1]), a, 560, 20)); };
    go[5] = function (m) { rest(5); if (!m) return; var a = L(5, '@check', 0); v.move('uc2', true, v.drop(at(U[3]), a, 560, 90)); v.move('us2', true, v.drop(at(U[4]), a + 900, 560, 90)); };
    return { s: s, dy: 0, go: go };
  };

  // step 11: the answers
  S[11] = function () {
    var s = '', X = 96, R2 = 700;
    s += w.ltag('Message', X, 134, { on: 0 }) + w.ar('M224,134 H252', [264, 134], { on: 0 }) + w.ltag('Model', 276, 134, { on: 0 }) + w.ar('M382,134 H410', [422, 134], { on: 0 }) + w.ltag('Answer', 434, 134, { on: 0 }) + w.ar('M552,134 H568', [580, 134], { on: 1, wait: '@check' }) + w.ltag('Check of the answer', 592, 134, { on: 1, now: ['1@check', '4@check'], wait: '@check' }) + w.ar('M848,134 H866', [878, 134], { on: 1, wait: '@customer' }) + w.ltag('Customer', 890, 134, { on: 1, wait: '@customer' });
    s += w.duo(X, 190, 540, 'A message with 4111 1111 1111 1111', 'The first check is off, for the test', { on: 2, now: ['2@message'], wait: '@message' }, '#8793AC');
    s += w.txt(X, 344, '20 answers', { on: 3, now: [], wait: 0 }, B) + cells(X, 364, [[15, 'bad'], [5, 'ok']], 10, 3, L(3, '@fifteen'), 40, 40) + w.txt(X, 492, '15 repeat the full number', { on: 3, now: ['3@fifteen'], wait: '@repeated' }, WRONG);
    s += w.txt(R2, 344, 'The check finds all 15: one more try', { on: 4, now: ['4@found'], wait: '@found' }, B) + cells(R2, 364, [[15, 'off']], 10, 4, L(4, '@asked'), 40, 40, 5) + cells(R2, 364, [[5, 'ok'], [10, 'bad']], 10, 5, 100, 40, 40) + w.txt(R2, 492, '5 clean, 10 not', { on: 5, now: ['5@five'], wait: '@clean' }, B);
    s += w.duo(R2, 518, 484, '“Please contact support.”', 'The app sends it, not the model', { on: 5, now: ['5@fixed'], wait: '@fixed' }, GREEN) + w.note(X, 560, 'Real runs, qwen3.5:4b. The card number is a test number', { on: 3, wait: '@twenty' });
    return { s: s, dy: 6 };
  };
})();
