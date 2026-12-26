/* Step 1, the opening in three parts: Nina at her desk, the window of her Mac with the message of Victor and the terminal, and behind the scene the two Macs. The script goes from the Mac of Victor to the Mac of Nina, but the library stays behind: it is in no file.
   At the title a uv project writes the library into a file, and then it comes to the Mac of Nina too. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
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
  // the window: the message of Victor, the terminal, and below it what Nina knows
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, tick = function (id, v, s) { return T.g(id, T.svg(T.box(x, v, w, 56, 12, '#CFE8DF', 1.2) + T.tick(x + 27, v + 28, 12)) + T.row(x + 50, v, 56, s, 22, { b: 1 })); };
    return T.t(x + 2, y, 'Message from Victor', 21, { c: T.MUT }) + T.svg(T.box(x, y + 32, w, 88, 16, '#E8EDF5', 0)) + T.t(x + 18, y + 44, 'My script sends<br>the payments.', 23, { lh: 1.35 })
      + T.svg(T.box(x, y + 144, w, 222, 14, '#141A24', 1.4) + '<path d="M' + x + ' ' + (y + 182) + 'V' + (y + 158) + 'a14 14 0 0 1 14 -14H' + (x + w - 14) + 'a14 14 0 0 1 14 14V' + (y + 182) + 'Z" fill="#273043"/>') + T.row(x + 18, y + 145, 36, 'Terminal', 20.5, { c: '#D9E1F0' })
      + T.g('cmd', T.row(x + 18, y + 194, 36, '$ python3 pay.py', 23, { c: '#fff' })) + T.g('err', T.t(x + 18, y + 236, 'No module named<br>“httpx”', 23, { c: '#F3B4A4', lh: 1.35 })) + T.g('stp', T.svg(T.cross(x + 31, y + 332, 12)) + T.row(x + 54, y + 314, 36, 'Stopped', 23, { c: '#F3B4A4', b: 1 }))
      + tick('runs', y + 390, 'It runs for Victor') + tick('same', y + 456, 'The same code');
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, V = [B.y + 122, B.y + 324], H = 188, sx = x + 14, sw = w - 28;
    var mac = function (i, s) { return T.svg(T.box(x, V[i], w, H, 15, '#EEF3FB', 1.4)) + T.row(x + 18, V[i] + 6, 42, s, 24, { b: 1 }); };
    var none = function (id, y, s, c, h) { return T.g(id, T.svg(T.dash(sx, y, sw, h || 58, 11, c === T.CLAY ? '#A03E28' : '')) + T.row(sx, y, h || 58, s, 23, { c: c, b: c === T.CLAY ? 1 : 0, w: sw, al: 'center' })); };
    var fy = B.y + 526;
    return T.top('h0', '', 'Two Macs') + T.top('h1', '', 'Not the same', T.CLAY) + T.top('h2', '', 'uv writes it down')
      + mac(0, 'Mac of Victor') + mac(1, 'Mac of Nina')
      + T.bar('p0', sx, V[0] + 52, sw, 56, 'pay.py', { fill: '#C6D9F6', z: 25, b: 1 }) + T.g('rn', T.svg(T.tick(sx + sw - 28, V[0] + 80, 13)))
      + none('q0', V[0] + 116, 'And what else?', T.MUT) + none('q1', V[1] + 116, 'A library is missing', T.CLAY)
      + T.bar('l0', sx, V[0] + 116, sw, 58, 'httpx', { fill: '#CFE8DF', z: 25, b: 1, right: 'By hand', rz: 21, rc: '#23614A' })
      + none('f0', fy, 'No project file', T.MUT, 88)
      + T.g('fw', T.svg(T.box(x, fy, w, 88, 15, '#F6D5CB', 1.4)) + T.row(x, fy + 8, 38, 'The file of the project', 22, { c: T.CLAY, w: w, al: 'center' }) + T.row(x, fy + 42, 38, 'No file says httpx', 25, { b: 2, c: T.CLAY, w: w, al: 'center' }))
      + T.g('fu', T.svg(T.box(x, fy, w, 88, 15, T.BLUE, 1.4)) + T.row(x, fy + 8, 38, 'uv project', 23, { c: '#fff', w: w, al: 'center' })) + T.g('fl', T.row(x, fy + 42, 38, 'Needs: httpx', 27, { b: 2, c: '#fff', w: w, al: 'center' }))
      + T.bar('l1', sx, V[1] + 116, sw, 58, 'httpx', { fill: '#CFE8DF', z: 25, b: 1 }) + T.bar('p1', sx, V[1] + 52, sw, 56, 'pay.py', { fill: '#C6D9F6', z: 25, b: 1 });
  };
  sc = k.scr({ id: 'h1', pair: 'nina-office', clean: 1, title: 'Mac of Nina', tag: 'Nina, developer', sad: [2, '@stops'], three: [0], off: [6, '@project'], ray: [1, '@nina'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, body: body, panel: panel });
  sc.play('cmd', { in: 1 }, [[1, '@starts', {}, 300]]); sc.play('err', { in: 1 }, [[2, '@library', {}, 300]]); sc.play('stp', { in: 1 }, [[2, '@stops', {}, 300]]);
  sc.play('runs', { in: 1 }, [[3, '@runs', {}, 320]]); sc.play('same', { in: 1 }, [[4, '@same', {}, 320]]);
  // the script goes to the Mac of Nina: a copy leaves the box above
  sc.play('p1', { y: -202, o: 0 }, [[1, '@script', { o: 1 }, 60, 300], [1, '@script', { y: 0 }, 800, 100]]);
  sc.play('q1', { o: 0 }, [[2, '@missing', { o: 1 }, 320], [6, '@needs', { o: 0 }, 160]]);
  sc.play('rn', { o: 0 }, [[3, '@runs', { o: 1 }, 260]]); sc.play('q0', { o: 0 }, [[4, '@not', { o: 1 }, 320], [5, '@installed', { o: 0 }, 160]]); sc.play('l0', { x: 40, o: 0 }, [[5, '@installed', { x: 0, o: 1 }, 460, -170]]);
  sc.play('f0', {}, [[5, '@file', { o: 0 }, 160]]); sc.play('fw', { in: 1 }, [[5, '@file', {}, 320], [6, '@project', { o: 0 }, 200]]); sc.play('fu', { o: 0 }, [[6, '@project', { o: 1 }, 300, -200]]); sc.play('fl', { in: 1 }, [[6, '@writes', {}, 320]]);
  sc.play('l1', { y: 130, o: 0 }, [[6, '@needs', { o: 1 }, 160, -100], [6, '@needs', { y: 0 }, 640, -120]]);
  sc.play('h0', {}, [[2, '@missing', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[2, '@missing', { o: 1 }, 260, -170], [6, '@project', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@project', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['uv project'], ['It writes down each', 'library of the script'], { on: 6, wait: '@project+650' }, '@writes', 104) + t.promise(92, 400, [['Start a project', '@start'], ['Share it', '@share'], ['Test it on two Macs', '@test']], 7) };
  };
})();
