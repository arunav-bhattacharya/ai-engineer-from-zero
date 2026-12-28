/* Step 1, the opening in three parts: Nina at her desk, the window of her Mac with the message of Victor and the terminal, and behind the scene the two Macs as two open toolboxes. The script goes from the toolbox of Victor to the toolbox of Nina, but the library stays behind: it is in no file.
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
      + T.svg(T.box(x, y + 144, w, 222, 14, '#15171A', 1.4) + '<path d="M' + x + ' ' + (y + 182) + 'V' + (y + 158) + 'a14 14 0 0 1 14 -14H' + (x + w - 14) + 'a14 14 0 0 1 14 14V' + (y + 182) + 'Z" fill="#2F3238"/>') + T.row(x + 18, y + 145, 36, 'Terminal', 20.5, { c: '#E9EBEE' })
      + '<div class="a term" style="inset:0">' + T.cmd('cmd', x + 18, y + 196, '$ python3 pay.py', { z: 23 }) + T.g('err', T.t(x + 18, y + 236, 'No module named<br>“httpx”', 23, { c: '#FFA39A', lh: 1.35 })) + '</div>' + T.g('stp', T.svg(T.cross(x + 31, y + 332, 12)) + T.row(x + 54, y + 314, 36, 'Stopped', 23, { c: '#FFA39A', b: 1 }))
      + tick('runs', y + 390, 'It runs for Victor') + tick('same', y + 456, 'The same code');
  };
  // the panel: two open toolboxes, seen from the front. In each stands the script; the place beside it is for the library. Below them the file of the project
  var STEP2 = 224;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, V = [B.y + 92, B.y + 92 + STEP2], cx = x + w / 2, iw = 146, X = [x + 24, x + w - 24 - 146], fy = B.y + 546;
    var chest = function (i, s) {
      var v = V[i]; return T.svg(d.shape('M' + (cx - 48) + ' ' + (v + 19) + 'V' + (v + 9) + 'q0 -9 9 -9h78q9 0 9 9v10h-13v-6h-70v6z', d.c.mid, 1.5) + d.shape('M' + (x + 10) + ' ' + (v + 142) + 'V' + (v + 31) + 'q0 -12 12 -12H' + (x + w - 22) + 'q12 0 12 12V' + (v + 142) + 'z', d.c.blue, 1.6) + T.box(x + 19, v + 28, w - 38, 114, 5, '#fff', 1.2)
        + T.box(x, v + 142, w, 72, 7, d.c.mid, 1.7) + d.line('M' + x + ' ' + (v + 153) + 'h' + w, 0, 1.2) + [x + 22, x + w - 48].map(function (q) { return T.box(q, v + 134, 26, 36, 3, '#fff', 1.4) + T.box(q + 5, v + 157, 16, 7, 2, d.c.mid, 1.1) + d.disc(q + 13, v + 142, 2.4, T.INK, 0); }).join('')) + T.row(x + 30, v + 31, 38, s, 23, { b: 1, w: w - 60, al: 'center' });
    };
    // a thing in a place of a toolbox: 66 high with its grip, it stands on the edge of the box
    var thing = function (id, i, q, s, c) { var v = V[i] + 75; return T.g(id, T.svg(T.box(X[q] + iw / 2 - 20, v, 40, 9, 3, d.c.mid, 1.2) + T.box(X[q], v + 8, iw, 58, 5, c, 1.5)) + T.row(X[q], v + 8, 58, s, 25, { b: 1, w: iw, al: 'center' })); };
    var gap = function (id, i, c) { return T.g(id, T.svg('<rect x="' + (X[1] + 1) + '" y="' + (V[i] + 83) + '" width="' + (iw - 2) + '" height="56" rx="5" fill="' + (c ? '#FBEFEA' : '#F4F7FC') + '" stroke="' + (c ? d.c.red : '#8EA3C6') + '" stroke-width="2" stroke-dasharray="8 7"/>') + T.row(X[1], V[i] + 83, 57, '?', 30, { b: 2, c: c ? T.CLAY : T.MUT, w: iw, al: 'center' })); };
    var say = function (id, i, s, o) { o = o || {}; return T.g(id, (o.ok ? T.svg(T.tick(cx - 48, V[i] + 184, 13)) : '') + T.row(o.ok ? cx - 26 : x + 54, V[i] + 162, 44, s, 23, { b: 1, c: o.c, w: o.ok ? 0 : w - 108, al: o.ok ? '' : 'center' })); };
    var file = function (c, sw) { return T.svg(d.sheet(x, fy, w, 86, c, 24)); };
    return T.top('h0', '', 'Two Macs') + T.top('h1', '', 'Not the same', T.CLAY) + T.top('h2', '', 'uv writes it down')
      + chest(0, 'Mac of Victor') + chest(1, 'Mac of Nina')
      + thing('p0', 0, 0, 'pay.py', '#C6D9F6') + gap('q0', 0) + gap('q1', 1, 1) + thing('l0', 0, 1, 'httpx', d.c.green)
      + say('rn', 0, 'It runs', { ok: 1 }) + say('wh', 0, 'And what else?') + say('bh', 0, 'By hand') + say('ms', 1, 'A library is missing', { c: T.CLAY }) + say('r2', 1, 'It runs', { ok: 1 })
      + T.g('f0', T.svg(T.dash(x + 1, fy + 1, w - 2, 84, 6)) + T.row(x, fy, 86, 'No project file', 23, { c: T.MUT, w: w, al: 'center' }))
      + T.g('fw', file(d.c.clay) + T.row(x, fy + 7, 36, 'No project file', 22, { c: T.CLAY, w: w, al: 'center' }) + T.row(x, fy + 42, 36, 'No file says httpx', 25, { b: 2, c: T.CLAY, w: w, al: 'center' }))
      + T.g('fu', file(T.BLUE) + T.row(x, fy + 7, 36, 'uv project', 23, { c: '#fff', w: w, al: 'center' })) + T.g('fl', T.row(x, fy + 42, 36, 'Needs: httpx', 27, { b: 2, c: '#fff', w: w, al: 'center' }))
      + thing('l1', 1, 1, 'httpx', d.c.green) + thing('p1', 1, 0, 'pay.py', '#C6D9F6');
  };

  k.dir = '';
  sc = k.scr({ id: 'h1', open: 1, pair: 'nina-office', clean: 1, title: 'Mac of Nina', tag: 'Nina, developer', sad: [2, '@stops'], three: [0], off: [6, '@project'], cue: { want: ['The script runs', [1, '@starts']], got: ['A library is missing', [2, '@missing']] }, ray: [1, '@nina'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, body: body, panel: panel });
  sc.play('cmd', { in: 1 }, [[1, '@starts', {}, 300]]); sc.play('err', { in: 1 }, [[2, '@library', {}, 300]]); sc.play('stp', { in: 1 }, [[2, '@stops', {}, 300]]);
  sc.play('runs', { in: 1 }, [[3, '@runs', {}, 320]]); sc.play('same', { in: 1 }, [[4, '@same', {}, 320]]);
  // the script goes to the Mac of Nina: a copy leaves the box above
  sc.play('p1', { y: -STEP2, o: 0 }, [[1, '@script', { o: 1 }, 60, 300], [1, '@script', { y: 0 }, 800, 100]]);
  ['q1', 'ms'].forEach(function (id) { sc.play(id, { o: 0 }, [[2, '@missing', { o: 1 }, 320], [6, '@needs', { o: 0 }, 160, id === 'q1' ? -420 : 0]]); }); sc.play('r2', { o: 0 }, [[7, '@test', { o: 1 }, 260]]);
  sc.play('rn', { o: 0 }, [[3, '@runs', { o: 1 }, 260], [4, '@not', { o: 0 }, 160, 160]]); ['q0', 'wh'].forEach(function (id) { sc.play(id, { o: 0 }, [[4, '@not', { o: 1 }, 320], [5, '@installed', { o: 0 }, 160, id === 'wh' ? 0 : -200]]); }); sc.play('bh', { o: 0 }, [[5, '@hand', { o: 1 }, 260]]); sc.play('l0', { y: -26, o: 0 }, [[5, '@installed', { y: 0, o: 1 }, 460, -170]]);
  sc.play('f0', {}, [[5, '@file', { o: 0 }, 160]]); sc.play('fw', { in: 1 }, [[5, '@file', {}, 320], [6, '@project', { o: 0 }, 200]]); sc.play('fu', { o: 0 }, [[6, '@project', { o: 1 }, 300, -200]]); sc.play('fl', { in: 1 }, [[6, '@writes', {}, 320]]);
  sc.play('l1', { y: 72, o: 0 }, [[6, '@needs', { o: 1 }, 160, -100], [6, '@needs', { y: 0 }, 640, -120]]);
  sc.play('h0', {}, [[2, '@missing', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[2, '@missing', { o: 1 }, 260, -170], [6, '@project', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@project', { o: 1 }, 260, -170]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['uv project'], ['It writes down each', 'library of the script'], { on: 6, wait: '@project+650' }, '@writes', 104) + t.promise(92, 400, [['Start a project', '@start'], ['Share it', '@share'], ['Test it on two Macs', '@test']], 7) };
  };
})();
