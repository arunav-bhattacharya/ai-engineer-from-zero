/* Time lines: step 5 two workers and one job, step 6 find and lock in one step, step 8 a lease that is too short (to scale: 1 second = 11 units), step 11 an old job that ends last. Step 15 the names at Amazon, step 16 one broken record in Kafka.
   Colours: violet = worker 1, blue = worker 2, as in the other steps; teal = the new text, ochre = the old text */
(function () {
  var k = KIT, S = k.S, w = k.z, n = k.nums, d = k.dw, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, T = k.tokd, GREEN = k.GREEN, RED = w.RED, MB = { a: 'middle', s: B.s }, KC = { a: 'middle', c: 'k' }, X = 96;
  var nb = function (s) { return s.replace(/ /g, '\u00a0'); }, red = function (s) { return '<tspan fill="#FFA39A">' + nb(s) + '</tspan>'; };
  // the name of a row with its sign, and its line
  function lane(y, name, sign, o, x2) { return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 28) + '" width="176" height="56" rx="13"/>' + k.known(sign, X + 22, y, 40) + text(X + 52, y + 8.2, name, B), KP(o)) + part('<path d="M280,' + y + ' H' + (x2 || 1184) + '" stroke="#DDE4F0" stroke-width="2.4"/>', KP(Object.assign({}, o, { now: [] }))); }
  // a piece of a row from x1 to x2; ghost: only its outline
  function seg(y, x1, x2, c, t, o, H) { return d.bar(x1 + 1, y, x2 - x1 - 2, H || 48, c, t, o); }
  function ghost(y, x1, x2, t, o, H, c) { H = H || 48; return part('<rect class="hl" x="' + (x1 - 5) + '" y="' + (y - H / 2 - 6) + '" width="' + (x2 - x1 + 10) + '" height="' + (H + 12) + '" rx="13"/><rect class="own" x="' + (x1 + 1) + '" y="' + (y - H / 2 + 1) + '" width="' + (x2 - x1 - 2) + '" height="' + (H - 2) + '" rx="9" fill="#F6F9FE" stroke="' + (c || '#8DA3C4') + '" stroke-width="2" stroke-dasharray="7 6"/>' + (t ? text((x1 + x2) / 2, y + 8.2, t, { a: 'middle', s: B.s }) : ''), KP(o)); }

  // step 5: read, a gap, mark. The second worker reads in the gap
  S[5] = function () {
    var s = '', y1 = 262, y2 = 356, y0 = 152; k.dir = 'help-site';
    s += lane(y1, 'Worker 1', 'worker', { on: 0, now: ['4@first'] }) + lane(y2, 'Worker 2', 'worker', { on: 1, now: ['5@second'], wait: '@worker' }) + part('<path d="M280,424 H1160" stroke="#7F8DA8" stroke-width="2.4"/><path d="M1172,424 l-14,-7 v14 Z" fill="#7F8DA8"/>' + text(1184, 456, 'time', { a: 'end', c: 'k' }), KP({ on: 0 }));
    // the table with the jobs
    s += d.tx(X, y0, 'Jobs table', { on: 0, off: 3, now: ['2@table'] }, B) + [1, 2, 3].map(function (q, i) { return d.at(350 + i * 160, y0, 'Job ' + q, C.teal, { on: 0, off: 3, now: i ? [] : ['2@same', '2@job'] }, 140, 50); }).join('') + [[y1 - 6, '@both', C.violet], [y2 - 6, '@both#1', C.blue]].map(function (q, i) { return seg(i ? y2 : y1, 300, 500, q[2], 'read job 1', { on: 2, off: 3, now: [], wait: '@both' }) + seg(i ? y2 : y1, 510, 900, q[2], 'start job 1', { on: 2, off: 3, now: ['2@start'], wait: '@start' }); }).join('') + part(k.label(1040, y0, 'Both start job 1'), { on: 2, off: 3, now: ['2@start'], wait: '@start' });
    // the two things that each worker does
    s += d.tx(X, y0, 'Each worker', { on: 3, off: 4, wait: '@each' }, B) + d.at(430, y0, '1. Read a free job', C.navy, { on: 3, off: 4, now: ['3@reads'], wait: '@reads' }, 260, 50) + w.ar('M572,' + y0 + ' H620', [634, y0], { on: 3, off: 4, wait: '@then' }) + d.at(780, y0, '2. Mark this job', C.navy, { on: 3, off: 4, now: ['3@marks'], wait: '@marks' }, 260, 50);
    // the job itself: free until the first mark
    s += part('<rect class="hl" x="90" y="' + (y0 - 28) + '" width="176" height="56" rx="13"/>' + k.known('job', 118, y0, 40) + text(148, y0 + 8.2, 'Job 1', B), KP({ on: 4, wait: 0 })) + d.bar(281, y0, 338, 48, C.teal, 'free', { on: 4, now: ['4@free', '6@free'], wait: '@free' }) + d.bar(621, y0, 542, 48, C.grey, 'marked', { on: 6, now: [], wait: '@mark' });
    s += part('<rect class="own" x="432" y="186" width="188" height="226" rx="12" fill="#F9E3DC"/>', KP({ on: 5, now: [], wait: '@short' })) + d.tx(526, 206, 'the gap', { on: 5, now: ['5@gap'], wait: '@gap' }, MB);
    s += seg(y1, 300, 430, C.violet, 'read', { on: 4, now: ['4@reads'], wait: '@reads' }) + ghost(y1, 620, 750, 'mark', { on: 4, off: '6@both', now: ['4@mark'], wait: '@mark' }) + seg(y1, 620, 750, C.violet, 'mark', { on: 6, now: ['6@mark'], wait: L(6, '@both') + 350 }) + seg(y1, 754, 1164, C.violet, 'work on job 1', { on: 6, now: ['6@work'], wait: '@both#2' });
    s += seg(y2, 460, 590, C.blue, 'read', { on: 5, now: ['5@reads', '6@sees'], wait: '@reads' }) + d.ask(526, 310, { on: 5, off: '6@free', wait: '@see' }, 62, 40) + d.at(526, 310, 'free', C.teal, { on: 6, now: ['6@free'], wait: L(6, '@free') + 60 }, 84, 40) + seg(y2, 760, 890, C.blue, 'mark', { on: 6, now: ['6@mark'], wait: L(6, '@mark') + 200 }) + seg(y2, 894, 1164, C.blue, 'work on job 1', { on: 6, now: ['6@work'], wait: L(6, '@both#2') + 200 });
    s += w.term(X, 474, 1088, 130, 'Terminal of Olivia', { on: 7, now: [], wait: 0 }) + w.typ('n5t', X + 12, 536, 1064, '$ uv run python two_workers.py', { on: 7, now: [], wait: 0 }, 120, 44) + w.cmd(X + 12, 574, 1064, red('read, then mark  200 jobs, 169 ran again'), { on: 7, now: ['7@sixty'], wait: '@sixty' }, 1);
    return k.typed({ s: s, dy: 6 }, 7);
  };

  // step 6: find and lock are one block
  S[6] = function () {
    var s = '', yj = 140, yk = 200, y1 = 276, y2 = 352; k.dir = 'help-site';
    s += part(k.known('job', 118, yj, 40) + text(148, yj + 8.2, 'Job 1', B), KP({ on: 0 })) + d.bar(281, yj, 338, 44, C.teal, 'free', { on: 0, off: '1@away', now: [] }) + lane(y1, 'Worker 1', 'worker', { on: 0, now: ['3@first'] }) + lane(y2, 'Worker 2', 'worker', { on: 0, now: ['4@next'] }) + part('<path d="M280,393 H1112" stroke="#7F8DA8" stroke-width="2.4"/><path d="M1124,393 l-14,-7 v14 Z" fill="#7F8DA8"/>' + text(1184, 400, 'time', { a: 'end', c: 'k' }), KP({ on: 0 }));
    s += part('<rect class="own" x="432" y="226" width="188" height="160" rx="12" fill="#F9E3DC"/>', KP({ on: 0, off: '1@away', now: [] })) + d.tx(526, y2, 'the gap', { on: 0, off: '1@away', now: ['1@gap', '1@gap#2'] }, MB) + seg(y1, 300, 430, C.violet, 'read', { on: 0, off: '1@away', now: [] }) + seg(y1, 620, 750, C.violet, 'mark', { on: 0, off: '1@away', now: [] }) + ghost(y1, 754, 904, 'mark again', { on: 1, off: '1@away', now: ['1@mark'], wait: '@second' }) + part(k.label(1040, y1, 'The gap stays'), { on: 1, off: '1@away', now: ['1@stays'], wait: '@stays' }) + w.no(1040, y1 - 38, { on: 1, off: '1@away', now: [], wait: '@stays' });
    // the gap goes away: read and mark stand side by side, and then they are one block
    s += d.bar(281, yj, 153, 44, C.teal, 'free', { on: 1, off: '2@finds', now: [], wait: L(1, '@away') + 260 }) + seg(y1, 300, 430, C.violet, 'read', { on: 1, off: '2@finds', now: ['1@away'], wait: L(1, '@away') + 260 }) + seg(y1, 430, 560, C.violet, 'mark', { on: 1, off: '2@finds', now: ['1@away'], wait: L(1, '@away') + 260 });
    s += seg(y1, 300, 560, C.violet, 'find and lock job 1', { on: 2, now: ['2@finds', '2@locks', '3@finds'], wait: '@finds' }) + part(k.label(700, y1, 'One step, no gap'), { on: 2, off: 3, now: ['2@one#2'], wait: '@one#2' });
    s += d.bar(281, yj, 18, 44, C.teal, '', { on: 2, now: [], wait: '@finds' }) + d.bar(301, yj, 862, 44, C.grey, 'locked by worker 1', { on: 3, now: ['3@locked'], wait: '@locked' }) + seg(y1, 564, 1164, C.violet, 'work on job 1', { on: 3, now: [], wait: '@locked' });
    s += part(k.known('job', 118, yk, 40) + text(148, yk + 8.2, 'Job 2', B), KP({ on: 4, wait: 0 })) + d.bar(281, yk, 298, 44, C.teal, 'free', { on: 4, now: [], wait: 0 }) + d.bar(581, yk, 582, 44, C.grey, 'locked by worker 2', { on: 4, now: [], wait: '@locked' }) + seg(y2, 380, 574, C.navy, 'skip job 1', { on: 4, now: ['4@skips'], wait: '@skips' }) + seg(y2, 578, 838, C.blue, 'find and lock job 2', { on: 4, now: ['4@locked'], wait: '@locked' }) + seg(y2, 842, 1164, C.blue, 'work on job 2', { on: 4, now: [], wait: L(4, '@job') + 200 });
    s += w.ide(X, 414, 500, 172, 'claim()', { on: 2, now: ['2@line'], wait: 0 }) + [[T.k('SELECT') + ' id ' + T.k('FROM') + ' jobs ...', 0, []], [T.k('FOR UPDATE SKIP LOCKED'), '@line', ['2@line', '4@skips']]].map(function (q, i) { return w.src(X + 12, 494 + i * 42, 476, i + 1, q[0], { on: 2, now: q[2], wait: q[1] }, i ? 'add' : 0); }).join('');
    s += w.term(620, 414, 564, 172, 'Terminal of Olivia', { on: 0, now: [] }) + w.cmd(632, 476, 540, '$ uv run python two_workers.py', { on: 0, now: [] }) + w.cmd(632, 514, 540, red('read, then mark  200 jobs, 169 ran again'), { on: 0, now: [] }, 1) + w.cmd(632, 552, 540, nb('SKIP LOCKED      200 jobs,   0 ran again'), { on: 4, now: ['4@exactly'], wait: '@exactly' });
    return { s: s, dy: 8 };
  };

  // step 8: forty seconds of work, a lease of thirty
  S[8] = function () {
    var s = '', x = function (t) { return 280 + t * 11; }, yl = 142, y1 = 214, y2 = 286, ys = 358, ya = 412, i, g = '';
    for (i = 0; i <= 80; i += 10) g += '<path d="M' + x(i) + ',' + (ya - 6) + ' v12" stroke="#7F8DA8" stroke-width="2.4"/>' + text(x(i), ya + 36, i, MB);
    s += part('<path d="M' + x(0) + ',' + ya + ' H' + x(80) + '" stroke="#7F8DA8" stroke-width="2.4"/>' + g + text(X, ya + 36, 'Seconds', B), KP({ on: 0 }));
    s += lane(yl, 'Lease', 'clock', { on: 0, now: ['1@lease'] }, 1160) + lane(y1, 'Worker 1', 'worker', { on: 0, now: ['1@work', '3@first'] }, 1160) + lane(y2, 'Worker 2', 'worker', { on: 5, now: ['5@second'], wait: 0 }, 1160) + lane(ys, 'Search', 'find', { on: 6, now: [], wait: 0 }, 1160);
    // the plan as outlines, the time that is over as full bars
    s += ghost(y1, x(0), x(40), '40 seconds of work', { on: 2, off: '4@ends', now: ['2@forty'], wait: '@forty' }, 48, C.violet) + seg(yl, x(0), x(30), C.ochre, 'the lease: 30 seconds', { on: 2, now: ['2@thirty', '4@time'], wait: '@thirty' });
    s += seg(y1, x(0), x(30), C.violet, 'worker 1 works', { on: 4, now: [], wait: '@ends' }) + ghost(y1, x(30), x(40), 'works', { on: 4, off: '6@forty', now: ['5@still'], wait: '@ends' }, 48, C.violet) + seg(y1, x(30), x(40), C.violet, 'works', { on: 6, now: [], wait: '@forty' });
    s += ghost(y2, x(30), x(70), 'the same job: 40 seconds', { on: 5, off: '6@forty', now: ['5@takes'], wait: '@takes' }, 48, C.blue) + seg(y2, x(30), x(40), C.blue, '', { on: 6, off: '7@seventy', now: [], wait: '@forty' }) + ghost(y2, x(40), x(70), 'the same job', { on: 6, off: '7@seventy', now: [], wait: '@forty' }, 48, C.blue) + seg(y2, x(30), x(70), C.blue, 'the same job: 40 seconds', { on: 7, now: ['7@second#2'], wait: '@seventy' });
    // the place in time
    s += '<g id="n8now">' + part('<path d="M' + x(0) + ',112 V' + (ya + 8) + '" stroke="#2F6FD6" stroke-width="3" stroke-dasharray="8 7"/><circle class="own" cx="' + x(0) + '" cy="' + ya + '" r="8" fill="#2F6FD6"/>', KP({ on: 3, now: [], wait: 0 })) + '</g>';
    s += d.ask(x(30) + 50, yl, { on: 3, off: '4@free', wait: '@happens' }, 70, 44) + part(k.label(0, yl, 'The job is free again', null, { left: x(30) + 16 }), { on: 4, now: ['4@free'], wait: '@free' });
    s += [[40, 6, '@saves', C.green, 'pieces 1, 2, 3'], [70, 7, '@saves', C.clay, 'same 3']].map(function (q) { return d.at(x(q[0]) + (q[0] > 50 ? 70 : 88), ys, q[4], q[3], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, q[0] > 50 ? 132 : 172, 46); }).join('');
    s += w.duo(X, 478, 532, 'The lease must be longer', 'than the work for your slowest file', { on: 1, now: ['1@longer'], wait: '@must' }, GREEN, { on: 1, wait: '@slowest' }) + w.duo(652, 478, 532, 'The job ran two times', 'And nobody crashed', { on: 8, now: ['8@two'], wait: '@nobody' }, RED, { on: 8, wait: '@crashed' }) + w.ltag('No job gets lost', X, 610, { on: 1, now: ['1@lost'], wait: '@no' });
    var F = function (a, b, m, w0, ms) { return function (mv) { k.fly('n8now', mv && a !== b, a === b ? [[0, [a * 11, 0], 1]] : [[0, [a * 11, 0], 1], [Math.max(20, L(m, w0) - 100), [a * 11, 0], 1, 'ease-in-out'], [Math.max(20, L(m, w0) - 100) + ms, [b * 11, 0], 1]]); }; };
    return { s: s, dy: 4, go: { 0: F(0, 0), 1: F(0, 0), 2: F(0, 0), 3: F(0, 0), 4: F(0, 30, 4, '@time', 700), 5: F(30, 30), 6: F(30, 40, 6, '@second', 500), 7: F(40, 70, 7, '@second', 700), 8: F(70, 70) } };
  };

  // step 11: job 2 is ready first, job 1 ends last with the old text
  S[11] = function () {
    var s = '', yp = 138, y1 = 208, y2 = 278, ys = 352, OLD = C.ochre, NEW = C.teal;
    s += lane(yp, 'The page', 'document', { on: 0, now: ['1@page'] }) + lane(y1, 'Worker 1', 'worker', { on: 0, now: [] }) + lane(y2, 'Worker 2', 'worker', { on: 0, now: [] }) + lane(ys, 'Search', 'find', { on: 0, now: ['3@search'] }) + part('<path d="M280,402 H1160" stroke="#7F8DA8" stroke-width="2.4"/><path d="M1172,402 l-14,-7 v14 Z" fill="#7F8DA8"/>' + text(1184, 432, 'time', { a: 'end', c: 'k' }), KP({ on: 0 }));
    s += seg(yp, 290, 440, OLD, 'old text', { on: 1, now: ['1@two'], wait: '@changes' }) + seg(yp, 440, 1160, NEW, 'new text', { on: 1, now: ['1@two'], wait: '@two' });
    s += ghost(y1, 300, 900, 'job 1: the old text', { on: 2, off: '3@workers', now: ['2@one'], wait: '@first' }, 48, OLD) + ghost(y2, 450, 660, 'job 2: new text', { on: 2, off: '3@workers', now: ['2@two'], wait: '@second' }, 48, NEW);
    s += seg(y1, 300, 660, OLD, 'job 1: the old text', { on: 3, off: '4@ends', now: [], wait: '@workers' }) + ghost(y1, 660, 900, 'still at work', { on: 3, off: '4@ends', now: [], wait: '@workers' }, 48, OLD) + seg(y1, 300, 900, OLD, 'job 1: the old text', { on: 4, now: ['4@old'], wait: '@ends' }) + seg(y2, 450, 660, NEW, 'job 2: new text', { on: 3, now: ['3@ready'], wait: '@workers' });
    s += part('<path d="M660,306 V326" stroke="' + NEW + '" stroke-width="4"/>', KP({ on: 3, wait: '@so' })) + seg(ys, 660, 900, NEW, 'new text', { on: 3, now: ['3@new'], wait: '@new' }) + part('<path d="M900,236 V326" stroke="' + OLD + '" stroke-width="4" stroke-dasharray="8 6"/>', KP({ on: 4, wait: '@ends' })) + ghost(ys, 904, 1160, '?', { on: 4, off: '5@replaces', now: ['4@happens'], wait: '@happens' }) + seg(ys, 904, 1160, OLD, 'the old text is back', { on: 5, off: '7@stops', now: ['5@replaces'], wait: '@replaces' }) + seg(ys, 904, 1160, NEW, 'the new text stays', { on: 7, now: ['7@stops', '8@nothing'], wait: '@stops' });
    s += w.duo(X, 470, 1088, 'The same names, so the last text wins', 'A fixed name does not stop this', { on: 5, off: 6, now: ['5@names'], wait: '@names' }, RED, { on: 5, off: 6, wait: '@fixed' });
    s += d.tx(X, 474, 'The page', { on: 6, now: ['6@file'], wait: 0 }, B) + d.at(290, 474, 'version 1', OLD, { on: 6, off: '6@two', now: [], wait: '@versions' }, 150, 48) + d.at(290, 474, 'version 2', NEW, { on: 6, now: ['6@version', '7@compares'], wait: '@two' }, 150, 48) + d.tx(X, 540, 'Job 1 says', { on: 7, now: [], wait: 0 }, B) + d.at(290, 540, 'version 1', OLD, { on: 7, now: ['7@version', '7@compares'], wait: '@version' }, 150, 48);
    s += w.ar('M378,507 H438', [452, 507], { on: 7, wait: '@compares' }) + d.res(530, 507, '1 is not 2', { on: 7, now: ['7@compares'], wait: '@compares' }, 146) + w.ar('M616,507 H676', [690, 507], { on: 7, wait: '@stops' }) + w.duo(702, 460, 482, 'Each job has a version', 'The old one writes nothing', { on: 7, now: ['7@stops', '8@version'], wait: '@stops' }, GREEN, { on: 7, now: [], wait: L(7, '@stops') + 300 });
    return { s: s, dy: 14 };
  };

  // step 15: the names at Amazon
  S[15] = function () {
    var s = '', H = 100, Y = function (i) { return 166 + 2 + i * H + H / 2; };
    s += d.sheet(X, 110, 1088, 58 + 4 * H + 8, { on: 0 }) + d.tx(126, 139, 'In our app', { on: 0, now: ['1@table'] }, B) + d.tx(436, 139, 'At Amazon', { on: 0, now: ['1@names', '2@amazon'] }, B) + d.tx(820, 139, 'What it is', { on: 2, now: [], wait: 0 }, B);
    [['Files table', 'document', 'S3, a bucket', 'disk', 'A store for files', 2, '@file', '@bucket', 3, '@store'], ['Jobs table', 'job', 'SQS, a queue', 'queue', 'It holds the jobs', 2, '@job', '@queue', 2, '@holds'], ['Worker', 'worker', 'Lambda, a function', 'function', 'Runs only when a job comes', 2, '@worker', '@function', 3, '@runs'], ['Lease, dead letters', 'clock', 'Settings of the queue', 'settings', 'Time and number of tries', 4, '@lease', '@settings', 4, '@settings']].forEach(function (r, i) {
      s += d.rule(116, Y(i) - H / 2, 1048, { on: 0 }) + part('<rect class="hl" x="112" y="' + (Y(i) - 34) + '" width="290" height="68" rx="13"/>' + k.known(r[1], 144, Y(i), 44) + text(180, Y(i) + 8.2, r[0], B), KP({ on: i ? 1 : 0, now: [r[5] + (r[5] === 2 ? r[7] : r[6])], wait: L(1, '@job') + i * 200 })) + part('<rect class="hl" x="424" y="' + (Y(i) - 34) + '" width="364" height="68" rx="13"/>' + k.known(r[3], 458, Y(i), 44) + text(494, Y(i) + 8.2, r[2], B), KP({ on: r[5], now: [r[5] + r[7]], wait: r[7] })) + d.tx(820, Y(i), r[4], { on: r[8], now: [], wait: r[9] });
    });
    return { s: s, dy: 10 };
  };

  // step 16: one position, one broken record
  S[16] = function () {
    var s = '', NV = C.navy, X0 = 350, P = 118, y = 176, i, rec = function (cx, yy, v, c, o, W, H) { return d.at(cx, yy, v, c, o, W, H); };
    s += d.tx(X, y, 'Kafka: a long list', { on: 0, now: ['1@kafka', '2@list'] }, B) + part('<path d="M' + (X0 - 10) + ',' + y + ' H1160" stroke="#DDE4F0" stroke-width="8" stroke-linecap="round"/>', KP({ on: 0 }));
    for (i = 0; i < 5; i++) s += rec(X0 + 50 + i * P, y, i + 1, C.navy, { on: i ? 1 : 0, off: i === 2 ? '3@broken' : undefined, now: i ? [] : ['1@entry'], wait: L(1, '@entry') + i * 110 }, 94, 62);
    s += rec(X0 + 50 + 2 * P, y, 3, C.clay, { on: 3, now: ['3@broken'], wait: '@broken' }, 94, 62) + part(k.label(1056, y, 'A record'), { on: 1, off: 2, now: ['1@record'], wait: '@record' }) + part(k.label(1062, y, 'Record 3 is broken'), { on: 3, now: ['3@broken'], wait: '@broken' });
    s += '<g id="n16p">' + part('<path class="own" d="M' + (X0 + 50) + ',216 l-13,20 h26 Z" fill="#2F6FD6"/>' + text(X0 + 50, 264, 'the position', { a: 'middle', s: B.s }), KP({ on: 2, now: [], wait: '@position' })) + '</g>';
    s += w.duo(X, 340, 532, 'A record', 'One entry in the list', { on: 1, off: 4, now: ['1@record'], wait: '@entry' }, NV, { on: 1, off: 4, wait: '@record' }) + w.duo(652, 340, 532, 'A reader keeps one position', 'It cannot leave one record open', { on: 2, off: 4, now: ['2@position', '3@position'], wait: '@reader' }, NV, { on: 2, off: 4, wait: '@cannot' });
    // three ways to go on
    var R = [['It waits', 330, 4, '@waits', [2, 4, '@there'], 'Good records 4 and 5 wait too', '@five', C.clay], ['It goes on', 430, 5, '@goes', [3, 5, '@goes'], 'Record 3 is lost', '@lost', C.clay], ['It copies, then goes on', 530, 6, '@writes', [3, 6, '@goes'], 'Record 3 is safe', '@goes', C.green]];
    R.forEach(function (r, j) {
      var x0 = 412, p = 70; s += d.sheet(X, r[1] - 42, 1088, j === 2 ? 106 : 84, { on: r[2], wait: 0 }) + d.tx(X + 24, r[1], r[0], { on: r[2], now: [], wait: 0 }, B) + [1, 2, 3, 4, 5].map(function (q, i) { return rec(x0 + i * p, r[1], q, i === 2 ? C.clay : C.navy, { on: r[2], now: j === 0 && i > 2 ? ['4@' + ['four', 'five'][i - 3]] : j === 1 && i === 2 ? ['5@three'] : j === 2 && i === 2 ? ['6@bad'] : [], wait: 0 }, 56, 44); }).join('') + d.ring(x0 + r[4][0] * p, r[1], { on: r[4][1], now: [], wait: r[4][2] }, 70, 58);
      s += part(k.label(0, r[1], r[5], null, { left: j === 2 ? 930 : 770 }), { on: r[2], now: [r[2] + r[6]], wait: r[6] });
    });
    s += w.ar('M552,558 V580 H746 V530 H780', [792, 530], { on: 6, wait: '@another' }) + d.at(826, 530, '3', C.clay, { on: 6, now: ['6@another'], wait: '@another' }, 56, 44) + d.tx(834, 572, 'another list', { on: 6, now: [], wait: '@list' }, KC);
    var F = function (a, b, mm, w0) { return function (mv) { k.fly('n16p', mv && a !== b, a === b ? [[0, [a * P, 0], 1]] : [[0, [a * P, 0], 1], [L(mm, w0) - 200, [a * P, 0], 1, 'ease-in-out'], [L(mm, w0) + 500, [b * P, 0], 1]]); }; };
    return { s: s, dy: 6, go: { 0: F(0, 0), 1: F(0, 0), 2: F(0, 0), 3: F(0, 2, 3, '@position'), 4: F(2, 2), 5: F(2, 2), 6: F(2, 2) } };
  };
})();
