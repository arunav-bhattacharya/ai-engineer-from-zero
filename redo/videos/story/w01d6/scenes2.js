/* Steps 12 to 19: more tries, the full job in three questions, which grader, when to use an eval, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, g = k.gym, t = k.e6, w = k.work, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = t.KP, B = t.B, L = t.L, RED = '#C07F6E', TEAL = '#5E9698', BLUE = '#8DA3C4';
  var PX = 566, PW = 618, z = [0, 0];

  // step 12: one rate, two lines
  S[12] = function () {
    var s = '', X = function (n) { return 210 + (n - 1) * 76; }, Y = function (p) { return 560 - p * 4; }, ALL = '#4680DB', i, any = [], all = [], N;
    for (N = 1; N <= 10; N++) { any.push([X(N), Y(100 * (1 - Math.pow(.25, N)))]); all.push([X(N), Y(100 * Math.pow(.75, N))]); }
    var path = function (a) { return 'M' + a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L'); }, dot = function (p, c) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#fff" stroke="' + c + '" stroke-width="3"/>'; };
    s += part([0, 50, 100].map(function (p) { return '<path class="rule" d="M' + X(1) + ',' + Y(p) + ' H' + X(10) + '"/>' + text(X(1) - 22, Y(p) + 8, p + '%', { a: 'end', c: 'k' }); }).join('') + [1, 3, 10].map(function (n) { return text(X(n), 596, n, { a: 'middle', c: 'k' }); }).join('') + text(X(10) + 30, 596, 'tries', { c: 'k' }), { on: 1, cls: 'keep', wait: 0 });
    s += part(dot(any[0], NAVY), { on: 1, cls: 'keep', wait: '@one' }) + part(label(318, Y(75), 'One try: 75%'), { on: 1, off: 2, now: ['1@one'], wait: '@one' });
    s += part('<path d="' + path(any.slice(0, 3)) + '" fill="none" stroke="' + GREEN + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(any[2], GREEN), { on: 2, cls: 'keep draw', wait: '@least' }) + part(label(X(3) + 4, Y(98) - 34, '98%'), { on: 2, now: ['2@ninety'], wait: '@ninety' });
    s += part('<path d="' + path(all.slice(0, 3)) + '" fill="none" stroke="' + ALL + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(all[2], ALL), { on: 3, cls: 'keep draw', wait: '@all' }) + part(label(X(3) + 62, Y(42) - 22, '42%'), { on: 3, now: ['3@forty'], wait: '@forty' });
    s += part('<path d="' + path(any.slice(2)) + '" fill="none" stroke="' + GREEN + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(any[9], GREEN), { on: 5, cls: 'keep draw', wait: '@ten' }) + part('<path d="' + path(all.slice(2)) + '" fill="none" stroke="' + ALL + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(all[9], ALL), { on: 5, cls: 'keep draw', wait: '@second' }) + part(label(X(10) - 70, Y(100) - 34, 'almost 100%'), { on: 5, now: ['5@hundred'], wait: '@almost' }) + part(label(X(10) - 34, Y(6) - 42, '6%'), { on: 5, now: ['5@six'], wait: '@six' });
    s += part(label(0, Y(100), 'At least one is right', null, { left: X(10) + 26 }), { on: 2, now: ['2@least', '6@two', '7@counted'], wait: '@least' }) + part(label(0, Y(6), 'All are right', null, { left: X(10) + 26 }), { on: 3, now: ['3@all', '6@two', '7@counted'], wait: '@all' });
    // one more try: the green line goes up, the red line goes down
    s += w.ar('M420,' + (Y(75) + 0) + ' V' + (Y(98) + 26), [420, Y(98) + 14], { on: 4, off: 5, wait: '@right' }, GREEN, { a: -90 }) + part(label(0, Y(82), '+ 1 try: one more chance to be right', null, { left: 440 }), { on: 4, off: 5, now: ['4@right'], wait: '@right' }) + w.ar('M420,' + Y(38) + ' V' + (Y(16) - 12), [420, Y(16)], { on: 4, off: 5, wait: '@wrong' }, BAD, { a: 90 }) + part(label(0, Y(27), '+ 1 try: one more chance to be wrong', null, { left: 440 }), { on: 4, off: 5, now: ['4@wrong'], wait: '@wrong' });
    s += part(k.note(1184, 636, 'Calculated: each try is right at 75%, and no try changes the next one', 'end'), { on: 1, cls: 'keep', wait: '@one' });
    return { s: s };
  };

  // step 13: the check of the pull request is red
  S[13] = function () {
    k.dir = 'chat-bot';
    var s = t.list([{ now: ['2@break'], q: [2, '@break'], ans: [7, '@twenty'] }, {}, {}]), c = function (i, a, o, bad) { return w.cmd(PX + 12, 184 + i * 34, PW - 24, a, o, bad); };
    s += w.term(PX, 112, PW, 260, 'Terminal: the eval of the bot', { on: 0, now: ['3@runs'] }) + c(0, '$ uv run python eval.py', { on: 0, now: ['3@script', '4@command'] });
    s += c(1, '8 questions, 3 tries each', { on: 5, now: ['5@eight'], wait: '@eight' }) + c(2, 'old: 24 of 24 replies are right', { on: 6, now: ['6@old'], wait: '@all' }) + c(3, 'new: 20 of 24 replies are right', { on: 7, now: ['7@twenty'], wait: '@twenty' }, 1) + c(4, 'exit code 1', { on: 7, now: ['7@error'], wait: '@ends' }, 1);
    s += w.pr(PX, 396, PW, 182, 'One new line', 57, { on: 1, now: ['1@pull', '3@pull'], wait: '@pull' }) + w.row(PX, 482, PW, '“Always give a short, clear answer.”', '+ 1 line', { on: 1, now: ['1@new'], wait: '@new' }, w.G);
    s += part(text(PX + 24, 544, 'Check: eval') + text(PX + PW - 24, 544, 'runs', { a: 'end', c: 'k' }), KP({ on: 3, off: '8@red', wait: '@runs' })) + part('<rect class="hl hbad" x="' + (PX + 12) + '" y="513" width="' + (PW - 24) + '" height="44" rx="8"/>' + text(PX + 24, 544, 'Check: eval') + k.xmark(PX + PW - 104, 536) + text(PX + PW - 24, 544, 'failed', { a: 'end', c: 'badt' }), KP({ on: 8, now: ['8@red'], wait: '@red' }));
    s += part(label(0, 618, 'Not accepted', null, { left: PX }), { on: 8, now: ['8@accept'], wait: '@not' }) + w.note(PX + PW, 625, 'Real counts: small model, laptop', { on: 6, wait: '@old' }, 'end');
    s += w.ide(85, 456, 452, 152, 'workflows/eval.yml', { on: 4, off: 5, now: ['4@file'], wait: '@file' }, 'short form') + w.src(97, 532, 428, 1, C.p('on') + ': pull_request', { on: 4, off: 5, wait: '@project' }) + w.src(97, 570, 428, 2, C.p('run') + ': ' + C.s('uv run python eval.py'), { on: 4, off: 5, now: ['4@command'], wait: '@tells' });
    s += w.note(311, 632, 'One column: one question, three tries', { on: 5, off: '9@two', wait: '@tries' }, 'middle') + part(label(311, 620, 'Tried by hand: only these two'), { on: 9, now: ['9@two'], wait: '@two+350' });
    // the twenty-four replies as a wall: eight questions side by side, three tries each. The real results of the run
    var v = k.studio, d = k.d3, BD = [5, 13, 15, 21], TWO = [0, 8, 16, 4, 12, 20], UPP = function (q) { return A.at(q, { z: 20 }); }, A = d.grid('w11', 24, 8, 35, 45, BD), P = { x: 308, y: 524, rx: -12, ry: -11 };
    s += v.scene(A.html, { on: 0 }, 'w11s', d.CAM);
    return { s: s, dy: 6, go: d.go(9, function (n) { A.rest(P, function (q) { return n < 5 ? 0 : n < 6 ? 'off' : n < 7 || BD.indexOf(q) < 0 ? 'ok' : 'bad'; }); if (n > 8) TWO.forEach(function (q) { v.move('w11ok' + q, false, [[0, UPP(q)]]); }); }, {
      5: function () { var a = Math.max(L(5, '@eight', 0), 350); for (var q = 0; q < 24; q++) A.drop(1, q, 'off', a + (q % 8) * 60 + (2 - Math.floor(q / 8)) * 420); },
      6: function () { var a = L(6, '@all', 0); for (var q = 0; q < 24; q++) A.turn(1, q, 'off', 'ok', a + q * 32); },
      7: function () { var a = L(7, '@twenty', 0); BD.forEach(function (q, i) { A.turn(1, q, 'ok', 'bad', a + i * 220); }); },
      9: function () { var a = L(9, '@two', 0); TWO.forEach(function (q) { var b = a + (q % 8 ? 350 : 0), Z = A.at(q); v.move('w11ok' + q, true, [[0, Z], [b, Z, v.IO], [b + 420, UPP(q)]]); }); }
    }) };
  };

  // step 14: the record of one trial, and a note for each wrong reply
  S[14] = function () {
    var o = { q: z, ans: z }, s = t.list([o, { now: ['1@what'], q: [1, '@what'], ans: [6, '@fault'] }, {}]);
    s += w.paper(PX, 112, PW, 222, 'Record of one trial', NAVY, { on: 2, now: ['2@record'], wait: 0 }) + w.term(PX, 112, PW, 132, 'Terminal: the eval of the bot', { on: 0, off: 2, now: [] }) + w.cmd(PX + 12, 184, PW - 24, 'new: 20 of 24 replies are right', { on: 0, off: 2, now: ['1@score'] }, 1) + w.cmd(PX + 12, 218, PW - 24, 'exit code 1', { on: 0, off: 2 }, 1) + [['Question', 'Do students pay a lower late fee?', '@question'], ['Help text', 'Late fee: $25', '@help'], ['Reply', 'No, the late fee is always $25.', '@reply']].map(function (r, i) { var y = 208 + i * 48; return part(k.hi(PX + 12, y, PW - 24) + text(PX + 28, y + 8.2, r[0], { c: 'k' }) + text(PX + 156, y + 8.2, r[1]), KP({ on: i ? 3 : 2, now: ['3' + r[2]], wait: i ? r[2] : '@wrong' })); }).join('');
    s += part(label(0, 141, 'Transcript', null, { left: PX + 326 }), { on: 2, now: ['2@transcript'], wait: '@transcript' }) + part(label(0, 141, 'Trace', null, { left: PX + 498 }), { on: 2, now: ['2@trace'], wait: '@trace' });
    s += part('<rect class="sheet" x="' + PX + '" y="356" width="' + PW + '" height="222" rx="12"/>' + text(PX + 28, 392, 'Wrong reply', B) + text(PX + 300, 392, 'Note of Tom', B), KP({ on: 4, wait: '@writes' }));
    [['Students, trial 1', 'made up a rule', 5, '@three'], ['Students, trial 2', 'made up a rule', 5, '@three'], ['Students, trial 3', 'made up a rule', 5, '@three'], ['Credit card, trial 2', 'made up a rule', 5, '@one']].forEach(function (r, i) { var y = 430 + i * 38; s += part(text(PX + 28, y, r[0]), KP({ on: 4, wait: L(4, '@four') + i * 200 })) + part(text(PX + 300, y, r[1], { c: 'badt' }), KP({ on: 5, wait: L(5, r[3]) + (i % 3) * 200 })); });
    s += part(label(0, 618, 'Same fault: no answer in the text, but the bot gives one', null, { left: PX }), { on: 6, now: ['6@same'], wait: '@same' });
    s += t.duo(85, 470, 452, 'The score says how many', 'The record says why', { on: 1, now: ['1@score'], wait: '@score' }, BLUE, { on: 2, wait: '@record' });
    return { s: s, dy: 6 };
  };

  // step 15: the second line, the same test, the green check
  S[15] = function () {
    k.dir = 'chat-bot';
    var o = { q: z, ans: z }, s = t.list([o, o, { now: ['1@how'], q: [1, '@how'], ans: [5, '@all'] }]), l = function (i, m, a, q, d) { return w.src(PX + 12, 186 + i * 34, PW - 24, m, a, q, d); };
    s += w.ide(PX, 112, PW, 232, 'instructions.txt', { on: 0, now: ['2@instructions'] }, 'the chat bot') + l(0, 1, 'Use only the help text.', { on: 0 }) + l(1, 2, 'Not in the text? Say: I do not know.', { on: 0 }) + l(2, 3, 'Always give a short, clear answer.', { on: 0 }) + l(3, 4, 'But if the help text does not say it,', { on: 2, now: ['2@second', 3], wait: '@second' }, 'add') + l(4, ' ', 'answer only: I do not know.', { on: 2, now: ['2@second', 3], wait: '@second' }, 'add');
    s += w.term(PX, 366, PW, 128, 'Terminal', { on: 4, now: ['4@run'], wait: '@same' }) + w.typ('ty15', PX + 12, 432, PW - 24, '$ uv run python eval.py', { on: 4, wait: '@same' }, L(4, '@same', 0) + 350, 45) + w.cmd(PX + 12, 466, PW - 24, '24 of 24 replies are right', { on: 5, now: ['5@all'], wait: '@all' });
    s += part('<rect class="hl" x="' + (PX - 6) + '" y="510" width="' + (PW + 12) + '" height="76" rx="13"/><rect class="sheet" x="' + PX + '" y="516" width="' + PW + '" height="64" rx="10"/>' + k.icon('github', PX + 32, 548) + text(PX + 58, 556, 'Pull request, check: eval') + k.tick(PX + PW - 120, 548) + text(PX + PW - 24, 556, 'passed', { a: 'end', s: 'font-weight:650;fill:#4C7A57' }), KP({ on: 6, now: ['6@check'], wait: '@check' }));
    s += part(label(0, 618, 'Accepted', null, { left: PX }), { on: 6, now: ['6@accepts'], wait: '@accepts' }) + w.note(PX + PW, 625, 'Real counts: small model, laptop', { on: 5, wait: '@all' }, 'end');
    s += t.duo(85, 450, 452, 'Still short', '“In 5 business days.”', { on: 5, off: '7@question', now: ['5@short'], wait: '@still' }, GREEN) + t.duo(85, 450, 452, 'It stays in the list', 'Do students pay a lower late fee?', { on: 7, now: ['7@stays'], wait: '@question' }, GREEN);
    return k.typed({ s: s, dy: 6 }, 7);
  };

  // step 16: what you check, the grader, its limit
  S[16] = function () {
    var s = '', X = 85, W = 1099, Y = 112, H = 102, c = [113, 520, 806], R = [['A number, a word, a format', 'Code', 'It sees only a fixed rule', 'source', 2, '@number', '@code', '@fast'], ['The tone of a reply', 'A second model', 'It can be wrong: compare it', 'llm', 3, '@tone', '@second', '@wrong'], ['A new kind of fault', 'A person', 'Slow', 'person', 5, '@new', '@person', '@slow'], ['An action, such as a payment', 'The database', 'Do not trust the reply', 'database', 6, '@agents', '8@database', '7@trust']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (58 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 58) + ' h' + W + '"/>' + text(c[0], Y + 38, 'What do you check?', B) + text(c[1], Y + 38, 'The grader', B) + text(c[2], Y + 38, 'Its limit', B), KP({ on: 0 }));
    var at = function (b, q) { var m = String(q).match(/^(\d+)(@.*)$/); return m ? [+m[1], m[2]] : [b, q]; };
    R.forEach(function (r, i) { var y = Y + 58 + i * H, a = at(r[4], r[6]), d = at(r[4], r[7]);
      if (i) s += part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 20) + '" width="390" height="62" rx="9"/>' + text(c[0], y + 59, r[0]), KP({ on: 1, now: [r[4] + r[5]], wait: L(1, '@what') + i * 300 })) + part('<rect class="hl" x="' + (c[1] - 18) + '" y="' + (y + 20) + '" width="270" height="62" rx="9"/>' + k.icon(r[3], c[1] + 14, y + 51) + text(c[1] + 42, y + 59, r[1], B), KP({ on: a[0], now: [a[0] + a[1]], wait: a[1] })) + part(text(c[2], y + 59, r[2], { c: 'k' }), KP({ on: d[0], wait: d[1] })); });
    s += part(label(0, 618, 'First compare its grades with your own', null, { left: 502 }), { on: 4, now: ['4@compare'], wait: '@compare' });
    return { s: s, dy: 4 };
  };

  // step 17: three questions, each with its answer
  S[17] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [112, 256, 400];
    [['Do you only try an idea?', 'Nobody else uses it', 'Some questions by hand', 'Read the replies yourself', 2, '@idea', '@few', '@read', GREEN], ['Is the output always the same?', 'Normal code, no model', 'A normal test', 'One right result to compare', 3, '@same', '@normal', '@enough', GREEN], ['Do others use it, and it changes?', 'A chat bot in your app', 'An eval', 'The same questions each time', 4, '@people', '@eval', '@eval', NAVY]].forEach(function (r, i) {
      var y = Y[i], b = i ? 1 : 0, g2 = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += t.num(112, y + 47, i + 1, { on: b, now: [], wait: i * 500 }) + t.duo(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 500 }, BLUE, { on: b, wait: i * 500 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g2, r[8]) + t.duo(RX, y, RW, r[2], r[3], g2, r[8], { on: r[4], wait: r[7] });
    });
    s += part(text(146, 580, 'Run it for:', B), KP({ on: 5, wait: '@run' })) + [['New instructions', '@instruction', 300], ['A new model', '@model', 526], ['A new help text', '@text', 712]].map(function (q) { return part(label(0, 572, q[0], null, { left: q[2] }), { on: 5, now: ['5' + q[1]], wait: q[1] }); }).join('');
    return { s: s, dy: 14 };
  };

  // step 18: two columns. Each rule has its reason under it
  S[18] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Start with real faults', 'Your users found them for you', 2, '@take', '@users'], ['Ask what the text cannot answer', 'There the bot invents one', 3, '@add', '@invents'], ['Read 30 replies, then write graders', 'Then you know what to look for', 4, '@read', '@know']]],
      ['Do not', '#F6E9E3', [['Trust two good replies', 'They can be luck', 5, '@trust', '@luck'], ['Compare full sentences', 'A right reply can use other words', 6, '@compare', '@other'], ['Show a score alone', 'Say how many tries, and how you count', 7, '@show', '@say']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 6 };
  };

  // step 19: the loop, and the thing for the project of the viewer
  S[19] = function () {
    var s = '', H = 112, box = function (x, y, W, a, b, ic, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" rx="11"' + (c ? ' style="stroke:' + c + '"' : '') + '/>' + k.icon(ic, x + W / 2, y + 26, 1.1) + text(x + W / 2, y + 66, a, { a: 'middle', s: w.bold }) + text(x + W / 2, y + 96, b, { a: 'middle', c: 'k' }), KP(o)); };
    s += box(85, 116, 200, 'A change', 'Pull request', 'github', { on: 0, now: ['2@change'] }) + box(345, 116, 230, 'Same questions', '3 tries each', 'question', { on: 1, now: ['2@questions', '5@same'], wait: 200 }) + box(635, 116, 200, 'Grader', 'Pass or fail', 'test', { on: 1, now: ['3@grader'], wait: 500 });
    s += w.ar('M289,172 H331', [343, 172], { on: 2, now: [], wait: '@change' }) + w.ar('M579,172 H621', [633, 172], { on: 3, now: [], wait: '@grader' });
    s += box(944, 116, 240, 'All pass', 'It goes live', 'message', { on: 4, now: ['4@green'], wait: '@green' }, GREEN) + box(635, 292, 200, 'A reply fails', 'Read the record', 'trace', { on: 4, now: ['4@red'], wait: '@red' }, BAD) + box(345, 292, 230, 'Repair', 'Then run it again', 'prompt', { on: 4, now: ['4@repair'], wait: '@repair' });
    s += w.ar('M839,172 H930', [942, 172], { on: 4, now: [], wait: '@green' }, GREEN) + w.ar('M735,232 V276', [735, 288], { on: 4, now: [], wait: '@red' }, BAD, { a: 90 }) + w.ar('M631,348 H591', [579, 348], { on: 4, now: [], wait: '@repair' }, NAVY, { a: 180 }) + w.ar('M460,288 V246', [460, 234], { on: 4, now: ['4@again'], wait: '@run' }, NAVY, { a: -90 });
    s += part(label(0, 348, 'One answer can be luck', null, { right: 1184 }), { on: 5, now: ['5@luck'], wait: '@luck' });
    s += w.who('Tom', 150, 570, 1.25, { on: 0, now: [] }) + part(k.paper(246, 440, 938, 196, 'Your turn', NAVY), KP({ on: 6, wait: '@take' }));
    [['1', 'Pick one feature', 'that you test by hand', 6, '@feature'], ['2', 'Write five questions', 'each with its rule', 7, '@write'], ['3', 'Run them two times', 'before and after', 8, '@run']].forEach(function (q, i) { var x = 284 + i * 300; s += t.num(x, 540, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="512" width="270" height="90" rx="9"/>' + text(x + 28, 548, q[1], B) + text(x + 28, 584, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    return { s: s, dy: 2 };
  };
})();
