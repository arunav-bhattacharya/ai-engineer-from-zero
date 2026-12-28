/* Steps 2 to 8: the log of the search, the family cards, the names, the graph of the code, two tables, the recursive query, the start of the walk. */
(function () {
  var k = KIT, S = k.S, t = k.q12, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s, F = t.FAM;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 2: the issue and the log
  S[2] = function () {
    k.dir = 'help-bot'; var s = '', W = 1088, R = [['1', 'Payments to Orchard Water go through ClearPath.', 2, '@first', '2@helps'], ['2', 'RiverPay settles its payments at Harbor Bank.', 2, L(2, '@first') + 300, ''], ['...', '', 2, L(2, '@first') + 600, ''], ['8', 'ClearPath settles its payments at Cedar Bank.', 4, '@eight', '4@eight']];
    s += w.issue(X, 108, 640, 156, 'Bot names the wrong bank', 71, { on: 1, now: ['1@issue'], wait: '@issue' }, { by: 'this morning', repo: 'bill-app / help-bot' }) + w.who('Tom', 1010, 228, 1.5, { on: 0, now: ['1@tom', '6@tom'] });
    s += w.term(X, 300, W, 276, 'Terminal', { on: 1, now: [], wait: '@issue' }) + w.typ('ty2', X + 12, 368, W - 24, '$ tail search.log', { on: 1, wait: '@issue' }, L(1, '@opens') - 100, 44) + w.cmd(X + 12, 406, W - 24, 'question: Which bank settles the payments to Orchard Water?', { on: 2, now: ['5@question'], wait: 0 }) + R.map(function (r, i) { return w.cmd(X + 12, 442 + i * 36, W - 24, r[0] + (r[0].length > 1 ? '  ' : '    ') + r[1], { on: r[2], now: r[4] ? [r[4]] : [], wait: r[3] }, i === 3 ? 1 : 0); }).join('');
    s += w.ltag('The bot reads only five', X, 610, { on: 4, now: ['4@five'], wait: '@five' }) + w.ltag('ClearPath: a payment network', 388, 610, { on: 3, off: 5, now: ['3@network'], wait: '@network' }) + w.ltag('No “Orchard Water” in this note', 388, 610, { on: 5, now: ['5@name'], wait: '@name' }) + w.ltag('Both notes: 10 of 24', 780, 610, { on: 6, now: ['6@ten'], wait: '@both' });
    return k.typed({ s: s }, 6);
  };

  // step 4: the family cards, and then the tree
  S[4] = function () {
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

  // step 20: who calls it, and who calls the callers
  S[20] = function () {
    var s = '', Y = 422, I = [{ k: 'a', t: 'chat()', w: 200, h: 100, c: 'blue', fs: 33, d: 62, r: 20, p: P(206, Y), b: 2, at: L(2, '@function'), way: 'drop', up: 80 }], add = function (key, n, x, W, c, b, at) { I.push({ k: key, t: n, w: W, h: 92, c: c, fs: 30, d: 56, r: 18, p: P(x, Y), b: b, at: at, way: 'drop', up: 80 }); };
    add('b', '83', 500, 150, 'mint', 4, L(4, '@eighty')); add('d', '58', 780, 150, 'clay', 5, L(5, '@two')); add('e', '40', 1060, 150, 'clay', 5, L(5, '@two', 350));
    s += w.ide(X, 108, 700, 174, 'llm.py', { on: 1, now: ['1@editor', '2@function'], wait: '@graph' }, 'Python') + w.src(X + 12, 196, 676, 1, K('def') + ' ' + f('chat') + '(messages, **options):', { on: 1, now: ['2@change'], wait: '@graph' }) + w.src(X + 12, 236, 676, 2, '    ' + K('return') + ' send(messages, **options)', { on: 1, wait: '@graph' }) + w.ltag('Find all references', 836, 196, { on: 2, now: ['2@calls'], wait: '@who' });
    s += w.ar('M424,' + Y + ' H330', [318, Y], { on: 3, wait: '@call' }, NAVY, { a: 180 }) + w.ar('M698,' + Y + ' H594', [582, Y], { on: 5, wait: '@two' }, NAVY, { a: 180 }) + w.ar('M978,' + Y + ' H874', [862, Y], { on: 5, wait: L(5, '@two') + 350 }, NAVY, { a: 180 });
    s += w.txt(500, 512, 'call it', { on: 4, now: ['4@functions'], wait: '@eighty' }, { a: 'middle' }) + w.txt(780, 512, 'call these', { on: 5, wait: '@two' }, { a: 'middle' }) + w.txt(1060, 512, 'and call these', { on: 5, wait: L(5, '@two') + 350 }, { a: 'middle' });
    s += w.ltag('Text search finds these', 380, 562, { on: 4, now: ['4@text'], wait: '@text' }) + w.ltag('98 more, only the graph shows them', 760, 562, { on: 5, now: ['5@ninety', '6@break'], wait: '@ninety' }) + w.note(X, 626, 'Counted in our copy of the course code', { on: 4, wait: '@eighty' });
    var D = k.blocks('c5', I, { on: 0 }, [2800, '50% 60%']); return { s: s + D.s, go: D.all(6) };
  };

  // step 9: two tables
  S[9] = function () {
    var s = '', W = 1088, U = W - 24, Y = 330;
    s += w.ide(X, 108, W, 150, 'graph.sql', { on: 1, now: ['1@tables'], wait: '@builds' }, 'Postgres') + part(k.logo('postgres', 1058, 133, 30), KP({ on: 1, wait: '@builds' })) + w.src(X + 12, 188, U, 1, K('CREATE TABLE') + ' entities (name ' + K('text PRIMARY KEY') + ');', { on: 2, now: ['2@first'], wait: '@first' }) + w.src(X + 12, 226, U, 2, K('CREATE TABLE') + ' links (src ' + K('text') + ', rel ' + K('text') + ', dst ' + K('text') + ', note_id ' + K('bigint NOT NULL') + ');', { on: 3, now: ['3@second', '5@table'], wait: '@second' });
    s += w.paper(X, 292, 300, 266, 'entities', PL, { on: 2, now: ['2@name'], wait: '@row' }) + ['Orchard Water', 'ClearPath', 'Cedar Bank'].map(function (n, i) { return w.txt(X + 24, 400 + i * 52, n, { on: 2, wait: L(2, '@row') + i * 200 }, B); }).join('');
    s += w.paper(430, 292, 754, 266, 'links', TE, { on: 3, now: ['3@links'], wait: '@links' }) + [['from', 456], ['type', 640], ['to', 850], ['note', 1066]].map(function (c, i) { return w.txt(c[1], 400, c[0], { on: i === 3 ? 4 : 3, wait: i === 3 ? '@number' : '@links' }, { c: 'k' }); }).join('');
    s += [['Orchard Water', 'PAID_THROUGH', 'ClearPath', '50'], ['ClearPath', 'SETTLES_AT', 'Cedar Bank', '79']].map(function (r, i) { var y = 454 + i * 52; return w.txt(456, y, r[0], { on: 3, now: ['3@from'], wait: '@from' }, B) + w.txt(640, y, r[1], { on: 3, now: ['3@type'], wait: '@type' }) + w.txt(850, y, r[2], { on: 3, now: ['3@where'], wait: '@where' }, B) + w.txt(1066, y, r[3], { on: 4, now: ['4@number'], wait: '@number' }, B); }).join('');
    s += w.ltag('The source of each fact', 850, 602, { on: 4, now: ['4@source'], wait: '@source' }) + w.ltag('No note, no link', 430, 602, { on: 5, now: ['5@refuses'], wait: '@possible' });
    return { s: s };
  };

  // step 14: the search finds the start
  S[14] = function () {
    var s = '', Y = 470, XS = [230, 640, 1050], N = ['Orchard Water', 'ClearPath', 'Cedar Bank'], C = ['blue', 'violet', 'mint'];
    s += w.win(X, 108, 690, 134, 'Daniel asks', 'chat', { on: 1, now: ['2@ask'], wait: '@start' }) + w.txt(X + 26, 208, 'Which bank gets my payment to Orchard Water?', { on: 1, off: '2@which', now: ['1@name'], wait: '@name' }) + w.txt(X + 26, 208, '... to the water company of Lakeview?', { on: 2, now: ['2@company', '3@name'], wait: '@which' }, B);
    s += h.duo(820, 108, 364, 'Search for a name', 'Orchard Water: found', { on: 1, off: '3@no', now: ['1@code'], wait: '@code' }, TE) + h.duo(820, 108, 364, 'Search for a name', 'Nothing found', { on: 3, now: ['3@nothing'], wait: '@no' }, RE);
    s += w.card(X, 284, 1088, ['Search by meaning, the closest note:', '“Orchard Water is the water company of Lakeview.”'], { on: 4, now: ['4@search', '4@note'], wait: '@search' }, BL) + w.ar('M230,384 V398', [230, 410], { on: 4, wait: '@orchard' }, NAVY, { a: 90 });
    s += w.ar('M372,' + Y + ' H490', [502, Y], { on: 5, wait: '@links' }) + w.ar('M782,' + Y + ' H900', [912, Y], { on: 5, wait: L(5, '@links') + 400 });
    s += w.tag('The search finds the start', 262, 574, { on: 5, now: ['5@start'], wait: '@search' }) + w.tag('The links find the rest', 846, 574, { on: 5, now: ['5@rest'], wait: '@links' });
    s += k.g12.open(230, Y, 262, { on: 1, off: '4@orchard', now: ['1@start'], wait: '@start' }, 'The start?') + w.note(X, 540, 'A walk needs a first name', { on: 1, off: 4, wait: '@start' });
    var D = k.blocks('s8', N.map(function (n, i) { return { k: 'n' + i, t: n, w: 262, h: 92, c: C[i], fs: 30, d: 58, r: 19, p: P(XS[i], Y), b: i ? 5 : 4, at: i ? L(5, '@links', i * 400 - 200) : L(4, '@orchard'), way: 'drop', up: 80 }; }), { on: 0 }, [2800, '50% 65%']);
    return { s: s + D.s, go: D.all(5) };
  };
})();
