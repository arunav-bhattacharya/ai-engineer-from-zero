/* Steps 8 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.q9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, bold = t.bold, keep = t.keep, KP = t.KP, K = k.tok.k, G = k.tok.s, DARK = '#8E4636';
  var mono = function (x, y, q, c) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (c ? ' style="fill:' + c + '"' : '') + '>' + q + '</text>'; };
  var tick = function (x, y, o) { return keep(k.tick(x, y), o); }, xm = function (x, y, o) { return keep(k.xmark(x, y), o); };

  // step 8: the rules of the archive
  S[8] = function () {
    var s = '', X = 96, W = 440, R = [['1', 'One clear request', '2@clear', '@clear'], ['2', 'Closed files stay closed', '3@closed', '@closed'], ['3', 'Copies, not the originals', '4@copies', '@copies'], ['4', 'A few books at one time', '5@few', '@few']];
    s += t.room({ on: 0, now: ['6@protect'] }, { book: 1 }) + t.clerk({ on: 0, now: ['2@archivist'] }) + t.desk({ on: 0 }, { slip: 1 }) + t.desk({ on: 4, wait: '@copies' }, { slip: 1, copies: 1 }) + t.daniel({ on: 0, now: ['4@daniel', '5@he'] }) + t.tag(t.A, 'Daniel', -22, -40, 700, { on: 0, now: ['4@daniel', '5@he'] });
    s += part(label(0, 158, 'Archivist', t.at(t.A, 22, 20, 74), { left: 1000 }), { on: 2, off: '4@original', now: ['2@archivist'], wait: '@archivist' }) + part(label(0, 140, 'The original stays', t.at(t.A, 17, 66, 64), { left: 974 }), { on: 4, now: ['4@original'], wait: L(4, '@original', 0) + 500 });
    s += keep(text(X, 154, 'What the archivist checks', B), { on: 0 });
    s += R.map(function (r, i) { var y = 178 + i * 92; return t.block(X, y, W, 70, r[1], '#8DA3C4', { on: i + 2, now: [r[2], '6@rules'], wait: r[3] }) + tick(X + W - 34, y + 35, { on: i + 2, wait: L(i + 2, r[3], 0) + 500 }); }).join('');
    return { s: s };
  };

  // step 9: four walls between the query and the database
  S[9] = function () {
    var s = '', X = [348, 516, 684, 852], y0 = 214, h = 210, R = [['Check', 'code reads', 'the query', '@code', '3@first', 3], ['Read-only', 'no change', 'is possible', '@connection', '4@second', 4], ['List', 'only the', 'named views', '@list', '5@third', 5], ['Limit', '2 seconds,', '50 rows', '@limit', '6@fourth', 6]], my = 319;
    s += part('<rect class="card" x="96" y="' + (my - 34) + '" width="150" height="68" rx="10"/>' + text(171, my + 8.2, 'Query', { a: 'middle', s: bold }), { on: 0, now: ['1@query', '2@query', '3@query'] });
    s += t.db(1096, my, { on: 0, now: ['2@database'] });
    s += part(label(171, 226, 'Can be bad'), { on: 1, off: 3, now: ['1@bad'], wait: '@bad' });
    s += R.map(function (r, i) {
      var x = X[i], c = '#C9D3E6', b = '', j, q; for (j = 0; j < 7; j++) { q = y0 + j * 30; b += '<path d="M' + x + ',' + q + ' H' + (x + 64) + ' M' + (x + (j % 2 ? 20 : 42)) + ',' + q + ' v30" stroke="#8DA3C4" stroke-width="1.2"/>'; }
      return part('<rect class="hl" x="' + (x - 9) + '" y="' + (y0 - 9) + '" width="82" height="' + (h + 18) + '" rx="12"/><rect x="' + x + '" y="' + y0 + '" width="64" height="' + h + '" rx="7" fill="' + c + '" stroke="#6E86AB" stroke-width="1.6"/>' + b + '<rect x="' + (x - 2) + '" y="' + (my - 24) + '" width="68" height="48" fill="#FBFAF7"/><path d="M' + x + ',' + (my - 24) + ' h64 M' + x + ',' + (my + 24) + ' h64" stroke="#6E86AB" stroke-width="1.6"/>', { on: 2, now: [r[4]], cls: 'keep', wait: L(2, '@walls') + i * 220 })
        + part(label(x + 32, 168, 'Wall ' + (i + 1)), { on: 2, now: [r[4]], wait: L(2, '@walls') + i * 220 }) + keep(text(x + 32, 468, r[0], { a: 'middle', s: bold }) + text(x + 32, 500, r[1], { a: 'middle' }) + text(x + 32, 530, r[2], { a: 'middle' }), { on: r[5], wait: r[3] });
    }).join('');
    // the way of a good query, one piece for each wall
    var P = [[258, 386], [396, 554], [564, 722], [732, 890], [900, 1030]];
    s += P.map(function (p, i) { return part(arrow('M' + p[0] + ',' + my + ' H' + (p[1] - 12), [p[1], my], GREEN), { on: Math.min(6, i + 2 + (i ? 0 : 0)), cls: 'draw keep', wait: i === 0 ? '@query' : i === 4 ? '@fifty' : ['@accepts', '@change', '@open'][i - 1] }); }).join('');
    s += t.small(96, 612, 'The four walls of the lab program of this lesson', { on: 2, wait: '@walls' });
    return { s: s };
  };

  // step 10: three bad queries and the real messages
  S[10] = function () {
    var s = '', X = 96, X2 = 700, Y = [212, 356, 500], R = [['Delete payments', K('DELETE FROM') + ' payments', 'Wall 2: read-only', 'attempt to write', 'a readonly database', 3, '@delete', '@stopped', '3@first', '3@connection'], ['Card numbers', K('SELECT') + ' card_number', 'Wall 3: the list', 'access to payment_cards', '.card_number is prohibited', 4, '@card', '@table', '4@second', '4@list'], ['A query without end', K('FROM') + ' v_payments, v_payments, …', 'Wall 4: the limit', 'interrupted', 'after 2.00 seconds', 5, '@large', '@limit', '5@third', '5@limit']];
    s += keep(text(X, 140, 'Bad query', B) + text(X2, 140, 'What stopped it', B), { on: 0 });
    s += [0, 1, 2].map(function (i) { return part('<rect x="' + X + '" y="' + (Y[i] - 44) + '" width="470" height="112" rx="10" fill="none" stroke="#C3CAD8" stroke-width="1.5" stroke-dasharray="7 7"/>', { on: 0, off: R[i][5] + R[i][6], cls: 'keep' }); }).join('');
    s += R.map(function (r, i) { var y = Y[i], q = { on: r[5], wait: r[6] }; return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 50) + '" width="482" height="124" rx="14"/><rect class="sheet" x="' + X + '" y="' + (y - 44) + '" width="470" height="112" rx="10"/>' + text(X + 24, y, r[0], B) + mono(X + 24, y + 40, r[1]), Object.assign({ now: [r[8]], cls: 'keep' }, q))
      + part(arrow('M580,' + (y + 12) + ' H672', [684, y + 12], RED), { on: r[5], cls: 'draw keep', wait: r[7] })
      + part('<rect class="hl hbad" x="' + (X2 - 6) + '" y="' + (y - 50) + '" width="492" height="124" rx="14"/><rect x="' + X2 + '" y="' + (y - 44) + '" width="480" height="112" rx="10" fill="#fff" stroke="' + RED + '" stroke-width="1.6"/>' + text(X2 + 24, y - 14, r[2], B) + text(X2 + 24, y + 19, r[3]) + text(X2 + 24, y + 48, r[4]), { on: r[5], now: [r[9], '6@walls'], cls: 'keep', wait: r[7] }); }).join('');
    s += t.small(X, 622, 'Real messages of SQLite. Off in the tests: walls 1 and 3, then wall 1, then wall 1', { on: 2, wait: '@switched' });
    return { s: s };
  };

  // step 11: the slip comes back
  S[11] = function () {
    var s = '', X = 96;
    s += t.room({ on: 0 }, { book: 1 }) + t.clerk({ on: 0, now: ['2@archivist', '6@archivist'] }) + t.desk({ on: 0 }, {}) + t.desk({ on: 1, wait: '@copies' }, { slip: 1 }) + t.daniel({ on: 0, now: ['1@daniel', '3@daniel', '4@he'] }) + t.tag(t.A, 'Daniel', -22, -40, 700, { on: 0, now: ['1@daniel', '3@daniel', '4@he'] });
    s += t.slip(X, 112, 'S-14', 'Daniel', { on: 1, off: '4@writes', now: ['1@number'], wait: '@copies' }) + part(label(0, 292, 'No book has this number', null, { left: X }), { on: 2, off: '4@writes', now: ['2@no', '3@wrong'], wait: '@no' }) + part(arrow('M604,190 H460', [448, 190], RED, { a: 180 }), { on: 2, off: '4@writes', cls: 'draw keep', wait: '@back' });
    s += t.slip(X, 112, 'S-214', 'Daniel', { on: 4, now: ['4@right'], wait: L(4, '@writes', 0) + 400 }) + tick(X + 298, 206, { on: 4, wait: '@number' });
    s += t.slip(X, 338, 'S-241', 'Daniel', { on: 5, now: ['5@wrong'], wait: '@wrong' }) + part(label(0, 518, 'This number exists', null, { left: X }), { on: 5, now: ['5@exists'], wait: '@exists' });
    s += part(arrow('M604,416 H460', [448, 416], NAVY, { a: 180 }), { on: 6, cls: 'draw keep', wait: '@brings' }) + part(label(0, 572, 'The book of another street', null, { left: X }), { on: 6, now: ['6@book'], wait: '@book' });
    return { s: s };
  };

  // step 12: the error goes back to the model
  S[12] = function () {
    var s = '', MX = 196, DX = 1092, x0 = 320, x1 = 978, mid = 649, Y = [150, 238, 378, 466], up = function (y, c, back, o) { return part(back ? arrow('M' + x1 + ',' + y + ' H' + (x0 + 12), [x0, y], c, { a: 180 }) : arrow('M' + x0 + ',' + y + ' H' + (x1 - 12), [x1, y], c), Object.assign({ cls: 'draw keep' }, o)); };
    var chip = function (y, q, c, o) { var w = q.length * 13.8 + 36; return part('<rect class="hl" x="' + (mid - w / 2 - 6) + '" y="' + (y - 29) + '" width="' + (w + 12) + '" height="58" rx="13"/><rect x="' + (mid - w / 2) + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="9" fill="#fff" stroke="' + c + '" stroke-width="1.6"/>' + mono(mid - w / 2 + 18, y + 8, q, c === RED ? DARK : null), KP(o)); };
    s += k.brain(MX, 316, 1.1, 'q12n', { on: 0, now: ['2@model', '4@model'] }) + t.db(DX, 320, { on: 0, now: ['3@database', '5@database'] });
    s += part(label(MX, 498, 'Old column name'), { on: 2, off: 4, now: ['2@old'], wait: '@old' });
    s += up(Y[0], NAVY, 0, { on: 3, wait: '@query' }) + chip(Y[0], 'SUM(amount)', '#C3CAD8', { on: 3, now: ['3@amount'], wait: '@query' });
    s += up(Y[1], RED, 1, { on: 3, wait: '@database' }) + chip(Y[1], 'no such column: amount', RED, { on: 3, now: ['3@no', '4@error'], wait: '@database' });
    s += part(label(mid, 308, 'Real names: payee, amount_usd, …'), { on: 4, now: ['4@real'], wait: '@real' });
    s += up(Y[2], NAVY, 0, { on: 5, wait: '@query' }) + chip(Y[2], 'SUM(amount_usd)', '#C3CAD8', { on: 5, now: ['5@right'], wait: '@query' });
    s += up(Y[3], GREEN, 1, { on: 5, wait: '@database' }) + chip(Y[3], '466.0', GREEN, { on: 5, now: ['5@sum'], wait: '@database' });
    s += keep(text(320, 574.2, 'Tries', B), { on: 3, wait: '@query' }) + [['bad', 3, '@no'], ['ok', 5, '@sum'], ['off', 6, '@three']].map(function (q, i) { return keep(k.cell(420 + i * 56, 566, q[0]), { on: q[1], wait: q[2] }); }).join('') + part(label(0, 566, 'At most three', null, { left: 590 }), { on: 6, now: ['6@three'], wait: '@three' });
    s += t.small(96, 632, 'Real run of qwen3.5:4b, the queries are cut to one part', { on: 3, wait: '@query' });
    return { s: s, go: { 4: function (mv) { k.pulse('q12n', mv, [L(4, '@model')]); } } };
  };

  // step 13: no error and a wrong sum
  S[13] = function () {
    var s = '', X = 96, W = 500, X2 = 664, W2 = 516, H = 46, bar = function (y, v, n, c, o) { var w = v * .62; return part('<rect class="bar" x="' + (X2 + 96) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="6"/>' + text(X2 + 80, y + 8.2, n, { a: 'end' }) + text(X2 + 96 + w + 14, y + 8.2, '$' + v, B), KP(o)); };
    s += keep(k.paper(X, 112, W, 124, 'The short description', '#8DA3C4'), { on: 0 }) + part(k.hi(X + 12, 204, W - 24) + text(X + 26, 212.2, 'A row', { c: 'k' }) + text(X + 110, 212.2, 'One row per payment.'), { on: 2, now: ['2@one'], cls: 'keep', wait: '@row' });
    s += k.code(X, 262, W, 'The new query', [[K('SELECT SUM') + '(amount_usd)', ['3@sum']], [K('FROM') + ' v_payments', []], [K('WHERE') + ' payee ' + K('LIKE') + ' ' + G("'%Water%'"), []], ['  ' + K('AND') + ' paid_on >= ' + G("'2026-01-01'"), []]], { on: 3, wait: 0, step: 90, rows: H });
    s += part(label(0, 572, 'No line about the status', null, { left: X }), { on: 3, now: ['3@status'], wait: '@status' });
    s += keep(text(X2, 140, 'Sum of the water payments', B), { on: 0 }) + bar(184, 466, 'True', GREEN, { on: 0 }) + bar(238, 518, 'Query', RED, { on: 3, now: ['3@five'], wait: '@five' });
    s += keep(k.paper(X2, 296, W2, 186, 'Two payments in July', '#A06353'), { on: 4, wait: '@july' }) + t.line(X2, 390, W2, '10 July, FAILED', '$52', { on: 4, now: ['4@failed', '5@both'], wait: '@failed' }) + t.line(X2, 444, W2, '12 July, POSTED', '$52', { on: 4, now: ['4@paid', '5@one'], wait: '@paid' });
    s += t.lab(X2, 528, 'Added two times', { on: 5, now: ['5@both'], wait: '@both' }) + t.lab(X2 + 246, 528, '$52 too much', { on: 5, now: ['5@moved'], wait: '@moved' });
    s += keep(k.tick(X2 + 12, 588) + text(X2 + 36, 596.2, 'Walls'), { on: 6, wait: '@wall' }) + keep(k.tick(X2 + 142, 588) + text(X2 + 166, 596.2, 'No error'), { on: 6, wait: '@error' }) + keep(k.xmark(X2 + 306, 588) + text(X2 + 328, 596.2, 'Right sum'), { on: 6, wait: L(6, '@error') + 500 });
    s += t.small(X, 632, 'Real query of qwen3.5:4b, its end date is left out', { on: 3, wait: 300 });
    return { s: s };
  };

  // step 14: twelve questions, two queries for each, and the score
  S[14] = function () {
    var s = '', X = 96, W = 574, X2 = 710, ok0 = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0], ok1 = [1, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1], cells = function (y, a, o) { return a.map(function (v, i) { return keep(k.cell(X2 + 20 + (i % 6) * 48, y + Math.floor(i / 6) * 48, v ? 'ok' : 'bad'), Object.assign({}, o, { wait: L(o.on, o.wait) + i * 60 })); }).join(''); };
    s += keep(text(X, 140, 'One question of the test', B), { on: 0 }) + t.block(X, 160, W, 62, 'How many water payments did I make this year?', NAVY, { on: 0, now: ['2@questions'] });
    s += t.block(X, 262, 240, 62, 'Correct query', GREEN, { on: 2, now: ['2@correct'], wait: '@correct' }) + t.block(X + 334, 262, 240, 62, 'Model query', '#8DA3C4', { on: 3, now: ['3@both'], wait: '@both' });
    s += part(arrow('M216,334 V384', [216, 396], GREEN, { a: 90 }) + arrow('M550,334 V384', [550, 396], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@both' });
    s += t.block(X, 406, 240, 62, '11', GREEN, { on: 3, now: ['3@rows'], wait: '@rows' }, { b: 1 }) + t.block(X + 334, 406, 240, 62, '12', RED, { on: 3, now: ['3@rows'], wait: '@rows' }, { b: 1 }) + keep(k.cross(383, 437, RED), { on: 3, wait: L(3, '@rows') + 500 });
    s += t.lab(X, 528, 'Compare the rows, not the text', { on: 3, now: ['3@compare', '4@different'], wait: '@compare' });
    s += keep(text(X2, 140, 'Short description', B), { on: 5, wait: '@twelve' }) + cells(178, ok0, { on: 5, wait: '@twelve' }) + part(label(0, 202, '5 of 12', null, { left: X2 + 330 }), { on: 5, now: ['5@five'], wait: '@five' });
    s += keep(text(X2, 332, 'With the sentence about POSTED', B), { on: 6, wait: 0 }) + cells(370, ok1, { on: 6, wait: '@posted' }) + part(label(0, 394, '7 of 12', null, { left: X2 + 330 }), { on: 6, now: ['6@seven'], wait: '@seven' });
    s += t.lab(X2, 528, 'Execution accuracy', { on: 7, now: ['7@execution'], wait: '@execution' });
    s += t.small(X, 632, 'Real runs of qwen3.5:4b on 12 questions about the example payments', { on: 5, wait: '@twelve' });
    return { s: s };
  };

  // step 15: a table on a page
  S[15] = function () {
    var s = '', X = 96, W = 590, xs = [X + 24, X + 184, X + 314, X + 446], X2 = 730, H = ['Customer', 'Up to 10', 'Above 10', 'Per month'], R = [['Household', '$1.80', '$2.60', '$9'], ['Shop', '$2.10', '$2.90', '$15'], ['Farm', '$1.20', '$1.50', '$22']], rw = function (r) { return r.map(function (q, j) { return text(xs[j], 0, q); }).join(''); };
    s += keep(text(X, 134, 'Page of the water company: price for 1 m³', B) + '<rect class="sheet" x="' + X + '" y="150" width="' + W + '" height="208" rx="10"/><path d="M' + X + ',202 H' + (X + W) + ' M' + X + ',254 H' + (X + W) + ' M' + X + ',306 H' + (X + W) + ' M' + (X + 168) + ',150 V358 M' + (X + 298) + ',150 V358 M' + (X + 430) + ',150 V358" stroke="#C3CAD8" stroke-width="1.4"/><g transform="translate(0 184)">' + H.map(function (q, j) { return text(xs[j], 0, q, B); }).join('') + '</g>' + R.map(function (r, i) { return '<g transform="translate(0 ' + (236 + i * 52) + ')">' + rw(r) + '</g>'; }).join(''), { on: 0 });
    s += part(arrow('M' + (X + 280) + ',368 V408', [X + 280, 420], NAVY, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@takes' });
    s += keep(k.paper(X, 430, W, 172, 'Text of the page', '#8793AC'), { on: 3, wait: '@text' }) + part(k.hi(X + 12, 520, W - 24) + mono(X + 26, 528, 'Household $1.80 $2.60 $9'), { on: 3, now: ['3@lines', '4@row'], cls: 'keep', wait: '@text' }) + keep(mono(X + 26, 572, 'Shop $2.10 $2.90 $15'), { on: 3, wait: L(3, '@text') + 200 });
    var cells = function (y, n, o) { for (var i = 0, q = ''; i < 10; i++) q += keep(k.cell(X2 + 20 + (i % 5) * 48, y + Math.floor(i / 5) * 48, i < n ? 'ok' : 'bad'), Object.assign({}, o, { wait: L(o.on, o.wait) + i * 60 })); return q; };
    s += keep(text(X2, 134, 'One row alone', B), { on: 4, wait: '@one' }) + cells(174, 2, { on: 4, wait: '@ten' }) + part(label(0, 198, '2 of 10', null, { left: X2 + 270 }), { on: 4, now: ['4@two'], wait: '@two' });
    s += keep(text(X2, 304, 'The row with its header', B), { on: 5, wait: 0 }) + cells(344, 10, { on: 5, wait: '@row' }) + part(label(0, 368, '10 of 10', null, { left: X2 + 270 }), { on: 5, now: ['5@all'], wait: '@all' });
    s += t.block(X2, 454, 440, 62, 'One table, one piece', GREEN, { on: 6, now: ['6@table'], wait: '@keep' }) + t.block(X2, 534, 440, 62, 'Or the header in each piece', GREEN, { on: 6, now: ['6@repeat'], wait: '@repeat' });
    s += t.small(X2, 632, 'Real answers of qwen3.5:4b, example prices', { on: 4, wait: '@ten' });
    return { s: s };
  };

  // step 16: a chart has no text
  S[16] = function () {
    var s = '', X = 96, W = 500, U = [12, 11, 13, 14, 14, 17, 20, 18, 15, 14, 12], M = 'JFMAMJJASON', X2 = 720, W2 = 460;
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="330" rx="10"/>' + text(X + 24, 152, 'Water in each month (m³)', B) + '<path d="M' + (X + 24) + ',396 H' + (X + W - 24) + '" stroke="#C3CAD8" stroke-width="1.4"/>', { on: 0, cls: 'keep' });
    s += U.map(function (u, i) { var x = X + 28 + i * 41; return part('<rect class="bar" x="' + x + '" y="' + (396 - u * 9.4) + '" width="29" height="' + u * 9.4 + '" rx="4"/>' + text(x + 14.5, 424, M[i], { a: 'middle' }), { on: 0, now: i === 6 ? ['1@chart', '5@july'] : [], cls: 'keep' }); }).join('') + part(text(X + 28 + 6 * 41 + 14.5, 198, '20', { a: 'middle', s: bold }), { on: 0, cls: 'keep' });
    s += part(arrow('M608,170 H696', [708, 170], RED), { on: 2, cls: 'draw keep', wait: '@took' }) + t.block(X2, 126, W2, 84, ['Text of this page', '0 characters'], RED, { on: 2, now: ['2@zero', '3@search'], wait: '@text' }, { h: 1 });
    s += part(arrow('M608,316 H662', [674, 316], NAVY), { on: 4, cls: 'draw keep', wait: '@model' }) + k.brain(738, 306, .62, 'q16n', { on: 4, now: ['4@model'], wait: '@model' }, 'Image model') + part(arrow('M806,306 H826', [838, 306], GREEN), { on: 5, cls: 'draw keep', wait: '@wrote' });
    s += t.block(850, 254, 330, 138, ['July showing the', 'highest consumption', 'at 20 m³'], GREEN, { on: 5, now: ['5@wrote', '6@description'], wait: '@wrote' }) + keep(k.note(850, 418, 'Part of its real description'), { on: 5, wait: '@wrote' });
    s += (function () { var m = k.msg(X, 502, ['In which month did I use the most water?'], {}); return part('<rect class="hl" x="' + (m.x - 6) + '" y="496" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s.replace('#F0EDE6', '#DCE5F4'), { on: 6, now: ['6@question'], cls: 'keep', wait: '@question' }) + part(arrow('M' + (m.x + m.w + 14) + ',525 H1012 V440', [1012, 428], GREEN, { a: -90 }), { on: 6, cls: 'draw keep', wait: '@finds' }); })();
    s += t.small(X, 632, 'Real run of qwen3.5:4b on an example chart', { on: 2, wait: '@took' });
    return { s: s, go: { 4: function (mv) { k.pulse('q16n', mv, [L(4, '@model')]); } } };
  };

  // step 17: three sources, and the thing to do
  S[17] = function () {
    var s = '', X = 96, W = 520, X2 = 690, W2 = 490, R = [['Rows in a database', 'A query, and code that limits it', 1, '@query', ['1@query', '1@code']], ['A table on a page', 'One piece, with its header', 2, '@table', ['2@table']], ['A picture', 'A description in words', 2, '@picture', ['2@picture']]];
    s += keep(text(X, 140, 'Where the answer stands', B), { on: 0 });
    s += R.map(function (r, i) { return t.block(X, 164 + i * 120, W, 96, [r[0], r[1]], [NAVY, '#8DA3C4', GREEN][i], { on: i ? r[2] : 0, now: r[4], wait: r[3] }, { h: 1 }); }).join('');
    s += keep(text(X2, 140, 'Now you', B), { on: 3, wait: '@now' }) + [['1', 'Take an assistant that you know', 3, '@assistant'], ['2', 'Ask for a total that you can check', 4, '@ask'], ['3', 'Count the rows that the model got', 5, '@count']].map(function (r, i) { return t.block(X2, 164 + i * 120, W2, 96, r[1], NAVY, { on: r[2], now: [r[2] + r[3]], wait: r[3] }); }).join('');
    return { s: s };
  };
})();
