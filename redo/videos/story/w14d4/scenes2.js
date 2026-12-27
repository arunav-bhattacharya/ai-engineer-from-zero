/* Steps 9 to 17 */
(function () {
  var k = KIT, S = k.S, h = k.h, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  // the four moves as four rows: a small tab with the name of the move, then the sentence
  var MOVE = [['What', '#8DA3C4'], ['Why', '#7FA487'], ['Number', '#C9B07F'], ['Limit', '#C79C8C']];
  function four(x, y, ww, rows, H) { return rows.map(function (r, i) { return d.duo(x, y + i * (H || 96), ww, MOVE[i][0] + ': ' + r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, MOVE[i][1], { c: 'k' }, { on: r[5] || r[2], wait: r[4] }); }).join(''); }

  // step 9: the transformer: numbers in, a stack of equal blocks, the next token out
  S[9] = function () {
    var s = '', P = { x: 270, z: 0, rx: -16, ry: 14 }, y = function (i) { return 430 - i * 78; }, T = ['a', 'b', 'c'];
    s += v.scene(v.shade('n9f', 330, 60, .16) + T.map(function (q, i) { return v.solid('n9' + q, i === 0 ? 'Block 1' : i === 1 ? 'Block 2' : '… Block 32', 270, 62, ['sky', 'sky', 'sky'][i], { d: 100, fs: 30, r: 16 }); }).join('') + v.solid('n9t', 'late', 130, 58, 'sand', { d: 36, fs: 30, r: 14 }) + v.solid('n9n', 'fee', 130, 58, 'mint', { d: 36, fs: 30, r: 14 }), { on: 0 }, 'n9z', [2600, '30% 45%']);
    // the two hard cards, before the first one opens
    s += w.who('Zoe', 270, 330, 2.1, { on: 0, off: '2@what' }) + d.duo(560, 200, 624, 'What is a transformer?', 'How a model works inside', { on: 1, off: 3, now: ['1@hard', '2@first'], wait: '@hard' }, '#8DA3C4', { c: 'k' }, { on: 1, off: 3, wait: '@inside' }) + d.duo(560, 320, 624, 'What is the KV cache?', 'How a model works inside', { on: 1, off: 2, now: ['1@two'], wait: '@cards' }, '#8DA3C4', { c: 'k' }, { on: 1, off: 2, wait: '@inside' });
    s += four(560, 116, 624, [['each token is a list of numbers', 'Equal blocks change the lists, then: the next token', 3, '@token', '@list'], ['to use the words before', 'Attention takes information from them', 5, '@attention', '@information'], ['32 blocks', 'One small Llama model', 7, '@thirty', '@llama'], ['each token reads all earlier ones', 'A long text costs a lot of work', 8, '@reads', '@costs']], 104);
    s += w.tag('Block: attention, then a small network', 872, 566, { on: 5, now: ['5@two', '6@network'], wait: '@two' }) + w.tag('A token goes in', 270, 596, { on: 3, now: ['3@token'], wait: '@token' });
    var IN = { x: 270, y: 530, z: 60, rx: -10, ry: 10 }, UP = { x: 270, y: 176, z: 60, rx: -10, ry: 10 };
    function rest(n) { v.move('n9f', false, [[0, n > 1 ? { x: 270, y: 490, z: -60 } : GONE]]); T.forEach(function (q, i) { v.move('n9' + q, false, [[0, n > 1 ? Object.assign({}, P, { y: y(i) }) : GONE]]); }); v.move('n9t', false, [[0, n > 2 ? IN : GONE]]); v.move('n9n', false, [[0, n > 3 ? UP : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) T.forEach(function (q, i) { v.move('n9' + q, true, v.drop(Object.assign({}, P, { y: y(i) }), L(2, '@transformer', 0) + i * 260, 600, 160)); }); }, 3: function (mv) { rest(3); if (mv) v.move('n9t', true, v.slide(IN, L(3, '@token', 0), 700, -220)); }, 4: function (mv) { rest(4); if (mv) v.move('n9n', true, v.drop(UP, L(4, '@next', 0), 600, 120)); }, 5: function () { rest(5); }, 6: function () { rest(6); }, 7: function () { rest(7); }, 8: function () { rest(8); } } };
  };

  // step 10: the cache: key and value for each token fill the glass
  S[10] = function () {
    var s = '', P = { x: 310, y: 320, rx: -8, ry: 12 }, R = ['late', 'fee', 'is', 'due'], at = function (i, j) { return v.on(P, { x: j ? 66 : -66, y: 118 - i * 76, z: 0 }); }, ids = [];
    R.forEach(function (r, i) { ids.push(['c0k' + i, 'K ' + r, i, 0, 'sky'], ['c0v' + i, 'V ' + r, i, 1, 'mint']); });
    s += w.txt(310, 128, 'Memory', { on: 2, wait: '@model' }, { a: 'middle', s: 'font-weight:700' }) + v.scene(v.shade('c0f', 330, 60, .14) + v.glass('c0w', 330, 340, '', { d: 100, r: 34, e: 10 }) + ids.map(function (q) { return v.solid(q[0], q[1], 122, 60, q[4], { d: 34, fs: 26, r: 14 }); }).join(''), { on: 0 }, 'c0z', [2600, '30% 45%']);
    s += four(560, 116, 624, [['a key and a value for each token', 'Attention needs both', 2, '@key', '@attention'], ['no second calculation', 'So the reply is faster', 3, '@again', '@faster'], ['about 16 GB for one long text', 'As long as a thick book: 128k tokens', 4, '@sixteen', '@book'], ['it grows with text and users', 'The memory is soon full', 5, '@grows', '@full']], 104) + w.tag('KV: key, value', 310, 566, { on: 1, now: ['1@key', '1@value'], wait: '@k' });
    function rest(n) { v.move('c0f', false, [[0, { x: 310, y: 508, z: -80 }]]); v.move('c0w', false, [[0, P]]); ids.forEach(function (q) { v.move(q[0], false, [[0, n >= (q[2] < 2 ? 2 : 5) ? at(q[2], q[3]) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) ids.forEach(function (q) { if (q[2] < 2) v.move(q[0], true, v.drop(at(q[2], q[3]), L(2, q[3] ? '@value' : '@key', 0) + q[2] * 420, 600, 160)); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function (mv) { rest(5); if (mv) { ids.forEach(function (q) { if (q[2] > 1) v.move(q[0], true, v.drop(at(q[2], q[3]), L(5, q[2] === 2 ? '@text' : '@user', 0) + q[3] * 120, 600, 160)); }); v.glow('c0wr', true, L(5, '@full', 0), 1500); } } } };
  };

  // step 11: the old guide against the client
  S[11] = function () {
    var s = '', X = 96, W = 1088, q = C.s, f = C.f, T = [['client.messages.' + f('create') + '(', 3, '@runs'], ['    model=' + q('"claude-haiku-5-5"') + ', max_tokens=50, messages=ASK,', 3, '@lines'], ['    temperature=0)', 3, '@code', ['4@setting']]];
    s += w.tag('The same output each time?', 640, 124, { on: 1, now: ['1@same'], wait: '@output' }) + w.paper(X, 152, 532, 126, 'Many guides', '#C9B07F', { on: 2, now: ['2@guides'], wait: '@guides' }) + w.txt(X + 24, 250, 'Set the temperature to 0', { on: 2, wait: '@temperature' }, B) + d.duo(652, 164, 532, 'Temperature', 'How random the choice of words is', { on: 2, now: ['2@random'], wait: '@setting' }, '#8DA3C4', { c: 'k' }, { on: 2, wait: '@choice' });
    s += w.ide(X, 300, W, 178, 'temperature_trap.py', { on: 3, wait: '@runs' }, 'Python') + code(X, 376, W, T, 36) + w.chip(X, 498, W, "TypeError: Messages.create() got an unexpected keyword argument 'temperature'", { on: 4, now: ['4@error', '4@stops'], wait: '@stops' }, 1);
    s += w.tag('Also with 0: not always the same', 330, 580, { on: 5, now: ['5@never', '5@zero'], wait: '@zero' }) + w.note(1184, 580, 'Real run, client version 2.3', { on: 4, wait: '@stops' }, 'end');
    return { s: s };
  };

  // step 12: the current answer, and the date
  S[12] = function () {
    var s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['1@zoe', '3@she'] }), X = 324, W = 860;
    s += w.tag('No setting makes it the same', 754, 128, { on: 1, now: ['1@no'], wait: '@no' }) + [['A fixed form of reply', 'Example: three fields', '@form', '#8DA3C4'], ['Code checks it', 'Wrong? Ask again', '@code', '#7FA487'], ['A test each time', 'It shows mistakes', '@tests', '#C9B07F']].map(function (q, i) { return d.duo(X + i * 292, 168, 276, q[0], q[1], { on: 2, now: ['2' + q[2]], wait: q[2] }, q[3], { c: 'k' }, { on: 2, wait: q[2] }); }).join('');
    s += w.paper(X, 290, 418, 200, 'Old guide', '#C48C7D', { on: 3, now: ['4@old'], wait: '@source' }) + w.txt(X + 24, 392, 'Set the temperature to 0', { on: 3, wait: '@source' }) + w.txt(X + 24, 452, 'Date: ?', { on: 3, now: [], wait: '@date' }, w.BAD) + w.paper(X + 442, 290, 418, 200, 'Current docs', '#7FA487', { on: 5, now: ['5@docs'], wait: '@docs' }) + w.txt(X + 466, 392, 'temperature: 400 error', { on: 5, wait: '@docs' }) + w.txt(X + 466, 452, 'API version 2026-10-21', { on: 5, wait: '@docs' }, B);
    s += w.tag('Look at the date', 754, 540, { on: 3, now: ['3@date'], wait: '@look' }) + w.tag('Product fact? Check it before the interview', 754, 592, { on: 5, now: ['5@product', '5@before'], wait: '@product' });
    return { s: s };
  };

  // step 13: one card, weak and repaired
  S[13] = function () {
    var s = '', X = 96, W = 1088, r = function (y, a, b, on, w0, w1, c, f) { return d.duo(X, y, 700, a, b, { on: on, now: [on + w0], wait: w0 }, c, { c: f || 'k' }, { on: on, wait: w1 }); };
    // the list of the cards that she misses most; the card at its top is the one that she repairs
    s += w.who('Zoe', 1000, 330, 2.1, { on: 0, off: 3, now: ['1@zoe'] }) + w.paper(X, 130, 700, 246, 'Missed most', '#C48C7D', { on: 1, off: 3, now: ['1@list'], wait: '@list' }) + [['What is a token?', '3 times'], ['What is a semantic cache?', '2 times'], ['What is the KV cache?', '2 times']].map(function (q, i) { return h.row(X, 234 + i * 52, 700, q[0], q[1], { on: 1, off: 3, now: i ? [] : ['2@some'], wait: L(1, '@cards', 0) + i * 250 }); }).join('');
    s += w.txt(X, 134, 'The card: what is a token?', { on: 3, wait: 0 }, B) + r(160, 'A token is a piece of a word', 'Only a line from a dictionary', 3, '@token', '@dictionary', '#C79C8C', 'badt') + r(270, 'You pay for each token', 'In and out: this is the effect', 4, '@pay', '@out', '#7FA487') + r(380, '100 words: about 130 tokens', 'In English: this is the number', 5, '@hundred', '@tokens', '#C9B07F');
    var P = { x: 1010, y: 290, rx: -8, ry: -14 }, at = function (i) { return v.on(P, { x: 0, y: 86 - i * 86, z: 10 }); }, G = [['a', 'What', 'sky', 3, '@token'], ['b', 'Effect', 'mint', 4, '@effect'], ['c', 'Number', 'sand', 5, '@number']];
    s += v.scene(v.shade('t3f', 260, 50, .14) + v.glass('t3w', 260, 300, '', { d: 90, r: 32, e: 10 }) + G.map(function (q) { return v.solid('t3' + q[0], q[1], 200, 70, q[2], { d: 34, fs: 32, r: 16 }); }).join(''), { on: 0 }, 't3z', [2600, '75% 40%']) + w.tag('Right, but weak', 446, 520, { on: 2, off: '6@now', now: ['2@weak'], wait: '@weak' }) + w.tag('Now it shows that she builds with it', 446, 560, { on: 6, now: ['6@builds'], wait: '@builds' });
    function rest(n) { v.move('t3f', false, [[0, n > 2 ? { x: P.x, y: 462, z: -80 } : GONE]]); v.move('t3w', false, [[0, n > 2 ? P : GONE]]); G.forEach(function (q, i) { v.move('t3' + q[0], false, [[0, n >= q[3] ? at(i) : GONE]]); }); }
    var go = { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 6: function () { rest(6); } };
    G.forEach(function (q, i) { go[q[3]] = function (mv) { rest(q[3]); if (mv) v.move('t3' + q[0], true, v.drop(at(i), L(q[3], q[4], 0), 620, 150)); }; });
    return { s: s, go: go };
  };

  // step 14: a pattern, and what stays private
  S[14] = function () {
    var s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['2@zoe', '3@she'] }), X = 324, W = 860;
    s += w.tag('A backend question, with a model in the middle', 754, 128, { on: 1, now: ['1@backend'], wait: '@backend' }) + d.duo(X, 156, W, 'How do you make a call to a model reliable?', 'The interviewer', { on: 2, now: ['2@reliable'], wait: '@how' }, '#84749B', { c: 'k' }, { on: 2, wait: '@how' });
    s += w.block(X, 276, 200, 60, 'Try 1', d.GIT[0], d.GIT[1], { on: 3, now: ['3@try'], wait: '@try' }) + w.block(X, 356, 200, 60, 'Try 2', d.GIT[0], d.GIT[1], { on: 3, now: ['3@try'], wait: '@try' }) + w.ar('M534,306 L632,328', [644, 331], { on: 3, wait: '@same' }, NAVY, { a: 13 }) + w.ar('M534,386 L632,364', [644, 361], { on: 3, wait: '@same' }, NAVY, { a: -13 }) + w.block(656, 316, 220, 60, 'Same key', d.LOC[0], d.LOC[1], { on: 3, now: ['3@key'], wait: '@key' }) + w.ar('M886,346 H940', [952, 346], { on: 3, wait: '@pay' }, NAVY) + w.block(964, 316, 220, 60, 'One payment', d.LOC[0], d.LOC[1], { on: 3, now: ['3@pay'], wait: '@pay' });
    s += d.duo(X, 460, 418, 'Share: the pattern', 'A key on each new try', { on: 4, now: ['4@pattern'], wait: '@pattern' }, '#7FA487', { c: 'k' }, { on: 4, wait: '@share' }) + d.duo(X + 442, 460, 418, 'Private', 'Names, real numbers, incidents', { on: 5, now: ['5@private'], wait: '@names' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@numbers' });
    return { s: s };
  };

  // step 15: the choice
  S[15] = function () {
    return { s: d.when([['An interview soon?', 'In the next weeks', 'Yes', 'Five cards each day', 'Out loud', 2, 2, '@interview', '@five', '@loud', 'No'], ['A teammate asks why?', 'In a review', 'Yes', 'The four moves', 'In your comment', 3, 3, '@teammate', '@four', '@comment', 'No'], ['The exact name of a setting?', 'Example: a parameter', 'Yes', 'Do not learn it', 'Look it up', 4, 4, '@exact', '@learn', '@look']], {}) + w.tag('The best numbers come from your own project', 640, 596, { on: 5, now: ['5@numbers', '5@project'], wait: '@best' }) };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: d.dos([['Answer out loud first', 'Then look at the back', 1, '@answer', '@look'], ['One number in each answer', 'Or one example', 2, '@number', '@each'], ['Say the limit', 'It shows that you used it', 3, '@limit', '@used'], ['Check the date of each fact', 'Products change', 4, '@date', '@fact']],
      [['Learn a text by heart', 'The next question breaks it', 5, '@learn', '@breaks'], ['Only the name of a tool', 'Say how it works', 6, '@name', '@how'], ['Guess', 'Say how you find it out', 7, '@guess', '@find']]) };
  };

  // step 17: the circle of the drill, and your turn
  S[17] = function () {
    var s = '', Y = 200, N = [['a', 'Card', 'sky', 196, '@card'], ['b', 'Four moves', 'mint', 508, '@moves'], ['c', 'Check', 'sand', 820, '@check'], ['e', 'Missed', 'violet', 1080, '@missed']], pos = function (q) { return { x: q[3], y: Y, rx: -10, ry: -4 }; };
    s += v.scene(N.map(function (q) { return v.solid('y7' + q[0], q[1], q[0] === 'b' ? 220 : 180, 84, q[2], { d: 42, fs: 32, r: 18 }); }).join(''), { on: 0 }, 'y7z', [2600, '50% 28%']) + w.ar('M300,200 H374', [386, 200], { on: 2, wait: '@moves' }, NAVY) + w.ar('M632,200 H706', [718, 200], { on: 2, wait: '@check' }, NAVY) + w.ar('M924,200 H966', [978, 200], { on: 2, wait: '@missed' }, NAVY) + w.ar('M1080,256 V286 Q1080,300 1066,300 H210 Q196,300 196,286 V268', [196, 256], { on: 2, wait: '@back' }, NAVY, { a: -90 }) + w.tag('Missed cards come first', 640, 300, { on: 2, now: ['2@first'], wait: '@back' });
    s += part('<rect class="sheet" x="96" y="352" width="1088" height="236" rx="14"/>' + text(124, 394, 'Your turn', B), KP({ on: 3, wait: 0 })) + [['Five cards, out loud: uv run python quiz.py --n 5', 3, '@quiz'], ['One missed card: write its four moves down', 4, '@missed'], ['Say it again with a clock: one minute', 5, '@clock']].map(function (q, i) { return d.num(140, 440 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 448 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { N.forEach(function (q) { v.move('y7' + q[0], false, [[0, n > 0 ? pos(q) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) N.forEach(function (q, i) { v.move('y7' + q[0], true, v.drop(pos(q), 250 + i * 260, 600, 140)); }); }, 2: function (mv) { rest(2); if (mv) N.forEach(function (q) { var a = L(2, q[4], 0), p = pos(q), up = Object.assign({}, p, { y: p.y - 14, z: 50 }); v.move('y7' + q[0], true, [[0, p], [a, p, 'ease-out'], [a + 280, up, 'ease-in-out'], [a + 760, p]]); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };
})();
