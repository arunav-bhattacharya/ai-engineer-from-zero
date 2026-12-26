/* Step 1, the opening in three parts: a customer in her kitchen at night, the phone with her question, and behind the scene the way of the work: agent 1, the ticket, agent 2, and two bills. The number falls out of the ticket. Agent 2 asks only for a yes and names no bill, so the power bill gets the money.
   Beside the title the test finds the place, the number comes back, and the water bill is paid. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, A = 54, TY = 66, TH = 168, BY = 246, IY = 312, IH = 108, OY = 432;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, hw = (w - 12) / 2, NX = x + 172, NW = w - 186, NY = y + TY + 110;
    var ag = function (id, v, a, c) { return T.g(id, T.bar(id + 'b', x, y + v, w, A, a, { fill: '#C6D9F6', b: 2, z: 24, right: c, rw: 220, rz: 22 })); }, num = function (id, s, f, c) { return T.g(id, T.bar(id + 'b', NX, NY, NW, 46, s, { fill: f, c: c, b: 2, z: 24, mid: 1 }), NX + NW / 2, NY + 23); };
    var bill = function (n, i, name, sum) { var X = x + i * (hw + 12), v = y + IY, say = function (id, s, c, f, ic) { return T.g(n + id, (f ? T.svg(T.box(X, v, hw, IH, 13, f, 1.3)) : '') + (ic ? T.svg(ic(X + hw - 26, v + 28, 13)) : '') + T.row(X + 18, v + 66, 32, s, 22, { c: c, b: 1 })); };
      return T.svg(T.box(X, v, hw, IH, 13, '#F3F6FB', 1.3)) + say('0', 'Not paid', T.MUT) + say('1', 'Failed before', T.BLUE, '#DCE5F2') + say('2', 'Paid', T.CLAY, '#F6D5CB', T.cross) + say('3', 'Paid', '#22684A', '#CFE8DF', T.tick) + T.row(X + 18, v + 10, 34, name, 24, { b: 2 }) + T.row(X + 18, v + 40, 30, sum, 21.5); };
    var ans = function (id, s, f, c, ic) { return T.g(id, T.bar(id + 'b', x, y + OY, w, 60, s, { fill: f, c: c, b: 1, z: 23.5 }) + (ic ? T.svg(ic(x + w - 30, y + OY + 30, 14)) : '')); };
    return T.top('h1', '', 'Two agents, one ticket') + T.top('h2', '', 'The number is lost') + T.top('h3', '', 'The wrong bill is paid') + T.top('h4', '', 'Here is the fault') + T.top('h5', '', 'The right bill is paid')
      + ag('a', 0, 'Agent 1', 'writes the ticket') + ag('b', BY, 'Agent 2') + ['pays', 'asks: pay now?'].map(function (q, i) { return T.g('bt' + i, T.row(x + w - 238, y + BY, A, q, 22, { c: T.BLUE, b: 1, w: 220, al: 'right' })); }).join('')
      + T.svg('<rect x="' + x + '" y="' + (y + TY) + '" width="' + w + '" height="' + TH + '" rx="13" fill="none" stroke="#AEBBD2" stroke-width="1.5" stroke-dasharray="7 7"/>')
      + T.g('t', T.svg(T.box(x, y + TY, w, TH, 13, '#fff', 1.4) + '<path d="M' + x + ' ' + (y + TY + 48) + 'H' + (x + w) + '" stroke="#AEBBD2" stroke-width="1.2"/>') + T.row(x + 18, y + TY + 2, 46, 'Ticket', 24, { b: 2 }) + T.row(x + 18, y + TY + 54, 50, 'Job', 23, { c: T.MUT }) + T.row(NX + 2, y + TY + 54, 50, 'Pay it again', 23.5, { b: 1 }) + T.row(x + 18, y + TY + 108, 50, 'Payment', 23, { c: T.MUT })
        + T.svg('<rect x="' + NX + '" y="' + NY + '" width="' + NW + '" height="46" rx="11" fill="#F8E4DC" stroke="' + T.CLAY + '" stroke-width="1.6" stroke-dasharray="7 6"/>') + T.g('q', T.row(NX, NY, 46, 'no number', 22, { w: NW, al: 'center', c: T.CLAY, b: 1 })))
      + bill('w', 0, 'Water bill', '$41.75') + bill('p', 1, 'Power bill', '$84.20')
      + T.svg(T.box(x, y + OY, w, 60, 11, '#F3F6FB', 1.2)) + T.g('o0', T.row(x + 18, y + OY, 60, 'No answer yet', 23, { c: T.MUT })) + ans('oy', 'Yes. But for which bill?', '#F6D5CB', T.CLAY) + ans('o1', '“Done. It is scheduled.”', '#DCE5F2') + T.g('oe', T.row(x + w - 118, y + OY, 60, '0 errors', 22, { w: 100, al: 'right', c: T.MUT, b: 1 })) + ans('o2', 'A test finds this each time', '#CFE8DF', '#22684A', T.tick)
      + num('n', '43', T.BLUE, '#fff') + num('g', '43', '#CFE8DF', '#22684A') + T.g('fr', T.svg(T.box(x - 6, y + TY - 6, w + 12, TH + 12, 17, 'none', 4, '#B24A31')));
  };
  sc = k.scr({ id: 'd1', pair: 'cu12-night', clean: 1, big: { x: 0 }, small: .8, tag: 'Customer', app: 'Bill app', sad: [5, '@power'], three: [2, '@agents'], off: [7, '@this'], panel: panel,
    chat: [{ me: ['My payment 43', 'failed. Please pay', 'that bill again.'], on: [1, '@my'] }, { from: 'Bill app', it: ['Shall I pay now?'], think: [1, '@again'], on: [4, '@shall'] }, { me: ['Yes.'], on: [4, '@yes'] }, { it: ['Done. Your payment', 'is scheduled.'], think: [5, '@agent'], on: [6, '@done'] }] });
  [['h1', null, [3, '@loses']], ['h2', [3, '@loses'], [5, '@pays']], ['h3', [5, '@pays'], [7, '@find']], ['h4', [7, '@find'], [7, '@keep']], ['h5', [7, '@keep']]].forEach(function (q) { var K = []; if (q[1]) K.push(q[1].concat([{ o: 1 }])); if (q[2]) K.push(q[2].concat([{ o: 0 }, 180, 180])); sc.play(q[0], q[1] ? { o: 0 } : {}, K); });
  sc.play('t', { y: -40, o: 0 }, [[2, '@ticket', { y: 0, o: 1 }, 380]]); sc.play('q', { o: 0 }, [[3, '@number', { o: 1 }], [7, '@keep', { o: 0 }, 160]]);
  // the number: comes from agent 1 onto the ticket, then it falls out of it and out of the panel
  sc.play('n', { y: -40, o: 0 }, [[2, '@ticket', { y: 0, o: 1 }, 380], [3, '@loses', { y: 26, r: 7 }, 240, 100], [3, '@loses', { x: 4, y: 250, r: 26 }, 560, -140], [3, '@number', { o: 0 }, 200, -60]]);
  sc.play('w1', { o: 0 }, [[5, '@water', { o: 1 }], [7, '@keep', { o: 0 }, 200]]); sc.play('w0', {}, [[5, '@water', { o: 0 }, 160]]); sc.play('w3', { o: 0 }, [[7, '@fault', { o: 1 }]]); sc.play('w2', { o: 0 }, []); sc.play('p1', { o: 0 }, []); sc.play('p3', { o: 0 }, []);
  sc.play('p2', { o: 0 }, [[5, '@pays', { o: 1 }], [7, '@keep', { o: 0 }, 200]]); sc.play('p0', {}, [[5, '@pays', { o: 0 }, 160], [7, '@keep', { o: 1 }]]);
  sc.play('o0', {}, [[4, '@yes', { o: 0 }, 160, 160]]); sc.play('oy', { o: 0 }, [[4, '@yes', { o: 1 }, 260], [6, '@done', { o: 0 }, 160, 160]]); sc.play('bt0', {}, [[4, '@asks', { o: 0 }, 160, 160], [5, '@pays', { o: 1 }, 240]]); sc.play('bt1', { o: 0 }, [[4, '@asks', { o: 1 }, 240], [5, '@pays', { o: 0 }, 160, 160]]); sc.play('oe', { o: 0 }, [[6, '@error', { o: 1 }], [7, '@away', { o: 0 }, 160, 160]]); sc.play('o1', { in: 1 }, [[6, '@done', {}], [7, '@away', { o: 0 }, 160, 160]]); sc.play('o2', { o: 0 }, [[7, '@away', { o: 1 }]]);
  sc.play('fr', { o: 0 }, [[7, '@find', { o: 1 }], [7, '@keep', { o: 0 }, 200]]); sc.play('g', { y: -40, o: 0 }, [[7, '@keep', { y: 0, o: 1 }, 380]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Test the', 'team'], ['Look at the result first,', 'then at the way to it'], { on: 7, wait: '@this+500' }, '@team', 104) + t.promise(92, 474, [['Test a team of agents', '@agents'], ['Find the one that failed', '@failed'], ['Keep the fault away', '@away']], 7) };
  };
})();
