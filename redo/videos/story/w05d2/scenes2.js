/* Steps 7 to 12: the cut by count, its five chunks, the cut at the headings, the header, the size, and clean pages. */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, d = k.d3, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd;
  var P1 = '#A9BDDA', P2 = '#9CC6C2', P3 = '#CDBBDD', COL = { check: P1, restart: P2, call: P3 };

  // step 9: the real output of the script
  S[9] = function () {
    var s = '', X = 96, W = 1088, Y = 104, ln = function (i) { return Y + 70 + i * 34; }, q = function (i, h, b, wt, now, bad) { return w.cmd(X + 12, ln(i), W - 24, h, { on: b, now: now || [], wait: wt }, bad); };
    s += w.term(X, Y, W, 378, 'Terminal', { on: 0, now: ['1@terminal'] }) + q(0, '$ uv run python w05/chunkers.py w05/runbooks/payment-queue.md', 0, 0);
    var a = L(1, '@prints');
    s += q(1, '[1] # Payment queue is stuck ## Check the queue Run `make queue-status`. If more …', 1, a, ['1@five']);
    s += q(2, '[2] is stuck. Then read the last error in the log of the worker.', 1, a + 200, ['1@five', '2@end']) + q(3, '    ## Restart the worker Stop the import job first, because it writes to the …', 1, a + 200, ['1@five', '2@start']);
    s += q(4, '[3] job first, because it writes to the same queue. If you do not stop it,', 1, a + 400, ['1@five', 3], 0) + q(5, '    customers pay two times. Then run `make restart-worker`. The queue is …', 1, a + 400, ['1@five', '3@bot']);
    s += q(6, '[4] run `make restart-worker`. The queue is empty again after about 10 minutes.', 1, a + 600, ['1@five']) + q(7, '    ## Who to call | Time | Team | Channel | |---|---|---| | Day | Payments | …', 1, a + 600, ['1@five', '4@table', '5@cut']);
    s += q(8, '[5] … | Day | Payments | #payments | | Night | On-call | #night |', 1, a + 800, ['1@five']);
    var cd = function (i, n, l, b, wt, wt2) { return d.duo(X + i * 370, 498, 348, n, l, { on: b, now: [b === 5 ? '5@missing' : b], wait: wt }, '#C07F6E', { c: 'badt' }, { on: b, wait: wt2 }); };
    s += cd(0, 'Chunk 2', 'Two topics in one chunk', 2, '@two', '@topic') + cd(1, 'Chunk 3', 'Which job?', 3, '@three', '@first') + part('', { on: 0 });
    s += d.duo(X + 740, 498, 348, 'Chunk 4', 'The night row is missing', { on: 4, now: ['4@table', '5@missing'], wait: '@four' }, '#C07F6E', { c: 'badt' }, { on: 5, wait: '@missing' }) + w.txt(X + 764, 571, 'The start of a table', { on: 4, off: '5@missing', wait: '@table' }, { c: 'k' });
    s += w.note(X, 638, 'Real chunks, shortened: 30 words each, 10 of overlap', { on: 1, wait: '@prints' }) + w.tag('Not one is safe alone', X + W - 150, 624, { on: 6, now: ['6@safe'], wait: '@not' });
    return { s: s };
  };

  // the chunk card with its header. H: the header; o1: options of the card, o2: of the header
  function chunk(x, y, W, lines, c, o1, H, o2) { return part(t.chunk(x, y, W, lines, c, { h: lines.length * 32 + 22 }), KP(o1)) + (H ? part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 56) + '" width="' + (W + 12) + '" height="52" rx="10"/><rect x="' + x + '" y="' + (y - 51) + '" width="' + W + '" height="42" rx="8" fill="#E3EAF6" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(x + 22, y - 22, H, B), KP(o2)) : ''); }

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
    s += w.ltag('Token = a small piece of a word', 720, 206, { on: 3, off: 5, now: ['3@token'], wait: '@tokens' }) + part(k.words(720, 276, ['re', 'start'], { gap: 4 }).map(function (q) { return q.s; }).join('') + k.small(870, 283, 'Example'), KP({ on: 3, off: 5, wait: '@piece' }));
    s += row(0, '800 tokens', '400 of them overlap', 85, 4, 'eight', 1.5, 8) + row(1, '200 tokens', 'no overlap', 88, 5, 'two', 7, 7);
    s += w.txt(RX, 184, 'Of 100 tokens that it brought', { on: 6, wait: '@text' }, B);
    s += w.ltag('7 useful', RX, y[1] + 84, { on: 7, now: ['7@seven'], wait: '@seven' }) + w.ltag('Not even 2 useful', RX, y[0] + 84, { on: 8, now: ['8@two'], wait: '@even' });
    s += w.ltag('Start with about 200 tokens', 100, 582, { on: 9, now: ['9@two'], wait: '@start' }) + part(k.tick(492, 582) + text(516, 590, 'Then test with your own questions'), KP({ on: 9, wait: '@test' })) + w.note(100, 636, 'Chroma, 2024, with a strong embedding model', { on: 4, wait: '@percent' });
    return { s: s };
  };

  // step 13: the folder, the table, the picture
  S[13] = function () {
    var s = '', X = 96, W = 1088, Y = 352, ln = function (i) { return 180 + i * 36; };
    s += [['A good cut', 96, '@good', d.LOC], ['An old page', 476, '@page', d.GIT], ['An old answer', 856, '@answer', d.WARM]].map(function (q, i) { return w.block(q[1], 190, 328, 90, q[0], q[3][0], q[3][1], { on: 1, off: 2, now: ['1' + q[2]], wait: q[2] }) + (i ? w.ar('M' + (q[1] - 44) + ',235 H' + (q[1] - 18), [q[1] - 6, 235], { on: 1, off: 2, wait: q[2] }) : ''); }).join('');
    s += w.term(X, 106, W, 212, 'Terminal', { on: 2, now: ['2@script'], wait: 0 }) + w.cmd(X + 12, ln(0), W - 24, '$ uv run python w05/corpus_stats.py w05/runbooks', { on: 2, now: [], wait: 0 });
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
