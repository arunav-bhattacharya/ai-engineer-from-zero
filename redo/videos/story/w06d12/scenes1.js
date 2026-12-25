/* Steps 1 to 9 */
(function () {
  var k = KIT, S = k.S, t = k.q12, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, BLUE = t.BLUE, B = t.B, bold = t.bold, keep = t.keep, KP = t.KP, C = t.C, D = k.CAST.Daniel, F = t.FAM;

  // step 1: the chat, the bill, and the two banks
  S[1] = function () {
    var c = k.chatPlace({ name: 'Daniel', app: 'Bill app', x: 262, w: 420, nx: 164 }), X = 752, W = 428, s = '';
    s += c.win({ on: 0 }) + c.who({ on: 0, now: ['1@daniel', '2@he', '5@daniel'] });
    s += keep(k.paper(X, 106, W, 172, 'Water bill of his mother', BLUE), { on: 0 }) + t.line(X, 196, W, 'Company', 'Orchard Water', { on: 0 }) + t.line(X, 244, W, 'In the app', 'paid', { on: 1, off: '1@waits', wait: '@paid' }) + t.line(X, 244, W, 'At the company', 'no money yet', { on: 1, now: ['1@money'], wait: '@waits' }, t.DARK);
    s += part('<rect x="' + X + '" y="314" width="' + W + '" height="90" rx="10" fill="none" stroke="#A9B5CD" stroke-width="1.6" stroke-dasharray="7 7"/>' + text(X + W / 2, 367.2, 'Which bank?', { a: 'middle' }), KP({ on: 2, off: '5@calls', wait: '@bank' }));
    s += c.q(184, ['Which bank settles the', 'payments to Orchard Water?'], { on: 3, wait: '@which' }) + c.a(288, ['Harbor Bank'], { on: 4, now: ['4@harbor', '6@bot'], wait: '@says' });
    s += t.block(X, 314, W, 90, ['Harbor Bank', 'No account of Orchard Water'], RED, { on: 5, now: ['5@harbor'], wait: L(5, '@calls', 0) + 350 }, { h: 1 });
    s += t.block(X, 440, W, 90, ['Cedar Bank', 'The right answer'], GREEN, { on: 6, now: ['6@cedar'], wait: '@right' }, { h: 1 });
    s += t.small(X, 632, 'Example companies, real answer of our bot', { on: 4, wait: '@says' });
    return { s: s };
  };

  // step 2: the two notes, and the pile
  S[2] = function () {
    var s = '', X = 96, W = 610, GX = 800, i, x, y, two = [30, 73];
    s += keep(text(GX, 140, '106 notes', B), { on: 0 });
    for (i = 0; i < 106; i++) { x = GX + (i % 12) * 32; y = 160 + Math.floor(i / 12) * 38; var q = two.indexOf(i); s += part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - 4) + '" width="32" height="38" rx="6"/><rect x="' + x + '" y="' + y + '" width="24" height="30" rx="4" fill="#fff" stroke="' + (q < 0 ? '#C3CAD8' : NAVY) + '" stroke-width="' + (q < 0 ? 1.2 : 2) + '"/><path d="M' + (x + 5) + ',' + (y + 9) + ' h14 M' + (x + 5) + ',' + (y + 16) + ' h14 M' + (x + 5) + ',' + (y + 23) + ' h8" stroke="' + (q < 0 ? '#C3CAD8' : NAVY) + '" stroke-width="1.6"/>', KP({ on: 0, now: q < 0 ? [] : ['1@two'] })); }
    var note = function (y, head, a, b, d, o) { return keep(k.paper(X, y, W, 122, head, BLUE), { on: 0 }) + part('<rect class="hl" x="' + (X + 16) + '" y="' + (y + 70) + '" width="' + (W - 32) + '" height="42" rx="6"/>' + text(X + 26, y + 99, a + '<tspan style="' + bold + '">' + b + '</tspan>' + d), KP(o)); };
    s += note(130, 'First note', 'Payments to Orchard Water go through ', 'ClearPath', '.', { on: 2, now: ['2@payments'], wait: '@first' });
    s += part(arrow('M' + (X + 90) + ',262 V398', [X + 90, 410], NAVY, { a: 90 }), { on: 4, cls: 'draw keep', wait: '@second' }) + t.lab(X + 126, 331, 'ClearPath, a payment network', { on: 3, now: ['3@network'], wait: '@network' });
    s += note(414, 'Second note', '', 'ClearPath', ' settles its payments at Cedar Bank.', { on: 4, now: ['4@settles'], wait: '@second' });
    s += t.lab(X, 578, 'No note has both names', { on: 5, now: ['5@no'], wait: '@names' });
    s += t.small(GX, 632, 'Example notes of our test', { on: 0 });
    return { s: s };
  };

  // step 3: the real top five, and the second note on place eight
  S[3] = function () {
    var s = '', X = 96, W = 700, R = ['Payments to Orchard Water go through ClearPath.', 'RiverPay settles its payments at Harbor Bank.', 'Orchard Water sends its bills on paper and by email.', 'Orchard Water is the water company of Lakeview.', 'NovaSend settles its payments at Lantern Bank.'], y = function (i) { return 200 + i * 52; }, MX = 1000;
    s += keep(k.paper(X, 106, W, 456, 'Notes, the closest one first', '#8793AC'), { on: 0 });
    s += R.map(function (r, i) { return part(k.hi(X + 12, y(i), W - 24) + text(X + 30, y(i) + 8.2, i + 1, { s: bold }) + text(X + 66, y(i) + 8.2, r), KP({ on: 1, now: [['2@first'], ['4@riverpay', '5@wrong'], [], [], []][i], wait: L(1, '@five') + i * 200 })); }).join('');
    s += keep('<path d="M' + (X + 24) + ',' + (y(4) + 40) + ' H' + (X + W - 24) + '" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="7 7"/>', { on: 1, wait: L(1, '@five') + 1100 });
    s += part(k.hi(X + 12, 508, W - 24) + text(X + 30, 516.2, '8', { s: bold }) + text(X + 66, 516.2, 'ClearPath settles its payments at Cedar Bank.'), KP({ on: 3, now: ['3@place'], wait: '@second' }));
    s += k.brain(MX, 208, .9, 'q3n', { on: 0, now: ['5@model'] });
    s += part(arrow('M808,208 H884', [896, 208], NAVY), { on: 5, cls: 'draw keep', wait: '@gets' }) + t.mid(MX, 362, 'Harbor Bank', { on: 5, now: ['5@bank'], wait: '@bank' });
    s += keep(text(MX - 164, 440, 'Both found', B), { on: 6, wait: '@found' });
    for (var i = 0; i < 24; i++) s += keep(k.cell(MX - 152 + (i % 8) * 38, 484 + Math.floor(i / 8) * 38, i < 10 ? 'ok' : 'bad', 32), { on: 6, wait: L(6, '@found') + 200 + i * 40 });
    s += t.lab(MX + 32, 432, '10 of 24', { on: 6, now: ['6@ten'], wait: '@ten' });
    s += t.small(X, 632, 'Real search (nomic-embed-text) and real answer (qwen3.5:4b)', { on: 1, wait: '@five' });
    return { s: s, go: { 5: function (mv) { k.pulse('q3n', mv, [L(5, '@model')]); } } };
  };

  // step 4: the box of cards and the two cards
  S[4] = function () {
    var s = '', X = 700, W = 440, p = t.at(t.H, -34, -14), q = t.at(t.H, 30, 36, 40);
    s += t.room({ on: 0 }, { now: ['3@box'] }) + t.man(p[0], p[1], 1.42, D, { on: 0, now: ['1@daniel', '2@he', '5@daniel'] });
    s += part(label(0, 606, 'Daniel', p, { left: 130, from: [160, 586] }), { on: 0, now: ['1@daniel'] }) + part(label(0, 606, 'Box with family cards', q, { left: 330, from: [470, 586] }), { on: 3, now: ['3@box'], wait: '@box' });
    s += t.man(770, 420, 1.5, F.karl, { on: 2, off: 4, now: ['2@grandfather'], wait: '@mother' }) + t.mid(770, 464, 'His grandfather', { on: 2, off: 4, now: ['2@grandfather'], wait: '@mother' }) + t.link(816, 1006, 350, '', { on: 2, off: 4, wait: '@mother' }, '#A06353') + t.man(1050, 420, 1.5, F.anna, { on: 2, off: 4, now: ['2@mother'], wait: '@mother' }) + t.mid(1050, 464, 'The mother', { on: 2, off: 4, now: ['2@mother'], wait: '@mother' }) + t.mid(1050, 244, 'Lived where?', { on: 2, off: 4, now: ['2@lived'], wait: '@where' });
    s += t.card(X, 112, W, 'Karl Berg, his grandfather', [['Born', '1931'], ['Mother', 'Anna Berg']], { on: 4, wait: '@karl' }, [[], ['4@mother', '6@names']]);
    s += part(arrow('M' + (X + 220) + ',284 V344', [X + 220, 356], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@looks' });
    s += t.card(X, 360, W, 'Anna Berg', [['Born', '1905'], ['Lived in', 'Oakfield']], { on: 5, wait: '@anna' }, [[], ['5@oakfield', '6@answer']]);
    s += t.lab(X, 578, 'Two cards, one answer', { on: 6, now: ['6@next'], wait: '@first' });
    return { s: s };
  };

  // the three things of the tree; y: the feet; z: the size; o: [options for karl, anna, village, line 1, line 2]
  function family(y, z, o, names) {
    var s = '', N = names || ['Karl', 'Anna', 'Oakfield'], e = 40 * z, my = y - 44 * z;
    s += t.man(C[0], y, 1.3 * z, F.karl, o[0]) + t.man(C[1], y, 1.3 * z, F.anna, o[1]) + t.place('Village', C[2], y - 18 * z, .92 * z, o[2]);
    s += N.map(function (q, i) { return t.mid(C[i], y + (i === 2 ? 70 * z + 12 : 42), q, o[i]); }).join('');
    s += t.link(C[0] + e, C[1] - e, my, 'mother', o[3], '#A06353') + t.link(C[1] + e, C[2] - 122 * z, my, 'lived in', o[4], '#A06353');
    return s;
  }

  // step 5: the family tree
  S[5] = function () {
    var s = '', Y = 382;
    s += t.sheet(270, 112, 914, 420, { on: 0 }, 'Family tree') + t.man(160, 470, 1.42, D, { on: 0, now: ['1@daniel', '5@daniel'] }) + t.mid(160, 512, 'Daniel', { on: 0, now: ['1@daniel', '5@daniel'] });
    s += C.map(function (x, i) { var v = i === 2; return part('<ellipse cx="' + x + '" cy="' + (v ? Y - 12 : Y) + '" rx="' + (v ? 130 : 50) + '" ry="' + (v ? 66 : 24) + '" fill="#FBFAF7" stroke="#C9B9AC" stroke-width="1.5" stroke-dasharray="7 7"/>', KP({ on: 0, off: v ? '2@village' : '2@person' })); }).join('') + family(Y, 1.1, [{ on: 2, now: ['2@person', '5@karl'], wait: '@person' }, { on: 2, now: ['2@person'], wait: L(2, '@person') + 300 }, { on: 2, now: ['2@village', '5@village'], wait: '@village' }, { on: 3, now: ['3@line', '5@two'], wait: '@line' }, { on: 4, now: ['4@line', '5@two'], wait: '@line' }]);
    s += t.lab(270, 582, 'Two lines from Karl to the village', { on: 5, now: ['5@follows'], wait: '@follows' });
    s += t.small(1184, 632, 'Example family', { on: 0 }, 'end');
    return { s: s };
  };

  // the entities of the payment and their links, y: the middle
  var EN = ['Orchard Water', 'ClearPath', 'Cedar Bank'];
  function chain(y, X, o, types, N, c) { N = N || EN; var e = N.map(function (q, i) { return t.ew(q) / 2; }), T = types || ['paid through', 'settles at']; return N.map(function (q, i) { return t.ent(X[i], y, q, o[i], (c || [])[i]); }).join('') + [0, 1].map(function (i) { return o[3 + i] ? t.link(X[i] + e[i], X[i + 1] - e[i + 1], y, T[i], o[3 + i], null, 56) : ''; }).join(''); }
  t.chain = chain;

  // step 6: the tree above, the payment below
  S[6] = function () {
    var s = '', zero = { on: 0 }, Y = 422;
    s += keep(text(96, 208, 'Family tree', B), { on: 0 }) + family(236, .82, [zero, zero, zero, zero, zero]);
    s += keep(text(96, Y + 8, 'Payments', B), { on: 1, wait: '@payments' });
    s += chain(Y, C, [{ on: 2, now: ['2@orchard', '4@company'], wait: '@orchard' }, { on: 2, now: ['2@clearpath'], wait: '@clearpath' }, { on: 2, now: ['2@cedar', '4@bank'], wait: '@cedar' }, { on: 3, now: ['3@type', '3@paid', '4@hops'], wait: '@line' }, { on: 3, now: ['3@type', '4@hops'], wait: L(3, '@line') + 400 }]);
    s += part('<rect x="282" y="336" width="' + (832) + '" height="126" rx="16" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="8 7"/>', KP({ on: 5, wait: '@graph' }));
    s += t.slot(96, 492, 330, 84, '2@entity') + t.slot(450, 492, 330, 84, '3@link') + t.slot(804, 492, 380, 84, '4@step');
    s += t.block(96, 492, 330, 84, ['Entity', 'A thing with a name'], NAVY, { on: 2, now: ['2@entity'], wait: '@entity' }, { h: 1 }) + t.block(450, 492, 330, 84, ['Link', 'A line with a type'], NAVY, { on: 3, now: ['3@link'], wait: '@link' }, { h: 1 }) + t.block(804, 492, 380, 84, ['Hop', 'One step along a link'], NAVY, { on: 4, now: ['4@hop'], wait: '@step' }, { h: 1 });
    s += t.lab(96, 616, 'Together: a knowledge graph', { on: 5, now: ['5@graph'], wait: '@together' });
    return { s: s };
  };

  // step 7: the two tables with the real rows
  S[7] = function () {
    var s = '', X = 96, W = 1088, X2 = 434, xs = [X2 + 24, X2 + 224, X2 + 450, X2 + 610], y = function (i) { return 278 + i * 46; };
    s += keep('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="306" rx="14"/>' + k.head(X, 106, W, 'data', 'Postgres', '#F6EBE7'), { on: 0 });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="168" width="300" height="230" rx="10"/>' + text(X + 30, 200, 'Entities', B) + '<path class="rule" d="M' + (X + 30) + ',250 H' + (X + 300) + '"/>', KP({ on: 1, now: ['1@two', '2@table'], wait: '@two' })) + keep(text(X + 30, 238, 'name', { c: 'k' }), { on: 2, wait: '@name' });
    s += part('<rect class="hl" x="' + (X2 - 4) + '" y="168" width="740" height="230" rx="10"/>' + text(xs[0], 200, 'Links', B) + '<path class="rule" d="M' + xs[0] + ',250 H' + (X2 + 716) + '"/>', KP({ on: 1, now: ['1@two', '3@table'], wait: L(1, '@two') + 300 }));
    s += EN.map(function (q, i) { return keep(text(X + 30, y(i) + 8.2, q), { on: 2, wait: L(2, '@name') + i * 200 }); }).join('');
    var RW = [['Orchard Water', 'PAID_THROUGH', 'ClearPath', '50'], ['ClearPath', 'SETTLES_AT', 'Cedar Bank', '79']];
    s += ['from', 'type', 'to'].map(function (q, j) { return keep(text(xs[j], 238, q, { c: 'k' }) + RW.map(function (r, i) { return text(xs[j], y(i) + 8.2, r[j]); }).join(''), { on: 3, wait: ['@where', '@type', '@to'][j] }); }).join('');
    s += part('<rect class="hl" x="' + (xs[3] - 14) + '" y="212" width="96" height="136" rx="8"/>' + text(xs[3], 238, 'note', { c: 'k' }) + text(xs[3], y(0) + 8.2, '50', B) + text(xs[3], y(1) + 8.2, '79', B), KP({ on: 4, now: ['4@number'], wait: '@number' }));
    s += t.slot(X, 452, 600, 92, '4@note') + t.slot(734, 452, 450, 92, '5@table');
    s += t.block(X, 452, 600, 92, ['Note 50', 'Payments to Orchard Water go through ClearPath.'], BLUE, { on: 4, now: ['4@note', '5@source'], wait: '@note' }, { h: 1 });
    s += t.block(734, 452, 450, 92, ['Link with no note', 'The table refuses it'], RED, { on: 5, now: ['5@refuses'], wait: '@table' }, { h: 1 });
    s += t.small(X, 632, 'Real rows of our test database', { on: 2, wait: '@name' });
    return { s: s };
  };

  // step 8: the query and the walk
  S[8] = function () {
    var K = k.tok.k, s = '', X = 96, W = 640, H = 41, EX = 900, Y = [150, 300, 450], ly = function (i) { return 196 + i * H; };
    s += keep(k.paper(X, 106, W, 408, 'The query', '#8793AC'), { on: 0 });
    s += [[K('WITH RECURSIVE') + ' walk ' + K('AS') + ' (', ['2@recursive']], ['  ' + K('SELECT') + ' id, 0 ' + K('AS') + ' depth ' + K('FROM') + ' entities', ['3@starts']], ['  ' + K('WHERE') + ' id = ' + K('ANY') + '(start)', ['3@starts']], ['  ' + K('UNION ALL'), []], ['  ' + K('SELECT') + ' l.dst, w.depth + 1', ['4@takes', '5@same']], ['  ' + K('FROM') + ' walk w ' + K('JOIN') + ' links l ' + K('ON') + ' l.src = w.id', ['4@takes', '5@same']], ['  ' + K('WHERE') + ' w.depth &lt; 2', ['6@limit']], [')', []]].map(function (l, i) { return part(k.hi(X + 12, ly(i), W - 24) + k.mono(X + 24, ly(i) + 8, l[0]), { on: 1, now: l[1], wait: 200 + 160 * i, cls: 'code' }); }).join('');
    s += Y.map(function (y, i) { return part('<rect x="' + (EX - 100) + '" y="' + (y - 27) + '" width="200" height="54" rx="27" fill="none" stroke="#C3CAD8" stroke-width="1.5" stroke-dasharray="7 7"/>', KP({ on: 0, off: (i + 3) + (i ? '@arrives' : '@orchard') })); }).join('');
    s += t.ent(EX, Y[0], EN[0], { on: 3, now: ['3@orchard'], wait: '@orchard' }) + t.ent(EX, Y[1], EN[1], { on: 4, now: ['4@clearpath'], wait: '@arrives' }) + t.ent(EX, Y[2], EN[2], { on: 5, now: ['5@cedar'], wait: '@arrives' });
    s += [0, 1].map(function (i) { return part(arrow('M' + EX + ',' + (Y[i] + 36) + ' V' + (Y[i + 1] - 48), [EX, Y[i + 1] - 36], NAVY, { a: 90 }), { on: 4 + i, cls: 'draw keep', wait: i ? '@same' : '@takes' }) + t.lab(EX + 24, (Y[i] + Y[i + 1]) / 2, i ? 'settles at' : 'paid through', { on: 4 + i, now: [i ? '5@same' : '4@link'], wait: i ? '@same' : '@link' }); }).join('');
    s += ['Start', '1 hop', '2 hops'].map(function (q, i) { return keep(text(1184, Y[i] + 8.2, q, { a: 'end', c: 'k' }), { on: 3 + i, wait: i ? '@arrives' : '@orchard' }); }).join('');
    s += keep('<path d="M770,512 H1184" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="8 7"/>', { on: 6, wait: '@limit' }) + t.lab(770, 548, 'Limit: 2 hops', { on: 6, now: ['6@limit'], wait: '@limit' });
    s += t.block(X, 540, 330, 58, 'Two notes to the model', BLUE, { on: 7, now: ['7@notes'], wait: '@notes' }) + part(arrow('M438,569 H478', [490, 569], GREEN), { on: 7, cls: 'draw keep', wait: '@answers' }) + t.block(502, 540, 234, 58, 'Cedar Bank', GREEN, { on: 7, now: ['7@cedar'], wait: '@answers' }, { b: 1 });
    s += t.small(X, 636, 'Shortened query, real walk and answer', { on: 1, wait: 600 });
    return { s: s };
  };

  // step 9: a question with no name
  S[9] = function () {
    var s = '', X = [600, 836, 1080], Y = 336, y2 = 566;
    s += keep(text(96, 138, 'Question', B), { on: 0 }) + part('<rect x="96" y="156" width="1000" height="58" rx="10" fill="none" stroke="#A9B5CD" stroke-width="1.6" stroke-dasharray="7 7"/>', KP({ on: 0, off: '2@which' }));
    s += t.block(96, 156, 1000, 58, 'Which bank settles the payments to the water company of Lakeview?', NAVY, { on: 2, now: ['2@water'], wait: L(2, '@which', 0) + 350 });
    s += chain(Y, X, [{ on: 0, now: ['1@start', '5@start'] }, { on: 0, now: ['5@links'] }, { on: 0, now: ['5@links'] }, { on: 5, now: ['5@links'], wait: '@links' }, { on: 5, now: ['5@links'], wait: L(5, '@links') + 300 }], ['', '']);
    s += part(label(0, 258, 'Graph alone: no such name', null, { left: 498 }), { on: 3, off: 5, now: ['3@nothing'], wait: '@name' });
    s += t.block(96, 286, 346, 100, ['Orchard Water is the', 'water company of Lakeview.'], GREEN, { on: 4, now: ['4@note', '5@search'], wait: '@note' }) + part(arrow('M250,222 V262', [250, 274], GREEN, { a: 90 }), { on: 4, cls: 'draw keep', wait: '@search' }) + part(label(0, 246, 'Search', null, { left: 274 }), { on: 4, now: ['4@search'], wait: '@search' });
    s += part(arrow('M450,336 H476', [488, 336], GREEN), { on: 5, cls: 'draw keep', wait: '@start' });
    s += part('<path class="rule" d="M96,426 H1184"/>', KP({ on: 0 }));
    s += part(k.halo(290, y2 - 14, 60, 28) + k.draw('CardBox', 290, y2 - 14, 2.1, { n: 6, up: 1 }), KP({ on: 0, now: ['6@box'] })) + t.man(170, y2, 1.12, D, { on: 0, now: ['2@daniel', '6@daniel'] }) + t.mid(170, y2 + 40, 'Daniel', { on: 0, now: ['2@daniel', '6@daniel'] });
    s += t.man(X[0], y2, 1.12, F.karl, { on: 6, now: ['6@first'], wait: '@first' }) + t.man(X[1], y2, 1.12, F.anna, { on: 6, now: ['6@lines'], wait: '@follows' }) + t.place('Village', X[2], y2 - 34, .62, { on: 6, now: ['6@lines'], wait: L(6, '@follows') + 300 });
    s += ['Karl', 'Anna', 'Oakfield'].map(function (q, i) { return t.mid(X[i], y2 + 42, q, { on: 6, now: [i ? '6@lines' : '6@first'], wait: i ? L(6, '@follows') + (i - 1) * 300 : '@first' }); }).join('');
    s += [[372, 550], [644, 786], [880, 984]].map(function (q, i) { return part(arrow('M' + q[0] + ',' + (y2 - 42) + ' H' + (q[1] - 12), [q[1], y2 - 42], '#A06353'), { on: 6, cls: 'draw keep', wait: i ? L(6, '@follows') + (i - 1) * 300 : '@first' }); }).join('');
    s += t.mid(296, y2 + 40, 'Cards', { on: 0, now: ['6@card'] }) + t.small(1184, 146, 'Real search and walk', { on: 4, wait: '@note' }, 'end');
    return { s: s };
  };
})();
