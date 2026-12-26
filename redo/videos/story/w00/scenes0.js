/* Step 1, the opening in three parts: a customer on the sofa, the phone with one question and three answers, and behind the scene a road with a fork: one way leads to a guess, the other way to the help page. Three pieces of that road are missing: facts, tools and tests. When they are in, the answer is right.
   The three answers are real (qwen3.5:4b), the app is an example. */
(function () {
  var k = KIT, S = k.S, t = k.studio, VAL = ['$17', '1%', 'No fee', '$17'], PART = [['Facts', 'The help page with the fee'], ['Tools', 'Your code reads the bill'], ['Tests', 'Each change is checked']], sc;
  // the panel has the shape of its topic: a road with a fork, seen from above. The left way goes to a guess. The right way goes to the help page, but three pieces of the road are missing: facts, tools and tests. When they are in, the question takes the right way
  var L0 = 812, R0 = 1192, YB = 554, PH = 76;      // the middle of the left way and of the right way, the road across, the height of one piece
  var panel = function (B, T) {
    var d = T.d, y = B.y + 90, m = B.x + B.w / 2, W = 30, e = y + 136, yr = e + 12 + 3 * PH, sw = 1.6, PW = 208, px = B.x + B.w - PW;
    var road = d.shape('M' + (L0 - W) + ' ' + (y + 60) + 'V' + (YB + W - 44) + 'a44 44 0 0 0 44 44H' + (m - W - 14) + 'a14 14 0 0 1 14 14V' + (B.y + 600) + 'H' + (m + W) + 'V' + (YB + W + 14) + 'a14 14 0 0 1 14-14H' + (R0 + W - 44) + 'a44 44 0 0 0 44-44V' + yr + 'H' + (R0 - W) + 'V' + (YB - W - 14) + 'a14 14 0 0 1-14 14H' + (L0 + W + 14) + 'a14 14 0 0 1-14-14V' + (y + 60) + 'Z', d.c.mid, sw) + d.line('M' + L0 + ' ' + (y + 130) + 'V' + (YB - 18) + 'a18 18 0 0 0 18 18H' + (R0 - 18) + 'a18 18 0 0 0 18-18V' + (yr + 8) + 'M' + m + ' ' + (YB + 14) + 'V' + (B.y + 580), '#fff', 3, '14 12');
    var sign = function (id, fill, c, sg) { return T.g(id, T.svg(T.box(B.x, y, PW, 124, 10, fill, 1.6) + [12, PW - 12].map(function (q) { return d.disc(B.x + q, y + 12, 3, '#fff', 1.1) + d.disc(B.x + q, y + 112, 3, '#fff', 1.1); }).join('')) + T.t(B.x + 24, y + 14, 'A guess', 22, { b: 1, c: c })); };
    return T.top('h1', '', 'The model only guesses', T.CLAY) + T.top('h1b', '', 'The model only guesses') + T.top('h2', '', 'An answer, not a guess')
      + T.svg(road + T.box(R0 - W, y + 60, 2 * W, e + 12 - y - 60, 0, d.c.mid, sw)) + sign('s0', d.c.clay, T.CLAY) + sign('s1', d.c.pale, T.MUT)
      + VAL.map(function (q, i) { return T.g('v' + i, T.t(B.x + 24, y + 46, q, 50, { b: 2, c: T.CLAY, lh: 1.15 })); }).join('')
      + T.svg(d.sheet(px, y, PW, 124, '#fff', 24)) + T.g('ok', T.svg(d.sheet(px, y, PW, 124, d.c.green, 24) + T.tick(px + PW - 40, y + 78, 19))) + T.t(px + 24, y + 14, 'Help page', 22, { b: 1 }) + T.g('n1', T.svg(d.text(px + 24, y + 60, PW - 60, 3, 18, 5))) + T.g('v4', T.t(px + 24, y + 46, '$12', 50, { b: 2, c: '#23614A', lh: 1.15 }))
      + PART.map(function (q, i) { var v = e + 12 + i * PH, tx = 854, tw = R0 - W - 16 - tx, o = { w: tw, al: 'right' };
        return T.g('q' + i, T.svg('<rect x="' + (R0 - W) + '" y="' + (v + 5) + '" width="' + 2 * W + '" height="' + (PH - 10) + '" fill="none" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>') + T.row(tx, v, PH, 'No ' + q[0].toLowerCase(), 23, Object.assign({ c: T.MUT }, o)))
          + T.g('p' + i, T.svg(T.box(R0 - W, v, 2 * W, PH, 0, '#8FB0E6', sw) + d.line('M' + R0 + ' ' + (v + 14) + 'v' + (PH - 28), '#fff', 3, '14 12')) + T.t(tx, v + 7, q[0], 25, Object.assign({ b: 2 }, o)) + T.t(tx, v + 40, q[1], 21, Object.assign({ c: T.MUT }, o)), R0, v + PH / 2); }).join('')
      + T.bar('qu', m - 128, B.y + 580, 256, 52, 'What is the late fee?', { fill: '#fff', b: 1, z: 23, mid: 1, r: 14, sw: 1.6 }) + T.g('go', T.svg(d.disc(L0, 306, 21, d.c.deep, 1.6)) + T.row(L0 - 20, 286, 40, '?', 27, { b: 2, c: '#fff', w: 40, al: 'center' }), L0, 306);
  };
  sc = k.scr({ id: 'z1', pair: 'cu1-sofa', clean: 1, open: 1, big: { x: 0 }, tag: 'Customer', app: 'Chat helper', size: 20, sad: [5, '@wrong'], three: [5, '@real'], off: [7, '@engineering'], cue: { want: ['$12', [5, '@twelve']], got: ['1%, no fee, $17', [5, '@wrong']] }, panel: panel,
    chat: [{ me: ['What is the late fee?'], on: [1, '@what'] }, { it: ['1 percent.'], think: [2, '@ai'], on: [2, '@one'] }, { me: ['What is the late fee?'], on: [3, '@question'] }, { it: ['No fee at all.'], think: [3, '@again'], on: [3, '@no'] }, { me: ['What is the late fee?'], on: [4, '@one'] }, { it: ['17 dollars.'], think: [4, '@time'], on: [4, '@seventeen'] }] });
  sc.play('h1', {}, [[7, '@engineering', { o: 0 }, 200]]); sc.play('h1b', { o: 0 }, [[7, '@engineering', { o: 1 }, 200], [7, '@facts', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@facts', { o: 1 }, 260, -180]]);
  // the guess changes three times more
  var AT = ['@only', '@guesses', '@know']; VAL.forEach(function (q, i) { sc.play('v' + i, i ? { y: -16, o: 0 } : {}, (i ? [[6, AT[i - 1], { y: 0, o: 1 }, 200, -130]] : []).concat(i < 3 ? [[6, AT[i], { y: 16, o: 0 }, 130]] : [[7, '@turn', { o: 0 }, 160]])); });
  sc.play('v4', { y: -16, o: 0 }, [[7, '@answer', { y: 0, o: 1 }, 260]]); sc.play('ok', { o: 0 }, [[7, '@answer', { o: 1 }, 300]]); sc.play('n1', {}, [[7, '@answer', { o: 0 }, 160]]); sc.play('s0', {}, [[7, '@turn', { o: 0 }, 200]]); sc.play('s1', { o: 0 }, [[7, '@turn', { o: 1 }, 200]]);
  // the question stands on the left way. It goes back to the fork, and when the road is complete it takes the right way
  sc.play('go', {}, [[7, '@facts', { y: YB - 306 }, 420, 500], [7, '@facts', { x: 1002 - L0 }, 360, 60], [7, '@turn', { x: R0 - L0 }, 360, 200], [7, '@turn', { y: 0 }, 620, -170]]);
  PART.forEach(function (q, i) { var w = ['@facts', '@tools', '@tests'][i]; sc.play('q' + i, {}, [[7, w, { o: 0 }, 160]]); sc.play('p' + i, { in: 1 }, [[7, w, {}, 300, 0]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['AI', 'engineering'], ['The work around the model:', 'it turns a guess into an answer'], { on: 7, wait: '@engineering+300' }, '@work', 92) + t.promise(92, 452, [['Each part of this work', '@each'], ['What it does', '@does'], ['Which part you need first', '@which']], 8) };
  };
})();
