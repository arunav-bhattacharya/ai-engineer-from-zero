/* Steps 1 to 8: the helper on one Mac, the front door, the passcode, the food truck, the parts of the app, localhost, the hosted models, the two scales. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, X = 96, BAD = { s: 'font-weight:650;fill:#8E4636' }, GOOD = { s: 'font-weight:650;fill:#4C7A57' };
  // a flat Mac with a title: the window of the helper is drawn inside. (x, y) top left
  t.mac = function (x, y, w, h, title, o) { return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 44) + '" rx="20"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#46536E" stroke-width="5"/><path d="M' + (x - 26) + ',' + (y + h + 6) + ' H' + (x + w + 26) + ' l-16,18 H' + (x - 10) + ' Z" fill="#C9D1DF" stroke="#46536E" stroke-width="1.6" stroke-linejoin="round"/>' + (title ? text(x + 22, y + 38, title, B) : ''), KP(o)); };

  // step 1: the helper of Zoe, the wish of Kate, no link between them
  S[1] = function () {
    var s = '', y = 470;
    s += t.pers('Zoe', 160, y, 1.9, { on: 0, now: ['1@zoe'] }) + t.tag('Zoe', 160, y + 52, { on: 0, now: ['1@zoe'] });
    s += t.mac(270, 250, 330, 200, 'The Mac of Zoe', { on: 0, now: ['4@mac'] }) + t.box(300, 366, 270, 'model', 'Helper for bills', { on: 0, now: ['1@helper'] });
    s += t.pers(t.REV, 1090, y, 1.9, { on: 2, now: ['2@kate'], wait: '@kate' }, { flip: 1, pose: 'phone' }) + t.tag('Kate', 1090, y + 52, { on: 2, now: ['2@kate'], wait: '@kate' });
    s += t.msg(0, 180, ['Can I try your helper?'], { on: 3, now: ['3@try'], wait: '@can' }, { right: 1090, fill: '#DCE5F4' });
    s += part('<path d="M1010,390 H650" fill="none" stroke="#8793AC" stroke-width="2.6" stroke-dasharray="8 8" stroke-linecap="round"/>', KP({ on: 4, wait: '@link' })) + t.no(830, 390, { on: 4, wait: '@link' }) + t.tag('No link', 830, 440, { on: 4, now: ['4@link'], wait: '@link' });
    s += t.card(X, 580, 1088, ['How do you put a helper online, and keep the keys secret?'], { on: 5, now: ['5@online'], wait: '@put' });
    return { s: s };
  };

  // step 2: the four endpoints of helper/api.py
  S[2] = function () {
    var s = '', x = 340, w = 844, R = function (i, a, b, on, w8, now) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (190 + i * 76) + '" width="' + (w - 24) + '" height="60" rx="8"/>' + k.mono(x + 28, 228 + i * 76, a), KP({ on: 0, now: now })) + t.txt(x + 270, 228 + i * 76, b, { on: on, wait: w8 }); };
    s += t.pers('Zoe', 190, 420, 2, { on: 0, now: ['2@zoe'] }) + t.tag('Zoe', 190, 474, { on: 0, now: ['2@zoe'] });
    s += t.paper(x, 112, w, 410, 'The front door: helper/api.py', t.TEAL, { on: 0, now: ['1@door', '3@endpoint'] }) + t.tag('FastAPI', x + w - 76, 146, { on: 2, now: ['2@fastapi'], wait: '@fastapi' });
    s += R(0, 'POST /chat', 'runs one turn of the helper', 4, '@chat', ['4@chat']) + R(1, 'POST /approve', 'records the tap of a person', 5, '@approve', ['5@approve']) + R(2, 'GET /health', 'the program is up', 7, '@health', ['7@health']) + R(3, 'GET /ready', 'the data is loaded', 7, '@ready', ['7@ready']);
    s += t.tag('No model here', x + w - 118, 296, { on: 5, now: ['5@model'], wait: '@model' });
    s += t.box(x, 572, w, 'data', 'The machine that runs the helper asks for these two', { on: 6, now: ['6@machine'], wait: '@machine' });
    return { s: s };
  };

  // step 3: check_key(): with the passcode, without it (401), and a door with no passcode set (503)
  S[3] = function () {
    var s = '', x = 610, w = 230, y = [190, 330, 470];
    s += t.sheet(x, 116, w, 410, { on: 0, now: ['1@door', '5@closed'] }) + t.txt(x + w / 2, 156, 'The front door', { on: 0 }, { a: 'middle', s: t.bold }) + t.tag('Each chat costs money', 1016, 140, { on: 1, now: ['1@money'], wait: '@costs' });
    s += t.pers(t.REV, 150, y[0] + 44, 1.35, { on: 0, now: ['2@kate'] }) + t.tag('Kate', 236, y[0] - 30, { on: 0, now: ['2@kate'] }) + part(t.key(300, y[0] + 14, 1.2), KP({ on: 2, wait: '@passcode' })) + t.txt(344, y[0] + 22, 'passcode', { on: 2, wait: '@passcode' }, B) + t.right(470, x - 12, y[0] + 14, { on: 2, wait: '@sends' }) + t.ok(x + 40, y[0] + 14, { on: 2, wait: '@request' }) + t.right(x + w + 12, x + w + 70, y[0] + 14, { on: 2, wait: '@request' }) + t.msg(x + w + 86, y[0] - 9, ['An answer'], { on: 2, wait: '@request' });
    s += t.pers(t.GUY, 150, y[1] + 44, 1.35, { on: 0, now: ['1@stranger'] }) + t.tag('Stranger', 256, y[1] - 32, { on: 0, now: ['1@stranger'] }) + t.txt(286, y[1] + 22, 'no passcode', { on: 3, wait: '@no' }) + t.right(470, x - 12, y[1] + 14, { on: 3, wait: '@no' }) + t.no(x + 40, y[1] + 14, { on: 3, wait: '@clear' }) + t.txt(x + 66, y[1] + 22, '401', { on: 3, wait: '@clear' }, BAD);
    s += t.pers('Zoe', 150, y[2] + 48, 1.3, { on: 4, now: ['4@zoe'], wait: '@zoe' }) + t.tag('Zoe', 236, y[2] - 26, { on: 4, now: ['4@zoe'], wait: '@zoe' });
    s += part('<path class="rule" d="M' + (x + 20) + ',' + (y[2] - 48) + ' h' + (w - 40) + '"/>', KP({ on: 4, wait: '@forgets' })) + t.txt(286, y[2] + 22, 'no passcode set', { on: 4, wait: '@forgets' }) + t.right(488, x - 12, y[2] + 14, { on: 4, wait: '@refuses' }) + t.no(x + 40, y[2] + 14, { on: 4, wait: '@refuses' }) + t.txt(x + 66, y[2] + 22, '503', { on: 4, wait: '@refuses' }, BAD);
    s += t.tag('A mistake keeps it closed', 1016, y[2] + 14, { on: 5, now: ['5@mistake'], wait: '@mistake' });
    s += t.card(X, 560, 1088, ['Not a login: all visitors act as the same test user.'], { on: 6, now: ['6@login'], wait: '@login' }, t.RED);
    return { s: s };
  };

  // step 4: the kitchen at home, then the truck
  S[4] = function () {
    var s = '', K = { x: 330, y: 330, f: .94 }, c = t.at(K, 20, -6);
    s += t.home(K.x, K.y, K.f, { on: 0, now: ['2@home'] }) + part(k.halo(c[0], c[1], 28, 13) + k.draw('Cook', c[0], c[1], .98, { cap: 1 }), KP({ on: 0, now: ['2@cook', '4@cook'] })) + t.tag('The kitchen at home', 330, 512, { on: 0, now: ['2@home', '3@kitchen'] });
    s += part(k.draw('StopStreet', 900, 360, 1.15), KP({ on: 0 }));
    var G = [t.GUY, t.REV, { top: '#5E9698', topD: '#4A7B7D', hair: '#6E6A6B', cut: 'bun' }].map(function (g, i) { return t.pers(g, 778 + i * 56, 366 + i * 28, 1.2, { on: 3, now: ['3@guests'], wait: L(3, '@guests') + i * 120 }); }).join('');
    s += t.no(570, 236, { on: 3, off: 4, wait: '@cannot' }) + t.txt(592, 244, 'too far', { on: 3, off: 4, wait: '@cannot' }, BAD);
    s += t.right(560, 640, 330, { on: 4, wait: '@packs' }) + t.obj('FoodTruck', 930, 320, 2.05, { on: 4, now: ['4@truck', '5@truck'], wait: '@truck' }) + G + t.tag('The food truck', 1106, 150, { on: 4, now: ['4@truck'], wait: '@truck' });
    s += t.box(690, 556, 150, '', 'Stove', { on: 5, now: ['5@stove'], wait: '@stove' }) + t.box(860, 556, 150, '', 'Pots', { on: 5, now: ['5@pots'], wait: '@pots' }) + t.box(1030, 556, 150, '', 'Recipe', { on: 5, now: ['5@recipe'], wait: '@recipe' });
    s += t.tag('Any place, the same soup', 936, 620, { on: 6, now: ['6@same'], wait: '@any' });
    return { s: s };
  };

  // step 5: each part gets its place
  S[5] = function () {
    var s = t.txt(280, 136, 'The cook', { on: 0 }, B) + t.txt(726, 136, 'Your app', { on: 0 }, B);
    [['The kitchen at home', 'The Mac of Zoe', 2, '@kitchen', '@mac', 'code', k.draw('Kitchen', 170, 202, .27)], ['The packed truck', 'An image: all in one package', 3, '@packed', '@image', 'data', k.draw('FoodTruck', 166, 312, .7, { closed: 1 })], ['The open truck', 'A container: an image that runs', 4, '@open', '@container', 'code', k.draw('FoodTruck', 166, 412, .7)], ['Where the truck stands', 'The host: it runs your image', 5, '@place', '@host', 'serve', k.draw('StopStreet', 170, 498, .3) + k.draw('FoodTruck', 176, 490, .46)]].forEach(function (q, i) {
      var y = 196 + i * 100;
      s += part(q[6], KP({ on: 0 })) + part('<rect class="hl" x="268" y="' + (y - 28) + '" width="300" height="56" rx="10"/>' + text(280, y + 8, q[0]), KP({ on: 0, now: [q[2] + q[3]] })) + t.right(586, 700, y, { on: q[2], wait: q[4] }) + t.box(716, y, 468, q[5], q[1], { on: q[2], now: [q[2] + q[4]], wait: q[4] });
    });
    s += [0, 1, 2, 3, 4].map(function (i) { return part(k.draw('FoodTruck', 146 + i * 104, 616, .66, { closed: 1 }), KP({ on: 6, wait: L(6, '@copies') + i * 130 })); }).join('') + t.ltag('Each copy carries all that you put inside', 716, 590, { on: 7, now: ['7@copy'], wait: '@carries' });
    return { s: s };
  };

  // step 6: localhost at home and in the container
  S[6] = function () {
    var s = '', y = 112, h = 320;
    s += t.win(X, y, 520, h, 'The Mac of Zoe', 'code', { on: 0, now: ['2@mac'] }) + t.box(X + 24, 214, 200, 'chat', 'Helper', { on: 0, now: ['2@helper'] }) + t.box(X + 296, 214, 200, 'model', 'Model', { on: 0, now: ['2@model'] }) + t.right(X + 234, X + 286, 214, { on: 2, wait: '@asks' });
    s += part(k.mono(X + 26, 300, 'localhost:11434'), { cls: 'code keep', on: 3, wait: '@localhost' }) + t.txt(X + 26, 344, '= this machine', { on: 3, wait: '@means' }, B) + t.ok(X + 480, 292, { on: 3, wait: '@machine' });
    s += t.win(664, y, 520, h, 'The container', 'data', { on: 0, now: ['4@container'] }) + t.box(688, 214, 200, 'chat', 'Helper', { on: 1, now: ['1@helper'], wait: '@helper' }) + part(k.mono(690, 300, 'localhost:11434'), { cls: 'code keep', on: 4, wait: '@machine' }) + t.txt(690, 344, '= the container itself', { on: 4, wait: '@itself' }, B);
    s += t.right(898, 950, 214, { on: 5, wait: '@looks' }) + t.dash(960, 182, 200, 64, 'no model', { on: 5, wait: '@not' }) + t.no(1144, 292, { on: 6, wait: '@fails' }) + t.txt(690, 398, 'The call fails', { on: 6, wait: '@fails' }, BAD);
    s += t.obj('FoodTruck', 200, 576, 1.15, { on: 0, now: ['5@cook', '5@truck'] }) + t.txt(330, 540, 'Where is the big stove?', { on: 5, wait: '@stove' }, B) + t.txt(330, 576, 'At home, not in the truck.', { on: 5, wait: '@truck' });
    s += t.pers(t.REV, 1090, 600, 1.55, { on: 0, now: ['6@kate'] }, { pose: 'phone', flip: 1 }) + t.msg(0, 500, ['No answer'], { on: 6, now: ['6@answer'], wait: '@answer' }, { right: 1030 });
    return { s: s };
  };

  // step 7: the three hosted models of the page
  S[7] = function () {
    var s = '', x = 560, w = 624, R = function (i, a, b, on, w8, now) { var y = 176 + i * 126; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 52) + '" width="' + (w + 12) + '" height="104" rx="14"/><rect class="sheet" x="' + x + '" y="' + (y - 46) + '" width="' + w + '" height="92" rx="12"/>' + k.icon('model', x + 36, y, 1.2) + text(x + 72, y - 7, a, B) + text(x + 72, y + 27, b), KP({ on: 2, wait: L(2, '@hosted') + i * 200, now: now })) + t.ar('M' + 404 + ',302 C' + 480 + ',302 ' + 470 + ',' + y + ' ' + (x - 24) + ',' + y, [x - 10, y], { on: on, wait: w8 }); };
    s += t.win(X, 202, 300, 200, 'The container', 'data', { on: 0, now: ['2@container'] }) + t.box(X + 24, 310, 252, 'chat', 'Helper', { on: 0, now: ['2@helper'] });
    s += t.txt(X, 146, 'Your own strong computer', { on: 1, wait: '@strong' }) + t.no(X + 330, 138, { on: 1, wait: '@costs' }) + t.txt(X + 356, 146, 'costs', { on: 1, wait: '@costs' }, BAD);
    s += R(0, 'gpt-6-luna', 'sorts, and answers from the help texts', 3, '@small', ['3@model']) + R(1, 'text-embedding-3-small', 'turns a question into numbers', 4, '@second', ['4@model']) + R(2, 'Claude Haiku 5.5', 'works with the account', 5, '@third', ['5@model']);
    s += t.tag('Hosted: a company runs them', x + w / 2, 514, { on: 2, now: ['2@hosted'], wait: '@hosted' });
    s += t.box(X, 580, 1088, '', 'All of them need a key', { on: 6, now: ['6@key'], wait: '@key' }) + part(t.key(X + 330, 580, 1.2), KP({ on: 6, wait: '@key' }));
    return { s: s };
  };

  // step 8: two score scales, one line. The best scores and the counts are of the page (score_scale.py with stand-in models); the other dots are drawn
  S[8] = function () {
    var s = '', y1 = 500, H = 330, Y = function (v) { return y1 - v / .8 * H; }, col = function (x, w, name, dots, on, w8, o0) { return t.txt(x + w / 2, 154, name, { on: o0 || 0, wait: o0 ? w8 : 0 }, { a: 'middle', s: t.bold }) + part('<rect x="' + x + '" y="168" width="' + w + '" height="' + (y1 - 168) + '" rx="12" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/>', KP({ on: o0 || 0, wait: o0 ? w8 : 0 })) + dots.map(function (v, i) { return part('<circle cx="' + (x + 50 + i * (w - 100) / (dots.length - 1)) + '" cy="' + Y(v) + '" r="10" fill="' + (v >= .5 ? NAVY : '#B9C5DA') + '"/>', KP({ on: on, wait: (typeof w8 === 'string' ? L(on, w8) : w8) + i * 60 })); }).join(''); };
    s += col(X + 60, 440, 'The old model', [.638, .59, .55, .52, .44, .39, .34, .31, .28], 2, '@score') + col(730, 440, 'The new model', [.656, .53, .45, .36, .28, .2, .13, .11, .09], 4, '@each', 4) + t.card(730, 326, 440, ['One dot is one help text', 'High: near the question', 'Low: far from the question'], { on: 0, now: ['2@score'], off: '4@each' });
    s += part('<path d="M' + (X + 40) + ',' + Y(.5) + ' H1184" stroke="' + t.RED + '" stroke-width="2.6" stroke-dasharray="9 7"/>', KP({ on: 3, wait: '@line' })) + t.txt(X + 20, Y(.5) + 8, '0.5', { on: 3, wait: '@line' }, Object.assign({ a: 'middle' }, BAD)) + t.txt(663, Y(.5) - 14, 'line', { on: 3, wait: '@line' }, Object.assign({ a: 'middle' }, BAD));
    s += t.tag('4 above the line', X + 280, 536, { on: 5, now: ['5@four'], wait: '@four' }) + t.tag('2 above the line', 950, 536, { on: 5, now: ['5@two'], wait: '@two' }) + t.txt(663, 440, 'Refuses', { on: 6, wait: '@refuse' }, Object.assign({ a: 'middle' }, BAD)) + t.txt(663, 470, 'a fair one', { on: 6, wait: '@fair' }, Object.assign({ a: 'middle' }, BAD));
    s += t.card(X, 572, 1088, ['Test the setup that you put online. Then set the line.'], { on: 7, now: ['7@test'], wait: '@test' });
    s += t.note(X, 110, 'One question, scored with stand-in models; the small dots are drawn', { on: 2, wait: '@score' });
    return { s: s };
  };
})();
