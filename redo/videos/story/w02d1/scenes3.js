/* Steps 8 to 12: a very small text, a number for each word, a number for each letter, the two together, the pairs of neighbors. The table is k.tk.T in parts3.js */
(function () {
  var k = KIT, S = k.S, g = k.tk, h = k.work, d = k.dn, n = k.nums, C = n.C, T = g.T, T0 = g.T0, Y = g.Y, KP = h.KP, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, B = g.B, bold = g.bold;
  var wh = { whole: 1 }, WD = ['late', 'later', 'fee'];

  // step 8: who decides, and the nine words
  S[8] = function () {
    var s = '', up = { on: 0, off: 3 }, X = 750, GR = [['late', 'fee', 'later'], ['late', 'fee', 'late'], ['later', 'late', 'fee']], no = { late: 0, later: 0, fee: 0 }, at = { late: [4, '@late', 0], later: [5, '@later', 1], fee: [6, '@fee', 2] };
    s += part('<rect class="hl" x="88" y="124" width="300" height="60" rx="12"/>' + g.pc(96, 154, 'refund', { w: 116 }) + text(268, 162.4, '1 token', B), KP(Object.assign({ now: ['1@common'] }, up))) + part('<rect class="hl" x="88" y="192" width="380" height="60" rx="12"/>' + g.pc(96, 222, 'charge', { w: 116 }) + g.pc(218, 222, 'back', { w: 92 }) + text(340, 230.4, '2 tokens', B), KP(Object.assign({ now: ['1@chargeback'] }, up))) + g.ask(X, 188, 434, { on: 1, off: '2@very', now: [], wait: 0 }, 'Who decides this?');
    s += h.block(452, 330, 210, 76, 'Tokenizer', '#DCE5F4', '#8DA3C4', { on: 2, off: 3, now: ['2@tokenizer'], wait: '@tokenizer' }, 'code') + h.ar('M738,368 H686', [674, 368], { on: 2, off: 3, wait: '@gets' }, NAVY, { a: 180 });
    s += h.paper(X, 112, 434, 310, 'A very small text', '#8DA3C4', { on: 2, now: ['2@text', '3@text'], wait: L(2, '@very', 0) + 80 }) + GR.map(function (r, i) { return r.map(function (w, c) { var q = at[w], m = no[w]++, x = X + 26 + c * 134, y = 212 + i * 68; return part('<rect class="hl" x="' + x + '" y="' + (y - 26) + '" width="116" height="52" rx="10"/>' + text(x + 58, y + 8.4, w, { a: 'middle' }), KP({ on: 2, now: [q[0] + q[1] + '+' + (m * 260 + 60), 7], wait: L(2, '@text', 0) + (i * 3 + c) * 45 })); }).join(''); }).join('');
    s += T0.sheet({ on: 3, wait: 0 }, 54) + T0.head(0, { on: 3, wait: 0 }) + T0.names(function (r) { return { on: 3, wait: L(3, '@three', 0) + r * 220 }; }, [['4@late'], ['5@later'], ['6@fee']]) + T0.head(2, { on: 4, wait: 0 }) + g.TIMES.map(function (v, r) { return T0.chip(r, 2, v, { on: 4 + r, wait: ['@four', '@two', '@three'][r] }); }).join('') + T0.sum(2, 9, { on: 7, now: ['7@nine'], wait: '@nine' }, 'Words');
    s += n.eq(96, 490, [{ v: 4, c: C.ochre, o: { on: 7, wait: 0 } }, '+', { v: 2, c: C.ochre, o: { on: 7, wait: L(7, '@together', 0) + 150 } }, '+', { v: 3, c: C.ochre, o: { on: 7, wait: L(7, '@together', 0) + 330 } }, '=', { v: '9 words', w: 130, big: 1, o: { on: 7, wait: '@nine' } }]);
    s += h.ltag('A made-up example', 96, 576, { on: 8, now: ['8@made'], wait: '@example' }) + h.ltag('You can count each step in your head', 372, 576, { on: 8, now: ['8@count'], wait: '@count' });
    return { s: s };
  };

  // step 9: one number for each word
  S[9] = function () {
    var s = '', X = 750, one = { on: 1, off: '3@late' }, id = function (x, y, v, o, w) { return part(n.chip(x, y, w || 64, v, C.violet, 40), KP(o)); };
    s += T.sheet({ on: 0 }, 54) + T.names({ on: 0 }, [['3@late'], ['3@later'], ['3@fee']]) + T.head(0, { on: 0 }) + g.times({ on: 0 }) + WD.map(function (w, r) { return g.card(r, 0, w, { on: 0 }, 0, wh); }).join('');
    s += part(g.pc(X, 196, 'late', { w: 100, whole: 1 }) + text(X + 50, 248, 'text', { a: 'middle', c: 'k' }), KP(Object.assign({ wait: '@text' }, one, { wait: '@model' }))) + h.ar('M' + (X + 110) + ',196 H' + (X + 138), [X + 150, 196], Object.assign({}, one, { wait: '@piece' })) + g.ask(X + 162, 196, 70, Object.assign({}, one, { wait: '@piece' })) + part(text(X + 197, 248, 'number', { a: 'middle', c: 'k' }), KP(Object.assign({}, one, { wait: '@piece' }))) + h.ar('M' + (X + 242) + ',196 H' + (X + 270), [X + 282, 196], Object.assign({}, one, { wait: '@model' })) + h.net(X + 354, 196, .66, 'm9', Object.assign({ now: ['1@model'] }, one, { wait: '@model' }), 'Model');
    s += h.ltag('First try: one number for each word', X, 340, { on: 2, off: '3@late', now: ['2@one'], wait: '@simplest' });
    s += h.paper(X, 112, 434, 262, 'The list of words', '#8DA3C4', { on: 3, now: ['6@list', '8@list'], wait: L(3, '@late', 250) + 200 }) + WD.map(function (w, i) { var y = 206 + i * 48, a = ['@late', '@later', '@fee'][i], b = ['@one', '@two', '@three'][i]; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 23) + '" width="414" height="46" rx="9"/>' + text(X + 26, y + 8.4, w), KP({ on: 3, now: ['3' + a], wait: L(3, a, 0) + (i ? 0 : 260) })) + id(X + 334, y, i + 1, { on: 3, wait: L(3, b, 0) + (i ? 0 : 200) }); }).join('') + part(text(X + 26, 354, '…', B), KP({ on: 8, wait: '@list' }));
    s += T.head(1, { on: 4, wait: 0 }) + T.head(3, { on: 4, wait: 0 }) + [0, 1, 2].map(function (r) { var w = L(4, '@nine', 0) + r * 160; return g.signs(r, { on: 4, wait: w }) + T.chip(r, 1, 1, { on: 4, wait: w }) + T.chip(r, 3, g.TIMES[r], { on: 4, wait: L(4, '@make', 0) + r * 130 }); }).join('') + T.sum(3, 9, { on: 4, now: ['4@nine#2'], wait: '@nine#2' }, 'Tokens together');
    // the new word
    s += h.txt(96, 494, 'A new word', { on: 5, wait: '@new' }, B) + part('<rect class="hl" x="244" y="457" width="136" height="58" rx="13"/>' + g.pc(252, 486, 'latest', { w: 120, whole: 1 }), KP({ on: 5, now: ['5@latest'], wait: '@latest' })) + h.ar('M386,486 H424', [436, 486], { on: 5, wait: '@which' }) + g.ask(448, 486, 200, { on: 5, off: '6@no', now: ['5@number'], wait: '@which' });
    s += part('<rect x="448" y="464" width="200" height="44" rx="10" fill="#F6DDD4" stroke="#C0583F" stroke-width="2"/>' + text(548, 494.4, 'no number', { a: 'middle', s: bold + ';fill:#8E4636' }), KP({ on: 6, wait: L(6, '@no', 0) + 60 })) + h.ltag('Not in the list', X, 424, { on: 6, now: ['6@not'], wait: '@not' }) + h.ltag('The model cannot read it', X, 486, { on: 6, now: ['6@cannot'], wait: '@cannot' });
    [['A name', 'Aparajita', '@names', 136], ['A product', 'FeeFox', '@products', 136], ['A mistake', 'laetr', '@mistake', 100]].forEach(function (q, i) { var x = 96 + i * 300; s += part(text(x, 594, q[0]) + g.pc(x + 124, 586, q[1], { w: q[3], whole: 1 }), KP({ on: 7, wait: q[2] })); });
    s += h.ltag('Never complete', 970, 424, { on: 8, now: ['8@never'], wait: '@never' });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('m9', mv, [L(1, '@model', 0)]); } } };
  };

  var LT = [['a', 1], ['b', 2], ['c', 3], ['…', 0], ['z', 26]], NO = { l: 12, a: 1, t: 20, e: 5, s: 19 };
  // step 10: one number for each letter
  S[10] = function () {
    var s = '', X = 750, Lr = { on: 1, wait: '@letter' }, W6 = 'latest'.split(''), word = ['@sixteen', '@ten', '@nine'], four = [['@four', '@four#2'], ['@five', '@two'], ['@three', '@three#2']];
    s += T.sheet({ on: 0 }, 54) + T.names({ on: 0 }, [['5@late'], ['6@later'], ['7@fee']]) + T.head(0, { on: 0 }) + g.times({ on: 0 }) + WD.map(function (w, r) { return g.card(r, 0, w, { on: 0, off: '1@letter' }, 0, wh) + g.cards(r, w.split(''), { on: 1, wait: L(1, '@letter', 0) + 60 + r * 60 }); }).join('');
    s += h.ltag('Second try: one number for each letter', X, 134, { on: 1, off: 2, now: ['1@one'], wait: '@opposite' });
    s += h.paper(X, 112, 434, 258, 'The list of letters', '#8DA3C4', { on: 2, now: ['3@list'], wait: 0 }) + LT.map(function (q, i) { var x = X + 24 + i * 81, w = 60; return part(g.pc(x, 216, q[0], { w: w }) + (q[1] ? n.chip(x, 272, w, q[1], C.violet, 40) : text(x + w / 2, 280, '…', { a: 'middle', s: bold })), KP({ on: 2, wait: 60 + i * 60 })); }).join('') + part(text(X + 24, 340, '26 letters, 26 numbers'), KP({ on: 3, wait: '@letters' }));
    // latest
    s += h.txt(96, 494, 'A new word', { on: 2, wait: 0 }, B) + W6.map(function (q, i) { return part(g.pc(252 + i * 52, 486, q), KP({ on: 2, wait: L(2, '@latest', 0) + i * 45 })) + part(n.chip(252 + i * 52, 538, 46, NO[q], C.violet, 40), KP({ on: 2, wait: L(2, '@each', 0) + i * 110 })); }).join('') + h.ltag('Each new word can be written', 96, 604, { on: 3, now: ['3@write'], wait: '@write' });
    s += T.head(1, { on: 4, wait: '@count' }, 'Letters') + T.head(3, { on: 4, wait: '@tokens' });
    [0, 1, 2].forEach(function (r) { var o = 5 + r; s += T.ask(r, 3, { on: 4, off: o + word[r], wait: L(4, '@tokens', 0) + r * 80 }) + T.chip(r, 1, [4, 5, 3][r], { on: o, wait: four[r][0] }) + T.ring(r, 1, { on: o, off: o + word[r], wait: four[r][0] }) + T.ring(r, 2, { on: o, off: o + word[r], wait: four[r][1] }) + g.signs(r, { on: o, wait: four[r][1] }, { on: o, wait: '@makes' }) + T.chip(r, 3, [16, 10, 9][r], { on: o, wait: L(o, word[r], 0) + 40 }); });
    s += part(text(T.X(3) - 22, 400.2, 'Tokens together', { a: 'end', s: bold }) + text(T.mid(3), 400.2, '?', { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: 4, off: '8@thirty', wait: '@tokens' })) + T.sum(3, 35, { on: 8, now: ['8@thirty'], wait: L(8, '@thirty', 0) + 60 }, 'Tokens together') + [0, 1, 2].map(function (r) { return T.ring(r, 3, { on: 8, off: '8@tokens', wait: L(8, '@together', 0) + r * 130 }); }).join('');
    s += h.txt(X, 420, 'Tokens for our small text', { on: 8, wait: '@tokens' }, B) + g.bars(X, 462, [['Letters', 35, { on: 8, wait: '@tokens' }], ['Full words', 9, { on: 8, now: ['8@nine'], wait: '@full' }]]);
    s += h.ltag('You pay for each', X, 566, { on: 9, now: ['9@pay'], wait: '@pay' }) + h.ltag('More work', 1000, 566, { on: 9, now: ['9@work'], wait: '@more' }) + h.ltag('Too much', X, 622, { on: 9, now: ['9@much'], wait: '@too' });
    return { s: s };
  };

  // step 11: the two tries side by side, and both together
  S[11] = function () {
    var s = '', V = n.table({ x: 96, y: 112, w: 1088, rh: 84, head: 56, cols: [{ t: '', x: 24 }, { t: 'Tokens', x: 376, w: 80, c: C.blue }, { t: 'A new word', x: 500, w: 170 }, { t: 'The pieces of a new word', x: 720, w: 330 }], rows: ['Full words', 'Letters', 'Long pieces, and letters'] }), y = V.Y, x3 = 96 + 740, yy = 556;
    s += V.sheet({ on: 0 }) + V.names(function (r) { return r === 2 ? { on: 3, wait: '@both' } : { on: 0 }; }, [['1@full'], ['2@letters'], [3]]) + V.head(1, { on: 0 }) + V.head(2, { on: 0 }) + V.head(3, { on: 0 });
    s += V.chip(0, 1, 9, { on: 0 }) + V.chip(1, 1, 35, { on: 0 }) + V.put(2, 1, 'few', { on: 3, wait: '@both' }, 1);
    s += V.put(0, 2, 'no number', { on: 1, now: [], wait: '@no' }, 1) + V.put(1, 2, 'each word', { on: 2, wait: '@each' }, 1) + V.put(2, 2, 'each word', { on: 3, wait: '@rest' }, 1);
    s += part(g.pc(x3, y(0), 'latest', { w: 306, whole: 1 }), KP({ on: 0 })) + part(g.run(x3, y(1), 'latest'.split('')), KP({ on: 0 })) + part(g.pc(x3, y(2), 'common part', { w: 202 }), KP({ on: 3, now: [], wait: '@long' })) + part(g.pc(x3 + 208, y(2), '·') + g.pc(x3 + 260, y(2), '·'), KP({ on: 3, wait: '@letters' }));
    s += h.ltag('Which parts are common?', 96, 472, { on: 4, now: ['4@which'], wait: '@which' }) + h.ltag('The program must count', 440, 472, { on: 4, now: ['4@count'], wait: '@count' });
    var o5 = { on: 5, off: 6 };
    s += h.block(900, yy - 38, 230, 76, 'List of pieces', '#EFEAF6', '#A394B8', Object.assign({ now: ['5@list'] }, o5, { wait: 0 })) + h.ltag('Not written by hand', 912, 626, Object.assign({ now: ['5@hand'] }, o5, { wait: '@hand' })) + h.block(520, yy - 38, 230, 76, 'Tokenizer', '#DCE5F4', '#8DA3C4', Object.assign({ now: ['5@tokenizer'] }, o5, { wait: '@tokenizer' }), 'code') + h.ar('M762,' + yy + ' H876', [888, yy], Object.assign({}, o5, { wait: '@learns' })) + part([0, 1, 2, 3].map(function (i) { return k.page(130 + i * 52, yy - 12 + i * 7, 1.4); }).join(''), KP(Object.assign({}, o5, { wait: '@very' }))) + h.ltag('A very large text', 112, 622, Object.assign({ now: ['5@text'] }, o5, { wait: '@very' })) + h.ar('M330,' + yy + ' H496', [508, yy], Object.assign({}, o5, { wait: '@very' }));
    s += h.ltag('1. Start with single letters', 96, 542, { on: 6, now: ['6@single'], wait: '@start' }) + part(g.run(500, 542, 'later'.split('')), KP({ on: 6, wait: '@letters' })) + h.ltag('2. Which two neighbors come together most often?', 96, 612, { on: 6, now: ['6@neighbors'], wait: '@look' }) + part('<g id="fr11"><rect class="own" x="494" y="514" width="110" height="56" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/></g>', KP({ on: 6, wait: '@two' }));
    return { s: s, go: { 6: function (mv) { var a = L(6, '@two', 0) + 500, K = [[0, [0, 0], 1]], e = 'cubic-bezier(.4,0,.3,1)', i; if (mv) for (i = 0; i < 3; i++) K.push([a + i * 620, [i * 52, 0], 1, e], [a + i * 620 + 260, [(i + 1) * 52, 0], 1]); k.fly('fr11', mv, mv ? K : [[0, [156, 0], 1]]); } } };
  };

  var PR = [['l', 'a'], ['a', 't'], ['t', 'e'], ['e', 'r'], ['f', 'e'], ['e', 'e']];
  // step 12: count the pairs. A frame goes over the pairs
  S[12] = function () {
    var s = '', at = [[2, '@a'], [2, '@t'], [2, '@e'], [6, '@e'], [7, '@f'], [7, '@letters']], on2 = [L(2, '@l', 0), L(2, '@a#2', 0), L(2, '@t#2', 0)], w4 = L(4, '@same', 0), e = 'cubic-bezier(.4,0,.3,1)', X = g.PX;
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['1@late', '3@late'], ['4@later', '6@later'], ['7@fee']]) + T.head(0, { on: 0 }) + g.times({ on: 0 }) + WD.map(function (w, r) { return g.cards(r, w.split(''), { on: 0 }); }).join('');
    s += T.ring(0, 2, { on: 3, off: 4, wait: '@comes' }) + T.ring(1, 2, { on: 4, off: '5@is', wait: '@two' }) + T.ring(1, 2, { on: 6, off: 7, wait: '@two' }) + T.ring(2, 2, { on: 8, off: 9, wait: '@comes' });
    s += part('<g id="fr12"><rect class="own" x="' + (g.X0 - 6) + '" y="' + (Y(0) - 28) + '" width="110" height="56" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/></g>', KP({ on: 2, off: 8, wait: L(2, '@l', 0) }));
    s += g.pairs('Pairs', 6, { on: 1, now: [9], wait: '@count' }) + part(text(X + 238, 154, 'Times', { a: 'middle', s: bold }), KP({ on: 3, wait: '@four' }));
    PR.forEach(function (q, i) { s += g.prow(i, q[0], q[1], { on: at[i][0], now: i < 3 ? ['5@these'] : i === 3 ? ['6@pair#2'] : ['8@each'], wait: i < 3 ? on2[i] + 150 : L(at[i][0], at[i][1], 0) }); });
    [0, 1, 2].forEach(function (i) { s += g.val(i, 4, { on: 3, off: '5@six', wait: L(3, '@each', 0) + i * 220 }) + g.pt(288, i, '+ 2', { on: 5, off: '5@six', wait: L(5, '@two', 0) + i * 150 }, B) + g.val(i, 6, { on: 5, wait: L(5, '@six', 0) + 40 + i * 90 }) + g.pt(288, i, '4 + 2', { on: 5, wait: L(5, '@six', 0) + 40 + i * 90 }, { c: 'k' }); });
    s += g.val(3, 2, { on: 6, wait: '@two' }) + g.val(4, 3, { on: 8, wait: '@three' }) + g.val(5, 3, { on: 8, wait: L(8, '@three', 0) + 180 });
    s += h.ltag('Count only inside a word', 96, 420, { on: 1, now: ['1@inside'], wait: '@only' });
    s += part(text(128, 548, 'in late', { a: 'middle', c: 'k' }), KP({ on: 3, wait: '@four' })) + part(text(238, 548, 'in later', { a: 'middle', c: 'k' }), KP({ on: 5, wait: '@four' })) + n.eq(96, 500, [{ v: 4, c: C.ochre, o: { on: 3, now: ['5@four'], wait: '@four' } }, '+', { v: 2, c: C.ochre, o: { on: 5, now: ['5@plus'], wait: '@plus' } }, '=', { v: 6, big: 1, o: { on: 5, now: ['5@six'], wait: '@six' } }]) + h.txt(410, 509, 'for each of the three pairs', { on: 5, wait: '@six' });
    s += h.ltag('One number for each pair', X, 526, { on: 9, now: ['9@number'], wait: '@one' });
    return { s: s, go: {
      2: function (mv) { k.fly('fr12', mv, mv ? [[0, [0, 0], 1], [on2[1] - 80, [0, 0], 1, e], [on2[1] + 180, [52, 0], 1], [Math.max(on2[1] + 200, on2[2] - 80), [52, 0], 1, e], [Math.max(on2[1] + 460, on2[2] + 180), [104, 0], 1]] : [[0, [104, 0], 1]]); },
      3: function () { k.fly('fr12', false, [[0, [104, 0], 0]]); },
      4: function (mv) { k.fly('fr12', mv, mv ? [[0, [0, 62], 0], [w4, [0, 62], 0], [w4 + 120, [0, 62], 1], [w4 + 480, [0, 62], 1, e], [w4 + 740, [52, 62], 1], [w4 + 1080, [52, 62], 1, e], [w4 + 1340, [104, 62], 1]] : [[0, [104, 62], 1]]); },
      5: function () { k.fly('fr12', false, [[0, [104, 62], 0]]); },
      6: function (mv) { var a = L(6, '@e', 0); k.fly('fr12', mv, mv ? [[0, [156, 62], 0], [a - 60, [156, 62], 0], [a + 80, [156, 62], 1]] : [[0, [156, 62], 1]]); },
      7: function (mv) { var a = L(7, '@f', 0), b = L(7, '@letters', 0); k.fly('fr12', mv, mv ? [[0, [156, 62], 0], [10, [0, 124], 0], [Math.max(20, a - 60), [0, 124], 0], [a + 100, [0, 124], 1], [b - 100, [0, 124], 1, e], [b + 160, [52, 124], 1]] : [[0, [52, 124], 1]]); }
    } };
  };
})();
