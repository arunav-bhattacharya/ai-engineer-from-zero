/* Step 1, the opening in three parts: a customer at her kitchen table in the evening, the phone with a wrong answer, and behind the scene the list of the check. Four rows get a tick, and the check says yes. The fifth row, the company, is not on the list, so she pays the wrong company, and the water bill stays open.
   At the title it comes onto the list, the wrong company turns to the right one, and only then the check says yes. */
(function () {
  var k = KIT, S = k.S, t = k.studio, ROW = [['Format', '@format'], ['Status', '@status'], ['Amount', '@amount'], ['Sources', '@sources']], H = 66, ST = 78, sc;
  var panel = function (B, T) {
    // a text in the middle keeps 14 units to both ends of its bar, so it stays inside the limits of the page
    var T0 = T; T = Object.assign({}, T0, { bar: function (id, x, y, w, h, s, o) { return o && o.mid ? T0.g(id, T0.bar(id + 'm', x, y, w, h, '', { fill: o.fill, sw: o.sw, r: o.r }) + T0.row(x + 14, y + h / 2 - 19, 38, s, o.z || 22, { b: o.b, c: o.c, w: w - 28, al: 'center' }), x + w / 2, y + h / 2) : T0.bar(id, x, y, w, h, s, o); } });
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, c = y + 4 * ST, v = y + 5 * ST + 8, end = function (id, s, fill, col) { return T.bar(id, x, v, w, 82, s, { fill: fill, z: 27, b: 1, c: col, mid: 1 }); };
    var row = function (id, yy, s, val, fill, col) { return T.bar(id, x, yy, w, H, s, { fill: fill, z: 24, c: col, right: val, rz: 24, rw: 220, rc: col || '#17233F', rb: 1 }); };
    return T.top('h1', '4', 'things on the list') + T.top('h2', '', 'Nobody checks the company', T.CLAY) + T.top('h3', '5', 'things on the list')
      + ROW.map(function (q, i) { var u = y + i * ST; return T.bar('r' + i, x, u, w, H, '', { fill: '#F3F6FB' }) + T.bar('g' + i, x, u, w, H, '', { fill: '#CFE8DF' }) + T.svg('<circle cx="' + (x + w - 34) + '" cy="' + (u + H / 2) + '" r="16" fill="#fff" stroke="#8EA3C6" stroke-width="2"/>') + T.row(x + 18, u, H, q[0], 25) + T.g('t' + i, T.svg(T.tick(x + w - 34, u + H / 2, 17)), x + w - 34, u + H / 2); }).join('')
      + T.g('e0', T.svg(T.dash(x, c, w, H, 11))) + T.bar('e1', x, c, w, H, 'Company', { fill: '#F6D5CB', z: 25, c: T.CLAY, right: 'City Power', rz: 24, rw: 220, rc: T.CLAY, rb: 1 }) + T.bar('e2', x, c, w, H, 'Company', { fill: '#CFE8DF', z: 25, right: 'Metro Water', rz: 24, rw: 220, rc: '#17233F', rb: 1 })
      + T.bar('v0', x, v, w, 82, 'The check reads', { fill: '#F3F6FB', z: 27, c: T.MUT, mid: 1 }) + end('v1', 'The check says yes', '#CFE8DF') + end('v2', 'Yes, but it is wrong', '#F6D5CB', T.CLAY) + end('v3', 'No: do it again', T.BLUE, '#FFFFFF') + end('v4', 'Now the yes is right', '#CFE8DF');
  };
  // below the chat: the payment that she makes, and what stays open
  var body = function (b, T) { var y = b.y + 304; return T.g('pay', T.note('py', b.x, y, b.w, ['Paid: $41.75', 'to City Power'], 'ok') + T.svg(T.tick(b.x + b.w - 28, y + 38, 13)), b.x + b.w / 2, y + 38) + T.g('open', T.svg(T.cross(b.x + 14, y + 102, 13)) + T.row(b.x + 38, y + 88, 28, 'Water bill: open', 22.5, { c: T.CLAY, b: 2 })); };
  sc = k.scr({ id: 'c1', pair: 'cu12-night', clean: 1, small: .8, tag: 'Customer', app: 'Bill app', sad: [6, '@wrong'], three: [3, '@check'], off: [7, '@harness'], body: body, panel: panel,
    chat: [{ me: ['Did my payment', 'for the water', 'go through?'], on: [1, '@did'] }, { from: 'AI agent', it: ['It failed. Pay', '$41.75 to', 'City Power.'], think: [2, '@agent'], on: [2, '@failed'] }] });
  sc.play('pay', { s: .82, o: 0 }, [[5, '@pays', { s: 1, o: 1 }, 300]]); sc.play('open', { o: 0 }, [[6, '@open', { o: 1 }, 280]]);
  ROW.forEach(function (q, i) { sc.fade('g' + i, 0, [[3, q[1], 1, 260]]); sc.play('t' + i, { s: .5, o: 0 }, [[3, q[1], { s: 1, o: 1 }, 260]]); });
  var NO = { o: 0 }, ON = { o: 1 };
  sc.play('e0', {}, [[5, '@metro', NO, 200, 100]]);
  sc.play('e1', NO, [[5, '@metro', ON, 300], [8, '@add', NO, 140]]); sc.play('e2', NO, [[8, '@add', ON, 280, -160]]);
  sc.play('v0', {}, [[4, '@yes', NO, 140]]); sc.play('v1', NO, [[4, '@yes', ON, 280, -160], [6, '@wrong', NO, 140]]); sc.play('v2', NO, [[6, '@wrong', ON, 280, -160], [8, '@write', NO, 140]]); sc.play('v3', NO, [[8, '@write', ON, 280, -160], [8, '@test', NO, 140]]); sc.play('v4', NO, [[8, '@test', ON, 280, -160]]);
  sc.play('h1', {}, [[5, '@metro', NO, 140]]); sc.play('h2', NO, [[5, '@metro', ON, 280, -160], [8, '@write', NO, 140]]); sc.play('h3', NO, [[8, '@write', ON, 280, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Harness,', 'loop, graph'], ['Three parts around the model,', 'and a check that you test'], { on: 7, wait: '@harness+800' }, '@graph', 104) + t.promise(92, 462, [['Write what done means', '@done'], ['Add one part at a time', '@add'], ['Test the check itself', '@test']], 8) };
  };
})();
