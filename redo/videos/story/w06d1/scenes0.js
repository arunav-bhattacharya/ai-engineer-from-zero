/* Step 1, the opening in three parts: a customer in her kitchen at night, the phone with the question about the code R03, and behind the scene the search. A help page explains the code. But the search by meaning gives it place six, and the bot reads only four texts, so the page stays outside.
   At the title a second search, for words, finds the code, and one list from both brings the page into the first four. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, MEAN = ['R08', 'R23', 'R11', 'R06', 'R05', 'R03'], WORDS = ['R06', 'R03'], ONE = ['R06', 'R08', 'R03', 'R23', 'R05', 'R11'], TW = 60, TP = 66, Y = [166, 334, 502];
  var panel = function (B, T) {
    var x = B.x + 30, w = 402, X = function (i) { return x + i * TP + (i > 3 ? 12 : 0); }, tile = function (id, i, y, s, f) { return T.bar(id, X(i), y, TW, 56, s, { fill: f || '#F3F6FB', z: 23, b: 1, mid: 1 }); };
    var row = function (id, v, name, list, right, f) { return T.g(id, T.row(x, v, 34, name, 23, { b: 1 }) + list.map(function (q, i) { return tile(id + i, i, v + 42, q, q === 'R03' ? right : f); }).join('')); };
    return T.top('h0', '', 'One help page explains it') + T.top('h1', '4', 'texts for the bot') + T.top('h2', '', 'The right page is outside', T.CLAY) + T.top('h3', '', 'One list from both')
      + T.g('qs', T.svg(T.box(x, Y[0], w, 136, 13, '#F3F6FB', 1.3)) + T.t(x + 18, Y[0] + 14, 'The question', 22, { c: T.MUT }) + T.t(x + 18, Y[0] + 48, 'What does the code<br>R03 mean?', 27, { b: 1, lh: 1.3 })) + T.g('ln', T.svg('<path d="M' + (x + w / 2) + ' ' + (Y[0] + 136) + 'V' + (Y[2] - 6) + '" stroke="' + T.BLUE + '" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/>'))
      + T.g('sm', T.row(x + w - 200, Y[0], 34, 'They look alike', 20.5, { c: T.CLAY, w: 200, al: 'right' }))
      // the help page that explains the code
      + T.g('pg', T.svg(T.box(x, Y[2], w, 136, 13, '#CFE8DF', 1.3)) + T.t(x + 18, Y[2] + 14, 'Help page R03', 26, { b: 1 }) + T.t(x + 18, Y[2] + 52, 'The bank found no account<br>with this number.', 22, { lh: 1.35 })) + T.g('pr', T.svg(T.box(x, Y[2], w, 136, 13, '#F6D5CB', 1.3) + T.cross(x + 32, Y[2] + 96, 13)) + T.t(x + 18, Y[2] + 14, 'Help page R03', 26, { b: 1 }) + T.row(x + 56, Y[2] + 78, 36, 'Nobody reads it', 23, { b: 1, c: T.CLAY }))
      // the search by meaning; its place numbers
      + row('m', Y[0], 'Search by meaning', MEAN, '#F3F6FB') + T.g('mr', T.bar('mq', X(5), Y[0] + 42, TW, 56, '', { fill: '#F6D5CB' }) + T.deco(T.row(X(5), Y[0] + 42, 56, 'R03', 23, { b: 1, w: TW, al: 'center' }))) + T.g('no', [1, 2, 3, 4, 5, 6].map(function (n, i) { return T.row(X(i), Y[0] + 102, 28, n, 21, { w: TW, al: 'center', c: T.MUT }); }).join(''))
      // the four texts that the bot reads
      + T.g('bx', T.svg(T.box(x - 8, Y[1] - 6, 4 * TP + 10, 124, 13, '#DCE5F2', 1.4)) + T.row(x + 4, Y[1], 34, 'The bot reads', 23, { b: 1 })) + [0, 1, 2, 3].map(function (i) { return tile('c' + i, i, Y[1] + 42, MEAN[i], '#C6D9F6'); }).join('')
      + T.g('out', T.t(X(4) + 6, Y[1] + 34, 'Place 6:<br>outside', 23, { b: 1, c: T.CLAY, lh: 1.3 }))
      + row('w', Y[1], 'Search for words', WORDS, '#CFE8DF') + T.g('wn', T.row(X(2) + 12, Y[1] + 42, 56, 'It finds the exact code', 21, { c: T.MUT }))
      + T.g('o', T.svg(T.box(x - 8, Y[2] - 6, 4 * TP + 10, 146, 13, '#DCE5F2', 1.4)) + T.row(x + 4, Y[2] + 102, 32, 'The bot reads these four', 21) + T.row(x + 4, Y[2], 34, 'One list', 23, { b: 1 })) + ONE.map(function (q, i) { return tile('o' + i, i, Y[2] + 42, q, q === 'R03' ? '#CFE8DF' : '#F3F6FB'); }).join('');
  };
  sc = k.scr({ id: 'h1', pair: 'cu12-night', clean: 1, tag: 'Customer', app: 'Support bot', sad: [2, '@know'], three: [3, '@but'], off: [7, '@hybrid'], panel: panel,
    chat: [{ me: ['My payment came', 'back with the', 'code R03. Why?'], on: [1, '@payment'] }, { from: 'Support bot', it: ['I do not know', 'this code.'], think: [1, '@why'], on: [2, '@know'] }, { bad: 'No help', on: [2, '@code'] }] });
  sc.play('pg', { in: 1 }, [[3, '@pages', {}, 340], [5, '@outside', { o: 0 }, 160, 100]]); sc.play('pr', { o: 0 }, [[5, '@outside', { o: 1 }, 260, 0], [7, '@makes', { o: 0 }, 180, 300]]);
  sc.play('qs', {}, [[4, '@pages', { o: 0 }, 160, 500]]); sc.play('ln', { in: 1 }, [[3, '@explains', {}, 300], [4, '@pages', { o: 0 }, 160, 500]]); sc.play('sm', { in: 1 }, [[6, '@meaning', {}, 300], [7, '@hybrid', { o: 0 }, 180]]);
  sc.play('m', { in: 1 }, [[4, '@pages', {}, 340, 300]]); sc.play('no', { in: 1 }, [[4, '@search', {}, 300]]); sc.play('mr', { o: 0 }, [[5, '@six', { o: 1 }, 280], [7, '@words', { o: 0 }, 200]]);
  sc.play('bx', { in: 1 }, [[4, '@search', {}, 320, -200], [7, '@hybrid', { o: 0 }, 180]]); [0, 1, 2, 3].forEach(function (i) { sc.play('c' + i, { y: Y[0] - Y[1], o: 0 }, [[4, '@four', { o: 1 }, 60, 200 - i * 170], [4, '@four', { y: 0 }, 460, 140 - i * 170], [7, '@hybrid', { o: 0 }, 180]]); });
  sc.play('out', { in: 1 }, [[5, '@six', {}, 300], [7, '@hybrid', { o: 0 }, 180]]);
  sc.play('w', { in: 1 }, [[7, '@words', {}, 320]]); sc.play('wn', { in: 1 }, [[7, '@words', {}, 300, -500]]); sc.play('o', { in: 1 }, [[7, '@makes', {}, 320, 0]]);
  ONE.forEach(function (q, i) { var w = WORDS.indexOf(q), m = MEAN.indexOf(q), F = w >= 0 ? { x: (w - i) * TP - (i > 3 ? 12 : 0), y: Y[1] - Y[2] } : { x: (m - i) * TP + (m > 3 ? 12 : 0) - (i > 3 ? 12 : 0), y: Y[0] - Y[2] }; sc.play('o' + i, Object.assign({ o: 0 }, F), [[7, '@makes', { o: 1 }, 60, -200 - i * 130], [7, '@makes', { x: 0, y: 0 }, 560, -260 - i * 130]]); });
  sc.play('h0', {}, [[4, '@four', { o: 0 }, 160, 200]]); sc.play('h1', { o: 0 }, [[4, '@four', { o: 1 }, 250], [5, '@outside', { o: 0 }, 160, 200]]); sc.play('h2', { o: 0 }, [[5, '@outside', { o: 1 }, 250], [7, '@hybrid', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[7, '@makes', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Hybrid', 'search'], ['Search for words and for meaning,', 'then make one list'], { on: 7, wait: '@hybrid+300' }, '@searches', 104) + t.promise(92, 462, [['Where each search is blind', '@blind'], ['How to merge two lists', '@merge'], ['How to do it in Postgres', '@database']], 8) };
  };
})();
