/* Steps 1 to 9: the wrong source, the wall of answers, the check in code, three graders, the fair, the rules, the end result, one check for one rule. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, V = k.CAST.Victor, tok = k.tok, BADT = 'font-weight:650;fill:#8E4636', OKT = 'font-weight:650;fill:#4C7A57';
  var src = function (x, y, n, s, o) { return k.part(t.hl(x, y, 380, 62) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="380" height="62" rx="10"/>' + k.page(x + 34, y + 31, .78) + k.text(x + 66, y + 39, '[' + n + ']', t.B) + k.text(x + 116, y + 39, s), t.KP(o)); };

  // step 1: the answer names source five, and the search sent four
  S[1] = function () {
    var s = t.person(V, 160, 470, 1.5, { on: 0, now: ['1@victor'] }, { pose: 'phone' }, 'Victor') + t.win(290, 112, 420, 470, 'Help bot', 'chat', { on: 0, now: ['1@bot'] });
    s += k.part(k.msg(0, 190, ['What is the late fee?'], { right: 694 }).s, { on: 0, cls: 'keep' }) + t.answer(306, 270, ['The late fee is $30 [5].'], { on: 2, now: ['2@fee'], wait: '@answer' });
    s += k.part('<rect x="530" y="277" width="40" height="34" rx="8" fill="none" stroke="' + RED + '" stroke-width="3"/>', { on: 2, cls: 'keep', wait: '@source' }) + t.tag('Source 5', 550, 368, { on: 2, now: ['2@five'], wait: '@source' });
    s += t.bt(800, 144, 'The search sent', { on: 3, wait: '@search' }) + ['Fee amount', 'Due dates', 'AutoPay', 'Card payment'].map(function (q, i) { return src(800, 166 + i * 74, i + 1, q, { on: 3, now: ['3@four'], wait: L(3, '@search') + i * 160 }); }).join('');
    s += k.part('<rect x="800" y="462" width="380" height="62" rx="10" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="8 7"/>' + k.text(866, 501, '[5]', t.B) + k.text(916, 501, 'does not exist', { s: BADT }), { on: 4, cls: 'keep', wait: '@five' }) + t.ar('M580,294 H746 V493 H782', [794, 493], { on: 4, wait: '@source' }, RED);
    return { s: s, dy: 16 };
  };

  // step 2: thousands of answers
  S[2] = function () {
    var s = t.person(V, 160, 440, 1.5, { on: 0, now: ['1@victor'] }, {}, 'Victor'), i, j, bad = 26;
    for (i = 0; i < 40; i++) { var x = 290 + (i % 8) * 70, y = 122 + Math.floor(i / 8) * 62; s += k.part('<rect class="sheet pile" x="' + x + '" y="' + y + '" width="60" height="50" rx="7"/><path d="M' + (x + 10) + ',' + (y + 16) + ' h40 M' + (x + 10) + ',' + (y + 26) + ' h34 M' + (x + 10) + ',' + (y + 36) + ' h22" stroke="#C3CAD8" stroke-width="4" stroke-linecap="round"/>', { on: i < 8 ? 0 : 1, cls: 'keep', wait: i < 8 ? 0 : L(1, '@thousands') + (i - 8) * 22 }); if (i === bad) s += k.part('<rect x="' + (x - 3) + '" y="' + (y - 3) + '" width="66" height="56" rx="9" fill="none" stroke="' + RED + '" stroke-width="3.4"/>', { on: 2, cls: 'keep', wait: '@wrong' }); }
    s += t.tag('Too many to read', 566, 462, { on: 1, now: ['1@read'], wait: '@read' });
    s += t.person({ top: '#8DA3C4', topD: '#6E86AB', hair: '#5B4032', cut: 'long', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' }, 1100, 420, 1.35, { on: 2, now: ['2@customer'], wait: '@customer' }, { flip: 1, pose: 'phone' }, 'A customer') + t.h(850, 1020, 330, { on: 2, wait: '@source' }) + t.tag('Wrong page', 944, 286, { on: 2, now: ['2@page'], wait: '@page' });
    s += t.box(290, 520, 330, 72, 'code', 'Faults for code', { on: 3, now: ['3@find'], wait: '@code' }) + t.box(650, 520, 330, 72, 'chat', 'Faults for others', { on: 3, now: ['3@not'], wait: '@which#2' }) + t.tag('Which ones?', 1080, 556, { on: 4, now: [4], wait: '@question' });
    return { s: s, dy: 14 };
  };

  // step 3: the check in code
  S[3] = function () {
    var s = t.paper(96, 112, 1088, 208, 'has_citation (shortened)', '#5E9698', { on: 0, now: ['1@code', '3@check'] });
    s += [['nums = [int(n) ' + tok.k('for') + ' n ' + tok.k('in') + ' CITE_RE.findall(answer)]', 2, '@number', 212], ['bad = [n ' + tok.k('for') + ' n ' + tok.k('in') + ' nums ' + tok.k('if') + ' n > ' + tok.k('len') + '(chunks)]', 2, '@compare', 252], [tok.k('return') + ' ' + tok.k('False') + ', ' + tok.s('f"cites block(s) {bad} that do not exist"'), 3, '@tests', 292]].map(function (q) { return t.mono(122, q[3], q[0], { on: q[1], wait: q[2] }); }).join('');
    s += t.answer(96, 372, ['The late fee is $30 [5].'], { on: 0, now: ['1@fault'] }) + t.v(228, 430, 484, { on: 2, wait: '@read' }) + t.box(148, 496, 160, 74, 0, '5', { on: 2, now: ['2@number'], wait: '@number' }) + t.txt(228, 606, 'Its source', { on: 2, wait: '@number' }, { a: 'middle' });
    s += [0, 1, 2, 3].map(function (i) { return k.part(k.page(478 + i * 58, 396, 1), { on: 0, cls: 'keep' }); }).join('') + t.v(566, 434, 484, { on: 2, wait: '@sources' }) + t.box(486, 496, 160, 74, 0, '4', { on: 2, now: ['2@sources'], wait: '@sources' }) + t.txt(566, 606, 'Sources of the search', { on: 2, wait: '@sources' }, { a: 'middle' }) + t.txt(397, 541, 'of', { on: 2, wait: '@sources' }, { a: 'middle' });
    s += k.part('<rect x="752" y="486" width="432" height="94" rx="12" fill="none" stroke="#AEB8CB" stroke-width="2" stroke-dasharray="8 7"/>' + k.text(968, 541, 'Pass or fail?', { a: 'middle' }), { on: 0, off: '3@code', cls: 'keep' }) + t.h(666, 740, 533, { on: 3, wait: '@code' }) + k.part(t.hl(752, 486, 432, 94) + '<rect x="752" y="486" width="432" height="94" rx="12" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/>' + k.text(776, 524, 'Fail', { s: BADT }) + k.text(776, 558, 'cites block(s) [5] that do not exist'), { on: 3, now: ['3@rule'], cls: 'keep', wait: '@code' }) + t.tag('Code check: one rule', 968, 416, { on: 3, now: ['3@check'], wait: '@check' });
    return { s: s };
  };

  // step 4: three graders and their order
  S[4] = function () {
    var X = 96, s = t.sheet(X, 112, 1088, 380, { on: 0 }) + ['Grader', 'Good', 'Limit'].map(function (q, i) { return t.bt([190, 470, 800][i], 150, q, { on: 0 }); }).join('') + k.part('<path class="rule" d="M96,170 H1184"/>', { on: 0, cls: 'keep' });
    s += [['code', 'Code', 'Fast, always the same', 'Only plain rules', 2, '@code', '@same', '@same'], ['model', 'A second model', 'Understands more', 'Costs more, can change', 3, '@model', '@more', '@costs'], ['', 'A person', 'The best grader', 'Slow and expensive', 4, '@person', '@best', '@slow']].map(function (q, i) { var y = 226 + i * 102; return k.part('<rect class="hl" x="106" y="' + (y - 46) + '" width="1068" height="92" rx="10"/>' + (q[0] ? k.icon(q[0], 146, y, 1.6) : k.draw('Figure', 146, y + 36, .92, V)) + k.text(190, y + 8, q[1], t.B), { on: 0, now: [q[4] + q[5], ['6@code', '7@model', '7@person'][i]], cls: 'keep' }) + t.txt(470, y + 8, q[2], { on: q[4], wait: q[6] }) + t.txt(800, y + 8, q[3], { on: q[4], wait: q[7] }); }).join('');
    s += [['1. Code', 5, '@order', '7@first'], ['2. A model', 7, '@model', '7@model'], ['3. A person', 7, '@person', '7@person']].map(function (q, i) { return t.tag(q[0], 250 + i * 270, 556, { on: q[1], now: [q[3]].concat(i ? [] : ['6@code']), wait: q[2] }) + (i ? t.h(100 + i * 270, 162 + i * 270, 556, { on: 7, wait: q[2] }) : ''); }).join('');
    s += t.note(186, 622, 'If code can decide, stop there', { on: 6, wait: '@needs' });
    return { s: s };
  };

  // step 5
  S[5] = function () {
    var X = 830, s = t.yard({ on: 0 }) + t.fig(V, -94, 14, 1, { on: 0, now: ['1@victor'] }, {}) + t.fig(t.GIRL, -66, 14, .88, { on: 0, now: ['1@daughter'] }, {});
    s += t.bar({ on: 2, now: ['2@bar', '3@fast', '4@bar'], wait: '@bar' }, 56) + t.fig(t.SMALL, -36, 0, .6, { on: 3, now: ['3@child'], wait: '@fast' }, {}) + t.ride({ on: 2, now: ['2@ride'], wait: '@fast' }) + t.fig(t.BOY, 8, -20, .92, { on: 4, now: ['4@child', '5@face'], wait: '@child' }, { flip: 1, mood: 'sad' }) + t.fig(t.MAN, 62, -44, 1, { on: 5, now: ['5@man'], wait: '@man' }, { flip: 1 });
    s += t.tag('Victor and his daughter', 250, 126, { on: 1, now: ['1@daughter'], wait: '@victor' });
    s += t.card(X, 120, 354, ['The rule', 'Taller than the bar'], { on: 2, now: ['2@taller'], wait: '@taller' }) + t.paper(X, 236, 354, 168, 'The bar says', '#5E9698', { on: 3, now: ['3@result'], wait: '@gives' }) + t.row(X, 336, 354, 'Taller', 'goes in', { on: 3, wait: '@same' }, { s: OKT }) + t.row(X, 382, 354, 'Not taller', 'stays out', { on: 3, wait: '@result' }, { s: BADT });
    s += t.paper(X, 436, 354, 168, 'The man asks', '#84749B', { on: 5, now: ['5@asks'], wait: '@looks' }) + t.txt(X + 24, 536, 'Are you afraid?', { on: 5, wait: '@asks' }) + t.tag('Afraid?', 705, 606, { on: 4, now: ['4@afraid'], wait: '@afraid' });
    return { s: s };
  };

  // step 6: each part gets its real name
  S[6] = function () {
    var X = 830, s = t.yard({ on: 0 }) + t.bar({ on: 0, now: ['1@bar', '4@bar'] }, 56) + t.fig(t.GIRL, -66, 4, .88, { on: 0, now: ['2@child'] }, {}) + t.fig(t.SMALL, -40, 0, .6, { on: 0, now: ['2@child'] }, {}) + t.ride({ on: 0 }) + t.fig(t.BOY, 8, -20, .92, { on: 0, now: ['4@children'] }, { flip: 1 }) + t.fig(t.MAN, 62, -44, 1, { on: 0, now: ['3@man', '4@man'] }, { flip: 1 });
    var b = t.at(-14, -4, 60), g = t.at(-66, 4, 60), m = t.at(62, -44, 40);
    s += k.part(k.label(330, 146, 'Code check', [b[0], b[1]], {}), { on: 1, now: ['1@code'], wait: '@code' }) + k.part(k.label(168, 208, 'One answer', [g[0] - 6, g[1]], {}), { on: 2, now: ['2@answer'], wait: '@answer' }) + k.part(k.label(706, 606, 'Second model', [m[0] + 22, m[1]], {}), { on: 3, now: ['3@model'], wait: '@model' });
    s += t.answer(X, 116, ['The late fee is $30 [5].'], { on: 2, now: ['2@answer'], wait: '@answer' }) + t.v(X + 160, 172, 220, { on: 2, wait: '@bot' }) + t.box(X, 232, 354, 74, 'code', 'Code check: the bar', { on: 1, now: ['1@check', '4@first'], wait: '@check' }) + t.card(X, 326, 354, ['The rule: its height', 'The source must exist'], { on: 1, now: ['1@rule'], wait: '@height' });
    s += t.v(X + 160, 434, 484, { on: 3, wait: '@second' }) + t.box(X, 496, 354, 74, 'model', 'Second model: the man', { on: 3, now: ['3@second', '4@man'], wait: '@second' }) + t.tag('Only answers that pass', X + 177, 616, { on: 4, now: ['4@pass'], wait: '@pass' });
    return { s: s };
  };

  // step 7: rules that code can check
  S[7] = function () {
    var X = 330, s = t.person(V, 170, 470, 1.5, { on: 0, now: ['1@victor'] }, { slip: 1 }, 'Victor') + t.sheet(X, 112, 854, 480, { on: 0, now: ['1@list', '2@rule'] }) + t.bt(X + 26, 154, 'Failures that break a plain rule', { on: 0 }) + k.part('<path class="rule" d="M330,176 H1184"/>', { on: 0, cls: 'keep' });
    s += [['The form', '{"category": "billing"}', "missing 'urgency'", 3, '@form', '@answer', 1], ['The source', 'The late fee is $30.', 'names no source', 4, '@source', '@right', 0], ['A fact', 'There is a late fee [1].', "missing '$30'", 5, '@fact', '@thirty', 0], ['Never', 'Your card 4111 1111 ...', 'a card number', 6, '@never', '@card', 0]].map(function (q, i) { var y = 232 + i * 100; return k.part('<rect class="hl" x="342" y="' + (y - 46) + '" width="830" height="92" rx="10"/>' + k.text(X + 26, y + 8, q[0], t.B), { on: q[3], now: [q[3] + q[4]], cls: 'keep', wait: q[4] }) + (q[6] ? t.mono(X + 180, y + 8, q[1], { on: q[3], wait: q[5] }) : t.txt(X + 180, y + 8, q[1], { on: q[3], wait: q[4] })) + t.txt(X + 566, y + 8, q[2], { on: q[3], wait: q[5] }, { s: BADT }) + t.no(X + 820, y, { on: q[3], wait: q[5] }); }).join('');
    return { s: s, dy: 10 };
  };

  // step 8: look at the end result
  S[8] = function () {
    var s = t.win(96, 118, 440, 236, 'Bill bot', 'chat', { on: 0, now: ['1@bot'] }) + k.part(k.msg(0, 184, ['Schedule my payment.'], { right: 520 }).s, { on: 0, cls: 'keep' }) + t.answer(112, 256, ['Done. It is scheduled.'], { on: 0, now: ['1@actions'] });
    s += t.h(552, 668, 236, { on: 2, wait: '@payment' }) + t.paper(690, 118, 494, 236, 'Database: scheduled payments', '#A06353', { on: 1, now: ['1@result', '2@database'], wait: '@check' }) + t.row(690, 220, 494, 'Power bill', '84.20 dollars', { on: 1, wait: '@end' }) + k.part('<rect x="710" y="248" width="454" height="76" rx="9" fill="none" stroke="' + RED + '" stroke-width="2.2" stroke-dasharray="8 7"/>' + k.text(730, 294, 'The new payment?', { s: BADT }), { on: 2, cls: 'keep', wait: '@really' });
    s += t.bt(96, 424, 'The steps of the bot', { on: 3, wait: '@order' }) + ['Read the bill', 'Read the date', 'Schedule'].map(function (q, i) { return t.box(96 + i * 216, 446, 176, 62, 0, q, { on: 3, now: ['3@steps'], wait: L(3, '@order') + i * 180 }) + (i ? t.h(54 + i * 216 + 4, 92 + i * 216, 477, { on: 3, wait: L(3, '@steps') }) : ''); }).join('') + t.tag('Less important', 196, 556, { on: 3, now: ['3@less'], wait: '@less' }) + t.note(690, 386, 'Example data', { on: 1, wait: '@end' });
    s += t.card(790, 440, 394, ['First question', 'Can a plain rule find it?'], { on: 4, now: ['4@ask', '4@rule'], wait: '@first' });
    return { s: s, dy: 20 };
  };

  // step 9: one check, one rule
  S[9] = function () {
    var s = t.paper(96, 112, 640, 166, 'One check', '#5E9698', { on: 0, now: ['1@function'] }) + t.mono(122, 212, tok.k('def') + ' includes_facts(case, out):', { on: 0 }) + t.mono(122, 252, '    ' + tok.k('return') + ' ' + tok.k('False') + ', ' + tok.s('"missing [\'$30\']"'), { on: 2, wait: '@returns' });
    s += t.box(776, 124, 190, 60, 0, 'One rule', { on: 2, now: ['2@rule'], wait: '@one' }) + t.box(994, 124, 190, 60, 0, 'Pass or fail', { on: 2, now: ['2@pass'], wait: '@pass' }) + t.box(776, 204, 408, 60, 0, 'A short reason', { on: 2, now: ['2@reason', '3@meaning'], wait: '@reason' });
    var R = [['Form', 98, 1], ['Source', 97, 1], ['Fact', 70, 0], ['No card number', 99, 1]], X = 96;
    s += t.sheet(X, 316, 640, 304, { on: 0, now: ['4@check'] }) + t.bt(X + 26, 352, 'Check', { on: 0 }) + t.bt(X + 250, 352, 'One answer', { on: 4, wait: '@passes' }, 'start') + t.bt(X + 614, 352, 'Many answers', { on: 6, wait: '@rule' }, 'end');
    s += R.map(function (r, i) { var y = 402 + i * 50; return t.row(X, y, 640, r[0], '', { on: 0, now: i === 2 ? ['6@rule'] : [] }) + (r[2] ? t.ok : t.no)(X + 300, y - 8, { on: 4, wait: L(4, '@every') + i * 150 }) + k.part('<rect x="' + (X + 400) + '" y="' + (y - 24) + '" width="' + r[1] * 1.4 + '" height="28" rx="6" fill="' + (r[2] ? '#93AB90' : RED) + '"/>' + k.text(X + 614, y, r[1] + ' %', { a: 'end', s: t.bold }), { on: 6, now: ['7@rate'], cls: 'keep', wait: L(6, '@rule') + i * 120 }); }).join('');
    s += t.tag('So this answer fails', 960, 340, { on: 4, now: ['4@every'], wait: '@every' }) + t.card(776, 380, 408, ['Average: 91 %', 'It hides the bad rule'], { on: 5, now: ['5@average', '6@nobody'], wait: '@average' }, RED) + t.no(1150, 428, { on: 6, wait: '@nobody' }) + t.card(776, 492, 408, ['A rate for each check', 'The bad rule is easy to see'], { on: 7, now: [7], wait: '@rate' }, GREEN) + t.note(776, 622, 'Example rates', { on: 5, wait: '@average' });
    return { s: s };
  };
})();
