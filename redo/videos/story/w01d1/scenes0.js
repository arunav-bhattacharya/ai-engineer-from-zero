/* Step 1, the opening in three parts: a customer at the kitchen table, the phone with the question and a wrong answer, and behind the scene the model on one thin pole. It falls. Then three wide blocks come below it, your rules, tests and a cost limit, and it stands.
   The first part has the solid pieces of the later steps (k.prod3, k.slab3, k.lock3). */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;
  var net = function () { var C = [[40, [60, 100]], [104, [36, 80, 124]], [168, [60, 100]]], s = '', i; for (i = 0; i < 2; i++) C[i][1].forEach(function (a) { C[i + 1][1].forEach(function (b) { s += '<path d="M' + C[i][0] + ' ' + a + 'L' + C[i + 1][0] + ' ' + b + '" stroke="#A9C3EE" stroke-width="3"/>'; }); }); C.forEach(function (c) { c[1].forEach(function (y) { s += '<circle cx="' + c[0] + '" cy="' + y + '" r="12" fill="#5B91E6"/>'; }); }); return '<svg class="a" style="left:56px;top:62px" width="208" height="160" viewBox="0 0 208 160" fill="none">' + s + '</svg>'; };
  k.prod3 = function (id, w, h) { var z = Math.min((h - 44) / 160, (w - 40) / 208); return t.solid(id, '', w, h, 'white', { d: 48, r: 22 }).replace(/<\/div>$/, '<div class="a" style="inset:0;border-radius:22px;box-shadow:inset 0 0 0 1.4px rgba(120,146,192,.55)"></div><div class="a t" style="left:0;width:100%;text-align:center;top:9px;font-size:22px;font-weight:700;color:#1B2438">AI model</div><div class="a" style="left:' + (w / 2 - 104 * z) + 'px;top:' + (38 - 14 * z) + 'px;transform:scale(' + z.toFixed(3) + ');transform-origin:0 0">' + net().replace('left:56px;top:62px', 'left:0;top:0') + '</div></div>'); };
  k.slab3 = function (id, name, w) { return t.solid(id, name, w, 34, 'blue', { d: 48, fs: 21, r: 12 }); };
  k.lock3 = function (P, y, a) { var e = t.on(P, { x: 0, y: y }), up = y < 0 ? -1 : 1, f = Object.assign({}, e, { x: e.x + 90, y: e.y + up * 90, z: 200, rz: 8 * up, o: 0 }), n = t.on(P, { x: 0, y: y + up * 16, z: 30 }); return [[0, f], [a, f, t.OUT], [a + 480, n, t.IO], [a + 760, e]]; };
  var PART = [['Your rules', 'Money back in 5 days'], ['Tests', 'Each answer is checked'], ['Cost limit', 'Less than $0.01 each']], H = 116, STEP = 126;
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, cx = x + w / 2;
    return T.top('h1', '', 'A model on its own') + T.top('h2', '', 'It does not know your rules', T.CLAY) + T.top('h3', '', 'The work around the model')
      + T.g('pole', T.svg(T.box(cx - 8, y + 108, 16, 366, 5, '#A9BCDA', 1.2) + T.box(cx - 74, y + 470, 148, 16, 6, '#A9BCDA', 1.2))) + T.g('none', T.t(x + 24, y + 250, 'No rules', 23, { c: T.MUT }) + T.t(x + 24, y + 284, 'No tests', 23, { c: T.MUT }) + T.t(x + 24, y + 318, 'No limit', 23, { c: T.MUT }))
      + PART.map(function (q, i) { var v = y + 488 - (i + 1) * STEP + 10; return T.g('q' + i, T.svg('<path d="' + T.box(x, v, w, H, 14, '').match(/d="([^"]+)"/)[1] + '" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>')) + T.g('s' + i, T.svg(T.box(x, v, w, H, 14, '#C6D9F6', 1.3)) + T.t(x + 24, v + 23, q[0], 27, { b: 2 }) + T.t(x + 24, v + 65, q[1], 21.5, { c: T.MUT })); }).join('')
      + T.g('m', T.svg(T.box(x + 40, y, w - 80, 110, 16, T.BLUE, 1.3)) + '<div class="a" id="' + T.id('mc') + '" style="inset:0">' + T.svg(T.box(x + 40, y, w - 80, 110, 16, '#B24A31', 1.3)) + '</div>' + T.row(x + 40, y, 110, 'AI model', 34, { b: 2, c: '#fff', w: w - 80, al: 'center' }), cx, y + 55);
  };
  sc = k.scr({ id: 'b1', pair: 'cu7-kitchen', clean: 1, tag: 'Customer', app: 'Payment app', sad: [3, '@wrong'], three: [4, '@model'], off: [6, '@ai'], ray: [1, '@demo'], panel: panel,
    chat: [{ ok: 'Demo: all great', on: [1, '@looks'] }, { me: ['I paid two times.', 'When do I get', 'my money back?'], on: [2, '@paid'] }, { from: 'AI model', it: ['We try again', 'in 3 days.'], think: [3, '@app'], on: [3, '@tries'] }, { bad: 'Wrong', on: [3, '@wrong'] }] });
  sc.play('h1', {}, [[4, '@not', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[4, '@not', { o: 1 }, 260, -180], [5, '@build', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@build', { o: 1 }, 260, -180]]);
  sc.play('m', {}, [[4, '@not', { x: 16, r: 9 }, 260], [4, '@not', { x: 0, y: 376, r: 0 }, 460], [5, '@build', { y: -8 }, 700], [5, '@limit', { y: 0 }, 200, -420]]); sc.fade('mc', 0, [[4, '@not', 1, 260], [5, '@cost', 0, 300]]);
  sc.play('pole', {}, [[5, '@build', { o: 0 }, 260, 200]]); sc.play('none', {}, [[5, '@build', { o: 0 }, 260, 200]]);
  PART.forEach(function (q, i) { sc.play('q' + i, { o: 0 }, [[5, '@build', { o: 1 }, 260, -300 - i * 120], [5, ['@rules', '@tests', '@cost'][i], { o: 0 }, 200, -120]]); sc.play('s' + i, { x: 0, y: 24, o: 0 }, [[5, ['@rules', '@tests', '@cost'][i], { y: 0, o: 1 }, 320, 60]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['AI engineer'], ['Builds a product on a model', 'that someone else trained'], { on: 6, wait: '@ai+300' }, '@build', 92) + t.promise(92, 400, [['Compare three jobs', '@compare'], ['Follow one week of work', '@follow']], 7) + t.promise(92, 494, [['See how much you know already', '@knows']], 8) };
  };
})();
