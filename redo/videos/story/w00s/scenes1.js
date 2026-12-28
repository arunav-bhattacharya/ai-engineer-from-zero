/* Steps 1 to 8: two errors, the cook and his list (one time), the four parts, Homebrew, uv, the folder, Ollama.
   The errors come from real runs of hello_model.py; the lines of the report come from the real doctor.py of the course. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, C = k.tokd, H = k.kitchen, BLUE = k.COL.BLUE, OK = k.COL.OK, RED = k.COL.RED, GREY = k.COL.GREY;

  // step 2: a small program, two errors
  S[2] = function () {
    k.dir = 'ai';
    var s = '', X = 396, W = 788, Y = 236, ln = function (i) { return Y + 70 + i * 38; }, c = function (i, q, o, bad) { return t.cmd(X + 14, ln(i), W - 28, q, o, bad); };
    s += t.who('Zoe', 210, 430, 1.75, { on: 0, now: [1, '5@zoe'] });
    s += k.duo(X, 108, W, 'hello_model.py', 'A small Python file that asks an AI model one question', { on: 0, now: ['1@file'] }, 0, 0, { on: 1, wait: '@asks' });
    s += t.term(X, Y, W, 274, 'Terminal', { on: 2, now: ['2@terminal'], wait: 0 });
    s += t.typ('ty2', X + 14, ln(0), W - 28, '$ uv run python hello_model.py', { on: 2, now: ['2@types'], wait: 0 }, L(2, '@types', 0) - 100, 42) + c(1, k.red('zsh: command not found: uv'), { on: 2, now: ['2@not'], wait: '@not' }, 1);
    s += c(2, '$ brew install uv', { on: 3, now: ['3@installs'], wait: '@installs' }) + c(3, '$ uv run python hello_model.py', { on: 3, now: ['3@tries'], wait: '@tries' }) + c(4, k.red('openai.APIConnectionError: Connection error.'), { on: 4, now: ['4@connection'], wait: '@connection' }, 1);
    s += t.tag('Which part is missing?', X + W / 2, 572, { on: 4, off: 5, now: ['4@which'], wait: '@which' }) + t.tag('One check for the whole computer', X + W / 2, 572, { on: 5, now: [5], wait: '@check' });
    return k.typed({ s: s, dy: 6 }, 5);
  };

  var ROWS = [['Knives', 'On the wall?'], ['Cold room', 'Is it cold?'], ['Stove', 'Is it on?'], ['Soup', 'Is it warm, does it taste right?']];
  function list(o) { return t.paper(H.X, 108, H.W, 512, 'The list of the cook', '#8E9F66', o); }
  function sign(i, good, o) { return (good ? t.ok : t.no)(1146, H.y(i) - 12, o); }

  // step 3: the cook goes through the kitchen with a list
  S[3] = function () {
    var s = '', G = t.at(H.R, -27, 76, 60);
    s += H.room(0, { on: 0, now: ['2@kitchen'] }) + H.cook({ on: 0, now: ['1@cook', '3@cook'] }, 'ck') + t.tag('The cook', 372, 602, { on: 0, off: 2, now: ['1@cook'] }) + t.tag('The guests come at six', 372, 602, { on: 2, off: 3, now: ['2@guests'], wait: '@guests' });
    s += t.tag('Five o’clock: the check', 372, 602, { on: 3, now: ['3@five'], wait: '@five' });
    s += list({ on: 1, now: ['3@list'], wait: 200 });
    s += ROWS.slice(0, 3).map(function (r, i) { return H.row(i, r[0], r[1], { on: 1, now: [['4@knives', '5@cold', '6@stove'][i]], wait: 500 + i * 200 }); }).join('');
    s += sign(0, 1, { on: 4, wait: '@yes' }) + sign(1, 1, { on: 5, wait: '@yes' }) + sign(2, 0, { on: 6, wait: '@no' }) + t.txt(H.X + 32, 602, 'Fault: the stove is cold', { on: 6, wait: '@stays' }, t.BAD);
    s += H.lead('Knives', 520, 130, G, { on: 4, off: 5, now: ['4@knives'], wait: '@knives' });
    s += H.lead('Cold room', 560, 130, t.at(H.R, 70, 48, 66), { on: 5, off: 6, now: ['5@cold'], wait: '@cold' }) + H.lead('The stove is cold', 560, 130, [506, 338], { on: 6, now: [], wait: '@stays' });
    // he walks with his list: to the knives, to the fridge, to the stove
    var go = function (a, b, w, d) { return function (mv) { var g = w ? L(+w[0], w.slice(1), 0) : 0; k.fly('ck', mv, [[0, H.way('door', a), 1], [g, H.way('door', a), 1, 'ease-in-out'], [g + d, H.way('door', b), 1]]); }; };
    return { s: s, dy: 4, go: { 3: go('door', 'knives', '3@goes', 1100), 5: go('knives', 'fridge', '', 900), 6: go('fridge', 'stove', '', 800) } };
  };

  // step 4: the first fault hides the second one
  S[4] = function () {
    var s = '', G = t.at(H.R, 4, 76, 56), tag = function (q, a, b, w, now) { return t.tag(q, 372, 602, { on: a, off: b, now: now, wait: w }); };
    s += H.room(0, { on: 0 }) + part(draw('GasTap', H.R.x, H.R.y, H.R.f, { on: 1 }), KP({ on: 3, wait: '@opens' })) + H.cook({ on: 0, off: '5@taste', now: ['3@cook', '4@he'] }, 0, 'stove') + H.fire({ on: 5, wait: '@on' }) + H.cook({ on: 5, now: ['5@taste'], wait: '@taste' }, 0, 'stove', { hand: 'spoon' });
    s += list({ on: 0, now: ['4@list'] }) + ROWS.map(function (r, i) { return H.row(i, r[0], r[1], { on: i === 3 ? 1 : 0, now: i === 3 ? ['1@soup', '2@soup', '5@soup'] : i === 2 ? ['2@stove', '5@stove'] : [], wait: i === 3 ? '@soup' : 0 }); }).join('');
    s += sign(0, 1, { on: 0 }) + sign(1, 1, { on: 0 }) + sign(2, 0, { on: 0, off: '5@on' }) + sign(2, 1, { on: 5, wait: '@on' }) + part(text(1146, H.y(3) - 4, '?', { a: 'middle', s: t.bold }), KP({ on: 1, off: '5@taste', wait: '@soup' })) + sign(3, 0, { on: 5, wait: '@second' });
    s += part(text(H.X + 32, 540, 'Nobody can test it: no heat', t.BAD), KP({ on: 2, off: 5, wait: '@nobody' })) + part(text(H.X + 32, 540, 'Second fault: no salt', t.BAD), KP({ on: 5, wait: '@second' })) + t.txt(H.X + 32, 590, 'The first fault can hide the next', { on: 6, wait: 0 }, B);
    s += H.lead('The gas was closed', 560, 130, G, { on: 3, off: '3@opens', now: ['3@gas'], wait: '@gas' }) + H.lead('The gas is open', 560, 130, G, { on: 3, now: ['3@opens'], wait: '@opens' });
    s += tag('Test the soup?', 1, 3, '@soup', ['1@soup']) + tag('Repair the first fault', 3, 4, '@repairs', ['3@repairs']) + tag('Check the list again', 4, 99, '@list', ['4@again']);
    return { s: s, dy: 4 };
  };

  // step 5: the four parts on the Mac, and the one command

  // step 6: Homebrew gets the other tools, and one check
  S[6] = function () {
    k.dir = '~';
    var s = '', X = 96, W = 610, TX = 990, T = [['Git', 'git', 4, '@git', 132], ['VS Code', 'vscode', 4, '@editor', 222], ['uv', 'uv', 5, '@uv', 312]];
    s += t.term(X, 112, W, 200, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 14, 180, W - 28, '<tspan fill="#9AA3B2"># Homebrew: the first tool</tspan>', { on: 0, now: [] }) + t.typ('ty6', X + 14, 222, W - 28, '$ brew install git uv visual-studio-code', { on: 3, now: ['3@types'], wait: 0 }, L(3, '@types', 0), 44);
    s += t.block(746, 176, 176, 84, 'Homebrew', OK[0], OK[1], { on: 1, now: ['1@homebrew', 2], wait: 200 }, 'homebrew') + t.txt(834, 296, 'installs the rest', { on: 1, wait: '@other' }, { a: 'middle' });
    T.forEach(function (q, i) { var y = q[4] + 30 - i * 14, e = 218; s += t.ar('M930,' + e + ' C956,' + e + ' 950,' + y + ' ' + (TX - 24) + ',' + y, [TX - 12, y], { on: q[2], wait: q[3] }) + t.block(TX, y - 32, 194, 64, q[0], BLUE[0], BLUE[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[1]); });
    s += t.term(X, 352, W, 118, 'One check', { on: 6, now: [], wait: '@checks' }) + t.cmd(X + 14, 428, W - 28, '$ brew --prefix', { on: 6, now: ['6@folder'], wait: '@folder' });
    s += t.chip(X, 520, 300, '/opt/homebrew', { on: 7, now: ['7@answer'], wait: '@answer' }) + part(k.tick(424, 519) + text(450, 528, 'Right for an Apple chip', B), KP({ on: 7, wait: '@answer' }));
    s += t.chip(X, 588, 300, '/usr/local', { on: 8, now: ['8@different'], wait: '@different' }) + part(k.xmark(424, 588) + text(450, 596, 'Slow mode for old Intel computers: install Homebrew again', t.BAD), KP({ on: 8, wait: '@slow' }));
    s += k.duo(746, 384, 438, 'The install command', 'Copy it from the page of the lesson', { on: 2, now: [2], wait: 0 }, '#8DA3C4');
    return k.typed({ s: s, dy: 6 }, 8);
  };

  // step 7: with pip the library goes into the wrong Python, uv prevents it
  S[7] = function () {
    k.dir = 'ai';
    var s = '', X = 96, W = 532, X2 = 652, Y = 112;
    s += t.win(X, Y, W, 508, 'With pip', 'python', { on: 0, now: [] }) + t.win(X2, Y, W, 508, 'With uv', 'uv', { on: 5, now: ['5@uv'], wait: 0 });
    s += t.block(X + 28, 196, 222, 66, 'One Python', BLUE[0], BLUE[1], { on: 1, now: ['1@python', '2@python'], wait: 300 }, 'python') + t.block(X + 282, 196, 222, 66, 'Another one', BLUE[0], BLUE[1], { on: 1, now: ['1@python', '3@another'], wait: 600 }, 'python');
    s += t.ar('M' + (X + 139) + ',338 V286', [X + 139, 274], { on: 2, now: ['2@puts'], wait: '@puts' }, NAVY, { a: -90 }) + t.chip(X + 28, 358, 222, 'pip install', { on: 2, now: ['2@pip'], wait: '@pip' }) + t.txt(X + 139, 408, 'The library is here', { on: 2, wait: '@library' }, { a: 'middle' });
    s += t.ar('M' + (X + 393) + ',338 V286', [X + 393, 274], { on: 3, now: ['3@runs'], wait: '@runs' }, NAVY, { a: -90 }) + t.block(X + 282, 344, 222, 44, 'Your code', '#fff', '#8DA3C4', { on: 3, now: ['3@code'], wait: '@code' }, 'source') + t.txt(X + 393, 420, 'It runs here', { on: 3, wait: '@another' }, { a: 'middle' });
    s += t.term(X + 28, 452, W - 56, 140, 'Terminal', { on: 4, now: [], wait: 0 }) + t.cmd(X + 40, 524, W - 80, k.red('ModuleNotFoundError:'), { on: 4, now: ['4@no'], wait: 300 }, 1) + t.cmd(X + 40, 560, W - 80, k.red('No module named \'openai\''), { on: 4, now: ['4@no'], wait: 500 }, 1);
    [['The right Python', 'Version 3.13, as the project asks', 6, '@version', '@project'], ['A private folder', 'The libraries of this project', 7, '@private', '@libraries']].forEach(function (q, i) { s += k.duo(X2 + 28, 192 + i * 122, W - 56, q[0], q[1], { on: q[2], now: [q[2]], wait: q[2] === 6 ? '@gets' : 0 }, '#7FA487', 0, { on: q[2], wait: q[4] }) + t.ok(X2 + W - 62, 226 + i * 122, { on: q[2], wait: q[3] }); });
    s += t.txt(X2 + 28, 226, 'It prevents this error', { on: 5, off: 6, wait: '@prevents' }, B) + t.term(X2 + 28, 452, W - 56, 140, 'Terminal', { on: 8, now: [], wait: 0 }) + t.cmd(X2 + 40, 524, W - 80, '$ uv run python hello_model.py', { on: 8, now: ['8@run'], wait: '@run' }) + t.cmd(X2 + 40, 560, W - 80, k.green('Python 3.13 runs the file'), { on: 8, now: ['8@right'], wait: '@right' });
    return { s: s, dy: 6 };
  };

  // step 8: the folder in the editor, and three things in it
  S[8] = function () {
    var s = '', X = 96, W = 430, RX = 580, RW = 604, F = [['cases/  memory/  rag/', 0], ['hello_model.py', 0], ['doctor.py', 0], ['pyproject.toml', 0], ['uv.lock', ['3@lock', '4@reads']], ['.env', ['5@env', '6@file']]];
    s += t.ide(X, 112, W, 368, 'ai-from-zero-labs', { on: 0, now: ['1@folder', '1@code'] }) + F.map(function (f, i) { return t.src(X + 12, 194 + i * 46, W - 24, i + 1, f[0], { on: 0, now: f[1] || [], wait: i * 120 }); }).join('');
    s += t.block(X, 516, 200, 62, 'GitHub', GREY[0], GREY[1], { on: 1, now: ['1@github'], wait: '@github' }, 'github') + t.ar('M' + (X + 208) + ',547 C' + (X + 270) + ',547 ' + (X + 290) + ',547 ' + (X + 290) + ',506', [X + 290, 492], { on: 1, wait: '@github' }, NAVY, { a: -90 }) + t.txt(X + 316, 556, 'The starter', { on: 1, wait: '@starter' });
    // git: the versions
    s += t.txt(RX, 138, 'Git keeps the history', { on: 2, wait: 0 }, B) + [0, 1, 2].map(function (i) { var x = RX + 40 + i * 190; return (i ? t.ar('M' + (x - 164) + ',186 H' + (x - 38), [x - 26, 186], { on: 2, wait: 400 + i * 250 }) : '') + part('<circle class="hl" cx="' + x + '" cy="186" r="24"/><circle cx="' + x + '" cy="186" r="15" fill="' + (i === 1 ? '#7FA487' : '#8DA3C4') + '"/>', KP({ on: 2, now: i === 1 ? ['2@back'] : [], wait: 300 + i * 250 })) + t.txt(x, 236, ['Start', 'It worked', 'Today'][i], { on: 2, wait: 300 + i * 250 }, { a: 'middle' }); }).join('');
    s += k.duo(RX, 276, RW, 'uv.lock', 'The exact version of each library', { on: 3, now: ['3@lock'], wait: 0 }, '#8DA3C4', 0, { on: 3, wait: '@exact' }) + t.ok(RX + 32, 404, { on: 4, wait: '@same' }) + t.txt(RX + 56, 412, 'The code runs the same way next month', { on: 4, now: [], wait: '@same' });
    s += k.duo(RX, 446, RW, '.env', 'Settings, such as the database address', { on: 5, now: [5], wait: 0 }, '#8E9F66', 0, { on: 5, wait: '@values' }) + part(k.icon('git', RX + 32, 580) + text(RX + 56, 588, 'Git ignores it: it stays on her Mac'), KP({ on: 6, wait: '@ignores' }));
    return { s: s, dy: 6 };
  };

  // step 9: the program of Zoe, and the Ollama app with the model
  S[9] = function () {
    k.dir = '~';
    var s = '', X = 104, W = 1072, CX = 132, CW = 430, OX = 748, OW = 400, MX = 848, Y = 340;
    s += part('<rect class="hl" x="' + (X - 8) + '" y="104" width="' + (W + 16) + '" height="392" rx="20"/><rect x="' + X + '" y="112" width="' + W + '" height="376" rx="14" fill="#F6F8FB" stroke="#46536E" stroke-width="5"/>', KP({ on: 0, now: ['5@mac', '6@computer'] })) + t.txt(X + 28, 154, 'The Mac of Zoe', { on: 0 }, B);
    s += t.win(OX, 184, OW, 280, 'Ollama app', 'ollama', { on: 0, now: ['1@ollama', '2@app'] }) + k.model(MX, 316, .8, 'm8', { on: 1, off: '7@closed', now: ['1@model', '5@ollama'], wait: '@model' });
    s += t.txt(948, 292, 'qwen3.5:4b', { on: 3, off: '7@closed', wait: '@model' }, B) + t.txt(948, 326, 'File: 4 GB', { on: 3, off: '7@closed', now: [], wait: '@four' }) + t.txt(948, 360, 'It writes text', { on: 1, off: '7@closed', wait: '@runs' });
    s += part(k.icon('ollama', 1034, 146) + text(1058, 154, 'menu bar'), KP({ on: 2, wait: '@icon' }));
    s += t.ide(CX, 184, CW, 210, 'hello_model.py', { on: 0, now: ['5@program'] }) + [C.k('from') + ' openai ' + C.k('import') + ' OpenAI', 'MODEL = ' + C.s('"qwen3.5:4b"'), 'URL = ' + C.s('"localhost:11434/v1"')].map(function (q, i) { return t.src(CX + 12, 262 + i * 42, CW - 24, i + 1, q, { on: 0, now: i === 2 ? ['5@address'] : [] }); }).join('');
    s += t.ar('M572,262 H724', [736, 262], { on: 5, off: 7, now: ['5@sends'], wait: '@sends' }) + part(text(654, 246, 'Question', { a: 'middle' }), KP({ on: 5, off: 7, wait: '@question' })) + t.ar('M738,340 H586', [574, 340], { on: 5, off: 7, now: ['5@answers'], wait: '@answers' }, GREEN, { a: 180 }) + part(text(654, 374, 'Answer', { a: 'middle' }), KP({ on: 5, off: 7, wait: '@answers' }));
    s += t.txt(CX, 440, 'No text leaves this computer', { on: 6, off: 7, now: [], wait: 0 }, B);
    s += part('<path class="wire dash" d="M572,300 H630" stroke="' + BAD + '" stroke-width="2.4"/>' + k.cross(654, 300) + '<path class="wire dash" d="M678,300 H738" stroke="' + BAD + '" stroke-width="2.4"/>', KP({ on: 7, wait: '@nobody' })) + part(text(OX + OW / 2, 350, 'The app is closed', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 7, wait: '@closed' })) + part('<rect x="' + CX + '" y="423" width="430" height="34" rx="8" fill="#15171A"/>', KP({ on: 7, wait: '@connection' })) + t.cmd(CX + 2, 440, 426, k.red('APIConnectionError'), { on: 7, now: [], wait: '@connection' }, 1);
    s += t.term(X, 512, 520, 114, 'Terminal', { on: 2, now: [], wait: '@installs' }) + t.cmd(X + 14, 586, 492, '$ brew install --cask ollama-app', { on: 2, off: 3, now: ['2@homebrew'], wait: '@homebrew' }) + t.cmd(X + 14, 586, 492, '$ ollama pull qwen3.5:4b', { on: 3, now: ['3@command'], wait: '@command' });
    s += part(k.xmark(662, 584) + text(688, 592, 'Zoe forgets this command', t.BAD), KP({ on: 4, now: [], wait: '@forgets' }));
    return { s: s, dy: 4 };
  };
})();
