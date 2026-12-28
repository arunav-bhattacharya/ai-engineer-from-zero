/* Steps 9 to 14: three words with three numbers, the score, softmax, the mix, add, the numbers grow */
(function () {
  var k = KIT, S = k.S, t = k.w, h = k.work, u = k.dv, n = k.nums, b = k.b9, C = n.C, K = k.tokd, KP = h.KP, part = k.part, text = k.text, L = function (s, w, d) { return k.when(s, w, 0) + (d || 0); }, bold = 'font-weight:650', B = { s: bold }, M = b.M, COL = b.COL, eas = 'cubic-bezier(.4,0,.3,1)', J = k.CAST.Jack;

  // step 9: three questions about each word
  S[9] = function () {
    var T = b.main(b.W3), s = '', V = [[5, ['@one', '@zero', '@zero#2']], [6, ['@zero', '@zero#2', '@one']], [7, ['@zero', '@one', '@zero#2']]];
    s += t.desk(J, 330, 330, 1.6, { on: 0, off: 2, now: ['1@jack'] }, 'Jack');
    s += h.ide(720, 112, 464, 232, 'block.py', { on: 0, now: ['1@lines'] }) + [['scores = score_pairs(heads)', '@bug'], ['parts = ' + K.f('softmax') + '(scores, axis=' + K.n('1') + ')', '@next'], ['mix = parts @ values', '@lines']].map(function (q, i) { return h.src(732, 194 + i * 46, 440, i + 3, q[0], { on: 0 }); }).join('');
    s += T.sheet({ on: 2, wait: 0 }) + T.names(function (r) { return { on: 2, wait: ['@card', '@was', '@declined'][r] }; }, [['5@card'], ['6@was'], ['7@declined']]) + T.head(0, { on: 2, wait: 0 }) + T.head(1, { on: 3, wait: '@thing' }) + T.head(2, { on: 3, wait: '@action' }) + T.head(3, { on: 3, wait: '@small' });
    s += V.map(function (q, r) { return q[1].map(function (w, c) { return T.ask(r, c + 1, { on: 4, off: q[0] + w, wait: 0 }) + T.chip(r, c + 1, b.OWN[r][c], { on: q[0], wait: w }); }).join(''); }).join('');
    s += h.ltag('From the lesson “Attention”', 96, 392, { on: 2, off: 4, now: ['2@attention'], wait: '@lesson' });
    s += part(n.chip(120, 392, 74, 1, C.teal, 44) + text(208, 400, '= yes', B), KP({ on: 4, wait: '@one' })) + part(n.chip(330, 392, 74, 0, '', 44) + text(418, 400, '= no', B), KP({ on: 4, wait: '@zero' }));
    [['card: a thing', '5@thing'], ['was: a small word', '6@small'], ['declined: an action', '7@action']].forEach(function (q, i) { var p = q[1].split('@'); s += h.ltag(q[0], [720, 900, 720][i], [392, 392, 450][i], { on: +p[0], now: [q[1]], wait: '@' + p[1] }); });
    // the three questions, answered for each word
    s += h.paper(96, 432, 600, 196, 'Three questions about each word', C.navy, { on: 3, off: 8, wait: 0 }) + ['Is it a thing?', 'Is it an action?', 'Is it a small word?'].map(function (q, c) { var y = 516 + c * 44; return b.tx(120, y, q, { on: 3, off: 8, wait: ['@thing', '@action', '@small'][c] }) + V.map(function (z, r) { var v = b.OWN[r][c]; return part(text(560, y + 8.2, v ? 'yes' : 'no', { a: 'end', s: v ? bold : '' }) + n.chip(584, y, 74, v, b.COL[c], 36), KP({ on: z[0], off: z[0] + 1, wait: z[1][c] })); }).join(''); }).join('') + b.W3.map(function (q, r) { return b.tx(672, 467, '“' + q + '”', { on: 5 + r, off: 6 + r, wait: 0 }, { a: 'end', s: bold }); }).join('');
    var cells = function (x, y, N, c, o) { var g = '', i; for (i = 0; i < N; i++) g += '<rect x="' + (x + i * 46) + '" y="' + (y - 19) + '" width="40" height="38" rx="8" fill="' + c + '"/>'; return part(g, KP(o)); };
    s += b.tx(120, 506, 'Our example', { on: 8, wait: 0 }, B) + cells(330, 506, 3, '#A9B5CD', { on: 8, wait: 100 }) + b.tx(492, 506, '3 numbers', { on: 8, wait: 100 }) + b.tx(120, 562, 'The real code', { on: 8, wait: '@real' }, B) + cells(330, 562, 8, '#5B7FC0', { on: 8, wait: '@eight' }) + b.tx(720, 562, '8 numbers for each token', { on: 8, wait: '@eight' }) + h.ltag('Calculated in the same way', 720, 506, { on: 8, now: ['8@same'], wait: '@calculates' });
    s += h.ltag('Layer = one decoder block', 96, 622, { on: 9, now: ['9@layer'], wait: '@layer' });
    return { s: s };
  };

  // step 10: query x key, place by place, in the columns of the table; the sum goes into the column "Score"
  S[10] = function () {
    var T = b.main(b.W3), s = '', Q = [3, 0, 0], yq = 394, yk = 484, yp = 568, SX = 760, qw = ['@three', '@zero', '@zero#2'];
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['5@card'], ['8@was'], ['4@declined', '9@declined']]) + T.head(0, { on: 0, off: '3@key' }) + T.head(0, { on: 3, wait: '@key' }, 'Key of') + T.head(1, { on: 0 }) + T.head(2, { on: 0 }) + T.head(3, { on: 0 }) + b.OWN.map(function (v, r) { return b.row(T, r, v, { on: 0 }); }).join('') + T.frame('fr10', { on: 5, wait: '@card' });
    s += b.tx(SX, 140, 'Score', { on: 1, wait: '@score' }, { a: 'middle', s: bold }) + [[7, '@score'], [8, '@zero#2'], [9, '@zero']].map(function (q, r) { return b.ask(SX, T.Y(r), { on: 1, off: q[0] + q[1], wait: L(1, '@score') + 200 + r * 120 }) + b.at(SX, T.Y(r), r ? 0 : 3, C.blue, { on: q[0], now: [q[0] + q[1]], wait: L(q[0], q[1]) + (r ? 500 : 350) }); }).join('');
    // the two lists of a token
    s += u.duo(840, 112, 344, 'Query', 'What a token looks for', { on: 2, now: ['2@query', '4@query'], wait: '@query' }, C.blue, 0, { on: 2, wait: '@looks' }) + u.duo(840, 224, 344, 'Key', 'What a token is', { on: 3, now: ['3@key'], wait: '@key' }, C.navy, 0, { on: 3, wait: '@is' });
    // the query under the columns
    s += part('<rect class="hl" x="90" y="' + (yq - 33) + '" width="612" height="66" rx="15"/><rect x="96" y="' + (yq - 27) + '" width="600" height="54" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2"/>' + text(120, yq + 8.2, 'Query', B), KP({ on: 2, now: ['4@query', '5@query'], wait: '@query' })) + Q.map(function (v, c) { return b.ask(M[c], yq, { on: 2, off: '4' + qw[c], wait: '@query' }) + b.at(M[c], yq, v, COL[c], { on: 4, now: c ? [] : ['6@both', '7@three'], wait: qw[c] }); }).join('');
    s += h.ltag('What was declined?', 840, 394, { on: 4, now: ['4@what'], wait: '@what' });
    // before the calculation: one token asks the others
    var q0 = { on: 1, off: 5 }, qo = function (z) { return Object.assign({}, q0, z); };
    s += [[180, 'card', '3@is'], [400, 'was'], [620, 'declined']].map(function (q, i) { return b.box(q[0], 580, 150, q[1], qo({ wait: '@pair', now: i === 2 ? ['2@looks', '4@declined'] : [] })) + b.tx(q[0], 628, ['a thing', 'a small word', 'an action'][i], { on: 3, off: 5, wait: L(3, '@is') + i * 150 }, { a: 'middle', c: 'k' }); }).join('');
    s += h.ar('M640,552 V500 C640,476 640,476 616,476 H204 C180,476 180,476 180,500 V538', [180, 550], qo({ wait: '@score' }), null, { a: 90 }) + h.ar('M600,552 V536 C600,512 600,512 576,512 H424 C400,512 400,512 400,536 V538', [400, 550], qo({ wait: '@score' }), null, { a: 90 }) + b.tx(720, 512, 'How much does it need each word?', qo({ wait: '@how' })) + h.ltag('Looks for a thing', 720, 580, { on: 4, off: 5, now: ['4@looks'], wait: '@looks' });
    // the key, the products, the sum
    var pr = [[5, 8, 0, ['7@is', '7@other', '7@other'], '7@score'], [8, 9, 1, ['8@gives', '8@gives', '8@gives'], '8@zero#2'], [9, 99, 2, ['9@gives', '9@gives', '9@gives'], '9@zero']];
    s += [0, 1, 2].map(function (c) { return b.sg(M[c], 444, '×', { on: 5, now: [], wait: '@multiply' }); }).join('') + [363, 523].map(function (x) { return b.sg(x, yp, '+', { on: 5, wait: '@add' }); }).join('') + b.sg(684, yp, '=', { on: 5, wait: '@add' }) + b.tx(120, yp, 'Points', { on: 5, wait: '@multiply' }, B) + part('<path class="rule" d="M116,526 H804"/>', KP({ on: 5, wait: '@multiply' }));
    pr.forEach(function (q) {
      var i = q[2], o = function (z) { return Object.assign({ off: q[1] }, z); }, at = function (e, d) { var p = e.split('@'); return { on: +p[0], wait: L(+p[0], '@' + p[1]) + d }; };
      s += b.tx(120, yk, 'Key', o({ on: q[0], wait: i ? 60 : '@key' }), B) + b.tx(SX, yk, '“' + b.W3[i] + '”', o({ on: q[0], wait: i ? 60 : '@key' }), { a: 'middle', s: bold }) + b.OWN[i].map(function (v, c) { return b.at(M[c], yk, v, COL[c], o({ on: q[0], now: c ? [] : i ? [q[0] + '@zero'] : ['6@both', '7@one'], wait: (i ? 60 : L(5, '@key')) + 80 * c })); }).join('');
      s += b.OWN[i].map(function (v, c) { var a = at(q[3][c], c * 160 + (i ? 0 : 60)); return b.ask(M[c], yp, { on: i ? q[0] : 5, off: q[3][c], wait: i ? 60 : L(5, '@multiply') + c * 120 }) + b.at(M[c], yp, v * Q[c], COL[c], o({ on: a.on, wait: a.wait })); }).join('');
      var z = at(q[4], i ? 420 : 150); s += b.ask(SX, yp, { on: i ? q[0] : 5, off: q[4], wait: i ? 60 : '@results' }, 84, 46) + b.res(SX, yp, v3(i), o({ on: z.on, now: [q[4]], wait: z.wait }));
    });
    function v3(i) { return i ? 0 : 3; }
    s += h.ltag('Both must have a number', 840, 484, { on: 6, now: ['6@both'], wait: '@points' }) + h.ltag('Not a thing: no points', 840, 568, { on: 8, off: 9, now: ['8@not'], wait: '@not' }) + h.ltag('An action: no points', 840, 568, { on: 9, now: ['9@action'], wait: '@action' });
    var at = function (r) { return function () { k.fly('fr10', false, [[0, T.way(r), 1]]); }; }, go = function (a, z) { return function (mv) { k.fly('fr10', mv, [[0, T.way(a), 1], [40, T.way(a), 1, eas], [360, T.way(z), 1]]); }; };
    return { s: s, go: { 0: at(0), 5: at(0), 6: at(0), 7: at(0), 8: go(0, 1), 9: go(1, 2) } };
  };

  // step 11: nine scores, the closed cells, and softmax for the row of declined, straight below its row
  S[11] = function () {
    var s = '', X = [262, 374, 486], cx = [396, 508, 620], V = [[0, 0, 3], [3, 0, 0], [3, 0, 0]], y1 = 396, y2 = 470, ew = ['@twenty', '@one', '@one#2'], CT = [C.teal, C.violet, C.ochre];
    var T = n.table({ x: 96, y: 112, w: 600, rows: b.W3, cols: [{ t: 'Token', x: 24 }, { t: 'Looks for', x: 124, w: 130 }].concat(b.W3.map(function (q, i) { return { t: q, x: X[i], w: 76, c: C.blue }; })) });
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [[], [], ['4@declined']]) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + ['an action', 'a thing', 'a thing'].map(function (q, r) { return T.put(r, 1, q, { on: 0 }); }).join('') + [0, 1, 2].map(function (c) { return T.head(c + 2, { on: 1, wait: '@tokens' }); }).join('');
    s += V.map(function (q, r) { return q.map(function (v, c) { return T.chip(r, c + 2, v, { on: 1, wait: L(1, '@nine') - 700 + (r * 3 + c) * 120 }) + (c > r ? part('<rect class="own" x="' + (cx[c] - 39) + '" y="' + (T.Y(r) - 21) + '" width="78" height="42" rx="9" fill="#46546F"/>', KP({ on: 2, wait: L(2, '@closes') + (r + c) * 110 })) : ''); }).join(''); }).join('');
    s += h.ltag('3 × 3 = 9 scores', 720, 142, { on: 1, off: 3, now: ['1@nine'], wait: '@nine' }) + h.ltag('Closed: later tokens', 720, 202, { on: 2, off: 3, now: ['2@closes'], wait: '@closes' });
    // what "after it" means: the three tokens in the order of the text
    s += b.tx(120, 480, 'The text', { on: 1, off: 3, wait: '@tokens' }, B) + ['card', 'was', 'declined'].map(function (q, i) { return b.box(340 + i * 240, 480, 170, q, { on: 1, off: 3, now: i === 1 ? ['2@token'] : [], wait: L(1, '@tokens') + i * 120 }) + b.tx(340 + i * 240, 532, ['“was” sees it', 'the token itself', 'comes after it'][i], { on: 2, off: 3, wait: ['@see', '@token', '@after'][i] }, { a: 'middle', c: 'k' }); }).join('') + part('<rect class="own" x="735" y="454" width="170" height="52" rx="11" fill="#46546F"/>' + text(820, 488, 'declined', { a: 'middle', s: bold + ';fill:#fff' }), KP({ on: 2, off: 3, wait: '@closes' }));
    s += u.duo(720, 112, 464, 'Softmax', 'Each row adds up to one', { on: 3, now: ['3@softmax'], wait: '@softmax' }, C.navy, 0, { on: 3, wait: '@row' }) + u.duo(720, 224, 464, 'e', 'A fixed number, about 2.7', { on: 5, now: ['5@e#2'], wait: '@e#2' }, C.blue, 0, { on: 5, wait: '@about' });
    s += [0, 1, 2].map(function (c) { return b.ring(cx[c], T.Y(2), { on: 4, off: 6, wait: ['@three', '@zero', '@zero#2'][c] }); }).join('');
    // first: e to the power
    s += b.tx(120, y1, '1. e to the power', { on: 5, wait: '@first' }, B) + [0, 1, 2].map(function (c) { return b.ask(cx[c], y1, { on: 5, off: '6' + ew[c], wait: L(5, '@power') + c * 120 }) + b.at(cx[c], y1, c ? 1 : 20, C.blue, { on: 6, now: ['6' + ew[c], '7' + ew[c]], wait: ew[c] }, 76); }).join('') + [452, 564].map(function (x, i) { return b.sg(x, y1, '+', { on: 7, wait: i ? '@and#2' : '@and' }); }).join('') + b.sg(692, y1, '=', { on: 7, wait: '@is' }) + b.res(762, y1, 22, { on: 7, now: ['7@is'], wait: L(7, '@is') + 250 });
    s += h.ltag('Always above zero', 838, y1, { on: 6, now: ['6@above'], wait: '@above' });
    // then: divide by the sum
    s += b.tx(120, y2, '2. Divide by the sum', { on: 7, wait: '@divides' }, B) + [0, 1, 2].map(function (c) { var e = c ? '9@zero' : '8@zero'; return b.ask(cx[c], y2, { on: 7, off: e, wait: '@divides' }) + b.at(cx[c], y2, c ? '0.05' : '0.91', CT[c], { on: c ? 9 : 8, now: [e], wait: L(c ? 9 : 8, '@zero') + 350 + (c > 1 ? 200 : 0) }, 76); }).join('');
    s += b.tx(730, y2, '20 ÷ 22 = 0.91', { on: 8, wait: '@twenty' }, B) + b.tx(950, y2, '1 ÷ 22 = 0.05', { on: 9, wait: '@one' }, B);
    // the parts as one bar
    var x0 = 120, W = 1040, yb = 556, p = [[0, .909, 'card'], [.909, .0455, 'was'], [.9545, .0455, 'declined']];
    s += part('<rect x="' + x0 + '" y="' + yb + '" width="' + W + '" height="44" rx="10" fill="#EEF0F4"/>' + text(x0, yb + 76, '0', { a: 'middle', c: 'k' }) + text(x0 + W, yb + 76, '1', { a: 'middle', c: 'k' }), KP({ on: 3, wait: '@parts' })) + b.tx(x0 + W / 2, yb + 22, 'All parts of one row together: 1', { on: 3, off: 8, now: ['3@one'], wait: '@one' }, { a: 'middle', s: bold }) + p.map(function (q, i) { return part('<rect x="' + (x0 + q[0] * W + 1.5) + '" y="' + yb + '" width="' + (q[1] * W - 3) + '" height="44" rx="8" fill="' + CT[i] + '"/>' + (i ? '' : text(x0 + q[1] * W / 2, yb + 30, 'card', { a: 'middle', s: bold + ';fill:#fff' })), KP({ on: i ? 9 : 8, wait: L(i ? 9 : 8, '@zero') + 350 + (i > 1 ? 200 : 0) })); }).join('') + b.tx(x0 + W - 20, yb - 22, 'was, declined', { on: 9, wait: '@was' }, { a: 'end', s: bold }) + b.tx(x0 + 480, yb + 68, 'Rounded numbers', { on: 8, wait: '@point' }, { a: 'middle', c: 'k' });
    return { s: s };
  };

  // step 12: the three parts times the three values, one column after the other
  S[12] = function () {
    var T = b.main(b.W3), s = '', PX = 760, P = ['0.91', '0.05', '0.05'], tx = [311, 471, 631], CT = [C.teal, C.violet, C.ochre], y0 = 384, ya = 426, yb = 494, PY = 224;
    s += T.sheet({ on: 0 }) + T.colhl(1, ['4@column', 5]) + T.colhl(2, ['6@column', 7]) + T.names({ on: 0 }, [['3@thing', '9@card'], ['3@small'], ['3@action']]) + T.head(0, { on: 0, off: '2@value' }) + T.head(0, { on: 2, wait: '@value' }, 'Value of') + [1, 2, 3].map(function (c) { return T.head(c, { on: 0 }); }).join('');
    s += b.OWN.map(function (v, r) { return v.map(function (q, c) { return r === 1 && c === 2 ? T.chip(1, 3, 1, { on: 0, off: '3@zeros' }) + T.chip(1, 3, 0, { on: 3, wait: '@zeros' }) : T.chip(r, c + 1, q, { on: 0 }); }).join(''); }).join('');
    s += b.tx(PX, 140, 'Part', { on: 0 }, { a: 'middle', s: bold }) + P.map(function (v, r) { return b.at(PX, T.Y(r), v, CT[r], { on: 0, now: r ? r === 2 ? ['1@parts', '7@zero'] : ['1@parts'] : ['1@parts', '5@zero'], wait: 0 }); }).join('');
    s += u.duo(840, 112, 344, 'Value', 'What a token gives', { on: 2, now: ['2@value'], wait: '@value' }, C.navy, 0, { on: 2, wait: '@gives' }) + b.ring(M[0], T.Y(0), { on: 4, off: 6, wait: '@card' }) + b.ring(M[1], T.Y(2), { on: 6, off: 8, wait: '@declined' });
    // the mix, still open
    s += h.paper(840, PY, 344, 230, 'The mix for “declined”', C.navy, { on: 1, now: ['1@mixes', '8@mix'], wait: '@mixes' }) + ['Thing', 'Action', 'Small word'].map(function (q, c) { var y = PY + 96 + c * 48, e = ['5@is', '7@is', '8@mix'][c], p = e.split('@'); return b.tx(864, y, q, { on: 1, wait: '@mixes' }) + b.tx(1160, y, '?', { on: 1, off: e, wait: '@mixes' }, { a: 'end', s: bold }) + part(n.bar(1000, y, 96, [.91, .05, 0][c], COL[c]) + text(1160, y + 8.2, ['0.91', '0.05', '0'][c], { a: 'end', s: bold }), KP({ on: +p[0], wait: L(+p[0], '@' + p[1]) + 700 })); }).join('');
    // the parts of the step before, as one bar, and what each word gives
    var bar = { on: 0, off: 4 };
    s += [[0, .909], [.909, .0455], [.9545, .0455]].map(function (q, i) { return part('<rect x="' + (121.5 + q[0] * 1040) + '" y="504" width="' + (q[1] * 1040 - 3) + '" height="44" rx="8" fill="' + CT[i] + '"/>' + (i ? '' : text(592, 534, 'card', { a: 'middle', s: bold + ';fill:#fff' })), KP(bar)); }).join('') + b.tx(1160, 482, 'was, declined', bar, { a: 'end', s: bold }) + b.tx(120, 482, 'How much “declined” takes from each word', bar, { c: 'k' });
    s += b.tx(592, 574, 'gives a thing', { on: 3, off: 4, wait: '@thing' }, { a: 'middle' }) + b.tx(1160, 574, '“declined” gives an action', { on: 3, off: 4, wait: '@action' }, { a: 'end' }) + b.tx(1160, 614, '“was” gives nothing', { on: 3, off: 4, wait: '@zeros' }, { a: 'end' });
    // the two calculations
    s += b.W3.map(function (q, i) { return b.tx(tx[i], y0, q, { on: 4, wait: 0 }, { a: 'middle', c: 'k' }); }).join('');
    [['Thing', 4, 5, ya, [1, 0, 0], C.teal, '0.91', '@card'], ['Action', 6, 7, yb, [0, 0, 1], C.ochre, '0.05', '@declined']].forEach(function (q) {
      s += b.tx(96, q[3], q[0], { on: q[1], wait: '@column' }, B) + q[4].map(function (v, i) { return (v ? b.ask(tx[i], q[3], { on: q[1], off: q[2], wait: q[7] }, 132, 42) : '') + b.at(tx[i], q[3], P[i] + ' × ' + v, v ? q[5] : 0, { on: v ? q[2] : q[1], now: v ? [q[2] + '@times'] : [], wait: v ? 0 : L(q[1], '@only') + i * 90 }, 132, 42) + (i ? b.sg(tx[i] - 80, q[3], '+', { on: q[1], wait: '@only' }) : ''); }).join('') + b.sg(716, q[3], '=', { on: q[2], wait: '@is' }) + b.res(780, q[3], q[6], { on: q[2], now: [q[2] + '@is'], wait: L(q[2], '@is') + 250 }, 90);
    });
    s += h.ltag('Much thing', 96, 574, { on: 8, now: ['8@much'], wait: '@much' }) + h.ltag('Nearly no action', 260, 574, { on: 8, now: ['8@nearly'], wait: '@nearly' }) + h.ltag('“declined” found its thing: the card', 500, 574, { on: 9, now: ['9@found'], wait: '@found' });
    return { s: s };
  };

  // step 13: one word, first with the mix in the place of the row, then with the mix added to the row
  S[13] = function () {
    // the way of the row through attention: first the result replaces the row, then the row goes past it to the plus
    function way(s1, s6, s7) {
      var y = 562, yt = 460, s = '';
      s += b.box(150, y, 108, 'Row', { on: 0, now: ['6@row'] }) + h.ar('M212,' + y + ' H240', [252, y], { on: 0 }) + b.box(336, y, 156, 'Attention', { on: 0, now: ['1@attention'] }) + h.ar('M420,' + y + ' H596', [608, y], { on: 1, off: s7, wait: '@result' }) + b.box(654, y, 84, 'After', { on: 1, wait: '@result' });
      s += h.ar('M150,528 V' + (yt + 24) + ' C150,' + yt + ' 150,' + yt + ' 174,' + yt + ' H496 C520,' + yt + ' 520,' + yt + ' 520,' + (yt + 24) + ' V524', [520, 536], { on: 6, wait: s6 }, C.green, { a: 90, w: 4 });
      s += h.ar('M420,' + y + ' H482', [494, y], { on: 7, wait: '@adds' }) + b.plus(520, y, { on: 7, now: ['7@adds'], wait: '@adds' }) + h.ar('M546,' + y + ' H596', [608, y], { on: 7, wait: '@adds' });
      return s;
    }
    var T = b.main(['declined', 'its mix', 'after'], 'Row'), s = '', off = ['4@replaces', '4@replaces', '4@replaces'], X = 720;
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['2@row', '6@row'], ['3@mix'], ['10@still']]) + [0, 1, 2, 3].map(function (c) { return T.head(c, { on: 0 }); }).join('') + b.row(T, 0, [0, 1, 0], { on: 0 }) + b.row(T, 1, [.91, .05, 0], { on: 0 });
    s += [0, 1, 2].map(function (c) { var e = [9, 8, 10][c]; return T.ask(2, c + 1, { on: 0, off: '4@replaces' }) + T.ask(2, c + 1, { on: 6, off: e + (c > 1 ? '@so' : '@is'), wait: 0 }); }).join('') + b.row(T, 2, [.91, .05, 0], { on: 4, off: 6, wait: '@replaces' }) + T.soft(2, 1, .91, { on: 9, wait: L(9, '@is') + 350 }, 1) + T.chip(2, 2, 1.05, { on: 8, wait: L(8, '@is') + 350 }) + T.chip(2, 3, 0, { on: 10, wait: '@so' });
    s += T.ring(0, 2, { on: 2, off: 3, wait: '@action' }) + T.ring(1, 2, { on: 3, off: 4, wait: '@action' }) + T.ring(2, 2, { on: 4, off: 6, wait: '@nearly' });
    // the bar "action" falls
    s += h.paper(X, 112, 464, 232, 'First try: the mix replaces the row', C.grey, { on: 1, wait: '@replace' }) + [['Action, its own row', 1, 1, 2, '@one', C.ochre, '1'], ['After one block', 1, .05, 4, '@nearly', C.clay, '0.05'], ['After two blocks', 1, .02, 5, '@smaller', C.clay, '0.02']].map(function (q, i) { var y = 208 + i * 50; return b.tx(X + 24, y, q[0], { on: 1, wait: L(1, '@replace') + 150 + i * 100 }) + part(n.bar(X + 252, y, 92, q[2], q[5]) + text(X + 408, y + 8.2, q[6], { a: 'end', s: bold }), KP({ on: q[3], wait: q[4] })); }).join('');
    s += way('@result', '@keeps', '7@adds');
    s += h.ltag('The row stays', 236, 420, { on: 6, off: 11, now: ['6@keeps'], wait: '@keeps' }) + h.ltag('Residual connection', 206, 420, { on: 11, now: ['11@residual'], wait: '@residual' });
    // the two sums
    var sum = function (y, name, a, m, r, c, B0, i) { return b.tx(X, y, name, { on: i, wait: '@for' }, B) + n.eq(X + 96, y, [{ v: a, w: 70, c: c, o: { wait: a ? '@one' : '@zero' } }, '+', { v: m, w: 84, c: c, z: 1, o: { wait: '@plus' } }, '=', { v: r, w: 98, big: 1, o: { now: [i + '@is'], wait: L(i, '@is') + 250 } }], { on: i }); };
    s += h.ltag('Row + mix', X, 392, { on: 7, now: ['7@adds'], wait: '@adds' }) + sum(454, 'Action', 1, .05, '1.05', C.ochre, 0, 8) + sum(526, 'Thing', 0, .91, '0.91', C.teal, 0, 9) + h.ltag('Still an action', X, 598, { on: 10, now: ['10@still'], wait: '@still' }) + h.ltag('and it has its thing', X + 200, 598, { on: 10, now: ['10@thing'], wait: '@has' });
    s += h.ltag('After 32 blocks, the first row is still in it', 96, 627, { on: 12, now: ['12@not'], wait: '@not' });
    return { s: s, dy: -8 };
  };

  // step 14: the same table for card; the number doubles in each block; two pairs of scores
  S[14] = function () {
    var T = b.main(['card', 'its mix', 'after'], 'Row'), s = '', X = 720, y0 = 304, z = 11;
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['2@card'], ['3@mix'], []]) + [0, 1, 2, 3].map(function (c) { return T.head(c, { on: 0 }); }).join('') + b.row(T, 0, [1, 0, 0], { on: 0 }) + [0, 1, 2].map(function (c) { return T.ask(1, c + 1, { on: 0, off: '3@row' }) + T.ask(2, c + 1, { on: 0, off: '4@two' }); }).join('') + b.row(T, 1, [1, 0, 0], { on: 3, wait: '@row' }) + b.row(T, 2, [2, 0, 0], { on: 4, wait: '@two' });
    s += T.ring(0, 1, { on: 4, off: 5, wait: 0 }) + T.ring(1, 1, { on: 4, off: 5, wait: '@one#2' });
    s += b.sheet(X, 112, 464, 232, { on: 0, now: [] }) + b.tx(X + 24, 142, '“Thing” of card, after each block', { on: 0 }, B) + part('<path d="M' + (X + 20) + ',' + y0 + ' H' + (X + 444) + '" stroke="#7F8DA8" stroke-width="2"/>', KP({ on: 0 }));
    [['Start', 1, 0, 0], ['1', 2, 4, '@two'], ['2', 4, 4, '@four'], ['3', 8, 4, '@eight']].forEach(function (q, i) { var x = X + 60 + i * 80, H = q[1] * z; s += b.tx(x, y0 + 22, q[0], { on: 0 }, { a: 'middle', c: 'k' }) + part('<rect x="' + (x - 24) + '" y="' + (y0 - H) + '" width="48" height="' + H + '" rx="5" fill="' + C.teal + '"/>' + text(x, y0 - H - 9, q[1], { a: 'middle', s: bold }), KP({ on: q[2], wait: q[3] })); });
    s += b.tx(X + 344, y0 - 16, '. . .', { on: 5, wait: '@after' }, { a: 'middle', s: bold }) + b.tx(X + 388, y0 + 22, '10', { on: 5, wait: '@ten' }, { a: 'middle', c: 'k' }) + b.ask(X + 388, 210, { on: 5, off: '6@more', wait: '@ten' }) + part('<rect x="' + (X + 364) + '" y="' + (y0 - 100) + '" width="48" height="100" rx="5" fill="' + C.clay + '"/><path class="own" d="M' + (X + 358) + ',' + (y0 - 62) + ' l20,-9 l20,9 l22,-9" stroke="#fff" stroke-width="7" fill="none"/>' + text(X + 388, y0 - 110, '1,024', { a: 'middle', s: bold }), KP({ on: 6, wait: '@more' })) + b.tx(X + 24, y0 - 118 + 4, 'The last bar is cut', { on: 6, wait: '@thousand' }, { c: 'k' });
    s += h.ltag('It sees only itself', 96, 392, { on: 2, off: 7, now: ['2@itself'], wait: '@sees' }) + h.ltag('1 + 1 = 2', 334, 392, { on: 4, off: 7, now: ['4@two'], wait: '@two' });
    // the row goes through block after block
    [[96, '1', 1, '@block'], [324, '2', 4, '@two'], [552, '4', 4, '@four'], [780, '8', 4, '@eight']].forEach(function (q, i) { var o = { on: q[2], off: 7, wait: q[3] }; s += (i ? b.ask(q[0] + 32, 500, { on: 1, off: '4' + q[3], wait: L(1, '@block') + i * 150 }, 64, 46) : '') + b.at(q[0] + 32, 500, q[1], C.teal, o, 64, 46); if (i < 3) s += h.ar('M' + (q[0] + 68) + ',500 h12', [q[0] + 90, 500], { on: 1, off: 7, wait: '@block' }) + b.box(q[0] + 144, 500, 104, 'Block ' + (i + 1), { on: 1, off: 7, wait: L(1, '@block') + i * 150 }) + h.ar('M' + (q[0] + 200) + ',500 h12', [q[0] + 224, 500], { on: 1, off: 7, wait: '@block' }); });
    s += b.tx(872, 494, '. . .', { on: 5, off: 7, wait: '@after' }, { a: 'middle', s: bold }) + b.box(966, 500, 116, 'Block 10', { on: 5, off: 7, wait: '@ten' }) + h.ar('M1028,500 h12', [1052, 500], { on: 5, off: 7, wait: '@ten' }) + b.ask(1116, 500, { on: 5, off: '6@more', wait: '@ten' }, 120, 46) + b.at(1116, 500, '1,024', C.clay, { on: 6, off: 7, now: ['6@thousand'], wait: '@more' }, 120, 46);
    // why it is bad: both factors grow
    s += u.duo(96, 372, 420, 'Query and key', 'Both come from this row', { on: 7, now: ['7@key'], wait: '@query' }, C.navy, 0, { on: 7, wait: '@row' });
    s += n.eq(106, 526, [{ v: 10, w: 80, c: C.blue, o: { wait: '@ten' } }, '×', { v: 10, w: 80, c: C.navy, o: { wait: '@ten#3' } }, '=', { v: 100, w: 110, big: 1, o: { now: ['8@hundred'], wait: '@hundred' } }], { on: 8 }) + [[146, 'query', '@both'], [272, 'key', '@both'], [413, 'score', '@score']].map(function (q) { return b.tx(q[0], 574, q[1], { on: 8, wait: q[2] }, { a: 'middle', c: 'k' }); }).join('') + b.tx(482, 526, '× larger', { on: 8, wait: '@larger#2' }, { c: 'k' });
    // two pairs of scores
    var pair = function (y, name, a, o1, o2, bad) { var i = bad ? 10 : 9, x = 800, W = 380, zero = bad ? '@nothing' : '@twenty', first = bad ? '@all' : '@seventy'; return b.tx(620, y - 40, name, { on: i, wait: '@take' }, B) + b.at(652, y, a, C.blue, { on: i, wait: bad ? '@hundred' : '@one' }, 64) + b.at(732, y, 0, 0, { on: i, wait: '@zero' }, 64) + part('<rect x="' + x + '" y="' + (y - 22) + '" width="' + W + '" height="44" rx="10" fill="#EEF0F4"/>', KP({ on: i, wait: bad ? '@first' : '@softmax' })) + part('<rect x="' + x + '" y="' + (y - 22) + '" width="' + (bad ? W : W * .73 - 2) + '" height="44" rx="9" fill="' + (bad ? C.clay : C.blue) + '"/>' + text(x + (bad ? W : W * .73) / 2, y + 8.2, bad ? '100%' : '73%', { a: 'middle', s: bold + ';fill:#fff' }), KP({ on: i, wait: first })) + (bad ? b.tx(x + W - 36, y + 46, 'the other one: 0%', { on: i, wait: zero }, { a: 'end', s: bold }) : part('<rect x="' + (x + W * .73 + 2) + '" y="' + (y - 22) + '" width="' + (W * .27 - 2) + '" height="44" rx="9" fill="#9DB4DA"/>' + text(x + W * .865, y + 8.2, '27%', { a: 'middle', s: bold }), KP({ on: i, wait: zero }))); };
    s += pair(430, 'Small scores', 1) + pair(528, 'Large scores', 100, 0, 0, 1) + h.ltag('Each token listens to one word only', 620, 624, { on: 11, now: ['11@only'], wait: '@listens' });
    return { s: s, dy: -4 };
  };
})();
