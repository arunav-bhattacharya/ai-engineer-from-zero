/* Step 1, the opening in three parts: Kate at her desk, on her laptop the mail with your letter, then the terminal and her list, and behind the scene two computers next to each other. Four files go from yours to the one of Kate, and one place stays empty, so the program stops there.
   At the title an empty folder shows the same fault on your side, and the last file comes. */
(function () {
  var k = KIT, S = k.S, t = k.studio, F = ['Program', 'Tests', 'README', 'Packages', 'Starter file'], H = 62, ST = 74, sc;
  var panel = function (B, T) {
    // a text in the middle keeps 14 units to both ends of its bar, so it stays inside the limits of the page
    var T0 = T; T = Object.assign({}, T0, { bar: function (id, x, y, w, h, s, o) { return o && o.mid ? T0.g(id, T0.bar(id + 'm', x, y, w, h, '', { fill: o.fill, sw: o.sw, r: o.r }) + T0.row(x + 14, y + h / 2 - 19, 38, s, o.z || 22, { b: o.b, c: o.c, w: w - 28, al: 'center' }), x + w / 2, y + h / 2) : T0.bar(id, x, y, w, h, s, o); } });
    var x = B.x + 24, w = B.w - 40, y = B.y + 164, cw = (w - 16) / 2, r = x + cw + 16, v = y + 5 * ST + 6, vh = 660 - v;
    var end = function (id, X, s, f, c) { return T.bar(id, X, v, cw, vh, s, { fill: f, z: 23, b: 1, c: c, mid: 1 }); }, lab = function (id, X, s) { return T.g(id, T.t(X + 4, y - 42, s, 21, { b: 1, w: cw - 8, al: 'center' })); };
    return T.top('h1', '', 'Your best program') + T.top('h2', '', 'One file is not there', T.CLAY) + T.top('h4', '', 'You do not know it', T.CLAY) + T.top('h3', '', 'Test it before Kate')
      + lab('a0', x, 'You') + lab('a1', r, 'Kate') + lab('a2', r, 'Clean folder')
      + F.map(function (q, i) { return T.bar('y' + i, x, y + i * ST, cw, H, q, { fill: '#DCE5F2', z: 23, mid: 1 }) + T.svg(T.dash(r, y + i * ST, cw, H, 11)); }).join('') + T.bar('hi', x, y + 4 * ST, cw, H, '', { fill: '#C6D9F6', sw: 3 })
      + T.g('hit', T.row(x + 14, y + 4 * ST, H, F[4], 23, { b: 1, w: cw - 28, al: 'center' })) + T.g('no', T.svg(T.box(r, y + 4 * ST, cw, H, 11, '#F6D5CB', 1.3)) + T.row(r, y + 4 * ST, H, 'Not there', 23, { b: 1, c: T.CLAY, w: cw, al: 'center' }))
      + F.map(function (q, i) { return T.bar('k' + i, r, y + i * ST, cw, H, q, { fill: i < 4 ? '#DCE5F2' : '#CFE8DF', z: 23, mid: 1, b: i < 4 ? 0 : 1 }); }).join('')
      + T.svg(T.dash(x, v, cw, vh, 11)) + end('v0', x, 'Tests pass', '#CFE8DF') + T.svg(T.dash(r, v, cw, vh, 11)) + end('v1', r, 'It stops', '#F6D5CB', T.CLAY) + end('v2', r, 'Tests pass', '#CFE8DF');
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
  sc = k.scr({ id: 'k1', pair: 'kate-home', clean: 1, title: 'Laptop of Kate', tag: 'Kate, at the company', sad: [3, '@stops'], three: [0], off: [6, '@check'], ray: [1, '@send'], x: 424, wide: 332, panelWidth: 350, shift: { x: 132 }, big: { x: 0 }, fade: 600, body: body, panel: panel });
  var NO = { o: 0 }, ON = { o: 1 }, D = -163;
  sc.play('lk', {}, [[2, '@copies', NO, 200, 160]]); sc.play('tp', { in: 1 }, [[1, '@all', {}]]); sc.play('wm', {}, [[5, '@writes', NO, 160, -320]]); sc.play('wt', { s: .92, o: 0 }, [[2, '@copies', { s: 1, o: 1 }, 340]]);
  sc.play('c0', NO, [[2, '@copies', ON, 220, -260]]); sc.play('c1', NO, [[2, '@copies', ON, 220, -260]]); sc.play('c2', NO, [[2, '@starts', ON, 220]]); sc.play('e0', NO, [[3, '@stops', ON, 220]]); sc.play('e1', { in: 1 }, [[3, '@file', {}]]);
  sc.play('wl', { s: .92, o: 0 }, [[5, '@writes', { s: 1, o: 1 }, 340]]); ['n0', 'n1', 'n2'].forEach(function (q, i) { sc.play(q, {}, i === 2 ? [] : [[5, i ? '@another' : '@broken', NO, 20]]); }); sc.play('nb', NO, [[5, '@broken', ON, 20]]); sc.play('nj', NO, [[5, '@another', ON, 20]]);
  [0, 1, 2, 3].forEach(function (i) { sc.play('k' + i, { x: D, o: 0 }, [[2, '@copies', { o: 1 }, 30, -i * 200], [2, '@copies', { x: 0 }, 560, -30 - i * 200], [6, '@empty', NO, 200], [6, '@only', { x: D }, 10, 400], [6, '@only', { o: 1 }, 30, 300 - i * 160], [6, '@only', { x: 0 }, 520, 270 - i * 160]]); });
  sc.play('k4', { x: D, o: 0 }, [[7, '@script', { o: 1 }, 30], [7, '@script', { x: 0 }, 600, -30]]);
  sc.play('no', NO, [[3, '@file', ON], [4, '@send', { x: 10 }, 180], [4, '@send', { x: 0 }, 240], [6, '@empty', NO, 200], [6, '@project', ON, 260], [7, '@script', NO, 160, -300]]);
  sc.play('hi', NO, [[4, '@have', ON]]); sc.play('y4', {}, [[4, '@have', NO, 300, -100]]); sc.play('hit', NO, [[4, '@have', ON, 260]]);
  sc.play('v0', NO, [[1, '@pass', ON]]); sc.play('v1', NO, [[3, '@stops', ON], [6, '@empty', NO, 200], [6, '@project', ON, 260], [7, '@script', NO, 140, -500]]); sc.play('v2', NO, [[7, '@script', ON, 280, -660]]);
  sc.play('a1', {}, [[6, '@clean', NO, 140]]); sc.play('a2', NO, [[6, '@clean', ON, 280, -160]]);
  sc.play('h1', {}, [[3, '@file', NO, 140]]); sc.play('h2', NO, [[3, '@file', ON, 280, -160], [4, '@know', NO, 140]]); sc.play('h4', NO, [[4, '@know', ON, 280, -160], [6, '@clean', NO, 140]]); sc.play('h3', NO, [[6, '@clean', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['The clean', 'folder'], ['Only the files', 'of your project'], { on: 6, wait: '@clean+300' }, '@only', 104) + t.promise(92, 462, [['Why your computer hides faults', '@hides'], ['How one script finds them', '@script']], 7) };
  };
})();
