/* Step 1, the opening in three parts: Sam at work, the terminal with the run of his two agents, and behind the scene a recorder with a tape: it holds the calls of the first agent, the same question four times, until the limit locks it.
   Then a strip of paper comes out: the second agent must answer with nothing, and it invents a bill. Beside the title his own code stops this answer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, P = 45, NP = 50, CALLS = ['@looks', '@asks', '@again', '@again#2'];
  // ---- the window: the run in the terminal, with the words of step 11 (errors: 0, proposal: bill_id = NONE)
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, st = function (id, v, s, c) { return T.g(id, T.t(x + 16, y + v + 38, s, 24, { b: 2, c: c || '#fff' })); };
    return T.cmd('w1', x, y, '$ python billpay_crew.py') + T.cmd('w2', x, y + 36, 'task: pay the power bill', { c: T.dark.dim })
      + T.card2('ca', x, y + 96, w, 'Agent 1, the clerk', '', '') + st('aw', 96, 'works') + st('as', 96, 'stopped', T.dark.bad) + T.card2('cb', x, y + 188, w, 'Agent 2, the planner', '', '') + st('bw', 188, 'waits', T.dark.dim) + st('ba', 188, 'answers')
      + T.cmd('w3', x, y + 294, 'limit: 4 calls') + T.cmd('w4', x, y + 330, 'proposal: bill_id = NONE', { c: T.dark.bad, b: 1 }) + T.did('w5', x, y + 388, 'errors: 0', { ok: 1 }) + T.did('w6', x, y + 424, 'Team finished', { ok: 1 });
  };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 8, y = B.y + 90, WY = y + 94, LY = y + 292, PY = y + 362, tx = x + 22, tw = w - 44, px = x + 20, pw = w - 40;
    var low = function (id, i, s, f, c, ic, z) { var v = PY + 14 + i * NP; return T.g(id, T.svg((ic ? T.box(px + 10, v, pw - 20, 46, 4, f, 0) + ic(px + pw - 32, v + 23, 13) : '')) + T.row(px + 24, v, 46, s, z || 23, { b: ic ? 2 : 1, c: c })); };
    var reel = function (i) { var cx = i ? x + w - 82 : x + 82, cy = y + 53; return T.g('rl' + i, T.svg(d.disc(cx, cy, 32, '#fff', 1.5) + d.disc(cx, cy, i ? 25 : 18, d.c.mid, 1.2) + d.disc(cx, cy, 10, '#fff', 1.3) + d.many(3, function (q) { var a = q * 2.0944; return d.line('M' + cx + ' ' + cy + 'L' + (cx + 9 * Math.sin(a)).toFixed(1) + ' ' + (cy - 9 * Math.cos(a)).toFixed(1), 0, 2); })), cx, cy); };
    return T.top('h1', '', 'The calls of agent 1') + T.top('h2', '4', 'calls, and no bill', T.CLAY) + T.top('h3', '', 'An invented answer') + T.top('h4', '', 'Your code checks it')
      // the strip of paper comes out below the case, so it lies behind it
      + T.g('pp', T.svg(d.slip(px, PY - 12, pw, 190, '#fff')))
      // the case: feet, screws, two reels with the tape, the window with four calls, the bar of the limit, the slot of the paper
      + T.svg(T.box(x, y, w, 364, 14, d.c.blue, 1.8) + [[14, 14], [w - 14, 14], [12, 351], [w - 12, 351]].map(function (a) { return d.disc(x + a[0], y + a[1], 5, '#fff', 1.2) + d.line('M' + (x + a[0] - 3) + ' ' + (y + a[1]) + 'h6', 0, 1.2); }).join('') + d.line('M' + (x + 82) + ' ' + (y + 21) + 'H' + (x + w - 82), 0, 1.6) + T.box(x + w / 2 - 30, y + 14, 60, 22, 3, d.c.mid, 1.3) + T.box(tx, WY - 4, tw, 4 * P + 9, 5, '#fff', 1.5) + d.many(12, function (i) { return T.box(tx + 7, WY + 5 + i * 15.2, 8, 7, 2, d.c.mid, 0) + T.box(tx + tw - 15, WY + 5 + i * 15.2, 8, 7, 2, d.c.mid, 0); }) + T.box(px + 2, y + 348, pw - 4, 8, 4, T.INK, 0))
      + reel(0) + reel(1)
      + CALLS.map(function (q, i) { var v = WY + i * P; return T.g('c' + i, T.svg(T.box(tx + 22, v + 2, tw - 44, P - 4, 3, '#C6D9F6', 1.1)) + T.row(tx + 34, v, P, i + 1, 21.5, { b: 2, c: T.BLUE }) + T.row(tx + 58, v, P, 'Find the bill', 22, { b: 1 })) + T.g('n' + i, T.row(tx + tw - 130, v, P, 'nothing', 21, { w: 98, al: 'right', c: T.CLAY, b: 1 })); }).join('')
      + T.svg(T.box(tx, LY, tw, 48, 5, d.c.pale, 1.4)) + T.g('lw', T.row(tx + 50, LY, 48, 'Limit: 4 calls', 23, { b: 1 }) + T.svg(d.lock(tx + 27, LY + 22, .8, d.c.grey, 1))) + T.g('lim', T.svg(T.box(tx, LY, tw, 48, 5, T.BLUE, 1.4) + d.lock(tx + 27, LY + 22, .8, '#7FA3DC')) + T.row(tx + 50, LY, 48, 'Limit: stop here', 23, { b: 2, c: '#fff' }))
      + low('m0', 0, 'Agent 2 must answer', '#fff', 0) + low('m1', 1, 'It has no bill', '#fff', 0) + low('m2', 1, 'Pay bill: NONE', d.c.clay, T.CLAY, T.cross) + low('m3', 2, 'No error comes', '#fff', 0) + low('m4', 2, 'Your code stops it', d.c.green, '#22684A', T.tick);
  };
  k.dir = '';
  sc = k.scr({ id: 'd1', open: 1, pair: 'sam-office', side: 'left', hand: [610, 379, 560, 519], clean: 1, dark: 1, title: 'Terminal', tag: 'Sam, developer', sad: [4, '@invents'], three: [0], off: [6, '@multi'], cue: { want: ['The real power bill', [1, '@bill']], got: ['A bill named none', [4, '@none']] }, ray: [1, '@builds'], x: 514, wide: 338, panelWidth: 356, shift: { x: -96 }, fade: 600, body: body, panel: panel });
  // his picture in a mirror: the opening before this one in the course has the same office, with Sam at the right side
  sc.html = sc.html.replace(/height:720px">/g, 'height:720px;transform:scaleX(-1)">');
  [['w2', 1, '@pay'], ['ca', 1, '@two'], ['cb', 1, '@agents'], ['w3', 3, '@limit'], ['w4', 4, '@pay'], ['w5', 5, '@no'], ['w6', 5, '@finished']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('aw', { o: 0 }, [[2, '@first', { o: 1 }], [3, '@stops', { o: 0 }, 160, 160]]); sc.play('as', { o: 0 }, [[3, '@stops', { o: 1 }]]); sc.play('bw', { o: 0 }, [[2, '@first', { o: 1 }], [3, '@second', { o: 0 }, 160, 160]]); sc.play('ba', { o: 0 }, [[3, '@second', { o: 1 }]]);
  CALLS.forEach(function (q, i) { sc.play('c' + i, { y: -14, o: 0 }, [[2, q, { y: 0, o: 1 }, 280]]); sc.play('n' + i, { o: 0 }, [i < 3 ? [2, CALLS[i + 1], { o: 1 }, 220, 330] : [2, '@again#2', { o: 1 }, 220, -330]]); });
  sc.play('h1', {}, [[3, '@limit', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[3, '@limit', { o: 1 }], [4, '@invents', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@invents', { o: 1 }], [7, '@not', { o: 0 }, 180, 180]]); sc.play('h4', { o: 0 }, [[7, '@not', { o: 1 }]]);
  // each call turns the reels, then the limit stops them. The paper comes out when the second agent must answer
  [0, 1].forEach(function (i) { sc.play('rl' + i, {}, CALLS.map(function (q, n) { return [2, q, { rz: 120 * (n + 1) }, 600, 60]; })); });
  sc.play('pp', { y: -190 }, [[3, '@second', { y: 0 }, 700, 350]]);
  sc.play('lim', { s: .96, o: 0 }, [[3, '@limit', { s: 1, o: 1 }, 240, 60]]);
  sc.play('lw', {}, [[3, '@limit', { o: 0 }, 140, 200]]); sc.play('m0', { o: 0 }, [[3, '@second', { o: 1 }, 280, -300]]); sc.play('m1', { in: 1 }, [[4, '@has', {}], [4, '@invents', { o: 0 }, 160, 160]]); sc.play('m2', { in: 1 }, [[4, '@invents', {}]]);
  sc.play('m3', { in: 1 }, [[5, '@no', {}], [7, '@not', { o: 0 }, 160, 160]]); sc.play('m4', { in: 1 }, [[7, '@not', {}]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Multi-agent', 'frameworks'], ['A library that connects', 'several agents'], { on: 6, wait: '@multi+300' }, '@library', 104) + t.promise(92, 474, [['What a framework does', '@framework'], ['What it does not do', '@not'], ['When one agent is better', '@one']], 7) };
  };
})();
