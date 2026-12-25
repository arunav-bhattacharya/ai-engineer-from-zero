/* Steps 7 to 12: the cut by count, its five chunks, the cut at the headings, the header, the size, and clean pages. */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, d = k.d3, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd;
  var P1 = '#A9BDDA', P2 = '#9CC6C2', P3 = '#CDBBDD', COL = { check: P1, restart: P2, call: P3 };

  // step 8: 98 words of the runbook in the colours of its three parts, and the five chunks
  S[8] = function () {
    var s = '', X = 96, D = 11.1, col = function (i) { return i < 5 ? '#C9D1DF' : i < 33 ? P1 : i < 72 ? P2 : P3; }, cells = function (a, b, y, h, c) { var q = '', i; for (i = a; i < b; i++) q += '<rect x="' + (X + i * D) + '" y="' + y + '" width="9" height="' + h + '" rx="2.4" fill="' + (c || col(i)) + '"/>'; return q; }, Y = [250, 296, 342, 388, 434], R = [[0, 30], [20, 50], [40, 70], [60, 90], [80, 98]], at = [L(2, '@thirty'), L(2, '@thirty#2'), L(2, '@again') + 300, L(2, '@again') + 600, L(2, '@again') + 900];
    s += w.txt(X, 132, 'The runbook, word by word', { on: 0 }, B) + part(cells(0, 98, 178, 34), KP({ on: 0 })) + part('<rect class="hl" x="' + (X - 7) + '" y="171" width="1102" height="48" rx="8"/>' + cells(0, 98, 178, 34), KP({ on: 0, now: ['1@words', '5@words'] }));
    [['Check the queue', 5], ['Restart the worker', 33], ['Who to call', 72]].forEach(function (q) { s += part(text(X + q[1] * D, 166, q[0], { c: 'k' }), KP({ on: 1, wait: 0 })); });
    R.forEach(function (r, i) { s += part(cells(r[0], r[1], Y[i], 30) + (i ? text(X + r[0] * D - 12, Y[i] + 23, 'Chunk ' + (i + 1), { a: 'end', c: 'k' }) : text(X + r[1] * D + 10, Y[i] + 23, 'Chunk 1', { c: 'k' })), KP({ on: 2, wait: at[i] })); });
    s += part([[0, 20], [1, 20], [1, 40], [2, 40], [2, 60], [3, 60], [3, 80], [4, 80]].map(function (o) { return cells(o[1], o[1] + 10, Y[o[0]], 30, '#84749B'); }).join(''), KP({ on: 3, wait: '@ten' })) + w.ltag('Overlap: 10 words, two times', X, 510, { on: 3, now: ['3@overlap'], wait: '@overlap' });
    s += d.ring(X + 37 * D - 4, Y[1] - 5, 12 * D + 6, 40, { on: 4, wait: '@complete' }) + d.ring(X + 40 * D - 4, Y[2] - 5, 9 * D + 6, 40, { on: 4, wait: '@cut' }, 1) + part(k.tick(470, 510) + text(494, 518, 'Complete in chunk 2') + k.xmark(778, 510) + text(800, 518, 'Cut in chunk 3'), KP({ on: 4, wait: '@complete' }));
    s += w.ltag('98 words, 5 chunks', X, 566, { on: 5, now: ['5@five'], wait: '@five' });
    s += d.duo(660, 548, 524, 'It works for any text', 'But it is blind: it does not see the topics', { on: 6, now: ['6@blind'], wait: '@works' }, '#C79C8C', { c: 'badt' }, { on: 6, wait: '@blind' });
    return { s: s };
  };

  // step 9: the real output of the script
  S[9] = function () {
    var s = '', X = 96, W = 1088, Y = 104, ln = function (i) { return Y + 70 + i * 34; }, q = function (i, h, b, wt, now, bad) { return w.cmd(X + 12, ln(i), W - 24, h, { on: b, now: now || [], wait: wt }, bad); };
    s += w.term(X, Y, W, 378, 'Terminal', { on: 0, now: ['1@terminal'] }) + q(0, '$ uv run python w05/chunkers.py w05/runbooks/payment-queue.md', 0, 0);
    var a = L(1, '@prints');
    s += q(1, '[1] # Payment queue is stuck ## Check the queue Run `make queue-status`. If more …', 1, a, ['1@five']);
    s += q(2, '[2] is stuck. Then read the last error in the log of the worker.', 1, a + 200, ['1@five', '2@end']) + q(3, '    ## Restart the worker Stop the import job first, because it writes to the …', 1, a + 200, ['1@five', '2@start']);
    s += q(4, '[3] job first, because it writes to the same queue. If you do not stop it,', 1, a + 400, ['1@five', 3], 0) + q(5, '    customers pay two times. Then run `make restart-worker`. The queue is …', 1, a + 400, ['1@five', '3@bot']);
    s += q(6, '[4] run `make restart-worker`. The queue is empty again after about 10 minutes.', 1, a + 600, ['1@five']) + q(7, '    ## Who to call | Time | Team | Channel | |---|---|---| | Day | Payments | #payments', 1, a + 600, ['1@five', '4@table', '5@cut']);
    s += q(8, '[5] … | Day | Payments | #payments | | Night | On-call | #night |', 1, a + 800, ['1@five']);
    var cd = function (i, n, l, b, wt, wt2) { return d.duo(X + i * 370, 506, 348, n, l, { on: b, now: [b === 5 ? '5@missing' : b], wait: wt }, '#C07F6E', { c: 'badt' }, { on: b, wait: wt2 }); };
    s += cd(0, 'Chunk 2', 'Two topics in one chunk', 2, '@two', '@topic') + cd(1, 'Chunk 3', 'Which job?', 3, '@three', '@which') + part('', { on: 0 });
    s += d.duo(X + 740, 506, 348, 'Chunk 4', 'The night row is missing', { on: 4, now: ['4@table', '5@missing'], wait: '@four' }, '#C07F6E', { c: 'badt' }, { on: 5, wait: '@missing' }) + w.txt(X + 764, 579, 'The start of a table', { on: 4, off: '5@missing', wait: '@table' }, { c: 'k' });
    s += w.note(X, 638, 'Real chunks, shortened: 30 words each, 10 of overlap', { on: 1, wait: '@prints' }) + w.tag('Not one is safe alone', X + W - 150, 624, { on: 6, now: ['6@safe'], wait: '@not' });
    return { s: s };
  };

  // the chunk card with its header. H: the header; o1: options of the card, o2: of the header
  function chunk(x, y, W, lines, c, o1, H, o2) { return part(t.chunk(x, y, W, lines, c, { h: lines.length * 32 + 22 }), KP(o1)) + (H ? part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 56) + '" width="' + (W + 12) + '" height="52" rx="10"/><rect x="' + x + '" y="' + (y - 51) + '" width="' + W + '" height="42" rx="8" fill="#E3EAF6" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(x + 22, y - 22, H, B), KP(o2)) : ''); }

  // step 10: the headings in the file, three chunks, and the tool of LangChain
  S[10] = function () {
    var s = '', X = 96, W = 572, Y = 108, R = 756, RW = 428, y = function (i) { return Y + 76 + i * 33; }, h = function (q) { return C.k(q); };
    s += w.ide(X, Y, W, 334, 'payment-queue.md', { on: 0 }, 'Markdown');
    [[h('# Payment queue is stuck'), ['1@heading']], [h('## Check the queue'), ['1@number', '2@check']], ['Run `make queue-status`. If more …'], [h('## Restart the worker'), ['1@number', '2@restart']], ['Stop the import job first, because …', ['5@warning']], ['… Then run `make restart-worker`. …', ['5@command']], [h('## Who to call'), ['1@number', '2@who']], ['| Night | On-call | #night |', ['5@table']]].forEach(function (l, i) { s += w.src(X + 12, y(i), W - 24, i + 1, l[0], { on: 0, now: l[1] || [] }); });
    [1, 3, 6].forEach(function (i, j) { s += part('<path d="M' + (X + 14) + ',' + (y(i) - 16.5) + ' h' + (W - 28) + '" stroke="#FFB4A2" stroke-width="2.6" stroke-dasharray="9 7" stroke-linecap="round"/>', { on: 3, cls: 'code dark', wait: L(3, '@cuts') + j * 200 }); });
    [['Check the queue', 'Is it stuck? Read the log.', P1, 108], ['Restart the worker', 'The warning and the command', P2, 220], ['Who to call', 'The full table', P3, 332]].forEach(function (q, i) {
      s += w.ar('M' + (X + W + 14) + ',' + (q[3] + 50) + ' H' + (R - 24), [R - 12, q[3] + 50], { on: 4, wait: L(4, '@three') + i * 250 }) + part(t.chunk(R, q[3], RW, [q[0], q[1]], q[2], { h: 98, head: 1 }), KP({ on: 4, now: ['4@one'].concat(i === 1 ? ['5@same'] : i === 2 ? ['5@complete'] : []), wait: L(4, '@three') + i * 250 })); });
    s += w.ide(X, 462, W + 90, 128, 'cut.py', { on: 6, now: ['6@tool'], wait: 0 }) + w.src(X + 12, 536, W + 66, 1, 'cut = MarkdownHeaderTextSplitter(HEADINGS)', { on: 6, now: ['6@splitter'], wait: '@tool' }) + w.src(X + 12, 570, W + 66, 2, 'chunks = cut.split_text(page)', { on: 6, now: [], wait: '@tool+300' });
    s += part(k.logo('langchain', 806, 528, 44) + text(842, 520, 'LangChain', B) + text(842, 552, 'A ready tool for this cut', { c: 'k' }), KP({ on: 6, wait: '@langchain' }));
    s += w.ltag('Too long? Cut again inside, by count', X, 624, { on: 7, now: ['7@inside'], wait: '@long' });
    return { s: s };
  };

  // step 11: two runbooks with the same part, and the header
  S[11] = function () {
    var s = '', X = [96, 652], W = 532, Y = 262, one = ['Stop the import job first. If you do not', 'stop it, customers pay two times. Then', 'run make restart-worker.'], two = ['You can restart the worker at any time,', 'because an email is never sent two times.', 'Run make restart-email.'];
    s += w.txt(X[0], 134, 'payment-queue.md', { on: 0 }, B) + w.txt(X[1], 134, 'email-queue.md', { on: 1, wait: '@another' }, B);
    s += chunk(X[0], Y, W, one, P2, { on: 0, now: ['2@payments'] }, 'Payment queue is stuck &gt; Restart the worker', { on: 5, now: ['5@header', '6@header'], wait: '@payment' }) + chunk(X[1], Y, W, two, P2, { on: 1, now: ['1@email'], wait: '@email' }, 'Email queue is stuck &gt; Restart the worker', { on: 5, now: [], wait: '@restart' });
    s += part(k.xmark(X[0] + 14, 412) + text(X[0] + 38, 420, 'A restart is not safe', w.BAD), KP({ on: 2, wait: '@not' })) + part(k.tick(X[1] + 14, 412) + text(X[1] + 38, 420, 'A restart is safe', w.G), KP({ on: 2, wait: '@safe' }));
    s += [0, 1].map(function (i) { return part(k.slot(X[i], Y - 30, W, ''), KP({ on: 4, off: 5, wait: '@line' })) + part(text(X[i] + 22, Y - 22, 'Name of the page', { c: 'k' }), KP({ on: 4, off: 5, wait: '@name' })) + part(text(X[i] + 250, Y - 22, '&gt; Heading', { c: 'k' }), KP({ on: 4, off: 5, wait: '@heading' })); }).join('');
    s += w.tag('Which queue?', 640, 178, { on: 3, off: 5, now: ['3@which'], wait: '@which' }) + w.tag('Header', X[0] + 58, 178, { on: 5, now: ['5@header'], wait: '@header' });
    s += part(t.lens(X[0] + 40, 530) + text(X[0] + 74, 538, 'Search', B), KP({ on: 3, now: [], wait: '@search' })) + k.brain(X[1] + 60, 536, .5, 'n10', { on: 3, now: ['3@model'], wait: '@model' }, 0) + part(text(X[1] + 122, 544, 'Model', B), KP({ on: 3, wait: '@model' }));
    s += w.txt(X[0] + 176, 538, 'reads one chunk alone', { on: 3, off: '6@list', wait: '@alone' }, { c: 'k' }) + w.txt(X[1] + 208, 544, 'reads one chunk alone', { on: 3, off: '6@text', wait: '@alone' }, { c: 'k' });
    s += w.txt(X[0] + 176, 538, 'compares the header too', { on: 6, wait: '@list' }, w.G) + w.txt(X[1] + 208, 544, 'reads the header too', { on: 6, wait: '@text' }, w.G);
    s += w.tag('Both know which worker', 640, 616, { on: 7, now: ['7@worker'], wait: '@both' });
    return { s: s, go: { 3: function (mv) { k.pulse('n10', mv, [L(3, '@model')]); } } };
  };

  // step 12: the test of Chroma
  S[12] = function () {
    var s = '', RX = 720, y = [240, 424];
    var row = function (i, a, b, pc, on, W, useful, un) {
      var q = '', c = '', j, Y = y[i], x, yy;
      q += part(t.hl(88, Y - 34, 250, 96) + text(100, Y + 4, a, B) + text(100, Y + 40, b, { c: 'k' }), KP({ on: on, now: [on + '@' + W], wait: '@' + W }));
      q += part('<rect x="360" y="' + (Y - 14) + '" width="220" height="34" rx="6" fill="#EEF0F4"/><rect class="bar" x="360" y="' + (Y - 14) + '" width="' + 2.2 * pc + '" height="34" rx="6"/>' + text(594, Y + 11, pc + '%', B), KP({ on: on, now: [on + '@percent'], wait: '@found' })) + part(text(360, Y + 50, 'of the needed text', { c: 'k' }), KP({ on: on, wait: '@found' }));
      for (j = 0; j < 100; j++) { x = RX + (j % 25) * 18.6; yy = Y - 32 + Math.floor(j / 25) * 22; c += '<rect x="' + x + '" y="' + yy + '" width="15" height="18" rx="3" fill="#E3E7EE"/>'; }
      q += part(c, KP({ on: 6, wait: '@text' })); c = '';
      for (j = 0; j < Math.ceil(useful); j++) c += '<rect x="' + (RX + j * 18.6) + '" y="' + (Y - 32) + '" width="' + 15 * Math.min(1, useful - j) + '" height="18" rx="3" fill="' + GREEN + '"/>';
      return q + part(c, KP({ on: un, wait: '@useful-300' }));
    };
    s += w.txt(100, 134, 'A test by Chroma', { on: 2, wait: '@chroma' }, B) + w.txt(360, 184, 'What the search found', { on: 4, wait: '@found' }, B);
    s += part(t.chunk(100, 186, 130, [], P1, { h: 62 }) + t.bars(126, 208, [80, 56], '#C9D1DF', 20) + t.chunk(260, 186, 160, [], P1, { h: 130 }) + t.bars(286, 210, [108, 92, 104, 96, 60], '#C9D1DF', 21) + t.chunk(450, 186, 146, [], P1, { h: 250 }) + t.bars(476, 210, [94, 84, 92, 80, 94, 88, 92, 76, 94, 86, 50], '#C9D1DF', 20), KP({ on: 0, off: 4 })) + w.ltag('Is short better?', 100, 490, { on: 1, off: 4, now: ['1@better'], wait: '@short#2' });
    s += w.ltag('Token = a small piece of a word', 720, 206, { on: 3, off: 5, now: ['3@token'], wait: '@token' }) + part(k.words(720, 276, ['re', 'start'], { gap: 4 }).map(function (q) { return q.s; }).join('') + k.small(870, 283, 'Example'), KP({ on: 3, off: 5, wait: '@piece' }));
    s += row(0, '800 tokens', '400 of them overlap', 85, 4, 'eight', 1.5, 8) + row(1, '200 tokens', 'no overlap', 88, 5, 'two', 7, 7);
    s += w.txt(RX, 184, 'Of 100 tokens that it brought', { on: 6, wait: '@text' }, B);
    s += w.ltag('7 useful', RX, y[1] + 84, { on: 7, now: ['7@seven'], wait: '@seven' }) + w.ltag('Not even 2 useful', RX, y[0] + 84, { on: 8, now: ['8@two'], wait: '@even' });
    s += w.ltag('Start with about 200 tokens', 100, 582, { on: 9, now: ['9@two'], wait: '@start' }) + part(k.tick(492, 582) + text(516, 590, 'Then test with your own questions'), KP({ on: 9, wait: '@test' })) + w.note(100, 636, 'Chroma, 2024, with a strong embedding model', { on: 4, wait: '@percent' });
    return { s: s };
  };

  // step 13: the folder, the table, the picture
  S[13] = function () {
    var s = '', X = 96, W = 1088, Y = 352, ln = function (i) { return 180 + i * 36; };
    s += w.term(X, 106, W, 212, 'Terminal', { on: 0, now: ['2@script'] }) + w.cmd(X + 12, ln(0), W - 24, '$ uv run python w05/corpus_stats.py w05/runbooks', { on: 0, now: [] });
    s += w.cmd(X + 12, ln(1), W - 24, '89%  payment-queue-copy.md  ~  payment-queue.md', { on: 2, now: ['3@copy'], wait: '@lists' }, 1) + w.cmd(X + 12, ln(2), W - 24, 'payment-queue-2024.md: table, name looks like an old version', { on: 2, now: ['4@old'], wait: '@lists+300' }, 1) + w.cmd(X + 12, ln(3), W - 24, 'payment-queue.md: table', { on: 2, now: ['5@table'], wait: '@lists+600' });
    s += w.note(X + W, 342, 'From the real output for a small test folder', { on: 2, wait: '@lists' }, 'end');
    s += part(k.xmark(X + 14, 376) + text(X + 38, 384, 'Copy: take it out'), KP({ on: 3, wait: '@one#2' })) + part(k.xmark(X + 300, 376) + text(X + 324, 384, 'Old version: take it out'), KP({ on: 4, wait: '@takes' }));
    // a row turns into one full line
    s += part('<rect class="sheet" x="' + X + '" y="412" width="340" height="98" rx="8"/><path class="rule" d="M' + X + ',460 h340 M' + (X + 96) + ',412 v98 M' + (X + 208) + ',412 v98"/>' + ['Time', 'Team', 'Channel'].map(function (q, i) { return text(X + [18, 112, 224][i], 445, q, B); }).join('') + ['Night', 'On-call', '#night'].map(function (q, i) { return text(X + [18, 112, 224][i], 494, q); }).join(''), KP({ on: 5, wait: '@table' })) + w.ar('M' + (X + 356) + ',462 H' + (X + 414), [X + 426, 462], { on: 6, now: ['6@writes'], wait: '@writes' }, GREEN);
    s += part(t.chunk(X + 442, 432, W - 442, ['Time: Night, Team: On-call, Channel: #night.'], P3, { h: 60 }), KP({ on: 6, now: ['6@line'], wait: '@full' }));
    s += part('<rect class="sheet" x="' + (X + 104) + '" y="536" width="130" height="92" rx="8"/><rect x="' + (X + 114) + '" y="546" width="110" height="72" rx="5" fill="#DCE8F4"/><path d="M' + (X + 114) + ',610 l32,-32 l20,18 l18,-14 l40,28 v3 a5,5 0 0 1 -5,5 h-100 a5,5 0 0 1 -5,-5 Z" fill="#93AB90"/><circle cx="' + (X + 200) + '" cy="564" r="8" fill="#fff"/><text x="' + (X + 126) + '" y="572" style="font-size:22px;font-weight:700">Abc</text>', KP({ on: 7, wait: '@picture' })) + w.ar('M' + (X + 356) + ',582 H' + (X + 414), [X + 426, 582], { on: 7, wait: '@become' }, GREEN) + part(t.chunk(X + 442, 552, W - 442, ['Real text that the script can cut'], P1, { h: 60 }), KP({ on: 7, now: ['7@real'], wait: '@real' }));
    return { s: s };
  };
  k.so.COL = [P1, P2, P3]; k.so.card = chunk;
})();
