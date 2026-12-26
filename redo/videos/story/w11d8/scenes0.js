/* Step 1, the opening in three parts: a customer on a bench, the phone with the support chat, and behind the scene the chip with eight places. At noon all places are taken, and the question of the customer waits outside.
   At the title one answer is ready, its place gets free, and the question goes in. */
(function () {
  var k = KIT, S = k.S, t = k.studio, Q = ['My bill', 'New card', 'A refund', 'PIN code', 'Late fee', 'A loan', 'Address', 'Invoice'], CH = 76, STEP = 87, sc;
  var panel = function (B, T) {
    var x = B.x + 24, w = B.w - 48, y = B.y + 128, cw = (w - 40) / 2, X = function (i) { return x + 14 + (i % 2) * (cw + 12); }, Y = function (i) { return y + 14 + Math.floor(i / 2) * STEP; }, oy = y + 392, i, pins = '';
    for (i = 0; i < 6; i++) pins += T.box(x - 9, y + 34 + i * 56, 14, 22, 4, '#8EA3C6', 1) + T.box(x + w - 5, y + 34 + i * 56, 14, 22, 4, '#8EA3C6', 1);
    var cell = function (id, i, fill, s, sign) { return T.g(id, T.svg(T.box(X(i), Y(i), cw, CH, 11, fill, 1.2) + (sign ? T.tick(X(i) + cw - 27, Y(i) + CH / 2, 12) : '')) + (s ? T.row(X(i) + 18, Y(i), CH, s, 23, { b: 1 }) : ''), X(i) + cw / 2, Y(i) + CH / 2); };
    var sec = function (id, s) { return T.g(id, T.t(x + 20, oy + 38, s, 40, { b: 2, c: T.CLAY, lh: 1.15 })); };
    var mine = function (id, fill) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + T.svg(T.box(X(1), oy + 9, cw, CH, 11, fill, 1.2)) + '</div>'; };
    return T.top('h1', '8', 'places on this chip') + T.top('h2', '8 of 8', 'places are taken', T.CLAY) + T.top('h3', '', 'No error, only a wait', T.CLAY) + T.top('h4', '', 'The next one goes in')
      + T.svg(pins + T.box(x, y, w, 365, 16, '#DCE5F2', 1.6) + Q.map(function (q, i) { return T.dash(X(i), Y(i), cw, CH, 11); }).join(''))
      + Q.map(function (q, i) { return cell('a' + i, i, '#C6D9F6', '') + T.g('g' + i, cell('gb' + i, i, '#CFE8DF', '', 1)) + T.g('t' + i, T.row(X(i) + 18, Y(i), CH, q, 23, { b: 1 }), X(i) + cw / 2, Y(i) + CH / 2); }).join('')
      + T.svg(T.dash(x, oy, w, 94, 14)) + T.g('ou', T.t(x + 20, oy + 13, 'Waits outside', 20.5, { c: T.MUT })) + sec('s1', '1 s') + sec('s2', '2 s') + sec('s3', '3 s') + T.g('no', T.row(x + 20, oy, 94, 'Nobody waits', 23, { c: T.MUT }))
      + T.g('me', mine('m0', '#F6D5CB') + mine('m1', '#C6D9F6') + mine('m2', '#CFE8DF') + T.t(X(1), oy + 18, 'Where is<br>my card?', 23, { b: 2, w: cw, al: 'center', lh: 1.26 }), X(1) + cw / 2, oy + 9 + CH / 2);
  };
  sc = k.scr({ id: 'c1', pair: 'cu12-bank', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Support chat', sad: [4, '@nothing'], three: [3, '@all'], off: [6, '@inference'], ray: [1, '@runs'], panel: panel,
    chat: [{ from: 'AI model', it: ['How can I help?'], on: [1, '@support'] }, { me: ['Where is my card?'], on: [2, '@asks'] }, { it: ['On its way.'], on: [2, '@first'] }, { me: ['Where is my card?'], on: [3, '@asks'] }, { bad: 'No answer', on: [4, '@nothing'] }] });
  sc.play('h1', {}, [[3, '@taken', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[3, '@taken', { o: 1 }, 260, -100], [5, '@slow', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@slow', { o: 1 }, 260, -100], [7, '@more', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[7, '@more', { o: 1 }, 260, -100]]);
  Q.forEach(function (q, i) {      // the places fill up. Later the answer in the last place is ready, and its place gets free
    var IN = [3, '@all', { s: 1, o: 1 }, 260, -650 - i * 90], last = i === 7, HOP = [[5, '@faster'], [6, '@work']].reduce(function (r, q) { return r.concat([[q[0], q[1], { y: -7 }, 200, 200 - i * 110], [q[0], q[1], { y: 0 }, 240, 200 - i * 110]]); }, []);      // the chip works all the time: a short wave over the places
    sc.play('a' + i, { s: .8, o: 0 }, [IN].concat(HOP, last ? [[7, '@more', { o: 0 }, 200, -900]] : [])); sc.play('t' + i, { s: .8, o: 0 }, [IN].concat(HOP, last ? [[7, '@more', { o: 0 }, 260, -900]] : []));
    sc.play('g' + i, { o: 0 }, last ? [[7, '@more', { o: 1 }, 260, -100], [7, '@more', { o: 0 }, 260, -900]] : [[8, '@waits', { o: 1 }, 260, -300 - i * 260]]);
  });
  sc.play('ou', { o: 0 }, [[4, '@wait', { o: 1 }], [7, '@same', { o: 0 }, 180]]); sc.play('s1', { o: 0 }, [[4, '@wait', { o: 1 }, 160, -200], [4, '@outside', { o: 0 }, 100, -150]]); sc.play('s2', { o: 0 }, [[4, '@outside', { o: 1 }, 160, -200], [4, '@three', { o: 0 }, 100]]); sc.play('s3', { o: 0 }, [[4, '@three', { o: 1 }, 160, -60], [7, '@same', { o: 0 }, 180]]);
  sc.play('me', { y: 20, o: 0 }, [[4, '@question', { y: 0, o: 1 }, 320], [7, '@same', { y: -126 }, 700]]); sc.play('no', { o: 0 }, [[7, '@same', { o: 1 }, 260, -700]]);
  sc.fade('m0', 1, [[7, '@same', 0, 300, -300]]); sc.fade('m1', 0, [[7, '@same', 1, 300, -200]]); sc.fade('m2', 0, [[7, '@each', 1, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Inference', 'optimization'], ['More answers from the same chip,', 'and less wait for each user'], { on: 6, wait: '@inference+300' }, '@model', 92) + t.promise(92, 446, [['What the chip waits for', '@waits'], ['Find its limit', '@limit'], ['Repair the noon', '@repair']], 8) };
  };
})();
