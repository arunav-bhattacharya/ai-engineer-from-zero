/* Step 1, the opening in three parts: a customer in a cafe, the phone with a wrong amount, and behind the scene the way from the question up to the answer. With no steps the ball jumps and falls back, again and again. Then three steps with a small result on each fill the way, and the ball goes up over them.
   The counts are the runs of the lesson (qwen3.5:4b): 1 of 100 direct answers, 16 of 20 with steps. 975 is one of the direct answers. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, H = 80, PITCH = 94, STEP = [['The bill', '$1,240'], ['Less two payments', '$760'], ['With the late fee', '$790']], LOST = [0, 1, 2, 3, 4], R = 17;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 130, at = function (n) { return y + (4 - n) * PITCH; }, bx = x + w - 34, by = at(0) + H / 2;      // row 0 = the question, 4 = the answer
    var ball = function (id, c) { return T.g(id, T.svg('<circle cx="' + bx + '" cy="' + by + '" r="' + R + '" fill="' + T.BLUE + '" stroke="' + T.INK + '" stroke-width="1.3"/><circle id="' + T.id(id + 'c') + '" cx="' + bx + '" cy="' + by + '" r="' + R + '" fill="#B24A31" stroke="' + T.INK + '" stroke-width="1.3"/>')); };
    var dash = function (n) { return T.g('d' + n, T.svg('<rect x="' + x + '" y="' + at(n) + '" width="' + w + '" height="' + H + '" rx="13" fill="none" stroke="' + T.CLAY + '" stroke-width="2" stroke-dasharray="9 7"/>') + T.row(x + 20, at(n), H, 'No room for step ' + n, 23, { c: T.CLAY })); };
    return T.top('h1', '1', 'of 100 answers is right') + T.top('h2', '', 'No room for steps', T.CLAY) + T.top('h3', '16', 'of 20 answers are right')
      + [1, 2, 3].map(dash).join('')
      + T.bar('a', x, at(4), w, H, '', { fill: '#F3F6FB', z: 25, b: 1, r: 13 }) + T.bar('a2', x, at(4), w, H, '', { fill: '#CFE8DF', r: 13 }) + T.row(x + 18, at(4), H, 'Answer', 25, { b: 1 }) + T.g('v1', T.row(x + w - 184, at(4), H, '$975', 25, { w: 114, al: 'right', b: 2, c: T.CLAY })) + T.g('v2', T.row(x + w - 184, at(4), H, '$790', 25, { w: 114, al: 'right', b: 2 }))
      + STEP.map(function (q, i) { return T.bar('s' + (i + 1), x, at(i + 1), w, H, q[0], { fill: '#C6D9F6', z: 23, r: 13, mid: 0 }).replace(/<\/div>$/, T.row(x + w - 184, at(i + 1), H, q[1], 24, { w: 114, al: 'right', b: 2 }) + '</div>'); }).join('')
      + T.bar('q', x, at(0), w, H, 'Question', { fill: '#DCE5F2', z: 25, b: 1, r: 13 }) + LOST.map(function (i) { return ball('l' + i); }).join('') + ball('b');
  };
  sc = k.scr({ id: 'j1', pair: 'cu1-cafe', clean: 1, tag: 'Customer', app: 'Bill app', sad: [3, '@wrong'], three: [4, '@test'], off: [7, '@chain'], panel: panel,
    chat: [{ me: ['How much do', 'I still owe?'], on: [1, '@how'] }, { from: 'Bill app', it: ['You owe $975.'], think: [2, '@model'], on: [2, '@nine'] }, { bad: 'Wrong', on: [3, '@wrong'] }, { ok: 'Right: $790', on: [3, '@seven'] }] });
  sc.play('h1', {}, [[5, '@room', { o: 0 }, 160, 300]]); sc.play('h2', { o: 0 }, [[5, '@room', { o: 1 }, 260, 100], [6, '@most', { o: 0 }, 160, 300]]); sc.play('h3', { o: 0 }, [[6, '@most', { o: 1 }, 260, 100]]);
  // one try with no steps: up, not far enough, and down on the floor of the gap
  LOST.forEach(function (i) { sc.play('l' + i, { o: 0 }, [[4, '@question', { o: 1 }, 40, 100 - i * 560], [4, '@question', { x: -20 - i * 34, y: -2.5 * PITCH + i * 14 }, 400], [4, '@question', { x: -40 - i * 66, y: -(H / 2 + R + 1) }, 380], [6, '@wrote', { o: 0 }, 200, 300]]); sc.fade('l' + i + 'c', 0, [[4, '@question', 1, 220, -440 - i * 560]]); });
  [1, 2, 3].forEach(function (n, i) { sc.play('d' + n, { o: 0 }, [[5, '@room', { o: 1 }, 280, 200 - i * 200], [6, '@steps', { o: 0 }, 200, 300 - i * 300]]); sc.play('s' + n, { y: 16, o: 0 }, [[6, '@steps', { y: 0, o: 1 }, 340, 200 - i * 300]].concat([[7, '@steps', { x: 8 }, 220, 100 - i * 180], [7, '@steps', { x: 0 }, 260]])); });
  sc.fade('bc', 0, []); sc.play('b', {}, [1, 2, 3, 4].map(function (n) { return [6, '@most', { y: -n * PITCH, x: n === 4 ? 0 : 0 }, 330, n === 1 ? 500 : 0]; }));
  sc.play('v1', {}, [[6, '@wrote', { o: 0 }, 200]]); sc.play('v2', { o: 0 }, [[6, '@right', { o: 1 }, 260]]); sc.play('a2', { o: 0 }, [[6, '@right', { o: 1 }, 260]]); sc.play('a', {}, []);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Chain of', 'thought'], ['Steps that a model writes', 'before its answer'], { on: 7, wait: '@chain+300' }, '@steps', 104) + t.promise(92, 452, [['Why steps help', '@help'], ['What they cost', '@cost'], ['When not to trust them', '@trust']], 8) };
  };
})();
