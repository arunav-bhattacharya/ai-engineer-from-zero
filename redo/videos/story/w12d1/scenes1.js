/* Steps 2 to 8: the repository, the dinner, the names, the three jobs, the one write action, the chain, the old parts. */
(function () {
  var k = KIT, S = k.S, t = k.a1, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, st = k.studio;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 2: what a reviewer looks for
  S[2] = function () {
    var s = '', W = 640;
    s += w.win(X, 108, W, 446, 'zoe / helper', 'github', { on: 0, now: ['1@repository'] }) + w.txt(X + 26, 208, 'README', { on: 0 }, B) + w.txt(X + 180, 208, 'This repository is empty.', { on: 0, off: '4@numbers' }, { c: 'k' });
    [['Tests that pass', '54 of 60', 4, '@tests'], ['Cost of one answer', '$0.004', 4, '@costs'], ['Time of one answer', '3.1 seconds', 4, '@long'], ['What broke, and the repair', 'one page', 5, '@broke']].forEach(function (r, i) { s += w.row(X, 276 + i * 62, W, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }); });
    s += w.note(X, 590, 'Example numbers. The advice comes from people who hire, not from a study.', { on: 3, wait: '@advice' });
    s += w.who('Zoe', 968, 268, 1.8, { on: 0, now: ['1@zoe', '2@manager'] });
    s += h.duo(790, 346, 394, 'Too thin', 'One call, nothing around it', { on: 6, now: ['6@thin'], wait: '@one' }, RE) + h.duo(790, 462, 394, 'Too big', 'No time for the numbers', { on: 7, now: ['7@big'], wait: '@twelve' }, RE);
    return { s: s };
  };

  // step 3: the dinner
  S[3] = function () {
    var z = 1.48, Z = 760, W = 424, s = t.cook(392, 400, z, { zoe: ['1@dinner', '2@you', '4@you', '5@you'], table: ['5@table'] }), a = t.at(103, 47), b = t.at(104, 16), T = ['Soup', 'Salad', 'Pasta', 'Pie', 'Fish', 'Rice', 'Beans', 'Bread', 'Curry', 'Tart', 'Cake', 'Ice'], out = { on: 2, off: '4@next', now: [] };
    s += t.pans(z, { on: 3, off: '4@next', now: ['3@pans'], wait: '@pans' }) + t.pans(z, { on: 4, off: '5@dinner', now: [], wait: '@cook' }, [1, 5, 6]);      // twelve dishes: pans on each place; the next time only three
    [[3, '4@next', '@friends'], [5, undefined, '@dinner']].forEach(function (q) { s += t.fig(t.F1, a[0], a[1], z * 1.05, { on: q[0], off: q[1], now: ['3@friends'], wait: q[2] }, { flip: 1 }) + t.fig(t.F2, b[0], b[1], z * 1.05, { on: q[0], off: q[1], now: ['3@friends'], wait: L(q[0], q[2]) + 180 }, { flip: 1 }) + w.tag('Friends', 640, 590, { on: q[0], off: q[1], now: ['3@friends'], wait: q[2] }); });
    s += '' + [0, 1, 2].map(function (i) { return t.plate(i, z, { on: 5, wait: L(5, '@dinner') + i * 220 }); }).join('');
    s += w.tag('You', 150, 590, { on: 0, now: ['2@you'] });
    s += w.paper(Z, 112, W, 356, 'The menu', OL, { on: 1, now: ['2@plan'], wait: '@dinner' }) + T.map(function (q, i) { return t.pill(Z + 24 + (i % 3) * 130, 214 + Math.floor(i / 3) * 62, q, '#EEF0F4', Object.assign({}, out, { wait: L(2, '@twelve') + i * 70 })); }).join('');
    s += ['Soup', 'Salad', 'Pasta'].map(function (q, i) { var y = 222 + i * 78; return part(draw('Dish', Z + 66, y, 1.9, { dish: ['soup', 'salad', 'pasta'][i] }) + text(Z + 130, y + 6, q, B), KP({ on: 4, wait: L(4, '@three') + i * 220 })) + w.ok(Z + 300, y - 2, { on: 5, wait: L(5, '@taste') + i * 260 }); }).join('');
    s += w.tag('Nothing is ready', Z + W / 2, 528, { on: 3, off: '4@next', now: ['3@nothing'], wait: '@nothing' }) + w.tag('Dinner is ready', Z + W / 2, 528, { on: 5, now: ['5@dinner'], wait: '@dinner' });
    return { s: s };
  };

  // step 4: the names
  S[4] = function () {
    var s = w.txt(X + 24, 146, 'In the kitchen', { on: 0 }, B) + w.txt(626, 146, 'In your project', { on: 1, wait: '@project' }, B);
    [['One dish', 'A job', 'one thing for a user', 2, '@dish', '@job', BL], ['To taste a dish', 'A test', 'with a number', 3, '@taste', '@test', TE], ['The menu', 'The scope', 'and what is not in it', 4, '@menu', '@scope', OL]].forEach(function (r, i) {
      var y = 214 + i * 100, z = { on: r[3], now: [r[3] + r[5]], wait: r[5] };
      s += w.card(X, y - 30, 400, [r[0]], { on: 0, now: [r[3] + r[4]] }, r[6]) + w.ar('M510,' + y + ' H584', [596, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="604" y="' + (y - 36) + '" width="586" height="72" rx="13"/><rect class="sheet" x="610" y="' + (y - 30) + '" width="574" height="60" rx="11"/>' + text(634, y + 8, r[1], B) + text(850, y + 8, r[2], { c: 'k' }), KP(z));
    });
    s += w.ltag('A dinner ends', X, 516, { on: 5, now: ['5@ends'], wait: '@ends' }) + w.ltag('An app stays: somebody must care for it', 610, 516, { on: 5, now: ['5@stays', '5@care'], wait: '@stays' });
    return { s: s };
  };

  // step 5: three jobs in a tray, the other ideas outside
  S[5] = function () {
    var s = '', G = { x: 640, y: 244, rx: -13, ry: -8 }, on = function (x) { return st.on(G, { x: x, y: 2, z: -14 }); }, D3 = [['Answer', -330, 'violet', 3, 'answer'], ['Look up', 0, 'sky', 4, 'database'], ['Prepare', 330, 'mint', 5, 'cost']];
    // all her ideas, then the three that she keeps. The other ones wait in grey until they come to the list below
    var idea = function (x, y, q, c, f, o) { return part('<rect class="hl" x="' + (x - 116) + '" y="' + (y - 34) + '" width="232" height="68" rx="16"/><rect x="' + (x - 110) + '" y="' + (y - 28) + '" width="220" height="56" rx="12" fill="' + c + '"/>' + text(x, y + 8, q, { a: 'middle', s: 'font-weight:650' + (f ? ';fill:' + f : '') }), KP(o)); };
    s += w.txt(X, 130, 'All her ideas', { on: 1, off: '1@keeps', wait: '@writes' }, B) + w.txt(X, 130, 'She keeps three', { on: 1, off: '2@helper', now: ['1@three'], wait: '@three' }, B);
    var W1 = L(1, '@writes'), IDEAS = [['Answer', 296, '@job', 3], ['Look up', 640, '@job', 4], ['Prepare', 984, '@job', 5]].map(function (r, i) { return idea(r[1], 246, r[0], '#DCE5F4', 0, { on: 1, off: r[3] + r[2], now: ['1@three'], wait: W1 + i * 320 }); }).join('') + [['Refunds', 296, '@refunds'], ['A voice', 640, '@voice'], ['More agents', 984, '@agents']].map(function (r, i) { return idea(r[1], 460, r[0], '#DCE5F4', 0, { on: 1, off: '1@keeps', now: [], wait: W1 + 160 + i * 320 }) + idea(r[1], 460, r[0], '#F1F3F7', '#8793AC', { on: 1, off: '6@refunds', now: [], wait: '@keeps' }); }).join('');
    s += w.txt(X, 130, 'The helper for bills', { on: 2, now: ['2@helper'], wait: '@helper' }, B);
    [['It names the page', 296, 3, '@names'], ['The bills of the user', 640, 4, '@bills'], ['The user must say yes', 984, 5, '@yes']].forEach(function (r) { s += w.txt(r[1], 364, r[0], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, { a: 'middle' }); });
    s += w.paper(X, 412, 1088, 176, 'Out of scope', RE, { on: 6, now: ['6@out'], wait: '@refunds' });
    [['Refunds', 'a second way to move money', '@refunds'], ['A voice', 'it does not help the answer', '@voice'], ['More agents', 'more steps can fail', '@agents']].forEach(function (r, i) { var x = X + 26 + i * 360; s += w.txt(x, 512, r[0], { on: 6, now: ['6' + r[2]], wait: r[2] }, B) + w.txt(x, 554, r[1], { on: 7, wait: L(7, '@why') + i * 260 }, { c: 'k' }); });
    var I = [{ k: 'g', glass: 1, w: 1040, h: 146, d: 70, p: G, b: 1, at: L(1, '@keeps'), way: 'drop' }]; D3.forEach(function (r, i) { I.push({ k: 'j' + i, t: k.signed(r[4], (i + 1) + '. ' + r[0], 32), w: 292, h: 96, c: r[2], fs: 32, d: 44, p: on(r[1]), b: r[3], at: L(r[3], '@job'), way: 'drop', up: 110 }); });
    var D = k.blocks('t5', I, { on: 0 }, [2800, '50% 35%']); return { s: s + D.s + IDEAS, go: D.all(7) };
  };

  // step 8: one write action
  S[8] = function () {
    var s = '', Y = 206;
    s += w.txt(X, 128, 'These only read', { on: 1, now: ['1@read'], wait: '@read' }, B) + w.txt(870, 128, 'This one writes', { on: 2, now: ['2@writes'], wait: '@writes' }, B) + part('<path d="M800,112 V300" stroke="#D5DEEC" stroke-width="2"/>', KP({ on: 2, wait: '@third' }));
    s += w.txt(X, 304, 'A mistake: a wrong text', { on: 1, now: ['1@wrong'], wait: '@mistake' }, { c: 'k' }) + w.txt(870, 304, 'A mistake: real money', { on: 3, now: ['3@money'], wait: '@mistake' }, { s: w.bold + ';fill:' + BAD });
    [['A limit', 'for the amount', '@limit'], ['A yes', 'from a person', '@yes'], ['Its own tests', 'for each bad case', '@tests']].forEach(function (r, i) { s += h.duo(X + i * 370, 350, 348, r[0], r[1], { on: 4, now: ['4' + r[2]], wait: r[2] }, TE); });
    s += w.ltag('Exactly one write action', X, 518, { on: 5, now: ['5@one'], wait: '@exactly' }) + w.txt(1000, 564, 'later', { on: 6, now: ['6@later'], wait: '@later' }, B);
    var D = k.blocks('o8', [{ k: 'a', t: k.signed('answer', '1. Answer', 32), w: 290, h: 92, c: 'violet', fs: 32, d: 54, p: P(246, Y), b: 0, hop: [[1, L(1, '@two')]] }, { k: 'b', t: k.signed('database', '2. Look up', 32), w: 290, h: 92, c: 'sky', fs: 32, d: 54, p: P(590, Y), b: 0, hop: [[1, L(1, '@two', 200)]] }, { k: 'd', t: k.signed('cost', '3. Prepare', 32), w: 290, h: 92, c: 'mint', fs: 32, d: 54, p: P(1020, Y), b: 0, hop: [[2, L(2, '@third')], [5, L(5, '@one')]] }, { k: 'r', t: 'Refund', w: 220, h: 78, c: 'slate', fs: 30, d: 46, p: P(850, 556), b: 6, at: L(6, '@refund'), way: 'side', dx: 200 }], { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, go: D.all(6) };
  };

  // step 7: the chain
  S[7] = function () {
    var s = '', I = [], Y1 = 196, N4 = ['question', 'search', 'tool', 'answer'], bar = function (y, n, o, a) { return part('<rect x="340" y="' + y + '" width="700" height="46" rx="10" fill="#EEF1F6"/><rect x="340" y="' + y + '" width="' + 7 * n + '" height="46" rx="10" fill="' + (n > 60 ? '#7FA487' : '#C07F6E') + '"/>', KP(o)) + w.txt(1060, y + 32, n + ' of 100', a, B); };
    s += w.block(X, 154, 330, 84, 'A fourth job?', '#F1F3F7', '#8793AC', { on: 1, off: '1@look', now: ['1@fourth'], wait: '@fourth' }) + w.block(X + 360, 154, 330, 84, 'A fifth job?', '#F1F3F7', '#8793AC', { on: 1, off: '1@look', now: ['1@fifth'], wait: '@fifth' });
    s += w.txt(X, 132, 'One answer', { on: 1, now: ['1@answer'], wait: '@look' }, B) + w.txt(X, 306, 'Each step works in 95 of 100 cases', { on: 3, now: ['3@each'], wait: '@each' }, { c: 'k' });
    ['@understand', '@search', '@call', '@write'].forEach(function (q, i) { s += w.block(102 + i * 276, 154, 200, 84, 'Step ' + (i + 1), '#F1F3F7', '#C3CAD8', { on: 1, off: '2' + q, wait: L(1, '@look', 350) + i * 220 }); });
    N4.forEach(function (n, i) { I.push({ k: 's' + i, t: n, w: 200, h: 84, c: 'sky', fs: 28, d: 50, p: P(202 + i * 276, Y1), b: 2, at: L(2, ['@understand', '@search', '@call', '@write'][i]), way: 'drop', up: 80, hop: [[3, L(3, '@each') + i * 120]] }); if (i) s += w.ar('M' + (202 + i * 276 - 166) + ',' + Y1 + ' H' + (202 + i * 276 - 126), [202 + i * 276 - 114, Y1], { on: 2, wait: ['', '@search', '@call', '@write'][i] }); });
    s += w.txt(X, 384, '3 steps', { on: 4, now: ['4@three'], wait: '@three' }, B) + bar(352, 86, { on: 4, wait: '@three' }, { on: 4, now: ['4@eighty'], wait: '@eighty' }) + w.txt(X, 464, '12 steps', { on: 5, now: ['5@twelve'], wait: '@twelve' }, B) + bar(432, 54, { on: 5, wait: '@twelve' }, { on: 5, now: ['5@fifty'], wait: '@fifty' });
    s += w.note(X, 526, 'A calculation: 0.95 for each step, again and again. 95 is an example.', { on: 6, now: [], wait: '@calculation' }) + w.ltag('Fewer steps, more good answers', X, 586, { on: 7, now: ['7@fewer'], wait: '@fewer' });
    var D = k.blocks('c7', I, { on: 0 }, [2600, '50% 35%']); return { s: s + D.s, go: D.all(7) };
  };

  // step 6: the old parts
  S[6] = function () {
    k.dir = 'bill-app';
    var s = '', W = 1088, U = W - 24, y = function (i) { return 186 + i * 42; };
    // her three jobs stand here until the script runs
    s += [['answer', '1. Answer', 'about the rules'], ['database', '2. Look up', 'the bills of the user'], ['cost', '3. Prepare', 'one payment']].map(function (r, i) { return k.duoI(r[0], X + i * 370, 190, 348, r[1], r[2], { on: 0, off: 3, now: ['1@three'] }); }).join('');
    s += w.term(X, 108, W, 276, 'Terminal of Zoe', { on: 3, now: ['3@script'], wait: 420 }) + w.typ('ty6', X + 12, y(0), U, '$ uv run python inventory.py', { on: 3, now: [], wait: 420 }, 620, 45);
    [['ok    rag/ask.py              the policy path: cite or refuse', 3, '@prints', '4@okay'], ['ok    evals/checks.py         the card-number check', 3, '@line', '4@okay'], ['ok    evals/judge.py          the faithfulness judge', 3, '@each', '4@okay'], ['MISS  rag/index/chunks.json   the built index of the docs', 5, '@missing', '5@missing']].forEach(function (r, i) { s += w.cmd(X + 12, y(i + 1), U, i === 3 ? '<tspan fill="#FFA39A">' + r[0] + '</tspan>' : r[0], { on: r[1], now: [r[3]], wait: r[2] }, i === 3 ? 1 : 0); });
    s += w.txt(X, 478, 'Three jobs: a lot of work', { on: 1, off: 2, now: [], wait: '@three' }, B) + w.txt(X, 520, 'What does she have already?', { on: 1, off: 2, now: ['1@what'], wait: '@what' });
    s += w.note(X, 414, 'Four lines of the real run', { on: 3, wait: '@prints' });
    [['Search', 'the help pages', '@search', 'find', 0, 272], ['Tests', 'and checks', '@tests', 'test', 286, 236], ['Bill tools', 'read the bills', '@bill', 'tool', 536, 262]].forEach(function (r) { s += k.duoI(r[3], X + r[4], 444, r[5], r[0], r[1], { on: 2, now: ['2' + r[2]], wait: r[2] }); });
    s += w.ar('M902,491 H920', [932, 491], { on: 4, wait: '@import' }, GREEN) + h.duo(942, 444, 242, 'The new helper', 'imports them', { on: 4, now: ['4@import'], wait: '@import' }, OL);
    s += w.txt(X, 608, 'New work:', { on: 6, wait: '@time' }, B) + ['approval', 'tests', 'numbers'].map(function (n, i) { return w.block(250 + i * 190, 576, 170, 52, n, '#E3EFE3', '#7FA487', { on: 6, now: ['6@' + n], wait: '@' + n }); }).join('');
    return k.typed({ s: s }, 6);
  };
})();
