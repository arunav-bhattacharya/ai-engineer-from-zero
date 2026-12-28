/* Steps 2 to 4, 6, 8 to 12, 14 and 15: what a repair costs, the restaurant (one time), what stands for what, the keys, five of 36, three numbers, a few words, the sum in code, the table, when to split, dos and don'ts */
(function () {
  var k = KIT, S = k.S, V = k.bk, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#F0808A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, st: st, kw: kw };
  var bar = function (x, y, W, name, val, f, c, op, nw) { nw = nw || 300; return part(text(x, y + 28, name, B) + '<rect x="' + (x + nw) + '" y="' + y + '" width="' + (W - nw) + '" height="42" rx="11" fill="#EDF1F8"/><rect class="hl" x="' + (x + nw - 5) + '" y="' + (y - 5) + '" width="' + (W - nw + 10) + '" height="52" rx="14"/><rect x="' + (x + nw) + '" y="' + y + '" width="' + (W - nw) * f + '" height="42" rx="11" fill="' + c + '"/>' + text(x + W + 20, y + 29, val, B), KP(op)); };

  S[2] = function () {
    var s = '', X = 330, W = 854, G = [['Facts', 'four fields', 0], ['Plan', 'three fields', 0], ['Money', 'three fields', 1], ['Letter', 'one field', 0]];
    s += k.work.who('Mia', 190, 300, 1.8, { on: 0, now: ['1@mia', '1@she'] }, {}, 'Mia');
    s += w.paper(X, 112, W, 190, 'The report of one case', '#8DA3C4', { on: 1, now: ['1@case', '3@report'], wait: '@looks' }) + G.map(function (q, i) { return w.block(X + 24 + i * 205, 190, 191, 88, q[0], BLUE[0], BLUE[1], { on: 1, off: q[2] ? '2@fault' : undefined, now: ['3@whole'], wait: L(1, '@one') + i * 160 }) + (q[2] ? w.block(X + 24 + i * 205, 190, 191, 88, q[0], BAD[0], BAD[1], { on: 2, now: ['2@fault'], wait: '@fault' }) : ''); }).join('');
    s += k.duoI('test', X, 330, 368, 'The checker', 'Rules in code', { on: 2, now: ['2@checker', '4@checker'], wait: '@checker' }, 0, { on: 2, wait: '@rules' }) + k.duoI('llm', X + 486, 330, 368, 'The model', 'Writes all 11 fields', { on: 3, now: ['3@model', '4@model'], wait: '@model' }, 0, { on: 3, wait: '@writes' });
    // the loop: the faults go to the model, the new report comes back
    s += w.ar('M' + (X + 378) + ',354 H' + (X + 462), [X + 474, 354], { on: 3, now: ['3@gets', '4@model'], wait: '@gets' }) + w.ar('M' + (X + 476) + ',400 H' + (X + 392), [X + 380, 400], { on: 4, now: ['4@checker'], wait: '@checker' }, NAVY, { a: 180 });
    s += w.txt(X + 427, 340, 'faults', { on: 3, wait: '@gets' }, { a: 'middle' }) + w.txt(X + 427, 432, 'report', { on: 4, wait: '@checker' }, { a: 'middle' }) + w.ltag('The loop: again, until no fault is left', X + 202, 474, { on: 4, now: ['4@loop', '4@again'], wait: '@again' });
    s += w.block(X, 516, 415, 72, '6 calls, 8,000 tokens', SAND[0], SAND[1], { on: 5, now: ['5@six', '5@eight'], wait: '@six' }) + w.block(X + 439, 516, 415, 72, 'Solved: 29 of 36', OK[0], OK[1], { on: 6, now: ['6@twenty'], wait: '@twenty' });
    s += part(k.small(X, 626, 'Real runs with a small local model'), KP({ on: 5, wait: '@six' }));
    return { s: s, dy: 2 };
  };

  // step 3: the restaurant. Both plates come from the counter to the table; the steak goes back with the waiter, and a new one comes
  S[3] = function () {
    var R = { x: 398, y: 412, f: 1.55, U: 116, V: 76 }, E = 'ease-in-out', F = R.f * .92, X = 770, W = 414, TB = [4, -34];
    var ST = w.at(R, TB[0] - 7, TB[1] - 7, 27.6), SA = w.at(R, TB[0] + 7, TB[1] + 7, 27.6), CS = w.at(R, -31, 45, 33), CA = w.at(R, 14, 45, 33), W0 = w.at(R, 50, -22), W1 = w.at(R, 14, 24), df = function (p, q) { return [p[0] - q[0], p[1] - q[1]]; }, dS = df(CS, ST), dA = df(CA, SA), dW = df(W1, W0);
    var plate = function (id, kind, p, op) { return part('<g id="' + id + '"><ellipse class="halo" cx="' + p[0] + '" cy="' + (p[1] + 1) + '" rx="' + 18 * F + '" ry="' + 9 * F + '"/>' + (kind === 'salad' ? k.draw('Dish', p[0], p[1], F, { dish: 'salad' }) : k.draw('Steak', p[0], p[1], F, { raw: kind === 'raw' })) + '</g>', KP(op)); };
    var s = t.room('Cafe', R, o(0)) + t.thing('Seated', R, -36, -34, o(0, 0, ['1@mia', '1@her']), { who: V.MIA }, 0, 40) + t.thing('CafeTable', R, TB[0], TB[1], o(0), { r: 21 });
    s += plate('sa3', 'salad', SA, { on: 1, now: ['1@salad', '3@salad'], wait: '@salad' }) + plate('sr3', 'raw', ST, { on: 1, off: '2@kitchen', now: ['1@steak', '2@steak'], wait: '@steak' }) + plate('sd3', 'done', ST, { on: 2, now: ['2@again'], wait: '@kitchen' });
    s += part('<g id="wt3">' + k.halo(W0[0], W0[1], 40 * R.f, 18 * R.f) + k.draw('Waiter', W0[0], W0[1], R.f, { pose: 'stand', flip: 1 }) + k.label(W0[0], W0[1] + 50, 'The waiter') + '</g>', o(0, 0, ['4@waiter']));
    s += part(k.label(150, 560, 'Mia', [280, 424]), o(0, 0, ['1@mia']));
    s += w.paper(X, 112, W, 190, 'The order of Mia', '#93AB90', { on: 1, now: [], wait: '@steak' }) + w.txt(X + 26, 214, 'Steak', { on: 1, now: [], wait: '@steak' }, B) + w.txt(X + 26, 266, 'Salad', { on: 1, now: [], wait: '@salad' }, B);
    s += w.txt(X + W - 26, 214, 'not done', { on: 2, off: '2@kitchen', wait: '@because' }, { a: 'end', s: w.BAD.s }) + w.txt(X + W - 26, 214, 'made again', { on: 2, now: ['2@again'], wait: '@again' }, { a: 'end', s: 'font-weight:650' }) + w.txt(X + W - 26, 266, 'stays', { on: 3, now: ['3@stays'], wait: '@stays' }, { a: 'end', s: w.G.s });
    s += w.paper(X, 340, W, 214, 'The till', '#8DA3C4', { on: 4, now: ['4@till'], wait: 0 }) + V.till(X + 100, 502, 1.9, o(4, '@till', ['4@till'])) + ['Steak   28', 'Salad   12', 'Total   40'].map(function (q, i) { return w.txt(X + 230, 450 + i * 36, q, { on: 4, now: [], wait: L(4, '@adds') + i * 200 }, i === 2 ? B : {}); }).join('');
    return { s: s, go: {
      1: function (mv) { var a = L(1, '@salad') + 500; k.fly('sr3', mv, [[0, dS, 1], [a, dS, 1, E], [a + 800, [0, 0], 1]]); k.fly('sa3', mv, [[0, dA, 1], [a + 150, dA, 1, E], [a + 950, [0, 0], 1]]); },
      2: function (mv) { var a = L(2, '@back'), z = Math.max(a + 1000, L(2, '@again')); k.fly('sr3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 800, dS, 1]]); k.fly('sd3', mv, [[0, dS, 1], [z, dS, 1, E], [z + 800, [0, 0], 1]]); k.fly('wt3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 800, dW, 1], [z, dW, 1, E], [z + 800, [0, 0], 1]]); }
    } };
  };

  S[4] = function () {
    var s = '', Q = [['The waiter', 'He works with words', 'The model', 'Reads a message, writes a letter', 1, '@waiter', '@model'], ['The steak comes back', 'It is not done', 'The part that failed', 'Only this part runs again', 2, '@steak', '@failed'], ['The salad on the table', 'Nobody makes it again', 'A saved result', 'On the disk', 3, '@salad', '@saved'], ['The till', 'It adds up the bill', 'Code', 'A sum has one right answer', 4, '@till', '@code']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, '#8DA3C4'); });
    s += w.block(150, 556, 490, 66, 'A cook sees if a dish is good', SAND[0], SAND[1], { on: 5, now: ['5@cook'], wait: '@cook' }) + w.block(656, 556, 490, 66, 'An app sees only its checks', BAD[0], BAD[1], { on: 5, now: ['5@app'], wait: '@app' });
    return { s: s, dy: 0 };
  };

  // step 6: the key
  S[6] = function () {
    var s = '', X = 96, W = 1088, ln = function (i, q, op) { return w.src(X + 12, 194 + i * 44, W - 24, i + 1, q, op); };
    s += w.ide(X, 112, W, 238, 'longcase/graph.py', { on: 1, now: ['1@key'], wait: '@which' }) + ln(0, 'key = sha256(MODEL + part + prompt)', { on: 1, now: ['2@key', '2@prompt'], wait: '@gets' }) + ln(1, kw('if') + ' key ' + kw('in') + ' saved:', { on: 3, now: ['3@looks', '4@key'], wait: '@saved' }) + ln(2, '    result = saved[key]           # no call', { on: 3, now: ['4@takes'], wait: L(3, '@saved') + 200 }) + ln(3, kw('else') + ': result = saved[key] = ask(prompt)', { on: 3, now: ['5@runs'], wait: L(3, '@saved') + 400 });
    s += k.duo(X, 380, 532, 'The key is there', 'Take the saved result', { on: 4, now: ['4@there'], wait: '@there' }, '#7FA487', 0, { on: 4, wait: '@takes' }) + k.duo(652, 380, 532, 'The prompt changed', 'A new key: the part runs again', { on: 5, now: ['5@changed', '5@new'], wait: '@changed' }, '#CDB88E', 0, { on: 5, wait: '@new' });
    s += w.block(X, 502, 532, 66, 'plan: b42c  the same key', OK[0], OK[1], { on: 4, now: ['4@no'], wait: '@model' }) + w.block(652, 502, 532, 66, 'money: b27b  a new key', SAND[0], SAND[1], { on: 5, now: ['5@again'], wait: '@runs' }) + part(k.small(X, 606, 'The code is shorter than in the lab, and the keys are examples'), KP({ on: 3, wait: '@saved' }));
    return { s: s, dy: 0 };
  };

  S[9] = function () {
    var s = '', X = 96, W = 940;
    s += w.paper(X, 112, 1088, 250, 'Solved runs of 36', '#8DA3C4', { on: 1, now: ['1@tests'], wait: '@smaller' }) + bar(X + 26, 206, W, 'The loop', '29', 29 / 36, '#7FA487', { on: 2, now: ['2@loop', '2@twenty'], wait: '@loop' }) + bar(X + 26, 284, W, 'The graph', '5', 5 / 36, '#7FA487', { on: 2, now: ['2@graph', '2@five'], wait: '@graph' });
    s += w.txt(X + 26, 232, 'Smaller prompts, less work: this must be better', { on: 1, off: 2, wait: '@smaller' }, B) + w.txt(X + 26, 296, '36 test runs again', { on: 1, off: 2, wait: '@runs' });
    s += k.duo(X, 392, 532, 'Wrong reports that go out: 0', 'The checker stops them', { on: 3, now: ['3@wrong', '3@checker'], wait: '@wrong' }, '#7FA487', 0, { on: 3, wait: '@stops' }) + k.duo(652, 392, 532, 'Runs that stop: 31', 'These customers get nothing', { on: 3, now: ['3@thirty', '3@nothing'], wait: '@thirty' }, '#5E9698', 0, { on: 3, wait: '@customers' });
    s += w.block(X, 514, 1088, 70, 'The same model, the same rules. What is wrong?', SAND[0], SAND[1], { on: 4, now: ['4@same', '4@wrong'], wait: '@same' });
    return { s: s, dy: 2 };
  };

  // step 10: the three numbers
  S[10] = function () {
    var s = '', X = 96, W = 1088, C = [560, 860, 1150], R = [['The payment', '107.10', '107.10', 1], ['Fee for the return', '25.00', '0.00', 0], ['Late fee', '30.00', '30.00', 1], ['Total', '162.10', '162.10', 1]];
    s += w.paper(X, 112, W, 336, 'The money of one case', '#CDB88E', { on: 1, now: ['1@money', '1@three'], wait: '@money' }) + part(text(C[1], 214, 'Right', { a: 'end', c: 'k' }), KP({ on: 1, wait: '@right' })) + part(text(C[2], 214, 'The model', { a: 'end', c: 'k' }), KP({ on: 3, wait: '@model' }));
    s += R.map(function (r, i) { var y = 268 + i * 52; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 33) + '" width="' + (W - 20) + '" height="46" rx="10"/>' + text(C[1], y, r[1], { a: 'end', s: 'font-weight:650' }), KP({ on: 2, now: [['2@payment'], ['2@return', '3@return'], ['2@late'], ['2@total', '3@total']][i], wait: ['@payment', '@return', '@late', '@total'][i] })) + part(text(C[2], y, r[2], { a: 'end', s: r[3] ? w.G.s : w.BAD.s }), KP({ on: 3, now: [], wait: i === 1 ? '@zero' : '@total' })); }).join('');
    s += R.map(function (r, i) { return w.txt(X + 26, 268 + i * 52, r[0], { on: 1, wait: L(1, '@three') + i * 200 }, i === 3 ? B : {}); }).join('');      // after the fields, or the light hides the names
    s += k.duo(X, 476, 532, 'The next case', 'One fee is right, the other one breaks', { on: 4, now: ['4@next', '4@breaks'], wait: '@next' }, CLAY, 0, { on: 4, wait: '@repairs' }) + k.duo(652, 476, 532, 'A model writes likely text', 'It does not do the sum', { on: 5, now: ['5@model', '5@probable'], wait: '@model' }, '#84749B', 0, { on: 5, wait: '@number' });
    return { s: s, dy: 2 };
  };

  S[11] = function () {
    var s = '', X = 96, W = 940;
    s += w.ide(X, 112, 1088, 172, 'The prompt: the line that names the fault', { on: 1, now: ['1@line', '1@sentence'], wait: '@prompt' }) + w.src(X + 12, 194, 1064, 'A', 'return_fee_usd now: 0. Right: 25', { on: 1, now: ['1@sentence', '2@now'], wait: '@line' }) + w.src(X + 12, 242, 1064, 'B', 'return_fee_usd: 0 is wrong. Right: 25', { on: 2, now: ['2@wrong'], wait: '@other' });
    s += w.txt(X, 326, 'The same meaning, and the same right number', { on: 2, now: [], wait: '@wrong' }, B);
    s += bar(X, 354, W, 'Version A', '5 of 36', 5 / 36, '#7FA487', { on: 3, now: ['3@first'], wait: '@first' }, 180) + bar(X, 424, W, 'Version B', '21 of 36', 21 / 36, '#7FA487', { on: 3, now: ['3@other'], wait: '@other' }, 180);
    s += w.block(X, 504, 532, 72, 'A few words: 16 runs', BAD[0], BAD[1], { on: 4, now: ['4@sixteen'], wait: '@sixteen' }) + w.block(652, 504, 532, 72, 'The sum is in the wrong place', SAND[0], SAND[1], { on: 5, now: ['5@sum', '5@place'], wait: '@sum' });
    return { s: s, dy: 2 };
  };

  S[12] = function () {
    var s = '', X = 96, W = 1088, ln = function (i, q, op) { return w.src(X + 12, 194 + i * 44, W - 24, i + 1, q, op); };
    s += w.ide(X, 112, W, 238, 'longcase/parts.py: the money', { on: 1, now: ['1@code'], wait: '@code' }) + ln(0, 'late = 30 ' + kw('if') + ' plan["pay_date"] &gt; bill["due_date"] ' + kw('else') + ' 0', { on: 1, now: ['3@late', '3@two'], wait: '@rule' }) + ln(1, 'total = round(payment["amount_usd"] + 25 + late, 2)', { on: 1, now: ['1@sum', '3@total'], wait: '@sum' }) + ln(2, '# 107.10 + 25 + 30 = 162.10', { on: 1, now: [], wait: '@time' });
    s += [['Facts', 'Code: a copy', 2, '@two', 3, '@copy', '#7FA487'], ['Money', 'Code: a sum', 2, '@two+200', 3, '@money', '#7FA487'], ['Plan', 'The model', 4, '@plan', 4, '@plan', '#84749B'], ['Letter', 'The model', 4, '@letter', 4, '@letter', '#84749B']].map(function (q, i) { return k.duoI(i < 2 ? 'source' : 'llm', X + i * 278, 380, 254, q[0], q[1], { on: q[2], now: [q[4] + q[5]], wait: q[3] }); }).join('');
    s += w.block(X, 502, 532, 72, 'Words: to the model', VIO[0], VIO[1], { on: 5, now: ['5@words'], wait: '@words' }) + w.block(652, 502, 532, 72, 'Rules and sums: to code', OK[0], OK[1], { on: 5, now: ['5@rules', '5@sums'], wait: '@rules' });
    return { s: s, dy: 2 };
  };

  S[13] = function () {
    var s = '', X = 96, W = 1088, C = [540, 760, 1150], R = [['The loop', '29 of 36', '300,693', 1, '@loop'], ['The graph, all parts by the model', '5 of 36', '124,902', 1, '@loop'], ['The graph, facts and money in code', '29 of 36', '59,368', 1, '@graph']];
    s += w.paper(X, 112, W, 296, '36 runs for each setup', '#8DA3C4', { on: 1, now: [], wait: 0 }) + part(text(C[1], 214, 'Solved', { a: 'end', c: 'k' }), KP({ on: 1, wait: 0 })) + part(text(C[2], 214, 'Tokens', { a: 'end', c: 'k' }), KP({ on: 2, wait: 0 }));
    s += R.map(function (r, i) { var y = 268 + i * 56; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 34) + '" width="' + (W - 20) + '" height="48" rx="10"/>' + text(X + 26, y, r[0], B) + text(C[1], y, r[1], { a: 'end', s: i === 1 ? w.BAD.s : w.G.s }), KP({ on: 1, now: i === 2 ? ['1@graph', '2@tokens'] : i === 0 ? ['1@loop'] : [], wait: i === 2 ? 300 : 500 })) + part(text(C[2], y, r[2], { a: 'end', s: 'font-weight:650' }), KP({ on: 2, now: [], wait: i === 2 ? '@tokens' : '@fifth' })); }).join('');
    s += w.block(X, 436, 532, 66, 'One fifth of the tokens', OK[0], OK[1], { on: 2, now: ['2@fifth'], wait: '@fifth' }) + w.block(652, 436, 532, 66, 'Version A or B: 29 and 29', OK[0], OK[1], { on: 3, now: ['3@both'], wait: '@versions' });
    s += w.block(X, 526, 532, 66, '7 runs still stop', BAD[0], BAD[1], { on: 4, now: ['4@seven'], wait: '@seven' }) + w.block(652, 526, 532, 66, 'The plan is too hard for this model', SAND[0], SAND[1], { on: 4, now: ['4@misses', '5@plan'], wait: '@misses' });
    return { s: s, dy: 2 };
  };

  S[16] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 242, 368], P = [['One short answer?', 'Some lines of text', 'Write it again', 'Simple and cheap', 2, '@short', '@again', '#7FA487'], ['A long report?', 'Its parts read different data', 'Split it', 'By what each part reads', 3, '@report', '@split', '#8DA3C4'], ['A run of many minutes?', 'It can crash', 'Save each part', 'Then it goes on after a crash', 4, '@minutes', '@saved', '#84749B']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: 200 + i * 240 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4] + r[5]], wait: 500 + i * 420 }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[7]); });
    s += w.block(766, 116, 418, 94, 'Each part is more code', BAD[0], BAD[1], { on: 1, off: 2, now: [], wait: '@more' });
    s += w.block(96, 506, 1088, 72, 'In each case first: copies and sums go to code', OK[0], OK[1], { on: 5, now: ['5@copies', '5@first'], wait: '@copies' });
    return { s: s, dy: 2 };
  };

  S[17] = function () {
    return { s: k.dos([
      ['Split by what each part reads', 'Then you know what runs again', 2, '@split', '@know'],
      ['Prompt and model in the key', 'Else an old result comes back', 3, '@prompt', '@old'],
      ['Give copies and sums to code', 'Cheap, and you can test it', 4, '@copy', '@costs'],
      ['Look where your runs fail', 'Before you build a repair', 5, '@look', '@before']], [
      ['Change words until a sum is right', 'The next change breaks it', 6, '@change', '@next'],
      ['Send only the fault back', 'The last version belongs to it', 7, '@send', '@version'],
      ['Repair without an end', 'Stop when nothing gets better', 8, '@repair', '@stop'],
      ['Believe that it saves money', 'Measure it with and without', 9, '@believe', '@measure']]), dy: 2 };
  };
})();
