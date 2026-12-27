/* Step 1, the opening in three parts: a customer on the street, her phone zoomed out of her hand with the chat, and behind the scene the examples of the small model. The examples lie in a sieve. Equal sentences come together, and only one of each falls through into the bowl: 24 are left, and the model saw each one eight times. The copies stay in the sieve.
   At the title the bowl gets real messages with new words, in green, each one time. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 34, sc, TINT = ['#C6D9F6', '#E1EAF8', '#A9C4EE'];
  // three real sentences of the training file (labs/ft_data): the copies of one sentence differ only in the company
  var SAY = [['Turn off autopay for {b}', 'autopay'], ['Pay my {b} bill on Friday', 'payment'], ['Where is my {b} payment?', 'status']], say = function (q) { return SAY[q[0]][0].replace('{b}', '<span style="font-weight:var(--h2)">' + q[3] + '</span>'); };
  // the rows in the sieve: the sentence, its place when equal ones lie together, its place in the bowl (0 to 2; the others are copies and stay)
  var RAW = [[0, 0, 0, 'water'], [1, 2, 1, 'gas'], [0, 1, null, 'phone'], [2, 4, 2, 'phone'], [1, 3, null, 'water'], [2, 5, null, 'gas']], Y0 = 128, BY = 444, REAL = [['Who added this fee?', 'late fee'], ['No more autopay, please', 'autopay'], ['Did my money arrive?', 'status']];
  // the panel has the shape of its topic: a sieve over a bowl
  var panel = function (B, T) {
    var d = T.d, x = B.x + 14, w = B.w - 28, y = B.y + 90, m = B.y + Y0 + 6 * H + 6, by = B.y + BY - 14, rx = x + 17, rw = w - 34, bot = B.y + 612;
    var top = function (id, n, s, c) { return T.top(id, n, s, c); };
    return top('n1', '192', 'examples') + T.g('ok', T.svg(T.tick(B.x + B.w - 118, B.y + 54, 13)) + T.row(B.x + B.w - 98, B.y + 40, 28, 'all correct', 21)) + top('n2', '24', 'different sentences', T.CLAY) + top('n3', '', 'The repair is in the data') + top('n4', '', 'Real messages, no copies', '#23614A')
      + T.svg(T.box(B.x - 6, y + 34, 30, 76, 10, d.c.mid, 1.5) + T.box(B.x + B.w - 24, y + 34, 30, 76, 10, d.c.mid, 1.5) + T.box(x, y, w, m + 32 - y, 8, d.c.mid, 1.8) + T.box(x + 12, y - 1, w - 24, m - y + 1, 0, d.c.pale, 1.3) + d.line('M' + (x + 12.8) + ' ' + (y - 1) + 'h' + (w - 25.6), d.c.pale, 3) + d.line('M' + (x + 12) + ' ' + y + 'h' + (w - 24), '#8EA3C6', 1.2, '6 6')
        + d.shape('M' + B.x + ' ' + by + 'H' + (B.x + B.w) + 'V' + (bot - 96) + 'a96 96 0 0 1-96 96H' + (B.x + 96) + 'a96 96 0 0 1-96-96Z', '#fff', 1.8) + T.box(B.x - 6, by - 8, B.w + 12, 16, 8, d.c.mid, 1.6) + T.box(B.x + 116, bot, B.w - 232, 18, 3, d.c.mid, 1.5))
      + T.g('c1', T.row(x + 12, y + 1, 32, 'and 186 more', 21, { c: T.MUT, w: w - 24, al: 'center' })) + T.g('c2', T.row(x + 12, y + 1, 32, '168 copies stay here', 21, { c: T.MUT, w: w - 24, al: 'center' })) + T.g('c3', T.row(B.x, B.y + BY + 3 * 42 + 2, 32, 'and 21 more', 21, { c: T.MUT, w: B.w, al: 'center' })) + T.g('c4', T.row(B.x, B.y + BY + 3 * 42 + 2, 32, 'each one time', 21, { c: '#23614A', b: 1, w: B.w, al: 'center' }))
      + REAL.map(function (q, i) { var v = B.y + BY + i * 42; return T.g('g' + i, T.svg(T.box(rx, v, rw, H - 5, 3, d.c.green, 1.2)) + T.row(rx + 10, v, H - 5, q[0], 21) + T.row(rx + rw - 118, v, H - 5, q[1], 20.5, { c: '#23614A', b: 1, w: 110, al: 'right' })); }).join('')
      + RAW.map(function (q, i) { var v = B.y + Y0 + i * H; return T.g('r' + i, T.svg(T.box(rx, v, rw, H - 5, 3, '#fff', 1.2)) + T.g('t' + i, T.svg(T.box(rx, v, rw, H - 5, 3, TINT[q[0]], 1.2))) + T.row(rx + 10, v, H - 5, say(q), 21) + T.g('l' + i, T.row(rx + rw - 98, v, H - 5, SAY[q[0]][1], 20.5, { c: T.BLUE, b: 1, w: 90, al: 'right' })) + (q[2] === null ? '' : T.g('e' + i, T.row(rx + rw - 98, v, H - 5, '8 times', 21, { c: T.CLAY, b: 2, w: 90, al: 'right' })))); }).join('')
      // the mesh lies in front of the rows that fall through it
      + T.svg(T.box(x + 12, m, w - 24, 24, 0, '#fff', 1.4) + d.many(49, function (q) { return d.line('M' + (x + 12 + (q + 1) * 8) + ' ' + m + 'v24', 0, 1.2); }) + d.line('M' + (x + 12) + ' ' + (m + 8) + 'h' + (w - 24) + 'M' + (x + 12) + ' ' + (m + 16) + 'h' + (w - 24), 0, 1.2) + T.box(B.x - 6, by - 8, B.w + 12, 16, 8, d.c.mid, 1.6));
  };
  sc = k.scr({ id: 'd1', pair: 'customer-street', clean: 1, open: 1, big: { x: 0 }, app: 'Bill app', tag: 'Customer', sad: [2, '@wrong'], three: [3, '@model'], off: [6, '@dataset'], cue: { want: ['About a fee', [1, '@fee']], got: ['About autopay', [2, '@autopay']] }, panel: panel,
    chat: [{ me: ['Who added', 'this fee to my', 'water bill?'], on: [1, '@who'] }, { from: 'Small AI model', it: ['This is about', 'autopay.'], think: [2, '@reads'], on: [2, '@this'] }, { bad: 'Wrong', on: [2, '@wrong'] }] });
  sc.play('n1', {}, [[5, '@twenty', { o: 0 }, 180, 150]]); sc.play('n2', { o: 0 }, [[5, '@twenty', { o: 1 }, 260, -60], [6, '@data', { o: 0 }, 180, 100]]); sc.play('n3', { o: 0 }, [[6, '@data', { o: 1 }, 260, -80], [7, '@real', { o: 0 }, 180, 100]]); sc.play('n4', { o: 0 }, [[7, '@real', { o: 1 }, 260, -80]]); sc.play('ok', { o: 0 }, [[3, '@correct', { o: 1 }, 320], [5, '@twenty', { o: 0 }, 180, 150]]);
  sc.play('c1', { o: 0 }, [[3, '@hundred', { o: 1 }, 300, -700], [5, '@twenty', { o: 0 }, 180, 150]]); sc.play('c2', { o: 0 }, [[5, '@left', { o: 1 }, 300]]); sc.play('c3', { o: 0 }, [[5, '@left', { o: 1 }, 300], [7, '@real', { o: 0 }, 180, 200]]); sc.play('c4', { o: 0 }, [[7, '@good', { o: 1 }, 300, -400]]);
  // the cure: the repeated sentences go, the copies stay in the sieve, and real messages fall into the bowl, each one time
  REAL.forEach(function (q, i) { sc.play('g' + i, { y: Y0 - BY - i * 8, o: 0 }, [[7, '@messages', { o: 1 }, 160, 200 - i * 260], [7, '@messages', { y: 0 }, 640, -i * 260]]); });
  // the rows come in, equal ones move together, and one of each falls through the mesh into the bowl
  RAW.forEach(function (q, i) {
    var up = (q[1] - i) * H, in1 = q[2] !== null, fall = in1 ? [[5, '@twenty', { y: BY + q[2] * 42 - Y0 - i * H }, 700, 150 - q[2] * 260], [7, '@real', { o: 0 }, 180, 200]] : [[5, '@left', { y: ({ 2: 3, 4: 4, 5: 5 }[i] - i) * H }, 420, 0]];
    sc.play('r' + i, { y: -22, o: 0 }, [[3, '@hundred', { y: 0, o: 1 }, 300, 200 - (5 - i) * 110], [4, '@together', { y: up }, 900, 250]].concat(fall)); sc.play('t' + i, { o: 0 }, [[4, '@equal', { o: 1 }, 320, -i * 40]].concat(in1 ? [] : [[5, '@left', { o: 0 }, 300]]));
    sc.play('l' + i, {}, in1 ? [[5, '@eight', { o: 0 }, 160, 100]] : []); if (in1) sc.play('e' + i, { o: 0 }, [[5, '@eight', { o: 1 }, 260, -60 - q[2] * 120]]);
  });
  S[1] = function () {
    var s = t.light() + sc.html + t.name(84, 86, ['Dataset', 'engineering'], ['Good examples', 'for the training of a model'], { on: 6, wait: '@dataset' }, '@engineering', 100) + t.promise(92, 462, [['Real messages', '@messages'], ['Clean examples', '@good'], ['Measure if more help', '@measure']], 7);
    return { s: s, bare: 1, go: sc.all(7) };
  };
})();
