/* Step 1, the opening in three parts: Max at his desk in the evening, the window with his question bot, and behind the scene the cost of its AI model as an electricity meter: it shows whole dollars. One answer costs less than a cent, so its disc turns and the wheels stay at 0. The questions of real customers come, and all wheels turn: 700 dollars a day.
   At the title the meter goes, and three small meters of the code stand there: Cost, Wait, Check. */
(function () {
  var k = KIT, S = k.S, t = k.studio, KIND = t.KIND, NO = { o: 0 }, DH = 54, WHEEL = [0, 0, 0, 7, 30, 90], sc;      // WHEEL = how many digits each wheel of the meter turns until $ 000700, in whole dollars
  var slab = function (id, w, h, d, r, kind, inside, st) { var c = KIND[kind], s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">'; for (var i = d; i > 0; i -= (st || 2)) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + t.face(kind) + ';box-shadow:inset 0 0 0 1.3px rgba(150,170,205,.5)"></div><div class="a" style="inset:0">' + inside + '</div></div>'; };
  var FACE = '<div class="a" style="left:26px;top:24px;right:26px;bottom:44px;border-radius:30px;background:linear-gradient(165deg,#2B4A8E,#1B2F62)"></div><svg class="a" style="left:0;top:0" width="300" height="190" viewBox="0 0 300 190"><rect x="98" y="56" width="22" height="42" rx="11" fill="#CFE0FB"/><rect x="180" y="56" width="22" height="42" rx="11" fill="#CFE0FB"/><path d="M128 116q22 14 44 0" fill="none" stroke="#CFE0FB" stroke-width="7" stroke-linecap="round"/><rect x="54" y="162" width="192" height="12" rx="6" fill="#8FA6CD"/></svg>';
  // the bot comes back in the steps 6 and 7
  k.bot1 = function (id) { return slab(id, 300, 190, 112, 44, 'you', FACE, 4); };
  var PARTS = [['Cost', 'Count each call'], ['Wait', 'Measure the<br>first word'], ['Check', 'What goes<br>in and out']], DEMO = ['Late fee', 'Lost card', 'New address'];
  // the window: first three demos, then the real customers
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, CLAYBG = '#F8E4DC';
    return T.g('on', T.svg(T.tick(x + 14, y + 20, 13)) + T.row(x + 38, y, 40, 'Online', 24, { b: 2, c: '#2F7D55' })) + T.g('no', T.row(x, y, 40, 'Three demos', 24, { b: 1 }))
      + T.g('dm', DEMO.map(function (q, i) { return T.svg(T.box(x, y + 58 + i * 92, w, 78, 13, '#E8EFFA', 1.2)) + T.row(x + 18, y + 58 + i * 92, 78, q, 24); }).join('')) + DEMO.map(function (q, i) { return T.g('dt' + i, T.svg(T.tick(x + w - 32, y + 97 + i * 92, 14))); }).join('')
      + T.g('cu', T.svg(T.box(x, y + 58, w, 126, 13, '#E8EFFA', 1.2)) + T.t(x + 18, y + 70, '100,000', 46, { b: 2 }) + T.t(x + 18, y + 134, 'questions each day', 24))
      + ['Late answers', 'Wrong answers'].map(function (q, i) { return T.g('e' + i, T.svg(T.box(x, y + 200 + i * 80, w, 66, 13, CLAYBG, 1.2) + T.cross(x + 32, y + 233 + i * 80, 13)) + T.row(x + 60, y + 200 + i * 80, 66, q, 24, { b: 1, c: T.CLAY })); }).join('')
      + T.g('wy', T.svg(T.box(x + w - 128, y + 366, 128, 60, 20, T.BLUE, 0)) + T.row(x + w - 128, y + 366, 60, 'Why?', 26, { c: '#fff', b: 1, w: 128, al: 'center' }), x + w, y + 426)
      + T.g('rc', T.svg(T.box(x, y + 446, w, 66, 13, '#FFFFFF', 1.2)) + T.row(x + 18, y + 446, 66, 'No record', 24, { b: 1, c: T.MUT }));
  };
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, cx = x + w / 2, cy = y + 184, wy = cy - 47, wx = cx - 94, X = function (i) { return wx + i * 36; };
    var strip = function (i) { var s = []; for (var q = 0; q <= WHEEL[i]; q++) s.push(q % 10); return '<div class="a" style="left:' + X(i) + 'px;top:' + (wy + 2) + 'px;width:36px;height:' + (DH - 4) + 'px;overflow:hidden">' + T.g('w' + i, T.deco(T.t(0, -2, s.join('<br>'), 34, { b: 2, w: 36, al: 'center', lh: 1 }).replace('line-height:1;', 'line-height:' + DH + 'px;'))) + '</div>'; };
    var small = function (q, i) { var v = y + 4 + i * 180, mx = x + 82, my = v + 81, V = '#22684A'; return T.g('p' + i, T.svg(T.box(x, v, w, 162, 12, d.c.green, 1.6) + [[14, 14], [w - 14, 14], [14, 148], [w - 14, 148]].map(function (a) { return d.disc(x + a[0], v + a[1], 3.6, '#fff', 1.1); }).join('') + d.disc(mx, my, 62, '#fff', 1.8) + d.dial(mx, my, 56, 40, 5)
        + (i === 0 ? '' : i === 1 ? d.wedge(mx, my, 34, 0, .28, d.c.ok) + d.line('M' + mx + ' ' + (my - 34) + 'V' + my + 'L' + (mx + 33.4) + ' ' + (my + 6.4), 0, 2.6) + d.disc(mx, my, 4, d.c.ink, 0) : T.tick(mx, my, 27))) + (i === 0 ? T.row(mx - 40, my - 30, 60, '$', 48, { b: 2, c: V, w: 80, al: 'center' }) : '') + T.t(x + 164, v + 26, q[0], 32, { b: 2 }) + T.t(x + 164, v + 74, q[1], 22, { lh: 1.28 })); };
    return T.top('h1', '', 'The AI model') + T.top('h2', '', 'Less than 1 cent') + T.top('h3', '$700', 'a day', T.CLAY) + T.top('h3n', '$700', 'a day') + T.top('h4', '', 'The code around it')
      // the meter: a flat metal box with a round glass, four small dials, the wheels with the amount, the turning disc, and the tube of the cable below
      + T.g('all', T.svg(T.box(cx - 24, y + 480, 48, 60, 0, d.c.blue, 1.5) + d.line('M' + (cx - 14) + ' ' + (y + 508) + 'v30', '#fff', 3) + T.box(cx - 34, y + 484, 68, 16, 2, d.c.mid, 1.4) + T.box(x + 4, y, w - 8, 484, 14, d.c.blue, 1.8) + [[20, 18], [w - 20, 18], [20, 466], [w - 20, 466]].map(function (a) { return d.disc(x + a[0], y + a[1], 6, '#fff', 1.3) + d.line('M' + (x + a[0] - 4) + ' ' + (y + a[1]) + 'h8', 0, 1.3); }).join('')
          + d.disc(cx, cy, 164, d.c.mid, 1.8) + d.disc(cx, cy, 150, '#fff', 1.5)
          + d.many(4, function (i) { var mx = cx - 66 + i * 44, my = cy - 92, a = [.6, 2.4, 4.1, 5.5][i]; return d.disc(mx, my, 17, d.c.pale, 1.2) + d.dial(mx, my, 15, 10, 20) + d.line('M' + mx + ' ' + my + 'l' + (Math.sin(a) * 10).toFixed(1) + ' ' + (-Math.cos(a) * 10).toFixed(1), 0, 1.8); })
          + T.box(wx - 4, wy, 224, DH, 5, d.c.pale, 1.6))
        + '<div class="a" id="' + T.id('red') + '" style="inset:0">' + T.svg(T.box(wx - 4, wy, 224, DH, 5, d.c.clay, 1.6)) + '</div>' + d.many(6, strip) + T.svg(d.many(5, function (i) { return d.line('M' + X(i + 1) + ' ' + (wy + 1) + 'v' + (DH - 2), '#A9B9D6', 1.1); })) + T.row(wx - 36, wy, DH, '$', 32, { b: 2, w: 28, al: 'center' })
        + T.svg(T.box(cx - 100, cy + 46, 200, 22, 4, d.c.pale, 1.4) + T.box(cx - 94, cy + 53, 188, 8, 2, d.c.mid, 1.1)) + '<div class="a" style="left:' + (cx - 93) + 'px;top:' + (cy + 47) + 'px;width:186px;height:20px;overflow:hidden">' + T.g('dk', T.svg(T.box(0, 6, 26, 8, 0, T.BLUE, 0))) + '</div>'
        + T.svg(T.box(cx - 90, y + 384, 180, 62, 5, '#fff', 1.5) + d.disc(cx - 78, y + 415, 3, d.c.mid, 1) + d.disc(cx + 78, y + 415, 3, d.c.mid, 1)) + T.g('la', T.row(cx - 70, y + 384, 62, '1 answer', 25, { b: 1, w: 140, al: 'center' })) + T.g('lb', T.row(cx - 70, y + 384, 62, '1 day', 25, { b: 2, w: 140, al: 'center', c: T.CLAY })))
      + PARTS.map(small).join('');
  };
  sc = k.scr({ id: 'c1', open: 1, pair: 'max-office', clean: 1, title: 'Question bot', tag: 'Max, developer', sad: [4, '@seven'], three: [2, '@model'], off: [6, '@production'], cue: { want: ['Cheap as in the demo', [2, '@less']], got: ['$700 a day', [4, '@seven']] }, ray: [1, '@puts'], x: 502, wide: 330, panelWidth: 366, shift: { x: -56 }, body: body, panel: panel });
  sc.play('no', {}, [[1, '@online', NO, 200, 100]]); sc.play('on', NO, [[1, '@online', { o: 1 }, 300, -100]]);
  sc.play('dm', {}, [[3, '@customers', NO, 260, 200]]); DEMO.forEach(function (q, i) { sc.play('dt' + i, { s: .5, o: 0 }, [[1, '@good', { s: 1, o: 1 }, 260, 200 - i * 260], [3, '@customers', { s: 1, o: 0 }, 200, 200]]); });
  sc.play('cu', { in: 1 }, [[3, '@hundred', {}, 320, 300]]);
  sc.play('e0', { in: 1 }, [[5, '@late', {}, 300, 100]]); sc.play('e1', { in: 1 }, [[5, '@wrong', {}, 300, 100]]); sc.play('wy', { s: .8, o: 0 }, [[5, '@why', { s: 1, o: 1 }, 280, 100]]); sc.play('rc', { in: 1 }, [[5, '@no', {}, 300, 100]]);
  sc.play('h1', {}, [[2, '@costs', NO, 200, 100]]); sc.play('h2', NO, [[2, '@costs', { o: 1 }, 300, -150], [4, '@costs', NO, 200]]); sc.play('h3', NO, [[4, '@seven', { o: 1 }, 300, 100], [6, '@production', NO, 200]]); sc.play('h3n', NO, [[6, '@production', { o: 1 }, 200], [7, '@count', NO, 200, 300]]); sc.play('h4', NO, [[7, '@count', { o: 1 }, 300]]);
  // one answer and the next ones: only the disc turns. Then the whole day: the wheels run up to 700
  WHEEL.forEach(function (z, i) { sc.play('w' + i, {}, z ? [[4, '@model', { y: -z * DH }, 1750 - i * 60, 100]] : []); });
  sc.play('dk', { x: -30 }, [[2, '@answer', { x: 190 }, 700, 100]].concat([0, 1, 2, 3, 4].reduce(function (r, q) { return r.concat([[3, '@come', { x: -30, o: 0 }, 10, -200 - q * 460], [3, '@come', { x: 190, o: 1 }, 420, -210 - q * 460]]); }, []), [0, 1, 2, 3, 4, 5].reduce(function (r, q) { return r.concat([[4, '@model', { x: -30, o: 0 }, 10, 100 - q * 300], [4, '@model', { x: q === 5 ? 80 : 190, o: 1 }, 270, 90 - q * 300]]); }, [])));
  sc.play('la', NO, [[2, '@answer', { o: 1 }, 260, 100], [3, '@come', NO, 200, 100]]); sc.play('lb', NO, [[4, '@seven', { o: 1 }, 260]]);
  sc.fade('red', 0, [[4, '@dollars', 1, 400]]); sc.play('all', {}, [[7, '@count', { y: 30, o: 0 }, 320, 400]]);
  ['@count', '@measure', '@check'].forEach(function (q, i) { sc.play('p' + i, { in: 1 }, [[7, q, {}, 320, i ? 150 : -50]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Production'], ['Real customers use the app, and no', 'developer looks at each answer'], { on: 6, wait: '@production+300' }, '@real', 104) + t.promise(92, 400, [['Count the cost', '@count'], ['Measure the wait', '@measure'], ['Check questions and answers', '@check']], 7) };
  };
})();
