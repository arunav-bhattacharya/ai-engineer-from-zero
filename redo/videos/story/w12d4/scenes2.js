/* Steps 10 to 17: the search fault, the model fault, the repair of the page, the same questions again, what can stand behind the function, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, z = k.z, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, q, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(q)); };

  // steps 10 and 11 have one picture: the phone, and the glass with the four chunks of the trace
  function trace(n, q, a, T, rows, M) {
    var GP = P(590, 306), it = function (i) { return v.on(GP, { x: 0, y: -108 + i * 72, z: -16 }); }, h = v.glass('g' + n, 340, 320, '', { d: 80, r: 28, e: 8 }) + T.map(function (r, i) { return v.solid('c' + n + 'x' + i, r[0], 296, 58, r[1], { d: 44, fs: 24, r: 14 }); }).join('');
    return { GP: GP, it: it, h: h, s: w.phone(88, 106, 262, { on: 0 }, { name: 'Bill app' }) + w.chat(88, 106, 262, [{ me: 1, t: q, o: { on: 0, now: ['1@' + M[0]] } }, { hot: 1, t: a, o: { on: 2, now: ['2@' + M[1]], wait: '@' + M[1] } }]) + head(590, 132, 'What the search found', { on: 3, wait: '@trace' }) };
  }
  S[10] = function () {
    var T = [['On-time rule', 'sky'], ['When a fee applies', b.PALE], ['Credit reports', b.PALE], ['Same-day posting', b.PALE]], A = trace(10, 'I paid at 9 pm on my due date. Is that late?', 'No, your payment is not late.', T, 0, ['customer', 'says']), MP = P(976, 208), s = A.s;
    s += v.scene(A.h + v.solid('m10', 'After 8 pm: next day', 330, 78, v.KIND.hot, { d: 60, fs: 27, r: 20 }), { on: 0 }, 'c10', CAM) + part(label(976, 290, 'Not found'), { on: 4, now: ['4@one'], wait: '@not' });
    s += u.duo(800, 340, 384, 'The fault: the search', 'The model never saw the rule', { on: 5, now: ['5@never'], wait: '@never' }, RED) + u.duo(800, 456, 384, 'A larger model?', 'It gets the same four chunks', { on: 5, now: ['5@larger'], wait: '@larger' }, '#8FA3C2') + u.duo(400, 500, 380, '“The most?” It says $5,000', 'The right one is $10,000', { on: 6, now: ['6@most'], wait: '@most' }, RED);
    return { s: s, dy: 2, go: each(7, function (n, mv) { put('g10', n >= 3 ? A.GP : off(A.GP, { s: .001, o: undefined })); T.forEach(function (r, i) { put('c10x' + i, n >= 3 ? A.it(i) : off(A.it(i))); if (n === 3) v.move('c10x' + i, mv, v.drop(A.it(i), L(3, '@four') + (3 - i) * 200, 540, 110)); }); if (n === 3) v.move('g10', mv, [[0, Object.assign({}, A.GP, { s: .001 })], [L(3, '@opens'), Object.assign({}, A.GP, { s: .001 }), v.OUT], [L(3, '@opens') + 700, A.GP]]); put('m10', n >= 4 ? MP : off(MP)); if (n === 4) v.move('m10', mv, v.slide(MP, L(4, '@rule'), 700, 240)); if (n === 5) up(mv, 'm10', MP, L(5, '@saw'), 60); }) };
  };
  S[11] = function () {
    var T = [['AutoPay is paused', 'mint'], ['How to turn it off', b.PALE], ['No automatic retry', b.PALE], ['When AutoPay runs', b.PALE]], A = trace(11, 'My payment got returned. Is AutoPay still on?', 'Yes, AutoPay remains active.', T, 0, ['autopay', 'says']), s = A.s;
    s += v.scene(A.h, { on: 0 }, 'c11', CAM) + w.ok(806, 196, { on: 3, wait: '@first' }) + u.duo(830, 134, 354, 'The search: good', 'The right chunk is first', { on: 3, now: ['3@first', '4@search'], wait: '@first' }, '#7FA487') + u.duo(830, 252, 354, 'The fault: the model', 'It read the text badly', { on: 4, now: ['4@model'], wait: '@model' }, RED);
    s += u.duo(400, 500, 372, 'A better rule', 'In the prompt', { on: 5, now: ['5@rule'], wait: '@rule' }, '#BBA7DB') + u.duo(812, 500, 372, 'A stronger model', 'Only for policy questions', { on: 5, now: ['5@stronger'], wait: '@stronger' }, '#BBA7DB') + part(label(1007, 402, 'Two places to repair'), { on: 6, now: ['6@places'], wait: '@places' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { put('g11', n >= 3 ? A.GP : Object.assign({}, A.GP, { s: .001 })); T.forEach(function (r, i) { put('c11x' + i, n >= 3 ? A.it(i) : off(A.it(i))); if (n === 3) v.move('c11x' + i, mv, v.drop(A.it(i), L(3, '@trace') + 300 + (3 - i) * 200, 540, 110)); }); if (n === 3) v.move('g11', mv, [[0, Object.assign({}, A.GP, { s: .001 })], [L(3, '@trace') - 100 > 0 ? L(3, '@trace') - 100 : 0, Object.assign({}, A.GP, { s: .001 }), v.OUT], [L(3, '@trace') + 600, A.GP]]); if (n === 4) up(mv, 'c11x0', A.it(0), L(4, '@text'), 80); }) };
  };

  // step 12: two parts of the page become one
  S[12] = function () {
    var s = '', X = 96, A1 = P(330, 214), A2 = P(330, 318), ONE = P(330, 266), T1 = P(330, 470), base = 520, Z = 3.6, F = [['f12', '94%', 94, 'slate', 870, 'Before', 5, '@ninety'], ['a12', '100%', 100, 'mint', 1060, 'After', 5, '@all']], CP = function (c) { return P(c[4], base - c[2] * Z / 2); };
    s += head(330, 142, 'The help page: cutoff times', { on: 1, wait: 300 }) + v.scene(v.solid('p12', 'Before 8 pm: same day', 400, 78, 'sky', { d: 56, fs: 27, r: 20 }) + v.solid('q12', 'After 8 pm: next day', 400, 78, 'slate', { d: 56, fs: 27, r: 20 }) + v.solid('o12', '<div style="text-align:center;line-height:1.45">The 8 pm cutoff<br><span style="font-size:23px;font-weight:500">Before: same day. After: next day</span></div>', 430, 170, 'blue', { d: 76, fs: 31, r: 30 }) + v.solid('l12', 'Limits', 400, 78, 'slate', { d: 56, fs: 27, r: 20 }) + v.solid('m12', 'The most you can pay at once', 430, 78, 'mint', { d: 56, fs: 27, r: 20 }) + F.map(function (c) { return v.solid(c[0], c[1], 150, c[2] * Z, c[3], { d: 74, fs: 38, r: 24 }); }).join(''), { on: 0 }, 'c12', CAM);
    s += head(330, 402, 'Another part: a clearer title', { on: 4, wait: '@another' }) + head(965, 136, 'The search alone: chunks found', { on: 5, wait: 0 }) + part('<path d="M740,' + (base + 2) + ' H1190" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 5, wait: 0 })) + F.map(function (c) { return head(c[4], base + 42, c[5], { on: 5, wait: c[7] }); }).join('');
    s += part(label(330, 570, 'Two changes, only in the text'), { on: 4, now: ['4@title'], wait: '@title' }) + part(label(965, 610, 'No change in the code'), { on: 6, now: ['6@code'], wait: '@code' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { put('p12', n >= 1 && n < 3 ? A1 : off(A1)); put('q12', n >= 1 && n < 3 ? A2 : off(A2)); put('o12', n >= 3 ? ONE : off(ONE)); if (n === 1) { v.move('p12', mv, v.drop(A1, L(1, '@search'), 600, 80)); v.move('q12', mv, v.drop(A2, L(1, '@two') - 200, 600, 80)); } if (n === 2) { up(mv, 'p12', A1, L(2, '@before'), 60); up(mv, 'q12', A2, L(2, '@after'), 60); }
      if (n === 3) { var a = L(3, '@both'); [['p12', A1], ['q12', A2]].forEach(function (q) { v.move(q[0], mv, [[0, q[1]], [a, q[1], v.IO], [a + 620, ONE], [a + 700, off(ONE)]]); }); v.move('o12', mv, [[0, off(ONE, { s: .8 })], [a + 540, off(ONE, { s: .8 })], [a + 680, Object.assign({}, ONE, { s: .86, z: 40 }), v.OUT], [a + 1200, ONE]]); }
      put('l12', off(T1)); put('m12', n >= 4 ? T1 : off(T1)); if (n === 4 && mv) { var c = L(4, '@title'), way = b.hid([[0, off(T1)], [200, off(T1)], [340, T1], [Math.max(500, c), T1, v.IO], [Math.max(500, c) + 300, Object.assign({}, T1, { z: 60 }), v.IO], [Math.max(500, c) + 900, T1]]); v.move('l12', true, way); v.tint('l12', 'm12', way, Math.max(500, c), 320); }
      F.forEach(function (q) { put(q[0], n >= 5 ? CP(q) : off(CP(q))); if (n === 5) v.move(q[0], mv, v.drop(CP(q), Math.max(100, L(5, q[7]) - 300), 700, 110)); }); }) };
  };

  // step 13: three questions, and the state after each repair
  S[13] = function () {
    var s = '', X = [548, 730, 912, 1094], Y = [236, 340, 444], Q = [['The most I can pay?', 1, 1], ['Paid at 9 pm: late?', 3, 2], ['Is AutoPay still on?', 2, 3]], H = [['Start', '', 1, '@three'], ['Better page', 'Search', 1, '@right'], ['Stronger model', 'Model', 3, '@stronger'], ['One sentence', 'Page', 5, '@sentence']], T = [], id = function (r, c) { return 'k13x' + r + c; };
    // good from column: question 0 from 1, question 1 from 3, question 2 from 2
    Q.forEach(function (q, r) { X.forEach(function (x, c) { T.push([r, c, c >= q[1]]); }); });
    var AT = function (r, c) { return P(X[c], Y[r]); }, WH = function (r, c) { return c === 0 ? [1, '@three', 200 * r] : c === 1 ? (r === 0 ? [1, '@ten', 0] : r === 1 ? [2, '@wrong', 0] : [2, '@wrong', 260]) : c === 2 ? (r === 2 ? [3, '@autopay', 0] : r === 1 ? [4, '@wrong', 0] : [3, '@autopay', 300]) : [5, '@three', 220 * r]; };
    s += H.map(function (h, c) { return head(X[c], 144, h[0], { on: h[2], wait: h[3] }) + (h[1] ? w.txt(X[c], 176, h[1], { on: h[2], wait: h[3] }, { a: 'middle', c: 'k' }) : ''); }).join('') + Q.map(function (q, r) { return part('<rect class="hl" x="90" y="' + (Y[r] - 42) + '" width="330" height="84" rx="18"/><rect class="sheet" x="96" y="' + (Y[r] - 36) + '" width="318" height="72" rx="16"/>' + text(120, Y[r] + 8, q[0], B), KP({ on: 0, now: [['1@ten'], ['2@nine', '4@evening'], ['3@autopay']][r] })); }).join('');
    s += v.scene(T.map(function (t) { return v.solid(id(t[0], t[1]), t[2] ? 'Right' : 'Wrong', 146, 72, t[2] ? 'mint' : v.KIND.hot, { d: 52, fs: 27, r: 20 }); }).join(''), { on: 0 }, 'c13', CAM);
    s += w.ide(96, 510, 1088, 100, 'cutoff-times.md', { on: 5, now: [], wait: 0 }) + w.src(110, 584, 1060, 3, 'So a payment made after 8 pm Eastern on the due date is late.', { on: 5, now: ['5@sentence'], wait: '@writes' }, 'add') + part(label(640, 560, 'No page says it: then you are late'), { on: 4, off: 5, now: ['4@say'], wait: '@say' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { T.forEach(function (t) { var p = AT(t[0], t[1]), h = WH(t[0], t[1]); put(id(t[0], t[1]), n >= h[0] ? p : off(p)); if (n === h[0]) v.move(id(t[0], t[1]), mv, v.drop(p, L(n, h[1]) + h[2], 580, 80)); if (n === 6) up(mv, id(t[0], t[1]), p, L(6, '@repaired') + t[1] * 200, 40); }); }) };
  };

  // step 14: other blocks for the same slot
  S[14] = function () {
    var s = '', HP = P(400, 300), IN = v.on(HP, { x: 0, y: 30, z: 40 }), BL = [['r14', k.signed('reranker', 'Search + reranker', 30), 'mint', 2, '@reranker', 194], ['m14', k.signed('agent', 'Bot that searches again', 30), 'violet', 3, '@searches', 296], ['f14', '<span style="vertical-align:top;display:inline-flex;align-items:center;gap:10px"><svg width="30" height="30" viewBox="-15 -15 30 30" style="overflow:visible;flex:none"><rect x="-15" y="-15" width="30" height="30" rx="7" fill="#fff"/>' + k.logo('langchain', 0, 0, 23) + '</svg>LangChain</span>', 'slate', 4, '@langchain', 398]], AT = function (r) { return P(980, r[5]); };
    s += v.scene(v.solid('h14', '<div style="position:relative;top:-78px">answer(message, user_id)</div>', 430, 230, b.PALE, { d: 110, fs: 29, r: 36 }) + v.solid('b14', 'RAG bot of today', 360, 84, 'blue', { d: 44, fs: 29, r: 22 }) + BL.map(function (r) { return v.solid(r[0], r[1], 372, 78, r[2], { d: 54, fs: 27, r: 20 }); }).join(''), { on: 0 }, 'c14', CAM) + head(980, 136, 'What fits into it', { on: 2, wait: 0 });
    s += w.ar('M776,' + 300 + ' H668', [654, 300], { on: 2, wait: '@reranker' }, GREEN, { a: 180 }) + u.duo(96, 490, 340, 'In', 'Message and user id', { on: 5, now: ['5@message'], wait: '@message' }, '#8FAFE3') + u.duo(470, 490, 340, 'Out', 'Text and note', { on: 5, now: ['5@text'], wait: '@text' }, '#8FAFE3') + u.duo(844, 490, 340, 'Compare', 'The same 21 questions', { on: 6, now: ['6@compare', '6@questions'], wait: '@compare' }, '#7FA487');
    return { s: s, dy: 2, go: each(7, function (n, mv) { put('h14', HP); put('b14', IN); if (n === 1) up(mv, 'b14', IN, L(1, '@function'), 60); BL.forEach(function (r) { put(r[0], n >= r[3] ? AT(r) : off(AT(r))); if (n === r[3]) v.move(r[0], mv, v.slide(AT(r), Math.max(0, L(n, r[4]) - 300), 680, 220)); if (n === 6) up(mv, r[0], AT(r), L(6, '@new') + (r[3] - 2) * 160, 50); }); }) };
  };

  S[15] = function () {
    return { s: u.when([
      ['Is it in your documents?', 'A rule, a price, a limit', 'Yes', 'RAG', 'Search and model', 2, '@documents', 2, '@use', '@rag', GREEN],
      ['Is it a value of one customer?', 'A bill, a balance', 'Yes', 'Read the database', 'No model is needed', 3, '@value', 3, '@read', '@database', NAVY],
      ['Must something happen?', 'A payment', 'Yes', 'Your own code', 'After a yes of the customer', 4, '@happen', 4, '@call', '@customer', NAVY]
    ]) + u.duo(146, 506, 1038, 'Does this question need RAG?', 'Not every question needs it', { on: 1, off: 5, now: ['1@question'], wait: 200 }, '#8DA3C4') + u.duo(146, 506, 1038, 'Nothing fits?', 'A person from the support team', { on: 5, now: ['5@person'], wait: '@nothing' }, '#8FA3C2', 0, { on: 5, wait: '@person' }), dy: 4 };
  };

  S[16] = function () {
    return { s: u.dos([
      ['One function for the bot', 'Then you can change it', 1, '@function', '@function'],
      ['A note for each answer', 'Also for a good one', 2, '@note', '@good'],
      ['Test the search first', 'Quick, with no chat model', 3, '@search', '@quick'],
      ['Keep each wrong answer', 'As a test question', 4, '@wrong', '@test']], [
      ['Change the prompt first', 'Read the trace before', 5, '@prompt', '@trace'],
      ['Trust each source', 'It does not prove the answer', 6, '@trust', '@names'],
      ['Let the message name the user', 'The login does it', 7, '@message', '@user']]), dy: 4 };
  };

  S[17] = function () {
    var s = '', TY = 420, V = [124, 500, 850], BL = [['m17', 'Message', 'sky', 178, 180, 84], ['r17', 'Router', 'slate', 404, 160, 84], ['f17', 'answer()', 'blue', 662, 210, 130], ['b17', 'RAG bot', 'violet', 662, 190, 76]], BP = [P(178, 214), P(404, 214), P(662, 200), P(662, 340)], O = [['t17', 'Text', 'mint', P(960, 164)], ['n17', 'Note', 'mint', P(960, 264)]];
    s += v.scene(BL.map(function (q) { return v.solid(q[0], { Message: 1, Router: 1 }[q[1]] ? k.signed(q[1].toLowerCase(), q[1], 25) : q[1], q[4], q[5], q[2], { d: 62, fs: 28, r: 22 }); }).join('') + O.map(function (q) { return v.solid(q[0], k.signed(q[1] === 'Text' ? 'answer' : 'trace', q[1], 28), 170, 72, q[2], { d: 50, fs: 27, r: 20 }); }).join(''), { on: 0 }, 'c17', CAM) + w.ar('M278,214 H294', [308, 214], { on: 2, wait: '@router' }) + w.ar('M496,214 H532', [546, 214], { on: 3, wait: '@function' }) + [164, 264].map(function (y, i) { return w.ar('M784,' + (190 + i * 24) + ' C820,' + (186 + i * 32) + ' 826,' + y + ' 850,' + y, [864, y], { on: 3, wait: i ? '@note' : '@text' }, GREEN); }).join('');
    s += part(label(1000, 346, 'The trace: search or model?'), { on: 4, now: ['4@trace'], wait: '@trace' }) + part(label(330, 346, 'One line connects the real part'), { on: 7, now: ['7@connect'], wait: '@connect' }) + part(k.paper(96, TY, 1088, 210, 'Your turn: one stub in your project', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Stub', 'Policy', 'Yours', 5, 6, '@stub'], ['What goes in', 'Message, user id', '?', 5, 6, '@in'], ['What comes out', 'Text, note', '?', 5, 6, '@out']].forEach(function (r, i) { s += w.txt(V[i], TY + 100, r[0], { on: r[3], wait: L(5, '@turn') + i * 160 }, { c: 'k' }) + w.txt(V[i], TY + 142, r[1], { on: r[3], wait: L(5, '@turn') + 300 + i * 160 }) + w.txt(V[i], TY + 184, r[2], { on: r[4], wait: r[5] }, i ? { c: 'badt', s: w.bold } : B); });
    return { s: s, dy: 4, go: each(8, function (n, mv) { BL.forEach(function (q, i) { put(q[0], BP[i]); if (n === 1) v.move(q[0], mv, v.drop(BP[i], 100 + i * 180, 620, 100)); }); O.forEach(function (q, i) { put(q[0], n >= 3 ? q[3] : off(q[3])); if (n === 3) v.move(q[0], mv, v.slide(q[3], L(3, i ? '@note' : '@text') - 100, 620, -200)); }); if (n === 2) up(mv, 'r17', BP[1], L(2, '@router'), 60); if (n === 3) { up(mv, 'f17', BP[2], L(3, '@function'), 60); up(mv, 'b17', BP[3], L(3, '@bot'), 60); } }) };
  };
})();
