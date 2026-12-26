/* Step 1, the opening in three parts: Jack at his laptop, the terminal with Claude Code, and behind the scene four commit messages, each in another form. One good message comes on top, and all others take its form. Then its ticket is copied too, and these tickets do not exist. At the end, code takes them away. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the message before, the kind, the text after, the ticket that nobody gave
  var ROWS = [['Fix crash in search', 'fix', 'Empty search'], ['feat: Add CSV export', 'feat', 'Save as CSV'], ['correct the install page', 'feat', 'Install page', 'PAY-102'], ['Reminder time!!', 'feat', 'Send at nine', 'PAY-62']], TICK = [2, 3], H = 64, PITCH = 76, FIRST = 150;
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, C = [[0, 58], [64, 174], [244, w - 244]], cell = function (id, c, v, s, o) { return T.bar(id, x + C[c][0], v, C[c][1], H, s, Object.assign({ mid: 1, z: 21, b: 1, r: 10 }, o)); };
    return T.top('h1', '', '4 messages, 4 forms') + T.top('h2', '', 'One form for all') + T.top('h3', '', '2 invented tickets', T.CLAY) + T.top('h4', '', 'Code checks the tickets')
      + T.g('no', T.svg('<rect x="' + x + '" y="' + (y + 32) + '" width="' + w + '" height="' + H + '" rx="11" fill="none" stroke="' + T.MUT + '" stroke-width="1.6" stroke-dasharray="8 7"/>') + T.t(x + 2, y, 'What the model gets', 21, { c: T.MUT }) + T.row(x + 18, y + 32, H, 'Only rules, no example', 22, { c: T.MUT }))
      + T.g('e', T.t(x + 2, y, 'The good message', 21, { c: T.MUT }) + ['feat', 'Delete a card', 'PAY-57'].map(function (q, c) { return cell('e' + c, c, y + 32, q, { fill: T.BLUE, c: '#fff' }); }).join(''))
      + T.t(x + 2, y + FIRST - 32, 'The messages of the model', 21, { c: T.MUT })
      + ROWS.map(function (r, i) { var v = y + FIRST + i * PITCH; return T.g('m' + i, T.bar('mb' + i, x, v, w, H, '', { fill: '#F3F6FB' }) + T.bar('mc' + i, x, v, w, H, '', { fill: '#F6D5CB' }) + T.row(x + 18, v, H, r[0], 23)) + cell('k' + i, 0, v, r[1], { fill: '#C6D9F6' }) + cell('x' + i, 1, v, r[2], { fill: '#C6D9F6' }) + (r[3] ? cell('t' + i, 2, v, r[3], { fill: '#F6D5CB', c: T.CLAY }) : ''); }).join('');
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.cc(b, 'bill-app') + T.you('u1', x, y + 70, w, ['&gt; commit the four changes']) + T.did('d1', x, y + 122, 'Wrote 4 commit messages') + T.did('d2', x, y + 158, 'Ran release_notes.py') + T.did('d3', x, y + 194, '0 of 4 in the right form', { bad: 1 })
      + T.you('u2', x, y + 238, w, ['&gt; write them like this one:', 'feat(cards): delete an', 'old card (PAY-57)']) + T.did('d4', x, y + 346, 'Ran release_notes.py') + T.did('d5', x, y + 382, '4 of 4 in the right form', { ok: 1 })
      + T.card2('d6', x, y + 426, w, 'PAY-102 and PAY-62', '2 tickets do not exist', 'bad') + T.did('d7', x, y + 512, 'The script shows no error');
  };
  sc = k.scr({ id: 'c1', pair: 'jack-office', clean: 1, dark: 1, tag: 'Jack, developer', title: 'Terminal', sad: [4, '@wrong'], three: [0], off: [6, '@called'], ray: [1, '@jack'], panel: panel, body: body });
  [['d1', 1, '@note'], ['d2', 2, '@script'], ['d3', 2, '@another'], ['u2', 3, '@shows'], ['d4', 3, '@now'], ['d5', 3, '@same'], ['d6', 4, '@ticket'], ['d7', 5, '@no']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('h1', {}, [[3, '@same', { o: 0 }, 160, 300]]); sc.play('h2', { o: 0 }, [[3, '@same', { o: 1 }, 260, 100], [4, '@wrong', { o: 0 }, 160, 300]]); sc.play('h3', { o: 0 }, [[4, '@wrong', { o: 1 }, 260, 100], [7, '@code', { o: 0 }, 160, 300]]); sc.play('h4', { o: 0 }, [[7, '@code', { o: 1 }, 260, 100]]);
  sc.play('no', {}, [[3, '@good', { o: 0 }, 200, 400]]); sc.play('e', { y: -14, o: 0 }, [[3, '@good', { y: 0, o: 1 }, 380, 300], [6, '@examples', { y: -8 }, 240, 100], [6, '@examples', { y: 0 }, 300]]);
  ROWS.forEach(function (r, i) {
    var from = -(FIRST - 32 + i * PITCH);
    sc.fade('mc' + i, 0, [[2, '@another', 1, 320, 200 - i * 180]]);
    sc.play('m' + i, {}, [[1, '@note', { y: -8 }, 220, 100 - i * 130], [1, '@note', { y: 0 }, 300], [3, '@all', { o: 0 }, 260, 300 - i * 200]]);
    // the form comes down from the good message
    [['k', 0], ['x', 90]].forEach(function (q) { sc.play(q[0] + i, { y: from, o: 0 }, [[3, '@all', { o: 1 }, 80, 160 - i * 200 - q[1]], [3, '@all', { y: 0 }, 560]].concat(q[0] === 'k' ? [[5, '@form', { y: -8 }, 220, 100 - i * 70], [5, '@form', { y: 0 }, 300]] : [])); });
  });
  TICK.forEach(function (i, j) { sc.play('t' + i, { y: -(FIRST - 32 + i * PITCH), o: 0 }, [[4, '@ticket', { o: 1 }, 80, 300 - j * 420], [4, '@ticket', { y: 0 }, 620], [5, '@accident', { y: -10 }, 240, 100 - j * 140], [5, '@accident', { y: 0 }, 300], [7, '@code', { o: 0 }, 320, -200 - j * 200]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Few-shot', 'examples'], ['Solved examples', 'in the text for a model'], { on: 6, wait: '@called+300' }, '@examples#2', 104) + t.promise(92, 452, [['What one example does', '@one'], ['Which examples you need', '@which'], ['Where only code helps', '@code']], 7) };
  };
})();
