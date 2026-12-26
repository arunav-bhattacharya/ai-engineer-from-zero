/* Step 1, the opening in three parts: Nina at her desk, the window with the AI chat, and behind the scene two blocks with no way between them: the AI model and her test. She carries each error and each guess from one side to the other.
   At the title, a rail joins the two blocks: the requests and the results go round without her, and the test gets green. One block falls off the rail, and a limit closes it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;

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
  var MY = 166, TY = 560, H = 94, RED = '#F6D5CB', GREEN = '#CFE8DF', PART = '#DCE5F2';
  var panel = function (B, T) {
    var x = B.x + 24, w = B.w - 48, cx = x + w / 2, RX = B.x + B.w - 92, LX = B.x + 92, plate = function (y, f) { return T.svg(T.box(x, y, w, H, 13, f, 1.4)); }, word = function (y, a, s, c) { return T.t(x + 20, y + 13, a, 26, { b: 2 }) + T.t(x + 20, y + 50, s, 21, { c: c || T.MUT }); };
    var note = function (id, u, y, s, f, c, nw) { nw = nw || 136; return T.g(id, T.svg(T.box(u - nw / 2, y, nw, 48, 12, f, 1.4)) + T.row(u - nw / 2, y, 48, s, 23, { w: nw, al: 'center', b: 1, c: c }), u, y + 24); };
    var rail = '<path d="M' + LX + ' ' + (MY + 60) + 'V' + (TY + 30) + 'M' + RX + ' ' + (MY + 60) + 'V' + (TY + 30) + '" stroke="' + T.INK + '" stroke-width="13"/><path d="M' + LX + ' ' + (MY + 60) + 'V' + (TY + 30) + 'M' + RX + ' ' + (MY + 60) + 'V' + (TY + 30) + '" stroke="#A9BFE0" stroke-width="10"/>';
    return T.top('h1', '', 'Two separate places') + T.top('h2', '', 'One loop')
      + T.g('no', T.svg(T.cross(cx, 372, 17)) + T.t(x, 402, 'No way between them', 23, { w: w, al: 'center', b: 1 }) + T.t(x, 434, 'You carry each text', 21, { w: w, al: 'center', c: T.MUT }))
      + T.g('ra', T.svg(rail)) + note('r', RX, MY + 24, 'Run test', T.BLUE, '#fff') + note('o', LX, TY + 20, 'Result', '#F3F6FB')
      + plate(MY, '#C6D9F6') + T.t(x + 20, MY + 13, 'AI model', 26, { b: 2 }) + T.g('m0', T.t(x + 20, MY + 50, 'Answers in the chat', 21, { c: T.MUT })) + T.g('m1', T.t(x + 20, MY + 50, 'Cannot see your code', 21, { c: T.CLAY, b: 1 })) + T.g('m2', T.t(x + 20, MY + 50, 'Asks for the next test', 21, { c: T.MUT }))
      + plate(TY, PART) + T.g('tr', plate(TY, RED)) + T.g('tg', plate(TY, GREEN)) + T.t(x + 20, TY + 13, 'Your test', 26, { b: 2 }) + T.g('t0', T.t(x + 20, TY + 50, 'Runs on your computer', 21, { c: T.MUT })) + T.g('t1', T.t(x + 20, TY + 50, '1 failed', 21, { c: T.CLAY, b: 1 }) + T.svg(T.cross(x + w - 34, TY + H / 2, 16))) + T.g('t2', T.t(x + 20, TY + 50, 'All passed', 21, { c: '#2F7D55', b: 1 }) + T.svg(T.tick(x + w - 34, TY + H / 2, 16)))
      + note('e', cx, TY - 58, 'Error', RED) + note('g', cx, TY - 58, 'Guess', '#C6D9F6') + note('x', cx, TY - 56, 'Delete files', RED, T.CLAY, 180)
      + T.g('li', T.svg(T.box(x, 366, w, 62, 13, T.BLUE, 1.4)) + T.row(x + 20, 366, 62, 'Limit: 10 rounds', 25, { c: '#fff', b: 1 }));
  };
  sc = k.scr({ id: 'g1', pair: 'nina-office', clean: 1, title: 'AI chat', tag: 'Nina, developer', sad: [4, '@hour'], three: [0], off: [5, '@agent'], ray: [1, '@ask'],
    x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, end: { x: -100, y: 0, s: 1 }, panel: panel,
    chat: [{ it: ['Hello, Nina.', 'How can I help?'], on: [0, 0] }, { me: ['Why is my', 'test red?'], on: [1, '@ask'] }, { it: ['Maybe the date?'], think: [2, '@see'], on: [2, '@guess'] }, { me: ['Still red. Here is', 'the next error.'], on: [3, '@copy'] }, { it: ['Maybe the fee?'], on: [4, '@back'] }, { bad: '1 hour is gone', on: [4, '@hour'] }] });
  var OUT = { x: -300, y: -210 }, HOME = { x: 0, y: 0 };
  sc.fade('tr', 0, [[1, '@red', 1], [5, '@runs', 0, 300, -500]]); sc.fade('t0', 1, [[1, '@red', 0, 160]]); sc.fade('t1', 0, [[1, '@red', 1, 260, -160], [5, '@runs', 0, 200, -400]]); sc.fade('tg', 0, [[5, '@runs', 1, 300, -300]]); sc.fade('t2', 0, [[5, '@runs', 1, 260, -600]]);
  sc.play('e', { o: 0 }, [[1, '@ask', { o: 1 }, 160, 700], [1, '@ask', OUT, 700, 450], [1, '@ask', { o: 0 }, 140, -260], [2, '@chat', HOME, 60], [3, '@copy', { o: 1 }, 160, 700], [3, '@copy', OUT, 700, 450], [3, '@copy', { o: 0 }, 140, -260], [4, '@back', HOME, 60], [4, '@carry', { o: 1 }, 120], [4, '@carry', OUT, 700, -150], [4, '@carry', { o: 0 }, 140, -860]]);
  sc.play('g', Object.assign({ o: 0 }, OUT), [[3, '@try', { o: 1 }, 160, 200], [3, '@try', HOME, 700], [3, '@still', { o: 0 }, 160], [3, '@copy', OUT, 60], [4, '@forth', { o: 1 }, 140], [4, '@forth', HOME, 700, -150], [4, '@carry', { o: 0 }, 140, 60]]);
  sc.fade('no', 1, [[5, '@agent', 0, 200]]); sc.fade('m0', 1, [[2, '@cannot', 0, 160]]); sc.fade('m1', 0, [[2, '@cannot', 1, 260, -160], [5, '@program', 0, 160]]); sc.fade('m2', 0, [[5, '@program', 1, 260, -160]]);
  sc.play('h1', {}, [[5, '@agent', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@agent', { o: 1 }, 300, -200]]); sc.play('ra', { o: 0 }, [[5, '@program', { o: 1 }, 400]]);
  // round on the rail: a request goes down at the right, a result goes up at the left
  var DOWN = TY - MY, turn = function (b, w, lead, way, ms) { return [[b, w, { o: 1 }, 60, lead], [b, w, { y: way }, ms, lead - 60], [b, w, { o: 0 }, 60, lead - 60 - ms], [b, w, { y: 0 }, 60, lead - 130 - ms]]; }, R = turn(5, '@asks', 0, DOWN, 1000), U = turn(5, '@runs', -600, -DOWN, 1000), i;
  for (i = 0; i < 3; i++) { R = R.concat(turn(6, '@goes', -i * 1150, DOWN, 900)); U = U.concat(turn(6, '@goes', -500 - i * 1150, -DOWN, 900)); }
  sc.play('r', { o: 0 }, R); sc.play('o', { o: 0 }, U);
  sc.play('x', { y: -(TY - MY) + 80, x: -83, o: 0 }, [[6, '@allow', { o: 1 }, 120, 500], [6, '@allow', { y: -190 }, 380, 350], [6, '@allow', { x: 0, y: 0, r: 0 }, 460, -80], [6, '@allow', { y: -8 }, 90, -560], [6, '@allow', { y: 0 }, 90, -660]]);
  sc.play('li', { in: 1 }, [[7, '@control', {}, 320, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Agent'], ['The AI model asks,', 'and the program does it'], { on: 5, wait: '@agent+650' }, '@asks', 104) + t.promise(92, 400, [['How the loop works', '@works'], ['How to give it tools', '@tools'], ['How to keep control', '@control']], 7) };
  };
})();
