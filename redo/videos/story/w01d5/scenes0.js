/* Step 1, the opening in three parts: Nina at her desk, the window with the AI chat, and behind the scene a floor plan: two rooms with a closed wall between them, the AI model and her test. She carries each error and each guess from one side to the other.
   At the title, two doors open in the wall: the requests and the results go round without her, and the test gets green. One request to delete files comes through too, and a limit closes the door. */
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
  // the panel is a floor plan from above: the AI model in the upper room, the test in the lower room, WL = the wall between them. Each room has its own door at the left: there Nina carries the texts in and out
  var MY = 290, TY = 484, RED = '#F6D5CB', GREEN = '#CFE8DF';
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, h = 536, G = 12, R = x + w, WL = y + h / 2 - G / 2, r1 = y + G, r2 = WL + G, rh = WL - r1, end = y + h - G, cx = x + w / 2, LX = x + 84, RX = x + 246;
    var room = function (v, f) { return T.box(x + G, v, w - 2 * G, rh, 0, f, 1.4); }, gap = function (a, b) { return T.box(a, WL - 1, b - a, G + 2, 0, '#fff', 0) + d.line('M' + a + ' ' + WL + 'v' + G + 'M' + b + ' ' + WL + 'v' + G); };
    // a door with two leaves in the wall between the rooms (up = it opens into the upper room), and a door with one leaf in the wall at the left
    var leaf = function (a, b, up) { var q = (b - a) / 2, v = up ? WL : WL + G, z = up ? -1 : 1; return d.line('M' + (a + q) + ' ' + v + 'A' + q + ' ' + q + ' 0 0 ' + (up ? 0 : 1) + ' ' + a + ' ' + (v + z * q) + 'M' + (a + q) + ' ' + v + 'A' + q + ' ' + q + ' 0 0 ' + (up ? 1 : 0) + ' ' + b + ' ' + (v + z * q), '#8EA3C6', 1.3) + d.line('M' + a + ' ' + v + 'v' + z * q + 'M' + b + ' ' + v + 'v' + z * q, 0, 3); };
    var side = function (v) { return T.box(x - 1, v, G + 2, 68, 0, '#fff', 0) + d.line('M' + x + ' ' + v + 'h' + G + 'M' + x + ' ' + (v + 68) + 'h' + G) + d.line('M' + (x + G) + ' ' + (v + 68) + 'A68 68 0 0 0 ' + (x + G + 68) + ' ' + v, '#8EA3C6', 1.3) + d.line('M' + (x + G) + ' ' + v + 'h68', 0, 3); };
    var pane = function (a, b, ww, hh) { return T.box(a, b, ww, hh, 0, '#fff', 1.4) + (ww > hh ? d.line('M' + a + ' ' + (b + hh / 2) + 'h' + ww, 0, 1.1) : d.line('M' + (a + ww / 2) + ' ' + b + 'v' + hh, 0, 1.1)); };
    var desk = function (v, up) { return d.disc(R - 55, up ? v + 53 : v - 13, 12, '#fff', 1.3) + T.box(R - 96, v, 82, 40, 2, '#fff', 1.3) + T.box(R - 72, v + 9, 34, 22, 2, d.c.mid, 1.2); };
    var note = function (id, u, v, s, f, c, nw) { nw = nw || 112; return T.g(id, T.svg(T.box(u - nw / 2, v, nw, 48, 5, f, 1.4)) + T.row(u - nw / 2, v, 48, s, 23, { w: nw, al: 'center', b: 1, c: c }), u, v + 24); };
    var line = function (id, v, s, c) { return T.g(id, T.t(x + 30, v, s, 21, { c: c || T.MUT, b: c ? 1 : 0 })); };
    return T.top('h1', '', 'Two separate places') + T.top('h2', '', 'One loop')
      + T.svg(T.box(x, y, w, h, 0, T.INK, 1.4) + room(r1, d.c.blue) + room(r2, d.c.pale)) + T.g('tr', T.svg(room(r2, RED))) + T.g('tg', T.svg(room(r2, GREEN)))
      + T.svg(pane(x + 60, y, 110, G) + pane(x + 60, end, 110, G) + pane(R - G, y + 120, G, 90) + pane(R - G, r2 + 62, G, 90) + side(r1 + 84) + side(TY - 10) + desk(r1 + 2, 1) + desk(end - 42, 0))
      + T.g('ra', T.svg(gap(x + 24, x + 144) + gap(x + 166, x + 326) + leaf(x + 24, x + 144, 1) + leaf(x + 166, x + 326, 0)))
      + T.g('no', T.svg(T.cross(cx, WL + G / 2, 17)) + T.t(x, WL - 44, 'No way between them', 23, { w: w, al: 'center', b: 1 }) + T.t(x, r2 + 16, 'You carry each text', 21, { w: w, al: 'center', c: T.MUT }))
      + T.t(x + 30, r1 + 14, 'AI model', 26, { b: 2 }) + line('m0', r1 + 50, 'Answers in the chat') + line('m1', r1 + 50, 'Cannot see your code', T.CLAY) + line('m2', r1 + 50, 'Asks for the next test')
      + T.t(x + 30, end - 78, 'Your test', 26, { b: 2 }) + line('t0', end - 42, 'On your computer') + T.g('t1', T.t(x + 30, end - 42, '1 failed', 21, { c: T.CLAY, b: 1 }) + T.svg(T.cross(x + 174, end - 61, 16))) + T.g('t2', T.t(x + 30, end - 42, 'All passed', 21, { c: '#2F7D55', b: 1 }) + T.svg(T.tick(x + 174, end - 61, 16)))
      + note('r', RX, MY, 'Run test', T.BLUE, '#fff') + note('o', LX, TY, 'Result', '#fff') + note('e', cx, TY, 'Error', RED) + note('g', cx, TY, 'Guess', '#C6D9F6') + note('x', RX, MY, 'Delete files', RED, T.CLAY, 150)
      + T.g('li', T.svg(T.box(x, WL - 24, w, 60, 5, T.BLUE, 1.4)) + T.row(x + 24, WL - 24, 60, 'Limit: 5 turns, no deletes', 24, { c: '#fff', b: 1 }));
  };
  sc = k.scr({ id: 'g1', open: 1, pair: 'nina-office', clean: 1, title: 'AI chat', tag: 'Nina, developer', sad: [4, '@hour'], three: [0], off: [5, '@agent'], cue: { want: ['The reason at once', [1, '@reason']], got: ['1 hour, still red', [4, '@hour']] }, ray: [1, '@ask'],
    x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, end: { x: -100, y: 0, s: 1 }, panel: panel,
    chat: [{ it: ['Hello, Nina.', 'How can I help?'], on: [0, 0] }, { me: ['Why is my', 'test red?'], on: [1, '@ask'] }, { it: ['Maybe the date?'], think: [2, '@see'], on: [2, '@guess'] }, { me: ['Still red. Here is', 'the next error.'], on: [3, '@copy'] }, { it: ['Maybe the fee?'], on: [4, '@back'] }, { bad: '1 hour is gone', on: [4, '@hour'] }] });
  var OUT = { x: -300, y: -210 }, HOME = { x: 0, y: 0 }, DOOR = { x: -190, y: 0 };      // DOOR = outside, in front of the door of the lower room
  sc.fade('tr', 0, [[1, '@red', 1], [5, '@runs', 0, 300, -500]]); sc.fade('t0', 1, [[1, '@red', 0, 160]]); sc.fade('t1', 0, [[1, '@red', 1, 260, -160], [5, '@runs', 0, 200, -400]]); sc.fade('tg', 0, [[5, '@runs', 1, 300, -300]]); sc.fade('t2', 0, [[5, '@runs', 1, 260, -600]]);
  sc.play('e', { o: 0 }, [[1, '@ask', { o: 1 }, 160, 700], [1, '@ask', DOOR, 300, 450], [1, '@ask', OUT, 400, 150], [1, '@ask', { o: 0 }, 140, -260], [2, '@chat', HOME, 60], [3, '@copy', { o: 1 }, 160, 700], [3, '@copy', DOOR, 300, 450], [3, '@copy', OUT, 400, 150], [3, '@copy', { o: 0 }, 140, -260], [4, '@back', HOME, 60], [4, '@carry', { o: 1 }, 120], [4, '@carry', DOOR, 300, -150], [4, '@carry', OUT, 400, -450], [4, '@carry', { o: 0 }, 140, -860]]);
  sc.play('g', Object.assign({ o: 0 }, OUT), [[3, '@try', { o: 1 }, 160, 200], [3, '@try', DOOR, 400], [3, '@try', HOME, 300, -400], [3, '@still', { o: 0 }, 160], [3, '@copy', OUT, 60], [4, '@forth', { o: 1 }, 140], [4, '@forth', DOOR, 400, -150], [4, '@forth', HOME, 300, -550], [4, '@carry', { o: 0 }, 140, 60]]);
  sc.fade('no', 1, [[5, '@agent', 0, 200]]); sc.fade('m0', 1, [[2, '@cannot', 0, 160]]); sc.fade('m1', 0, [[2, '@cannot', 1, 260, -160], [5, '@program', 0, 160]]); sc.fade('m2', 0, [[5, '@program', 1, 260, -160]]);
  sc.play('h1', {}, [[5, '@agent', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@agent', { o: 1 }, 300, -200]]); sc.play('ra', { o: 0 }, [[5, '@program', { o: 1 }, 400], [7, '@control', { o: 0 }, 200, 100]]);
  // round on the rail: a request goes down at the right, a result goes up at the left
  var DOWN = TY - MY, turn = function (b, w, lead, way, ms) { return [[b, w, { o: 1 }, 60, lead], [b, w, { y: way }, ms, lead - 60], [b, w, { o: 0 }, 60, lead - 60 - ms], [b, w, { y: 0 }, 60, lead - 130 - ms]]; }, R = turn(5, '@asks', 0, DOWN, 1000), U = turn(5, '@runs', -600, -DOWN, 1000), i;
  for (i = 0; i < 3; i++) { R = R.concat(turn(6, '@goes', -i * 1150, DOWN, 900)); U = U.concat(turn(6, '@goes', -500 - i * 1150, -DOWN, 900)); }
  sc.play('r', { o: 0 }, R); sc.play('o', { o: 0 }, U);
  sc.play('x', { o: 0 }, [[6, '@allow', { o: 1 }, 160, 500], [6, '@allow', { y: DOWN }, 700, 300], [7, '@control', { y: 0 }, 420, 500]]);
  sc.play('li', { in: 1 }, [[7, '@control', {}, 320, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Agent'], ['The AI model asks,', 'and the program does it'], { on: 5, wait: '@agent+650' }, '@asks', 104) + t.promise(92, 400, [['How the loop works', '@works'], ['How to give it tools', '@tools'], ['How to keep control', '@control']], 7) };
  };
})();
