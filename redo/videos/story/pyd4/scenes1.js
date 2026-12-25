/* Steps 1 to 9: the two Macs, the install by hand, the flat cake, one tool, three places, git, the list and the receipt, the folders, the names. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, VIC = k.CAST.Victor, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';
  t.TEAM = { top: '#7FA3A8', topD: '#5E8589', hair: '#3A2C26', cut: 'bun', wears: 'shirt', pants: '#3F4B66', pantsD: '#323D56' };
  t.SIS = { top: '#C98A5E', topD: '#A86F47', hair: '#3A2C26', cut: 'long', wears: 'hoodie', pants: '#46506A', pantsD: '#384158' };

  // step 1: the same script on two Macs
  S[1] = function () {
    var s = '', X = 96, Y = 660, W = 524, code = function (x, on, now) { return t.mono(x + 26, 206, tok.k('import') + ' httpx', o(0, 0, now)) + t.mono(x + 26, 244, 'httpx.get(' + tok.s('".../payments"') + ')', o(0)); };
    s += t.mac(X, 112, W, 300, 'The Mac of Victor', o(0, 0, ['1@script', '2@mac'])) + code(X, 1, []) + t.mono(X + 26, 320, '200 OK', o(2, '@runs', ['2@runs'])) + t.ok(X + 140, 313, o(2, '@runs')) + t.person(VIC, 150, 580, 1.15, o(0, 0, ['1@victor', '3@he']), {}, 0) + t.ltag('Victor', 196, 540, o(0, 0, ['1@victor']));
    s += t.mac(Y, 112, W, 300, 'The Mac of the teammate', o(0, 0, ['3@teammate', '4@script'])) + t.mono(Y + 26, 206, tok.k('import') + ' httpx', o(3, '@sends', ['4@import', '5@import'])) + t.mono(Y + 26, 244, 'httpx.get(' + tok.s('".../payments"') + ')', o(3, L(3, '@sends') + 200)) + t.mono(Y + 26, 320, 'ModuleNotFoundError:', o(4, '@stops', ['6@exist'])) + t.mono(Y + 26, 354, "No module named 'httpx'", o(6, '@library', ['6@exist'])) + t.no(Y + 440, 313, o(4, '@stops')) + t.person(t.TEAM, 1120, 580, 1.15, o(0, 0, ['3@teammate', '4@teammate']), { flip: 1 }, 0) + t.ltag('The teammate', 904, 540, o(0, 0, ['3@teammate', '4@teammate']));
    s += t.ar('M630,230 h8', [650, 230], o(3, '@sends')) + t.tag('The library: httpx', 640, 500, o(5, '@library', ['5@library'])) + t.tag('The same code', 640, 566, o(7, '@same', ['7@same']));
    return { s: s, dy: 6 };
  };

  // step 2: one command, and no record
  S[2] = function () {
    var s = '', X = 96;
    s += t.win(X, 112, 560, 210, 'What Victor typed', 'code', o(0, 0, ['3@victor', '3@command'])) + t.mono(X + 26, 206, 'pip install httpx', o(0, 0, ['3@installed'])) + t.txt(X + 26, 284, 'by hand, one time', o(3, '@hand'), B);
    s += t.paper(692, 112, 492, 210, 'Files of the project', RED, o(0, 0, ['4@file'])) + t.mono(718, 214, 'pay.py', o(0)) + t.txt(718, 272, 'the library: in no file', o(4, '@recorded'), B) + t.no(1130, 264, o(4, '@recorded')) + t.tag('How can a project carry it along?', 640, 356, o(1, '@how', ['1@project', '2@question']));
    s += t.paper(X, 396, 530, 200, 'On the JVM: Gradle', GREEN, o(0, 0, ['5@jvm', '6@gradle'])) + t.txt(122, 492, 'build file', o(0, 0, ['6@build']), B) + t.ar('M240,484 h30', [282, 484], o(6, '@gets')) + t.chip(296, 460, 130, 'libraries', 'a', o(6, '@libraries'), { h: 48, mid: 1 }) + t.chip(440, 460, 160, 'Java version', 'a', o(6, '@java'), { h: 48, mid: 1 }) + t.txt(122, 566, 'each step is in a file', o(6, '@version'));
    s += t.paper(654, 396, 530, 200, 'Older Python projects', RED, o(0, 0, ['7@older'])) + ['pip', 'venv', 'a list of names'].map(function (q, i) { return t.chip([680, 780, 890][i], 460, [86, 96, 210][i], q, i === 2 ? 'off' : 'sum', o(7, L(7, '@tools') + i * 220, i === 2 ? ['8@step'] : []), { h: 48, mid: 1, dash: i === 2 }); }).join('') + t.txt(680, 566, 'one forgotten step: a different set', o(8, '@different'), B) + t.no(1130, 484, o(8, '@forgotten'));
    return { s: s, dy: 4 };
  };

  // step 3: the flat cake
  var A = { x: 336, y: 356, f: 1.28, U: 104, V: 66 }, H = { x: 940, y: 356, f: 1.28, U: 104, V: 66 };
  S[3] = function () {
    var s = '', kit = function (R, who, op, now) { return t.room('HomeKitchen', R, o(0)) + t.who(R, -2, 6, who, op, {}); };
    s += kit(A, VIC, o(0, 0, ['1@victor', '2@he', '4@victor'])) + kit(H, t.SIS, o(0, 0, ['2@sister', '3@she']));
    s += k.part('<ellipse class="halo" cx="210" cy="556" rx="74" ry="32"/>' + k.draw('NutCake', 210, 560, 2.9, { plain: 1 }), t.KP(o(2, '@cake', ['2@cake']))) + t.tag('The cake of Victor', 210, 618, o(2, '@cake', ['2@cake']));
    s += k.part('<ellipse class="halo" cx="1080" cy="556" rx="74" ry="32"/>' + k.draw('FlatCake', 1080, 560, 2.9), t.KP(o(3, '@cake', ['3@flat']))) + t.tag('It stays flat', 1080, 618, o(3, '@flat', ['3@flat']));
    s += t.msg(500, 112, ['Flour, eggs, sugar ...'], o(2, '@phone', ['2@tells']), { fill: '#DCE5F4' }) + k.part('<ellipse class="halo" cx="470" cy="566" rx="42" ry="18"/>' + k.draw('TeaBag', 470, 566, 2.3) + '', t.KP(o(4, '@powder', ['4@powder', '5@it']))) + t.tag('Baking powder', 470, 618, o(4, '@powder', ['4@powder'])) + t.tag('On no list', 740, 566, o(5, '@list', ['5@list'])) + t.tag('The sister', 890, 566, o(0, 0, ['2@sister']));
    return { s: s };
  };

  // step 4: uv
  S[4] = function () {
    var s = '', X = 96, J = [['creates the project', 'uv init', 2, '@creates'], ['adds libraries', 'uv add', 2, '@adds'], ['runs your code', 'uv run', 2, '@runs'], ['prepares the environment', 'uv sync', 3, '@prepares']];
    s += t.paper(X, 112, 640, 470, 'One tool: uv', NAVY, o(0, 0, ['1@tool', '1@u'])) + J.map(function (j, i) { var y = 196 + i * 92; return t.chip(X + 24, y, 170, '', 'sum', o(i ? 0 : 0, 0, [j[2] + j[3]]), { h: 66 }) + t.mono(X + 46, y + 41, j[1], o(0)) + t.txt(X + 226, y + 42, j[0], o(j[2], j[3]), B) + t.ok(X + 592, y + 33, o(j[2], L(j[2], j[3]) + 300)); }).join('');
    s += t.person(VIC, 860, 300, 1.55, o(0), {}, 'Victor') + t.win(950, 130, 234, 130, 'By hand', 'code', o(4, '@never', ['4@hand'])) + t.mono(968, 218, 'pip install', o(4, '@never')) + t.no(1156, 211, o(4, '@hand'));
    s += t.paper(772, 390, 412, 192, 'The rule', GREEN, o(5, 0, ['5@file'])) + t.txt(798, 488, 'No file names the library?', o(5, '@records')) + t.txt(798, 536, 'Then you do not have it.', o(5, '@not'), B);
    return { s: s, dy: 6 };
  };

  // step 5: three places change
  S[5] = function () {
    var s = '', X = 96, w = 346, x = function (i) { return X + i * 371; };
    s += t.sheet(X, 108, 1088, 80, o(0)) + t.mono(122, 158, 'uv add httpx', o(0, 0, ['2@adds'])) + t.person(VIC, 1130, 180, .7, o(0, 0, ['1@victor', '2@he']), {}, 0) + t.txt(420, 158, 'one command, three places change', o(2, '@three'), B);
    s += t.paper(x(0), 220, w, 300, '1. The project file', TEAL, o(0, 0, ['3@project'])) + t.mono(x(0) + 26, 316, 'pyproject.toml', o(0)) + t.chip(x(0) + 22, 346, w - 44, 'httpx >= 0.28.1', 'a', o(3, '@line', ['3@line']), { h: 54 }) + t.txt(x(0) + 26, 446, 'which library', o(4, '@which')) + t.txt(x(0) + 26, 482, 'the lowest good version', o(4, '@lowest'));
    s += t.paper(x(1), 220, w, 300, '2. The lock file', PLUM, o(0, 0, ['5@lock'])) + t.mono(x(1) + 26, 316, 'uv.lock', o(0)) + t.chip(x(1) + 22, 346, w - 44, 'httpx 0.28.1', 'sum', o(5, '@exact', ['5@exact']), { h: 54 }) + ['httpcore', 'certifi', 'idna'].map(function (q, i) { return t.chip(x(1) + 22 + i * 102, 418, 98, q, 'w', o(6, L(6, '@versions') + i * 200), { h: 44, mid: 1 }); }).join('') + t.txt(x(1) + 26, 496, 'the libraries behind it', o(6, '@behind'));
    s += t.paper(x(2), 220, w, 300, '3. The folder', NAVY, o(0, 0, ['7@third', '7@folder'])) + t.mono(x(2) + 26, 316, '.venv', o(0)) + t.chip(x(2) + 22, 346, w - 44, 'the library itself', 'q', o(7, '@library', ['7@library']), { h: 54 }) + t.txt(x(2) + 26, 446, 'only for this project', o(8, '@alone'));
    s += t.tag('The virtual environment', x(2) + w / 2, 566, o(8, '@virtual', ['8@virtual', '8@environment']));
    return { s: s, dy: 4 };
  };

  // step 6: what goes into git
  S[6] = function () {
    var s = '', X = 96, P = [['pyproject.toml', 'a', 3], ['uv.lock', 'sum', 3], ['.venv', 'q', 0]];
    s += t.win(X, 130, 300, 340, 'The Mac of Victor', 'code', o(0)) + P.map(function (p, i) { return t.chip(X + 24, 206 + i * 82, 252, p[0], p[1], o(0, 0, p[2] ? ['2@three', '3@files'] : ['2@three', '3@folder']), { h: 60, mid: 1 }); }).join('');
    s += t.ar('M408,278 H474', [486, 278], o(3, '@go')) + t.win(500, 130, 280, 340, 'git', 'data', o(0, 0, ['2@git']), '#F6EBE7') + t.txt(640, 330, '?', o(0, 0, [], 3), { a: 'middle', s: 'font-size:56px;font-weight:650' }) + t.chip(524, 206, 232, 'pyproject.toml', 'a', o(3, '@files', ['7@project']), { h: 60, mid: 1 }) + t.chip(524, 288, 232, 'uv.lock', 'sum', o(3, L(3, '@files') + 200, ['7@lock']), { h: 60, mid: 1 }) + t.chip(524, 370, 232, 'no .venv', 'off', o(3, '@never', ['3@never']), { h: 60, mid: 1, dash: 1 });
    s += t.ar('M792,278 H858', [870, 278], o(4, '@gets')) + t.win(884, 130, 300, 340, 'The other Mac', 'code', o(0, 0, ['4@teammate', '6@machines'])) + t.mono(908, 230, 'uv sync', o(4, '@sync', ['4@sync'])) + t.chip(908, 256, 252, '.venv, built again', 'q', o(5, '@builds', ['5@builds']), { h: 60, mid: 1 }) + t.txt(910, 362, 'the same versions', o(5, '@same')) + t.ok(1140, 354, o(5, '@same')) + t.txt(910, 420, 'the script runs', o(6, '@starts'), B) + t.ok(1140, 412, o(6, '@starts')) + t.ok(366, 158, o(6, '@both'));
    s += t.tag('Share the two files, and let the tool build the rest', 640, 548, o(7, '@share', ['7@share', '7@build']));
    return { s: s, dy: 6 };
  };

  // step 7: the list, the receipt and the cupboard
  S[7] = function () {
    var s = '', cup = function (x, op) { return k.part('<ellipse class="halo" cx="' + x + '" cy="312" rx="80" ry="34"/>' + k.draw('Cupboard', x, 306, 2.5), t.KP(op)); };
    s += t.person(VIC, 150, 300, 1.5, o(0, 0, ['1@victor']), {}, 'Victor') + cup(300, o(0, 0, ['4@cupboard'])) + t.tag('His cupboard', 300, 384, o(0, 0, ['4@cupboard'])) + t.cut(392, 150, o(4, '@not'));
    s += t.paper(446, 112, 202, 226, 'The list', TEAL, o(2, '@first', ['2@list', '6@list'])) + ['flour', 'eggs', 'baking powder'].map(function (q, i) { return t.txt(466, 206 + i * 44, q, o(2, L(2, '@thing') + i * 200)); }).join('');
    s += t.paper(662, 112, 200, 226, 'The receipt', PLUM, o(3, '@second', ['3@receipt', '6@receipt'])) + ['flour, 1 kg', 'eggs, size M', 'powder, 15 g'].map(function (q, i) { return t.txt(682, 206 + i * 44, q, o(3, L(3, '@exact') + i * 200)); }).join('');
    s += t.person(t.SIS, 1120, 300, 1.5, o(0, 0, ['1@sister', '5@she']), { flip: 1 }, 'The sister') + k.part('<ellipse class="halo" cx="968" cy="312" rx="80" ry="34"/>' + k.draw('Cupboard', 968, 306, 2.5), t.KP(o(5, '@fills', ['5@cupboard', '7@cupboard']))) + t.tag('Her cupboard', 960, 384, o(5, '@fills', ['5@cupboard'])) + t.ar('M560,368 C640,404 780,404 852,372', [862, 367], o(1, '@sends'), NAVY, { a: -26 });
    s += [['The project file', 'pyproject.toml', TEAL, 6, '@project', 210], ['The lock file', 'uv.lock', PLUM, 6, '@lock', 575], ['The virtual environment', '.venv', NAVY, 7, '@virtual', 965]].map(function (q, i) { var x = [96, 466, 836][i]; return t.paper(x, 446, 348, 120, q[0], q[2], o(q[3], q[4], [q[3] + q[4]])) + t.mono(x + 26, 542, q[1], o(q[3], q[4])) + t.txt(x + 322, 542, ['= the list', '= the receipt', '= the cupboard'][i], o(q[3], q[4]), { a: 'end', s: t.bold }); }).join('');
    s += t.note(96, 612, 'Example list and receipt', o(2, '@first'));
    return { s: s };
  };

  // step 8: the folders in order
  S[8] = function () {
    var s = '', X = 96, W = 560;
    s += t.mono(X, 140, tok.k('import') + ' httpx', o(0, 0, ['1@import'])) + t.ar('M280,132 H334', [346, 132], o(1, '@find')) + t.txt(360, 140, 'where is it?', o(1, '@find'), B);
    s += t.paper(X, 180, W, 390, 'The folders, in order', NAVY, o(0, 0, ['2@list', '2@order'])) + [['1. The folder of the script', 4, '@script'], ['2. The standard library', 2, '@folders'], ['3. The libraries of the project', 5, '@libraries']].map(function (q, i) { return t.chip(X + 24, 262 + i * 96, W - 90, q[0], ['a', 'w', 'sum'][i], o(q[1], q[2], [q[1] + q[2]]), { h: 70 }) + (i < 2 ? t.ar('M' + (X + W - 40) + ',' + (300 + i * 96) + ' v64', [X + W - 40, 376 + i * 96], o(2, '@looks'), NAVY, { a: 90 }) : ''); }).join('');
    s += t.card(700, 112, 484, ['Like the class path of Java', 'a list, from the first to the last'], o(3, '@java', ['3@java']), TEAL);
    s += t.paper(700, 246, 484, 324, 'The trap', RED, o(6, '@trap', ['6@trap'])) + t.txt(726, 344, 'your own file', o(7, '@own'), B) + t.mono(960, 344, 'httpx.py', o(7, '@file', ['7@name'])) + t.txt(726, 400, 'the real library', o(7, '@library'), B) + t.mono(960, 400, 'httpx', o(7, '@library')) + t.chip(724, 446, 436, 'Python takes your file', 'bad', o(8, '@first', ['8@first']), { h: 54 }) + t.txt(726, 544, 'The real one is hidden.', o(8, '@hides'), B);
    return { s: s, dy: 6 };
  };

  // step 9: the path is the name
  S[9] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 480, 330, 'The folders of the project', NAVY, o(0, 0, ['1@folder'])) + t.mono(122, 214, 'pya/', o(0, 0, ['1@package'])) + t.mono(160, 262, 'billing/', o(0)) + t.mono(200, 310, 'fees.py', o(0)) + t.tag('package', 440, 206, o(1, '@package', ['1@package'])) + t.tag('package', 440, 254, o(1, L(1, '@package') + 200, ['1@package'])) + t.tag('module', 440, 302, o(1, '@module', ['1@module'])) + t.txt(122, 396, 'file = module, folder = package', o(1, '@modules'));
    s += t.win(612, 112, 572, 150, 'Kotlin', 'code', o(0, 0, ['2@kotlin'])) + t.mono(638, 206, tok.k('package') + ' billing', o(2, '@package', ['2@line'])) + t.txt(930, 206, 'a line in the file', o(2, '@line'));
    s += t.win(612, 292, 572, 150, 'Python', 'code', o(0, 0, ['3@python'])) + t.mono(638, 386, tok.k('from') + ' pya.billing.fees ' + tok.k('import') + ' late_fee', o(3, '@path', ['3@path', '3@name'])) + t.txt(638, 424, 'the path of the folder is the name', o(3, '@name'));
    s += t.sheet(X, 474, 1088, 110, o(0)) + t.txt(122, 538, 'Never:', o(4, 0), B) + ['json.py', 'httpx.py'].map(function (q, i) { return t.chip(230 + i * 210, 502, 190, q, 'bad', o(4, L(4, '@file') + i * 260, ['4@name']), { h: 54, mid: 1 }); }).join('') + t.txt(680, 538, 'the names of libraries that you use', o(4, '@library'));
    return { s: s, dy: 6 };
  };
})();
