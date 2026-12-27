/* Step 1, the opening: Kate in the office, and beside her the real thing, large (no panel "Behind the scene"): her list of new developers, then the page of Zoe on GitHub. A bar with her 60 seconds gets shorter. Her three questions stand at the right edge of the README, and one after the other gets red.
   She closes the page. At the title a README with three answers. k.hub = the parts of a page on GitHub, for each lesson. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // ---- a page on GitHub, for each lesson, in its calm greys. k.hub.page(T, x, y, w, h, 'zoe / bill-helper', { pill: 'Public' }) = the frame with a bar, 50 high. k.hub.files(T, id, x, y, w, [['helper', 'note'], ['README.md', '', 1]]) = the list of files, each row 42 high with the id id + 0, 1, 2 (third value 1 = a file, not a
  // folder). k.hub.box(T, x, y, w, h, 'README') = a box with a head, 42 high: a README, a list of releases
  k.hub = {
    ink: '#1F2328', soft: '#59636E', edge: '#C6D1E4', bar: '#F1F4F9',
    page: function (T, x, y, w, h, repo, o) {
      var a = repo.split(' / '); o = o || {};
      return T.svg(T.box(x, y, w, h, 14, '#FFFFFF', 1.5) + '<path d="M' + (x + 1) + ' ' + (y + 50) + 'V' + (y + 14) + 'a13 13 0 0 1 13-13H' + (x + w - 14) + 'a13 13 0 0 1 13 13V' + (y + 50) + 'Z" fill="' + this.bar + '"/><path d="M' + (x + 1) + ' ' + (y + 50) + 'H' + (x + w - 1) + '" stroke="' + this.edge + '" stroke-width="1.4"/>' + k.logo('github', x + 34, y + 25, 28))
        + T.row(x + 60, y, 50, '<span style="color:' + this.soft + '">' + a[0] + ' /</span> <span style="font-weight:var(--h2)">' + a[1] + '</span>', o.z || 23, { c: this.ink }) + (o.pill ? T.svg(T.box(x + w - 110, y + 9, 92, 32, 16, '#FFFFFF', 1.4, this.edge)) + T.row(x + w - 110, y + 9, 32, o.pill, 20.5, { w: 92, al: 'center', c: this.soft }) : '');
    },
    files: function (T, id, x, y, w, F) {
      var me = this; return T.svg(T.box(x, y, w, F.length * 42, 10, '#FFFFFF', 1.4, this.edge)) + F.map(function (q, i) { var v = y + i * 42; return T.g(id + i, T.svg((i ? '<path d="M' + x + ' ' + v + 'h' + w + '" stroke="' + me.edge + '" stroke-width="1.3"/>' : '') + (q[2] ? '<path d="M' + (x + 20) + ' ' + (v + 11) + 'h10l6 6v14h-16z" fill="#fff" stroke="' + me.soft + '" stroke-width="1.8" stroke-linejoin="round"/>' : '<path d="M' + (x + 17) + ' ' + (v + 13) + 'h8l3 3h11v15h-22z" fill="#7FA3DC" stroke="#7FA3DC" stroke-width="1.6" stroke-linejoin="round"/>')) + T.row(x + 52, v, 42, q[0], 22, { c: me.ink }) + (q[1] ? T.row(x + w - 258, v, 42, q[1], 21, { w: 240, al: 'right', c: me.soft }) : '')); }).join('');
    },
    box: function (T, x, y, w, h, name) {
      return T.svg(T.box(x, y, w, h, 10, '#FFFFFF', 1.4, this.edge) + '<path d="M' + x + ' ' + (y + 42) + 'h' + w + '" stroke="' + this.edge + '" stroke-width="1.3"/><path d="M' + (x + 18) + ' ' + (y + 13) + 'h7q3 0 3 3v14q0-3-3-3h-7zM' + (x + 38) + ' ' + (y + 13) + 'h-7q-3 0-3 3v14q0-3 3-3h7z" fill="none" stroke="' + this.soft + '" stroke-width="1.8" stroke-linejoin="round"/>') + T.row(x + 50, y, 42, name, 21.5, { b: 1, c: this.ink });
    }
  };
  var WHO = [['Zoe', 'A helper for bills'], ['Leo', 'A search for recipes'], ['Mia', 'A chat for a shop'], ['Max', 'A tool for photos']], ASK = ['What is it?', '92% of what?', 'Where does it fail?'], ANS = [['What is it?', 'Answers and payments', '@built'], ['How good is it?', '23 tasks, 3 runs each', '@good'], ['Where does it fail?', 'A message with two wishes', '@fails']];
  var X = 452, W = 776, PY = 108, RY = 312, NY = [372, 462, 552], NX = 934, NW = 252, BX = 640, BW = 564;
  var free = function (b, T) {
    var h = k.hub, s = '';
    // the list of new developers
    var row = function (i, fill) { var v = 168 + i * 124; return T.svg(T.box(X + 24, v, W - 48, 110, 14, fill, 1.3)) + T.face('f' + (fill === '#F6D5CB' ? 'r' : '') + i, X + 82, v + 98, .98, WHO[i][0]) + T.t(X + 142, v + 20, WHO[i][0], 29, { b: 2 }) + T.t(X + 142, v + 61, WHO[i][1], 23.5, { c: T.MUT }); };
    var link = function (i) { var v = 168 + i * 124; return T.svg(T.box(X + W - 190, v + 31, 142, 48, 24, '#FFFFFF', 1.4) + k.logo('github', X + W - 162, v + 55, 25)) + T.row(X + W - 140, v + 31, 48, 'GitHub', 22, { b: 1 }); };
    s += T.g('li', T.svg(T.box(X, b.y, W, b.h, 20, '#FDFDFE', 1.5)) + T.t(X + 28, b.y + 38, 'New developers', 36, { b: 2 }) + [0, 1, 2, 3].map(function (i) { return T.g('w' + i, row(i, '#F3F6FB') + link(i)); }).join('')
      + T.g('w1b', T.svg('<path d="' + T.box(X + 22, 290, W - 44, 114, 16, '').match(/d="([^"]+)"/)[1] + '" fill="none" stroke="' + T.BLUE + '" stroke-width="4"/>')) + T.g('w0h', T.svg(T.box(X + W - 190, 199, 142, 48, 24, T.BLUE, 0)) + T.row(X + W - 190, 199, 48, 'Open', 23, { b: 2, c: '#fff', w: 142, al: 'center' })) + T.g('w0r', row(0, '#F6D5CB') + T.svg(T.cross(X + W - 164, 207, 14)) + T.row(X + W - 140, 189, 36, 'Closed', 25, { b: 2, c: T.CLAY })) + T.g('w0n', T.row(X + W - 290, 229, 36, 'No word to Zoe', 23, { c: T.CLAY, w: 242, al: 'right' })), X + W / 2, 360);
    // the page of Zoe, and the minute of Kate above it
    s += T.g('pg', h.page(T, X, PY, W, 676 - PY, 'zoe / bill-helper', { pill: 'Public' }) + h.files(T, 'fi', X + 20, PY + 64, W - 40, [['helper', ''], ['evals', ''], ['README.md', '', 1]])
      + T.bar('c0', X + W - 264, PY + 69, 108, 32, 'Not run', { r: 16, sw: 0, fill: '#DDE4F0', c: T.MUT, b: 1, z: 20.5, mid: 1 }) + T.bar('c1', X + W - 146, PY + 69, 116, 32, 'Not read', { r: 16, sw: 0, fill: '#DDE4F0', c: T.MUT, b: 1, z: 20.5, mid: 1 })
      + h.box(T, X + 20, RY, W - 40, 350, 'README') + T.g('ri', T.svg('<path d="' + T.box(X + 18, RY - 2, W - 36, 354, 12, '').match(/d="([^"]+)"/)[1] + '" fill="none" stroke="' + T.BLUE + '" stroke-width="4"/>'))
      + T.g('h0', T.svg(T.box(X + 32, NY[1] - 8, 262, 68, 10, '#C6D9F6', 0))) + T.g('h1', T.svg(T.box(X + 32, NY[1] - 8, 262, 68, 10, '#F6D5CB', 0))) + T.row(X + 44, NY[0], 52, 'My helper', 42, { b: 2, c: h.ink }) + T.row(X + 44, NY[1], 52, 'Accuracy: 92%', 34, { c: h.ink })
      + NY.map(function (v, i) { var a = [X + 268, X + 312, X + 48][i], ln = function (c) { return T.svg('<path d="M' + a + ' ' + (v + 26) + 'H' + NX + '" stroke="' + c + '" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round"/>'); }; return T.g('n' + i, ln('#8EA3C6') + T.bar('m' + i, NX, v, NW, 52, ASK[i], { fill: '#FFFFFF', z: 24, r: 12, sw: 1.5 })) + T.g('r' + i, ln('#B24A31') + T.bar('q' + i, NX, v, NW, 52, ASK[i], { fill: '#F6D5CB', z: 24, r: 12, c: T.CLAY, b: 1 })); }).join(''), X + W / 2, 390);
    s += T.g('ti', T.svg(T.box(X, b.y, W, 50, 14, '#FFFFFF', 1.5) + T.box(BX, b.y + 17, BW, 16, 8, '#E3E9F4', 0)) + '<div class="a" style="left:' + BX + 'px;top:' + (b.y + 17) + 'px;width:' + BW + 'px;height:16px;overflow:hidden;border-radius:8px"><div class="a" id="' + T.id('mb') + '" style="left:0;top:0;width:' + BW + 'px;height:16px;border-radius:8px;background:#2E5FB4"></div><div class="a" id="' + T.id('mr') + '" style="left:0;top:0;width:' + BW + 'px;height:16px;border-radius:8px;background:#B24A31"></div></div>'
      + [60, 50, 40, 30, 20, 10, 0].map(function (n) { return T.g('s' + n, T.row(X + 24, b.y, 50, n + ' seconds', 25, { b: 2, c: n > 10 ? '' : T.CLAY })); }).join(''));
    return s;
  };
  // beside the title: a README that answers the three questions
  var fin = function (B, T) {
    var x = B.x + 24, w = B.w - 48, y = B.y, h = k.hub;
    return T.svg('<path d="M' + (B.x + 1.5) + ' ' + (y + 62) + 'V' + (y + 26) + 'a25 25 0 0 1 25-24.500H' + (B.x + B.w - 26.5) + 'a25 25 0 0 1 25 24.500V' + (y + 62) + 'Z" fill="' + h.bar + '"/><path d="M' + (B.x + 1) + ' ' + (y + 62) + 'H' + (B.x + B.w - 1) + '" stroke="' + h.edge + '" stroke-width="1.4"/>' + k.logo('github', x + 16, y + 32, 30)) + T.row(x + 44, y + 1, 62, '<span style="color:' + h.soft + '">zoe /</span> <span style="font-weight:var(--h2)">bill-helper</span>', 25, { c: h.ink })
      + T.row(x, y + 78, 56, 'Bill helper', 40, { b: 2, c: h.ink }) + ['Kate', 'Sam', 'Olivia'].map(function (q, i) { return T.face('v' + i, x + w - 30 - (2 - i) * 58, y + 134, .6, q); }).join('')
      + ANS.map(function (q, i) { var v = y + 152 + i * 156; return T.row(x, v, 40, q[0], 26, { b: 1, c: h.ink }) + T.svg(T.dash(x, v + 46, w, 76, 13)) + T.g('a' + i, T.svg(T.box(x, v + 46, w, 76, 13, '#CFE8DF', 1.4) + T.tick(x + w - 32, v + 84, 15)) + T.row(x + 20, v + 46, 76, q[1], 26)); }).join('');
  };
  sc = k.scr({ id: 'k1', pair: 'kate-office', clean: 1, tag: 'Kate, manager', sad: [3, '@what'], three: [0], off: [5, '@readme'], cue: { want: ['What it can do', [2, '@minute']], got: ['92% of what?', [3, '@cannot']] }, ray: [0], x: X, wide: W, panelWidth: 452, shift: { x: -96 }, big: { x: -96 }, fade: 570, free: free, fin: fin });
  var OPEN = [1, '@opens'], CLOSE = [4, '@closes'], at = function (q, o, ms, lead) { return [q[0], q[1], o, ms, lead]; };
  // she opens the page, and she closes it
  sc.play('w0h', { o: 0 }, [[1, '@developer', { o: 1 }, 260], [2, '@one', { o: 0 }, 60]]); sc.play('li', {}, [at(OPEN, { o: 0 }, 260, 0), at(CLOSE, { o: 1 }, 300, -200)]); sc.play('pg', { s: .96, o: 0 }, [at(OPEN, { s: 1, o: 1 }, 420, -160), at(CLOSE, { s: .96, o: 0 }, 260, 0)]); sc.play('ti', { o: 0 }, [[2, '@one', { o: 1 }, 300], at(CLOSE, { o: 0 }, 200, 0)]);
  sc.play('w0', {}, [[3, '@reads', { o: 0 }, 10]]); sc.play('w0r', { o: 0 }, [at(CLOSE, { o: 1 }, 300, -200)]); sc.play('w0n', { o: 0 }, [[4, '@never', { o: 1 }, 300]]); sc.play('w1b', { o: 0 }, [[4, '@learns', { o: 1 }, 300, -300]]);
  sc.play('c0', { s: .8, o: 0 }, [[2, '@run', { s: 1, o: 1 }, 280]]); sc.play('c1', { s: .8, o: 0 }, [[2, '@read', { s: 1, o: 1 }, 280]]);
  // the README and her three questions
  sc.fade('ri', 0, [[3, '@reads', 1, 260]]); sc.fade('h0', 0, [[3, '@accuracy', 1, 260], [3, '@what', 0, 200]]); sc.fade('h1', 0, [[3, '@what', 1, 260]]);
  [0, 1, 2].forEach(function (i) { sc.play('n' + i, { x: 30, o: 0 }, [[2, '@read', { x: 0, o: 1 }, 380, -300 - i * 260], [3, ['@says', '@what', '@tell'][i], { o: 0 }, 140, -100]]); sc.play('r' + i, { o: 0 }, [[3, ['@says', '@what', '@tell'][i], { o: 1 }, 240]]); });
  // the minute: the bar gets shorter, and the number goes down
  var M = [[2, '@run', 50], [2, '@read', 40], [3, '@reads', 30], [3, '@accuracy', 20], [3, '@what', 10], [3, '@tell', 0]];
  ['mb', 'mr'].forEach(function (i) { sc.play(i, i === 'mr' ? { o: 0 } : {}, M.map(function (q) { return [q[0], q[1], Object.assign({ x: -(60 - q[2]) / 60 * BW }, i === 'mr' && q[2] <= 10 ? { o: 1 } : {}), q[2] ? 700 : 480, 100]; })); });
  [[2, '@one', 60]].concat(M).forEach(function (q, i, A) { var n = A[i + 1]; sc.play('s' + q[2], i ? { o: 0 } : {}, (i ? [[q[0], q[1], { o: 1 }, 10]] : []).concat(n ? [[n[0], n[1], { o: 0 }, 10]] : [])); });
  ['@many', '@people', '@decide'].forEach(function (q, i) { sc.play('v' + i, { s: .6, o: 0 }, [[5, q, { s: 1, o: 1 }, 300]]); }); ANS.forEach(function (q, i) { sc.play('a' + i, { in: 1 }, [[6, q[2], {}, 340]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(6), s: t.light() + sc.html + t.name(84, 86, ['README'], ['The first page', 'of each project'], { on: 5, wait: '@readme+300' }, '@first', 104) + t.promise(92, 400, [['What you built', '@built'], ['How good it is', '@good'], ['Where it fails', '@fails']], 6) };
  };
})();
