/* Step 1, the opening in three parts: a customer in a hotel room, the phone with the support bot, and behind the scene an instrument panel with a round place for each half of the bot: the search and the AI model. Two developers blame two different halves. Both places have a blind cover:
   there is only one gauge, for the final answer. At the title, each half gets its own gauge. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  // the panel is an instrument panel: a plate with three round places. Above, one place for each half of the bot, first with a blind cover, later with a gauge. Below, the one gauge for the final answer
  var panel = function (B, T) {
    var d = T.d, x = B.x + 2, w = B.w - 4, y = B.y + 90, R = 96, C = [x + 114, x + w - 114], cy = y + 118, gy = y + 424, gx = x + 114, lay = function (id, s) { return '<div class="a" id="' + T.id(id) + '" style="inset:0">' + s + '</div>'; };
    var pt = function (cx, v, a, r) { return (cx + Math.sin(a) * r).toFixed(1) + ' ' + (v - Math.cos(a) * r).toFixed(1); }, screw = function (a, b) { return d.disc(a, b, 6, '#fff', 1.2) + d.line('M' + (a - 3.6) + ' ' + b + 'h7.2', T.INK, 1.2); };
    var cover = function (cx, v) { return d.disc(cx, v, R, '#BFD0EE', 1.6) + d.disc(cx, v, R - 9, '#F4F7FC', 1.2) + [45, 135, 225, 315].map(function (g) { var q = pt(cx, v, g * Math.PI / 180, R - 21).split(' '); return screw(+q[0], +q[1]); }).join(''); };
    var face = function (cx, v, fill) { return d.disc(cx, v, R, '#BFD0EE', 1.6) + d.disc(cx, v, R - 9, fill, 1.2) + d.many(21, function (q) { var a = (-135 + q * 13.5) * Math.PI / 180; return d.line('M' + pt(cx, v, a, R - 16) + 'L' + pt(cx, v, a, R - (q % 10 ? 23 : 31)), T.INK, q % 10 ? 1.1 : 2); }); };
    var needle = function (id, cx, v, c) { return T.g(id, T.svg(d.shape('M' + (cx - 4) + ' ' + (v + 14) + 'L' + (cx - 1) + ' ' + (v - 60) + 'h2L' + (cx + 4) + ' ' + (v + 14) + 'z', c, 0)), cx, v) + T.svg(d.disc(cx, v, 8, '#fff', 2)); };
    var half = function (i, id, a, s, dev, score, fill, col) {
      return T.g(id, T.svg(cover(C[i], cy)) + lay(id + '1', T.svg(T.box(C[i] - 70, cy - 32, 140, 64, 3, '#F6D5CB', 1.2)) + T.t(C[i] - 70, cy - 25, dev + '<br>wrong here', 20.5, { b: 1, c: T.CLAY, w: 140, al: 'center' })) + T.g(id + 'q', T.row(C[i] - 50, cy - 42, 84, '?', 70, { b: 1, c: T.CLAY, w: 100, al: 'center' }), C[i], cy)
        + lay(id + '2', T.svg(face(C[i], cy, fill)) + T.row(C[i] - 50, cy + 47, 32, score, 24, { b: 2, c: col, w: 100, al: 'center' }) + needle(id + 'n', C[i], cy, col))
        + T.t(C[i] - 106, cy + 108, a, 27, { b: 2, w: 212, al: 'center' }) + T.t(C[i] - 106, cy + 144, s, 21, { c: T.MUT, w: 212, al: 'center' }), C[i], cy);
    };
    return T.top('h1', '', 'The bot has two halves') + T.top('h2', '', 'One score for the bot') + T.top('h3', '', 'One score for each half')
      + T.svg(T.box(x, y, w, 540, 10, '#DCE6F6', 1.8) + [[x + 16, y + 16], [x + w - 16, y + 16], [x + 16, y + 524], [x + w - 16, y + 524]].map(function (q) { return screw(q[0], q[1]); }).join('') + d.line('M' + (x + 32) + ' ' + (y + 305) + 'h' + (w - 64), '#8EA3C6', 1.3) + d.disc(C[0], cy, R, '#F4F7FC', 1.3, '#8EA3C6') + d.disc(C[1], cy, R, '#F4F7FC', 1.3, '#8EA3C6'))
      + T.g('ho', T.svg(d.disc(gx, gy, R, '#F4F7FC', 1.3, '#8EA3C6')))
      + half(0, 's', 'Search', 'Finds the help pages', 'Developer 2:', '1 of 2', '#F6D5CB', T.CLAY) + half(1, 'm', 'AI model', 'Writes the answer', 'Developer 1:', '2 of 2', '#CFE8DF', '#2F7D55')
      + T.g('f', T.svg(face(gx, gy, '#F6D5CB')) + needle('fn', gx, gy, T.CLAY) + T.t(x + 236, gy - 50, 'The final answer', 23, { c: T.MUT }) + T.t(x + 236, gy - 16, '0 of 1', 44, { b: 2, c: T.CLAY }) + T.svg(T.cross(x + w - 40, gy + 12, 15)))
      + T.g('fx', T.svg(T.box(x + 34, gy - 62, w - 68, 124, 6, T.BLUE, 1.4) + T.box(x + 34, gy - 62, w - 68, 124, 6, T.BLUE, 1.4)) + T.t(x + 34, gy - 44, 'Repair first', 24, { c: '#fff', w: w - 68, al: 'center' }) + T.t(x + 34, gy - 8, 'The search', 40, { b: 2, c: '#fff', w: w - 68, al: 'center' }));
  };
  sc = k.scr({ id: 'e1', open: 1, pair: 'cu10-hotel', clean: 1, tag: 'Customer', app: 'Support bot', sad: [2, '@page'], three: [3, '@this'], off: [6, '@rag'], cue: { want: ['$10,000', [2, '@ten']], got: ['$5,000', [2, '@five']] }, panel: panel,
    chat: [{ me: ['How much can', 'I pay at once?'], on: [1, '@how'] }, { from: 'Support bot', it: ['You can pay', '$5,000.'], think: [2, '@bot'], on: [2, '@five'] }, { ok: 'Help page: $10,000', on: [2, '@ten'] }] });
  sc.play('h1', {}, [[5, '@score', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[5, '@score', { o: 1 }, 300, -200], [6, '@opens', { o: 0 }, 200]]); sc.play('h3', { o: 0 }, [[6, '@opens', { o: 1 }, 300, -200]]);
  sc.play('s', { in: 1 }, [[3, '@searches', {}, 320, 300]]); sc.play('m', { in: 1 }, [[3, '@model', {}, 320, 300]]);
  sc.fade('m1', 0, [[4, '@model', 1], [5, '@final', 0, 200, -700]]); sc.fade('s1', 0, [[4, '@search', 1], [5, '@final', 0, 200, -700]]);
  sc.play('f', { in: 1 }, [[5, '@final', {}, 320, 200], [7, '@half', { o: 0 }, 200]]);
  // the blind covers: nobody can prove which half is wrong. Then each cover gives its place to a gauge
  ['s', 'm'].forEach(function (q, i) { sc.play(q + 'q', { s: .7, o: 0 }, [[5, '@nobody', { s: 1, o: 1 }, 260, -i * 160], [6, '@opens', { o: 0 }, 200]]); });
  sc.fade('s2', 0, [[6, '@opens', 1, 320, -160]]); sc.fade('m2', 0, [[6, '@opens', 1, 320, -160]]); sc.play('fn', { rz: -135 }, []);
  sc.play('sn', { rz: -135 }, [[6, '@half', { rz: 0 }, 700, 100]]); sc.play('mn', { rz: -135 }, [[6, '@own', { rz: 135 }, 800, -100]]);
  sc.play('ho', {}, [[7, '@half', { o: 0 }, 200]]); sc.play('fx', { in: 1 }, [[7, '@half', {}, 320, -150]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['RAG', 'evaluation'], ['A score for the search,', 'and a score for the answer'], { on: 6, wait: '@evaluation' }, '@gives', 104) + t.promise(92, 462, [['Measure the search', '@measure'], ['Measure the answer', '@halves'], ['Know what to repair first', '@know']], 8) };
  };
})();
