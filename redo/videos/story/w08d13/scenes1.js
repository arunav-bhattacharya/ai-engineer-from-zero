/* Steps 2 to 8: the assistant and the tests, the wet spot, the names, the table of rounds, the two signs, the cause, the list. */
(function () {
  var k = KIT, S = k.S, t = k.b13, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, draw = k.draw, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s;
  var red = function (s) { return '<tspan fill="#FFA39A">' + s + '</tspan>'; };
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };
  var T5 = k.T5 = ['on_time', 'grace', 'normal', 'maximum', 'minimum'];

  // step 2: first her desk, then the app. The function, the tests and the message
  S[2] = function () {
    var s = '', W = 560;
    s += w.who('Olivia', 937, 250, 1.55, { on: 0, now: ['1@olivia', '5@she'] });
    s += h.duo(X, 150, W, 'First: a loop at her desk', 'An AI assistant repairs her code', { on: 1, off: 3, now: ['1@desk', '2@first'], wait: '@loops' }, PL, 0, { on: 1, off: 3, wait: '@desk' }) + w.ar('M' + (X + 60) + ',256 V288', [X + 60, 300], { on: 2, off: 3, wait: '@app' }, '#8793AC', { a: 90 }) + h.duo(X, 306, W, 'Then: the loop in the app of Sam', 'A model repairs the request for the bank', { on: 2, off: 3, now: ['2@app'], wait: '@app' }, BL, 0, { on: 2, off: 3, wait: '@sam' });
    s += w.ide(X, 108, W, 152, 'fees.py', { on: 3, now: ['3@function'], wait: 0 }, 'Python') + w.src(X + 12, 194, W - 24, 1, K('def') + ' ' + f('late_fee') + '(amount, days_late):', { on: 3, wait: 0 }) + w.src(X + 12, 234, W - 24, 2, '    ' + K('return') + ' amount * 0.1', { on: 3, wait: 0 });
    s += w.term(X, 284, W, 264, 'The five tests', { on: 3, now: ['3@tests'], wait: 0 });
    T5.forEach(function (n, i) { s += w.cmd(X + 12, 360 + i * 40, W - 24, (i < 4 ? red('FAILED  test_' + n) : 'PASSED  test_' + n), { on: 3, off: i === 0 || i === 4 ? '7@four' : undefined, now: i === 1 ? ['4@days'] : [], wait: L(3, '@four') + i * 80 }, i < 4 ? 1 : 0); });
    s += w.cmd(X + 12, 360, W - 24, 'PASSED  test_on_time   ' + red('then FAILED again'), { on: 7, now: ['7@red#2'], wait: '@four' }, 1) + w.cmd(X + 12, 520, W - 24, red('FAILED  test_minimum') + '   then PASSED again', { on: 7, now: ['7@green'], wait: '@four' });
    s += w.ltag('Two days late: no fee', 690, 352, { on: 4, now: ['4@days'], wait: '@days' });
    // her assistant is Claude Code: the same dark terminal as in step 10
    s += w.claude(690, 386, 494, 206, { on: 3, now: [], wait: '@assistant' }, { cwd: '~/bill-app', plain: 1 }) + w.ask(702, 526, 470, { on: 3, off: '5@four', wait: '@assistant' }) + w.you(702, 526, 470, '4 of 5 tests failed, fix it', { on: 5, now: ['5@fix'], wait: '@four' }) + w.did(702, 566, 470, 'Update', 'fees.py', { on: 6, now: ['6@guess'], wait: '@guess' });
    s += w.ltag('No test, no rule: a guess', 690, 626, { on: 6, now: ['6@guess'], wait: '@names' }) + w.note(X, 588, 'A real run with a small local model', { on: 7, wait: '@after' });
    return { s: s };
  };

  // step 3: the wet spot
  S[3] = function () {
    var WX = 96, WY = 128, Z = 700, W = 480, s = '', wall = function (st, o) { return part(draw('BigWall', WX, WY, 1.2, { s: st }), KP(o)); };
    // the wet spot is there from the start; the builder paints one stripe, then the full spot; in 4 it comes through the new paint
    var HX = 219, HY = 440, UX = .672, UY = -.741, CX = 350, CY = 291, R = 202, ro = function (d) { return [UX * d, UY * d]; };
    s += wall('wet', { on: 0, off: '4@back' }) + part('<path class="wire" pathLength="1" d="M' + (CX - UX * 52) + ',' + (CY - UY * 52) + ' L' + (CX + UX * 52) + ',' + (CY + UY * 52) + '" stroke="#FDFCFA" stroke-width="62" style="stroke-linecap:butt"/>', { on: 2, off: 4, cls: 'draw keep', wait: '@repairs+200' }) + wall('paint', { on: 3, off: '4@back', wait: '@two' }) + wall('back', { on: 4, wait: '@back' }) + part('<ellipse cx="' + (WX + 212 * 1.2) + '" cy="' + (WY + 136 * 1.2) + '" rx="88" ry="84" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP({ on: 4, wait: '@spot' }));
    s += k.solid(draw('Inspector', 560, 520, 2.5, { flip: 1 }), { on: 2, now: ['2@inspector', '5@inspector'], wait: '@inspector' }, k.halo(560, 520, 60, 26)) + k.solid(draw('Builder', 172, 526, 2.5, { tool: 'box' }), { on: 2, now: ['2@builder'], wait: '@builder' }, k.halo(172, 526, 60, 26));
    // his paint roller on a pole, in the free hand
    s += '<g id="rl3">' + part('<g transform="translate(' + HX + ' ' + HY + ') rotate(42.2)"><path d="M0,58 V-166" stroke="#46536E" stroke-width="8.4" stroke-linecap="round"/><path d="M0,58 V-166" stroke="#D9B98C" stroke-width="6" stroke-linecap="round"/><path d="M0,-164 V-176 H39 V-202 H33" fill="none" stroke="#5A6884" stroke-width="4" stroke-linejoin="round"/><rect x="-33" y="-' + (R + 12) + '" width="66" height="24" rx="8" fill="#fff" stroke="#46536E" stroke-width="1.8"/><path d="M-26,-' + (R - 5) + ' H26" stroke="#D5DCE8" stroke-width="4" stroke-linecap="round"/></g>', KP({ on: 2, off: 4, now: ['2@repairs'], wait: '@repairs' })) + '</g>' + part('<rect x="' + (HX - 9) + '" y="' + (HY - 8) + '" width="19" height="15" rx="6.500" transform="rotate(-48 ' + HX + ' ' + HY + ')" fill="#D8A27E" stroke="#6E4A36" stroke-width="1.3"/>', KP({ on: 2, off: 4, now: ['2@repairs'], wait: '@repairs' }));
    s += w.tag('Builder', 172, 590, { on: 2, now: ['2@builder'], wait: '@builder' }) + w.tag('Inspector', 560, 590, { on: 2, now: ['2@inspector'], wait: '@inspector' }) + w.tag('Stop!', 420, 560, { on: 5, now: ['5@stop'], wait: '@stop' });
    s += t.list(Z, 120, W, [{ ok: [3, '@three'] }, { ok: [3, '@two'], back: [4, '@back'], now: ['4@spot'] }, {}, { ok: [3, L(3, '@three') + 200] }, {}], { on: 1, now: ['1@list'], wait: '@five' });
    s += t.counts(Z, 476, W, [['5', 'First list', { on: 3, wait: '@five' }], ['3', 'Round 1', { on: 3, wait: '@three' }], ['2', 'Round 2', { on: 3, now: ['3@two'], wait: '@two' }], ['3', 'Round 3', { on: 4, now: ['4@three'], wait: '@three' }, 'up']], { on: 3, wait: '@five' });
    s += w.ltag('Find the cause', Z, 624, { on: 5, now: ['5@cause'], wait: '@cause' });
    var E = 'cubic-bezier(.45,0,.4,1)', lo = ro(-52), hi = ro(52), a2 = L(2, '@repairs', 0) + 200, a3 = L(3, '@then', 0);
    return { s: s, go: { 1: function (mv) { k.fly('rl3', mv, [[0, lo, 1]]); }, 2: function (mv) { k.fly('rl3', mv, [[0, lo, 1], [a2, lo, 1, E], [a2 + 800, hi, 1, E], [a2 + 1600, lo, 1]]); }, 3: function (mv) { k.fly('rl3', mv, [[0, lo, 1], [a3, lo, 1, E], [a3 + 600, hi, 1, E], [a3 + 1200, lo, 1, E], [a3 + 1800, hi, 1, E], [a3 + 2400, lo, 1]]); } } };
  };

  // step 4: the names
  S[4] = function () {
    var s = w.txt(X + 24, 136, 'In the flat', { on: 0 }, B) + w.txt(606, 136, 'In your code', { on: 1, wait: '@code' }, B);
    [['The builder', 'The model', 'it repairs', 2, '@builder', '@model', PL], ['The inspector', 'A check in code', 'such as your tests', 3, '@inspector', '@check', TE], ['A line on the list', 'A defect', 'one rule that fails', 4, '@line', '@defect', BL], ['The wet spot', 'It comes back', 'the loop is stuck', 5, '@wet', '@back', RE]].forEach(function (r, i) {
      var y = 200 + i * 92, z = { on: r[3], now: [r[3] + r[5]], wait: r[5] };
      s += w.card(X, y - 30, 380, [r[0]], { on: 0, now: [r[3] + r[4]] }, r[6]) + w.ar('M490,' + y + ' H564', [576, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="584" y="' + (y - 36) + '" width="606" height="72" rx="13"/><rect class="sheet" x="590" y="' + (y - 30) + '" width="594" height="60" rx="11"/>' + k.known(['llm', 'test', 'log', 'restart'][i], 620, y, 36, i === 3 ? { state: 'dead' } : 0) + text(650, y + 8, r[1], B) + text(876, y + 8, r[2], { c: 'k' }), KP(z));
    });
    s += w.ltag('He remembers his last visit', X, 578, { on: 6, now: ['6@remembers'], wait: '@remembers' }) + w.ltag('It knows only what you send', 590, 578, { on: 6, now: ['6@send'], wait: '@model' });
    return { s: s };
  };

  // step 5: the real run, one column for each round. 1 = red
  var RUN = k.RUN = [[1, 1, 1, 1, 0], [0, 1, 1, 1, 1], [0, 1, 1, 1, 1], [0, 1, 1, 1, 1], [1, 1, 1, 1, 0], [1, 1, 1, 1, 0]];
  S[5] = function () {
    var s = '', X0 = 410, DX = 124, Y0 = 212, DY = 62, I = [];
    s += w.txt(X, 140, 'Round', { on: 1, wait: 0 }, { c: 'k' }) + [0, 1, 2, 3, 4, 5].map(function (r) { return w.txt(X0 + r * DX, 140, r ? String(r) : 'start', { on: 1, now: r === 4 ? ['6@four'] : [], wait: L(1, '@count') + r * 120 }, { a: 'middle', s: w.bold }); }).join('');
    s += h.duo(X, 220, 330, 'One round', 'Then count again', { on: 1, off: 3, now: ['1@round#2'], wait: '@round' }, NAVY, 0, { on: 1, off: 3, wait: '@round' }) + h.duo(475, 220, 330, 'First', 'One repair', { on: 1, off: 3, now: ['1@repair'], wait: '@repair' }, '#84749B', 0, { on: 1, off: 3, wait: '@repair' }) + h.duo(854, 220, 330, 'Then', 'One check', { on: 1, off: 3, now: ['1@check'], wait: '@check' }, '#7FA487', 0, { on: 1, off: 3, wait: '@check' });
    T5.forEach(function (n, i) { s += w.txt(X, Y0 + 8 + i * DY, 'test_' + n, { on: 3, now: i === 0 ? ['5@time'] : [], wait: L(3, '@name') + i * 90 }, i === 0 ? B : {}); });
    RUN.forEach(function (c, r) { c.forEach(function (bad, i) { I.push({ k: 'c' + r + i + 'x', t: '', w: 96, h: 42, c: bad ? 'clay' : 'mint', d: 26, r: 10, p: P(X0 + r * DX, Y0 + i * DY), b: 4, at: L(4, '@look') + r * 330 + i * 30, way: 'drop', up: 50, hop: i === 0 && r === 4 ? [[6, L(6, '@red')]] : i === 0 && r > 0 && r < 4 ? [[5, L(5, '@green') + r * 120]] : [] }); }); });
    s += part('<path d="M' + X + ',512 H1100" stroke="#D5DEEC" stroke-width="1.6"/>', KP({ on: 2, wait: '@number' })) + w.txt(X, 552, 'Red tests', { on: 2, now: ['2@red'], wait: '@number' }, B) + [0, 1, 2, 3, 4, 5].map(function (r) { return w.txt(X0 + r * DX, 552, '4', { on: 2, now: ['2@four'], wait: L(2, '@four') + r * 100 }, { a: 'middle', s: w.bold }); }).join('');
    s += w.ltag('test_on_time came back', 730, 612, { on: 6, now: ['6@back'], wait: '@defect' }) + w.note(X, 618, 'A real run: qwen3.5:4b, the message “fix it”', { on: 4, wait: '@run' });
    var D = k.blocks('r5', I, { on: 0 }, [2800, '50% 45%']); return { s: s + D.s, dy: 2, go: D.all(6) };
  };

  // step 6: two signs
  S[6] = function () {
    var s = '', W = 640, U = W - 24, R = 770, y = function (i) { return 410 + i * 42; };
    s += h.duo(X, 112, 530, 'Sign one: it comes back', 'A repaired defect is open again', { on: 2, now: ['2@comes', '3@circle'], wait: '@sign' }, RE) + h.duo(654, 112, 530, 'Sign two: the number is flat', 'It does not go down for two rounds', { on: 4, now: ['4@two'], wait: '@sign' }, BL);
    s += w.ltag('Sign one', X, 146, { on: 1, off: 2, wait: '@signs' }) + w.ltag('Sign two', 654, 146, { on: 1, off: 4, wait: L(1, '@signs') + 350 });      // the first sentence has a picture
    s += w.txt(X, 262, 'One of them is enough: stop', { on: 1, now: ['1@one'], wait: '@one' }, B);
    s += w.ide(X, 324, W, 244, 'stuck.py', { on: 5, now: ['5@code'], wait: '@both' }, 'Python');
    ['back = names &amp; repaired', 'repaired |= last - names', 'flat = ' + f('min') + '(counts[-2:]) &gt;= ' + f('min') + '(counts[:-2])', K('if') + ' back ' + K('or') + ' flat: ' + f('stop') + '()'].forEach(function (c, i) { s += w.src(X + 12, y(i), U, i + 1, c, { on: 5, now: [['5@names'], ['5@repaired'], ['5@lowest', '6@down'], ['6@stops']][i], wait: L(5, '@both') + 250 + i * 160 }); });
    s += w.txt(R, 262, 'The loop of Olivia', { on: 6, wait: '@loop' }, B) + w.no(R + 14, 486, { on: 7, wait: '@ask' }) + w.txt(R + 42, 494, '“Is the code better now?”', { on: 7, now: ['7@better'], wait: '@model' }) + w.txt(R + 42, 532, 'The model often says yes', { on: 7, now: ['7@yes'], wait: '@often' }, { c: 'k' });
    s += w.txt(R + 300, 366, 'stop', { on: 6, now: ['6@stops'], wait: '@down' }, { s: w.bold + ';fill:' + BAD }) + w.note(X, 602, 'Short form of the code on the page', { on: 5, wait: '@both' });
    var D = k.blocks('n6', [0, 1, 2].map(function (i) { return { k: 'n' + i, t: '4', w: 78, h: 78, c: i < 2 ? 'blue' : 'clay', fs: 38, d: 44, r: 16, p: P(R + 44 + i * 96, 358), b: 6, at: L(6, '@round') + i * 300, way: 'drop', up: 70 }; }), { on: 0 }, [2400, '70% 50%']);
    return { s: s + D.s, go: D.all(7) };
  };

  // step 9: the cause
  S[9] = function () {
    var s = '', W = 1088;
    s += w.who('Olivia', 200, 258, 1.65, { on: 0, now: ['1@olivia', '2@she'] }) + w.ltag('The loop stops', 330, 142, { on: 1, now: ['1@stops'], wait: '@stops' }) + w.txt(330, 216, 'What does the assistant know?', { on: 2, now: ['2@knows'], wait: '@looks' }, B);
    s += w.term(X, 336, W, 144, 'One red test', { on: 3, now: ['3@reads'], wait: '@reads' }) + w.cmd(X + 12, 410, W - 24, red('FAILED test_grace: late_fee(100, 2) gave 0.67, expected 0'), { on: 3, now: ['3@test'], wait: '@test' }, 1) + w.cmd(X + 12, 450, W - 24, '# rule: no fee up to 2 days late', { on: 3, now: ['3@days', '4@rule'], wait: '@days' });
    s += h.duo(X, 516, 530, 'In the test', 'the rule', { on: 4, now: ['4@test'], wait: '@rule' }, TE) + h.duo(654, 516, 530, 'In the message', '“fix it”', { on: 4, now: ['4@never', '5@message'], wait: '@assistant' }, RE);
    s += w.txt(790, 142, 'The model: not the problem', { on: 5, now: ['5@model'], wait: '@model' }) + w.txt(790, 190, 'The message: the problem', { on: 5, now: ['5@message'], wait: '@message' }, { s: w.bold + ';fill:' + BAD });
    return { s: s };
  };

  // step 10: the list
  S[10] = function () {
    var s = '', W = 1088, U = W - 24, C = [4, 1, 0], I = [];
    // the same Claude Code as in step 2: one message with six lines, so one grey field behind all of them
    s += w.claude(X, 104, W, 366, { on: 0, now: ['1@message'] }, { cwd: '~/bill-app', plain: 1 }) + part('<rect x="' + (X + 12) + '" y="220" width="' + U + '" height="238" rx="4" fill="#33342F"/><path d="M' + (X + 25) + ',235 l6,6 l-6,6" fill="none" stroke="#9A9A96" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 0, cls: 'code dark' }));
    [['These tests failed:', 1, '@writes', '1@line'], ['- on_time: late_fee(100, 0) gave 10.0, expected 0. Rule: no fee on the due date.', 2, '@name', '3@time'], ['- grace: late_fee(100, 2) gave 10.0, expected 0. Rule: no fee up to 2 days late.', 2, '@right', '2@rule'], ['- normal: late_fee(100, 3) gave 10.0, expected 5. Rule: 5% of the amount.', 2, '@right', '2@right'], ['- maximum: late_fee(1000, 10) gave 100.0, expected 25. Rule: never more than 25.', 2, '@rule', '2@rule'], ['Change only what these tests need. Keep the rest.', 4, '@change', '4@change']].forEach(function (r, i) { var ly = 248 + i * 38; s += part('<rect class="hl hcc" x="' + (X + 38) + '" y="' + (ly - 24) + '" width="' + (U - 34) + '" height="34" rx="5" style="fill:#50524B"/><text class="mono cc" xml:space="preserve" x="' + (X + 48) + '" y="' + ly + '" style="fill:#fff">' + r[0] + '</text>', KP({ on: r[1], now: [r[3]], wait: r[2], cls: 'code dark' })); });
    s += w.txt(X, 540, 'Red tests', { on: 0 }, B) + w.note(X, 622, 'The same model, the same function. Short form of the message.', { on: 5, wait: 0 }) + w.ltag('Your code can write this list', 780, 534, { on: 6, now: ['6@code'], wait: '@code' });
    C.forEach(function (n, i) { I.push({ k: 'n' + i, t: String(n), w: 86, h: 80, c: n ? 'blue' : 'mint', fs: 40, d: 46, r: 16, p: P(330 + i * 150, 534), b: i ? 5 : 0, at: L(5, '@list') + i * 420, way: 'drop', up: 22 }); if (i) s += w.ar('M' + (330 + i * 150 - 94) + ',534 H' + (330 + i * 150 - 66), [330 + i * 150 - 54, 534], { on: 5, wait: L(5, '@list') + i * 420 }); });
    var D = k.blocks('z8', I, { on: 0 }, [2400, '40% 70%']); return { s: s + D.s, go: D.all(6) };
  };
})();
