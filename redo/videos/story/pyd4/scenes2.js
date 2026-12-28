/* Steps 9 to 15: an import runs the file, the main guard, the settings, the tests, what to start with, dos and don'ts, the whole path. */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  var logo = function (n, x, y, o) { return part(k.logo(n, x, y, 28), KP(Object.assign({}, o, { now: [] }))); };
  // step 9: an import runs the file
  S[9] = function () {
    k.dir = 'payments'; var s = '', W = 620, U = W - 24;
    s += h.duo(780, 108, 404, 'Kotlin', 'An import gives you a name', { on: 1, now: ['1@import'], wait: '@kotlin' }, TE) + logo('kotlin', 1154, 138, { on: 1, wait: '@kotlin' }) + h.duo(780, 222, 404, 'Python', 'The first import runs the file', { on: 2, now: ['2@runs'], wait: '@python' }, PL) + logo('python', 1154, 252, { on: 2, wait: '@python' });
    s += w.ide(X, 108, W, 212, 'fees.py', { on: 0, now: ['2@file', '3@file'] }, 'Python') + w.src(X + 12, 192, U, 1, K('def') + ' ' + f('late_fee') + '(balance, days_late):', { on: 0, now: ['3@function', '2@top'] }) + w.src(X + 12, 236, U, 2, '    ' + K('return') + ' min(balance * 0.015, 25)', { on: 0 }) + w.src(X + 12, 288, U, 4, f('print') + '(' + q('"quick check:"') + ', late_fee(400, 3))', { on: 0, now: ['4@prints', '5@check', '6@print'] });
    s += w.ide(X, 342, W, 108, 'use_fees.py', { on: 5, now: ['5@another'], wait: '@another' }, 'Python') + w.src(X + 12, 420, U, 1, K('from') + ' fees ' + K('import') + ' late_fee', { on: 5, now: ['5@imports'], wait: '@imports' });
    s += w.term(X, 474, W, 150, 'Terminal', { on: 5, now: ['5@check'], wait: '@check' }) + w.cmd(X + 12, 546, U, '$ uv run use_fees.py', { on: 5, wait: '@check' }) + w.cmd(X + 12, 586, U, 'quick check: 6.0', { on: 5, now: ['5@runs'], wait: '@check' }) + w.ltag('Nobody asked for it', 780, 548, { on: 5, now: ['5@nobody'], wait: '@nobody' });
    s += w.paper(780, 374, 404, 112, 'And with this line?', RE, { on: 6, now: ['6@payment'], wait: '@think' }) + w.txt(806, 466, 'pay_all_open_bills()', { on: 6, wait: '@payment' }, { s: w.bold + ';fill:' + BAD });
    return { s: s };
  };

  // step 10: the main guard
  S[10] = function () {
    k.dir = 'payments'; var s = '', W = 620, U = W - 24;
    s += w.ide(X, 108, W, 272, 'fees.py', { on: 0, now: ['1@file'] }, 'Python') + w.src(X + 12, 196, U, 1, K('def') + ' ' + f('late_fee') + '(balance, days_late):', { on: 0 }) + w.src(X + 12, 236, U, 2, '    ' + K('return') + ' min(balance * 0.015, 25)', { on: 0 }) + w.src(X + 12, 304, U, 4, K('if') + ' __name__ == ' + q('"__main__"') + ':', { on: 1, now: ['1@line', '1@if', '5@line'], wait: '@line' }, 'add') + w.src(X + 12, 344, U, 5, '    ' + f('print') + '(' + q('"quick check:"') + ', ...)', { on: 0, now: ['3@check', '4@check'] });
    s += w.paper(780, 108, 404, 272, 'The name of the file', PL, { on: 2, now: ['2@name'], wait: '@name' }) + w.txt(806, 212, 'You start it:', { on: 2, now: ['2@start'], wait: '@start' }) + w.txt(806, 250, '__main__', { on: 2, now: ['2@main'], wait: '@main' }, B) + w.txt(806, 312, 'Another file imports it:', { on: 4, wait: '@imports' }) + w.txt(806, 350, 'fees', { on: 4, now: ['4@imports'], wait: '@imports' }, B);
    s += w.term(X, 406, 530, 148, 'Terminal', { on: 3, now: ['3@starts'], wait: '@starts' }) + w.cmd(X + 12, 476, 506, '$ uv run fees.py', { on: 3, wait: '@starts' }) + w.cmd(X + 12, 514, 506, 'quick check: 6.0', { on: 3, now: ['3@runs'], wait: '@check' }) + w.term(654, 406, 530, 148, 'Terminal', { on: 4, now: ['4@another'], wait: '@another' }) + w.cmd(666, 476, 506, '$ uv run use_fees.py', { on: 4, wait: '@another' }) + w.cmd(666, 514, 506, '<tspan fill="#A9B2C0">(quiet)</tspan>', { on: 4, now: ['4@quiet'], wait: '@quiet' });
    s += w.ltag('The main guard, like fun main() in Kotlin', X, 598, { on: 5, now: ['5@guard', '5@kotlin'], wait: '@main' });
    return { s: s };
  };

  // step 11: two settings
  S[11] = function () {
    var s = '', Y = [272, 408], it = function (key, n, c, x, r, b, at, m) { return Object.assign({ k: key, t: n, w: 230, h: 76, c: c, fs: 27, d: 48, r: 16, p: P(x, Y[r]), b: b, at: at, way: 'drop', up: 60 }, m); };
    s += w.card(X, 112, 530, ['Not in the code: the address'], { on: 1, now: ['1@address', '1@code'], wait: '@address' }, RE) + w.card(654, 112, 530, ['In an environment variable'], { on: 2, now: ['2@environment', '2@text'], wait: '@environment' }, TE);
    s += w.txt(446, 262, 'os.getenv("TIMEOUT", "5")', { on: 3, now: ['3@default'], wait: '@timeout' }, B) + w.txt(446, 298, 'optional, with a default', { on: 3, now: ['3@optional'], wait: '@optional' }, { c: 'k' }) + w.txt(446, 398, 'os.environ["REGION"]', { on: 4, now: ['4@region'], wait: '@region' }, B) + w.txt(446, 434, 'required, no default', { on: 4, now: ['4@required'], wait: '@required' }, { c: 'k' });
    s += w.ar('M346,272 H412', [424, 272], { on: 3, wait: '@timeout' }) + w.ar('M346,408 H412', [424, 408], { on: 4, wait: '@region' }) + w.ar('M800,272 H896', [908, 272], { on: 3, wait: '@five' }) + w.ar('M800,408 H896', [908, 408], { on: 4, wait: '@stops' });
    s += h.duo(X, 486, 530, 'A clear stop at the start', 'KeyError: &#39;REGION&#39;', { on: 5, now: ['5@better'], wait: '@better' }, TE) + h.duo(654, 486, 530, 'A wrong guess', 'It fails later, far from the cause', { on: 5, now: ['5@guess', '5@later'], wait: '@guess' }, RE) + w.ltag('A secret key: never in a project file', X, 616, { on: 6, now: ['6@key', '6@never'], wait: '@key' });
    var D = k.blocks('s11', [it('a', 'no TIMEOUT', 'sky', 222, 0, 3, L(3, '@timeout')), it('b', '5 seconds', 'mint', 1040, 0, 3, L(3, '@five')), it('d', 'no REGION', 'sky', 222, 1, 4, L(4, '@region')), it('e', 'Stop', 'clay', 1040, 1, 4, L(4, '@stops'))], { on: 0 }, [2600, '50% 45%']);
    return { s: s + D.s, dy: -4, go: D.all(6) };
  };

  // step 12: the tests
  S[12] = function () {
    k.dir = 'payments'; var s = '', W = 700, U = W - 24;
    s += w.who('Victor', 976, 240, 1.5, { on: 0, now: ['1@victor'] }) + w.who('Nina', 1130, 240, 1.5, { on: 0, now: ['1@both'] });
    s += w.ide(X, 108, W, 156, 'test_fees.py', { on: 1, now: ['2@test'], wait: '@tests' }, 'Python') + w.src(X + 12, 194, U, 1, K('def') + ' ' + f('test_fee_is_capped') + '():', { on: 2, now: ['2@function', '2@name'], wait: '@test' }) + w.src(X + 12, 234, U, 2, '    ' + K('assert') + ' late_fee(10000, 5) == 25.0', { on: 3, now: ['3@assert', '3@true'], wait: '@assert' });
    s += w.term(X, 284, W, 178, 'Terminal', { on: 4, now: ['4@report'], wait: 0 }) + w.cmd(X + 12, 352, U, '$ uv run pytest', { on: 4, wait: 0 }) + w.cmd(X + 12, 390, U, '<tspan fill="#FFA39A">assert 25.0 == 20.0</tspan>', { on: 4, now: ['4@real', '4@expected'], wait: '@report' }, 1) + w.cmd(X + 12, 428, U, '<tspan fill="#FFA39A">1 failed, 5 passed</tspan>', { on: 4, wait: '@sides' }, 1) + w.note(826, 344, 'We put a wrong 20.0', { on: 4, wait: '@report' }) + w.note(826, 372, 'into the test on purpose', { on: 4, wait: '@report' });
    s += w.txt(X, 520, 'Mac of Victor', { on: 5, wait: '@both' }, B) + w.txt(X, 600, 'Mac of Nina', { on: 5, wait: '@both' }, B) + w.txt(850, 520, '6 passed', { on: 5, now: ['5@green'], wait: '@six' }, B) + w.txt(850, 600, '6 passed', { on: 5, now: ['5@green'], wait: '@six' }, B);
    var I = [0, 1].reduce(function (a, r) { return a.concat([0, 1, 2, 3, 4, 5].map(function (i) { return { k: 't' + r + i + 'x', t: '', w: 66, h: 46, c: 'mint', d: 32, r: 12, p: P(350 + i * 82, 510 + r * 80), b: 5, at: L(5, '@six') + i * 110 + r * 60, way: 'drop', up: 50 }; })); }, []);
    var D = k.blocks('t12', I, { on: 0 }, [2600, '40% 80%']);
    return { s: s + D.s, go: D.all(5) };
  };

  S[13] = function () {
    return { s: h.ask3([['Does another person run it?', 'Or a server', 'Yes', 'uv init', 'A project with two files', 2, 2, '@person', '@make', '@project', 'No'],
      ['One small file, only for you?', 'A script for one job', 'Yes', '# dependencies = [...]', 'A comment at the top', 3, 3, '@small', '@comment', '@top', 'No'],
      ['A tool, one time?', 'A formatter', 'Yes', 'uvx ruff format', 'Nothing stays in the project', 4, 4, '@tool', '@use', '@use']], '@three'), dy: 2 };
  };

  S[14] = function () {
    return { s: h.dos([['Use uv add', 'For each library', 2, '@add', '@library'], ['Two files, one commit', 'pyproject.toml and uv.lock', 3, '@files', '@commit'], ['Set the Python version', 'uv init --python 3.13', 4, '@set', '@start'], ['Use the main guard', 'For code that starts things', 5, '@put', '@guard']],
      [['Install by hand', 'No file knows it', 6, '@install', '@hand'], ['Put .venv into git', 'uv builds it again', 7, '@put', '@git'], ['Name a file json.py', 'It hides the real library', 8, '@name', '@library'], ['A default for a must', 'Let the program stop', 9, '@required', '@default']]), dy: 4 };
  };

  // step 15: from one Mac to the other
  S[15] = function () {
    var s = '', Y = 190, XS = [200, 474, 748, 1052], N = ['<span style="font-family:\'JetBrains Mono\',monospace;font-size:31px">uv add</span>', '<svg width="34" height="34" viewBox="-17 -17 34 34" style="vertical-align:-7px;margin-right:12px;overflow:visible">' + k.logo('git', 0, 0, 34) + '</svg>git', '<span style="font-family:\'JetBrains Mono\',monospace;font-size:31px">uv sync</span>', '<span style="font-family:\'JetBrains Mono\',monospace;font-size:31px">uv run</span>'], C = ['violet', 'sky', 'mint', 'blue'], bt = [2, 3, 3, 4], wd = ['@adds', '@git', '@builds', '@run'];
    [['M318,', ' H350', 362, 3, '@git'], ['M592,', ' H624', 636, 3, '@nina'], ['M866,', ' H916', 928, 4, '@start']].forEach(function (a) { s += w.ar(a[0] + Y + a[1], [a[2], Y], { on: a[3], wait: a[4] }); });
    s += [['two files', 2, '@files'], ['the files go in', 3, '@files'], ['the same folder', 3, '@folder'], ['script and tests', 4, '@tests']].map(function (r, i) { return w.txt(XS[i], 288, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, { a: 'middle' }); }).join('');
    s += w.paper(X, 372, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['Start a project', 'Add one library', 5, '@start', '@add'], ['Read the two files', 'What is in each one?', 6, '@read', '@files'], ['Delete .venv', 'Then type <tspan style="font-family:\'JetBrains Mono\',monospace">uv sync</tspan>', 6, '@delete', '@type']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 480, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 488, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 528, r[1], { on: r[2], now: i === 2 ? ['7@back'] : [], wait: r[4] }, { c: 'k' }); });
    var D = k.blocks('w15', XS.map(function (x, i) { return { k: 'b' + i, t: N[i], w: 216, h: 98, c: C[i], fs: 33, d: 60, p: P(x, Y), b: 0, hop: [[bt[i], L(bt[i], wd[i])]] }; }), { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
