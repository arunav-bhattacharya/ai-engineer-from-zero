/* Steps 2, 3, 4, 9, 10 and 13: localhost, the front door, the food truck, localhost in the container, the hosted models, the key that stays */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd, RED = '#C07F6E', NONE = { x: 0, y: 0, o: 0 }, FLAT = [2600, '50% 45%'];
  var BR = { s: 'font-weight:650;fill:#8E4636' }, GR = { s: 'font-weight:650;fill:#4C7A57' };
  // a clear package with the app in it. k.box3(id, w, h): glass + block; k.boxAt(id, pose, on)
  k.box3 = function (id, name, gw, gh, bw, bh, fs) { return v.solid(id + 'a', name, bw, bh, 'blue', { d: 44, fs: fs || 28, r: 18 }) + v.glass(id + 'g', gw, gh, '', { d: 96, r: 26, e: 8 }); };
  k.boxAt = function (id, P, on, dy) { v.move(id + 'g', false, [[0, on ? P : NONE]]); v.move(id + 'a', false, [[0, on ? v.on(P, { x: 0, y: dy || 0, z: 0 }) : NONE]]); };

  // step 2: the same address on two laptops
  S[2] = function () {
    k.dir = 'bills';
    var s = '', X = 96, W = 610, g = k.g3;
    s += w.term(X, 112, W, 224, 'The laptop of Zoe', { on: 0, now: ['2@terminal'] }) + w.cmd(X + 8, 180, W - 16, '$ curl -s localhost:8080/health', { on: 1, now: ['2@localhost'], wait: '@helper' }) + w.cmd(X + 8, 214, W - 16, '{"ok":true}', { on: 2, now: ['2@answers'], wait: '@answers' }) + w.cmd(X + 8, 262, W - 16, '$ curl -s localhost:8080/ready', { on: 3, wait: '@loaded-700' }) + w.cmd(X + 8, 296, W - 16, '{"ok":true,"bills":10,"chunks":27, ...}', { on: 3, wait: '@loaded' });
    s += w.who('Zoe', 790, 270, 1.4, { on: 0, now: ['1@app', '2@her'] }) + k.duoI('billapp3', 880, 112, 304, 'A helper for bills', 'It can pay, too', { on: 1, now: ['1@helper'], wait: '@helper' }, 0, { on: 1, now: [], wait: '@pay' });
    s += w.txt(880, 262, 'Does it run?', { on: 3, wait: '@program' }, B) + w.ok(1166, 254, { on: 3, wait: '@run' }) + w.txt(880, 308, 'Is its data loaded?', { on: 3, wait: '@data' }, B) + w.ok(1166, 300, { on: 3, wait: '@loaded+300' });
    s += w.win(X, 372, W, 190, 'The laptop of Kate', 'chrome', { on: 4, now: ['4@kate'], wait: '@kate' }) + part('<rect x="' + (X + 24) + '" y="438" width="' + (W - 48) + '" height="42" rx="21" fill="#EEF2F9"/>' + k.mono(X + 48, 466, 'localhost:8080'), KP({ on: 4, wait: '@address' })) + w.txt(X + 48, 528, 'Nothing answers at this address', { on: 4, now: [], wait: '@nothing' }, BR);
    s += w.who('Kate', 790, 506, 1.4, { on: 4, now: ['4@kate', '5@kate'], wait: '@kate' }) + k.duoI('laptop', 880, 372, 304, 'localhost', '= this machine', { on: 2, now: ['2@localhost', '5@machine'], wait: '@localhost' }, 0, { on: 2, now: [], wait: '@machine' }) + k.duoI('cloud', 880, 482, 304, 'Always on', 'A public address', { on: 6, now: ['6@computer'], wait: '@computer' }, 0, { on: 6, now: [], wait: '@everybody' });
    return { s: s, dy: 6 };
  };

  // step 3: the four endpoints, and the passcode
  S[3] = function () {
    var s = '', X = 96, W = 560, y = function (i) { return 218 + i * 36; }, R = [['@app.post(' + C.s('"/chat"') + ')', '3@chat', 'Answers a question', '@answers'], ['@app.post(' + C.s('"/approve"') + ')', '3@approve', 'Records a yes', '@records'], ['@app.get(' + C.s('"/health"') + ')', '4@health', 'The program runs', '@runs'], ['@app.get(' + C.s('"/ready"') + ')', '4@ready', 'The data is loaded', '@loaded']];
    s += w.ide(X, 112, W, 250, 'helper/api.py', { on: 0, now: ['1@door', '2@function'] }) + w.src(X + 8, 182, W - 16, 1, 'app = FastAPI()', { on: 0, now: ['2@fastapi'] }) + part(k.logo('fastapi', 706, 182, 30), KP({ on: 2, wait: '@fastapi' })) + w.txt(730, 190, 'FastAPI', { on: 2, wait: '@fastapi' }, B) + R.map(function (q, i) { return w.src(X + 8, y(i), W - 16, i + 2, q[0], { on: 2, now: [q[1]], wait: L(2, '@endpoint', 0) + i * 140 }) + w.txt(690, y(i) + 8, q[2], { on: i < 2 ? 3 : 4, now: [], wait: q[3] }); }).join('');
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
    s += t.tag('Any place, the same soup', 936, 612, { on: 4, now: ['4@same'], wait: '@any' }) + t.box(181, 580, 300, '', 'The key stays here', { on: 5, now: ['5@key'], wait: '@key' }) + part('<g transform="translate(196 577)" fill="none" stroke="#2C4273" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="11" r="5.5"/><path d="M12.500,11 H27 M21,11 V16 M26,11 V15"/></g>', KP({ on: 5, wait: '@key' }));
    // the truck stands at the start of the road, and it drives to the guests
    var go = {}, A = [-190, -110];
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { var a = L(4, '@drives', 0); k.fly('t4truck', mv && n === 4, mv && n === 4 ? [[0, A, 1], [a, A, 1, 'ease-in-out'], [a + 1200, [0, 0], 1]] : [[0, n > 3 ? [0, 0] : A, 1]]); }; });
    return { s: s, go: go };
  };

  // step 9: the app looks for the model inside its own box
  var BX = { x: 300, y: 254, z: 0, ry: -26, rx: 4 }, MO = { x: 880, y: 254, z: 0, ry: -26, rx: 4 };
  S[9] = function () {
    k.dir = 'bills';
    var s = '', T = function (x, m) { return Object.assign({ x: x, y: 318, z: 40, ry: -20 }, m); };
    s += v.scene(v.shade('b6u', 420, 60, .15) + v.shade('b6v', 300, 50, .15) + k.box3('b6', 'Helper', 372, 230, 190, 96, 31) + v.solid('b6m', 'Local model', 236, 120, 'mint', { d: 70, fs: 30, r: 20 }) + v.solid('b6q', 'localhost', 132, 44, 'sand', { d: 16, fs: 24, r: 14 }) + v.solid('b6x', 'localhost', 132, 44, 'clay', { d: 16, fs: 24, r: 14 }), { on: 0 }, 'b6c', FLAT);
    s += w.who('Zoe', 900, 240, 1.5, { on: 0, off: 2, now: ['1@zoe'] }) + w.ltag('A question', 590, 190, { on: 1, off: 2, now: ['1@asks'], wait: '@asks' }) + w.ar('M582,210 H528', [516, 210], { on: 1, off: 2, wait: '@asks' }, NAVY, { a: 180 }) + w.ltag('No answer', 590, 262, { on: 1, off: 2, now: ['1@no'], wait: '@no' });
    s += w.ltag('The container', 212, 408, { on: 1, now: ['1@container', '3@container'], wait: '@container' }) + w.ltag('The laptop outside', 780, 408, { on: 2, now: ['2@machine'], wait: '@model' }) + w.txt(530, 146, 'No model in the container', { on: 4, now: [], wait: '@there' }, BR) + w.txt(880, 146, 'On a server: no model', { on: 5, now: [], wait: '@server' }, BR);
    s += w.term(96, 450, 1088, 186, 'Terminal: nginx is an image that has the tool curl', { on: 4, now: [], wait: '@call' }) + w.cmd(104, 514, 1072, '$ docker run --rm nginx:1.28 curl -s localhost:11434 || echo no answer', { on: 4, now: ['4@call'], wait: '@call' }) + w.cmd(104, 548, 1072, '<tspan fill="#FFA39A">no answer</tspan>', { on: 4, now: ['4@fails'], wait: '@fails' }, 1) + w.cmd(104, 582, 1072, '$ docker run --rm nginx:1.28 curl -s host.docker.internal:11434', { on: 5, now: ['5@address'], wait: '@docker' }) + w.cmd(104, 614, 1072, 'Ollama is running', { on: 5, wait: '@outside' });
    function rest(n) { k.boxAt('b6', BX, 1, -34); v.move('b6u', false, [[0, { x: 310, y: 384, z: -60 }]]); v.move('b6v', false, [[0, n >= 2 ? { x: 890, y: 330, z: -60 } : NONE]]); v.move('b6m', false, [[0, n >= 2 ? MO : NONE]]); v.move('b6q', false, [[0, n === 3 ? T(330) : NONE]]); v.move('b6x', false, [[0, n >= 4 ? T(330) : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) ['g', 'a'].forEach(function (q) { var e = q === 'g' ? BX : v.on(BX, { x: 0, y: -34, z: 0 }), f = Object.assign({}, e, { x: e.x, z: -160 }); v.move('b6' + q, true, [[0, f, v.OUT], [1100, e]]); }); },
      2: function (mv) { rest(2); if (mv) v.move('b6m', true, v.slide(MO, Math.max(20, L(2, '@model', 0)), 700, 240)); },
      // the request goes to the wall of the box and comes back
      3: function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@inside', 0)); v.move('b6q', true, [[0, T(230, { z: 10, s: .001 })], [a, T(230, { z: 10, s: .001 }), v.OUT], [a + 240, T(240), v.IO], [a + 900, T(372), v.OUT], [a + 1100, T(352), v.IO], [a + 1500, T(330)]]); } },
      4: function (mv) { rest(4); if (mv) { var a = Math.max(20, L(4, '@fails', 0)), way = [[0, T(330)], [a, T(330), v.OUT], [a + 260, T(330, { z: 80 }), v.IO], [a + 660, T(330)]]; v.move('b6q', true, way); v.tint('b6q', 'b6x', way, a - 60 > 0 ? a - 60 : 1, 220); } }, 5: function () { rest(5); } } };
  };

  // step 10: three jobs, three hosted models
  S[10] = function () {
    var s = '';
    s += d.duo(96, 112, 532, 'A server for your own model', 'Too expensive for a small demo', { on: 1, now: ['1@server'], wait: '@server' }, RED, { on: 1, wait: '@costs' }) + d.duo(652, 112, 532, 'A hosted model', 'A company runs it, you pay each call', { on: 2, now: ['2@hosted'], wait: '@hosted' }, GREEN, { on: 2, wait: '@pay' });
    s += d.table(96, 236, 1088, [124, 560, 900], ['The job', 'On the laptop', 'On the server'], [[['Sort, and answer', 3, '@sorts', B], ['qwen3.5:4b', 3, '@questions'], ['gpt-6-luna', 3, '@help']], [['Turn text into numbers', 4, '@turns', B], ['nomic-embed-text', 4, '@numbers'], ['text-embedding-3-small', 4, '@search']], [['Work with the bills', 5, '@works', B], ['qwen3.5:4b', 5, '@bills'], ['Claude Haiku 5.5', 5, '@user']], [['Needs a key?', 6, '@model', B], ['No', 6, '@free', GR], ['Yes, each one', 6, '@three', BR]]], { h: 72 }) + part(k.logo('ollama', 738, 264, 28), KP({ on: 0 })) + part(k.logo('claude', 1106, 474, 28), KP({ on: 5, wait: '@user' }));
    return { s: s };
  };

  // step 13: the line is gone, the layer is not
  S[13] = function () {
    k.dir = 'bills';
    var s = '', X = 96, W = 640, F = k.g3.FIRST, LY = [['FROM python', 'slate'], ['COPY the files', 'sky'], ['RUN pip install', 'mint'], ['ENV the key', 'clay']], at = function (i, m) { return Object.assign({ x: 972, y: 456 - i * 72, z: 0, rx: -20, ry: -16 }, m); }, NK = C.k('ENV') + ' ANTHROPIC_API_KEY=' + C.s('sk-ant-EXAMPLE'), cy = function (i) { return 178 + i * 36; };
    s += w.ide(X, 112, W, 244, 'Dockerfile', { on: 0, now: ['1@recipe'] }) + [0, 1, 2].map(function (i) { return w.src(X + 8, cy(i), W - 16, i + 1, F[i], { on: 0, now: [] }); }).join('') + w.src(X + 8, cy(3), W - 16, 4, F[3], { on: 0, off: '2@writes', now: [] }) + w.src(X + 8, cy(3), W - 16, 4, NK, { on: 2, off: '2@deletes', now: ['2@key'], wait: '@writes+200' }, 'add') + w.src(X + 8, cy(3), W - 16, 4, NK, { on: 2, now: ['2@deletes'], wait: '@deletes' }, 'del') + w.src(X + 8, cy(4), W - 16, 5, F[3], { on: 2, wait: '@writes+200' });
    s += w.term(X, 366, W, 216, 'Terminal, without the output of the builds', { on: 2, wait: '@makes-300' }) + w.cmd(X + 8, 430, W - 16, '$ docker build -t helper:1 .', { on: 2, wait: '@makes' }) + w.cmd(X + 8, 463, W - 16, '$ docker build -t helper:2 .', { on: 2, wait: '@builds' }) + w.cmd(X + 8, 496, W - 16, '$ docker run helper:2 printenv | grep API', { on: 4, wait: '@new' }) + w.cmd(X + 8, 529, W - 16, '$ docker run helper:1 printenv | grep API', { on: 4, now: ['4@starts'], wait: '@starts' }) + w.cmd(X + 8, 562, W - 16, '<tspan fill="#FFA39A">ANTHROPIC_API_KEY=sk-ant-EXAMPLE</tspan>', { on: 4, now: ['4@prints'], wait: '@prints' }, 1) + w.ltag('helper:2 has no key', X, 618, { on: 4, now: ['4@clean'], wait: '@clean' });
    s += v.scene(v.shade('e9u', 420, 70, .16) + LY.map(function (q, i) { return v.solid('e9l' + i, q[0], 330, 62, q[1], { d: 130, fs: 27, r: 16 }); }).join(''), { on: 1, wait: 0 }, 'e9c', FLAT) + w.txt(972, 138, 'The image: helper:1', { on: 0, off: '2@next' }, { a: 'middle', s: B.s }) + w.txt(972, 138, 'The old image: helper:1', { on: 2, now: [], wait: '@next' }, { a: 'middle', s: B.s }) + w.txt(972, 574, 'Is the key safe now?', { on: 3, off: 4, now: [], wait: '@safe' }, { a: 'middle', s: B.s }) + w.tag('It keeps each line', 972, 566, { on: 5, now: ['5@keeps'], wait: '@keeps' }) + w.tag('And the git history', 972, 616, { on: 5, now: ['5@history'], wait: '@history' }) + w.note(736, 625, 'A placeholder key', { on: 4, wait: '@prints' }, 'end');
    function rest(n) { LY.forEach(function (q, i) { v.move('e9l' + i, false, [[0, i < 3 || n >= 2 ? at(i) : NONE]]); }); v.move('e9u', false, [[0, { x: 978, y: 516, z: -60 }]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) v.move('e9l3', true, v.drop(at(3), Math.max(20, L(2, '@makes', 0)), 520, 36)); }, 3: function () { rest(3); }, 4: function () { rest(4); },
      // the layer with the key comes out of the stack a little
      5: function (mv) { rest(5); if (mv) { var a = Math.max(20, L(5, '@line', 0)), e = at(3); v.move('e9l3', true, [[0, e], [a, e, v.OUT], [a + 420, at(3, { x: 1010, z: 60 }), 'ease-in-out'], [a + 1500, at(3, { x: 1010, z: 60 }), v.IO], [a + 2100, e]]); } } } };
  };
})();
