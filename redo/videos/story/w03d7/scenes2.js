/* Steps 9 to 15: the four ways to fail, the fake server, old messages, the trace file, when the loop is enough, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st;

  // step 9: a table with four rows
  S[9] = function () {
    var s = '', X = 96, W = 1088, Y = 232, H = 92, A = [X + 28, X + 400, X + 740], R = [['No server answers', 'It shows the error', 'The question is removed', 2, '@server', '@shows', '@removes', 0], ['Broken before the first word', 'It tries again, one time', 'A full answer, if it helps', 3, '@breaks', '@tries', '@helps', 1], ['Broken in the middle', 'It says: ask again', 'Both are removed', 4, '@breaks', '@app', '@removes', 0], ['Stopped by the user', 'It stops', 'The answer, with a mark', 5, '@stops', '@purpose', '@stays', 1]];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="446" rx="12"/>' + ['What goes wrong', 'What the app does', 'What the history has'].map(function (q, i) { return text(A[i], 156, q, { c: 'k' }); }).join('') + '<path d="M' + (X + 24) + ',176 H' + (X + W - 24) + '" stroke="#DCE4F1" stroke-width="2"/>', KP({ on: 0, now: [] }));
    s += R.map(function (r, i) { var y = Y + i * H; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 44) + '" width="' + (W - 20) + '" height="72" rx="10"/>' + text(A[0], y, r[0], B), KP({ on: 1, now: [r[3] + r[4]], wait: L(1, '@way') + i * 350 })) + w.txt(A[1], y, r[1], { on: r[3], wait: r[5] }) + w.txt(A[2], y, r[2], { on: r[3], wait: r[6] }, w.G) + (i ? part('<path d="M' + (X + 24) + ',' + (y - 52) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: r[3], wait: 0 })) : ''); }).join('');
    s += w.chip(X + 400, 600, 688, '"Yes, you can pay later, but [stopped by user]"', { on: 6, now: ['6@mark'], wait: '@mark' }) + w.txt(X + 28, 608, 'What the model reads:', { on: 6, wait: '@model' }, B);
    return { s: s, dy: 2 };
  };

  // step 10: the fake server, a real run, the tests
  S[10] = function () {
    k.dir = 'card-app'; var PR = '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">card-app</tspan> ', s = '', X = 96, W = 560, R = 680, RW = 504, ln = function (x, ww, y, q, op, bad) { return w.cmd(x + 14, y, ww - 28, q, op, bad); };
    s += w.term(X, 112, W, 190, 'Terminal 1: the fake server', { on: 1, now: ['2@server'], wait: '@breaks' }) + ln(X, W, 188, PR, { on: 1, now: [], wait: '@breaks' }) + w.typ('ty10', X + 14, 188, W - 28, '$ uv run python fake_overload.py', { on: 2, now: [], wait: 0 }, 120, 42).replace(PR, '') + ln(X, W, 226, 'fake server at http://127.0.0.1:8099', { on: 2, wait: '@laptop' }) + ln(X, W, 264, yes('request 1: answer with HTTP 200'), { on: 5, now: ['5@one'], wait: '@counted' });
    s += w.who('Sam', 930, 214, 1.15, { on: 0, off: 3, now: ['1@sam', '1@he'] });
    s += k.squares(X + 24, 330, 2, 2, 34, '#8DA3C4', { on: 2 }, 260, L(2, '@two')) + w.txt(X + 118, 356, '2 pieces of text', { on: 2, wait: '@pieces' }) + k.squares(X + 330, 330, 1, 1, 34, CLAY, { on: 2 }, 0, L(2, '@error')) + w.txt(X + 384, 356, 'an error', { on: 2, wait: '@error' }, w.BAD);
    s += w.term(R, 112, RW, 262, 'Terminal 2: the app', { on: 3, now: ['3@app'], wait: 0 }) + ln(R, RW, 188, 'you&gt; Hello', { on: 3, now: ['3@question'], wait: '@asks' }) + ln(R, RW, 226, 'bot&gt; An idempotency key lets a server', { on: 4, now: ['4@pieces'], wait: '@prints' }) + ln(R, RW, 264, no('[the reply was cut'), { on: 4, now: ['4@cut'], wait: '@reply' }, 1) + ln(R, RW, 302, no(' and is not saved; ask again]'), { on: 4, now: ['4@saved'], wait: '@not' }, 1) + ln(R, RW, 340, 'you&gt;', { on: 4, wait: '@saved' });
    s += w.block(X, 398, W, 60, '1 request: no second try', OK[0], OK[1], { on: 5, now: ['5@one'], wait: '@one' }) + w.block(R, 398, RW, 60, 'The history is empty again', OK[0], OK[1], { on: 4, wait: '@saved' });
    s += w.term(X, 484, 1088, 132, 'Terminal', { on: 6, now: ['6@tests'], wait: 0 }) + w.typ('ty10b', X + 14, 556, 1060, '$ uv run pytest tests/test_chat_loop.py -q', { on: 6, now: [], wait: 0 }, L(6, '@wrote') + 100, 45) + ln(X, 1088, 592, yes('6 passed'), { on: 6, now: ['6@pass'], wait: '@pass' });
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 11: the oldest question and its answer go out together; the date is gone


  // step 12: the trace file, a search, and what not to save in git
  S[12] = function () {
    k.dir = 'card-app'; var s = '', X = 96, W = 1088, J = function (a, b, c) { return '{"user": ' + st('"' + a + '"') + ', "reply": ' + st('"' + b + '"') + ', "in": ' + c[0] + ', "out": ' + c[1] + ', "usd": 0}'; }, src = function (i, q, op) { return w.src(X + 12, 194 + i * 40, W - 24, i + 1, q, op); };
    s += w.issue(X, 112, 560, 150, 'One answer was strange', 71, { on: 0, off: 2, now: ['1@strange'] }, { repo: 'card-app / chat', by: 'a colleague' }) + w.who('Sam', 900, 260, 1.5, { on: 0, off: 2, now: [1] });
    s += w.ide(X, 112, W, 206, 'traces/turns.jsonl', { on: 2, now: ['2@trace'], wait: 450 }) + src(0, J('Can I pay by card?', 'Yes.', [31, 5]), { on: 2, now: ['2@line', '3@line'], wait: '@line' }) + src(1, J('Is there a late fee?', 'No, never.', [29, 6]), { on: 2, now: ['4@finds'], wait: '@line+300' }) + src(2, J('How do I pay?', 'In the app.', [33, 9]), { on: 2, wait: '@line+600' });
    s += [['The question', '@question', 0, 'question'], ['The answer', '@answer', 1, 'answer'], ['The tokens', '@tokens', 2, 'tokenizer'], ['The cost', '@cost', 3, 'cost']].map(function (q) { return w.block(X + q[2] * 276, 342, 260, 54, q[0], BLUE[0], BLUE[1], { on: 3, now: ['3' + q[1]], wait: q[1] }, q[3]); }).join('');
    s += w.term(X, 414, W, 132, 'Terminal', { on: 4, now: ['4@searches'], wait: 0 }) + w.typ('ty12', X + 14, 486, W - 28, '$ grep "late fee" traces/turns.jsonl', { on: 4, now: [], wait: 0 }, L(4, '@searches') + 200, 45) + w.cmd(X + 14, 522, W - 28, '{"user": "Is there a late fee?", "reply": ' + no('"No, never."') + ', "in": 29, "out": 6, "usd": 0}', { on: 4, now: ['4@turn'], wait: '@finds' });
    s += w.txt(X, 588, 'In the file .gitignore:', { on: 5, wait: '@out' }) + w.chip(X + 254, 580, 150, 'traces/', { on: 5, now: ['5@git'], wait: '@out' }) + w.ok(X + 470, 580, { on: 5, wait: '@words' }) + w.txt(X + 494, 588, 'No private words in git', { on: 5, wait: '@stores' }) + w.ok(X + 810, 580, { on: 6, wait: '@deletes' }) + w.txt(X + 834, 588, 'Delete old lines', { on: 6, wait: '@deletes' }, B);
    s += part(k.small(X, 628, 'Example lines'), KP({ on: 2, wait: '@line' }));
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 13: three questions
  S[13] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 248, 380], P = [['Is each question on its own?', 'The summary of one file', 'No history', 'One call is enough', 2, '@question', '@no', '@need', '#7FA487'], ['A tool for you or your team?', 'One user in one program', 'This loop', 'The list stays in memory', 3, '@tool', '@loop', '@memory', '#7FA487'], ['Many users at the same time?', 'A product with a server', 'A database', 'One history for each user', 4, '@users', '@history', '@database', '#8DA3C4']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@before', 0) + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4] + r[5]], wait: L(1, '@ask', 0) + i * 400 }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], {}, { on: r[4], wait: r[7] }); });
    s += part('<rect class="sheet" x="96" y="512" width="1088" height="104" rx="12"/>', KP({ on: 5, now: [], wait: 0 })) + w.txt(124, 574, 'A framework?', { on: 5, now: [], wait: '@framework' }, B) + w.txt(320, 574, 'Look at its docs:', { on: 5, wait: '@docs' }) + w.txt(530, 574, 'what does it save when an answer breaks?', { on: 6, wait: '@save' }, B);
    return { s: s, dy: 2 };
  };

  S[14] = function () {
    return { s: k.dos([
      ['Save only a complete answer', 'Or mark it as stopped', 2, '@save', '@mark'],
      ['Keep the provider in one file', 'A new model changes nothing else', 3, '@keep', '@new'],
      ['Drop a question with its answer', 'The history starts with a question', 4, '@drop', '@starts'],
      ['Break your app on purpose', 'Before the demo, and not in it', 5, '@break', '@demo']], [
      ['Try again after the first word', 'The user reads two answers', 6, '@try', '@two'],
      ['Leave a question with no answer', 'The model answers it later', 7, '@leave', '@later'],
      ['Trust the cost of a stopped answer', 'It shows zero, but a bill can come', 8, '@trust', '@zero']]), dy: 4 };
  };

  // step 15: the two files, the model, the history and the trace file; half an answer goes nowhere

})();
