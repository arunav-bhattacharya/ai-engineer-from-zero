/* Steps 11 to 20: the people and the app, the check of quotes, exact values, two more checks, the three counts, the quiz, the rules. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, tok = k.tok, X = 96;

  // step 11: people at the left, the app at the right
  S[11] = function () {
    var s = t.txt(230, 146, 'At the newspaper', { on: 0 }, B) + t.txt(746, 146, 'In your app', { on: 1, wait: '@app' }, B);
    [['Reporter', 'The model', 2, '@reporter', '@model', 'model', draw('Figure', 160, 246, 1.05, t.REP)], ['Papers of the bus company', 'Your sources', 3, '@papers', '@sources', 'data', draw('PaperPile', 160, 330, 1.3, { n: 5 })], ['Words of the editor', 'The rules in your prompt', 4, '@editor', '@rules', 'chat', draw('Figure', 160, 446, 1.05, t.EDI)], ['Fact checker', 'Your code', 5, '@checker', '@code', 'code', draw('Figure', 160, 546, 1.05, t.FAC)]].forEach(function (q, i) {
      var y = 212 + i * 100;
      s += part(q[6], KP({ on: 0 })) + part('<rect class="hl" x="216" y="' + (y - 28) + '" width="330" height="56" rx="10"/>' + text(230, y + 8, q[0]), KP({ on: 0, now: [q[2] + q[3]] })) + t.right(566, 680, y, { on: q[2], wait: q[4] });
      s += part('<rect class="hl" x="690" y="' + (y - 36) + '" width="440" height="72" rx="13"/><rect class="sheet" x="696" y="' + (y - 30) + '" width="428" height="60" rx="11"/>' + k.icon(q[5], 728, y, 1.1) + text(760, y + 8, q[1], B), KP({ on: q[2], now: [q[2] + q[4]].concat(i === 3 ? ['7@code'] : []), wait: q[4] }));
    });
    s += t.ltag('He usually knows when he invents', 216, 604, { on: 6, now: ['6@knows'], wait: '@usually' }) + t.ltag('It often does not know', 696, 604, { on: 7, now: ['7@model'], wait: '@model' });
    return { s: s };
  };

  // step 12: the reply with quotes, the search, two ends
  S[12] = function () {
    var s = '', W = 560;
    s += t.code(X, 112, W, 'The reply of the model', [['{', 0], ['"quotes": [', 2, ['2@quotes'], '@quotes'], [' ' + tok.s('"A late fee of $30 applies"') + '],', 2, ['2@quotes', '3@quote'], '@quotes'], ['"answer":', 2, ['2@answer'], '@answer'], [' ' + tok.s('"The late fee is $30."'), 2, ['2@answer'], '@answer'], ['}', 0]], { on: 0 }, { c: t.PLUM, rows: 36 });
    s += t.paper(744, 112, 440, 296, 'The sources', t.TEAL, { on: 0, now: ['1@sources', '3@sources'] }) + part('<rect class="hl" x="756" y="188" width="416" height="42" rx="8"/>' + text(770, 217, 'A late fee of $30 applies'), KP({ on: 0, now: ['3@searches', '4@quote'] })) + t.txt(770, 251, 'if the minimum payment is not', { on: 0 }) + t.txt(770, 285, 'received by the due date.', { on: 0 }) + part('<path d="M770,320 h360 M770,346 h390 M770,372 h240" stroke="#D3D8E3" stroke-width="5" stroke-linecap="round"/>', KP({ on: 0 }));
    s += t.right(670, 730, 209, { on: 3, wait: '@searches' }) + t.tag('Your code searches', 830, 440, { on: 3, now: ['3@code'], wait: '@code' });
    s += t.ok(X + 14, 500, { on: 4, wait: '@each' }) + t.txt(X + 40, 508, 'Each quote is there', { on: 4, wait: '@each' }) + t.right(X + 262, X + 330, 500, { on: 4, wait: '@sees' }) + t.msg(X + 350, 476, ['The late fee is $30.'], { on: 4, now: ['4@helen'], wait: '@sees' }, { fill: '#E1ECE2' });
    s += t.no(X + 14, 582, { on: 5, wait: '@one' }) + t.txt(X + 40, 590, 'One is not there', { on: 5, wait: '@one' }) + t.right(X + 262, X + 330, 582, { on: 6, wait: '@gets' }) + t.msg(X + 350, 558, ["I don't have that information."], { on: 6, now: ['6@honest'], wait: '@gets' }) + t.tag('Blocked', 890, 582, { on: 5, now: ['5@blocks'], wait: '@blocks' });
    s += t.pers('Helen', 1100, 590, 1.4, { on: 0, now: ['4@helen', '6@helen'] }, { pose: 'phone', flip: 1 });
    return { s: s };
  };

  // step 13: exact and changed words. Results of try_verify.py on the page
  S[13] = function () {
    var s = '', W = 1088;
    s += t.txt(X, 144, 'The source', { on: 0 }, B) + t.sheet(X, 162, W, 62, { on: 0 }) + t.txt(X + 24, 201, 'A late fee of $30 applies if the minimum payment is not received by the due date.', { on: 0 });
    s += t.txt(X, 280, 'The quote of the model', { on: 0 }, B) + t.txt(920, 280, 'The check says', { on: 1, wait: '@short' }, B);
    s += t.sheet(X, 300, 760, 66, { on: 1, now: ['1@quotes'], wait: '@short' }) + t.txt(X + 24, 341, 'A late fee of $30 applies', { on: 1, wait: '@short' }) + t.ok(932, 333, { on: 1, wait: '@quotes' }) + t.txt(960, 341, 'verified', { on: 1, wait: '@quotes' }, { s: 'font-weight:650;fill:#4C7A57' });
    s += t.sheet(X, 388, 760, 66, { on: 2, now: ['2@words'], wait: '@changes' }) + t.txt(X + 24, 429, 'A $30 late fee applies when the minimum is late.', { on: 2, wait: '@changes' }) + t.no(932, 421, { on: 2, wait: '@fails' }) + t.txt(960, 429, 'blocked', { on: 2, wait: '@fails' }, { s: 'font-weight:650;fill:#8E4636' });
    s += t.tag('Other words, same meaning', X + 188, 492, { on: 2, now: ['2@words'], wait: '@words' });
    s += t.card(X, 552, 250, ['Every quote'], { on: 3, now: ['3@quote'], wait: '@check' }) + t.right(358, 416, 582, { on: 3, wait: '@code' }) + t.card(430, 552, 300, ['A check in code'], { on: 3, now: ['3@code'], wait: '@code' }) + t.right(742, 800, 582, { on: 3, wait: '@before' }) + t.card(814, 552, 370, ['Then a person sees it'], { on: 3, now: ['3@sees'], wait: '@before' }, GREEN);
    return { s: s };
  };

  // step 14: temperature 0
  S[14] = function () {
    var s = '';
    s += t.card(X, 116, 520, ['Old advice', 'Set the temperature to 0'], { on: 0, now: ['1@advice', '3@advice'] }, t.GREY) + t.no(X + 480, 162, { on: 3, wait: '@not' }) + t.tag('It does not work', X + 100, 252, { on: 3, now: ['3@work'], wait: '@work' });
    s += t.txt(720, 146, 'How random is each word?', { on: 0 }, B) + part('<path d="M720,190 H1160" stroke="#B9C1D0" stroke-width="6" stroke-linecap="round"/><circle cx="720" cy="190" r="13" fill="' + NAVY + '"/>', KP({ on: 0 })) + t.txt(720, 236, '0', { on: 0 }, { a: 'middle', s: t.bold }) + t.txt(1160, 236, 'more random', { on: 0 }, { a: 'end' });
    s += t.txt(X, 340, 'The same question, temperature 0', { on: 0 }, B);
    [0, 1, 2].forEach(function (i) { var x = X + i * 372; s += t.msg(x, 372, ['The late fee is $29.'], { on: 4, now: ['4@wrong'], wait: L(4, '@same') + i * 250 }, { fill: '#F4E2DD' }) + t.no(x + 300, 396, { on: 4, wait: L(4, '@wrong') + i * 150 }); });
    s += t.tag('The same wrong answer, again', X + 176, 486, { on: 4, now: ['4@repeats'], wait: '@repeats' }) + t.note(X, 552, 'Example answers. Current Claude models refuse this setting.', { on: 4, wait: '@same' });
    return { s: s };
  };

  // step 15: a tool reads the amount
  S[15] = function () {
    var s = '', y = 250, box = function (x, w, ic, a, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 42) + '" width="' + (w + 12) + '" height="84" rx="14"/><rect class="sheet" x="' + x + '" y="' + (y - 36) + '" width="' + w + '" height="72" rx="12"/>' + k.icon(ic, x + 34, y, 1.15) + text(x + 62, y + 8, a, B), KP(o)); };
    s += t.pers('Helen', 150, 290, 1.5, { on: 0, now: ['2@helen'] }, { pose: 'phone' }) + t.tag('Helen', 150, 336, { on: 0, now: ['2@helen'] }) + t.msg(100, 110, ['What is my amount?'], { on: 2, wait: '@asks' }, { fill: '#DCE5F4' });
    s += t.right(214, 300, y, { on: 2, wait: '@amount' }) + k.brain(396, y, .85, 'm15', { on: 0, now: ['3@model', '4@model'] }, 'Model') + t.right(494, 566, y, { on: 2, wait: '@tool' }) + box(582, 190, 'code', 'Tool', { on: 2, now: ['2@tool', '3@tool'], wait: '@tool' }) + t.right(784, 856, y, { on: 2, wait: '@reads' }) + box(872, 270, 'data', 'Your system', { on: 2, now: ['2@system'], wait: '@system' });
    s += t.txt(1007, 330, '$62.40', { on: 2, wait: '@system' }, { a: 'middle', s: t.bold }) + t.ltag('A function in your code', 582, 356, { on: 3, now: ['3@function'], wait: '@function' });
    s += t.sheet(X, 446, 700, 92, { on: 4, now: ['4@sentence'], wait: '@sentence' }) + t.txt(X + 26, 501, 'Your bill this month is', { on: 4, wait: '@sentence' }) + part('<rect x="' + (X + 40 + k.tw('Your bill this month is')) + '" y="470" width="110" height="46" rx="8" fill="' + NAVY + '"/>' + text(X + 95 + k.tw('Your bill this month is'), 501, '$62.40', { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: 4, wait: '@around' }));
    s += t.ltag('From the model', X, 578, { on: 4, now: ['4@model'], wait: '@model' }) + t.ltag('From the system', X + 250, 578, { on: 4, now: ['4@around'], wait: '@around' }) + t.note(X, 636, 'Example amount', { on: 2, wait: '@system' });
    return { s: s };
  };

  // step 16: a fixed list (enum_guard.py), and the same question three times
  S[16] = function () {
    var s = '', W = 520;
    s += t.paper(X, 116, W, 230, '1. A fixed list of labels', t.TEAL, { on: 0, now: ['2@list'] }) + ['late_fee', 'returned_payment_fee', 'none'].map(function (q, i) { return part(k.mono(X + 28, 212 + i * 46, q), KP({ on: 0 })); }).join('');
    s += t.sheet(X, 378, W, 64, { on: 2, now: ['2@label'], wait: '@reject' }) + part(k.mono(X + 28, 418, 'loyalty_waiver'), KP({ on: 2, wait: '@reject' })) + t.no(X + W - 40, 410, { on: 2, wait: '@not' }) + t.tag('Not on the list: rejected', X + 154, 484, { on: 2, now: ['2@reject'], wait: '@not' });
    s += t.paper(664, 116, W, 286, '2. The same question, three times', t.PLUM, { on: 2, now: ['3@question'], wait: '@reject' }) + ['The late fee is $25.', 'The late fee is $35.', 'The late fee is $25.'].map(function (q, i) { return t.msg(688, 196 + i * 62, [q], { on: 3, now: ['4@answers'], wait: L(3, '@several') + i * 250 }); }).join('') + t.tag('They disagree: not sure', 814, 446, { on: 4, now: ['4@sure'], wait: '@disagree' }) + t.note(664, 508, 'Example answers', { on: 3, wait: '@several' });
    s += t.card(X, 552, 1088, ['Exact values come from your systems, never from the model.'], { on: 5, now: ['5@values'], wait: '@exact' }, NAVY);
    return { s: s };
  };

  // step 17: the test set of the page and the three counts
  S[17] = function () {
    var s = '', W = 700;
    s += t.paper(X, 116, W, 296, 'Your test set', t.TEAL, { on: 0, now: ['1@test'] }) + t.txt(X + W - 24, 159, 'Right answer', { on: 1, wait: '@right' }, { a: 'end', s: t.bold });
    [['How much is the late fee?', '$30', 1, '@test'], ['Autopay on a Sunday: when?', 'next business day', 1, '@test'], ['Can you waive two late fees?', 'one late fee', 1, '@test'], ['Can I pay my bill in euros?', 'I do not know', 2, '@questions']].forEach(function (q, i) { var y = 214 + i * 52; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 24, y, q[0]), KP({ on: q[2], now: i === 3 ? ['2@no'] : [], wait: q[3] })) + t.txt(X + W - 24, y, q[1], { on: q[2], wait: i === 3 ? '@covers' : '@right' }, { a: 'end', s: t.bold }); });
    s += t.ltag('No source covers it', 830, 370, { on: 2, now: ['2@source'], wait: '@source' });
    [['Correct', 'The right answer', '', GREEN, 4, '@correct'], ['Abstained', '“I do not know”, but', 'the sources had it', t.GREY, 5, '@abstained'], ['Wrong', 'No source supports it', '', t.RED, 6, '@wrong']].forEach(function (q, i) { s += t.card(X + i * 372, 462, 344, [q[0], q[1], q[2]], { on: 3, now: [q[4] + q[5]], wait: L(3, '@three') + i * 150 }, q[3]); });
    return { s: s };
  };

  // OpenAI, 2025: gpt-5-thinking-mini 22 right, 52 "I do not know", 26 wrong; o4-mini 24, about 1, 75
  var bar = function (y, name, v, o) {
    var x = X + 230, u = 8.3, s = t.txt(X, y + 34, name, { on: o.n[0], wait: o.n[1] }, B), a = x;
    [['#A9C4AE', v[0], 'right', o.r], ['#D9DEE8', v[1], 'I do not know', o.d], [t.RED, v[2], 'wrong', o.w]].forEach(function (q, i) { s += t.rect(a, y, q[1] * u - 3, 54, q[0], { on: q[3][0], wait: q[3][1], now: [] }) + (q[1] > 5 ? t.txt(a + q[1] * u / 2, y + 35, i === 1 ? (q[1] + ' % ' + q[2]) : q[1] + ' % ' + q[2], { on: q[3][0], wait: q[3][1] }, { a: 'middle', s: 'font-weight:650' + (i === 2 ? ';fill:#fff' : '') }) : ''); a += q[1] * u; });
    return s;
  };
  // step 18: the wrong part stays open
  S[18] = function () {
    var s = '', x = X + 230, u = 8.3, frame = function (y) { return t.rect(x, y, 827, 54, '#fff', { on: 0 }, '#C3CAD8'); };
    s += t.txt(X, 146, 'One quiz of facts, 100 % of the questions', { on: 0 }, B) + frame(190) + frame(300);
    s += bar(190, 'Careful model', [22, 52, 0], { n: [0, 0], r: [4, '@right'], d: [2, '@half'], w: [99, 0] }) + bar(300, 'Second model', [24, 1, 0], { n: [0, 0], r: [4, L(4, '@right') + 200], d: [3, '@almost'], w: [99, 0] });
    s += t.ar('M' + (x + 24.5 * u) + ',408 V366', [x + 24.5 * u, 356], { on: 3, wait: '@never' }, NAVY, { a: -90 }) + t.tag('It almost never said “I do not know”', x + 24.5 * u, 432, { on: 3, now: ['3@never'], wait: '@never' }) + t.tag('Nearly the same', x + 100, 498, { on: 4, now: ['4@same'], wait: '@same' });
    s += part('<rect x="' + (x + 25 * u) + '" y="300" width="' + 75 * u + '" height="54" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6"/>' + text(x + 62 * u, 336, '? % wrong', { a: 'middle', s: t.bold }), KP({ on: 6, wait: '@wrong' })) + t.tag('Your guess?', 1040, 432, { on: 5, now: ['5@guess', '6@much'], wait: '@guess' });
    s += t.note(X, 590, 'OpenAI, 2025: gpt-5-thinking-mini and o4-mini', { on: 1, wait: '@open' });
    return { s: s };
  };
  // step 19: the answer, and the bot that refuses all
  S[19] = function () {
    var s = '', o0 = [0, 0];
    s += t.txt(X, 146, 'One quiz of facts, 100 % of the questions', { on: 0 }, B) + bar(190, 'Careful model', [22, 52, 26], { n: o0, r: o0, d: o0, w: [2, '@twenty'] }) + bar(300, 'Second model', [24, 1, 75], { n: o0, r: o0, d: o0, w: [1, '@seventy'] });
    s += t.card(X, 412, 330, ['Wrong', 'Push it down'], { on: 3, now: ['3@wrong'], wait: '@push' }, t.RED) + t.card(X + 360, 412, 330, ['“I do not know”', 'Watch it too'], { on: 3, now: ['3@abstained'], wait: '@watch' }, t.GREY);
    s += t.txt(X, 566, 'Refuses all', { on: 4, wait: '@refuses' }, B) + t.rect(X + 230, 532, 827, 54, '#D9DEE8', { on: 4, wait: '@refuses' }) + t.txt(X + 230 + 413, 567, '100 % I do not know', { on: 4, wait: '@everything' }, { a: 'middle', s: t.bold }) + t.tag('Safe, but nobody can use it', X + 890, 460, { on: 4, now: ['4@nobody'], wait: '@safe' });
    s += t.note(X, 632, 'OpenAI, 2025: gpt-5-thinking-mini and o4-mini. The last bar is an example.', { on: 0 });
    return { s: s };
  };

  // step 20: four rules, then the task
  S[20] = function () {
    var s = '', W = 760;
    s += t.paper(X, 116, W, 306, 'Stop the guess before Helen reads it', t.TEAL, { on: 0, now: ['1@guess'] });
    [['1', 'Answer only from the sources', 2, '@only'], ['2', 'Exact words for “I do not know”', 3, '@exact'], ['3', 'Block a quote that is not in the sources', 4, '@block'], ['4', 'Exact values from your systems', 5, '@exact']].forEach(function (q, i) { s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (189 + i * 56) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 26, 220 + i * 56, q[0], { c: 'k' }) + text(X + 60, 220 + i * 56, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: i ? q[3] : 0 })); });
    s += t.pers('Helen', 1030, 380, 1.85, { on: 0, now: [] }, { pose: 'phone' }) + t.tag('Helen', 1030, 432, { on: 0 });
    s += t.txt(X, 484, 'Now you', { on: 6, wait: '@task' }, B);
    [['Remove the way out', 7, '@remove'], ['Run the test again', 7, '@run'], ['Does it invent an answer?', 7, '@invents']].forEach(function (q, i) { var x = [X, 442, 760][i], w = [286, 256, 344][i]; s += t.card(x, 510, w, [q[0]], { on: 7, now: ['7' + q[2]], wait: q[2] }, i === 2 ? t.RED : NAVY); if (i) s += t.right(x - 52, x - 12, 540, { on: 7, wait: q[2] }); });
    return { s: s };
  };
})();
KIT.w3.mid({ 11: 15, 12: 20, 13: 15, 14: 40, 16: 15, 18: 20, 20: 30 });
