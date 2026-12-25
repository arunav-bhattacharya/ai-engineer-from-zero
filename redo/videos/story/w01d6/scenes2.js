/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, g = k.gym, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, W6 = { s: 'font-weight:650' }, AFTER = k.AFTER;

  // step 8: pass@3 and pass^3
  S[8] = function () {
    var s = '', card = function (x, name, rule, ok, n, hit, b, w, col) {
      var i, o = part(k.paper(x, 262, 520, 316, name, col), { on: b, cls: 'keep', wait: w[0] }) + part(k.hi(x + 12, 354, 496) + text(x + 28, 362.2, rule), { on: b, now: [b + w[1]], cls: 'keep', wait: w[1] }) + part(g.box(x + 470, 354, ok), { on: b, cls: 'keep', wait: w[2] });
      for (i = 1; i <= 8; i++) o += part(text(x + 44 + (i - 1) * 56, 430, i, { a: 'middle', c: 'k' }) + g.box(x + 44 + (i - 1) * 56, 458, hit[i - 1]), { on: 5, cls: 'keep', wait: L(5, w[3], 0) + i * 70 });
      return o + part(k.hi(x + 12, 528, 496) + text(x + 28, 536.2, n + ' of 8 questions pass', W6), { on: 5, now: ['5' + w[3]].concat(ok ? [] : ['6@second']), cls: 'keep', wait: L(5, w[3], 0) + 700 }); };
    s += part(k.paper(96, 112, 1092, 118, 'Is there a fee when I pay by credit card?', NAVY), { on: 1, cls: 'keep', wait: 0 }) + part(text(124, 208, 'Three trials, new line', { c: 'k' }), { on: 1, cls: 'keep', wait: 0 });
    s += ['@right', '@wrong', '3@'].map(function (w, j) { return part(g.box(440 + j * 56, 200, AFTER[7][j]), { on: 1, cls: 'keep', wait: j === 2 ? L(1, '@wrong', 0) + 600 : w }); }).join('');
    s += part(label(1090, 200, 'Pass?'), { on: 2, off: 3, now: ['2@pass'], wait: '@pass' });
    s += card(96, 'pass@3', 'One right reply is enough', 1, 7, AFTER.map(function (a) { return a[0] || a[1] || a[2]; }), 3, ['@one', '@enough', '@passed', '@seven'], GREEN) + card(668, 'pass^3', 'Each reply must be right', 0, 6, AFTER.map(function (a) { return a[0] && a[1] && a[2]; }), 4, ['@must', '@each', '@failed', '@six'], BAD);
    s += part(label(0, 622, 'A customer asks one time', null, { left: 668, icon: 'chat' }), { on: 6, now: ['6@customer'], wait: '@customer' });
    return { s: s };
  };

  // step 9: one rate, two lines
  S[9] = function () {
    var s = '', X = function (n) { return 210 + (n - 1) * 76; }, Y = function (p) { return 560 - p * 4; }, P = 75, i, any = [], all = [], N;
    for (N = 1; N <= 10; N++) { any.push([X(N), Y(100 * (1 - Math.pow(.25, N)))]); all.push([X(N), Y(100 * Math.pow(.75, N))]); }
    var path = function (a) { return 'M' + a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L'); }, dot = function (p, c) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#fff" stroke="' + c + '" stroke-width="3"/>'; };
    s += part([0, 50, 100].map(function (p) { return '<path class="rule" d="M' + X(1) + ',' + Y(p) + ' H' + X(10) + '"/>' + text(X(1) - 22, Y(p) + 8, p + '%', { a: 'end', c: 'k' }); }).join('') + [1, 3, 10].map(function (n) { return text(X(n), 596, n, { a: 'middle', c: 'k' }); }).join('') + text(X(10) + 30, 596, 'throws', { c: 'k' }), { on: 1, cls: 'keep', wait: 0 });
    s += part([1, 1, 1, 0].map(function (o, j) { return g.box(300 + j * 44, 500, o); }).join(''), { on: 1, off: 2, cls: 'keep', wait: '@three' }) + part(dot(any[0], NAVY), { on: 1, cls: 'keep', wait: '@seventy' }) + part(label(282, Y(75), '75%'), { on: 1, off: 2, now: ['1@seventy'], wait: '@seventy' });
    s += part('<path d="' + path(any.slice(0, 3)) + '" fill="none" stroke="' + GREEN + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(any[2], GREEN), { on: 2, cls: 'keep draw', wait: '@least' }) + part(label(X(3) + 4, Y(98) - 34, '98%'), { on: 2, now: ['2@ninety'], wait: '@ninety' });
    s += part('<path d="' + path(all.slice(0, 3)) + '" fill="none" stroke="' + BAD + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(all[2], BAD), { on: 3, cls: 'keep draw', wait: '@all' }) + part(label(X(3) + 62, Y(42) - 22, '42%'), { on: 3, now: ['3@forty'], wait: '@forty' });
    s += part('<path d="' + path(any.slice(2)) + '" fill="none" stroke="' + GREEN + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(any[9], GREEN), { on: 4, cls: 'keep draw', wait: '@ten' }) + part('<path d="' + path(all.slice(2)) + '" fill="none" stroke="' + BAD + '" stroke-width="3.4" stroke-linecap="round"/>' + dot(all[9], BAD), { on: 4, cls: 'keep draw', wait: '@second' }) + part(label(X(10) - 34, Y(6) - 42, '6%'), { on: 4, now: ['4@six'], wait: '@six' });
    s += part(label(0, Y(100), 'At least one goes in', null, { left: X(10) + 26 }), { on: 2, now: ['2@least', '5@two', '6@counted'], wait: '@least' }) + part(label(0, Y(6), 'All go in', null, { left: X(10) + 26 }), { on: 3, now: ['3@all', '5@two', '6@counted'], wait: '@all' });
    s += part(k.note(1196, 636, 'Calculated: each throw goes in at 75%, and no throw changes the next one', 'end'), { on: 1, cls: 'keep', wait: '@seventy' });
    return { s: s };
  };

  // step 10: the film of each miss
  S[10] = function () {
    var s = '', t = L(2, '@films', 400), F = 812;
    s += k.gymBase({ off: 6, tom: ['3@tom'] }) + g.son(4, { on: 0, off: 6, now: ['3@son', '4@hand', '5@he'] }, 'throw') + g.cSon(4, { on: 0, off: 6, now: ['3@son', '5@he'] }) + g.ball('b10', { on: 1, off: 6, now: [] }) + g.mate({ on: 2, off: 6, now: ['2@player'], wait: '@player' }) + g.cMate({ on: 2, off: 6, now: ['2@player'], wait: '@player' });
    s += part(text(F, 182, 'Score', W6) + text(F + 90, 182, '16 of 24'), { on: 1, off: 3, cls: 'keep', wait: '@many' }) + part(label(0, 232, 'Why?', null, { left: F }), { on: 1, off: 3, now: ['1@why'], wait: '@why' });
    s += g.film(F, 112, { on: 3, off: 6, wait: '@watch' });
    s += [0, 1, 2].map(function (i) { return g.palm(F + 46 + i * 98, 356, 0, 'Miss ' + (i + 1), { on: 4, off: 6, wait: L(4, '@same', 0) + i * 260 }); }).join('') + part(label(0, 560, 'Same fault: the hand turns left', null, { left: F }), { on: 4, off: 6, now: ['4@turns'], wait: '@turns' });
    s += g.palm(F + 340, 356, 1, 'Practise', { on: 5, off: 6, wait: '@practise' });
    s += g.film(96, 206, { on: 6, wait: 0 }) + part(label(286, 460, 'Film of one throw'), { on: 6, now: ['6@film'], wait: '@film' }) + part(text(520, 330, '=', { a: 'middle', s: 'font-size:34px;font-weight:650' }), { on: 6, cls: 'keep', wait: '@record' });
    s += part(k.paper(566, 176, 622, 260, 'Record of one trial', NAVY), { on: 6, cls: 'keep', wait: '@record' }) + [['Question', 'Do students pay a lower late fee?', '@question'], ['Help text', 'Late fee: $25', '@help'], ['Reply', 'No, the late fee is always $25.', '@reply']].map(function (r, i) { var y = 276 + i * 54; return part(k.hi(578, y, 598) + text(594, y + 8.2, r[0], { c: 'k' }) + text(736, y + 8.2, r[1]), { on: 6, cls: 'keep', wait: r[2] }); }).join('');
    s += part(label(0, 486, 'Transcript', null, { left: 566 }), { on: 7, now: ['7@transcript'], wait: '@transcript' }) + part(label(0, 486, 'Trace', null, { left: 726 }), { on: 7, now: ['7@trace'], wait: '@trace' });
    return { s: s, go: { 1: function () { g.lie('b10'); }, 2: function (mv) { g.fly('b10', mv, [[4, 0]], [t], 1); }, 3: function () { g.lie('b10'); }, 4: function () { g.lie('b10'); }, 5: function () { g.lie('b10'); } } };
  };

  // step 11: a note for each miss
  S[11] = function () {
    var s = '', X = 96, W = 1092, R = [['No, the late fee is always $25.', 'made up a rule for students'], ['No, the late fee is $25 for all users.', 'made up a rule for students'], ['No, … the late fee is $25 for everyone.', 'made up a rule for students'], ['No, there is no fee mentioned for paying by credit card. …', 'made up a rule for credit cards']];
    var w = [[2, '@no', '@note'], [3, '@next', '@next+500'], [3, '@next+400', '@next+900'], [3, '@last', '@made']];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="290" rx="12"/>' + text(X + 28, 151, 'Wrong reply', W6) + text(X + 700, 151, 'Note', W6) + '<path class="rule" d="M' + X + ',172 H' + (X + W) + '"/>', { on: 1, cls: 'keep', wait: 0 });
    s += R.map(function (r, i) { var y = 204 + i * 56, at = function (q) { var m = q.split('+'); return L(w[i][0], m[0], +(m[1] || 0)); }; return part(k.hi(X + 10, y, W - 20) + text(X + 28, y + 8.2, r[0]), { on: 1, now: [w[i][0] + w[i][1].split('+')[0], '4@four'], cls: 'keep', wait: L(1, '@four', 0) + i * 250 }) + part(text(X + 700, y + 8.2, r[1], { c: 'badt' }), { on: w[i][0], cls: 'keep', wait: at(w[i][2]) }); }).join('');
    s += part(label(0, 446, 'Same fault: the help text has no answer, and the bot gives one', null, { left: X }), { on: 4, now: ['4@same'], wait: '@same' });
    s += part(label(0, 548, 'Read 30 real replies', null, { left: X }), { on: 5, now: ['5@thirty'], wait: '@thirty' }) + part(arrow('M344,548 H398', [410, 548], NAVY), { on: 5, cls: 'draw', wait: '@replies' }) + part(label(0, 548, 'A note for each miss', null, { left: 424 }), { on: 5, now: ['5@replies'], wait: '@replies' }) + part(arrow('M676,548 H730', [742, 548], NAVY), { on: 6, cls: 'draw', wait: '@only' }) + part(label(0, 548, 'Write the graders', null, { left: 756 }), { on: 6, now: ['6@graders'], wait: '@graders' });
    return { s: s };
  };

  // step 12: the fix, the same test, the same marks
  S[12] = function () {
    var s = '', X = 96, i, o = { off: 3 }, li = function (t, y, p) { return part(k.hi(X + 12, y, 796) + text(X + 28, y + 8.2, t), Object.assign({ cls: 'keep', off: 3 }, p)); };
    s += part(k.paper(X, 176, 820, 292, 'Instructions of the bot', '#84749B'), { on: 1, off: 3, cls: 'keep', wait: 0 }) + li('Use only the help text.', 268, { on: 1 }) + li('Not in the text? Say: I do not know.', 312, { on: 1 }) + li('Always give a short, clear answer.', 356, { on: 1 }) + li('But if the help text does not say it, answer only: I do not know.', 418, { on: 2, now: ['2@help'], wait: '@help' }) + part(label(1064, 418, 'Second line') + arrow('M986,418 H946', [930, 418], NAVY, { a: 180 }), { on: 1, off: 3, now: ['1@second', '2@help'], wait: '@second', cls: 'keep' });
    s += k.score({ sheet: { on: 3, off: 5, wait: 0 }, h1: 'New line', h2: 'Second line', row: { on: 3, off: 5 }, now: { 6: ['4@all'], 8: ['4@all'] }, B: AFTER, A: k.ALL, b: { on: 3, off: 5, wait: '@same', now: [] }, a: { on: 3, off: 5, wait: '@three', now: [] }, t1: '20 of 24', t2: '24 of 24', s1: { now: [] }, s2: { on: 4, now: ['4@twenty'], wait: '@all' } });
    s += part(label(0, 622, 'Still short', null, { left: X }) + arrow('M242,622 H286', [298, 622], NAVY) + text(314, 630.2, '“In 5 business days.”', {}), { on: 4, off: 5, now: [], cls: 'keep', wait: '@short' });
    s += g.room({ on: 5, wait: 0 }) + g.hoop({ on: 5, now: [], wait: 0 }) + g.tom({ on: 5, now: [], wait: 0 }) + g.cTom({ on: 5, now: [], wait: 0 }); for (i = 1; i <= 8; i++) s += g.mark(i, { on: 5, now: i === 8 ? ['5@corner', '6@marks'] : ['5@marks', '6@marks'], wait: 0 });
    s += g.son(8, { on: 5, now: ['5@son'], wait: 0 }, 'throw') + g.cSon(8, { on: 5, now: ['5@son'], wait: 0 }) + g.ball('b12', { on: 5, now: [], wait: 0 });
    s += part(k.paper(812, 112, 376, 190, 'Mark 8, the corner', NAVY), { on: 5, cls: 'keep', wait: '@same' }) + [['Last week', k.SHEET[8], 210, '@same'], ['This week', [1, 1, 0], 262, '@corner']].map(function (r) { return part(text(840, r[2] + 8.2, r[0]) + r[1].map(function (v, j) { return g.box(1006 + j * 52, r[2], v); }).join(''), { on: 5, cls: 'keep', wait: r[3] }); }).join('');
    s += part(label(0, 372, 'Same marks', null, { left: 812 }), { on: 6, now: ['6@marks'], wait: '@marks' }) + part(label(0, 432, 'Same questions', null, { left: 812, icon: 'chat' }), { on: 6, now: ['6@questions'], wait: '@questions' }) + part(text(812, 500, 'So you can compare', W6), { on: 6, cls: 'keep', wait: '@nobody' });
    return { s: s, go: { 5: function (mv) { g.fly('b12', mv, [[8, 1]], [L(5, '@throws', 200)], 1); }, 6: function () { g.lie('b12'); } } };
  };

  // step 13: code, a second model, a person; and for an agent the database
  S[13] = function () {
    var s = '', card = function (x, name, col, rows) { return part(k.paper(x, 112, 348, 470, name, col), Object.assign({ cls: 'keep', off: 5 }, rows.p)) + rows.pic + rows.t.map(function (r, i) { var y = 420 + i * 48; return part(k.hi(x + 12, y, 324) + text(x + 28, y + 8.2, r[0], r[2] ? { c: r[2] } : {}), { on: rows.p.on, off: 5, cls: 'keep', wait: r[1] }); }).join(''); };
    s += part('<clipPath id="cp13"><rect x="90" y="100" width="400" height="430"/></clipPath><g clip-path="url(#cp13)">' + k.draw('Hoop', 330, 660, 2.5) + '</g>', { on: 1, off: 2, now: [], cls: 'keep', wait: 0 }) + part(label(338, 548, 'The same in each gym'), { on: 1, off: 2, now: ['1@same'], wait: '@same' });
    s += part(k.paper(620, 220, 520, 150, 'Your rule', NAVY), { on: 1, off: 2, cls: 'keep', wait: '@words' }) + part('<text class="mono" x="648" y="330"><tspan fill="#067D17">"25"</tspan> <tspan fill="#0033B3">in</tspan> reply</text>', { on: 1, off: 2, cls: 'keep', wait: '@write' }) + part(label(880, 418, 'For words, you write it'), { on: 1, off: 2, now: ['1@write'], wait: '@write' });
    s += card(96, 'Code', NAVY, { p: { on: 2, wait: 0 }, pic: part(k.dev('chat', 270, 268, 1.35) + g.box(270, 352, 1), { on: 2, off: 5, cls: 'keep', wait: 0 }), t: [['The cheapest', '@cheapest'], ['Is the number there?', '@number'], ['Is the format right?', '@format']] });
    s += card(466, 'A second model', '#5E9698', { p: { on: 3, wait: 0 }, pic: part('<g transform="translate(640 268)">' + k.net('') + '</g>', { on: 3, off: 5, cls: 'keep', wait: 0 }), t: [['Judges the tone', '@tone'], ['Can be wrong', '@wrong', 'badt'], ['Check it with your grades', '@compare']] });
    s += card(836, 'A person', '#A06353', { p: { on: 4, wait: 0 }, pic: part(k.halo(1010, 344, 48, 22) + k.draw('Figure', 1010, 344, 1.9, Object.assign({ pose: 'carry', slip: 1 }, k.CAST.Tom)), { on: 4, off: 5, now: ['4@person'], cls: 'keep', wait: 0 }), t: [['Slow', '@slow', 'badt'], ['Finds new faults', '@finds']] });
    var C = k.chatPlace({ name: 'Tom', app: 'Bill app with an agent', x: 96, y: 150, w: 440, h: 380 });
    s += C.win({ on: 5, wait: 0 }) + C.q(218, ['Pay my bill on Friday.'], { on: 5, wait: 0 }) + C.a(292, ['Your payment is scheduled.'], { on: 5, now: ['5@words'], wait: '@your' }) + part(k.cross(142, 372) + text(168, 380.2, 'do not trust the words', { c: 'badt' }), { on: 5, cls: 'keep', wait: '@words' });
    s += part(arrow('M560,318 H686', [700, 318], NAVY) + label(626, 276, 'Look here'), { on: 6, now: ['6@look'], cls: 'draw', wait: '@look' }) + part('<rect class="sheet" x="716" y="206" width="472" height="226" rx="12"/>' + k.head(716, 206, 472, 'data', 'Database: payments', '#F6E9E5') + text(744, 304, 'Date', { c: 'k' }) + text(900, 304, 'Status', { c: 'k' }), { on: 6, cls: 'keep', wait: '@database' }) + part(k.hi(728, 360, 448) + text(744, 368.2, 'Friday') + text(900, 368.2, 'scheduled') + k.tick(1130, 360), { on: 6, now: ['6@really'], cls: 'keep', wait: '@payment' });
    return { s: s };
  };

  // step 14: the test of the viewer
  S[14] = function () {
    var s = '', X = 480, W = 708, i, Y = function (i) { return 260 + i * 62; }, item = function (n, y, t, b, w) { return part(k.hi(96, y, 340) + text(116, y + 8.2, n, { c: 'k' }) + text(146, y + 8.2, t), { on: b, now: [b + w], cls: 'keep', wait: w }); }, bar = function (x, y, w) { return '<rect x="' + x + '" y="' + (y - 7) + '" width="' + w + '" height="14" rx="7" fill="#DDE2EB"/>'; };
    s += item(1, 232, 'The same questions', 1, '@same') + item(2, 284, 'Some trials for each one', 1, '@times') + item(3, 336, 'A clear rule decides', 2, '@rule') + item(4, 388, 'Count for your user', 2, '@count') + item(5, 440, 'Read each miss', 3, '@read');
    s += part(k.paper(X, 112, W, 470, 'Test of your feature', NAVY) + text(X + 28, 212, 'Question', { c: 'k' }), { on: 4, cls: 'keep', wait: '@take' }) + part(text(X + 296, 212, 'A right reply has', { c: 'k' }), { on: 5, cls: 'keep', wait: '@right' }) + part(text(X + 540, 212, 'Before', { a: 'middle', c: 'k' }), { on: 6, cls: 'keep', wait: '@before' }) + part(text(X + 640, 212, 'After', { a: 'middle', c: 'k' }), { on: 6, cls: 'keep', wait: '@after' });
    for (i = 0; i < 5; i++) s += part(text(X + 28, Y(i) + 8.2, i + 1) + bar(X + 56, Y(i), [190, 150, 206, 170, 130][i]), { on: 4, cls: 'keep', wait: L(4, '@five', 0) + i * 160 }) + part(bar(X + 296, Y(i), [90, 120, 80, 140, 100][i]), { on: 5, cls: 'keep', wait: L(5, '@right', 0) + i * 140 }) + part('<rect x="' + (X + 525) + '" y="' + (Y(i) - 15) + '" width="30" height="30" rx="6" fill="#fff" stroke="#AEB8CB" stroke-width="1.5"/>', { on: 6, cls: 'keep', wait: L(6, '@before', 0) + i * 90 }) + part('<rect x="' + (X + 625) + '" y="' + (Y(i) - 15) + '" width="30" height="30" rx="6" fill="#fff" stroke="#AEB8CB" stroke-width="1.5"/>', { on: 6, cls: 'keep', wait: L(6, '@after', 0) + i * 90 });
    s += part(label(X + W / 2, 622, 'Five real questions are a start'), { on: 6, now: ['6@run'], wait: '@run' });
    return { s: s };
  };
})();
