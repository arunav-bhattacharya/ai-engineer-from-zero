/* Steps 2 to 5, 7, 9, 10, 15, 16, 18 and 19: the two files, the nights (one time), the tasks, the record, the run, the sentences for the team, the answers, the paid agent, the questions, dos and don'ts. */
(function () {
  var k = KIT, S = k.S, t = k.w3, u = k.o9, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, L = t.L, o = t.o, draw = k.draw, label = k.label, TEAL = '#5E9698', PLUM = '#84749B', C = k.tokd, X = 96, W = 1088, VIC = k.CAST.Victor, BAD = 'font-weight:650;fill:#8E4636', OKK = 'font-weight:650;fill:#4C7A57';
  var N = { x: 368, y: 378, f: 1.56, U: 104, V: 66 }, A = { x: 940, y: 300, f: .98, U: 104, V: 66 };
  var GRID = function (x, y, w, h, ti, tops, sides, on0, nows) {
    var s = t.sheet(x, y, 150 + w * 2, 70 + h * 2, o(0)) + t.line('M' + (x + 140) + ',' + (y + 12) + ' v' + (h * 2 + 46), '#D5DAE4', 1.4, o(0)) + t.line('M' + (x + 14) + ',' + (y + 62) + ' h' + (w * 2 + 122), '#D5DAE4', 1.4, o(0)) + t.line('M' + (x + 14) + ',' + (y + 62 + h) + ' h' + (w * 2 + 122), '#D5DAE4', 1.4, o(0)) + t.line('M' + (x + 142 + w) + ',' + (y + 12) + ' v' + (h * 2 + 46), '#D5DAE4', 1.4, o(0));
    s += tops.map(function (q, i) { return t.txt(x + 142 + w * (i + .5), y + 42, q, on0[0], { a: 'middle', s: t.bold }); }).join('') + sides.map(function (q, i) { return q.split('|').map(function (l, j, a) { return t.txt(x + 24, y + 62 + h * (i + .5) + 8 + (j - (a.length - 1) / 2) * 30, l, on0[1], B); }).join(''); }).join('');
    return s + [0, 1, 2, 3].map(function (i) { return k.part('<rect class="hl" x="' + (x + 150 + (i % 2) * w) + '" y="' + (y + 70 + (i > 1 ? h : 0)) + '" width="' + (w - 16) + '" height="' + (h - 16) + '" rx="10"/>', t.KP(o(0, 0, nows[i]))); }).join('');
  };

  S[2] = function () {
    var s = t.person(VIC, 170, 262, 1.7, { on: 0, now: ['1@victor'] }, {}) + t.tag('Victor', 170, 318, { on: 0, now: ['1@victor'] });
    s += u.file(300, 104, 884, 'The project', [['billing.py', { on: 1, now: [], wait: '@code' }], ['AGENTS.md                  # house rules', { on: 2, now: ['2@rules'], wait: '@agents' }], ['skills/money/SKILL.md      # how we handle money', { on: 4, now: ['4@skill'], wait: '@skill' }], ['tests/', { on: 1, wait: '@code' }]], { on: 0 });
    s += t.paper(X, 366, 532, 150, 'AGENTS.md', TEAL, { on: 2, now: ['2@agents'], wait: '@agents' }) + t.txt(X + 26, 460, '# House rules', { on: 2, now: [], wait: '@rules' }) + t.txt(X + 26, 498, '- Write short and simple code.', { on: 3, now: [], wait: '@write' }) + t.ltag('Loaded each time', X, 552, { on: 2, now: ['2@each'], wait: '@loads' });
    s += t.paper(652, 366, 532, 150, 'SKILL.md', PLUM, { on: 4, now: ['4@skill'], wait: '@skill' }) + t.txt(678, 460, 'How we handle amounts of money', { on: 4, now: [], wait: '@explains' }) + t.txt(678, 498, '- Round half a cent up.', { on: 5, now: [], wait: '@round' }) + t.ltag('Loaded when the task needs it', 652, 552, { on: 5, now: ['5@needs'], wait: '@loads' });
    s += t.tag('Tokens in each call: do they help?', 640, 612, { on: 6, now: ['6@tokens', '6@help'], wait: '@tokens' });
    return { s: s, dy: 0 };
  };
  S[3] = function () {
    var s = '', K2 = { x: 936, y: 360, f: 1.4, U: 104, V: 66 }, c = t.at(K2, -82, 50, 33.4), f = t.at(K2, -2, 50, 33.4), z = t.at(N, -34, 24, 62);
    c[1] -= 16; f[1] -= 26;
    s += t.room('Bedroom', N, o(0)) + t.thing('BigBed', N, 4, 24, o(0, 0, ['1@victor'], '3@slept'), { who: Object.assign({}, VIC, { pose: 'sad' }) }, 0, 62);
    s += t.lampOff(N, o(3, '@slept')) + t.thing('BigBed', N, 4, 24, o(3, '@slept', ['3@slept', '4@night']), { sleep: 1 }, 0, 62);
    s += part([[0, 0, 26], [22, -24, 32], [48, -52, 40]].map(function (q) { return '<text x="' + (z[0] + q[0]) + '" y="' + (z[1] + q[1]) + '" style="font-weight:700;font-size:' + q[2] + 'px;fill:#4D659A">z</text>'; }).join(''), KP(o(3, L(3, '@slept') + 400)));
    s += t.tag('Victor sleeps badly', 368, 612, o(1, '@slept', ['1@badly'], '3@slept')) + t.tag('One good night', 368, 612, o(3, '@slept', ['3@well', '4@night']));
    s += t.room('HomeKitchen', K2, o(0)) + t.cup(c[0], c[1], 1.5, o(2, '@coffee', ['2@coffee', '4@coffee'])) + t.cut(c[0] + 26, c[1] + 12, o(2, L(2, '@coffee') + 300)) + t.fone(f[0], f[1], 1.5, o(2, '@phone', ['2@phone', '3@phone']));
    s += part(label(790, 556, 'No coffee', [c[0] - 14, c[1] + 24]), o(2, '@coffee', ['2@coffee', '4@coffee'])) + part(label(1040, 556, 'Phone in the kitchen', [f[0], f[1] + 28]), o(2, '@phone', ['2@phone', '3@phone'])) + t.tag('Which one helped?', 936, 612, o(4, '@perhaps', ['4@perhaps']));
    return { s: s, dy: 2 };
  };
  S[4] = function () {
    var s = '', gw = 210, h = 180, y0 = 112, c = function (i) { return [X + 142 + gw * (i % 2 + .5), y0 + 62 + h * ((i > 1 ? 1 : 0) + .5)]; }, D = [['1@change'], ['1@coffee'], ['1@phone'], ['1@both']], TT = ['no change', 'no coffee', 'no phone', 'both'], Y = 720, V = 464;
    s += GRID(X, y0, gw, h, '', ['coffee as before', 'no coffee'], ['phone|in bed', 'phone|away'], [o(1, 0, []), o(1, 0, [])], D);
    s += [0, 1, 2, 3].map(function (i) { var p = c(i), W2 = [L(1, '@change'), L(1, '@coffee'), L(1, '@phone'), L(1, '@both')][i]; return t.cup(p[0] - 44, p[1] - 22, 1.35, o(1, W2)) + t.fone(p[0] + 44, p[1] - 22, 1.35, o(1, W2)) + (i % 2 ? t.cut(p[0] - 44, p[1] - 22, o(1, W2)) : '') + (i > 1 ? t.cut(p[0] + 44, p[1] - 22, o(1, W2)) : '') + t.txt(p[0], p[1] + 54, TT[i], o(1, W2), { a: 'middle', s: t.bold }); }).join('');
    s += t.tag('Each kind, on several nights', 366, 598, o(2, '@repeats', ['2@repeats'])) + t.paper(Y, y0, V, 380, 'The notebook of Victor', TEAL, o(3, '@morning', ['3@notebook'])) + [['Night 1', 'no coffee', 'good'], ['Night 2', 'no change', 'bad'], ['Night 3', 'both', 'good'], ['Night 4', 'no coffee', 'bad'], ['Night 5', 'no phone', 'good']].map(function (q, i) { var y = 212 + i * 52, w8 = L(3, '@writes') + i * 220; return t.txt(Y + 26, y, q[0], o(3, w8), B) + t.txt(Y + 146, y, q[1], o(3, w8)) + t.txt(Y + 330, y, q[2], o(3, w8)); }).join('') + t.note(Y, 532, 'Example nights', o(3, '@writes'));
    return { s: s };
  };
  S[5] = function () {
    var s = t.txt(236, 136, 'The nights', { on: 0 }, B) + t.txt(746, 136, 'The agent', { on: 0 }, B);
    [['Coffee, and phone', 'House rules, and skill', 'doc', 1, '@coffee', '@files', function (y) { return t.cup(146, y - 4, .8, { on: 1, wait: '@coffee' }) + t.fone(186, y - 6, .8, { on: 1, wait: '@phone' }); }], ['One night', 'One trial', 'code', 1, '@night', '@trial', function (y) { return part(draw('Figure', 160, y + 22, .9, VIC), KP({ on: 1, wait: '@night' })); }], ['The notebook', 'The record of each trial', 'data', 2, '@notebook', '@record', function (y) { return part('<rect x="138" y="' + (y - 26) + '" width="44" height="54" rx="5" fill="#fff" stroke="#8FA0BE" stroke-width="1.8"/><path d="M146,' + (y - 12) + ' h28 M146,' + y + ' h28 M146,' + (y + 12) + ' h18" stroke="#5E9698" stroke-width="3.2" stroke-linecap="round"/>', KP({ on: 2, wait: '@notebook' })); }]].forEach(function (q, i) {
      var y = 204 + i * 104; s += q[6](y) + part('<rect class="hl" x="222" y="' + (y - 28) + '" width="300" height="56" rx="10"/>' + text(236, y + 8, q[0]), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + t.right(540, 676, y, { on: q[3], wait: q[5] }) + t.box(696, y, 460, q[2], q[1], { on: q[3], now: [q[3] + q[5]], wait: q[5] });
    });
    s += u.duo(X, 504, 520, 'Victor', 'He feels how he slept', { on: 3, now: ['3@feels'], wait: '@victor' }, GREEN, { on: 3, wait: '@feels' }) + u.duo(X + 568, 504, 520, 'The code of an agent', 'It needs a test', { on: 3, now: ['3@test'], wait: '@code' }, NAVY, { on: 3, wait: '@needs' });
    return { s: s, dy: 0 };
  };

  S[7] = function () {
    var K = C.k, F = C.f, Q = C.s, s = t.txt(X, 134, 'Six small tasks', { on: 1, wait: '@six' }, B) + ['late-fee', 'tax', 'split', 'validate', 'format', 'parse-due'].map(function (q, i) { return t.chip(X + (i % 6) * 183, 152, 172, q, 'q', { on: 1, now: i ? [] : ['2@late'], wait: L(1, '@six') + i * 110 }, { h: 46, mid: 1 }); }).join('');
    s += u.duo(X, 222, W, 'The task', 'late_fee() must charge 2% of the amount.', { on: 2, now: ['2@task', '3@say'], wait: '@task' }, NAVY, { on: 2, wait: '@charge' });
    s += u.file(X, 344, 640, 'tests/test_billing.py', [[K('def') + ' ' + F('test_it') + '():', { on: 4, now: [], wait: '@hidden' }], ['    ' + K('assert') + ' late_fee(' + C.n('8425') + ') == ' + C.n('169'), { on: 4, now: ['4@answer', '6@passes'], wait: '@right' }]], { on: 4, now: ['5@test'], wait: 0 }, 'hidden, shorter here');
    s += u.duo(760, 344, 424, '2% of 8425 = 168.5 cents', 'Round it up: 169, and not 168', { on: 3, now: ['3@half', '4@round'], wait: '@half' }, GREEN, { on: 4, wait: '@round' }) + part(text(784, 417, 'Half a cent: up or down?', { c: 'k' }), KP({ on: 3, off: '4@round', wait: '@half' })) + t.tag('How to round? Nobody says it', 972, 482, { on: 3, now: ['3@round'], wait: '@round' });
    s += u.duo(X, 534, 520, 'The agent', 'It never sees the test', { on: 5, now: ['5@never'], wait: '@agent' }, '#8793AC') + u.duo(X + 568, 534, 520, 'A success', 'The hidden test passes', { on: 6, now: ['6@success'], wait: '@trial' }, GREEN);
    return { s: s, dy: -2 };
  };

  S[9] = function () {
    var ln = function (h) { return '{' + C.s('"task"') + ': ' + C.s('"tax"') + ', ' + C.s('"condition"') + ': ' + C.s('"skill"') + ', ' + C.s('"model"') + ': ' + C.s('"qwen3.5:4b"') + ', ' + C.s('"success"') + ': ' + C.k('true'); };
    var s = t.paper(X, 108, 520, 150, 'SKILL.md, before', PLUM, { on: 1, now: [], wait: 0 }) + t.txt(X + 26, 196, '- Use Decimal for a rate,', { on: 1, wait: 0 }) + t.txt(X + 26, 232, '  and round half up to the cent.', { on: 1, wait: 0 }) + t.paper(X + 568, 108, 520, 150, 'SKILL.md, after', PLUM, { on: 1, now: ['1@improves', '2@another'], wait: '@improves' }) + t.txt(X + 594, 196, '- Use Decimal for a rate,', { on: 1, wait: '@sentence' }) + t.txt(X + 594, 232, '  and round half a cent up.', { on: 1, wait: '@sentence' }) + t.right(622, 658, 184, { on: 1, wait: '@improves' });
    s += t.tag('The same name, another text', 640, 290, { on: 2, now: ['2@name'], wait: '@name' });
    s += u.file(X, 326, W, 'trials.jsonl', [[ln(), { on: 3, now: ['3@line'], wait: '@line' }], [' ' + C.s('"loaded"') + ': {' + C.s('"SKILL.md"') + ': ' + C.s('"37bc55cb572f"') + '}}', { on: 4, now: ['4@hash'], wait: '@hash' }], [ln(), { on: 5, now: [], wait: '@changed' }], [' ' + C.s('"loaded"') + ': {' + C.s('"SKILL.md"') + ': ' + C.s('"a58463c4ca6f"') + '}}', { on: 5, now: ['5@new'], wait: '@changed' }]], { on: 3, wait: 0 }, 'shorter here');
    s += u.duo(X, 554, W, 'The hash', 'A short code, made from the text of the file', { on: 4, off: '5@letter', now: ['4@code'], wait: '@hash' }, NAVY, { on: 4, off: '5@letter', wait: '@short' }) + u.duo(X, 554, W, 'The hash', 'One changed letter in the file gives another code', { on: 5, now: ['5@letter'], wait: '@letter' }, NAVY);
    return { s: s, dy: -4 };
  };

  S[10] = function () {
    k.dir = 'bill-app';
    var R = [['no file', 5, 'slate', 2, '@no', '@succeed'], ['house rules', 3, 'sky', 3, '@rules', '@it'], ['skill', 11, 'sand', 4, '@skill', '@it'], ['both files', 13, 'mint', 4, '@both', '@files']], X0 = 330, U = 34, v = k.studio, P = function (x, y) { return { x: x, y: y, z: 0, rx: -10, ry: 0 }; }, Y = function (i) { return 378 + i * 56; }, bar = function (i) { return P(X0 + R[i][1] * U / 2, Y(i)); };
    var s = u.shell(X, 104, W, 5, 'Terminal: 6 tasks, 3 repeats, 4 settings (output shortened)', [['', { on: 1, wait: 0 }], ['none         5 of 18', { on: 2, now: ['2@no'], wait: '@no' }], ['rules        3 of 18', { on: 3, now: ['3@rules'], wait: '@rules' }], ['skill       11 of 18', { on: 4, now: ['4@skill'], wait: '@skill' }], ['both        13 of 18', { on: 4, now: ['4@both'], wait: '@both' }]], { on: 1, wait: 0 }) + w.typ('ty10', X + 12, 172, W - 24, '$ uv run python -m coder.local_trials', { on: 1, now: ['1@starts'], wait: 0 }, L(1, '@starts', 0), 45);
    s += R.map(function (r, i) { return t.txt(X, Y(i) + 8, r[0], { on: r[3], wait: r[4] }, B) + t.rect2(X0, Y(i) - 21, 18 * U, 42, { on: r[3], wait: r[4] }) + t.txt(X0 + 18 * U + 24, Y(i) + 8, r[1] + ' of 18', { on: r[3], wait: r[5] }, B); }).join('') + v.scene(R.map(function (r, i) { return v.solid('t0b' + i, '', r[1] * U, 42, r[2], { d: 32, r: 10 }); }).join(''), { on: 1 }, 't0cam', [2600, '50% 60%']);
    s += t.tag('Best, or luck?', 640, 598, { on: 5, now: ['5@luck'], wait: '@luck' }) + t.note(X, 602, 'Real runs, qwen3.5:4b', { on: 1, wait: '@starts' });
    var ac = {}; R.forEach(function (r, i) { var f = ac[r[3]]; ac[r[3]] = function () { if (f) f(); v.move('t0b' + i, true, v.slide(bar(i), u.T(r[3], r[4], 0), 760, -200)); }; });
    return k.typed({ s: s, dy: 0, go: u.stage(R.map(function (r, i) { return ['t0b' + i, u.up(r[3], bar(i))]; }), ac, 5) }, 5);
  };

  S[15] = function () {
    var K = C.k, F = C.f, Q = C.s, N = C.n, s = u.file(X, 104, W, 'late_fee(), with no file', [[K('return') + ' ' + F('int') + '(amount_cents * ' + N('0.02') + ')', { on: 1, now: ['2@cuts', '2@looks'], wait: '@opens' }]], { on: 0, wait: 0 }) + t.tag('168: wrong', 1080, 181, { on: 2, now: ['2@fee'], wait: '@fee' });
    s += u.file(X, 236, W, 'late_fee(), with the skill', [['raw_fee = Decimal(amount_cents) * Decimal(' + Q('"0.02"') + ')', { on: 3, wait: '@skill' }], [K('return') + ' ' + F('int') + '(raw_fee.quantize(Decimal(' + Q('"1"') + '), rounding=ROUND_HALF_UP))', { on: 3, now: ['3@rounds'], wait: '@rounds' }]], { on: 3, wait: 0 }, 'shorter here') + t.tag('169: right', 1080, 313, { on: 3, now: ['3@up'], wait: '@up' });
    s += u.file(X, 402, W, 'late_fee(), with the skill, in another trial', [[K('if not') + ' (' + N('1') + ' <= amount_cents <= ' + N('1_000_000') + '):', { on: 4, now: ['4@refuses'], wait: '@refuses' }], ['    ' + K('raise') + ' ValueError(...)', { on: 4, now: ['4@zero'], wait: '@zero' }]], { on: 4, wait: 0 }) + t.tag('0: refused', 1080, 479, { on: 4, now: ['4@wrong'], wait: '@wrong' });
    s += t.box(X, 594, W, 'doc', 'SKILL.md: say where the limits of an amount count, and where not', { on: 5, now: ['5@line', '5@clearer'], wait: '@line' });
    return { s: s, dy: 0 };
  };

  S[16] = function () {
    var s = w.issue(X, 100, W, 444, 'Which file helps our agent?', 47, { on: 0 }, { by: 'victor', repo: 'bill-app / agents' }) + w.comment(X + 22, 246, W - 44, 'victor', [['The skill helps on these six tasks, with this model.', '24 of 36, against 8 of 36', { on: 2, now: ['2@skill'], wait: '@skill' }], ['House rules: no clear difference.', '16 of 36, against 16 of 36', { on: 3, now: ['3@clear'], wait: '@rules' }], ['Both files, or only the skill? This needs more trials.', '13 of 18, against 11 of 18', { on: 4, now: ['4@both'], wait: '@both' }]], { on: 1, wait: '@sentences' });
    s += u.duo(X + 22, 434, W - 44, 'Next: more repeats', 'Smaller ranges: do both files help more than one?', { on: 5, now: ['5@repeats', '5@answer'], wait: '@repeats' }, GREEN);
    return { s: s, dy: 14 };
  };

  S[18] = function () {
    return { s: u.qa([['Only a wrong word repaired?', 'The rules stay the same', 'No test', 'Go on with your work', 2, '@repair', 2, '@no'], ['Will other teams copy it?', 'They trust your word', 'Test it first', 'Each file alone, and both', 3, '@teams', 3, '@yes'], ['A new model, a new tool?', 'Or only a new version', 'Run the same test again', 'The old numbers are old', 4, '@new', 4, '@run']]), dy: 6 };
  };
  S[19] = function () {
    return { s: u.dd([['Test each file alone', 'Two changes hide the cause', 2, '@test'], ['Hide the test', 'The agent must not see it', 3, '@hide'], ['Show the range', 'Few trials can lie', 4, '@range']], [['Believe one good day', 'Each run is different', 5, '@believe'], ['Say worse too early', 'Do the ranges overlap?', 6, '@worse'], ['Keep a file that does not help', 'It costs tokens in each call', 7, '@keep']]), dy: 24 };
  };
})();
