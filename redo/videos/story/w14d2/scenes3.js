/* The price of the design by hand. Steps 7 to 11: the calls, the text of one call, the price of one call, the cache, the router. Steps 17 and 18: the cheap check, and why two checks are faster.
   Colours: violet = the start of the prompt, teal = the other text that goes in, blue = the answer, green = the cheap model and the cheap check, navy = the large model and the judge. All numbers: labs/w14/capacity.py and guard_cost.py */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, w = k.work, n = k.nums, d = k.dw, C = n.C, L = d.L, B = d.B, part = k.part, text = k.text, mix = t.mix, GREEN = k.GREEN, BAD = k.BAD, nb = function (s) { return s.replace(/ /g, '\u00a0'); }, KC = { a: 'middle', c: 'k' }, MB = { a: 'middle', s: B.s }, SMALL = '#4F9A72';
  var A = [540, 650, 756, 856, 980];      // the places of a line of calculation: field, sign, field, =, result
  // a line: name | a (sign) b = result, with its small names below. q: [a, colour, name], [b, colour, name], [result, name]; tm: the times of a, b and the result
  function line(y, name, a, sg, b, r, tm, ask) {
    return d.tx(120, y, name, tm[3] || { on: 0 }, B) + d.at(A[0], y, a[0], a[1], tm[0], 150, 44) + d.sg(A[1], y, sg, mix(tm[1], { now: [] })) + d.at(A[2], y, b[0], b[1], tm[1], 130, 44) + d.sg(A[3], y, '=', mix(tm[2], { now: [] })) + (ask ? d.ask(A[4], y, ask, 170, 44) : '') + d.res(A[4], y, r[0], tm[2], 170)
      + (a[2] ? d.tx(A[0], y + 41, a[2], mix(tm[0], { now: [] }), KC) + d.tx(A[2], y + 41, b[2], mix(tm[1], { now: [] }), KC) + d.tx(A[4], y + 41, r[1], mix(tm[2], { now: [] }), KC) : '');
  }

  // step 7: how many calls
  S[7] = function () {
    var s = '', X = 96; k.dir = 'support-bot';
    s += d.sheet(X, 104, 1088, 288, { on: 0 }) + d.rule(120, 200, 1040, { on: 0 }) + d.rule(120, 296, 1040, { on: 0 });
    s += line(138, 'Calls each day', ['1 million', C.teal, 'chats'], '×', [4, C.ochre, 'turns in a chat'], ['4 million', 'calls'], [{ on: 2, wait: '@million' }, { on: 2, wait: '@four' }, { on: 2, now: ['2@calls'], wait: '@four#2' }], { on: 0, off: '2@four#2', now: [] });
    s += line(234, 'Calls each second', ['4 million', 0, 'calls'], '÷', ['86,400', C.ochre, 'seconds in a day'], ['about 46', 'calls each second'], [{ on: 3, wait: 0 }, { on: 3, wait: '@eighty' }, { on: 3, now: ['3@forty'], wait: '@forty' }], { on: 0, off: '3@forty', now: [] });
    s += line(330, 'At the busiest time', [46, 0, 'calls each second'], '×', [3, C.ochre, 'times as many'], ['about 140', 'calls each second'], [{ on: 4, wait: '@busiest' }, { on: 4, wait: '@three' }, { on: 4, now: ['4@hundred'], wait: '@hundred' }], { on: 0, off: '4@hundred', now: [] });
    s += w.who('Zoe', 146, 466, .8, { on: 1, now: ['1@zoe'], wait: 0 }) + t.duo(214, 414, 970, 'Each number is an assumption', 'Say it, so that others can correct it', { on: 1, now: ['1@assumption'], wait: '@says' }, '#8DA3C4', 0, { on: 1, wait: '@assumption' });
    s += w.term(X, 534, 1088, 110, 'Terminal of Zoe', { on: 4, now: [], wait: 0 }) + w.typ('n7t', X + 12, 592, 1064, '$ uv run python capacity.py', { on: 4, now: [], wait: 0 }, 260, 44) + w.cmd(X + 12, 624, 1064, nb('Traffic: 4,000,000 model calls a day = 46.3/s average, 138.9/s at peak'), { on: 4, now: ['4@hundred'], wait: '@hundred' });
    return k.typed({ s: s, dy: 0 }, 4);
  };

  // step 8: the text of one call, and of one minute
  S[8] = function () {
    var s = '', X0 = 236, u = .124, P = [['The rules', 2000, C.violet, 2, '@two', '@rules'], ['Texts of the search', 3000, C.teal, 3, '@three', '@search'], ['Chat so far', 1000, C.ochre, 3, '@one', '@chat']], x = X0, xb = 336, m = 49;
    s += d.sheet(96, 108, 1088, 132, { on: 0 }) + d.tx(120, 152, 'One call', { on: 0, now: ['1@call'] }, B) + part('<rect class="own" x="' + X0 + '" y="124" width="' + 6000 * u + '" height="56" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>', w.KP({ on: 0, off: '3@one' }));
    P.forEach(function (p) { var W = p[1] * u; s += d.bar(x + 1.5, 152, W - 3, 56, p[2], n.f(p[1]).replace('000', ',000'), { on: p[3], now: [p[3] + p[4]], wait: p[4] }) + d.tx(x + W / 2, 208, p[0], { on: p[3], wait: p[5] }, { a: 'middle' }); x += W; });
    s += d.sg(1006, 152, '=', { on: 4, wait: '@six' }) + d.ask(1096, 152, { on: 0, off: '4@six' }, 140, 44) + d.res(1096, 152, '6,000', { on: 4, now: ['4@six', '6@six'], wait: '@six' }, 140) + d.tx(1096, 208, 'tokens', { on: 1, now: [], wait: '@tokens' }, { a: 'middle' });
    // what the three parts are, before the minute comes
    s += [['The rules for the bot', 'The same in each call', 2, '@rules', '@same', C.violet], ['The texts of the search', 'They fit the question', 3, '@search', '@search', C.teal], ['The chat so far', 'Earlier questions, answers', 3, '@chat', '@chat', C.ochre]].map(function (q, i) { return t.duo(96 + i * 369, 300, 350, q[0], q[1], { on: q[2], off: 5, now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], off: 5, wait: q[4] }); }).join('');
    s += d.tx(96, 474, 'Tokens: small pieces of text', { on: 1, off: 5, now: ['1@tokens'], wait: '@tokens' }, B) + ['When', 'does', 'my', 'automatic', 'payment', 'run', '?'].map(function (q, i, a) { var p = 96, j; for (j = 0; j < i; j++) p += k.tw2(a[j], 24, 650) + 44; var W = k.tw2(q, 24, 650) + 32; return d.at(p + W / 2, 532, q, 0, { on: 1, off: 5, now: [], wait: L(1, '@tokens') + i * 90 }, W, 46); }).join('');
    s += d.sheet(96, 262, 1088, 138, { on: 5, wait: 0 }) + d.rule(120, 331, 1040, { on: 5, wait: 0 });
    s += line(297, 'Calls each minute', [46, 0], '×', [60, C.ochre], ['about 2,800'], [{ on: 5, wait: '@forty' }, { on: 5, wait: '@second' }, { on: 5, now: ['5@two'], wait: '@two' }, { on: 5, wait: 0 }], { on: 5, off: '5@two', wait: 0 });
    s += line(366, 'Tokens each minute', ['2,800', 0], '×', ['6,000', 0], ['16.8 million'], [{ on: 6, wait: 0 }, { on: 6, wait: '@six' }, { on: 6, now: ['6@seventeen'], wait: '@seventeen' }, { on: 5, wait: 0 }], { on: 5, off: '6@seventeen', wait: 0 });
    s += d.tx(96, 452, 'Zoe needs', { on: 6, wait: '@seventeen' }, B) + d.bar(xb, 452, 17 * m, 46, C.teal, 'Almost 17 million tokens each minute', { on: 6, off: '8@already', now: [], wait: '@seventeen' }) + d.bar(xb, 452, 2 * m, 46, C.teal, '', { on: 8, now: [], wait: '@already' }) + d.bar(xb + 2 * m + 3, 452, 15 * m - 3, 46, C.clay, '17 million: 8 times the limit', { on: 8, now: ['8@eight'], wait: '@already' });
    s += d.tx(96, 520, 'The first limit', { on: 7, wait: '@limit' }, B) + d.bar(xb, 520, 2 * m, 46, C.navy, '', { on: 7, now: ['7@two'], wait: '@two' }) + d.tx(xb + 2 * m + 18, 520, '2 million', { on: 7, wait: '@two' }, B) + part('<path d="M' + (xb + 2 * m + 1.5) + ',418 V554" stroke="' + C.navy + '" stroke-width="3" stroke-dasharray="7 6"/>', w.KP({ on: 7, wait: '@two' }));
    s += w.ltag('Ask for a higher limit before the first customer', 96, 594, { on: 9, now: ['9@ask'], wait: '@ask' }) + w.note(1184, 602, 'capacity.py, with 46.3 calls: 16.67M, 8.3x the limit', { on: 8, wait: '@eight' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 9: the price of one call, and of one day
  S[9] = function () {
    var s = '', X = 96, T = n.table({ x: X, y: 108, w: 700, rows: ['Text in', 'Text out'], rh: 58, cols: [{ t: 'One call', x: 24 }, { t: 'Tokens', x: 180, w: 110 }, { t: 'One token', x: 340, w: 150 }, { t: 'Price', x: 542, w: 134 }] }), M = T.mid, y0 = T.Y(0), y1 = T.Y(1), RX = 826, cx = 1005, seg = 76, base = 630;
    s += T.sheet({ on: 0 }, 58) + T.names({ on: 0 }) + T.heads({ on: 0 });
    s += d.at(M(1), y0, '6,000', C.teal, { on: 2, now: ['4@six'], wait: '@take' }, 110) + d.ask(M(1), y1, { on: 2, off: '5@three', wait: '@take' }, 110) + d.at(M(1), y1, 300, C.blue, { on: 5, wait: '@three' }, 110);
    [[y0, 4, '@two', '2 millionths', '@one', '1.2 cents', C.teal], [y1, 5, '@ten', '10 millionths', '@zero', '0.3 cents', C.blue]].forEach(function (q) { s += d.sg(M(1) + 78, q[0], '×', { on: q[1], wait: q[2] }) + d.tx(M(2), q[0], q[3], { on: q[1], wait: q[2] }, MB) + d.ask(M(3), q[0], { on: 2, off: q[1] + (q[1] === 4 ? '@one#2' : '@zero'), wait: '@take' }, 134) + d.sg(M(2) + 102, q[0], '=', { on: q[1], wait: q[1] === 4 ? '@one#2' : '@zero' }) + d.at(M(3), q[0], q[5], q[6], { on: q[1], now: [q[1] + (q[1] === 4 ? '@one#2' : '@zero'), 6], wait: q[1] === 4 ? '@one#2' : '@zero' }, 134); });
    s += T.sum(3, '1.5 cents', { on: 6, now: ['6@one#2'], wait: '@one#2' }, 'Together');
    // the prices of the example, and then the stack of one day
    s += t.duo(RX, 108, 358, 'The simple design', '$60,000 a day', { on: 0, now: ['1@simple', '1@sixty'] }, BAD, 0, { on: 1, wait: '@sixty' }) + w.ltag('Where does it come from?', RX, 250, { on: 2, off: 3, now: ['2@where'], wait: 0 });
    s += w.paper(RX, 232, 358, 188, 'Price of 1 million tokens', k.NAVY, { on: 3, off: 7, wait: 0 }) + [['Text in', '$2', '@two', C.teal, '4@two'], ['Text out', '$10', '@ten', C.blue, '5@ten']].map(function (q, i) { var y = 326 + i * 58; return d.tx(RX + 24, y, q[0], { on: 3, off: 7, wait: i ? '@out' : '@one' }) + d.at(RX + 278, y, q[1], q[3], { on: 3, off: 7, now: ['3' + q[2], q[4]], wait: q[2] }, 100); }).join('');
    // one call goes through the model; and the price of one token
    s += d.at(X + 135, 420, '6,000 tokens', C.teal, { on: 2, off: 7, now: ['2@call'], wait: '@take' }, 270, 56) + w.ar('M' + (X + 286) + ',420 H' + (X + 336), [X + 348, 420], { on: 2, off: 7, wait: '@take' }) + k.llm(X + 398, 420, .72, 'n9m', { on: 2, off: 7, now: ['5@model'], wait: '@take' }, 0) + w.ar('M' + (X + 448) + ',420 H' + (X + 498), [X + 510, 420], { on: 2, off: 7, wait: L(2, '@take') + 250 }) + d.at(X + 606, 420, 'The answer', C.blue, { on: 2, off: 7, now: ['5@writes'], wait: L(2, '@take') + 300 }, 176, 56);
    s += [['One token in', '$2', C.teal, '2 millionths', 4, '@one', '@two', '@millionths', 508], ['One token out', '$10', C.blue, '10 millionths', 5, '@ten', '@ten', '@ten', 580]].map(function (q) { var o = function (z, nw) { return { on: q[4], off: 7, now: nw ? [q[4] + z] : [], wait: z }; }; return d.tx(X, q[8], q[0], o(q[5]), B) + d.at(X + 250, q[8], q[1], q[2], o(q[5]), 90, 44) + d.sg(X + 322, q[8], '÷', o(q[5])) + d.at(X + 420, q[8], '1 million', 0, o(q[5]), 140, 44) + d.sg(X + 516, q[8], '=', o(q[7])) + d.res(X + 620, q[8], q[3], o(q[7], 1), 180); }).join('');
    // from millionths of a dollar to cents, beside the line of the token
    s += [['12,000 millionths of a dollar', 'This is $0.012, or 1.2 cents', 4, '@six', '@one#2', C.teal, 448], ['3,000 millionths of a dollar', 'This is $0.003, or 0.3 cents', 5, '@each', '@zero', C.blue, 546]].map(function (q) { return d.duo(RX, q[6], 358, q[0], q[1], { on: q[2], off: 7, now: [q[2] + q[4]], wait: q[3] }, q[5], { on: q[2], off: 7, wait: q[4] }); }).join('');
    // the day
    s += d.eq(X, 400, [{ v: '1 million calls', c: C.ochre, w: 210, o: { wait: '@one' } }, '×', { v: '1.5 cents', c: 0, w: 140, o: { wait: '@calls' } }, '=', { v: '$15,000', r: 1, w: 150, o: { now: ['7@fifteen'], wait: '@fifteen' } }], { on: 7 });
    s += d.eq(X, 474, [{ v: '4 million calls', c: C.ochre, w: 210, o: { wait: '@four' } }, '×', { v: '1.5 cents', c: 0, w: 140, o: { wait: '@four' } }, '=', { q: 1, w: 150, o: { off: '8@sixty', wait: L(7, '@four') + 300 } }], { on: 7 }) + d.res(X + 210 + 42 + 140 + 42 + 75, 474, '$60,000', { on: 8, now: ['8@sixty'], wait: '@sixty' }, 150);
    [0, 1, 2, 3].forEach(function (i) { s += part('<rect class="hl" x="' + (cx - 95) + '" y="' + (base - (i + 1) * seg - 4) + '" width="190" height="' + (seg + 4) + '" rx="11"/><rect x="' + (cx - 90) + '" y="' + (base - (i + 1) * seg) + '" width="180" height="' + (seg - 5) + '" rx="8" fill="' + C.ochre + '"/>' + text(cx, base - (i + .5) * seg + 6, '$15,000', { a: 'middle', s: B.s + ';fill:#fff' }), w.KP(i ? { on: 8, now: [], wait: L(8, '@sixty') - 300 + i * 160 } : { on: 7, now: ['7@fifteen'], wait: '@fifteen' })); });
    s += d.tx(cx, base - 4 * seg - 24, '$60,000 a day', { on: 8, now: ['8@day'], wait: L(8, '@sixty') + 400 }, MB) + d.tx(cx - 108, base - .5 * seg, '1 million', { on: 7, wait: '@fifteen' }, { a: 'end', c: 'k' });
    s += d.tx(X, 582, 'The price', { on: 9, wait: 0 }, B) + d.bar(X + 130, 582, 412, 50, C.teal, 'Text in: 4 of 5 parts', { on: 9, now: ['9@four'], wait: '@text' }) + d.bar(X + 545, 582, 100, 50, C.blue, 'Out', { on: 9, now: [], wait: L(9, '@text') + 200 });
    return { s: s, dy: 6 };
  };

  // the price of one day as columns on one scale, at the same place in steps 10 and 11
  function days(q) { var X = [900, 1012, 1124], N = ['Simple', 'Cache', 'Router'], V = [['$60,000', 60, C.clay], ['$44,800', 44.8, C.ochre], ['$15,540', 15.54, C.green]], base = 540; return d.sheet(826, 108, 358, 484, { on: 0 }) + d.tx(1005, 142, 'The price of one day', { on: 0 }, MB) + part('<path d="M846,' + (base + 1) + ' H1164" stroke="#4A5876" stroke-width="2.4"/>', w.KP({ on: 0 })) + V.map(function (c, i) { return q[i] === undefined ? '' : (q[i].ask ? d.ask(X[i], base - 30, { on: 0, off: q[i].ask, now: [] }, 88, 48) : '') + d.col(X[i], base, 88, c[1] * 5.6, c[2], c[0], q[i].o) + d.tx(X[i], base + 24, N[i], q[i].o.on ? { on: 0 } : q[i].o, { a: 'middle' }); }).join(''); }

  // step 10: the cache
  S[10] = function () {
    var s = '', X = 96, R = ['Start of the prompt', 'Texts and chat', 'The answer'], T = n.table({ x: X, y: 108, w: 700, rows: R, rh: 52, cols: [{ t: 'One call', x: 24 }, { t: 'Tokens', x: 270, w: 100 }, { t: 'Before', x: 408, w: 110 }, { t: 'With cache', x: 556, w: 120 }] }), M = T.mid, CO = [C.violet, C.teal, C.blue], b0 = 226, u = 370;
    s += T.sheet({ on: 0 }, 56) + T.names({ on: 0 }, [['1@start'], ['3@other'], ['3@answer']]) + T.heads({ on: 0 }) + ['2,000', '4,000', '300'].map(function (q, r) { return T.put(r, 1, q, { on: 0 }); }).join('') + [0.4, 0.8, 0.3].map(function (q, r) { return d.at(M(2), T.Y(r), q, CO[r], { on: 0 }, 110); }).join('') + T.sum(2, '1.5', { on: 0, now: ['4@five'] }, 'Cents');
    s += [[0.02, 2, '@almost'], [0.8, 3, '@zero'], [0.3, 3, '@still']].map(function (q, r) { return d.ask(M(3), T.Y(r), { on: 0, off: q[1] + q[2], now: [] }, 120) + d.at(M(3), T.Y(r), q[0], CO[r], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, 120); }).join('') + T.sum(3, '1.12', { on: 4, now: ['4@one#2'], wait: '@one#2' }, 0);
    s += k.duoI('cache', X, 408, 326, 'A cache', 'It keeps the start', { on: 1, now: ['1@cache'], wait: '@keep' }, 0, { on: 1, wait: '@cache' });
    s += d.tx(456, 424, '6,000 tokens in: 1.2 cents', { on: 1, off: 2, now: [], wait: '@start' }) + d.tx(456, 468, '2,000 are a third: 0.4', { on: 1, off: 2, now: ['1@same'], wait: '@same' }, B);
    s += d.tx(456, 424, '20 times less', { on: 2, now: [], wait: '@twenty' }, B) + d.eq(456, 474, [{ v: 0.4, c: C.violet, w: 72, o: { wait: '@twenty' } }, '÷', { v: 20, c: 0, w: 60, o: { wait: '@twenty' } }, '=', { v: 0.02, r: 1, w: 86, o: { now: ['2@almost'], wait: '@almost' } }], { on: 2 });
    var bars = function (y, name, V, tm) { var x = b0; return d.tx(X, y, name, tm[0], B) + V.map(function (q, i) { var W = q * u, g = d.bar(x + 1, y, Math.max(W - 3, 6), 46, CO[i], W > 60 ? q : '', tm[i]); x += W; return g; }).join(''); };
    s += bars(540, 'Before', [.4, .8, .3], [{ on: 0 }, { on: 0 }, { on: 0 }]) + bars(602, 'With cache', [.02, .8, .3], [{ on: 2, now: ['2@almost'], wait: '@almost' }, { on: 3, wait: '@zero' }, { on: 3, wait: '@still' }]) + d.tx(b0 + 1.12 * u + 14, 602, '1.12 cents', { on: 4, now: [], wait: '@one#2' }, B);
    s += days([{ o: { on: 0, now: [] } }, { ask: '5@forty', o: { on: 5, now: ['5@forty'], wait: '@forty' } }]);
    return { s: s, dy: 6 };
  };

  // step 11: the router
  S[11] = function () {
    var s = '', X = 96, E = 300, i, tl = function (i, c, o) { return part('<rect x="' + (224 + i * 57) + '" y="116" width="48" height="48" rx="11" fill="' + c + '"/>' + text(248 + i * 57, 148, i + 1, { a: 'middle', s: B.s + ';fill:#fff' }), w.KP(o)); };
    s += part(k.known('router', 128, 140, 58) + text(X, 200, 'Router', B), w.KP({ on: 1, now: [], wait: '@router' }));
    for (i = 0; i < 10; i++) s += i < 7 ? tl(i, C.navy, { on: 0, off: '1@seven' }) + tl(i, SMALL, { on: 1, now: [], wait: '@seven' }) : tl(i, C.navy, { on: 0 });
    s += d.tx(248 + 3 * 57, 192, 'Cheap model', { on: 1, now: ['1@cheaper', '2@cheap'], wait: '@cheaper' }, MB) + d.tx(248 + 8 * 57, 192, 'Large model', { on: 1, now: ['5@large'], wait: '@cheaper' }, MB) + d.tx(248 + 4.5 * 57, 192, 'Ten questions, one model', { on: 0, off: '1@cheaper', now: [] }, MB);
    var y = [250, 308, 366, 424, 482], row = function (r, name, on, wt, items) { return d.eq(E, y[r], items, { on: on }); };
    s += ['Cheap, no cache', '7 cheap ones', '3 large ones', '10 questions', '1 question'].map(function (q, r) { return d.tx(X, y[r], q, { on: 0, now: [] }, B) + d.ask(E + 315, y[r], { on: 0, off: ['3@less', '4@half', '5@three#2', '6@three', '6@zero'][r], now: [] }, 110, 44); }).join('');
    s += row(0, 'One cheap call', 2, 0, [{ v: 1.5, c: 0, w: 80, o: { wait: 0, now: ['3@point'] } }, '÷', { v: 20, c: C.ochre, w: 96, o: { wait: '@twenty', now: ['2@twenty', '3@twenty'] } }]) + d.sg(E + 239, y[0], '=', { on: 2, now: [], wait: '@twenty' }) + d.res(E + 80 + 42 + 96 + 42 + 55, y[0], 0.075, { on: 3, now: ['3@tenth'], wait: '@less' }, 110) + d.tx(E + 390, y[0], 'cents', { on: 3, now: [], wait: '@less' });
    s += row(1, '7 cheap ones', 4, '@seven', [{ v: 7, c: SMALL, w: 80, o: { wait: '@seven' } }, '×', { v: 0.075, c: 0, w: 96, o: { wait: '@small' } }, '=', { v: 0.525, r: 1, w: 110, o: { now: ['4@half'], wait: '@half' } }]);
    s += row(2, '3 large ones', 5, '@three', [{ v: 3, c: C.navy, w: 80, o: { wait: '@three' } }, '×', { v: 1.12, c: 0, w: 96, o: { wait: '@one' } }, '=', { v: 3.36, r: 1, w: 110, o: { now: ['5@three#2'], wait: '@three#2' } }]);
    s += row(3, '10 questions', 6, 0, [{ v: 0.525, c: 0, w: 80, o: { wait: 0 } }, '+', { v: 3.36, c: 0, w: 96, o: { wait: 150 } }, '=', { v: 3.885, r: 1, w: 110, o: { now: ['6@three'], wait: '@three' } }]);
    s += row(4, '1 question', 6, '@one', [{ v: 3.885, c: 0, w: 80, o: { wait: '@one' } }, '÷', { v: 10, c: C.ochre, w: 96, o: { wait: '@one' } }, '=', { v: 0.39, r: 1, w: 110, o: { now: ['6@zero'], wait: '@zero' } }]) + d.tx(E + 384, y[4], 'Before:', { on: 7, now: [], wait: '@before' }) + d.tx(E + 470, y[4], '1.12', { on: 7, now: ['7@one#2'], wait: '@one#2' }, B);
    s += d.duo(X, 528, 340, 'The router saves more', '7 full calls get cheap', { on: 9, now: ['9@seven'], wait: '@router' }, C.green, { on: 9, wait: '@seven' }) + d.duo(X + 360, 528, 340, 'The cache', 'Only a part of each call', { on: 10, now: ['10@part'], wait: '@cache' }, C.ochre, { on: 10, wait: '@part' });
    s += days([{ o: { on: 0, now: ['11@almost'] } }, { o: { on: 0, now: [] } }, { ask: '8@fifteen', o: { on: 8, now: ['8@fifteen', '11@almost'], wait: '@fifteen' } }]) + w.ltag('Almost 4 times cheaper', 888, 619, { on: 11, now: ['11@almost'], wait: '@almost' });
    return { s: s, dy: 4 };
  };

  // step 17: a judge for each answer, or a cheap check first
  S[17] = function () {
    var s = '', X = 96, html = '', list = [], FA = { x: 984, y: 330, z: -10, rx: -13, ry: 0 }, Q = { x: 984, y: 246, z: 0, rx: -13, ry: 0 }, hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - h, z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; };
    for (var i = 0; i < 10; i++) (function (i) { var q = { x: X + 40 + i * 62, y: 208, z: 0, rx: -14, ry: 0 }, up = mix(q, { y: 170, z: 40 }), odd = i === 6; html += v.solid('g14t' + i, '', 52, 62, 'sky', { d: 40, r: 12 }) + (odd ? v.solid('g14x', '?', 52, 62, 'clay', { d: 40, fs: 30, r: 12 }) : ''); list.push({ id: 'g14t' + i, at: function (nn) { return nn > 0 && !(odd && nn > 3) && q; }, m: { 1: function () { return v.drop(q, L(1, '@answer') + i * 90, 480, 100); }, 3: function () { return hop(q, L(3, '@looks') + i * 90, 10); }, 4: odd ? function () { return t.goes(q, L(4, '@one')); } : function () { return [[0, q], [10, q]]; } } }); if (odd) list.push({ id: 'g14x', at: function (nn) { return nn > 3 && up; }, m: { 4: function () { var a = L(4, '@one'); return t.comes(q, a, [[a + 300, q, v.IO], [a + 800, up]]); } } }); })(i);
    html += v.solid('g14f', '', 380, 16, 'slate', { d: 100, r: 8 }) + v.solid('g14c0', '600 ms', 200, 144, 'clay', { d: 72, fs: 34, r: 16 }) + v.solid('g14j', k.signed('llm', 'Judge', 36), 200, 144, 'blue', { d: 72, fs: 34, r: 16 }); list.push({ id: 'g14j', at: function (nn) { return nn === 1 && Q; }, m: { 1: function () { return v.drop(Q, L(1, '@judge'), 700, 150); }, 2: function () { return t.goes(Q, L(2, '@six') - 200); } } }); list.push({ id: 'g14f', at: function () { return FA; } }, { id: 'g14c0', at: function (nn) { return nn >= 2 && Q; }, m: { 2: function () { return v.drop(Q, L(2, '@six'), 700, 150); } } });
    s += w.txt(X, 128, 'Ten answers', { on: 1, wait: '@answer' }, B) + v.scene(html, { on: 0 }, 'g14', [2600, '50% 38%']) + w.txt(984, 128, 'The judge, for each answer', { on: 1, wait: '@judge' }, MB) + w.txt(984, 386, '$1,600 a day', { on: 2, now: ['2@sixteen'], wait: '@sixteen' }, MB);
    s += t.duo(X, 290, 620, 'A cheap check looks at each answer', 'Does it use the words of the sources?', { on: 3, now: ['3@cheap'], wait: '@cheap' }, GREEN, 0, { on: 3, wait: '@words' });
    s += t.duo(X, 424, 530, 'A judge reads each answer', 'One more model: slow, and not cheap', { on: 1, now: ['1@judge', '2@adds'], wait: '@judge' }, BAD, 0, { on: 1, wait: '@read' }) + t.duo(X + 558, 424, 530, 'The judge reads 1 of 10', 'Only the strange one', { on: 4, now: ['4@judge'], wait: '@judge' }, GREEN, 0, { on: 4, wait: '@judge' }) + w.note(X, 566, 'guard_cost.py: example numbers', { on: 2, wait: '@six' });
    return { s: s, dy: 24, go: t.act(4, list) };
  };

  // step 18: the time of ten answers, calculated
  S[18] = function () {
    var s = '', X = 96, W0 = 296, P = 88, i, T = n.table({ x: X, y: 300, w: 706, rows: ['Cheap check', 'Judge', 'Ten answers', 'One answer'], rh: 52, head: 52, cols: [{ t: 'Milliseconds', x: 24 }, { t: '1 judged', x: 316, w: 96 }, { t: '3 judged', x: 584, w: 96 }] }), M = T.mid, ty = T.Y;
    s += d.sheet(X, 108, 1088, 176, { on: 0 }) + d.tx(120, 142, 'Ten answers', { on: 0, now: ['2@ten'] }, B) + d.tx(120, 196, 'Cheap check', { on: 1, wait: '@check' }, B) + d.tx(120, 250, 'Judge', { on: 1, wait: '@two' }, B);
    for (i = 0; i < 10; i++) { var cx = W0 + 40 + i * P; s += d.at(cx, 142, i + 1, 0, { on: 0, now: [] }, 64, 40) + d.at(cx, 196, '', C.green, { on: 1, off: '2@twenty', now: [], wait: L(1, '@check') + i * 60 }, 64, 40) + d.at(cx, 196, 20, C.green, { on: 2, now: i ? [] : ['2@twenty'], wait: L(2, '@twenty') + i * 60 }, 64, 40); }
    s += d.at(W0 + 40 + 6 * P, 250, '', C.navy, { on: 1, off: '3@six', now: [], wait: '@two' }, 64, 40) + d.at(W0 + 40 + 6 * P, 250, 600, C.navy, { on: 3, now: ['3@six', '7@six'], wait: '@six' }, 64, 40) + [1, 9].map(function (q, j) { return d.at(W0 + 40 + q * P, 250, 600, C.navy, { on: 7, now: ['7@six'], wait: L(7, '@three') + j * 160 }, 64, 40); }).join('');
    // the table: two cases, the same four lines
    s += T.sheet({ on: 1, wait: '@how' }) + T.names({ on: 1, wait: '@how' }, [[], [], [], ['6@eighty']]) + T.head(0, { on: 1, wait: '@how' }) + T.head(1, { on: 1, wait: '@how' }) + T.head(2, { on: 7, now: ['7@three'], wait: '@three' });
    var cell = function (r, c, ex, val, col, on, w1, w2, nowx) { return (ex ? part(text(M(c) - 62, ty(r) + 8.2, ex + ' =', { a: 'end' }), w.KP({ on: on, now: [], wait: w1 })) : '') + (col ? d.at(M(c), ty(r), val, col, { on: on, now: [on + w2].concat(nowx || []), wait: w2 }, 96, 40) : d.res(M(c), ty(r), val, { on: on, now: [on + w2].concat(nowx || []), wait: w2 }, 96)); };
    s += [0, 1, 2, 3].map(function (r) { return d.ask(M(1), ty(r), { on: 1, off: ['3@two', '3@six', '4@eight', '5@eighty'][r], now: [], wait: '@how' }, 96, 40) + d.ask(M(2), ty(r), { on: 7, off: ['8@two', '7@one', '8@two#2', '8@two#3'][r], now: [], wait: '@three' }, 96, 40); }).join('');
    s += cell(0, 1, '10 × 20', 200, C.green, 3, '@ten', '@two') + cell(1, 1, '1 × 600', 600, C.navy, 3, '@six', '@six') + cell(2, 1, '200 + 600', 800, 0, 4, 0, '@eight') + cell(3, 1, '800 ÷ 10', 80, 0, 5, 0, '@eighty');
    s += cell(0, 2, '10 × 20', 200, C.green, 8, 0, '@two') + cell(1, 2, '3 × 600', '1,800', C.navy, 7, '@three#2', '@one') + cell(2, 2, '200 + 1,800', '2,000', 0, 8, '@two', '@two#2') + cell(3, 2, '2,000 ÷ 10', 200, 0, 8, '@one', '@two#3');
    // one answer, on one scale
    var bx = 984, q = [['Only the judge', 600, C.navy, { on: 1, now: [], wait: '@faster' }], ['1 of 10', 80, C.green, { on: 6, now: ['6@eighty'], wait: '@eighty' }], ['3 of 10', 200, C.ochre, { on: 8, now: ['8@two#3'], wait: '@two#3' }]];
    s += d.sheet(822, 300, 362, 156, { on: 1, wait: '@how' }) + q.map(function (r, j) { var y = 330 + j * 48; return d.tx(838, y, r[0], j > 1 ? { on: 7, now: [], wait: '@three' } : { on: 1, now: [], wait: '@how' }) + (j ? d.ask(1050, y, j > 1 ? { on: 7, off: '8@two#3', now: [], wait: '@three' } : { on: 1, off: '6@eighty', now: [], wait: '@how' }, 76, 34) : '') + d.bar(1012, y, r[1] * .155, 32, r[2], '', r[3]) + d.tx(1012 + r[1] * .155 + 10, y, r[1], r[3], B); }).join('');
    s += d.duo(822, 474, 362, 'The money for the judge', '1 of 10: $160, and not $1,600', { on: 6, now: ['6@judge'], wait: '@judge' }, C.green, { on: 6, wait: '@costs' });
    s += w.ltag('Count this share: it decides the price', X, 612, { on: 9, now: ['9@share'], wait: '@count' }) + w.ltag('DoorDash built its support bot in this way', 640, 612, { on: 10, now: ['10@doordash'], wait: '@doordash' });
    return { s: s, dy: 6 };
  };
})();
