/* Step 1, the opening in three parts: a customer on the sofa, the phone with the order to pay, and behind the scene the way between the app and the bank. The payment goes down, the answer gets lost on its way up, and the app pays again.
   At the title the second payment has the same number as the first one, and it stops on the way. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = 58, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, ix = x + 14, iw = w - 28, bk = y + 246, SL = [bk + 46, bk + 114], PW = 214, wy = y + 138;
    var stat = function (id, s, c, col) { return T.g(id, T.svg(T.box(x, y, w, 90, 15, c, 1.4)) + T.t(x + 20, y + 13, 'The app', 21, { c: T.MUT }) + T.t(x + 20, y + 42, s, 26, { b: 2, c: col })); };
    var pay = function (id, i) { return T.g(id, T.bar(id + 'b', ix, SL[i], PW, H, '$235', { fill: T.BLUE, c: '#FFFFFF', z: 27, b: 2, right: 'Power bill', rz: 21, rc: '#FFFFFF', rb: 0 })); }, note = function (id, i, s, col, tick) { return T.g(id, (tick ? T.svg(T.tick(ix + iw - 24, SL[i] + H / 2, 12)) : '') + T.row(ix + PW + 10, SL[i], H, s, 22, { b: 1, c: col, w: iw - PW - (tick ? 56 : 28), al: 'right' })); };
    var sum = function (id, s, col) { return T.g(id, T.row(ix + iw - 114, bk + 178, 52, s, 32, { b: 2, c: col, w: 110, al: 'right' })); };
    return T.top('h1', '', 'The app pays the bank') + T.top('h2', '', 'Paid two times', T.CLAY) + T.top('h3', '0', 'errors in the log') + T.top('h4', '', 'Paid only one time')
      + T.svg('<path d="M' + (ix + 100) + ' ' + (y + 90) + 'V' + bk + 'M' + (ix + iw - 74) + ' ' + (y + 90) + 'V' + bk + '" stroke="#A9BFE0" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>')
      + stat('a1', 'Sends a payment', '#C6D9F6') + stat('a2', 'No answer', '#F6D5CB', T.CLAY) + stat('a3', 'Tries again', '#F6D5CB', T.CLAY) + stat('a4', 'The customer said yes', '#CFE8DF', '#23614A')
      + T.svg(T.box(x, bk, w, 240, 16, '#E4ECF9', 1.5) + T.dash(ix, SL[0], iw, H, 11) + T.dash(ix, SL[1], iw, H, 11)) + T.row(ix + 4, bk + 6, 38, 'The bank', 22, { c: T.MUT, b: 1 }) + T.row(ix + 4, bk + 178, 52, 'Taken from the account', 22, { c: T.MUT }) + sum('t0', '$0') + sum('t1', '$235') + sum('t2', '$470', T.CLAY)
      + note('n0', 0, 'Paid', '', 1) + note('n1', 1, 'Paid', '', 1) + note('k0', 0, 'No. 1042') + T.g('k1', T.bar('k1b', ix + PW + 12, wy, iw - PW - 12, H, 'Same number', { fill: '#F6D5CB', z: 22, b: 2, c: T.CLAY, mid: 1 }))
      + T.g('lost', T.svg(T.dash(ix + iw - 148, wy, 148, H, 11, '#B24A31')) + T.row(ix + iw - 148, wy, H, 'Answer lost', 22, { b: 1, c: T.CLAY, w: 148, al: 'center' })) + T.bar('ans', ix + iw - 148, wy, 148, H, 'Paid', { fill: '#CFE8DF', z: 24, b: 2, mid: 1 }) + pay('p0', 0) + pay('p1', 1);
  };
  var UP0 = -190, WAY1 = -222;      // from a slot up to the way: 292 to 138, and 360 to 138
  sc = k.scr({ id: 'c1', pair: 'cu1-sofa', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [4, '@second'], three: [2, '@app'], off: [6, '@add'], panel: panel,
    chat: [{ me: ['Please pay my', 'power bill.'], on: [1, '@asks'] }, { from: 'Help bot', it: ['Yes. I pay', '$235 now.'], think: [1, '@bot'], on: [1, '@bill'] }, { bad: 'Paid two times', on: [4, '@second'] }] });
  sc.play('h1', {}, [[4, '@same', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@same', { o: 1 }, 260, -100], [5, '@log', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[5, '@log', { o: 1 }, 260, -100], [6, '@only#2', { o: 0 }, 180, 100]]); sc.play('h4', { o: 0 }, [[6, '@only#2', { o: 1 }, 260, -100]]);
  sc.play('a1', {}, [[3, '@thinks', { o: 0 }, 160]]); sc.play('a2', { o: 0 }, [[3, '@thinks', { o: 1 }, 240, -100], [3, '@tries', { o: 0 }, 160]]); sc.play('a3', { o: 0 }, [[3, '@tries', { o: 1 }, 240, -100], [6, '@yes', { o: 0 }, 160]]); sc.play('a4', { o: 0 }, [[6, '@yes', { o: 1 }, 240, -100]]);
  sc.play('p0', { y: UP0, o: 0 }, [[2, '@sends', { o: 1 }, 240, -900], [2, '@dollars', { y: 0 }, 700]]); sc.play('n0', { o: 0 }, [[2, '@dollars', { o: 1 }, 240, -760], [6, '@tools', { o: 0 }, 160]]); sc.play('k0', { o: 0 }, [[6, '@tools', { o: 1 }, 260, -120]]);
  sc.play('t0', {}, [[2, '@dollars', { o: 0 }, 140, -700]]); sc.play('t1', { o: 0 }, [[2, '@dollars', { o: 1 }, 240, -800], [4, '@second', { o: 0 }, 140], [6, '@only#2', { o: 1 }, 240, -500]]); sc.play('t2', { o: 0 }, [[4, '@second', { o: 1 }, 240, -100], [6, '@only#2', { o: 0 }, 140, -300]]);
  sc.play('ans', { y: 108, o: 0 }, [[2, '@answer', { o: 1 }, 200], [2, '@answer', { y: 0 }, 700, -200], [2, '@lost', { o: 0 }, 260]]); sc.play('lost', { o: 0 }, [[2, '@lost', { o: 1 }, 260, -200], [6, '@tools', { o: 0 }, 200]]);
  sc.play('p1', { y: WAY1 - 36, o: 0 }, [[3, '@tries', { o: 1 }, 260, -200], [4, '@pays', { y: 0 }, 800], [6, '@only#2', { y: WAY1 }, 700, 100]]); sc.play('n1', { o: 0 }, [[4, '@pays', { o: 1 }, 240, -860], [6, '@only#2', { o: 0 }, 140, 200]]); sc.play('k1', { o: 0 }, [[6, '@only#2', { o: 1 }, 260, -660]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Add', 'tools'], ['They pay after a yes,', 'and only one time'], { on: 6, wait: '@add+300' }, '@pay', 116) + t.promise(92, 484, [['The model can only ask', '@ask'], ['The limits are in code', '@limits'], ['A second try is safe', '@safe']], 7) };
  };
})();
