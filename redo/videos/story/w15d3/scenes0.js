/* Step 1, the opening in three parts: a customer in her armchair with her phone, the phone with the wrong day, and behind the scene the checker as a scale with a dial from No to Yes. The plan of the helper comes first, then it lies on the pan, the needle says yes to the wrong day, and only then the plan goes to the customer and into the phone.
   At the title the checker is tested: a known wrong plan lies on it as a test weight, the needle says no, and then the repaired plan goes through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, PH = 84, sc;
  // the panel has the shape of its topic: the checker is a scale with a pan and a round dial from No to Yes. The plan lies on the pan and then goes down to the customer. At the title a known test weight lies on it
  var panel = function (B, T) {
    var d = T.d, C = d.c, x = B.x, y = B.y, w = 452, cx = x + w / 2, cy = y + 328, R = 92, pw = 330, px = cx - pw / 2, ti = function (a, r) { var u = a * Math.PI / 180; return [cx + r * Math.sin(u), cy - r * Math.cos(u)]; };
    var words = function (id, v, a, day, c) { return T.g(id + 't', T.row(px + 20, v, PH, a, 22.5, { c: c }) + T.row(px + pw - 200, v, PH, day, 32, { b: 2, c: c, w: 178, al: 'right' })); };
    var plan = function (id, v, day, f, c) { return T.g(id, T.svg(d.sheet(px, v, pw, PH, f, 18)) + words(id, v, 'Payment plan', day, c), cx, v + PH / 2); };
    var arc = function (id, a, z, f) { return T.g(id, T.svg(d.wedge(cx, cy, R - 15, a / 360, z / 360, f))); };
    return T.top('g1', '', 'The plan of the AI helper') + T.top('g2', '', 'It can fail again', T.CLAY) + T.top('h1', '', 'A checker reads the plan') + T.top('h2', '', 'The checker is wrong too', T.CLAY) + T.top('h3', '', 'A checker with a test')
      + plan('p0', y + 94, 'the 5th', '#FFFFFF') + plan('p1', y + 510, 'the 5th', C.clay, T.CLAY) + plan('p2', y + 510, 'the 12th', C.green)
      + T.g('p3', T.svg(T.box(cx - 26, y + 88, 52, 14, 7, C.mid, 1.6) + T.box(cx - 13, y + 101, 26, 10, 0, C.mid, 1.4) + d.shape('M' + (px + 26) + ' ' + (y + 110) + 'H' + (px + pw - 26) + 'L' + (px + pw - 6) + ' ' + (y + 178) + 'H' + (px + 6) + 'Z', C.clay, 1.6)) + T.row(px + 38, y + 110, 68, 'Test plan', 24, { c: T.CLAY }) + T.row(px + pw - 200, y + 110, 68, 'the 5th', 36, { b: 2, c: T.CLAY, w: 162, al: 'right' }), cx, y + 178)
      // the scale: pan, neck, housing, dial
      + T.g('sa', T.svg(T.box(cx - 34, y + 192, 68, 22, 0, C.mid, 1.6) + d.shape('M' + (cx - 186) + ' ' + (y + 178) + 'H' + (cx + 186) + 'C' + (cx + 180) + ' ' + (y + 194) + ' ' + (cx + 150) + ' ' + (y + 200) + ' ' + (cx + 110) + ' ' + (y + 200) + 'H' + (cx - 110) + 'C' + (cx - 150) + ' ' + (y + 200) + ' ' + (cx - 180) + ' ' + (y + 194) + ' ' + (cx - 186) + ' ' + (y + 178) + 'Z', C.mid, 1.7)
        + [x + 34, x + w - 78].map(function (q) { return T.box(q, y + 480, 44, 10, 3, C.ink, 0); }).join('') + d.shape('M' + (cx - 160) + ' ' + (y + 212) + 'H' + (cx + 160) + 'Q' + (cx + 178) + ' ' + (y + 212) + ' ' + (cx + 182) + ' ' + (y + 230) + 'L' + (x + w) + ' ' + (y + 466) + 'Q' + (x + w) + ' ' + (y + 482) + ' ' + (x + w - 14) + ' ' + (y + 482) + 'H' + (x + 14) + 'Q' + x + ' ' + (y + 482) + ' ' + x + ' ' + (y + 466) + 'L' + (cx - 182) + ' ' + (y + 230) + 'Q' + (cx - 178) + ' ' + (y + 212) + ' ' + (cx - 160) + ' ' + (y + 212) + 'Z', C.blue, 1.8)
        + d.line('M' + (x + 10) + ' ' + (y + 432) + 'H' + (x + w - 10), 0, 1.2) + d.disc(cx, cy, R + 8, C.mid, 1.7) + d.disc(cx, cy, R, '#fff', 1.4)))
      + arc('v1', 8, 112, C.green) + arc('v2', 8, 112, C.clay) + arc('v3', -112, -8, C.clay) + arc('v4', 8, 112, C.green)
      + T.g('sb', T.svg(d.many(29, function (i) { var a = -112 + i * 8, m = i % 7 ? 6 : 12, p = ti(a, R - 3), q = ti(a, R - 3 - m); return d.line('M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1), 0, 1.2); }))
      + T.row(cx - 74, cy + 2, 40, 'No', 28, { b: 2, w: 52, al: 'center' }) + T.row(cx + 20, cy + 2, 40, 'Yes', 28, { b: 2, w: 56, al: 'center' })
      + T.g('nd', T.svg(d.shape('M' + (cx - 4) + ' ' + (cy + 12) + 'L' + (cx - 1.2) + ' ' + (cy - R + 14) + 'h2.4L' + (cx + 4) + ' ' + (cy + 12) + 'Z', C.ink, 1)), cx, cy) + T.svg(d.disc(cx, cy, 8, C.ink, 0) + d.disc(cx, cy, 2.6, '#fff', 0)))
      + T.g('sc', T.row(x + 24, y + 436, 42, 'Checker', 27, { b: 2 })) + [['c0', 'Compares each number'], ['c1', 'Nobody tested it', T.CLAY], ['c2', 'Tested', C.ok]].map(function (q) { return T.g(q[0], T.row(x + w - 264, y + 436, 42, q[1], 22, { w: 240, al: 'right', c: q[2], b: q[2] ? 1 : 0 })); }).join('')
      // the tray of the customer
      + T.g('tr', T.svg(d.shape('M' + (px - 26) + ' ' + (y + 548) + 'h12v48h' + (pw + 28) + 'v-48h12V' + (y + 632) + 'H' + (px - 26) + 'Z', C.blue, 1.7)) + T.row(px, y + 596, 36, 'To the customer', 22, { b: 1, w: pw, al: 'center' }));
  };
  var DN = 416, HID = 206;
  sc = k.scr({ id: 'c1', open: 1, pair: 'cu5-window', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [4, '@wrong'], three: [2, '@helper'], off: [6, '@test'], cue: { want: ['From the 12th on', [1, '@twelfth']], got: ['The 5th', [2, '@fifth']] }, panel: panel,
    chat: [{ from: 'Bill app', it: ['Your payment', 'came back.'], on: [1, '@bank'] }, { me: ['Please not before', 'the 12th.'], on: [1, '@my'] }, { from: 'AI helper', it: ['Your new payment:', 'on the 5th.'], think: [4, '@so'], on: [4, '@gets'] }, { bad: 'The wrong day', on: [4, '@wrong'] }] });
  var NO = { o: 0 }, ON = { o: 1 };
  // the plan goes behind the checker and comes out below it. Its words are not there while it is behind
  sc.play('g1', {}, [[2, '@fail', NO, 140]]); sc.play('g2', NO, [[2, '@fail', ON, 260, -160], [3, '@checker', NO, 140]]);
  ['sa', 'sb', 'sc', 'tr'].forEach(function (q) { sc.play(q, NO, [[3, '@checker', ON, 300]]); });
  sc.play('nd', {}, [[3, '@compares', { rz: -14 }, 260], [3, '@compares', { rz: 10 }, 320, -270], [3, '@yes', { rz: 60 }, 420, 100], [6, '@test', { rz: 0 }, 260], [6, '@checker', { rz: -60 }, 420, 60], [7, '@use', { rz: 60 }, 420, 0]]);
  sc.play('p0', { in: 1 }, [[2, '@plans', {}, 320], [4, '@so', { y: HID }, 420], [4, '@so', NO, 10, -430]]); sc.fade('p0t', 1, [[4, '@so', 0, 140, -40]]);
  sc.play('p1', { y: HID - DN, o: 0 }, [[4, '@so', ON, 10, -430], [4, '@so', { y: 0 }, 560, -440], [6, '@test', NO, 200, -100]]); sc.fade('p1t', 0, [[4, '@so', 1, 200, -760]]);
  sc.play('v1', NO, [[3, '@yes', ON, 260, -160], [5, '@wrong', NO, 140]]); sc.play('v2', NO, [[5, '@wrong', ON, 260, -160], [6, '@test', NO, 140]]);
  sc.play('c0', NO, [[3, '@compares', ON, 260], [5, '@nobody', NO, 140]]); sc.play('c1', NO, [[5, '@nobody', ON, 260, -160], [6, '@checker', NO, 140]]); sc.play('c2', NO, [[6, '@checker', ON, 260, -160]]);
  sc.play('p3', { y: -18, o: 0 }, [[6, '@test', { y: 0, o: 1 }, 320, -200], [7, '@use', NO, 200, 400]]); sc.play('v3', NO, [[6, '@checker', ON, 260, -160], [7, '@use', NO, 140]]); sc.play('v4', NO, [[7, '@use', ON, 260, -160]]);
  sc.play('p2', { y: HID - DN, o: 0 }, [[7, '@use', ON, 10, -300], [7, '@use', { y: 0 }, 640, -310]]); sc.fade('p2t', 0, [[7, '@use', 1, 200, -640]]);
  sc.play('h1', NO, [[3, '@checker', ON, 280, -160], [5, '@checker', NO, 140]]); sc.play('h2', NO, [[5, '@checker', ON, 280, -160], [6, '@checker', NO, 140]]); sc.play('h3', NO, [[6, '@checker', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Test the', 'checker'], ['Only then let it', 'repair the work'], { on: 6, wait: '@test+800' }, '@checker', 104) + t.promise(92, 462, [['Write a checker', '@write'], ['Count its mistakes', '@count'], ['Use it for repairs', '@use']], 7) };
  };
})();
