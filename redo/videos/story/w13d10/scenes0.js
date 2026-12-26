/* Step 1, the opening in three parts: Zoe at home late in the evening, on her laptop first the log, then the code, and behind the scene a switch with two versions. The alert comes under the last line of the log and pushes the list up. The new version sends out one wrong payment after the other, while she looks for the bad line.
   At the title the switch goes back to the old version, and the payments get the right day. */
(function () {
  var k = KIT, S = k.S, t = k.studio, WHO = ['Olivia', 'Sam', 'Alice', 'Peter'], R = 36, CL = 44, sc;
  var LOG = ['20:00 Mia: answered', '20:15 Noah: answered', '20:30 Ella: answered', '20:45 Leo: answered', '21:00 New version is live', '21:01 All rules say yes', '21:15 Olivia: answered', '21:30 Sam: answered', '21:45 Alice: answered', '22:00 Peter: answered', '22:15 Grace: answered', '22:30 Tom: answered', '22:45 Helen: answered', '23:00 Jack: answered', '23:15 Emma: answered'];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, ay = y + 446, K = T.kw, c = function (q, v) { return '<span style="color:' + K[q] + '">' + v + '</span>'; }, sp = function (n) { return '&nbsp;'.repeat(n * 2); };
    var CODE = [c('key', 'def') + ' ' + c('fn', 'last_day') + '(bill):', sp(1) + 'text = bill.day', sp(1) + 'a, b = split(text)', sp(1) + c('key', 'if not') + ' known(a, b):', sp(2) + c('key', 'return None'), sp(1) + c('key', 'return') + ' date(a, b)', c('key', 'def') + ' ' + c('fn', 'pay') + '(bill, day):', sp(1) + 'check(bill, day)', sp(1) + 'ask_customer(bill)'];
    return T.g('la', T.ttl('ta', b, 'Log: bill app', { dark: 1 }) + T.g('lg', T.g('l0', LOG.slice(0, 3).map(function (q, i) { return T.cmd('q' + i, x, y - 2 + i * R, q, { c: '#8FA3C8' }); }).join('')) + LOG.slice(3).map(function (q, i) { return T.cmd('q' + (i + 3), x, y - 2 + (i + 3) * R, q, { c: i === 1 || i === 2 ? '#FFFFFF' : '#8FA3C8' }); }).join('')))
      + T.g('cd', T.ttl('tb', b, 'bill_day.py', { dark: 1 }) + T.g('hl', T.svg(T.box(x - 8, y + 4, w + 16, 36, 7, '#33456B', 0))) + CODE.map(function (q, i) { return T.ed('e' + i, x, y + 6 + i * CL, i + 1, q); }).join(''))
      + T.g('al', T.svg(T.box(x - 4, ay, w + 8, 96, 12, '#4A2B2B', 0) + T.cross(x + 24, ay + 30, 13)) + T.row(x + 48, ay + 12, 36, 'Alert: bill app', 23, { c: '#FFFFFF', b: 1 }) + T.row(x + 16, ay + 50, 34, 'The wrong day to pay', 22, { c: '#F4B3A3' }), x + w / 2, ay + 48);
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, hw = w / 2, H = 92, ry = function (i) { return y + 84 + i * 102; };
    var row = function (id, i, c, d, col, sign) { var v = ry(i); return T.g(id, T.svg(T.box(x, v, w, H, 13, c, 1.3) + T[sign](x + w - 32, v + H / 2, 14)) + T.t(x + 18, v + 14, WHO[i], 24, { b: 1 }) + T.t(x + 18, v + 50, d, 21.5, { c: col, b: 1 })); };
    return T.top('h1', '', 'Two versions') + [1, 2, 3, 4].map(function (n) { return T.top('n' + n, n, 'wrong payment' + (n > 1 ? 's' : ''), T.CLAY); }).join('') + T.top('h2', '', 'Back to the old one') + T.top('h3', '', 'All days are right')
      + T.svg(T.box(x, y, w, 62, 14, '#F3F6FB', 1.4)) + T.g('kn', T.svg(T.box(x + 5, y + 5, hw - 8, 52, 10, '#2E5FB4', 0)))
      + T.g('v2a', T.row(x + 14, y, 62, 'New', 24, { w: hw - 28, al: 'center', b: 2, c: '#FFFFFF' })) + T.g('v2b', T.row(x + 14, y, 62, 'New', 24, { w: hw - 28, al: 'center', c: T.MUT })) + T.g('v1a', T.row(x + hw, y, 62, 'Old', 24, { w: hw, al: 'center', c: T.MUT })) + T.g('v1b', T.row(x + hw, y, 62, 'Old', 24, { w: hw, al: 'center', b: 2, c: '#FFFFFF' }))
      + T.svg(WHO.map(function (_, i) { return T.dash(x, ry(i), w, H, 13); }).join('')) + WHO.map(function (_, i) { return row('r' + i, i, '#F6D5CB', 'Pays on Aug 7', T.CLAY, 'cross') + row('g' + i, i, '#CFE8DF', 'Pays on Jul 8', '#23614A', 'tick'); }).join('');
  };
  sc = k.scr({ id: 'g1', pair: 'zoe-night', clean: 1, dark: 1, title: ' ', tag: 'Zoe, developer', sad: [2, '@wrong'], three: [0], off: [6, '@rollback'], ray: [1, '@late'], x: 470, wide: 352, panelWidth: 372, shift: { x: -104 }, body: body, panel: panel });
  sc.play('l0', {}, [[1, '@alert', { o: 0 }, 160, 620]]); sc.play('lg', {}, [[1, '@alert', { y: -3 * R }, 460, 480]]); sc.play('al', { y: 40, o: 0 }, [[1, '@alert', { y: 0, o: 1 }, 380, 240]]);
  sc.play('cd', { o: 0 }, [[3, '@open', { o: 1 }, 260, -160]]); sc.play('la', {}, [[3, '@open', { o: 0 }, 160]]);
  // she reads one line after the other
  sc.play('hl', { o: 0 }, [[3, '@look', { o: 1 }, 260], [3, '@bad', { y: CL }, 300], [4, '@while', { y: 2 * CL }, 300], [4, '@read', { y: 3 * CL }, 300], [4, '@next', { y: 4 * CL }, 300], [5, '@one', { y: 6 * CL }, 300], [5, '@one#2', { y: 7 * CL }, 300]]);
  var HIT = [[2, '@wrong'], [4, '@next'], [5, '@one'], [5, '@one#2']], OK = '@clean';
  sc.play('h1', {}, [[2, '@wrong', { o: 0 }, 180, 180]]);
  HIT.forEach(function (q, i) {
    var z = HIT[i + 1] || [6, '@back']; sc.play('n' + (i + 1), { o: 0 }, [[q[0], q[1], { o: 1 }, 10], [z[0], z[1], { o: 0 }, 10]]);
    sc.play('r' + i, { y: i ? -102 : -30, o: 0 }, [[q[0], q[1], { o: 1 }, 40, 160], [q[0], q[1], { y: 0 }, 460, 120], [7, OK, { o: 0 }, 160, 200 - i * 200]]); sc.play('g' + i, { o: 0 }, [[7, OK, { o: 1 }, 260, 60 - i * 200]]);
  });
  sc.play('h2', { o: 0 }, [[6, '@back', { o: 1 }, 10], [7, OK, { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[7, OK, { o: 1 }, 260]]);
  sc.play('kn', {}, [[6, '@back', { x: 170 }, 560, 100]]);
  sc.play('v2a', {}, [[6, '@back', { o: 0 }, 10, -160]]); sc.play('v2b', { o: 0 }, [[6, '@back', { o: 1 }, 10, -160]]); sc.play('v1a', {}, [[6, '@back', { o: 0 }, 10, -160]]); sc.play('v1b', { o: 0 }, [[6, '@back', { o: 1 }, 10, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Rollback'], ['The way back to the last', 'version that worked'], { on: 6, wait: '@rollback+800' }, '@way', 104) + t.promise(92, 400, [['Stop the harm in one second', '@stop'], ['Go back', '@back'], ['Clean up what stays behind', '@clean']], 7) };
  };
})();
