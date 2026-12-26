// An interview as a video call: tiles with faces, a clock, spoken words in quotes, and the note of the interviewer in the panel.
/* Step 1, the opening in three parts: Zoe in a library, the video call of a job interview on her laptop, and behind the scene her minute, a box with a lower edge. History, tools and an old project fill it, and the risk finds no place: it stays below the edge and turns to clay.
   Under it stands the note of the interviewer, which Zoe cannot see. At the title the same minute holds four short moves, the risk stands in it, and the note gets good. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, B3 = [['History', '20 s', '@history'], ['Three tools', '40 s', '@tools'], ['Old project', '60 s', '@project']], M4 = ['What it is', 'Why it matters', 'One number', 'The risk'], Y = 122, IN = 288, LW = IN + 16, CL = ['1:00', '0:40', '0:20', '0:00'];
  var body = function (b, T) {
    var y = b.y + 118;
    return CL.map(function (q, i) { return T.time('c' + i, b, q, { bad: i === 3 }); }).join('') + T.video(b, ['cu2', 'Zoe'], ['Interviewer', 'Zoe'], { talk: 1 })
      + T.says('q0', b.x, y, b.w, 'Interviewer', ['Hello, Zoe.', 'My first question:']) + T.says('q1', b.x, y, b.w, 'Interviewer', ['What is a semantic', 'cache?']) + T.says('a1', b.x, y + 106, b.w, 'Zoe', ['It has a long history ...'], { me: 1 }) + T.says('a2', b.x, y + 185, b.w, 'Zoe', ['There are three tools ...'], { me: 1 }) + T.says('a3', b.x, y + 264, b.w, 'Zoe', ['In an old project, we ...'], { me: 1 })
      + T.g('ov', T.svg(T.box(b.x, y + 343, b.w, 60, 12, '#F6D5CB', 1.2)) + T.row(b.x, y + 343, 60, 'The minute is over', 23, { c: T.CLAY, b: 1, w: b.w, al: 'center' }));
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + Y, ix = x + 12, iw = w - 24, low = y + LW, ny = low + 78, one = function (id, s, c) { return T.top(id, '', s, c); };
    return one('h1', 'Your one minute') + one('h2', 'The minute is full', T.CLAY) + one('h3', 'Four short moves')
      + T.svg(T.box(x, y, w, IN, 16, '#DCE5F2', 1.6) + T.dash(ix, low, iw, 64, 11)) + T.g('cl', T.row(x + 24, y + 62, 90, '60', 104, { b: 2, c: T.BLUE, w: w - 48, al: 'center' }) + T.t(x + 24, y + 172, 'seconds to answer', 24, { c: T.MUT, w: w - 48, al: 'center' })) + T.g('ed', T.svg(T.box(x, y + IN - 5, w, 10, 5, T.BLUE, 0)))
      + B3.map(function (q, i) { return T.bar('b' + i, ix, y + 12 + i * 89, iw, 81, q[0], { fill: '#FFFFFF', z: 26, b: 1, right: q[1], rc: T.MUT, rz: 22, rw: 60 }); }).join('')
      + M4.map(function (q, i) { return T.bar('m' + i, ix, y + 11 + i * 67, iw, 60, q, { fill: '#CFE8DF', z: 25, b: 1, right: '15 s', rc: '#2F6E50', rz: 22, rw: 60 }); }).join('')
      + T.bar('n0', ix, ny, iw, 108, '') + T.bar('n1', ix, ny, iw, 108, '', { fill: '#CFE8DF' }) + T.t(ix + 18, ny + 12, 'Note of the interviewer', 20.5, { c: T.MUT }) + T.g('nt', T.t(ix + 18, ny + 42, 'Knows the word,', 23, { b: 1 }) + T.g('nb', T.t(ix + 18, ny + 70, 'but not the risk', 23, { b: 1, c: T.CLAY })) + T.g('ng', T.t(ix + 18, ny + 70, 'and also the risk', 23, { b: 1, c: '#1F5B3E' })))
      + T.g('ri', T.bar('r0', ix, low, iw, 64, '', { fill: '#C6D9F6' }) + T.bar('r1', ix, low, iw, 64, '', { fill: '#F6D5CB' }) + T.row(ix + 18, low, 64, 'The risk', 25, { b: 1 }) + T.g('rn', T.row(ix + iw - 168, low, 64, 'No time left', 21, { c: T.CLAY, b: 1, w: 150, al: 'right' })) + T.g('rv', T.row(ix + iw - 168, low, 64, 'Never said', 21, { c: T.CLAY, b: 1, w: 150, al: 'right' })))
      + T.bar('st', ix, low, iw, 64, 'Then stop', { fill: '#CFE8DF', z: 25, b: 1, mid: 1 });
  };
  sc = k.scr({ id: 'm1', pair: 'zoe-library', clean: 1, title: 'Video call', tag: 'Zoe, developer', sad: [3, '@fit'], three: [0], off: [6, '@concept'], x: 420, wide: 322, panelWidth: 340, shift: { x: 96 }, big: { x: 0 }, fade: 600, ray: [0, ''], body: body, panel: panel });
  // the call: the clock, who speaks, and the spoken words
  [['c0', null, [2, '@history']], ['c1', [2, '@history'], [2, '@tools']], ['c2', [2, '@tools'], [3, '@over']], ['c3', [3, '@over'], null]].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1][0], q[1][1], { o: 1 }, 10, -900]] : []).concat(q[2] ? [[q[2][0], q[2][1], { o: 0 }, 10, -900]] : [])); });
  sc.play('q0', {}, [[1, '@what', { o: 0 }, 160, 160]]); sc.play('talk0', {}, [[2, '@history', { o: 0 }, 200]]); sc.play('talk1', { o: 0 }, [[2, '@history', { o: 1 }, 200], [3, '@over', { o: 0 }, 200]]);
  [['q1', 1, '@what'], ['a1', 2, '@history'], ['a2', 2, '@tools'], ['a3', 2, '@project'], ['ov', 3, '@over']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  // behind the scene: the minute gets full
  B3.forEach(function (q, i) { sc.play('b' + i, { y: -26, o: 0 }, [[2, q[2], { y: 0, o: 1 }, 440], [6, '@practice', { o: 0 }, 200, -i * 60]]); });
  sc.play('cl', {}, [[2, '@history', { o: 0 }, 200, 200]]);
  sc.play('ed', {}, [[3, '@over', { y: 4 }, 160], [3, '@over', { y: 0 }, 200, -160]]);
  sc.play('ri', { x: -30, o: 0 }, [[3, '@important', { x: 0, o: 1 }, 420], [5, '@risk', { x: 8 }, 160], [5, '@risk', { x: 0 }, 220, -160], [6, '@clear', { y: -(LW - 11 - 3 * 67) }, 700, 300], [6, '@answer', { o: 0 }, 160, -400]]);
  sc.fade('r1', 0, [[3, '@fit', 1, 260], [6, '@one', 0, 260]]); sc.play('rn', { o: 0 }, [[3, '@fit', { o: 1 }, 240], [5, '@never', { o: 0 }, 140]]); sc.play('rv', { o: 0 }, [[5, '@never', { o: 1 }, 240, -160], [6, '@practice', { o: 0 }, 160]]);
  sc.play('nt', { o: 0 }, [[4, '@knows', { o: 1 }, 240]]); sc.fade('n1', 0, [[7, '@four', 1, 300]]); sc.play('nb', { o: 0 }, [[4, '@but', { o: 1 }, 240], [7, '@four', { o: 0 }, 160]]); sc.play('ng', { o: 0 }, [[7, '@four', { o: 1 }, 240, -170]]);
  M4.forEach(function (q, i) { sc.play('m' + i, i === 3 ? { o: 0 } : { y: -20, o: 0 }, [i === 3 ? [6, '@answer', { o: 1 }, 160, -360] : [6, '@one', { y: 0, o: 1 }, 380, -i * 420]]); });
  sc.play('st', { o: 0 }, [[7, '@you', { o: 1 }, 300]]);
  sc.play('h1', {}, [[3, '@over', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@over', { o: 1 }, 240, -180], [6, '@practice', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@practice', { o: 1 }, 260, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Concept', 'drill'], ['One card, one minute,', 'one clear answer'], { on: 6, wait: '@concept+800' }, '@one', 104) + t.promise(92, 462, [['Answer in four moves', '@four'], ['Practice it', '@practice'], ['Find old facts', '@old']], 7) };
  };
})();
