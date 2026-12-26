/* Step 1, the opening in three parts: a customer in her kitchen at night, the phone with her question, and behind the scene the way of the work: the ticket hangs as a luggage tag between agent 1 and agent 2, above two bills. The lower part of the tag with the number tears off. Agent 2 asks only for a yes and names no bill, so the power bill gets the money.
   Beside the title the test finds the place, the number comes back, and the water bill is paid. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 8, y = B.y + 88, cx = x + w / 2, TW = 344, tx = cx - TW / 2, ty = y + 72, SE = ty + 168, SB = 66, AY = y + 322, IY = y + 384, IH = 102, OY = y + 500, hw = (w - 14) / 2;
    var ag = function (v, a) { return T.svg(T.box(x, v, w, 48, 8, d.c.mid, 1.5)) + T.row(x + 18, v, 48, a, 24, { b: 2 }); }, does = function (v, s) { return T.row(x + w - 238, v, 48, s, 22, { c: T.BLUE, b: 1, w: 220, al: 'right' }); };
    // the lower part of the tag, with a line of small holes at its upper edge
    var stub = function (id, f, c, chip) { return T.g(id, T.svg('<rect x="' + tx + '" y="' + (SE - 12) + '" width="' + TW + '" height="' + (SB + 12) + '" fill="' + f + '"/>' + d.line('M' + tx + ' ' + (SE - 12) + 'V' + (SE + SB) + 'H' + (tx + TW) + 'V' + (SE - 12), 0, 1.8) + d.line('M' + (tx + 7) + ' ' + SE + 'H' + (tx + TW - 6), '#7E8FB0', 1.8, '5 7') + T.box(tx + 146, SE + 12, 76, 44, 6, chip, 0)) + T.row(tx + 22, SE + 12, 44, 'Payment', 23, { c: T.MUT }) + T.row(tx + 146, SE + 12, 44, '43', 27, { b: 2, c: c, w: 76, al: 'center' }), cx, SE + SB / 2); };
    var bill = function (n, i, name, sum) { var X = x + i * (hw + 14), say = function (id, s, c, f, ic) { return T.g(n + id, (f ? T.svg(d.sheet(X, IY, hw, IH, f, 20)) : '') + (ic ? T.svg(ic(X + hw - 26, IY + 80, 13)) : '') + T.row(X + 16, IY + 65, 30, s, 22, { c: c, b: 1 })); };
      return T.svg(d.sheet(X, IY, hw, IH, '#fff', 20)) + say('0', 'Not paid', T.MUT) + (i ? say('2', 'Paid', T.CLAY, d.c.clay, T.cross) : say('1', 'Failed before', T.BLUE, '#DCE5F2') + say('3', 'Paid', '#22684A', d.c.green, T.tick)) + T.row(X + 16, IY + 6, 32, name, 24, { b: 2 }) + T.row(X + 16, IY + 36, 28, sum, 21.5); };
    var zig = d.many(20, function (i) { return 'l' + TW / 20 + ' ' + (i % 2 ? 6 : -6); }), end = function (id, s, c, ic) { return T.g(id, T.svg(ic(x + 15, OY + 20, 13)) + T.row(x + 40, OY, 40, s, 23, { b: 1, c: c })); };
    return T.top('h1', '', 'Two agents, one ticket') + T.top('h2', '', 'The number is lost') + T.top('h3', '', 'The wrong bill is paid') + T.top('h4', '', 'Here is the fault') + T.top('h5', '', 'The right bill is paid')
      + ag(y, 'Agent 1') + does(y, 'writes the ticket') + ag(AY, 'Agent 2') + ['pays', 'asks: pay now?'].map(function (q, i) { return T.g('bt' + i, does(AY, q)); }).join('')
      // the tag: cut corners, a ring around the hole, the strap up to agent 1, and a torn edge where the number was
      + T.g('t', T.svg(d.shape('M' + tx + ' ' + SE + 'V' + (ty + 38) + 'L' + (tx + 44) + ' ' + ty + 'H' + (tx + TW - 44) + 'L' + (tx + TW) + ' ' + (ty + 38) + 'V' + SE + zig.replace(/l([\d.]+)/g, 'l-$1') + 'Z', '#fff', 1.8) + d.disc(cx, ty + 26, 15, d.c.mid, 1.4) + d.disc(cx, ty + 26, 8, '#fff', 1.4) + d.line('M' + (cx - 4) + ' ' + (ty + 26) + 'V' + (y + 49) + 'M' + (cx + 4) + ' ' + (ty + 26) + 'V' + (y + 49), 0, 1.6) + d.line('M' + (tx + 22) + ' ' + (ty + 98) + 'H' + (tx + TW - 22), '#AEBBD2', 1.3))
        + T.row(tx + 22, ty + 52, 40, 'Ticket', 26, { b: 2 }) + T.row(tx + 22, ty + 106, 46, 'Job', 23, { c: T.MUT }) + T.row(tx + 146, ty + 106, 46, 'Pay it again', 24, { b: 1 }))
      + T.g('q', T.svg(d.line('M' + (tx + 3) + ' ' + (SE + 14) + 'V' + (SE + SB) + 'H' + (tx + TW - 3) + 'V' + (SE + 14), d.c.red, 1.8, '7 7')) + T.row(tx, SE + 14, 44, 'No number', 24, { w: TW, al: 'center', c: T.CLAY, b: 1 }))
      + bill('w', 0, 'Water bill', '$41.75') + bill('p', 1, 'Power bill', '$84.20')
      + end('oy', 'Yes. But for which bill?', T.CLAY, T.cross) + end('oe', '0 errors', T.MUT, function (a, b) { return T.tick(a, b, 13, '#8794AE'); }) + end('o2', 'A test finds this each time', '#22684A', T.tick)
      + stub('n', '#fff', '#fff', T.BLUE) + stub('g', d.c.green, '#fff', d.c.ok) + T.g('fr', T.svg(T.box(tx - 7, SE + 11, TW + 14, SB - 11, 6, d.c.clay, 3.4, d.c.red)) + T.row(tx, SE + 11, SB - 11, 'No number', 26, { w: TW, al: 'center', c: T.CLAY, b: 2 }));
  };
  sc = k.scr({ id: 'd1', open: 1, pair: 'cu12-night', clean: 1, big: { x: 0 }, small: .8, tag: 'Customer', app: 'Bill app', sad: [5, '@power'], three: [2, '@agents'], off: [7, '@this'], cue: { want: ['The water bill', [5, '@water']], got: ['The power bill', [5, '@power']] }, panel: panel,
    chat: [{ me: ['My payment 43', 'failed. Please pay', 'that bill again.'], on: [1, '@my'] }, { from: 'Bill app', it: ['Shall I pay now?'], think: [1, '@again'], on: [4, '@shall'] }, { me: ['Yes.'], on: [4, '@yes'] }, { it: ['Done! Your payment', 'is scheduled.'], think: [5, '@agent'], on: [6, '@done'] }] });
  [['h1', null, [3, '@loses']], ['h2', [3, '@loses'], [5, '@pays']], ['h3', [5, '@pays'], [7, '@find']], ['h4', [7, '@find'], [7, '@keep']], ['h5', [7, '@keep']]].forEach(function (q) { var K = []; if (q[1]) K.push(q[1].concat([{ o: 1 }])); if (q[2]) K.push(q[2].concat([{ o: 0 }, 180, 180])); sc.play(q[0], q[1] ? { o: 0 } : {}, K); });
  sc.play('t', { y: -40, o: 0 }, [[2, '@ticket', { y: 0, o: 1 }, 380]]); sc.play('q', { o: 0 }, [[3, '@number', { o: 1 }], [7, '@keep', { o: 0 }, 160]]);
  // the number: it hangs on the ticket, then its part tears off and falls away
  sc.play('n', { y: -40, o: 0 }, [[2, '@ticket', { y: 0, o: 1 }, 380], [3, '@loses', { y: 16 }, 240, 100], [3, '@loses', { y: 250 }, 560, -140], [3, '@number', { o: 0 }, 200, -60]]);
  sc.play('w1', { o: 0 }, [[5, '@water', { o: 1 }], [7, '@keep', { o: 0 }, 200]]); sc.play('w0', {}, [[5, '@water', { o: 0 }, 160]]); sc.play('w3', { o: 0 }, [[7, '@fault', { o: 1 }]]);
  sc.play('p2', { o: 0 }, [[5, '@pays', { o: 1 }], [7, '@keep', { o: 0 }, 200]]); sc.play('p0', {}, [[5, '@pays', { o: 0 }, 160], [7, '@keep', { o: 1 }]]);
  sc.play('oy', { o: 0 }, [[4, '@yes', { o: 1 }, 260], [6, '@done', { o: 0 }, 160, 160]]); sc.play('bt0', {}, [[4, '@asks', { o: 0 }, 160, 160], [5, '@pays', { o: 1 }, 240]]); sc.play('bt1', { o: 0 }, [[4, '@asks', { o: 1 }, 240], [5, '@pays', { o: 0 }, 160, 160]]); sc.play('oe', { o: 0 }, [[6, '@error', { o: 1 }], [7, '@away', { o: 0 }, 160, 160]]); sc.play('o2', { o: 0 }, [[7, '@away', { o: 1 }]]);
  sc.play('fr', { o: 0 }, [[7, '@find', { o: 1 }], [7, '@keep', { o: 0 }, 200]]); sc.play('g', { y: 60, o: 0 }, [[7, '@keep', { y: 0, o: 1 }, 380]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Test the', 'team'], ['Look at the result first,', 'then at the way to it'], { on: 7, wait: '@this+500' }, '@team', 104) + t.promise(92, 474, [['Test a team of agents', '@agents'], ['Find the one that failed', '@failed'], ['Keep the fault away', '@away']], 7) };
  };
})();
