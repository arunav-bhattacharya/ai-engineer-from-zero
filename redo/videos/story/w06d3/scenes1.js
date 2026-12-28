/* Steps 2 to 9: the log, two searches, the library (one time), the new step, its code, two subjects, the ten questions. The log, the full questions and the counts are from real runs: qwen3.5:4b and nomic-embed-text, 27 help texts. */
(function () {
  var k = KIT, S = k.S, t = k.g, h = k.qr, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, HELEN = k.CAST.Helen;
  var RUN = 'Our test: 27 help texts, qwen3.5:4b';

  // step 2: the issue and the log
  S[2] = function () {
    var s = '', X = 96, IW = 520, y = function (i) { return 412 + i * 36; };
    s += part(k.halo(1010, 205, 72, 72) + k.ink.portrait(1010, 270, 1.5, 'Helen', 1, {}) + label(1010, 316, 'Helen'), { on: 0, now: ['1@helen', '3@opens'] });
    s += w.issue(X, 106, IW, 218, 'Wrong price in the chat', 83, { on: 0, now: ['2@issue'] }, { repo: 'bill-app / help-bot', by: 'this morning' }) + w.comment(X + 16, 236, IW - 32, 'support', [['The bot says $30', 'it is $3', { on: 2, now: [], wait: '@wrong' }, '#4C7A57']], { on: 2, wait: '@issue' });
    s += t.term(X, 344, 1088, 262, 'Terminal: bot.log', { on: 3, now: ['3@log'], wait: 0 });
    [['chat    customer: Can I pay with a debit card?', 3, '@chat', []], ['chat    bot: Yes. Debit card payments also post faster.', 3, '@chat+300', []], ['chat    customer: how much is it?', 3, '@chat+600', []], ['search  how much is it?', 3, '@search', ['4@line', '4@four']], ['found   AutoPay  |  Limits  |  Late fee  |  Returned payment', 5, '@four', ['5@texts']]].forEach(function (l, i) { s += t.cmd(X + 12, y(i) + 12, 1064, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += part(label(0, 246, 'Not found: debit card', null, { left: 640 }), { on: 6, now: ['6@debit'], wait: '@debit' }) + t.note(1184, 634, RUN, { on: 5, wait: '@found' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 3: two searches, and the count of ten
  S[3] = function () {
    var s = '', V = 532, X = [96, 652];
    s += w.chip(96, 122, 1088, 'search  how much is it?', { on: 0, now: ['1@bot'] });
    s += t.win(X[0], 172, V, 230, 'Search by words', 'find', { on: 2, now: ['2@words'], wait: 0 }) + t.txt(X[0] + 24, 272, 'how, much, is, it: too common', { on: 2, wait: '@help' }) + t.txt(X[0] + 24, 322, 'Found: nothing', { on: 2, now: [], wait: '@common+500' }, t.BAD);
    s += t.win(X[1], 172, V, 230, 'Search by meaning', 'find', { on: 3, now: ['3@meaning'], wait: 0 });
    [['Late fee', '$30', '@prices'], ['Returned payment', '$25', '@prices+300'], ['Limits', '$1 to $10,000', '@prices+600']].forEach(function (r, i) { s += t.row(X[1], 268 + i * 46, V, r[0], r[1], { on: 3, now: ['3@other'], wait: r[2] }, t.BAD); });
    s += t.duo(96, 424, 1088, 'The search is fine. The question is not', 'No subject, so there is nothing to look for', { on: 4, now: ['4@search', '4@bad'], wait: 0 }, NAVY, 0, { on: 4, wait: '@bad' });
    var items = []; for (var i = 0; i < 10; i++) { var bad = [3, 4, 7, 8].indexOf(i) >= 0; items.push({ k: 'q' + i, t: i + 1, w: 46, h: 40, c: 'white', c2: bad ? 'clay' : 'mint', f: { d: 22, r: 10, fs: 22 }, at: { x: 124 + i * 58, y: 578, rx: -13 }, up: 70, path: [[5, 'drop', L(5, '@ten', 0) + i * 70, 520]] }); }
    items.forEach(function (b, i) { b.c = b.c2; b.c2 = 0; });
    var d = k.d3({ id: 'k3', g: 0, items: items, cam: [2600, '30% 80%'] }); s += d.s + t.txt(720, 572, 'Ten short questions from the log', { on: 5, now: ['5@ten'], wait: '@ten' }, B) + t.txt(720, 606, 'Right text not found: 4', { on: 5, now: ['5@four'], wait: '@four' }, t.BAD);
    return { s: s, dy: 0, go: d.go };
  };

  // step 4: the library, one time
  S[4] = function () {
    var s = '', G = h.C;
    s += h.lib({ on: 0 }, { now: ['1@somebody', '4@librarian', '5@she'] }, { now: ['1@helen', '2@she', '3@she'] }) + h.hname({ on: 0, now: ['1@helen', '2@she', '3@she'] }) + h.lname({ on: 1, now: ['1@somebody', '4@librarian', '5@she'], wait: '@somebody' });
    s += part(k.halo(940, 410, 136, 64) + k.draw('PotBalcony', 940, 410, 1.9) + label(940, 540, 'Tomatoes on her balcony'), { on: 2, off: 4, now: ['2@tomatoes'], wait: '@balcony' });
    s += h.hsay('A book about tomatoes?', { on: 3, off: '3@and#2', wait: '@asks' }) + h.hsay('And for a balcony?', { on: 3, off: 7, now: ['3@balcony'], wait: '@and#2' }) + h.cat({ on: 4, now: ['6@computer'], wait: 0 });
    s += h.typed('and for a balcony', { on: 4, off: 5, wait: '@words' }) + part(k.cross(G.x + 408, G.y + 97), KP({ on: 4, off: 5, wait: '@words+300' })) + h.book('floor', 820, 396, 1.9, 'Balcony floors', { on: 4, off: 5, now: ['4@floors'], wait: '@floors' }) + h.book('chair', 1060, 396, 1.9, 'Garden chairs', { on: 4, off: 5, now: ['4@chairs'], wait: '@chairs' });
    s += h.typed('tomatoes in pots', { on: 5, wait: '@pots' }) + h.book('pot', 940, 396, 1.9, 'Tomatoes in pots', { on: 5, now: ['7@shelf'], wait: '@pots+300' }) + h.ring(G.x + 20, G.y + 70, G.w - 40, 54, { on: 6, now: ['6@line'], wait: '@line' });
    s += part('<path d="M322,163 L551,275 V310 L322,198 Z" fill="' + k.GREEN + '" fill-opacity=".14" stroke="' + k.GREEN + '" stroke-width="3.5" stroke-linejoin="round"/>' + label(560, 150, 'The right shelf', [500, 248]), { on: 7, now: [], wait: '@shelf' });
    return { s: s };
  };

  // step 5: the parts get their place in the bot
  S[5] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 390, X + 710];
    s += t.grid(X, 104, W, 54, 82, CC, [['At the desk', { on: 0 }], ['In the bot', { on: 1, wait: '@bot' }], ['What it does', { on: 1, wait: '@bot+200' }]], [
      [['The short question', { on: 1, wait: '@desk' }], ['The message in the chat', { on: 2, now: ['2@message'], wait: '@message' }, B, 300], ['Has no subject', { on: 2, wait: '@chat' }]],
      [['The computer', { on: 1, wait: '@desk+200' }], ['The search', { on: 2, now: ['2@search'], wait: '@search' }, B, 300], ['Sees only one line', { on: 2, wait: '@search+300' }]],
      [['The librarian', { on: 1, wait: '@somebody' }], ['The new step', { on: 3, now: ['3@step', '4@rewriting'], wait: '@step' }, B, 300], ['Reads the chat, writes a query', { on: 3, now: ['3@writes'], wait: '@reads' }]]], { on: 0 });
    s += t.duo(X, 432, 532, 'Query', 'A question to a search', { on: 4, now: ['4@query'], wait: '@question' }, '#8DA3C4', 0, { on: 4, wait: '@search' }) + t.duo(652, 432, 532, 'Query rewriting', 'A model writes a better query', { on: 4, now: ['4@rewriting'], wait: '@name' }, '#7FA487', 0, { on: 4, wait: '@rewriting' });
    s += part(label(640, 578, 'The customer still sees the old words'), { on: 5, now: ['5@customer'], wait: '@customer' });
    return { s: s, dy: 4 };
  };

  // step 6: the last messages go into the model, and one full question comes out
  S[6] = function () {
    var T = { rx: -10 }, at = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, T, m); }, P = { x: 342, y: 232, rx: -7, ry: 11 };
    var d = k.d3({ id: 'k6', P: P, W: 500, H: 250, g: { d: 66 }, title: 'The chat', cam: [2300, '40% 40%'], items: [
      { k: 'a', t: 'Can I pay with a debit card?', w: 456, h: 48, c: 'sky', f: { d: 34, r: 14, fs: 21.8 }, x: 0, y: -36, path: [[0], [2, 'hop', L(2, '@last', 0)]] },
      { k: 'b', t: 'Yes. Debit card payments also post faster.', w: 456, h: 48, c: 'white', f: { d: 34, r: 14, fs: 21.8 }, x: 0, y: 23, path: [[0], [2, 'hop', L(2, '@last', -250)]] },
      { k: 'c', t: 'how much is it?', w: 456, h: 48, c: 'blue', f: { d: 34, r: 14, fs: 21.8 }, x: 0, y: 82, path: [[0], [1, 'hop', L(1, '@four', 0)], [2, 'hop', L(2, '@question', 100)]] },
      { k: 'm', t: k.over('llm', 'Small model', 54), w: 176, h: 140, c: 'violet', f: { d: 60, r: 26, fs: 25 }, at: at(736, 232), path: [[0], [3, 'hop', L(3, '@model', 0)]] },
      { k: 'q', t: 'How much does it cost to use a debit card?', w: 560, h: 64, c: 'mint', f: { d: 40, r: 20, fs: 25 }, at: at(640, 420, 30), up: 150, path: [[4, 'drop', L(4, '@how', -150), 900], [5, 'hop', L(5, '@standalone', 0)]] }] });
    var s = d.s, X = 96;
    s += t.ar('M606,232 H628', [640, 232], { on: 3, now: ['3@gets'], wait: '@gets' }) + t.duo(850, 186, 334, 'The task', 'Make it clear alone', { on: 3, now: ['3@task'], wait: '@task' }, '#84749B', 0, { on: 3, wait: '@sense' });
    s += t.duo(X, 494, 340, 'Standalone question', 'Clear without the chat', { on: 5, now: ['5@standalone'], wait: '@standalone' }, '#7FA487', 0, { on: 5, wait: '@without' }) + t.duo(456, 494, 400, 'The search finds', 'payment-methods.md, first', { on: 6, now: ['6@search'], wait: '@search' }, '#8DA3C4', 0, { on: 6, wait: '@top' }) + t.duo(876, 494, 308, 'The bot says', '$3 per payment', { on: 6, now: ['6@three'], wait: '@bot' }, '#7FA487', t.G, { on: 6, wait: '@three' });
    s += t.note(1184, 624, 'Real run of qwen3.5:4b', { on: 4, wait: '@writes' }, 'end');
    return { s: s, dy: 2, go: d.go };
  };

  // step 7: the function, and two lines in the log
  S[7] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 180 + i * 36; };
    s += t.ide(X, 104, W, 348, 'rag/rewrite.py', { on: 0, now: ['1@code'] });
    [[C.k('def') + ' ' + C.f('standalone') + '(history, question):', 1, '@function', ['1@function']], ['    ' + C.k('if not') + ' history:', 2, '@checks', ['2@checks']], ['        ' + C.k('return') + ' question', 2, '@calls', ['2@calls']], ['    chat = history[' + C.n('-6') + ':]', 3, '@takes', ['3@six']], ['    ' + C.k('return') + ' ask_model(', 4, 0, []], ['        ' + C.s('"Rewrite the last question so it makes sense on its own. "'), 4, '@task', []], ['        ' + C.s('"Keep its meaning. Reply with the question only."') + ',  chat, question,', 4, '@keep', ['4@meaning', '4@only']], ['        temperature=' + C.n('0') + ')', 5, '@temperature', ['5@temperature']]].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 1, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += t.term(X, 470, W, 146, 'Terminal: bot.log', { on: 6, now: ['6@log'], wait: 0 }) + t.cmd(X + 12, 546, W - 24, 'typed   how much is it?', { on: 6, now: ['6@typed'], wait: '@typed' }) + t.cmd(X + 12, 584, W - 24, 'full    How much does it cost to use a debit card?', { on: 6, now: ['6@full'], wait: '@full' });
    s += t.duo(X, 480, 532, 'More than six messages', 'An old subject can come back', { on: 3, off: 4, wait: '@more' }, '#C07F6E');
    s += t.note(1184, 638, 'Shortened. The full file is on the page', { on: 1, wait: '@code' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 8: the same follow-up after two subjects, in two orders
  S[8] = function () {
    var s = '', V = 532, X = [96, 652], msg = function (x, y, q, o, blue) { return part(k.msg(x, y, [q], blue ? { fill: '#DCE5F4' } : {}).s, KP(o)); };
    [[2, '@autopay', '@hour', 3, '@types', '@writes', 'When does AutoPay run?', 'Until what time can I pay?', 'Does the payment deadline', 'extend to weekends?', '3@question'], [4, '@change', '@order', 4, '@same', '@become', 'Until what time can I pay?', 'When does AutoPay run?', 'When does AutoPay run if the', 'due date falls on a weekend?', '4@autopay']].forEach(function (c, i) {
      var x = X[i]; s += t.win(x, 104, V, 226, i ? 'Chat B: the other order' : 'Chat A: AutoPay first', 'chat', { on: i ? 4 : 1, now: [i ? '4@change' : '1@chat'], wait: i ? 0 : '@look' });
      s += msg(x + 20, 172, '1. ' + c[6], { on: c[0], wait: c[1] }) + msg(x + 20, 224, '2. ' + c[7], { on: c[0], wait: c[2] }) + msg(x + 20, 276, 'and on weekends?', { on: c[3], now: [c[3] + c[4]], wait: c[4] }, 1);
      s += t.duo(x, 350, V, c[8], c[9], { on: c[3], now: [c[10]], wait: c[5] }, i ? '#84749B' : '#8DA3C4', B, { on: c[3], wait: c[5] });
    });
    s += t.duo(96, 466, 1088, 'The model picks one subject', 'It does not tell you. A wrong pick is a wrong answer', { on: 5, now: ['5@picks'], wait: '@picks' }, RED, 0, { on: 5, wait: '@tell' });
    s += t.ok(110, 598, { on: 6, wait: '@log' }) + t.txt(136, 606, 'Log both questions side by side', { on: 6, now: ['6@lines'], wait: '@log' }, B) + t.ok(666, 598, { on: 7, wait: '@ask' }) + t.txt(692, 606, 'Not clear? The bot asks the customer', { on: 7, now: ['7@ask'], wait: '@ask' }, B);
    s += t.note(1184, 638, 'Real runs of qwen3.5:4b', { on: 3, wait: '@writes' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 9: ten questions, two times
  S[9] = function () {
    var s = '', MISS = [3, 4, 7, 8], tray = function (id, y, b, wd, title, miss) { var items = []; for (var i = 0; i < 10; i++) items.push({ k: 'q' + i, t: miss && MISS.indexOf(i) >= 0 ? 'Miss' : 'Found', w: 92, h: 50, c: miss && MISS.indexOf(i) >= 0 ? 'clay' : 'mint', f: { d: 26, r: 12, fs: 22 }, x: -472 + i * 105, y: 24, z: -8, up: 90, path: [[b, 'drop', L(b, wd, 0) + i * 80, 560]].concat(id === 'k9b' && i === 3 ? [[4, 'hop', L(4, '@expires', 0)]] : []) }); return k.d3({ id: id, P: { x: 640, y: y, rx: -13 }, W: 1082, H: 126, g: { d: 46, r: 20, e: 6 }, title: title, items: items, o: { on: b, wait: 0 }, cam: [2600, '50% 40%'] }); };
    var a = tray('k9a', 182, 2, '@typed', 'As typed: 6 of 10', 1), b = tray('k9b', 336, 3, '@ten', 'As a full question: 10 of 10', 0);
    s += part(label(640, 182, 'The same ten questions again'), { on: 0, off: 2, now: ['1@ten'] }) + a.s + b.s;
    s += t.duo(96, 416, 1088, '“what if my card expires?”', '“What happens to my AutoPay if my card expires?”', { on: 4, now: ['4@example', '4@autopay'], wait: '@what' }, '#8DA3C4', 0, { on: 4, wait: '@new' });
    s += t.duo(96, 519, 532, 'A small test that grows', 'Each new mistake goes into it', { on: 5, now: ['5@keeps'], wait: '@ten' }, '#7FA487', 0, { on: 5, wait: '@adds' }) + w.pr(652, 519, 532, 94, 'Write the full question first', 84, { on: 6, now: ['6@pull'], wait: '@opens' }) + t.txt(676, 601, '6 of 10, now 10 of 10', { on: 6, wait: '@numbers' }, t.G);
    s += t.note(1184, 638, RUN, { on: 2, wait: '@typed' }, 'end');
    return { s: s, dy: 0, go: k.both(a.go, b.go) };
  };
})();
