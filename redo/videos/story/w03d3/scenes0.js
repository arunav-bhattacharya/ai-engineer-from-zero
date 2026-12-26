/* Step 1, the opening in three parts: a customer in a workshop, the phone with a chat that stays empty, and behind the scene the server and the phone. The words were ready at once, but a gate keeps them in the server.
   At the end the gate goes up and the words go over one by one. Then the line breaks, and the last one is missing. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  k.SIGN.browser = '<rect x="-9" y="-8" width="18" height="16" rx="3" fill="#DCE5F4" stroke="#2C4273" stroke-width="1.6"/><path d="M-9,-3 H9 M-6,-5.500 h.1 M-3,-5.500 h.1" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/>';      // the sign of a browser, for the steps 10, 11 and 18
  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  // ---- the opening
  var H = 74, sc, WORDS = ['Clear the room', 'Cover the floor', 'Tape the edges', 'Paint the walls', 'Open a window'];
  var panel = function (B, T) {
    var x = B.x + 16, w = 200, x2 = B.x + B.w - 16 - w, y = B.y + 178, h = 5 * H + 12, col = function (u, s) { return T.row(u + 20, B.y + 124, 44, s, 22, { b: 1, w: w - 40, al: 'center' }) + T.svg(T.box(u, y, w, h, 14, '#F3F6FB', 1.5)); };
    return T.top('h1', '', 'Ready, but kept back') + T.top('h2', '', 'Each piece goes at once') + T.top('h3', '', 'Half an answer') + T.top('h4', '', 'A complete answer')
      + col(x, 'Your server') + col(x2, 'The phone') + T.g('gate', T.svg(T.box(x + w + 5, y - 6, 10, h + 12, 5, T.BLUE, 0)))
      + T.g('lost', T.svg(T.box(x2 + 8, y + 8 + 4 * H, w - 16, H - 10, 11, '#F6D5CB', 1.2)) + T.row(x2 + 8, y + 8 + 4 * H, H - 10, 'missing', 21, { c: T.CLAY, b: 1, w: w - 16, al: 'center' }))
      + WORDS.map(function (q, i) { return T.g('w' + i, T.bar('b' + i, x + 8, y + 8 + i * H, w - 16, H - 10, '', { fill: '#C6D9F6' }) + T.bar('c' + i, x + 8, y + 8 + i * H, w - 16, H - 10, '', { fill: i < 4 ? '#CFE8DF' : '#F6D5CB' }) + (i < 4 ? '' : T.bar('ok', x + 8, y + 8 + i * H, w - 16, H - 10, '', { fill: '#CFE8DF' })) + T.row(x + 8, y + 8 + i * H, H - 10, q, 21.5, { w: w - 16, al: 'center' })); }).join('')
      + T.bar('kept', B.x + 16, B.y + 572, B.w - 32, 44, 'The screen stays empty for 6 seconds', { fill: '#F6D5CB', z: 21 }) + T.bar('line', B.x + 16, B.y + 572, B.w - 32, 44, 'The line breaks: no error', { fill: '#F6D5CB', z: 21 }) + T.bar('mark', B.x + 16, B.y + 572, B.w - 32, 44, 'The end mark came', { fill: '#CFE8DF', z: 21 }) + T.bar('fast', B.x + 16, B.y + 572, B.w - 32, 44, 'The first words come at once', { fill: '#CFE8DF', z: 21 });
  };
  sc = k.scr({ id: 'f1', pair: 'cu4-workshop', clean: 1, tag: 'Customer', app: 'Paint shop', sad: [3, '@thinks'], three: [4, '@model'], off: [5, '@streaming'], panel: panel,
    chat: [{ me: ['How do I paint', 'the baby’s room?'], on: [1, '@question'] }, { from: 'Paint shop', it: ['...'], think: [1, '@nothing'], on: [9, '@never'] }, { bad: '6 seconds', on: [2, '@six'] }, { me: ['Is it broken?'], on: [3, '@broken'] }] });
  WORDS.forEach(function (q, i) {
    sc.play('w' + i, { in: 1 }, [[4, '@first', {}, 320, -i * 240], i < 4 ? [5, '@each', { x: 220 }, 620, -i * 480] : [7, '@complete', { x: 220 }, 620, 500]]);
    sc.fade('c' + i, 0, i < 4 ? [[5, '@each', 1, 260, -i * 480 - 380]] : [[6, '@break', 1], [7, '@complete', 0, 200, 600]]);
  });
  sc.fade('ok', 0, [[7, '@complete', 1, 260, 100]]);
  sc.play('gate', {}, [[5, '@app', { y: -24, o: 0 }, 420]]); sc.play('lost', { o: 0 }, [[6, '@half', { o: 1 }], [7, '@complete', { o: 0 }, 200, 400]]);
  sc.play('kept', { in: 1 }, [[4, '@kept', {}], [5, '@app', { o: 0 }, 200]]); sc.play('fast', { in: 1 }, [[5, '@shows', {}], [6, '@break', { o: 0 }, 180, 60]]);
  sc.play('line', { in: 1 }, [[6, '@break', {}, 320, -180], [7, '@complete', { o: 0 }, 180, 300]]); sc.play('mark', { in: 1 }, [[7, '@complete', {}, 320, 60]]);
  sc.play('h1', {}, [[5, '@app', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[5, '@app', { o: 1 }, 260, -200], [6, '@half', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[6, '@half', { o: 1 }, 260, -200], [7, '@complete', { o: 0 }, 180, 300]]); sc.play('h4', { o: 0 }, [[7, '@complete', { o: 1 }, 260, 60]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Streaming'], ['Each piece of the answer,', 'as soon as it is ready'], { on: 5, wait: '@streaming+650' }, '@shows', 104) + t.promise(92, 400, [['Turn a stream on', '@turn'], ['Find what holds it back', '@find'], ['Check for the end', '@check']], 7) };
  };
})();
