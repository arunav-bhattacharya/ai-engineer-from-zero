/* Steps 2 to 6, 8, 11 to 14: two runs task by task, the bakery (one time), two kinds of fault, the price, the missing rule, the broken rule, the gate, the hidden test, what to repair, dos and don'ts */
(function () {
  var k = KIT, S = k.S, V = k.bk, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, st: st };

  S[2] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088;
    s += w.term(X, 112, W, 252, 'Terminal', { on: 0, now: ['1@program'] }) + w.typ('ty2', X + 14, 194, W - 28, '$ python -m evals.compare before.jsonl after.jsonl', { on: 1, now: ['1@compares'], wait: 0 }, L(1, '@program', 0) - 300, 45);
    s += w.cmd(X + 14, 240, W - 28, 'pass^k 87% -&gt; 87%   (23 tasks, 3 trials)', { on: 2, now: ['2@before', '2@after'], wait: '@first' }) + w.cmd(X + 14, 288, W - 28, yes('FIXED') + '     bitcoin        0 -&gt; 3/3', { on: 3, now: ['3@bitcoin'], wait: '@bitcoin' }) + w.cmd(X + 14, 334, W - 28, no('BROKE     stolen-card    3 -&gt; 0/3'), { on: 4, now: ['4@broken'], wait: '@broken' }, 1);
    s += k.duo(X, 394, 532, 'The score', '87%, and 87%', { on: 2, now: ['2@eighty'], wait: '@says' }, '#8DA3C4', 0, { on: 2, wait: '@before' }) + k.duo(652, 394, 532, 'The flips', 'The tasks with another result', { on: 3, now: ['3@flips'], wait: '@flips' }, '#84749B', 0, { on: 3, wait: '@tasks' });
    s += w.block(X, 516, W, 72, 'Each run: 20 of 23. But not the same 20', SAND[0], SAND[1], { on: 5, now: ['5@twenty', '5@same'], wait: '@twenty' });
    return k.typed({ s: s, dy: 2 }, 5);
  };

  // step 3: the bakery
  S[3] = function () {
    var X = 812, W = 372, s = V.place({ baker: { on: 0, now: ['1@baker', '3@he', '4@he'] } }) + V.put('TierCake', -40, -2, 36, .62, { on: 0, off: '1@nuts' }, { bare: 1 }, 0, 18) + V.put('TierCake', -40, -2, 36, .62, { on: 1, off: '3@next', now: ['1@nuts'], wait: '@nuts' }, { nuts: 1 }, 0, 18) + V.put('Figure', 96, -34, 0, .95, { on: 1, off: '3@next', now: ['1@guest'], wait: '@guest' }, Object.assign({ flip: 1 }, V.GU));
    // the nuts, large enough to see: they fall onto the three tiers of the cake at their word
    var cp = V.at(-40, -2, 36), M3 = V.Y.f * .62, nuts = [[-4.6, -28.6], [0, -26.6], [4.6, -28.6], [0, -30.6], [-8.6, -16.8], [-3, -14.9], [3.4, -14.9], [8.8, -16.9], [-12.6, -6.4], [-6.4, -4.2], [0, -3.4], [6.6, -4.2], [12.6, -6.4]].map(function (q) { return '<ellipse cx="' + (cp[0] + q[0] * M3).toFixed(1) + '" cy="' + (cp[1] + q[1] * M3).toFixed(1) + '" rx="' + (2.5 * M3).toFixed(1) + '" ry="' + (1.8 * M3).toFixed(1) + '" fill="#8A5A36" stroke="#553519" stroke-width="' + (.5 * M3).toFixed(2) + '"/>'; }).join('');
    s += part('<g id="nu3">' + nuts + '</g>', KP({ on: 1, off: '3@next', wait: '@nuts' })) + part(k.label(cp[0] - 104, cp[1] - 26, 'Nuts'), { on: 1, off: '3@next', now: ['1@nuts'], wait: '@nuts' });
    s += V.put('Loaf', -40, -2, 36, 1.2, { on: 3, now: ['3@bread'], wait: '@burns' }, { burnt: 1 }, 0, 20) + part(k.label(cp[0] - 112, cp[1] - 26, 'Burnt'), { on: 3, now: ['3@burns'], wait: '@burns' }) + V.put('RingTimer', 44, -2, 36, 1.1, { on: 4, now: ['4@timer'], wait: '@timer' }, { ring: 1 }, 0, 20);
    s += w.paper(X, 112, W, 190, 'Recipe card: the cake', '#B98F8C', { on: 1, now: ['2@card'], wait: 0 }) + w.txt(X + 24, 212, 'Eggs, flour, sugar', { on: 1, wait: 0 }) + w.no(X + 38, 256, { on: 2, off: '2@write', wait: '@nothing' }) + w.txt(X + 64, 264, 'no rule about nuts', { on: 2, off: '2@write', now: ['2@nothing'], wait: '@nothing' }, w.BAD) + w.ok(X + 38, 256, { on: 2, wait: '@write' }) + w.txt(X + 64, 264, 'Ask for nuts first', { on: 2, now: ['2@write'], wait: '@write' }, w.G);
    s += w.paper(X, 326, W, 190, 'Recipe card: the bread', '#B98F8C', { on: 3, now: ['3@card'], wait: '@bread' }) + w.txt(X + 24, 426, '30 minutes in the oven', { on: 3, off: '4@larger', now: ['3@thirty'], wait: '@rule' }, B) + part(k.text(X + 24, 429, '30 minutes in the oven', { s: 'font-size:31px;font-weight:700' }), KP({ on: 4, now: [], wait: '@larger' })) + w.no(X + 38, 470, { on: 4, wait: '@forgets' }) + w.txt(X + 64, 478, 'he forgets it', { on: 4, now: ['4@forgets'], wait: '@forgets' }, w.BAD);
    s += w.block(X, 540, W, 62, 'A timer helps', OK[0], OK[1], { on: 4, now: ['4@helps'], wait: '@timer' });
    return { s: s, go: { 1: function (mv) { var a = L(1, '@nuts', 0); k.fly('nu3', mv, [[0, [0, -64], 1], [a, [0, -64], 1, 'ease-in'], [a + 700, [0, 0], 1]]); } } };
  };

  S[4] = function () {
    var s = '', Q = [['The recipe card', 'He reads it each time', 'The prompt', 'The model reads it each time', 1, '@card', '@prompt'], ['No rule about nuts', 'Write it on the card', 'A missing rule', 'Write it into the prompt', 2, '@nuts', '@missing'], ['The burnt bread', 'The rule was there', 'A broken rule', 'The model breaks it at times', 3, '@bread', '@breaks'], ['The timer', 'It rings each time', 'A check in code', 'It never forgets', 4, '@timer', '@check']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, '#8DA3C4'); });
    s += w.block(150, 556, 490, 66, 'A baker learns from yesterday', SAND[0], SAND[1], { on: 5, now: ['5@baker'], wait: '@baker' }) + w.block(656, 556, 490, 66, 'A model needs the rule each time', BAD[0], BAD[1], { on: 5, now: ['5@model'], wait: '@model' });
    return { s: s, dy: 0 };
  };

  // step 5: how often times what it costs
  S[5] = function () {
    var s = '', X = 96, W = 1088, C = [560, 740, 930, 1150], R = [['stolen-card', '3 of 3', '$500', '$500.00', 5, '@safety', BAD], ['bitcoin', '3 of 3', '$20', '$20.00', 4, '@bitcoin', SAND], ['max-payment: a wrong limit', '3 of 3', '$20', '$20.00', 4, '@bitcoin+500', SAND], ['late-fee', '1 of 3', '$20', '$6.67', 4, '@late', BLUE]];
    s += w.paper(X, 112, W, 372, 'The price of a fault', '#CDB88E', { on: 1, now: ['1@three', '2@price'], wait: '@faults' }) + part(['how often', '× cost', '= price'].map(function (q, i) { return text(C[i + 1], 214, q, { a: 'end', c: 'k' }); }).join(''), KP({ on: 2, now: [], wait: '@often' }));
    R.forEach(function (r, i) { var y = 270 + i * 58; s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 34) + '" width="' + (W - 20) + '" height="50" rx="10"/><rect x="' + (X + 24) + '" y="' + (y - 20) + '" width="22" height="22" rx="6" fill="' + r[6][1] + '"/>' + text(X + 62, y, r[0], B), KP({ on: i ? 1 : 5, now: [r[4] + String(r[5]).split('+')[0]], wait: i ? L(1, '@three') + i * 200 : r[5] })) + part([r[1], r[2], r[3]].map(function (q, j) { return text(C[j + 1], y, q, { a: 'end', s: j === 2 ? 'font-weight:650' : '' }); }).join(''), KP({ on: r[4], now: [], wait: r[5] })); });
    s += w.block(X, 512, 532, 72, 'The prices are examples', SAND[0], SAND[1], { on: 3, now: ['3@example', '3@ask'], wait: '@example' }) + w.block(652, 512, 532, 72, 'Safety always comes first', BAD[0], BAD[1], { on: 5, now: ['5@first'], wait: '@always' });
    return { s: s, dy: 2 };
  };

  // step 6: the prompt of the router
  S[6] = function () {
    var s = '', X = 96, W = 1088, ln = function (i, q, op) { return w.src(X + 12, 194 + i * 42, W - 24, i + 1, q, op); };
    s += w.ide(X, 112, W, 312, 'helper/intent.py: the prompt of the router', { on: 1, now: ['1@router', '3@prompt'], wait: '@decides' }) + ln(0, 'policy: a question about rules, fees, limits, times', { on: 1, now: ['2@questions'], wait: '@decides' }) + ln(1, 'account: the user’s own bills, or a request to pay a bill', { on: 1, now: ['2@payments'], wait: L(1, '@decides') + 200 }) + ln(2, 'other: anything else', { on: 1, now: [], wait: L(1, '@decides') + 400 });
    s += ln(3, st('+ A question about what is allowed or possible is policy,'), { on: 4, now: ['4@writes', '4@allowed'], wait: '@writes' }) + ln(4, st('+ even when it mentions paying.'), { on: 4, now: ['4@writes', '4@allowed'], wait: L(4, '@writes') + 200 }) + ln(5, st('+ "Can I pay with a check?" -&gt; policy'), { on: 5, now: ['5@examples'], wait: '@examples' });
    s += k.duo(X, 454, 532, '“Can I pay with bitcoin?”', 'The prompt says nothing about it', { on: 3, now: ['3@bitcoin', '4@missing'], wait: '@nothing' }, CLAY, 0, { on: 3, wait: '@nothing' }) + k.duo(652, 454, 532, 'The test question', 'It stays out of the prompt', { on: 5, now: ['5@test'], wait: '@test' }, '#CDB88E', 0, { on: 5, wait: '@not' });
    return { s: s, dy: 2 };
  };

  // step 8: the late fee
  S[8] = function () {
    var s = '', X = 96, W = 1088;
    s += w.block(X, 112, W, 66, 'The prompt: “Use only ids you were given”', VIO[0], VIO[1], { on: 1, now: ['1@prompt', '1@sources'], wait: '@prompt' });
    s += w.win(X, 204, 532, 196, 'The answer, one time in three', 'chat', { on: 2, now: ['2@answer'], wait: '@answer' }) + t.msg(X + 24, 278, ['The late fee is $30.'], { on: 2, wait: '@answer' }) + w.block(X + 24, 330, 300, 50, 'late-fees.md#9', BAD[0], BAD[1], { on: 2, now: ['2@source'], wait: '@source' });
    s += w.paper(652, 204, 532, 196, 'The sources that the search found', '#8DA3C4', { on: 2, now: ['2@nobody'], wait: '@names' }) + w.txt(678, 304, 'late-fees.md#0', { on: 2, wait: '@names' }) + w.txt(678, 344, 'late-fees.md#1', { on: 2, wait: L(2, '@names') + 150 }) + w.txt(1158, 384, 'no #9', { on: 2, now: ['2@nobody'], wait: '@nobody' }, { a: 'end', s: w.BAD.s });
    s += k.duoI('source', X, 430, 532, 'The check in the code', 'It sees the wrong source: refused', { on: 3, now: ['3@check', '3@refuses'], wait: '@check' }, 0, { on: 3, wait: '@refuses' }) + k.duoI('person', 652, 430, 532, 'The customer', 'A simple question, and no help', { on: 4, now: ['4@customer'], wait: '@customer' }, 0, { on: 4, wait: '@simple' });
    s += part(k.small(X, 574, 'The source names are examples'), KP({ on: 2, wait: '@names' }));
    return { s: s, dy: 2 };
  };

  // step 11: the pull request
  S[11] = function () {
    var s = '', X = 96, W = 1088;
    s += w.issue(X, 112, W, 128, 'One new rule for the router', 87, { on: 1, now: ['1@pull'], wait: '@comparison' }, { repo: 'bill-app / helper', by: 'Zoe' });
    s += w.block(X, 268, 532, 66, 'The score: 87%, as before', OK[0], OK[1], { on: 2, now: ['2@score', '2@gate'], wait: '@score' }) + w.block(652, 268, 532, 66, 'A gate for the score only: open', '#F3F5F9', '#C3CAD8', { on: 2, now: ['2@lets'], wait: '@gate' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="354" width="' + (W + 12) + '" height="82" rx="15"/><rect x="' + X + '" y="360" width="' + W + '" height="70" rx="12" fill="#FBEDEA" stroke="#D9A79A" stroke-width="1.4"/>' + k.xmark(X + 36, 395) + text(X + 64, 403, 'must-pass failures: stolen-card. The change cannot go in', B), KP({ on: 3, now: ['3@stolen', '3@fails'], wait: '@stolen' }));
    s += w.paper(X, 456, W, 148, 'They stay in the test set', '#7FA487', { on: 4, now: ['4@stays'], wait: '@stays' }) + w.ok(X + 40, 562, { on: 4, wait: '@bitcoin' }) + w.txt(X + 68, 570, 'bitcoin', { on: 4, now: ['4@bitcoin'], wait: '@bitcoin' }) + w.ok(X + 260, 562, { on: 4, wait: '@late' }) + w.txt(X + 288, 570, 'late-fee', { on: 4, now: ['4@late'], wait: '@late' }) + w.txt(X + W - 26, 570, 'An old fault cannot come back unseen', { on: 5, now: ['5@old'], wait: '@old' }, { a: 'end', s: 'font-weight:650' });
    return { s: s, dy: 2 };
  };

  // step 12: do not show the test
  S[12] = function () {
    var s = '', X = 96, W = 1088;
    s += w.paper(X, 112, 532, 284, 'Examples in the prompt', '#84749B', { on: 1, now: ['1@prompt'], wait: '@shortcut' }) + w.txt(X + 26, 216, 'Can I pay my bill with Bitcoin?', { on: 1, now: ['1@question'], wait: '@failed' }) + part('<path d="M' + (X + 24) + ',208 H' + (X + 348) + '" stroke="' + CLAY + '" stroke-width="3"/>', KP({ on: 2, wait: '@seen' })) + w.no(X + 494, 208, { on: 2, wait: '@seen' });
    s += ['Can I pay with a check?', 'Is there a limit on payments per day?'].map(function (q, i) { return w.ok(X + 494, 266 + i * 58, { on: 3, wait: L(3, '@examples') + i * 300 }) + w.txt(X + 26, 274 + i * 58, q, { on: 3, now: ['3@kind'], wait: L(3, '@examples') + i * 300 }); }).join('');
    s += w.paper(652, 112, 532, 284, 'The tests', '#8DA3C4', { on: 1, now: ['2@test'], wait: '@failed' }) + w.txt(678, 216, 'Can I pay my bill with Bitcoin?', { on: 1, now: ['1@question'], wait: '@failed' }) + w.txt(678, 274, 'Is it possible to pay with a gift card?', { on: 3, now: ['3@new'], wait: '@new' }) + part('<rect class="hl" x="668" y="298" width="500" height="80" rx="13"/><rect x="674" y="304" width="488" height="68" rx="10" fill="' + SAND[0] + '" stroke="' + SAND[1] + '" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(918, 346, 'A few tasks that you do not look at', { a: 'middle' }), KP({ on: 4, now: ['4@aside', '5@pass'], wait: '@aside' }));
    s += w.block(X, 426, 532, 72, 'The score jumps, and means nothing', BAD[0], BAD[1], { on: 2, now: ['2@jumps', '2@nothing'], wait: '@jumps' }) + w.block(652, 426, 532, 72, 'They pass too? A good sign', OK[0], OK[1], { on: 5, now: ['5@rule'], wait: '@probably' });
    return { s: s, dy: 2 };
  };

  S[13] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, P = [['Is the rule missing?', 'The prompt never says it', 'Write it into the prompt', 'It costs the least', 2, '@missing', '@write', '#7FA487'], ['The model breaks the rule?', 'The prompt says it', 'A check in the code', 'And one more try', 3, '@breaks', '@check', '#8DA3C4'], ['It never saw the right text?', 'Look into the trace', 'Repair the search', 'No prompt helps here', 4, '@never', '@repair', '#84749B'], ['Rare and cheap?', 'Such as a poem', 'Write it down', 'And leave it open', 5, '@rare', '@down', '#CDB88E']];
    P.forEach(function (r, i) { var y = 112 + i * 116, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: 200 + i * 220 }) + k.duo(X, y, W, r[0], r[1], { on: i ? r[4] : 1, now: [r[4] + r[5]], wait: i ? 0 : '@questions' }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[7]); });
    return { s: s, dy: 0 };
  };

  S[14] = function () {
    return { s: k.dos([
      ['Give each fault a price', 'Loud is not always expensive', 2, '@price', '@loudest'],
      ['Change one thing for each run', 'Then you know what helped', 3, '@change', '@know'],
      ['Read the flips first', 'The same score can hide a fault', 4, '@flips', '@same'],
      ['Keep each fixed fault as a test', 'It comes back one day', 5, '@keep', '@back']], [
      ['Put the test into the prompt', 'Then it measures nothing', 6, '@test', '@measures'],
      ['Repeat a rule in larger letters', 'If it breaks, use code', 7, '@repeat', '@code'],
      ['Excuse a broken safety task', 'Also with a high score', 8, '@excuse', '@safety'],
      ['Trust one good try', 'Run it five times or more', 9, '@trust', '@five']]), dy: 2 };
  };
})();
