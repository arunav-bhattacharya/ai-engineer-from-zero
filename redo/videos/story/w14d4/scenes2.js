/* Steps 9 to 16: the stale fact, the old poster, weak answers and their repair, answers from her own work, the recap. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, tok = k.tok, M = { a: 'middle' }, X4 = 780, W4 = 400;

  S[9] = function () {
    var s = '', X = 90, W = 480, Z = 640, V = 540;
    s += h.card(X, 108, 700, ['Make the output of Claude repeatable. How?'], { on: 0, now: ['1@claude', '3@answer'] }) + h.tag('Your guess?', 930, 140, { on: 2, off: 4, now: [2, 3] }) + h.fig('Zoe', 1110, 196, 1.1, { on: 0, now: ['1@zoe'] }, {}, 0);
    s += h.paper(X, 214, W, 230, 'Many old guides', h.OLIVE, { on: 4, now: ['4@guides'] }) + h.mono(X + 26, 318, 'temperature = 0', { on: 4, wait: '@temperature' }) + h.txt(X + 26, 370, 'the word choice, more', { on: 5, wait: '@word' }) + h.txt(X + 26, 404, 'or less random', { on: 5, wait: '@less' });
    s += h.paper(Z, 214, V, 230, 'The newest Claude API', h.RED, { on: 6, now: ['6@api'] }) + h.txt(Z + 26, 318, 'refuses this setting', { on: 6, wait: '@rejects' }) + h.no(Z + V - 40, 310, { on: 6, wait: '@rejects' }) + h.mono(Z + 26, 370, '400 error', { on: 6, wait: '@error' }) + h.note(Z + 26, 418, 'API version 2026-10-21', { on: 6, wait: '@newest' });
    s += h.paper(X, 214, 1090, 230, 'The same request, two runs', NAVY, { on: 0, off: 4 }) + h.txt(X + 26, 322, 'Run 1', { on: 0, off: 4 }, B) + h.txt(X + 130, 322, 'Your water bill is due on Friday.', { on: 0, off: 4 }) + h.txt(X + 26, 386, 'Run 2', { on: 0, off: 4 }, B) + h.txt(X + 130, 386, 'Friday is the last day for your water bill.', { on: 0, off: 4 }) + h.note(X + 1064, 420, 'Example answers', { on: 0, off: 4 }, 'end');
    s += h.ar([[X + W + 10, 330], [Z - 10, 330]], { on: 6, wait: '@rejects' });
    s += h.paper(X, 474, 1090, 144, 'On the server: requests in one group', h.PLUM, { on: 7, now: ['8@server'] }) + [0, 1, 2, 3, 4].map(function (i) { return h.cell(X + 26 + i * 116, 556, 104, 44, i === 2 ? 'yours' : 'other', { on: 8, wait: L(8, '@groups') + i * 120 }, i === 2 ? '#F3EEF6' : '#F7F8FB', i === 2 ? h.PLUM : '#C3CAD8'); }).join('') + h.txt(X + 1064, 570, 'at zero: never fully the same', { on: 7, wait: '@never' }, h.END) + h.txt(X + 1064, 602, 'the group can change a word', { on: 8, wait: '@change' }, { a: 'end' });
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 90, c = [['1  Fixed shape', '@shape', h.TEAL, '2@shape'], ['2  Check in code', '@checks', h.PLUM, '2@checks'], ['3  Evals', '@evals', GREEN, '3@evals']];
    s += h.fig('Zoe', 160, 226, 1.4, { on: 0, now: ['1@zoe', '2@she'] }, {}, 0) + h.card(240, 126, 940, ['Repeatable work comes from three steps, not from one setting'], { on: 0, now: ['1@current'] }, GREEN);
    c.forEach(function (q, i) { var x = X + i * 380; s += h.paper(x, 256, 330, 220, q[0], q[2], { on: i === 2 ? 3 : 0, now: [q[3]] }); if (i) s += h.ar([[x - 44, 366], [x - 6, 366]], { on: i === 2 ? 3 : 0 }); });
    s += h.mono(116, 356, '{ "label": "...",', { on: 2, wait: '@reply' }) + h.mono(116, 394, '  "amount": ... }', { on: 2, wait: '@shape' }) + h.txt(116, 444, 'the reply must fit', { on: 2, wait: '@fixed' }) + h.txt(496, 356, 'label known?', { on: 2, wait: '@checks' }) + h.ok(768, 348, { on: 2, wait: '@code' }) + h.txt(496, 402, 'amount a number?', { on: 2, wait: '@checks' }) + h.ok(768, 394, { on: 2, wait: '@code' });
    s += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return h.raw('<rect x="' + (876 + (i % 5) * 58) + '" y="' + (336 + Math.floor(i / 5) * 50) + '" width="46" height="38" rx="7" fill="#C9DCCB"/>', { on: 3, wait: L(3, '@tests') + i * 80 }); }).join('') + h.txt(876, 456, 'tests that score', { on: 3, wait: '@score' });
    s += h.note(116, 508, 'Example shape', { on: 2, wait: '@reply' }) + h.frames([[330, 520, 620, 70]]) + h.cell(330, 520, 620, 70, 'Check the date of the source first', { on: 4, now: ['4@date'], wait: '@check' }, '#EEF1F7', NAVY, B);
    return { s: s };
  };

  S[11] = function () {
    var s = h.put('ClimbHall', h.R, 0, 0, 0, { on: 0 }) + h.inr(h.TRAIN, h.R, -10, -2, { on: 4, now: ['4@trainer'], wait: '@trainer' }, {}) + h.inr('Zoe', h.R, 40, -16, { on: 0, now: ['3@zoe', '4@her'] }, { flip: 1, pose: 'type' }) + h.put('RopeHand', h.R, 20, -20, 28, { on: 3, wait: '@tie' }, { old: 1 });
    s += h.tag('Trainer', 170, 612, { on: 4, now: ['4@trainer'], wait: '@trainer' }) + h.tag('Zoe', 480, 612, { on: 0, now: ['3@zoe'] });
    s += h.poster(X4 - 20, 116, 200, 290, 'Old', { on: 0, now: ['1@old', '2@it', '5@poster'] }, 1, { on: 6, now: [6, 7], wait: '@year' }, '1994') + h.poster(X4 + 200, 116, 200, 290, 'New', { on: 4, now: ['4@new'], wait: '@rule' }, 0, { on: 6, wait: L(6, '@year') + 300 }, '2026') + h.frames([[X4 + 200, 116, 200, 290]]) + h.no(X4 + 154, 146, { on: 4, wait: '@not' }) + h.ok(X4 + 374, 146, { on: 4, wait: '@new' });
    s += h.frames([[X4 - 20, 440, 420, 60]]) + h.card(X4 - 20, 440, 420, ['Good memory, old poster: no help'], { on: 5, now: ['5@memory'], wait: '@good' }, h.RED) + h.tag('Look for the year in each guide', X4 + 190, 556, { on: 7, now: ['7@look'], wait: '@look' }) + h.note(X4 + 400, 612, 'Example years', { on: 6, wait: '@year' }, 'end');
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 90, c = [['Only a definition', 'effect on cost, speed, risk?', 3, '@definition', 4, '@cost'], ['No number', 'how much? how many?', 5, '@number', 5, '@number'], ['Only a framework name', 'how does it work?', 6, '@name', 6, '@explain']];
    s += h.win(X, 116, 380, 330, 'Cards with most misses', 'code', { on: 0, now: ['1@list', '1@cards'] }) + h.mono(X + 26, 206, 'quiz.py --misses', { on: 0 }) + [0, 1, 2, 3].map(function (i) { return h.cell(X + 26, 232 + i * 50, 328, 40, ['KV cache', 'Semantic cache', 'Token', 'Agent'][i], { on: 1, wait: L(1, '@misses') - 300 + i * 160 }, '#F6E9E4', h.RED); }).join('');
    s += h.fig('Zoe', 160, 604, 1.6, { on: 0, now: ['1@zoe'] }, {}, 0) + h.card(230, 500, 240, ['Facts: right', 'Sound: weak'], { on: 2, now: ['2@weak'], wait: '@right' });
    c.forEach(function (q, i) { var y = 116 + i * 164; s += h.paper(520, y, 660, 146, (i + 1) + '  ' + q[0], h.RED, { on: 0, now: [q[2] + q[3]] }) + h.txt(546, y + 88, ['"It keeps two sets of numbers."', '"It saves a lot of time."', '"I use LangChain for that."'][i], { on: 0 }) + h.txt(546, y + 126, 'Missing:', { on: q[4], wait: q[5] }) + h.txt(650, y + 126, q[1], { on: q[4], wait: q[5] }, B) + h.no(1140, y + 30, { on: q[2], wait: q[3] }); });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 90, W = 450, Z = 620, V = 560;
    s += h.paper(X, 116, W, 250, 'Weak answer: KV cache', h.RED, { on: 0, now: ['3@definition'] }) + h.txt(X + 26, 220, 'It keeps two sets of numbers', { on: 0 }) + h.txt(X + 26, 254, 'for each earlier token.', { on: 0 }) + h.ar([[X + W + 10, 240], [Z - 10, 240]], { on: 1, wait: '@repairs' });
    s += h.paper(Z, 116, V, 400, 'Repaired answer', GREEN, { on: 0, now: ['1@card', '2@answer'] }) + h.txt(Z + 26, 220, 'It keeps two sets of numbers', { on: 1, wait: '@repairs' }) + h.txt(Z + 26, 254, 'for each earlier token.', { on: 1, wait: '@repairs' });
    s += h.tag('Effect', Z + 70, 316, { on: 2, now: ['2@effect', '4@effect'], wait: '@effect' }) + h.txt(Z + 130, 324, 'It sets how many users fit on a GPU.', { on: 2, wait: '@effect' }) + h.tag('Number', Z + 82, 396, { on: 2, now: ['2@number'], wait: '@number' }) + h.txt(Z + 152, 404, 'One full request needs 16 GiB', { on: 2, wait: '@number' }) + h.txt(Z + 152, 438, 'in Llama 3.1 8B.', { on: 2, wait: '@number' });
    s += h.fig('Zoe', 160, 570, 1.8, { on: 0, now: ['1@zoe', '2@she'] }) + h.card(250, 410, 290, ['Definition', 'you read about it'], { on: 3, now: ['3@read'], wait: '@definition' }, h.RED) + h.frames([[250, 410, 290, 94], [250, 520, 290, 94]]) + h.card(250, 520, 290, ['Effect', 'you can build with it'], { on: 4, now: ['4@build'], wait: '@effect' }, GREEN);
    s += h.tag('Then say it again, out loud', Z + V / 2, 572, { on: 2, now: ['2@again'], wait: '@says' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 90;
    s += h.fig('Zoe', 160, 236, 1.5, { on: 0, now: ['2@zoe'] }, {}, 0) + h.card(240, 118, 940, ['A backend question, with a model in the middle'], { on: 0, now: ['1@backend', '1@model'] }) + h.cell(250, 196, 170, 44, 'Your code', { on: 1, wait: '@backend' }) + h.ar([[428, 218], [492, 218]], { on: 1, wait: '@model' }) + h.cell(500, 196, 170, 44, 'Model', { on: 1, wait: '@model' }, '#F3EEF6', h.PLUM) + h.ar([[678, 218], [742, 218]], { on: 1, wait: '@middle' }) + h.cell(750, 196, 170, 44, 'Your code', { on: 1, wait: '@middle' });
    s += h.paper(X, 276, 530, 330, 'Reliable model calls', h.TEAL, { on: 3, now: ['3@reliable'] }) + h.txt(X + 26, 380, 'one place that retries', { on: 4, wait: '@one' }) + [30, 60, 120].map(function (w, i) { var x = X + 26 + [0, 96, 222][i]; return h.raw('<circle cx="' + (x + 16) + '" cy="424" r="13" fill="#5E9698"/><path d="M' + (x + 36) + ',424 h' + (w - 0) + '" stroke="#A9C4C6" stroke-width="7" stroke-linecap="round"/>', { on: 4, wait: L(4, '@waits') + i * 260 }); }).join('') + h.txt(X + 504, 380, 'longer waits', { on: 4, wait: '@grow' }, h.END);
    s += h.cell(X + 26, 470, 200, 50, 'pay, key 7f3', { on: 5, wait: '@key' }, '#E6F0EF', h.TEAL) + h.cell(X + 26, 536, 200, 50, 'pay, key 7f3', { on: 5, wait: '@second' }, '#E6F0EF', h.TEAL) + h.txt(X + 250, 502, 'paid', { on: 5, wait: '@key' }, h.GOOD) + h.txt(X + 250, 568, 'same key: ignored', { on: 5, wait: '@not' }, B);
    s += h.paper(650, 276, 530, 330, 'Private data', h.RED, { on: 6, now: ['6@private'] }) + h.txt(676, 380, 'a full card number', { on: 7, wait: '@full' }, B) + h.mono(676, 420, '4242 4242 4242 4242', { on: 7, wait: '@card' }) + h.cell(676, 470, 230, 50, 'Model', { on: 7, wait: '@model' }, '#F3EEF6', h.PLUM) + h.no(940, 495, { on: 7, wait: '@model' }) + h.cell(676, 536, 230, 50, 'Log', { on: 7, wait: '@log' }, '#EEF1F7', '#8793AC') + h.no(940, 561, { on: 7, wait: '@log' }) + h.txt(970, 502, 'never', { on: 7, wait: '@model' }, h.BAD) + h.txt(970, 568, 'never', { on: 7, wait: '@log' }, h.BAD) + h.note(1154, 596, 'Test numbers', { on: 7, wait: '@card' }, 'end');
    return { s: s };
  };

  S[15] = function () {
    var X = 740, W = 440, s = h.talk(h.G, { on: 0 }, { on: 0, now: ['1@she', '2@we'] });
    s += h.tag('Interviewer', 210, 612, { on: 0 }) + h.tag('Zoe', 540, 612, { on: 0, now: ['1@she'] });
    s += h.paper(X, 116, W, 180, 'She shares the pattern', GREEN, { on: 0, now: ['1@patterns', '4@pattern'] }) + h.txt(X + 26, 222, '"In payments, we put a key', { on: 2, wait: '@payments' }) + h.txt(X + 26, 256, 'on every retry."', { on: 2, wait: '@key' }) + h.ok(X + W - 36, 146, { on: 2, wait: '@safe' });
    s += h.paper(X, 326, W, 214, 'This stays out of the room', h.RED, { on: 3, now: ['3@stay', '4@details'] }) + [['names of internal services', '@names'], ['real volumes', '@volumes'], ['incidents', '@incidents']].map(function (q, i) { return h.no(X + 40, 422 + i * 42, { on: 3, wait: q[1] }) + h.txt(X + 66, 430 + i * 42, q[0], { on: 3, wait: q[1] }); }).join('');
    s += h.tag('Pattern: yes. Details: private', X + W / 2, 600, { on: 4, now: ['4@pattern', '4@private'], wait: '@share' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 330, W = 850, t = ['Define', 'Why', 'Number', 'Limit'], r = [['Answer before you check', 3, '@answer'], ['One number and one real effect', 4, '@number'], ['The date of each fact', 5, '@date'], ['Patterns from your own work', 6, '@patterns']];
    s += h.fig('Zoe', 180, 330, 1.9, { on: 0, now: ['1@zoe', '2@she'] }) + h.clock(180, 480, 62, 0, { on: 0 }) + h.clock(180, 480, 62, .94, { on: 1, wait: '@minute' });
    t.forEach(function (q, i) { s += h.cell(X + i * 216, 112, 202, 62, (i + 1) + '  ' + q, { on: 0, now: ['2@four'] }, '#EEF1F7', '#8793AC', B); });
    s += h.frames(r.map(function (q, i) { return [X, 196 + i * 68, W, 58]; })) + r.map(function (q, i) { return h.cell(X, 196 + i * 68, W, 58, q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, '#fff', GREEN); }).join('');
    s += h.paper(X, 480, W, 130, 'Your task', NAVY, { on: 8, now: [7] }) + h.txt(X + 26, 584, 'Five cards from the quiz, each one out loud', { on: 8, wait: '@five' });
    return { s: s };
  };
})();
