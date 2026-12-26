/* Step 1, the opening in three parts: Zoe in a library, the pull request with her design and the comment of a teammate, and beside it the plan itself: Chat, AI model, Tools, Pay. Both people read this page, so its head is "The plan" and not "Behind the scene". A payment of 12,500 dollars goes down through all boxes into Pay, because no box says no.
   At the end a rule in code stands in front of Pay, and the payment stops there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, BOX = [['Chat', 0, '@chat'], ['AI model', 1, '@model'], ['Tools', 2, '@tools'], ['Pay', 4, '@pays']], P = 103, H = 74, sc;
  var panel = function (B, T) {
    var x = B.x + 18, w = B.w - 36, y = B.y + 128, at = function (i) { return y + i * P; }, pill = function (c) { return T.box(x + w - 140, at(0) + 12, 128, 50, 12, c, 1.3); };
    return T.top('h1', '4', 'boxes, one helper') + T.top('h2', '', 'No box says no', T.CLAY) + T.top('h3', '', 'The rule says no', '#2F7D55')
      + T.svg([0, 1, 2, 3].map(function (i) { return '<path d="M' + (x + 46) + ' ' + (at(i) + H) + 'v' + (P - H) + '" stroke="' + T.BLUE + '" stroke-width="4"/>'; }).join('') + '<path d="M' + (x + 46) + ' ' + at(3) + 'v' + H + '" stroke="' + T.BLUE + '" stroke-width="4"/>')
      + BOX.map(function (q, i) { return T.bar('b' + i, x, at(q[1]), w, H, '', {}) + T.bar('c' + i, x, at(q[1]), w, H, '', { fill: '#C6D9F6' }) + (i === 3 ? T.bar('cx', x, at(4), w, H, '', { fill: '#F6D5CB' }) : '') + T.row(x + 20, at(q[1]), H, q[0], 26, { b: 1 }); }).join('')
      + T.g('gap', T.svg('<rect x="' + x + '" y="' + at(3) + '" width="' + w + '" height="' + H + '" rx="12" fill="#FCEFEA" stroke="#B24A31" stroke-width="1.8" stroke-dasharray="7 7"/>') + T.row(x + 20, at(3), H, 'Nothing checks it', 23, { w: w - 40, al: 'center', c: T.CLAY, b: 1 }))
      + T.bar('rule', x, at(3), w, H, 'At most $10,000', { fill: '#CFE8DF', mid: 1, z: 26, b: 2, c: '#1F5F40' })
      + T.g('pay', T.svg(pill(T.BLUE)) + '<div class="a" id="' + T.id('payx') + '" style="inset:0">' + T.svg(pill('#B24A31')) + '</div>' + T.row(x + w - 140, at(0) + 12, 50, '$12,500', 24, { w: 128, al: 'center', c: '#fff', b: 1 }));
  };
  var DO = [['Has a chat'], ['Answers questions'], ['Pays bills']];
  // the window: the pull request with the page of the design, the comment, and the reply field. Zoe has no answer yet, so the field stays empty
  var body = function (b, T) {
    var x = b.x, w = b.w, f = b.y + 130, c = f + 180, r = c + 140;
    return T.gh(b, 'bill-helper', ['Design: bill helper'], '#12', 84) + T.pill('op', x, b.y + 86, 'Open', 'open') + T.file(x, f, w, 168, 'helper/DESIGN.md')
      + DO.map(function (q, i) { var v = f + 42 + i * 40; return T.svg(T.box(x + 14, v + 4, 28, 28, 14, '#fff', 1.5, '#8496B8')) + T.g('k' + i, T.svg(T.tick(x + 28, v + 18, 14))) + T.row(x + 54, v, 36, q[0], 23); }).join('') + T.g('fr', T.svg(T.box(x, f, w, 168, 10, 'none', 3.4, T.BLUE)))
      + T.svg(T.dash(x + 1, c + 1, w - 2, 126, 12)) + T.cmt('m2', x, c, w, 'Sam', ['At most $10,000', 'for one bill. Which', 'box says no?'], 'Teammate')
      + T.svg(T.box(x, r, w, 76, 12, '#FFFFFF', 1.4, '#8EA3C6')) + T.row(x + 22, r + 8, 32, 'Your reply', 21, { c: T.MUT }) + T.g('cu', T.svg('<path d="M' + (x + 16) + ' ' + (r + 12) + 'v24" stroke="' + T.INK + '" stroke-width="2.4" stroke-linecap="round"/>'));
  };
  sc = k.scr({ id: 'g1', pair: 'zoe-library', clean: 1, title: 'Pull request', head: 'The plan', panelFont: 'text', tag: 'Zoe, developer', sad: [4, '@no'], three: [0], off: [6, '@system'], ray: [0, ''], x: 420, wide: 322, panelWidth: 340, shift: { x: 96 }, big: { x: 0 }, fade: 600, panel: panel, body: body });
  var OFF = { o: 0 }, ON = { o: 1 }, D = function (i) { return { y: i * P }; };
  DO.forEach(function (q, i) { sc.play('k' + i, OFF, [[1, ['@ai', '@questions', '@bills'][i], ON]]); });
  sc.play('m2', { in: 1 }, [[3, '@teammate']]); sc.play('fr', OFF, [[4, '@look', ON, 220], [5, '@payment', OFF, 220]]);
  sc.play('cu', {}, [[4, '@look'], [5, '@payment']].reduce(function (a, q) { for (var n = 0; n < 6; n++) a.push([q[0], q[1], { o: n % 2 }, 10, -n * 460]); return a; }, []));
  BOX.forEach(function (q, i) { sc.play('b' + i, {}, []); sc.fade('c' + i, 0, [[2, q[2], 1, 300, 100]]); });
  sc.fade('cx', 0, [[5, '@all', 1, 300, -700], [6, '@part', 0, 300]]); sc.fade('payx', 0, [[5, '@all', 1, 300, -700]]);
  sc.play('gap', OFF, [[4, '@no', ON], [6, '@part', OFF, 200, 200]]); sc.play('rule', { x: 60, o: 0 }, [[6, '@part', { x: 0, o: 1 }, 460]]);
  // the payment: down through all boxes into Pay. With the rule: a new try, and it stops above the rule
  sc.play('pay', { y: 0, o: 0 }, [[5, '@twelve', ON, 260, 200], [5, '@dollars', D(1), 420, 100], [5, '@goes', D(2), 420], [5, '@through', D(4), 700], [6, '@answer', OFF, 260], [6, '@system', D(0), 60], [6, '@what', ON, 260], [6, '@where', D(2), 800]]);
  sc.play('h1', {}, [[4, '@no', OFF, 160, 160]]); sc.play('h2', OFF, [[4, '@no', ON], [6, '@part', OFF, 160, 160]]); sc.play('h3', OFF, [[6, '@part', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['System', 'design'], ['Which part does what,', 'and where each rule lives'], { on: 6, wait: '@system+800' }, '@which', 104) + t.promise(92, 462, [['Choose the parts', '@choose'], ['Give each rule a place', '@rule'], ['Know the price first', '@price']], 7) };
  };
})();
