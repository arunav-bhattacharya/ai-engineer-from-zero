/* Steps 16 to 18 and 20 to 24: the index in the terminal, the count of the misses, two mistakes with no error, where you meet it, when, dos and don'ts, the whole picture.
   All times and counts are from one test: 300,000 made-up offers with 384 numbers, twenty questions, Postgres 18, pgvector 1.0, on our computer. */
(function () {
  var k = KIT, S = k.S, t = k.g, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, PETER = Object.assign({}, k.CAST.Peter, { hat: undefined });
  var TEST = 'Our test: 300,000 rows, 20 questions';

  // step 16: the index, and the plan again
  S[16] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 206 + i * 34; }, Z = k.v5.sql('sq16', X + 12, 206, W - 24, 'CREATE INDEX offers_hnsw ON offers USING hnsw (embedding vector_cosine_ops);', { on: 1, now: ['1@create'], wait: '@writes' }, L(1, '@writes', 0) + 150, 42); k.dir = 'farm-market';
    s += t.term(X, 104, W, 300, 'Terminal', { on: 0, now: ['1@command'] }) + t.cmd(X + 12, 172, W - 24, '$ psql market', { on: 0 }) + Z.s;
    [0, ['CREATE INDEX   (61 seconds)', 2, '@ready', ['2@minute']], ['market=# EXPLAIN ANALYZE SELECT id FROM offers ORDER BY embedding &lt;=&gt; $1 LIMIT 10;', 3, '@query', ['3@query']], ['Limit (actual time=1.463..1.488 rows=10)', 3, '@plan', []], ['  -&gt; Index Scan using offers_hnsw on offers', 4, '@gone', ['4@index']], ['Execution Time: 1.515 ms', 4, '@index', []]].forEach(function (l, i) { if (l) s += t.cmd(X + 12, y(i), W - 24, l[0], { on: l[1], now: l[3], wait: l[2] }, 0); });
    s += t.paper(X, 424, 700, 186, 'Time for one question', NAVY, { on: 5, now: ['5@fifty'], wait: 0 });
    [['Before', 109, '109 ms', '@before', '#C79C8C'], ['Now', 2.3, '2.3 ms', '@now', '#8DA3C4']].forEach(function (q, i) { var yy = 522 + i * 50; s += part(text(X + 28, yy + 8, q[0], B) + '<rect x="' + (X + 140) + '" y="' + (yy - 14) + '" width="' + Math.max(8, q[1] * 4) + '" height="28" rx="6" fill="' + q[4] + '"/>' + text(X + 156 + Math.max(8, q[1] * 4), yy + 8, q[2], B), KP({ on: 5, now: ['5' + q[3]], wait: q[3] })); });
    s += t.duo(820, 424, 364, 'About 50 times faster', 'The same question', { on: 5, now: ['5@fifty'], wait: '@fifty' }, '#7FA487', 0, { on: 5, wait: '@faster' }) + part(label(0, 572, 'Fast. But is it right?', null, { left: 820 }), { on: 6, now: ['6@half'], wait: '@half' });
    s += t.note(1184, 634, TEST + ', the middle value', { on: 5, wait: '@before' }, 'end');
    var go = {}, g; for (g = 0; g <= 6; g++) (function (g) { go[g] = function (mv) { Z.go(g, mv); }; })(g);
    return { s: s, dy: 2, go: go };
  };

  // step 17: twenty questions in two trays: how many of the true ten did the index find?
  S[17] = function () {
    var s = '', X = 96, tray = function (id, y, b, one, title, w1, o) {
      var items = []; for (var i = 0; i < 20; i++) { var bad = i === 13 && one; items.push({ k: 'q' + i, t: bad ? '0' : '10', w: 42, h: 48, c: 'mint', c2: bad ? 'clay' : 0, f: { d: 26, r: 10, fs: 22 }, x: -499 + i * 52.5, y: 24, z: -8, up: 90, path: bad ? [[b, 'drop', L(b, w1, 0) + i * 45, 540], [b + 2, 'hop', L(b + 2, '@one', 0), 760, 0, 1]] : [[b, 'drop', L(b, w1, 0) + i * 45, 540]] }); }
      return k.d3({ id: id, P: { x: 640, y: y, rx: -13 }, W: 1082, H: 124, g: { d: 46, r: 20, e: 6 }, title: title, items: items, o: o, cam: [2600, '50% 40%'] });
    };
    s += t.duo(X, 102, 532, '1. Exact search', 'Gives the true best ten', { on: 1, now: ['2@exact'], wait: '@runs' }, '#7FA487', 0, { on: 2, wait: '@true' }) + t.duo(652, 102, 532, '2. With the index', 'How many of the ten did it find?', { on: 2, now: ['2@index', '3@counts'], wait: '@index' }, '#8DA3C4', 0, { on: 3, wait: '@counts' });
    s += part(text(X, 262, '20 questions', B) + Array.apply(0, Array(20)).map(function (_, i) { var x = X + 24 + i * 54.7; return '<rect class="sheet" x="' + (x - 21) + '" y="342" width="42" height="48" rx="9"/>' + text(x, 374.4, '?', { a: 'middle', s: 'font-weight:650;fill:' + NAVY }); }).join(''), KP({ on: 1, off: 4, wait: '@twenty' }));
    var a = tray('k11a', 284, 4, 1, 'Recall with 40 candidates: 190 of 200', '@forty', { on: 4, wait: 0 }), b = tray('k11b', 430, 7, 0, 'Recall with 100 candidates: 200 of 200', '@hundred', { on: 7, wait: 0 });
    s += a.s + b.s + part(label(640, 292, 'Recall = the share of the true results that it found'), { on: 3, off: 4, now: ['3@recall'], wait: '@share' }) + part(label(0, 372, 'One customer gets none of the best ten', [806, 330], { left: 700 }), { on: 6, off: 7, now: ['6@none'], wait: '@customer' });
    s += part(text(X, 456, 'Recall: 190 ÷ 200 =', { s: 'font-weight:650;font-size:26px' }) + k.nums.chip(X + 262, 447, 90, '95%', '#4B7BD0', 46), KP({ on: 5, off: 7, now: [], wait: '@is' }));
    s += t.ltag('It found all 200 of the true results', X, 540, { on: 7, off: 8, now: ['7@all'], wait: '@found' });
    s += t.ide(X, 512, 620, 104, 'search.sql', { on: 8, now: ['8@code'], wait: 0 }) + t.src(X + 12, 582, 596, 1, C.k('SET') + ' hnsw.ef_search = ' + C.n('100') + ';', { on: 8, now: ['8@hundred'], wait: '@sets' }, 'add');
    s += w.pr(740, 512, 444, 104, 'Fast search', 215, { on: 8, now: ['8@pull'], wait: '@writes' }) + t.txt(764, 598, '2.6 ms, recall 200 of 200', { on: 8, wait: '@results' }, t.G) + t.note(1184, 638, TEST, { on: 4, wait: '@forty' }, 'end');
    return { s: s, dy: 0, go: k.both(a.go, b.go) };
  };

  // step 18: two signs for two distances, one index
  S[18] = function () {
    var s = '', V = 532, X = [96, 652];
    s += t.duo(96, 102, 1088, 'The index of Peter', 'Made for one distance: the cosine distance', { on: 3, now: ['3@index', '4@cosine'], wait: 0 }, '#7FA487', 0, { on: 3, wait: '@made' });
    s += t.duo(96, 102, 532, 'Mistake 1', 'It makes no error', { on: 1, off: 2, wait: '@two' }, RED, 0, { on: 1, off: 2, wait: '@no' }) + t.duo(652, 102, 532, 'Mistake 2', 'It makes no error', { on: 1, off: 2, wait: '@mistakes' }, RED, 0, { on: 1, off: 2, wait: '@no' });
    s += t.duo(96, 102, 1088, 'Mistake 1', 'The distance', { on: 2, off: 3, now: ['2@distance'], wait: 0 }, RED, 0, { on: 2, off: 3, wait: '@distance' }) + t.duo(96, 218, 532, 'Cosine distance', 'One way to measure', { on: 2, off: '4@query', wait: '@different' }, '#8DA3C4', 0, { on: 2, off: '4@query', wait: '@ways' }) + t.duo(652, 218, 532, 'Straight distance', 'Another way', { on: 2, off: '4@query', wait: '@different+250' }, '#8DA3C4', 0, { on: 2, off: '4@query', wait: '@ways+200' });
    [['Query of Peter', '&lt;=&gt;', 4, '@query', '@sign', 'Cosine distance', 'Index Scan', '2.3 ms', 4, '@sign'], ['Query of a teammate', '&lt;-&gt;', 5, '@teammate', '@sign', 'Straight distance', 'Parallel Seq Scan', '129 ms', 6, '@reads']].forEach(function (q, i) {
      var x = X[i]; s += t.ide(x, 218, V, 148, q[0], { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + t.src(x + 12, 292, V - 24, 1, C.k('ORDER BY') + ' embedding ' + C.n(q[1]) + ' question', { on: q[2], now: [q[2] + q[4]], wait: q[3] + '+200' }) + t.src(x + 12, 332, V - 24, 2, C.k('LIMIT') + ' ' + C.n('10'), { on: q[2], wait: q[3] + '+400' });
      s += t.duo(x, 386, V, 'The sign ' + q[1], q[5], { on: q[2], now: [q[2] + q[4]], wait: q[4] }, i ? RED : '#8DA3C4', 0, { on: q[2], wait: i ? '@straight' : '@sign' });
      s += t.term(x, 500, V, 112, 'Plan', { on: q[8], now: [q[8] + q[9]].concat(['7@plan']), wait: i ? 0 : '@sign' }) + t.cmd(x + 12, 580, V - 24, q[6] + '   ' + q[7], { on: q[8], now: i ? ['6@full'] : [], wait: i ? '@reads' : '@sign+400' }, i);
    });
    s += t.note(1184, 638, TEST, { on: 4, wait: '@sign' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 20: the filter comes after the index: forty candidates become about four
  S[20] = function () {
    var s = '', X = 96, items = [], hit = { 6: 0, 17: 1, 24: 2, 35: 3 }, i, ten = [], PX = 200;
    for (i = 0; i < 40; i++) { var c = i % 20, r = Math.floor(i / 20), ok = i in hit; items.push({ k: 'c' + i, t: '', w: 38, h: 48, c: ok ? 'mint' : 'sky', c2: ok ? 0 : 'slate', f: { d: 24, r: 9 }, x: -499 + c * 52.5, y: -8 + r * 58, z: -8, up: 100,
      path: ok ? [[3, 'drop', L(3, '@forty', 0) + i * 22, 560], [4, 'go', L(4, '@four', 0) + hit[i] * 160, 760, { x: 163 + hit[i] * 104, y: 470, z: 20, rx: -13, s: 1.12 }]] : [[3, 'out', 0]] }); }
    for (i = 0; i < 6; i++) items.push({ k: 'n' + i, t: '', w: 38, h: 48, c: 'mint', f: { d: 24, r: 9 }, at: { x: 163 + (4 + i) * 104, y: 470, z: 20, rx: -13, s: 1.12 }, up: 110, path: [[5, 'drop', L(5, '@goes', 200) + i * 240, 620]] });
    var a = k.d3({ id: 'k13', P: { x: 640, y: 262, rx: -13 }, W: 1082, H: 184, g: { d: 50, r: 22, e: 6 }, title: 'The index brings 40 candidates', o: { on: 2, wait: 0 }, items: items, cam: [2600, '50% 40%'],
      // the other regions come in at "forty" and leave at "filter takes out", in the same sentence
      more: { 3: function (mv) { if (mv) items.forEach(function (b, i) { if (i in hit || i > 39) return; var P = b.P, U = Object.assign({}, P, { y: P.y - 100 }), sm = function (p) { return Object.assign({}, p, { s: .001 }); }, a = L(3, '@forty', 0) + i * 22, z = L(3, '@takes', 0) + i * 14; v.move('k13' + b.k, true, [[0, sm(U)], [a, sm(U)], [a + 110, U, v.OUT], [a + 560, P], [z, P], [z + 260, sm(P)]]); }); } } });
    s += t.duo(96, 102, 1088, 'Mistake 2', 'The filter', { on: 1, off: 2, now: ['1@filter'], wait: 0 }, RED, 0, { on: 1, off: 2, wait: '@filter' });
    s += t.txt(X, 128, 'Only offers from region 3', { on: 2, now: ['2@region'], wait: '@region' }, B) + t.txt(1184, 128, '1 offer in 10', { on: 2, now: ['2@ten'], wait: '@ten' }, { a: 'end', s: 'font-weight:650' });
    for (i = 0; i < 10; i++) s += part('<rect x="' + (163 + i * 104 - 34) + '" y="432" width="68" height="78" rx="14" fill="none" stroke="#A9B5CD" stroke-width="2" stroke-dasharray="7 6"/>', KP({ on: 4, wait: '@page' }));
    s += t.txt(X, 412, 'The page has 10 places', { on: 4, now: ['4@page'], wait: '@page' }, B) + a.s;
    s += t.duo(X, 534, 532, 'First the index, then the filter', 'In our test, 2 to 9 rows came back', { on: 4, now: ['4@nine'], wait: 0 }, RED, 0, { on: 4, wait: '@tested' }) + t.duo(652, 534, 532, 'New version: it goes on until ten', 'Check your version. Count the rows', { on: 5, now: ['5@version', '6@count'], wait: '@version' }, '#7FA487', 0, { on: 6, wait: '@check' });
    return { s: s, dy: 0, go: a.go };
  };

  // step 21: the places where a developer meets it
  S[21] = function () {
    var s = '', X = 96, W = 352, c = function (i, title, icon, a, b, o, o2) { var x = X + i * 368; return t.win(x, 104, W, 214, title, icon, o) + t.txt(x + 24, 204, a, o2, B) + t.txt(x + 24, 246, b[0], o2) + (b[1] ? t.txt(x + 24, 282, b[1], o2) : ''); };
    s += c(0, 'Help bot', 'chat', 'Finds the right document', ['before the model writes', 'an answer'], { on: 0, now: ['2@bot'] }, { on: 2, wait: '@find' }) + c(1, 'Shop', 'browser', 'Similar products', ['“You looked at a ladder”'], { on: 3, now: ['3@shop'], wait: 0 }, { on: 3, wait: '@similar' }) + c(2, 'Ticket search', 'find', 'Old tickets, same bug', ['with other words'], { on: 3, now: ['3@tickets'], wait: '@team' }, { on: 3, wait: '@tickets' });
    s += t.txt(X, 366, 'Where the vectors stay', { on: 4, now: ['4@vectors'], wait: '@vectors' }, B);
    s += t.win(X, 386, W, 214, 'Postgres', 'postgres', { on: 4, now: ['5@postgres'], wait: '@database' }) + t.txt(X + 24, 486, 'A free add-on: pgvector', { on: 5, wait: '@add' }, B) + t.win(X + 368, 386, W, 214, 'Oracle', 'database', { on: 5, now: ['5@oracle'], wait: '@oracle' }) + t.txt(X + 392, 486, 'Built in', { on: 5, wait: '@built' }, B);
    s += t.txt(X + 24, 528, 'Next to the other data', { on: 5, wait: '@free' }) + t.txt(X + 392, 528, 'Next to the other data', { on: 5, wait: '@built+300' }) + t.win(X + 736, 386, W, 214, 'Only for vectors', 'qdrant', { on: 6, now: ['6@databases'], wait: 0 }) + t.txt(X + 760, 486, 'One more system to run', { on: 6, wait: '@only' }, B) + t.txt(X + 760, 528, 'The lesson: Inside', { on: 6, wait: '@inside' }) + t.txt(X + 760, 564, 'a vector database', { on: 6, wait: '@inside' });
    return { s: s, dy: 6 };
  };

  // step 22: three questions
  S[22] = function () {
    var A = [['Only some thousand texts?', 'Notes, the documents of a team', 'Yes', 'Exact search', 'Fast enough, it misses nothing', 2, 2, '@thousand', '@exact', '@enough'], ['Does a filter leave a few rows?', 'One customer, one region', 'Yes', 'A normal index on the filter', 'Then search these rows exactly', 3, 3, '@few', '@normal', '@exactly'], ['Many rows, and a slow query?', 'The plan says: sequential scan', 'Yes', 'A vector index, such as HNSW', 'And count what it misses', 4, 4, '@slow', '@index', '@count', 1]];
    return { s: t.ask3(A, 0), dy: 40 };
  };

  // step 23: dos and don'ts
  S[23] = function () {
    return { s: t.dos([
      ['Read the plan before and after', 'No error says: index not used', 1, '@read', '@because'],
      ['Count with your own questions', 'A good number hides a bad one', 2, '@count', '@because'],
      ['Use one distance in both places', 'Or the index does not help', 3, '@distance', '@or']], [
      ['Look only at the time', 'Fast and wrong is still wrong', 4, '@time', '@because'],
      ['Trust a short list', 'Count the rows after a filter', 5, '@trust', '@count'],
      ['Move to a new database at once', 'First try the one that you run', 6, '@move', '@first']]), dy: 30 };
  };

  // step 24: the whole picture, and one thing to do
  S[24] = function () {
    var s = '', TY = 416, items = [], r, c, WAY = { '0_1': 1, '3_2': 1, '5_3': 1 }, X = 96;
    for (r = 0; r < 4; r++) for (c = 0; c < 7; c++) { var way = (c + '_' + r) in WAY, no = Object.keys(WAY).indexOf(c + '_' + r); items.push({ k: 't' + r + c, t: '', w: 42, h: 32, c: 'slate', c2: way ? 'blue' : c === 2 && r === 0 ? 'clay' : 0, f: { d: 18, r: 9 }, x: -156 + c * 52, y: -46 + r * 42, z: -8, path: way ? [[0], [3, 'hop', L(3, '@neighbor', -200) + no * 420, 760, 0, 1]] : c === 2 && r === 0 ? [[0], [3, 'hop', L(3, '@miss', -100), 760, 0, 1]] : [[0]] }); }
    var d = k.d3({ id: 'k17', P: { x: 640, y: 238, rx: -9, ry: -12 }, W: 408, H: 250, g: { d: 64, r: 24, e: 7 }, title: 'Vector database', items: items, cam: [2400, '50% 34%'] });
    s += t.duo(X, 132, 270, 'The question', 'Light wooden ladder', { on: 0, now: ['2@question'] }, NAVY) + t.duo(X, 250, 270, 'Its vector', '[0.8, 0.3, …]', { on: 2, now: ['2@numbers'], wait: '@model' }, '#84749B', 0, { on: 2, wait: '@numbers' }) + t.ar('M374,238 H400', [412, 238], { on: 2, wait: '@database' });
    s += d.s + t.ar('M868,238 H894', [906, 238], { on: 2, wait: '@closest' }, GREEN) + t.duo(918, 132, 266, 'Exact search', 'Reads all rows', { on: 3, now: ['3@exact'], wait: '@exact' }, '#7FA487', 0, { on: 3, wait: '@reads' }) + t.duo(918, 250, 266, 'The index', 'Fast, can miss', { on: 3, now: ['3@index'], wait: '@index' }, '#8DA3C4', 0, { on: 3, wait: '@miss' });
    s += t.paper(X, TY, 1088, 204, 'Your turn: five real questions', NAVY, { on: 4, now: [], wait: 0 });
    [['1. Run each one two times', 'Exact, then with the index', 5, '@run', '@exact'], ['2. Write two numbers', 'The time, and the share', 6, '@write', '@time'], ['3. Too low?', 'Raise the candidates', 7, '@low', '@raise']].forEach(function (q, i) { var x = 124 + i * 356; s += part('<rect class="hl" x="' + (x - 12) + '" y="' + (TY + 76) + '" width="346" height="96" rx="9"/>' + text(x, TY + 114, q[0], B), KP({ on: q[2], now: [q[2]], wait: q[3] })) + t.txt(x, TY + 152, q[1], { on: q[2], wait: q[4] }, t.GREY); });
    return { s: s, dy: 4, go: d.go };
  };
})();
