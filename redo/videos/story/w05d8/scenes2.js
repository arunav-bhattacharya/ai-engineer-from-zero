/* Steps 17, 25 and 26: the two changes in Postgres, when to shrink an index, dos and don'ts. */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = k.L, C = k.tokd, bold = 'font-weight:650';
  var file = function (x, y, W, name, lines, o, note) { return w.ide(x, y, W, 72 + lines.length * 34, name, o, note) + lines.map(function (l, i) { return w.src(x + 12, y + 74 + i * 34, W - 24, i + 1, l[0], Object.assign({ on: o.on, wait: o.wait }, l[1]), l[2]); }).join(''); };

  S[17] = function () {
    var s = '', K = C.k, F = C.f, N = C.n, W = 690; k.dir = 'bot'; k.LINES['$ psql help < index.sql'] = k.LINES['$ psql help &lt; index.sql']; // the plain sign, so that the cursor counts one letter for it
    s += file(96, 106, W, 'index.sql', [[K('create index') + ' tickets_bits ' + K('on') + ' tickets', { now: ['2@index'] }], [K('using') + ' hnsw ((' + F('binary_quantize') + '(embedding)::' + F('bit') + '(' + N('768') + '))', { now: ['2@binary'] }], ['            bit_hamming_ops);', { now: [] }]], { on: 2, wait: '@creates' }, 'change 1');
    s += file(96, 288, W, 'search.sql', [[K('select') + ' id ' + K('from') + ' (', { now: ['5@outer'] }], ['  ' + K('select') + ' id, embedding ' + K('from') + ' tickets', { now: ['4@inner'] }], ['  ' + K('order by') + ' ' + F('binary_quantize') + '(embedding)::' + F('bit') + '(' + N('768') + ')', { now: ['4@bits'] }], ['       &lt;~&gt; ' + F('binary_quantize') + '(:question)', { now: ['4@bits'] }], ['  ' + K('limit') + ' ' + N('30') + ') best', { now: ['4@thirty'] }], [K('order by') + ' embedding &lt;=&gt; :question', { now: ['5@full'] }], [K('limit') + ' ' + N('10') + ';', { now: ['5@ten'] }]], { on: 4, wait: '@search' }, 'change 2');
    s += w.who('Sam', 1000, 300, 1.9, { on: 0, off: 2, now: ['1@sam'] }) + t.tag('Change 1: a new index', 300, 200, { on: 1, off: '2@creates', now: ['1@two'], wait: '@two' }) + t.tag('Change 2: a new search', 306, 400, { on: 1, off: '4@search', now: ['1@two'], wait: '@changes' });
    s += w.term(798, 106, 386, 146, 'Terminal', { on: 2, wait: '@creates' }) + w.typ('ty17', 808, 178, 366, '$ psql help < index.sql', { on: 2, wait: '@creates' }, L(2, '@creates', 200), 45) + w.cmd(808, 214, 366, 'CREATE INDEX', { on: 2, wait: L(2, '@function', 0) });
    s += t.sheet(798, 266, 386, 104, { on: 3, wait: 0 }) + [['tickets_idx', '78 MB', L(3, '@not', 0), '@seventy', {}], ['tickets_bits', '8 MB', '@eight', '@eight', t.GOODT]].map(function (r, i) { return t.row(798, 306 + i * 46, 386, r[0], r[1], { on: 3, now: ['3' + r[3]], wait: r[2] }, r[4]); }).join('') + w.note(1184, 396, '20,000 pieces, a real run', { on: 3, wait: '@eight' }, 'end');
    s += t.duo(798, 412, 386, 'Inner part', '30 best by their bits', { on: 4, now: ['4@inner'], wait: '@inner' }, NAVY) + t.duo(798, 516, 386, 'Outer part', '10 best, full vectors', { on: 5, now: ['5@outer'], wait: '@outer' }, GREEN);
    s += t.tag('10 million: 4 GB, and it fits', 440, 621, { on: 6, now: ['6@four', '6@fits'], wait: '@four' });
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 25: three questions
  S[25] = function () {
    var s = '', Q = [['Does it fit into memory?', 'With room for more', 'Change nothing', 'Full numbers: best recall', 2, '@fit', 3, '@change'], ['Is half of the memory enough?', '39 MB, not 78 MB', 'halfvec: 2 bytes a number', 'Recall in our test: 99.9 %', 4, '@half', 5, '@two'], ['Do you need much less?', '8 MB, not 78 MB', 'Bits and a rescore', 'And measure the recall', 6, '@much', 7, '@bits']];
    Q.forEach(function (q, i) { var y = 122 + i * 152; s += part('<circle cx="116" cy="' + (y + 47) + '" r="18" fill="' + NAVY + '"/><text x="116" y="' + (y + 55) + '" text-anchor="middle" style="font-weight:650;fill:#fff">' + (i + 1) + '</text>', KP({ on: 0, now: [] })) + t.duo(156, y, 440, q[0], q[1], { on: 1, now: [q[4] + q[5]], wait: L(1, '@three') + i * 220 }) + t.ar('M610,' + (y + 47) + ' H716', [728, y + 47], { on: q[6], wait: q[7] }, GREEN) + part(text(666, y + 32, 'Yes', { a: 'middle', s: bold }), KP({ on: q[6], wait: q[7] })) + t.duo(744, y, 440, q[2], q[3], { on: q[6], now: [q[6] + q[7]], wait: q[7] }, GREEN);
      if (i < 2) s += t.ar('M220,' + (y + 104) + ' V' + (y + 132), [220, y + 144], { on: Q[i + 1][4], wait: 0 }, '#8793AC', { a: 90 }) + part(text(244, y + 130, 'Next question', { c: 'k' }), KP({ on: Q[i + 1][4], wait: 0 })); });
    s += t.ltag('Sam: 19.5 GB, but he has 16 GB', 744, 321, { on: 4, off: 5, now: ['4@not'], wait: '@sam' });
    s += w.note(1184, 580, 'Sizes for 20,000 pieces, a real run', { on: 5, wait: '@test' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 26: dos and don'ts
  S[26] = function () {
    var s = '', D = [['Measure before and after', 'With questions of your users', 2, '@measure'], ['Keep the full vectors', 'The rescore needs them', 3, '@full'], ['Take more candidates', 'When the index grows', 4, '@more'], ['Count the links too', 'They do not get smaller', 5, '@links']], N = [['Use bits alone', 'More than half can be lost', 6, '@bits'], ['Wait for an error', 'A lost result gives none', 7, '@error'], ['Trust the numbers of others', 'Your vectors are different', 8, '@trust']];
    [[96, 'Do', '#EAF1E8', GREEN, D, 1], [652, 'Do not', '#F6E9E4', RED, N, 6]].forEach(function (c, j) {
      s += part('<rect class="sheet" x="' + c[0] + '" y="110" width="532" height="506" rx="16"/><path d="M' + c[0] + ',166 V126 a16,16 0 0 1 16,-16 H' + (c[0] + 516) + ' a16,16 0 0 1 16,16 V166 Z" fill="' + c[2] + '"/>' + text(c[0] + 28, 147, c[1], B), KP({ on: j ? 6 : 0, wait: j ? 0 : 0 }));
      c[4].forEach(function (r, i) { var y = 222 + i * 106; s += part('<rect class="hl" x="' + (c[0] + 10) + '" y="' + (y - 42) + '" width="512" height="92" rx="12"' + (j ? ' style="fill:#FBE5DE"' : '') + '/>' + (j ? k.xmark(c[0] + 38, y - 7) : k.tick(c[0] + 38, y - 7)) + text(c[0] + 66, y, r[0], B) + text(c[0] + 66, y + 34, r[1], { c: 'k' }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    });
    return { s: s, dy: 2 };
  };
})();
