/* Steps 11, 13, 15 and 16: the two changes in Postgres, the codebook, when to shrink an index, dos and don'ts. */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = k.L, C = k.tokd, bold = 'font-weight:650';
  var file = function (x, y, W, name, lines, o, note) { return w.ide(x, y, W, 72 + lines.length * 34, name, o, note) + lines.map(function (l, i) { return w.src(x + 12, y + 74 + i * 34, W - 24, i + 1, l[0], Object.assign({ on: o.on, wait: o.wait }, l[1]), l[2]); }).join(''); };

  S[11] = function () {
    var s = '', K = C.k, F = C.f, N = C.n, W = 742;
    s += file(96, 106, W, 'index.sql', [[K('create index') + ' tickets_bits ' + K('on') + ' tickets', { now: ['2@index'] }], [K('using') + ' hnsw ((' + F('binary_quantize') + '(embedding)::' + F('bit') + '(' + N('768') + '))', { now: ['2@binary'] }], ['            bit_hamming_ops);', { now: [] }]], { on: 2, wait: '@creates' }, 'change 1');
    s += file(96, 296, W, 'search.sql', [[K('select') + ' id ' + K('from') + ' (', { now: ['5@outer'] }], ['  ' + K('select') + ' id, embedding ' + K('from') + ' tickets', { now: ['4@inner'] }], ['  ' + K('order by') + ' ' + F('binary_quantize') + '(embedding)::' + F('bit') + '(' + N('768') + ')', { now: ['4@bits'] }], ['       &lt;~&gt; ' + F('binary_quantize') + '(:question)', { now: ['4@bits'] }], ['  ' + K('limit') + ' ' + N('30') + ') best', { now: ['4@thirty'] }], [K('order by') + ' embedding &lt;=&gt; :question', { now: ['5@full'] }], [K('limit') + ' ' + N('10') + ';', { now: ['5@ten'] }]], { on: 4, wait: '@search' }, 'change 2');
    s += w.who('Sam', 1010, 300, 1.9, { on: 0, off: 3, now: ['1@sam'] }) + t.tag('Change 1: a new index', 300, 200, { on: 1, off: '2@creates', now: ['1@two'], wait: '@two' }) + t.tag('Change 2: a new search', 306, 400, { on: 1, off: '4@search', now: ['1@two'], wait: '@changes' });
    s += w.term(862, 106, 322, 172, 'psql: index sizes', { on: 3, now: [], wait: 0 }) + [['tickets_idx    78 MB', 3, L(3, '@not', 0)], ['tickets_bits    8 MB', 3, '@eight']].map(function (l, i) { return w.cmd(872, 178 + i * 40, 302, l[0], { on: l[1], now: ['3' + ['@seventy', '@eight'][i]], wait: l[2] }); }).join('') + w.note(862, 304, '20,000 pieces, a real run', { on: 3, wait: '@eight' });
    s += t.duo(862, 330, 322, 'Inner part', '30 best by their bits', { on: 4, now: ['4@inner'], wait: '@inner' }, NAVY) + t.duo(862, 440, 322, 'Outer part', '10 best, full vectors', { on: 5, now: ['5@outer'], wait: '@outer' }, GREEN);
    s += t.tag('10 million: 4 GB, and it fits', 1023, 582, { on: 6, now: ['6@four', '6@fits'], wait: '@four' });
    return { s: s, dy: 2 };
  };

  // step 15: three questions
  S[15] = function () {
    var s = '', Q = [['Does it fit into memory?', 'With room for more', 'Change nothing', 'Full numbers: best recall', 2, '@fit', 3, '@change'], ['Is half of the memory enough?', '39 MB, not 78 MB', 'halfvec: 2 bytes a number', 'Recall in our test: 99.9 %', 4, '@half', 5, '@two'], ['Do you need much less?', '8 MB, not 78 MB', 'Bits and a rescore', 'And measure the recall', 6, '@much', 7, '@bits']];
    Q.forEach(function (q, i) { var y = 122 + i * 152; s += part('<circle cx="116" cy="' + (y + 47) + '" r="18" fill="' + NAVY + '"/><text x="116" y="' + (y + 55) + '" text-anchor="middle" style="font-weight:650;fill:#fff">' + (i + 1) + '</text>', KP({ on: 0, now: [] })) + t.duo(156, y, 440, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }) + t.ar('M610,' + (y + 47) + ' H716', [728, y + 47], { on: q[6], wait: q[7] }, GREEN) + part(text(666, y + 32, 'Yes', { a: 'middle', s: bold }), KP({ on: q[6], wait: q[7] })) + t.duo(744, y, 440, q[2], q[3], { on: q[6], now: [q[6] + q[7]], wait: q[7] }, GREEN);
      if (i < 2) s += t.ar('M220,' + (y + 104) + ' V' + (y + 132), [220, y + 144], { on: Q[i + 1][4], wait: 0 }, '#8793AC', { a: 90 }) + part(text(244, y + 130, 'Next question', { c: 'k' }), KP({ on: Q[i + 1][4], wait: 0 })); });
    s += w.note(1184, 580, 'Sizes for 20,000 pieces, a real run', { on: 5, wait: '@test' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    var s = '', D = [['Measure before and after', 'With questions of your users', 2, '@measure'], ['Keep the full vectors', 'The rescore needs them', 3, '@full'], ['Take more candidates', 'When the index grows', 4, '@more'], ['Count the links too', 'They do not get smaller', 5, '@links']], N = [['Use bits alone', 'More than half can be lost', 6, '@bits'], ['Wait for an error', 'A lost result gives none', 7, '@error'], ['Trust the numbers of others', 'Your vectors are different', 8, '@trust']];
    [[96, 'Do', '#EAF1E8', GREEN, D, 1], [652, 'Do not', '#F6E9E4', RED, N, 6]].forEach(function (c, j) {
      s += part('<rect class="sheet" x="' + c[0] + '" y="110" width="532" height="506" rx="16"/><path d="M' + c[0] + ',166 V126 a16,16 0 0 1 16,-16 H' + (c[0] + 516) + ' a16,16 0 0 1 16,16 V166 Z" fill="' + c[2] + '"/>' + text(c[0] + 28, 147, c[1], B), KP({ on: j ? 6 : 0, wait: j ? 0 : 0 }));
      c[4].forEach(function (r, i) { var y = 222 + i * 106; s += part('<rect class="hl" x="' + (c[0] + 10) + '" y="' + (y - 42) + '" width="512" height="92" rx="12"' + (j ? ' style="fill:#FBE5DE"' : '') + '/>' + (j ? k.xmark(c[0] + 38, y - 7) : k.tick(c[0] + 38, y - 7)) + text(c[0] + 66, y, r[0], B) + text(c[0] + 66, y + 34, r[1], { c: 'k' }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    });
    return { s: s, dy: 2 };
  };
})();
