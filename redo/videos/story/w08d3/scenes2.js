/* Steps 9 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.l3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, rep = t.rep, LILAC = '#A394B8';

  // step 9: one real run (facts/trace.txt, run 3)
  S[9] = function () {
    var s = '', X = 96, W = 620, y = function (i) { return 112 + i * 62; }, m = [976, 220];
    s += t.msg(X, y(0), W, 'Did PAY-0042 and PAY-0043 go through? …', LILAC, { on: 1, now: ['1@question'], wait: '@question' });
    s += ['get_payment_status: PAY-0042', 'get_payment_status: PAY-0043'].map(function (r, i) { return t.msg(X, y(1 + i), W, r, NAVY, { on: 2, now: ['2@payments'], wait: L(2, '@asks', 0) + i * 400 }); }).join('');
    s += t.msg(X, y(3), W, 'PAY-0042: POSTED', GREEN, { on: 3, now: ['3@went'], wait: '@went' }) + t.msg(X, y(4), W, 'PAY-0043: FAILED, bill BILL-1002', GREEN, { on: 3, now: ['3@names'], wait: '@failed' });
    s += t.msg(X, y(5), W, 'get_bill: BILL-1002', NAVY, { on: 4, now: ['4@bill'], wait: '@asks' }) + t.msg(X, y(6), W, 'BILL-1002: amount due $41.75', GREEN, { on: 5, now: ['5@forty'], wait: '@bill' }) + t.msg(X, y(7), W, 'The remaining amount still due … is $41.75.', NAVY, { on: 6, now: ['6@answer'], wait: '@writes' });
    s += t.model(m[0], m[1], .95, 'm9', { on: 2, now: ['2@model', '4@model', '6@model'], wait: '@model' }) + t.card(866, 440, 220, ['Your code'], { on: 3, wait: 0 });
    s += part(label(976, 566, 'No code planned this step'), { on: 4, now: ['4@planned'], wait: '@no' }) + part(k.tick(X + W + 34, y(7) + 25), KP({ on: 6, wait: '@right' }));
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m9', mv, [L(2, '@asks', 0)]); }, 4: function (mv) { if (mv) k.pulse('m9', mv, [L(4, '@asks', 0)]); }, 6: function (mv) { if (mv) k.pulse('m9', mv, [L(6, '@writes', 0)]); } } };
  };

  // step 10: each call sends the full list
  S[10] = function () {
    var s = '', X = 330, z = .82, y = function (i) { return 236 + i * 92; }, V = [495, 666, 781], C = ['First call', 'Second call', 'Third call'], P = [[LILAC], [LILAC, NAVY, GREEN], [LILAC, NAVY, GREEN, NAVY, GREEN]], W = ['@first', '@second', '@third'], ON = [4, 5, 5], N = ['@four', '@six', '@seven'];
    s += part(label(0, 146, 'Each call sends the full list again', null, { left: 96 }), { on: 2, now: ['2@full', '2@pay'], wait: '@sends' });
    s += part(label(0, 146, '1 token = a small piece of text', null, { right: 1184 }), { on: 3, now: ['3@token'], wait: '@token' });
    s += C.map(function (c, i) { var Yi = y(i); return part(text(96, Yi + 8.4, c), KP({ on: 2, wait: L(2, '@call', 0) + i * 260 })) + part(P[i].map(function (q, j) { return '<rect x="' + 262 + '" y="' + (Yi - 4 + (j - (P[i].length - 1) / 2) * 11) + '" width="44" height="8" rx="3" fill="' + q + '"/>'; }).join(''), KP({ on: 2, wait: L(2, '@list', 0) + i * 260 })) + part('<rect x="' + X + '" y="' + (Yi - 24) + '" width="' + V[i] * z + '" height="48" rx="6" fill="' + ['#C6D3E6', '#8DA3C4', NAVY][i] + '"/>' + text(X + V[i] * z + 18, Yi + 8.4, V[i] + ' tokens', B), KP({ on: ON[i], wait: W[i] })); }).join('');
    s += part('<path d="M96,484 H1184" stroke="#C3CAD8" stroke-width="1.6"/>' + text(96, 536, 'One run') + text(X, 536, '1,942 tokens', B), KP({ on: 6, now: ['6@two'], wait: '@three' })) + part(label(0, 528, 'for three short calls', null, { left: X + 190 }), { on: 6, now: ['6@short'], wait: '@short' });
    return { s: s };
  };

  // step 11: four limits
  S[11] = function () {
    var s = '', X = 560, y = function (i) { return 214 + i * 84; }, R = [['Calls to the model', '6', 3, '@six'], ['Tokens', '20,000', 4, '@twenty'], ['Time', '60 seconds', 4, '@sixty'], ['The same request', 'only one time', 5, '@same']];
    s += part(label(276, 146, 'Tools again and again?'), { on: 1, now: ['1@again'], wait: '@again' });
    s += part(t.clock(276, 330, 104, 0, 2) + label(276, 476, 'Service desk: 2 hours'), KP({ on: 2, now: ['2@desk'], wait: '@desk' }));
    s += part(k.win(X, 112, 624, 420, 'Your code', 'code'), KP({ on: 2, wait: '@code' })) + R.map(function (r, i) { return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y(i) - 32) + '" width="596" height="64" rx="10"/>' + text(X + 34, y(i) + 8.4, r[0]) + text(X + 590, y(i) + 8.4, r[1], { a: 'end', s: t.bold }) + (i ? '<path d="M' + (X + 34) + ',' + (y(i) - 42) + ' H' + (X + 590) + '" stroke="#E1E5EC" stroke-width="1.4"/>' : ''), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join('');
    s += part(label(872, 590, 'The model cannot change them'), { on: 6, now: ['6@cannot'], wait: '@cannot' });
    return { s: s };
  };

  // step 12: thirty runs
  S[12] = function () {
    var s = '', X = 96, Y = 176;
    s += part(text(X, Y - 40, 'Thirty runs', B), KP({ on: 2, wait: '@question' })) + t.tries(X, Y, rep('', 30), 10, { on: 2 }, L(2, '@thirty', 0), 50) + t.tries(X, Y, rep('x', 12), 10, { on: 3 }, L(3, '@twelve', 0), 90);
    s += part(label(0, 336, 'Bill not read: 12 of 30', null, { left: X }), { on: 3, now: ['3@not'], wait: '@not' });
    s += t.card(660, 130, 524, ['The answer to Max', 'Amount due: $500.00'], { on: 4, now: ['4@five'], wait: '@invented' }, t.RED) + part(k.cross(1150, 200), KP({ on: 4, wait: '@five' })) + part(label(0, 268, 'No tool result has this amount', null, { left: 660 }), { on: 4, now: ['4@amount'], wait: '@amount' });
    s += part(text(X, 428, 'The end of each run', B), KP({ on: 5, wait: '@each' })) + t.msg(X, 450, 484, 'Stop reason: end_turn', t.MUTE, { on: 5, now: ['5@ended'], wait: '@ended' }) + part(label(0, 475, 'A normal end, 30 of 30', null, { left: 660 }), { on: 5, now: ['5@normally'], wait: '@normally' }) + part(label(0, 560, 'The limits see no mistake', null, { left: X }), { on: 5, now: ['5@no'], wait: '@no' });
    return { s: s };
  };

  // step 13: the check of the amount
  S[13] = function () {
    var s = '', X = 96, V = 700;
    s += t.card(X, 116, 420, ['Answer of the model', 'Amount due: $500.00'], { on: 1, now: ['2@amount', '2@five'], wait: '@answer' }, t.RED);
    s += part(text(V, 128, 'Tool results', B), KP({ on: 3, wait: '@tool' })) + ['PAY-0042: POSTED', 'PAY-0043: FAILED, bill BILL-1002'].map(function (r, i) { return t.msg(V, 146 + i * 62, 484, r, GREEN, { on: 3, now: ['3@result'], wait: L(3, '@tool', 0) + i * 260 }); }).join('');
    s += part(arrow('M524,168 H676', [688, 168], NAVY, { dash: 1 }) + label(606, 212, '$500.00?'), { on: 3, cls: 'keep', wait: '@is' }) + part(k.cross(606, 168), KP({ on: 4, wait: '@not' }));
    s += t.card(X, 300, 420, ['Second try', 'Read the bill first.'], { on: 4, now: ['4@again', '4@read'], wait: '@asks' }) + part(arrow('M524,347 H676', [688, 347], NAVY), { on: 4, cls: 'draw keep', wait: '@adds' }) + t.model(784, 340, .66, 'm13', { on: 4, now: ['4@model'], wait: '@model' }, 0);
    s += t.card(X, 436, 420, ['Second answer is wrong too?', '“I could not read the amount.”'], { on: 5, now: ['5@text'], wait: '@if' }, t.MUTE);
    s += part(text(V, 462, 'Thirty runs', B), KP({ on: 6, wait: '@check' })) + t.tries(V, 504, rep('', 30), 10, { on: 6 }, L(6, '@check', 0), 40) + part(label(0, 454, 'Invented: 0 of 30', null, { right: 1184 }), { on: 6, now: ['6@invented'], wait: '@invented' });
    return { s: s };
  };

  // step 14: short runs
  S[14] = function () {
    var s = '', X = 96, y = [292, 402];
    s += [0, 1, 2].map(function (i) { return (i ? part(arrow('M' + (X + 118 + (i - 1) * 190) + ',156 h52', [X + 182 + (i - 1) * 190, 156], NAVY), { on: 2, cls: 'draw keep', wait: L(2, '@next', 0) + i * 300 }) : '') + t.card(X + 6 + i * 190, 126, 104, ['Bill ' + (i + 1)], { on: 2, now: ['2@chain'], wait: L(2, '@chain', 0) + i * 300 }); }).join('') + part(label(0, 156, 'Each bill names the next one', null, { left: 700 }), { on: 2, now: ['2@named'], wait: '@each' });
    s += [['2 lookups', 18, 3, '@eighteen', '@two'], ['13 lookups', 14, 4, '@fourteen', '@thirteen']].map(function (r, i) { return part(text(X, y[i] - 38, r[0], B), KP({ on: r[2], wait: r[4] })) + t.tries(X, y[i], rep('v', r[1]).concat(rep('-', 20 - r[1])), 20, { on: r[2] }, L(r[2], r[3], 0), 60) + part(label(0, y[i] - 46, 'Right: ' + r[1] + ' of 20', null, { left: X + 160 }), { on: r[2], now: [r[2] + r[3]], wait: r[3] }); }).join('');
    s += t.card(X, 480, 520, ['Both payments in one step', 'PAY-0042 and PAY-0043'], { on: 5, now: ['5@both'], wait: '@both' }) + t.card(660, 480, 524, ['The order is always the same?', 'Write the steps in your code.'], { on: 6, now: ['6@write'], wait: '@order' }, GREEN);
    return { s: s };
  };

  // step 15: what to do
  S[15] = function () {
    var s = '', X = 96, R = [['Write the loop by hand, one time', 1, '@write'], ['Set a limit for the full run', 2, '@set'], ['Compare each amount with the results', 3, '@compare']], m = [930, 210];
    s += R.map(function (r, i) { var y = 190 + i * 104; return part('<rect class="hl" x="' + X + '" y="' + (y - 36) + '" width="540" height="72" rx="12"/><circle cx="' + (X + 34) + '" cy="' + y + '" r="18" fill="#E4EAF4"/>' + text(X + 34, y + 8.2, i + 1, { a: 'middle', s: t.bold }) + text(X + 70, y + 8.2, r[0]), KP({ on: r[1], now: [r[1]], wait: r[2] })); }).join('');
    s += t.model(m[0], m[1], .95, 'm15', { on: 1, now: ['4@model'], wait: '@loop' }) + t.card(m[0] - 116, 470, 232, ['Your code'], { on: 1, now: ['4@code'], wait: '@loop' });
    s += part(arrow('M880,460 V352', [880, 340], NAVY, { a: -90 }) + arrow('M980,340 V448', [980, 460], NAVY, { a: 90 }), { on: 1, cls: 'draw keep', wait: '@loop' });
    s += part(label(0, 400, 'Limit', null, { right: 862 }), { on: 2, now: ['2@limit'], wait: '@limit' }) + part(label(0, 400, 'Check', null, { left: 998 }), { on: 3, now: ['3@compare'], wait: '@compare' });
    s += part(label(m[0], 578, 'Model: next step. Your code: the loop'), { on: 4, now: ['4@owns'], wait: '@model' });
    return { s: s };
  };
})();
