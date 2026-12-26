/* Steps 8, 10 and 11: the page and its chunks as solid pieces, as in the opening. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.so, w = k.work, d = k.d3, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd;
  var P1 = '#A9BDDA', P2 = '#9CC6C2', P3 = '#CDBBDD';

  // step 8: 98 words of the runbook in the colors of its three parts, and the five chunks
  S[8] = function () {
    var s = '', X = 96, D = 11.1, col = function (i) { return i < 5 ? '#C9D1DF' : i < 33 ? P1 : i < 72 ? P2 : P3; }, cells = function (a, b, y, h, c) { var q = '', i; for (i = a; i < b; i++) q += '<rect x="' + (X + i * D) + '" y="' + y + '" width="9" height="' + h + '" rx="2.4" fill="' + (c || col(i)) + '"/>'; return q; }, Y = [266, 314, 362, 410, 458], R = [[0, 30], [20, 50], [40, 70], [60, 90], [80, 98]], at = [L(2, '@thirty'), L(2, '@thirty#2'), L(2, '@again') + 300, L(2, '@again') + 600, L(2, '@again') + 900];
    s += w.txt(X, 126, 'The runbook, word by word', { on: 0 }, B) + part(cells(0, 98, 178, 34), KP({ on: 0 })) + part('<rect class="hl" x="' + (X - 7) + '" y="171" width="1102" height="48" rx="8"/>' + cells(0, 98, 178, 34), KP({ on: 0, now: ['1@words', '5@words'] }));
    [['Check the queue', 5], ['Restart the worker', 33], ['Who to call', 72]].forEach(function (q) { s += part(text(X + q[1] * D, 160, q[0], { c: 'k' }), KP({ on: 1, wait: 0 })); });
    s += '@@SCENE@@';
    R.forEach(function (r, i) { s += part(i ? text(X + r[0] * D - 14, Y[i] + 8, 'Chunk ' + (i + 1), { a: 'end', c: 'k' }) : text(X + r[1] * D + 16, Y[i] + 8, 'Chunk 1', { c: 'k' }), KP({ on: 2, wait: at[i] })); });
    s += w.ltag('Overlap: 10 words, two times', X, 524, { on: 3, now: ['3@overlap'], wait: '@overlap' });
    s += part('', KP({ on: 4 })) + d.ring(X + 37 * D - 4, Y[1] - 24, 12 * D + 6, 46, { on: 4, wait: '@complete' }) + d.ring(X + 40 * D - 4, Y[2] - 24, 9 * D + 6, 46, { on: 4, wait: '@cut' }, 1) + part(k.tick(470, 524) + text(494, 532, 'Complete in chunk 2') + k.xmark(778, 524) + text(800, 532, 'Cut in chunk 3'), KP({ on: 4, wait: '@complete' }));
    s += w.ltag('98 words, 5 chunks', X, 580, { on: 5, now: ['5@five'], wait: '@five' });
    s += d.duo(660, 552, 524, 'It works for any text', 'But it is blind: it does not see the topics', { on: 6, now: ['6@blind'], wait: '@works' }, '#C79C8C', { c: 'badt' }, { on: 6, wait: '@blind' });
    // the five chunks come out of the page as solid pieces; a piece has the colors of its topics
    var pose = function (i, a, z) { return { x: X + (a + z) / 2 * D, y: Y[i], rx: -18, ry: 0 }; }, Q = [], html = '', cut3 = [[0, 5, 'slate'], [5, 33, 'sky'], [33, 72, 'mint'], [72, 98, 'violet']];
    R.forEach(function (r, i) { cut3.forEach(function (c, j) { var a = Math.max(r[0], c[0]), z = Math.min(r[1], c[1]); if (z <= a) return; Q.push([i, a, z, 'k8' + i + j]); html += v.solid('k8' + i + j, '', (z - a) * D - 3, 30, c[2], { d: 26, r: 7 }); }); });
    [[0, 20], [1, 20], [1, 40], [2, 40], [2, 60], [3, 60], [3, 80], [4, 80]].forEach(function (o) { var id = 'o8' + o[0] + o[1]; Q.push([o[0], o[1], o[1] + 10, id, 1]); html += v.solid(id, '', 10 * D - 3, 30, 'blue', { d: 27, r: 7 }); });
    var rest = function (n) { Q.forEach(function (q) { var p = pose(q[0], q[1], q[2]); if (q[4]) p.z = 2; v.move(q[3], false, [[0, n >= (q[4] ? 3 : 2) ? p : { x: 0, y: 0, o: 0 }]]); }); };
    s = s.replace('@@SCENE@@', v.scene(html, { on: 0 }, 'k8c', [2600, '50% 45%']));
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (mv) Q.forEach(function (q) { if (q[4]) return; var p = pose(q[0], q[1], q[2]), a = at[q[0]], top = Object.assign({}, p, { y: 195, z: 40, o: 0 }); v.move(q[3], true, [[0, top], [a, top, v.IO], [a + 90, Object.assign({}, top, { o: 1 }), v.IO], [a + 700, p]]); }); },
      3: function (mv) { rest(3); if (mv) Q.forEach(function (q) { if (!q[4]) return; var p = pose(q[0], q[1], q[2]), a = L(3, '@ten', 0) + q[0] * 90; p.z = 2; v.move(q[3], true, [[0, Object.assign({}, p, { o: 0 })], [a, Object.assign({}, p, { o: 0 })], [a + 260, p]]); }); },
      4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); }
    } };
  };

  // step 10: the cut at the headings
  S[10] = function () {
    var s = '', X = 96, W = 572, Y = 108, R = 756, RW = 428, G = [['Check the queue', 'Is it stuck? Read the log.', 'sky'], ['Restart the worker', 'The warning and the command', 'mint'], ['Who to call', 'The full table', 'violet']], y = function (i) { return Y + 76 + i * 33; }, h = function (q) { return C.k(q); };
    s += w.ide(X, Y, W, 334, 'payment-queue.md', { on: 0 }, 'Markdown');
    [[h('# Payment queue is stuck'), ['1@heading']], [h('## Check the queue'), ['1@number', '2@check']], ['Run `make queue-status`. If more …'], [h('## Restart the worker'), ['1@number', '2@restart']], ['Stop the import job first, because …', ['5@warning']], ['… Then run `make restart-worker`. …', ['5@command']], [h('## Who to call'), ['1@number', '2@who']], ['| Night | On-call | #night |', ['5@table']]].forEach(function (l, i) { s += w.src(X + 12, y(i), W - 24, i + 1, l[0], { on: 0, now: l[1] || [] }); });
    [1, 3, 6].forEach(function (i, j) { s += part('<path d="M' + (X + 14) + ',' + (y(i) - 16.5) + ' h' + (W - 28) + '" stroke="#FFB4A2" stroke-width="2.6" stroke-dasharray="9 7" stroke-linecap="round"/>', { on: 3, cls: 'code dark', wait: L(3, '@cuts') + j * 200 }); });
    [['Check the queue', 'Is it stuck? Read the log.', P1, 108], ['Restart the worker', 'The warning and the command', P2, 220], ['Who to call', 'The full table', P3, 332]].forEach(function (q, i) {
      s += w.ar('M' + (X + W + 14) + ',' + (q[3] + 50) + ' H' + (R - 24), [R - 12, q[3] + 50], { on: 4, wait: L(4, '@three') + i * 250 }); });
    s += v.scene(G.map(function (q, i) { return v.solid('h9' + i, q[0], RW - 20, 82, q[2], { d: 44, fs: 25, sub: q[1] }); }).join(''), { on: 0 }, 'h9c', [2600, '76% 38%']);
    s += w.ide(X, 462, W + 90, 128, 'cut.py', { on: 6, now: ['6@tool'], wait: 0 }) + w.src(X + 12, 536, W + 66, 1, 'cut = MarkdownHeaderTextSplitter(HEADINGS)', { on: 6, now: ['6@splitter'], wait: '@tool' }) + w.src(X + 12, 570, W + 66, 2, 'chunks = cut.split_text(page)', { on: 6, now: [], wait: '@tool+300' });
    s += part(k.logo('langchain', 806, 528, 44) + text(842, 520, 'LangChain', B) + text(842, 552, 'A ready tool for this cut', { c: 'k' }), KP({ on: 6, wait: '@langchain' }));
    s += w.ltag('Too long? Cut again inside, by count', X, 624, { on: 7, now: ['7@inside'], wait: '@long' });
    var pose = function (i) { return { x: R + RW / 2 + 4, y: [158, 270, 382][i], rx: -14, ry: 9 }; }, rest = function (n) { G.forEach(function (q, i) { v.move('h9' + i, false, [[0, n > 3 ? pose(i) : { x: 0, y: 0, o: 0 }]]); }); };
    var lift = function (i, a) { var p = pose(i), u = Object.assign({}, p, { z: 70, y: p.y - 6 }); v.move('h9' + i, true, [[0, p], [a, p, v.OUT], [a + 320, u, v.IO], [a + 1000, u, v.IO], [a + 1500, p]]); };
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); },
      4: function (mv) { rest(4); if (mv) G.forEach(function (q, i) { var p = pose(i), a = L(4, '@three', 0) + i * 250, o = Object.assign({}, p, { x: 420, z: 60, s: .8, ry: 0, o: 0 }); v.move('h9' + i, true, [[0, o], [a, o, v.IO], [a + 160, Object.assign({}, o, { x: 520, o: 1 }), v.IO], [a + 800, p]]); }); },
      5: function (mv) { rest(5); if (mv) { lift(1, L(5, '@warning', 0)); lift(2, L(5, '@table', 0)); } }, 6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };

  // step 11: two chunks that look the same, and the header on top
  S[11] = function () {
    var s = '', X = [96, 652], W = 532, Y = 262, one = ['Stop the import job first. If you do not', 'stop it, customers pay two times. Then', 'run make restart-worker.'], two = ['You can restart the worker at any time,', 'because an email is never sent two times.', 'Run make restart-email.'];
    s += w.txt(X[0], 134, 'payment-queue.md', { on: 0 }, B) + w.txt(X[1], 134, 'email-queue.md', { on: 1, wait: '@another' }, B);
    s += v.scene([['a', one, 'sky'], ['b', two, 'sky']].map(function (q) { return v.solid('n10' + q[0], q[1].join('<br>'), W - 24, 120, q[2], { d: 40, fs: 24, r: 16 }); }).join('') + [['c', 'Payment queue is stuck &gt; Restart the worker'], ['d', 'Email queue is stuck &gt; Restart the worker']].map(function (q) { return v.solid('n10' + q[0], q[1], W - 24, 48, 'blue', { d: 40, fs: 22, r: 14 }); }).join(''), { on: 0 }, 'n10z', [2600, '50% 48%']);
    s += part(k.xmark(X[0] + 14, 426) + text(X[0] + 38, 434, 'A restart is not safe', w.BAD), KP({ on: 2, wait: '@not' })) + part(k.tick(X[1] + 14, 426) + text(X[1] + 38, 434, 'A restart is safe', w.G), KP({ on: 2, wait: '@safe' }));
    s += [0, 1].map(function (i) { return part(k.slot(X[i] + 12, Y - 54, W - 24, ''), KP({ on: 4, off: 5, wait: '@line' })) + part(text(X[i] + 34, Y - 45, 'Name of the page', { c: 'k' }), KP({ on: 4, off: 5, wait: '@name' })) + part(text(X[i] + 262, Y - 45, '&gt; Heading', { c: 'k' }), KP({ on: 4, off: 5, wait: '@heading' })); }).join('');
    s += w.tag('Which queue?', 530, 126, { on: 3, off: 5, now: ['3@which'], wait: '@which' }) + w.tag('Header', X[0] + 268, 126, { on: 5, now: ['5@header'], wait: '@header' });
    s += part(t.lens(X[0] + 40, 530) + text(X[0] + 74, 538, 'Search', B), KP({ on: 3, now: [], wait: '@search' })) + k.brain(X[1] + 60, 536, .5, 'n10', { on: 3, now: ['3@model'], wait: '@model' }, 0) + part(text(X[1] + 122, 544, 'Model', B), KP({ on: 3, wait: '@model' }));
    s += w.txt(X[0] + 176, 538, 'reads one chunk alone', { on: 3, off: '6@list', wait: '@alone' }, { c: 'k' }) + w.txt(X[1] + 208, 544, 'reads one chunk alone', { on: 3, off: '6@text', wait: '@alone' }, { c: 'k' });
    s += w.txt(X[0] + 176, 538, 'compares the header too', { on: 6, wait: '@list' }, w.G) + w.txt(X[1] + 208, 544, 'reads the header too', { on: 6, wait: '@text' }, w.G);
    s += w.tag('Both know which worker', 640, 616, { on: 7, now: ['7@worker'], wait: '@both' });
    var PB = [{ x: X[0] + W / 2, y: 324, rx: -14, ry: -5 }, { x: X[1] + W / 2, y: 324, rx: -14, ry: 5 }], PH = PB.map(function (p) { return Object.assign({}, p, { y: 232 }); }), GONE = { x: 0, y: 0, o: 0 };
    var rest = function (n) { v.move('n10a', false, [[0, PB[0]]]); v.move('n10b', false, [[0, n > 0 ? PB[1] : GONE]]); v.move('n10c', false, [[0, n > 4 ? PH[0] : GONE]]); v.move('n10d', false, [[0, n > 4 ? PH[1] : GONE]]); };
    var hop = function (id, p, a) { v.move(id, true, [[0, p], [a, p, v.OUT], [a + 280, Object.assign({}, p, { y: p.y - 12, z: 50 }), v.IO], [a + 900, p]]); };
    return { s: s, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('n10b', true, v.slide(PB[1], L(1, '@email', 0), 700)); }, 2: function () { rest(2); },
      3: function (mv) { rest(3); k.pulse('n10', mv, [L(3, '@model')]); }, 4: function () { rest(4); },
      5: function (mv) { rest(5); if (mv) { v.move('n10c', true, v.drop(PH[0], L(5, '@payment', 0), 640, 110)); v.move('n10d', true, v.drop(PH[1], L(5, '@restart', 0), 640, 110)); } },
      6: function (mv) { rest(6); if (mv) hop('n10c', PH[0], L(6, '@header', 0)); }, 7: function () { rest(7); }
    } };
  };
})();
