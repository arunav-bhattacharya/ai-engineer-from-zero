/* Steps 4 to 6 (the tokens of each question, added by hand) and 16 to 19 (when a cache saves money). All numbers: labs/w03/cache_steps.py.
   Colours: instructions violet, a question light blue, an answer teal. In step 6: new text blue, old text clay. In the price steps: normal blue, write ochre, read teal. */
(function () {
  var k = KIT, S = k.S, t = k.t3, n = k.nums, C = n.C, w = k.work, d = k.d3, KP = w.KP, part = k.part, text = k.text, L = k.when, B = t.B, bold = t.bold, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD;
  var mix = function (a, b) { return Object.assign({}, a, b); }, eas = 'cubic-bezier(.4,0,.3,1)', U = .225, X = 230, Y = [200, 274, 348], CO = [860, 970, 1080], CW = 96, SUM = 418, K = { i: '#A394B8', q: '#6F9BDD', a: '#5E9698', n: C.blue, o: C.clay };
  var ROW = [[['i', 1000], ['q', 300]], [['i', 1000], ['q', 300], ['a', 300], ['q', 300]], [['i', 1000], ['q', 300], ['a', 300], ['q', 300], ['a', 300], ['q', 300]]], TOT = ['1,300', '1,900', '2,500'];
  // one block with its number of tokens; row r, from token a
  function blk(id, r, a, m, c, o) { var x = X + a * U, W = m * U; return part('<g id="' + id + '"><rect class="hl" x="' + (x - 3) + '" y="' + (Y[r] - 30) + '" width="' + (W + 6) + '" height="60" rx="13"/><rect class="own" x="' + (x + 1.5) + '" y="' + (Y[r] - 24) + '" width="' + (W - 3) + '" height="48" rx="10" fill="' + c + '"/>' + text(x + W / 2, Y[r] + 8.2, m > 999 ? (m / 1000).toFixed(3).replace('.', ',') : m, { a: 'middle', s: bold + ';fill:#fff' }) + '</g>', KP(o)); }
  function row(id, r, f) { var a = 0; return ROW[r].map(function (q, i) { var s = blk(id + r + i, r, a, q[1], K[q[0]], f(i)); a += q[1]; return s; }).join(''); }
  function name(r, o) { return w.txt(96, Y[r] + 8.2, 'Question ' + (r + 1), o); }
  function num(c, y, v, col, o) { return part('<rect class="hl" x="' + (CO[c] - 6) + '" y="' + (y - 26) + '" width="' + (CW + 12) + '" height="52" rx="13"/>' + n.chip(CO[c], y, CW, v, col, 40), KP(o)); }
  function ask(c, y, o) { return part('<rect class="own" x="' + CO[c] + '" y="' + (y - 20) + '" width="' + CW + '" height="40" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(CO[c] + CW / 2, y + 8.2, '?', { a: 'middle', s: bold }), KP(o)); }
  function hd(c, s, o) { return part(text(CO[c] + CW / 2, 146, s, { a: 'middle', s: bold }), KP(o)); }
  function key(q, o) { var x = X; return q.map(function (z) { var s = part('<rect class="own" x="' + x + '" y="127" width="22" height="22" rx="6" fill="' + z[1] + '"/>' + text(x + 32, 146, z[0]), KP(mix(o, z[2]))); x += k.tw(z[0]) + 62; return s; }).join(''); }
  function rule(c, o) { return part('<path class="rule" d="M' + (CO[c] - 6) + ',384 h' + (CW + 12) + '"/>', KP(o)); }
  function brace(a, b, y, s, o) { return part('<path d="M' + a + ',' + y + ' v8 H' + b + ' v-8" fill="none" stroke="#4680DB" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' + text((a + b) / 2, y + 38, s, { a: 'middle', s: bold }), KP(o)); }
  var KEY = [['Instructions', K.i], ['A question', K.q], ['An answer', K.a]];
  // the blocks of the row before come down into row r: ids of the row, times
  function down(id, r, mv, at) { for (var i = 0; i < 2 * r; i++) k.fly(id + r + i, mv, [[0, [0, Y[r - 1] - Y[r]], 0], [at, [0, Y[r - 1] - Y[r]], 0], [at + 80, [0, Y[r - 1] - Y[r]], 1, eas], [at + 700, [0, 0], 1]]); }

  // step 4: two questions, and what each one sends
  S[4] = function () {
    var s = '', F = { off: 3 };
    s += k.duoI('llm', 96, 250, 440, 'The model', 'Keeps no memory of the chat', { on: 0, off: 3, now: ['1@model'] }, 0, { on: 1, off: 3, now: [], wait: '@not' }) + w.ar('M890,297 H562', [550, 297], mix(F, { on: 2, wait: '@sends' }), null, { a: 180 }) + part(text(720, 282, 'the full chat', { a: 'middle', s: bold }), KP(mix(F, { on: 2, wait: '@full' }))) + k.duoI('source', 902, 250, 282, 'The program', 'of the tea shop', mix(F, { on: 2, now: ['2@program'], wait: '@program' }));
    s += w.ltag('Again with each new question', 560, 380, mix(F, { on: 2, now: ['2@again'], wait: '@again' }));
    s += key(KEY, { on: 3, wait: 0 }) + hd(0, 'Sent', { on: 3, wait: 0 }) + name(0, { on: 3, wait: 0 }) + row('u4', 0, function (i) { return { on: 3, now: i ? [] : ['3@instructions'], wait: L(3, '@first', 0) + i * 300 }; }) + num(0, Y[0], TOT[0], 0, { on: 3, now: ['3@thousand', '3@three'], wait: '@hundred' });
    s += name(1, { on: 4, wait: 0 }) + row('u4', 1, function (i) { return { on: 4, cls: i < 2 ? 'keep plain' : 'keep', now: i === 1 ? ['4@question'] : i === 2 ? ['4@answer', '5@answer'] : i === 3 ? ['5@question#2'] : [], wait: i < 2 ? 0 : L(4, '@second', 0) + 700 + (i - 2) * 250 }; }) + num(0, Y[1], TOT[1], 0, { on: 4, now: ['4@nine'], wait: '@hundred' });
    s += brace(X + 1300 * U + 4, X + 1900 * U - 4, Y[1] + 34, '+ 600', { on: 5, wait: '@adds' });
    s += w.txt(96, 468, 'New in question 2', { on: 5, wait: '@adds' }, B) + n.eq(X + 1300 * U + 52, 460, [{ v: 300, c: K.a, o: { wait: '@answer', now: ['5@answer'] } }, '+', { v: 300, c: K.q, o: { wait: '@new', now: ['5@question#2'] } }, '=', { v: 600, big: 1, o: { wait: L(5, '@question#2', 0) + 350 } }], { on: 5 });
    s += w.txt(X + 1300 * U + 52, 520, 'the last answer', { on: 5, wait: '@answer' }, { c: 'k' }) + w.txt(X + 1300 * U + 232, 520, 'the new question', { on: 5, wait: '@new' }, { c: 'k' }) + w.note(1184, 634, 'Example sizes', { on: 3, wait: '@first' }, 'end');
    return { s: s, go: { 4: function (mv) { down('u4', 1, mv, L(4, '@second', 0)); } } };
  };

  // step 5: question 3, and the sum of the three calls
  S[5] = function () {
    var s = key(KEY, { on: 0 }) + hd(0, 'Sent', { on: 0 }), ey = [484, 546, 608], ex = 330;
    s += [0, 1].map(function (r) { return name(r, { on: 0 }) + row('u5', r, function () { return { on: 0 }; }) + num(0, Y[r], TOT[r], 0, { on: 0, now: r ? ['2@nine', '3@three', '4@nine'] : ['3@three', '4@three'] }); }).join('');
    s += name(2, { on: 1, wait: 0 }) + row('u5', 2, function (i) { return { on: 1, cls: i < 4 ? 'keep plain' : 'keep', wait: i < 4 ? 0 : L(1, '@adds', 0) + 720 + (i - 4) * 200 }; }) + brace(X + 1900 * U + 4, X + 2500 * U - 4, Y[2] + 34, '+ 600', { on: 1, off: '3@add', wait: '@six' }) + ask(0, Y[2], { on: 1, off: '2@two', wait: '@much' }) + num(0, Y[2], TOT[2], 0, { on: 2, now: ['2@two', '3@three', '5@two'], wait: '@two' });
    s += w.txt(96, ey[0] + 8, 'Question 3', { on: 2, wait: 0 }, B) + n.eq(ex, ey[0], [{ w: 96, v: '1,900', c: '#8793AC', o: { wait: '@one', now: ['2@nine'] } }, '+', { w: 96, v: '600', c: '#8793AC', o: { wait: '@plus', now: ['2@six'] } }, '=', { v: '2,500', big: 1, o: { wait: '@two', now: ['2@two'] } }], { on: 2 });
    s += rule(0, { on: 3, wait: '@add' }) + part(text(CO[0] - 20, SUM + 8.2, 'Together', { a: 'end', s: bold }), KP({ on: 3, wait: '@add' })) + ask(0, SUM, { on: 3, off: '6@five', wait: '@add' });
    s += w.txt(96, ey[1] + 8, 'Questions 1 and 2', { on: 4, wait: 0 }, B) + n.eq(ex, ey[1], [{ w: 96, v: '1,300', c: '#8793AC', o: { wait: '@one', now: ['4@three'] } }, '+', { w: 96, v: '1,900', c: '#8793AC', o: { wait: '@plus', now: ['4@nine'] } }, '=', { v: '3,200', big: 1, o: { wait: '@three#2', now: ['4@three#2', '5@add'] } }], { on: 4 });
    s += w.txt(96, ey[2] + 8, 'All three', { on: 5, wait: 0 }, B) + n.eq(ex, ey[2], [{ w: 96, v: '3,200', c: '#8793AC', o: { wait: 0, now: ['5@add'] } }, '+', { w: 96, v: '2,500', c: '#8793AC', o: { wait: '@two', now: ['5@two'] } }, '=', { v: '5,700', big: 1, o: { on: 6, wait: '@five', now: ['6@five'] } }], { on: 5 });
    s += num(0, SUM, '5,700', NAVY, { on: 6, now: ['6@five'], wait: '@five' }) + w.ltag('3 short questions: 5,700 tokens', 800, ey[2], { on: 6, now: ['6@tokens'], wait: '@tokens' });
    return { s: s, go: { 1: function (mv) { down('u5', 2, mv, L(1, '@adds', 0)); } } };
  };

  // step 6: what is new, what is old; then 20 questions
  S[6] = function () {
    var s = '', A = { off: 7 }, m = function (o) { return mix(A, o); }, OLD = ['0', '1,300', '1,900'], NEW = ['1,300', '600', '600'], at = ['@one', '@second', '@third'], ey = [492, 556], ex = 330, G = '#8793AC';
    s += hd(0, 'Sent', m({ on: 0 })) + [0, 1, 2].map(function (r) { return name(r, m({ on: 0 })) + row('u6', r, function () { return m({ on: 0 }); }) + num(0, Y[r], TOT[r], 0, m({ on: 0 })); }).join('') + rule(0, m({ on: 0 })) + num(0, SUM, '5,700', NAVY, m({ on: 0 })) + part(text(CO[0] - 20, SUM + 8.2, 'Together', { a: 'end', s: bold }), KP(m({ on: 0 })));
    s += hd(1, 'New', m({ on: 1, wait: '@new' })) + [0, 1, 2].map(function (r) { return ask(1, Y[r], m({ on: 1, off: r ? '3@six' : '2@one', wait: L(1, '@new', 0) + r * 90 })); }).join('') + key([['New text', K.n], ['Old text', K.o, { on: 5, wait: '@read' }]], { on: 2, wait: '@new' });
    // new blocks turn blue, old blocks turn clay
    s += blk('n60', 0, 0, 1000, K.n, m({ on: 2, wait: '@one' })) + blk('n61', 0, 1000, 300, K.n, m({ on: 2, wait: '@one' })) + num(1, Y[0], NEW[0], K.n, m({ on: 2, now: ['2@one'], wait: '@one' }));
    s += [1, 2].map(function (r) { var a = 1300 + 600 * (r - 1), o = m({ on: 3, wait: at[r] }); return blk('n6a' + r, r, a, 300, K.n, o) + blk('n6b' + r, r, a + 300, 300, K.n, o) + num(1, Y[r], NEW[r], K.n, m({ on: 3, now: ['3@six', '6@stays'], wait: L(3, '@six', 0) + (r - 1) * 200 })); }).join('');
    s += w.txt(96, ey[0] + 8, 'New text', m({ on: 4, wait: 0 }), B) + n.eq(ex, ey[0], [{ v: '1,300', c: K.n, o: { wait: 0 } }, '+', { v: '600', c: K.n, o: { wait: 200 } }, '+', { v: '600', c: K.n, o: { wait: 400 } }, '=', { v: '2,500', big: 1, o: { wait: '@two', now: ['4@two'] } }], m({ on: 4 })) + rule(1, m({ on: 4, wait: '@two' })) + num(1, SUM, '2,500', K.n, m({ on: 4, now: ['4@two'], wait: '@two' }));
    s += hd(2, 'Old', m({ on: 5, wait: '@read' })) + [1, 2].map(function (r) { var q = ROW[r], a = 0, z = ''; for (var i = 0; i < 2 * r; i++) { z += blk('o6' + r + i, r, a, q[i][1], K.o, m({ on: 5, wait: '@read' })); a += q[i][1]; } return z; }).join('') + [0, 1, 2].map(function (r) { return num(2, Y[r], OLD[r], K.o, m({ on: 5, now: r ? ['6@old'] : [], wait: L(5, '@read', 0) + 250 })); }).join('');
    s += w.txt(96, ey[1] + 8, 'Old text', m({ on: 5, wait: '@read' }), B) + n.eq(ex, ey[1], [{ v: '1,300', c: K.o, o: { wait: '@read+250' } }, '+', { v: '1,900', c: K.o, o: { wait: '@read+400' } }, '=', { v: '3,200', big: 1, o: { wait: '@three', now: ['5@three'] } }], m({ on: 5 })) + rule(2, m({ on: 5, wait: '@three' })) + num(2, SUM, '3,200', K.o, m({ on: 5, now: ['5@three'], wait: '@three' }));
    s += w.ltag('The old part grows', 868, ey[1], m({ on: 6, now: ['6@grows'], wait: '@grows' })) + w.ltag('New: always 600', 868, ey[0], m({ on: 6, now: ['6@stays'], wait: '@stays' }));
    // the stairs up to question 20
    var XS = 250, u = .045, y0 = 180, st = 15.5, i, T; for (i = 1; i <= 20; i++) { T = 1300 + 600 * (i - 1); var nw = i > 1 ? 600 : 1300, y = y0 + (i - 1) * st; s += part((i > 1 ? '<rect class="own" x="' + XS + '" y="' + y + '" width="' + (T - nw) * u + '" height="12" rx="3.500" fill="' + K.o + '"/>' : '') + '<rect class="own" x="' + (XS + (T - nw) * u + 1) + '" y="' + y + '" width="' + (nw * u - 1) + '" height="12" rx="3.500" fill="' + K.n + '"/>', KP({ on: 7, wait: i < 4 ? 0 : 100 + (i - 3) * 90 })); }
    s += w.txt(96, y0 + 14, 'Question 1', { on: 7, wait: 0 }) + w.txt(XS + 1900 * u + 14, y0 + 9, '1,300', { on: 7, wait: 0 }) + w.txt(96, y0 + 19 * st + 14, 'Question 20', { on: 7, wait: '@twenty' }) + part('<rect class="hl" x="' + (XS + 12700 * u + 8) + '" y="' + (y0 + 19 * st - 18) + '" width="92" height="44" rx="10"/>' + text(XS + 12700 * u + 16, y0 + 19 * st + 14, '12,700', { s: bold }), KP({ on: 7, now: ['7@twelve'], wait: '@twelve' }));
    s += t2('140,000 tokens', 'Read in all 20 questions', 868, 250, 316, { on: 8, now: ['8@hundred'], wait: '@hundred' });
    [['New', '12,700', 12700, K.n, '@twelve', 552], ['Old', '127,300', 127300, K.o, '@others', 606]].forEach(function (q) { s += part('<rect class="hl" x="86" y="' + (q[5] - 26) + '" width="1104" height="52" rx="12"/>' + text(96, q[5] + 8.2, q[0], B) + text(286, q[5] + 8.2, q[1], { a: 'end', s: bold }) + '<rect class="own" x="304" y="' + (q[5] - 18) + '" width="' + q[2] * 872 / 127300 + '" height="36" rx="8" fill="' + q[3] + '"/>', KP({ on: 9, now: ['9' + q[4]], wait: q[4] })); });
    return { s: s };
  };
  function t2(a, b, x, y, W, o, c) { return d.duo(x, y, W, a, b, o, c || NAVY); }

  // ---- the price steps: one table that stays in 16 to 18
  var PR = [['Normal', '$2.00', 2, C.blue, '0.2'], ['Write', '$2.50', 2.5, C.ochre, '0.25'], ['Read', '$0.10', .1, C.teal, '0.01']];
  function prices(W) { return n.table({ x: 96, y: 110, w: 1088, head: 52, rh: 52, rows: ['Normal input', 'Write into the cache', 'Read from the cache'], cols: [{ t: 'Price for', x: 28 }, { t: '1 million tokens', x: 350, w: 130 }, { t: 'This text: 1,000 tokens', x: 830, w: 150 }] }); }
  function cell(T, r, c, v, col, o) { var W = [0, 100, 130][c], x = T.mid(c) - W / 2; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (T.Y(r) - 25) + '" width="' + (W + 12) + '" height="50" rx="13"/>' + n.chip(x, T.Y(r), W, v, col, 40), KP(o)); }
  function ptable(o, vals) { var T = prices(), s = T.sheet(o) + T.heads(o) + T.names(o); PR.forEach(function (p, r) { s += cell(T, r, 1, p[1], 0, o) + part(t.bar(584, T.Y(r), p[2] * 76, 1, p[3], 24, 0), KP(o)) + (vals[r] ? cell(T, r, 2, p[4] + ' cents', p[3], vals[r]) : ''); }); return { s: s, T: T }; }

  // step 16: three prices, and the price of one text by hand
  S[16] = function () {
    var s = '', T = prices(), on = [[1, '@price'], [2, '@fifty'], [3, '@ten']], ey = [410, 480], G = '#8793AC';
    s += T.sheet({ on: 0 }) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + T.names(function (r) { return { on: r ? r + 1 : 0, wait: r ? [0, '@write', '@read'][r] : 0 }; }, [['2@normal'], ['2@write'], ['3@read']]);
    PR.forEach(function (p, r) { var o = { on: r ? on[r][0] : 0, wait: r ? on[r][1] : 0, now: r ? [on[r][0] + on[r][1]] : ['2@two#2', '5@two'] }; s += cell(T, r, 1, p[1], 0, o) + part(t.bar(584, T.Y(r), p[2] * 76, 1, p[3], 24, 0), KP(mix(o, { now: [] }))); });
    s += T.head(2, { on: 4, wait: '@one' }) + [0, 1, 2].map(function (r) { return T.ask(r, 2, { on: 4, off: r ? 99 : '6@zero', wait: L(4, '@one', 0) + r * 100 }); }).join('') + cell(T, 0, 2, '0.2 cents', C.blue, { on: 6, now: ['6@zero'], wait: '@zero' });
    s += t2('Normal', 'The model reads the text', 96, 410, 346, { on: 1, off: 4, now: ['2@normal'], wait: 0 }, C.blue) + t2('Write', 'It reads and keeps its work', 467, 410, 346, { on: 2, off: 4, now: ['2@write'], wait: '@write' }, C.ochre) + t2('Read', 'It takes the finished work', 838, 410, 346, { on: 3, off: 4, now: ['3@read'], wait: '@read' }, C.teal);
    s += w.ltag('When does the cache save money?', 96, 370, { on: 4, now: ['4@save'], wait: '@when' });
    s += w.txt(96, 448, '1 million tokens', { on: 5, wait: 0 }, B) + n.eq(400, 440, [{ v: '$2', c: C.blue, o: { wait: '@two', now: ['5@two'] } }, '=', { v: '200 cents', w: 140, big: 1, o: { wait: '@hundred', now: ['5@hundred', '6@million'] } }], { on: 5 });
    s += w.txt(96, 524, 'This text', { on: 6, wait: 0 }, B) + w.txt(96, 556, '1,000 tokens', { on: 6, wait: 0 }, { c: 'k' }) + n.eq(400, 516, [{ v: '200 cents', w: 140, c: G, o: { wait: '@thousand' } }, '÷', { v: '1,000', c: G, o: { wait: '@thousandth', now: ['6@thousandth'] } }, '=', { v: '0.2 cents', w: 140, big: 1, o: { wait: '@zero', now: ['6@zero'] } }], { on: 6 });
    s += w.ltag('1 million = 1,000 × 1,000', 700, 440, { on: 6, now: ['6@thousandth'], wait: '@thousandth' }) + w.note(96, 634, 'Example prices: Claude Sonnet 5.5, 2026', { on: 0 });
    return { s: s };
  };

  // two ways, line by line: no cache, with a cache. Always at the same place in 17 and 18
  var LY = [462, 536], LX = 330, CWD = 130;
  function line(r, items, o) { return n.eq(LX, LY[r], items.map(function (q) { return typeof q === 'string' ? q : mix({ w: CWD }, q); }), o); }
  function ways(o) { return part('<rect class="sheet" x="96" y="362" width="1088" height="232" rx="12"/><path class="rule" d="M116,418 H1164"/>', KP(o)) + w.txt(124, 398, 'Cents', o, B) + w.txt(124, LY[0] + 8, 'No cache', o) + w.txt(124, LY[1] + 8, 'With a cache', o); }
  function top(i, s, o) { return part(text(LX + CWD / 2 + i * (CWD + 46), 398, s, { a: 'middle', s: bold }), KP(o)); }

  // step 17: the same text two times
  S[17] = function () {
    var s = '', P = ptable({ on: 0 }, [{ on: 0, now: ['2@zero'] }, { on: 3, now: ['3@zero'], wait: '@zero' }, { on: 4, now: ['4@zero'], wait: '@zero' }]), T = P.T;
    s += P.s + [1, 2].map(function (r) { return T.ask(r, 2, { on: 0, off: (r + 2) + '@zero' }); }).join('') + ways({ on: 1, wait: 0 }) + top(0, 'Call 1', { on: 1, wait: '@two' }) + top(1, 'Call 2', { on: 1, wait: L(1, '@two', 0) + 200 }) + top(2, 'Together', { on: 2, wait: '@is' });
    s += line(0, [{ v: '0.2', c: C.blue, o: { wait: '@zero', now: ['2@zero'] } }, '+', { v: '0.2', c: C.blue, o: { wait: '@zero#2', now: ['2@zero#2'] } }, '=', { v: '0.4', big: 1, o: { wait: '@zero#3', now: ['2@zero#3', '5@zero#2'] } }], { on: 2 });
    s += line(1, [{ v: '0.25', c: C.ochre, o: { on: 3, wait: '@zero', now: ['3@zero', '6@write'] } }, '+', { v: '0.01', c: C.teal, o: { on: 4, wait: '@zero', now: ['4@zero', '6@read'] } }, '=', { v: '0.26', big: 1, o: { on: 5, wait: '@zero', now: ['5@zero'] } }], { on: 3 });
    s += part(text(LX + CWD / 2, LY[1] + 47, 'write', { a: 'middle', c: 'k' }), KP({ on: 3, wait: '@zero' })) + part(text(LX + CWD * 1.5 + 46, LY[1] + 47, 'read', { a: 'middle', c: 'k' }), KP({ on: 4, wait: '@zero' }));
    s += w.ltag('Cheaper', 900, LY[1], { on: 5, now: ['5@not'], wait: '@not' }) + w.ltag('The write costs a little more', 96, 625, { on: 6, now: ['6@more'], wait: '@write' }) + w.ltag('The first read pays it back', 500, 625, { on: 6, now: ['6@back'], wait: '@first' });
    return { s: s };
  };

  // step 18: the same text only one time
  S[18] = function () {
    var s = '', P = ptable({ on: 0 }, [{ on: 0, now: ['2@zero'] }, { on: 0, now: ['2@zero#2'] }, { on: 0 }]), qx = LX + 2 * (CWD + 46), none = function (r, o) { return part('<rect class="own" x="' + (LX + CWD + 46) + '" y="' + (LY[r] - 22) + '" width="' + CWD + '" height="44" rx="10" fill="none" stroke="#A9B5CB" stroke-width="2" stroke-dasharray="6 5"/>' + text(LX + CWD * 1.5 + 46, LY[r] + 8.2, 'no call', { a: 'middle', c: 'k' }), KP(o)); }, open = function (r, o) { return part('<rect class="own" x="' + qx + '" y="' + (LY[r] - 22) + '" width="' + CWD + '" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(qx + CWD / 2, LY[r] + 8.2, '?', { a: 'middle', s: bold }), KP(o)); };
    s += P.s + ways({ on: 0 }) + top(0, 'Call 1', { on: 0 }) + top(1, 'Call 2', { on: 0 }) + top(2, 'Together', { on: 0 }) + none(0, { on: 1, wait: '@one' }) + none(1, { on: 1, now: ['4@later'], wait: '@one' }) + open(0, { on: 1, off: '2@zero', wait: '@cheaper' }) + open(1, { on: 1, off: '2@zero#2', wait: '@cheaper' });
    [['0.2', C.blue, '@zero'], ['0.25', C.ochre, '@zero#2']].forEach(function (q, r) { s += n.eq(LX, LY[r], [{ v: q[0], c: q[1], w: CWD, o: { on: 2, wait: q[2], now: r ? ['2' + q[2], '4@write'] : ['2' + q[2]] } }]) + part(text(LX + 2 * CWD + 68, LY[r] + 9, '=', { a: 'middle', s: bold + ';font-size:26px;fill:#4A5876' }), KP({ on: 2, wait: q[2] })) + n.eq(qx, LY[r], [{ v: q[0], big: 1, w: CWD, o: { on: 2, wait: L(2, q[2], 0) + 450, now: r ? ['3@expensive'] : [] } }]); });
    s += part(text(LX + CWD / 2, LY[1] + 47, 'write', { a: 'middle', c: 'k' }), KP({ on: 2, wait: '@zero#2' }));
    s += w.ltag('Cheaper', 900, LY[0], { on: 3, now: ['3@here'], wait: '@here' }) + w.ltag('More expensive', 900, LY[1], { on: 3, now: ['3@expensive'], wait: '@expensive' });
    s += w.ltag('You pay for the write', 96, 625, { on: 4, off: 5, now: ['4@pay'], wait: '@pay' }) + w.ltag('No later call reads it', 420, 625, { on: 4, off: 5, now: ['4@reads'], wait: '@no' });
    s += w.ltag('Use a cache only if the same start comes again in time', 96, 625, { on: 5, now: ['5@start'], wait: '@use' });
    return { s: s };
  };

  // step 19: the chat with 20 questions
  S[19] = function () {
    var s = '', T = n.table({ x: 96, y: 110, w: 1088, head: 52, rh: 58, rows: ['New text', 'Old text'], cols: [{ t: '20 questions', x: 28 }, { t: 'Tokens', x: 210, w: 110 }, { t: 'In the cache', x: 720, w: 180 }, { t: 'Price', x: 940, w: 120 }] }), z = 330 / 127300, by = [454, 530], X0 = 300, U0 = 22, IN = C.blue, OUT = '#93AB90';
    var c = function (r, col, W, v, color, o) { var x = T.mid(col) - W / 2; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (T.Y(r) - 26) + '" width="' + (W + 12) + '" height="52" rx="13"/>' + n.chip(x, T.Y(r), W, v, color, 42), KP(o)); };
    s += T.sheet({ on: 0 }, 54) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + T.head(2, { on: 1, wait: '@cache' }) + T.head(3, { on: 2, wait: '@costs' }) + T.names({ on: 0 }, [['1@new'], ['3@old']]);
    s += c(0, 1, 110, '12,700', 0, { on: 0, now: ['2@twelve'] }) + part('<rect class="own" x="450" y="' + (T.Y(0) - 14) + '" width="' + 12700 * z + '" height="28" rx="6" fill="' + K.n + '"/>', KP({ on: 0 })) + c(1, 1, 110, '127,300', 0, { on: 3, now: ['3@ten'], wait: '@old' }) + part('<rect class="own" x="450" y="' + (T.Y(1) - 14) + '" width="' + 127300 * z + '" height="28" rx="6" fill="' + K.o + '"/>', KP({ on: 3, wait: '@old' }));
    s += c(0, 2, 150, 'write once', C.ochre, { on: 1, now: ['1@one', '2@write'], wait: '@goes' }) + c(1, 2, 150, 'only read', C.teal, { on: 3, now: ['3@reads'], wait: '@reads' }) + c(0, 3, 120, '3.2 cents', 0, { on: 2, now: ['2@three'], wait: '@three' }) + c(1, 3, 120, '1.3 cents', 0, { on: 4, now: ['4@one'], wait: '@one' });
    s += T.sum(3, '4.5 cents', { on: 5, now: ['5@less'], wait: '@input' }, 'Input together') + w.ltag('10 times as much', 360, 322, { on: 3, now: ['3@ten'], wait: '@ten' });
    // the price of the chat: before, and with the cache
    var bar = function (r, a, W, col, s0, o) { return part('<rect class="hl" x="' + (X0 + a * U0 - 4) + '" y="' + (by[r] - 24) + '" width="' + (W * U0 + 8) + '" height="48" rx="11"/><rect class="own" x="' + (X0 + a * U0 + 1) + '" y="' + (by[r] - 18) + '" width="' + (W * U0 - 2) + '" height="36" rx="8" fill="' + col + '"/>' + text(X0 + (a + W / 2) * U0, by[r] + 8.2, s0, { a: 'middle', s: bold + ';fill:#fff' }), KP(o)); };
    s += w.txt(96, by[0] + 8, 'No cache', { on: 0 }, B) + bar(0, 0, 28, IN, 'Input: 28 cents', { on: 0, now: ['5@twenty'] }) + w.txt(96, by[1] + 8, 'With the cache', { on: 0 }, B) + part('<rect class="own" x="' + X0 + '" y="' + (by[1] - 18) + '" width="140" height="36" rx="8" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(X0 + 70, by[1] + 8.2, '?', { a: 'middle', s: bold }), KP({ on: 0, off: '5@less' })) + bar(1, 0, 4.5, IN, '4.5', { on: 5, now: ['5@five'], wait: '@less' });
    s += bar(0, 28, 6, OUT, 'Answers: 6', { on: 0, now: ['6@answers'] }) + bar(1, 4.5, 6, OUT, 'Answers: 6', { on: 6, now: ['6@answers'], wait: '@answers' });
    s += w.ltag('34 cents', X0 + 34 * U0 + 16, by[0], { on: 0, now: ['6@thirty'] }) + w.ltag('About 10 cents', X0 + 10.5 * U0 + 16, by[1], { on: 6, now: ['6@ten'], wait: '@ten' }) + w.note(96, 640, 'Example prices, 2026. A text of 1,000 tokens: 0.25 cents to write, 0.01 cents to read', { on: 0 });
    s += w.ltag('New: 12.7 × 0.25 = 3.2 cents', 96, 590, { on: 2, now: ['2@three'], wait: '@costs' }) + w.ltag('Old: 127.3 × 0.01 = 1.3 cents', 560, 590, { on: 4, now: ['4@one'], wait: 0 });
    return { s: s };
  };
})();
