/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.q9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, bold = t.bold, keep = t.keep, KP = t.KP;
  var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'], W = [38, 36, 39, 41, 42, 47, 52, 49, 44, 40, 38];

  // step 1: the chat, and the real list
  S[1] = function () {
    var C = k.chatPlace({ name: 'Daniel', app: 'Bill app', x: 262, w: 400, nx: 164 }), X = 742, s = '';
    s += C.win({ on: 0 }) + C.who({ on: 0, now: ['1@daniel'] });
    s += C.q(184, ['How much did I pay', 'for water this year?'], { on: 2, wait: '@how' }) + C.a(288, ['You paid $171.00', 'for water this year.'], { on: 3, now: ['3@one', '6@bot'], wait: '@says' });
    s += keep(text(X, 134, 'His payments for water', B), { on: 4, wait: '@list' });
    s += W.map(function (w, i) { var x = X + (i % 3) * 152, y = 158 + Math.floor(i / 3) * 66; return part('<rect class="card" x="' + x + '" y="' + y + '" width="136" height="50" rx="8"/>' + text(x + 16, y + 33.2, M[i]) + text(x + 120, y + 33.2, '$' + w, { a: 'end', s: bold }), { on: 4, now: ['4@eleven'], cls: 'keep', wait: L(4, '@list') + 250 + i * 110 }); }).join('');
    s += keep('<path d="M' + X + ',440 H' + (X + 440) + '" stroke="#C3CAD8" stroke-width="1.6"/>', { on: 5, wait: '@together' }) + part(k.hi(X, 474, 440) + text(X + 16, 482.2, 'Together') + text(X + 424, 482.2, '$466', { a: 'end', s: bold }), { on: 5, now: ['5@four'], cls: 'keep', wait: '@together' });
    s += t.lab(X, 552, 'The bot misses $295', { on: 6, now: ['6@miss'], wait: '@miss' });
    s += t.small(X, 632, 'Example payments, real answer of our bot', { on: 3, wait: '@says' });
    return { s: s };
  };

  // step 2: the texts, closest first, and the sum of four
  S[2] = function () {
    var X = 96, WD = 570, s = '', R = [['12 August', 49], ['12 September', 44], ['12 December, last year', 37], ['12 April', 41], ['12 October', 40], ['12 February', 36]], y = function (i) { return 206 + i * 52 + (i > 3 ? 34 : 0); }, MX = 960;
    s += keep(k.paper(X, 112, WD, 456, 'Payments as texts', '#8793AC'), { on: 0 }) + keep(text(X + WD - 24, 155, 'closest first', { a: 'end', c: 'k' }), { on: 2, wait: '@compares' });
    s += R.map(function (r, i) { var f = i < 4; return part(k.hi(X + 10, y(i), WD - 20, i === 2) + text(X + 24, y(i) + 8.2, 'City Water') + text(X + 172, y(i) + 8.2, r[0]) + text(X + WD - 24, y(i) + 8.2, '$' + r[1], { a: 'end', s: bold }), { on: 1, now: i === 2 ? ['3@one'] : f ? ['2@four', '6@each'] : [], cls: 'keep', wait: 300 + i * 160 }); }).join('');
    s += keep('<path d="M' + (X + 24) + ',' + (y(3) + 43) + ' H' + (X + WD - 24) + '" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="7 7"/>', { on: 2, wait: '@four' });
    s += part(arrow('M678,284 H838', [850, 284], NAVY), { on: 4, cls: 'draw keep', wait: '@gets' }) + part(label(764, 244, 'Four texts'), { on: 4, now: ['4@four'], wait: '@four' });
    s += k.brain(MX, 252, 1, 'q2n', { on: 1, now: ['4@model'], wait: 600 });
    s += part(label(MX, 408, '49 + 44 + 37 + 41 = 171'), { on: 4, now: ['4@adds'], wait: '@adds' });
    s += t.block(760, 462, 400, 56, 'Similar: 4 texts', '#8DA3C4', { on: 5, now: ['5@similar'], wait: '@similar' }) + t.block(760, 536, 400, 56, 'It fits: 3 of 11 payments', RED, { on: 5, now: ['5@fits', '6@fits'], wait: '@fits' });
    s += t.small(X, 632, 'Real order of our search (nomic-embed-text)', { on: 2, wait: '@compares' });
    return { s: s, go: { 4: function (mv) { k.pulse('q2n', mv, [L(4, '@model')]); } } };
  };

  // the street of the grandfather, from (x, y) down to the right
  function street(x, y, all, o, four) { var s = '', j, i; for (j = 0; j < 14; j++) { i = j < 7 ? j * 2 : (j - 7) * 2 + 1; var f = t.FOUR.indexOf(i); if (f >= 0) s += t.house(x, y, i, 'brick', Object.assign({}, o, four, { wait: four && four.wait ? L(four.on, four.wait) + f * 220 : (o.wait || 0) })); else if (all) s += t.house(x, y, i, 'blue', Object.assign({}, all, { wait: (typeof all.wait === 'string' ? L(all.on, all.wait) : all.wait || 0) + i * 110 })); } return s; }

  // step 3: four letters at home, four houses, and the full list in the archive
  S[3] = function () {
    var s = '', X = 650, Y = 230, off = 5;
    s += t.home({ on: 0 }) + t.letters({ on: 3, wait: '@letters' }) + t.man(t.H, -16, -8, k.CAST.Daniel, { on: 0, now: ['1@daniel', '2@he'] });
    s += t.tag(t.H, 'Daniel', -16, -8, 110, { on: 1, now: ['1@daniel'], wait: '@daniel' });
    s += t.road(X, Y, { on: 2, off: off, wait: '@street' }) + part(label(0, 160, 'How many houses?', null, { left: 830 }), { on: 2, off: 3, now: ['2@many'], wait: '@many' });
    s += street(X, Y, null, { on: 3, off: off, now: [3, 4] }, { on: 3, wait: '@names' }) + part(label(0, 160, 'Four letters, four houses', null, { left: 830 }), { on: 3, off: 4, now: ['3@one'], wait: '@one' }) + part(label(0, 160, 'Only the houses of friends', null, { left: 830 }), { on: 4, off: off, now: ['4@friends'], wait: '@friends' });
    s += t.room({ on: 5, now: ['5@archive'], wait: '@archive' }, { book: 1 }) + t.tag(t.A, 'City archive', -90, -50, 660, { on: 5, now: ['5@archive'], wait: '@archive' }) + part(label(0, 140, 'Old street book', t.at(t.A, 17, 66, 64), { left: 974 }), { on: 5, now: ['5@book'], wait: '@book' });
    s += t.clerk({ on: 6, wait: '@ask' }) + t.desk({ on: 6, wait: '@ask' });
    return { s: s };
  };

  // step 4: the catalogue, the slip, the copies, the count
  S[4] = function () {
    var s = '', X = 96, WD = 400, Y = 240;
    s += t.room({ on: 0 }, { book: 1 }) + t.clerk({ on: 0, now: ['4@archivist'] }) + t.desk({ on: 0 }, {}) + t.daniel({ on: 0, now: ['1@daniel'] }) + t.tag(t.A, 'Daniel', -22, -40, 700, { on: 0, now: ['1@daniel'] }) + part(label(0, 158, 'Archivist', t.at(t.A, 22, 20, 74), { left: 1000 }), { on: 4, now: ['4@archivist'], wait: '@archivist' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="106" width="' + (WD + 12) + '" height="252" rx="14"/>' + k.paper(X, 112, WD, 240, 'Catalogue', '#8DA3C4'), { on: 1, off: 5, now: ['1@catalogue'], cls: 'keep', wait: '@catalogue' });
    s += [['Tax lists', 'T-107'], ['Street books', 'S-214'], ['City plans', 'P-033']].map(function (r, i) { return t.line(X, 202 + i * 52, WD, r[0], r[1], { on: 2, off: 5, now: i === 1 ? ['2@holds', '3@number'] : [], wait: L(2, '@books') + i * 200 }); }).join('');
    s += t.slip(X, 408, 'S-214', 'Daniel', { on: 3, off: 5, now: ['3@slip', '4@slip'], wait: '@writes' });
    s += part(arrow('M440,480 H604', [616, 480], NAVY), { on: 4, off: 5, cls: 'draw keep', wait: '@slip' }) + t.desk({ on: 4, wait: '@brings' }, { copies: 1 });
    s += t.road(X - 14, Y, { on: 5, wait: 0 }) + street(X - 14, Y, { on: 5, wait: '@counts', now: [5] }, { on: 5, now: [5, 6] }, null);
    s += t.lab(330, 172, '14 houses', { on: 5, now: ['5@fourteen'], wait: '@fourteen' }) + t.lab(X, 540, '4 in the letters', { on: 6, now: ['6@four'], wait: '@four' }) ;
    return { s: s };
  };

  // step 5: each thing of the archive and its part of the software
  S[5] = function () {
    var s = '', Y = [198, 312, 426, 540], OX = 180, R = [['Books of the archive', 'Database', 'tables with rows', '@database', '1@place', 'on the shelves', '#A06353'], ['Request slip', 'Query', 'written in SQL', '@query', 0, '', NAVY], ['Catalogue', 'Schema', 'tables and columns', '@schema', 0, '', '#8DA3C4'], ['Archivist', 'Check in code', 'reads each query', '@code', 0, '', GREEN]], ON = [1, 3, 5, 6], NW = [['1@database', '2@database'], ['3@query', '4@query'], ['5@schema'], ['6@code']], ow = [0, '@slip', '@catalogue', '@archivist'], on2 = [2, 3, 5, 6];
    var O = [k.draw('OldBook', OX - 22, 214, 1.5, { c: '#A08A6A' }) + k.draw('OldBook', OX - 22, 203.5, 1.5, { c: '#8A6F55' }) + k.draw('OldBook', OX + 34, 222, 1.5, { c: '#2C4273' }), '<g transform="translate(' + OX + ' 312) scale(1.7)">' + '</g>' + k.slip(OX, 310, 1.7), k.draw('CataloguePc', OX - 6, 444, .84, { q: 1, n: 2 }), k.draw('Figure', OX, 584, 1.12, Object.assign({}, t.CLERK))];
    s += keep(text(96, 128, 'In the archive', B), { on: 0 }) + keep(text(620, 128, 'In the app', B), { on: 0 });
    s += R.map(function (r, i) { var y = Y[i], n = ON[i], m = i ? n : 2; return part(k.halo(OX, y + 26, 78, 30) + O[i], { on: i ? n : 0, now: [i === 0 ? '2@books' : n + ow[i]], wait: ow[i] }) + part(label(0, y, i ? r[0] : 'Archive books', null, { left: 282 }), { on: i ? n : 0, now: [i === 0 ? '2@books' : n + ow[i]], wait: ow[i] }) + part(arrow('M490,' + y + ' H596', [608, y], NAVY), { on: n, cls: 'draw keep', wait: r[3] }) + t.block(620, y - 31, 246, 62, r[1], r[6], { on: n, now: NW[i], wait: r[3] }, { b: 1 }) + keep(text(892, y + 8.2, r[2]), { on: i === 0 ? 2 : i === 1 ? 4 : n, wait: ['@tables', '@language', '@description', '@reads'][i] }); }).join('');
    return { s: s };
  };

  // step 6: the description that the model gets
  S[6] = function () {
    var s = '', X = 96, WD = 610, X2 = 770, W2 = 410, col = ['payment_id', 'payee', 'amount_usd', 'paid_on', 'status', 'method'], m = function (x, y, q) { return '<text class="mono" x="' + x + '" y="' + y + '">' + q + '</text>'; };
    s += keep(k.paper(X, 112, WD, 484, 'The model gets this description', '#8DA3C4'), { on: 0 });
    s += part(k.hi(X + 12, 206, WD - 24) + text(X + 26, 214.2, 'View', { c: 'k' }) + m(X + 150, 214, 'v_payments'), { on: 2, now: ['2@view'], cls: 'keep', wait: '@view' });
    s += keep(text(X + 26, 268.2, 'Columns', { c: 'k' }), { on: 3, wait: '@columns' }) + col.map(function (c, i) { var x = X + 150 + (i % 2) * 216, y = 260 + Math.floor(i / 2) * 44; return part('<rect class="hl" x="' + (x - 10) + '" y="' + (y - 20) + '" width="' + (c.length * 13.8 + 20) + '" height="40" rx="6"/>' + m(x, y + 8, c), { on: 3, now: i === 1 ? ['3@payee'] : i === 2 ? ['3@amount'] : [], cls: 'keep', wait: L(3, '@columns') + i * 120 }); }).join('');
    s += part(k.hi(X + 12, 416, WD - 24) + text(X + 26, 424.2, 'Payee', { c: 'k' }) + text(X + 150, 424.2, 'City Water, City Power, Fast Phone, …'), { on: 4, now: ['4@water'], cls: 'keep', wait: '@values' }) + keep(text(X + 26, 472.2, 'Status', { c: 'k' }) + text(X + 150, 472.2, 'POSTED, FAILED'), { on: 4, wait: L(4, '@values') + 400 });
    s += part('<rect class="hl" x="' + (X + 12) + '" y="500" width="' + (WD - 24) + '" height="80" rx="6"/><rect class="hl bar" x="' + (X + 12) + '" y="500" width="4" height="80" rx="2"/>' + text(X + 26, 533.2, 'A row', { c: 'k' }) + text(X + 150, 533.2, 'One row per payment attempt.') + text(X + 150, 565.2, 'Only POSTED payments moved money.'), { on: 5, now: ['5@only'], cls: 'keep', wait: '@sentence' });
    s += k.brain(X2 + 205, 206, .95, 'q6n', { on: 1, now: ['1@model'], wait: 0 });
    s += part(arrow('M718,206 H862', [874, 206], NAVY), { on: 1, cls: 'draw keep', wait: '@description' });
    // the original tables
    s += keep(text(X2, 372, 'Not in the view', B), { on: 2, off: 6, wait: '@only' }) + t.block(X2, 390, W2, 58, 'Payments of other people', RED, { on: 2, off: 6, wait: '@only' }) + t.block(X2, 464, W2, 58, 'Card numbers', RED, { on: 2, off: 6, wait: L(2, '@only') + 350 });
    s += keep(text(X2, 372, 'Hundreds of tables', B), { on: 6, wait: '@hundreds' }); for (var i = 0; i < 40; i++) { var x = X2 + (i % 10) * 41, y = 392 + Math.floor(i / 10) * 41, f = i === 13 || i === 26; s += part('<rect class="card" x="' + x + '" y="' + y + '" width="31" height="31" rx="5"/><path d="M' + (x + 1) + ',' + (y + 10) + ' H' + (x + 30) + ' M' + (x + 12) + ',' + (y + 10) + ' V' + (y + 30) + '" stroke="#C3CAD8" stroke-width="1.4"/>', { on: 6, now: f ? ['6@few'] : [], cls: f ? 'keep' : '', wait: L(6, '@hundreds') + i * 14 }); }
    s += part(label(0, 594, 'A search picks a few', null, { left: X2 }), { on: 6, now: ['6@picks'], wait: '@picks' });
    return { s: s };
  };

  // step 7: the real query, and the rows that stay
  S[7] = function () {
    var K = k.tok.k, G = k.tok.s, s = '', X = 96, WD = 500, y0 = 112, H = 50, ly = function (i) { return y0 + 94 + i * H; }, BX = 660, F = [[47, 'all payments', 1, '@payments'], [15, 'a water company', 2, '@water'], [12, 'a date in this year', 3, '@date'], [11, 'status posted', 4, '@status']];
    s += keep(k.paper(X, y0, WD, 88 + 5 * H, 'The query', '#8793AC'), { on: 0 });
    s += [
      [K('SELECT SUM') + '(amount_usd)', ['2@sum', '5@adds']],
      [K('FROM') + ' v_payments', []],
      [K('WHERE') + ' payee ' + K('LIKE') + ' ' + G("'%Water%'"), ['3@water']],
      ['  ' + K('AND') + ' paid_on >= ' + G("'2026-01-01'"), ['3@date']],
      ['  ' + K('AND') + ' status = ' + G("'POSTED'"), ['3@status']]
    ].map(function (l, i) { return part(k.hi(X + 12, ly(i), WD - 24) + k.mono(X + 23, ly(i) + 8, l[0]), { on: 1, now: l[1], wait: 260 * (i + 1), cls: 'code' }); }).join('');
    s += F.map(function (f, i) { var y = ly(i + 1), w = f[0] * 8; return part('<rect class="bar" x="' + BX + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="6"/>' + text(BX + w + 14, y + 8.2, f[0] + (i ? '' : ' rows'), B), { on: i ? 3 : 2, now: i ? ['3' + f[3]].concat(i === 3 ? ['4@eleven'] : []) : [], cls: 'keep', wait: i ? f[3] : '@amounts' }) + (i ? keep(text(BX + w + 58, y + 8.2, f[1]), { on: 3, wait: f[3] }) : ''); }).join('');
    s += keep(text(BX, 155, 'Rows that stay', B), { on: 2, wait: '@amounts' });
    s += part(arrow('M' + (BX + 44) + ',432 V492', [BX + 44, 504], GREEN, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@back' });
    s += part(label(0, 468, 'The database adds 11 amounts', null, { left: BX + 76 }), { on: 5, now: ['5@database'], wait: '@database' });
    s += t.block(BX, 512, 150, 58, '$466', GREEN, { on: 6, now: ['6@four'], wait: '@number' }, { b: 1 });
    s += (function () { var m = k.msg(X, 512, ['You paid $466.00', 'for water this year.'], {}); return part('<rect class="hl" x="' + (m.x - 6) + '" y="506" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, { on: 7, now: ['7@answer'], cls: 'keep', wait: '@writes' }) + part(arrow('M' + (BX - 12) + ',541 H' + (m.x + m.w + 24), [m.x + m.w + 12, 541], GREEN, { a: 180 }), { on: 7, cls: 'draw keep', wait: '@number' }); })();
    s += t.small(X, 632, 'Real query and answer of qwen3.5:4b, example payments', { on: 1, wait: 500 });
    return { s: s };
  };
})();
