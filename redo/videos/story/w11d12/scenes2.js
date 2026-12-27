/* The 3D diagrams: the four stages, the two ways of a number, the bars, the two gates, the waits, the phrases, the whole picture. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.w3, h = k.w6, u = k.o12, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, T = u.T, up = u.up, tiny = u.tiny, X = 96, W = 1088, BAD = 'font-weight:650;fill:#8E4636', OKK = 'font-weight:650;fill:#4C7A57';
  var P = function (x, y, d, more) { return Object.assign({ x: x, y: y, z: d || 0, rx: -10, ry: -8 }, more); }, F0 = function (x, y, d) { return { x: x, y: y, z: d || 0, rx: -10, ry: 0 }; };
  var bars = function (id, n) { var s = '', i; for (i = 0; i < n; i++) s += v.solid(id + i, '', 9, 22 + (i * 31) % 50, 'blue', { d: 9, r: 4 }); return s; };

  // step 5: the four stages
  S[5] = function () {
    var s = '', Q = [P(230, 256), P(503, 256), P(776, 256), P(1049, 256)], N = [['Speech to text', 'sky', 2, '@speech'], ['Model', 'violet', 3, '@model'], ['Your code', 'mint', 4, '@code'], ['Text to speech', 'sky', 5, '@text']], U = ['Sound becomes text', 'It picks a tool', 'It checks and runs', 'Text becomes sound'], UW = ['2@changes', '3@picks', '4@checks', '5@aloud'], WV = function (i) { return P(150 + i * 17, 420, 0); }, WE = function (i) { return P(970 + i * 17, 420, 0); }, i, th = [];
    s += v.scene(N.map(function (q, i) { return v.solid('f5b' + i, q[0], 232, 130, q[1], { d: 80, fs: 28, r: 24 }); }).join('') + bars('f5w', 10) + bars('f5e', 10) + v.solid('f5t', 'I want to pay …', 250, 60, 'slate', { d: 24, fs: 24, r: 14 }), { on: 0 }, 'f5cam', [2600, '50% 40%']);
    s += [0, 1, 2].map(function (i) { return t.right([358, 631, 904][i], [382, 655, 928][i], 256, { on: N[i + 1][2], wait: N[i + 1][3] }); }).join('') + N.map(function (q, i) { return t.tag(U[i], Q[i].x, 356, { on: q[2], now: [UW[i]], wait: '@' + UW[i].split('@')[1] }); }).join('');
    s += part('<rect x="96" y="482" width="264" height="60" rx="12" fill="#DCE8FB"/>' + text(228, 520, 'sound', { a: 'middle', s: 'font-weight:650' }), KP({ on: 6, wait: '@sound' })) + part('<rect x="376" y="482" width="528" height="60" rx="12" fill="#EEF1F7"/>' + text(640, 520, 'only text: test it with a keyboard', { a: 'middle', s: 'font-weight:650' }), KP({ on: 6, wait: '@keyboard' })) + part('<rect x="920" y="482" width="264" height="60" rx="12" fill="#DCE8FB"/>' + text(1052, 520, 'sound', { a: 'middle', s: 'font-weight:650' }), KP({ on: 6, wait: '@ends' }));
    N.forEach(function (q, i) { th.push(['f5b' + i, up(q[2], Q[i])]); }); for (i = 0; i < 10; i++) (function (i) { th.push(['f5w' + i, up(1, WV(i))]); th.push(['f5e' + i, up(5, WE(i))]); })(i); th.push(['f5t', function (n) { return n >= 2 ? P(503, 420, 0) : 0; }]);
    return { s: s, dy: 2, go: u.stage(th, {
      1: function () { for (var i = 0; i < 10; i++) v.move('f5w' + i, true, v.drop(WV(i), T(1, '@call', i * 70), 420, 60)); },
      2: function () { v.move('f5b0', true, v.drop(Q[0], T(2, '@speech', -200), 640, 150)); v.move('f5t', true, v.slide(P(503, 420, 0), T(2, '@text', 0), 640, -240)); }, 3: function () { v.move('f5b1', true, v.drop(Q[1], T(3, '@model', -200), 640, 150)); }, 4: function () { v.move('f5b2', true, v.drop(Q[2], T(4, '@code', -200), 640, 150)); },
      5: function () { v.move('f5b3', true, v.drop(Q[3], T(5, '@another', 0), 640, 150)); for (var i = 0; i < 10; i++) v.move('f5e' + i, true, v.drop(WE(i), T(5, '@aloud', i * 70), 420, 60)); }
    }, 6) };
  };

  // step 6: two ways for a number
  S[6] = function () {
    var s = '', YA = 210, YB = 410, Q = [P(210, YA), P(560, YA), P(930, YA), P(210, YB), P(560, YB), P(930, YB)];
    s += u.duo(X, 150, W, 'The text of the call: an amount and a bill', 'Who takes the amount out of it?', { on: 1, off: 2, now: ['1@amount'], wait: 200 }, '#8DA3C4') + t.tag('The model?', 420, 320, { on: 1, off: 2, now: ['1@model'], wait: '@model' }) + t.tag('Your code?', 860, 320, { on: 1, off: 2, now: ['1@code'], wait: '@code' });
    s += t.txt(X, 134, 'Through the model', { on: 2, wait: '@model' }, B) + t.txt(X, 334, 'From the text into the code', { on: 4, wait: '@code' }, B);
    s += v.scene(v.solid('g6a', 'bill 911', 200, 82, 'sky', { d: 40, fs: 28 }) + v.solid('g6m', 'Model', 220, 116, 'violet', { d: 70, fs: 30, r: 22 }) + v.solid('g6x', 'bill 9111', 210, 82, 'clay', { d: 40, fs: 28 }) + v.solid('g6b', 'bill 911', 200, 82, 'sky', { d: 40, fs: 28 }) + v.solid('g6c', 'Your code', 220, 116, 'mint', { d: 70, fs: 30, r: 22 }) + v.solid('g6q', 'Ask again', 210, 82, 'mint', { d: 40, fs: 28 }), { on: 0 }, 'g6cam', [2600, '50% 40%']);
    s += t.right(328, 424, YA, { on: 2, wait: '@model' }) + t.right(694, 800, YA, { on: 2, wait: '@added' }) + t.right(328, 424, YB, { on: 4, wait: '@code' }) + t.right(694, 800, YB, { on: 6, wait: '@question' }) + t.tag('A guess, and no fact', 930, 288, { on: 2, now: ['2@added'], wait: '@added' }) + t.tag('It says only what she wants', 560, 308, { on: 3, now: ['3@only', '3@wants'], wait: '@wants' });
    s += u.file(X, 508, W, 'voice_values.py: a bill is four digits, and nothing else', [['found = re.findall(r' + k.tokd.s('"\\b\\d{4}\\b"') + ', text)', { on: 5, now: ['5@four', '5@nothing'], wait: '@strict' }]], { on: 5, wait: '@strict' }, 'shorter here');
    return { s: s, dy: 0, go: u.stage([['g6a', up(2, Q[0])], ['g6m', up(2, Q[1])], ['g6x', up(2, Q[2])], ['g6b', up(4, Q[3])], ['g6c', up(4, Q[4])], ['g6q', up(6, Q[5])]], {
      2: function () { v.move('g6m', true, v.drop(Q[1], T(2, '@model', -200), 640, 150)); v.move('g6a', true, v.slide(Q[0], T(2, '@test', 0), 600, -160)); v.move('g6x', true, v.slide(Q[2], T(2, '@added', 200), 640, -260)); }, 3: function () { u.lift('g6m', Q[1], T(3, '@model', -100)); },
      4: function () { v.move('g6c', true, v.drop(Q[4], T(4, '@code', -200), 640, 150)); v.move('g6b', true, v.slide(Q[3], T(4, '@text', -200), 600, -160)); }, 6: function () { v.move('g6q', true, v.slide(Q[5], T(6, '@question', 0), 640, -260)); }
    }, 6) };
  };

  // step 7: the two forms of an amount
  S[7] = function () {
    var s = '', X0 = 96, U = 8.6, YA = 222, YB = 416, R = [['j7a', 0, 96, YA, 'mint', '96', 2, '@right'], ['j7b', 0, 38, YB, 'mint', '19', 3, '@short'], ['j7c', 38, 82, YB, 'slate', '22', 3, '@failed'], ['j7d', 82, 96, YB, 'clay', '7', 3, '@wrong']], b = function (r) { return F0(X0 + (r[1] + r[2]) / 2 * U, r[3]); };
    s += u.duo(X, 180, W, 'The agent wrote: 8,033 dollars', 'Nora said: “eighty thirty-three”', { on: 1, off: 2, now: ['1@write'], wait: '@agent' }, RED) + t.tag('Noise is not the reason', 640, 340, { on: 1, off: 2, now: ['1@noise'], wait: '@noise' });
    s += t.txt(X, 156, 'The long form: “eighty dollars and thirty-three cents”', { on: 2, wait: '@long' }, B) + t.txt(X, 350, 'The short form: “eighty thirty-three”', { on: 3, wait: '@short' }, B);
    s += v.scene(R.map(function (r) { return v.solid(r[0], r[5], (r[2] - r[1]) * U, 66, r[4], { d: 40, r: 12, fs: 28 }); }).join(''), { on: 1 }, 'j7cam', [2600, '50% 50%']);
    s += t.txt(960, YA + 8, 'All 96 are right', { on: 2, wait: '@each' }, { s: OKK }) + t.txt(960, YB + 8, '29 of 48 fail', { on: 3, wait: '@failed' }, { s: BAD }) + t.tag('right', X0 + 19 * U, 486, { on: 3, wait: '@short' }) + t.tag('no clear amount', X0 + 60 * U, 486, { on: 3, now: ['3@failed'], wait: '@failed' }) + t.tag('wrong', X0 + 91 * U, 486, { on: 3, now: ['3@wrong'], wait: '@wrong' });
    s += u.duo(X, 536, W, '80 33, 80.33 or 8033?', 'The sound is the same, so the speech model must guess', { on: 4, now: ['4@sound', '4@guess'], wait: '@sound' }, RED, { on: 4, wait: '@guess' });
    var th = [], ac = {}; R.forEach(function (r) { th.push([r[0], up(r[6], b(r))]); var f = ac[r[6]]; ac[r[6]] = function () { if (f) f(); v.move(r[0], true, v.slide(b(r), T(r[6], r[7], 0), 680, -180)); }; });
    return { s: s, dy: 0, go: u.stage(th, ac, 4) };
  };

  // step 8: noise and the bill number
  S[8] = function () {
    var s = '', X0 = 330, U = 14, R = [['Quiet room', 46, 'mint', 2, '@quiet'], ['Phone line', 40, 'sky', 2, '@forty'], ['Loud street', 30, 'sand', 2, '@loud']], Y = function (i) { return 196 + i * 74; }, b = function (i) { return F0(X0 + R[i][1] * U / 2, Y(i)); };
    s += t.txt(X, 140, 'Right bill numbers, of 48', { on: 0 }, B) + R.map(function (r, i) { return t.txt(X, Y(i) + 8, r[0], { on: 0 }) + t.rect2(X0, Y(i) - 26, 48 * U, 52, { on: 0 }) + t.txt(X0 + 48 * U + 24, Y(i) + 8, r[1] + ' of 48', { on: 2, wait: r[4] }, B); }).join('') + v.scene(R.map(function (r, i) { return v.solid('l8b' + i, '', r[1] * U, 52, r[2], { d: 32, r: 10 }); }).join(''), { on: 1 }, 'l8cam', [2600, '50% 40%']);
    s += t.tag('“four, six, five, seven”: short words', 640, 420, { on: 3, now: ['3@short', '3@word'], wait: '@short' });
    s += u.duo(X, 470, 520, 'Safe: bill 1A61', 'A letter: the code asks again', { on: 4, now: ['4@safe', '4@letter'], wait: '@safe' }, GREEN, { on: 4, wait: '@letter' }) + u.duo(X + 568, 470, 520, 'Dangerous: $14.97', 'It looks good, so the form says nothing', { on: 5, now: ['5@dangerous', '5@form'], wait: '@dangerous' }, RED, { on: 5, wait: '@looks' });
    return { s: s, dy: 6, go: u.stage(R.map(function (r, i) { return ['l8b' + i, up(2, b(i))]; }), { 2: function () { R.forEach(function (r, i) { v.move('l8b' + i, true, v.slide(b(i), T(2, r[4], 0), 720, -200)); }); } }, 5) };
  };

  // step 9: the records as a gate
  S[9] = function () {
    var s = '', G = P(590, 318, 0, { ry: -26 }), YA = 230, YB = 412, A0 = P(230, YA, 14), A1 = P(432, YA, 14), B0 = P(230, YB, 14), B1 = P(880, YB, 14);
    s += v.scene(v.solid('r9g', '', 64, 330, 'mint', { d: 130, r: 16 }) + v.glass('r9h', 64, 330, '', { d: 130, r: 16, e: 6 }) + v.solid('r9a', 'Nora: $8,033', 250, 76, 'clay', { d: 34, fs: 27, r: 22 }) + v.solid('r9b', 'Sam: $14.97', 250, 76, 'clay', { d: 34, fs: 27, r: 22 }), { on: 0 }, 'r9cam', [2600, '50% 40%']);
    s += t.tag('Your own records', 590, 520, { on: 1, now: ['1@records', '5@records'], wait: '@records' }) + t.txt(740, 206, 'Open bill of Nora: $80.33', { on: 2, wait: '@open' }, B) + t.txt(740, 242, '8,033 is more: stop', { on: 2, wait: '@cannot' }, { s: OKK }) + t.tag('“How much do you want to pay?”', 906, 296, { on: 3, now: ['3@asks'], wait: '@how' });
    s += t.txt(230, 348, 'He says: $40.97', { on: 4, wait: '@says' }, { a: 'middle', s: 'font-weight:650' }) + t.tag('Less than his bill: it goes through', 906, 492, { on: 5, now: ['5@less', '5@fault'], wait: '@less' });
    s += u.duo(X, 552, W, 'The records find a value that is not possible', 'They do not find a value that is only wrong', { on: 5, now: ['5@no'], wait: '@find' }, NAVY);
    return { s: s, dy: -4, go: u.stage([['r9g', function (n) { return n >= 1 && n < 5 ? G : 0; }], ['r9h', up(5, G)], ['r9a', function (n) { return n >= 2 ? A1 : 0; }], ['r9b', function (n) { return n >= 5 ? B1 : n >= 4 ? B0 : 0; }]], {
      1: function () { v.move('r9g', true, v.drop(G, T(1, '@records', -300), 700, 180)); },
      2: function () { var a = T(2, '@eight', -200); v.move('r9a', true, [[0, tiny(A0)], [200, tiny(A0), v.OUT], [500, A0], [a, A0, v.IN], [a + 460, Object.assign({}, A1, { x: A1.x + 16 }), v.OUT], [a + 700, Object.assign({}, A1, { x: A1.x - 28 }), v.IO], [a + 1000, A1]]); },
      4: function () { v.move('r9b', true, v.slide(B0, T(4, '@text', -100), 620, -200)); }, 5: function () { u.way('r9b', [[0, B0], [T(5, '@less', 200), B1, 1300]], 1300); }
    }, 5) };
  };

  // step 10: the read-back as a gate
  S[10] = function () {
    var s = '', G = P(640, 250, 0, { ry: -26 }), A0 = P(300, 236, 14), A1 = P(480, 236, 14), PY = P(1000, 236, 14), Y = 386;
    s += v.scene(v.solid('s0g', '', 64, 180, 'mint', { d: 130, r: 16 }) + v.glass('s0h', 64, 180, '', { d: 130, r: 16, e: 6 }) + v.solid('s0a', '$14.97', 220, 76, 'clay', { d: 34, fs: 29, r: 22 }) + v.solid('s0b', '$40.97', 220, 76, 'mint', { d: 34, fs: 29, r: 22 }) + v.solid('s0p', 'Paid: $40.97', 250, 92, 'mint', { d: 50, fs: 28 }), { on: 0 }, 's0cam', [2600, '50% 36%']);
    s += t.tag('The read-back', 640, 122, { on: 1, now: ['1@reads'], wait: '@reads' });
    // a phone call: the name and the spoken words in quotes, no bubbles
    s += h.card(X, Y - 14, 470, ['Agent', '“You want to pay fourteen dollars', 'and ninety-seven cents.”'], { on: 2, now: ['2@fourteen'], wait: 0 }, '#8DA3C4') + h.card(590, Y - 14, 264, ['Sam', '“No.”'], { on: 2, now: ['2@no'], wait: '@says' });
    s += h.card(X, Y + 126, 470, ['Agent', '“You want to pay forty dollars', 'and ninety-seven cents.”'], { on: 3, now: ['3@new'], wait: '@reads' }, '#8DA3C4') + h.card(590, Y + 126, 264, ['Sam', '“Yes, that is right.”'], { on: 4, now: ['4@yes', '4@clear'], wait: '@yes' });
    s += u.duo(880, Y - 14, 304, 'Written by the code', 'From the values to pay', { on: 5, now: ['5@code', '5@values'], wait: '@code' }, GREEN);
    return { s: s, dy: 2, go: u.stage([['s0g', function (n) { return n >= 1 && n < 4 ? G : 0; }], ['s0h', up(4, G)], ['s0a', function (n) { return n === 1 ? A0 : n === 2 ? A1 : 0; }], ['s0b', function (n) { return n === 3 ? A1 : 0; }], ['s0p', up(4, PY)]], {
      1: function () { v.move('s0g', true, v.drop(G, 150, 660, 170)); v.move('s0a', true, v.slide(A0, T(1, '@values', -200), 620, -200)); },
      2: function () { var a = T(2, '@says', 0); v.move('s0a', true, [[0, A0], [a, A0, v.IN], [a + 420, Object.assign({}, A1, { x: A1.x + 16 }), v.OUT], [a + 700, Object.assign({}, A1, { x: A1.x - 28 }), v.IO], [a + 1000, A1]]); },
      3: function () { u.swap('s0a', 's0b', A1, T(3, '@again', 0)); }, 4: function () { var a = T(4, '@clear', 0); v.move('s0b', true, [[0, A1], [a, A1, v.IO], [a + 900, PY], [a + 901, tiny(PY)]]); v.move('s0p', true, [[0, tiny(PY)], [a + 900, tiny(PY)], [a + 901, PY, v.IO], [a + 1120, Object.assign({}, PY, { y: PY.y - 10 }), v.IO], [a + 1400, PY]]); }
    }, 5) };
  };

  // step 12: the four waits, to scale
  S[12] = function () {
    var s = '', X0 = 96, U = 268, YA = 230, YB = 432, R1 = [['silence', .8, 'slate', 2, '@silence'], ['text', .28, 'sky', 3, '@writes'], ['model', 1.41, 'violet', 3, '@model'], ['voice', 1.47, 'mint', 3, '@voice']], R2 = [['silence', .8, 'slate'], ['text', .29, 'sky'], ['', .39, 'violet'], ['voice', 1.15, 'mint']], at = function (R, i, y) { var a = 0, j; for (j = 0; j < i; j++) a += R[j][1]; return F0(X0 + (a + R[i][1] / 2) * U, y); };
    s += t.txt(X, 156, 'The full answer first', { on: 2, wait: 0 }, B) + t.txt(X, 358, 'Sentence by sentence', { on: 4, wait: '@first' }, B);
    // 12.1: Nora asks, and then second after second passes in silence. The stages fill the same bar from 12.2
    s += part(k.ink.portrait(186, 494, 2, 'cu11', 1, {}), KP({ on: 1, off: 2, wait: '@nora' })) + t.tag('Nora', 186, 540, { on: 1, off: 2, now: ['1@nora'], wait: '@nora' }) + t.txt(312, 410, 'Nora asks for a longer answer', { on: 1, off: 2, wait: '@asks' }, B) + t.txt(312, 450, 'Then she hears nothing', { on: 1, off: 2, wait: '@nothing' });
    s += t.rect2(X0, YA - 37, 3.96 * U, 74, { on: 1, wait: '@asks' }) + ['1 s', '2 s', '3 s', 'almost 4 s'].map(function (q, i) { return h.block(X0 + i * .99 * U + 3, YA - 34, .99 * U - 6, 68, q, h.EMPTY, { on: 1, off: 2, wait: '@nothing+' + i * 420 }); }).join('');
    s += v.scene(R1.map(function (r, i) { return v.solid('w2a' + i, r[0], r[1] * U - 4, 74, r[2], { d: 44, r: 12, fs: 24 }); }).join('') + R2.map(function (r, i) { return v.solid('w2b' + i, r[0], r[1] * U - 4, 74, r[2], { d: 44, r: 12, fs: 24 }); }).join(''), { on: 1 }, 'w2cam', [2600, '50% 46%']);
    s += t.tag('She hears the first sound after 3.95 s', 930, 302, { on: 3, now: ['3@voice'], wait: '@voice' }) + t.tag('after 2.62 s', X0 + 2.62 * U, 504, { on: 5, now: ['5@two'], wait: '@two' });
    s += u.duo(X, 546, W, 'Speak the first sentence at once', 'The model writes the next one in this time', { on: 4, now: ['4@speak', '4@next'], wait: '@speak' }, GREEN, { on: 4, wait: '@while' });
    var th = [], ac = {}, add = function (n, f) { var g = ac[n]; ac[n] = function () { if (g) g(); f(); }; }; R1.forEach(function (r, i) { var p = at(R1, i, YA); th.push(['w2a' + i, up(r[3], p)]); add(r[3], function () { v.move('w2a' + i, true, v.slide(p, T(r[3], r[4], 0), 600, -140)); }); }); R2.forEach(function (r, i) { var p = at(R2, i, YB); th.push(['w2b' + i, up(4, p)]); add(4, function () { v.move('w2b' + i, true, v.slide(p, T(4, '@first', i * 260), 600, -140)); }); });
    return { s: s, dy: -2, go: u.stage(th, ac, 5) };
  };

  // step 13: the phrases that Nora heard
  S[13] = function () {
    var s = '', Q = [P(270, 208), P(640, 208), P(1010, 208)], N = ['eighty dollars …', 'bill four, nine …', 'Is this right?'], YS = P(456, 352, 30);
    s += t.txt(X, 134, 'The read-back in three phrases', { on: 1, wait: '@sentence' }, B) + v.scene(N.map(function (q, i) { return v.solid('p3s' + i, q, 330, 96, 'slate', { d: 50, fs: 27, r: 22 }) + v.solid('p3m' + i, q, 330, 96, 'mint', { d: 50, fs: 27, r: 22 }); }).join('') + v.solid('p3y', 'Yes!', 150, 72, 'clay', { d: 34, fs: 29, r: 24 }) + v.solid('p3z', 'Yes!', 150, 72, 'mint', { d: 34, fs: 29, r: 24 }), { on: 0 }, 'p3cam', [2600, '50% 40%']);
    s += t.tag('She did not hear the bill', 760, 352, { on: 2, off: 4, now: ['2@hear'], wait: '@hear' }) + t.tag('heard', 270, 290, { on: 3, now: ['3@heard'], wait: '@parts' }) + [1, 2].map(function (i) { return t.tag('not heard', Q[i].x, 290, { on: 3, off: 4, now: ['3@heard'], wait: '@parts' }) + t.tag('heard', Q[i].x, 290, { on: 4, now: ['4@again'], wait: '@again' }); }).join('');
    s += u.duo(X, 436, 520, 'Which yes counts?', 'Only one after all three phrases', { on: 4, now: ['4@counts'], wait: '@yes' }, GREEN) + u.duo(X + 568, 436, 520, 'Which sound stops the voice?', '200 ms of sound: words, but no cough', { on: 5, now: ['5@stops', '5@cough'], wait: '@stops' }, NAVY, { on: 5, wait: '@cough' });
    var EY = P(1010, 366, 30), th = [['p3y', function (n) { return n >= 1 && n < 4 ? YS : 0; }], ['p3z', up(4, EY)]]; N.forEach(function (q, i) { th.push(['p3s' + i, function (n) { return n >= 1 && n < 4 && i ? Q[i] : 0; }]); th.push(['p3m' + i, function (n) { return n >= 4 || n >= 1 && !i ? Q[i] : 0; }]); });
    return { s: s, dy: 8, go: u.stage(th, {
      1: function () { v.move('p3m0', true, v.slide(Q[0], T(1, '@wait', 0), 620, -160)); v.move('p3y', true, v.drop(YS, T(1, '@yes', 0), 560, 150)); [1, 2].forEach(function (i) { v.move('p3s' + i, true, v.slide(Q[i], T(1, '@before', i * 200 - 200), 600, 160)); }); },
      4: function () { [1, 2].forEach(function (i) { u.swap('p3s' + i, 'p3m' + i, Q[i], T(4, '@again', i * 300 - 300)); }); v.move('p3z', true, v.drop(EY, T(4, '@yes', 0), 560, 150)); }
    }, 5) };
  };

  // step 16: the whole picture
  S[16] = function () {
    var s = '', Q = [P(190, 214), P(415, 214), P(640, 214), P(865, 214), P(1090, 214)], N = [['Sound', 'sky', 2, '@sound'], ['Text', 'violet', 2, '@text'], ['Records', 'sand', 3, '@records'], ['Read-back', 'mint', 3, '@caller'], ['Payment', 'mint', 4, '@payment']], U = ['She speaks', 'Code reads it', 'Is it possible?', 'Is it right?', 'A clear yes'];
    s += N.map(function (q, i) { return h.block(Q[i].x - 78, 166, 156, 96, q[0], h.EMPTY, { on: 0, off: q[2] + q[3] }); }).join('');
    s += v.scene(N.map(function (q, i) { return v.solid('u6a' + i, q[0], 166, 106, q[1], { d: 66, fs: 26, r: 22 }); }).join(''), { on: 1 }, 'u6cam', [2600, '50% 34%']);
    s += [0, 1, 2, 3].map(function (i) { return t.right([288, 512, 736, 958][i], [324, 549, 774, 999][i], 214, { on: N[i + 1][2], wait: N[i + 1][3] }); }).join('') + N.map(function (q, i) { return t.tag(U[i], Q[i].x, 306, { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += part(k.paper(X, 366, W, 226, '', NAVY) + text(X + 28, 408, 'Your turn: be the caller', B) + '<path class="rule" d="M' + (X + 28) + ',426 H' + (X + W - 28) + '"/>', KP({ on: 5, wait: 0 })) + t.txt(X + 28, 474, '1. Type a payment with the keyboard', { on: 5, wait: '@keyboard' }) + t.txt(X + 28, 520, '2. Answer with “maybe”, “direct” or nothing', { on: 5, wait: '@pay' }) + t.txt(X + 28, 566, '3. Look: is the bill paid?', { on: 5, wait: '@clear' });
    var th = [], ac = {}; N.forEach(function (q, i) { th.push(['u6a' + i, up(q[2], Q[i])]); var f = ac[q[2]]; ac[q[2]] = function () { if (f) f(); v.move('u6a' + i, true, v.drop(Q[i], T(q[2], q[3], -200), 640, 150)); }; });
    return { s: s, dy: 4, go: u.stage(th, ac, 5) };
  };
})();
