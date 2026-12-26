/* Step 1, the opening in three parts: a manager in a hotel room, the video call on the phone with the shared app of the developer, and behind the scene the plan of the demo. The first scene does not start, the two minutes go, and all three scenes stay unseen.
   At the title each scene gets its moment, and a second plan lies below them. */
(function () {
  var k = KIT, S = k.S, t = k.studio, SC = [['One good run', 'At 10 seconds'], ['A safe no', 'At 1 minute'], ['The numbers', 'The last 20 seconds']], H = 114, STEP = 126, sc;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 126, py = y + 3 * STEP + 4;
    var row = function (id, i, c, s, col, sign) { var v = y + i * STEP; return T.g(id, T.svg(T.box(x, v, w, H, 14, c, 1.3) + '<circle cx="' + (x + 42) + '" cy="' + (v + H / 2) + '" r="23" fill="#FFFFFF" stroke="#24345A" stroke-width="1.2"/>' + (sign ? T[sign](x + w - 38, v + H / 2, 17) : '')) + T.row(x + 19, v + H / 2 - 23, 46, i + 1, 24, { w: 46, al: 'center', b: 2 }) + T.t(x + 84, v + 24, SC[i][0], 27, { b: 2 }) + T.t(x + 84, v + 65, s, 22, { c: col || T.MUT }), x + w / 2, v + H / 2); };
    return T.top('h0', '', 'Three scenes to show') + ['1', '2'].map(function (n) { return T.top('n' + n, n, n === '1' ? 'minute is gone' : 'minutes are gone', T.CLAY); }).join('') + T.top('h1', '0', 'scenes seen', T.CLAY) + T.top('h2', '', 'A plan for the demo')
      + SC.map(function (q, i) { return row('a' + i, i, i ? '#F3F6FB' : '#DCE5F2', i ? 'Not shown yet' : 'Waits for the answer') + row('b' + i, i, '#F6D5CB', 'Not seen', T.CLAY, 'cross') + row('g' + i, i, '#CFE8DF', q[1], '#23614A', 'tick'); }).join('')
      + T.svg(T.dash(x, py, w, 96, 14)) + T.g('p0', T.row(x + 14, py, 96, 'No second plan', 24, { w: w - 28, al: 'center', c: T.MUT }))
      + T.g('p1', T.svg(T.box(x, py, w, 96, 14, '#C6D9F6', 1.5) + '<circle cx="' + (x + 42) + '" cy="' + (py + 48) + '" r="23" fill="' + T.BLUE + '"/><path d="M' + (x + 35) + ' ' + (py + 36) + 'l18 12l-18 12z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>') + T.t(x + 84, py + 16, 'If it breaks', 25, { b: 2 }) + T.t(x + 84, py + 54, 'Play the recording', 22, { c: '#33445F' }), x + w / 2, py + 48);
  };
  // the call: the two people, and the shared window of the app. The ring turns and turns, and no answer comes
  var body = function (b, T) {
    var x = b.x - 4, w = b.w + 8, y = b.y + 122, h = b.y + b.h - y, cx = x + w / 2, ry = y + 176, st = function (id, s, c) { return T.g(id, T.t(x, y + 230, s, 23, { b: 1, c: c, w: w, al: 'center' })); };
    return T.call(b, 'Live demo', '00:10', { at: ['00:10', '01:00', '02:00'] }) + T.video({ x: x, y: b.y + 6, w: w }, ['Zoe', 'cu23'], ['Developer', 'Manager'], { talk: 1 })
      + T.win('sh', x, y, w, h, 'Bill helper', {}, T.g('hi', T.t(x + 16, y + 60, 'Hello.', 26, { b: 2 }) + T.t(x + 16, y + 98, 'Ask me about', 23) + T.t(x + 16, y + 128, 'your bill.', 23)) + T.g('qu', T.svg(T.box(x + 12, y + 50, w - 24, 78, 12, '#C6D9F6', 1.2)) + T.t(x + 28, y + 59, 'How much is', 23, { b: 1 }) + T.t(x + 28, y + 89, 'the late fee?', 23, { b: 1 }))
        + T.g('ri', T.svg('<circle cx="' + cx + '" cy="' + ry + '" r="28" fill="none" stroke="#DCE5F2" stroke-width="8"/>') + T.g('ra', T.svg('<path d="M' + cx + ' ' + (ry - 28) + 'a28 28 0 0 1 28 28" fill="none" stroke="' + T.BLUE + '" stroke-width="8" stroke-linecap="round"/>'), cx, ry)) + st('s0', 'It thinks ...', T.MUT) + st('s1', 'No answer yet', T.CLAY) + st('s2', 'It starts again', T.MUT) + st('s3', 'Still no answer', T.CLAY))
      + T.g('en', T.svg(T.box(x, y, w, h, 13, '#DCE5F2', 1.4) + T.cross(cx, y + 110, 28)) + T.t(x, y + 158, 'The call is over', 25, { b: 1, w: w, al: 'center' }) + T.t(x, y + 196, 'You saw nothing', 22, { c: T.CLAY, b: 1, w: w, al: 'center' }), cx, y + h / 2);
  };
  sc = k.scr({ id: 'd1', pair: 'cu10-hotel', clean: 1, tag: 'Manager', field: false, sad: [2, '@no'], three: [3, '@start'], off: [6, '@demo'], ray: [1, '@manager'], body: body, panel: panel });
  [['ct0', null, [3, '@search']], ['ct1', [3, '@search'], [3, '@minutes']], ['ct2', [3, '@minutes'], [4, '@next']], ['ckx', [4, '@next'], null]].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1][0], q[1][1], { o: 1 }, 10]] : []).concat(q[2] ? [[q[2][0], q[2][1], { o: 0 }, 10]] : [])); });
  sc.play('talk1', { o: 0 }, [[1, '@manager', { o: 1 }, 200], [2, '@laptop', { o: 0 }, 200]]); sc.play('talk0', { o: 0 }, [[2, '@laptop', { o: 1 }, 200], [4, '@manager', { o: 0 }, 200]]);
  sc.play('hi', {}, [[2, '@ask', { o: 0 }, 160]]); sc.play('qu', { in: 1 }, [[2, '@ask', {}, 300, -140]]); sc.play('ri', { o: 0 }, [[2, '@question', { o: 1 }, 220]]);
  // the ring: x: 0 keeps it at its place and gives the turn a soft start and a soft end
  sc.play('ra', { x: 0, rz: 0 }, [[2, '@question', { x: 0, rz: 720 }, 2100], [3, '@you', { x: 0, rz: 2160 }, 4200], [4, '@then', { x: 0, rz: 2880 }, 1700]]);
  [['s0', [2, '@question'], [2, '@no']], ['s1', [2, '@no'], [3, '@start']], ['s2', [3, '@start'], [3, '@minutes']], ['s3', [3, '@minutes'], [4, '@next']]].forEach(function (q) { sc.play(q[0], { o: 0 }, [[q[1][0], q[1][1], { o: 1 }, 200, -120], [q[2][0], q[2][1], { o: 0 }, 120]]); });
  sc.play('sh', {}, [[4, '@next', { o: 0 }, 160]]); sc.play('en', { s: .94, o: 0 }, [[4, '@next', { s: 1, o: 1 }, 300, -100]]);
  sc.play('h0', {}, [[3, '@search', { o: 0 }, 10]]); sc.play('n1', { o: 0 }, [[3, '@search', { o: 1 }, 10], [3, '@minutes', { o: 0 }, 10]]); sc.play('n2', { o: 0 }, [[3, '@minutes', { o: 1 }, 10], [4, '@nothing', { o: 0 }, 180, 180]]);
  sc.play('h1', { o: 0 }, [[4, '@nothing', { o: 1 }, 260], [6, '@demo', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[6, '@demo', { o: 1 }, 260]]);
  SC.forEach(function (q, i) {
    var bad = i ? [4, '@next', 160, i * 420] : [3, '@fault', 160, 0], ok = [6, ['@show', '@say', '@do'][i]];
    sc.play('a' + i, {}, [[bad[0], bad[1], { o: 0 }, 160, -bad[3]]]); sc.play('b' + i, { o: 0 }, [[bad[0], bad[1], { o: 1 }, 260, 120 - bad[3]], [ok[0], ok[1], { o: 0 }, 160]]); sc.play('g' + i, { o: 0 }, [[ok[0], ok[1], { o: 1 }, 260, -120]]);
  });
  sc.play('p0', { o: 0 }, [[5, '@live', { o: 1 }, 300], [6, '@when', { o: 0 }, 160]]); sc.play('p1', { y: 14, o: 0 }, [[6, '@when', { y: 0, o: 1 }, 320, -160], [7, '@second', { s: 1.04 }, 240], [7, '@plan', { s: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Demo', 'notes'], ['What you show, what you say,', 'and what you do when it breaks'], { on: 6, wait: '@demo+800' }, '@show', 104) + t.promise(92, 474, [['Choose the scenes', '@choose'], ['Record them with a script', '@record'], ['Prepare a second plan', '@prepare']], 7) };
  };
})();
