/* Steps 10 to 18: the search of the model, its limit, the order, the gates, the run that stopped, the two bars, the rules. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, tok = k.tok, X = 96;

  // step 10: the call of the tool, the score, the limit. The searches and the note: rag_agent/tools.py
  S[10] = function () {
    var s = '', x = 720, w = 464, bx = x + 24, bw = 400;
    s += t.code(X, 112, 580, 'The model asks for a search', [['docs_search_policies(', 0, ['1@words']], ['  queries=[', 1, ['1@words'], '@writes'], ['    ' + tok.s('"returned payment fee"') + ',', 1, ['1@words', '2@searches'], '@search'], ['    ' + tok.s('"retry a returned payment"') + '])', 2, ['2@one', '2@searches'], '@three']], { on: 0 }, { c: t.PLUM }) + t.tag('Up to three searches', X + 134, 392, { on: 2, now: ['2@three'], wait: '@three' });
    s += t.paper(x, 112, w, 232, 'How close is the result?', t.TEAL, { on: 0, now: ['3@score'] }) + t.rect(bx, 238, bw, 20, '#E4E8F0', { on: 0 }) + t.txt(bx, 292, '0', { on: 3, wait: '@score' }) + t.txt(bx + bw, 292, '1', { on: 3, wait: '@score' }, { a: 'end' }) + t.txt(bx, 222, 'far', { on: 3, wait: '@how' }) + t.txt(bx + bw, 222, 'close', { on: 3, wait: '@close' }, { a: 'end' });
    s += t.rect(bx, 238, bw / 2, 20, '#D9A89B', { on: 4, wait: '@under' }) + part('<path d="M' + (bx + bw / 2) + ',226 V270" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>' + text(bx + bw / 2, 300, 'limit 0.5', { a: 'middle', s: t.bold }), KP({ on: 4, wait: '@zero' }));
    s += t.down(x + 110, 356, 424, { on: 4, wait: '@returns' }) + t.card(x, 432, w, ['WEAK: 0.44 is under 0.5', 'Try other words.'], { on: 4, now: ['4@warning'], wait: '@warning' }, t.RED) + t.dash(x, 546, w, 66, 'No text for the model', { on: 4, now: ['4@text'], wait: '@no' });
    s += t.card(X, 480, 580, ['Weak text', 'The model reads it, and then it guesses.'], { on: 5, now: ['5@guess'], wait: '@weak' }, t.GREY);
    return { s: s };
  };

  // step 11: two questions on the scale. 0.44 and 0.56: the test of the page
  S[11] = function () {
    var s = '', x0 = X, W = 1088, y = 330, px = function (v) { return x0 + (v - .3) / .4 * W; };
    s += t.rect(px(.3), y, px(.5) - px(.3), 30, '#D9A89B', { on: 0 }) + t.rect(px(.5), y, px(.7) - px(.5), 30, '#B9CDB6', { on: 0 }) + part('<path d="M' + px(.5) + ',' + (y - 18) + ' V' + (y + 48) + '" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round"/>' + text(px(.5), y - 32, 'limit 0.5', { a: 'middle', s: t.bold }), KP({ on: 0, now: ['1@limit'] })) + t.txt(px(.3), y + 70, 'far from the docs', { on: 1, wait: '@far' }) + t.txt(px(.7), y + 70, 'close to the docs', { on: 1, wait: L(1, '@far') + 200 }, { a: 'end' });
    s += t.card(px(.44) - 280, 124, 420, ['Who won the world cup?', '0.44'], { on: 2, now: ['2@question', '2@four'], wait: '@world' }, t.RED) + part('<circle cx="' + px(.44) + '" cy="' + (y + 15) + '" r="11" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 2, wait: '@scored' })) + t.down(px(.44), 228, y - 8, { on: 2, wait: '@scored' }) + t.tag('Stopped', px(.44) - 220, 262, { on: 2, now: ['2@stopped'], wait: '@stopped' });
    s += t.card(px(.56) - 40, 124, 420, ['Weather tomorrow', '0.56'], { on: 3, now: ['3@question', '3@five'], wait: '@weather' }, GREEN) + part('<circle cx="' + px(.56) + '" cy="' + (y + 15) + '" r="11" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 3, wait: '@scored' })) + t.down(px(.56), 228, y - 8, { on: 3, wait: '@scored' });
    s += t.down(px(.56), y + 42, 452, { on: 4, wait: '@got' }) + t.sheet(px(.56) - 200, 460, 560, 120, { on: 4, now: ['4@pieces'], wait: '@four' }) + [0, 1, 2, 3].map(function (i) { return part(k.page(px(.56) - 160 + i * 52, 520, 1.05), KP({ on: 4, wait: L(4, '@four') + i * 130 })); }).join('') + t.txt(px(.56) + 36, 513, 'about payment times,', { on: 4, wait: '@payment' }) + t.txt(px(.56) + 36, 547, 'not about the weather', { on: 4, wait: '@times' }, B);
    return { s: s };
  };

  // step 12: first the payment, then the rule
  S[12] = function () {
    var s = '', y = 236;
    s += t.pers('Olivia', 146, 290, 1.6, { on: 0, now: ['1@olivia'] }) + t.tag('Olivia', 146, 340, { on: 0, now: ['1@olivia'] }) + t.txt(262, 160, 'First', { on: 2, wait: '@first' }, B) + t.box(262, y, 280, 'data', 'Read the payment', { on: 0, now: ['2@learn'] }) + t.right(554, 606, y, { on: 2, wait: '@learn' }) + t.box(620, y, 150, '', 'FAILED', { on: 2, now: ['2@failed'], wait: '@failed' });
    s += t.right(782, 836, y, { on: 3, wait: '@then' }) + t.txt(850, 160, 'Then', { on: 3, wait: '@then' }, B) + t.box(850, y, 334, 'data', 'Search for the rule', { on: 0, now: ['3@rule'] }) + t.ltag('for a failed payment', 850, 306, { on: 3, now: ['3@search'], wait: '@which' });
    s += t.sheet(X, 412, 1088, 180, { on: 0 }) + t.txt(X + 28, 456, 'Two rules for your search', { on: 0 }, B) + t.txt(X + 28, 508, '1. A weak match: return no text.', { on: 4, wait: '@no' }) + t.txt(X + 28, 558, '2. Do not trust that limit alone.', { on: 4, wait: '@trust' });
    s += t.box(X + 640, 502, 190, '', '0.44: stop', { on: 4, wait: '@weak' }) + t.box(X + 860, 502, 190, '', '0.56: gets in', { on: 4, wait: '@limit' });
    return { s: s };
  };

  // step 13: three gates
  var GATES = [['1. Known sources', 'Did the agent see', 'each source?'], ['2. Some evidence', 'A source, or a check', 'of the account?'], ['3. Enough evidence', 'Another model says', 'yes or no.']];
  S[13] = function () {
    var s = '', w = 330, y = 262, W = ['first', 'second', 'third'];
    s += t.msg(X, 130, ['The late fee is $30. [late-fees.md#1]'], { on: 0, now: ['1@reply'] }, { fill: '#E1ECE2' }) + t.note(X + 460, 162, 'A reply, with its source', { on: 0 }) + t.down(X + 165, 190, y - 8, { on: 1, wait: '@gates' });
    GATES.forEach(function (g, i) { var x = X + i * 379; s += t.card(x, y, w, g, { on: 1, now: [(i + 2) + '@' + W[i]], wait: L(1, '@three') + i * 200 }) + (i ? t.right(x - 42, x - 10, y + 64, { on: 1, wait: L(1, '@three') + i * 200 }) : ''); });
    [['No: refuse', 2, '@refuses'], ['No: refuse', 3, '@refuses'], ['No: one more try', 4, '@enough']].forEach(function (q, i) { s += t.tag(q[0], X + 165 + i * 379, y + 172, { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += t.box(X, 552, 330, 'code', 'The gates are code', { on: 1, now: ['1@code'], wait: '@code' }) + t.ar('M' + (X + 1040) + ',' + (y + 138) + ' V482', [X + 1040, 494], { on: 4, wait: '@evidence' }, GREEN, { a: 90 }) + t.tag('Yes', X + 982, 492, { on: 4, now: ['4@evidence'], wait: '@evidence' }) + t.pers('Olivia', X + 1040, 618, 1.35, { on: 1, now: ['1@goes'], wait: '@goes' }, { pose: 'phone' });
    return { s: s };
  };

  // step 14: the run. Page: worked example, PAY-0043
  S[14] = function () {
    var s = '', w = 540, x = 700, W = 484;
    s += t.paper(X, 112, w, 230, 'The run of the agent', t.PLUM, { on: 0, now: ['1@agent'] }) + t.row(X, 212, w, '1. The router', 'account', { on: 1, wait: '@olivia' }) + t.row(X, 262, w, '2. Payment PAY-0043', 'read', { on: 1, now: ['1@payment'], off: 2, wait: '@reads' }) + t.row(X, 262, w, '2. Payment PAY-0043', 'FAILED', { on: 2, now: ['2@failed'], wait: '@failed' }) + t.row(X, 312, w, '3. The agent stops', '', { on: 3, now: ['3@stops'], wait: '@stops' });
    s += t.dash(X, 374, w, 74, 'Search for the retry rule: never', { on: 3, now: ['3@searches'], wait: '@never' });
    s += t.pers('Olivia', x + 44, 250, 1.4, { on: 0, now: ['1@olivia'] }, { pose: 'phone' }) + t.msg(x + 104, 132, ['Will you try it again?'], { on: 1, wait: '@asks' }, { fill: '#DCE5F4' });
    s += t.paper(x, 292, W, 156, 'The reply', t.RED, { on: 4, now: ['4@says'], wait: '@even' }) + t.txt(x + 24, 388, 'The docs do not say anything', { on: 4, wait: '@docs' }) + t.txt(x + 24, 422, 'about a second try.', { on: 4, wait: '@docs' }) + t.no(x + W - 34, 332, { on: 4, wait: '@no' });
    s += t.box(X, 556, 150, '', 'The reply', { on: 6, now: ['6@reply'], wait: '@gates' }) + t.right(X + 158, X + 196, 556, { on: 6, wait: '@gates' });
    [0, 1, 2].forEach(function (i) { s += t.box(X + 206 + i * 200, 556, 180, '', 'Gate ' + (i + 1), { on: 0, now: ['6@gates'] }); });
    s += t.right(X + 794, X + 844, 556, { on: 6, wait: '@stop' }) + t.tag('?', X + 880, 556, { on: 6, now: ['6@reply'], wait: '@stop' });
    return { s: s };
  };

  // step 15: the gates let it out
  S[15] = function () {
    var s = '', w = 600, x = 740, W = 444;
    s += t.paper(X, 112, w, 240, 'The reply to Olivia at the gates', t.RED, { on: 0, now: ['1@out'] }) + t.row(X, 212, w, 'Gate 1: no unknown source', '', { on: 1, wait: '@they' }) + t.row(X, 264, w, 'Gate 2: the account was checked', '', { on: 1, now: ['2@account', '2@second'], wait: L(1, '@let') }) + t.row(X, 316, w, 'Gate 3: only for a reply with a source', '', { on: 1, wait: L(1, '@out') });
    [204, 256, 308].forEach(function (y, i) { s += t.ok(X + w - 36, y, { on: 1, wait: L(1, ['@they', '@let', '@out'][i]) + 300 }); });
    s += t.dash(X, 392, w, 104, '', { on: 3, wait: '@no' }) + t.txt(X + 26, 436, 'A reply about a rule needs a source.', { on: 3, wait: '@rule' }, B) + t.txt(X + 26, 472, 'No gate asks for it.', { on: 3, wait: '@asks' });
    s += t.paper(x, 112, W, 240, 'Good replies', t.TEAL, { on: 4, now: ['4@good'], wait: '@good' }) + [0, 1, 2, 3, 4].map(function (i) { return part(k.page(x + 58 + i * 80, 230, 1.2), KP({ on: 4, wait: L(4, '@good') + i * 130 })) + t.no(x + 58 + i * 80, 288, { on: 5, wait: L(5, '@five') + 250 + i * 130 }); }).join('') + t.txt(x + W / 2, 334, 'refused five times in one run', { on: 5, wait: '@refused' }, { a: 'middle' });
    s += t.pers('Olivia', x + W / 2, 380, 2, { on: 0, off: 4 }, { pose: 'phone' }) + t.tag('Olivia reads the reply', x + W / 2, 434, { on: 0, off: 4, now: ['1@out'] });
    s += t.tag('The model of gate 3 said no', x + W / 2, 420, { on: 5, now: ['5@model'], wait: '@model' });
    s += t.tag('A gate stops only what it checks', 640, 578, { on: 6, now: ['6@gate'], wait: '@gate' });
    return { s: s };
  };

  // step 16: 18 of 21, 13 to 16 of 21; 1 and about 4 calls (qwen3.5:9b, the table of the page)
  S[16] = function () {
    var s = '', x = 290, u = 30, bar = function (y, n, c, o) { return t.rect(x, y, n * u, 48, c, o); };
    s += t.txt(x, 150, '21 test questions, the same for both', { on: 0, wait: 0 }, B) + t.txt(1184, 150, 'Calls for each', { on: 0 }, { a: 'end', s: t.bold });
    [[190, 'Pipeline'], [290, 'Agent']].forEach(function (q) { s += t.txt(X, q[0] + 32, q[1], { on: 0 }, B) + part('<rect x="' + x + '" y="' + q[0] + '" width="' + 21 * u + '" height="48" rx="8" fill="#F1F3F7" stroke="#C3CAD8" stroke-width="1.2"/>', KP({ on: 0 })); });
    s += bar(190, 18, '#A9C3AB', { on: 3, wait: '@passes' }) + t.txt(x + 18, 222, '18 passed', { on: 3, wait: '@eighteen' }, B) + bar(290, 16, '#DCE3EF', { on: 4, wait: '@sixteen' }) + bar(290, 13, '#A9BEDC', { on: 4, wait: '@passes' }) + t.txt(x + 18, 322, '13 to 16 passed', { on: 4, wait: '@thirteen' }, B);
    s += t.rect(1000, 200, 28, 28, NAVY, { on: 3, wait: '@one' }) + t.txt(1184, 222, '1', { on: 3, wait: '@one' }, { a: 'end', s: t.bold }) + t.dots(1000, 300, 4, 4, 28, NAVY, { on: 4, wait: '@four' }, 120) + t.txt(1184, 322, '4', { on: 4, wait: '@four' }, { a: 'end', s: t.bold });
    s += t.tag('More calls, and a worse result', x + 178, 392, { on: 5, now: ['5@worse'], wait: '@more' });
    s += t.card(X, 450, 520, ['It stopped before a search', 'It answered too early.'], { on: 6, now: ['6@stopped'], wait: '@stopped' }, t.RED) + t.card(664, 450, 520, ['Its checker said no', 'The evidence was good.'], { on: 6, now: ['6@checker'], wait: '@checker' }, t.RED);
    s += t.note(X, 602, 'Our test with the local model qwen3.5:9b. Three runs of each bot.', { on: 2, wait: '@test' });
    return { s: s };
  };

  // step 17: two kinds of question
  S[17] = function () {
    var s = '', y1 = 186, y2 = 382;
    s += t.txt(X, 134, 'A question about a rule', { on: 0 }, B) + t.msg(X, y1 - 24, ['How much is the late fee?'], { on: 0, now: ['2@questions'] }, { fill: '#DCE5F4' }) + t.right(422, 470, y1, { on: 2, wait: '@need' }) + t.box(484, y1, 230, 'data', 'One search', { on: 2, now: ['2@search'], wait: '@search' }) + t.right(726, 780, y1, { on: 2, wait: '@pipeline' }) + t.box(794, y1, 250, 'code', 'Pipeline', { on: 0, now: ['2@pipeline'] }) + t.ok(1084, y1, { on: 2, wait: '@well' });
    s += t.txt(X, 330, 'The question of Olivia', { on: 0 }, B) + t.msg(X, y2 - 24, ['Will you try it again?'], { on: 0, now: ['3@question'] }, { fill: '#DCE5F4' }) + t.right(422, 470, y2, { on: 3, wait: '@state' }) + t.box(484, y2, 230, 'data', 'FAILED?', { on: 3, now: ['3@state'], wait: '@state' }) + t.ltag('The rule depends on it', 484, 454, { on: 3, now: ['3@depends'], wait: L(3, '@payment') }) + t.right(726, 780, y2, { on: 4, wait: '@goes' }) + t.box(794, y2, 250, 'model', 'Agent', { on: 0, now: ['4@agent'] });
    s += t.dash(1070, y2 - 32, 114, 64, 'Gate', { on: 5, now: ['5@gate'], wait: '@gate' }) + t.ltag('You build it in the lab', 794, 454, { on: 5, now: ['5@build'], wait: '@build' });
    s += t.card(X, 526, 1088, ['Use an agent where the next step depends on the last answer.'], { on: 6, now: ['6@agent'], wait: '@use' });
    return { s: s };
  };

  // step 18: the rules and the lab
  S[18] = function () {
    var s = '', w = 690, x = 830, W = 354, R = function (i, a, b, now, on, wt) { return t.row(X, 218 + i * 66, w, a, '', { on: 0, now: now }) + t.txt(X + w - 24, 218 + i * 66, b, { on: on, wait: now[0].slice(1) }, { a: 'end', s: t.bold }); };
    s += t.paper(X, 112, w, 360, 'Which bot for which question?', t.TEAL, { on: 0, now: ['1@agent'] }) + R(0, 'A question about a rule', 'Pipeline', ['3@pipeline'], 3, '@questions') + R(1, 'One answer decides the next step', 'Agent', ['4@agent'], 4, '@questions') + R(2, 'Who picks the path?', 'A router', ['5@router'], 5, '@router') + R(3, 'What does a gate stop?', 'Only what it checks', ['6@gate'], 6, '@gate');
    s += t.pers('Olivia', x + 60, 250, 1.6, { on: 0 }, { flip: 1 }) + t.box(x + 138, 152, 204, '', '18 of 21', { on: 2, now: ['2@pipeline'], wait: '@pipeline' }) + t.txt(x + 240, 220, 'the pipeline', { on: 2, wait: '@pipeline' }, { a: 'middle' }) + t.txt(x + 240, 254, 'a quarter of the calls', { on: 2, wait: '@quarter' }, { a: 'middle' });
    s += t.paper(x, 312, W, 160, 'The lab on the page', t.PLUM, { on: 7, now: ['7@lab'], wait: '@lab' }) + t.txt(x + 24, 412, '1. Add the gate', { on: 8, wait: '@add' }) + t.txt(x + 24, 450, '2. Count again', { on: 9, wait: '@count' });
    s += t.card(X, 526, 1088, ['The missing gate: a reply about a rule needs a source from the docs.'], { on: 8, now: ['8@rule'], wait: '@missing' }, GREEN);
    return { s: s };
  };
})();
KIT.w3.mid({ 10: 15, 11: 30, 12: 25, 14: 30, 15: 22, 16: 20, 17: 25, 18: 30 });
