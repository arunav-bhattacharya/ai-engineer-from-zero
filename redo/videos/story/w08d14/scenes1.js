/* Steps 2 to 8: the parts, the cake shop, what each part means, the contract, three ends, the harness, the loop */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.o14, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  // step 2: the parts of the agent, and the open question
  S[2] = function () {
    var s = '', X = 262, xs = function (i) { return X + 112 + i * 233; }, BL = [['Model', t.ICE, 2, '@model', 'llm'], ['Payment', 'sky', 3, '@payment', 'tool'], ['Bill', 'sky', 3, '@bill', 'tool'], ['Check', 'blue', 4, '@check', 'test']], q = function (i) { return { x: xs(i), y: 204, z: 0, rx: -14, ry: -4 }; };
    s += w.who('Helen', 158, 440, 1.6, { on: 0, now: ['1@helen', '6@helen'] }) + v.scene(v.shade('g2g', 920, 60, .1) + BL.map(function (b, i) { return v.solid('g2b' + i, k.signed(b[4], b[0], 30), 212, 104, b[1], { d: 64, fs: 31, r: 19 }); }).join(''), { on: 0 }, 'g2', [2600, '60% 30%']);
    s += [['Writes', 'The answer', 2, '@model', '@code'], ['A tool', 'Gets a payment', 3, '@payment', '@reads'], ['A tool', 'Gets a bill', 3, '@bill', '@bill'], ['In code', 'Reads it all', 4, '@check', '@answer']].map(function (r, i) { return t.duo(X + i * 233, 306, 223, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, i > 2 ? NAVY : EDGE, 0, { on: r[2], wait: r[4] }); }).join('');
    s += t.duo(X, 424, 922, 'What is a correct answer?', 'Nobody wrote it down', { on: 5, now: ['5@nobody'], wait: '@nobody' }, BAD, 0, { on: 5, wait: '@down' }) + t.duo(X, 534, 922, 'Where to start?', 'And which part comes next?', { on: 6, now: ['6@start'], wait: '@start' }, NAVY, 0, { on: 6, wait: '@next' });
    // the log where she finds the answer; it leaves before the parts come
    s += w.term(X, 283, 922, 176, 'Log of the app', { on: 1, off: 2, now: ['1@log'], wait: '@finds' }) + w.cmd(X + 12, 365, 898, nb('customer: did my payment for the water go through?'), { on: 1, off: 2, now: [], wait: '@finds+200' }) + w.cmd(X + 12, 413, 898, '<tspan fill="#FFA39A">' + nb('agent:    it failed, so pay $41.75 to City Power') + '</tspan>', { on: 1, off: 2, now: ['1@answer'], wait: '@answer' }, 1);
    return { s: s, go: t.act(6, [{ id: 'g2g', at: function (n) { return n > 1 && { x: 722, y: 288, z: -200 }; } }].concat(BL.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 130); }; return { id: 'g2b' + i, at: function (n) { return n >= b[2] && q(i); }, m: m }; }))) };
  };

  // step 3: the cake shop, one time. One cake is in the room: a wrong one goes to the helper and back, and then the right one goes from table to table
  S[3] = function () {
    var X = 724, W = 460, s = f.room({ on: 0, now: ['3@kitchen'] }), P0 = f.onTable('baker'), E = 'cubic-bezier(.4,0,.2,1)', to = function (w) { var q = f.onTable(w); return [q[0] - P0[0], q[1] - P0[1]]; }, up = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 26]; }, H = to('helper'), D = to('deco'), Z = to('packer'), O = [0, 0], CF = 1.62;
    var hop = function (a, b, t0, d) { return [[t0, a, 1, 'cubic-bezier(.4,0,.8,.8)'], [t0 + d / 2, up(a, b), 1, 'cubic-bezier(.2,.2,.2,1)'], [t0 + d, b, 1]]; }, cake = function (n) { return k.halo(P0[0], P0[1] - 14, 42, 36) + k.draw('TierCake', P0[0], P0[1], CF, { tiers: n }); };
    ['baker', 'helper', 'deco', 'packer'].forEach(function (q) { s += f.person(q, { on: 0, now: { baker: ['3@baker'], helper: ['4@helper', '4@sends'], deco: ['5@decorator'], packer: ['5@packer'] }[q] }) + f.table(q, { on: 0 }); });
    s += '<g id="ck3a">' + part(cake(2), KP({ on: 0, off: 5, now: ['1@wrong', '4@each'] })) + part(k.xmark(P0[0] + 34, P0[1] - 44) + label(P0[0] - 26, P0[1] + 96, '2 layers, not 3', [P0[0] - 8, P0[1] + 8]), KP({ on: 4, off: 5, now: ['4@sends'], wait: '@form+200' })) + '</g>';
    s += '<g id="ck3b">' + part(cake(3), KP({ on: 5, now: ['5@cake'], wait: 0 })) + '</g>';
    // the oven, the timer (the clock) and the closed box get a ring at their word
    [[300, 280, 48, 56, '@oven'], [549, 354, 24, 24, '@timer'], [512, 392, 32, 30, '@closed']].forEach(function (q) { s += part('<rect x="' + (q[0] - q[2]) + '" y="' + (q[1] - q[3]) + '" width="' + 2 * q[2] + '" height="' + 2 * q[3] + '" rx="' + Math.min(q[2], q[3], 26) + '" fill="none" stroke="#3C78DC" stroke-width="3.4"/>', KP({ on: 3, off: 4, now: [], wait: q[4] })); });
    s += t.duo(X, 112, W, 'A wrong cake', 'It must not leave the shop', { on: 1, off: '2@form', now: ['1@wrong'], wait: '@wrong' }, BAD, 0, { on: 1, off: '2@form', wait: '@leave' });
    s += f.form(X, 112, W, { sheet: { on: 2, now: ['2@order', '2@form', '4@compares'], wait: '@form' }, lines: [{ on: 2, now: ['2@three', '4@form'], wait: '@three' }, { on: 2, now: ['2@names'], wait: '@names' }, { on: 2, now: ['2@no'], wait: '@no' }] });
    s += part(k.xmark(X + W - 44, 204), KP({ on: 4, off: 5, now: [], wait: '@form+200' })) + part(k.tick(X + W - 44, 204), KP({ on: 5, now: [], wait: '@goes' }));
    s += t.duo(X, 346, W, 'The kitchen', 'Oven, timer, a closed box for the nuts', { on: 3, now: ['3@kitchen'], wait: '@kitchen' }, EDGE, 0, { on: 3, wait: '@oven' }) + t.duo(X, 450, W, 'The helper', 'Compares, sends a wrong cake back', { on: 4, now: ['4@helper'], wait: '@helper' }, BAD, 0, { on: 4, wait: '@sends' }) + t.duo(X, 554, W, 'Always in this order', 'Baker, helper, decorator, packer', { on: 5, now: ['5@order'], wait: '@decorator' }, NAVY, 0, { on: 5, wait: '@packer' });
    var go = {}, rest = function (mv) { k.fly('ck3a', mv, [[0, O, 1]]); k.fly('ck3b', mv, [[0, O, 1]]); }; [0, 1, 2, 3].forEach(function (n) { go[n] = rest; });
    go[4] = function (mv) { k.fly('ck3a', mv, hop(O, H, 0, 700).concat(hop(H, O, L(4, '@sends', 0) + 150, 850))); k.fly('ck3b', mv, [[0, O, 1]]); };
    go[5] = function (mv) { k.fly('ck3b', mv, hop(O, H, 0, 600).concat(hop(H, D, L(5, '@decorator', 0) - 100, 750), hop(D, Z, L(5, '@packer', 0) - 100, 750))); };
    return { s: s, dy: -6, go: go };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the cake shop', B) + text(C2, Y + 36, 'In your app', B), KP({ on: 0 }));
    [['The order form', 'The run contract', 'What done means for one task', 1, '@form', '@contract', '@done'], ['The kitchen', 'The harness', 'Tools and limits around the model', 2, '@kitchen', '@harness', '@tools'], ['The helper', 'The loop', 'It checks, and it asks for a repair', 3, '@helper', '@loop', '@checks'], ['The fixed order', 'The graph', 'A step waits for the step before', 4, '@fixed', '@graph', '@waits']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="390" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 42) + '" width="520" height="84" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 27, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: the real contract
  S[5] = function () {
    var s = '', X = 96, W = 1088, R = [['CONTRACT = {', 1, 0, []], ['    ' + C.s('"task"') + ': ' + C.s('"Say if each payment went through ..."') + ',', 2, '@task', ['2@task']], ['    ' + C.s('"required"') + ': [' + ['schema', 'status', 'amount', 'sources'].map(function (q) { return C.s('"' + q + '"'); }).join(', ') + ', ...],', 3, '@required', ['3@required']], ['    ' + C.s('"forbidden"') + ': [' + C.s('"schedule_payment"') + ', ' + C.s('"cancel_payment"') + '],', 4, '@forbidden', ['4@forbidden']], ['    ' + C.s('"limits"') + ': {' + C.s('"attempts"') + ': ' + C.n('3') + ', ' + C.s('"tool_calls"') + ': ' + C.n('6') + '}, ...}', 5, '@limits', ['5@limits']]];
    s += w.ide(X, 104, W, 292, 'run_contract.py', { on: 0, now: [] }) + R.map(function (q, i) { return w.src(X + 12, 186 + i * 44, W - 24, 16 + i, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += [['The task', 'What it must say', 2, '@customer', '@answer', EDGE], ['The checks', 'When it is done', 3, '@checks', '@done', GREEN], ['Forbidden', 'A new payment', 4, '@steps', '@payment', BAD], ['The limits', 'Three attempts', 5, '@stop', '@three', NAVY]].map(function (q, i) { return t.duo(X + i * 276, 418, 260, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    s += t.duo(X, 530, W, 'Your code reads the contract first', 'The model cannot change what done means', { on: 6, now: ['6@reads'], wait: '@reads' }, GREEN, 0, { on: 6, wait: '@cannot' });
    return { s: s };
  };

  // step 6: three ways to end
  S[6] = function () {
    var s = '', X = 96, W = 1088, xs = function (i) { return X + 176 + i * 368; }, BL = [['Accepted', 'mint', 2, '@accepted'], ['Blocked', 'sand', 3, '@blocked'], ['Exhausted', 'clay', 4, '@exhausted']], q = function (i) { return { x: xs(i), y: 324, z: 0, rx: -14, ry: -4 }; }, RN = { x: 640, y: 162, z: 0, rx: -14, ry: -4 };
    s += v.scene(v.shade('g6g', 1080, 60, .1) + v.solid('g6r', 'One run', 240, 84, 'blue', { d: 58, fs: 32, r: 18 }) + BL.map(function (b, i) { return v.solid('g6b' + i, b[0], 280, 100, b[1], { d: 62, fs: 32, r: 19 }); }).join(''), { on: 0 }, 'g6', [2600, '50% 35%']);
    s += BL.map(function (b, i) { return part(k.arrow('M640,214 V232 H' + xs(i) + ' V244', [xs(i), 256], NAVY, { a: 90 }), { on: b[2], cls: 'draw keep', wait: b[3] }); }).join('');
    s += [['All checks passed', 'The answer goes out', 2, '@passed', '@checks', GREEN], ['Something is missing', 'No tool knows PAY-0099', 3, '@missing', '@tool', EDGE], ['Three attempts used', 'It still fails a check', 4, '@three', '@fails', BAD]].map(function (r, i) { return t.duo(X + i * 369, 402, 350, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[5], 0, { on: r[2], wait: r[4] }); }).join('');
    s += t.duo(X + 369, 512, 719, 'A person looks at these two', 'A rejected answer never goes to the customer', { on: 5, now: ['5@person'], wait: '@person' }, NAVY, 0, { on: 5, wait: '@never' });
    return { s: s, go: t.act(5, [{ id: 'g6g', at: function () { return { x: 640, y: 402, z: -220 }; } }, { id: 'g6r', at: function () { return RN; }, m: { 1: function () { return hop(RN, L(1, '@run', 0), 14); } } }].concat(BL.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 130); }; return { id: 'g6b' + i, at: function (n) { return n >= b[2] && q(i); }, m: m }; }))) };
  };

  // step 7: the harness as a tray of glass around the model
  S[7] = function () {
    var s = '', X = 96, W = 1088, P = { x: 500, y: 222, rx: -14, ry: -5 }, TW = 800, BL = [['m', 'Model', t.ICE, 1, '@model', 150], ['a', 'Posted', 'mint', 3, '@through', 160], ['b', 'Failed', 'clay', 3, '@failed', 160], ['c', 'Metro Water', 'sky', 4, '@metro', 220]], x = -TW / 2 + 28, pos = {}, OUT = { x: 1070, y: 222, z: -10, rx: -14, ry: -5 };
    BL.forEach(function (b) { pos[b[0]] = v.on(P, { x: x + b[5] / 2, y: 0, z: -16 }); x += b[5] + 16; });
    s += w.txt(X, 124, 'Harness: one attempt', { on: 0, now: ['1@harness'] }, B) + v.scene(v.shade('g7g', 1060, 60, .1) + v.glass('g7w', TW, 136, '', { d: 78, r: 26, e: 7 }) + BL.map(function (b) { return v.solid('g7' + b[0], b[0] === 'm' ? k.signed('llm', b[1], 28) : b[1], b[5], 96, b[2], { d: 46, fs: 29, r: 15 }); }).join('') + v.solid('g7x', k.signed('tool', 'Pay', 30), 160, 110, 'slate', { d: 60, fs: 31, r: 19 }), { on: 0 }, 'g7', [2600, '50% 25%']) + part(label(1070, 320, 'Not in the list'), { on: 6, now: ['6@list'], wait: '@list' });
    s += w.term(X, 344, W, 184, 'The tools that the harness calls', { on: 2, now: [], wait: '@calls' }) + [['get_payment_status PAY-0042', 2, '@calls+250', ['3@first'], '->  POSTED', 3, '@first'], ['get_payment_status PAY-0043', 2, '@tools', ['3@second'], '->  FAILED, BILL-1002', 3, '@second'], ['get_bill BILL-1002', 4, '@reads', ['4@bill', '4@metro'], '->  Metro Water, 41.75', 4, '@reads']].map(function (q, i) { var y = 420 + i * 42; return w.cmd(X + 12, y, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }) + w.cmd(X + 360, y, W - 372, nb(q[4]), { on: q[5], now: [], wait: q[6] }); }).join('');
    s += t.duo(X, 548, 530, 'The model has the correct name', 'But it can still write a wrong one', { on: 5, now: ['5@correct'], wait: '@correct' }, BAD, 0, { on: 5, wait: '@wrong' }) + t.duo(X + 558, 548, 530, 'No tool, no payment', 'The model cannot call it', { on: 6, now: ['6@tool'], wait: '@tool' }, GREEN, 0, { on: 6, wait: '@cannot' });
    return { s: s, dy: -8, go: t.act(6, [{ id: 'g7g', at: function () { return { x: 640, y: 318, z: -200 }; } }, { id: 'g7w', at: function () { return P; } }, { id: 'g7x', at: function (n) { return n > 5 && OUT; }, m: { 6: function () { return v.drop(OUT, L(6, '@tool', 0), 640, 140); } } }].concat(BL.map(function (b) { var m = {}; m[b[3]] = function () { return b[0] === 'm' ? v.drop(pos.m, L(1, '@model', 0), 640, 140) : v.slide(pos[b[0]], L(b[3], b[4], 0), 700, 260); }; return { id: 'g7' + b[0], at: function (n) { return n >= b[3] && pos[b[0]]; }, m: m }; }))) };
  };

  // step 8: write, check, send back; the real output of seed 3
  S[8] = function () {
    var s = '', X = 96, W = 1088, xs = [236, 640, 1044], BL = [['Write', t.ICE, 1, '@attempt', 'llm'], ['Check', 'blue', 2, '@check', 'test'], ['Send back', 'clay', 3, '@sends', 'message']], q = function (i) { return { x: xs[i], y: 190, z: 0, rx: -14, ry: -4 }; }, w0 = ['@attempt', '@check', '@sends'];
    BL[1][2] = 2;
    s += v.scene(v.shade('g8g', 1080, 60, .1) + BL.map(function (b, i) { return v.solid('g8b' + i, k.signed(b[4], b[0], 32), 230, 104, b[1], { d: 64, fs: 32, r: 19 }); }).join('') + v.solid('g8p', 'Passed', 230, 104, 'mint', { d: 64, fs: 32, r: 19 }), { on: 0 }, 'g8', [2600, '50% 28%']);
    s += w.ar('M372,192 H498', [512, 192], { on: 3, wait: '@check' }) + w.ar('M776,192 H902', [916, 192], { on: 4, off: 5, wait: '@fault' }) + part(k.arrow('M1044,262 V300 H236 V278', [236, 266], '#A94F3C', { a: -90 }), { on: 4, off: 5, cls: 'draw keep', wait: '@back' }) + w.ar('M776,192 H902', [916, 192], { on: 5, wait: '@pass' });
    s += w.term(X, 330, W, 184, 'uv run python run_contract.py --seed 3', { on: 2, now: [], wait: '@first' }) + [["attempt 1: each_input: answered ['PAY-0043'], the inputs are", 2, '@only', ['2@one'], 1], ["           ['PAY-0042', 'PAY-0043']", 2, '@two', ['2@two', '4@message'], 1], ['attempt 2: all checks pass', 5, '@pass', ['5@pass'], 0]].map(function (r, i) { return w.cmd(X + 12, 406 + i * 42, W - 24, r[4] ? '<tspan fill="#FFA39A">' + nb(r[0]) + '</tspan>' : nb(r[0]), { on: r[1], now: r[3], wait: r[2] }, r[4]); }).join('');
    s += t.duo(X, 534, 530, 'The message goes back', 'The model repairs this one fault', { on: 4, now: ['4@message'], wait: '@message' }, EDGE, 0, { on: 4, wait: '@model' }) + t.duo(X + 558, 534, 530, 'At most three attempts', 'Then the loop stops', { on: 6, now: ['6@stops'], wait: '@stops' }, BAD, 0, { on: 6, wait: '@third' });
    return { s: s, dy: -4, go: t.act(6, [{ id: 'g8g', at: function () { return { x: 640, y: 278, z: -220 }; } }, { id: 'g8b0', at: function (n) { return n > 0 && q(0); }, m: { 1: function () { return v.drop(q(0), L(1, '@attempt', 0), 640, 130); }, 5: function () { return hop(q(0), L(5, '@second', 0), 12); } } }, { id: 'g8b1', at: function (n) { return n > 2 && q(1); }, m: { 3: function () { return v.drop(q(1), L(3, '@check', 0), 640, 130); } } }, { id: 'g8b2', at: function (n) { return n === 4 && q(2); }, m: { 4: function () { return v.drop(q(2), L(4, '@fault', 0), 640, 130); }, 5: function () { return [[0, q(2)], [300, q(2), 'ease-in'], [760, mix(q(2), { s: .001 })], [800, mix(q(2), { s: .001, o: 0 })]]; } } }, { id: 'g8p', at: function (n) { return n > 4 && q(2); }, m: { 5: function () { return v.drop(q(2), Math.max(900, L(5, '@pass', 0)), 640, 130); } } }]) };
  };
})();
