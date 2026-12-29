/* Steps 2 to 8: the two calls, the hair salon (one time), the parts, the rules file, the prompt, the summary.
   The answers and counts are real runs of qwen3.5:4b with labs/w08/memory.py. */
(function () {
  var k = KIT, S = k.S, t = k.sl, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, G = t.BIG, at = t.at, KP = t.KP, AL = k.CAST.Alice, p = t.P, SC = t.SC, ORG = { top: '#8A8F6A', topD: '#72774F', hair: '#4F3A2C', pants: '#5B5148', pantsD: '#4A413A' };

  // step 3: another stylist at each visit
  S[3] = function () {
    var s = '', X = 800, a = at(G, p.s1[0], p.s1[1]), b = at(G, p.s2[0], p.s2[1]);
    s += t.room({ on: 1, wait: 0 }, G) + t.desk({ on: 1, wait: 0 }, G) + t.seat(p.c2, null, { on: 1, off: '1@next', wait: 0 }, G) + t.seat(p.c1, AL, { on: 2, off: '2@today', now: ['2@hair'], wait: '@may' }, G, { mid: 1 }) + t.seat(p.c1, AL, { on: 2, now: ['3@alice'], wait: '@today' }, G, { long: 1 });
    s += t.seat(p.c2, ORG, { on: 1, now: ['1@client'], wait: '@next' }, G, { cape: '#E4E8DC' });
    s += t.sty(0, t.ONE, { on: 1, now: ['1@stylist', '2@this'], wait: '@stylist' }, G, {}, 'st3') + t.sty(p.s1, t.TWO, { on: 2, now: ['2@another', '4@stylist'], wait: L(2, '@today', 0) + 500 }, G);
    s += part(k.ink.portrait(X + 38, 242, 1, 'Mia', 1, {}) + text(X + 96, 190, 'In May', B) + text(X + 96, 226, 'this stylist'), KP({ on: 2, wait: '@may' })) + part(k.ink.portrait(X + 38, 390, 1, 'Victor', 1, {}) + text(X + 96, 338, 'Today', B) + text(X + 96, 374, 'another stylist'), KP({ on: 2, wait: '@today' })) ;
    s += t.card(X, 440, 384, ['Alice', 'Allergy to ammonia'], { on: 3, now: ['3@allergy'], wait: '@allergy' }, t.RED) + part(label(0, 590, 'Who tells the stylist?', null, { left: X }), { on: 4, now: ['4@who'], wait: '@who' });
    var still = function (q) { return function () { k.fly('st3', false, [[0, q, 1]]); }; };
    return { s: s, go: { 0: still(a), 1: still(a), 2: function (mv) { var w = L(2, '@today', 0); k.fly('st3', mv, [[0, a, 1], [w, a, 1, 'ease-in-out'], [w + 900, b, 1]]); }, 3: still(b), 4: still(b) } };
  };

  // step 4: the card goes from the box to the stylist
  S[4] = function () {
    var s = '', X = 800, box = at(G, p.desk[0] - 14, p.desk[1] + 1, 62), rec = at(G, p.me[0] - 10, p.me[1] - 4, 52), h = at(G, p.s1[0], p.s1[1]), hand = [h[0] + 20 * G.f, h[1] - 50 * G.f];
    s += t.room({ on: 0 }, G) + t.seat(p.c2, ORG, { on: 0 }, G, { cape: '#E4E8DC' }) + t.sty(p.s2, t.ONE, { on: 0 }, G) + t.seat(p.c1, null, { on: 0, off: '3@stylist' }, G) + t.seat(p.c1, AL, { on: 3, now: ['5@alice'], wait: '@stylist' }, G, { long: 1 }) + t.sty(p.s1, t.TWO, { on: 0, now: ['2@stylist', '3@stylist'] }, G, { pose: 'carry' });
    s += t.desk({ on: 0, now: ['1@box', '2@receptionist'] }, G) + t.man(p.al, AL, { on: 2, off: '3@stylist', now: ['2@alice'], wait: '@alice' }, G, {}, 1);
    s += part(t.chip('ch4', 1.15), KP({ on: 2, wait: '@card' }));
    s += part(label(0, 150, 'One card for each client', null, { left: X }), { on: 1, now: ['1@card'], wait: '@card' });
    s += t.base(X, 196, 384, 300, { on: 2, wait: '@card' }) + t.sec(X, 352, 384, 56, 1, '', ['One line: ten old visits'], { on: 4, now: ['4@old'], wait: '@line' }) + t.sec(X, 420, 384, 56, 2, '', ['Full notes: last visits'], { on: 4, now: ['4@notes'], wait: '@last' }) + t.sec(X, 252, 384, 88, 0, 'Facts', ['No ammonia: allergy'], { on: 3, now: ['3@allergy'], wait: '@sees' });
    s += part(label(0, 548, 'Alice explains it one time', null, { left: X }), { on: 5, now: ['5@explains'], wait: '@explains' });
    var still = function () { k.fly('ch4', false, [[0, hand, 1]]); };
    return { s: s, go: { 2: function (mv) { var w = L(2, '@finds', 0), h2 = L(2, '@hands', 0); k.fly('ch4', mv, [[0, box, 1], [w + 100, box, 1, 'ease-in-out'], [w + 900, rec, 1], [Math.max(h2, w + 1000), rec, 1, 'ease-in-out'], [Math.max(h2, w + 1000) + 1100, hand, 1]]); }, 3: still, 4: still, 5: still } };
  };
})();
(function () {
  var k = KIT, S = k.S, t = k.m8, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };

  // step 2: the question alone, then with the sentence
  S[2] = function () {
    var s = '', X = 96, W = 700;
    s += w.issue(X, 106, W, 142, 'The assistant forgot the salary day', 71, { on: 2, now: ['2@issue'], wait: '@support' }, { repo: 'bill-app / assistant', by: 'support' }) + w.who('Kate', 1010, 300, 2.2, { on: 0, now: [1, '3@kate', '5@she'] });
    [['Call 1: without the old chat', 'On which day does my salary come?', 0, 3, '@asks', '@seven', 270], ['Call 2: one more line', 'Note: the salary comes on the 1st', 1, 5, '@adds', '@now', 440]].forEach(function (q, i) { var y = q[6], n = i ? 6 : 4;
      s += w.win(X, y, W, 152, q[0], 'request', { on: q[3], now: [q[3] + q[4]], wait: i ? '@adds' : '@asks' }) + w.txt(X + 26, y + 84, q[1], { on: q[3], wait: i ? '@salary' : '@day' }, i ? B : {}) + t.grid(X + 26, y + 100, 10, function () { return !i; }, { on: n }, L(n, i ? '@ten' : '@seven', 0)) + w.txt(X + 460, y + 125, i ? '10 times: the 1st' : '0 of 10 know it', { on: n, wait: L(n, i ? '@ten' : '@seven', 0) + 500 }, i ? GD : BD); });
    s += w.note(X, 628, 'Both calls also have the short rules of the app.', { on: 3, wait: '@day' });
    s += w.txt(X + 460, 354, '7 guess, 3 unsure', { on: 4, now: [], wait: '@seven' });
    s += w.card(830, 440, 354, ['No text in the call,', 'no memory'], { on: 7, now: ['7@call'], wait: '@call' }) + tag(1007, 566, 'Your code brings it back', { on: 8, now: ['8@code'], wait: '@code' });
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The stylist', 'The model', 'one visit is one call', 1, '@stylist', '@model', '#D8E3F5'], ['The receptionist', 'Your code', 'finds the notes, hands them over', 2, '@receptionist', '@code', '#E7E0F1'], ['The box of cards', 'Database', 'all notes of all customers', 3, '@box', '@database', '#E3E9F3'], ['The allergy at the top', 'Saved fact', 'it stays true', 4, '@allergy', '@saved', '#DDEBDD'], ['One line, full notes', 'This chat', 'a summary, and the last messages', 5, '@line', '@summary', '#F0E6D6']], 'The salon', 'Your app') }; };

  // step 6: the rules file of a code assistant
  S[6] = function () {
    var s = '', X = 96, W = 520, X2 = 664, y = function (i) { return 238 + i * 37; };
    // the coding assistant is Claude Code in its dark terminal: one line for each new chat
    s += w.claude(X, 108, W, 226, { on: 1, now: ['1@memory', '4@assistant'], wait: '@coding' }, { cwd: '~/bill-app' });
    s += [0, 1, 2].map(function (i) { var o = { on: 2, off: '4@file', now: [], wait: L(2, '@each', 0) + i * 300 }; return w.did(X + 12, y(i), 124, 'Chat ' + (i + 1), '', o) + w.you(X + 144, y(i), W - 156, 'We use pnpm, not npm.', o); }).join('');
    s += [0, 1, 2].map(function (i) { var o = { on: 4, now: [], wait: L(4, '@each', 0) + i * 260 }; return w.did(X + 12, y(i), 124, 'Chat ' + (i + 4), '', o) + w.out(X + 144, y(i), W - 156, 'reads CLAUDE.md', o) + w.ok(X + W - 32, y(i), { on: 4, wait: L(4, '@each', 0) + 300 + i * 260 }); }).join('');
    s += w.who('Kate', 924, 300, 2.1, { on: 0, off: '3@wrote', now: [1, '2@kate'] });
    s += w.ide(X2, 108, W, 226, 'CLAUDE.md', { on: 3, now: ['3@file', '4@file'], wait: '@wrote' }, 'or AGENTS.md') + [['# Rules of this repo', '@file', []], ['- We use pnpm, not npm.', '@one', ['3@one']], ['- Run the tests before a commit.', '@rules', []]].map(function (q, i) { return w.src(X2 + 12, 200 + i * 46, W - 24, i + 1, i ? q[0] : C.c(q[0]), { on: 3, now: q[2], wait: q[1] }); }).join('');
    s += w.paper(X, 350, 1088, 158, 'Our test: “Add the package zod. Which command?”', NAVY, { on: 5, now: ['5@test'], wait: 0 }) + w.txt(X + 32, 440, 'No file: npm install zod, 10 of 10 times', { on: 5, now: ['5@npm'], wait: '@npm' }) + w.txt(X + 32, 488, 'With the file: pnpm add zod, 10 of 10 times', { on: 5, now: ['5@pnpm'], wait: '@pnpm' });
    s += w.card(X, 528, 520, ['One team: a file', 'A person writes it'], { on: 6, now: ['6@people'], wait: '@people' }) + w.card(X2, 528, 520, ['1,000 customers: a database', 'Your code writes the notes'], { on: 6, now: ['6@thousands', '6@code'], wait: '@thousands' }, GREEN);
    return { s: s };
  };

  // step 7: the prompt is a tray of glass; three kinds of notes drop into it
  S[7] = function () {
    var s = '', tr = {}, G = { x: 372, y: 362, z: 0, rx: -10, ry: -10 }, IN = function (y) { return v.on(G, { x: 0, y: y, z: -12 }); }, R = [['Rules of the app', 'slate', 2, '@rules', -152], ['The salary comes on the 1st', 'mint', 3, '@saved', -76], ['Summary: AutoPay, weekends', 'sand', 4, '@summary', 0], ['The last 6 messages', 'blue', 5, '@messages', 76], ['Please pay my electric bill', 'violet', 5, '@question', 152]];
    s += v.scene(v.shade('h7s', 560, 46, .15) + R.map(function (q, i) { return v.solid('h7b' + i, q[0], 430, 58, q[1], { d: 46, fs: 25, r: 14 }); }).join('') + v.glass('h7g', 506, 456, '', { d: 84, r: 30, e: 8 }), { on: 0 }, 'h7', [2600, '34% 40%']);
    s += [['Saved facts', 'True in each chat', 3, '@facts', 142, GREEN], ['Summary', 'The older messages, in short', 4, '@short', 262], ['Last messages', 'Word for word', 5, '@word', 382]].map(function (q, i) { return w.card(724, q[4], 460, [q[0], q[1]], { on: q[2], now: [q[2] + q[3], '6@' + ['facts', 'summary', 'last'][i]], wait: q[3] }, q[5]); }).join('');
    s += part(label(372, 626, 'Prompt'), { on: 1, now: ['1@prompt'], wait: '@prompt' }) + tagL(724, 536, 'Built again for each call', { on: 2, now: ['2@again'], wait: '@again' }) + w.note(724, 600, 'Summary of a real test chat, shortened', { on: 4, wait: '@summary' });
    tr.h7g = { 0: AT(G) }; tr.h7s = { 0: AT({ x: 384, y: 604, z: -90 }) };
    R.forEach(function (q, i) { tr['h7b' + i] = { 0: H0 }; tr['h7b' + i][q[2]] = function () { return v.slide(IN(q[4]), L(q[2], q[3], 0), 680, -260); }; if (i > 0 && i < 4) tr['h7b' + i][6] = function () { return HOP(IN(q[4]), L(6, ['@facts', '@summary', '@last'][i - 1], 0)); }; });
    return { s: s, go: D.play(tr, 6) };
  };

  // step 8: twelve messages, the oldest six become one block
  S[8] = function () {
    var s = '', tr = {}, T = { rx: -14, ry: -8 }, at = function (i) { return A({ x: 176 + i % 6 * 122, y: 190 + Math.floor(i / 6) * 118, z: 0 }, T); }, SM = A({ x: 481, y: 190, z: 0 }, T), i;
    s += v.scene(v.shade('u8s', 760, 46, .13) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (j) { return v.solid('u8m' + j, j % 2 ? 'Bot' : 'Alice', 104, 76, j % 2 ? 'white' : 'sky', { d: 46, fs: 23, r: 15 }); }).join('') + v.solid('u8x', 'Summary of 6 messages', 640, 76, 'sand', { d: 46, fs: 28, r: 16 }), { on: 0 }, 'u8', [2600, '40% 32%']);
    s += w.txt(900, 146, 'Messages in each call', { on: 2, wait: '@again' }, { c: 'k' }) + part([1, 3, 5, 7, 9, 11].map(function (n, j) { var H = n * 13; return '<rect x="' + (900 + j * 46) + '" y="' + (330 - H) + '" width="34" height="' + H + '" rx="7" fill="' + (j > 4 ? '#E3A592' : '#A9C1EA') + '"/>'; }).join('') + '<path d="M892,331 H1180" stroke="#B9C6DB" stroke-width="2"/>' + text(900, 362, '1', { c: 'k' }) + text(1130, 362, '11', { c: 'k' }), KP({ on: 2, wait: '@costs' }));
    s += w.card(96, 404, 344, ['Each call sends all again', 'Cost and time go up'], { on: 2, now: ['2@costs'], wait: '@costs' }, RED) + w.card(468, 404, 344, ['One call has a limit', 'Past it, text gets cut off'], { on: 3, now: ['3@fit'], wait: '@fit' }, RED) + w.card(840, 404, 344, ['More than 10 messages?', 'Make room'], { on: 4, now: ['4@ten', '4@room'], wait: '@more' });
    s += w.card(96, 526, 520, ['The newest 6 stay', 'Word for word'], { on: 6, now: ['6@newest'], wait: '@newest' }, GREEN) + w.card(664, 526, 520, ['A summary can lose a detail', 'Save an important fact apart'], { on: 7, now: ['7@detail', '7@fact'], wait: '@detail' }, RED);
    tr.u8s = { 0: AT({ x: 484, y: 368, z: -90 }) }; tr.u8x = { 0: H0, 5: function () { var a = L(5, '@summary', 0) + 700, z = A(SM, { s: .7 }); return [[0, A(z, { o: 0 })], [a, A(z, { o: 0 }), v.OUT], [a + 520, SM]]; } };
    for (i = 0; i < 12; i++) (function (j) { tr['u8m' + j] = { 0: H0, 1: function () { return v.drop(at(j), 200 + j * 130, 520, 170); } }; if (j < 6) tr['u8m' + j][5] = function () { var a = L(5, '@summary', 0), e = A(SM, { x: 481 + (j - 2.5) * 34, z: -20 }); return [[0, at(j)], [a, at(j), v.IN], [a + 640, e], [a + 820, e], [a + 821, A(e, { s: .001 })], [a + 840, { o: 0 }]]; }; else tr['u8m' + j][6] = function () { return HOP(at(j), L(6, '@newest', 0) + (j - 6) * 80); }; })(i);
    return { s: s, go: D.play(tr, 7) };
  };
})();
