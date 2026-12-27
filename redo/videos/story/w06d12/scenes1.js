/* Steps 2 to 8: the log of the search, the family cards, the names, the graph of the code, two tables, the recursive query, the start of the walk. */
(function () {
  var k = KIT, S = k.S, t = k.q12, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s, F = t.FAM;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 2: the issue and the log
  S[2] = function () {
    var s = '', W = 1088, R = [['1', 'Payments to Orchard Water go through ClearPath.', 2, '@first', '2@helps'], ['2', 'RiverPay settles its payments at Harbor Bank.', 2, L(2, '@first') + 300, ''], ['...', '', 2, L(2, '@first') + 600, ''], ['8', 'ClearPath settles its payments at Cedar Bank.', 4, '@eight', '4@eight']];
    s += w.issue(X, 108, 640, 156, 'Bot names the wrong bank', 71, { on: 1, now: ['1@issue'], wait: '@issue' }, { by: 'this morning', repo: 'bill-app / help-bot' }) + w.who('Tom', 1010, 238, 1.6, { on: 0, now: ['1@tom', '6@tom'] });
    s += w.term(X, 318, W, 250, 'search.log', { on: 1, now: ['1@log'], wait: '@log' }) + w.cmd(X + 12, 390, W - 24, 'question: Which bank settles the payments to Orchard Water?', { on: 1, now: ['5@question'], wait: '@log' }) + R.map(function (r, i) { return w.cmd(X + 12, 430 + i * 38, W - 24, r[0] + (r[0].length > 1 ? '  ' : '    ') + r[1], { on: r[2], now: r[4] ? [r[4]] : [], wait: r[3] }, i === 3 ? 1 : 0); }).join('');
    s += w.ltag('The bot reads only five', X, 610, { on: 4, now: ['4@five'], wait: '@five' }) + w.ltag('ClearPath: a payment network', 388, 610, { on: 3, off: 5, now: ['3@network'], wait: '@network' }) + w.ltag('No “Orchard Water” in this note', 388, 610, { on: 5, now: ['5@name'], wait: '@name' }) + w.ltag('Both notes: 10 of 24', 780, 610, { on: 6, now: ['6@ten'], wait: '@both' });
    return { s: s };
  };

  // step 3: the family cards, and then the tree
  S[3] = function () {
    var s = '', Y = 500, C = [250, 640, 1010];
    // the box with one card for each person; a card comes out of it and grows to its place
    var BX = [640, 560], slip = function (id, n) { return part('<g id="' + id + '"><rect x="-210" y="-80" width="420" height="160" rx="12" fill="#fff" stroke="#C48C7D" stroke-width="2"/><path d="M-210,-34 V-68 a12,12 0 0 1 12,-12 H198 a12,12 0 0 1 12,12 V-34 Z" fill="#E9B8A9"/></g>', { on: n, off: n + 1, cls: 'plain keep' }); };
    s += part('<ellipse class="halo" cx="' + BX[0] + '" cy="' + (BX[1] + 4) + '" rx="150" ry="72"/>' + k.draw('CardBox', BX[0], BX[1], 6.4, { n: 6 }), KP({ on: 1, off: 4, now: ['1@box'], wait: '@box' })) + part(k.label(0, 540, 'One card for each person', null, { left: 800 }), { on: 1, off: 4, now: ['1@each'], wait: '@each' }) + slip('fk', 1) + slip('fa', 3);
    s += t.card(X, 158, 420, 'Karl, your grandfather', [['Mother', 'Anna'], ['Village', '?']], { on: 1, now: ['1@family'], wait: L(1, '@family', 50) }, [['2@names'], ['2@live']]) + t.card(620, 158, 420, 'Anna', [['Lived in', 'Oakfield']], { on: 3, now: ['3@anna'], wait: L(3, '@anna', 500) }, [['3@village']]);
    s += w.ar('M528,234 H590', [602, 234], { on: 3, wait: '@next' });
    s += t.man(C[0], Y, 1.3, F.karl, { on: 4, now: ['4@family'], wait: '@draw' }) + t.man(C[1], Y, 1.3, F.anna, { on: 4, now: ['4@family'], wait: L(4, '@draw') + 300 }) + t.place('Village', C[2], Y - 16, .86, { on: 4, now: ['4@family'], wait: L(4, '@draw') + 600 }) + ['Karl', 'Anna', 'Oakfield'].map(function (n, i) { return w.tag(n, C[i], Y + (i === 2 ? 74 : 44), { on: 4, wait: L(4, '@draw') + i * 300 }); }).join('');
    s += t.link(C[0] + 48, C[1] - 48, Y - 40, 'mother', { on: 4, now: ['4@lines'], wait: '@follow' }, '#A06353') + t.link(C[1] + 48, C[2] - 110, Y - 40, 'lived in', { on: 4, now: ['4@lines'], wait: L(4, '@follow') + 500 }, '#A06353') + w.note(1184, 634, 'Example family', { on: 1 }, 'end');
    var out = function (id, n, u, x, y) { return function (mv) { var b = [BX[0], BX[1] - 90]; k.morph(id, mv, [[0, b, .3, 0], [Math.max(1, u - 850), b, .3, 0], [Math.max(2, u - 700), b, .3, 1, 'ease-in-out'], [u + 50, [x, y], 1, 1], [u + 350, [x, y], 1, 0]]); }; };
    return { s: s, go: { 1: out('fk', 1, L(1, '@family'), X + 210, 238), 3: out('fa', 3, L(3, '@anna', 500), 830, 238) } };
  };

  S[4] = function () {
    var s = w.txt(X + 24, 136, 'In the family tree', { on: 0 }, B) + w.txt(606, 136, 'In your data', { on: 1, wait: '@notes' }, B);
    [['A person, a village', 'An entity', 'Orchard Water', 2, '@person', '@entity', PL], ['A line', 'A link, with a type', 'paid through', 3, '@line', '@link', TE], ['One step on a line', 'A hop', 'the bank is 2 hops away', 4, '@step', '@hop', BL], ['The full tree', 'A knowledge graph', 'all links together', 5, '@all', '@knowledge', OL]].forEach(function (r, i) {
      var y = 200 + i * 92;
      s += w.card(X, y - 30, 380, [r[0]], { on: 0, now: [r[3] + r[4]] }, r[6]) + w.ar('M490,' + y + ' H564', [576, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="584" y="' + (y - 36) + '" width="606" height="72" rx="13"/><rect class="sheet" x="590" y="' + (y - 30) + '" width="594" height="60" rx="11"/>' + text(614, y + 8, r[1], B) + text(876, y + 8, r[2], { c: 'k' }), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] }));
    });
    s += w.ltag('You know which line to take', X, 578, { on: 6, now: ['6@know'], wait: '@know' }) + w.ltag('A query takes all of them', 590, 578, { on: 6, now: ['6@query'], wait: '@query' });
    return { s: s };
  };

  // step 5: who calls it, and who calls the callers
  S[5] = function () {
    var s = '', Y = 422, I = [{ k: 'a', t: 'chat()', w: 200, h: 100, c: 'blue', fs: 33, d: 62, r: 20, p: P(206, Y), b: 2, at: L(2, '@function'), way: 'drop', up: 80 }], add = function (key, n, x, W, c, b, at) { I.push({ k: key, t: n, w: W, h: 92, c: c, fs: 30, d: 56, r: 18, p: P(x, Y), b: b, at: at, way: 'drop', up: 80 }); };
    add('b', '83', 500, 150, 'mint', 4, L(4, '@eighty')); add('d', '58', 780, 150, 'clay', 5, L(5, '@two')); add('e', '40', 1060, 150, 'clay', 5, L(5, '@two', 350));
    s += w.ide(X, 108, 700, 174, 'llm.py', { on: 1, now: ['1@editor', '2@function'], wait: '@graph' }, 'Python') + w.src(X + 12, 196, 676, 1, K('def') + ' ' + f('chat') + '(messages, **options):', { on: 1, now: ['2@change'], wait: '@graph' }) + w.src(X + 12, 236, 676, 2, '    ' + K('return') + ' send(messages, **options)', { on: 1, wait: '@graph' }) + w.ltag('Find all references', 836, 196, { on: 2, now: ['2@calls'], wait: '@who' });
    s += w.ar('M424,' + Y + ' H330', [318, Y], { on: 3, wait: '@call' }, NAVY, { a: 180 }) + w.ar('M698,' + Y + ' H594', [582, Y], { on: 5, wait: '@two' }, NAVY, { a: 180 }) + w.ar('M978,' + Y + ' H874', [862, Y], { on: 5, wait: L(5, '@two') + 350 }, NAVY, { a: 180 });
    s += w.txt(500, 512, 'call it', { on: 4, now: ['4@functions'], wait: '@eighty' }, { a: 'middle' }) + w.txt(780, 512, 'call these', { on: 5, wait: '@two' }, { a: 'middle' }) + w.txt(1060, 512, 'and call these', { on: 5, wait: L(5, '@two') + 350 }, { a: 'middle' });
    s += w.ltag('Text search finds these', 380, 562, { on: 4, now: ['4@text'], wait: '@text' }) + w.ltag('98 more, only the graph shows them', 760, 562, { on: 5, now: ['5@ninety', '6@break'], wait: '@ninety' }) + w.note(X, 626, 'Counted in our copy of the course code', { on: 4, wait: '@eighty' });
    var D = k.blocks('c5', I, { on: 0 }, [2800, '50% 60%']); return { s: s + D.s, go: D.all(6) };
  };

  // step 6: two tables
  S[6] = function () {
    var s = '', W = 1088, U = W - 24, Y = 330;
    s += w.term(X, 108, W, 150, 'psql', { on: 1, now: ['1@tables'], wait: '@builds' }) + w.cmd(X + 12, 184, U, 'CREATE TABLE entities (id, name UNIQUE);', { on: 2, now: ['2@first'], wait: '@first' }) + w.cmd(X + 12, 224, U, 'CREATE TABLE links (src, rel, dst, note_id NOT NULL, from_day, to_day);', { on: 3, now: ['3@second', '5@table'], wait: '@second' });
    s += w.paper(X, 292, 300, 266, 'entities', PL, { on: 2, now: ['2@name'], wait: '@row' }) + ['Orchard Water', 'ClearPath', 'Cedar Bank'].map(function (n, i) { return w.txt(X + 24, 400 + i * 52, String(i + 1), { on: 2, wait: L(2, '@row') + i * 200 }, { c: 'k' }) + w.txt(X + 64, 400 + i * 52, n, { on: 2, wait: L(2, '@row') + i * 200 }, B); }).join('');
    s += w.paper(430, 292, 754, 266, 'links', TE, { on: 3, now: ['3@links'], wait: '@links' }) + [['from', 456], ['type', 640], ['to', 850], ['note', 1066]].map(function (c, i) { return w.txt(c[1], 400, c[0], { on: i === 3 ? 4 : 3, wait: i === 3 ? '@number' : '@links' }, { c: 'k' }); }).join('');
    s += [['Orchard Water', 'PAID_THROUGH', 'ClearPath', '50'], ['ClearPath', 'SETTLES_AT', 'Cedar Bank', '79']].map(function (r, i) { var y = 454 + i * 52; return w.txt(456, y, r[0], { on: 3, now: ['3@from'], wait: '@from' }, B) + w.txt(640, y, r[1], { on: 3, now: ['3@type'], wait: '@type' }) + w.txt(850, y, r[2], { on: 3, now: ['3@where'], wait: '@where' }, B) + w.txt(1066, y, r[3], { on: 4, now: ['4@number'], wait: '@number' }, B); }).join('');
    s += w.ltag('The source of each fact', 850, 602, { on: 4, now: ['4@source'], wait: '@source' }) + w.ltag('No note, no link', 430, 602, { on: 5, now: ['5@refuses'], wait: '@possible' });
    return { s: s };
  };

  // step 7: the walk
  S[7] = function () {
    var s = '', Y = 212, XS = [230, 640, 1050], N = ['Orchard Water', 'ClearPath', 'Cedar Bank'], C = ['blue', 'white', 'mint'], bt = [3, 4, 4], wd = ['@orchard', '@clearpath', '@cedar'];
    var I = N.map(function (n, i) { return { k: 'n' + i, t: n, w: 262, h: 100, c: C[i], fs: 31, d: 64, r: 20, p: P(XS[i], Y), b: bt[i], at: L(bt[i], wd[i]), way: 'drop', up: 90, hop: i === 0 ? [[3, L(3, '@orchard') + 900]] : [] }; });
    s += w.ar('M372,' + Y + ' H490', [502, Y], { on: 3, wait: '@link' }) + w.ar('M782,' + Y + ' H900', [912, Y], { on: 4, wait: '@again' }) + w.txt(436, Y - 26, 'hop 1', { on: 3, now: ['3@link'], wait: '@link' }, { a: 'middle', s: w.bold }) + w.txt(846, Y - 26, 'hop 2', { on: 4, now: ['4@again'], wait: '@again' }, { a: 'middle', s: w.bold });
    s += w.txt(640, 312, 'note 50', { on: 4, now: ['6@notes'], wait: '@clearpath' }, { a: 'middle', c: 'k' }) + w.txt(1050, 312, 'note 79', { on: 4, now: ['6@notes'], wait: '@cedar' }, { a: 'middle', c: 'k' });
    s += w.ide(X, 352, 700, 206, 'walk.sql', { on: 1, now: ['1@query'], wait: '@query' }, 'SQL') + [[K('WITH RECURSIVE') + ' walk ' + K('AS') + ' (start', 1, '@query', '2@recursive'], [K('UNION ALL') + ' next link ' + K('FROM') + ' walk ' + K('JOIN') + ' links', 2, '@result', '2@again'], [K('WHERE') + ' depth &lt; 2)', 2, L(2, '@again') + 300, '5@limit']].map(function (r, i) { return w.src(X + 12, 440 + i * 40, 676, i + 1, r[0], { on: r[1], now: [r[3]], wait: r[2] }); }).join('') + w.note(X, 592, 'Short form of the query', { on: 2, wait: 0 });
    s += w.ltag('Two hops: stop', 836, 384, { on: 5, now: ['5@stops'], wait: '@limit' }) + w.win(836, 424, 348, 134, 'Help bot', 'chat', { on: 6, now: ['6@answers'], wait: '@model' }) + w.txt(862, 526, 'Cedar Bank', { on: 6, now: ['6@cedar'], wait: '@cedar' }, B) + w.ok(1148, 518, { on: 6, wait: '@cedar' });
    var D = k.blocks('w7', I, { on: 0 }, [2800, '50% 35%']); return { s: s + D.s, go: D.all(6) };
  };

  // step 8: the search finds the start
  S[8] = function () {
    var s = '', Y = 470, XS = [230, 640, 1050], N = ['Orchard Water', 'ClearPath', 'Cedar Bank'], C = ['blue', 'white', 'mint'];
    s += w.win(X, 108, 690, 134, 'Daniel asks', 'chat', { on: 1, now: ['2@ask'], wait: '@start' }) + w.txt(X + 26, 208, 'Which bank gets my payment to Orchard Water?', { on: 1, off: '2@which', now: ['1@name'], wait: '@name' }) + w.txt(X + 26, 208, '... to the water company of Lakeview?', { on: 2, now: ['2@company', '3@name'], wait: '@which' }, B);
    s += h.duo(820, 108, 364, 'Search for a name', 'Orchard Water: found', { on: 1, off: '3@no', now: ['1@code'], wait: '@code' }, TE) + h.duo(820, 108, 364, 'Search for a name', 'Nothing found', { on: 3, now: ['3@nothing'], wait: '@no' }, RE);
    s += w.card(X, 284, 1088, ['Search by meaning, the closest note:', '“Orchard Water is the water company of Lakeview.”'], { on: 4, now: ['4@search', '4@note'], wait: '@search' }, BL) + w.ar('M230,384 V398', [230, 410], { on: 4, wait: '@orchard' }, NAVY, { a: 90 });
    s += w.ar('M372,' + Y + ' H490', [502, Y], { on: 5, wait: '@links' }) + w.ar('M782,' + Y + ' H900', [912, Y], { on: 5, wait: L(5, '@links') + 400 });
    s += w.tag('The search finds the start', 262, 574, { on: 5, now: ['5@start'], wait: '@search' }) + w.tag('The links find the rest', 846, 574, { on: 5, now: ['5@rest'], wait: '@links' });
    var D = k.blocks('s8', N.map(function (n, i) { return { k: 'n' + i, t: n, w: 262, h: 92, c: C[i], fs: 30, d: 58, r: 19, p: P(XS[i], Y), b: i ? 5 : 4, at: i ? L(5, '@links', i * 400 - 200) : L(4, '@orchard'), way: 'drop', up: 80 }; }), { on: 0 }, [2800, '50% 65%']);
    return { s: s + D.s, go: D.all(5) };
  };
})();
