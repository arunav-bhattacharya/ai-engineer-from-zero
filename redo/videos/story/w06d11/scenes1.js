/* Steps 2 to 8: the request that does all, the transaction, the mail room (the comparison), two workers and one job, the lease, the job that runs two times, the fixed names */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.z, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, KP = t.KP, B = t.B, C = k.tokd, at = k.flatAt, GONE = k.GONE, steps = k.stepsOf;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', SAND = '#5E9698', MID = { a: 'middle', s: B.s };

  // step 2: the issue, and one request with four things in it
  S[2] = function () {
    var s = '', X = 96, W = 470;
    s += w.issue(X, 106, W, 238, 'Half of a page is lost', 64, { on: 0, now: ['1@issue'] }, { by: 'today', repo: 'help-site / api' }) + w.comment(X + 16, 236, W - 32, 'editor', [['late-fees.md', '2 of 4 pieces', { on: 1, wait: '@broken' }, '#8E4636']], { on: 0 });
    s += w.who('Olivia', 330, 578, 2, { on: 0, now: ['1@olivia'] });
    var q = k.blocks('b2', [['c1', 'Save', 'sky', 690, 190, 150, 84, 2, '@saves'], ['c2', 'Cut', 'sky', 870, 190, 150, 84, 2, '@cuts'], ['c3', 'Model', 'violet', 690, 320, 150, 84, 2, '@calls', 5], ['c4', 'Write', 'sky', 870, 320, 150, 84, 2, '@writes'], ['c5', 'Model', 'clay', 690, 320, 150, 84, 5, '@slow']], '66% 36%');
    s += w.txt(612, 126, 'One request', { on: 2, now: ['2@request'], wait: 0 }, B) + q.s;
    s += w.duo(980, 142, 204, 'Vector', 'Many numbers', { on: 3, now: ['3@vector'], wait: '@vector' }, PLUM, { on: 3, wait: '@list' }) + w.duo(980, 270, 204, 'Ingest', 'File to search', { on: 4, now: ['4@ingest'], wait: '@name' }, TEAL, { on: 4, wait: '@ingest' });
    s += w.duo(600, 410, 584, 'The model is the slow part', 'The editor waits for all of it', { on: 5, now: ['5@slow'], wait: '@slow' }, RED, { on: 5, wait: '@wait' });
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 3: a file and a job in one transaction
  S[3] = function () {
    var s = '', g = at(400, 236), q = k.blocks('b3', [['f3', 'File', 'sky', 290, 236, 160, 92, 2, '@file'], ['j3', 'Job', 'sand', 500, 236, 160, 92, 2, '@job'], ['w3', 'Worker', 'violet', 1040, 236, 200, 92, 5, '@worker'], ['ra3', 'Part 1', 'sky', 250, 300, 220, 110, 1, '@olivia', 2, 'fast'], ['rb3', 'Part 2', 'sand', 790, 300, 220, 110, 1, '@olivia', 2, 'slow']], '44% 32%', v.glass('g3', 470, 150, '', { d: 120, r: 26, e: 8 }));
    s += w.txt(96, 126, 'Part 1: fast', { on: 1, now: ['1@first'], wait: '@first' }, B) + q.s + w.tag('one transaction', 400, 352, { on: 3, now: ['3@transaction'], wait: '@transaction' }) + w.txt(944, 150, 'Part 2: later', { on: 5, now: ['5@second'], wait: '@second' }, B) + w.ar('M652,236 H904', [916, 236], { on: 5, wait: '@reads' }) + w.tag('reads the table', 784, 194, { on: 5, now: ['5@table'], wait: '@table' });
    s += w.ide(96, 384, 640, 158, 'pg_queue.py', { on: 2, now: ['3@database'], wait: 0 }) + w.src(108, 462, 616, 1, C.k('with') + ' conn.' + C.f('transaction') + '():', { on: 2, now: ['3@transaction'], wait: 200 }) + w.src(108, 500, 616, 2, '    INSERT files ... ; INSERT jobs ...', { on: 2, now: ['2@saves', '2@writes'], wait: 400 });
    s += w.duo(760, 384, 424, 'Both, or none', 'No file without a job', { on: 3, now: ['3@both'], wait: '@none' }, GREEN) + w.duo(760, 502, 424, 'The answer: saved', 'The editor can go', { on: 4, now: ['4@answers'], wait: '@saved' }, BLUE, { on: 4, wait: '@editor' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { q.go(n, m); if (n === 1 && m) [['ra3', 409, 250], ['rb3', 631, 790]].forEach(function (c) { var p0 = at(c[1], 300), a = L(1, '@cuts', 0); v.move(c[0], true, v.drop(p0, 100, 500, 24).concat([[a + 300, p0, 'ease-in-out'], [a + 1000, at(c[2], 300)]])); }); v.move('g3', false, [[0, n >= 3 ? g : GONE]]); if (n === 3) v.move('g3', m, v.drop(g, L(3, '@both', 0), 640, 30)); }) };
  };

  // step 4: the mail room
  S[4] = function () {
    var R = { n: 'MailRoom', x: 446, y: 440, f: 1.7, U: 118, V: 76 }, X = 850, W = 334, s = t.room(R, { on: 0, now: ['1@mail'] });
    s += t.tick(R, 2, t.C.blue, { on: 0, now: [] });
    s += t.put(R, 'ParcelBox', 82, 66, { on: 4, now: ['4@shelf'], wait: '@goes' }, {}, 36, 18);
    s += t.put(R, 'ServiceDesk', -62, 4, { on: 0, now: ['1@desk'] }, { who: t.DESK }, 0, 38) + t.who(R, 40, 12, t.CL1, { on: 2, off: '3@ticket', now: ['2@clerk', '3@clerk'], wait: '@clerk' }, { pose: 'work' }) + t.who(R, 40, 12, t.CL2, { on: 3, now: ['3@next', '5@clerk'], wait: '@next' }, { pose: 'work' }) + t.put(R, 'PackTable', 40, -18, { on: 0, now: [] }, {}, 0, 36) + t.put(R, 'ParcelBox', 40, -18, { on: 2, off: '4@goes', now: ['2@parcel'], wait: '@takes' }, {}, 28, 18);
    s += t.put(R, 'ParcelBox', -62, 4, { on: 1, off: 2, now: ['1@parcel'], wait: '@parcel' }, {}, 37, 18) + t.who(R, -84, -46, { who: 'cu16' }, { on: 0, off: '2@go+500', now: ['2@visitor'] }, {}, 'vi4');
    // one ticket and its way: on the rail, in the hand of the clerk, back on the rail, in the hand of the next clerk (owner, 26 December: show what the voice says)
    s += '<g id="ti4">' + t.tick(R, 1, t.C.blue, { on: 1, off: '4@goes', now: ['1@ticket', '2@ticket', '3@ticket', '5@ticket'], wait: '@ticket' }) + '</g>';
    var hk = t.at(R, -45.5, 76, 54.5), cl = t.at(R, 40, 12), hd = [cl[0] + 32 - hk[0], cl[1] - 84 - hk[1]], E = 'ease-in-out', go = steps(5, function (n, mv) {
      var a = L(2, '@takes'), b = L(3, '@ticket'), c = L(3, '@takes'), g = L(2, '@go');
      if (n < 2) k.fly('ti4', false, [[0, [0, 0], 1]]); if (n === 2) { k.fly('ti4', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 800, hd, 1]]); k.fly('vi4', mv, [[0, [0, 0], 1], [g, [0, 0], 1, E], [g + 900, [-46, 23], 1]]); }
      if (n === 3) k.fly('ti4', mv, [[0, hd, 1], [b, hd, 1, E], [b + 800, [0, 0], 1], [c, [0, 0], 1, E], [c + 700, hd, 1]]); if (n > 3) k.fly('ti4', false, [[0, hd, 1]]);
    });
    s += w.duo(X, 106, W, 'Front desk', 'Takes it, hangs a ticket', { on: 1, now: ['1@front'], wait: '@front' }, BLUE, { on: 1, wait: '@ticket' }) + w.duo(X, 222, W, 'A clerk is sick', 'The ticket goes back', { on: 3, now: ['3@sick'], wait: '@sick' }, SAND, { on: 3, wait: '@back' }) + w.duo(X, 338, W, 'No address', 'A shelf for the manager', { on: 4, now: ['4@address'], wait: '@address' }, RED, { on: 4, wait: '@shelf' });
    s += w.tag('Parcel: the file', X + W / 2, 476, { on: 5, now: ['5@parcel'], wait: '@parcel' }) + w.duo(X, 516, W, 'Ticket: the job', 'Clerk: the worker', { on: 5, now: ['5@ticket'], wait: '@ticket' }, TEAL, { on: 5, wait: '@clerk' });
    return { s: s, go: go };
  };

  // step 5: two workers, one job. Real runs of two_workers.py
  S[5] = function () {
    var s = '', J = [200, 400, 600], q = k.blocks('b5', J.map(function (y, i) { return ['jb' + i, 'Job ' + (i + 1), 'sand', 200 + i * 190, 190, 150, 78, 1, '@files', 0, '', i * 160]; }).concat([['wa', 'Worker 1', 'violet', 260, 350, 190, 78, 1, '@worker'], ['wb', 'Worker 2', 'blue', 520, 350, 190, 78, 1, '@one', 0, '', 200]]), '30% 40%', v.glass('l5', 178, 118, '', { d: 92, r: 22, e: 7 })), g = at(200, 190);
    s += q.s + t.ar('M240,302 L214,254', [208, 243], { on: 2, wait: '@both' }, null, { a: -118 }) + t.ar('M470,302 L262,246', [250, 242], { on: 2, off: 4, wait: L(2, '@both') + 260 }, RED, { a: -164 }) + t.ar('M500,302 L418,250', [408, 243], { on: 5, wait: '@skips' }, null, { a: -147 });
    s += w.tag('both start it', 620, 262, { on: 2, off: 4, now: ['2@start'], wait: '@start' }) + w.tag('a lock', 200, 112, { on: 4, now: ['4@locks'], wait: '@locks' });
    s += w.term(96, 432, 700, 152, 'python two_workers.py', { on: 3, now: ['3@test'], wait: 0 }) + w.cmd(108, 510, 676, 'read, then mark  200 jobs, 169 ran again', { on: 3, now: ['3@hundred'], wait: '@sixty' }, 1) + w.cmd(108, 554, 676, 'SKIP LOCKED      200 jobs,   0 ran again', { on: 5, now: ['5@exactly'], wait: '@test' });
    s += w.duo(820, 112, 364, 'The same moment', 'Both read the same job', { on: 2, now: ['2@moment'], wait: '@moment' }, RED, { on: 2, wait: '@both' }) + w.duo(820, 230, 364, 'Find and lock: one step', 'One line in the query', { on: 4, now: ['4@step'], wait: '@finds' }, GREEN, { on: 4, wait: '@step' });
    s += w.ide(820, 348, 364, 112, 'claim()', { on: 4, now: ['4@line'], wait: '@line' }) + w.src(832, 428, 340, 1, C.k('FOR UPDATE SKIP LOCKED'), { on: 4, now: ['4@line', '5@skips'], wait: L(4, '@line') + 200 }) + w.duo(820, 484, 364, 'Skip a locked job', 'Take the next one', { on: 5, now: ['5@skips'], wait: '@skips' }, BLUE);
    return { s: s, dy: 0, go: steps(5, function (n, m) { q.go(n, m); v.move('l5', false, [[0, n >= 4 ? g : GONE]]); if (n === 4) v.move('l5', m, v.drop(g, L(4, '@locks', 0), 600, 24)); }) };
  };

  // step 6: the lease
  S[6] = function () {
    var s = '', q = k.blocks('b6', [['j6', 'Job', 'sand', 220, 220, 170, 92, 1, '@job'], ['w6', 'Worker 1', 'violet', 560, 220, 210, 92, 1, '@worker', 4], ['x6', 'Worker 1', 'clay', 560, 220, 210, 92, 4, '@stops', 0, 'stopped'], ['n6', 'Worker 2', 'blue', 560, 340, 210, 78, 4, '@comes']], '34% 36%', v.glass('g6', 240, 148, '', { d: 112, r: 24, e: 8 })), g = at(220, 220);
    s += q.s + w.ar('M334,220 H434', [446, 220], { on: 1, off: 4, wait: '@worker' }) + w.ar('M334,248 C390,248 390,340 430,340', [442, 340], { on: 4, wait: L(4, '@comes') + 300 });
    // the clock of the lease
    s += part('<circle cx="860" cy="226" r="84" fill="#fff" stroke="#C3CAD8" stroke-width="3"/><path d="M860,226 V142 A84,84 0 0 1 860,310 Z" fill="#DCE5F4"/><circle cx="860" cy="226" r="7" fill="' + NAVY + '"/><path d="M860,226 V164 M860,226 V286" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/>', KP({ on: 2, now: ['2@thirty'], wait: '@limited' })) + w.txt(860, 348, '30 seconds', { on: 2, now: ['2@thirty'], wait: '@thirty' }, MID) + w.tag('a lease', 1050, 226, { on: 2, now: ['2@lease'], wait: '@lease' });
    s += w.tag('nobody sees it', 220, 112, { on: 3, off: '4@comes', now: ['3@sees'], wait: '@no' });
    s += w.duo(96, 440, 340, 'The work is done', 'Delete the job', { on: 4, now: ['4@deletes'], wait: '@after' }, GREEN, { on: 4, wait: '@deletes' }) + w.duo(470, 440, 340, 'It stops too early', 'The job comes back', { on: 4, now: ['4@stops'], wait: '@stops' }, RED, { on: 4, wait: '@comes' }) + w.duo(844, 440, 340, 'The lease must be longer', 'than your slowest file', { on: 5, now: ['5@longer'], wait: '@lease' }, SAND, { on: 5, wait: '@slowest' });
    s += w.ltag('No job gets lost', 96, 588, { on: 5, now: ['5@lost'], wait: '@lost' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { q.go(n, m); v.move('g6', false, [[0, n === 2 || n === 3 ? g : GONE]]); if (n === 2) v.move('g6', m, v.drop(g, L(2, '@limited', 0), 640, 24)); if (n === 4 && m) { var a = L(4, '@ends', 0); v.move('g6', true, [[0, g], [a, g, v.IN], [a + 520, Object.assign({}, g, { y: g.y - 130, o: 0 })]]); } }) };
  };

  // step 7: three pieces become six. Real run of crash_twice.py
  var CH = ['Fee', 'Waiver', 'Report'];
  function rows(id, bad) { return [0, 1, 2].map(function (i) { return [id + i, CH[i], bad ? 'clay' : 'mint', 520 + i * 150, bad ? 330 : 210, 136, 78]; }); }
  S[7] = function () {
    var s = '', q = k.blocks('b7', [['wk7', 'Worker 1', 'violet', 220, 210, 200, 84, 1, '@worker', 2], ['wx7', 'Worker 1', 'clay', 220, 210, 200, 84, 2, '@saved', 0, 'stopped'], ['wn7', 'Worker 2', 'blue', 220, 330, 200, 84, 3, '@second'], ['jb7', 'Job', 'sand', 220, 330, 200, 84, 1, '@job', 3]].concat(rows('p7', 0).map(function (r, i) { return r.concat([2, '@three', 0, '', i * 160, 26]); }), rows('d7', 1).map(function (r, i) { return r.concat([3, '@adds', 0, '', i * 180, 26]); })), '40% 38%');
    s += q.s + w.txt(446, 134, 'The search', { on: 2, now: ['2@pieces', '4@search'], wait: '@three' }, B) + w.ar('M330,210 H424', [436, 210], { on: 2, wait: '@saved' }) + w.ar('M330,330 H424', [436, 330], { on: 3, wait: '@second' }) + w.txt(610, 134, 'Test page: fees.md, 3 pieces', { on: 2, wait: '@three' }, { c: 'k' }) + w.tag('no delete yet', 220, 134, { on: 2, now: ['2@delete'], wait: '@not' });
    s += w.duo(930, 142, 254, '6 pieces', 'And not 3', { on: 4, now: ['4@six'], wait: '@six' }, RED) + w.duo(930, 262, 254, 'No error', 'The insert is fine', { on: 5, now: ['5@error'], wait: '@shows' }, SAND) + w.tag('Useful piece: out', 1057, 388, { on: 5, now: ['5@falls'], wait: '@useful' });
    s += w.term(96, 420, 1088, 196, 'python crash_twice.py', { on: 4, now: [], wait: 0 }) + w.cmd(108, 498, 1064, '<tspan fill="#FF6B5E">' + 'plain_insert   job tries: 2, chunks: 6' + '</tspan>', { on: 4, now: ['4@six'], wait: '@six' }, 1) + w.cmd(108, 540, 1064, '   0.903  the fee           place 1', { on: 4, now: ['4@one'], wait: '@one' }) + w.cmd(108, 582, 1064, '   ' + '<tspan fill="#FF6B5E">' + '0.903  the fee again     place 2' + '</tspan>', { on: 4, now: ['4@two', '5@falls'], wait: '@two' }, 1);
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 8: fixed names; the second run replaces the rows
  S[8] = function () {
    var s = '', X = [250, 520, 790], NM = ['fees.md#0', 'fees.md#1', 'fees.md#2'], p = function (i) { return at(X[i], 190); }, q = k.blocks('b8', X.map(function (x, i) { return ['e8' + i, CH[i], 'mint', x, 190, 230, 96, 1, '@second', 0, NM[i], i * 140]; }), '40% 32%', X.map(function (x, i) { return v.solid('r8' + i, CH[i], 230, 96, 'blue', { d: 54, fs: 28, r: 16, sub: NM[i] }); }).join(''));
    s += q.s + w.duo(940, 142, 244, 'A fixed name', 'File and place', { on: 2, now: ['2@name'], wait: '@name' }, GREEN, { on: 2, wait: '@place' }) + w.tag('run 2: the same names', 520, 278, { on: 3, now: ['3@same'], wait: '@same' });
    s += w.ide(96, 316, 640, 112, 'pg_worker.py', { on: 3, now: ['3@database'], wait: '@name' }) + w.src(108, 396, 616, 1, C.k('ON CONFLICT') + ' (id) ' + C.k('DO UPDATE SET') + ' ...', { on: 3, now: ['3@replaces'], wait: L(3, '@name') + 200 }) + w.duo(760, 316, 424, 'The name is there?', 'Replace the row', { on: 3, now: ['3@replaces'], wait: '@name' }, BLUE, { on: 3, wait: '@replaces' });
    s += w.duo(96, 454, 524, '3 pieces stay 3', 'After one run, and after ten', { on: 4, now: ['4@three'], wait: '@three' }, GREEN, { on: 4, wait: '@after' }) + w.duo(644, 454, 540, 'Each job has a version', 'An old one writes nothing', { on: 5, now: ['5@version'], wait: '@version' }, PLUM, { on: 5, wait: '@nothing' });
    return { s: s, dy: 6, go: steps(5, function (n, m) { q.go(n, m); X.forEach(function (x, i) { v.move('r8' + i, false, [[0, n >= 3 ? p(i) : GONE]]); if (n >= 3) v.move('e8' + i, false, [[0, GONE]]); if (n === 3 && m) { var a = L(3, '@replaces', 0) + i * 200; v.move('r8' + i, true, v.drop(p(i), a, 620, 24)); v.move('e8' + i, true, [[0, p(i)], [a + 600, p(i)], [a + 610, GONE]]); } }); }) };
  };
})();
