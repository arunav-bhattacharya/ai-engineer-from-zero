/* Step 1, the opening in three parts: Kate at her desk, on her laptop the mail with your letter, then the terminal and her list, and behind the scene a glass display case with two doors: your computer and the computer of Kate. Four files go from your shelves to the shelves of Kate, and one place stays empty, so the program stops there.
   At the title an empty folder shows the same fault on your side, and the last file comes. */
(function () {
  var k = KIT, S = k.S, t = k.studio, F = ['Program', 'Tests', 'README', 'Packages', 'Starter file'], H = 48, ST = 76, sc;
  // the panel is a glass display case with two doors and five shelves: at the left the files on your computer, at the right the files at Kate. One place at the right stays empty. The result stands on the base of the case
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 90, cw = 154, l = x + 12, r = l + cw + 14, sy = y + 46, v = sy + 5 * ST + 12, SW = 138;
    var lab = function (id, X, s) { return T.g(id, T.row(X, y, 46, s, 23, { b: 2, w: cw, al: 'center' })); }, file = function (X, i, f, o) { o = o || {}; var a = X + 8, b = sy + i * ST + ST - 6 - H; return T.svg(d.sheet(a, b, SW, H, f, 13)) + T.row(a, b, H, F[i], 22, { b: o.b || 0, w: SW, al: 'center' }); };
    var cell = function (id, X, i, f, sw) { return T.svg(T.box(X + (sw ? 2 : 0), sy + i * ST + (sw ? 2 : 0), cw - (sw ? 4 : 0), ST - 6 - (sw ? 4 : 0), 0, f, sw || 0, T.BLUE)); }, end = function (id, X, s, f, c) { return T.g(id, T.svg(T.box(X + 4, v + 12, cw - 8, 54, 3, f, 1.4)) + T.row(X + 4, v + 12, 54, s, 23, { b: 2, c: c, w: cw - 8, al: 'center' }), X + cw / 2, v + 39); };
    return T.top('h1', '', 'Your best program') + T.top('h2', '', 'One file is not there', T.CLAY) + T.top('h4', '', 'You do not know it', T.CLAY) + T.top('h3', '', 'Test it before Kate')
      + T.svg(T.box(x + 18, y + 526, 42, 16, 1, '#BFD0EE', 1.3) + T.box(x + w - 60, y + 526, 42, 16, 1, '#BFD0EE', 1.3) + T.box(x + 4, y, w - 8, 528, 4, '#DCE6F6', 1.8) + T.box(x, v, w, 78, 3, '#DCE6F6', 1.8) + [l, r].map(function (q) { return T.box(q, sy, cw, 5 * ST, 0, '#F4F7FC', 1.5); }).join(''))
      + T.g('hi', cell('', l, 4, '#C6D9F6', 4)) + T.g('bd', cell('', r, 4, '#F6D5CB'))
      + T.svg([l, r].map(function (q) { return d.many(5, function (i) { return T.box(q, sy + (i + 1) * ST - 6, cw, 6, 0, '#BFD0EE', 1.1); }); }).join('') + [l + cw + 1, r - 6].map(function (q) { return T.box(q, sy + 2.5 * ST - 28, 5, 56, 2.5, T.INK, 0); }).join('') + [l + cw / 2, r + cw / 2].map(function (q) { return T.box(q - cw / 2 + 4, v + 12, cw - 8, 54, 3, '#fff', 1.3, '#8EA3C6'); }).join(''))
      + lab('a0', l, 'You') + lab('a1', r, 'Kate') + lab('a2', r, 'Clean folder')
      + F.map(function (q, i) { return T.g('y' + i, file(l, i, '#fff')); }).join('') + T.g('no', T.svg(T.cross(r + 24, sy + 4 * ST + (ST - 6) / 2, 13)) + T.row(r + 44, sy + 4 * ST, ST - 6, 'Not there', 22, { b: 1, c: T.CLAY }))
      + F.map(function (q, i) { return T.g('k' + i, file(r, i, i < 4 ? '#fff' : '#CFE8DF', { b: i < 4 ? 0 : 1 })); }).join('')
      + end('v0', l, 'Tests pass', '#CFE8DF', '#23614A') + end('v1', r, 'It stops', '#F6D5CB', T.CLAY) + end('v2', r, 'Tests pass', '#CFE8DF', '#23614A');
  };
  // the laptop of Kate: the mail, over it the terminal, and at the end her list
  var body = function (b, T) {
    var x = b.x - 8, w = b.w + 16, y = b.y - 4, h = b.h + 10, ix = x + 18, iw = w - 36, bg = '#D3E0F4', ty = y + 238;
    var mail = T.svg('<path d="M' + ix + ' ' + (y + 116) + 'h' + iw + '" stroke="#C6D1E4" stroke-width="1.4"/>') + T.face('fz', ix + 26, y + 108, .62, 'Zoe') + T.t(ix + 64, y + 52, 'Zoe', 22, { b: 2 }) + T.t(ix + 64, y + 80, 'To: Kate', 20.5, { c: T.MUT })
      + ['I want this job.', 'Here is a link to', 'my best program.'].map(function (q, i) { return T.row(ix, y + 122 + i * 36, 36, q, 24); }).join('');
    var link = T.g('lk', T.svg(T.box(ix, y + 250, iw, 100, 13, '#F3F6FB', 1.3) + k.logo('github', ix + 26, y + 278, 26)) + T.row(ix + 48, y + 262, 32, 'zoe / bill-helper', 22, { b: 1, c: T.BLUE }) + T.g('tp', T.svg(T.tick(ix + 26, y + 322, 12)) + T.row(ix + 48, y + 306, 32, 'All tests pass', 22, { b: 1, c: '#2F7D55' })) + T.row(ix, y + 372, 34, 'Thank you,', 24) + T.row(ix, y + 408, 34, 'Zoe', 24));
    var term = [['git clone', 0], ['&nbsp; .../bill-helper', 1], ['python3 helper.py', 0]].map(function (q, i) { return T.cmd('c' + i, ix - 2, ty + 50 + i * 34 + (i === 2 ? 14 : 0), (q[1] ? '' : '$ ') + q[0], {}); }).join('') + T.cmd('e0', ix - 2, ty + 166, 'Traceback ...', { c: T.dark.dim }) + T.g('e1', T.svg(T.box(x + 10, ty + 206, w - 20, 80, 9, '#4A2B2B', 0)) + T.row(ix - 2, ty + 211, 34, T.mono('FileNotFoundError:'), 20.5, { c: T.dark.bad }) + T.row(ix - 2, ty + 245, 34, T.mono('starter.py'), 20.5, { c: T.dark.bad, b: 2 }));
    var list = [['Zoe', '', ''], ['Ben', '', ''], ['Mia', '', '']].map(function (q, i) { return T.line('n' + i, x + 12, y + 50 + i * 58, w - 24, q[0], q[1], { h: 50, z: 22 }); }).join('') + T.line('nb', x + 12, y + 50, w - 24, 'Zoe', 'broken', { h: 50, z: 22, bad: 1 }) + T.line('nj', x + 12, y + 108, w - 24, 'Ben', 'the job', { h: 50, z: 22, ok: 1 });
    return T.svg('<rect x="' + (b.x - 19) + '" y="' + (b.y - 17) + '" width="' + (b.w + 38) + '" height="60" fill="' + bg + '"/>' + T.box(b.x - 19, b.y - 17, b.w + 38, b.h + 36, 18, bg, 0)) + T.win('wm', x, y, w, h, 'Mail', {}, mail + link) + T.win('wt', x, ty, w, h - 238, 'Terminal', { dark: 1 }, term) + T.win('wl', x, y, w, 230, 'My list', {}, list);
  };
  sc = k.scr({ id: 'k1', open: 1, pair: 'kate-home', clean: 1, title: 'Laptop of Kate', tag: 'Kate, at the company', sad: [3, '@stops'], three: [0], off: [6, '@check'], cue: { want: ['All tests pass', [1, '@pass']], got: ['A file is missing', [3, '@not']] }, ray: [1, '@send'], x: 424, wide: 332, panelWidth: 350, shift: { x: 132 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  var NO = { o: 0 }, ON = { o: 1 }, D = -168;
  sc.play('lk', {}, [[2, '@copies', NO, 200, 160]]); sc.play('tp', { in: 1 }, [[1, '@all', {}]]); sc.play('wm', {}, [[5, '@writes', NO, 160, -320]]); sc.play('wt', { s: .92, o: 0 }, [[2, '@copies', { s: 1, o: 1 }, 340]]);
  sc.play('c0', NO, [[2, '@copies', ON, 220, -260]]); sc.play('c1', NO, [[2, '@copies', ON, 220, -260]]); sc.play('c2', NO, [[2, '@starts', ON, 220]]); sc.play('e0', NO, [[3, '@stops', ON, 220]]); sc.play('e1', { in: 1 }, [[3, '@file', {}]]);
  sc.play('wl', { s: .92, o: 0 }, [[5, '@writes', { s: 1, o: 1 }, 340]]); ['n0', 'n1', 'n2'].forEach(function (q, i) { sc.play(q, {}, i === 2 ? [] : [[5, i ? '@another' : '@broken', NO, 20]]); }); sc.play('nb', NO, [[5, '@broken', ON, 20]]); sc.play('nj', NO, [[5, '@another', ON, 20]]);
  [0, 1, 2, 3].forEach(function (i) { sc.play('k' + i, { x: D, o: 0 }, [[2, '@copies', { o: 1 }, 30, -i * 200], [2, '@copies', { x: 0 }, 560, -30 - i * 200], [6, '@empty', NO, 200], [6, '@only', { x: D }, 10, 400], [6, '@only', { o: 1 }, 30, 300 - i * 160], [6, '@only', { x: 0 }, 520, 270 - i * 160]]); });
  sc.play('k4', { x: D, o: 0 }, [[7, '@script', { o: 1 }, 30], [7, '@script', { x: 0 }, 600, -30]]);
  sc.play('no', NO, [[3, '@file', ON], [4, '@send', { x: 10 }, 180], [4, '@send', { x: 0 }, 240], [6, '@empty', NO, 200], [6, '@project', ON, 260], [7, '@script', NO, 160, -300]]);
  sc.play('hi', NO, [[4, '@have', ON]]);
  sc.play('bd', NO, [[3, '@file', ON, 280], [6, '@empty', NO, 200], [6, '@project', ON, 260], [7, '@script', NO, 160, -300]]);
  sc.play('v0', NO, [[1, '@pass', ON]]); sc.play('v1', NO, [[3, '@stops', ON], [6, '@empty', NO, 200], [6, '@project', ON, 260], [7, '@script', NO, 140, -500]]); sc.play('v2', NO, [[7, '@script', ON, 280, -660]]);
  sc.play('a1', {}, [[6, '@clean', NO, 140]]); sc.play('a2', NO, [[6, '@clean', ON, 280, -160]]);
  sc.play('h1', {}, [[3, '@file', NO, 140]]); sc.play('h2', NO, [[3, '@file', ON, 280, -160], [4, '@know', NO, 140]]); sc.play('h4', NO, [[4, '@know', ON, 280, -160], [6, '@clean', NO, 140]]); sc.play('h3', NO, [[6, '@clean', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['The clean', 'folder'], ['Only the files', 'of your project'], { on: 6, wait: '@clean+300' }, '@only', 104) + t.promise(92, 462, [['Why your computer hides faults', '@hides'], ['How one script finds them', '@script']], 7) };
  };
})();
