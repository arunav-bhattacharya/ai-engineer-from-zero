/* Steps 1 to 11: the question, the four parts, what it needs, Homebrew, uv, two Pythons, the folder, the settings, Ollama, the graphics processor, the long text. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, tok = k.tok, RED = z.RED, OK = z.OK, NO = z.NO;

  S[1] = function () {
    var s = '', R = { x: 350, y: 372, f: 1.5 }, q = z.at(R, 0, 6), X = 724, W = 460;
    s += part(k.under(R.x, R.y, 98, 62, R.f) + k.draw('PlanRoom', R.x, R.y, R.f), KP({ on: 0 })) + z.atDesk('Zoe', q[0], q[1], R.f, { on: 0, now: ['1@zoe', '2@she'] }) + z.tag('Zoe', 296, 420, { on: 0, now: ['1@zoe', '2@she'] });
    s += z.paper(X, 110, W, 262, 'Before the first lab', '#5E9698', { on: 0, now: ['2@prepares'] }) + ['Tools', 'Local model', 'Databases', 'Folder for the code'].map(function (t, i) { return z.row(X, 206 + i * 46, W, t, '', { on: 1, wait: L(1, '@missing') + i * 200, now: i ? [] : ['1@tool'] }) + z.val(X, 206 + i * 46, W, '?', { on: 1, wait: L(1, '@missing') + i * 200 }); }).join('');
    s += z.ltag('About two hours', X, 418, { on: 3, now: ['3@hours'], wait: '@two' }) + z.ltag('The page: each command', X, 472, { on: 4, now: ['4@command'], wait: '@page' });
    s += z.tags(X, 526, [['What each tool does', { on: 5, now: ['5@tool'], wait: '@what' }], ['Its sign', { on: 5, now: ['5@sign'], wait: '@sign' }]]) + z.ltag('Does all of it work?', X, 592, { on: 6, now: ['6@works', 7], wait: '@know' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 96, Y = 112, W = 1088, a = 124, b = 652, w = 504, h = 206, y1 = 186, y2 = 416, G = '#5C6B8A';
    s += z.win(X, Y, W, 532, 'The Mac of Zoe', 'serve', { on: 0 });
    s += z.tile(a, y1, w, h, 'code', '1  Tools', [], { on: 2, now: ['2@tools'], wait: '@first' }) + [['Homebrew', 'git'], ['uv with Python', 'editor']].map(function (r, j) { return z.tags(a + 22, y1 + 98 + j * 60, r.map(function (t, i) { return [t, { on: 2, wait: L(2, '@tools') + (j * 2 + i) * 180 }]; }), 16); }).join('');
    s += z.tile(b, y1, w, h, 'model', '2  Local model', [], { on: 3, now: ['3@model'], wait: '@second' }) + z.net(b + 100, y1 + 124, .7, 'n2', { on: 3, now: ['3@program'], wait: '@model' }, 0) + z.txt(b + 196, y1 + 104, 'Reads and writes text', { on: 3, wait: '@reads' }) + z.txt(b + 196, y1 + 144, 'On her own computer', { on: 3, wait: '@own' }, B);
    s += z.tile(a, y2, w, h, 'data', '3  Two services', [], { on: 4, now: ['4@services'], wait: '@third' }) + [['Postgres', a + 22], ['Phoenix', a + 260]].map(function (q, i) { return z.cont(q[1], y2 + 70, 222, 112, q[0], { on: 4, now: ['5@container'], wait: L(4, '@containers') + i * 220 }) + z.txt(q[1] + 20, y2 + 154, 'all that it needs', { on: 5, wait: '@needs' }); }).join('');
    s += z.tile(b, y2, w, h, 'code', '4  One folder', [], { on: 6, now: ['6@folder'], wait: '@fourth' }) + z.mono(b + 22, y2 + 104, 'ai-from-zero-labs/', { on: 6, wait: '@folder' }) + z.txt(b + 22, y2 + 148, 'All her code', { on: 6, wait: '@code' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('n2', mv, [L(3, '@reads')]); } } };
  };

  S[3] = function () {
    var s = '', X = 96, W = 440, Z = 600, u = 90;
    s += z.paper(X, 112, W, 224, 'What Zoe needs', '#5E9698', { on: 0 }) + z.row(X, 210, W, 'Account', 'none', { on: 0, now: ['1@account'] }) + z.row(X, 258, W, 'Key for a paid service', 'none', { on: 0, now: ['1@key'] }) + z.row(X, 306, W, 'Cost of each lab', '0', { on: 2, now: ['2@cost'], wait: '@lab' });
    s += z.txt(Z, 146, 'Downloads: about 6 GB', { on: 3, wait: '@downloads' }, B) + part('<rect x="' + Z + '" y="168" width="' + 6 * u + '" height="58" rx="8" fill="#E4E9F2"/>' + text(Z + 4 * u + 16, 205, 'the rest'), KP({ on: 3, wait: '@downloads' })) + part('<rect x="' + Z + '" y="168" width="' + 4 * u + '" height="58" rx="8" fill="' + NAVY + '"/>' + text(Z + 20, 205, 'Chat model: 4.0 GB', { s: 'font-weight:650;fill:#fff' }), KP({ on: 3, wait: '@model' }));
    s += z.ltag('Steps for a Mac', Z, 290, { on: 4, now: ['4@mac'], wait: '@mac' }) + z.ltag('Linux, Windows: at the end', Z + 218, 290, { on: 5, now: ['5@linux', '5@windows'], wait: '@linux' });
    s += z.code(X, 392, 640, 'Terminal: check your computer', [['uname -m', 6, ['6@check'], '@check'], ['sw_vers -productVersion', 6, [], '@macos']], { on: 0 }, 46);
    s += z.ar('M748,480 H796', [808, 480], { on: 6, wait: '@need' }) + z.ltag('arm64: an Apple chip', 822, 480, { on: 6, now: ['6@apple'], wait: '@apple' }) + z.ar('M748,526 H796', [808, 526], { on: 6, wait: '@macos' }) + z.ltag('macOS 14 or newer', 822, 530, { on: 6, now: ['6@macos'], wait: '@macos' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 96, W = 520, Z = 690;
    s += z.tile(Z, 172, 200, 68, 'serve', 'Homebrew', [], { on: 0, now: ['1@homebrew', '3@homebrew'] }) + [['git', 118], ['uv', 186], ['VS Code', 254]].map(function (q, i) { return z.ar('M898,206 C940,206 940,' + (q[1]) + ' 976,' + q[1], [988, q[1]], { on: 1, wait: L(1, '@installs') + i * 180 }, NAVY, { a: 0 }) + z.ltag(q[0], 1002, q[1], { on: 1, now: ['1@tools'], wait: L(1, '@installs') + i * 180 }); }).join('');
    s += z.code(X, 112, W, 'Terminal', [['brew install git uv', 2, ['2@installs'], '@command'], ['brew --prefix', 3, ['3@folder'], '@tell']], { on: 0 }, 50);
    s += z.paper(X, 326, 520, 172, 'On an Apple chip', GREEN, { on: 0, now: ['4@right'] }) + z.mono(X + 24, 422, '/opt/homebrew', { on: 4, wait: '@page' }) + z.badge(X + 484, 414, 1, { on: 4, wait: '@right' }) + z.txt(X + 24, 472, 'Right for an Apple chip', { on: 4, wait: '@apple' });
    s += z.paper(664, 326, 520, 172, 'In the mode for Intel', RED, { on: 0, now: ['5@other'] }) + z.mono(688, 422, '/usr/local', { on: 5, wait: '@other' }) + z.badge(1148, 414, 0, { on: 5, wait: '@intel' }) + z.txt(688, 472, 'Each tool is slow', { on: 5, wait: '@intel' });
    s += z.ar('M924,504 V552', [924, 564], { on: 6, wait: '@install' }, NAVY, { a: 90 }) + z.tag('Install Homebrew again', 924, 590, { on: 6, now: ['6@install'], wait: '@install' }) + z.ltag('The sign: this folder', X, 540, { on: 4, now: ['4@folder'], wait: '@folder' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96;
    s += z.tile(520, 170, 240, 126, 'code', 'uv', ['cares for Python'], { on: 0, now: ['1@uv'] });
    s += z.tile(X, 170, 296, 126, 'code', 'Python 3.13', ['the version she needs'], { on: 2, now: ['2@version'], wait: '@version' }) + z.ar('M512,233 H412', [400, 233], { on: 2, wait: '@gets' }, NAVY, { a: 180 }) + z.tile(888, 170, 296, 126, 'data', '.venv', ['private library folder'], { on: 2, now: ['2@folder'], wait: '@libraries' }) + z.ar('M768,233 H868', [880, 233], { on: 2, wait: '@keeps' });
    s += z.code(X, 360, 700, 'Terminal: one line of code', [['uv run --python 3.13 python ...', 3, ['3@python'], '@sign'], ['3.13.18 arm64', 3, ['3@runs'], '@runs']], { on: 0 }, 50);
    s += z.badge(850, 498, 1, { on: 3, wait: '@runs' }) + z.ltag('The sign: 3.13', 882, 498, { on: 3, now: ['3@thirteen'], wait: '@thirteen' }) + z.note(X, 574, 'The last number can be different', { on: 3, wait: '@runs' });
    return { s: s, dy: 40 };
  };

  S[6] = function () {
    var s = '', X = 96, Z = 724, W = 460;
    s += z.win(X, 116, W, 190, 'One Python', 'code', { on: 0, now: ['1@python'] }) + z.win(Z, 116, W, 190, 'Another Python', 'code', { on: 1, now: ['1@one', '2@another'], wait: '@collects' });
    s += part('<rect class="card" x="' + (X + 28) + '" y="196" width="190" height="64" rx="10"/>' + text(X + 123, 236, 'New library', { a: 'middle' }), { on: 2, now: ['2@library'], wait: '@library' }) + part(k.slot(Z + 24, 228, 150, 'missing'), KP({ on: 2, wait: '@another' })) + z.ltag('Your code runs here', Z + 192, 228, { on: 2, now: ['2@code'], wait: '@code' });
    s += z.code(X, 360, W, 'Terminal', [['pip install ...', 3, ['3@pip'], '@pip']], { on: 0 }, 46) + z.ar('M' + (X + 123) + ',352 V322', [X + 123, 312], { on: 2, wait: '@goes' }, RED, { a: -90 }) + z.badge(X + W - 40, 388, 0, { on: 3, wait: '@not' });
    s += z.tile(Z, 360, W, 122, 'code', 'uv owns Python', ['one project, one library folder'], { on: 4, now: ['4@uv'], wait: '@uv' }) + z.badge(Z + W - 40, 394, 1, { on: 4, wait: '@own' });
    return { s: s, dy: 60 };
  };

  S[7] = function () {
    var s = '', X = 96, W = 400, Z = 560, V = 624;
    s += z.paper(X, 112, W, 420, 'ai-from-zero-labs', '#8E9F66', { on: 0, now: ['1@folder'] }) + [['.git/   the history', 1], ['pyproject.toml', 2], ['uv.lock', 2], ['doctor.py', 2], ['Makefile', 2], ['compose.yaml', 2], ['w01/ ... w15/', 2]].map(function (q, i) { return part(k.hi(X + 12, 200 + i * 49, W - 24) + k.mono(X + 26, 208 + i * 49, q[0]), { cls: 'code', on: q[1], now: !i ? ['1@git'] : i === 2 ? ['3@lock', '4@version', '5@lock'] : ['2@files'], wait: i ? L(2, '@starter') + i * 130 : 300 }); }).join('') + z.ltag('git keeps its history', X, 578, { on: 1, now: ['1@git'], wait: '@git' });
    s += z.paper(Z, 112, V, 176, 'uv.lock', '#8793AC', { on: 0, now: ['3@lock'] }) + z.tags(Z + 26, 210, ['openai', 'numpy', 'pydantic'].map(function (t, i) { return [t, { on: 4, now: ['4@library'], wait: L(4, '@exact') + i * 160 }]; })) + z.txt(Z + 26, 264, 'Each one with its exact version', { on: 4, wait: '@version' });
    s += z.code(Z, 330, V, 'Terminal', [['uv run python w02/count_tokens.py', 5, [], '@run']], { on: 0 }, 44);
    s += z.chain(Z, 502, [['1  compare', { on: 5, now: ['5@compares'], wait: '@compares' }], ['2  repair', { on: 5, now: ['5@repairs'], wait: '@repairs' }], ['3  run the code', { on: 5, wait: '@difference' }]]);
    s += z.ltag('The same code next month', Z, 578, { on: 6, now: ['6@same'], wait: '@same' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, W = 520, Z = 664, i, y = 556;
    s += z.code(X, 112, W, '.env', [['DATABASE_URL=...', 1, ['1@settings'], '@settings']], { on: 0, now: ['1@file'] }, 44) + z.txt(X + 24, 286, 'The address of the database', { on: 1, wait: '@address' });
    s += z.ltag('git ignores this file', X, 340, { on: 2, now: ['2@ignores'], wait: '@ignores' });
    s += z.paper(Z, 112, W, 256, 'Is the folder right?', '#5E9698', { on: 0, now: ['3@folder'] }) + z.row(Z, 212, W, 'Libraries', 'no error', { on: 4, now: ['4@libraries'], wait: '@libraries' }, OK) + z.row(Z, 264, W, 'Tests of the starter', '5 of 5', { on: 4, now: ['4@tests'], wait: '@five' }, OK) + k.cells(Z + 50, 324, 5, 5, function () { return 'ok'; }, { on: 4, wait: '@pass', step: 90 }, 44, 60);
    s += z.txt(X, y - 78, 'One commit at the end of each lesson', { on: 0 }, B) + part('<path d="M' + (X + 24) + ',' + y + ' H1080" stroke="#A9B5CD" stroke-width="4" stroke-linecap="round"/>', KP({ on: 0 }));
    for (i = 0; i < 5; i++) s += part('<circle class="halo" cx="' + (X + 24 + i * 232) + '" cy="' + y + '" r="34"/><circle cx="' + (X + 24 + i * 232) + '" cy="' + y + '" r="17" fill="' + (i === 4 ? '#F4E2DD' : '#DCE5F4') + '" stroke="' + (i === 4 ? '#A06353' : NAVY) + '" stroke-width="2.4"/>', KP({ on: 5, wait: L(5, '@commit') + i * 220, now: i === 2 ? ['6@version'] : [] }));
    s += z.ar('M1040,532 C980,480 660,480 604,524', [594, 532], { on: 6, wait: '@back' }, GREEN, { a: 142 }) + z.tag('This version worked', X + 24 + 464, y + 58, { on: 6, now: ['6@worked'], wait: '@version' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 96, Z = 560;
    s += z.win(80, 108, 1110, 296, 'The Mac of Zoe', 'serve', { on: 0 }) + z.win(620, 176, 540, 206, 'Ollama app', 'model', { on: 0, now: ['1@ollama'] }) + z.net(742, 300, .7, 'n9', { on: 1, now: ['1@models'], wait: '@models' }, 0) + z.txt(850, 288, ['Gets open models', 'and runs them'], { on: 1, wait: '@open' });
    s += z.tile(110, 214, 236, 100, 'code', 'Code of Zoe', [], { on: 2, now: ['2@code'], wait: '@code' }) + z.ar('M354,246 H598', [610, 246], { on: 2, wait: '@request' }) + z.ar('M610,290 H366', [354, 290], { on: 2, wait: L(2, '@request') + 700 }, GREEN, { a: 180 }) + z.txt(476, 232, 'request', { on: 2, wait: '@request' }, { a: 'middle' }) + z.txt(476, 324, 'answer', { on: 2, wait: L(2, '@request') + 700 }, { a: 'middle' }) + z.ltag('No data leaves', 110, 364, { on: 2, now: ['2@leaves'], wait: '@data' });
    s += k.table(80, 436, 1110, [104, 420, 610], ['Model', 'Size', 'Its job'], [['qwen3.5:4b', '4.0 GB', 'writes text'], ['nomic-embed-text', '274 MB', 'changes a text into numbers for search']], { on: 3, wait: '@two', h: 50, rows: [{ on: 4, now: ['4@writes', '4@four'], wait: '@one' }, { on: 5, now: ['5@small', '5@numbers'], wait: '@other' }] });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('n9', mv, [L(2, '@request') + 300]); } } };
  };

  // the graphics processor: a chip with many small cells
  var gpu = function (x, y, c) { var s = '<rect x="' + (x - 62) + '" y="' + (y - 50) + '" width="124" height="100" rx="10" fill="#EDF1F8" stroke="#6E86AB" stroke-width="2"/>', i; for (i = 0; i < 15; i++) s += '<rect x="' + (x - 49 + (i % 5) * 20.4) + '" y="' + (y - 34 + Math.floor(i / 5) * 24) + '" width="16" height="19" rx="3" fill="' + c + '"/>'; for (i = 0; i < 5; i++) s += '<path d="M' + (x - 44 + i * 22) + ',' + (y - 58) + ' v7 M' + (x - 44 + i * 22) + ',' + (y + 51) + ' v7" stroke="#6E86AB" stroke-width="3" stroke-linecap="round"/>'; return s; };
  S[10] = function () {
    var s = '', X = 96, W = 520, Z = 664;
    s += z.win(X, 112, W, 268, 'Ollama: a normal app', 'model', { on: 0, now: ['1@ollama', '1@app'] }) + z.net(X + 116, 272, .85, 'n10', { on: 0 }, 0);
    s += z.cont(Z, 112, W, 268, 'Container', { on: 1, now: ['1@containers', '2@container'], wait: '@containers' }) + z.net(Z + 116, 272, .85, 'm10', { on: 2, wait: '@container' }, 0);
    s += z.ar('M' + (X + 206) + ',272 H' + (X + 304), [X + 316, 272], { on: 2, wait: '@many' }) + part('<ellipse class="halo" cx="' + (X + 398) + '" cy="272" rx="92" ry="80"/>' + gpu(X + 398, 272, '#7F95BC'), KP({ on: 2, now: ['2@graphics', '3@graphics'], wait: '@graphics' })) + z.txt(X + 398, 358, 'graphics processor', { on: 2, wait: '@processor' }, { a: 'middle' });
    s += part(k.slot(Z + 356, 272, 140, 'not here'), KP({ on: 2, wait: '@not' })) + z.badge(Z + 480, 214, 0, { on: 2, wait: '@not' });
    s += z.code(X, 424, 1088, 'Terminal: ollama ps', [['NAME          SIZE      PROCESSOR', 3, [], '@says'], ['qwen3.5:4b    4.1 GB    100% GPU', 3, ['3@loaded'], '@loaded']], { on: 3, wait: '@sign' }, 44) + z.badge(640, 556, 1, { on: 3, wait: '@hundred' }) + z.ltag('The sign: 100%', 676, 556, { on: 3, now: ['3@hundred'], wait: '@hundred' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 96, W1 = k.words(X, 158, ['The', 'ren', 't', 'is', 'late', 'this', 'mon', 'th'], { gap: 8, pad: 24 }), u = 88, Y = 420, i, P0 = '';
    s += W1.map(function (w, j) { return part(w.s, { on: 0, now: ['1@token'], wait: 0 }); }).join('') + z.txt(X, 220, 'Each piece is one token', { on: 1, wait: '@each' }, B) + z.note(X + 292, 220, 'Example pieces', { on: 1, wait: '@each' });
    for (i = 0; i < 4; i++) P0 += k.page(850 + i * 34, 190 + i * 8, 1.5);
    s += part('<ellipse class="halo" cx="900" cy="206" rx="110" ry="74"/>' + P0, KP({ on: 0, now: ['2@document'] })) + z.ltag('53,000 tokens', 1000, 200, { on: 2, now: ['2@thousand', '6@whole'], wait: '@fifty' });
    s += z.txt(X, 308, 'Memory of the model', { on: 0, now: ['4@memory'] }, B) + z.ltag('How much more?', X + 270, 300, { on: 3, off: '5@memory', now: ['3@guess', '4@memory'], wait: '@guess' }) + part('<rect x="' + (X + 104) + '" y="340" width="' + 8 * u + '" height="46" rx="8" fill="#F1F3F7"/><rect x="' + (X + 104) + '" y="410" width="' + 8 * u + '" height="46" rx="8" fill="#F1F3F7"/>', KP({ on: 0 }));
    s += z.txt(X, 368, 'Before', { on: 0 }) + z.bar(X + 104, 340, 4.1 * u, 46, '#A9B5CD', '4.1 GB', { on: 4, wait: '@memory' }) + z.txt(X, 438, 'After', { on: 0 }) + z.bar(X + 104, 410, 6.1 * u, 46, NAVY, '6.1 GB', { on: 5, wait: '@four' });
    s += z.txt(X, 522, 'Time', { on: 0 }) + z.ltag('100 seconds for the whole text', X + 104, 514, { on: 6, now: ['6@seconds'], wait: '@hundred' }) + z.ltag('A long input costs memory and time', X, 588, { on: 7, now: ['7@costs'], wait: '@long' }) + z.note(1184, 636, 'One test with qwen3.5:4b on the test Mac', { on: 5, wait: '@memory' }, 'end');
    return { s: s };
  };
})();
