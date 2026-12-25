/* Steps 10 to 18: the guess, the status, the quiet radio, three ends, two layers, fifteen calls, two errors, Quarkus, the rules. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, srv = t.srv, pill = t.pill, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', M = { a: 'middle' }, BIG = { s: 'font-size:34px;font-weight:650' };

  // step 10: the break, and three codes
  S[10] = function () {
    var s = '', y = 250, W = [['AutoPay', 270, 316], ['runs', 382, 316], ['automatically', 270, 364], ['at the', 270, 412], ['end of', 350, 412]];
    s += t.fig(t.MIA, 140, 420, 1.8, { on: 0, now: ['3@mia'] }, { pose: 'type' }, 'Mia') + t.phone(240, 108, 330, 480, { on: 0, now: ['3@reads'] }, [['me', ['When does', 'AutoPay run?'], 190, { on: 0 }]]) + W.map(function (q) { return pill(q[1], q[2], q[0], '#EEF0F4', { on: 0 }); }).join('') + t.tag('Nothing more', 406, 490, { on: 3, now: ['3@nothing'], wait: '@nothing' });
    s += srv(752, y, 'Your server', { on: 0 }) + t.net(1050, y - 6, 1, 'n10', { on: 0, now: ['2@model'] }, 'Model') + t.ar('M656,' + y + ' H596', [584, y], { on: 0 }, NAVY, { a: 180 }) + t.ar('M936,' + y + ' H860', [848, y], { on: 0, off: '2@breaks' }, NAVY, { a: 180 }) + part('<path d="M936,' + y + ' H910 M878,' + y + ' H850" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' + k.xmark(894, y), KP({ on: 2, wait: '@breaks' })) + t.tag('After 8 pieces', 846, 148, { on: 2, now: ['2@eight'], wait: '@eight' });
    s += t.sheet(640, 420, 544, 168, { on: 0, now: ['5@status'] }) + t.txt(664, 464, 'Which status code does the browser get?', { on: 1, wait: '@question' }, B) + [['200', 'success', 0], ['500', 'server error', 160], ['502', 'bad gateway', 340]].map(function (q) { return t.txt(664 + q[2], 516, q[0], { on: 4, wait: L(4, '@guess') + q[2] }, B) + t.txt(664 + q[2], 550, q[1], { on: 4, wait: L(4, '@guess') + q[2] }); }).join('');
    return { s: s };
  };

  // step 11: the order on the wire, the two logs
  S[11] = function () {
    var s = '', Y = 212, E = [['200', 116, '#E1ECE2'], ['start', 200, '#EEF0F4'], ['AutoPay', 298, '#DCE5F4'], ['runs', 424, '#DCE5F4'], ['...', 508, '#DCE5F4'], ['end of', 574, '#DCE5F4']];
    s += t.txt(96, 144, 'What goes out to Mia, from left to right', { on: 0 }, B) + t.sheet(96, Y - 40, 1088, 80, { on: 0, now: [] }, '#F6F8FC');
    s += E.map(function (q, i) { return pill(q[1], Y, q[0], q[2], { on: i ? 2 : 0, now: i ? [] : ['1@two', '2@status', '3@change'], wait: i ? L(2, '@before') + i * 160 : 0 }); }).join('') + part('<path d="M690,' + (Y - 28) + ' V' + (Y + 28) + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 6"/>', KP({ on: 3, wait: '@after' })) + t.tag('Too late to change', 214, 296, { on: 3, now: ['3@cannot'], wait: '@cannot' });
    s += pill(716, Y, 'error', '#F4E2DD', { on: 6, now: ['6@error', '7@event'], wait: '@event' }) + t.ar('M756,' + (Y + 32) + ' V276', [756, 288], { on: 7, wait: '@message' }, NAVY, { a: 90 }) + t.sheet(560, 300, 624, 124, { on: 5, wait: 0, now: ['5@inside', '7@message'] }) + t.txt(584, 372, 'A message inside the stream', { on: 5, off: 7, wait: '@inside' }) + t.txt(584, 344, 'The answer stopped early. Please retry.', { on: 7, wait: '@message' }, B) + t.txt(584, 392, 'request id', { on: 7, wait: '@id' }) + part(k.hi(700, 384, 194) + k.mono(714, 392, 'abe73532db54'), { cls: 'code keep', on: 7, now: ['7@id', '8@id'], wait: '@id' });
    s += t.paper(96, 466, 430, 150, 'Access log', '#8793AC', { on: 0, now: ['4@log'] }) + part(k.mono(120, 572, '/ask/stream  200'), { cls: 'code keep', on: 0, now: ['4@says'] }) + t.tag('No failure here', 418, 496, { on: 4, now: ['4@hides'], wait: '@hides' });
    s += t.paper(560, 466, 624, 150, 'Server log', RED, { on: 7, wait: '@request', now: ['8@log'] }) + t.txt(584, 572, 'request', { on: 7, wait: '@id' }) + part(k.hi(676, 564, 194) + k.mono(690, 572, 'abe73532db54'), { cls: 'code keep', on: 7, now: ['8@id', '8@find'], wait: '@id' }) + t.txt(888, 572, 'failed mid-stream', { on: 8, wait: '@failed' });
    s += t.fig(t.MIA, 1110, 598, 1.7, { on: 0, off: 7, now: [] }, {}) + part(k.msg(700, 480, ['AutoPay runs ...', 'end of'], { fill: '#F0EDE6' }).s, KP({ on: 0, off: 7 })) + t.txt(700, 596, 'The answer stops here', { on: 0, off: 7 }, B);
    return { s: s };
  };

  // step 12: the radio is quiet, the reporter comes back
  S[12] = function () {
    var s = t.home(390, 396, 1.62, { mia: ['1@mia', '3@mia'], radio: ['1@radio', '2@sound'] }), Z = 780, W = 404;
    var waves = '<g fill="none" stroke="C" stroke-width="3" stroke-linecap="round" transform="translate(' + (t.rad[0] - 48) + ' ' + (t.rad[1] - 24) + ')"><path d="M0,-8 q-9,12 0,24"/><path d="M-13,-15 q-15,19 0,38"/></g>';
    s += part(waves.replace('C', NAVY), KP({ on: 0, off: '2@stopped' })) + part(k.xmark(t.rad[0] - 62, t.rad[1] - 20), KP({ on: 2, off: '4@came', wait: '@stopped' })) + part(waves.replace('C', RED), KP({ on: 4, wait: '@told' })) + t.tag('Mia', 160, 616, { on: 0, now: ['1@mia', '3@mia'] });
    s += t.sheet(Z, 112, W, 214, { on: 0, now: ['2@match', '3@words'] }) + t.txt(Z + 24, 152, 'What she heard', { on: 0 }, B) + pill(Z + 24, 194, 'He has the ball ...', '#DCE5F4', { on: 0, now: ['3@words'] }) + pill(Z + 84, 242, 'He runs ...', '#DCE5F4', { on: 0, now: ['3@words'] }) + part('<rect x="' + (Z + 144) + '" y="270" width="120" height="38" rx="9" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 6"/>', KP({ on: 2, wait: '@stopped' })) + t.tag('Quiet', Z + 336, 289, { on: 2, now: ['2@stopped'], wait: '@stopped' });
    s += t.sheet(Z, 356, W, 236, { on: 0, now: ['4@reporter', '5@message'] }) + t.fig(t.REP, Z + 70, 554, 1.7, { on: 4, now: ['4@reporter'], wait: '@reporter' }, {}) + t.pic('MicStand', Z + 122, 566, 1.4, { on: 0 }, {}) + part(k.msg(Z + 172, 384, ['The line to the', 'stadium broke.'], { fill: '#F4E2DD' }).s, KP({ on: 4, wait: '@told' })) + t.tag('The error event', Z + 280, 536, { on: 5, now: ['5@event'], wait: '@error' });
    return { s: s };
  };

  // step 13: three ends
  S[13] = function () {
    var s = '', R = [['done', '#E1ECE2', 2, '@done', 'A good answer', '@good'], ['error', '#F4E2DD', 3, '@error', 'A failed answer', '@failed'], [null, '', 4, '@neither', 'Also a failure', '@failure']];
    s += t.txt(96, 146, 'How does the stream end?', { on: 0, now: [] }, B);
    s += R.map(function (q, i) { var y = 222 + i * 118, e = { on: q[2], now: [q[2] + q[3]], wait: q[3] }; return t.sheet(96, y - 48, 1088, 96, { on: 0, now: [q[2] + q[3]] }) + pill(120, y, '200', '#EEF0F4', { on: 0, now: ['5@two'] }) + pill(204, y, 'start', '#EEF0F4', { on: 0, now: ['5@started'] }) + pill(302, y, 'AutoPay', '#DCE5F4', { on: 0 }) + pill(428, y, 'runs', '#DCE5F4', { on: 0 }) + pill(512, y, '...', '#DCE5F4', { on: 0 }) + (q[0] ? pill(620, y, q[0], q[1], e) : part('<rect x="620" y="' + (y - 19) + '" width="112" height="38" rx="9" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 6"/>' + text(676, y + 7, 'nothing', M), KP(e))) + (i ? t.no(830, y, { on: q[2], wait: q[5] }) : t.ok(830, y, { on: q[2], wait: q[5] })) + t.txt(866, y + 8, q[4], { on: q[2], wait: q[5] }, B); }).join('');
    s += t.tag('200 says only: the stream started', 640, 578, { on: 5, now: ['5@says'], wait: '@says' });
    return { s: s };
  };

  // step 14: two layers round one busy model
  S[14] = function () {
    var s = '';
    s += t.fig(t.MIA, 150, 340, 1.8, { on: 0, now: [] }, { pose: 'type' }, 'Mia') + t.ar('M204,290 H252', [264, 290], { on: 0 });
    s += t.sheet(276, 112, 908, 420, { on: 0, now: ['5@tool'] }, '#F6F8FC') + t.txt(300, 152, 'Workflow tool, for example Temporal', { on: 5, wait: '@workflow' }, B) + t.sheet(510, 182, 650, 326, { on: 0, now: ['4@library'] }) + t.txt(534, 224, 'Client library of the model', { on: 4, wait: '@library' }, B) + t.net(1040, 364, 1.05, 'n14', { on: 0, now: ['1@model'] }, 'Model');
    s += t.tag('Busy: 529', 1040, 232, { on: 1, now: ['1@busy'], wait: '@busy' }) + [0, 1, 2].map(function (i) { var y = 292 + i * 54; return t.txt(546, y + 8, 'Try ' + (i + 1), { on: 4, wait: L(4, '@three') + i * 260 }) + t.ar('M620,' + y + ' H928', [940, y], { on: 4, wait: L(4, '@three') + i * 260 }); }).join('') + t.tag('A second try? Who makes it?', 730, 584, { on: 2, off: 4, now: ['2@second', '3@which'], wait: '@second' }) + t.tag('3 tries', 590, 460, { on: 4, now: ['4@three'], wait: '@three' });
    s += [0, 1, 2, 3, 4].map(function (i) { var y = 230 + i * 44; return t.txt(300, y + 8, 'Start ' + (i + 1), { on: 6, wait: L(6, '@five') + i * 130 }) + t.ar('M390,' + y + ' H478', [490, y], { on: 6, wait: L(6, '@five') + i * 130 }); }).join('') + t.tag('5 starts', 376, 470, { on: 6, now: ['6@five'], wait: '@five' });
    s += t.note(276, 584, 'In our test, a loop took the place of the workflow tool, and a small fake model answered.', { on: 6, wait: '@test' });
    return { s: s };
  };

  // step 15: fifteen calls, then five
  S[15] = function () {
    var s = '', X = 96, Z = 690, cell = function (x, y, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="62" height="44" rx="8" fill="' + c + '"/>', KP(o)); }, i, j;
    s += t.sheet(X, 112, 540, 400, { on: 0, now: ['2@fifteen'] }) + t.txt(X + 24, 152, 'Both layers try again', { on: 0 }, B);
    for (i = 0; i < 5; i++) { s += t.txt(X + 24, 214 + i * 56, 'Start ' + (i + 1), { on: 0 }); for (j = 0; j < 3; j++) s += cell(X + 130 + j * 76, 186 + i * 56, j ? '#E3B5A8' : RED, { on: 0, wait: 0 }); }
    s += t.txt(X + 384, 300, '5 × 3', { on: 1, wait: 0 }, BIG) + t.txt(X + 384, 346, '= 15 calls', { on: 1, wait: '@fifteen' }, B) + t.note(X + 24, 492, 'One question from Mia. Measured with a fake model', { on: 0 });
    s += t.sheet(Z, 112, 494, 400, { on: 3, wait: 0, now: ['3@one'] }) + t.txt(Z + 24, 152, 'One layer tries again', { on: 3, wait: '@one' }, B);
    for (i = 0; i < 5; i++) { s += t.txt(Z + 24, 214 + i * 56, 'Start ' + (i + 1), { on: 3, wait: '@layer' }) + cell(Z + 130, 186 + i * 56, GREEN, { on: 4, wait: L(4, '@leave') + i * 120 }); for (j = 1; j < 3; j++) s += part('<rect x="' + (Z + 131 + j * 76) + '" y="' + (187 + i * 56) + '" width="60" height="42" rx="8" fill="none" stroke="#C3CAD8" stroke-width="1.8" stroke-dasharray="6 5"/>', KP({ on: 4, wait: '@off' })); }
    s += t.txt(Z + 372, 300, '5 × 1', { on: 5, wait: '@only' }, BIG) + t.txt(Z + 372, 346, '= 5 calls', { on: 5, wait: '@five' }, B);
    s += part(k.mono(Z, 566, 'max_retries=0'), { cls: 'code keep', on: 4, wait: '@off' }) + t.txt(Z + 196, 566, 'in the library', { on: 4, wait: '@library' }) + part(k.mono(Z, 608, 'maximum_attempts=5'), { cls: 'code keep', on: 6, wait: '@limit' }) + t.txt(Z + 264, 608, 'in Temporal', { on: 6, wait: '@temporal' }) + t.tag('Fifteen calls to a busy model', X + 270, 558, { on: 2, now: ['2@fifteen'], wait: '@fifteen' }) + t.tag('Temporal: no limit by default', X + 270, 614, { on: 6, now: ['6@none'], wait: '@none' });
    s += t.fig(t.MIA, 937, 400, 2.4, { on: 0, off: 3, now: ['2@mia'] }, {}) + t.tag('Mia: one question', 937, 476, { on: 0, off: 3, now: ['2@question'] });
    return { s: s };
  };

  // step 16: two errors, two answers
  S[16] = function () {
    var s = '', half = function (x, code, name, now, w) { return t.sheet(x, 112, 520, 460, { on: 0, now: [now] }) + t.txt(x + 28, 172, code, { on: 1, wait: w }, BIG) + t.txt(x + 110, 170, name, { on: 1, wait: w }, B); };
    s += half(96, '529', 'The model is busy', '2@busy', '@error') + half(664, '413', 'The request is too large', '3@large', L(1, '@error') + 250);
    s += ['Try 1', 'Try 2'].map(function (q, i) { var y = 260 + i * 90; return t.txt(124, y + 8, q, { on: 2, wait: L(2, '@busy') + i * 500 }) + t.ar('M200,' + y + ' H330', [342, y], { on: 2, wait: L(2, '@busy') + i * 500 }) + (i ? t.ok(384, y, { on: 2, wait: '@second' }) + t.txt(412, y + 8, 'an answer', { on: 2, wait: '@second' }) : t.no(384, y, { on: 2, wait: L(2, '@busy') + 300 }) + t.txt(412, y + 8, 'busy', { on: 2, wait: L(2, '@busy') + 300 })); }).join('') + t.tag('Wait, and try again', 356, 500, { on: 2, now: ['2@worth'], wait: '@worth' });
    s += [0, 1, 2].map(function (i) { var y = 244 + i * 70; return t.txt(692, y + 8, 'Try ' + (i + 1), { on: 3, wait: L(3, '@fails') + i * 250 }) + t.ar('M768,' + y + ' H898', [910, y], { on: 3, wait: L(3, '@fails') + i * 250 }) + t.no(952, y, { on: 3, wait: L(3, '@fails') + 100 + i * 250 }) + t.txt(980, y + 8, 'too large', { on: 3, wait: L(3, '@fails') + 100 + i * 250 }); }).join('') + t.tag('Do not try again', 924, 500, { on: 3, now: ['3@fails'], wait: '@fails' }) + t.note(96, 612, 'Codes of the Claude API', { on: 0 });
    return { s: s };
  };

  // step 17: Quarkus
  S[17] = function () {
    var s = '', Y = 262, E = [['Auto', 416], ['Pay', 502], ['runs', 578], ['...', 662]];
    s += srv(178, Y, 'Quarkus', { on: 0, now: ['1@quarkus'] }) + t.fig(t.MIA, 1126, Y + 60, 1.8, { on: 0, now: ['8@mia'] }, { pose: 'type', flip: 1 }, 'Mia') + t.note(96, 612, 'From the documentation. We did not run it', { on: 2, wait: '@documentation' });
    s += t.sheet(290, Y - 72, 740, 144, { on: 4, wait: 0, now: ['4@stream'] }, '#F6F8FC') + t.txt(314, Y - 94, 'A stream of items (Multi)', { on: 4, wait: '@stream' }, B) + t.ar('M310,' + (Y + 46) + ' H992', [1004, Y + 46], { on: 3, wait: '@design' }) + pill(318, Y - 14, '200', '#EEF0F4', { on: 4, wait: '@returns' }) + E.map(function (q, i) { return pill(q[1], Y - 14, q[0], '#DCE5F4', { on: 4, now: ['6@part'], wait: L(4, '@items') + i * 160 }); }).join('');
    s += part('<path d="M740,' + (Y - 50) + ' V' + (Y + 24) + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="7 6"/>', KP({ on: 5, wait: '@fails' }));
    s += t.sheet(290, 424, 340, 140, { on: 5, wait: '@usual', now: ['5@handler'] }) + t.txt(314, 474, 'Usual error handler', { on: 5, wait: '@error' }, B) + t.txt(314, 516, 'does not run', { on: 5, wait: '@run' }) + t.no(590, 508, { on: 5, wait: '@run' });
    s += t.ar('M806,414 V' + (Y + 34), [806, Y + 22], { on: 8, wait: '@item' }, NAVY, { a: -90 }) + t.sheet(664, 424, 420, 140, { on: 7, wait: '@itself', now: ['7@catch'] }) + t.txt(688, 474, 'The stream catches the failure', { on: 7, wait: '@catch' }, B) + part(k.mono(688, 516, 'recoverWithItem(...)'), { cls: 'code keep', on: 7, wait: '@catch' }) + pill(766, Y - 14, 'error', '#F4E2DD', { on: 8, now: ['8@item', '8@error'], wait: '@item' });
    s += t.card(290, 430, 740, ['The same design in two frameworks', 'FastAPI: we ran it', 'Quarkus: only from the documentation'], { on: 0, off: 5, now: ['1@quarkus', '3@design'] }, '#5E9698');
    return { s: s };
  };

  // step 18: the four rules, then the lab
  S[18] = function () {
    var X = 440, W = 744, s = '', R = [['Stream for people. One object for services.', 2, '@stream', '@send'], ['Stop the model when the reader leaves.', 3, '@stop', '@leaves'], ['Report a failure inside the stream.', 4, '@report', '@status'], ['Let only one layer retry.', 5, '@one', '@retry']];
    s += part(k.msg(96, 130, ['When does AutoPay run?'], { fill: '#DCE5F4' }).s, KP({ on: 0 })) + t.fig(t.MIA, 230, 480, 2.6, { on: 0, now: ['1@mia'] }, { pose: 'type' }) + t.tag('Mia', 230, 550, { on: 0, now: ['1@mia'] });
    s += t.paper(X, 112, W, 336, 'Four rules', TEAL, { on: 0, now: ['1@rules'] }) + R.map(function (q, i) { var y = 224 + i * 60; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="52" rx="8"/><circle cx="' + (X + 46) + '" cy="' + (y - 8) + '" r="16" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.6"/>' + text(X + 46, y, String(i + 1), { a: 'middle', s: t.bold }) + text(X + 80, y, q[0]), KP({ on: q[1], now: [q[1] + q[2], q[1] + q[3]], wait: q[2] })); }).join('');
    s += t.card(X, 500, W, ['Now: the lab on the page', 'Cut a stream on purpose, and read what the client gets.'], { on: 6, now: ['6@lab', '7@cut'], wait: '@lab' }, NAVY);
    return { s: s };
  };
})();
