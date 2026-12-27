/* Step 1, the opening in three parts: Zoe at home late in the evening, on her laptop first the log, then the code, and behind the scene a track with a lever and two ways, the new version and the old one. The alert comes under the last line of the log and pushes the list up. The new version sends out one wrong payment after the other, while she looks for the bad line.
   At the title the lever goes back to the old version, and the payments get the right day. */
(function () {
  var k = KIT, S = k.S, t = k.studio, WHO = ['Olivia', 'Sam', 'Alice', 'Peter'], R = 36, CL = 44, sc;
  // four answers in a minute. The new version is live only seconds before the alert (step 3: the check looks every ten seconds), and Olivia gets the first wrong day
  var LOG = ['23:11 Mia: answered', '23:11 Noah: answered', '23:11 Ella: answered', '23:11 Leo: answered', '23:12 Ruth: answered', '23:12 Emma: answered', '23:12 Grace: answered', '23:12 Tom: answered', '23:13 Helen: answered', '23:13 Jack: answered', '23:13 Omar: answered', '23:13 Liam: answered', '23:14 New version is live', '23:14 Olivia: answered', '23:14 All rules say yes'];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, ay = y + 446, K = T.kw, c = function (q, v) { return '<span style="color:' + K[q] + '">' + v + '</span>'; }, sp = function (n) { return '&nbsp;'.repeat(n * 2); };
    var CODE = [c('key', 'def') + ' ' + c('fn', 'last_day') + '(bill):', sp(1) + 'text = bill.day', sp(1) + 'a, b = split(text)', sp(1) + c('key', 'if not') + ' known(a, b):', sp(2) + c('key', 'return None'), sp(1) + c('key', 'return') + ' date(a, b)', c('key', 'def') + ' ' + c('fn', 'pay') + '(bill, day):', sp(1) + 'check(bill, day)', sp(1) + 'ask_customer(bill)'];
    return T.g('la', T.ttl('ta', b, 'Log: bill app', { dark: 1 }) + T.g('lg', T.g('l0', LOG.slice(0, 3).map(function (q, i) { return T.cmd('q' + i, x, y - 2 + i * R, q, { c: '#8FA3C8' }); }).join('')) + LOG.slice(3).map(function (q, i) { return T.cmd('q' + (i + 3), x, y - 2 + (i + 3) * R, q, { c: i === 9 || i === 11 ? '#FFFFFF' : '#8FA3C8' }); }).join('')))
      + T.g('cd', T.ttl('tb', b, 'bill_day.py', { dark: 1 }) + T.g('hl', T.svg(T.box(x - 8, y + 4, w + 16, 36, 7, '#33456B', 0))) + CODE.map(function (q, i) { return T.ed('e' + i, x, y + 6 + i * CL, i + 1, q); }).join(''))
      + T.g('al', T.svg(T.box(x - 4, ay, w + 8, 96, 12, '#4A2B2B', 0) + T.cross(x + 24, ay + 30, 13)) + T.row(x + 48, ay + 12, 36, 'Alert: bill app', 23, { c: '#FFFFFF', b: 1 }) + T.row(x + 16, ay + 50, 34, 'The wrong day to pay', 22, { c: '#F4B3A3' }), x + w / 2, ay + 48);
  };
  // the panel has the shape of its topic: a railway track with a switch and its lever. The payments go down on the track of the new version, one after the other. The lever sets the track of the old version
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, c = x + w / 2, cw = 176, X = [x, x + w - cw], y = B.y + 90, ty = y + 126, ry = function (i) { return y + 188 + i * 89; }, H = 78, lx = c, ly = y + 112;
    var way = function (i) { var m = X[i] + cw / 2; return 'M' + c + ' ' + y + 'V' + (y + 14) + 'C' + c + ' ' + (y + 74) + ' ' + m + ' ' + (y + 44) + ' ' + m + ' ' + (y + 112) + 'V' + (B.y + 632); };
    // sleepers, then the two rails: a dark line of 26 with a lighter line of 21 in it
    var stroke = function (p, col, sw, dash) { return '<path d="' + p + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; }, track = function (i, on) { var p = way(i); return stroke(p, on ? '#9DB8E6' : '#D5DEED', 44, '7 9') + stroke(p, on ? T.BLUE : '#A9B9D6', 26) + stroke(p, '#F4F7FC', on ? 19 : 22) + stroke(p, on ? '#9DB8E6' : '#D5DEED', on ? 19 : 22, '7 9'); };
    var sign = function (id, i, s, on) { return T.g(id, T.svg(T.box(X[i], ty, cw, 46, 6, on ? d.c.deep : '#fff', 1.4, on ? 0 : '#8EA3C6')) + T.row(X[i], ty, 46, s, 24, { w: cw, al: 'center', b: on ? 2 : 1, c: on ? '#fff' : T.MUT })); };
    var car = function (id, i, k1, day, fill, col, mark) { var v = ry(i), u = X[k1]; return T.g(id, T.svg(d.many(2, function (q) { return T.box(u + 24 + q * 92, v + H - 5, 36, 10, 3, d.c.ink, 0); }) + T.box(u, v, cw, H, 7, fill, 1.5) + T[mark](u + cw - 24, v + 25, 12)) + T.t(u + 15, v + 10, WHO[i], 24, { b: 1 }) + T.t(u + 15, v + 43, day, 21, { c: col, b: 1 })); };
    var lever = function (id, col) { return T.g(id, T.svg(d.line('M' + lx + ' ' + ly + 'V' + (ly - 48), d.c.ink, 8) + d.line('M' + lx + ' ' + ly + 'V' + (ly - 48), d.c.mid, 4.6) + d.disc(lx, ly - 52, 9, col, 1.5)), lx, ly); };
    return T.top('h1', '', 'Two versions') + [1, 2, 3, 4].map(function (n) { return T.top('n' + n, n, 'wrong payment' + (n > 1 ? 's' : ''), T.CLAY); }).join('') + T.top('h2', '', 'Back to the old one') + T.top('h3', '', 'All days are right')
      + T.g('t2', T.svg(track(1, 0) + track(0, 1))) + T.g('t1', T.svg(track(0, 0) + track(1, 1)))
      + lever('kn', d.c.deep) + T.svg(T.box(lx - 26, ly - 2, 52, 14, 3, d.c.mid, 1.4) + d.disc(lx, ly - 2, 5, '#fff', 1.3)) + sign('v2a', 0, 'New', 1) + sign('v2b', 0, 'New', 0) + sign('v1a', 1, 'Old', 0) + sign('v1b', 1, 'Old', 1)
      + WHO.map(function (_, i) { return car('r' + i, i, 0, 'Pays Aug 7', d.c.clay, T.CLAY, 'cross') + car('g' + i, i, 1, 'Pays Jul 8', d.c.green, '#23614A', 'tick'); }).join('');
  };
  sc = k.scr({ id: 'g1', pair: 'zoe-night', clean: 1, dark: 1, title: ' ', tag: 'Zoe, developer', sad: [2, '@wrong'], three: [0], off: [6, '@rollback'], cue: { want: ['The right day', [2, '@pay']], got: ['A wrong day', [2, '@wrong']] }, open: 1, ray: [1, '@late'], x: 470, wide: 352, panelWidth: 372, shift: { x: -104 }, body: body, panel: panel });
  sc.play('l0', {}, [[1, '@alert', { o: 0 }, 160, 620]]); sc.play('lg', {}, [[1, '@alert', { y: -3 * R }, 460, 480]]); sc.play('al', { y: 40, o: 0 }, [[1, '@alert', { y: 0, o: 1 }, 380, 240]]);
  sc.play('cd', { o: 0 }, [[3, '@open', { o: 1 }, 260, -160]]); sc.play('la', {}, [[3, '@open', { o: 0 }, 160]]);
  // she reads one line after the other
  sc.play('hl', { o: 0 }, [[3, '@look', { o: 1 }, 260], [3, '@bad', { y: CL }, 300], [4, '@while', { y: 2 * CL }, 300], [4, '@read', { y: 3 * CL }, 300], [4, '@next', { y: 4 * CL }, 300], [5, '@one', { y: 6 * CL }, 300], [5, '@one#2', { y: 7 * CL }, 300]]);
  var HIT = [[2, '@wrong'], [4, '@next'], [5, '@one'], [5, '@one#2']], OK = '@clean';
  sc.play('h1', {}, [[2, '@wrong', { o: 0 }, 180, 180]]);
  HIT.forEach(function (q, i) {
    var z = HIT[i + 1] || [6, '@rollback']; sc.play('n' + (i + 1), { o: 0 }, [[q[0], q[1], { o: 1 }, 10], [z[0], z[1], { o: 0 }, 10]]);
    sc.play('r' + i, { y: -40, o: 0 }, [[q[0], q[1], { y: 0, o: 1 }, 460, 160], [7, OK, { o: 0 }, 160, 200 - i * 200]]); sc.play('g' + i, { y: -40, o: 0 }, [[7, OK, { y: 0, o: 1 }, 400, 60 - i * 200]]);
  });
  sc.play('h2', { o: 0 }, [[6, '@back', { o: 1 }, 10], [7, OK, { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[7, OK, { o: 1 }, 260]]);
  sc.play('kn', { rz: -32 }, [[6, '@back', { rz: 32 }, 460, 100]]); sc.play('t2', {}, [[6, '@back', { o: 0 }, 10, -160]]); sc.play('t1', { o: 0 }, [[6, '@back', { o: 1 }, 10, -160]]);
  sc.play('v2a', {}, [[6, '@back', { o: 0 }, 10, -160]]); sc.play('v2b', { o: 0 }, [[6, '@back', { o: 1 }, 10, -160]]); sc.play('v1a', {}, [[6, '@back', { o: 0 }, 10, -160]]); sc.play('v1b', { o: 0 }, [[6, '@back', { o: 1 }, 10, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Rollback'], ['The way back to the last', 'version that worked'], { on: 6, wait: '@rollback+800' }, '@way', 104) + t.promise(92, 400, [['Stop the harm in one second', '@stop'], ['Go back', '@back'], ['Clean up what stays behind', '@clean']], 7) };
  };
})();
