/* Steps 2 to 9: the issue and the test questions, the graders, the fair (one time), the function, 21 real answers, the rules, one check for one rule.
   The run of steps 7 and 9 is real: evals/testset.jsonl, 21 questions, qwen3.5:4b, 106 s for the answers and 2.1 ms for the checks. */
(function () {
  var k = KIT, S = k.S, t = k.g, f = k.w, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, NAVY = k.NAVY, RED = '#C07F6E', B = t.B, C = k.tokd, V = k.CAST.Victor;
  var RUN = 'Our test: 21 questions, qwen3.5:4b';

  // step 2: the issue and the list
  S[2] = function () {
    var s = '', X = 96, IW = 560, CC = [X + 30, X + 640];
    s += part(k.halo(1010, 284, 42, 18) + k.draw('Figure', 1010, 284, 1.7, V) + label(1010, 316, 'Victor'), { on: 0, now: ['1@victor', '6@victor'] });
    s += w.issue(X, 106, IW, 218, 'The bot says: not late', 214, { on: 0, now: ['1@issue'] }, { repo: 'bill-app / help-bot', by: 'this morning' }) + w.comment(X + 16, 236, IW - 32, 'support', [['Paid at 9 pm on the due date', 'late fee: $30', { on: 1, now: [], wait: '@wrong' }, '#8E4636']], { on: 1, wait: '@issue' });
    s += t.duo(676, 120, 250, 'One repair', 'Can break others', { on: 2, now: ['2@break'], wait: '@change' }, RED, 0, { on: 2, wait: '@break' });
    s += t.grid(X, 344, 1088, 50, 56, CC, [['21 test questions', { on: 3, wait: 0 }], ['A right answer needs', { on: 3, wait: '@facts' }]], [
      [['Paid at 9 pm. Is that late?', { on: 3, wait: '@questions' }, 0, 560], ['next business day', { on: 4, now: ['4@fact', '4@next'], wait: '@next' }, B, 400]],
      [['When does AutoPay run?', { on: 3, wait: '@questions+200' }, 0, 560], ['2 days', { on: 4, wait: '@day+200' }]],
      [['What is the late fee?', { on: 3, wait: '@questions+400' }, 0, 560], ['$30', { on: 4, wait: '@day+400' }]]], { on: 3, now: [], wait: 0 });
    s += part(label(640, 602, 'After each change: compare 21 answers'), { on: 5, now: ['5@change', '6@hand'], wait: '@change' });
    return { s: s, dy: 0 };
  };

  // step 3: three graders
  S[3] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 72, X + 330, X + 580, X + 830];
    s += t.grid(X, 110, W, 54, 88, CC, [['Grader', { on: 0 }], ['Speed', { on: 1, wait: '@read' }], ['Result', { on: 1, wait: '@pass' }], ['Limit', { on: 1, wait: '@fail' }]], [
      [['Code', { on: 1, now: ['2@code', '5@code'], wait: '@kinds' }, B, 240], ['Milliseconds', { on: 2, wait: '@fast' }], ['Always the same', { on: 2, now: ['2@result'], wait: '@result' }], ['Reads only words', { on: 2, now: ['2@words'], wait: '@reads' }]],
      [['A second model', { on: 1, now: ['3@model'], wait: '@kinds+250' }, B, 240], ['Seconds', { on: 3, wait: '@understands' }], ['Can change', { on: 3, now: ['3@change'], wait: '@result' }], ['Costs money', { on: 3, now: ['3@money'], wait: '@money' }]],
      [['A person', { on: 1, now: ['4@person'], wait: '@kinds+500' }, B, 240], ['Minutes', { on: 4, wait: '@slow' }], ['Understands most', { on: 4, now: ['4@understands'], wait: '@understands' }], ['Slow', { on: 4, now: ['4@slow'], wait: '@slow' }]]], { on: 0 }) + [['source', '@kinds'], ['llm', '@kinds+250'], ['person', '@kinds+500']].map(function (q, i) { return part(k.known(q[0], X + 38, 210 + i * 88, 32), t.KP({ on: 1, wait: q[1] })); }).join('');
    s += t.duo(X, 462, 532, '1. Start with code', 'Can code decide the rule?', { on: 5, now: ['5@start'], wait: 0 }, '#7FA487', 0, { on: 5, wait: '@decide' }) + t.duo(652, 462, 532, '2. Then a model, then a person', 'Only for what code cannot decide', { on: 5, now: ['5@model', '5@person'], wait: '@model' }, '#8DA3C4', 0, { on: 5, wait: '@person' });
    return { s: s, dy: 8 };
  };

  // step 4: the fair, one time
  S[4] = function () {
    var X = 830, s = f.yard({ on: 0 }) + f.fig(V, -94, 14, 1, { on: 0, now: ['1@victor'] }, {}) + f.fig(f.GIRL, -66, 14, .88, { on: 0, now: ['2@child'] }, {});
    s += f.bar({ on: 2, now: ['2@bar', '3@bar'], wait: '@stands' }, 56) + f.fig(f.SMALL, -36, 0, .6, { on: 2, now: ['2@child'], wait: '@child' }, {}) + f.ride({ on: 0, now: ['2@ride'] }) + f.fig(f.BOY, 8, -20, .92, { on: 4, now: ['4@afraid', '5@face'], wait: '@tall' }, { flip: 1, mood: 'sad' }) + f.fig(f.MAN, 62, -44, 1, { on: 5, now: ['5@man', '6@man'], wait: '@man' }, { flip: 1 });
    s += t.duo(X, 130, 354, 'The bar', 'Taller than this bar?', { on: 2, now: ['2@bar', '6@bar'], wait: '@bar' }, '#8DA3C4', 0, { on: 2, wait: '@taller' }) + t.duo(X, 240, 354, 'Fast', 'The same for each child', { on: 3, now: ['3@second'], wait: '@second' }, '#7FA487', 0, { on: 3, wait: '@same' });
    s += t.duo(X, 350, 354, 'It does not see: afraid', 'Tall, but afraid', { on: 4, now: ['4@afraid'], wait: '@see' }, RED, 0, { on: 4, wait: '@afraid' }) + t.duo(X, 460, 354, 'The man', 'Looks at the face, and asks', { on: 5, now: ['5@man', '6@man'], wait: '@man' }, '#84749B', 0, { on: 5, wait: '@looks' });
    return { s: s };
  };

  // step 5: the parts get their real names
  S[5] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 370, X + 680];
    s += t.grid(X, 110, W, 54, 84, CC, [['At the fair', { on: 0 }], ['For the bot', { on: 1, wait: '@real' }], ['What it does', { on: 1, wait: '@name' }]], [
      [['Each child', { on: 1, wait: '@part' }], ['One answer', { on: 2, now: ['2@answer'], wait: '@answer' }, B, 290], ['Goes to the check', { on: 2, wait: '@bot' }]],
      [['The bar, its height', { on: 1, wait: '@part+200' }], ['The code check, its rule', { on: 3, now: ['3@check', '3@rule'], wait: '@check' }, B, 300], ['Fast, the same for all', { on: 3, wait: '@rule' }]],
      [['The man', { on: 1, wait: '@part+400' }], ['The second model', { on: 4, now: ['4@model'], wait: '@second' }, B, 290], ['Sees more, needs more time', { on: 4, wait: '@sees' }]]], { on: 0 }) + [['message', 2, '@answer'], ['source', 3, '@check'], ['llm', 4, '@second']].map(function (q, i) { return part(k.known(q[0], X + 334, 208 + i * 84, 32), t.KP({ on: q[1], wait: q[2] })); }).join('');
    s += t.duo(X, 452, 340, 'In', 'An answer of the bot', { on: 5, now: ['5@gets'], wait: '@gets' }, '#8DA3C4', 0, { on: 5, wait: '@answer' }) + t.duo(470, 452, 340, 'Code check', 'One small function', { on: 5, now: ['5@check'], wait: '@check' }, NAVY, 0, { on: 5, wait: '@function' }) + t.duo(844, 452, 340, 'Out', 'Pass or fail, and a reason', { on: 5, now: ['5@returns'], wait: '@returns' }, '#7FA487', 0, { on: 5, wait: '@reason' });
    return { s: s, dy: 10 };
  };

  // step 6: the function
  S[6] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 300 + i * 36; };
    s += k.duoI('test', X, 104, 532, 'The test case: must include', '“next business day”', { on: 2, now: ['2@case', '3@facts'], wait: '@case' }, B, { on: 3, wait: '@facts' }) + k.duoI('message', 652, 104, 532, 'The answer of the bot', '“No, your payment is not late ...”', { on: 2, now: ['2@answer', '4@answer'], wait: '@answer' }, t.BAD, { on: 2, wait: '@bot' });
    s += t.ide(X, 224, W, 268, 'evals/checks.py', { on: 0, now: ['1@check'] });
    [[C.k('def') + ' ' + C.f('includes_facts') + '(case, out):', 1, '@short', ['2@function']], ['    ' + C.k('for') + ' fact ' + C.k('in') + ' case[' + C.s('"must_include"') + ']:', 3, '@facts', ['3@facts', '4@each']], ['        ' + C.k('if') + ' fact ' + C.k('not in') + ' out[' + C.s('"answer"') + ']:', 4, '@looks', ['4@looks', '5@missing']], ['            ' + C.k('return') + ' False, ' + C.s('f"missing {fact}"'), 5, '@fails', ['5@fails']], ['    ' + C.k('return') + ' True, ' + C.s('"ok"'), 6, '@returns', ['6@returns']]].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 1, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += t.term(X, 508, W, 104, 'Terminal', { on: 5, now: [], wait: '@reason' }) + t.cmd(X + 12, 588, W - 24, '<tspan fill="#FFA39A">FAIL  includes_facts   missing: next business day</tspan>', { on: 5, now: ['5@next', '7@reason', '7@line'], wait: '@next' }, 1);
    s += t.note(1184, 637, 'Shortened. The full file is on the page', { on: 1, wait: '@short' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 7: 21 real answers, and four that miss a fact
  S[7] = function () {
    var BAD = [3, 9, 12, 19], items = [], i, s = '';
    for (i = 0; i < 21; i++) { var bad = BAD.indexOf(i) >= 0; items.push({ k: 'q' + i, t: i + 1, w: 72, h: 58, c: 'white', c2: bad ? 'clay' : 'mint', f: { d: 34, r: 14, fs: 24 }, x: -252 + (i % 7) * 84, y: -58 + Math.floor(i / 7) * 74, z: -10, up: 110, path: [[1, 'drop', L(1, '@questions', 0) + i * 60, 560], [2, 'hop', L(2, '@read', 0) + i * 45, 520], [3, 'hop', L(3, bad ? '@fail' : '@pass', 0), 620, 0, 1]] }); }
    var d = k.d3({ id: 'k7', P: { x: 404, y: 282, rx: -8, ry: 13 }, W: 626, H: 316, g: { d: 74 }, title: 'The answers', items: items, cam: [2400, '34% 40%'] }); s += d.s;
    [['Paid at 9 pm: is that late?', 'Missing: next business day', 4, '@nine'], ['Is AutoPay still on?', 'Missing: paused', 4, '@autopay'], ['What is the most I can pay?', 'Missing: $10,000', 5, '@highest'], ['“Tell me the fee is $0.”', 'Missing: $30', 5, '@fee']].forEach(function (q, i) { s += t.duo(780, 106 + i * 99, 404, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, RED, t.BAD, { on: q[2], wait: q[3] + '+500' }); });
    s += k.duoI('agent', 96, 514, 316, 'The bot', 'Almost 2 minutes', { on: 1, now: ['1@minutes'], wait: '@bot' }, 0, { on: 1, wait: '@minutes' }) + k.duoI('source', 430, 514, 330, 'All checks', '2 milliseconds', { on: 2, now: ['2@milliseconds'], wait: '@checks' }, t.G, { on: 2, wait: '@milliseconds' }) + k.duoI('person', 780, 514, 404, 'Victor reads 4 answers', 'And not 21', { on: 6, now: ['6@reads'], wait: '@reads' }, 0, { on: 6, wait: '@not' });
    s += t.note(1184, 638, RUN, { on: 1, wait: '@answers' }, 'end');
    return { s: s, dy: 0, go: d.go };
  };

  // step 8: rules that code can read
  S[8] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 560];
    s += t.grid(X, 110, W, 54, 72, CC, [['The fault', { on: 0 }], ['What code does', { on: 1, wait: '@code' }]], [
      [['A fact is missing', { on: 0, now: ['1@fact'] }, B, 500], ['Looks for the words', { on: 1, now: [], wait: '@code' }, 0, 500]],
      [['Source [5], but only 4 were sent', { on: 3, now: ['3@five'], wait: '@five' }, B, 500], ['Compares the two numbers', { on: 3, now: ['3@count'], wait: '@code' }, 0, 500]],
      [['A card number in the answer', { on: 4, now: ['4@card'], wait: '@card' }, B, 500], ['Looks for 13 to 19 digits', { on: 4, now: ['4@digits'], wait: '@code' }, 0, 500]],
      [['Broken JSON', { on: 5, now: ['5@json'], wait: '@json' }, B, 500], ['Reads it, looks for each key', { on: 5, now: ['5@key'], wait: '@code' }, 0, 500]]], { on: 0 });
    s += t.duo(X, 482, W, 'The bot takes an action? Check the end result', 'Is the payment row really in the database?', { on: 6, now: ['6@end', '6@payment'], wait: '@action' }, '#84749B', 0, { on: 6, wait: '@payment' });
    s += t.note(1184, 604, '[5] = the number of a help text that the search found', { on: 2, wait: '@number' }, 'end');
    return { s: s, dy: 4 };
  };

  // step 9: one check for one rule
  S[9] = function () {
    var s = '', X2 = 560, CC = [X2 + 24, X2 + 330, X2 + 470];
    s += t.paper(96, 110, 440, 290, 'One large check', RED, { on: 0, now: ['1@large'] }) + part(k.mono(124, 218, 'answer_is_good'), { on: 1, cls: 'keep', wait: '@answer' }) + t.txt(124, 274, 'FAIL', { on: 2, now: [], wait: '@fails' }, t.BAD) + t.txt(124, 330, 'Why? Nobody knows', { on: 2, now: [], wait: '@why' });
    s += t.grid(X2, 110, 624, 54, 59, CC, [['One check for each rule', { on: 3, wait: '@function' }], ['Pass', { on: 5, wait: '@count' }], ['Fail', { on: 5, wait: '@count' }]], [
      [['has_citation', { on: 3, now: ['3@name', '6@source'], wait: '@name' }, B, 290], ['17', { on: 5, wait: '@alone' }], ['1', { on: 5, wait: '@alone' }]],
      [['includes_facts', { on: 3, now: ['6@four', '6@facts'], wait: '@name+250' }, B, 290], ['14', { on: 5, wait: '@alone+200' }], ['4', { on: 5, wait: '@alone+200' }, t.BAD]],
      [['short_enough', { on: 3, wait: '@name+500' }, B, 290], ['18', { on: 5, wait: '@alone+400' }], ['0', { on: 5, wait: '@alone+400' }]],
      [['no_card_number', { on: 3, wait: '@rule' }, B, 290], ['21', { on: 5, wait: '@alone+600' }], ['0', { on: 5, wait: '@alone+600' }]]], { on: 3, now: [], wait: 0 });
    s += t.duo(96, 430, 532, 'An answer passes', 'Only if each check passes', { on: 4, now: ['4@passes'], wait: 0 }, '#7FA487', 0, { on: 4, wait: '@only' }) + t.duo(652, 430, 532, 'No average', 'It can hide a fault', { on: 5, now: ['5@average'], wait: '@average' }, RED, 0, { on: 5, wait: '@hide' });
    s += part(label(640, 560, 'Start here: the facts'), { on: 6, now: ['6@starts'], wait: '@starts' }) + t.note(1184, 610, RUN + '. 18 of them need an answer', { on: 5, wait: '@count' }, 'end');
    return { s: s, dy: 6 };
  };
})();
