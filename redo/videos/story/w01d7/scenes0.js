/* Step 1, the opening in three parts: Max at his desk in the evening, the window with his question bot, and behind the scene the cost of its AI model: a coin for each answer. The questions of real customers come, and the coins fill the panel: 700 dollars a day.
   At the title the coins go, and three parts of the code stand there: Cost, Wait, Check. */
(function () {
  var k = KIT, S = k.S, t = k.studio, KIND = t.KIND, NO = { o: 0 }, NC = 3, NR = 25, RH = 19, N = NC * NR, sc;
  var slab = function (id, w, h, d, r, kind, inside, st) { var c = KIND[kind], s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">'; for (var i = d; i > 0; i -= (st || 2)) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + t.face(kind) + ';box-shadow:inset 0 0 0 1.3px rgba(150,170,205,.5)"></div><div class="a" style="inset:0">' + inside + '</div></div>'; };
  var FACE = '<div class="a" style="left:26px;top:24px;right:26px;bottom:44px;border-radius:30px;background:linear-gradient(165deg,#2B4A8E,#1B2F62)"></div><svg class="a" style="left:0;top:0" width="300" height="190" viewBox="0 0 300 190"><rect x="98" y="56" width="22" height="42" rx="11" fill="#CFE0FB"/><rect x="180" y="56" width="22" height="42" rx="11" fill="#CFE0FB"/><path d="M128 116q22 14 44 0" fill="none" stroke="#CFE0FB" stroke-width="7" stroke-linecap="round"/><rect x="54" y="162" width="192" height="12" rx="6" fill="#8FA6CD"/></svg>';
  // the bot comes back in the steps 6 and 7
  k.bot1 = function (id) { return slab(id, 300, 190, 112, 44, 'you', FACE, 4); };
  var PARTS = [['Cost', 'Count each call'], ['Wait', 'Measure the first word'], ['Check', 'What goes in and out']], DEMO = ['Late fee', 'Lost card', 'New address'];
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
    var x = B.x + 26, w = B.w - 52, y = B.y + 128, cw = (w - 28) / NC, bars = '', red = '', base = '', i, X = function (i) { return x + (i % NC) * (cw + 14); }, Y = function (i) { return y + (NR - 1 - Math.floor(i / NC)) * RH; };
    for (i = 0; i < N; i++) { base += T.box(X(i), Y(i), cw, RH - 5, 7, '#F8FAFD', 1, '#DCE5F2'); bars += T.g('k' + i, T.svg(T.box(X(i), Y(i), cw, RH - 5, 7, '#C6D9F6', 1.1))); red += T.box(X(i), Y(i), cw, RH - 5, 7, '#F6D5CB', 1.1); }
    return T.top('h1', '', 'The AI model') + T.top('h2', '', 'Less than 1 cent') + T.top('h3', '$700', 'a day', T.CLAY) + T.top('h4', '', 'The code around it')
      + T.g('all', T.svg(base) + bars + '<div class="a" id="' + T.id('red') + '" style="inset:0">' + T.svg(red) + '</div>')
      + PARTS.map(function (q, i) { var v = y + i * 162; return T.g('p' + i, T.svg(T.box(x, v, w, 146, 14, '#CFE8DF', 1.3) + T.tick(x + 38, v + 48, 16)) + T.row(x + 70, v + 24, 48, q[0], 32, { b: 2 }) + T.row(x + 22, v + 86, 36, q[1], 23)); }).join('');
  };
  sc = k.scr({ id: 'c1', pair: 'max-office', clean: 1, title: 'Question bot', tag: 'Max, developer', sad: [4, '@seven'], three: [2, '@model'], off: [6, '@production'], ray: [1, '@puts'], x: 502, wide: 330, panelWidth: 366, shift: { x: -56 }, body: body, panel: panel });
  sc.play('no', {}, [[1, '@online', NO, 200, 100]]); sc.play('on', NO, [[1, '@online', { o: 1 }, 300, -100]]);
  sc.play('dm', {}, [[3, '@customers', NO, 260, 200]]); DEMO.forEach(function (q, i) { sc.play('dt' + i, { s: .5, o: 0 }, [[1, '@good', { s: 1, o: 1 }, 260, 200 - i * 260], [3, '@customers', { s: 1, o: 0 }, 200, 200]]); });
  sc.play('cu', { in: 1 }, [[3, '@hundred', {}, 320, 300]]);
  sc.play('e0', { in: 1 }, [[5, '@late', {}, 300, 100]]); sc.play('e1', { in: 1 }, [[5, '@wrong', {}, 300, 100]]); sc.play('wy', { s: .8, o: 0 }, [[5, '@why', { s: 1, o: 1 }, 280, 100]]); sc.play('rc', { in: 1 }, [[5, '@no', {}, 300, 100]]);
  sc.play('h1', {}, [[2, '@costs', NO, 200, 100]]); sc.play('h2', NO, [[2, '@costs', { o: 1 }, 300, -150], [4, '@costs', NO, 200]]); sc.play('h3', NO, [[4, '@seven', { o: 1 }, 300, 100], [7, '@count', NO, 200, 300]]); sc.play('h4', NO, [[7, '@count', { o: 1 }, 300]]);
  for (var i = 0; i < N; i++) sc.play('k' + i, { y: i ? -60 : -300, o: 0 }, [i ? i < 9 ? [3, '@come', { y: 0, o: 1 }, 320, 100 - i * 330] : [4, '@model', { y: 0, o: 1 }, 170, 400 - (i - 9) * 25] : [2, '@answer', { y: 0, o: 1 }, 620, 200]]);
  sc.fade('red', 0, [[4, '@dollars', 1, 400]]); sc.play('all', {}, [[7, '@count', { y: 30, o: 0 }, 320, 400]]);
  ['@count', '@measure', '@check'].forEach(function (q, i) { sc.play('p' + i, { in: 1 }, [[7, q, {}, 320, i ? 150 : -50]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Production'], ['Real customers use the app, and no', 'developer looks at each answer'], { on: 6, wait: '@production+300' }, '@real', 104) + t.promise(92, 400, [['Count the cost', '@count'], ['Measure the wait', '@measure'], ['Check questions and answers', '@check']], 7) };
  };
})();
