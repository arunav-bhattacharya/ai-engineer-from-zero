/* Steps 2 to 9: localhost, the front door, the food truck, the parts, localhost in the container, the hosted models, the two scales, the key that stays */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd, RED = '#C07F6E', NONE = { x: 0, y: 0, o: 0 }, FLAT = [2600, '50% 45%'];
  var BR = { s: 'font-weight:650;fill:#8E4636' }, GR = { s: 'font-weight:650;fill:#4C7A57' };
  // a clear package with the app in it. k.box3(id, w, h): glass + block; k.boxAt(id, pose, on)
  k.box3 = function (id, name, gw, gh, bw, bh, fs) { return v.solid(id + 'a', name, bw, bh, 'blue', { d: 44, fs: fs || 28, r: 18 }) + v.glass(id + 'g', gw, gh, '', { d: 96, r: 26, e: 8 }); };
  k.boxAt = function (id, P, on, dy) { v.move(id + 'g', false, [[0, on ? P : NONE]]); v.move(id + 'a', false, [[0, on ? v.on(P, { x: 0, y: dy || 0, z: 0 }) : NONE]]); };

  // step 2: the same address on two laptops
  S[2] = function () {
    var s = '', X = 96, W = 610;
    s += w.term(X, 112, W, 208, 'The laptop of Zoe', { on: 0, now: ['2@terminal'] }) + w.cmd(X + 8, 176, W - 16, '$ curl -s localhost:8080/health', { on: 1, wait: '@helper' }) + w.cmd(X + 8, 210, W - 16, '{"ok":true}', { on: 2, now: ['2@answers'], wait: '@answers' }) + w.cmd(X + 8, 254, W - 16, '$ curl -s localhost:8080/ready', { on: 2, wait: '@address' }) + w.cmd(X + 8, 288, W - 16, '{"ok":true,"bills":10, ...}', { on: 2, wait: '@localhost' });
    s += w.who('Zoe', 790, 270, 1.4, { on: 0, now: ['1@app', '2@her'] }) + d.duo(880, 150, 304, 'A helper for bills', 'It can pay one, too', { on: 1, now: ['1@helper'], wait: '@helper' }, '#8DA3C4', { on: 1, wait: '@pay' });
    s += w.win(X, 366, W, 190, 'The laptop of Kate', 'chrome', { on: 3, now: ['3@kate'], wait: '@kate' }) + part('<rect x="' + (X + 24) + '" y="432" width="' + (W - 48) + '" height="42" rx="21" fill="#EEF2F9"/>' + k.mono(X + 48, 460, 'localhost:8080'), KP({ on: 3, wait: '@address' })) + w.txt(X + 48, 522, 'Nothing answers at this address', { on: 3, now: [], wait: '@nothing' }, BR);
    s += w.who('Kate', 790, 500, 1.4, { on: 3, now: ['3@kate', '4@kate'], wait: '@kate' }) + d.duo(880, 366, 304, 'localhost', '= this machine', { on: 4, now: ['4@machine'], wait: '@machine' }, NAVY) + d.duo(880, 476, 304, 'What she needs', 'A public address', { on: 5, now: ['5@computer'], wait: '@computer' }, GREEN, { on: 5, wait: '@everybody' });
    return { s: s, dy: 6 };
  };

  // step 3: the four endpoints, and the passcode
  S[3] = function () {
    var s = '', X = 96, W = 560, y = function (i) { return 182 + i * 42; }, R = [['@app.post(' + C.s('"/chat"') + ')', '3@chat', 'Answers a question', '@answers'], ['@app.post(' + C.s('"/approve"') + ')', '3@approve', 'Records a yes', '@records'], ['@app.get(' + C.s('"/health"') + ')', '4@health', 'The program runs', '@runs'], ['@app.get(' + C.s('"/ready"') + ')', '4@ready', 'The data is loaded', '@loaded']];
    s += w.ide(X, 112, W, 250, 'helper/api.py', { on: 0, now: ['1@door', '2@function'] }) + R.map(function (q, i) { return w.src(X + 8, y(i), W - 16, i + 1, q[0], { on: 2, now: [q[1]], wait: L(2, '@endpoint', 0) + i * 140 }) + w.txt(690, y(i) + 8, q[2], { on: i < 2 ? 3 : 4, now: [], wait: q[3] }); }).join('');
    s += w.who('Zoe', 1090, 320, 1.4, { on: 0, now: ['1@zoe', '6@zoe'] });
    s += w.term(X, 396, 1088, 210, 'Three requests to /chat', { on: 5, now: ['5@request'], wait: '@costs' }) + w.cmd(X + 8, 462, 1072, 'with the passcode      200   {"answer": "...", "sources": ["autopay.md#2"]}', { on: 5, now: ['5@passcode'], wait: '@passcode' }) + w.cmd(X + 8, 506, 1072, 'with no passcode       401   Ask the owner for the demo passcode.', { on: 5, now: ['5@clear'], wait: '@none' }) + w.cmd(X + 8, 550, 1072, 'no passcode is set     503   The demo passcode is not set.', { on: 6, now: ['6@closed'], wait: '@forgets' }) + w.note(1184, 630, 'Real replies, shortened', { on: 5, wait: '@passcode' }, 'end');
    return { s: s, dy: -2 };
  };

  // step 4: the kitchen at home, then the truck
  S[4] = function () {
    var s = '', TX = 1010, TY = 388, K = { x: 330, y: 330, f: .94 }, c = t.at(K, 20, -6);
    s += t.home(K.x, K.y, K.f, { on: 0, now: ['1@home'] }) + part(k.halo(c[0], c[1], 28, 13) + k.draw('Cook', c[0], c[1], .98, { who: 'work', nr: 1, cap: 1 }), KP({ on: 0, off: '3@truck', now: ['1@cook', '3@cook'] })) + t.tag('The kitchen at home', 330, 512, { on: 0, now: ['1@home', '2@kitchen'] });
    s += part(k.draw('StopStreet', 900, 360, 1.15), KP({ on: 0 }));
    var G = [t.GUY, t.REV, { top: '#5E9698', topD: '#4A7B7D', hair: '#6E6A6B', cut: 'bun' }].map(function (g, i) { return t.pers(g, 914 + i * 48, 431 + i * 27.6, 1.2, { on: 2, now: ['2@guests'], wait: L(2, '@guests') + i * 120 }); }).join('');
    s += t.no(570, 236, { on: 2, off: 3, wait: '@cannot' }) + t.txt(592, 244, 'too far', { on: 2, off: 3, wait: '@cannot' }, BR);
    s += t.right(560, 640, 330, { on: 3, wait: '@packs' }) + '<g id="t4truck">' + t.obj('FoodTruck', TX, TY, 1.85, { on: 3, now: ['3@truck', '4@truck'], wait: '@truck' }) + '</g>' + G + t.tag('The food truck', 1106, 150, { on: 3, now: ['3@truck'], wait: '@truck' });
    s += t.box(690, 548, 150, '', 'Stove', { on: 3, now: ['3@stove'], wait: '@stove' }) + t.box(860, 548, 150, '', 'Pots', { on: 3, now: ['3@pots'], wait: '@pots' }) + t.box(1030, 548, 150, '', 'Recipe', { on: 3, now: ['3@recipe'], wait: '@recipe' });
    s += t.tag('Any place, the same soup', 936, 612, { on: 4, now: ['4@same'], wait: '@any' }) + t.box(196, 580, 270, '', 'The key stays here', { on: 5, now: ['5@key'], wait: '@key' }) + part('<g transform="translate(199 577)" fill="none" stroke="#2C4273" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="11" r="5.5"/><path d="M12.500,11 H27 M21,11 V16 M26,11 V15"/></g>', KP({ on: 5, wait: '@key' }));
    // the truck stands at the start of the road, and it drives to the guests
    var go = {}, A = [-190, -110];
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { var a = L(4, '@drives', 0); k.fly('t4truck', mv && n === 4, mv && n === 4 ? [[0, A, 1], [a, A, 1, 'ease-in-out'], [a + 1200, [0, 0], 1]] : [[0, n > 3 ? [0, 0] : A, 1]]); }; });
    return { s: s, go: go };
  };

  // step 5: each part of the truck gets its partner
  S[5] = function () {
    var s = '', Y = 112, H = 106, P = [['The kitchen at home', 'The cook works here', 'The laptop', 'Zoe writes the app here', 1, '@kitchen', '@laptop'], ['The packed truck', 'All is inside, and it is closed', 'An image', 'The program and all that it needs', 2, '@packed', '@image'], ['The open truck', 'It serves guests', 'A container', 'An image that runs', 3, '@open', '@container'], ['The place for the truck', 'Somebody else owns it', 'The host', 'It runs your image for you', 4, '@place', '@host']];
    P.forEach(function (p, i) { var y = Y + i * H; s += d.duo(96, y, 440, p[0], p[1], { on: i ? p[4] : 0, now: [p[4] + p[5]], wait: p[5] }, '#C79C8C', {}, { c: 'k' }) + w.ar('M552,' + (y + 47) + ' H656', [668, y + 47], { on: p[4], wait: p[6] }) + d.duo(684, y, 500, p[2], p[3], { on: p[4], now: [p[4] + p[6]], wait: p[6] }, NAVY); });
    s += w.chip(96, 566, 540, 'docker build -t bill-pay-helper .', { on: 5, now: ['5@builds'], wait: '@builds' }) + w.chip(684, 566, 500, 'docker run bill-pay-helper', { on: 5, now: ['5@starts'], wait: '@starts' }) + w.note(96, 616, 'Docker builds the image, and starts the container', { on: 5, wait: '@docker' });
    return { s: s, dy: 2 };
  };

  // step 6: the app looks for the model inside its own box
  var BX = { x: 300, y: 254, z: 0, ry: -26, rx: 4 }, MO = { x: 880, y: 254, z: 0, ry: -26, rx: 4 };
  S[6] = function () {
    var s = '', T = function (x, m) { return Object.assign({ x: x, y: 318, z: 40, ry: -20 }, m); };
    s += v.scene(v.shade('b6u', 420, 60, .15) + v.shade('b6v', 300, 50, .15) + k.box3('b6', 'Helper', 372, 230, 190, 96, 31) + v.solid('b6m', 'Local model', 236, 120, 'mint', { d: 70, fs: 30, r: 20 }) + v.solid('b6q', 'localhost', 132, 44, 'sand', { d: 16, fs: 24, r: 14 }) + v.solid('b6x', 'localhost', 132, 44, 'clay', { d: 16, fs: 24, r: 14 }), { on: 0 }, 'b6c', FLAT);
    s += w.ltag('The container', 212, 420, { on: 1, now: ['1@container', '3@container'], wait: '@container' }) + w.ltag('The laptop outside', 780, 420, { on: 2, now: ['2@machine'], wait: '@model' }) + w.txt(530, 146, 'No model in the container', { on: 4, now: [], wait: '@there' }, BR) + w.txt(880, 146, 'On a server: no model', { on: 5, now: [], wait: '@server' }, BR);
    s += w.term(96, 456, 1088, 156, 'Inside the container', { on: 4, now: ['4@fails'], wait: '@fails' }) + w.cmd(104, 520, 1072, 'curl localhost:11434               <tspan fill="#FF6B5E">Failed to connect to localhost port 11434</tspan>', { on: 4, now: ['4@call'], wait: '@fails' }, 1) + w.cmd(104, 562, 1072, 'curl host.docker.internal:11434    {"version":"0.40.22"}', { on: 5, now: ['5@address'], wait: '@address' }) + w.note(1184, 634, 'Real outputs, shortened', { on: 4, wait: '@fails' }, 'end');
    function rest(n) { k.boxAt('b6', BX, 1, -34); v.move('b6u', false, [[0, { x: 310, y: 384, z: -60 }]]); v.move('b6v', false, [[0, n >= 2 ? { x: 890, y: 330, z: -60 } : NONE]]); v.move('b6m', false, [[0, n >= 2 ? MO : NONE]]); v.move('b6q', false, [[0, n === 3 ? T(330) : NONE]]); v.move('b6x', false, [[0, n >= 4 ? T(330) : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) ['g', 'a'].forEach(function (q) { var e = q === 'g' ? BX : v.on(BX, { x: 0, y: -34, z: 0 }), f = Object.assign({}, e, { x: e.x, z: -160 }); v.move('b6' + q, true, [[0, f, v.OUT], [1100, e]]); }); },
      2: function (mv) { rest(2); if (mv) v.move('b6m', true, v.slide(MO, Math.max(20, L(2, '@model', 0)), 700, 240)); },
      // the request goes to the wall of the box and comes back
      3: function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@inside', 0)); v.move('b6q', true, [[0, T(230, { z: 10, s: .001 })], [a, T(230, { z: 10, s: .001 }), v.OUT], [a + 240, T(240), v.IO], [a + 900, T(372), v.OUT], [a + 1100, T(352), v.IO], [a + 1500, T(330)]]); } },
      4: function (mv) { rest(4); if (mv) { var a = Math.max(20, L(4, '@fails', 0)), way = [[0, T(330)], [a, T(330), v.OUT], [a + 260, T(330, { z: 80 }), v.IO], [a + 660, T(330)]]; v.move('b6q', true, way); v.tint('b6q', 'b6x', way, a - 60 > 0 ? a - 60 : 1, 220); } }, 5: function () { rest(5); } } };
  };

  // step 7: three jobs, three hosted models
  S[7] = function () {
    var s = '';
    s += d.duo(96, 112, 532, 'A server for your own model', 'Too expensive for a small demo', { on: 1, now: ['1@server'], wait: '@server' }, RED, { on: 1, wait: '@costs' }) + d.duo(652, 112, 532, 'A hosted model', 'A company runs it, you pay each call', { on: 2, now: ['2@hosted'], wait: '@hosted' }, GREEN, { on: 2, wait: '@pay' });
    s += d.table(96, 236, 1088, [124, 560, 900], ['The job', 'On the laptop', 'On the server'], [[['Sort, and answer', 3, '@sorts', B], ['qwen3.5:4b', 3, '@questions'], ['gpt-6-luna', 3, '@help']], [['Turn text into numbers', 4, '@turns', B], ['nomic-embed-text', 4, '@numbers'], ['text-embedding-3-small', 4, '@search']], [['Work with the bills', 5, '@works', B], ['qwen3.5:4b', 5, '@bills'], ['Claude Haiku 5.5', 5, '@user']], [['Needs a key?', 6, '@model', B], ['No', 6, '@free', GR], ['Yes, each one', 6, '@three', BR]]], { h: 72 });
    return { s: s };
  };

  // step 8: the limit cuts off a right answer, then it moves down
  S[8] = function () {
    var s = '', BASE = 520, H = [252, 162], X = [300, 620], LIM = [{ x: 300, y: 338, z: 40, rx: -6, ry: -14 }, { x: 620, y: 338, z: 40, rx: -6, ry: -14 }], LOW = { x: 620, y: 392, z: 40, rx: -6, ry: -14 }, bar = function (i) { return { x: X[i], y: BASE - H[i] / 2, z: 0, ry: -24, rx: -4 }; };
    s += v.scene([0, 1].map(function (i) { return v.shade('c8u' + i, 240, 40, .15) + v.solid('c8b' + i, 'Page 2', 130, H[i], i ? 'violet' : 'sky', { d: 80, fs: 27, r: 18 }) + v.solid('c8l' + i, '', 230, 14, 'clay', { d: 60, r: 6 }); }).join(''), { on: 0 }, 'c8c', FLAT);
    s += w.txt(300, 590, 'The old model', { on: 1, wait: '@search' }, { a: 'middle', s: B.s }) + w.txt(620, 590, 'The new model', { on: 3, wait: '@another' }, { a: 'middle', s: B.s }) + w.txt(96, 346, 'Limit', { on: 2, wait: '@limit' }, BR) + w.txt(400, 262, '0.7', { on: 1, wait: '@score' }, B) + w.txt(722, 470, '0.45', { on: 3, wait: '@low' }, B) + w.note(96, 634, 'Example numbers', { on: 1, wait: '@score' });
    s += d.duo(820, 130, 364, 'Under the limit', '“I do not know”', { on: 2, now: ['2@know'], wait: '@helper' }, '#8DA3C4', { on: 2, wait: '@know' }) + d.duo(820, 256, 364, 'The right page', 'The old limit stops it', { on: 4, now: ['4@limit'], wait: '@right' }, RED, { on: 4, wait: '@stop' }) + d.duo(820, 382, 364, 'Run the tests again', 'With the new model', { on: 5, now: ['5@tests'], wait: '@tests' }, GREEN, { on: 5, wait: '@new' }) + w.chip(820, 522, 364, 'HELPER_MIN_SCORE=0.4', { on: 5, now: ['5@limit'], wait: '@limit' });
    function rest(n) { [0, 1].forEach(function (i) { var on = i ? n >= 3 : n >= 1; v.move('c8b' + i, false, [[0, on ? bar(i) : NONE]]); v.move('c8u' + i, false, [[0, on ? { x: X[i] + 8, y: BASE + 12, z: -40 } : NONE]]); v.move('c8l' + i, false, [[0, (i ? n >= 3 : n >= 2) ? (i && n >= 5 ? LOW : LIM[i]) : NONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('c8b0', mv, v.drop(bar(0), Math.max(20, L(1, '@score', 0)), 640, 130)); }, 2: function (mv) { rest(2); v.move('c8l0', mv, v.slide(LIM[0], Math.max(20, L(2, '@limit', 0)), 640, -220)); },
      3: function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@another', -200)); v.move('c8b1', true, v.drop(bar(1), a, 640, 130)); v.move('c8l1', true, v.slide(LIM[1], a + 700, 640, 220)); } }, 4: function () { rest(4); },
      5: function (mv) { rest(5); if (mv) { var a = Math.max(20, L(5, '@limit', 0)); v.move('c8l1', true, [[0, LIM[1]], [a, LIM[1], v.IO], [a + 700, LOW]]); } } } };
  };

  // step 9: the line is gone, the layer is not
  S[9] = function () {
    var s = '', X = 96, W = 600, LY = [['FROM python', 'slate'], ['ENV the key', 'clay'], ['COPY the app', 'sky']], at = function (i, m) { return Object.assign({ x: 960, y: 372 - i * 74, z: 0, rx: -20, ry: -16 }, m); }, NK = 'ENV ANTHROPIC_API_KEY=' + C.s('sk-ant-EXAMPLE');
    s += w.ide(X, 112, W, 206, 'Dockerfile', { on: 0, now: ['1@recipe'] }) + w.src(X + 8, 182, W - 16, 1, C.k('FROM') + ' python:3.13.17-slim', { on: 0, now: [] }) + w.src(X + 8, 220, W - 16, 2, NK, { on: 2, off: '2@deletes', now: ['2@key'], wait: '@writes' }, 'add') + w.src(X + 8, 220, W - 16, 2, NK, { on: 2, now: ['2@deletes'], wait: '@deletes' }, 'del') + w.src(X + 8, 258, W - 16, 3, C.k('COPY') + ' helper/ helper/', { on: 0 });
    s += w.term(X, 346, W, 178, 'Terminal', { on: 4, now: ['4@starts'], wait: '@new' }) + w.cmd(X + 8, 410, W - 16, 'new image:  (no key)', { on: 4, wait: '@clean' }) + w.cmd(X + 8, 450, W - 16, 'old image:  $ printenv ANTHROPIC_API_KEY', { on: 4, wait: '@starts' }) + w.cmd(X + 8, 490, W - 16, 'sk-ant-EXAMPLE-NOT-A-REAL-KEY', { on: 4, now: ['4@prints'], wait: '@prints' }, 1);
    s += v.scene(v.shade('e9u', 420, 70, .16) + LY.map(function (q, i) { return v.solid('e9l' + i, q[0], 330, 62, q[1], { d: 130, fs: 27, r: 16 }); }).join(''), { on: 1, wait: 0 }, 'e9c', FLAT) + w.txt(960, 146, 'The old image', { on: 2, wait: '@builds' }, { a: 'middle', s: B.s }) + w.txt(960, 500, 'Is the key safe now?', { on: 3, off: 4, now: [], wait: '@safe' }, { a: 'middle', s: BR.s }) + w.txt(960, 500, 'It keeps each line', { on: 5, now: [], wait: '@keeps' }, { a: 'middle', s: BR.s });
    s += d.duo(X, 548, W, '1. Make a new key, cancel the old one', '2. Then repair the file', { on: 6, now: ['6@new'], wait: '@new' }, GREEN, { on: 6, wait: '@repair' }) + w.note(1184, 634, 'Real run, with a placeholder key', { on: 4, wait: '@prints' }, 'end') + w.ltag('And the git history', 844, 566, { on: 5, now: ['5@history'], wait: '@history' });
    function rest(n) { LY.forEach(function (q, i) { v.move('e9l' + i, false, [[0, n >= 2 ? at(i) : NONE]]); }); v.move('e9u', false, [[0, n >= 2 ? { x: 966, y: 432, z: -60 } : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { var a = Math.max(20, L(2, '@writes', -200)); LY.forEach(function (q, i) { v.move('e9l' + i, true, v.drop(at(i), a + i * 420, 560, 120)); }); } }, 3: function () { rest(3); }, 4: function () { rest(4); },
      // the layer with the key comes out of the stack a little
      5: function (mv) { rest(5); if (mv) { var a = Math.max(20, L(5, '@line', 0)), e = at(1); v.move('e9l1', true, [[0, e], [a, e, v.OUT], [a + 420, at(1, { x: 1030, z: 60 }), 'ease-in-out'], [a + 1500, at(1, { x: 1030, z: 60 }), v.IO], [a + 2100, e]]); } }, 6: function () { rest(6); } } };
  };
})();
