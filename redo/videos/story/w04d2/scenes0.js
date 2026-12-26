/* Step 1, the opening in three parts: Jack at his laptop, the terminal with Claude Code, and behind the scene a tray with four moulds, each of another form, with a commit message in each. One good message comes on top, and all moulds of the tray take its form. Then the place of the ticket is filled too, and these tickets do not exist. At the title a check in code takes them out, and each message gets a green tick. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the message before, the kind, the text after, the ticket that nobody gave
  var ROWS = [['Fix crash in search', 'fix', 'Empty search'], ['feat: Add CSV export', 'feat', 'Save as CSV'], ['correct the install page', 'feat', 'Install page', 'PAY-102'], ['Reminder time!!', 'feat', 'Send at nine', 'PAY-62']], TICK = [2, 3], H = 66, PITCH = 80, FIRST = 254, GOOD = 126;
  var panel = function (B, T) {
    var d = T.d, x = B.x + 16, w = B.w - 32, y = B.y, C = [[0, 66], [72, 158], [236, w - 236]], cell = function (id, c, v, s, o) { return T.bar(id, x + C[c][0] + 5, v + 5, C[c][1] - 10, H - 10, s, Object.assign({ mid: 1, z: 21, b: 1, r: 5 }, o)); };
    // a mould with three places; the four other forms: round ends, straight, two points, one point (e = how much smaller the piece in it is)
    var three = function (v) { return C.map(function (c) { return d.box(x + c[0], v, c[1], H, 8, '#fff', 1.4); }).join(''); };
    var form = function (i, v, e, fill, sw) { var a = x + e, b = v + e, h = H - 2 * e, m = v + H / 2; return i === 0 ? d.box(a, b, 268 - 2 * e, h, h / 2, fill, sw) : i === 1 ? d.box(a, b, w - 2 * e, h, 3, fill, sw) : i === 2 ? d.shape('M' + (x + 1.4 * e) + ' ' + m + 'L' + (x + 26 + e * .4) + ' ' + b + 'H' + (x + w - 26 - e * .4) + 'L' + (x + w - 1.4 * e) + ' ' + m + 'L' + (x + w - 26 - e * .4) + ' ' + (b + h) + 'H' + (x + 26 + e * .4) + 'Z', fill, sw) : d.shape('M' + a + ' ' + b + 'H' + (x + 230 - e * .4) + 'L' + (x + 260 - 1.4 * e) + ' ' + m + 'L' + (x + 230 - e * .4) + ' ' + (b + h) + 'H' + a + 'Z', fill, sw); };
    return T.top('h0', '', '4 changes, 4 messages') + T.top('h1', '', '4 messages, 4 forms') + T.top('h2', '', 'One form for all') + T.top('h3', '', '2 invented tickets', T.CLAY) + T.top('h4', '', 'Code checks the tickets', '#23614A')
      + T.g('no', T.svg(T.dash(x, y + GOOD, w, H, 8)) + T.t(x + 2, y + 92, 'What the model gets', 21, { c: T.MUT }) + T.row(x + 18, y + GOOD, H, 'Only rules, no example', 22, { c: T.MUT }))
      + T.g('e', T.t(x + 2, y + 92, 'The good message', 21, { c: T.MUT }) + T.svg(three(y + GOOD)) + ['feat', 'Delete a card', 'PAY-57'].map(function (q, c) { return cell('e' + c, c, y + GOOD, q, { fill: T.BLUE, c: '#fff' }); }).join(''))
      + T.svg(d.box(B.x, y + 208, B.w, 424, 18, d.c.mid, 1.8) + d.box(B.x + 6, y + 214, B.w - 12, 412, 13, d.c.blue, 1.2) + d.box(B.x + B.w / 2 - 62, y + 590, 124, 20, 10, '#fff', 1.4))
      + T.row(x + 2, y + 218, 34, 'The messages of the model', 21, { b: 1 })
      + ROWS.map(function (r, i) { var v = y + FIRST + i * PITCH; return T.g('r' + i, T.svg(three(v))) + T.g('q' + i, T.svg(form(i, v, 0, '#fff', 1.4))) + T.g('m' + i, T.g('mb' + i, T.svg(form(i, v, 5, '#F4F7FC', 1.2))) + T.g('mc' + i, T.svg(form(i, v, 5, d.c.clay, 1.2))) + T.row(x + [30, 20, 36, 20][i], v, H, r[0], 23)) + cell('k' + i, 0, v, r[1], { fill: '#C6D9F6' }) + cell('x' + i, 1, v, r[2], { fill: '#C6D9F6' }) + (r[3] ? cell('t' + i, 2, v, r[3], { fill: '#F6D5CB', c: T.CLAY }) : '') + T.g('v' + i, T.svg(d.box(x + C[2][0] + 5, v + 5, C[2][1] - 10, H - 10, 5, d.c.green, 1.2) + T.tick(x + C[2][0] + C[2][1] / 2, v + H / 2, 14)), x + C[2][0] + C[2][1] / 2, v + H / 2); }).join('');
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.cc(b, 'bill-app') + T.you('u1', x, y + 70, w, ['&gt; commit the four changes']) + T.did('d1', x, y + 122, 'Wrote 4 commit messages') + T.did('d2', x, y + 158, 'Ran release_notes.py') + T.did('d3', x, y + 194, '0 of 4 in the right form', { bad: 1 })
      + T.you('u2', x, y + 238, w, ['&gt; write them like this one:', 'feat(cards): delete an', 'old card (PAY-57)']) + T.did('d4', x, y + 346, 'Ran release_notes.py') + T.did('d5', x, y + 382, '4 of 4 in the right form', { ok: 1 })
      + T.card2('d6', x, y + 426, w, 'PAY-102 and PAY-62', '2 tickets do not exist', 'bad') + T.did('d7', x, y + 512, 'The script shows no error');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'jack-office', clean: 1, dark: 1, tag: 'Jack, developer', title: 'Terminal', sad: [4, '@wrong'], three: [0], off: [6, '@called'], cue: { want: ['Only real tickets', [4, '@ticket']], got: ['An invented ticket', [4, '@not']] }, ray: [1, '@jack'], panel: panel, body: body });
  [['d1', 1, '@note'], ['d2', 2, '@script'], ['d3', 2, '@another'], ['u2', 3, '@shows'], ['d4', 3, '@now'], ['d5', 3, '@same'], ['d6', 4, '@ticket'], ['d7', 5, '@no']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('h0', {}, [[2, '@another', { o: 0 }, 160, 120]]); sc.play('h1', { o: 0 }, [[2, '@another', { o: 1 }, 260, -60], [3, '@same', { o: 0 }, 160, 300]]); sc.play('h2', { o: 0 }, [[3, '@same', { o: 1 }, 260, 100], [4, '@wrong', { o: 0 }, 160, 300]]); sc.play('h3', { o: 0 }, [[4, '@wrong', { o: 1 }, 260, 100], [6, '@called', { o: 0 }, 160, 100]]); sc.play('h4', { o: 0 }, [[6, '@called', { o: 1 }, 260, -300]]);
  sc.play('no', {}, [[3, '@good', { o: 0 }, 200, 400]]); sc.play('e', { y: -14, o: 0 }, [[3, '@good', { y: 0, o: 1 }, 380, 300], [6, '@examples', { y: -8 }, 240, 100], [6, '@examples', { y: 0 }, 300]]);
  ROWS.forEach(function (r, i) {
    var NEW = [3, '@all', { o: 0 }, 260, 300 - i * 200];
    sc.play('q' + i, {}, [NEW]); sc.play('r' + i, { o: 0 }, [[3, '@all', { o: 1 }, 260, 100 - i * 200]]);
    sc.play('v' + i, { s: .8, o: 0 }, [[6, '@called', { s: 1, o: 1 }, 260, -700 - i * 160], [7, '@code', { y: -7 }, 200, 100 - i * 90], [7, '@code', { y: 0 }, 260]]);
    sc.fade('mc' + i, 0, [[2, '@another', 1, 320, 200 - i * 180]]);
    sc.play('m' + i, {}, [[1, '@note', { y: -8 }, 220, 100 - i * 130], [1, '@note', { y: 0 }, 300], [3, '@all', { o: 0 }, 260, 300 - i * 200]]);
    // the old text goes first, then the parts of the new form come into their places: no text over another one
    [['k', 0], ['x', 90]].forEach(function (q) { sc.play(q[0] + i, { y: -12, o: 0 }, [[3, '@all', { y: 0, o: 1 }, 300, -40 - i * 200 - q[1]]].concat(q[0] === 'k' ? [[5, '@form', { y: -8 }, 220, 100 - i * 70], [5, '@form', { y: 0 }, 300]] : [])); });
  });
  TICK.forEach(function (i, j) { sc.play('t' + i, { y: -12, o: 0 }, [[4, '@ticket', { y: 0, o: 1 }, 320, 300 - j * 420], [5, '@accident', { y: -10 }, 240, 100 - j * 140], [5, '@accident', { y: 0 }, 300], [6, '@called', { o: 0 }, 240, -300 - j * 120]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Few-shot', 'examples'], ['Solved examples', 'in the text for a model'], { on: 6, wait: '@called+300' }, '@examples#2', 104) + t.promise(92, 452, [['What one example does', '@one'], ['Which examples you need', '@which'], ['Where only code helps', '@code']], 7) };
  };
})();
