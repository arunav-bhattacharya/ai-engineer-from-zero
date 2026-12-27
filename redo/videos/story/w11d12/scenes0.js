/* Step 1, the opening in three parts: Nora speaks on the phone in her living room, the phone shows her call with the spoken words in quotes, and behind the scene a tape recorder with the clean sentence of the agent on its display. Its speaker has a hundred holes: one is the money that she means, eighty dollars and thirty-three cents, and all hundred are the amount of the agent.
   At the title the agent reads the amount back, and one hole stays. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, i;
  // the panel has the shape of its topic: a tape recorder. Two reels with the sound of the voice between them, a display with the text of the agent, and a speaker with one hundred holes: one hole is the money that Nora means, all hundred are the amount of the agent
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 94, ry = y + 82, RX = [x + 92, x + w - 92], ty = y + 170, px = x + 22, pw = w - 44, dy = y + 246, gy = y + 400, HX = function (c) { return x + 36 + c * (w - 72) / 19; }, HY = function (r) { return gy + 14 + r * 25; };
    var reel = function (id, X, full) { return T.svg(d.disc(X, ry, 68, '#fff', 1.6)) + T.g(id, T.svg(d.disc(X, ry, full, '#8FB0E6', 1.3) + [0, 1, 2].map(function (q) { var a = q * 2 * Math.PI / 3 - Math.PI / 2; return d.disc(X + Math.cos(a) * 21, ry + Math.sin(a) * 21, 10, '#fff', 1.3); }).join('') + d.disc(X, ry, 6, d.c.ink, 0)), X, ry); };
    var wave = d.many(13, function (q) { var h = [10, 22, 38, 56, 30, 64, 44, 70, 36, 54, 26, 16, 8][q]; return d.line('M' + (x + w / 2 - 48 + q * 8) + ' ' + (ry - h / 2) + 'v' + h, d.c.deep, 3.6); });
    var hole = function (r, c, f) { return d.disc(HX(c), HY(r), 7.6, f, 1.1); }, set = function (i, f) { var o = ''; for (var c = 0; c < 10; c++) if (i || c) o += hole(i % 5, c + (i > 4 ? 10 : 0), f); return o; }, grid = '', hot = ''; for (i = 0; i < 10; i++) { grid += set(i, '#fff'); hot += T.g('r' + i, T.svg(set(i, '#D9806B'))); }
    var ok = function (id, X, s) { return T.g(id, T.svg(T.tick(X + 10, dy + 112, 10)) + T.row(X + 27, dy + 96, 32, s, 21, { c: '#23614A', b: 1 })); }, page = function (f) { return T.svg(T.box(px, dy, pw, 138, 6, f, 1.4)); };
    return T.top('hw', '', 'The text of the agent') + T.top('h0', '', 'Which amount?') + T.top('h1', '100', 'times too much', T.CLAY) + T.top('h3', '100', 'times too much') + T.top('h2', '', 'It reads the amount back')
      + T.svg(T.box(x + 40, y + 526, 64, 12, 0, d.c.mid, 1.5) + T.box(x + w - 104, y + 526, 64, 12, 0, d.c.mid, 1.5) + T.box(x, y, w, 528, 18, d.c.blue, 1.8) + [[14, 14], [w - 14, 14], [14, 514], [w - 14, 514]].map(function (q) { return d.disc(x + q[0], y + q[1], 3.4, '#fff', 1.1); }).join('') + T.box(x + w / 2 - 60, ry - 44, 120, 88, 6, '#fff', 1.4) + wave)
      + reel('ra', RX[0], 56) + reel('rb', RX[1], 44)
      // the tape runs down from the left reel, over the head, and up to the right reel
      + T.svg(d.line('M' + (RX[0] - 56) + ' ' + ry + 'V' + (ty - 8) + 'a8 8 0 0 0 8 8H' + (RX[1] + 36) + 'a8 8 0 0 0 8-8V' + ry, 0, 2.2) + T.box(x + w / 2 - 30, ty - 10, 60, 16, 3, d.c.ink, 0) + [RX[0] - 46, RX[1] + 34].map(function (q) { return d.disc(q, ty - 9, 7, '#fff', 1.4); }).join(''))
      + T.svg(T.box(px, y + 188, pw, 46, 6, d.c.pale, 1.3)) + T.g('nm', T.svg(T.box(px, y + 188, pw, 46, 6, d.c.green, 1.3)) + T.row(px + 16, y + 188, 46, 'Nora means', 23) + T.row(px + pw - 156, y + 188, 46, '$80.33', 30, { b: 2, w: 140, al: 'right' })) + T.g('q2', T.svg(T.box(px, y + 188, pw, 46, 6, d.c.green, 1.3) + T.tick(px + pw - 26, y + 211, 12)) + T.row(px + 16, y + 188, 46, 'Nora: “Yes, that is right.”', 24, { b: 1 }))
      + page('#fff') + T.g('cl', T.t(px + 16, dy + 10, 'The agent writes', 21, { c: T.MUT }) + T.t(px + 16, dy + 44, '“Pay the bill: $8,033.00”', 32, { b: 2 })) + ok('c1', px + 16, 'Clean sentence') + ok('c2', px + 206, 'It looks perfect')
      + T.g('ag', page(d.c.clay) + T.t(px + 16, dy + 10, 'The agent writes', 21, { c: T.CLAY }) + T.t(px + 16, dy + 42, '$8,033', 66, { b: 2, c: T.CLAY, lh: 1.15 }), x + w / 2, dy + 69) + T.g('q1', page(d.c.green) + T.t(px + 16, dy + 10, 'The agent says', 21, { c: T.MUT }) + T.t(px + 16, dy + 42, '“$80.33,<br>is this right?”', 32, { b: 2, lh: 1.2 }))
      + T.svg(grid) + hot + T.g('one', T.svg(hole(0, 0, d.c.ok)), HX(0), HY(0));
  };
  // a phone call: her phone is at her ear, so no words of the agent stand there to read, and no amount
  var body = function (b, T) {
    return T.call(b, 'Voice agent', '00:21') + T.wave(b.x, b.y - 2, b.w, [[1, '@voice', 1000], [1, '@pay', 1100, 1], [2, '@eighty', 1300, 1], [5, '@quick', 1200]])
      + T.says('s1', b.x, b.y + 56, b.w, 'Agent', ['Hello, Nora.']) + T.says('s2', b.x, b.y + 135, b.w, 'Nora', ['I want to pay', 'a bill.'], { me: 1 }) + T.says('s3', b.x, b.y + 241, b.w, 'Nora', ['Eighty', 'thirty-three.'], { me: 1 }) + T.says('s4', b.x, b.y + 347, b.w, 'Agent', ['Do I pay it now?']);
  };
  sc = k.scr({ id: 'k1', pair: 'cu11-phone', clean: 1, open: 1, tag: 'Nora, customer', field: false, body: body, ray: [1, '@calls'], sad: [4, '@but'], three: [3, '@writes'], off: [6, '@voice'], cue: { want: ['$80.33', [2, '@eighty']], got: ['$8,033', [4, '@eight']] }, panel: panel });
  sc.play('s1', { in: 1 }, [[1, '@voice', {}, 300]]); sc.play('s2', { in: 1 }, [[1, '@pay', {}, 300]]); sc.play('s3', { in: 1 }, [[2, '@eighty', {}, 300]]); sc.play('s4', { in: 1 }, [[5, '@quick', {}, 300]]);
  // the clean sentence of the agent, before the amount is wrong
  ['cl', 'c1', 'c2'].forEach(function (q, i) { sc.play(q, i ? { o: 0 } : {}, (i ? [[3, i === 1 ? '@sentence' : '@perfect', { o: 1 }, 320]] : []).concat([[4, '@but', { o: 0 }, 180]])); });
  sc.play('hw', {}, [[4, '@but', { o: 0 }, 160]]); sc.play('nm', { o: 0 }, [[4, '@but', { o: 1 }, 320, -200], [6, '@answer', { o: 0 }, 200, -200]]); sc.play('ag', { o: 0 }, [[4, '@amount', { o: 1 }, 320], [5, '@yes', { s: 1.02 }, 180], [5, '@yes', { s: 1 }, 220], [6, '@speaks', { o: 0 }, 200, 100]]);
  for (i = 0; i < 10; i++) sc.play('r' + i, { o: 0 }, [[4, '@eight', { o: 1 }, 200, -300 - i * 170], [6, '@hears', { o: 0 }, 200, -(9 - i) * 60]]);
  sc.play('one', { s: .4, o: 0 }, [[4, '@but', { s: 1, o: 1 }, 320, -500], [6, '@speaks', { s: 1.35 }, 300, 300]]);
  sc.play('q1', { o: 0 }, [[6, '@speaks', { o: 1 }, 340, -300]]); sc.play('q2', { o: 0 }, [[6, '@answer', { o: 1 }, 340, -200]]);
  // the reels turn while somebody speaks
  ['ra', 'rb'].forEach(function (q) { sc.turn(q, [[3, '@writes', 3], [6, '@speaks', 1]]); });
  sc.play('h0', { o: 0 }, [[4, '@but', { o: 1 }, 260, -170], [5, '@hundred', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@hundred', { o: 1 }, 260, -170], [6, '@voice', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@voice', { o: 1 }, 160], [6, '@speaks', { o: 0 }, 160, 150]]); sc.play('h2', { o: 0 }, [[6, '@speaks', { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Voice', 'agent'], ['It hears a person', 'and speaks the answer'], { on: 6, wait: '@voice+800' }, '@hears', 116) + t.promise(92, 474, [['How it works', '@works'], ['Why numbers go wrong', '@why'], ['How to stop a wrong payment', '@stop']], 7) };
  };
})();
