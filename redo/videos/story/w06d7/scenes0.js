/* Step 1, the opening in three parts: a customer with a letter from the bank, the phone with a wrong answer, and behind the scene three gears that turn together: pages, search, AI model. They start and jump back. A larger model, a new prompt and a second search come in, and they still jump back: the gear in the middle has broken teeth. At the title a new gear takes its place, and all turn. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, R = 66, BIG = 90.75, RAD = Math.PI / 180;
  // [id, how fast it turns against the first gear]
  var TURN = [['a', 1], ['m', -1], ['mx', -1], ['m2', -1], ['z', 1], ['l', R / BIG], ['n', -1], ['s', 1]];
  var panel = function (B, T) {
    var cx = B.x + 128, y = B.y + 128 + 76;
    // a gear with n teeth, the first one at the angle off; gone = the numbers of the broken teeth. Its dark side is a second piece (id + 'd') that turns with it. The words do not turn
    var gear = function (id, x, v, rr, n, off, fill, words, o) {
      o = o || {}; var p = 360 / n, pts = [], pt = function (a, q) { pts.push((x + q * Math.cos(a * RAD)).toFixed(1) + ' ' + (v + q * Math.sin(a * RAD)).toFixed(1)); }, i, z = o.z || 23;
      for (i = 0; i < n; i++) { var a = off + i * p; pt(a - p * .31, rr - 8); if ((o.gone || []).indexOf(i) > -1) { pt(a - p * .1, rr - 14); pt(a + p * .1, rr - 5); } else { pt(a - p * .17, rr + 7); pt(a + p * .17, rr + 7); } pt(a + p * .31, rr - 8); }
      var d = 'M' + pts.join('L') + 'Z', path = function (f, more) { return '<path d="' + d + '" fill="' + f + '" stroke="' + T.INK + '" stroke-width="1.3" stroke-linejoin="round"' + (more || '') + '/>'; };
      return T.g(id + 'd', T.svg('<g transform="translate(0 6)">' + path('#8FA8D2') + '</g>'), x, v + 6) + T.g(id, T.svg(path(fill)), x, v) + words.map(function (q, j) { return T.t(x - rr, v + (j - words.length / 2) * z * 1.15 - 1, q, z, { b: 1, w: 2 * rr, al: 'center', c: o.c, lh: 1.15 }); }).join('');
    };
    var M = y + 2 * R, Z = y + 4 * R, L = M + R + BIG, LIGHT = '#C6D9F6', EXTRA = '#DCE5F2';
    return T.top('h1', '', 'Three parts of the bot') + T.top('h2', '', 'Still wrong', T.CLAY) + T.top('h3', '3', 'weeks, still wrong') + T.top('h4', '', 'One broken part', T.CLAY) + T.top('h5', '', 'One repair, and it works')
      + T.g('all', T.g('sg', gear('s', cx + 2 * R, M, R, 16, 0, EXTRA, ['Second', 'search'])) + T.g('ng', gear('n', cx + BIG + R, L, R, 16, 0, EXTRA, ['New', 'prompt'])) + T.g('zg', gear('z', cx, Z, R, 16, 0, LIGHT, ['AI model'])) + T.g('lg', gear('l', cx, L, BIG, 22, 90 / 11, T.BLUE, ['Larger', 'model'], { z: 27, c: '#fff' }))
        + T.g('mg', gear('m', cx, M, R, 16, 11.25, LIGHT, [], { gone: [1, 2] }) + T.g('mc', gear('mx', cx, M, R, 16, 11.25, '#F6D5CB', [], { gone: [1, 2] })) + T.t(cx - R, M - 15, 'Search', 23, { b: 1, w: 2 * R, al: 'center' }), cx, M) + T.g('m2g', gear('m2', cx, M, R, 16, 11.25, '#CFE8DF', ['Search'])) + T.g('ag', gear('a', cx, y, R, 16, 0, LIGHT, ['Pages'])));
  };
  sc = k.scr({ id: 'c1', pair: 'cu9-hall', clean: 1, tag: 'Customer', app: 'Support bot', sad: [2, '@wrong'], three: [3, '@team'], off: [6, '@repair'], panel: panel,
    chat: [{ me: ['My letter says', 'R03. What is it?'], on: [1, '@what'] }, { from: 'Support bot', it: ['Your account', 'is closed.'], think: [2, '@searches'], on: [2, '@answer'] }, { bad: 'Wrong', on: [2, '@wrong'] }] });
  var each = function (fn) { TURN.forEach(function (q) { [q[0], q[0] + 'd'].forEach(function (id) { fn(id, q[1]); }); }); };
  // the gears start, stop at the broken teeth, and jump back. a = [[sentence, word, lead], ...]
  var JAM = [[3, '@still', 500], [4, '@still', 500], [5, '@broken', 400], [6, '@bot', 0]];
  each(function (id, q) { var K = []; JAM.forEach(function (j) { K.push([j[0], j[1], { rz: 24 * q }, 420, j[2]], [j[0], j[1], { rz: 17 * q }, 90], [j[0], j[1], { rz: 24 * q }, 90], [j[0], j[1], { rz: 0 }, 320]); }); K.push([7, '@prove', { rz: 180 * q }, 2200, 0]); sc.play(id, { rz: 0 }, K); });
  [['h1', 0, 0, 3, '@still'], ['h2', 3, '@still', 5, '@three'], ['h3', 5, '@three', 7, '@find'], ['h4', 7, '@find', 7, '@prove'], ['h5', 7, '@prove']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 240, -60]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 120]] : [])); });
  sc.play('zg', {}, [[3, '@larger', { o: 0 }, 260, 0], [7, '@choose', { o: 1 }, 320, -500]]); sc.play('lg', { y: -30, o: 0 }, [[3, '@larger', { y: 0, o: 1 }, 420, -280], [7, '@choose', { o: 0 }, 300, 0]]);
  sc.play('ng', { x: 40, o: 0 }, [[4, '@new', { x: 0, o: 1 }, 420, 250], [7, '@choose', { x: 40, o: 0 }, 320]]); sc.play('sg', { x: 40, o: 0 }, [[4, '@second', { x: 0, o: 1 }, 420, 250], [7, '@choose', { x: 40, o: 0 }, 320]]);
  sc.fade('mc', 0, [[7, '@find', 1]]); sc.play('mg', {}, [[7, '@find', { s: 1.06 }, 240], [7, '@find', { s: 1 }, 260], [7, '@choose', { o: 0 }, 300]]); sc.play('m2g', { x: 60, o: 0 }, [[7, '@choose', { x: 0, o: 1 }, 460, -260]]);
  sc.play('all', { x: 84 }, [[4, '@new', { x: 0 }, 500, 700], [7, '@choose', { x: 84 }, 700, -300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Repair a', 'RAG bot'], ['It searches your pages,', 'and then answers from them'], { on: 6, wait: '@repair+300' }, '@searches', 104) + t.promise(92, 462, [['Find the broken part', '@find'], ['Choose one repair', '@choose'], ['Prove that it works', '@prove']], 7) };
  };
})();
