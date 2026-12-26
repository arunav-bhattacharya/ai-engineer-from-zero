/* Step 1, the opening in three parts: a customer on the sofa, the phone with one question and three answers, and behind the scene the model that only guesses. Three places are empty: facts, tools and tests. When they are full, the answer is right.
   The three answers are real (qwen3.5:4b), the app is an example. */
(function () {
  var k = KIT, S = k.S, t = k.studio, VAL = ['$17', '1%', 'No fee', '$17'], PART = [['Facts', 'The help page with the fee'], ['Tools', 'Your code reads the bill'], ['Tests', 'Each change is checked']], H = 84, STEP = 94, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, dash = function (v) { return '<path d="' + T.box(x, v, w, H, 13, '').match(/d="([^"]+)"/)[1] + '" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>'; };
    var big = function (id, s, c) { return T.g(id, T.t(x + 22, y + 58, s, 78, { b: 2, c: c, lh: 1.15 })); };
    return T.top('h1', '', 'The model only guesses', T.CLAY) + T.top('h2', '', 'An answer, not a guess')
      + T.svg(T.box(x, y, w, 194, 16, '#F6D5CB', 1.3)) + T.g('ok', T.svg(T.box(x, y, w, 194, 16, '#CFE8DF', 1.3) + T.tick(x + w - 56, y + 104, 30))) + T.g('n1', T.t(x + 24, y + 20, 'The late fee, a guess', 22, { c: T.CLAY, b: 1 })) + T.g('n2', T.t(x + 24, y + 20, 'The late fee, from your facts', 22, { c: '#23614A', b: 1 }))
      + VAL.map(function (q, i) { return big('v' + i, q, T.CLAY); }).join('') + big('v4', '$12', '#23614A')
      + PART.map(function (q, i) { var v = y + 206 + i * STEP; return T.g('q' + i, T.svg(dash(v)) + T.row(x + 22, v, H, 'No ' + q[0].toLowerCase(), 23, { c: T.MUT })) + T.g('p' + i, T.svg(T.box(x, v, w, H, 13, '#C6D9F6', 1.2)) + T.t(x + 22, v + 11, q[0], 25, { b: 2 }) + T.t(x + 22, v + 46, q[1], 21, { c: T.MUT })); }).join('');
  };
  sc = k.scr({ id: 'z1', pair: 'cu1-sofa', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Bill app', sad: [5, '@wrong'], three: [5, '@real'], off: [7, '@engineering'], panel: panel,
    chat: [{ me: ['What is the', 'late fee?'], on: [1, '@what'] }, { from: 'Chat helper', it: ['1 percent.'], think: [2, '@ai'], on: [2, '@one'] }, { it: ['No fee at all.'], think: [3, '@asks'], on: [3, '@no'] }, { it: ['17 dollars.'], think: [4, '@one'], on: [4, '@seventeen'] }, { bad: 'All three wrong', on: [5, '@wrong'] }] });
  sc.play('h1', {}, [[7, '@facts', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@facts', { o: 1 }, 260, -180]]);
  // the guess changes three times more
  var AT = ['@only', '@guesses', '@know']; VAL.forEach(function (q, i) { sc.play('v' + i, i ? { y: -16, o: 0 } : {}, (i ? [[6, AT[i - 1], { y: 0, o: 1 }, 200, -130]] : []).concat(i < 3 ? [[6, AT[i], { y: 16, o: 0 }, 130]] : [[7, '@turn', { o: 0 }, 160]])); });
  sc.play('v4', { y: -16, o: 0 }, [[7, '@turn', { y: 0, o: 1 }, 260, -180]]); sc.play('ok', { o: 0 }, [[7, '@turn', { o: 1 }, 300]]); sc.play('n1', {}, [[7, '@turn', { o: 0 }, 160]]); sc.play('n2', { o: 0 }, [[7, '@turn', { o: 1 }, 260, -180]]);
  PART.forEach(function (q, i) { var w = ['@facts', '@tools', '@tests'][i]; sc.play('q' + i, {}, [[7, w, { o: 0 }, 160]]); sc.play('p' + i, { in: 1 }, [[7, w, {}, 300, -60]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['AI', 'engineering'], ['The work around the model:', 'it turns a guess into an answer'], { on: 7, wait: '@engineering+300' }, '@work', 92) + t.promise(92, 452, [['Each part of this work', '@each'], ['What it does', '@does'], ['Which part you need first', '@which']], 8) };
  };
})();
