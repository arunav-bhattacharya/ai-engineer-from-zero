/* Step 1, the opening in three parts: a customer at the kitchen table, the phone with the question and a wrong answer, and behind the scene the model as an engine on its stand. It runs, but its three connections are open, and the one for your rules turns red. Then three parts close them, your rules, tests and a cost limit, and it runs well.
   The first part has the solid pieces of the later steps (k.prod3, k.slab3, k.lock3). */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;
  // the same sign for a model as in the other steps
  var net = function () { return '<svg class="a" style="left:56px;top:62px" width="208" height="160" viewBox="0 0 208 160" fill="none">' + k.known('llm', 104, 80, 148) + '</svg>'; };
  k.prod3 = function (id, w, h) { var z = Math.min((h - 44) / 160, (w - 40) / 208); return t.solid(id, '', w, h, 'white', { d: 48, r: 22 }).replace(/<\/div>$/, '<div class="a" style="inset:0;border-radius:22px;box-shadow:inset 0 0 0 1.4px rgba(120,146,192,.55)"></div><div class="a t" style="left:0;width:100%;text-align:center;top:9px;font-size:22px;font-weight:700;color:#1B2438">AI model</div><div class="a" style="left:' + (w / 2 - 104 * z) + 'px;top:' + (38 - 14 * z) + 'px;transform:scale(' + z.toFixed(3) + ');transform-origin:0 0">' + net().replace('left:56px;top:62px', 'left:0;top:0') + '</div></div>'); };
  k.slab3 = function (id, name, w) { return t.solid(id, name, w, 34, 'blue', { d: 48, fs: 21, r: 12 }); };
  k.lock3 = function (P, y, a) { var e = t.on(P, { x: 0, y: y }), up = y < 0 ? -1 : 1, f = Object.assign({}, e, { x: e.x + 90, y: e.y + up * 90, z: 200, rz: 8 * up, o: 0 }), n = t.on(P, { x: 0, y: y + up * 16, z: 30 }); return [[0, f], [a, f, t.OUT], [a + 480, n, t.IO], [a + 760, e]]; };
  var PART = [['Your rules', 'Money back:<br>5 business days'], ['Tests', 'Each answer<br>is checked'], ['Cost limit', 'Less than<br>$0.01 each']];
  // the panel is an engine on its stand: cooling ribs, the block, the wheel. At its right side three connections are open; each part of the work closes one
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, y = B.y + 104, w = 186, cx = x + w / 2, by = y + 186, wy = by + 176, px = x + w, mx = px + 50, mw = B.x + B.w - mx, CY = [y + 78, y + 246, y + 414], fl = function (c, n) { return CY.slice(0, n || 3).map(function (v) { return T.box(px + 30, v - 29, 10, 58, 2, c, 1.4); }).join(''); };
    return T.top('h1', '', 'A model on its own') + T.top('h2', '', 'It does not know your rules', T.CLAY) + T.top('h3', '', 'The work around the model')
      + T.g('eng', T.svg(CY.map(function (v) { return T.box(px + 4, v - 17, 28, 34, 0, d.c.blue, 1.4) + d.line('M' + (px + 10) + ' ' + (v - 9) + 'h16', '#fff', 3) + T.box(px - 4, v - 25, 10, 50, 2, d.c.mid, 1.3); }).join('')
          + d.many(5, function (i) { return T.box(x + 32 + i * 28, y - 9, 11, 10, 1.5, d.c.mid, 1.2); }) + T.box(x + 14, y, w - 28, 30, 5, d.c.mid, 1.6) + T.box(x + 26, y + 30, w - 52, 152, 0, d.c.blue, 1.4) + d.many(10, function (i) { return T.box(x + 4, y + 38 + i * 14.4, w - 8, 7, 3.5, '#fff', 1.3); })
          + T.box(x + 14, by + 300, 40, 18, 0, d.c.mid, 1.4) + T.box(x + w - 54, by + 300, 40, 18, 0, d.c.mid, 1.4) + T.box(x - 4, by + 318, w + 8, 16, 3, d.c.blue, 1.5)
          + T.box(x, by, w, 300, 12, T.BLUE, 1.8) + [[14, 14], [w - 14, 14], [14, 286], [w - 14, 286]].map(function (q) { return d.disc(x + q[0], by + q[1], 4, '#fff', 1.2); }).join('')) + T.row(x, by + 26, 44, 'AI model', 31, { b: 2, c: '#fff', w: w, al: 'center' })
        + T.g('fw', T.svg(d.disc(cx, wy, 74, d.c.pale, 1.8) + d.disc(cx, wy, 60, '#fff', 1.3) + d.many(6, function (i) { var a = i * Math.PI / 3; return d.line('M' + (cx + 18 * Math.cos(a)) + ' ' + (wy + 18 * Math.sin(a)) + 'L' + (cx + 60 * Math.cos(a)) + ' ' + (wy + 60 * Math.sin(a)), 0, 5) + d.line('M' + (cx + 18 * Math.cos(a)) + ' ' + (wy + 18 * Math.sin(a)) + 'L' + (cx + 60 * Math.cos(a)) + ' ' + (wy + 60 * Math.sin(a)), d.c.mid, 2.4); }) + d.disc(cx, wy, 19, d.c.mid, 1.5) + d.disc(cx, wy, 6, '#fff', 1.3)), cx, wy)
        + T.svg(fl(d.c.mid)) + T.g('fb', T.svg(fl('#E9A896', 1))))
      + ['No rules'].map(function (s, i) { return T.g('no' + i, T.row(mx + 16, CY[i] - 20, 40, s, 25, { b: 1, c: T.CLAY })); }).join('')
      + PART.map(function (q, i) { var v = CY[i] - 72; return T.g('q' + i, T.svg(T.dash(mx + 2, v, mw - 3, 144, 12))) + T.g('s' + i, T.svg(T.box(mx, v, mw, 144, 12, '#C6D9F6', 1.5) + T.box(mx - 9, CY[i] - 29, 10, 58, 2, d.c.mid, 1.4) + [[13, 13], [mw - 13, 13], [13, 131], [mw - 13, 131]].map(function (e) { return d.disc(mx + e[0], v + e[1], 3, '#fff', 1.1); }).join('')) + T.t(mx + 24, v + 22, q[0], 27, { b: 2 }) + T.t(mx + 24, v + 65, q[1], 21.5, { c: T.INK, lh: 1.28 })); }).join('');
  };

  sc = k.scr({ id: 'b1', open: 1, pair: 'cu7-kitchen', clean: 1, tag: 'Customer', app: 'Payment app', sad: [3, '@wrong'], three: [4, '@model'], off: [6, '@ai'], cue: { want: ['The money comes back', [2, '@money']], got: ['It pays once more', [3, '@again']] }, ray: [0], panel: panel,
    chat: [{ it: ['How can I help?'], on: [0] }, { ok: 'Great in the demo', on: [1, '@great'] }, { me: ['I paid two times.', 'When do I get', 'my money back?'], on: [2, '@paid'] }, { from: 'Payment app', it: ['We try again', 'in 3 days.'], think: [3, '@app'], on: [3, '@tries'] }, { bad: 'Wrong', on: [3, '@wrong'] }] });
  sc.play('h1', {}, [[4, '@not', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[4, '@not', { o: 1 }, 260, -180], [5, '@build', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@build', { o: 1 }, 260, -180]]);
  sc.play('fw', {}, [[4, '@model', { rz: 200 }, 1400, 300], [5, '@limit', { rz: 740 }, 2600, -200], [7, '@compare', { rz: 1100 }, 2600]]); sc.play('eng', {}, [[4, '@not', { x: -5 }, 70], [4, '@not', { x: 4 }, 90], [4, '@not', { x: 0 }, 120]]); sc.fade('fb', 0, [[4, '@not', 1, 260], [5, '@rules', 0, 300, -60]]);
  sc.play('no0', { o: 0 }, [[4, '@not', { o: 1 }, 240, -120], [5, '@build', { o: 0 }, 220, 200]]);
  PART.forEach(function (q, i) { sc.play('q' + i, { o: 0 }, [[5, '@build', { o: 1 }, 260, -300 - i * 120], [5, ['@rules', '@tests', '@cost'][i], { o: 0 }, 200, -120]]); sc.play('s' + i, { x: 34, o: 0 }, [[5, ['@rules', '@tests', '@cost'][i], { x: 0, o: 1 }, 360, 60]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['AI engineer'], ['Builds a product on a model', 'that someone else trained'], { on: 6, wait: '@ai+480' }, '@build', 92) + t.promise(92, 400, [['Compare three jobs', '@compare'], ['Follow one week of work', '@follow']], 7) + t.promise(92, 494, [['See how much you know already', '@knows']], 8) };
  };
})();
