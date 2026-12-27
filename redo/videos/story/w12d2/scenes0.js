/* Step 1, the opening in three parts: Zoe in a library, the pull request with her design and the comment of a teammate, and beside it the plan itself as a water main with its parts: Chat, AI model, Tools, Pay. Both people read this page, so its head is "The plan" and not "Behind the scene". A payment of 12,500 dollars goes down through all parts into Pay, because the place of the valve is empty.
   At the end the valve is there, a rule in code in front of Pay, and the payment stops above it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, BOX = [['Chat', 0, '@chat'], ['AI model', 1, '@model'], ['Tools', 2, '@tools'], ['Pay', 4, '@pays']], P = 105, sc;
  // the panel has the shape of its topic: a large pipe from the front, five pieces with flanges between them. The fourth piece is the place of the valve
  var panel = function (B, T) {
    var d = T.d, x = B.x + 146, w = 136, r = x + w, mid = x + w / 2, at = function (i) { return B.y + 92 + i * P; }, piece = function (i, f, st) { return d.box(x, at(i) + 10, w, P - 8, 0, f, 1.6, st) + d.line('M' + (x + 7) + ' ' + (at(i) + 12) + 'v' + (P - 12) + 'm' + (w - 14) + ' 0v-' + (P - 12), '#8EA3C6', 1.2); };
    var flange = function (i) { var v = at(i); return d.box(x - 13, v, w + 26, 12, 2, d.c.mid, 1.5) + [x - 7, r + 1].map(function (X) { return d.box(X, v - 4, 6, 20, 1.5, '#fff', 1.2); }).join(''); };
    var name = function (i, s, o) { var two = s.indexOf('<br>') > 0, m = at(i) + 6 + P / 2; return T.t(B.x + 2, m - (two ? 30 : 16), s, 25, Object.assign({ b: 1, lh: 1.22 }, o)); }, pill = function (c) { return d.box(mid - 56, at(0) + 35, 112, 46, 6, c, 1.3); };
    return T.top('h1', '4', 'boxes, one helper') + T.top('h2', '', 'No box says no', T.CLAY) + T.top('h4', '', 'No box says no') + T.top('h3', '', 'The rule says no', '#2F7D55')
      + T.svg([0, 1, 2, 3, 4].map(function (i) { return piece(i, '#fff'); }).join(''))
      + BOX.map(function (q, i) { return T.g('c' + i, T.svg(piece(q[1], '#D3E1F8'))) + (i === 3 ? T.g('cx', T.svg(piece(4, '#F6D5CB'))) : '') + T.g('b' + i, name(q[1], q[0])); }).join('')
      + T.g('gap', T.svg(d.box(x, at(3) + 10, w, P - 8, 0, '#FCEFEA', 1.6) + '<path d="M' + (x + 9) + ' ' + (at(3) + 40) + 'h' + (w - 18) + 'v36h-' + (w - 18) + 'Z" fill="none" stroke="#B24A31" stroke-width="1.8" stroke-dasharray="7 6"/>') + name(3, 'Nothing<br>checks it', { c: T.CLAY, z: 23 }))
      + T.g('ve', T.svg(piece(3, '#fff'))) + T.g('vl', name(3, 'At most<br>$10,000', { b: 2, c: '#1F5F40' }))
      + '<div class="a" style="left:' + (x + 1) + 'px;top:' + (at(3) + 12) + 'px;width:' + (w - 2) + 'px;height:90px;overflow:hidden">' + T.g('rule', T.svg(d.box(1, 26, w - 4, 40, 3, d.c.ok, 1.5) + d.line('M12 38H' + (w - 14) + 'M12 54H' + (w - 14), '#CFE8DF', 1.6))) + '</div>'
      + T.g('wh', T.svg(d.box(r - 1, at(3) + 40, 16, 36, 2, d.c.mid, 1.5) + d.box(r + 15, at(3) + 53, 22, 10, 0, '#fff', 1.4) + d.box(r + 37, at(3) + 26, 13, 64, 6, d.c.ok, 1.5)))
      + T.svg([0, 1, 2, 3, 4, 5].map(flange).join(''))
      + T.g('pay', T.svg(pill(T.BLUE)) + '<div class="a" id="' + T.id('payx') + '" style="inset:0">' + T.svg(pill('#B24A31')) + '</div>' + T.row(mid - 56, at(0) + 35, 46, '$12,500', 23, { w: 112, al: 'center', c: '#fff', b: 1 }));
  };  var DO = [['Has a chat'], ['Answers questions'], ['Pays bills']];
  // the window: the pull request with the page of the design, the comment, and the reply field. Zoe has no answer yet, so the field stays empty
  var body = function (b, T) {
    var x = b.x, w = b.w, f = b.y + 130, c = f + 180, r = c + 140;
    return T.gh(b, 'bill-helper', ['Design: bill helper'], '#12', 84) + T.pill('op', x, b.y + 86, 'Open', 'open') + T.file(x, f, w, 168, 'helper/DESIGN.md')
      + DO.map(function (q, i) { var v = f + 42 + i * 40; return T.svg(T.box(x + 14, v + 4, 28, 28, 14, '#fff', 1.5, '#8496B8')) + T.g('k' + i, T.svg(T.tick(x + 28, v + 18, 14))) + T.row(x + 54, v, 36, q[0], 23); }).join('') + T.g('fr', T.svg(T.box(x, f, w, 168, 10, 'none', 3.4, T.BLUE)))
      + T.svg(T.dash(x + 1, c + 1, w - 2, 126, 12)) + T.cmt('m2', x, c, w, 'Sam', ['At most $10,000', 'for one bill. Which', 'box says no?'], 'Teammate')
      + T.svg(T.box(x, r, w, 76, 12, '#FFFFFF', 1.4, '#8EA3C6')) + T.row(x + 22, r + 8, 32, 'Your reply', 21, { c: T.MUT }) + T.g('cu', T.svg('<path d="M' + (x + 16) + ' ' + (r + 12) + 'v24" stroke="' + T.INK + '" stroke-width="2.4" stroke-linecap="round"/>'));
  };
  sc = k.scr({ id: 'g1', pair: 'zoe-library', clean: 1, title: 'Pull request', head: 'The plan', open: 1, panelFont: 'text', tag: 'Zoe, developer', sad: [4, '@no'], three: [0], off: [6, '@system'], cue: { want: ['At most $10,000', [3, '@ten']], got: ['$12,500 goes through', [5, '@twelve']] }, ray: [0, ''], x: 420, wide: 322, panelWidth: 340, shift: { x: 96 }, big: { x: 0 }, fade: 600, panel: panel, body: body });
  var OFF = { o: 0 }, ON = { o: 1 }, D = function (i) { return { y: i * P }; };
  DO.forEach(function (q, i) { sc.play('k' + i, OFF, [[1, ['@ai', '@questions', '@bills'][i], ON]]); });
  sc.play('m2', { in: 1 }, [[3, '@teammate']]); sc.play('fr', OFF, [[4, '@look', ON, 220], [5, '@payment', OFF, 220]]);
  sc.play('cu', {}, [[4, '@look'], [5, '@payment']].reduce(function (a, q) { for (var n = 0; n < 6; n++) a.push([q[0], q[1], { o: n % 2 }, 10, -n * 460]); return a; }, []));
  BOX.forEach(function (q, i) { sc.play('b' + i, {}, []); sc.fade('c' + i, 0, [[2, q[2], 1, 300, 100]]); });
  sc.fade('cx', 0, [[5, '@all', 1, 300, -700], [6, '@part', 0, 300]]); sc.fade('payx', 0, [[5, '@all', 1, 300, -700]]);
  sc.play('gap', OFF, [[4, '@no', ON], [6, '@part', OFF, 200, 200]]); ['ve', 'vl', 'wh'].forEach(function (id) { sc.play(id, OFF, [[6, '@part', ON, 260]]); }); sc.play('rule', { x: 140 }, [[6, '@part', { x: 0 }, 500, -200]]);      // the green gate closes the pipe
  // the payment: down through all boxes into Pay. With the rule: a new try, and it stops above the rule
  sc.play('pay', { y: 0, o: 0 }, [[5, '@twelve', ON, 260, 200], [5, '@dollars', D(1), 420, 100], [5, '@goes', D(2), 420], [5, '@through', D(4), 700], [6, '@answer', OFF, 260], [6, '@system', D(0), 60], [6, '@what', ON, 260], [6, '@where', D(2), 800]]);
  sc.play('h1', {}, [[4, '@no', OFF, 160, 160]]); sc.play('h2', OFF, [[4, '@no', ON], [6, '@system', OFF, 160]]); sc.play('h4', OFF, [[6, '@system', ON, 160], [6, '@part', OFF, 160, 160]]); sc.play('h3', OFF, [[6, '@part', ON]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['System', 'design'], ['Which part does what,', 'and where each rule lives'], { on: 6, wait: '@system+800' }, '@which', 104) + t.promise(92, 462, [['Choose the parts', '@choose'], ['Give each rule a place', '@rule'], ['Know the price first', '@price']], 7) };
  };
})();
