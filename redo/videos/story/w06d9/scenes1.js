/* Steps 2 to 6: the weekly question of support, the archive (one time), what stands for what, the three parts of the tool, what the model must see */
(function () {
  var k = KIT, S = k.S, t = k.w, q9 = k.q9, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };

  S[2] = function () {
    var s = '', X = 330, W = 854;
    s += w.who('Daniel', 190, 330, 1.8, { on: 0, now: ['1@daniel', '3@he', '5@daniel'] });
    s += w.win(X, 112, W, 176, 'Support team', 'chat', { on: 1, now: ['1@support'], wait: '@each' }) + t.msg(X + 24, 176, ['How much did this customer pay for water?'], { on: 1, now: ['2@pay'], wait: '@writes' }) + t.msg(X + 24, 230, ['How many payments failed in July?'], { on: 2, now: ['2@july'], wait: '@failed' }) + t.msg(X + W - 116, 176, ['$466'], { on: 3, now: ['3@number'], wait: '@sends' }, { fill: '#DCE5F4' });
    s += w.ide(X, 312, W, 124, 'by_hand.sql', { on: 3, now: ['3@query'], wait: 0 }) + w.src(X + 12, 394, W - 24, 1, kw('SELECT SUM') + '(amount_cents) ' + kw('FROM') + ' payments ' + kw('WHERE') + ' ...', { on: 3, now: ['3@hand'], wait: '@query' });
    s += k.duo(X, 460, 415, 'The help bot', 'It takes the 4 closest texts', { on: 4, now: ['4@bot'], wait: '@bot' }, CLAY, 0, { on: 4, wait: '@four' }) + w.no(X + 380, 492, { on: 4, wait: '@cannot' });
    s += k.duo(X + 439, 460, 415, 'The new tool', 'It asks the database', { on: 5, now: ['5@tool'], wait: '@small' }, '#7FA487', 0, { on: 5, wait: '@reads' }) + w.ok(X + 819, 492, { on: 5, wait: '@database' }) + w.txt(X, 602, 'Normal words in, a number out', { on: 5, now: ['5@words'], wait: '@asks' }, B);
    return { s: s, dy: 2 };
  };

  // step 3: the letters at home, the archive, and the count
  S[3] = function () {
    var s = '', H = q9.H, A = q9.A, X = 650, Y = 230, TONE = ['brick', 'sand', 'olive', 'blue'], i, OFF = 5;
    s += q9.home({ on: 0 }) + q9.letters({ on: 2, now: ['2@letters'], wait: '@letters' }) + q9.man(H, -16, -8, k.CAST.Daniel, { on: 0, off: '4@daniel', now: ['1@daniel', '2@he'] }) + q9.man(H, -16, -8, k.CAST.Daniel, { on: 5, now: ['5@he'], wait: 0 }) + t.tag('Daniel', 170, 616, o(0, 0, ['1@daniel'], '4@daniel')) + t.tag('Daniel', 170, 616, o(5, 0, [])) + t.tag('4 letters', 400, 616, o(2, '@letters', ['2@letters', '2@four']));
    s += part(label(0, 150, 'How many houses?', null, { left: 830 }), { on: 1, off: 3, now: ['1@many'], wait: '@many' }) + q9.road(X, Y, { on: 1, off: 3, wait: '@street' }) + [2, 5, 8, 11].map(function (j, m) { return q9.house(X, Y, j, undefined, { on: 2, off: 3, now: ['2@house'], wait: L(2, '@names') + m * 200 }); }).join('');
    s += q9.room({ on: 3, off: OFF, now: ['3@archive'], wait: 0 }, { book: 1 }) + t.tag('City archive', 740, 616, o(3, 0, ['3@archive'], OFF)) + part(label(0, 140, 'The street book', q9.at(A, 17, 66, 64), { left: 974 }), { on: 3, off: OFF, now: ['3@book'], wait: '@book' }) + q9.clerkGo('c3k', { on: 3, off: OFF, now: ['4@archivist'], wait: 0 }) + q9.desk({ on: 3, off: OFF, wait: 0 }, {});
    // Daniel stands at the counter: he writes the slip, it goes to the archivist, and she brings the copy from the shelf
    s += q9.daniel({ on: 4, off: OFF, now: ['4@daniel'], wait: '@daniel' }, { pose: 'type' }) + q9.slipGo('c3s', { on: 4, off: OFF, now: [], wait: '@writes' }) + q9.copyGo('c3c', { on: 4, off: OFF, now: ['4@copy'], wait: '@she' });
    s += t.tag('No visitors at the shelves', 1020, 616, o(3, '@visitors', ['3@visitors'], 4)) + t.tag('She reads the slip first', 1020, 616, o(4, '@first', ['4@first'], OFF));
    s += q9.road(X, Y, { on: 5, wait: 0 }); for (i = 13; i >= 0; i--) s += ''; for (i = 0; i < 14; i++) s += q9.house(X, Y, i, undefined, { on: 5, now: ['5@houses'], wait: L(5, '@counts') + i * 90 });
    s += part(label(0, 150, '14 houses', null, { left: 900 }), { on: 5, now: ['5@fourteen'], wait: '@fourteen' });
    var E = 'ease-in-out', sub = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; }, hand = sub(q9.at(A, -9, -38, 50), q9.at(A, -2, -6, 36.8)), shelf = sub(q9.at(A, 16, 44), q9.at(A, 22, 20)), book = sub(q9.at(A, 16, 34, 44), q9.at(A, 26, -6, 36.6));
    return { s: s, go: { 4: function (mv) {
      var a = L(4, '@slip', 0), b = L(4, '@first', 0) + 400, c = L(4, '@brings', 0);
      k.fly('c3s', mv, [[0, hand, 1], [a, hand, 1, E], [a + 800, [0, 0], 1]]); k.fly('c3k', mv, [[0, [0, 0], 1], [b, [0, 0], 1, E], [b + 600, shelf, 1], [c, shelf, 1, E], [c + 650, [0, 0], 1]]); k.fly('c3c', mv, [[0, book, 1], [c, book, 1, E], [c + 800, [0, 0], 1]]);
    } } };
  };

  S[4] = function () {
    var s = '', Q = [['The four letters', 'Only some houses', 'The texts of a search', 'Only some rows', 1, '@letters', '@search', 'find'], ['The street book', 'Every house', 'The database', 'Every row', 1, '@street', '@database', 'database'], ['The request slip', 'It asks for one book', 'The query', 'It asks for some rows', 2, '@slip', '@query', 'request'], ['The archivist', 'She reads the slip first', 'The check in the code', 'It reads the query first', 2, '@archivist', '@code', 'source']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duoI(q[7], 726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }); });
    s += w.block(150, 556, 490, 66, 'Daniel counts the houses himself', SAND[0], SAND[1], { on: 3, now: ['3@counted'], wait: '@daniel' }) + w.block(656, 556, 490, 66, 'The database counts and adds for you', OK[0], OK[1], { on: 4, now: ['4@adds'], wait: '@database' });
    return { s: s, dy: 0 };
  };

  // step 5: write, check and run, answer
  S[5] = function () {
    var s = '', X = [96, 480, 864], W = 320, Q = [['Write', 'The model', 1, '@model', '@writes'], ['Check and run', 'Your code', 3, '@code', '@checks'], ['Answer', 'The model', 4, '@model', '@writes']];
    Q.forEach(function (q, i) { s += k.num(X[i] + 16, 126, i + 1, { on: 1, wait: L(1, '@three') + i * 220 }) + k.duoI(i === 1 ? 'source' : 'llm', X[i], 158, W, q[0], q[1], { on: q[2], now: [q[2] + q[3]].concat(i === 1 ? ['5@code'] : ['5@model']), wait: i ? 0 : '@first' }) + (i ? w.ar('M' + (X[i] - 54) + ',205 H' + (X[i] - 24), [X[i] - 12, 205], { on: q[2], wait: 0 }) : ''); });
    s += t.msg(X[0], 284, ['How much for water?'], { on: 1, now: ['1@question'], wait: '@question' }) + w.chip(X[0], 372, W, 'SELECT SUM(...) ...', { on: 1, now: ['1@query', '2@sql'], wait: '@query' }) + w.txt(X[0], 430, 'Text to SQL', { on: 2, now: ['2@text'], wait: '@called' }, B);
    s += w.ok(X[1] + 16, 302, { on: 3, wait: '@checks' }) + w.txt(X[1] + 44, 310, 'One read request?', { on: 3, wait: '@checks' }) + w.ar('M640,332 V392', [640, 404], { on: 3, wait: '@runs' }, NAVY, { a: 90 }) + part('<rect class="hl" x="580" y="418" width="120" height="120" rx="27"/>' + k.known('database', 640, 478, 104) + label(640, 566, 'Database'), KP({ on: 3, now: ['2@database', '4@database'], wait: '@runs' }));
    s += w.ar('M710,478 C790,478 800,360 852,330', [862, 324], { on: 4, wait: '@number' }, GREEN, { a: -30 }) + w.block(X[2], 284, 130, 66, '466', OK[0], OK[1], { on: 4, now: ['4@number'], wait: '@number' }) + t.msg(X[2], 384, ['$466 for water.'], { on: 4, now: ['4@sentence'], wait: '@sentence' }, { fill: '#fff' });
    s += w.ok(X[0] + 14, 520, { on: 5, wait: '@never' }) + w.txt(X[0] + 42, 528, 'The model never', { on: 5, now: ['5@never'], wait: '@never' }, B) + w.txt(X[0] + 42, 562, 'touches the database', { on: 5, wait: '@database' }, B) + k.duo(X[2], 474, W, 'It only writes a text', 'Your code decides', { on: 5, now: ['5@text'], wait: '@writes' }, '#8DA3C4', 0, { on: 5, wait: '@decides' });
    return { s: s, dy: 2 };
  };

  // step 6: the real table, the view, the description
  S[6] = function () {
    var s = '', X = 96, W = 440, R = 640, RW = 544, row = function (y, a, b, op, f) { return w.row(X, y, W, a, b, op, f); };
    s += w.paper(X, 112, W, 214, 'The real table', CLAY, { on: 1, now: ['1@tables', '2@real'], wait: 0 }) + row(214, 'customer', 'C-17, C-18 ...', { on: 1, now: ['3@customer'], wait: '@tables' }) + row(258, 'amount_cents', '3800', { on: 1, wait: L(1, '@tables') + 200 }) + row(302, 'method, status ...', '', { on: 1, wait: L(1, '@tables') + 400 }) + w.no(X + W - 34, 146, { on: 2, wait: '@not' });
    s += w.ar('M' + (X + 220) + ',338 V366', [X + 220, 378], { on: 2, wait: '@view' }, NAVY, { a: 90 }) + w.paper(X, 392, W, 232, 'The view: v_payments', '#7FA487', { on: 2, now: ['2@view', '3@view'], wait: '@makes' }) + w.row(X, 494, W, 'Only customer', 'C-17', { on: 3, now: ['3@code'], wait: '@one' }) + w.row(X, 540, W, 'payee', 'City Water', { on: 4, now: ['4@payee'], wait: '@names' }) + w.row(X, 586, W, 'amount_usd', '38.00', { on: 4, now: ['4@amount'], wait: '@amount' });
    s += w.ar('M548,230 H616', [628, 230], { on: 1, wait: '@description' }, NAVY) + w.ide(R, 112, RW, 330, 'What the model gets', { on: 1, now: ['1@description'], wait: '@sends' }) + w.src(R + 12, 194, RW - 24, 1, '- v_payments', { on: 1, now: ['2@view'], wait: '@description' });
    s += w.src(R + 12, 236, RW - 24, 2, '  payee, amount_usd, paid_on, status', { on: 4, now: ['4@names'], wait: '@names' }) + w.src(R + 12, 278, RW - 24, 3, '  payee: ' + st('"City Water", "City Power"'), { on: 5, now: ['5@values'], wait: '@values' }) + w.src(R + 12, 320, RW - 24, 4, '  status: ' + st('"POSTED", "FAILED"'), { on: 5, now: ['5@values'], wait: L(5, '@values') + 200 }) + w.src(R + 12, 374, RW - 24, 5, '  ' + kw('One row per payment attempt.'), { on: 6, now: ['6@row'], wait: '@sentence' }) + w.src(R + 12, 414, RW - 24, 6, '  ' + kw('Only POSTED ones moved money.'), { on: 6, now: ['6@posted'], wait: '@only' });
    s += k.duo(R, 474, RW, 'The code picks the customer', 'Never the model, and never the question', { on: 3, now: ['3@code'], wait: '@code' }, '#8DA3C4', 0, { on: 3, wait: '@never' });
    return { s: s, dy: 2 };
  };
})();
