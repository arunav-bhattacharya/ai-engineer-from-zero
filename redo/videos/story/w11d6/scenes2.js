/* Steps 9 to 17 */
(function () {
  var k = KIT, S = k.S, h = k.h, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, OLI = k.CAST.Olivia, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }

  // step 9: the answers at 100 px (real runs)
  S[9] = function () {
    var s = '', X = 96, W = 1088;
    s += w.term(X, 108, W, 292, 'Terminal', { on: 0 }) + w.cmd(X + 12, 182, W - 24, '$ MAX_EDGE=100 uv run python read_bill.py bill.png', { on: 0, now: ['1@look'] }) + w.cmd(X + 12, 230, W - 24, "{'biller': 'CITY POWER CO (FAKE)', …, 'amount_due': 84.29}", { on: 1, now: ['1@one'], wait: '@wrong' }) + w.cmd(X + 12, 266, W - 24, "{'biller': 'City Power Co. (Fake)', …, 'amount_due': 94.35}", { on: 1, now: [], wait: '@says' }) + w.cmd(X + 12, 302, W - 24, "{'biller': 'CITY POWER CO (FAKE)', …, 'amount_due': 864.29}", { on: 1, now: [], wait: '@says' });
    s += w.cmd(X + 12, 372, W - 24, 'needs a person to check: nothing', { on: 3, now: ['3@check', '3@nothing'], wait: '@check' });
    s += w.tag('The bill says $84.20', 1050, 446, { on: 1, now: ['1@cents'], wait: '@dollars' });
    s += w.tag('No null in any answer', 260, 446, { on: 2, now: ['2@null'], wait: '@null' }) + d.duo(X, 486, 532, 'A second, larger model', '84.29 in 10 of 10 answers', { on: 4, now: ['4@second'], wait: '@second' }, '#C79C8C', { c: 'badt' }, { on: 4, wait: '@writes' }) + d.duo(652, 486, 532, 'Two equal answers', 'No proof', { on: 5, now: ['5@equal'], wait: '@equal' }, '#C9B07F', { c: 'badt' }, { on: 5, wait: '@nothing' });
    s += w.note(X + W, 624, 'Real runs of two small models, shortened', { on: 1, wait: '@wrong' }, 'end');
    return { s: s };
  };

  // step 10: two gates before the money
  S[10] = function () {
    var s = '', GX = [470, 726, 982], Y = 254, gate = function (i) { return { x: GX[i], y: Y, rx: -8, ry: -14 }; }, at = function (x, y) { return { x: x, y: y || Y, z: 26, rx: -8, ry: -14 }; }, ST = at(196, 204), ST2 = at(196, 314), FALL = { x: 706, y: 456, z: 40, rx: -8, ry: -14 };
    s += v.scene(GX.map(function (x, i) { return v.shade('p0s' + i, 190, 40, .14) + v.glass('p0g' + i, 222, 186, '', { d: 60, r: 32, e: 11 }); }).join('') + v.solid('p0a', '$84.20', 176, 74, 'blue', { d: 30, fs: 34 }) + v.solid('p0n', '$84.29', 176, 74, 'slate', { d: 30, fs: 34 }) + v.solid('p0x', '$84.29', 176, 74, 'clay', { d: 30, fs: 34 }) + v.solid('p0r', 'Record: $84.20', 208, 50, 'mint', { d: 24, fs: 24, r: 12 }), { on: 0 }, 'p0z', [2600, '50% 38%']);
    s += w.txt(108, 136, 'From the photo', { on: 0 }, B) + w.tag('The form', GX[0], 384, { on: 0 }) + w.tag('The record', GX[1], 384, { on: 1, now: ['1@record', '2@record'], wait: '@record' }) + w.tag('Pay', GX[2], 384, { on: 3, now: ['3@goes'], wait: '@goes' });
    s += d.duo(96, 480, 480, 'The same', 'The app goes on', { on: 3, now: ['3@same'], wait: '@same' }, '#7FA487', { c: 'k' }, { on: 3, wait: '@goes' }) + d.duo(836, 480, 348, 'Different, or no record', 'Ask the customer', { on: 4, now: ['4@different', '4@asks'], wait: '@different' }, '#C79C8C', { c: 'k' }, { on: 4, wait: '@asks' }) + w.tag('New test, 100 px: 17 of 17 wrong amounts stopped', 640, 610, { on: 5, now: ['5@stopped'], wait: '@test' });
    var REC = v.on(gate(1), { x: 0, y: 56, z: 20 }), UP1 = at(GX[0]), UP2 = at(GX[1], Y - 26), END = at(GX[2]);
    function rest(n) { GX.forEach(function (x, i) { v.move('p0g' + i, false, [[0, gate(i)]]); v.move('p0s' + i, false, [[0, { x: x, y: 364, z: -80 }]]); }); v.move('p0r', false, [[0, n ? REC : GONE]]); v.move('p0a', false, [[0, n < 2 ? ST : n === 2 ? UP2 : END]]); v.move('p0n', false, [[0, n < 4 ? ST2 : GONE]]); v.move('p0x', false, [[0, n > 3 ? FALL : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('p0r', true, v.drop(REC, L(1, '@record', 0), 640, 140)); },
      2: function (mv) { rest(2); if (mv) { var a = L(2, '@compares', 0); v.move('p0a', true, [[0, ST], [a, ST, v.IO], [a + 700, UP1], [a + 1300, UP1, v.IO], [a + 2000, UP2]]); v.glow('p0g1r', true, a + 2000, 1200); } },
      3: function (mv) { rest(3); if (mv) { var a = L(3, '@goes', 0); v.move('p0a', true, [[0, UP2], [a, UP2, v.IO], [a + 800, END]]); v.glow('p0g2r', true, a + 700, 1200); } },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@different', -900), way = [[0, ST2], [a, ST2, v.IO], [a + 600, UP1], [a + 900, UP1, v.IO], [a + 1500, UP2]].concat(v.fall(UP2, FALL, a + 1900, 900).slice(1)); v.move('p0n', true, way); v.move('p0x', true, way); v.tint('p0n', 'p0x', way, a + 1600, 240); } }, 5: function () { rest(5); } } };
  };

  // step 11: from the sound to the text
  S[11] = function () {
    var s = '', X = 96;
    s += h.wave(116, 180, 26, { on: 1, now: ['1@call', '4@sound'], wait: '@call' }) + w.txt(250, 250, 'The call', { on: 1, wait: '@call' }, { a: 'middle', s: 'font-weight:650' }) + w.ar('M430,180 H498', [510, 180], { on: 1, wait: '@speech' }, NAVY) + k.brain(610, 172, .82, 'n11', { on: 1, now: ['1@model', '3@whisper'], wait: '@model' }, 'Speech to text') + w.ar('M706,180 H754', [766, 180], { on: 2, wait: '@writes' }, NAVY);
    s += d.duo(784, 134, 400, '"Hi, I want to stop', 'autopay on my phone bill."', { on: 2, now: ['2@words'], wait: '@words' }, '#8DA3C4', { s: 'font-weight:650' }, { on: 2, wait: '@words' }) + w.tag('Then normal text', 984, 262, { on: 2, now: ['2@normal'], wait: '@normal' });
    s += d.duo(X, 330, 532, 'Whisper', 'Free to use, on your own computer', { on: 3, now: ['3@whisper'], wait: '@whisper' }, '#84749B', { c: 'k' }, { on: 3, wait: '@own' });
    s += w.txt(X, 480, 'Inside', { on: 4, wait: '@turns' }, B) + ['Sound', 'Picture of the tones', 'Text, token by token'].map(function (q, i) { var x = [96, 330, 726][i], ww = [150, 300, 320][i], c = [d.WARM, d.GIT, d.LOC][i], wd = ['@sound', '@picture', '@token'][i]; return w.block(x, 506, ww, 60, q, c[0], c[1], { on: 4, now: ['4' + wd], wait: wd }) + (i ? w.ar('M' + (x - 70) + ',536 H' + (x - 24), [x - 12, 536], { on: 4, wait: wd }, NAVY) : ''); }).join('');
    s += d.duo(652, 330, 532, 'A call of 10 seconds', 'About 1 second, when it is loaded', { on: 5, now: ['5@call'], wait: '@call' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@second' });
    return { s: s, go: { 1: function (m) { if (m) k.pulse('n11', m, [L(1, '@model', 0)]); }, 2: function (m) { if (m) k.pulse('n11', m, [L(2, '@writes', 0)]); } } };
  };

  // step 12: sixteen digits as solid blocks; the first four becomes a word
  S[12] = function () {
    var s = '', D = '4111111111111111'.split(''), P = { x: 640, y: 300, rx: -12, ry: -4 }, pos = function (i) { return v.on(P, { x: -486 + i * 60 + Math.floor(i / 4) * 24, y: 6, z: -26 }); };
    s += w.txt(130, 158, 'What the customer says', { on: 1, off: '3@writes', wait: '@aloud' }, B) + w.txt(130, 158, 'What Whisper writes', { on: 3, wait: '@writes' }, B);
    s += v.scene(v.shade('d2sh', 900, 70, .14) + v.glass('d2w', 1096, 156, '', { d: 80, r: 30, e: 9 }) + D.map(function (q, i) { return v.solid('d2q' + i, q, 54, 76, 'sky', { d: 34, fs: 34, r: 10 }); }).join('') + v.solid('d2x', 'for', 64, 76, 'clay', { d: 34, fs: 28, r: 10 }), { on: 0 }, 'd2z', [2600, '50% 42%']);
    s += w.tag('Hide it before a model or a log', 640, 424, { on: 2, now: ['2@hide', '2@log'], wait: '@hide' }) + w.block(96, 478, 330, 60, 'The old code: 16 digits?', d.WARM[0], d.WARM[1], { on: 4, now: ['4@old', '4@sixteen'], wait: '@fifteen' }) + w.txt(450, 516, 'It finds 15', { on: 4, wait: '@fifteen' }, w.BAD) + w.ar('M600,508 H668', [680, 508], { on: 5, wait: '@finds' }, NAVY);
    s += w.term(696, 456, 488, 112, 'app.log', { on: 5, now: ['5@log'], wait: '@finds' }) + w.cmd(708, 530, 464, 'My card is for 111-1111-1111-1111', { on: 5, now: ['5@digits'], wait: '@digits' }) + w.note(96, 624, 'A fake card number', { on: 1, wait: '@card' });
    function rest(n) { v.move('d2sh', false, [[0, { x: 640, y: 384, z: -80 }]]); v.move('d2w', false, [[0, P]]); D.forEach(function (q, i) { v.move('d2q' + i, false, [[0, n > 0 && !(i === 0 && n > 2) ? pos(i) : GONE]]); }); v.move('d2x', false, [[0, n > 2 ? pos(0) : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) D.forEach(function (q, i) { v.move('d2q' + i, true, v.drop(pos(i), L(1, '@reads', 0) + i * 150, 480, 110)); }); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) { var way = [[0, pos(0)], [6000, pos(0)]]; v.move('d2q0', true, way); v.move('d2x', true, way); v.tint('d2q0', 'd2x', way, L(3, '@word', 0), 260); } }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 13: the new code and the count
  S[13] = function () {
    var s = '', X = 96, W = 1088, q = C.s, grid = function (x, y, n, on, wd) { var r = '', i; for (i = 0; i < 32; i++) r += part('<rect x="' + (x + (i % 16) * 30) + '" y="' + (y + Math.floor(i / 16) * 34) + '" width="26" height="28" rx="6" fill="' + (i < n ? '#F0CDC3' : '#DDEBDA') + '" stroke="' + (i < n ? '#C08A7C' : '#9DBB9A') + '" stroke-width="1.4"/>', KP({ on: on, wait: L(on, wd, i * 40) })); return r; };
    s += w.txt(X, 134, 'The old code: digits left', { on: 2, wait: '@old' }, B) + w.txt(X + 480, 134, '23 of 32', { on: 2, wait: '@twenty' }, Object.assign({ a: 'end' }, w.BAD)) + grid(X, 152, 23, 2, '@old') + w.txt(704, 134, 'The new code: digits left', { on: 5, wait: '@left' }, B) + w.txt(1184, 134, '0 of 32', { on: 5, wait: '@any' }, { a: 'end', s: 'font-weight:650;fill:#4C7A57' }) + grid(704, 152, 0, 5, '@left');
    s += w.ltag('32 test calls with a card number', 704, 166, { on: 1, off: 5, now: ['1@thirty'], wait: '@thirty' });
    s += w.ide(X, 262, W, 170, 'transcribe.py', { on: 3, wait: 0 }, 'Python') + w.src(X + 12, 340, W - 24, 1, 'CARD = re.' + C.f('compile') + '(' + q('r"\\d(?:[ .,-]{0,2}\\d){11,}"') + ')', { on: 3, now: ['3@run', '3@twelve'], wait: '@code' }) + w.src(X + 12, 380, W - 24, 2, C.s('"****"') + ' + digits[-4:]', { on: 4, now: ['4@hides', '4@last'], wait: '@hides' });
    s += d.duo(X, 466, 532, 'for 111-1111-1111-1111', '15 digits: a run, so hide it', { on: 3, now: ['3@fifteen'], wait: '@finds' }, '#C9B07F', { c: 'k' }, { on: 3, wait: '@fifteen' }) + w.ar('M640,512 H684', [696, 512], { on: 4, wait: '@keeps' }, NAVY) + w.block(712, 482, 472, 60, 'My card is for ****1111.', d.LOC[0], d.LOC[1], { on: 4, now: ['4@keeps'], wait: '@keeps' });
    s += w.note(X, 624, 'Computer voices, fake card numbers', { on: 1, wait: '@voices' });
    return { s: s };
  };

  // step 14: three stages, and a reply that is not true
  S[14] = function () {
    var s = '', N = [['a', 'Hear', 'violet', '1.1 s', '@writes'], ['b', 'Think', 'sky', '0.6 s', '@finds'], ['c', 'Speak', 'mint', '1.1 s', '@reads']], pos = function (i) { return { x: 250 + i * 390, y: 210, rx: -12, ry: -6 }; };
    s += v.scene(N.map(function (n) { return v.solid('t4' + n[0], n[1], 280, 124, n[2], { d: 54, fs: 38, r: 20, sub: ['speech to text', 'the language model', 'text to speech'][['a', 'b', 'c'].indexOf(n[0])] }); }).join(''), { on: 0 }, 't4z', [2600, '50% 28%']) + [0, 1].map(function (i) { return w.ar('M' + (412 + i * 390) + ',210 H' + (468 + i * 390), [480 + i * 390, 210], { on: 2, wait: ['@finds', '@reads'][i] }, NAVY); }).join('');
    s += N.map(function (n, i) { return w.txt(250 + i * 390, 320, n[3], { on: 3, wait: L(3, '@three', i * 160) }, { a: 'middle', s: 'font-weight:650' }); }).join('') + w.tag('About 3 seconds of silence', 640, 368, { on: 3, now: ['3@waits', '3@seconds'], wait: '@waits' });
    s += h.msg(96, 430, ['"I can confirm that you have paid', 'your $84.20 power bill."'], { on: 4, now: ['4@bot'], wait: '@bot' }, { fill: '#EEF1F7' }) + d.duo(652, 424, 532, 'The tools of this bot', 'None that pays: nothing was paid', { on: 5, now: ['5@tool'], wait: '@tool' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@pays' }) + w.tag('Check a spoken reply like a written one', 640, 580, { on: 5, now: ['5@check'], wait: '@check' });
    s += w.note(1184, 640, 'Real run on our computer, with the models loaded', { on: 3, wait: '@test' }, 'end');
    function rest(n) { N.forEach(function (q, i) { v.move('t4' + q[0], false, [[0, n > 0 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) N.forEach(function (q, i) { v.move('t4' + q[0], true, v.drop(pos(i), L(1, '@three', 0) + i * 320, 640, 150)); }); }, 2: function (mv) { rest(2); if (mv) N.forEach(function (q, i) { var p = pos(i), a = L(2, q[4], 0); v.move('t4' + q[0], true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: p.y - 14, z: 60 }), v.IO], [a + 1100, p]]); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 15: the choice
  S[15] = function () {
    return { s: d.when([['Can your code read the text?', 'Example: a web page', 'Yes', 'Send the text', 'No image', 2, 2, '@code', '@send', '@send', 'No'], ['A photo, a scan, a drawing?', 'Example: a paper bill', 'Yes', 'Send the image', 'Check each value', 3, 3, '@photo', '@send', '@check', 'No'], ['Is it speech?', 'Example: a call', 'Yes', 'Text first', 'Hide private numbers', 4, 4, '@speech', '@text', '@hide']], {}) + w.tag('Must it stay in your company? A local model', 640, 596, { on: 5, now: ['5@stay', '5@own'], wait: '@stay' }) };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: d.dos([['Cut it, and make it smaller', 'Only the part that you need', 1, '@cut', '@part'], ['Image first, then the question', 'With the names of the values', 2, '@image', '@values'], ['Compare each amount', 'With a trusted record', 3, '@compare', '@record'], ['Hide each long run of digits', 'Before a model or a log', 4, '@hide', '@before']],
      [['Send the full phone photo', 'Slow, and it can show a card', 5, '@full', '@slow'], ['Trust the right form', 'A wrong amount has it too', 6, '@trust', '@form'], ['Ask two times as a proof', 'Both can be wrong', 7, '@ask', '@proof']]) };
  };

  // step 17: the whole picture, and your turn
  S[17] = function () {
    var s = '', P = { x: 292, y: 206, rx: -12, ry: 6 }, N = [['a', 'Squares', 'sand', '@squares'], ['b', 'Text', 'violet', '@text']], pos = function (i) { return v.on(P, { x: (i ? 92 : -92), y: 4, z: -26 }); };
    s += w.txt(116, 110, 'Photo', { on: 0 }, B) + w.txt(330, 110, 'Call', { on: 0 }, B) + v.scene(v.glass('z7w', 410, 126, '', { d: 74, r: 28, e: 9 }) + N.map(function (n) { return v.solid('z7' + n[0], n[1], 168, 72, n[2], { d: 40, fs: 26 }); }).join(''), { on: 0 }, 'z7z', [2600, '25% 27%']);
    s += w.ar('M520,206 H566', [578, 206], { on: 2, wait: '@tokens' }, NAVY) + k.brain(660, 198, .72, 'n17', { on: 2, now: ['2@model'], wait: '@model' }, 'Model') + w.ar('M738,206 H782', [794, 206], { on: 3, wait: '@result' }, NAVY) + w.ar('M986,206 H992', [1004, 206], { on: 3, wait: '@happens' }, NAVY) + [['Check', d.WARM, 808, '@checks'], ['Your app', d.LOC, 1012, '@happens']].map(function (q, i) { return w.block(q[2], 176, 168, 60, q[0], q[1][0], q[1][1], { on: 3, now: ['3' + q[3]], wait: q[3] }); }).join('');
    s += part('<rect class="sheet" x="96" y="336" width="1088" height="236" rx="14"/>' + text(124, 378, 'Your turn: the bill of this lesson', B), KP({ on: 4, wait: 0 })) + [['Read the bill with the script', 4, '@read'], ['Make it smaller, step by step, until the amount is wrong', 5, '@smaller'], ['Look at the check of the form: it still says "nothing"', 6, '@check']].map(function (q, i) { return d.num(140, 424 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 432 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('z7w', false, [[0, P]]); N.forEach(function (q, i) { v.move('z7' + q[0], false, [[0, n > 1 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) N.forEach(function (q, i) { v.move('z7' + q[0], true, v.drop(pos(i), L(2, q[3], 0), 600, 110)); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
