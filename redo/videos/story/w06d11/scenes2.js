/* Steps 9 to 15: the broken file, near copies, the test, the cloud, when a queue helps, the rules, the whole path */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.z, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, KP = t.KP, B = t.B, C = k.tokd, at = k.flatAt, GONE = k.GONE, steps = k.stepsOf;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', SAND = '#5E9698', MID = { a: 'middle', s: B.s };

  // step 9: three tries, then the dead letter queue. Real run of bad_file.py
  S[9] = function () {
    var s = '', q = k.blocks('b9', [['f9', 'cafe.md', 'clay', 200, 200, 190, 88, 1, '@broken'], ['t1', 'Try 1', 'sand', 430, 200, 130, 80, 3, '@limit'], ['t2', 'Try 2', 'sand', 610, 200, 130, 80, 3, '@two', 0, 'after 2 s'], ['t3', 'Try 3', 'sand', 790, 200, 130, 80, 3, '@four', 0, 'after 4 s'], ['dq', 'Dead letters', 'slate', 1050, 200, 220, 96, 4, '@separate', 0, 'job and error']], '48% 32%');
    s += q.s + w.ar('M306,200 H346', [358, 200], { on: 3, wait: '@limit' }) + w.ar('M504,200 H526', [538, 200], { on: 3, wait: '@two' }) + w.ar('M684,200 H706', [718, 200], { on: 3, wait: '@four' }) + w.ar('M864,200 H916', [928, 200], { on: 4, wait: '@goes' });
    s += w.term(96, 288, 660, 280, 'python bad_file.py', { on: 1, now: [], wait: 0 }) + [['cafe.md:   try 1 failed, retry', 1, '@read', 1], ['cutoff.md: 1 embedded', 3, '@waits', 0], ['cafe.md:   try 2 failed, retry', 3, '@two', 1], ['cafe.md:   try 3 failed, dead', 4, '@third', 1], ['dead: UnicodeDecodeError', 4, '@error', 1]].map(function (r, i) { return w.cmd(108, 366 + i * 44, 636, r[3] ? '<tspan fill="#FF6B5E">' + r[0] + '</tspan>' : r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, r[3]); }).join('');
    s += w.duo(780, 288, 404, 'Some errors go away', 'This one stays', { on: 2, now: ['2@errors'], wait: '@errors' }, SAND, { on: 2, wait: '@stays' }) + w.duo(780, 404, 404, 'A limit of three tries', 'Wait longer each time', { on: 3, now: ['3@limit'], wait: '@limit' }, BLUE, { on: 3, wait: '@waits' }) + w.duo(780, 520, 404, 'The dead letter queue', 'A person looks at it', { on: 5, now: ['5@dead'], wait: '@dead' }, RED, { on: 5, wait: '@person' });
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 10: near copies. Real numbers of near_copies.py
  S[10] = function () {
    var s = '', q = k.blocks('b10', [['n0', '1 Late fee', 'mint', 220, 190, 210, 78, 1, '@files', 0, 'brand A'], ['m1', '2 Reports', 'mint', 220, 296, 210, 78, 1, '@files', 2, 'useful page', 200], ['m2', '3 Waiver', 'mint', 220, 402, 210, 78, 1, '@files', 2, 'useful page', 400], ['n1', '2 Late fee', 'clay', 220, 296, 210, 78, 2, '@four', 3, 'brand B', 200], ['n2', '3 Late fee', 'clay', 220, 402, 210, 78, 2, '@four', 3, 'brand C', 400], ['l1', '2 Late fee', 'mint', 220, 296, 210, 78, 3, '@compares', 0, 'brand D: $25', 500], ['l2', '3 Reports', 'mint', 220, 402, 210, 78, 3, '@compares', 0, 'useful page', 700]], '24% 40%');
    s += w.txt(110, 134, 'The first three places', { on: 1, now: ['1@searches'], wait: '@files' }, B) + q.s + w.tag('B and C: only a link', 470, 190, { on: 3, now: ['3@link'], wait: '@link' });
    s += w.paper(640, 106, 544, 206, 'How much is the same?', TEAL, { on: 3, now: ['3@compares'], wait: '@compares' }) + [['Brand A and brand B', '0.94', 3, '@near', '#4C7A57'], ['Fee $30 and fee $25', '0.80', 5, '@numbers', '#8E4636'], ['You can, you cannot', '0.78', 4, '@cannot', '#8E4636']].map(function (r, i) { var y = 208 + i * 42; return part('<rect class="hl" x="652" y="' + (y - 29) + '" width="520" height="40" rx="9"/>' + text(666, y, r[0], B) + text(1158, y, r[1], { a: 'end', s: 'font-weight:650;fill:' + r[4] }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join('');
    s += w.duo(640, 336, 260, 'You can', 'cancel a payment', { on: 4, now: ['4@can'], wait: '@can' }, GREEN) + w.duo(924, 336, 260, 'You cannot', 'cancel a payment', { on: 4, now: ['4@cannot'], wait: '@cannot' }, RED) + w.duo(96, 486, 1088, 'Compare the numbers too, and words such as not', 'If they differ, both texts stay', { on: 5, now: ['5@numbers'], wait: '@numbers' }, NAVY, { on: 5, wait: '@both' });
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 11: the test, its two results, the pull request, the live number
  S[11] = function () {
    var s = '', X = 96, W = 700, R2 = 816, RW = 368, D = function (n, y, st, on, q, now) { return w.src(X + 12, y, W - 24, n, st, { on: on, now: now || [], wait: q }); };
    s += w.who('Olivia', 640, 420, 2.6, { on: 0, off: '1@writes', now: ['1@olivia'] }) + w.ide(X, 106, W, 236, 'test_pg_queue.py', { on: 1, now: ['1@test'], wait: '@writes' }) + D(1, 184, C.f('two_runs') + '(conn, plain_insert)   # stops, runs again', 2, '@test', ['2@stops']) + D(2, 224, C.k('assert') + ' ' + C.f('chunks') + '(conn) == ' + C.n('6'), 3, '@old', ['3@six']) + D(3, 264, C.f('two_runs') + '(conn, upsert)', 2, L(2, '@second'), ['2@second']) + D(4, 304, C.k('assert') + ' ' + C.f('chunks') + '(conn) == ' + C.n('3'), 3, '@fixed', ['3@three']);
    s += w.term(X, 366, W, 154, 'python crash_twice.py', { on: 3, now: [], wait: 0 }) + w.cmd(X + 12, 444, W - 24, 'plain_insert  job tries: 2, chunks: 6', { on: 3, now: ['3@six'], wait: '@six' }, 1) + w.cmd(X + 12, 488, W - 24, 'upsert        job tries: 2, chunks: 3', { on: 3, now: ['3@three'], wait: '@three' });
    s += w.duo(R2, 112, RW, 'Stop it on purpose', 'Before the delete', { on: 2, now: ['2@stops'], wait: '@stops' }, RED, { on: 2, wait: '@deleted' });
    s += w.pr(R2, 230, RW, 104, 'Add a queue', 65, { on: 4, now: ['4@pull'], wait: '@teammate' }) + w.approved(R2 + 22, 310, 'A teammate approved it', { on: 4, now: [], wait: '@says' }) + w.issue(R2, 354, RW, 128, 'Half of a page is lost', 64, { on: 4, now: ['4@closed'], wait: '@issue' }, { repo: 'help-site / api', state: 'closed' });
    s += w.duo(X, 540, 1088, 'On the live site: the age of the oldest job', 'It grows? The workers are too slow', { on: 5, now: ['5@age'], wait: '@age' }, TEAL, { on: 5, wait: '@grows' });
    return { s: s, dy: 0 };
  };

  // step 12: the names at Amazon, and the list of Kafka
  S[12] = function () {
    var s = '', X = 96, KX = function (i) { return 180 + i * 130; }, q = k.blocks('b12', [1, 2, 3, 4, 5].map(function (n, i) { return ['kk' + i, String(n), n === 3 ? 'clay' : 'sky', KX(i), 470, 100, 72, 4, '@list', 0, '', i * 120]; }).concat([['ot', 'Other list', 'slate', 1020, 470, 210, 84, 5, '@another', 0, 'the bad record']]), '46% 74%');
    s += w.paper(X, 106, 1088, 262, 'At Amazon', NAVY, { on: 1, now: ['2@amazon'], wait: '@company' }) + [['Files table', 'S3, a bucket', 2, '@file', '@bucket'], ['Jobs table', 'SQS, a queue', 2, '@job', '@queue'], ['Worker', 'Lambda, a function', 2, '@worker', '@function'], ['Lease, dead letters', 'Settings of SQS', 3, '@lease', '@settings']].map(function (r, i) { var y = 206 + i * 42; return part('<rect class="hl" x="108" y="' + (y - 29) + '" width="1064" height="40" rx="9"/>' + text(124, y, r[0], B), KP({ on: r[2] === 2 ? 1 : r[2], now: [r[2] + (r[2] === 2 ? r[4] : r[3])], wait: r[2] === 2 ? L(1, '@job') + i * 260 : r[3] })) + w.txt(600, y, r[1], { on: r[2], now: [], wait: r[4] }); }).join('');
    s += w.txt(X, 412, 'Kafka: one long list', { on: 4, now: ['4@kafka'], wait: '@kafka' }, B) + q.s + w.tag('one position', KX(2), 548, { on: 4, now: ['4@position'], wait: '@position' }) + w.ar('M770,470 H888', [900, 470], { on: 5, wait: '@writes' });
    s += w.ltag('Write it away, then go on', 868, 548, { on: 5, now: ['5@goes'], wait: '@goes' });
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 13: when a queue helps
  S[13] = function () {
    var s = '', X = 146, W = 540, RX = 800, RW = 384;
    [['Longer than one second', 'A user waits for it', 'A queue', 'Answer first, work later', 1, '@longer', '@queue', NAVY], ['The data is in Postgres', 'Files and jobs together', 'One more table', 'Enough to start', 2, '@postgres', '@table', GREEN], ['Other teams, many files', 'More than one reader', 'SQS or Kafka', 'A service of its own', 3, '@teams', '@cloud', '#84749B'], ['Ten files, one time', 'You start it by hand', 'A small script', 'No queue', 4, '@ten', '@script', '#8793AC']].forEach(function (r, i) { var y = 112 + i * 124;
      s += w.num(112, y + 47, i + 1, { on: i ? 1 : 0, wait: i ? 200 + i * 200 : 0 }) + w.duo(X, y, W, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, r[7]) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[6] }) + w.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]); });
    return { s: s, dy: 2 };
  };

  S[14] = function () {
    return { s: w.rules(110, 112, [
      ['File and job together', 'In one transaction', 1, '@file', '@together'],
      ['A fixed name for each piece', 'A second run replaces it', 2, '@piece', '@name'],
      ['A limit of tries', 'And keep the error', 3, '@limit', '@error'],
      ['Watch the oldest job', 'Its age shows a slow worker', 4, '@look', '@age']],
      [['Delete the job too early', 'First the work, then delete', 5, '@delete', '@before'],
      ['Trust that it comes one time', 'It can come two times', 6, '@trust', '@one'],
      ['Start more and more workers', 'They call the same model', 7, '@workers', '@same'],
      ['Merge by the look', 'One word can change a rule', 8, '@merge', '@look']]), dy: 4 };
  };

  // step 15: the whole path
  S[15] = function () {
    var s = '', q = k.blocks('b15', [['z0', 'Upload', 'sky', 190, 190, 180, 92, 1, '@look', 0, 'answers at once'], ['z1', 'Queue', 'sand', 450, 190, 180, 92, 2, '@job', 0, 'file and job'], ['z2', 'Worker', 'violet', 710, 190, 180, 92, 3, '@worker', 0, 'a limited time'], ['z3', 'Search', 'mint', 980, 190, 190, 92, 3, '@writes', 0, 'fixed names'], ['z4', 'Dead letters', 'clay', 710, 324, 200, 80, 4, '@broken', 0, 'after 3 tries']], '46% 36%');
    s += q.s + w.ar('M296,190 H334', [346, 190], { on: 2, wait: '@saves' }) + w.ar('M556,190 H594', [606, 190], { on: 3, wait: '@worker' }) + w.ar('M816,190 H856', [868, 190], { on: 3, wait: '@writes' }) + t.ar('M710,244 V262', [710, 274], { on: 4, wait: '@broken' }, null, { a: 90 }) + t.ar('M618,242 C584,296 486,300 456,262', [452, 250], { on: 4, wait: '@back' }, null, { a: -108 });
    s += w.paper(96, 412, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['Find a slow request', 'in your own project', 5, '@find'], ['Write what happens', 'when it stops halfway', 6, '@write'], ['Run it two times', 'and count the rows', 7, '@run']].forEach(function (r, i) { var x = 112 + i * 354; s += w.num(x + 15, 525, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="496" width="306" height="86" rx="9"/>' + text(x + 46, 533, r[0], B) + text(x + 46, 567, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    return { s: s, dy: 4, go: steps(7, q.go) };
  };
})();
