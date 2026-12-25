/* Steps 1 to 8: the script that fails, one request, one reply, the providers, the helper, the SDK, the lines of the reply, the empty reply. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, tok = k.tok, L = t.L, st = tok.s, nu = tok.n;
  var OLD = [['client.messages.create('], ['  model=' + st('"claude-haiku-5-5"') + ','], ['  max_tokens=' + nu('1024') + ','], ['  temperature=' + nu('0.7') + ','], ['  messages=[...],'], [')']];
  t.OLD = OLD;

  // step 1: the old script
  S[1] = function () {
    var s = '', X = 262, W = 474;
    s += t.who('Max', 156, 480, 1.4, { on: 0, now: ['1@max', '4@max', '5@he'] }, { pose: 'type' }) + t.code(X, 112, W, 'Script from an old tutorial', OLD.map(function (l, i) { return [l[0], { on: 1, wait: L(1, '@script') + i * 160 }]; }), { on: 0, now: ['1@script'] });
    s += t.net(1080, 230, 1, 'm1', { on: 2, now: ['2@model'], wait: '@model' }, 'Claude') + t.ltag('Write about my bill', 760, 128, { on: 2, off: 3, now: [], wait: '@text' });
    s += t.ar('M748,240 H830', 0, { on: 3, wait: '@no' }, RED) + t.no(852, 240, { on: 3, wait: '@no' }) + t.ltag('No request leaves', 760, 296, { on: 3, now: ['3@request'], wait: '@no' });
    s += part('<rect x="' + X + '" y="470" width="' + W + '" height="56" rx="10" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + k.mono(X + 24, 506, 'TypeError'), KP({ on: 3, wait: '@error' }));
    s += [['The key?', 822], ['The name?', 974], ['The text?', 1124]].map(function (q, i) { return t.tag(q[0], q[1], 430, { on: 4, now: ['4@guess'], wait: L(4, '@guess') + i * 250 }); }).join('') + t.tag('Start with one small call', 981, 510, { on: 5, now: ['5@smallest'], wait: '@smallest' });
    return { s: s };
  };

  // step 2: the request
  S[2] = function () {
    var s = '', X = 96, W = 740, y = function (i) { return 112 + 90 + i * 44; }, ln = [['{', 2, '@json'], ['  ' + st('"model"') + ': ' + st('"qwen3.5:4b"') + ',', 3, '@model'], ['  ' + st('"messages"') + ': [{', 4, '@messages'], ['     ' + st('"role"') + ': ' + st('"user"') + ',', 5, '@role'], ['     ' + st('"content"') + ': ' + st('"Write a one-line bill reminder."'), 5, '@content'], ['  }]', 4, '@messages'], ['}', 2, '@json']];
    s += t.code(X, 112, W, 'The request (JSON)', ln.map(function (l, i) { return [l[0], { on: l[1], wait: l[2], now: i && i < 5 ? [l[1] + l[2]] : [], }];  }), { on: 1, now: ['1@request'], wait: '@request' }, '#5E9698', 44) + t.who('Max', 150, 636, 1.05, { on: 0, now: ['2@max'] }, {}, 0) + t.tag('Max', 224, 614, { on: 0, now: ['2@max'] });
    s += t.net(1070, 240, 1.05, 'm2', { on: 1, now: ['3@model', '6@model'], wait: '@model' }, 'Model') + t.ar('M850,240 H946', [958, 240], { on: 1, wait: '@request' });
    s += t.ltag('Who answers', 578, y(1), { on: 3, now: ['3@name'], wait: '@exact' }) + t.ltag('The chat', 578, y(2), { on: 4, now: ['4@list'], wait: '@list' }) + t.ltag('Who wrote it', 578, y(3), { on: 5, now: ['5@who'], wait: '@who' });
    s += t.tag('On his own computer', 1040, 430, { on: 6, now: ['6@computer'], wait: '@local' }) + t.tag('Cost: 0', 1040, 486, { on: 6, now: ['6@nothing'], wait: '@costs' });
    s += t.txt(196, 566, 'JSON: names, and a value for each name', { on: 2, wait: '@names' }, B);
    return { s: s, go: { 6: function (mv) { if (mv) k.pulse('m2', mv, [L(6, '@model')]); } } };
  };

  // step 3: the reply
  S[3] = function () {
    var s = '', X = 96, W = 730, ln = [['{' + st('"message"') + ': {' + st('"role"') + ': ' + st('"assistant"') + ',', 1, '@json'], ['  ' + st('"content"') + ': ' + st('"Don\'t forget to pay your bill'), 2, '@answer'], ['     ' + st('by [due date] to avoid late fees!"') + '},', 2, '@answer'], [' ' + st('"finish_reason"') + ': ' + st('"stop"') + ',', 3, '@finish'], [' ' + st('"usage"') + ': {' + st('"prompt_tokens"') + ': ' + nu('19') + ',', 4, '@usage'], ['           ' + st('"completion_tokens"') + ': ' + nu('17') + '}}', 4, '@usage']];
    s += t.code(X, 112, W, 'The reply (shortened)', ln.map(function (l, i) { return [l[0], { on: l[1], wait: l[2], now: i ? [l[1] + l[2]].concat(i > 3 ? ['5@' + (i > 4 ? 'seventeen' : 'nineteen')] : []) : [] }]; }), { on: 0, now: ['1@json'] }, GREEN);
    s += t.net(1066, 196, .92, 'm3', { on: 0, now: ['1@model'] }, 'Local model') + t.ar('M966,196 H852', [840, 196], { on: 1, wait: '@back' }, GREEN, { a: 180 });
    s += t.ltag('1  The answer', 850, 356, { on: 2, now: ['2@first'], wait: '@first' }) + t.ltag('2  Why it stopped', 850, 404, { on: 3, now: ['3@second'], wait: '@second' }) + t.ltag('3  The tokens', 850, 452, { on: 4, now: ['4@third'], wait: '@third' });
    s += t.txt(X, 510, 'Question: 19 tokens', { on: 5, wait: '@nineteen' }, B) + t.cells(X + 270, 502, 19, 'blue', { on: 5, wait: '@nineteen' }, 20, 24) + t.txt(X, 554, 'Answer: 17 tokens', { on: 5, wait: '@seventeen' }, B) + t.cells(X + 270, 546, 17, 'ok', { on: 5, wait: '@seventeen' }, 20, 24);
    s += t.card(850, 500, 334, ['Paid service', 'a key, and a price for tokens'], { on: 6, now: ['6@paid'], wait: '@paid' }) + t.note(X, 612, 'Real run on our computer', { on: 5, wait: '@nineteen' });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('m3', mv, [0]); } } };
  };

  // step 4: three providers, two formats
  S[4] = function () {
    var s = '', X = 96, W = 1088, xs = [120, 400, 640, 960], ys = [208, 268, 328];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="250" rx="12"/><path class="rule" d="M' + X + ',168 H' + (X + W) + '"/>' + text(xs[0], 149, 'Provider', B) + text(xs[1], 149, 'Cost', B), KP({ on: 0 })) + t.txt(xs[2], 149, 'Chat Completions', { on: 4, wait: '@chat' }, B) + t.txt(xs[3], 149, 'Messages', { on: 5, wait: '@messages' }, B);
    s += [['Ollama', 'none, no key', 2, '@ollama', 'cost'], ['OpenAI', 'paid', 3, '@openai', 'paid'], ['Claude', 'paid', 3, '@claude', 'paid']].map(function (q, i) { return part(k.hi(X + 10, ys[i], W - 20) + text(xs[0], ys[i] + 8.2, q[0], B), { cls: 'keep', on: q[2], wait: q[3], now: [q[2] + q[3]] }) + t.txt(xs[1], ys[i] + 8.2, q[1], { on: q[2], wait: '@' + q[4] }); }).join('');
    s += t.ok(xs[2] + 80, ys[1], { on: 4, wait: '@chat' }) + t.ok(xs[2] + 80, ys[0], { on: 4, wait: '@accepts' }) + t.ok(xs[3] + 50, ys[2], { on: 5, wait: '@messages' }) + t.ok(xs[3] + 50, ys[0], { on: 5, wait: '@accepts' });
    s += [0, 1, 2].map(function (i) { var x = X + i * 372, o = { on: 6, now: ['6@script'], wait: L(6, '@many') + i * 220 }; return t.paper(x, 396, 344, 214, 'Script ' + (i + 1), '#6E86AB', o) + ['if Ollama ...', 'if OpenAI ...', 'if Claude ...'].map(function (q, j) { return t.line(x + 12, 488 + j * 42, 320, tok.k('if') + q.slice(2), { on: 6, wait: L(6, '@know') + j * 200 + i * 80, now: ['6@differences'] }); }).join(''); }).join('');
    return { s: s };
  };

  // step 5: the helper
  S[5] = function () {
    var s = '', H = 452, W = 360, px = 1064, py = [160, 344, 528];
    s += [0, 1, 2].map(function (i) { return t.paper(96, 134 + i * 160, 220, 118, 'Script ' + (i + 1), '#6E86AB', { on: 0, now: ['2@scripts', '5@scripts'] }) + t.line(108, 226 + i * 160, 196, 'if Ollama ...', { on: 0, off: '2@calls' }) + t.line(108, 226 + i * 160, 196, 'chat(...)', { on: 2, wait: L(2, '@calls') + i * 160, now: ['2@chat'] }); }).join('');
    s += t.win(H, 150, W, 266, 'llm.py: the helper file', 'code', { on: 1, now: ['1@helper'], wait: '@helper' });
    s += t.row(H, 254, W, 'in', 'a list of messages', { on: 3, now: ['3@messages'], wait: '@list' }) + t.row(H, 306, W, 'out', 'the text', { on: 3, now: ['3@text'], wait: '@gives' }) + t.txt(H + 24, 376, 'All differences are here', { on: 1, wait: '@differences' }, B);
    s += [193, 353, 513].map(function (y, i) { var e = 250 + i * 34; return t.ar('M328,' + y + ' H380 V' + e + ' H426', [438, e], { on: 2, wait: L(2, '@calls') + i * 160 }); }).join('');
    s += t.paper(H, 450, W, 112, 'LLM_PROVIDER', '#84749B', { on: 4, now: ['4@setting', '5@setting'], wait: '@setting' }) + t.txt(H + 26, 542, 'ollama', { on: 4, off: '5@changes', wait: '@local' }, B) + t.txt(H + 26, 542, 'claude', { on: 5, wait: '@changes' }, B);
    s += [['Local model', 'm5a'], ['OpenAI', 'm5b'], ['Claude', 'm5c']].map(function (q, i) { return t.net(px, py[i] - 10, .62, q[1], { on: 0, now: i === 0 ? ['4@local'] : i === 2 ? ['5@provider'] : [] }, q[0]); }).join('');
    s += t.ar('M826,250 H890 V150 H980', [992, 150], { on: 4, off: '5@changes', wait: '@local' }) + t.ar('M826,316 H890 V518 H980', [992, 518], { on: 5, wait: '@changes' }) + t.tag('The scripts stay the same', 250, 620, { on: 5, now: ['5@same'], wait: '@scripts' });
    return { s: s };
  };

  // step 6: the call with the SDK
  S[6] = function () {
    var s = '', X = 96, W = 1088, ln = [['client = llm.claude_client()', 1, '@call', []], ['resp = client.messages.create(', 2, '@function', ['2@function']], ['    model=llm.claude_model(),', 4, '@name', ['4@model']], ['    max_tokens=' + nu('1024') + ',', 5, '@cap', ['5@tokens']], ['    messages=[{' + st('"role"') + ': ' + st('"user"') + ', ' + st('"content"') + ': QUESTION}],', 4, '@list', ['4@messages']], [')', 2, '@function', []]];
    s += t.code(X, 112, W, 'first_call.py (shortened)', ln.map(function (l) { return [l[0], { on: l[1], wait: l[2], now: l[3] }]; }), { on: 0, now: ['1@call'] }, 0, 40);
    s += t.ltag('The local model', 900, 282, { on: 4, now: ['4@model'], wait: '@model' }) + t.ltag('The cap: not more than this', 850, 322, { on: 5, now: ['5@cap'], wait: '@cap' });
    var y = 536, f = [['Code of Max', 96, 184, 0, 0], ['Claude SDK', 366, 184, 2, '@sdk'], ['Web request', 636, 184, 2, '@web']];
    s += f.map(function (q) { return t.block(q[1], y - 32, q[2], 64, q[0], '#fff', '#AEB8CB', { on: q[3], wait: q[4], now: q[4] ? [q[3] + q[4]] : [] }); }).join('') + t.net(1010, y - 10, .66, 'm6', { on: 3, now: ['3@model'], wait: '@local' }, 'Local model');
    s += t.ar('M290,' + y + ' H342', [354, y], { on: 2, wait: '@sdk' }) + t.ar('M560,' + y + ' H612', [624, y], { on: 2, wait: '@web' }) + t.ar('M830,' + y + ' H916', [928, y], { on: 3, wait: '@goes' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m6', mv, [L(3, '@model')]); } } };
  };

  // step 7: the output
  S[7] = function () {
    var s = '', X = 96, W = 640, ln = [['model: qwen3.5:4b', 1, '@prints', []], ["block types: ['text']", 2, '@list', ['2@blocks', '3@type']], ['answer: An idempotency key is ...', 3, '@answer', ['3@answer']], ['stop_reason: end_turn', 4, '@stop', ['4@reason']], ['tokens: 25 in (24 from the cache), 37 out', 5, '@call', ['5@tokens']], ['request id: none (the local model ...)', 6, '@id', ['6@id']]];
    s += t.code(X, 124, W, 'The reply, part by part', ln.map(function (l) { return [l[0], { on: l[1], wait: l[2], now: l[3] }]; }), { on: 0, now: ['1@reply'] }, GREEN, 56);
    var y = function (i) { return 214 + i * 56; }, a = function (i, o) { return t.ar('M748,' + y(i) + ' H790', [802, y(i)], o); };
    s += t.ltag('One block, its type is text', 814, y(1), { on: 3, now: ['3@block'], wait: '@block' }) + a(1, { on: 3, wait: '@block' }) + t.ltag('The end of the answer', 814, y(3), { on: 4, now: ['4@end#2'], wait: '@end#2' }) + a(3, { on: 4, wait: '@end#2' });
    s += t.ltag('Read 25, wrote 37', 814, y(4), { on: 5, now: ['5@output'], wait: '@input' }) + a(4, { on: 5, wait: '@input' }) + t.ltag('For the support', 814, y(5), { on: 6, now: ['6@support'], wait: '@support' }) + a(5, { on: 6, wait: '@support' });
    s += t.note(X, 616, 'Real run on our computer. The answer is shortened.', { on: 1, wait: '@prints' });
    return { s: s };
  };

  // step 8: no answer
  S[8] = function () {
    var s = '', X = 760, W = 424;
    s += t.who('Max', 150, 420, 1.4, { on: 0, now: ['2@max'] }, { pose: 'type' }) + part(k.msg(212, 150, ['What is an', 'idempotency key?']).s, KP({ on: 2, wait: '@question' })) + t.tag('max_tokens = 60', 318, 260, { on: 2, now: ['2@sixty'], wait: '@cap' });
    s += t.net(612, 246, 1, 'm8', { on: 0, now: ['5@model'] }, 'Local model') + t.ar('M458,190 H506', [518, 190], { on: 2, wait: '@question' }) + t.ar('M708,246 H734', [746, 246], { on: 2, wait: '@tokens' }, GREEN) + t.block(X, 200, W, 92, 'A reply with no answer?', '#F4E2DD', RED, { on: 1, off: '2@tokens', wait: '@no' });
    s += t.win(X, 112, W, 330, 'The reply', 'chat', { on: 2, now: ['3@reply'], wait: '@tokens' }) + t.block(X + 24, 184, W - 48, 62, 'Block: thinking', '#E2DAEA', '#84749B', { on: 3, now: ['3@thinking'], wait: '@block' });
    s += t.row(X, 306, W, 'stop_reason', 'max_tokens', { on: 4, now: ['4@max'], wait: '@stop' }) + t.row(X, 364, W, 'Answer', '0 characters', { on: 4, now: ['4@zero'], wait: '@answer' }, { s: 'font-weight:650;fill:#8E4636' });
    s += t.tag('Where is the answer?', 640, 540, { on: 5, now: ['5@answer'], wait: '@where' }) + t.note(X + 24, 420, 'Real run on our computer', { on: 4, wait: '@stop' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m8', mv, [L(2, '@again')]); } } };
  };
})();
