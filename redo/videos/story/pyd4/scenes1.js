/* Steps 2 to 8: the terminal of Nina, the flat cake, the names, uv add, git, uv run, the order of an import. */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, h = k.hw, C2 = k.tokd, o = t.o, part = k.part, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, q = C2.s, VIC = k.CAST.Victor, NINA = k.CAST.Nina;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };
  var logo = function (n, x, y, o) { return part(k.logo(n, x, y, 28), KP(Object.assign({}, o, { now: [] }))); };
  t.SIS = { top: '#C98A5E', topD: '#A86F47', hair: '#3A2C26', cut: 'long', wears: 'hoodie', pants: '#46506A', pantsD: '#384158' };

  // step 2: the last line of the error
  S[2] = function () {
    var s = '', W = 760; k.dir = 'payments';
    s += w.who('Nina', 1040, 268, 1.8, { on: 0, now: ['1@nina'] }) + w.term(X, 108, W, 206, 'Mac of Nina', { on: 0, now: ['1@terminal'] }) + w.cmd(X + 12, 184, W - 24, '$ python3 pay.py', { on: 0 }) + w.cmd(X + 12, 226, W - 24, 'File "pay.py", line 1: import httpx', { on: 0 }) + w.cmd(X + 12, 268, W - 24, '<tspan fill="#FFA39A">ModuleNotFoundError: No module named \'httpx\'</tspan>', { on: 0, now: ['1@last', '2@module'] }, 1);
    s += w.ltag('httpx: a library for web requests', X, 352, { on: 2, now: ['2@library', '2@web'], wait: '@library' }) + w.ltag('It calls the payments service', 500, 352, { on: 3, now: ['3@calls'], wait: '@calls' });
    s += w.who('Victor', 1040, 520, 1.5, { on: 4, now: ['4@victor'], wait: '@victor' }) + w.term(X, 396, W, 118, 'Mac of Victor, some weeks ago', { on: 4, now: ['4@command'], wait: '@weeks' }) + w.typ('ty2', X + 12, 472, W - 24, '$ pip install httpx', { on: 4, now: ['4@pip'], wait: '@weeks' }, L(4, '@typed'), 46) + w.ltag('Then he forgot it', 600, 471, { on: 4, wait: '@forgot' });
    s += h.duo(X, 536, 372, 'Java and Kotlin', 'Gradle reads a build file', { on: 5, now: ['5@gradle'], wait: '@java' }, TE) + logo('kotlin', X + 342, 566, { on: 5, wait: '@java' }) + h.duo(484, 536, 372, 'Python', 'It needs such a file too', { on: 6, now: ['6@file'], wait: '@python' }, PL) + logo('python', 826, 566, { on: 6, wait: '@python' });
    return k.typed({ s: s }, 6);
  };

  // step 3: the flat cake
  S[3] = function () {
    var A = { x: 336, y: 320, f: 1.2, U: 104, V: 66 }, H = { x: 940, y: 320, f: 1.2, U: 104, V: 66 }, s = '', kit = function (R, who, op) { return t.room('HomeKitchen', R, o(0)) + t.who(R, -2, 6, who, op, { pose: 'phone' }); }, PK = [['#EFE4D3', '#C98A5E', 'Flour'], ['#DCE5F4', '#8DA3C4', 'Sugar'], ['#E3EFE3', '#5E9698', 'Baking powder']];
    // on the phone in the first sentence; then she bakes and he sends the papers
    s += kit(A, VIC, o(0, 0, ['1@victor'], '2@bakes')) + t.who(A, -2, 6, VIC, o(2, '@bakes', ['3@he'])) + kit(H, t.SIS, o(0, 0, ['1@sister'], '2@bakes')) + t.who(H, -2, 6, t.SIS, o(2, '@bakes', ['2@she', '4@she'])) + part('<path class="wire dash" stroke-dasharray="7 8" d="M572,268 H722" stroke="#8793AC" stroke-width="2.4"/>' + k.text(647, 252, 'On the phone', { a: 'middle' }), KP({ on: 1, off: '2@bakes', now: [], wait: '@phone' })) + t.tag('Victor', 130, 440, o(0, 0, ['1@victor'])) + t.tag('His sister', 1130, 440, o(0, 0, ['1@sister']));
    s += part('<ellipse class="halo" cx="230" cy="546" rx="74" ry="32"/>' + k.draw('NutCake', 230, 550, 2.7, { plain: 1 }), KP({ on: 1, now: ['1@cake'], wait: '@cake' }));
    s += part('<ellipse class="halo" cx="1050" cy="546" rx="74" ry="32"/>' + k.draw('FlatCake', 1050, 550, 2.7), KP({ on: 2, off: '4@right', now: ['2@flat'], wait: '@flat' })) + part('<ellipse class="halo" cx="1050" cy="546" rx="74" ry="32"/>' + k.draw('NutCake', 1050, 550, 2.7, { plain: 1 }), KP({ on: 4, now: ['4@cake'], wait: '@right' }));
    s += t.tag('Flat', 1050, 612, { on: 2, off: '4@right', now: ['2@flat'], wait: '@flat' }) + t.tag('Right', 1050, 612, { on: 4, now: ['4@right'], wait: '@right' }) + t.tag('He forgot: baking powder', 610, 612, { on: 2, now: ['2@powder'], wait: '@forgot' });
    s += '<g id="pl3">' + w.card(420, 462, 180, ['Shopping list'], { on: 3, now: ['3@list', '4@things'], wait: '@list' }, TE) + '</g><g id="pr3">' + w.card(620, 462, 180, ['Receipt'], { on: 3, now: ['3@receipt', '4@things'], wait: '@receipt' }, PL) + '</g>';
    // her cupboard: empty first, then the three things of the list go in
    s += part('<ellipse class="halo" cx="892" cy="562" rx="62" ry="26"/>' + k.draw('Cupboard', 892, 562, 1.5, { empty: 1 }), KP({ on: 4, now: ['4@cupboard'], wait: 0 })) + t.tag('Her cupboard', 890, 612, { on: 4, now: ['4@cupboard'], wait: 0 });
    PK.forEach(function (q, i) { s += '<g id="pk3' + i + '">' + part(k.draw('Pack', 873 + i * 19, 522 + i * 9.5, 1.5, { c: q[0], b: q[1] }), KP({ on: 4, now: [], wait: L(4, '@buys') + i * 200 })) + '</g>'; });
    var home = function () { PK.forEach(function (q, i) { k.fly('pk3' + i, false, [[0, [0, 0], 1]]); }); };
    return { s: s, go: { 0: home, 1: home, 2: home, 3: function (mv) { home(); [['pl3', '@list', -150], ['pr3', '@receipt', -350]].forEach(function (q) { var a = L(3, q[1], 0), d = [q[2], -110]; k.fly(q[0], mv, [[0, d, 1], [a + 350, d, 1, 'ease-in-out'], [a + 1150, [0, 0], 1]]); }); }, 4: function (mv) { PK.forEach(function (q, i) { var d = [540 + i * 60 - 873 - i * 19, 566 - 522 - i * 9.5], a = L(4, '@own') + i * 180; k.fly('pk3' + i, mv, [[0, d, 1], [a, d, 1, 'ease-in-out'], [a + 800, [0, 0], 1]]); }); } } };
  };

  S[4] = function () {
    var s = w.txt(X + 24, 142, 'In the kitchen', { on: 0 }, B) + w.txt(606, 142, 'In your project', { on: 1, wait: '@project' }, B);
    [['The shopping list', 'pyproject.toml', 'which libraries', 2, '@list', '@project', TE], ['The receipt', 'uv.lock', 'the exact versions', 3, '@receipt', '@lock', PL], ['The cupboard', '.venv', 'the libraries', 4, '@cupboard', '@virtual', BL]].forEach(function (r, i) {
      var y = 218 + i * 104;
      s += w.card(X, y - 30, 380, [r[0]], { on: 0, now: [r[3] + r[4]] }, r[6]) + w.ar('M490,' + y + ' H564', [576, y], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="584" y="' + (y - 36) + '" width="606" height="72" rx="13"/><rect class="sheet" x="590" y="' + (y - 30) + '" width="594" height="60" rx="11"/>' + k.text(614, y + 8, r[1], B) + k.text(870, y + 8, r[2], { c: 'k' }), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] }));
    });
    s += w.ltag('.venv also has its own Python', 590, 540, { on: 5, now: ['5@python'], wait: '@folder' }) + w.ltag('No oven in a cupboard', X, 540, { on: 5, now: ['5@oven'], wait: '@cupboard' });
    return { s: s };
  };

  // step 5: one command changes three places
  S[5] = function () {
    var s = '', D, Y = 334; k.dir = 'payments';
    s += w.term(X, 108, 700, 148, 'Mac of Victor', { on: 1, now: ['1@starts', '2@types'], wait: '@tool' }) + w.typ('ty5a', X + 12, 180, 676, '$ uv init --python 3.13', { on: 1, now: ['1@init'], wait: '@tool' }, L(1, '@init'), 45) + w.typ('ty5b', X + 12, 222, 676, '$ uv add httpx', { on: 2, now: ['2@add'], wait: '@types' }, L(2, '@add', -200), 46);
    s += w.who('Victor', 1040, 208, 1.25, { on: 0, now: ['2@victor'] });
    s += w.card(X, 404, 346, ['"httpx&gt;=0.29.0"', 'the lowest version'], { on: 3, now: ['3@line', '3@lowest'], wait: '@line' }, TE) + w.card(467, 404, 346, ['httpx 0.29.0', 'and 6 more libraries'], { on: 4, now: ['4@exact', '5@needs'], wait: '@exact' }, PL) + w.card(838, 404, 346, ['httpx, and 6 more', 'only for this project'], { on: 6, now: ['6@folder', '6@project'], wait: '@folder' }, BL);
    s += w.note(X, 548, 'A real run with uv 0.13', { on: 3, wait: 0 }) + w.ltag('anyio, certifi, h11, httpcore, idna, typing-extensions', 467, 572, { on: 5, now: ['5@six'], wait: '@six' });
    D = k.blocks('u5', [{ k: 'a', t: 'pyproject.toml', w: 300, h: 80, c: 'violet', fs: 29, d: 48, r: 16, p: P(262, Y), b: 3, at: L(3, '@project'), way: 'drop', up: 70 }, { k: 'b', t: 'uv.lock', w: 300, h: 80, c: 'sky', fs: 29, d: 48, r: 16, p: P(634, Y), b: 4, at: L(4, '@lock'), way: 'drop', up: 70, hop: [[5, L(5, '@lock')]] }, { k: 'v', t: '.venv', w: 300, h: 80, c: 'mint', fs: 29, d: 48, r: 16, p: P(1004, Y), b: 6, at: L(6, '@third'), way: 'drop', up: 70 }], { on: 0 }, [2600, '50% 45%']);
    return k.typed({ s: s + D.s, go: D.all(6) }, 6);
  };

  // step 6: what goes into git
  S[6] = function () {
    k.dir = 'payments'; var s = '', it = function (key, n, c, x, y, b, at, m) { return Object.assign({ k: key, t: n, w: 230, h: 64, c: c, fs: 25, d: 42, r: 14, p: P(x, y), b: b, at: at, way: 'drop', up: 60 }, m); };
    s += w.paper(X, 112, 290, 296, 'Mac of Victor', BL, { on: 0, now: [] }) + w.paper(494, 112, 290, 296, 'git', PL, { on: 1, now: ['2@files'], wait: 0 }) + logo('git', 752, 141, { on: 1, wait: 0 }) + w.paper(894, 112, 290, 296, 'Mac of Nina', TE, { on: 3, now: ['3@nina', '4@mac'], wait: 0 });
    s += w.ar('M396,214 H468', [480, 214], { on: 2, wait: '@files' }) + w.ar('M396,288 H468', [480, 288], { on: 2, wait: L(2, '@files') + 200 }) + w.no(420, 362, { on: 2, wait: '@folder' }) + w.ar('M794,250 H868', [880, 250], { on: 3, wait: '@pulls' });
    s += w.txt(494, 372, '', { on: 9 });
    s += w.term(X, 428, 690, 202, 'Mac of Nina', { on: 3, now: ['3@types'], wait: '@types' }) + w.typ('ty6', X + 12, 494, 666, '$ uv sync', { on: 3, now: ['3@sync', '4@reads'], wait: '@types' }, L(3, '@sync', -100), 48) + w.cmd(X + 12, 530, 666, 'Installed 8 packages', { on: 4, now: ['4@installs'], wait: '@installs' }) + w.cmd(X + 12, 566, 666, '$ uv run pay.py', { on: 5, now: ['5@starts'], wait: '@starts' }) + w.cmd(X + 12, 602, 666, '200 OK', { on: 5, now: ['5@runs'], wait: '@runs' });
    s += w.ltag('The build server does the same', 822, 530, { on: 6, now: ['6@server', '6@machines'], wait: '@server' });
    var D = k.blocks('g6', [it('a', 'pyproject.toml', 'violet', 241, 214, 0, 0, { hop: [[2, L(2, '@files')]] }), it('b', 'uv.lock', 'sky', 241, 288, 0, 0, { hop: [[2, L(2, '@files', 200)]] }), it('v', '.venv', 'mint', 241, 362, 0, 0, { hop: [[2, L(2, '@folder')]] }), it('ga', 'pyproject.toml', 'violet', 639, 214, 2, L(2, '@go'), { way: [241, 214] }), it('gb', 'uv.lock', 'sky', 639, 288, 2, L(2, '@go', 260), { way: [241, 288] }), it('na', 'pyproject.toml', 'violet', 1039, 214, 3, L(3, '@pulls'), { way: [639, 214] }), it('nb', 'uv.lock', 'sky', 1039, 288, 3, L(3, '@pulls', 200), { way: [639, 288], hop: [[4, L(4, '@lock')]] }), it('nv', '.venv', 'mint', 1039, 362, 4, L(4, '@installs'))], { on: 0 }, [2800, '50% 40%']);
    return k.typed({ s: s.replace(w.txt(494, 372, '', { on: 9 }), '') + D.s, dy: -2, go: D.all(6) }, 6);
  };

  // step 7: uv run, or the Python of the Mac
  S[7] = function () {
    var s = '', W = 700; k.dir = 'payments';
    s += w.term(X, 108, W, 128, 'With <tspan style="font-family:\'JetBrains Mono\',monospace">uv run</tspan>', { on: 1, now: ['1@run'], wait: '@start' }) + w.cmd(X + 12, 186, W - 24, '$ uv run pay.py', { on: 1, now: ['1@uv'], wait: '@uv' }) + w.ok(X + W - 40, 186, { on: 2, wait: '@libraries' });
    s += h.duo(836, 108, 348, 'Python of the project', 'with its libraries', { on: 2, now: ['2@python', '2@libraries'], wait: '@python' }, TE) + logo('python', 1154, 138, { on: 2, wait: '@python' });
    s += w.term(X, 272, W, 170, 'Without <tspan style="font-family:\'JetBrains Mono\',monospace">uv run</tspan>', { on: 3, now: ['3@command'], wait: '@mac' }) + w.cmd(X + 12, 350, W - 24, '$ python3 pay.py', { on: 3, now: ['3@three'], wait: '@command' }) + w.cmd(X + 12, 392, W - 24, '<tspan fill="#FFA39A">ModuleNotFoundError: No module named \'httpx\'</tspan>', { on: 4, now: ['4@fails'], wait: '@script' }, 1);
    s += h.duo(836, 272, 348, 'Python of the Mac', 'no libraries of the project', { on: 3, now: ['3@own', '4@know'], wait: '@python' }, RE) + logo('python', 1154, 302, { on: 3, wait: '@python' });
    s += w.card(X, 490, 700, ['An import fails? Look at the start of the command'], { on: 5, now: ['5@import', '5@start'], wait: '@import' }, OL);
    return { s: s };
  };

  // step 8: the folders in order
  S[8] = function () {
    var s = '', Y = 246, it = function (key, n, c, x, b, at, m) { return Object.assign({ k: key, t: n, w: 300, h: 92, c: c, fs: 27, d: 60, r: 18, p: P(x, Y), b: b, at: at, way: 'drop', up: 80 }, m); };
    s += w.txt(X, 142, 'import json', { on: 1, now: ['1@import', '4@import'], wait: '@import' }, { s: 'font-size:28px;font-weight:650' }) + w.txt(262, 322, '1. your script', { on: 2, now: ['2@script'], wait: '@script' }, { a: 'middle' }) + w.txt(640, 322, '2. Python itself', { on: 2, wait: L(2, '@first') + 200 }, { a: 'middle' }) + w.txt(1018, 322, '3. the libraries', { on: 2, now: ['2@libraries'], wait: '@libraries' }, { a: 'middle' });
    s += w.ar('M424,246 H464', [476, 246], { on: 2, wait: '@first' }) + w.ar('M802,246 H842', [854, 246], { on: 2, wait: '@libraries' });
    s += w.card(X, 356, 332, ['json.py', 'your notes'], { on: 3, now: ['3@notes', '4@notes'], wait: '@save' }, RE) + w.card(474, 356, 332, ['json', 'the real one'], { on: 4, now: ['4@real'], wait: '@real' }, TE) + w.txt(X + 162, 413, 'found first', { on: 4, wait: '@finds' }, w.BAD) + w.txt(474 + 176, 413, 'not reached', { on: 4, wait: '@not' }, { c: 'k' });
    s += w.term(X, 470, 1088, 118, 'The error', { on: 5, now: ['5@error'], wait: '@error' }) + w.cmd(X + 12, 544, 1064, '<tspan fill="#FFA39A">AttributeError: module \'json\' has no attribute \'loads\' (consider renaming ...</tspan>', { on: 5, now: ['5@function'], wait: '@module' }, 1);
    s += w.ltag('Never name your file like a library', X, 618, { on: 6, now: ['6@never', '6@name'], wait: '@never' });
    var D = k.blocks('f8', [it('a', 'payments/', 'sky', 262, 1, L(1, '@list'), { hop: [[2, L(2, '@folder')], [4, L(4, '@finds')]] }), it('b', 'standard library', 'white', 640, 1, L(1, '@list', 220)), it('v', '.venv', 'mint', 1018, 1, L(1, '@list', 440), { hop: [[2, L(2, '@libraries')]] })], { on: 0 }, [2800, '50% 40%']);
    return { s: s + D.s, dy: -4, go: D.all(6) };
  };
})();
