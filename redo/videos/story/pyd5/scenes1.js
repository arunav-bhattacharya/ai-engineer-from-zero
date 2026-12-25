/* Steps 1 to 9: the screen and its faults, the bad amount, else, the own error, the chain, with, the timer, the 404, the timeout. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, VIC = k.CAST.Victor, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };
  t.ghost = function (x, y, w, h, o) { return ''; };
  // a bar on a time line
  t.bar = function (x, y, w, h, c, st, label, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c + '" stroke="' + st + '" stroke-width="1.6"/>' + (label ? text(x + w / 2, y + h / 2 + 8, label, MB) : ''), KP(o)); };
  t.axis = function (x, y, w, n, step, unit, o) { var s = '<path d="M' + x + ',' + y + ' h' + w + '" stroke="#8793AC" stroke-width="2.4"/>', i; for (i = 0; i <= n; i++) s += '<path d="M' + (x + i * step) + ',' + y + ' v10" stroke="#8793AC" stroke-width="2.4"/>' + text(x + i * step, y + 36, i + (i === n ? ' ' + unit : ''), MID); return part(s, KP(o || { on: 0 })); };

  S[1] = function () {
    var s = '', X = 700, l = [['An amount that is not a number', 5, '@number'], ['A service that is not available', 4, '@available'], ['One second for each call', 3, '@one'], ['An answer that is due in a second', 2, '@partner']].reverse();
    s += t.win(96, 112, 470, 330, 'Support screen', 'code', { on: 0, now: ['1@screen', '2@it'] }) + ['P-1001', 'P-1002', 'P-1003'].map(function (q, i) { return t.txt(130, 224 + i * 72, q, { on: 0, now: [] }, B) + t.txt(530, 224 + i * 72, '...', { on: 0 }, { a: 'end' }); }).join('') + t.who(VIC, 330, 590, 1.35, { on: 0, now: ['1@victor'] }, {}, 0) + t.tag('Victor', 440, 570, { on: 0, now: ['1@victor'] });
    s += t.ar('M580,277 H624', [636, 277], { on: 2, wait: '@asks' }) + t.paper(X, 112, 484, 400, 'The partner answers, or not', '#84749B', { on: 0, now: ['2@partner'] }) + l.map(function (q, i) { return t.block(X + 24, 192 + i * 76, 436, 58, q[0], i ? '#F4E2DD' : '#DCE5F4', i ? RED : '#8DA3C4', { on: q[1], wait: q[2], now: [q[1] + q[2]] }); }).join('');
    s += t.tag('How does it stay correct and fast?', X + 242, 578, { on: 6, now: ['6@correct', 7], wait: '@correct' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 520, W = 664, rows = [['49.99', 1], ['abc', 0], ['12.50', 1]];
    s += t.paper(96, 118, 384, 330, 'The test file', '#5E9698', { on: 0, now: ['1@file'] }) + rows.map(function (q, i) { var y = 236 + i * 72; return t.row(96, y, 384, 'Row ' + (i + 1), '', { on: 0, now: i === 1 ? ['2@amount', '8@row'] : [] }) + part(k.mono(250, y, q[0]), KP({ on: 0 })) + (i === 1 ? t.no(440, y - 8, { on: 2, wait: '@letters' }) : t.ok(440, y - 8, { on: i ? 8 : 1, wait: i ? '@goes' : '@adds' })); }).join('');
    s += t.code(X, 118, W, 'total.py', [['total = 0', { on: 0 }], ['for text in rows:', { on: 0 }], ['    try:', { on: 5, wait: '@try', now: ['5@try'] }], ['        total += float(text)', { on: 0, now: ['3@number'] }], ['    except ValueError:', { on: 6, wait: '@except', now: ['6@except', '7@error'] }], ['        continue', { on: 8, wait: '@skips', now: ['8@skips'] }]], { on: 0 }, '#84749B', 50);
    s += t.block(X, 506, W, 60, 'ValueError: the script stops, no total', '#F4E2DD', RED, { on: 3, now: ['3@error', '4@no'], wait: '@raises', off: '8@goes' }) + t.block(X, 506, W, 60, 'The total is 62.49', '#E6EFE6', GREEN, { on: 8, now: ['8@goes'], wait: '@goes' });
    s += t.tag('Kotlin: try, catch', 288, 510, { on: 5, now: ['5@kotlin'], wait: '@kotlin' }) + t.tag('Python: try, except', 288, 562, { on: 6, now: ['6@python'], wait: '@python' }) + t.note(1184, 606, 'Example amounts', { on: 0 }, 'end');
    return { s: s };
  };

  S[3] = function () {
    var s = '', W = 600;
    s += t.code(96, 118, W, 'One row of the file', [['try:', { on: 0 }], ['    amount = float(text)', { on: 0, now: ['3@risky', '3@part'] }], ['except ValueError:', { on: 0 }], ['    skip(row)', { on: 0 }], ['else:', { on: 1, wait: '@else', now: ['1@else', '2@runs'] }], ['    save(amount)', { on: 4, wait: '@step', now: ['4@step', '5@step'] }]], { on: 0 }, '#84749B', 56);
    s += [['The risky line', 'it can fail', 3, '@risky', RED], ['The next step', 'only if no error came', 4, '@next', GREEN], ['A fault in save', 'is not caught here, so you see it', 5, '@fault', '#6E86AB']].map(function (q, i) { return t.ghost(740, 118 + i * 124, 444, 100, { on: 0, off: q[2], wait: L(q[2], q[3]) }) + t.card(740, 118 + i * 124, 444, [q[0], q[1]], { on: q[2], wait: q[3], now: [q[2] + q[3]] }, q[4]); }).join('');
    s += t.block(96, 556, 1088, 66, 'Catch the narrowest error that you can', '#DCE5F4', '#8DA3C4', { on: 6, now: ['6@narrowest'], wait: '@catch' });
    return { s: s };
  };

  S[4] = function () {
    var s = '';
    s += t.block(96, 130, 330, 72, 'ValueError', '#F1F3F7', '#8793AC', { on: 0, now: ['1@value'] }) + t.txt(261, 244, 'nothing about payments', { on: 2, wait: '@nothing' }, Object.assign({ a: 'middle' }, BAD)) + t.who(VIC, 261, 470, 1.9, { on: 0, now: ['3@victor'] }, {}, 'Victor');
    s += t.block(620, 130, 420, 72, 'PaymentError', '#DCE5F4', '#8DA3C4', { on: 5, now: ['5@family', '6@whole'], wait: '@family' }) + t.ar('M690,290 V218', [690, 206], { on: 5, wait: '@family' }, NAVY, { a: -90 }) + t.ar('M970,290 V218', [970, 206], { on: 5, wait: '@payment' }, NAVY, { a: -90 }) + t.block(520, 304, 320, 72, 'InvalidAmount', '#E6EFE6', GREEN, { on: 3, now: ['3@defines', '3@invalid', '6@one'], wait: '@invalid' }) + t.block(864, 304, 320, 72, 'other payment errors', '#fff', '#AEB8CB', { on: 5, wait: '@errors' });
    s += t.paper(480, 420, 704, 130, 'The class', '#84749B', { on: 4, wait: 0, now: ['4@class'] }) + t.line(492, 516, 680, 'class InvalidAmount(PaymentError):', { on: 4, wait: '@small', now: ['4@code'] });
    s += t.tag('Catch one problem', 640, 606, { on: 6, now: ['6@one'], wait: '@one' }) + t.tag('or the whole family', 1000, 606, { on: 6, now: ['6@whole'], wait: '@whole' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', W = 1088;
    s += t.code(96, 112, W, 'The code', [['except ValueError as e:', { on: 0, now: ['1@first'] }], ['    raise InvalidAmount(f"not a number: {text!r}") from e', { on: 0, now: ['2@connect', '3@from'] }]], { on: 0 }, '#84749B', 50);
    s += t.paper(96, 316, W, 220, 'The error report', '#5E9698', { on: 0, now: ['4@report'] }) + t.line(108, 412, W - 24, 'ValueError: could not convert string to float: \'abc\'', { on: 1, wait: '@cause', now: ['1@cause', '3@old'] }) + t.txt(122, 460, 'was the direct cause of', { on: 3, wait: '@carries' }, B) + t.line(108, 508, W - 24, "InvalidAmount: not a number: 'abc'", { on: 3, wait: '@new', now: ['3@new'] });
    s += t.tag('Your own name', 420, 596, { on: 5, now: ['5@name'], wait: '@name' }) + t.tag('The first cause', 820, 596, { on: 5, now: ['5@cause'], wait: '@cause' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', q = function (x, y, a, c, st, o) { return t.block(x, y, 230, 64, a, c, st, o); };
    s += t.paper(96, 118, 520, 400, 'Without with', RED, { on: 0, now: ['1@opens'] }) + q(140, 196, '1  Open', '#DCE5F4', '#8DA3C4', { on: 0, now: ['1@opens'] }) + q(140, 296, '2  Work', '#fff', '#AEB8CB', { on: 0, now: ['3@middle'] }) + q(140, 396, '3  Close', '#fff', '#AEB8CB', { on: 0, now: ['2@close'] });
    s += t.no(408, 328, { on: 3, wait: '@error' }) + t.ar('M426,328 H500 V500 H400', [388, 500], { on: 3, wait: '@jump' }, RED, { a: 180 }) + t.tag('stays open', 500, 260, { on: 3, now: ['3@open'], wait: '@stays' });
    s += t.code(650, 118, 534, 'With the word with', [['with httpx.Client() as client:', { on: 5, wait: '@with', now: ['5@with', '6@open'] }], ['    client.get(url)', { on: 6, wait: '@work', now: ['6@block'] }]], { on: 5, wait: 0 }, GREEN, 56);
    s += t.block(676, 340, 482, 64, 'The block ends: it closes', '#E6EFE6', GREEN, { on: 7, now: ['7@ends', '7@runs'], wait: '@runs' }) + t.block(676, 428, 482, 64, 'The block fails: it closes too', '#E6EFE6', GREEN, { on: 8, now: ['8@fails'], wait: '@also' });
    s += t.tag('In Kotlin: use { }', 356, 578, { on: 4, now: ['4@use'], wait: '@use' }) + t.tag('In Python: with', 917, 578, { on: 5, now: ['5@with'], wait: '@with' });
    return { s: s };
  };

  S[7] = function () {
    var s = '';
    s += t.code(96, 118, 620, 'timer.py', [['@contextmanager', { on: 0 }], ['def timer(label):', { on: 0, now: ['1@helper'] }], ['    start = time.perf_counter()', { on: 0, now: ['1@measure'] }], ['    try:', { on: 0 }], ['        yield', { on: 0, now: ['1@block'] }], ['    finally:', { on: 2, wait: '@finally', now: ['2@finally'] }], ['        print(label, seconds)', { on: 0, now: ['2@clean'] }]], { on: 0 }, '#84749B', 52);
    s += [['Before yield', 'the set-up', 1, '@write', '#6E86AB'], ['At yield', 'your block runs', 1, '@block', '#8DA3C4'], ['In finally', 'the clean-up, always', 2, '@finally', GREEN]].map(function (q, i) { return t.ghost(750, 118 + i * 130, 434, 104, { on: 0, off: q[2], wait: L(q[2], q[3]) }) + t.card(750, 118 + i * 130, 434, [q[0], q[1]], { on: q[2], wait: q[3], now: [q[2] + q[3]] }, q[4]); }).join('');
    s += t.tag('No finally: an error skips it', 900, 532, { on: 3, now: ['3@without'], wait: '@without' }) + t.block(96, 574, 620, 60, 'You open it? Use the word with', '#DCE5F4', '#8DA3C4', { on: 4, now: ['4@with'], wait: 0 });
    return { s: s };
  };

  S[8] = function () {
    var s = '';
    s += t.win(96, 112, 420, 250, 'Support screen', 'code', { on: 0, now: ['1@screen'] }) + t.txt(126, 222, 'GET /status/P-9999', { on: 1, wait: '@calls' }, { c: 'k' }) + t.txt(126, 290, 'httpx', { on: 2, wait: '@library' }, B) + t.txt(220, 290, 'a web client, as in Kotlin', { on: 2, wait: '@kotlin' });
    s += t.ar('M530,200 H746', [758, 200], { on: 1, wait: '@calls' }) + t.ar('M758,290 H542', [530, 290], { on: 5, wait: '@sends' }, RED, { a: 180 }) + t.tag('404', 644, 326, { on: 5, now: ['5@four', '6@normal'], wait: '@four' });
    s += t.paper(774, 112, 410, 250, 'The partner', '#5E9698', { on: 0, now: ['1@partner', '5@partner'] }) + ['P-1001', 'P-1002', 'P-1003'].map(function (q, i) { return t.txt(800, 214 + i * 40, q, { on: 0 }); }).join('') + t.txt(1158, 334, 'P-9999?', { on: 5, wait: '@know' }, Object.assign({ a: 'end' }, BAD));
    s += t.paper(96, 396, 520, 140, 'Without a check', RED, { on: 4, wait: 0, now: ['4@bad'] }) + t.txt(122, 500, 'A normal response, no error', { on: 6, wait: '@normal' }, B) + t.txt(122, 500, 'Is a bad answer an error?', { on: 4, off: '6@normal', wait: '@bad' }) + t.paper(650, 396, 534, 140, 'With one method', GREEN, { on: 7, wait: 0, now: ['7@method'] }) + t.line(662, 500, 510, 'resp.raise_for_status()', { on: 7, wait: '@method', now: ['7@checks'] });
    s += t.block(650, 560, 534, 60, 'HTTPStatusError: 404', '#F4E2DD', RED, { on: 7, now: ['7@raises'], wait: '@raises' }) + t.tag('2 surprises', 356, 590, { on: 3, now: ['3@two', '4@first'], wait: '@two' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 300, u = 160;
    s += t.txt(96, 190, 'The library', { on: 0, now: ['2@library'] }, B) + t.bar(X, 150, 5 * u, 64, '#F4E2DD', RED, 'it waits, then it gives up', { on: 2, wait: '@waits', now: ['2@five', '3@long'] });
    s += t.txt(96, 300, 'The test', { on: 0, now: ['4@test'] }, B) + t.bar(X, 260, u, 64, '#E6EFE6', GREEN, 'stop', { on: 4, wait: '@stops', now: ['4@one'] }) + t.txt(X + u + 28, 300, 'ReadTimeout', { on: 4, wait: '@timeout' }, BAD);
    s += t.axis(X, 364, 5 * u, 5, u, 's');
    s += t.paper(96, 440, 760, 110, 'Victor sets the limit', '#84749B', { on: 3, wait: 0, now: ['3@victor'] }) + t.line(108, 530, 736, 'client.get("/slow", timeout=1.0)', { on: 3, wait: '@sets', now: ['3@limit'] });
    s += t.who(VIC, 1040, 566, 1.6, { on: 0, now: ['3@victor'] }, {}, 'Victor') + t.tag('Check the status, set the timeout', 476, 598, { on: 5, now: ['5@check', '5@timeout'], wait: 0 });
    return { s: s };
  };
})();
