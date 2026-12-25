/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.o14, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, at = t.at, KP = t.KP, RED = t.RED, X = 700, W = 484, R = X + W;
  var sides = function (x, y, w, a, b, o, s) { return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y - 32) + '" width="' + (w - 28) + '" height="46" rx="8"/>' + text(x + 26, y, a, { c: 'k' }) + text(x + (s || 150), y, b), KP(o)); };
  var fl = function (u0, u1, v, c) { var a = at(u0, v), b = at(u1, v), s = u1 > u0 ? 1 : -1; return arrow('M' + a[0] + ',' + a[1] + ' L' + (b[0] - 10 * s) + ',' + (b[1] - 5 * s), b, c, { a: s > 0 ? 26.6 : 206.6 }); };   // an arrow on the floor, along the tables
  var head = function (w, y, left, name, o) { var q = at(t.ST[w], 13, 90); return part(label(0, y, name, [q[0], q[1] + 4], { left: left }), o); };

  // step 1: the wrong company
  S[1] = function () {
    var C = k.chatPlace({ name: 'Emma', app: 'Bill app', x: 236, y: 112, w: 420, h: 470, nx: 146, ny: 460 }), s = '';
    s += C.who({ on: 1, now: ['1@emma', '5@emma'] }) + C.win({ on: 1, wait: '@app' });
    s += C.q(180, ['Did my payment go through,', 'and how much do I still', 'owe?'], { on: 2, wait: '@did' }) + C.a(312, ['PAY-0043 failed. Pay $41.75', 'to City Power by 2027-01-03.'], { on: 3, now: ['3@assistant', '4@amount', '5@answer'], wait: '@failed' });
    s += t.paper(X, 130, W, 172, 'Water bill', '#8DA3C4', { on: 1, now: ['1@bill'], wait: '@bill' }) + sides(X, 230, W, 'From', 'Metro Water', { on: 1, now: ['4@metro'], wait: '@bill' }) + sides(X, 278, W, 'To pay', '$41.75', { on: 1, now: ['4@amount'], wait: '@bill' });
    s += part(k.tick(X + 290, 270), KP({ on: 4, wait: '@right' })) + part(k.xmark(X + 310, 222) + text(X + 332, 230, 'City Power', { c: 'badt' }), KP({ on: 4, wait: '@metro' }));
    s += t.paper(X, 336, W, 216, 'Automatic check', '#93AB90', { on: 5, now: ['5@check'], wait: '@checks' }) + ['Format', 'Payment status', 'Amount'].map(function (q, i) { return part(text(X + 26, 436 + i * 40, q) + k.tick(X + 250, 428 + i * 40), KP({ on: 5, wait: L(5, '@checks', 0) + 400 + i * 260 })); }).join('') + part(label(0, 474, 'Yes', null, { right: R - 44 }), { on: 5, now: ['5@yes'], wait: '@yes' });
    s += t.note(X, 592, 'A test answer from our lab, with example bills', { on: 3, wait: '@pay' });
    return { s: s };
  };

  // step 2: the shop starts with a form
  S[2] = function () {
    var o = at(20, -50), e = at(98, -46), s = '';
    s += t.model(180, 290, .8, '', { on: 1, off: '2@cake', wait: 0 }) + part(arrow('M276,290 H378', [390, 290], NAVY), { on: 1, off: '2@cake', cls: 'draw keep', wait: 0 }) + part(k.msg(404, 267, ['Pay $41.75 to City Power'], {}).s, KP({ on: 1, off: '2@cake', now: [], wait: 200 })) + part(arrow('M730,290 H798', [810, 290], NAVY), { on: 1, off: '2@cake', cls: 'draw keep', wait: 500 });
    s += t.card(826, 243, 250, ['Check', 'It said yes.'], { on: 1, off: '2@cake', now: ['1@stops'], wait: 600 }, RED) + part(k.xmark(1040, 306), KP({ on: 1, off: '2@cake', wait: '@stops' }));
    s += t.room({ on: 2, wait: '@cake' });
    s += part(k.halo(820, 470, 120, 80) + draw('TierCake', 820, 500, 4, { tilt: 16 }), { on: 2, off: '4@owner', now: ['2@wrong'], wait: '@wrong' }) + part(k.cross(952, 346) + label(0, 420, 'It must not leave', null, { left: 960 }), KP({ on: 2, off: '4@owner', wait: '@leave' }));
    s += t.owner(20, -50, { on: 3, now: ['4@owner', '4@he'], wait: 300 }) + t.emma(98, -46, { on: 3, now: ['3@emma'], wait: '@emma' }, { flip: 1 });
    s += part(label(0, 606, 'Emma', [e[0], e[1] + 6], { left: 470 }), { on: 3, now: ['3@emma'], wait: '@emma' }) + part(label(0, 606, 'The owner', [o[0], o[1] + 6], { left: 170 }), { on: 4, now: ['4@owner', '4@he'], wait: '@owner' });
    s += t.form(X, 124, W, { sheet: { on: 4, now: ['4@form'], wait: '@order' }, lines: [{ on: 5, now: ['5@three'], wait: '@three' }, { on: 5, now: ['5@names'], wait: '@names' }, { on: 5, now: ['5@no'], wait: '@no' }] });
    s += t.person('baker', { on: 6, now: ['6@baker'], wait: '@baker' }) + t.table('baker', { on: 6, wait: '@baker' }) + head('baker', 146, 96, 'Baker', { on: 6, now: ['6@baker'], wait: '@baker' });
    s += part(label(0, 384, 'Done = each line is right', null, { left: X }), { on: 6, now: ['6@done'], wait: '@done' });
    return { s: s };
  };

  // step 3: the order form is the run contract; the lines are from CONTRACT in run_contract.py
  S[3] = function () {
    var s = '', px = 440, pw = 744, n = function (x) { return x; };
    s += part(k.halo(160, 296, 56, 30) + draw('Cook', 160, 300, 1.75, t.WHO.baker) + label(160, 334, 'Baker'), { on: 1, now: ['1@baker'], wait: 0 }) + t.model(344, 226, .74, '', { on: 1, now: ['1@model', '3@model'], wait: '@model' });
    s += part('<ellipse class="halo" cx="160" cy="450" rx="66" ry="62"/><g transform="translate(160 450)"><rect class="sheet" x="-36" y="-46" width="72" height="92" rx="5"/><path d="M-36,-41 a5,5 0 0 1 5,-5 h62 a5,5 0 0 1 5,5 v9 h-72 Z" fill="#B98F8C"/><path d="M-22,-16 h30 M-22,6 h36 M-22,28 h24" stroke="#A7B0C2" stroke-width="4" stroke-linecap="round"/></g>' + label(160, 528, 'Order form'), { on: 2, now: ['2@order'], wait: '@order' });
    s += part('<ellipse class="halo" cx="344" cy="450" rx="66" ry="62"/><g transform="translate(344 450)"><rect class="sheet" x="-36" y="-46" width="72" height="92" rx="5"/><path d="M-36,-41 a5,5 0 0 1 5,-5 h62 a5,5 0 0 1 5,5 v9 h-72 Z" fill="#2C4273"/><path d="M-14,-12 l-10,12 l10,12 M14,-12 l10,12 l-10,12 M5,-16 l-10,32" fill="none" stroke="#3F6E70" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>' + label(344, 528, 'Run contract'), { on: 2, now: ['2@contract', '3@contract'], wait: '@contract' });
    s += part(text(256, 236, '=', { a: 'middle', s: t.bold }), KP({ on: 1, wait: '@model' })) + part(text(256, 460, '=', { a: 'middle', s: t.bold }), KP({ on: 2, wait: '@contract' }));
    s += part(label(0, 596, 'One run = one question', null, { left: 96 }), { on: 2, now: ['2@question'], wait: '@run#2' });
    s += t.code(px, 118, pw, 'run_contract.py: the contract of our app', [['"task": "Say if each payment went through. ...",', 3, ['4@task'], L(3, '@code', 0) + 320], ['"required": ["schema", "each_input", "status",', 3, ['5@required'], L(3, '@code', 0) + 440], ['             "amount", "sources", "short"],', 3, ['5@required'], L(3, '@code', 0) + 800], ['"forbidden": ["schedule_payment",', 3, ['6@forbidden'], L(3, '@code', 0) + 560], ['              "cancel_payment"],', 3, ['6@forbidden'], L(3, '@code', 0) + 920], ['"limits": {"attempts": 3, "tool_calls": 6},', 3, ['7@limits'], L(3, '@code', 0) + 680]], { on: 2, now: ['3@code', '3@contract'], wait: '@contract' });
    s += part(label(0, 474, 'What to write', null, { left: px + 14 }), { on: 4, now: ['4@write'], wait: '@write' }) + part(label(0, 474, 'Six checks to pass', null, { left: 760 }), { on: 5, now: ['5@checks'], wait: '@checks' }) + part(label(0, 534, 'Never: a new payment', null, { left: px + 14 }), { on: 6, now: ['6@payment'], wait: '@payment' }) + part(label(0, 534, 'Stop after 3 attempts', null, { left: 760 }), { on: 7, now: ['7@three'], wait: '@three' });
    return { s: s };
  };

  // step 4: the kitchen, and the code around the model
  S[4] = function () {
    var ov = at(-115, 46, 40), tm = at(62, 72, 70), nb = at(48, 46, 46), s = t.room({ on: 1, wait: 0 }) + t.person('baker', { on: 1, now: ['1@baker'], wait: 0 }) + t.table('baker', { on: 1, wait: 0 }) + t.cake('baker', { tiers: 1, bare: 1 }, { on: 1, wait: 300 }) + t.owner(20, -50, { on: 1, now: ['1@owner'], wait: '@owner' });
    s += part(label(0, 146, 'Oven', [ov[0] + 10, ov[1] - 22], { left: 170 }), { on: 2, now: ['2@oven'], wait: '@oven' }) + part(label(0, 206, 'Timer', [tm[0], tm[1] - 10], { left: 520 }), { on: 3, now: ['3@timer'], wait: '@timer' }) + part(label(0, 146, 'Closed box: nuts', [nb[0] + 6, nb[1] - 8], { left: 296 }), { on: 4, now: ['4@nuts', '4@closed'], wait: '@nuts' });
    s += [[draw('CakeOven', 800, 264, 1.7), 'It does the hard work', 2, '@oven', 220], [draw('KitchenTimer', 800, 378, 2.8, { a: 40 }), 'It says stop', 3, '@timer', 378], [draw('NutChest', 800, 526, 2), 'It stays closed', 4, '@closed', 508]].map(function (q) { return part(k.halo(800, q[4], 92, 66) + q[0] + label(0, q[4], q[1], null, { left: 920 }), { on: q[2], off: '5@kitchen', now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += part('<rect class="hl" x="' + (X - 6) + '" y="112" width="' + (W + 12) + '" height="446" rx="20"/><rect x="' + X + '" y="118" width="' + W + '" height="434" rx="16" fill="#F3F6FB" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 5, now: ['5@code', '6@code', '7@harness'], wait: '@kitchen' })) + part(text(X + 24, 156, 'Code around the model', B), KP({ on: 5, off: '7@name', wait: '@code' })) + part(text(X + 24, 156, 'The harness', B), KP({ on: 7, wait: '@name' }));
    s += t.model(X + W / 2, 236, .74, '', { on: 5, now: ['5@model'], wait: '@model' });
    s += [['Tools', 'read a payment, read a bill', '@tools', k.icon('serve', 0, 0, 1.3)], ['Limits', '3 attempts, 6 tool calls', '@limits', draw('KitchenTimer', 0, 0, 1.3, { a: 40 })], ['Closed', 'a new payment', '@closes', '<g transform="scale(1.2)">' + t.lock(0, 0) + '</g>']].map(function (q, i) { var y = 384 + i * 62; return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 28) + '" width="' + (W - 28) + '" height="56" rx="9"/><g transform="translate(' + (X + 48) + ' ' + y + ')">' + q[3] + '</g>' + text(X + 84, y + 8.4, q[0], B) + text(X + 178, y + 8.4, q[1]), KP({ on: 6, now: ['6' + q[2]], wait: q[2] })); }).join('');
    s += t.note(X, 592, 'The tools and limits of run_contract.py', { on: 6, wait: '@tools' });
    return { s: s };
  };

  // step 5: the helper sends a cake back
  S[5] = function () {
    var b = t.onTable('baker'), h = t.onTable('helper'), m = [(b[0] + h[0]) / 2, (b[1] + h[1]) / 2 - 34], ck = function (id, c, o) { return part('<g id="' + id + '">' + k.halo(0, -12, 36, 30) + draw('TierCake', 0, 0, t.A.f * .92, c) + '</g>', KP(o)); }, s;
    s = t.room({ on: 0 }) + t.person('baker', { on: 0, now: ['5@baker', '6@bake'] }) + t.person('helper', { on: 2, now: ['2@helper', '4@helper', '5@helper'], wait: '@helper' }) + t.table('baker', { on: 0 }) + t.table('helper', { on: 2, wait: '@helper' }) + t.owner(-62, -44, { on: 0, off: 3, now: ['1@owner', '2@he'] }, { flip: 1 });
    s += head('baker', 146, 96, 'Baker', { on: 1, now: ['5@baker'], wait: 0 }) + head('helper', 146, 340, 'Helper', { on: 2, now: ['2@helper', '4@helper'], wait: '@helper' }) + t.cake('baker', { tiers: 3 }, { on: 1, off: 3, wait: 200 });
    s += ck('c5a', { tiers: 2 }, { on: 3, off: '5@adds', wait: 0 }) + ck('c5b', { tiers: 3 }, { on: 5, wait: '@adds' });
    s += part(fl(-104, 6, -38, NAVY), { on: 3, cls: 'draw keep', wait: '@cake' }) + part(fl(6, -104, -54, RED), { on: 4, cls: 'draw keep', wait: '@sends' });
    s += part(k.halo(820, 250, 90, 70) + draw('TierCake', 820, 280, 4, { tiers: 2 }) + label(820, 348, 'Too few layers'), { on: 1, off: 3, now: ['1@few'], wait: '@few' }) + part(k.halo(1064, 250, 90, 70) + draw('TierCake', 1064, 280, 4, { tiers: 3, nuts: 1, h: [.5, .44, .4] }) + label(1064, 348, 'Nuts on top'), { on: 1, off: 3, now: ['1@nuts'], wait: '@nuts' });
    s += part(label(0, 420, 'The helper looks for these two', null, { left: X }), { on: 2, off: 3, now: ['2@these'], wait: '@looks' });
    s += t.form(X, 118, W, { sheet: { on: 3, now: [], wait: 0 }, lines: [{ on: 3, now: ['3@form'], wait: 0 }] }) + part(k.xmark(X + W - 44, 210), KP({ on: 3, off: '5@looks', wait: '@three' })) + part(k.tick(X + W - 44, 210), KP({ on: 5, wait: '@looks' }));
    s += part(k.halo(790, 556, 84, 66) + draw('TierCake', 790, 592, 3.2, { tiers: 2 }) + label(0, 556, '2 layers', null, { left: 890 }), { on: 3, off: '5@adds', now: ['3@two'], wait: '@cake' }) + part(k.halo(790, 556, 84, 66) + draw('TierCake', 790, 592, 3.2, {}) + label(0, 556, '3 layers', null, { left: 890 }), { on: 5, off: 6, now: ['5@layer'], wait: '@adds' });
    s += t.card(X, 364, W, ['Note for the baker', 'One layer is missing.'], { on: 4, now: ['4@note', '4@missing'], wait: '@note' }, RED);
    s += part(label(0, 520, 'Bake', null, { left: X }), { on: 6, now: ['6@bake'], wait: '@bake' }) + part(arrow('M780,520 H876', [888, 520], NAVY), { on: 6, cls: 'draw keep', wait: '@compare' }) + part(label(0, 520, 'Compare', null, { left: 896 }), { on: 6, now: ['6@compare'], wait: '@compare' }) + part('<path class="wire" pathLength="1" d="M962,546 V596 H900" stroke="' + RED + '" stroke-width="2.4"/>', { on: 6, cls: 'draw keep', wait: '@send' }) + part(label(0, 596, 'Send back', null, { right: 896 }), { on: 6, now: ['6@send'], wait: '@send' }) + part(arrow('M746,596 H728 V556', [728, 546], RED, { a: -90 }), { on: 6, cls: 'draw keep', wait: '@again' }) + part(label(0, 558, 'A loop', null, { left: 1060 }), { on: 6, now: ['6@loop'], wait: '@loop' });
    return { s: s, go: {
      3: function (mv) { var w = L(3, '@cake', 0); k.fly('c5a', mv, [[0, b, 1], [w, b, 1, 'ease-in'], [w + 600, m, 1, 'ease-out'], [w + 1200, h, 1]]); },
      4: function (mv) { var w = L(4, '@sends', 0); k.fly('c5a', mv, [[0, h, 1], [w, h, 1, 'ease-in'], [w + 600, m, 1, 'ease-out'], [w + 1200, b, 1]]); },
      5: function (mv) { var w = L(5, '@looks', 900), a = Math.max(L(5, '@layer', 0), w); k.fly('c5a', false, [[0, b, 1]]); k.fly('c5b', mv, [[0, b, 1], [a, b, 1, 'ease-in'], [a + 600, m, 1, 'ease-out'], [a + 1200, h, 1]]); },
      6: function () { k.fly('c5b', false, [[0, h, 1]]); } } };
  };

  // step 6: the real output of run_contract.py --seed 3
  S[6] = function () {
    var s = '', q = k.msg(96, 106, ['Did PAY-0042 and PAY-0043 go through, and how much is still due?'], { fill: '#DCE5F4' }), y1 = 236, y2 = 318;
    s += part(q.s, KP({ on: 1, wait: 0 })) + t.model(180, 266, .8, 'm6', { on: 1, now: ['1@app', '4@model'], wait: '@loop' });
    s += part('<rect class="hl" x="894" y="186" width="296" height="190" rx="14"/>' + k.paper(900, 192, 284, 178, 'Check: contract', '#93AB90'), KP({ on: 1, now: ['3@check', '4@check'], wait: '@app' })) + ['PAY-0042', 'PAY-0043'].map(function (n, i) { var y = 292 + i * 46; return part(text(926, y, n), KP({ on: 1, wait: '@two' })) + part(i ? k.tick(1140, y - 8) : k.xmark(1140, y - 8), KP({ on: 3, off: i ? undefined : '5@both', wait: '@fault' })) + (i ? '' : part(k.tick(1140, y - 8), KP({ on: 5, wait: '@both' }))); }).join('');
    s += part(label(0, y1 - 32, 'Answer 1: PAY-0043', null, { left: 400 }), { on: 2, off: '5@second', now: ['2@first', '2@one'], wait: '@first' }) + part(label(0, y1 - 32, 'Answer 2: PAY-0042, PAY-0043', null, { left: 400 }), { on: 5, now: ['5@second', '5@both'], wait: '@second' }) + part(arrow('M276,' + y1 + ' H872', [884, y1], NAVY), { on: 2, cls: 'draw keep', wait: '@answer' });
    s += part(arrow('M884,' + y2 + ' H288', [276, y2], RED, { a: 180 }), { on: 4, cls: 'draw keep', wait: '@sends' }) + part(label(0, y2 + 34, 'Message: PAY-0042 is not in it', null, { left: 400 }), { on: 4, now: ['4@message'], wait: '@message' });
    s += t.code(96, 412, 780, 'The output of this run', [['attempt 1: each_input: answered [\'PAY-0043\'],', 3, ['3@finds', '4@message'], '@finds'], ['           the inputs are [\'PAY-0042\', \'PAY-0043\']', 3, ['3@finds', '4@message'], L(3, '@finds', 0) + 200], ['attempt 2: all checks pass', 5, ['5@all'], '@all'], ['end: accepted after 2 attempts, 3 tool calls', 5, [], L(5, '@pass', 0) + 200]], { on: 1, wait: '@app' }, 36);
    s += [1, 2, 3].map(function (n, i) { return part('<rect class="hl" x="' + (895 + i * 66) + '" y="421" width="56" height="56" rx="11"/><rect x="' + (900 + i * 66) + '" y="426" width="46" height="46" rx="8" fill="' + (i === 0 ? '#F6E9E4' : i === 1 ? '#EAF1E8' : '#fff') + '" stroke="' + (i === 0 ? RED : i === 1 ? GREEN : '#B9C1D0') + '" stroke-width="1.6"/>' + text(923 + i * 66, 457.4, n + '', { a: 'middle', s: t.bold }), KP({ on: 6, now: i === 2 ? ['6@three'] : [], wait: '@three' })); }).join('') + part(label(0, 512, 'Stop after 3 attempts', null, { left: 900 }), { on: 6, now: ['6@stops'], wait: '@stops' });
    s += t.note(900, 582, 'Run of our lab program;', { on: 2, wait: '@first' }) + t.note(900, 610, 'a simulator plays the model', { on: 2, wait: '@first' });
    return { s: s };
  };

  // step 7: the first version of our contract check, three runs without and three runs with the contract in the prompt
  S[7] = function () {
    var s = '', b = at(t.ST.baker, 13, 60), cx = [X, X + 166, X + 332];
    s += t.room({ on: 0 }) + t.person('baker', { on: 0, now: ['1@baker'] }) + t.person('helper', { on: 0, now: ['1@helper'] }) + t.table('baker', { on: 0 }) + t.table('helper', { on: 0 }) + t.cake('baker', { tiers: 2 }, { on: 1, off: '5@now', wait: 0 }) + t.cake('helper', { tiers: 2, nuts: 1 }, { on: 1, off: '5@now', wait: '@cake' }) + t.cake('helper', { tiers: 3 }, { on: 5, wait: '@passed' });
    s += part(label(0, 146, 'No order form', [b[0] + 6, b[1] - 34], { left: 96 }), { on: 1, off: '4@contract', now: ['1@never'], wait: '@never' }) + part(label(0, 146, 'With the form', [b[0] + 6, b[1] - 34], { left: 96 }), { on: 4, now: ['4@contract'], wait: '@contract' }) + part(fl(6, -104, -40, RED) + fl(6, -104, -54, RED), { on: 1, off: '5@now', cls: 'draw keep', wait: '@sends' });
    s += t.card(X, 112, W, ['The two allowed names', 'get_payment_status, get_bill'], { on: 2, now: ['2@sources', '2@names'], wait: '@name' }) + part(text(X, 250, 'The model wrote:') + '<g transform="translate(200 0)">' + label(0, 242, 'Tool results', null, { left: X }) + '</g>' + k.xmark(X + 392, 242), KP({ on: 3, now: ['3@invented'], wait: '@invented' }));
    s += part(text(X, 312, 'Without the contract in the prompt', B), KP({ on: 3, wait: '@only' })) + [['Stopped', 'x'], ['Accepted', 'v'], ['No end', 'x']].map(function (q, i) { return t.cell(cx[i], 356, 152, q[0], { on: 3, now: i === 1 ? ['3@accepted'] : [], wait: L(3, '@three', 0) + i * 180 }, q[1]); }).join('');
    s += part(text(X, 442, 'With the contract in the prompt', B), KP({ on: 4, now: [], wait: '@prompt' })) + cx.map(function (x, i) { return t.cell(x, 486, 152, 'Accepted', { on: 5, now: ['5@all'], wait: L(5, '@three', 0) + i * 180 }, 'v'); }).join('');
    s += t.note(X, 550, 'Real runs on our computer (qwen3.5:4b)', { on: 3, wait: '@runs' });
    s += part(label(0, 606, 'Loop: the fault', null, { left: X }), { on: 6, now: ['6@loop'], wait: '@loop' }) + part(label(0, 606, 'Contract: the repair', null, { left: X + 206 }), { on: 6, now: ['6@contract'], wait: '@repair' });
    return { s: s };
  };

  // step 8: the order of the people, and the order of the steps
  S[8] = function () {
    var s = '', y = [150, 290, 430], a = 180, x2 = X + 226, w2 = W - 226;
    s += t.room({ on: 0 }) + t.person('baker', { on: 0, now: ['1@person', '3@baker'] }) + t.person('deco', { on: 2, now: ['2@decorator', '3@decorator'], wait: '@decorator' }) + t.person('helper', { on: 0 }) + t.person('packer', { on: 2, now: ['2@packer', '3@packer'], wait: '@packer' });
    s += t.table('baker', { on: 0 }) + t.cake('baker', { tiers: 2, bare: 1 }, { on: 0 }) + t.table('deco', { on: 2, wait: '@decorator' }) + t.cake('deco', { tiers: 3 }, { on: 2, wait: '@words' }) + t.table('helper', { on: 0 }) + t.table('packer', { on: 2, wait: '@packer' });
    var p = t.onTable('packer'); s += k.solid(draw('CakeBox', p[0], p[1], t.A.f * .82, { h: 24 }), { on: 2, wait: '@box' }, k.halo(p[0], p[1] - 14, 34, 28));
    s += head('baker', 146, 96, 'Baker', { on: 1, now: ['3@baker'], wait: 0 }) + head('deco', 146, 250, 'Decorator', { on: 2, now: ['2@decorator', '3@decorator'], wait: '@decorator' }) + head('packer', 206, 440, 'Packer', { on: 2, now: ['2@packer', '3@packer'], wait: '@packer' });
    s += part([0, 1, 2, 3, 4].map(function (i) { return '<g transform="translate(' + (760 + i * 90) + ' 210) scale(1.3)"><rect class="sheet" x="-24" y="-31" width="48" height="62" rx="4"/><path d="M-24,-27 a4,4 0 0 1 4,-4 h40 a4,4 0 0 1 4,4 v6 h-48 Z" fill="#B98F8C"/><path d="M-14,-8 h20 M-14,6 h26 M-14,20 h16" stroke="#A7B0C2" stroke-width="3" stroke-linecap="round"/></g>'; }).join('') + label(0, 304, 'Many orders', null, { left: X }), { on: 1, off: 4, now: ['1@orders'], wait: '@orders' });
    s += ['Baker', 'Decorator', 'Packer'].map(function (n, i) { return t.cell(X, y[i], 170, n, { on: 4, now: ['4@box'], wait: L(4, '@box', 0) + i * 200 }, 'b') + (i ? part(arrow('M' + (X + 85) + ',' + (y[i - 1] + 28) + ' V' + (y[i] - 40), [X + 85, y[i] - 28], NAVY, { a: 90 }), { on: 4, cls: 'draw keep', wait: L(4, '@arrow', 0) + i * 200 }) : ''); }).join('');
    s += ['Read the payment', 'Read the bill', 'Write the answer'].map(function (n, i) { return t.cell(x2, y[i], w2, n, { on: 5, now: ['5@step'], wait: L(5, '@box', 0) + i * 200 }, 'v') + (i ? part(arrow('M' + (x2 + 34) + ',' + (y[i - 1] + 28) + ' V' + (y[i] - 40), [x2 + 34, y[i] - 28], GREEN, { a: 90 }), { on: 5, cls: 'draw keep', wait: L(5, '@arrow', 0) + i * 200 }) + part(label(0, y[i] - 70, ['', 'BILL-1002', '$41.75'][i], null, { left: x2 + 54 }), { on: 5, now: ['5@result'], wait: '@result' }) : ''); }).join('');
    s += part(label(0, 516, 'A graph: boxes and arrows', null, { left: X }), { on: 4, now: ['4@graph'], wait: '@graph' }) + part(label(0, 576, 'Three boxes, three places for a fault', null, { left: X }), { on: 6, now: ['6@places', '6@fault'], wait: '@places' });
    return { s: s };
  };
})();
