/* Steps 10 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.q12, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, BLUE = t.BLUE, B = t.B, bold = t.bold, keep = t.keep, KP = t.KP, C = t.C, D = k.CAST.Daniel, F = t.FAM, BROWN = '#A06353';

  // step 10: three kinds of questions, three ways
  S[10] = function () {
    var s = '', X = [420, 690, 960], Y = [232, 336, 440], TW = 180, R = ['One hop', 'Two hops', 'Two hops, no name'], V = [[24, 24, 24], [10, 24, 24], [0, 0, 22]], W0 = [['@search', '@graph', '@graph'], ['@search', '@graph', '@graph'], ['@alone', '@alone', 0]], n = 0;
    s += keep(text(96, 160, 'Questions', B), { on: 0 }) + ['Search', 'Graph', 'Both'].map(function (q, i) { return part(k.hi(X[i] - 14, 152, 230) + text(X[i], 160.2, q, B), KP({ on: 0, now: ['1@' + ['search', 'graph', 'both'][i]] })); }).join('') + keep('<path class="rule" d="M96,182 H1184"/>', { on: 0 });
    s += R.map(function (q, i) { return keep(text(96, Y[i] + 8.2, q), { on: 0 }) + X.map(function (x, j) {
      var v = V[i][j], on = i === 2 && j === 2 ? 5 : i + 2, w = i === 2 && j === 2 ? '@twenty' : typeof W0[i][j] === 'string' ? L(on, W0[i][j]) + (i === 2 ? j * 250 : j === 2 ? 250 : 0) : 0, now = [['2@search'], ['3@ten', '6@two'], []][i];
      if (i === 0) now = j === 0 ? ['2@search'] : j === 1 ? ['2@graph'] : []; if (i === 1) now = j === 0 ? ['3@ten', '6@two'] : j === 1 ? ['3@all', '6@two'] : ['6@two']; if (i === 2) now = j < 2 ? ['4@none'] : ['5@completed'];
      return keep('<rect x="' + x + '" y="' + (Y[i] - 17) + '" width="' + TW + '" height="34" rx="6" fill="#EFF1F5"/>', { on: 0 }) + part((v ? '<rect class="bar" x="' + x + '" y="' + (Y[i] - 17) + '" width="' + TW * v / 24 + '" height="34" rx="6"' + (v < 24 && !(i === 2) ? '' : '') + '/>' : '') + text(x + TW + 12, Y[i] + 8.2, v, { s: bold + (v < 20 ? ';fill:' + t.DARK : '') }), KP({ on: on, now: now, wait: w }));
    }).join(''); }).join('');
    s += t.block(96, 516, 560, 62, 'Count your questions with two hops first', NAVY, { on: 6, now: ['6@count'], wait: '@count' });
    s += t.small(96, 632, 'Questions with all the notes that they need, of 24. Real runs on our 106 example notes', { on: 0 });
    return { s: s };
  };

  // step 11: the village as a hub
  S[11] = function () {
    var s = '', CX = 770, CY = 356, P = [], i, a, T = ['#7D8A6A', '#6E86AB', '#8C6B7E', '#A9744F', '#5E9698', '#7C5468'], H = ['#3B2A20', '#8A6A48', '#B9BBC0', '#5B4636'], berg = [2, 9, 15];
    for (i = 0; i < 9; i++) { a = (-150 + i * 37.5) * Math.PI / 180; P.push([CX + 226 * Math.cos(a), CY + 134 * Math.sin(a) + 18]); }
    for (i = 0; i < 14; i++) { a = (-160 + i * 24.6) * Math.PI / 180; P.push([CX + 372 * Math.cos(a), CY + 212 * Math.sin(a) + 20]); }
    var isB = function (i) { return berg.indexOf(i) >= 0; };
    s += t.man(150, 420, 1.42, F.anna, { on: 0, now: [] }) + t.mid(150, 462, 'Anna', { on: 0 });
    // the lines from the village, they end before each person
    P.forEach(function (p, i) { var q = [p[0], p[1] - 20], dx = q[0] - CX, dy = q[1] - CY, l = Math.sqrt(dx * dx + dy * dy), e = 1 - 30 / l; s += keep('<path d="M' + CX + ',' + CY + ' L' + (CX + dx * e).toFixed(1) + ',' + (CY + dy * e).toFixed(1) + '" stroke="#CDB9AC" stroke-width="1.6"/>', { on: 2, wait: L(2, '@line') + i * 45 }) + (isB(i) ? keep('<path d="M' + CX + ',' + CY + ' L' + (CX + dx * e).toFixed(1) + ',' + (CY + dy * e).toFixed(1) + '" stroke="' + BROWN + '" stroke-width="2.6"/>', { on: 5, off: 6, wait: '@takes' }) : ''); });
    s += part(arrow('M206,356 H610', [622, 356], BROWN), { on: 1, off: 2, cls: 'draw keep', wait: '@line' }) + keep('<path d="M206,356 H680" stroke="' + BROWN + '" stroke-width="2.4"/>', { on: 2, wait: 0 });
    s += t.place('Village', CX, CY + 4, .74, { on: 0, now: ['1@village', '2@village', '3@place', '3@hub'] });
    P.map(function (p, i) { return [p, i]; }).sort(function (a, b) { return a[0][1] - b[0][1]; }).forEach(function (r) { var p = r[0], i = r[1], w = i % 2; s += t.man(p[0], p[1], .62, { top: T[i % 6], topD: T[i % 6], hair: H[i % 4], bun: w && i % 3 ? 1 : 0, cut: w && i % 3 ? 'bun' : i % 4 ? 'short' : 'crop', wears: ['shirt', 'cardigan', 'jumper'][i % 3] }, { on: 2, now: ['2@people', '4@whole', '6@each'].concat(isB(i) ? ['5@people'] : []), wait: L(2, '@people') + i * 45 }); });
    s += t.lab(96, 140, 'Hundreds of people', { on: 2, off: 3, now: ['2@hundreds'], wait: '@hundreds' });
    s += t.lab(96, 140, 'Hub: a place with very many lines', { on: 3, now: ['3@hub'], wait: '@hub' });
    s += t.lab(96, 566, 'Daniel: only the name Berg', { on: 5, now: ['5@berg'], wait: '@takes' }) + t.lab(96, 616, 'Query: each line', { on: 6, now: ['6@query'], wait: '@query' });
    return { s: s };
  };

  // step 12: the shared device, and the paths
  S[12] = function () {
    var s = '', CX = 290, CY = 346, N = 16, i, p = [], X = 610, W = 480, f = W / 14030, Y = [230, 344, 458];
    for (i = 0; i < N; i++) { var a = i * 2 * Math.PI / N; p.push([CX + 170 * Math.cos(a), CY + 144 * Math.sin(a)]); }
    var e = ''; for (i = 0; i < N; i++) [1, 5].forEach(function (d) { var q = p[(i + d) % N]; e += 'M' + p[i].map(Math.round) + ' L' + q.map(Math.round) + ' '; });
    s += keep('<path d="' + e + '" fill="none" stroke="#C3CAD8" stroke-width="1.3"/>', { on: 0 });
    s += p.map(function (q, i) { return keep('<path d="M' + CX + ',' + CY + ' L' + q.map(Math.round) + '" stroke="' + RED + '" stroke-width="2"/>', { on: 3, wait: L(3, '@link') + i * 40 }); }).join('');
    s += p.map(function (q) { return part('<circle class="hl" cx="' + q[0] + '" cy="' + q[1] + '" r="19"/><circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="' + BLUE + '" stroke="#fff" stroke-width="2"/>', KP({ on: 0, now: ['1@people', '4@people'] })); }).join('');
    s += part('<circle class="hl" cx="' + CX + '" cy="' + CY + '" r="42"/><rect x="' + (CX - 30) + '" y="' + (CY - 24) + '" width="60" height="40" rx="6" fill="#fff" stroke="' + RED + '" stroke-width="2.2"/><path d="M' + (CX - 14) + ',' + (CY + 25) + ' h28 M' + CX + ',' + (CY + 16) + ' v9" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>', KP({ on: 3, now: ['3@device'], wait: '@device' }));
    s += t.mid(CX, 142, 'Shared device', { on: 3, now: ['3@device'], wait: '@device' });
    s += t.mid(CX, 548, '2,000 people, 3 links each', { on: 1, now: ['1@people'], wait: '@people' });
    s += keep(text(X, 146, 'Paths of a walk with 3 hops', B), { on: 0 });
    s += [['No shared device', 35, '35', 2, '@paths', ['2@five'], 0], ['With the shared device', 14030, '14,030', 4, '@fourteen', ['4@fourteen'], RED], ['At most 10 links at each step', 117, '117', 5, '@followed', ['5@hundred'], 0]].map(function (r, i) {
      var y = Y[i], w = Math.max(2, r[1] * f); return keep(text(X, y - 26, r[0]) + '<rect x="' + X + '" y="' + (y - 14) + '" width="' + W + '" height="36" rx="5" fill="#EFF1F5"/>', { on: 0 }) + part('<rect x="' + X + '" y="' + (y - 14) + '" width="' + w + '" height="36" rx="' + Math.min(5, w / 2) + '" fill="' + (r[6] || NAVY) + '"/>', KP({ on: r[3], wait: r[4] })) + part(k.hi(X + W + 8, y + 4, 90) + text(X + W + 16, y + 12.2, r[2], B), KP({ on: r[3], now: r[5], wait: r[4] })); }).join('');
    s += t.block(X, 520, 574, 62, 'Choose the links that stay: the newest', NAVY, { on: 6, now: ['6@choose'], wait: '@choose' });
    s += t.small(X, 632, 'Real counts in Postgres, a test graph with invented people', { on: 2, wait: '@paths' });
    return { s: s };
  };

  // step 13: two addresses and their years
  S[13] = function () {
    var s = '', y = 318, X0 = 330, X1 = 1130, px = function (v) { return X0 + (v - 1925) * (X1 - X0) / 25; }, TY = 560, my = y - 48;
    s += t.man(150, 380, 1.42, D, { on: 0, now: ['1@daniel', '2@he', '3@he', '4@he'] }, { pose: 'carry', slip: 1 }) + t.mid(150, 422, 'Daniel', { on: 0, now: ['1@daniel'] });
    s += t.man(C[1], y, 1.3, F.anna, { on: 0, now: ['1@anna', '5@anna'] }) + t.mid(C[1], y + 42, 'Anna', { on: 0, now: ['1@anna', '5@anna'] });
    s += t.place('Village', C[2] + 20, y - 24, .92, { on: 0, now: ['2@oakfield', '5@oakfield'] }) + t.mid(C[2] + 20, y + 80, 'Oakfield', { on: 0, now: ['2@oakfield', '5@oakfield'] });
    s += part(arrow('M732,' + my + ' H888', [900, my], BROWN), { on: 0, cls: 'keep' }) + t.mid(816, my - 38, 'lived in', { on: 0, off: '3@until', now: ['2@line'] }) + t.mid(816, my - 38, 'until 1938', { on: 3, now: ['3@until'], wait: '@until' });
    s += t.place('CityBlock', 384, y - 24, .92, { on: 1, now: ['1@city', '4@city'], wait: '@city' }) + t.mid(384, y + 80, 'City', { on: 1, now: ['1@city', '4@city'], wait: '@city' });
    s += part(arrow('M648,' + my + ' H524', [512, my], BROWN, { a: 180 }), { on: 4, cls: 'draw keep', wait: '@line' }) + t.mid(586, my - 38, 'from 1938', { on: 4, now: ['4@starts'], wait: '@starts' });
    s += keep(text(96, TY - 20, 'Where Anna', B) + text(96, TY + 10, 'lived', B), { on: 0 }) + part('<rect x="' + X0 + '" y="' + (TY - 26) + '" width="' + (X1 - X0) + '" height="38" rx="6" fill="#DCE6DA" stroke="#93AB90" stroke-width="1.6"/>' + text(X0 + 18, TY + 1.2, 'Oakfield'), KP({ on: 0, off: '3@until' }));
    s += part('<rect class="hl" x="' + (X0 - 6) + '" y="' + (TY - 32) + '" width="' + (px(1938) - X0 + 8) + '" height="50" rx="9"/><rect x="' + X0 + '" y="' + (TY - 26) + '" width="' + (px(1938) - X0 - 2) + '" height="38" rx="6" fill="#DCE6DA" stroke="#93AB90" stroke-width="1.6"/>' + text(X0 + 18, TY + 1.2, 'Oakfield'), KP({ on: 3, now: ['5@oakfield', '6@line'], wait: '@until' }));
    s += part('<rect class="hl" x="' + (px(1938) - 4) + '" y="' + (TY - 32) + '" width="' + (X1 - px(1938) + 10) + '" height="50" rx="9"/><rect x="' + (px(1938) + 2) + '" y="' + (TY - 26) + '" width="' + (X1 - px(1938) - 2) + '" height="38" rx="6" fill="#E4E9F2" stroke="' + BLUE + '" stroke-width="1.6"/>' + text(px(1938) + 20, TY + 1.2, 'City'), KP({ on: 4, now: ['6@line'], wait: '@starts' }));
    s += keep(text(px(1938), TY + 42, '1938', { a: 'middle' }), { on: 3, wait: '@until' });
    s += part(arrow('M' + px(1931) + ',500 V518', [px(1931), 530], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@born' }) + t.mid(px(1931), 480, 'Karl was born in 1931', { on: 5, now: ['5@grandfather'], wait: '@born' });
    s += t.small(1184, 636, 'Example family', { on: 0 }, 'end');
    return { s: s };
  };

  // step 14: two notes, two rows, two walks
  S[14] = function () {
    var s = '', X = 96, W = 486, X2 = 610, W2 = 574, xs = [X2 + 26, X2 + 214, X2 + 402], ry = [238, 288];
    s += keep(text(X, 140, 'Notes that the search brings', B), { on: 0 });
    s += t.block(X, 164, W, 92, ['Since 15 November 2026, payments', 'to Orchard Water go through TrustWire.'], GREEN, { on: 1, now: ['1@trustwire', '2@two'], wait: '@orchard' });
    s += t.block(X, 280, W, 92, ['Payments to Orchard Water', 'go through ClearPath.'], BLUE, { on: 0, now: ['1@clearpath', '2@two', '3@old'] });
    s += k.brain(170, 474, .72, 'q14n', { on: 0, now: ['3@model'] }) + part(arrow('M248,474 H318', [330, 474], RED), { on: 3, cls: 'draw keep', wait: '@answered' }) + t.block(342, 443, 240, 62, 'ClearPath', RED, { on: 3, now: ['3@clearpath'], wait: '@answered' }, { b: 1 });
    s += keep(k.paper(X2, 106, W2, 218, 'Links: paid through', BROWN), { on: 0 }) + keep(text(xs[0], 198, 'to', { c: 'k' }) + text(xs[1], 198, 'from day', { c: 'k' }) + text(xs[2], 198, 'to day', { c: 'k' }), { on: 0 });
    s += part(k.hi(X2 + 12, ry[0], W2 - 24) + text(xs[0], ry[0] + 8.2, 'ClearPath') + text(xs[1], ry[0] + 8.2, '1 January'), KP({ on: 0, now: ['4@old'] })) + keep(text(xs[2], ry[0] + 8.2, 'open', { c: 'k' }), { on: 0, off: '4@end' }) + keep(text(xs[2], ry[0] + 8.2, '15 November', B), { on: 4, wait: '@end' });
    s += part(k.hi(X2 + 12, ry[1], W2 - 24) + text(xs[0], ry[1] + 8.2, 'TrustWire') + text(xs[1], ry[1] + 8.2, '15 November', B) + text(xs[2], ry[1] + 8.2, 'open', { c: 'k' }), KP({ on: 4, now: ['4@new'], wait: '@new' }));
    s += t.slot(X2, 356, W2, 92, '5@december') + t.slot(X2, 474, W2, 92, '6@october');
    s += t.block(X2, 356, W2, 92, ['Payment in December', 'Orchard Water → TrustWire → Union Crest Bank'], GREEN, { on: 5, now: ['5@union'], wait: '@december' }, { h: 1 });
    s += t.block(X2, 474, W2, 92, ['Payment in October', 'Orchard Water → ClearPath → Cedar Bank'], BLUE, { on: 6, now: ['6@cedar'], wait: '@october' }, { h: 1 });
    s += t.small(X, 632, 'Real search, answer (qwen3.5:4b) and walks', { on: 2, wait: '@search' });
    return { s: s, go: { 3: function (mv) { k.pulse('q14n', mv, [L(3, '@model')]); } } };
  };

  // step 15: who writes the links
  S[15] = function () {
    var s = '', X = 96, W = 380, X2 = 560, y1 = 280, y2 = 384;
    s += keep(text(X, 140, 'Where the facts are', B), { on: 0 }) + t.block(X, 164, W, 92, ['In tables', 'Code copies them'], GREEN, { on: 2, now: ['2@tables'], wait: '@facts' }, { h: 1 }) + t.block(X, 280, W, 92, ['In texts', 'A model writes the links'], NAVY, { on: 3, now: ['3@model'], wait: '@facts' }, { h: 1 });
    s += keep(text(X2, 140, 'One link in our test', B), { on: 0 }) + part('<rect class="hl" x="' + (X2 - 6) + '" y="158" width="636" height="60" rx="13"/><rect class="sheet" x="' + X2 + '" y="164" width="624" height="48" rx="8"/>' + text(X2 + 20, 196.2, 'Payments to Pioneer Water go through TrustWire.'), KP({ on: 0, now: ['3@note'] }));
    s += t.ent(X2 + 170, y1, 'Payments to Pioneer Water', { on: 4, off: '6@compares', now: ['4@wrote', '5@two'], wait: '@wrote' }, RED) + t.ent(X2 + 548, y1, 'TrustWire', { on: 4, now: [], wait: L(4, '@wrote') + 300 });
    s += part(arrow('M' + (X2 + 346) + ',' + y1 + ' H' + (X2 + 448), [X2 + 460, y1], NAVY), { on: 4, cls: 'draw keep', wait: L(4, '@wrote') + 300 });
    s += t.ent(X2 + 170, y2, 'Pioneer Water', { on: 5, off: '6@compares', now: ['5@two'], wait: '@two' }) + t.lab(X2 + 300, y2, 'No line: the path ends', { on: 5, off: '6@compares', now: ['5@ends'], wait: '@path' });
    s += t.ent(X2 + 170, y1, 'Pioneer Water', { on: 6, now: ['6@name'], wait: L(6, '@compares', 0) + 350 }, GREEN) + keep('<path d="M' + (X2 + 278) + ',' + y1 + ' H' + (X2 + 346) + '" stroke="' + NAVY + '" stroke-width="2.4"/>', { on: 6, wait: L(6, '@compares', 0) + 450 }) + t.lab(X2 + 40, y2, 'The name from your table', { on: 6, now: ['6@tables'], wait: '@tables' });
    s += t.slot(X, 164, W, 92, '2@facts') + t.slot(X, 280, W, 92, '3@facts') + keep(text(X, 474, '32 links in our test notes', B), { on: 0 }); for (var i = 0; i < 32; i++) { var cx = X + 16 + (i % 16) * 40, cy = 508 + Math.floor(i / 16) * 40, w4 = L(4, '@wrote') + i * 20; s += keep(k.cell(cx, cy, 'off', 32), { on: 0, off: 4 }) + keep(k.cell(cx, cy, i < 28 ? 'ok' : 'bad', 32), i < 28 ? { on: 4, wait: 0 } : { on: 4, off: '6@thirty', wait: 0 }) + (i < 28 ? '' : keep(k.cell(cx, cy, 'ok', 32), { on: 6, wait: '@thirty' })); }
    s += t.lab(X + 660, 528, '4 of 32 wrong', { on: 4, off: '6@thirty', now: ['4@wrote'], wait: '@wrote' });
    s += t.lab(X + 660, 528, '32 of 32 right', { on: 6, now: ['6@right'], wait: '@right' });
    s += t.small(X, 632, 'Real run of qwen3.5:4b on our 106 example notes', { on: 4, wait: '@wrote' });
    return { s: s };
  };

  // step 16: the callers of one function
  S[16] = function () {
    var s = '', K = k.tok.k, X = 96, G = [[96, 14, 83, '1 hop: 83', 4], [516, 10, 58, '2 hops: 58', 5], [828, 7, 40, '3 hops: 40', 5]], y0 = 372;
    s += k.code(X, 106, 470, 'A function in our lab', [[K('def') + ' ask(note):', ['1@function']], ['    ' + K('return') + ' chat([…])', ['1@call']]], { on: 0, wait: 0, step: 0, rows: 42 });
    s += t.ent(700, 178, 'ask', { on: 1, now: ['1@entity'], wait: '@function' }) + t.ent(980, 178, 'chat', { on: 1, now: ['1@another', '3@function', '4@chat'], wait: '@another' }) + part(arrow('M' + (700 + t.ew('ask') / 2 + 8) + ',178 H' + (980 - t.ew('chat') / 2 - 20), [980 - t.ew('chat') / 2 - 8, 178], NAVY), { on: 1, cls: 'draw keep', wait: '@link' }) + t.mid(842, 140, 'calls', { on: 1, now: ['1@link'], wait: '@link' });
    s += t.lab(630, 260, 'Parser: fixed rules, no model', { on: 2, now: ['2@parser'], wait: '@parser' });
    s += keep(text(X, 330, 'Who depends on chat?', B), { on: 0 }) + G.map(function (g) { return part('<rect x="' + g[0] + '" y="' + y0 + '" width="' + (g[1] * 22 + 20) + '" height="152" rx="10" fill="none" stroke="#C3CAD8" stroke-width="1.5" stroke-dasharray="7 7"/>', KP({ on: 0, off: g[4] === 4 ? '4@eighty' : '5@next' })); }).join('');
    s += G.map(function (g, j) { var w = g[1] * 22 + 20, q = '', i, o = { on: g[4], wait: j === 0 ? '@eighty' : j === 1 ? '@next' : L(5, '@next') + 500 }; for (i = 0; i < g[2]; i++) q += '<rect x="' + (g[0] + 12 + (i % g[1]) * 22) + '" y="' + (y0 + 12 + Math.floor(i / g[1]) * 22) + '" width="18" height="18" rx="4" fill="' + ['#8DA3C4', '#93AB90', '#C9B08F'][j] + '"/>';
      return part('<rect class="hl" x="' + (g[0] - 6) + '" y="' + (y0 - 6) + '" width="' + (w + 12) + '" height="164" rx="14"/><rect x="' + g[0] + '" y="' + y0 + '" width="' + w + '" height="152" rx="10" fill="#fff" stroke="#C3CAD8" stroke-width="1.5"/>' + q, KP(Object.assign({ now: [j ? '5@ninety' : '4@eighty'] }, o))) + t.lab(g[0], y0 + 184, g[3], Object.assign({ now: [j ? '5@ninety' : '4@eighty'] }, o)) + (j ? part(arrow('M' + (g[0] - 10) + ',448 H' + (g[0] - [0, 80, 60][j] + 12), [g[0] - [0, 80, 60][j], 448], NAVY, { a: 180 }), { on: 5, cls: 'draw keep', wait: o.wait }) : ''); }).join('');
    s += t.lab(1034, y0 + 76, '98 more', { on: 5, now: ['5@ninety'], wait: '@ninety' });
    s += t.small(X, 636, 'Counted in our lab code: 1 square is 1 function', { on: 4, wait: '@eighty' });
    return { s: s };
  };

  // step 17: the claim and the thing to do
  S[17] = function () {
    var s = '', X = 96, W = 500, X2 = 684, W2 = 500;
    s += t.chain(158, [210, 650, 1108], [{ on: 0, now: ['1@text', '1@fact'] }, { on: 0, now: ['1@fact'] }, { on: 0, now: ['1@fact#2'] }, { on: 1, now: ['1@links'], wait: '@links' }, { on: 1, now: ['1@links'], wait: L(1, '@links') + 400 }], ['link', 'link'], ['Water company', 'Network', 'Bank']);
    s += keep(text(X, 262, 'Now you', B), { on: 0 }) + keep(text(X2, 262, 'Then choose', B), { on: 0 });
    s += t.slot(X, 286, W, 92, '3@take') + t.slot(X, 402, W, 92, '4@count') + t.slot(X2, 286, W2, 92, '5@few') + t.slot(X2, 402, W2, 92, '6@many');
    s += t.block(X, 286, W, 92, ['1. Take 30 real questions', 'From your own work'], NAVY, { on: 3, now: ['3@questions'], wait: '@take' }, { h: 1 }) + t.block(X, 402, W, 92, ['2. Count', 'Which need two facts from two texts?'], NAVY, { on: 4, now: ['4@count'], wait: '@count' }, { h: 1 });
    s += t.block(X2, 286, W2, 92, ['Only a few', 'Keep the search'], BLUE, { on: 5, now: ['5@few', '5@search'], wait: '@few' }, { h: 1 }) + t.block(X2, 402, W2, 92, ['Many', 'Make the links, and limit the hops'], GREEN, { on: 6, now: ['6@many', '6@limit'], wait: '@many' }, { h: 1 });
    return { s: s, dy: 20 };
  };
  // a part that leaves at a word keeps its place until it fades: without "draw" the engine moves it down at the start of the sentence
  for (var n = 1; n <= 17; n++) (function (f, n) { S[n] = function () { var q = f(); q.s = q.s.replace(/<g class="part ([^"]*)"( data-on="[^"]*" data-off="[^"]*" data-offwait=)/g, '<g class="part draw $1"$2'); return q; }; })(S[n], n);
})();
