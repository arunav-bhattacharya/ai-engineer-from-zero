/* Step 1, the opening in three parts: a customer with a letter from the bank, the phone with a wrong answer, and behind the scene a chain on a hook with three links: pages, search, AI model. At its end hangs the right answer. The hook comes up without it, because the link in the middle is broken. A larger model, a new prompt and a second search come in, and nothing changes. At the title a new link takes the place of the broken one, and the chain lifts the answer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel is a chain on a hook: three links between the hook and the weight, the right answer. The link in the middle is broken, so the hook comes up without the weight
  var LIFT = 28;
  var panel = function (B, T) {
    var d = T.d, cx = B.x + 118, W = 152, H = 108, P = 124, y1 = B.y + 158, Y = [y1, y1 + P, y1 + 2 * P], ground = B.y + 626, wt = y1 + 3 * P + 4, side = cx + 95 + 24 + W / 2;
    // one link: a thick line with an edge; open = a break in the middle of its lower side. words inside. con = a link that is seen from its narrow side and holds two others together
    var link = function (id, X, v, w, c, words, o) { o = o || {}; var q = o.t || 17, a = X - w / 2 + q / 2, z = X + w / 2 - q / 2, t = v + q / 2, b = v + H - q / 2, r = 34, g = o.open ? 17 : 0;
      var path = 'M' + (X + g) + ' ' + b + 'H' + (z - r) + 'a' + r + ' ' + r + ' 0 0 0 ' + r + ' ' + -r + 'V' + (t + r) + 'a' + r + ' ' + r + ' 0 0 0 ' + -r + ' ' + -r + 'H' + (a + r) + 'a' + r + ' ' + r + ' 0 0 0 ' + -r + ' ' + r + 'V' + (b - r) + 'a' + r + ' ' + r + ' 0 0 0 ' + r + ' ' + r + 'H' + (X - g) + (g ? '' : 'Z'), cap = function (e, sw) { return e.replace('stroke-linecap="round"', 'stroke-linecap="butt"'); };
      return T.g(id, T.svg(cap(d.line(path, T.INK, q + 3)) + (g ? cap(d.line(path.replace('M' + (X + g), 'M' + (X + g + 1.5)).replace(new RegExp('H' + (X - g) + '$'), 'H' + (X - g - 1.5)), c, q)) : cap(d.line(path, c, q)))) + T.t(X - w / 2, v + H / 2 - words.length * 13.5 - 1, words.join('<br>'), o.z || 22.5, { b: 1, w: w, al: 'center', lh: 1.2 }), X, v + H / 2); };
    var con = function (X, v, h) { return T.box(X - 7, v, 14, h, 7, '#fff', 1.6); }, flat = function (X, v, w) { return T.box(X, v - 7, w, 14, 7, '#fff', 1.6); };
    var load = function (c) { return d.shape('M' + (cx - 95) + ' ' + (wt + 20) + 'h190l22 72h-234z', c, 1.7); };
    return T.top('h1', '', 'Three parts of the bot') + T.top('h2', '', 'Still wrong', T.CLAY) + T.top('h3', '3', 'weeks, still wrong') + T.top('h4', '', 'One broken part') + T.top('h5', '', 'One repair, and it works')
      + T.svg(d.line('M' + B.x + ' ' + (ground + 1) + 'h' + B.w, 0, 2) + d.many(18, function (i) { return d.line('M' + (B.x + 14 + i * 25) + ' ' + (ground + 2) + 'l-8 8', '#8FA8D2', 1.2); }))
      + T.g('all', T.g('up', T.svg(d.line('M' + (cx - 5) + ' ' + (B.y + 116) + 'v24M' + (cx + 5) + ' ' + (B.y + 116) + 'v24', 0, 1.5) + T.box(cx - 13, B.y + 138, 26, 16, 3, d.c.mid, 1.5)) + link('a', cx, Y[0], W, d.c.mid, ['Pages']) + T.svg(con(cx, B.y + 146, 33))
          + T.g('mg', link('m', cx, Y[1], W, d.c.mid, ['Search'], { open: 1 }) + T.g('mc', T.deco(link('mx', cx, Y[1], W, d.c.red, ['Search'], { open: 1 })))) + link('m2', cx, Y[1], W, d.c.ok, ['Search'])
          + T.g('sg', link('s', side, Y[1], W, d.c.blue, ['Second', 'search']) + T.svg(flat(cx + W / 2 - 23, Y[1] + H / 2, side - cx - W + 46)))
          + T.svg(con(cx, Y[0] + H - 21, P - H + 42)))
        + T.g('low', T.svg(con(cx, Y[2] + H - 21, 70)) + T.svg(load(d.c.blue)) + T.g('wg', T.svg(load(d.c.green))) + T.row(cx - 90, wt + 20, 72, 'The right answer', 22.5, { b: 2, w: 180, al: 'center' }) + link('z', cx, Y[2], W, d.c.mid, ['AI model']) + link('l', cx, Y[2], 190, T.BLUE, ['Larger', 'model'], { t: 21 })
          + T.g('ng', link('n', side, Y[2], W, d.c.blue, ['New', 'prompt']) + T.svg(flat(cx + 95 - 27, Y[2] + H / 2, side - cx - W / 2 - 95 + 50)))
          + T.svg(con(cx, Y[1] + H - 21, P - H + 42)))
        + T.svg(T.box(cx - 92, B.y + 94, 184, 24, 3, d.c.mid, 1.6) + [cx - 78, cx + 78].map(function (q) { return d.disc(q, B.y + 106, 3.4, '#fff', 1.2); }).join('')));
  };

  sc = k.scr({ id: 'c1', open: 1, pair: 'cu9-hall', clean: 1, tag: 'Customer', app: 'Support bot', sad: [2, '@wrong'], three: [3, '@team'], off: [6, '@repair'], cue: { want: ['What the code means', [1, '@mean']], got: ['Your account is closed', [2, '@wrong']] }, panel: panel,
    chat: [{ me: ['What does the', 'code R03 mean?'], on: [1, '@what'] }, { from: 'Support bot', it: ['Your account', 'is closed.'], think: [2, '@searches'], on: [2, '@answer'] }, { bad: 'Wrong', on: [2, '@wrong'] }] });
  // the hook pulls, the open link slips off, and the hook goes down again. a = [[sentence, word, lead], ...]
  var JAM = [[3, '@still', 500], [4, '@still', 500], [5, '@broken', 400], [6, '@bot', 0]];
  sc.play('up', {}, JAM.reduce(function (K, j) { return K.concat([[j[0], j[1], { y: -LIFT }, 420, j[2]], [j[0], j[1], { y: 0 }, 380, j[2] - 720]]); }, []).concat([[7, '@find', { y: -LIFT }, 420], [7, '@choose', { y: 0 }, 420, 200], [7, '@prove', { y: -LIFT }, 900, 0]]));
  sc.play('low', {}, [[7, '@prove', { y: -LIFT }, 900, 0]]); sc.fade('wg', 0, [[7, '@prove', 1, 400, -500]]);
  [['h1', 0, 0, 3, '@still'], ['h2', 3, '@still', 5, '@three'], ['h3', 5, '@three', 7, '@find'], ['h4', 7, '@find', 7, '@prove'], ['h5', 7, '@prove']].forEach(function (q) { sc.play(q[0], q[1] ? { o: 0 } : {}, (q[1] ? [[q[1], q[2], { o: 1 }, 240, -60]] : []).concat(q[3] ? [[q[3], q[4], { o: 0 }, 160, 120]] : [])); });
  sc.play('z', {}, [[3, '@larger', { o: 0 }, 260, 0], [7, '@choose', { o: 1 }, 320, -500]]); sc.play('l', { y: -20, o: 0 }, [[3, '@larger', { y: 0, o: 1 }, 420, -280], [7, '@choose', { o: 0 }, 300, 0]]);
  sc.play('ng', { x: 40, o: 0 }, [[4, '@new', { x: 0, o: 1 }, 420, 250], [7, '@choose', { x: 40, o: 0 }, 320]]); sc.play('sg', { x: 40, o: 0 }, [[4, '@second', { x: 0, o: 1 }, 420, 250], [7, '@choose', { x: 40, o: 0 }, 320]]);
  sc.fade('mc', 0, [[7, '@find', 1]]); sc.play('mg', {}, [[7, '@choose', { o: 0 }, 240]]); sc.play('m2', { x: 60, o: 0 }, [[7, '@choose', { x: 0, o: 1 }, 460, -260]]);
  sc.play('all', { x: 108 }, [[4, '@new', { x: 0 }, 500, 700], [7, '@choose', { x: 108 }, 700, -300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Repair a', 'RAG bot'], ['It searches your pages,', 'and then answers from them'], { on: 6, wait: '@repair+750' }, '@searches', 104) + t.promise(92, 462, [['Find the broken part', '@find'], ['Choose one repair', '@choose'], ['Prove that it works', '@prove']], 7) };
  };
})();
