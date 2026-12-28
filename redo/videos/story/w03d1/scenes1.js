/* Steps 1 to 9: the empty reply, the exam (one time), the cap, one request, one reply, the helper file, the call with the SDK, the lines of the reply */
(function () {
  var k = KIT, S = k.S, t = k.h7, w4 = k.work, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, BAD = k.BAD, B = t.B, KP = t.KP, tok = k.tokd, C = k.tokd, L = t.L, st = tok.s, nu = tok.n, bold = 'font-weight:650', PLUM = '#84749B';
  var OLD = [['client.messages.create('], ['  model=' + st('"claude-haiku-5-5"') + ','], ['  max_tokens=' + nu('1024') + ','], ['  temperature=' + nu('0.7') + ','], ['  messages=[...],'], [')']];
  t.OLD = OLD;

  var R = { x: 352, y: 396, f: 1.48 }, TEACH = { top: '#B08A72', topD: '#8F6D57', hair: '#8C9099', cut: 'bob', glasses: 1, wears: 'cardigan', pants: '#4A5265', pantsD: '#3B4254' }, SX = 738, SW = 212, AX = 974, OTH = [{ top: '#93AB90', topD: '#748D72', hair: '#8A5A36', cut: 'pony' }, { top: '#D9C7AC', topD: '#B9A582', hair: '#2B2E3B', cut: 'crop' }, { top: '#B98D8A', topD: '#99706D', hair: '#4A3A33', cut: 'bob' }];
  // the exam room, and at the right the two papers from close up with the bar of the hour
  function room(full) {
    var a = full ? t.at(R, 56, -30) : t.at(R, 62, 30), q = t.at(R, 8, -38), s = t.pic('Classroom', R.x, R.y, R.f, { on: 0 }, { hour: 200, min: 0 });
    s += [[-62, 34, OTH[0]], [-4, 34, OTH[1]], [-60, -38, OTH[2]]].map(function (z) { var c = t.at(R, z[0], z[1]); return part(draw('WorkDesk', c[0], c[1], R.f * .8, { kind: 'exam', who: z[2], full: 1 }), { on: 0 }); }).join('');
    var de = part(k.halo(q[0], q[1], 76, 36) + draw('WorkDesk', q[0], q[1], R.f * .94, { kind: 'exam', who: k.CAST.Max, full: full, one: full }), KP({ on: 0, now: full ? ['1@max', '2@he'] : ['1@max'] }));
    s += part('<g id="te' + (full ? 1 : 0) + '">' + k.halo(a[0], a[1], 60, 28) + draw('Figure', a[0], a[1], R.f, Object.assign({ flip: 1 }, full ? {} : { pose: 'type' }, TEACH)) + '</g>', KP({ on: full ? 0 : 5, off: full ? '4@takes' : 99, now: full ? ['4@teacher'] : ['5@teacher'], wait: full ? 0 : '@teacher' }));
    // step 3: she reads one answer sheet
    if (!full) { var h = t.at({ x: q[0], y: q[1], f: R.f * .94 }, 10, 1, 28.4); s += part(k.answer(q[0] + a[0] - 23 - h[0], q[1] + a[1] - 62 - h[1], R.f * .94, 'an3'), KP({ on: 5, now: [], wait: '@teacher' })); }
    // at "takes" she has the answer sheet of Max in her hands
    if (full) s += part(k.halo(a[0], a[1], 60, 28) + draw('Figure', a[0], a[1], R.f, Object.assign({ flip: 1, pose: 'type' }, TEACH)), KP({ on: 4, now: ['5@she'], wait: '@takes' }));
    s += de;
    if (full) s += part(k.answer(q[0], q[1], R.f * .94, 'an'), KP({ on: 0, now: [] }));
    // the names, each with a line to its person. The teacher of step 4 stands at the wall until the hour is over
    var who = function (n, x, p, o) { return part(label(x, 604, n, p), o); }, F = [488, 432], N = [396, 472];
    return s + who('Max', 190, [q[0] - 22, q[1] + 12], { on: 0, now: ['1@max'] }) + (full ? who('Teacher', 470, F, { on: 0, off: '3@hour' }) + who('Teacher', 470, N, { on: 3, now: ['4@teacher'], wait: L(3, '@hour') + 550 }) : who('Teacher', 470, F, { on: 5, now: ['5@teacher'], wait: '@teacher' }));
  }
  function hour(o) { return t.txt(SX, 510, 'The hour of the exam', o, B) + part('<rect x="' + SX + '" y="526" width="448" height="34" rx="8" fill="#EEF0F4" stroke="#C3CAD8" stroke-width="1.2"/>', KP(o)); }
  // step 2: the function, and an empty line in the terminal
  S[2] = function () {
    k.dir = 'bill-app';
    var s = '', X = 290, W = 894;
    s += t.who('Max', 164, 420, 1.5, { on: 0, now: ['1@max', '3@he'] }, { pose: 'type' });
    s += w4.ide(X, 108, W, 246, 'reminder.py', { on: 0, now: ['1@app', '2@function'] }) + [C.k('def') + ' ' + C.f('reminder') + '(bill):', '    ' + C.k('return') + ' ask_model(', '        ' + st('"Write a one-line reminder for this bill: "') + ' + bill,', '        max_tokens=' + nu('60') + ')'].map(function (q, i) { return w4.src(X + 12, 188 + i * 42, W - 24, i + 1, q, { on: 0, now: i === 2 ? ['2@bill'] : i < 2 ? ['2@sends'] : [] }); }).join('');
    s += w4.term(X, 384, W, 180, 'Terminal: bill app', { on: 3, now: ['3@runs'], wait: '@runs' }) + w4.typ('ty2', X + 12, 460, W - 24, '$ python reminder.py \'water, $58.00, due on March 17\'', { on: 3, now: ['3@water'], wait: '@runs' }, L(3, '@runs') + 100, 42) + w4.cmd(X + 12, 498, W - 24, ' ', { on: 3, now: ['3@empty', '4@look'], wait: '@empty' }) + w4.cmd(X + 12, 536, W - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">bill-app</tspan> ', { on: 3, wait: '@empty' });
    s += t.tag('No reminder', 400, 606, { on: 3, now: ['3@empty'], wait: '@empty+300' }) + t.tag('No error', 580, 606, { on: 4, now: ['4@normal'], wait: '@normal' }) + t.tag('No trace', 750, 606, { on: 4, now: ['4@nothing'], wait: '@nothing' });
    return k.typed({ s: s }, 4);
  };

  S[3] = function () {
    var s = room(0), i;
    s += hour({ on: 2, wait: '@hour' });
    s += t.paper(SX, 118, SW, 340, 'Rough paper', PLUM, { on: 2, now: ['3@rough'], wait: '@paper' }) + t.paper(AX, 118, SW, 340, 'Answer sheet', NAVY, { on: 2, now: ['4@answer', '5@answer'], wait: '@paper+600' });
    s += ['First ideas', 'Calculations'].map(function (q, j) { return t.txt(SX + 26, 222 + j * 44, q, { on: 3, wait: j ? '@calculations' : '@ideas' }); }).join('') + t.txt(AX + 26, 222, 'The answer', { on: 4, wait: '@answer' });
    s += t.tag('She reads only this one', 1048, 610, { on: 5, now: ['5@only'], wait: '@only' });
    return { s: s };
  };

  S[4] = function () {
    var s = room(1), i, w = [150, 118, 156, 96, 140, 156, 110, 146];
    s += hour({ on: 0 }) + t.paper(SX, 118, SW, 340, 'Rough paper', PLUM, { on: 0, now: ['1@notes', '3@notes'] }) + t.paper(AX, 118, SW, 340, 'Answer sheet', NAVY, { on: 4, wait: '@takes', now: ['4@sheet', '6@sheet'] });
    for (i = 0; i < 8; i++) s += part('<path d="M' + (SX + 28) + ',' + (208 + i * 31) + ' h' + w[i] + '" stroke="#A99BBF" stroke-width="6" stroke-linecap="round"/>', KP(i < 2 ? { on: 1, wait: L(1, '@notes') + i * 300 } : { on: 2, wait: L(2, '@fills') + (i - 2) * 330 }));
    for (i = 0; i < 8; i++) s += part('<rect x="' + (SX + 3 + i * 55.4) + '" y="529" width="' + 54 + '" height="28" rx="' + 4 + '" fill="#A99BBF"/>', KP(i < 2 ? { on: 1, wait: L(1, '@notes') + i * 300 } : i < 6 ? { on: 2, wait: L(2, '@fills') + (i - 2) * 450 } : { on: 3, wait: L(3, '@use') + (i - 6) * 350 }));
    s += t.tag('The notes used all of it', 962, 610, { on: 3, now: ['3@hour'], wait: '@hour' });
    s += t.txt(AX + 26, 240, 'Empty', { on: 4, off: '5@writes', wait: '@empty' }, { c: 'k' }) + part('<rect class="hl" x="' + (AX + 14) + '" y="196" width="184" height="96" rx="10"/><rect x="' + (AX + 20) + '" y="202" width="172" height="84" rx="8" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.6"/>' + text(AX + 106, 236, 'The time', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) + text(AX + 106, 268, 'is over', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 5, now: ['5@time', '6@time'], wait: '@writes' }));
    var a = t.at(R, 56, -30), b = t.at(R, 62, 30), far = [b[0] - a[0], b[1] - a[1]], q = t.at(R, 8, -38), c = t.at({ x: q[0], y: q[1], f: R.f * .94 }, 10, 1, 28.4), d = [a[0] - 23 - c[0], a[1] - 62 - c[1]], g = L(4, '@takes', 0), stay = function (mv) { k.fly('an', mv, [[0, d, 1]]); };
    return { s: s, go: { // when the hour is over, she goes to the desk of Max
      0: function (mv) { k.fly('te1', mv, [[0, far, 1]]); }, 1: function (mv) { k.fly('te1', mv, [[0, far, 1]]); }, 2: function (mv) { k.fly('te1', mv, [[0, far, 1]]); },
      3: function (mv) { var g = L(3, '@hour', 0); k.fly('te1', mv, [[0, far, 1], [g, far, 1, 'cubic-bezier(.45,0,.2,1)'], [g + 1000, [0, 0], 1]]); },
      4: function (mv) { k.fly('te1', mv, [[0, [0, 0], 1]]); k.fly('an', mv, [[0, [0, 0], 1], [g, [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [g + 800, d, 1]]); }, 5: stay, 6: stay } };
  };

  // step 5: the pairs
  S[5] = function () {
    var s = t.txt(220, 136, 'In the exam', { on: 0 }, B) + t.txt(760, 136, 'In the reply of the model', { on: 0 }, B), y0 = 200, H = 110, rows = [['Rough paper', 'Thinking: the notes', 1, '@thinking', ['1@notes', '3@notes'], PLUM, '#E2DAEA'], ['One hour for all', 'The cap of the reply', 2, '@cap', ['2@hour'], '#8DA3C4', '#DCE5F4'], ['Empty sheet', 'Empty answer', 4, '@empty', ['4@sheet'], NAVY, '#F1F3F7'], ['The time is over', 'Why the model stopped', 5, '@why', ['5@stopped'], RED, '#F4E2DD']];
    rows.forEach(function (q, i) {
      var y = y0 + i * H, X = 150, sheet = function (f) { return '<rect x="' + (X - 27) + '" y="' + (y - 38) + '" width="54" height="74" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.6"/><path d="M' + (X - 27) + ',' + (y - 30) + ' v-3 a5,5 0 0 1 5,-5 h44 a5,5 0 0 1 5,5 v3 Z" fill="' + q[5] + '"/>' + f; };
      var pic = i === 0 ? sheet('<path d="M' + (X - 18) + ',' + (y - 16) + ' h30 m-30,11 h36 m-36,11 h26 m-26,11 h34 m-34,11 h20" stroke="#A99BBF" stroke-width="4" stroke-linecap="round" fill="none"/>') : i === 2 ? sheet('') : i === 1 ? draw('KitchenTimer', X, y, 2.3, {}) : draw('Figure', X, y + 44, 1.12, TEACH);
      s += part(pic, KP({ on: 0 })) + t.block(220, y - 30, 270, 60, q[0], '#fff', '#AEB8CB', { on: 0, now: q[4] });
      s += t.ar('M512,' + y + ' H720', [734, y], { on: q[2], wait: L(q[2], q[3]) }) + t.block(760, y - 30, 390, 60, q[1], q[6], q[5], { on: q[2], wait: q[3], now: [q[2] + q[3]].concat(i === 1 ? ['3@cap'] : []) });
    });
    s += t.tag('Max did not read it', 955, 612, { on: 5, off: 6, now: ['5@not'], wait: '@not' });
    s += t.tag('Next: one model call from close up', 640, 612, { on: 6, now: ['6@call'], wait: '@looks' });
    return { s: s };
  };

  S[6] = function () {
    var NOTE = function (q) { return '<tspan fill="#93A89F">← ' + q + '</tspan>'; };      // no # here: JSON has no comments
    var s = '', X = 96, W = 740, y = function (i) { return 112 + 90 + i * 44; }, ln = [['{', 2, '@json'], ['  ' + st('"model"') + ': ' + st('"qwen3.5:4b"') + ',', 3, '@model'], ['  ' + st('"messages"') + ': [{', 4, '@messages'], ['     ' + st('"role"') + ': ' + st('"user"') + ',', 5, '@role'], ['     ' + st('"content"') + ': ' + st('"Write a one-line bill reminder."'), 5, '@content'], ['  }]', 4, '@messages'], ['}', 2, '@json']];
    s += t.code(X, 112, W, 'The request (JSON)', ln.map(function (l, i) { return [l[0], { on: l[1], wait: l[2], now: i && i < 5 ? [l[1] + l[2]] : [], }];  }), { on: 1, now: ['1@request'], wait: '@request' }, '#5E9698', 44) + t.who('Max', 150, 636, 1.05, { on: 0, now: ['2@max'] }, {}, 0) + t.tag('Max', 224, 614, { on: 0, now: ['2@max'] });
    s += t.net(1070, 240, 1.05, 'm2', { on: 1, now: ['3@model', '6@model'], wait: '@model' }, 'Model') + t.ar('M850,240 H946', [958, 240], { on: 1, wait: '@request' });
    s += w4.src(578, y(1), 380, 0, NOTE('who answers'), { on: 3, wait: '@exact' }) + w4.src(578, y(2), 380, 0, NOTE('the chat'), { on: 4, wait: '@list' }) + w4.src(578, y(3), 380, 0, NOTE('who wrote it'), { on: 5, wait: '@who' });
    s += t.tag('On his own computer', 1040, 430, { on: 6, now: ['6@computer'], wait: '@local' }) + t.tag('Cost: 0', 1040, 486, { on: 6, now: ['6@nothing'], wait: '@costs' });
    s += t.txt(196, 566, 'JSON: names, and a value for each name', { on: 2, wait: '@names' }, B);
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 96, W = 730, ln = [['{' + st('"message"') + ': {' + st('"role"') + ': ' + st('"assistant"') + ',', 1, '@json'], ['  ' + st('"content"') + ': ' + st('"Don\'t forget to pay your bill'), 2, '@answer'], ['     ' + st('by [due date] to avoid late fees!"') + '},', 2, '@answer'], [' ' + st('"finish_reason"') + ': ' + st('"stop"') + ',', 3, '@finish'], [' ' + st('"usage"') + ': {' + st('"prompt_tokens"') + ': ' + nu('19') + ',', 4, '@usage'], ['           ' + st('"completion_tokens"') + ': ' + nu('17') + '}}', 4, '@usage']];
    s += t.code(X, 112, W, 'The reply (shortened)', ln.map(function (l, i) { return [l[0], { on: l[1], wait: l[2], now: i ? [l[1] + l[2]].concat(i > 3 ? ['5@' + (i > 4 ? 'seventeen' : 'nineteen')] : []) : [] }]; }), { on: 0, now: ['1@json'] }, GREEN);
    s += t.net(1066, 196, .92, 'm3', { on: 0, now: ['1@model'] }, 'Local model') + t.ar('M966,196 H852', [840, 196], { on: 1, wait: '@back' }, GREEN, { a: 180 });
    s += t.ltag('1  The answer', 850, 356, { on: 2, now: ['2@first'], wait: '@first' }) + t.ltag('2  Why it stopped', 850, 404, { on: 3, now: ['3@second'], wait: '@second' }) + t.ltag('3  The tokens', 850, 452, { on: 4, now: ['4@third'], wait: '@third' });
    s += t.txt(X, 510, 'Question: 19 tokens', { on: 5, wait: '@nineteen' }, B) + t.cells(X + 270, 502, 19, 'blue', { on: 5, wait: '@nineteen' }, 20, 24) + t.txt(X, 554, 'Answer: 17 tokens', { on: 5, wait: '@seventeen' }, B) + t.cells(X + 270, 546, 17, 'ok', { on: 5, wait: '@seventeen' }, 20, 24);
    s += t.card(850, 500, 334, ['Paid service', 'a key, a price for tokens'], { on: 6, now: ['6@paid'], wait: '@paid' }) + t.note(X, 612, 'Real run on our computer', { on: 5, wait: '@nineteen' });
    return { s: s };
  };

  // step 8: three providers, two formats, one helper
  S[8] = function () {
    var s = '', H = 440, W = 360, px = 1056, py = [160, 344, 528];
    s += [0, 1, 2].map(function (i) { var y = 120 + i * 162, o = { on: 0, now: ['4@script', '5@scripts', '7@scripts'] }; return w4.ide(96, y, 236, 122, 'script_' + (i + 1) + '.py', o) + w4.src(108, y + 88, 212, 0, tok.k('if') + ' Ollama ...', { on: 0, off: '5@calls', now: ['4@differences'] }) + w4.src(108, y + 88, 212, 0, C.f('chat') + '(...)', { on: 5, wait: L(5, '@calls') + i * 160, now: ['5@chat'] }); }).join('');
    s += [['Ollama: local', 'm7a', '2@ollama', 'Both formats', '@understands', '6@local'], ['OpenAI: paid', 'm7b', '2@openai', 'Chat Completions', '@different', ''], ['Claude: paid', 'm7c', '2@claude', 'Messages', '@different', '7@provider']].map(function (q, i) { var no = { on: 1, now: [q[2]].concat(q[5] ? [q[5]] : []), wait: L(1, '@max') + i * 260 }, lg = ['ollama', 0, 'claude'][i]; return (lg ? part('<rect class="hl" x="' + (px - 39) + '" y="' + (py[i] - 53) + '" width="78" height="78" rx="20"/><rect class="sheet" x="' + (px - 31) + '" y="' + (py[i] - 45) + '" width="62" height="62" rx="15"/>' + k.logo(lg, px, py[i] - 14, 44) + label(px, py[i] + 51, q[0]), KP(no)) : t.net(px, py[i] - 14, .6, q[1], no, q[0])) + part(text(px, py[i] + 108, q[3], { a: 'middle', c: 'k' }), KP({ on: 3, wait: q[4] })); }).join('');
    s += t.win(H, 130, W, 262, 'llm.py: the helper file', 'code', { on: 4, now: ['4@helper'], wait: '@puts' });
    s += t.row(H, 234, W, 'in', 'a list of messages', { on: 5, now: ['5@function'], wait: '@function' }) + t.row(H, 286, W, 'out', 'the text', { on: 5, now: ['5@function'], wait: '@function+300' }) + t.txt(H + 24, 356, 'All differences are here', { on: 4, wait: '@helper' }, B);
    s += [181, 343, 505].map(function (y, i) { var e = 220 + i * 40; return t.ar('M344,' + y + ' C396,' + y + ' 376,' + e + ' 416,' + e, [428, e], { on: 5, wait: L(5, '@calls') + i * 160 }); }).join('');
    s += t.paper(H, 432, W, 112, 'LLM_PROVIDER', PLUM, { on: 6, now: ['6@setting', '7@setting'], wait: '@setting' }) + t.txt(H + 26, 524, 'ollama', { on: 6, off: '7@changes', wait: '@local' }, B) + t.txt(H + 26, 524, 'claude', { on: 7, wait: '@changes' }, B);
    s += t.ar('M814,230 C900,230 880,146 966,146', [978, 146], { on: 6, off: '7@changes', wait: '@local' }) + t.ar('M814,300 C920,300 870,514 966,514', [978, 514], { on: 7, wait: '@changes' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 96, W = 1088, ln = [['client = llm.claude_client()', 1, '@max', []], ['resp = client.messages.create(', 2, '@function', ['2@function']], ['    model=llm.claude_model(),', 4, '@name', ['4@model']], ['    max_tokens=' + nu('1024') + ',', 5, '@cap', ['5@tokens']], ['    messages=[{' + st('"role"') + ': ' + st('"user"') + ', ' + st('"content"') + ': QUESTION}],', 4, '@list', ['4@messages']], [')', 2, '@function', []]];
    s += t.code(X, 112, W, 'first_call.py (shortened)', ln.map(function (l) { return [l[0], { on: l[1], wait: l[2], now: l[3] }]; }), { on: 0, now: ['1@call'] }, 0, 40);
    s += w4.src(700, 282, 380, 0, '<tspan fill="#93A89F"># The local model</tspan>', { on: 4, wait: '@model' }) + w4.src(700, 322, 380, 0, '<tspan fill="#93A89F"># The cap: not more than this</tspan>', { on: 5, wait: '@cap' });
    var y = 536, f = [['Code of Max', 96, 184, 0, 0], ['Claude SDK', 366, 184, 2, '@sdk'], ['Web request', 636, 184, 2, '@web']];
    s += f.map(function (q) { return t.block(q[1], y - 32, q[2], 64, q[0], '#fff', '#AEB8CB', { on: q[3], wait: q[4], now: q[4] ? [q[3] + q[4]] : [] }); }).join('') + t.net(1010, y - 10, .66, 'm6', { on: 3, now: ['3@model'], wait: '@local' }, 'Local model');
    s += t.block(366, y - 32, 330, 64, 'chat(): only the text', '#fff', '#AEB8CB', { on: 1, off: 2, now: ['1@chat', '1@text'], wait: '@chat' }) + t.ar('M290,' + y + ' H342', [354, y], { on: 1, off: 2, wait: '@chat' });
    s += t.ar('M290,' + y + ' H342', [354, y], { on: 2, wait: '@sdk' }) + t.ar('M560,' + y + ' H612', [624, y], { on: 2, wait: '@web' }) + t.ar('M830,' + y + ' H916', [928, y], { on: 3, wait: '@goes' });
    return { s: s };
  };

  S[10] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 640, ln = [['model: qwen3.5:4b', 1, '@prints', []], ["block types: ['text']", 2, '@list', ['2@blocks', '3@type']], ['answer: An idempotency key is ...', 3, '@answer', ['3@answer']], ['stop_reason: end_turn', 4, '@stop', ['4@reason']], ['tokens: 25 in (24 from the cache), 37 out', 5, '@call', ['5@tokens']], ['request id: none (the local model ...)', 6, '@id', ['6@id']]];
    s += w4.term(X, 112, W, 454, 'Terminal: bill app', { on: 0, now: [] }) + w4.typ('ty10', X + 12, 186, W - 24, '$ python first_call.py', { on: 1, now: [], wait: 0 }, 150, 42) + w4.cmd(X + 12, 536, W - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">bill-app</tspan> ', { on: 6, wait: '@id' }) + ln.map(function (l, i) { return w4.cmd(X + 12, 236 + i * 50, W - 24, l[0], { on: l[1], wait: l[2], now: l[3] }); }).join('');
    var y = function (i) { return 236 + i * 50; }, a = function (i, o) { return t.ar('M748,' + y(i) + ' H790', [802, y(i)], o); };
    s += t.ltag('One block, its type is text', 814, y(1), { on: 3, now: ['3@block'], wait: '@block' }) + a(1, { on: 3, wait: '@block' }) + t.ltag('The end of the answer', 814, y(3), { on: 4, now: ['4@end#2'], wait: '@end#2' }) + a(3, { on: 4, wait: '@end#2' });
    s += t.ltag('Read 25, wrote 37', 814, y(4), { on: 5, now: ['5@output'], wait: '@input' }) + a(4, { on: 5, wait: '@input' }) + t.ltag('For the support', 814, y(5), { on: 6, now: ['6@support'], wait: '@support' }) + a(5, { on: 6, wait: '@support' });
    s += t.note(X, 616, 'Real run on our computer. The answer is shortened.', { on: 1, wait: '@prints' });
    return k.typed({ s: s }, 6);
  };
})();
