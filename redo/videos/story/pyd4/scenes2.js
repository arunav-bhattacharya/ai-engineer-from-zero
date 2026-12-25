/* Steps 10 to 17: the import that runs, the main guard, the settings, the safe file, the tests, the red test, the rules, the practice. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, VIC = k.CAST.Victor, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';

  // the file with the fee function. g: with the guard; now: the marks of the last line
  var fees = function (x, y, w, h, g, op, last) {
    return t.win(x, y, w, h, 'fees.py', 'code', op) + t.mono(x + 24, y + 98, tok.k('def') + ' late_fee(balance, days):', o(0)) + t.mono(x + 24, y + 134, '    ...', o(0)) + (g ? k.part('<rect class="hl" x="' + (x + 14) + '" y="' + (y + 156) + '" width="' + (w - 28) + '" height="36" rx="7"/>' + k.mono(x + 24, y + 182, tok.k('if') + ' __name__ == ' + tok.s('"__main__"') + ':'), t.KP(g)) : '') + k.part('<rect class="hl" x="' + (x + 14) + '" y="' + (y + 194) + '" width="' + (w - 28) + '" height="36" rx="7"/>' + k.mono(x + 24, y + 220, (g ? '    ' : '') + 'print(' + tok.s('"quick check:"') + ', late_fee(400, 3))'), t.KP(last)); };

  // step 10: an import runs the file
  S[10] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 524, 130, 'Import in Kotlin', TEAL, o(0, 0, ['2@kotlin'])) + t.txt(122, 216, 'only tells the compiler the names', o(2, '@names')) + t.paper(660, 112, 524, 130, 'Import in Python', RED, o(0, 0, ['3@python'])) + t.txt(686, 216, 'runs the file, from top to bottom', o(3, '@runs'), B);
    s += fees(X, 276, 590, 250, 0, o(0, 0, ['4@file']), o(4, '@prints', ['4@check', '6@check'])) + t.ar('M702,350 V490', [702, 502], o(3, '@top'), RED, { a: 90 });
    s += t.win(734, 276, 450, 120, 'use_fees.py', 'code', o(5, '@another', ['5@another'])) + t.mono(758, 370, tok.k('from') + ' fees ' + tok.k('import') + ' late_fee', o(5, '@imports')) + t.paper(734, 416, 450, 110, 'Output', RED, o(6, 0, ['6@check'])) + t.mono(760, 508, 'quick check: 6.0', o(6, '@runs')) + t.no(1140, 500, o(6, '@nobody'));
    s += t.tag('Nobody asked for it', 958, 566, o(6, '@nobody', ['6@nobody'])) + t.note(X, 562, 'Code of the lab, shortened', o(0));
    return { s: s, dy: 10 };
  };

  // step 11: the main guard
  S[11] = function () {
    var s = '', X = 96, W = 524, Y = 660;
    s += fees(X, 112, 700, 250, o(0, 0, ['1@guard', '2@condition', '6@guard']), o(0), o(0, 0, ['6@code'])) + t.tag('The main guard', 1010, 160, o(1, '@guard', ['1@guard', '6@guard'])) + t.txt(1010, 222, '__name__ is the name', o(2, '@name'), { a: 'middle' }) + t.txt(1010, 254, 'of the module', o(2, '@module'), { a: 'middle' }) + t.txt(1010, 316, 'like fun main() in Kotlin', o(5, '@main'), { a: 'middle', s: t.bold });
    s += t.paper(X, 396, W, 190, 'Victor starts the file', GREEN, o(0, 0, ['3@victor'])) + t.txt(122, 492, 'name:', o(0)) + t.mono(200, 492, '"__main__"', o(3, '@starts')) + t.chip(400, 466, 190, 'true', 'a', o(3, '@true', ['3@true']), { h: 44, mid: 1 }) + t.txt(122, 552, 'the check runs', o(3, '@runs'), B) + t.ok(300, 544, o(3, '@runs'));
    s += t.paper(Y, 396, W, 190, 'Another file imports it', TEAL, o(0, 0, ['4@another'])) + t.txt(686, 492, 'name:', o(0)) + t.mono(764, 492, '"fees"', o(4, '@imports')) + t.chip(964, 466, 190, 'false', 'off', o(4, '@false', ['4@false']), { h: 44, mid: 1 }) + t.txt(686, 552, 'the check stays quiet', o(4, '@quiet'), B) + t.ok(944, 544, o(4, '@quiet'));
    return { s: s, dy: 6 };
  };

  // step 12: settings from outside
  S[12] = function () {
    var s = '', X = 96, m = function (x, ti, a, b) { return t.paper(x, 112, 400, 176, ti, TEAL, o(0, 0, ['1@machines', '3@variables'])) + t.txt(x + 26, 212, 'address', o(0)) + t.mono(x + 150, 212, a, o(1, '@address', ['1@address'])) + t.txt(x + 26, 258, 'timeout', o(0)) + t.mono(x + 150, 258, b, o(1, '@timeout', ['1@timeout'])); };
    s += m(X, 'The Mac of Victor', '127.0.0.1:8765', '5') + m(784, 'The other Mac', '127.0.0.1:9000', '2.5') + t.paper(516, 112, 248, 176, 'The code', NAVY, o(0, 0, ['2@code'])) + t.txt(640, 214, 'no address', o(2, '@not'), { a: 'middle' }) + t.txt(640, 256, 'no timeout', o(2, '@not'), { a: 'middle' });
    s += t.tag('Environment variables', 640, 326, o(3, '@environment', ['3@environment']));
    s += t.paper(X, 364, 524, 226, 'Optional: with a default', GREEN, o(4, '@two', ['5@optional'])) + t.mono(122, 462, 'os.getenv(' + tok.s('"PAYMENTS_TIMEOUT"') + ', ' + tok.s('"5"') + ')', o(5, '@default')) + t.txt(122, 526, 'not set: the program takes 5', o(5, '@start'), B) + t.ok(560, 518, o(5, '@start'));
    s += t.paper(660, 364, 524, 226, 'Required: no default', RED, o(6, '@required', ['6@required'])) + t.mono(686, 462, 'os.environ[' + tok.s('"REGION"') + ']', o(6, L(6, '@required') + 400)) + t.mono(686, 512, "KeyError: 'REGION'", o(7, '@stops', ['7@names'])) + t.no(1140, 504, o(7, '@stops')) + t.txt(686, 562, 'A guess fails later, far away', o(8, '@later'), B);
    return { s: s, dy: 6 };
  };

  // step 13: the safe file and the key
  S[13] = function () {
    var s = '', X = 96, W = 524, Y = 660;
    s += t.win(X, 112, W, 260, 'demo.env', 'code', o(0, 0, ['1@file'])) + t.mono(122, 206, 'PAYMENTS_API_URL=...:9000', o(0)) + t.mono(122, 250, 'PAYMENTS_TIMEOUT=2.5', o(0)) + t.mono(122, 294, 'REGION=test', o(0)) + t.tag('Safe to read aloud', X + W / 2, 342, o(1, '@safe', ['1@aloud']));
    s += t.win(Y, 112, W, 260, 'One terminal session', 'code', o(0, 0, ['3@terminal', '3@session'])) + t.txt(Y + 26, 206, 'other programs do not see it', o(0)) + t.chip(Y + 24, 240, 300, 'the secret key', 'bad', o(2, '@secret', ['2@key', '3@key']), { h: 58 }) + t.tag('Never in the file', Y + W / 2 + 60, 342, o(2, '@not', ['2@file']));
    s += t.paper(X, 408, 1088, 180, 'A required setting is not there', RED, o(0, 0, ['4@required'])) + t.chip(122, 494, 300, 'the program starts', 'q', o(0), { h: 58, mid: 1 }) + t.ar('M432,523 h40', [484, 523], o(4, '@must')) + t.chip(498, 494, 300, 'it stops at once', 'bad', o(4, '@stop', ['4@stop']), { h: 58, mid: 1 }) + t.txt(830, 531, 'and names the variable', o(4, '@once'));
    return { s: s, dy: 6 };
  };

  // step 14: the same tests on both machines
  S[14] = function () {
    var s = '', X = 96, m = function (x, ti, i) { return t.paper(x, 396, 524, 196, ti, TEAL, o(0, 0, ['2@both'])) + t.txt(x + 26, 494, 'uv.lock: the same versions', o(2, '@versions')) + t.ok(x + 480, 486, o(2, L(2, '@versions') + i * 200)) + t.txt(x + 26, 550, 'the same tests', o(2, '@tests')) + t.ok(x + 480, 542, o(2, L(2, '@tests') + i * 200)); };
    s += t.win(X, 112, 640, 250, 'test_billing_fees.py', 'code', o(0, 0, ['3@function'])) + k.part('<rect class="hl" x="112" y="186" width="560" height="36" rx="7"/>' + k.mono(122, 212, tok.k('def') + ' test_fee_is_capped():'), t.KP(o(0, 0, ['3@name', '3@test']))) + k.part('<rect class="hl" x="112" y="230" width="560" height="36" rx="7"/>' + k.mono(122, 256, '    ' + tok.k('assert') + ' late_fee(10_000, 5) == 25.0'), t.KP(o(0, 0, ['4@assert']))) + t.txt(122, 326, 'a plain function, its name starts with test', o(3, '@starts'), B);
    s += t.paper(772, 112, 412, 250, 'When a test fails', RED, o(5, 0, ['5@fails'])) + t.txt(798, 214, 'the real value', o(5, '@real')) + t.mono(1040, 214, '25.0', o(5, '@real')) + t.txt(798, 266, 'the expected value', o(5, '@expected')) + t.mono(1040, 266, '20.0', o(5, '@expected')) + t.txt(798, 326, 'pytest shows both sides', o(5, L(5, '@expected') + 400), B);
    s += m(X, 'The Mac of Victor', 0) + m(660, 'The other Mac', 1);
    return { s: s, dy: 4 };
  };

  // step 15: one test fails on purpose
  S[15] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 1088, 150, 'Six tests for the fee', NAVY, o(0, 0, ['1@tests'])) + t.cells(146, 214, 6, 6, function () { return 'ok'; }, { on: 1, wait: '@six', step: 90 }, 48, 64) + t.cells(210, 214, 1, 1, function () { return 'bad'; }, { on: 2, wait: '@change', step: 0 }, 48, 64) + t.mono(560, 222, '6 passed', o(1, '@check', [], '2@change')) + t.mono(560, 222, '1 failed, 5 passed', o(2, '@change'));
    s += t.win(X, 296, 640, 290, 'The report', 'code', o(0, 0, ['2@report'])) + t.txt(122, 392, 'Change 25.0 to 20.0, on purpose', o(0, 0, ['2@change']), B) + t.mono(122, 448, 'assert 25.0 == 20.0', o(2, '@read')) + t.mono(122, 496, '25.0 = late_fee(10000.0, 5)', o(2, '@report')) + t.txt(122, 554, 'real value, and expected value', o(2, L(2, '@report') + 400));
    s += t.paper(772, 296, 412, 290, 'Keep tests fast', GREEN, o(3, 0, ['3@fast'])) + t.chip(796, 378, 364, 'the real service', 'off', o(3, '@fake'), { h: 54, mid: 1, dash: 1 }) + t.ar('M978,440 V462', [978, 474], o(3, '@place'), NAVY, { a: 90 }) + t.chip(796, 484, 364, 'a fake, no network', 'a', o(3, '@fake', ['3@fake']), { h: 54, mid: 1 }) + t.txt(978, 568, 'the same answer each time', o(4, '@answer'), { a: 'middle', s: t.bold }) + t.note(X, 622, 'Real output of the lab', o(1, '@check'));
    return { s: s };
  };

  // step 16: the rules
  S[16] = function () {
    var s = '', X = 96, R = [['uv add', 'uv adds each library', 3, '@add'], ['git', 'the project file and the lock file, never .venv', 4, '@git'], ['main guard', 'around code that starts things', 5, '@guard'], ['settings', 'a missing one stops the program early', 6, '@setting']];
    s += t.win(X, 112, 330, 210, 'The other Mac', 'code', o(0, 0, ['1@mac'])) + t.mono(122, 206, tok.k('import') + ' httpx', o(0)) + t.no(396, 199, o(0, 0, [], 3)) + t.ok(396, 199, o(3, '@add')) + t.txt(122, 262, 'no library', o(2, '@library'), B) + t.txt(122, 296, 'no file that says so', o(2, '@file')) + t.person(VIC, 190, 520, 1.6, o(0, 0, ['3@let']), {}, 'Victor');
    s += t.paper(462, 112, 722, 460, 'What to do', GREEN, o(0)) + R.map(function (q, i) { var y = 196 + i * 92; return k.part('<rect class="hl" x="474" y="' + y + '" width="698" height="76" rx="10"/>' + k.tick(506, y + 38) + k.text(534, y + 34, q[0], B) + k.text(534, y + 64, q[1]), t.KP(o(q[2], q[3], [q[2] + q[3]]))); }).join('');
    return { s: s, dy: 10 };
  };

  // step 17: the practice
  S[17] = function () {
    var s = '', X = 96, C = ['uv init --python 3.13 hello-uv', 'cd hello-uv', 'uv run hello-uv', 'uv add httpx'];
    s += t.win(X, 112, 640, 330, 'A new project from nothing', 'code', o(0, 0, ['1@project'])) + C.map(function (c, i) { return k.part('<rect class="hl" x="112" y="' + (184 + i * 58) + '" width="604" height="42" rx="8"/>' + k.mono(122, 213 + i * 58, c), t.KP(i < 3 ? o(i ? 1 : 0, i ? L(1, '@start') + i * 400 : 0, i ? [] : ['1@start']) : o(2, '@add', ['2@add']))); }).join('');
    s += t.person(VIC, 960, 330, 1.9, o(0, 0, ['1@go']), {}, 'Victor') + t.sheet(X, 474, 1088, 110, o(0)) + t.txt(122, 538, 'Then read:', o(0), B) + t.chip(290, 502, 300, 'pyproject.toml', 'a', o(2, '@two', ['2@two']), { h: 54, mid: 1 }) + t.chip(614, 502, 240, 'uv.lock', 'sum', o(2, L(2, '@two') + 250, ['2@files']), { h: 54, mid: 1 }) + t.note(1160, 538, 'Commands of the page', o(0), 'end');
    return { s: s, dy: 6 };
  };
  t.lazy({"16": ["What to do"], "1": ["The Mac of the teammate"], "2": ["Older Python projects"], "6": ["The other Mac"], "9": ["Kotlin", "Python"], "10": ["Import in Python"], "12": ["The code"], "14": ["The Mac of Victor", "The other Mac"]});
})();
