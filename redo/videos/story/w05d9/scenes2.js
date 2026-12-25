/* Steps 9 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.d9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out', LIVE = t.LIVE, DEAD = t.DEAD, N = t.N;
  var X = 660, box = function (x, y, w, h, f, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (f || '#fff') + '" stroke="' + (c || '#8793AC') + '" stroke-width="1.6"/>'; };

  // step 9: two ways to clean up
  S[9] = function () {
    var s = '', o = { on: 1, wait: 0 };
    s += t.rowMB(0, LIVE, o) + t.rowMB(1, DEAD, o) + t.rowMB(2, DEAD, o) + t.rowMB(3, '#B9B1A3', { on: 3, wait: '@normal' }) + t.rowMB(4, '#93AB90', { on: 4, wait: '@full' });
    s += part(label(0, 474, 'Dead places are free for new rows', null, { left: 96 }), { on: 3, off: 5, now: ['3@dead'], wait: '@dead' }) + part(label(0, 474, 'Only the live rows, in new files', null, { left: 520 }), { on: 4, off: 5, now: ['4@live'], wait: '@live' });
    s += part(box(96, 460, 300, 62, '#F7EFEC', DEAD) + text(246, 499, 'Old files: 92 MB', { a: 'middle' }), { on: 5, cls: 'keep', wait: '@copy' }) + part(arrow('M408,491 H458', [470, 491], NAVY), { on: 5, cls: 'draw keep', wait: '@copy' }) + part(box(482, 460, 300, 62, '#EFF3EC', '#93AB90') + text(632, 499, 'New files: 58 MB', { a: 'middle' }), { on: 5, cls: 'keep', wait: '@copy' });
    s += part(label(0, 491, 'Nobody can use the table', null, { left: 812 }), { on: 5, now: ['5@nobody'], wait: '@nobody' }) + part(label(0, 554, 'Both need space during the copy', null, { left: 96 }), { on: 5, now: ['5@both'], wait: '@both' });
    s += part(t.small(96, 622, 'Postgres names: VACUUM is the normal cleanup, and VACUUM FULL is the full one. Real run.'), { on: 2, cls: 'keep', wait: '@two' });
    return { s: s };
  };

  // step 10: the pad and the log
  S[10] = function () {
    var s = '', lx = X, lw = 530, cut = lw * 12500 / 14000, bin = t.at(21, -6, 31);
    s += t.room({ on: 1, wait: 0 }) + t.table({ on: 1, now: ['1@table', '2@she', '3@her'], wait: 0 }, { pad: 3, phone: 'on' }) + t.tag('The pad', 21, -6, 31, 96, { on: 1, now: ['1@pad', '3@pad'], wait: '@pad' });
    s += part(k.paper(X, 106, 240, 150, 'The pad', '#C07F6E') + text(X + 26, 204, 'Ben Cole') + text(X + 26, 236, '555-0177', B), { on: 2, cls: 'keep', wait: '@pad' }) + part(arrow('M' + (X + 252) + ',181 H' + (X + 278), [X + 290, 181], NAVY), { on: 2, cls: 'draw keep', wait: '@later' }) + part(k.paper(X + 300, 106, 230, 150, 'The book', '#5B7195') + '<g>' + text(X + 326, 204, 'Ben Cole') + text(X + 326, 236, '555-0177') + '</g>', { on: 2, cls: 'keep', wait: '@book' });
    s += part(label(0, 292, 'First', null, { left: X }), { on: 2, now: ['2@first'], wait: '@first' }) + part(label(0, 292, 'Later', null, { left: X + 300 }), { on: 2, now: ['2@later'], wait: '@book' });
    s += part(text(lx, 362, 'Write-ahead log', B), { on: 4, cls: 'keep', wait: '@write' }) + part(t.bar(lx, 398, cut, LIVE, 40), { on: 5, cls: 'keep', wait: '@fourteen' }) + part(t.bar(lx + cut, 398, lw - cut, LIVE, 40), { on: 5, off: '6@last', cls: 'keep', wait: '@fourteen' }) + part(t.bar(lx + cut, 398, lw - cut, NAVY, 40), { on: 6, cls: 'keep', wait: '@last' }) + part(text(lx + lw, 362, '14,000 changes', { a: 'end' }), { on: 5, cls: 'keep', wait: '@fourteen' });
    s += part('<path d="M' + (lx + lw + 2) + ',372 V424" stroke="' + BAD + '" stroke-width="3.4"/>' + k.xmark(lx + lw + 2, 440), { on: 5, cls: 'keep', wait: '@crash' });
    s += part(box(lx, 484, cut, 56, '#fff', LIVE) + text(lx + cut / 2, 520, 'In the segments: 12,500', { a: 'middle' }), { on: 6, cls: 'keep', wait: '@segments' }) + part(arrow('M' + (lx + cut / 2) + ',424 V466', [lx + cut / 2, 478], NAVY, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@segments' }) + part(arrow('M' + (lx + cut + 26) + ',424 V500 Q' + (lx + cut + 26) + ',512 ' + (lx + cut + 16) + ',512', [lx + cut + 6, 512], NAVY, { a: 180 }), { on: 6, cls: 'draw keep', wait: '@log' });
    s += part(label(0, 584, 'Only in the log: 1,500', null, { left: lx }), { on: 6, now: ['6@fifteen'], wait: '@fifteen' }) + part(label(0, 584, 'No row lost', null, { left: lx + 288 }), { on: 6, now: ['6@no'], wait: '@no' });
    s += part(t.small(lx, 632, 'Real counts of our small program'), { on: 5, cls: 'keep', wait: '@program' });
    return { s: s };
  };

  // the net of one segment: points on a loose grid, each with links to its three nearest neighbors, and the real path of a greedy search
  var PT = [], LK = {}, i, j, QP = [638, 452];
  for (i = 0; i < 35; i++) PT.push([224 + i % 7 * 78 + ((i * 53) % 37 - 18) * 1.1, 150 + Math.floor(i / 7) * 92 + ((i * 71) % 41 - 20) * 1.1]);
  var dist = function (a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  PT.forEach(function (p, a) { PT.map(function (q, b) { return [dist(p, q), b]; }).filter(function (d) { return d[1] !== a; }).sort(function (u, v) { return u[0] - v[0]; }).slice(0, 4).forEach(function (d) { LK[Math.min(a, d[1]) + '-' + Math.max(a, d[1])] = 1; }); });
  var next = function (a) { var best = a; Object.keys(LK).forEach(function (e) { e = e.split('-').map(Number); if (e[0] === a || e[1] === a) { var b = e[0] === a ? e[1] : e[0]; if (dist(PT[b], QP) < dist(PT[best], QP)) best = b; } }); return best; }, WAY = [7];
  for (i = 0; i < 20; i++) { j = next(WAY[WAY.length - 1]); if (j === WAY[WAY.length - 1]) break; WAY.push(j); }
  t.WAY = WAY;
  function dot(p, r, c) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="2"/>'; }

  // step 11: the search in the net
  S[11] = function () {
    var s = '', H = WAY.length - 1, a = L(4, '@jumps', 0), Z = 794, y = [176, 316, 456], small = function (yy, h) { return box(Z, yy - 50, 150, 100) + '<g transform="translate(' + (Z + 75 - 458 * .22).toFixed(1) + ' ' + (yy - 336 * .22).toFixed(1) + ') scale(.22)">' + Object.keys(LK).map(function (e) { e = e.split('-'); var p = PT[e[0]], q = PT[e[1]]; return '<path d="M' + p[0] + ',' + p[1] + ' L' + q[0] + ',' + q[1] + '" stroke="#B9C6DA" stroke-width="6" fill="none"/>'; }).join('') + PT.map(function (p, n) { return dot(p, 15, n === h[0] || n === h[1] ? NAVY : LIVE); }).join('') + '</g>'; }, hit = [[26, 25], [17, 32], [10, 27]];
    s += part(box(186, 108, 550, 456), { on: 1, cls: 'keep', wait: '@one' }) + part(Object.keys(LK).map(function (e) { e = e.split('-'); var p = PT[e[0]], q = PT[e[1]]; return '<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + '" stroke="#C9D3E6" stroke-width="1.8" fill="none"/>'; }).join(''), { on: 2, cls: 'keep', wait: '@links' }) + part(PT.map(function (p) { return dot(p, 8, LIVE); }).join(''), { on: 2, cls: 'keep', wait: '@point' });
    s += part(dot(QP, 11, '#C07F6E'), { on: 3, cls: 'keep', wait: '@vector' }) + part(label(0, 604, 'The question', [QP[0], QP[1] + 10], { left: 530, from: [590, 584] }), { on: 3, now: ['3@vector'], wait: '@vector' }) + part(dot(PT[WAY[0]], 11, NAVY), { on: 4, cls: 'keep', wait: '@starts' }) + part(label(0, PT[WAY[0]][1], 'Start', [PT[WAY[0]][0] - 10, PT[WAY[0]][1]], { left: 82, from: [160, PT[WAY[0]][1]] }), { on: 4, now: ['4@starts'], wait: '@starts' });
    s += N(H).map(function (h) { var p = PT[WAY[h]], q = PT[WAY[h + 1]]; return part('<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + '" stroke="' + NAVY + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>', { on: 4, cls: 'draw keep', wait: a + h * 560 }) + part(dot(q, h === H - 1 ? 11 : 9, NAVY), { on: 4, cls: 'keep', wait: a + h * 560 + 380 }); }).join('') + part(label(0, 604, 'Always nearer', null, { left: 186 }), { on: 4, now: ['4@nearer'], wait: '@always' });
    s += y.map(function (yy, n) { return part(small(yy, hit[n]) + t.small(Z + 75, yy + 74, 'Segment ' + (n + 1), 'middle'), { on: 5, cls: 'keep', wait: L(5, '@visit', 0) + n * 420 }) + part(arrow('M' + (Z + 160) + ',' + yy + (n === 1 ? ' H992' : ' L990,' + (yy + (316 - yy) * .72).toFixed(1)), [n === 1 ? 1004 : 1000, n === 1 ? yy : yy + (316 - yy) * .82], NAVY, { a: n === 1 ? 0 : n ? -52 : 52 }), { on: 6, cls: 'draw keep', wait: '@results' }); }).join('');
    s += part(k.paper(1014, 200, 176, 236, 'One list', '#5B7195') + N(5).map(function (n) { return '<circle cx="1040" cy="' + (290 + n * 27) + '" r="7" fill="' + NAVY + '"/>' + '<rect x="1058" y="' + (285 + n * 27) + '" width="' + (108 - n * 12) + '" height="10" rx="5" fill="#C9D3E6"/>'; }).join(''), { on: 6, cls: 'keep', wait: '@list' }) + part(label(0, 604, 'Many small segments: slower', null, { left: 794 }), { on: 6, now: ['6@slower'], wait: '@small' });
    return { s: s };
  };

  // step 12: the same net, another question: the search stops at a point with no link to the nearest one (a real greedy path in this drawing)
  S[12] = function () {
    var s = '', Q2 = [629, 255], end, c, n, way = [30], seen = {}, R = 830, hop = 480, a = L(1, '@search', 0), edge = Object.keys(LK).map(function (e) { return e.split('-').map(Number); });
    for (c = 30; ;) { n = c; edge.forEach(function (e) { if (e[0] !== c && e[1] !== c) return; var b = e[0] === c ? e[1] : e[0]; seen[b] = 1; if (dist(PT[b], Q2) < dist(PT[n], Q2)) n = b; }); seen[c] = 1; if (n === c) break; c = n; way.push(c); }
    end = PT[c]; var best = PT.slice().sort(function (p, q) { return dist(p, Q2) - dist(q, Q2); })[0], few = Object.keys(seen).length, key = function (x, col, q, o) { return part('<circle cx="' + (x + 9) + '" cy="600" r="9" fill="' + col + '"/>' + text(x + 28, 608.2, q), Object.assign({ cls: 'keep' }, o)); };
    s += part(box(186, 108, 550, 456) + edge.map(function (e) { var p = PT[e[0]], q = PT[e[1]]; return '<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + '" stroke="#C9D3E6" stroke-width="1.8" fill="none"/>'; }).join('') + PT.map(function (p) { return dot(p, 8, '#CBD3E0'); }).join(''), { on: 0, cls: 'keep' }) + part(dot(Q2, 11, '#C07F6E'), { on: 0, cls: 'keep' }) + key(186, '#C07F6E', 'Question', { on: 0 });
    s += part(PT.map(function (p, i) { return seen[i] ? dot(p, 8, LIVE) : ''; }).join(''), { on: 1, cls: 'keep', wait: '@looks' }) + part(label(0, 150, 'Looked at ' + few + ' of ' + PT.length + ' points', null, { left: R }), { on: 1, now: ['1@few'], wait: '@few' });
    s += part(dot(PT[way[0]], 11, NAVY), { on: 1, cls: 'keep', wait: '@search' }) + key(330, NAVY, 'The search', { on: 1, wait: '@search' }) + N(way.length - 1).map(function (h) { var p = PT[way[h]], q = PT[way[h + 1]]; return part('<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + '" stroke="' + NAVY + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>', { on: 1, cls: 'draw keep', wait: a + 300 + h * hop }) + part(dot(q, 9, NAVY), { on: 1, cls: 'keep', wait: a + 300 + h * hop + 340 }); }).join('');
    s += part('<circle cx="' + end[0].toFixed(1) + '" cy="' + end[1].toFixed(1) + '" r="18" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', { on: 2, cls: 'keep', wait: '@stops' }) + part(label(0, 210, 'It stops: no link goes nearer', null, { left: R }), { on: 2, now: ['2@stops'], wait: '@stops' });
    s += part(dot(best, 11, GREEN) + '<circle cx="' + best[0].toFixed(1) + '" cy="' + best[1].toFixed(1) + '" r="18" fill="none" stroke="' + GREEN + '" stroke-width="3"/>', { on: 3, cls: 'keep', wait: '@nearer' }) + key(504, GREEN, 'The nearest point', { on: 3, wait: '@nearer' });
    s += part(k.paper(R, 254, 360, 168, 'The result', '#5B7195'), { on: 4, cls: 'keep', wait: 0 }) + part(k.xmark(R + 36, 344) + text(R + 60, 352.2, 'The best text: missed'), { on: 4, cls: 'keep', wait: '@misses' }) + part('<circle cx="' + (R + 36) + '" cy="388" r="9" fill="' + NAVY + '"/>' + text(R + 60, 396.2, 'Another text: found'), { on: 4, cls: 'keep', wait: '@another' });
    s += part(label(0, 466, 'Approximate search', null, { left: R }), { on: 5, now: ['5@approximate'], wait: '@approximate' }) + part(label(0, 526, 'Recall: best texts that it finds', null, { left: R }), { on: 6, now: ['6@share'], wait: '@share' });
    s += part(t.small(1190, 607, 'A small example net', 'end'), { on: 0, cls: 'keep' });
    return { s: s };
  };

  // steps 13 and 14: four ways to store the index, one table. The sizes come from labs/w05/store_sizer.py
  var YW = [196, 290, 384, 478], WX = 400, WC = 850, WAYS = [['Full numbers', 332.8, '333 GB'], ['Shorter numbers', 102.4, '102 GB'], ['1 bit for each number', 35.2, '35 GB'], ['The net on a fast disk', 9.6, '10 GB']];
  function wname(n, o) { return part(text(96, YW[n] + 8.2, WAYS[n][0], B), Object.assign({ cls: 'keep' }, o)); }
  function wbar(n, o) { var w = WAYS[n][1] * .95; return part(t.bar(WX, YW[n], w, LIVE, 40) + text(WX + w + 14, YW[n] + 8.2, WAYS[n][2], B), Object.assign({ cls: 'keep' }, o)); }
  function wless(n, o) { return part(text(WX + WAYS[n][1] * .95 + 14 + k.tw2(WAYS[n][2], 24, 650) + 20, YW[n] + 8.2, Math.round(100 - WAYS[n][1] / 3.328) + '% less'), Object.assign({ cls: 'keep' }, o)); }
  function wcost(n, q, o) { return part(label(0, YW[n], q, null, { left: WC }), o); }
  function whead(o, p) { return part(text(96, 134, 'RAM for 100 million vectors', B), Object.assign({ cls: 'keep' }, o)) + part(text(WC, 134, 'The cost', B), Object.assign({ cls: 'keep' }, p)) + part(t.small(96, 622, 'Only the index, for 768 numbers in each vector and 64 links for each point: a sum, not a test'), Object.assign({ cls: 'keep' }, o)); }

  S[13] = function () {
    var s = '';
    s += part(k.halo(360, 330, 220, 150) + '<g transform="translate(96 130) scale(.92)">' + box(6, 0, 570, 456, '#F6F8FC', NAVY) + '<g transform="translate(-186 -108)">' + Object.keys(LK).map(function (e) { e = e.split('-'); var p = PT[e[0]], q = PT[e[1]]; return '<path d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + q[0].toFixed(1) + ',' + q[1].toFixed(1) + '" stroke="#C9D3E6" stroke-width="1.8" fill="none"/>'; }).join('') + PT.map(function (p) { return dot(p, 8, LIVE); }).join('') + '</g></g>', { on: 0, off: 2, cls: 'keep' }) + part(label(0, 346, 'RAM: the fast memory of the computer', null, { left: 690 }), { on: 1, off: 2, now: ['1@fast'], wait: '@ram' });
    s += whead({ on: 2, wait: 0 }, { on: 3, wait: '@full' }) + wname(0, { on: 2, wait: '@vectors' }) + wbar(0, { on: 2, wait: '@three' }) + wcost(0, 'Exact distances, expensive', { on: 3, now: ['3@exact'], wait: '@exact' });
    s += wname(1, { on: 4, wait: '@shorter' }) + wbar(1, { on: 4, wait: '@one' }) + wless(1, { on: 5, wait: '@two' }) + wcost(1, 'Small loss of recall', { on: 6, now: ['6@loss'], wait: '@loss' });
    return { s: s };
  };

  S[14] = function () {
    var s = whead({ on: 0 }, { on: 0 }), z = { on: 0 };
    s += wname(0, z) + wbar(0, z) + wcost(0, 'Exact distances, expensive', z) + wname(1, z) + wbar(1, z) + wless(1, z) + wcost(1, 'Small loss of recall', z);
    s += wname(2, { on: 1, wait: '@bit' }) + wbar(2, { on: 1, wait: '@thirty' }) + wless(2, { on: 1, wait: '@enough' }) + wcost(2, 'Bits alone: large loss', { on: 2, off: '4@brings', now: ['2@miss'], wait: '@miss' }) + wcost(2, 'Second check: some loss', { on: 4, now: ['4@most'], wait: '@most' });
    s += part(label(0, 556, 'A longer list from the bits', null, { left: 96 }), { on: 3, off: 5, now: ['3@longer'], wait: '@longer' }) + part(arrow('M424,556 H498', [510, 556], NAVY), { on: 3, off: 5, cls: 'draw keep', wait: '@compares' }) + part(label(0, 556, 'Second check: the full numbers on a disk', null, { left: 526 }), { on: 3, off: 5, now: ['3@compares', '4@check'], wait: '@compares' });
    s += wname(3, { on: 5, wait: '@net' }) + wbar(3, { on: 5, wait: '@ten' }) + wless(3, { on: 5, wait: '@enough' }) + wcost(3, 'Time: reads from the disk', { on: 6, now: ['6@time'], wait: '@time' });
    s += part(label(0, 556, 'Found the best text: 95 of 100 searches', null, { left: 96 }), { on: 7, now: ['7@found'], wait: '@found' }) + part(t.small(1190, 563, 'DiskANN paper, 1 billion vectors', 'end'), { on: 7, cls: 'keep', wait: '@published' });
    return { s: s };
  };

  // step 15: shards and replicas
  S[15] = function () {
    var s = '', W = 256, xs = N(4).map(function (n) { return 96 + n * 280; }), C = ['#8DA3C4', '#93AB90', '#C9A27E', '#B79BB8'], sh = function (x, y, n, copy) { return box(x, y, W - 40, 48, copy ? '#fff' : C[n], C[n]) + (copy ? '<rect x="' + x + '" y="' + y + '" width="9" height="48" rx="4" fill="' + C[n] + '"/>' : '') + '<g style="' + (copy ? '' : 'fill:#fff') + '">' + text(x + (W - 40) / 2, y + 32, (copy ? 'Copy of shard ' : 'Shard ') + (n + 1), { a: 'middle', s: copy ? '' : bold + ';fill:#17233F' }) + '</g>'; }, pc = function (n) { return box(xs[n], 300, W, 214) + text(xs[n] + 20, 340, 'Computer ' + (n + 1), B); };
    s += part(text(96, 134, 'All rows', B) + C.map(function (c, n) { return t.bar(96 + n * 274, 172, 274, c, 44); }).join(''), { on: 1, off: 3, cls: 'keep', wait: '@database' }) + part(N(3).map(function (n) { return '<path d="M' + (370 + n * 274) + ',146 V198" stroke="#FBFAF7" stroke-width="7"/>'; }).join(''), { on: 1, off: 3, cls: 'keep', wait: '@splits' });
    s += xs.map(function (x, n) { return part(pc(n), { on: 2, off: n === 1 ? '5@fails' : undefined, cls: 'keep', wait: L(2, '@computer', 0) - 500 + n * 90 }) + part(sh(x + 20, 366, n), { on: 2, off: n === 1 ? '5@fails' : undefined, cls: 'keep', wait: L(2, '@shard', 0) + n * 160 }) + part(sh(x + 20, 436, (n + 1) % 4, 1), { on: 4, off: n === 1 ? '5@fails' : undefined, cls: 'keep', wait: L(4, '@replica', 0) - 900 + n * 200 }); }).join('');
    s += part(k.halo(640, 170, 180, 50) + box(490, 142, 300, 56, '#E3E9F5', NAVY) + text(640, 178, 'One question', { a: 'middle', s: bold }), { on: 3, now: ['3@question'], cls: 'code', wait: '@question' }) + xs.map(function (x, n) { var e = x + W / 2, d = e - 640, a = Math.atan2(92, d - d * .2) * 180 / Math.PI; return part(arrow('M' + (640 + d * .2).toFixed(1) + ',200 L' + (e - Math.cos(a * Math.PI / 180) * 12).toFixed(1) + ',' + (292 - Math.sin(a * Math.PI / 180) * 12).toFixed(1), [e, 292], NAVY, { a: a }), { on: 3, off: n === 1 ? '5@fails' : undefined, cls: 'draw keep', wait: L(3, '@every', 0) + n * 80 }); }).join('');
    s += part(label(0, 556, 'The slowest: all wait for it', null, { left: xs[2] }), { on: 3, off: 5, now: ['3@slowest'], wait: '@slowest' });
    s += part('<g opacity=".38">' + pc(1) + '</g>' + k.cross(xs[1] + 128, 430) + text(xs[1] + 128, 480, 'Failed', { a: 'middle', s: bold + ';fill:' + BAD }), { on: 5, cls: 'keep', wait: '@fails' }) + part('<rect x="' + (xs[0] + 14) + '" y="430" width="' + (W - 28) + '" height="60" rx="11" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', { on: 5, off: 6, cls: 'keep', wait: '@replica' }) + part(label(0, 556, 'The copy answers', [xs[0] + 110, 490], { left: 96, from: [xs[0] + 110, 538] }), { on: 5, now: ['5@replica'], wait: '@replica' });
    s += part(label(0, 556, 'Two copies = twice the memory', null, { left: xs[2] }), { on: 6, now: ['6@memory'], wait: '@copy' });
    return { s: s };
  };

  // step 16: five questions
  S[16] = function () {
    var s = '', y = function (n) { return 196 + n * 82; }, R = [['1 How many vectors, and how long?', '10,000 texts, 768 numbers', '@many', '@many'], ['2 How often do rows change?', 'A few each week', '@often', '@often'], ['3 Which filters?', 'One school, by class', '@filters', '@filters'], ['4 How fast must the answer come?', 'One second is fine', '@fast', '@fast'], ['5 Which database runs already?', 'Postgres', '@database', '@database']];
    s += part(text(122, 134, 'Question', B) + '<path d="M96,152 H1190" stroke="#DDE2EB" stroke-width="2"/>', { on: 1, cls: 'keep', wait: '@questions' }) + part(text(690, 134, 'The help bot of the school', B), { on: 7, cls: 'keep', wait: '@ten' });
    s += R.map(function (r, n) { return part('<rect class="hl" x="90" y="' + (y(n) - 36) + '" width="1106" height="72" rx="13"/>' + box(96, y(n) - 30, 1094, 60, '#fff', '#DDE2EB') + text(122, y(n) + 8.2, r[0]), { on: n + 2, now: [(n + 2) + r[2]], cls: 'code', wait: r[3] }) + part(arrow('M600,' + y(n) + ' H656', [668, y(n)], NAVY) + text(690, y(n) + 8.2, r[1], B), { on: 7, cls: 'keep', wait: L(7, '@ten', 0) + n * 330 }); }).join('');
    s += part(label(0, 608, 'A table in the Postgres that you have', null, { left: 690 }), { on: 7, now: ['7@enough'], wait: '@table' });
    return { s: s };
  };

  // step 17: what to do
  S[17] = function () {
    var s = '', x = 232, w = 480, z = .036, row = function (yy, n, m, c, o) { return part(text(x + 26, yy + 8.2, n) + t.bar(x + 116, yy, m * z, c, 30) + text(x + 116 + m * z + 12, yy + 8.2, m.toLocaleString('en-US'), B), Object.assign({ cls: 'keep' }, o)); }, R = [['Count the dead rows', '@count'], ['Ask when the last copy ran', '@ask'], ['Keep free space for the copy', '@free']];
    s += t.fig(150, 330, 1.9, Object.assign({}, k.CAST.Grace, { pose: 'phone' }), 'Grace', { on: 1, now: ['1@grace', '2@she'], wait: 0 }) + part(k.win(x, 106, w, 250, 'Store of the help bot'), { on: 1, cls: 'keep', wait: '@looks' });
    s += row(206, 'Live', 7000, LIVE, { on: 1, wait: '@live' }) + row(266, 'Dead', 3000, DEAD, { on: 1, off: '3@smaller', wait: '@dead' }) + row(266, 'Dead', 0, DEAD, { on: 3, wait: '@smaller' });
    s += part(text(x + 26, 326, '30% dead, limit 20%', { s: bold + ';fill:' + BAD }), { on: 2, off: '3@smaller', cls: 'keep', wait: '@over' }) + part(text(x + 26, 326, 'Stored: 7,000 rows', { s: bold + ';fill:' + GREEN }), { on: 3, cls: 'keep', wait: '@smaller' });
    s += part(label(0, 400, 'The copy starts at night', null, { left: x }), { on: 2, now: ['2@night'], wait: '@copy' }) + part(label(0, 400, 'Smaller', null, { left: x + 318 }), { on: 3, now: ['3@smaller'], wait: '@smaller' });
    s += part(k.paper(750, 106, 440, 250, 'Your own store', '#6F9A6B'), { on: 4, cls: 'keep', wait: '@same' }) + R.map(function (r, n) { return part(k.tick(786, 204 + n * 52) + text(812, 212.2 + n * 52, r[0]), { on: n === 2 ? 5 : 4, cls: 'keep', wait: r[1] }); }).join('');
    s += part(k.draw('CashBook', 190, 524, 3.4), { on: 6, cls: 'keep', wait: '@delete' }) + part(label(0, 520, 'A delete leaves a mark', null, { left: 300 }), { on: 6, now: ['6@delete'], wait: '@delete' }) + part(arrow('M602,520 H652', [664, 520], NAVY), { on: 6, cls: 'draw keep', wait: '@space' }) + part(label(0, 520, 'The copy brings the space back', null, { left: 678 }), { on: 6, now: ['6@space'], wait: '@space' });
    return { s: s };
  };
})();
