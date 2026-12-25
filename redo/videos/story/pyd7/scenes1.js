/* Steps 1 to 10: the tool, the four files, the empty project, the two bad rows, the desk with two trays. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, VI = k.CAST.Victor, BAD = { s: 'font-weight:650;fill:#8C3B2B' }, GRY = { s: 'fill:#6B7690' };
  var ten = function (x, y, z, o, bad) { return Array.from({ length: 10 }, function (_, i) { return part('<rect x="' + (x + i * (z + 7)) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="6" fill="' + (i > 7 ? '#C07F6E' : '#8DA3C4') + '"/>', i > 7 ? KP(bad) : KP(o)); }).join(''); };

  S[1] = function () {
    var s = '';
    s += t.person(VI, 164, 310, 2, { on: 0, now: ['1@victor'] }, { pose: 'phone' }, 'Victor') + t.win(264, 104, 920, 210, 'Terminal', 'code', { on: 0, now: ['3@terminal'] }) + t.txt(288, 206, 'Kotlin: he knows it well', { on: 1, off: 3, now: ['1@kotlin'], wait: '@kotlin' }) + t.txt(288, 256, 'Python: small pieces from memory', { on: 1, off: 3, now: ['1@python'], wait: '@python' }, B) + t.mono(288, 210, '$ uv run billsum payments.json', { on: 3, now: ['3@runs'], wait: '@runs' });
    s += t.nd(520, 412, 'The tool', { on: 2, now: ['2@tool'], wait: '@tool' }, NAVY, 190);
    s += t.paper(96, 400, 300, 200, 'Bill payments', C.blue, { on: 4, now: ['4@file'], wait: '@reads' }) + t.txt(120, 504, 'payments.json', { on: 4, wait: '@file' }, B) + t.txt(120, 546, '10 rows', { on: 4, wait: '@file' }) + t.ar('M408,443 H494', [506, 443], { on: 4, wait: '@reads' });
    s += t.ar('M615,486 V524', [615, 536], { on: 4, wait: '@prints' }, NAVY, { a: 90 }) + t.card(490, 548, 250, ['A summary'], { on: 4, now: ['4@summary'], wait: '@prints' }, C.teal) + t.ar('M722,443 H866', [878, 443], { on: 4, wait: '@sends' }) + t.card(892, 396, 292, ['A server', 'saves the summary'], { on: 4, now: ['4@server'], wait: '@sends' }, C.plum);
    return { s: s };
  };

  S[2] = function () {
    var s = '';
    s += t.paper(96, 104, 440, 230, 'payments.json', C.blue, { on: 0, now: ['1@file'] }) + ten(120, 196, 32, { on: 0, now: [] }, { on: 0, now: ['1@bad'] }) + t.txt(120, 290, 'Two bad rows', { on: 1, now: ['1@bad'], wait: '@bad' }, BAD);
    s += t.nd(620, 190, 'The tool', { on: 0, now: ['2@tool'] }, NAVY, 170) + t.ar('M548,221 H594', [608, 221], { on: 0 }) + t.ar('M802,221 H902', [914, 221], { on: 1, wait: '@call' }) + t.no(852, 196, { on: 1, wait: '@fail' });
    s += t.paper(928, 104, 256, 230, 'The server', C.plum, { on: 1, now: ['1@server', '2@server'], wait: '@call' }) + t.txt(952, 208, 'Summary', { on: 2, wait: '@save' }, B) + t.txt(952, 256, 'Summary', { on: 2, wait: '@two' }, B) + t.txt(952, 304, 'saved 2 times', { on: 2, now: ['2@times'], wait: '@two' }, BAD);
    s += t.person(VI, 190, 540, 1.8, { on: 0, now: ['3@victor'] }, { pose: 'think' }, 'Victor') + t.card(320, 410, 864, ['How does he build a small tool that he can trust?', 'It must handle bad rows, and it must handle a bad network'], { on: 3, now: [3, 4], wait: 0 }, C.red);
    return { s: s };
  };

  S[3] = function () {
    var s = '', W = 257, X = [96, 373, 650, 927];
    s += t.person(VI, 164, 236, 1.5, { on: 0, now: ['1@victor'] }, { pose: 'stand' }) + t.card(270, 126, 400, ['One long script'], { on: 1, off: 2, now: ['1@long'], wait: '@long' }, C.red) + t.card(270, 126, 914, ['Four files', 'each file has one job'], { on: 2, now: ['2@one'], wait: '@each', ng: 1 }, NAVY);
    [['models.py', 'describes', 'the data', 3, '@first', C.blue], ['summary.py', 'does', 'the sums', 4, '@second', C.teal], ['client.py', 'makes the', 'network call', 5, '@third', C.red], ['cli.py', 'reads the command', 'prints the result', 6, '@fourth', C.olive]].forEach(function (q, i) { s += t.paper(X[i], 300, W, 230, q[0], q[5], { on: q[3], now: [q[3]], wait: q[4] }) + t.txt(X[i] + 24, 420, q[1], { on: q[3], wait: q[4] }) + t.txt(X[i] + 24, 458, q[2], { on: q[3], wait: q[4] }, B); });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 96, V = 500;
    s += t.paper(X, 104, V, 170, 'In Java', C.grey, { on: 0, now: ['1@java'] }) + t.txt(X + 24, 206, 'one class for each job', { on: 1, now: ['1@class'], wait: '@class' }, B) + t.paper(684, 104, V, 170, 'In Python', NAVY, { on: 0, now: ['2@python'] }) + t.txt(708, 206, 'one file for each job', { on: 2, now: ['2@file'], wait: '@file' }, B) + t.txt(708, 244, 'with a few functions', { on: 2, wait: '@functions' });
    [['models.py', C.blue], ['summary.py', C.teal], ['cli.py', C.olive], ['client.py', C.red]].forEach(function (q, i) { s += t.nd(96 + i * 200, 360, q[0], { on: 2, now: i === 3 ? ['3@one'] : ['4@three'], wait: '@file' }, q[1], 180) + (i < 3 ? t.ok(186 + i * 200, 450, { on: 4, wait: '@test' }) : ''); });
    s += t.ar('M884,391 H948', [960, 391], { on: 3, wait: '@touches' }) + t.card(974, 345, 210, ['The network', 'a server'], { on: 3, now: ['3@network'], wait: '@network' }, C.plum) + t.card(96, 500, 580, ['Three files', 'their tests need no server'], { on: 4, now: ['4@server'], wait: '@three' }, GREEN);
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = [96, 373, 650, 927], W = 257;
    [['1. Empty project', 'it runs', C.grey], ['2. Rows and sums', '3 tests pass', C.teal], ['3. Network call', '4 tests pass', C.red], ['4. Command line', 'all 9 tests pass', C.olive]].forEach(function (q, i) { s += t.paper(X[i], 130, W, 250, q[0], q[2], { on: 0, now: i ? [] : ['1@steps'] }) + t.txt(X[i] + 24, 246, 'Checkpoint', { on: 1, wait: '@checkpoint' }, GRY) + t.srow(X[i] - 12, 306, W + 24, 'ok', q[1], { on: 1, now: ['1@checkpoint', '3@passes'], wait: '@checkpoint' }); });
    s += t.ar('M779,392 V452 H501 V404', [501, 392], { on: 2, wait: '@fails' }, C.red, { a: -90 }) + t.tag('It fails: repair this step first', 640, 490, { on: 2, now: ['2@repairs', '2@fails'], wait: '@fails' });
    s += t.card(330, 546, 620, ['Move on', 'only when the checkpoint passes'], { on: 3, now: [3], wait: 0 }, GREEN);
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 96, V = 500;
    s += t.paper(X, 104, V, 150, 'Kotlin', C.grey, { on: 0, now: ['2@kotlin'] }) + t.txt(X + 24, 210, 'Gradle', { on: 2, now: ['2@gradle'], wait: '@gradle' }, B) + t.paper(684, 104, V, 150, 'Python', NAVY, { on: 3, now: ['3@python'], wait: 0 }) + t.txt(708, 210, 'uv', { on: 3, now: ['3@name'], wait: '@name' }, B);
    s += t.win(X, 290, V, 300, 'The new project', 'code', { on: 0, now: ['1@project'] }) + t.txt(X + 24, 386, 'an empty folder', { on: 0, off: 4, now: ['1@empty'] }) + t.mono(X + 24, 386, '$ uv init', { on: 4, now: ['4@folder'], wait: '@one' }) + t.note(X + 24, 414, 'makes the folder', { on: 4, wait: '@folder' }) + t.mono(X + 24, 474, '$ uv add pydantic httpx', { on: 4, now: ['4@libraries'], wait: '@more' }) + t.note(X + 24, 502, 'adds the libraries', { on: 4, wait: '@adds' });
    s += t.paper(684, 290, 238, 300, 'This project', C.teal, { on: 5, now: ['5@project'], wait: 0 }) + t.txt(708, 398, 'its own', { on: 5, wait: '@own' }) + t.txt(708, 432, 'libraries', { on: 5, now: ['5@libraries'], wait: '@own' }, B) + t.txt(708, 500, 'httpx, new', { on: 6, wait: '@versions' }) + t.paper(946, 290, 238, 300, 'Another one', C.plum, { on: 6, now: ['6@another'], wait: '@another' }) + t.txt(970, 398, 'its own', { on: 6, wait: '@other' }) + t.txt(970, 432, 'libraries', { on: 6, wait: '@other' }, B) + t.txt(970, 500, 'httpx, old', { on: 6, now: ['6@versions'], wait: '@versions' }) + t.tag('They do not disturb each other', 934, 622, { on: 6, now: ['6@disturb'], wait: '@two' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 96, V = 500;
    s += t.paper(X, 104, V, 330, 'The course folder', C.grey, { on: 0, now: ['1@course'] }) + t.srow(X, 210, V, C.grey, 'pyproject.toml', { on: 1, now: ['1@project', '3@file'], wait: '@project' });
    s += part('<rect class="hl" x="' + (X + 18) + '" y="240" width="464" height="172" rx="14"/><rect x="' + (X + 24) + '" y="246" width="452" height="160" rx="10" fill="#F1F5FB" stroke="#8DA3C4" stroke-width="2"/>' + k.text(X + 48, 292, 'pya/billsum', B), KP({ on: 2, now: ['2@new'], wait: '@new' })) + t.srow(X + 12, 350, 440, NAVY, 'its own pyproject.toml', { on: 2, now: ['2@separate'], wait: '@separate' });
    s += t.paper(684, 104, V, 150, 'Keep it separate', NAVY, { on: 2, now: ['2@tells'], wait: '@tells' }) + t.mono(708, 212, 'uv init --no-workspace', { on: 2, wait: '@keep' }) + t.card(684, 290, V, ['Without this', 'uv changes the file of the course'], { on: 3, now: ['3@changes'], wait: '@without' }, C.red);
    s += t.win(684, 420, V, 190, 'Terminal', 'code', { on: 4, now: ['4@runs'], wait: 0 }) + t.mono(708, 518, '$ uv run billsum', { on: 4, now: ['4@empty'], wait: '@runs' }) + t.mono(708, 568, 'Hello from billsum!', { on: 5, now: ['5@hello'], wait: '@prints' }) + t.ok(1146, 560, { on: 5, wait: '@checkpoint' });
    s += t.card(X, 476, 238, ['First', 'it runs empty'], { on: 6, now: [6], wait: 0 }, GREEN) + t.ar('M344,524 H360', [370, 524], { on: 7, wait: 0 }) + t.card(380, 476, 216, ['Then', 'your code'], { on: 7, now: [7], wait: 0 }, C.blue);
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96;
    s += t.paper(X, 104, 520, 420, 'payments.json', C.blue, { on: 0, now: ['1@payments'] }) + ten(X + 24, 190, 38, { on: 0, now: ['1@ten'] }, { on: 0, now: ['1@two'] }) + t.txt(X + 24, 306, 'Row 9', { on: 2, wait: 0 }, B) + t.srow(X + 110, 306, 400, 'bad', 'the amount', { on: 2, now: ['2@amount'], wait: '@bad' });
    s += t.txt(X + 24, 366, 'Row 10', { on: 3, wait: 0 }, B) + ['the account', 'the payment id', 'the status'].map(function (q, i) { return t.srow(X + 110, 366 + i * 50, 400, 'bad', q, { on: 3, now: ['3@three'], wait: '@three' }); }).join('');
    s += t.code(660, 104, 524, 'The data model, shortened', [['class Payment(BaseModel):', 4, [], '@model'], ['  account: str', 4, [], '@model'], ['  amount: Decimal', 4, ['7@amount'], '@model'], ['  status: Literal[...]', 4, [], '@model']], { on: 4, now: ['4@model'], wait: '@model' }, 44) + t.txt(1160, 280, '> 0', { on: 7, now: ['7@above'], wait: '@above' }, { a: 'end', s: 'font-weight:650;fill:#4C7A57' });
    s += t.card(660, 396, 250, ['Kotlin', 'checks the code'], { on: 5, now: ['5@compiler'], wait: '@kotlin' }, C.grey) + t.card(934, 396, 250, ['The model', 'checks each row'], { on: 6, now: ['6@model'], wait: '@model' }, NAVY) + t.note(660, 512, 'before the program runs', { on: 5, wait: '@types' }) + t.note(934, 512, 'while the program runs', { on: 6, wait: '@runs' });
    s += t.tag('The types, and the rules too', 922, 572, { on: 7, now: ['7@rules'], wait: '@rules' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 96, V = 620;
    s += t.win(X, 104, V, 330, 'Terminal', 'code', { on: 0, now: ['1@prints'] }) + t.mono(X + 24, 200, 'skipped row 9: bad amount', { on: 1, now: ['1@message'], wait: '@message' }, { s: 'fill:#8C3B2B' }) + t.mono(X + 24, 240, 'skipped row 10: bad account, ...', { on: 1, now: ['1@message'], wait: '@message' }, { s: 'fill:#8C3B2B' });
    s += t.mono(X + 24, 304, 'payments: 8 valid, 2 skipped', { on: 2, now: ['2@eight'], wait: '@eight' }) + t.mono(X + 24, 344, 'settled total: $1,777.45', { on: 2, now: ['2@summary', '3@money'], wait: '@summary' }) + t.mono(X + 24, 384, 'largest: P-1003', { on: 2, now: ['2@summary'], wait: '@summary' });
    s += t.paper(756, 104, 428, 330, 'The money: 0.1 + 0.2', C.teal, { on: 3, now: ['3@money'], wait: 0 }) + t.txt(780, 206, 'float', { on: 3, wait: '@care' }, B) + t.srow(768, 250, 404, 'bad', '0.30000000000000004', { on: 3, now: ['3@care'], wait: '@care' }) + t.txt(780, 314, 'Decimal', { on: 4, now: ['4@decimal'], wait: '@exact' }, B) + t.srow(768, 358, 404, 'ok', '0.3', { on: 4, now: ['4@exact'], wait: '@exact' }) + t.note(780, 406, 'Java: BigDecimal', { on: 5, wait: '@big' });
    s += t.card(96, 490, 520, ['Report a bad row', 'the tool goes on'], { on: 6, now: ['6@report'], wait: '@report' }, C.red) + t.card(664, 490, 520, ['Count the good ones', 'eight of ten'], { on: 6, now: ['6@count'], wait: '@count' }, GREEN);
    return { s: s };
  };

  S[10] = function () {
    var s = '', D = { x: 366, y: 420, f: 2.6 }, X = 740, V = 444, i;
    s += t.desk(D, { on: 0 }, ['2@treasurer', '5@treasurer']) ;
    for (i = 0; i < 8; i++) s += t.slip(D, -18, i * .55, i % 2 ? '#8DA3C4' : '#5E9698', { on: 2, now: i === 7 ? ['5@good'] : [], wait: '@slips' });
    s += [0, 1].map(function (j) { return t.slip(D, 3, j * .6, '#C07F6E', { on: 2, off: 4, now: ['3@one'], wait: '@slips' }); }).join('') + [0, 1].map(function (j) { return t.slip(D, 24, j * .6, '#C07F6E', { on: 4, now: j ? ['4@tray', '4@note'] : [], wait: '@go' }); }).join('');
    s += t.tag('Treasurer', 160, 612, { on: 0, now: ['2@treasurer'] }) + t.tag('Eight good slips', 340, 612, { on: 5, now: ['5@eight'], wait: '@adds' }) + t.tag('Other tray', 526, 612, { on: 4, now: ['4@tray'], wait: '@tray' });
    s += t.paper(X, 104, V, 230, 'Ten payment slips', C.blue, { on: 2, now: ['2@ten'], wait: '@ten' }) + t.srow(X, 206, V, 'bad', 'One: no clear amount', { on: 3, now: ['3@amount'], wait: '@amount' }) + t.srow(X, 252, V, 'bad', 'One: no name', { on: 3, now: ['3@name'], wait: '@name' }) + t.srow(X, 298, V, 'ok', 'Eight: added up', { on: 5, now: ['5@eight'], wait: '@eight' });
    s += t.card(X, 372, V, ['The note', 'what is wrong with the slip'], { on: 4, now: ['4@note'], wait: '@note' }, C.red) + t.card(X, 500, 208, ['A slip', 'a row'], { on: 6, now: ['6@rows'], wait: '@slips' }, NAVY) + t.card(X + 226, 500, 218, ['The note', 'the message'], { on: 6, now: ['6@message'], wait: '@note' }, NAVY);
    return { s: s };
  };
})();
