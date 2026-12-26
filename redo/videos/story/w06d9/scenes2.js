/* Steps 9 to 16: the user of the database, the error, the wrong sum, the test, a table, a picture, which way, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, q9 = k.q9, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, VIO = C.VIO, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw;

  // step 9: a real run on Postgres
  S[9] = function () {
    var s = '', X = 96, W = 1088, ln = function (y, q, op, bad) { return w.cmd(X + 14, y, W - 28, q, op, bad); };
    s += w.term(X, 112, W, 366, 'psql', { on: 0, now: ['1@database'] });
    s += ln(188, 'CREATE ROLE report_bot LOGIN;', { on: 1, now: ['2@user'], wait: '@place' }) + ln(226, 'GRANT SELECT ON v_payments TO report_bot;', { on: 2, now: ['2@right', '2@read'], wait: '@gives' });
    s += ln(280, 'bill=&gt; SELECT sum(amount_usd) FROM v_payments;     ' + yes('(1 row)'), { on: 3, now: ['3@works'], wait: '@tries' }) + ln(332, 'bill=&gt; SELECT card_last4 FROM payment_methods;', { on: 4, now: ['4@card'], wait: '@asks' }) + ln(368, no('ERROR:  permission denied for table payment_methods'), { on: 4, now: ['4@permission'], wait: '@postgres' }, 1) + ln(414, 'bill=&gt; DELETE FROM v_payments;', { on: 5, now: ['5@delete'], wait: '@tries' }) + ln(450, no('ERROR:  permission denied for view v_payments'), { on: 5, now: ['5@same'], wait: '@gets' }, 1);
    s += k.duo(X, 506, 532, 'A rule in the prompt', 'A request: the model can miss it', { on: 6, now: ['6@prompt'], wait: 0 }, CLAY, 0, { on: 6, wait: '@request' }) + k.duo(652, 506, 532, 'A right in the database', 'The model cannot change it', { on: 6, now: ['6@model'], wait: '@model' }, '#7FA487', 0, { on: 6, wait: '@cannot' });
    return { s: s, dy: 0 };
  };

  // step 10: the error alone, then with the names of the columns
  S[10] = function () {
    var s = '', X = 96, W = 1088, ln = function (y, q, op, bad) { return w.cmd(X + 14, y, W - 28, q, op, bad); };
    s += w.term(X, 112, W, 284, 'The tool', { on: 0, now: ['1@database'] });
    s += ln(188, 'try 1   SELECT SUM(amount) FROM v_payments ...', { on: 1, now: ['2@name'], wait: '@queries' }) + ln(226, no('        no such column: amount'), { on: 1, now: ['1@wrong', '2@error'], wait: '@says' }, 1);
    s += ln(280, '+ the real columns: payee, ' + yes('amount_usd') + ', paid_on, status', { on: 4, now: ['4@names'], wait: '@sent' }) + ln(326, 'try 2   SELECT SUM(' + yes('amount_usd') + ') FROM v_payments ...', { on: 4, now: ['4@second'], wait: '@second' }) + ln(364, yes('        466.0'), { on: 4, now: ['4@worked'], wait: '@worked' });
    s += k.duo(X, 422, 532, 'The error alone', '3 tries, and no result', { on: 3, now: ['3@alone'], wait: '@error' }, CLAY, 0, { on: 3, wait: '@three' }) + [0, 1, 2].map(function (i) { return w.no(X + 400 + i * 40, 456, { on: 3, wait: L(3, '@three') + i * 220 }); }).join('');
    s += k.duo(652, 422, 532, 'The error and the names', 'Try 2 brings the sum', { on: 4, now: ['4@columns'], wait: 0 }, '#7FA487', 0, { on: 4, wait: '@worked' }) + w.ok(1144, 456, { on: 4, wait: '@worked' });
    s += w.block(X, 546, 532, 74, 'At most 3 tries', SAND[0], SAND[1], { on: 5, now: ['5@three'], wait: '@tool' }) + w.block(652, 546, 532, 74, 'Then: “I found no answer”', BLUE[0], BLUE[1], { on: 5, now: ['5@says'], wait: '@says' });
    return { s: s, dy: 0 };
  };

  // step 11: one sentence less, and 52 dollars more
  S[11] = function () {
    var s = '', X = [96, 652], W = 532, q = function (j, i, n, h, op) { return w.src(X[j] + 12, 194 + i * 40, W - 24, n, h, op); }, A = { on: 1, wait: 0 }, Z = { on: 2, wait: '@out' };
    s += w.ide(X[0], 112, W, 206, 'With the sentence', { on: 0, now: ['2@sentence'] }) + q(0, 0, 1, kw('SELECT SUM') + '(amount_usd) ...', A) + q(0, 1, 2, kw('WHERE') + ' payee ' + kw('LIKE') + ' ' + st("'%Water%'"), A) + q(0, 2, 3, '  ' + kw('AND') + ' status = ' + st("'POSTED'"), { on: 1, now: ['2@posted'], wait: 0 });
    s += w.ide(X[1], 112, W, 206, 'Without it', { on: 2, now: ['2@out'], wait: '@takes' }) + q(1, 0, 1, kw('SELECT SUM') + '(amount_usd) ...', Z) + q(1, 1, 2, kw('WHERE') + ' payee ' + kw('LIKE') + ' ' + st("'%Water%'"), Z);
    s += w.block(X[0], 342, W, 66, '$466', OK[0], OK[1], { on: 2, wait: 0 }) + k.duo(X[1], 112, W, 'The worst query', 'It runs well, but the number is wrong', { on: 1, off: 2, now: ['1@worst'], wait: '@worst' }, '#C07F6E', 0, { on: 1, off: 2, wait: '@gives' }) + w.block(X[1], 342, W, 66, '$518, and no error', BAD[0], BAD[1], { on: 3, now: ['3@sum', '3@error'], wait: '@five' });
    s += part('<rect class="sheet" x="96" y="434" width="1088" height="190" rx="12"/>' + text(122, 478, 'Two rows of July', B), KP({ on: 4, now: [], wait: 0 })) + w.row(96, 526, 1088, '10 July     City Water     $52', 'FAILED', { on: 4, now: ['4@failed', '5@failed'], wait: '@one' }, { s: w.BAD.s }) + w.row(96, 578, 1088, '12 July     City Water     $52', 'POSTED', { on: 4, now: ['4@paid'], wait: '@paid' }, { s: w.G.s });
    s += w.txt(700, 478, '466 + 52 = 518', { on: 5, now: ['5@both'], wait: '@both' }, w.BAD);
    return { s: s, dy: 0 };
  };

  // step 12: the rows of the model next to the right rows
  S[12] = function () {
    var s = '', X = 96, W = 1088, Y = 226, H = 62, A = [X + 28, X + 640, X + 830, X + 1060], R = [['How much did I pay for water?', '518', '466', 0], ['How many payments failed?', '1', '1', 1], ['My average payment for power?', '69.09', '69.09', 1]];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="262" rx="12"/>' + text(A[0], 156, 'The question', { c: 'k' }) + '<path d="M' + (X + 24) + ',176 H' + (X + W - 24) + '" stroke="#DCE4F1" stroke-width="2"/>', KP({ on: 0, now: ['1@test'] })) + w.txt(A[1], 156, 'The model', { on: 3, now: ['3@runs'], wait: 0 }, { a: 'end', c: 'k' }) + w.txt(A[2], 156, 'Daniel', { on: 2, now: ['2@checked'], wait: '@query' }, { a: 'end', c: 'k' });
    R.forEach(function (r, i) { var y = Y + i * H; s += w.row(X, y, W, r[0], '', { on: 1, now: i ? [] : ['2@questions'], wait: L(1, '@small') + i * 260 }) + w.txt(A[2], y, r[2], { on: 2, wait: L(2, '@checked') + i * 160 }, { a: 'end', s: w.bold }) + w.txt(A[1], y, r[1], { on: 3, wait: L(3, '@runs') + i * 160 }, { a: 'end', s: r[3] ? w.bold : w.BAD.s }) + (r[3] ? w.ok : w.no)(A[3] - 20, y - 8, { on: 3, now: ['4@rows'], wait: L(3, '@rows') + i * 200 }); });
    s += w.txt(X + 28, 412, '... and 9 more', { on: 2, wait: '@twelve' }, { c: 'k' }) + w.txt(1156, 412, 'Compare the rows, not the text', { on: 3, now: ['4@rows'], wait: '@compare' }, { a: 'end', s: w.bold });
    [['Without the sentence', 5, CLAY, '@five'], ['With the sentence', 7, '#4680DB', '@seven']].forEach(function (q, i) { var y = 466 + i * 50; s += w.txt(X, y, q[0], { on: 5, wait: i ? '@with' : 0 }) + part('<rect x="370" y="' + (y - 22) + '" width="432" height="28" rx="8" fill="#EDF1F8"/><rect x="370" y="' + (y - 22) + '" width="' + q[1] * 36 + '" height="28" rx="8" fill="' + q[2] + '"/>' + text(822, y, q[1] + ' of 12', B), KP({ on: 5, now: [], wait: q[3] })); });
    s += w.txt(1184, 492, 'Execution accuracy', { on: 6, now: ['6@execution'], wait: '@called' }, { a: 'end', s: w.bold }) + k.duo(X, 546, 532, 'Support sees the query', 'Next to each number', { on: 7, now: ['7@query'], wait: '@support' }, '#8DA3C4') + k.duo(652, 546, 532, 'Daniel repairs the description', 'And he runs the test again', { on: 7, now: ['7@repairs'], wait: '@daniel' }, '#7FA487');
    return { s: s, dy: 0 };
  };

  // step 13: a row with no header, and with it
  S[13] = function () {
    var s = '', X = 96, W = 1088, cx = [X + 26, X + 330, X + 600, X + 860], HD = ['Customer', 'Up to 10 m³', 'Above 10 m³', 'Fixed fee'], R = [['Household', '$1.80', '$2.60', '$9'], ['Shop', '$2.10', '$2.90', '$15'], ['Farm', '$1.20', '$1.50', '$22']], cells = function (r, y, f) { return r.map(function (c, i) { return text(cx[i], y, c, f); }).join(''); };
    s += w.paper(X, 112, W, 238, 'City Water: prices', '#8DA3C4', { on: 1, now: ['1@table', '5@table'], wait: 0 }) + part(cells(HD, 208, { c: 'k' }), KP({ on: 1, wait: '@prices' })) + R.map(function (r, i) { var y = 250 + i * 40; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 28) + '" width="' + (W - 24) + '" height="38" rx="8"/>' + cells(r, y, i ? {} : B), KP({ on: 1, now: i ? [] : ['2@row'], wait: L(1, '@prices') + (i + 1) * 160 })); }).join('');
    s += t.msg(X, 372, ['What does a household pay above 10 m³?'], { on: 3, now: ['3@question'], wait: '@question' });
    s += w.paper(X, 438, 532, 122, 'One piece: the row alone', CLAY, { on: 2, now: ['2@piece'], wait: '@cuts' }) + part(['Household', '$1.80', '$2.60', '$9'].map(function (c, i) { return text(X + 26 + [0, 190, 310, 430][i], 538, c, B); }).join(''), KP({ on: 2, now: [], wait: '@row' }));
    s += w.paper(652, 438, 532, 122, 'The header and the row', '#7FA487', { on: 4, now: ['4@header'], wait: 0 }) + part([['Above 10 m³', 678, 538], ['$2.60', 860, 538]].map(function (c) { return text(c[1], c[2], c[0], c[0][0] === '$' ? B : { c: 'k' }); }).join(''), KP({ on: 4, now: [], wait: '@header' }));
    s += w.txt(X, 606, '2 of 10 right', { on: 3, now: ['3@two'], wait: '@two' }, w.BAD) + part('<rect x="290" y="584" width="300" height="28" rx="8" fill="#EDF1F8"/><rect x="290" y="584" width="60" height="28" rx="8" fill="' + CLAY + '"/>', KP({ on: 3, wait: '@two' })) + w.txt(652, 606, '10 of 10 right', { on: 4, now: ['4@ten'], wait: '@ten' }, w.G) + part('<rect x="846" y="584" width="300" height="28" rx="8" fill="#7FA487"/>', KP({ on: 4, wait: '@ten' }));
    return { s: s, dy: 0 };
  };

  // step 14: the chart, the empty text, the description
  S[14] = function () {
    var s = '', X = 96, W = 500, U = [12, 11, 13, 14, 14, 17, 20, 18, 15, 14, 12], M = 'JFMAMJJASON', X2 = 720, W2 = 464;
    s += part('<rect class="hl" x="' + (X - 6) + '" y="106" width="' + (W + 12) + '" height="342" rx="16"/><rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="330" rx="12"/>' + text(X + 24, 152, 'Water in each month (m³)', B) + '<path d="M' + (X + 24) + ',396 H' + (X + W - 24) + '" stroke="#C3CAD8" stroke-width="1.4"/>', KP({ on: 0, now: ['1@bill'] }));
    s += U.map(function (u, i) { var x = X + 28 + i * 41; return part('<rect x="' + x + '" y="' + (396 - u * 9.4) + '" width="29" height="' + u * 9.4 + '" rx="6" fill="' + (i === 6 ? '#4680DB' : '#A9C3F0') + '"/>' + text(x + 14.5, 424, M[i], { a: 'middle' }), KP({ on: 1, now: [], wait: L(1, '@chart') + i * 90 })); }).join('');
    s += w.ar('M608,170 H696', [708, 170], { on: 2, wait: '@takes' }, CLAY) + k.duo(X2, 122, W2, 'The text of this page', '0 characters', { on: 2, now: ['2@text'], wait: '@takes' }, CLAY, 0, { on: 2, wait: '@zero' });
    s += w.ar('M608,316 H652', [664, 316], { on: 3, wait: '@model' }) + w.net(726, 306, .6, 'n14', { on: 3, now: ['3@model'], wait: '@model' }, 'Reads images') + w.ar('M790,306 H818', [830, 306], { on: 4, wait: '@writes' }, GREEN) + k.duo(844, 262, 340, 'Its description', 'July: the highest use', { on: 4, now: ['4@writes', '4@sentence'], wait: '@writes' }, '#7FA487', 0, { on: 4, wait: '@july' });
    s += t.msg(X, 502, ['In which month did I use the most water?'], { on: 5, now: ['5@question'], wait: '@question' }) + w.ar('M' + (X + 560) + ',526 H1012 V384', [1012, 372], { on: 5, wait: '@finds' }, GREEN, { a: -90 }) + w.block(X, 570, 532, 60, 'You used the most water in July', OK[0], OK[1], { on: 5, now: ['5@chart'], wait: '@chart' });
    s += part(k.small(1184, 612, 'qwen3.5:4b, a real run on an example chart', 'end'), KP({ on: 4, wait: '@writes' }));
    return { s: s, dy: 0, go: { 3: function (mv) { k.pulse('n14', mv, [L(3, '@model')]); } } };
  };

  S[15] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 248, 380], P = [['A sentence on a page?', 'Such as a rule', 'Search the texts', 'As your bot does now', 2, '@sentence', '@search', '@texts', '#8DA3C4'], ['A total, a count, a status?', 'It needs each row', 'Text to SQL', 'The model writes a query', 3, '@total', '@let', '@query', '#7FA487'], ['In a chart or a scan?', 'It has no text', 'Describe it first', 'Then search the description', 4, '@chart', '@describe', '@search', '#8DA3C4']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@way') + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: i ? r[4] : 1, now: [r[4] + r[5]], wait: i ? 0 : '@question' }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], {}, { on: r[4], wait: r[7] }); });
    s += part('<rect class="sheet" x="96" y="506" width="1088" height="112" rx="12"/>', KP({ on: 5, now: [], wait: 0 })) + w.txt(124, 572, 'The same report each week:', { on: 5, now: ['5@report'], wait: '@report' }, B) + w.txt(470, 572, 'write the query yourself, and save it. No model.', { on: 5, now: ['5@save'], wait: '@write' });
    return { s: s, dy: 2 };
  };

  S[16] = function () {
    return { s: k.dos([
      ['Show a view, not the tables', 'It hides what is private', 2, '@show', '@hides'],
      ['Give the tool its own user', 'It can only read', 3, '@give', '@only'],
      ['Send the real column names', 'With the error', 4, '@send', '@error'],
      ['Show the query', 'A person can check it', 5, '@show', '@check']], [
      ['Let the model add numbers', 'The database adds the rows', 6, '@let', '@database'],
      ['Trust a query because it runs', 'A wrong sum gives no error', 7, '@trust', '@wrong'],
      ['Put safety into the prompt', 'Use code and the database', 8, '@put', '@code'],
      ['Cut a row from its header', 'Numbers need their names', 9, '@cut', '@names']]), dy: 2 };
  };
})();
