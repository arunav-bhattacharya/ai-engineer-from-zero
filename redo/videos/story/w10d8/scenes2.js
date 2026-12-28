/* Steps 9 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.w, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, ZOE = k.CAST.Zoe, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  function up(id, p, a) { v.move(id, true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: p.y - 14, z: (p.z || 0) + 60 }), v.IO], [a + 1100, p]]); }
  function chat(x, y, W, h, o) { return w.win(x, y, W, h, 'Help chat', 'chat', o); }

  // step 9: the search question on the page, and four looks
  S[9] = function () {
    var s = '', X = 96, W = 520, R = 652, V = 532, card = function (i, a, b, n, wa, wb, c, f, g) { return d.duo(R, 110 + i * 112, V, a, b, { on: n, now: [n + wa], wait: wa }, c, f || { c: 'k' }, { on: n, wait: wb }); };
    s += chat(X, 110, W, 400, { on: 0 }) + t.ask(X + W - 20, 176, ['And on weekends?'], { on: 0 }) + part('<rect class="hl" x="' + (X + 16) + '" y="238" width="' + (W - 32) + '" height="76" rx="12"/>' + text(X + 28, 268, 'Searched for:', B) + text(X + 28, 300, 'When does AutoPay run on weekends?', { c: 'k' }), KP({ on: 1, now: ['1@shows'], wait: '@shows' })) + t.answer(X + 20, 336, ['It runs the business day', 'before. [2]'], { on: 0 }) + w.tag('The customer can see a wrong question', X + W / 2, 556, { on: 1, now: ['1@question'], wait: '@question' });
    s += card(0, 'Refused', 'A calm note: the docs do not cover this', 3, '@refusal', '@calm', '#8DA3C4') + card(1, 'Error', 'The words stay, with the request id', 4, '@error', '@number', '#C48C7D') + card(2, 'Weak', 'No good source: a warning in words', 5, '@weak', '@warning', '#C9B07F') + card(3, 'Stopped', 'The answer is not complete', 6, '@stopped', '@complete', '#84749B');
    return { s: s };
  };

  // step 10: save the turn first
  S[10] = function () {
    var s = '', X = 96, W = 440, R = 564, V = 620, q = C.s, f = C.f, T = [['turn = {' + q('"question"') + ': …, ' + q('"state"') + ': ' + q('"running"') + '}', 4, '@turn', ['4@turn', '5@running']], ['turns.' + f('append') + '(turn)', 4, '@saves', ['4@saves']], ['st.' + f('write_stream') + '(…)', 3, '@ends', ['3@ends']], ['', 0], [C.c ? C.c('# the next message: from the top') : '# the next message: from the top', 6, '@again', []], ['if turn[' + q('"state"') + '] == ' + q('"running"') + ':', 6, '@turn', ['6@turn', '6@running']], ['    turn[' + q('"state"') + '] = ' + q('"stopped"'), 7, '@knows', ['7@stopped']], ['    st.' + f('caption') + '(' + q('"Stopped. …"') + ')', 7, '@note', ['7@note']]];
    s += chat(X, 110, W, 392, { on: 0 }) + t.ask(X + W - 20, 176, ['Tell me all about AutoPay'], { on: 1, wait: '@long' }) + t.answer(X + 20, 246, ['AutoPay pays each bill for', 'you. It runs the business'], { on: 1, now: ['2@words'], wait: '@one' }) + w.block(X + W - 130, 430, 110, 50, 'Stop', d.WARM[0], d.WARM[1], { on: 1, now: ['1@stop'], wait: '@stop' }) + w.txt(X + 24, 366, 'Stopped. Not complete.', { on: 7, now: [], wait: '@note' }, w.BAD);
    s += w.ide(R, 110, V, 368, 'ui/app.py', { on: 3, wait: 0 }, 'Python') + code(R, 188, V, T, 36) + part('<path d="M' + (R + 24) + ',284 H' + (R + V - 24) + '" stroke="#FF8E7A" stroke-width="2.6" stroke-dasharray="10 8"/>', { on: 3, cls: 'code dark', wait: '@ends' }) + w.tag('Stop ends the script', R + V - 140, 254, { on: 3, now: ['3@stop'], wait: '@stop' });
    s += w.note(R, 512, 'Shortened from the code of the lesson', { on: 3, wait: '@ends' }) + d.duo(X, 536, 1088, 'The server sees the closed connection', 'In our test after 1.2 seconds, and it stops the model', { on: 8, now: ['8@server'], wait: '@server' }, '#7FA487', { c: 'k' }, { on: 8, wait: '@stops' });
    return { s: s };
  };

  // step 11: the vote and the record
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 440, R = 564, V = 620;
    s += chat(X, 110, W, 392, { on: 0 }) + t.ask(X + W - 20, 176, ['How do I add', 'a crypto wallet?'], { on: 1, wait: '@how' }) + t.answer(X + 20, 276, ['You cannot … you can only', 'pay with … a gift card. [4]'], { on: 2, now: ['2@gift'], wait: '@says' }) + t.no(X + W - 24, 290, { on: 2, wait: '@wrong' }) + t.thumb(X + 48, 410, 1, { on: 2, wait: '@says' }) + t.thumb(X + 104, 410, 0, { on: 2, now: ['3@thumbs'], wait: '@says' }) + w.txt(X + 144, 418, 'thumbs down', { on: 3, wait: '@down' }, w.BAD);
    s += w.term(R, 110, V, 392, 'Terminal', { on: 4, wait: 0 }) + w.typ('ty11a', R + 12, 184, V - 24, '$ tail -1 feedback.jsonl', { on: 4, now: ['4@vote'], wait: 0 }, L(4, '@vote', 0), 46) + w.cmd(R + 12, 222, V - 24, '{"trace_id": "0ea6f2864189",', { on: 4, now: ['4@trace'], wait: '@trace' }) + w.cmd(R + 12, 260, V - 24, ' "score": 0}', { on: 4, now: [], wait: '@trace' });
    s += w.typ('ty11b', R + 12, 318, V - 24, '$ grep 0ea6f2864189 traces.jsonl', { on: 5, now: ['5@searches'], wait: 0 }, L(5, '@searches', 0), 46) + w.cmd(R + 12, 356, V - 24, '{"input": "How do I add a crypto …",', { on: 5, now: ['5@record'], wait: '@full' }) + w.cmd(R + 12, 394, V - 24, ' "retrieved": ["… > Not accepted"],', { on: 5, now: ['5@record'], wait: '@full' }) + w.cmd(R + 12, 432, V - 24, ' "output": "You cannot use a …"}', { on: 5, now: ['5@record'], wait: '@full' });
    s += w.note(R + V, 536, 'Real run of a small model, shortened', { on: 4, wait: '@vote' }, 'end') + w.tag('No id: only a thumb, and no answer to look at', 640, 588, { on: 6, now: ['6@without'], wait: '@without' });
    return k.typed({ s: s }, 6);
  };

  // step 12: the record as a tray with four steps
  S[12] = function () {
    var SG = { a: 'question', b: 'find', c: 'document', e: 'answer' }, s = '', P = { x: 640, y: 242, rx: -12, ry: -4 }, W = 226, N = [['a', 'Question', 'violet', '@question', 'crypto wallet?'], ['b', 'Search', 'sand', '@search', '4 texts'], ['c', 'Text', 'sky', '@text', 'gift card: no'], ['e', 'Answer', 'mint', '@answer', 'gift card: yes']], pos = function (i) { return v.on(P, { x: (i - 1.5) * (W + 12), y: 6, z: -28 }); }, T = { x: 330, y: 494, rx: -12, ry: 8 };
    s += w.txt(130, 118, 'The record of one request', { on: 0 }, B) + v.scene(v.shade('r2f', 900, 80, .14) + v.glass('r2w', 1010, 176, '', { d: 88, r: 34, e: 10 }) + N.map(function (n) { return v.solid('r2' + n[0], k.signed(SG[n[0]], n[1], 32), W, 104, n[2], { d: 46, fs: 30, r: 16, sub: n[4] }); }).join('') + v.solid('r2x', k.signed('answer', 'Answer', 32), W, 104, 'clay', { d: 46, fs: 30, r: 16, sub: 'gift card: yes' }) + v.solid('r2t', k.signed('test', 'New test', 36), 330, 120, 'blue', { d: 46, fs: 34, r: 18, sub: 'the right answer: a refusal' }), { on: 0 }, 'r2z', [2600, '50% 45%']);
    s += w.tag('Right', 520, 366, { on: 2, now: ['2@right'], wait: '@right' }) + w.tag('Cannot pay with a gift card', 790, 366, { on: 2, now: ['2@cannot'], wait: '@cannot' }) + w.tag('1 of 31 runs', 1080, 366, { on: 3, now: ['3@one'], wait: '@one' });
    s += d.duo(652, 430, 532, 'The settings of the page', 'The same in the test', { on: 5, now: ['5@same'], wait: '@settings' }, '#C9B07F', { c: 'k' }, { on: 5, wait: '@same' }) + w.tag('The team sees it if it comes back', 918, 578, { on: 6, now: ['6@sees'], wait: '@sees' });
    function rest(n) { v.move('r2f', false, [[0, { x: 640, y: 332, z: -80 }]]); v.move('r2w', false, [[0, P]]); N.forEach(function (q, i) { v.move('r2' + q[0], false, [[0, n > 0 && !(i === 3 && n > 2) ? pos(i) : GONE]]); }); v.move('r2x', false, [[0, n > 2 ? pos(3) : GONE]]); v.move('r2t', false, [[0, n > 3 ? T : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) N.forEach(function (q, i) { v.move('r2' + q[0], true, v.drop(pos(i), L(1, q[3], 0), 640, 140)); }); }, 2: function (mv) { rest(2); if (mv) up('r2c', pos(2), L(2, '@page', 0)); }, 3: function (mv) { rest(3); if (mv) { var way = [[0, pos(3)], [4000, pos(3)]]; v.move('r2e', true, way); v.move('r2x', true, way); v.tint('r2e', 'r2x', way, L(3, '@turned', 0), 260); } },
      4: function (mv) { rest(4); if (mv) v.move('r2t', true, v.drop(T, L(4, '@test', 0), 700, 150)); }, 5: function () { rest(5); }, 6: function (mv) { rest(6); if (mv) up('r2t', T, L(6, '@sees', 0)); } } };
  };

  // step 13: the choice
  S[13] = function () {
    return { s: ['Your team', 'Your customers', 'A program'].map(function (q, i) { return w.txt(156, 228 + i * 130, q, { on: 1, off: [2, 3, 5][i], wait: '@people' }, { c: 'k' }); }).join('') + w.tag('The same stream for each page', 640, 128, { on: 1, now: ['1@same'], wait: '@same' }) + d.when([['A tool for your team, or a demo?', 'Example: Zoe’s page', 'Yes', 'Streamlit', 'One Python file', 2, 2, '@team', '@streamlit', '@enough', 'No'], ['A page for your customers?', 'You control each part', 'Yes', 'HTML and JavaScript', 'Read the stream with fetch', 3, 3, '@customers', '@html', '@part', 'No'], ['Does a program read it?', 'Example: a report each night', 'Yes', 'No page, no stream', 'One reply', 5, 5, '@program', '@no', '@one']], { y: 172 }) };
  };

  // step 14: dos and don'ts
  S[14] = function () {
    return { s: d.dos([['Show the sources it used', 'With the same numbers', 1, '@sources', '@numbers'], ['Show what the bot searched for', 'If it changed the question', 2, '@searched', '@changed'], ['Save each turn', 'Before the answer starts', 3, '@save', '@before'], ['Send the trace id with each vote', 'It leads to the record', 4, '@trace', '@vote']],
      [['Show a refusal as an error', 'The bot did the right thing', 5, '@refusal', '@right'], ['Leave an empty bubble', 'The customer waits for nothing', 6, '@empty', '@waits'], ['Write card numbers into the log', 'Hide them before the model', 7, '@card', '@hide']]) };
  };

  // step 15: the whole picture, and your turn
  S[15] = function () {
    var s = '', P = { x: 520, y: 206, rx: -12, ry: -4 }, N = [['a', 'status', 'sand'], ['b', 'sources', 'violet'], ['c', 'tokens', 'sky'], ['e', 'done', 'mint']], pos = function (i) { return v.on(P, { x: (i - 1.5) * 134, y: 4, z: -26 }); };
    s += d.server(96, 170, 128, 60, { on: 0, now: ['2@server'] }) + v.scene(v.glass('z5w', 566, 126, '', { d: 70, r: 28, e: 9 }) + N.map(function (n) { return v.solid('z5' + n[0], n[1], 126, 72, n[2], { d: 38, fs: 24 }); }).join(''), { on: 0 }, 'z5z', [2600, '40% 28%']) + w.txt(286, 110, 'The page', { on: 0 }, B);
    s += [['Vote', d.WARM, 830, '@vote', 84], ['Record', d.GIT, 928, '@record', 134, 'trace'], ['Test', d.LOC, 1076, '@test', 108, 'test']].map(function (q, i) { return w.block(q[2], 170, q[4], 60, q[0], q[1][0], q[1][1], { on: 3, now: ['3' + q[3]], wait: q[3] }, q[5]); }).join('') + w.tag('trace id', 1018, 272, { on: 3, now: ['3@trace'], wait: '@trace' });
    s += part('<rect class="sheet" x="96" y="336" width="1088" height="236" rx="14"/>' + text(124, 378, 'Your turn: the chat page of this lesson', B), KP({ on: 4, wait: 0 })) + [['Ask two questions about AutoPay', 4, '@two'], ['Ask about football in the same chat, and read what the page shows', 5, '@football'], ['Click thumbs down, and find your trace id in the log', 6, '@click']].map(function (q, i) { return d.num(140, 424 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 432 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('z5w', false, [[0, P]]); N.forEach(function (q, i) { v.move('z5' + q[0], false, [[0, n > 1 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) N.forEach(function (q, i) { v.move('z5' + q[0], true, v.slide(pos(i), L(2, '@messages', 0) + i * 320, 640, -240)); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
