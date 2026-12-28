/* Steps 2 to 9 */
(function () {
  var k = KIT, S = k.S, t = k.w, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KATE = t.KATE, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 }, PX = 812, PW = 372;
  function code(x, y, ww, T, step, first) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + (first || 1), q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  var FIVE = [['Packages', 'deps'], ['Results', 'results'], ['Tests', 'tests'], ['README', 'docs'], ['Keys', 'secrets']];
  // the five checks with their signs, the same in steps 7, 8 and 17
  var SIGN = k.sign5 = ['package', 'metric', 'test', 'document', 'key'];
  var cook = function (u, v, o) { return t.put('Cook', u, v, 0, .95, o, t.COOK); };
  // step 2: one big folder
  S[2] = function () {
    var X = 324, W = 860, f = C.f, s = w.who('Zoe', 190, 262, 1.7, { on: 0, now: ['1@zoe', '4@zoe'] });
    s += w.paper(X, 110, W, 246, 'One big folder: work', '#C9B07F', { on: 2, now: ['2@folder', '3@folder'], wait: '@folder' }) + [['bill helper', 'check.py', 0], ['search', 'search.py', 1], ['old tests', 'starter.py', 2]].map(function (q) { return w.block(X + 24 + q[2] * 278, 194, 256, 56, q[0], d.GIT[0], d.GIT[1], { on: 2, now: [], wait: '@projects' }) + w.txt(X + 152 + q[2] * 278, 290, q[1], { on: 2, wait: '@projects' }, { a: 'middle', c: 'k' }); }).join('') + w.ar('M1032,310 V330 Q1032,336 1026,336 H482 Q476,336 476,330 V312', [476, 300], { on: 3, wait: '@load' }, NAVY, { a: -90 });
    s += d.duo(X, 200, 480, 'Her bill helper', 'An AI that proposes payments', { on: 1, off: 2, now: ['1@bill'], wait: '@bill' }, '#8DA3C4', { c: 'k' }, { on: 1, off: 2, wait: '@proposes' });
    s += w.ok(X + 20, 396, { on: 4, wait: '@works' }) + w.txt(X + 48, 404, 'It works, with no warning', { on: 4, wait: '@works' }, B) + d.duo(X, 440, W, 'A package from months ago', 'Installed here, and not on any list', { on: 5, now: ['5@packages', '5@forgot'], wait: '@packages' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@forgot' });
    return { s: s };
  };
  S[3] = function () {
    var s = t.hall('Kitchen') + t.put('Cook', 66, 30, 0, .9, { on: 0, now: [] }, Object.assign({ flip: 1 }, t.HELP)) + cook(-34, 14, { on: 0, now: ['2@studio'] }) + t.put('CookCounter', -30, -14, 0, 1.15, { on: 0 }, {}, 0, 30) + t.put('Veg', -57.6, -11.7, 34.5, 1.15, { on: 0 }, {}, 0, 14) + t.put('SaltDrawer', -30, -14, 0, 1.15, { on: 2, wait: '@drawer-700' }, {}, 0, 1) + t.put('CreamSoup', -8, -26, 35, 1.1, { on: 2, now: ['2@soup'], wait: '@soup' }, {}, 0, 14) + t.put('StudioCamera', 64, -40, 0, 1.05, { on: 0, now: ['1@show'] }, {}, 0, 18);
    var a = t.at(-30, -41.6, 33), h = t.at(9, 50, 20);
    s += t.pin(200, 118, 'Salt', a, { on: 2, now: ['2@salt', '3@salt'], wait: '@salt' }) + t.pin(640, 128, 'Warm oven', h, { on: 2, now: ['2@oven'], wait: '@oven' });
    s += t.paper(PX, 112, PW, 290, 'Recipe card: soup', '#C9A66B', { on: 0, now: ['3@card', '4@card'] }) + t.txt(PX + 24, 212, 'Carrots and cream', { on: 0 }) + t.txt(PX + 24, 256, 'Cook for 30 minutes', { on: 0 }) + t.dash(PX + 24, 296, PW - 48, 80, 'Salt?', { on: 3, now: ['3@nobody'], wait: '@nobody' });
    s += t.person(KATE, 852, 572, 1.35, { on: 4, now: ['4@viewer'], wait: '@viewer', off: '4@cooks' }, {}) + t.person(KATE, 852, 572, 1.35, { on: 4, now: [], wait: '@cooks' }, { pose: 'work' }) + t.obj('HomeStove', 918, 566, 1.35, { on: 4, now: [], wait: '@cooks' }) + t.bt(978, 470, 'A viewer at home', { on: 4, wait: '@home' }) + t.res(978, 500, 'The soup is bad', 0, { on: 4, now: ['4@bad'], wait: '@bad' });
    return { s: s };
  };

  // step 8: the empty kitchen
  S[4] = function () {
    var s = t.hall('BareKitchen') + cook(-34, 14, { on: 2, now: ['2@cook', '3@he'], wait: '@cook' }) + t.put('CookCounter', -30, -14, 0, 1.15, { on: 0 }, {}, 0, 30) + t.put('Veg', -56, -12, 35, 1.15, { on: 2, now: ['2@things'], wait: '@only' }, {}, 0, 14) + t.put('CreamSoup', -8, -18, 35, 1.1, { on: 2, now: ['2@soup'], wait: '@soup', off: '4@cooks' }, {}, 0, 14) + t.put('SoupPot', 18, 60, 34, 1.15, { on: 2, wait: '@makes' }, {}, 0, 12) + t.put('SoupPot', 18, 60, 34, 1.15, { on: 4, now: ['4@cooks'], wait: '@cooks' }, { steam: 1 }, 0, 12) + t.put('CreamSoup', -8, -18, 35, 1.1, { on: 4, now: ['4@again'], wait: '@again' }, { steam: 1 }, 0, 14) + t.put('Salt', -30, -8, 35, 1.2, { on: 4, now: ['4@salt'], wait: '@salt' }, {}, 0, 12);
    s += t.pin(640, 128, 'Nothing here', t.at(20, 60, 34), { on: 1, now: ['1@empty'], wait: '@empty', off: '2@brings' });
    s += t.paper(PX, 112, PW, 290, 'Recipe card: soup', '#C9A66B', { on: 0, now: ['2@card'] }) + t.txt(PX + 24, 212, 'Carrots and cream', { on: 0 }) + t.txt(PX + 24, 256, 'Cook for 30 minutes', { on: 0 }) + t.res(PX + 24, 310, 'Add one spoon of salt', 1, { on: 4, now: ['4@writes'], wait: '@writes' });
    s += t.res(PX + 24, 440, 'The soup has no salt', 0, { on: 3, now: ['3@salt'], wait: '@no', off: '4@cooks' }) + t.res(PX + 24, 440, 'Now the soup is good', 1, { on: 4, now: ['4@again'], wait: '@again' }) + t.card(PX, 508, PW, ['He finds the fault', 'before a viewer does'], { on: 3, now: ['3@fault'], wait: '@sees' }, GREEN);
    return { s: s };
  };

  // step 5: the pairs
  S[5] = function () {
    return { s: d.table(96, 104, 1088, [132, 560], ['On television', 'In the project'], [
      [['The studio', 1, '@studio'], ['The computer of Zoe', 1, '@computer']], [['The recipe card', 2, '@card'], ['The manifest: all that it needs', 2, '@list']], [['The empty kitchen', 3, '@kitchen'], ['The clean folder', 3, '@clean']],
      [['The viewer', 3, '@viewer'], ['Kate', 3, '@kate']], [['No salt: still on the table', 4, '@soup'], ['No file: the program stops', 4, '@file']]], { H: 86, HD: 58 }) };
  };

  // step 6: which projects
  S[6] = function () {
    var s = '', M = [['a', 'Bill helper', 'the largest one', 'sky', 2, '@first', 260, 250], ['b', 'Search', 'a 10-minute read', 'mint', 3, '@small', 640, 270], ['c', 'Research', 'when it is finished', 'slate', 4, '@third', 1010, 290]], H = [150, 120, 90], pos = function (i) { return { x: M[i][6], y: M[i][7], z: 60, rx: -12, ry: 8 - i * 8 }; };
    var ten = ''; for (var i = 0; i < 10; i++) ten += '<rect x="' + (190 + i * 92) + '" y="236" width="72" height="50" rx="9" fill="#EEF0F4" stroke="#B9C1D0" stroke-width="1.6"/>' + text(226 + i * 92, 269, '' + (i + 1), { a: 'middle' });
    s += part(ten, KP({ on: 1, off: 2, wait: '@nobody' })) + w.txt(640, 346, 'Nobody looks at ten', { on: 1, off: 2, wait: '@ten' }, { a: 'middle' });
    s += w.tag('Two or three are enough', 640, 130, { on: 1, now: ['1@enough'], wait: '@two' }) + v.scene(M.map(function (m) { return v.shade('p6s' + m[0], 280, 50, .14); }).join('') + M.map(function (m, i) { return v.solid('p6' + m[0], m[1], 310 - i * 16, H[i] + 20, m[3], { d: 70, fs: 47, r: 24, sub: m[2] }); }).join(''), { on: 0 }, 'p6z', [2600, '50% 38%']);
    s += [['1', 'Always first', 260, 2, '@first'], ['2', 'Small and quick', 640, 3, '@small'], ['3', 'It can wait', 1010, 4, '@wait']].map(function (q) { return d.num(q[2] - 90, 424, q[0], { on: q[3], now: [q[3] + q[4]], wait: q[4] }) + w.txt(q[2] - 60, 432, q[1], { on: q[3], wait: q[4] }); }).join('') + w.tag('Each one runs alone', 640, 530, { on: 5, now: ['5@alone'], wait: '@alone' });
    function rest(n) { M.forEach(function (m, i) { v.move('p6s' + m[0], false, [[0, n >= m[4] ? { x: m[6], y: 366, z: -80 } : GONE]]); v.move('p6' + m[0], false, [[0, n >= m[4] ? pos(i) : GONE]]); }); }
    var go = { 0: function () { rest(0); }, 1: function () { rest(1); }, 5: function () { rest(5); } };
    M.forEach(function (m, i) { go[m[4]] = function (mv) { rest(m[4]); if (mv) v.move('p6' + m[0], true, v.drop(pos(i), L(m[4], m[5], 0), 660, 150)); }; });
    return { s: s, go: go };
  };

  // step 7: the manifest
  S[7] = function () {
    var X = 96, W = 700, q = C.s, T = [['{ ' + q('"title"') + ': ' + q('"Search"') + ',', 1, '@manifest'], ['  ' + q('"files"') + ': [' + q('"search.py"') + ', ' + q('"test_search.py"') + '],', 2, '@files', ['2@files']], ['  ' + q('"deps"') + ': [' + q('"pytest&gt;=9.0"') + '],', 2, '@packages', ['2@packages']], ['  ' + q('"results"') + ': [{', 3, '@command', ['3@command']], ['    ' + q('"cmd"') + ': ' + q('"-m search"') + ',', 3, '@command', ['3@command']], ['    ' + q('"expect"') + ': ' + q('"recall@2 8/8"') + ' }],', 3, '@line', ['3@line']], ['  ' + q('"tests"') + ': ' + q('"-m pytest"') + ' }', 4, '@tests', ['4@tests']]];
    return { s: w.ide(X, 110, W, 360, 'projects.json', { on: 1, wait: '@manifest' }, 'JSON') + code(X, 190, W, T, 38) + w.note(X, 506, 'Shortened from the file of the lesson', { on: 1, wait: '@manifest' })
      + k.duoI('package', 824, 110, 360, 'Files, packages', 'With their versions', { on: 2, now: ['2@files', '2@packages'], wait: '@files' }, { c: 'k' }, { on: 2, wait: '@versions' }) + k.duoI('metric', 824, 222, 360, 'A result', 'Command, and its line', { on: 3, now: ['3@result'], wait: '@result' }, { c: 'k' }, { on: 3, wait: '@line' }) + k.duoI('test', 824, 334, 360, 'The tests', 'The same as at home', { on: 4, now: ['4@tests'], wait: '@tests' }, { c: 'k' }, { on: 4, wait: '@tests' })
      + w.tag('Not in the manifest? Not a part of the project', 640, 576, { on: 5, now: ['5@project', '5@other'], wait: '@names' }) };
  };

  // step 8: the clean folder; the files go in, the rest stays outside
  S[8] = function () {
    var s = '', P = { x: 820, y: 262, rx: -12, ry: -8 }, F = [['a', 'helper.py', 'sky', 0], ['b', 'check.py', 'sky', 1], ['c', 'README', 'sky', 2]], from = function (i) { return { x: 236, y: 170 + i * 74, z: 30, rx: -8, ry: 10 }; }, to = function (i) { return v.on(P, { x: -190 + i * 190, y: 6, z: -28 }); }, OUT = { x: 236, y: 400, z: 0, rx: -8, ry: 10 };
    s += w.txt(236, 120, 'The computer of Zoe', { on: 0 }, { a: 'middle', s: 'font-weight:650' }) + w.txt(820, 120, 'The clean folder', { on: 2, wait: '@folder' }, { a: 'middle', s: 'font-weight:650' });
    s += v.scene(v.shade('e8f', 560, 70, .14) + v.glass('e8w', 640, 200, '', { d: 92, r: 34, e: 10 }) + F.map(function (f) { return v.solid('e8g' + f[0], f[1], 190, 56, f[2], { d: 32, fs: 28, r: 14 }); }).join('') + F.map(function (f) { return v.solid('e8' + f[0], f[1], 178, 80, f[2], { d: 40, fs: 28, r: 16 }); }).join('') + v.solid('e8o', 'starter.py', 200, 60, 'clay', { d: 34, fs: 24, r: 14, sub: 'not listed' }), { on: 0 }, 'e8z', [2600, '50% 40%']);
    s += w.tag('python -S: do not look in the big folder', 820, 406, { on: 3, now: ['3@option', '3@look'], wait: '@option' }) + FIVE.map(function (q, i) { var x = 96 + i * 222, z = k.tw2(q[0], 24, 650), a = x + 100 - (z + 40) / 2; return part('<rect class="hl" x="' + (x - 6) + '" y="450" width="212" height="68" rx="14"/><rect x="' + x + '" y="456" width="200" height="56" rx="10" fill="' + d.LOC[0] + '" stroke="' + d.LOC[1] + '" stroke-width="1.6"/>' + k.known(SIGN[i], a + 15, 484, 30) + text(a + 40, 492.2, q[0], B), KP({ on: 4, now: ['4' + ['@packages', '@results', '@tests', '@readme', '@keys'][i]], wait: ['@packages', '@results', '@tests', '@readme', '@keys'][i] })); }).join('') + w.tag('It stops here, and not for Kate', 640, 570, { on: 5, now: ['5@stops', '5@kate'], wait: '@stops' });
    function rest(n) { v.move('e8f', false, [[0, n > 1 ? { x: P.x, y: 372, z: -80 } : GONE]]); v.move('e8w', false, [[0, n > 1 ? P : Object.assign({}, P, { s: .001 })]]); F.forEach(function (f, i) { v.move('e8g' + f[0], false, [[0, from(i)]]); v.move('e8' + f[0], false, [[0, n > 1 ? to(i) : GONE]]); }); v.move('e8o', false, [[0, OUT]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { var e = L(2, '@new', 0), a = Math.max(e + 900, L(2, '@copies', 0)); v.move('e8w', true, [[0, Object.assign({}, P, { s: .001 })], [e, Object.assign({}, P, { s: .001 }), v.OUT], [e + 620, P]]); F.forEach(function (f, i) { v.move('e8' + f[0], true, [[0, Object.assign({}, from(i), { o: 0 })], [a + i * 260, Object.assign({}, from(i), { z: 60 }), v.IO], [a + 1000 + i * 260, to(i)]]); }); } }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 9: the first run
  S[9] = function () {
    k.dir = 'work'; var X = 324, W = 860, s = w.who('Zoe', 190, 262, 1.7, { on: 0, now: ['1@zoe', '3@her'] }), c = function (y, l, o, bad) { return w.cmd(X + 12, y, W - 24, l, o, bad); };
    s += w.term(X, 110, W, 300, 'Terminal', { on: 1, now: [], wait: 0 }) + w.typ('ty9', X + 12, 184, W - 24, '$ uv run python -m portfolio.check helper', { on: 1, now: ['1@runs'], wait: 0 }, L(1, '@runs', 0), 43) + c(226, '  deps     ok', { on: 2, now: ['2@packages'], wait: '@packages' }) + c(262, '  results  ok', { on: 2, now: ['2@results'], wait: '@results' }) + c(298, '<tspan fill="#FFA39A">  tests    FAIL</tspan>', { on: 2, now: ['2@tests', '2@fails'], wait: '@tests' }, 1) + c(334, '<tspan fill="#FFA39A">           1 failed, 13 passed</tspan>', { on: 2, now: ['2@thirteen', '2@fails'], wait: '@thirteen' }, 1) + w.note(1184, 440, 'Real run, shortened', { on: 2, wait: '@packages' }, 'end');
    s += d.duo(X, 460, 418, 'On her computer', '14 of 14 pass', { on: 3, now: ['3@fourteen'], wait: '@computer' }, '#7FA487', { c: 'k' }, { on: 3, wait: '@fourteen' }) + d.duo(X + 442, 460, 418, 'One file is not listed', 'starter.py', { on: 4, now: ['4@file', '5@starter'], wait: '@file' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@starter' });
    return k.typed({ s: s }, 5);
  };
})();
