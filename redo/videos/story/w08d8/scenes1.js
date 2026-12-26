/* Steps 2 to 4, 8, 10, 11, 13 and 14: the pull request, the library (one time), the trace, the two repairs, the choice, dos and don'ts. */
(function () {
  var k = KIT, S = k.S, t = k.w3, z = k.o8, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, C = k.tokd, BAD = '#8E4636';

  S[2] = function () {
    var s = t.pers('Olivia', 176, 300, 1.8, { on: 0, now: ['1@olivia', '6@olivia'] }) + t.tag('Olivia', 176, 352, { on: 0, now: ['1@olivia', '6@olivia'] }), X = 380;
    s += w.phone(X, 106, 236, { on: 1, off: 3, now: ['1@bot'], wait: '@help' }, { name: 'Help bot', h: 292 }) + w.chat(X, 106, 236, [{ me: 1, t: 'How much is the late fee?', o: { on: 1, off: 3, wait: '@help' } }]);
    s += w.pr(652, 106, 532, 62, 'Replace our bot with an agent', 84, { on: 2, off: 5, now: ['2@pull'], wait: '@max' }) + w.pr(652, 106, 532, 286, 'Replace our bot with an agent', 84, { on: 5, now: [], wait: 0 }) + w.comment(670, 176, 496, 'max', [['It can do more, so it must be better.', '', { on: 5, now: ['5@better'], wait: '@max' }]], { on: 5, wait: '@max' }) + w.comment(670, 284, 496, 'olivia', [['First I test both bots.', '', { on: 6, now: ['6@tests'], wait: '@tests' }]], { on: 6, wait: '@so' });
    s += t.duo ? '' : '';
    s += t.txt(96, 446, 'The bot of today: a pipeline', { on: 3, wait: '@bot' }, B) + [['data', 'Finds a text', 3, '@finds'], ['model', 'Writes the answer', 3, '@writes'], ['doc', 'Adds the source', 3, '@rag']].map(function (q, i) { var x = 96 + i * 290; return t.box(x, 496, 262, q[0], q[1], { on: q[2], now: i ? [q[2] + q[3]] : ['3@finds', '4@same'], wait: q[3] }) + (i < 2 ? t.right(x + 264, x + 288, 496, { on: 3, wait: ['@writes', '@rag'][i] }) : ''); }).join('') + t.tag('RAG', 1050, 496, { on: 3, now: ['3@rag'], wait: '@rag' });
    s += t.txt(96, 588, 'The new bot: an agent', { on: 5, wait: 0 }, B) + t.box(380, 580, 560, 'model', 'The model picks each step', { on: 5, now: ['5@model'], wait: '@model' });
    return { s: s, dy: 2 };
  };

  S[3] = function () {
    var s = t.hall(['1@desks', '3@clerk', '4@clerk'], ['1@desks'], ['1@desks', '2@desk', '3@clerk'], ['1@desks']), x = 724, W = 460;
    s += '<g id="bp3">' + t.onDesk('BookPile', 0, -28, 0, { on: 3, now: ['3@books'], wait: '@four' }, { n: 4 }, 18) + '</g>' + t.visitor(0, { on: 0, now: ['1@olivia', '2@she'] });
    s += t.paper(x, 112, W, 164, 'The slip of paper', '#B98D5E', { on: 2, now: ['2@slip'], wait: '@slip' }) + t.txt(x + 24, 212, 'My book is late.', { on: 2, wait: '@book' }) + t.txt(x + 24, 248, 'What must I pay?', { on: 2, wait: '@what' });
    s += t.down(x + W / 2, 286, 326, { on: 3, wait: '@brings' }) + t.card(x, 334, W, ['The four best books'], { on: 3, now: ['3@four', '4@rules'], wait: '@four' }, t.TEAL) + t.tag('The same way for each slip', x + W / 2, 446, { on: 3, now: ['3@same'], wait: '@same' });
    s += t.txt(x + W - 22, 372, 'One: the rules', { on: 4, wait: '@one' }, { a: 'end', c: 'k' }) + t.dash(x, 500, W, 80, 'The card of Olivia: not read', { on: 4, wait: '@card' });
    return { s: s, go: { 3: function (mv) { var a = Math.max(20, L(3, '@four', 0)); k.fly('bp3', mv, [[0, [34, -92], 1], [a, [34, -92], 1, 'ease-in-out'], [a + 900, [0, 0], 1]]); } } };
  };
  S[4] = function () {
    var s = t.hall([], ['1@librarian', '2@librarian'], [], ['1@desk', '1@librarian', '2@librarian']), x = 700, W = 484, m = x + W / 2;
    s += '<g id="bp4">' + t.onDesk('BookPile', 1, -31, 0, { on: 2, now: ['2@book'], wait: '@book' }, { n: 1, c: 1 }, 18) + '</g><g id="ls4">' + t.onDesk('Sheet', 1, -5, 0, { on: 3, now: ['3@list#2'], wait: '@goes' }, { s: .48 }, 16) + '</g>' + t.visitor(1, { on: 0, now: ['4@olivia'] });
    s += t.card(x, 112, W, ['1. The card of Olivia', 'Her book is two weeks late.'], { on: 1, now: ['1@card', '1@late'], wait: '@card' }, t.PLUM);
    s += t.down(m, 216, 254, { on: 2, wait: '@rule' }) + t.card(x, 262, W, ['2. The book with the rules', 'Two weeks late: see the list of fees.'], { on: 2, now: ['2@rules', '3@points'], wait: '@book' }, t.TEAL);
    s += t.down(m, 366, 404, { on: 3, wait: '@points' }) + t.card(x, 412, W, ['3. The list of fees', 'Two weeks late: 2 dollars.'], { on: 3, now: ['3@list#2'], wait: '@list' }, t.TEAL);
    s += t.ltag('Each step needs the last one', x, 552, { on: 4, now: ['4@step'], wait: '@depends' }) + t.ltag('The full answer', x, 604, { on: 4, now: ['4@full'], wait: '@full' }) + t.note(x + W, 611, 'Example text', { on: 1, wait: '@card' }, 'end');
    return { s: s, go: { 2: function (mv) { var a = Math.max(20, L(2, '@book', 0)); k.fly('bp4', mv, [[0, [34, -92], 1], [a, [34, -92], 1, 'ease-in-out'], [a + 900, [0, 0], 1]]); }, 3: function (mv) { var a = Math.max(20, L(3, '@goes', 0)); k.fly('ls4', mv, [[0, [34, -92], 1], [a, [34, -92], 1, 'ease-in-out'], [a + 900, [0, 0], 1]]); } } };
  };

  // step 8: the trace of one run
  S[8] = function () {
    var s = '', X = 96, W = 660, R = 784, RW = 400;
    s += z.shell(X, 106, W, 8, 'Terminal: the trace of one run', [['$ uv run python -m rag_agent.agent \\', { on: 0 }], ['  "My payment PAY-0043 failed.', { on: 0 }], ['   Will you try it again?"', { on: 0 }], ['route   account', { on: 2, now: ['2@account'], wait: '@account' }], ['model   tool_use', { on: 2, wait: '@model' }], ['tool    billpay_get_payment_status', { on: 2, now: ['2@looks'], wait: '@looks' }], ['        "status": "FAILED"', { on: 2, now: ['2@failed'], wait: '@failed' }], ['model   end_turn', { on: 3, now: ['3@writes'], wait: '@writes' }]], { on: 0, now: ['1@trace'] });
    s += t.dash(X, 466, W, 64, 'docs_search_policies: did not run', { on: 3, wait: '@never' });
    s += w.who ? t.pers('Olivia', R + 70, 260, 1.5, { on: 0, off: '4@one', now: ['1@olivia'] }) : '';
    s += z.duo(R, 106, RW, 'One reply', '“The docs have no such rule.”', { on: 4, now: ['4@says'], wait: '@one' }, t.RED, { on: 4, wait: '@says' }) + z.duo(R, 218, RW, 'Another reply', 'Source: [docs_search_policies]', { on: 4, now: ['4@names'], wait: '@another' }, t.RED, { on: 4, wait: '@names' }) + t.ltag('This search never ran', R, 340, { on: 4, now: ['4@never'], wait: '@never' });
    s += t.txt(R, 424, 'The same question, 5 times', { on: 5, wait: '@same' }, B) + k.cells(R + 24, 474, 5, 5, function () { return 'bad'; }, { on: 5, wait: '@five', step: 160 }, 44, 54) + t.txt(R + 290, 482, '0 of 5', { on: 5, wait: '@no' }, { s: 'font-weight:650;fill:' + BAD }) + t.txt(R, 536, 'A reply with the rule', { on: 5, wait: '@rule' }, { c: 'k' });
    s += t.note(X, 572, 'Real runs with qwen3.5:9b', { on: 1, wait: '@trace' });
    return { s: s, dy: 8 };
  };

  // step 10: the new check, and its result
  S[10] = function () {
    var s = '', K = C.k, F = C.f, Q = C.s, W = 1088;
    s += z.file(96, 106, W, 'rag_agent/agent.py', [['RULE = re.' + F('compile') + '(r' + Q('"\\b(fee|late|again|limit|when|how much)\\b"') + ', re.I)', { on: 1, now: ['1@words'], wait: '@words' }, 'add'], [K('def') + ' ' + F('finish') + '(question, draft, hits, ...):', { now: ['1@check'] }], ['    ' + K('if') + ' RULE.' + F('search') + '(question) ' + K('and') + ' ' + K('not') + ' cited:', { on: 2, now: ['2@finds', '2@source'], wait: '@finds' }, 'add'], ['        ' + K('return') + ' None, ' + Q('"Search the policy docs for the rule first."'), { on: 2, now: ['2@search'], wait: '@must' }, 'add'], ['    ' + C.c('# the three old checks follow'), {}]], { on: 0 }, 'shorter here');
    s += t.sheet(96, 378, 640, 214, { on: 3, wait: 0 }) + t.txt(122, 422, 'The same question, 5 times', { on: 3, wait: '@five' }, B) + t.txt(122, 482, 'The agent finds the rule', { on: 3, wait: '@finds' }) + k.cells(472, 474, 5, 5, function (i) { return i < 4 ? 'ok' : 'bad'; }, { on: 3, wait: '@four', step: 140 }, 38, 48) + t.txt(122, 550, 'The reply has the rule', { on: 4, wait: '@all' }) + k.cells(472, 542, 5, 5, function () { return 'bad'; }, { on: 4, wait: '@five', step: 140 }, 38, 48);
    s += t.msg(790, 384, ['I don’t know based on the', 'Acme BillPay docs.'], { on: 4, now: ['4@know'], wait: '@say' }, {}) + z.duo(790, 498, 394, 'Check three: NO', 'But the text was good', { on: 5, now: ['5@check', '5@no'], wait: '@check' }, t.RED, { on: 5, wait: '@good' });
    return { s: s, dy: 6 };
  };

  // step 11: the no that meant something else
  S[11] = function () {
    var s = '', X = 96, W = 520;
    s += t.paper(X, 108, W, 240, 'What check three gets', t.GREY, { on: 0, now: ['1@text'] }) + t.txt(X + 26, 206, 'Question: Will you try it again?', { on: 0 }) + t.txt(X + 26, 250, 'Text: We do not retry a payment.', { on: 1, now: [], wait: '@text' }) + t.txt(X + 26, 310, 'Is this text enough? YES or NO', { on: 2, wait: '@enough' }, B);
    s += t.right(630, 684, 228, { on: 1, wait: '@second' }) + part('<g transform="translate(764 214) scale(.72)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m11') + '</g>' + k.label(764, 300, 'Second model'), { on: 1, now: ['1@model', '4@model'], wait: '@second' }) + t.right(846, 894, 214, { on: 4, wait: '@writes' }) + t.msg(908, 178, ['NO, we do not', 'try it again.'], { on: 4, now: ['4@no'], wait: '@no' }, {});
    s += z.duo(X, 376, 336, 'The check asked', 'Is the text enough? Yes', { on: 3, now: ['3@enough'], wait: '@enough' }, GREEN) + z.duo(X + 376, 376, 336, 'The customer asked', 'Will you try it again? No', { on: 4, now: ['4@customer'], wait: '@answer' }, NAVY) + z.duo(X + 752, 376, 336, 'The code reads “NO”', 'And refuses a good reply', { on: 5, now: ['5@no', '5@throws'], wait: '@reads' }, t.RED, { on: 5, wait: '@throws' });
    s += z.file(X, 496, 700, 'rag_agent/agent.py', [['CHECK = ' + C.s('"... Reply YES, or NO and what is missing."'), { on: 6, wait: 0 }, 'del'], ['CHECK = ' + C.s('"... Reply ENOUGH, or MISSING and what."'), { on: 6, now: ['6@enough'], wait: '@enough' }, 'add']], { on: 6, wait: 0 }) + k.cells(844, 566, 5, 5, function (i) { return i !== 1 ? 'ok' : 'bad'; }, { on: 6, wait: '@four', step: 140 }, 42, 54) + t.txt(1108, 574, '4 of 5', { on: 6, wait: '@four' }, { s: 'font-weight:650;fill:#4C7A57' }) + t.txt(822, 524, 'Replies with the rule', { on: 6, wait: '@now' }, B);
    return { s: s, dy: -2, go: { 4: function (mv) { if (mv) k.pulse('m11', mv, [L(4, '@model', 0)]); } } };
  };

  S[13] = function () {
    return { s: w.pr(640, 112, 544, 62, 'Replace our bot with an agent', 84, { on: 1, off: 2, now: ['1@pull'], wait: 0 }) + t.ltag('The pipeline stays', 640, 212, { on: 1, off: 2, now: [], wait: '@not' }) + z.qa([['Is one search enough?', 'For example a fee or a rule', 'The pipeline', '1 call, 18 of 21 tests', 2, '@search', 3, '@pipeline'], ['Do you know the steps?', 'First the payment, then the rule', 'Two steps in your code', 'All 5 replies have the rule', 4, '@steps', 5, '@code'], ['Can you not plan the steps?', 'Each result decides the next one', 'An agent', 'With checks, limits and a test', 6, '@result', 7, '@agent']]), dy: 6 };
  };
  S[14] = function () {
    return { s: z.dd([['Few tools for each label', 'A mistake stays small', 2, '@give'], ['Limit the calls', 'A model can go in circles', 3, '@limit'], ['Read the trace', 'The reply does not show the cause', 4, '@trace']], [['Trust the name of a source', 'Check that the text was read', 5, '@source'], ['Let a checker say yes or no', 'It can answer the customer', 6, '@checker'], ['Replace a simple bot early', 'Both need the same test first', 7, '@replace']]), dy: 24 };
  };
})();
