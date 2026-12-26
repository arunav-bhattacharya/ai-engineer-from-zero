/* Step 1, the opening in three parts: Sam at work, the terminal with the run of his two agents, and behind the scene the calls of the first agent: the same question four times, until the limit stops it.
   Then the second agent must answer with nothing, and it invents a bill. Beside the title his own code stops this answer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, P = 62, CH = 53, LY = 250, NY = 316, NP = 62, CALLS = ['@looks', '@asks', '@again', '@again#2'];
  // ---- the window: the run in the terminal, with the words of step 11 (errors: 0, proposal: bill_id = NONE)
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, st = function (id, v, s, c) { return T.g(id, T.t(x + 16, y + v + 38, s, 24, { b: 2, c: c || '#fff' })); };
    return T.cmd('w1', x, y, '$ python billpay_crew.py') + T.cmd('w2', x, y + 36, 'task: pay the power bill', { c: T.dark.dim })
      + T.card2('ca', x, y + 96, w, 'Agent 1, the clerk', '', '') + st('aw', 96, 'works') + st('as', 96, 'stopped', T.dark.bad) + T.card2('cb', x, y + 188, w, 'Agent 2, the planner', '', '') + st('bw', 188, 'waits', T.dark.dim) + st('ba', 188, 'answers')
      + T.cmd('w3', x, y + 294, 'limit: 4 calls') + T.cmd('w4', x, y + 330, 'proposal: bill_id = NONE', { c: T.dark.bad, b: 1 }) + T.did('w5', x, y + 388, 'errors: 0', { ok: 1 }) + T.did('w6', x, y + 424, 'Team finished', { ok: 1 });
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 122, low = function (id, i, s, f, c) { return T.g(id, T.bar(id + 'b', x, y + NY + i * NP, w, 54, s, { fill: f, c: c, b: 1, z: 23.5 })); }, ic = function (i, f) { return T.svg(f(x + w - 28, y + NY + i * NP + 27, 13)); };
    return T.top('h1', '', 'The calls of agent 1') + T.top('h2', '4', 'calls, and no bill', T.CLAY) + T.top('h3', '', 'An invented answer') + T.top('h4', '', 'Your code checks it')
      + CALLS.map(function (q, i) { var v = y + i * P; return T.svg(T.box(x, v, w, CH, 11, '#F3F6FB', 1.2)) + T.g('c' + i, T.svg(T.box(x, v, w, CH, 11, '#C6D9F6', 1.2)) + T.row(x + 60, v, CH, 'Find the bill', 23.5, { b: 1 })) + T.g('n' + i, T.row(x + w - 116, v, CH, 'nothing', 21.5, { w: 98, al: 'right', c: T.CLAY, b: 1 })) + T.svg('<circle cx="' + (x + 32) + '" cy="' + (v + CH / 2) + '" r="17" fill="#fff" stroke="' + T.INK + '" stroke-width="1.2"/>') + T.row(x + 15, v, CH, i + 1, 21.5, { w: 34, al: 'center', b: 1 }); }).join('')
      + T.bar('l0', x, y + LY, w, 54, '', { fill: '#DCE5F2' }) + T.g('lw', T.row(x + 18, y + LY, 54, 'Limit: 4 calls', 24, { b: 1 })) + T.g('lim', T.bar('l1', x, y + LY, w, 54, 'Limit: stop here', { fill: T.BLUE, c: '#fff', z: 24, b: 2 }))
      + [0, 1, 2].map(function (i) { return T.svg(T.box(x, y + NY + i * NP, w, 54, 11, '#F3F6FB', 1.2)); }).join('') + T.g('q0', T.row(x + 18, y + NY, 54, 'Agent 2 waits', 23, { c: T.MUT }))
      + low('m0', 0, 'Agent 2 must answer', '#C6D9F6') + low('m1', 1, 'It has no bill', '#DCE5F2') + T.g('m2', T.bar('m2b', x, y + NY + NP, w, 54, 'Pay bill: NONE', { fill: '#F6D5CB', c: T.CLAY, b: 2, z: 24 }) + ic(1, T.cross)) + low('m3', 2, 'No error comes', '#fff') + T.g('m4', T.bar('m4b', x, y + NY + 2 * NP, w, 54, 'Your code stops it', { fill: '#CFE8DF', c: '#22684A', b: 2, z: 24 }) + ic(2, T.tick));
  };
  sc = k.scr({ id: 'd1', pair: 'sam-office', side: 'left', hand: [610, 379, 560, 519], clean: 1, dark: 1, title: 'Terminal', tag: 'Sam, developer', sad: [4, '@invents'], three: [0], off: [6, '@multi'], ray: [1, '@builds'], x: 514, wide: 338, panelWidth: 356, shift: { x: -96 }, fade: 600, body: body, panel: panel });
  // his picture in a mirror: the opening before this one in the course has the same office, with Sam at the right side
  sc.html = sc.html.replace(/height:720px">/g, 'height:720px;transform:scaleX(-1)">');
  [['w2', 1, '@pay'], ['ca', 1, '@two'], ['cb', 1, '@agents'], ['w3', 3, '@limit'], ['w4', 4, '@pay'], ['w5', 5, '@no'], ['w6', 5, '@finished']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[q[1], q[2]]]); });
  sc.play('aw', { o: 0 }, [[2, '@first', { o: 1 }], [3, '@stops', { o: 0 }, 160, 160]]); sc.play('as', { o: 0 }, [[3, '@stops', { o: 1 }]]); sc.play('bw', { o: 0 }, [[2, '@first', { o: 1 }], [3, '@second', { o: 0 }, 160, 160]]); sc.play('ba', { o: 0 }, [[3, '@second', { o: 1 }]]);
  CALLS.forEach(function (q, i) { sc.play('c' + i, { y: -14, o: 0 }, [[2, q, { y: 0, o: 1 }, 280]]); sc.play('n' + i, { o: 0 }, [i < 3 ? [2, CALLS[i + 1], { o: 1 }, 220, 330] : [2, '@again#2', { o: 1 }, 220, -330]]); });
  sc.play('h1', {}, [[3, '@limit', { o: 0 }, 180, 180]]); sc.play('h2', { o: 0 }, [[3, '@limit', { o: 1 }], [4, '@invents', { o: 0 }, 180, 180]]); sc.play('h3', { o: 0 }, [[4, '@invents', { o: 1 }], [6, '@library', { o: 0 }, 180, 180]]); sc.play('h4', { o: 0 }, [[6, '@library', { o: 1 }]]);
  sc.play('lim', { y: -70, o: 0 }, [[3, '@limit', { o: 1 }, 120, 100], [3, '@limit', { y: 0 }, 380, -20]]);
  sc.play('lw', {}, [[3, '@limit', { o: 0 }, 140, 200]]); sc.play('q0', {}, [[3, '@second', { o: 0 }, 160, 160]]); sc.play('m0', { o: 0 }, [[3, '@second', { o: 1 }]]); sc.play('m1', { in: 1 }, [[4, '@has', {}], [4, '@invents', { o: 0 }, 160, 160]]); sc.play('m2', { in: 1 }, [[4, '@invents', {}]]);
  sc.play('m3', { in: 1 }, [[5, '@no', {}], [7, '@not', { o: 0 }, 160, 160]]); sc.play('m4', { in: 1 }, [[7, '@not', {}]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Multi-agent', 'frameworks'], ['A library that connects', 'several agents'], { on: 6, wait: '@multi+300' }, '@library', 104) + t.promise(92, 474, [['What a framework does', '@framework'], ['What it does not do', '@not'], ['When one agent is better', '@one']], 7) };
  };
})();
