/* Steps 19 to 26: zero, two tokens that are nearly equal, why the numbers move, the new test, the models, the choice, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, c = k.c2, t = k.g, KP = t.KP, B = t.B, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, RED = '#C07F6E';
  var msg = function (x, y, T, o, f) { return part(k.msg(x, y, T, f).s, KP(o)); };

  // nobody can divide a score by zero: the line stands there until the special rule comes
  function zeroDivide(x, y) {
    var n = k.nums, o = { on: 2, off: 3 }; return part('<rect class="hl hbad" x="' + (x - 6) + '" y="' + (y - 45) + '" width="386" height="90" rx="14"/>', KP({ on: 2, off: 3, now: ['2@divide'], wait: '@nobody' })) + n.eq(x + 14, y, [{ v: 4, c: 0, o: { wait: '@nobody' } }, '÷', { v: '0', c: 0, o: { wait: '@divide' } }, '=', { v: '?', c: 0, big: 1, o: { wait: '@zero' } }], o)
      + part(k.xmark(x + 348, y), KP({ on: 2, off: 3, wait: '@zero' })) + part(label(0, y + 80, 'Not possible', null, { left: x }), { on: 2, off: 3, now: ['2@divide'], wait: '@divide' });
  }

  S[19] = function () {
    var s = '', X = 96, RX = 660, RW = 524, i, bx = RX + 112, u = 8, y1 = 372, y2 = 450;
    s += t.ide(X, 104, 1088, 106, 'menu.py: the request to the model', { on: 0, now: [] }) + t.src(X + 12, 184, 1064, 8, 'temperature=' + C.n('0') + ',', { on: 1, now: ['1@temperature'], wait: '@zero' }, 'add');
    s += zeroDivide(X, 291) + t.duo(X, 244, 524, 'No random pick', 'The best token, each time', { on: 3, now: ['3@pick', '3@best'], wait: '@now' }, '#7FA487');
    s += t.paper(X, 364, 524, 232, '24 tries at zero', '#7FA487', { on: 4, now: ['4@same'], wait: 0 });
    for (i = 0; i < 24; i++) s += part(t.sq(X + 26 + (i % 10) * 47.5, 446 + Math.floor(i / 10) * 49, 'v'), KP({ on: 4, wait: L(4, '@twenty', 0) + i * 40 }));
    s += part(text(X + 240, 552, 'The same line', B), KP({ on: 4, wait: '@line' }));
    s += t.paper(RX, 244, RW, 352, 'Chance of the first token', NAVY, { on: 0, now: ['5@chance'] });
    s += part(text(RX + 26, y1 + 8, 'Start'), KP({ on: 0, now: ['7@start'] })) + part('<rect class="own" fill="' + k.TC[0] + '" x="' + bx + '" y="' + (y1 - 20) + '" width="' + 34 * u + '" height="40" rx="5"/>', KP({ on: 0 })) + part('<rect x="' + (bx + 34 * u) + '" y="' + (y1 - 20) + '" width="' + 3 * u + '" height="40" fill="#C6D1E6" stroke="' + NAVY + '" stroke-width="1.6" stroke-dasharray="4 3"/>' + text(bx + 37 * u + 12, y1 + 8, '34–37%', B), KP({ on: 5, wait: '@thirty' }));
    s += part(text(RX + 26, y2 + 8, 'Fresh') + '<rect class="own" fill="' + k.TC[1] + '" x="' + bx + '" y="' + (y2 - 20) + '" width="' + 20 * u + '" height="40" rx="5"/>' + text(bx + 20 * u + 12, y2 + 8, 'about 20%', B), KP({ on: 0, now: ['7@fresh'] }));
    s += part(label(0, 520, 'The numbers move a little', null, { left: RX + 26 }), { on: 6, now: ['6@moved'], wait: '@moved' }) + part(label(0, 566, 'Start is still first', null, { left: RX + 26 }), { on: 7, now: ['7@changes'], wait: '@changes' });
    s += t.note(X, 628, 'Measured with qwen3.5:4b on a laptop', { on: 4, wait: '@laptop' });
    return { s: s, dy: 4 };
  };

  S[20] = function () {
    var s = '', X = 96, w = 1088, T = ['Our tomato soup begins with heirloom tomatoes harvested at peak ripeness, roasted until their', 'skins crackle and sweet juices pool. We gently sauté them with aromatic herbs'], R = [['like', ['38%', '36%'], 'like thyme and basil, ...', '13 tries', [37.93, 36.25]], ['and', ['33%', '36%'], 'and a whisper of garlic, ...', '7 tries', [33.48, 36.25]]], cx = [396, 712];
    s += part(label(0, 128, 'temperature = 0', null, { left: X, icon: 'code' }), { on: 0, now: ['1@zero'] }) + part(label(0, 128, 'A text of about 100 words', null, { left: 340, icon: 'chat' }), { on: 0, now: ['1@text'] });
    s += t.paper(X, 164, w, 156, 'The first 33 tokens: the same in 20 tries', '#7FA487', { on: 2, wait: 0, now: ['2@first', '2@same'] }) + part(text(X + 24, 254, T[0]) + text(X + 24, 290, T[1]), KP({ on: 2, wait: 0 }));
    s += part(text(X, 368, 'Token 34', B), KP({ on: 3, wait: '@next' })) + part(text(cx[0], 368, '13 tries', B), KP({ on: 4, now: ['4@first'], wait: '@thirteen' })) + part(text(cx[1], 368, '7 tries', B), KP({ on: 4, now: ['4@second'], wait: '@seven' }));
    R.forEach(function (r, i) {
      var y = 412 + i * 54; s += part('<rect class="card" x="' + X + '" y="' + (y - 21) + '" width="112" height="42" rx="8"/>' + text(X + 56, y + 8.4, r[0], { a: 'middle' }), { on: 3, now: ['3@equal', i ? '4@second' : '4@first'], wait: i ? L(3, '@like', 0) + 500 : '@like' });
      [0, 1].forEach(function (j) { s += part('<rect x="' + cx[j] + '" y="' + (y - 14) + '" width="200" height="28" rx="4" fill="#EEF0F4"/><rect class="bar" x="' + cx[j] + '" y="' + (y - 14) + '" width="' + 2 * r[4][j] + '" height="28" rx="4"/>' + text(cx[j] + 212, y + 8.2, r[1][j]), { on: 4, now: j === i ? [i ? '4@second' : '4@first'] : [], cls: 'keep', wait: L(4, j ? '@seven' : '@thirteen', 0) + i * 150 }); });
    });
    s += part(label(0, 439, 'Nearly equal', null, { left: 1016 }), { on: 3, now: ['3@equal'], wait: '@equal' });
    R.forEach(function (r, i) { var y = 530 + i * 56; s += part('<rect class="card" x="' + X + '" y="' + (y - 22) + '" width="350" height="44" rx="8"/>' + text(X + 18, y + 8.2, '... ' + r[2]), { on: 5, now: ['5@ways'], wait: L(5, '@different', 0) + i * 260 }) + part(text(X + 368, y + 8.2, r[3]), KP({ on: 5, wait: L(5, '@different', 0) + i * 260 })); });
    [12, 5, 1, 1, 1].forEach(function (n, i) { s += part(k.page(620 + i * 66, 534, 1.05) + text(620 + i * 66, 596, n, { a: 'middle', c: 'k' }), { on: 5, cls: 'keep', wait: L(5, '@five', 0) + i * 130 }); });
    s += part(label(0, 534, '5 different texts', null, { left: 946 }), { on: 5, now: ['5@five'], wait: '@five' }) + part(label(0, 590, 'An exact test fails', null, { left: 946 }), { on: 6, now: ['6@fail'], wait: '@fail' });
    s += t.note(X, 640, 'Measured with qwen3.5:4b on a laptop', { on: 2, wait: '@twenty' });
    return { s: s };
  };

  S[21] = function () {
    var s = '', X = 96, W = 532, RX = 652, i, y = 334, n = C.n;
    s += t.term(X, 104, W, 206, 'Terminal: Python', { on: 0, now: ['1@adds', '2@digit'] });
    [['>>> (' + n('0.1') + ' + ' + n('0.2') + ') + ' + n('0.3'), 1, '@zero'], ['0.600000000000000<tspan font-weight="700">1</tspan>', 1, '@three'], ['>>> ' + n('0.1') + ' + (' + n('0.2') + ' + ' + n('0.3') + ')', 1, '@orders'], ['0.6', 2, '@last']].forEach(function (l, i) { s += t.cmd(X + 12, 178 + i * 36, W - 24, l[0], { on: l[1], now: i % 2 ? ['2@last'] : [], wait: l[2] }); });
    s += t.paper(RX, 104, W, 206, 'When did the chance of Start move?', '#8793AC', { on: 4, now: ['4@moved'], wait: 0 });
    [['After a different question', '9 of 12', '@different'], ['After the same question', '3 of 11', '@different+600']].forEach(function (r, i) { s += t.row(RX, 220 + i * 56, W, r[0], r[1], { on: 4, now: i ? [] : ['4@different'], wait: r[2] }); });
    // sentence 3: a very long chain of such sums
    s += t.paper(RX, 104, W, 206, 'One score of one token', '#8793AC', { on: 3, off: 4, now: ['3@score'], wait: '@large' }) + t.row(RX, 220, W, '0.1 + 0.2 + 0.3 + 0.1 + 0.2 + …', 'many sums', { on: 3, off: 4, now: ['3@number'], wait: '@sums' }) + t.row(RX, 276, W, 'Each sum cuts a little', 'the cuts add up', { on: 3, off: 4, now: ['3@token'], wait: '@score' });
    // the server and its group of questions
    s += t.win(X, y, 700, 274, 'Server of a large company', 'serve', { on: 5, now: ['5@server'], wait: 0 });
    ['Emma', 'Person 2', 'Person 3', 'Person 4'].forEach(function (q, i) { var yy = y + 86 + i * 46; s += part(label(0, yy, q, null, { left: X + 20, icon: 'chat' }), { on: 5, now: i ? ['5@people'] : [], wait: L(5, '@people', 0) + i * 130 }); });
    var d = k.d3({ id: 'k13', P: { x: X + 306, y: y + 158, rx: -9, ry: -16 }, W: 150, H: 196, g: { d: 56, r: 18, e: 6 }, o: { on: 6, wait: 0 }, cam: [2200, '36% 60%'], items: [0, 1, 2, 3].map(function (i) { return { k: 'q' + i, t: '', w: 112, h: 34, c: i ? 'violet' : 'blue', f: { d: 36, r: 10 }, x: 0, y: -66 + i * 44, z: -12, dx: -190, path: [[6, 'slide', L(6, '@questions', 200) + i * 170, 720]] }; }), more: { 6: function (mv) { if (mv) k.studio.glow('k13Gr', true, L(6, '@group', 0), 1700); } } });
    s += d.s + t.ar('M' + (X + 384) + ',' + (y + 156) + ' H' + (X + 432), [X + 444, y + 156], { on: 6, wait: '@group' }) + k.llm(X + 500, y + 156, .7, 'm12', { on: 5, now: [] }, 0) + part(text(X + 500, y + 222, 'Model', { a: 'middle', c: 'k' }), KP({ on: 5, now: [] })) + part(text(X + 570, y + 134, 'One group', B) + text(X + 570, y + 168, '= a batch', {}), KP({ on: 6, now: ['6@size'], wait: '@size' }));
    s += t.duo(820, y, 364, '1,000 runs at zero', 'One question, one model', { on: 7, now: ['7@thousand'], wait: '@ran' }, NAVY) + t.ar('M1002,' + (y + 104) + ' V' + (y + 134), [1002, y + 146], { on: 7, wait: '@got' }, NAVY, { a: 90 }) + t.duo(820, y + 152, 364, '80 different answers', 'Test of a team, 2025', { on: 7, now: ['7@eighty'], wait: '@eighty' }, RED);
    s += t.note(1184, 632, 'Thinking Machines: Qwen3-235B', { on: 7, wait: '@team' }, 'end') + t.note(X, 632, 'Python and the laptop: real runs', { on: 1, wait: '@python' });
    return { s: s, go: d.go };
  };

  // step 22: the new test
  S[22] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 180 + i * 38; }, bx = X + 190, i, R = [['Old test', 460, 'xxxxxxxxxxxxxxxxxxxx', '@none'], ['New test', 516, 'vvvvvvvvvvvvvvvvvxvv', '@nineteen']];
    s += t.ide(X, 104, W, 254, 'test_menu.py', { on: 0, now: ['1@test'] });
    [['    line = menu_line(' + C.s('"tomato soup"') + ')', 0, 0, undefined, []], ['    ' + C.k('assert') + ' line == SAVED', 0, 0, 'del', ['2@compare']], ['    ' + C.k('assert') + ' ' + C.s('"tomato soup"') + ' ' + C.k('in') + ' line.lower()', 3, '@tomato', 'add', ['3@tomato']], ['    ' + C.k('assert') + ' ' + C.s('"\\n"') + ' ' + C.k('not in') + ' line', 3, '@one', 'add', ['3@one']], ['    ' + C.k('assert') + ' len(line.split()) &lt;= ' + C.n('20'), 3, '@twenty', 'add', ['3@twenty']]].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 4, l[0], { on: l[1], now: l[4], wait: l[2] }, l[3]); });
    s += t.paper(X, 374, 700, 236, '20 new lines, two tests', NAVY, { on: 4, now: ['4@lines'], wait: 0 });
    R.forEach(function (r, j) { s += part(text(X + 26, r[1] + 8, r[0], B), KP({ on: 4, now: [j ? '4@new#2' : '4@old'], wait: 200 })); for (i = 0; i < 20; i++) s += part('<g transform="translate(' + (X + 140 + i * 22.5) + ' ' + r[1] + ') scale(.46)">' + t.sq(0, 0, r[2][i]) + '</g>', KP({ on: 4, wait: L(4, r[3], 0) + i * 40 })); s += part(text(X + 676, r[1] + 8, j ? '19' : '0', { a: 'end', s: t.bold }), KP({ on: 4, wait: r[3] })); });
    s += part(text(X + 26, 580, 'The line that fails: <tspan style="font-weight:650;fill:#8E4636">Turkey!</tspan>'), KP({ on: 5, now: ['5@turkey'], wait: '@turkey' }));
    s += t.duo(820, 374, 364, 'The app checks too', 'Fails? Ask again', { on: 6, now: ['6@check'], wait: '@app' }, '#7FA487', 0, { on: 6, wait: '@again' });
    s += k.work.pr(820, 492, 364, 118, 'New test', 88, { on: 7, now: ['7@pull'], wait: '@emma' }) + t.ok(846, 580, { on: 7, wait: '@checks' }) + t.txt(870, 588, 'All checks are green', { on: 7, wait: '@checks' }, B);
    s += t.note(X, 636, 'Real runs of qwen3.5:4b. The pull request is an example', { on: 4, wait: '@twenty' });
    return { s: s, dy: 2 };
  };

  // step 23: which models take a temperature
  S[23] = function () {
    var X = 96, W = 1088, CC = [X + 76, X + 570], q = function (a, b, n, w, w2, ok, ic) { return [function (y) { return part(k.logo(ic, X + 42, y, 34) + text(CC[0], y + 8, a), KP({ on: 0, now: [n + w] })); }, function (y) { return part(text(CC[1], y + 8, b, B) + (ok ? k.tick(X + W - 50, y) : k.xmark(X + W - 50, y)), KP({ on: n, now: [n + w2], wait: w2 })); }]; };
    var s = t.ide(X, 104, 620, 146, 'Settings of the app', { on: 0, now: ['1@model'] }) + t.src(X + 12, 178, 596, 1, 'model: ' + C.s('the new model'), { on: 1, wait: '@larger' }, 'add') + t.src(X + 12, 218, 596, 2, 'temperature: ' + C.n('1'), { on: 0, now: ['2@temperature'] });
    s += t.term(740, 104, 444, 146, 'Terminal: log of the app', { on: 0, now: [] }) + t.cmd(752, 184, 420, 'POST /messages', { on: 2, wait: '@request' }) + t.cmd(752, 222, 420, 'Error 400: bad request', { on: 2, now: ['2@error'], wait: '@error' }, 1);
    s += t.grid(X, 276, W, 54, 60, CC, [['Model', { on: 0 }], ['What it does with a temperature', { on: 0 }]], [q('A model on your own computer', 'Takes it', 3, '@model', '@takes', 1, 'ollama'), q('The newest Claude models', 'Refuse it: error 400', 4, '@claude', '@refuse', 0, 'claude'), q('The newest Gemini models', 'Ignore it', 4, '@gemini', '@ignore', 0, 'gemini')]);
    s += t.duo(X, 536, 430, 'Send it only where it works', 'Look at the page of your model', { on: 5, now: ['5@only'], wait: '@only' }, '#8DA3C4') + msg(560, 540, ['Write one line for my menu board.', 'Warm tone, eight words at most.'], { on: 6, now: ['6@tone'], wait: '@write' }, { fill: '#DCE5F4' });
    s += t.note(1184, 640, 'As of December 2026', { on: 4, wait: '@claude' }, 'end');
    return { s: s };
  };

  S[24] = function () {
    var A = [['Same answer next time?', 'Such as: the line that the owner likes', 'Yes', 'Save it', 'Then read the saved answer', 3, 3, '@same', '@save', '@read'], ['One word from a short list?', 'Such as: a label for a ticket', 'Yes', 'Zero, or near it', 'The best token wins', 4, 4, '@label', '@zero', '@near'], ['Many different ideas?', 'Such as: ten lines for the board', 'Yes', 'One', 'Ask ten times, then choose', 5, 5, '@different', '@one', '@ask']]; A.n0 = 2;
    var s = '';
    [['A red test', 'Same code, different answer', '@test'], ['The request', 'The line with the temperature', '@request'], ['The settings', 'One number for each model', '@settings']].forEach(function (q, i) { s += t.duo(420, 130 + i * 150, 440, q[0], q[1], { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }, '#8DA3C4'); });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Your model takes no temperature?', 'Write the tone, the length and the number of ideas into the question', { on: 6, now: ['6@model'], wait: '@model' }, RED, 0, { on: 6, wait: '@write' });
    return { s: s, dy: 6 };
  };

  S[25] = function () {
    return { s: t.dos([
      ['Test what the answer must have', 'The exact words can change', 1, '@test', '@words'],
      ['Ask many times in a test', 'One answer shows one pick', 2, '@ask', '@pick'],
      ['Save the line that you like', 'The next one can be different', 3, '@save', '@next'],
      ['Set the temperature for each model', 'Not each model takes it', 4, '@keep', '@because']], [
      ['Trust zero to repeat an answer', 'Two tokens can be nearly equal', 5, '@trust', '@two'],
      ['Compare long texts word by word', 'One other token changes the rest', 6, '@compare', '@one'],
      ['Use a high value for facts', 'An unlikely token can win', 7, '@high', '@unlikely']]), dy: 6 };
  };

  S[26] = function () {
    k.dir = 'my-app';
    var s = '', Y = 116, H = 94, W = [225, 270, 225, 224], X = [96, 369, 687, 960], q = [['The text', 'All tokens so far', 0, ['2@text', '4@text'], 0], ['The model', 'Gives chances', 2, ['2@model'], '@model'], ['Temperature', 'Changes them', 3, ['3@temperature'], '@temperature'], ['The pick', 'One token wins', 3, ['3@token'], '@token']];
    q.forEach(function (r, i) { var o = { on: r[2], now: r[3], wait: r[4] }; s += i === 1 ? k.duoI('llm', X[i], Y, W[i], r[0], r[1], o) : t.duo(X[i], Y, W[i], r[0], r[1], o, i === 2 ? '#84749B' : NAVY); if (i) s += t.ar('M' + (X[i] - 44) + ',' + (Y + 47) + ' H' + (X[i] - 22), [X[i] - 10, Y + 47], { on: r[2], wait: r[4] }); });
    s += t.ar('M1066,222 C1066,288 1010,288 940,288 H340 C260,288 214,288 214,238', [214, 224], { on: 4, now: ['4@goes'], wait: '@goes' }, NAVY, { a: -90 }) + part(label(640, 288, 'The token goes to the end of the text'), { on: 4, now: ['4@token'], wait: '@end' });
    s += t.who('Emma', 176, 566, 1.4, { on: 0, now: [] });
    s += t.term(330, 338, 420, 250, 'Terminal: your own test', { on: 5, now: ['5@test'], wait: 0 }) + t.typ('ty26', 342, 414, 396, '$ pytest', { on: 5, wait: 0 }, L(5, '@run', 0) - 200, 48);
    'vvxvvxvvvx'.split('').forEach(function (z, i) { s += part((z === 'v' ? k.tick : k.xmark)(368 + (i % 5) * 72, 470 + Math.floor(i / 5) * 56), KP({ on: 5, wait: L(5, '@ten', 0) + i * 110 })); });
    s += t.paper(774, 338, 410, 250, 'A good answer must have', '#7FA487', { on: 6, now: ['6@facts'], wait: 0 });
    ['The right facts', 'The right length', 'The right form'].forEach(function (z, i) { s += t.ok(806, 440 + i * 50, { on: 6, wait: L(6, '@write', 0) + i * 350 }) + t.txt(832, 448 + i * 50, z, { on: 6, wait: L(6, '@write', 0) + i * 350 }); });
    s += t.note(1184, 624, 'The marks are an example', { on: 5, wait: '@ten' }, 'end');
    return k.typed({ s: s, dy: 4 }, 6);
  };
})();
