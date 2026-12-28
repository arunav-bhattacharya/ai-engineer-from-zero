/* Steps 10 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.h10, v = k.studio, w = k.work, d = k.d3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, bold = t.bold, KP = w.KP, C = k.tokd, keep = t.keep, PAGE = t.PAGE, NOTE = t.NOTE, GONE = { x: 0, y: 0, o: 0 }, FAR = { x: -3000, y: 0 }, IO = 'ease-in-out';
  var hop = function (id, p, a) { v.move(id, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { y: p.y - 12, z: (p.z || 0) + 56 }), v.IO], [a + 880, p]]); };

  // step 10: three gates of glass. The answer passes two of them and falls at the third
  S[10] = function () {
    var s = '', GX = [420, 650, 880], Y = 280, N = ['Reader', 'Question', 'Source'], Qs = ['Same reader?', 'Same question?', 'Same version?'], gate = function (i) { return { x: GX[i], y: Y - 10, rx: -8, ry: -14 }; }, at = function (x) { return { x: x, y: Y, z: 26, rx: -8, ry: -14 }; }, START = at(182), FALL = { x: 1090, y: 400, rx: -8, ry: -14, rz: 0, s: 1 }, ST = at(GX[2]);
    s += v.scene(GX.map(function (x, i) { return v.shade('g10s' + i, 190, 40, .14) + v.glass('g10' + i, 206, 190, '', { d: 60, r: 32, e: 11 }); }).join('') + v.solid('a10', 'Late fee: $25', 164, 78, 'blue', { d: 30, fs: 23, sub: 'version 1' }) + v.solid('a10x', 'Late fee: $25', 164, 78, 'clay', { d: 30, fs: 23, sub: 'version 1' }), { on: 0 }, 'g10z', [2600, '50% 40%']);
    s += w.txt(96, 200, 'The stored answer', { on: 0 }, B) + GX.map(function (x, i) { return w.tag(Qs[i], x, 430, { on: i + 2, now: [(i + 2) + ['@reader', '@question', '@version'][i]], wait: ['@reader', '@question', '@version'][i] }); }).join('');
    s += w.txt(880, 484, 'and still allowed to read it', { on: 4, wait: '@read' }, { a: 'middle', c: 'k' });
    s += d.duo(96, 536, 520, 'All three yes', 'The customer gets the stored answer', { on: 5, now: ['5@yes'], wait: '@yes' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@customer' }) + d.duo(664, 536, 520, 'One no', 'The bot searches the help pages again', { on: 6, now: ['6@no'], wait: '@no' }, '#C79C8C', { c: 'k' }, { on: 6, wait: '@searches' });
    function rest(n) { GX.forEach(function (x, i) { v.move('g10' + i, false, [[0, gate(i)]]); v.move('g10s' + i, false, [[0, { x: x, y: 392, z: -80 }]]); }); v.move('a10', false, [[0, n < 2 ? START : n < 4 ? at(GX[n - 2]) : n < 6 ? ST : GONE]]); v.move('a10x', false, [[0, n > 5 ? FALL : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); GX.forEach(function (x, i) { v.glow('g10' + i + 'r', mv, L(1, '@three', 0) + i * 220, 900); }); },
      2: function (mv) { rest(2); if (mv) { var a = L(2, '@stored', 0); v.move('a10', true, [[0, START], [a, START, v.IO], [a + 1000, at(GX[0])]]); v.glow('g100r', true, a + 300, 1000); } },
      3: function (mv) { rest(3); if (mv) { var a = L(3, '@same', 0); v.move('a10', true, [[0, at(GX[0])], [a, at(GX[0]), v.IO], [a + 900, at(GX[1])]]); v.glow('g101r', true, a + 250, 1000); } },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@source', 0); v.move('a10', true, [[0, at(GX[1])], [a, at(GX[1]), v.IO], [a + 900, ST]]); v.glow('g102r', true, a + 300, 1600); } }, 5: function () { rest(5); },
      6: function (mv) { rest(6); if (mv) { var a = L(6, '@no', 0), way = v.fall(ST, FALL, a, 950); v.move('a10', true, way); v.tint('a10', 'a10x', way, a - 260, 240); } } } };
  };

  // step 11: two readers, one question
  S[11] = function () {
    var s = '', P = { x: 640, y: 300, z: 60, rx: -10, ry: 0 }, IN = v.on(P, { x: 0, y: 10, z: 14 }), OUT = { x: 960, y: 300, z: 40, rx: -10, ry: -8 }, STOP = { x: 846, y: 470, rx: -10, ry: -8, rz: 7, s: .92 };
    s += k.person('Leo', 0, -400, 1, { on: 0 }).replace(/^[\s\S]*$/, '') + part(k.halo(180, 350, 60, 28) + k.draw('Figure', 180, 350, 2.1, { top: '#5E9698', topD: '#47787B', hair: '#6B4A35', cut: 'short' }), { on: 1, now: ['1@support', '2@worker', '6@worker'], wait: '@support' }) + part(label(180, 408, 'Worker'), { on: 1, now: ['1@support', '2@worker', '6@worker'], wait: '@support' });
    s += part(k.halo(1100, 350, 60, 28) + k.draw('Figure', 1100, 350, 2.1, { who: 'cu16', top: '#7E6BA6', topD: '#64538A', hair: '#2E221D', cut: 'pony', skin: '#C08A66', skinD: '#A57250' }), { on: 3, now: ['3@customer', '4@customer'], wait: '@customer' }) + part(label(1100, 408, 'Customer'), { on: 3, now: ['3@customer', '4@customer'], wait: '@customer' });
    s += v.scene(v.shade('r11f', 420, 60, .14) + v.glass('r11w', 340, 196, '', { d: 84, r: 30, e: 10 }) + v.solid('r11a', 'Rule for staff', 230, 84, 'violet', { d: 36, fs: 26, sub: '<span style="font-size:26px;font-weight:600">reader: worker</span>' }) + v.solid('r11b', 'Rule for staff', 200, 76, 'clay', { d: 34, fs: 25 }), { on: 0 }, 'r11z', [2600, '50% 42%']);
    s += w.tag('Can we cancel a second fee?', 270, 128, { on: 2, now: ['2@asks'], wait: '@asks' }) + w.tag('Can we cancel a second fee?', 1010, 128, { on: 3, now: ['3@same'], wait: '@asks' }) + w.tag('Cache', 640, 440, { on: 0, now: ['2@stores', '4@store'] });
    s += d.duo(664, 536, 520, 'The store does not know the reader', 'A customer gets a staff rule', { on: 4, off: 5, now: ['4@know'], wait: '@know' }, '#C07F6E', { c: 'k' }, { on: 4, off: 5, wait: '@gets' });
    s += d.duo(96, 536, 520, 'Take only answers for these rights', 'Worker or customer', { on: 5, now: ['5@only'], wait: '@only' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@rights' }) + d.duo(664, 536, 520, 'The worker loses the right?', 'Check three stops the old answer', { on: 6, now: ['6@loses'], wait: '@loses' }, '#8DA3C4', { c: 'k' }, { on: 6, wait: '@third' });
    function rest(n) { v.move('r11f', false, [[0, { x: 640, y: 410, z: -60 }]]); v.move('r11w', false, [[0, P]]); v.move('r11a', false, [[0, n > 1 ? IN : GONE]]); v.move('r11b', false, [[0, n === 4 ? OUT : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { var a = L(2, '@stores', 0), q = { x: 300, y: 300, z: 60, rx: -10, ry: 8, s: .7, o: 0 }; v.move('r11a', true, [[0, q], [a, q, v.IO], [a + 160, Object.assign({}, q, { o: 1 }), v.IO], [a + 950, IN]]); } }, 3: function () { rest(3); },
      4: function (mv) { rest(4); if (mv) { var a = L(4, '@gets', 0), q = Object.assign({}, IN, { z: 40, s: .9 }); v.move('r11b', true, [[0, Object.assign({}, q, { o: 0 })], [a, Object.assign({}, q, { o: 0 })], [a + 140, q, v.IO], [a + 900, OUT]]); } },
      5: function (mv) { rest(5); if (mv) { var a = L(5, '@only', -200); v.move('r11b', true, [[0, OUT], [a, OUT, v.IO], [a + 700, Object.assign({}, IN, { z: 40, s: .9 })], [a + 860, Object.assign({}, IN, { o: 0 })]]); v.glow('r11wr', true, a + 600, 1200); } }, 6: function () { rest(6); } } };
  };

  // step 12: two pairs with the same score, a low and a high limit
  S[12] = function () {
    var s = '', X0 = 180, X1 = 1140, px = function (q) { return X0 + (X1 - X0) * (q - .5) / .5; }, card = function (y, a, b, ok, o) { return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="1100" height="80" rx="18"/><rect class="sheet" x="96" y="' + y + '" width="1088" height="68" rx="14"/>' + text(124, y + 43, a, B) + text(470, y + 43, b, B), KP(o)); };
    s += w.ltag('Check two: is it the same question?', 96, 250, { on: 1, off: 2, now: ['1@second', '1@hard'], wait: '@second' });
    s += card(110, 'Late fee?', 'Late fee amount?', 1, { on: 1, now: ['1@words', '3@late'], wait: '@different' }) + card(194, 'AutoPay on?', 'AutoPay off?', 0, { on: 4, now: ['4@autopay'], wait: '@autopay' });
    s += part(text(800, 153, '0.77', B), KP({ on: 3, wait: '@zero' })) + w.ok(912, 144, { on: 3, wait: '@right' }) + w.txt(938, 153, 'one answer', { on: 3, wait: '@right' }) + part(text(800, 237, '0.77', B), KP({ on: 4, wait: '@zero' })) + part(k.xmark(912, 228) + text(938, 237, 'two answers'), KP({ on: 4, wait: '@two' }));
    s += part('<path d="M' + X0 + ',400 H' + X1 + '" stroke="#A9B8CF" stroke-width="3" stroke-linecap="round"/>' + [.5, 1].map(function (q) { return '<circle cx="' + px(q) + '" cy="400" r="7" fill="#5B7195"/>' + text(px(q), 440, q === 1 ? '1' : '0.5', { a: 'middle', c: 'k' }); }).join('') + text(96, 326, 'The score of two questions', B), KP({ on: 2, wait: '@score' })) + w.txt(1184, 376, 'full match', { on: 2, wait: '@one' }, { a: 'end', c: 'k' });
    s += part('<circle cx="' + px(.77) + '" cy="400" r="12" fill="#CF6D57" stroke="#fff" stroke-width="3"/>' + text(px(.77), 376, 'both pairs', { a: 'middle', s: bold }), KP({ on: 4, now: [], wait: '@also' }));
    var lim = function (q, c, o) { return part('<path d="M' + px(q) + ',362 V' + 452 + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="10 8"/>', KP(o)); };
    s += lim(.7, BAD, { on: 5, wait: '@low' }) + w.tag('Low limit', px(.7), 480, { on: 5, now: ['5@low'], wait: '@low' }) + lim(.9, GREEN, { on: 6, wait: '@high' }) + w.tag('High limit', px(.9), 480, { on: 6, now: ['6@high'], wait: '@high' });
    s += d.duo(96, 536, 520, 'Takes both pairs', 'One customer gets a wrong answer', { on: 5, now: ['5@both'], wait: '@both' }, '#C79C8C', { c: 'k' }, { on: 5, wait: '@wrong' }) + d.duo(664, 536, 520, 'Takes none of them', 'A new search, and the right answer', { on: 6, now: ['6@none'], wait: '@none' }, '#7FA487', { c: 'k' }, { on: 6, wait: '@searches' });
    return { s: s };
  };

  // step 13: the test (real output of the lab)
  S[13] = function () {
    var s = '', X = 96, W = 640, y = function (i) { return 182 + i * 33; }, T = [['ask(index, cache, CUSTOMER, QUESTION)', '1@ask'], [C.k('for') + ' event ' + C.k('in') + ' load_events(at=' + C.s('"mid"') + '):', '1@change'], ['    apply(index, event)', '1@change'], ['reply = ask(index, cache, CUSTOMER, QUESTION)', '1@again'], [C.k('assert') + ' ' + C.s('"$30"') + ' ' + C.k('in') + ' reply[' + C.s('"answer"') + ']', '1@again']];
    s += d.duo(X, 366, 1088, 'The case from the issue', 'The page says $30, and the bot still says $25', { on: 1, off: 2, now: ['1@case'], wait: '@case' }, '#C79C8C', { c: 'k' }, { on: 1, off: 2, wait: '@issue' }) + w.ide(X, 108, W, 230, 'test_page_change.py', { on: 1, wait: '@writes' }, 'Python') + T.map(function (q, i) { return w.src(X + 12, y(i), W - 24, i + 1, q[0], { on: 1, now: [q[1]], wait: q[1].slice(1) }); }).join('');
    s += w.term(764, 108, 420, 106, 'With the old cache', { on: 2, now: [], wait: 0 }) + part('<text class="mono" x="788" y="190" style="font-size:20px;fill:#FFA39A">1 failed: $25, not $30</text>', { on: 2, cls: 'code dark', wait: '@red' }) + w.term(764, 232, 420, 106, 'With the three checks', { on: 3, now: [], wait: '@adds' }) + w.cmd(776, 314, 396, '1 passed', { on: 3, now: ['3@green'], wait: '@green' });
    var R = [['The page changed', '@edit'], ['The page is deleted', '@deleted'], ['The worker lost the right', '@lost'], ['Another reader asks', '@second']], Y = 366;
    s += part('<rect class="sheet" x="96" y="' + Y + '" width="1088" height="236" rx="14"/>' + text(124, Y + 38, 'A full day', B) + text(760, Y + 38, 'Old cache', { a: 'middle', s: bold }) + text(1020, Y + 38, 'Three checks', { a: 'middle', s: bold }), KP({ on: 4, wait: 0 })) + R.map(function (r, i) { var c = Y + 78 + i * 42; return part('<path d="M124,' + (c - 21) + ' H1156" stroke="#E3E7EF" stroke-width="1.4"/><rect class="hl" x="108" y="' + (c - 19) + '" width="1064" height="38" rx="8"/>' + text(124, c + 8, r[0]), KP({ on: 4, now: ['4' + r[1]], wait: r[1] })) + part(k.xmark(700, c) + text(724, c + 8, 'wrong'), KP({ on: 5, wait: L(5, '@wrong', 0) + i * 130 })) + part(k.tick(970, c) + text(994, c + 8, 'right'), KP({ on: 5, wait: L(5, '@new', 0) + i * 130 })); }).join('');
    s += w.note(1184, 636, 'Real output of the labs of this lesson', { on: 2, wait: '@red' }, 'end');
    return { s: s };
  };

  // step 14: the release
  S[14] = function () {
    var s = '', X = 96, R = 652, W = 532;
    var PR = w.pr(X, 110, W, 176, 'Check a stored answer first', 121, { on: 1, now: ['1@pull'], wait: '@pull' }), OPEN = PR.match(/<rect [^>]*height="32" rx="16"[^>]*>[\s\S]*?Open<\/text>/)[0];
    s += PR.replace(OPEN, '') + part(OPEN, KP({ on: 1, off: '2@release', wait: '@pull' })) + part('<rect x="' + (X + W - 122) + '" y="122" width="106" height="32" rx="16" fill="#8250DF"/><text x="' + (X + W - 69) + '" y="145" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#fff">Merged</text>', KP({ on: 2, wait: '@release' })) + w.ok(134, 208, { on: 1, wait: '@checks' }) + w.txt(162, 216, 'Three checks', { on: 1, wait: '@checks' }) + w.ok(134, 248, { on: 1, wait: '@test' }) + w.txt(162, 256, 'test_page_change.py', { on: 1, wait: '@test' });
    s += w.win(R, 110, W, 176, 'After the release', 'data', { on: 2, now: ['2@empties'], wait: 0 }) + part(k.xmark(690, 202) + text(716, 210, 'Old entries with no source'), KP({ on: 2, wait: '@old' })) + w.ok(690, 246, { on: 2, wait: '@empties' }) + w.txt(716, 254, 'Empty the store one time', { on: 2, wait: '@empties' });
    s += w.term(X, 314, 1088, 172, 'Log of the bot', { on: 3, now: [], wait: 0 }) + [['question="What is the late fee?"     cache=stale', '4@stale', '@stale'], ['question="What is the late fee?"     cache=hit', '3@hit', '@hit'], ['question="How do I turn AutoPay on?" cache=miss', '3@miss', '@miss']].map(function (q, i) { return w.cmd(X + 12, 388 + i * 38, 1064, q[0], { on: 3, now: [q[1]], wait: q[2] }); }).join('');
    s += w.tag('stale = it was there, but old', 270, 526, { on: 4, now: ['4@old'], wait: '@means' }) + w.tag('Never stale? Look at check three', 700, 526, { on: 5, now: ['5@never'], wait: '@never' }) + w.ok(110, 596, { on: 6, wait: '@closes' }) + w.txt(138, 604, 'Issue 118 is closed', { on: 6, wait: '@closes' }, w.G);
    return { s: s };
  };

  // step 15: the choice
  S[15] = function () {
    return { s: d.when([['The same for many people?', 'And it comes from a page', 'Yes', 'Store the answer', 'With its source', 2, 2, '@page', '@store', '@store', 'No'], ['Is it about one person?', 'Such as a balance', 'Yes', 'No cache', 'Ask the database each time', 3, 3, '@balance', '@ask', '@database', 'No'], ['The bot does not know?', 'A new page can come', 'Yes', 'Do not store this', 'Search again the next time', 4, 4, '@page', '@not', '@tomorrow']], { n: 2, nw: 200 }) + k.person('Leo', 640, 420, 2.2, { on: 0, off: 2 }) + w.tag('Store the answer?', 850, 230, { on: 1, off: 2, now: ['1@answers'], wait: '@store' }) + w.tag('Only few questions come again? No cache at all', 640, 540, { on: 5, now: ['5@few'], wait: '@few' }) };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: d.dos([['Store the source with its version', 'With each answer', 1, '@source', '@each'], ['Check the right to read', 'Each time, it can change in a minute', 2, '@right', '@change'], ['Start with a high limit', 'And test it with real questions', 3, '@high', '@real'], ['Delete the vector too', 'When you delete a text', 4, '@vector', '@text']],
      [['Trust only a time limit', 'The old answer lives until then', 5, '@time', '@old'], ['Look only at the question', 'The reader counts too', 6, '@question', '@reader'], ['Store an answer with no source', 'You can never check it', 7, '@source', '@never']]) };
  };

  // step 17: the whole way, and your turn
  S[17] = function () {
    var s = '', G = { x: 450, y: 200, rx: -8, ry: -26 }, Q = { x: 190, y: 200, rx: -8, ry: -10 }, A = { x: 1050, y: 172, rx: -8, ry: -10 };
    s += v.scene(v.glass('w17g', 220, 150, '', { d: 56, r: 28, e: 10 }) + v.solid('w17q', k.signed('question', 'Question'), 180, 66, 'blue', { d: 30, fs: 25 }) + v.solid('w17a', k.signed('answer', 'Answer'), 200, 66, 'mint', { d: 30, fs: 25 }), { on: 0 }, 'w17z', [2600, '45% 28%']);
    s += w.ar('M288,200 H322', [334, 200], { on: 2, wait: '@looks' }, NAVY) + w.txt(450, 208, 'Stored answers', { on: 2, wait: '@stored' }, { a: 'middle', s: w.bold }) + w.tag('Cache', 450, 312, { on: 0, off: '3@same' }) + w.tag('Reader, question, version', 450, 312, { on: 3, now: ['3@same'], wait: '@same' }) + part('<path d="M560,164 H924" stroke="' + GREEN + '" stroke-width="2.6"/><path d="M-6,-8 L6,0 L-6,8" transform="translate(930 164)" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' + text(740, 150, 'all the same', { a: 'middle', s: w.bold }), KP({ on: 3, wait: '@uses' }));
    s += w.ar('M560,232 H596', [608, 232], { on: 4, wait: '@searches' }, NAVY) + w.block(616, 204, 132, 56, 'Search', d.LOC[0], d.LOC[1], { on: 4, now: ['4@searches'], wait: '@searches' }, 'find') + w.ar('M756,232 H770', [782, 232], { on: 4, wait: '@model' }, NAVY) + w.block(790, 204, 126, 56, 'Model', d.GIT[0], d.GIT[1], { on: 4, now: ['4@model'], wait: '@model' }, 'llm') + w.txt(1072, 262, 'stored with its source', { on: 4, wait: '@stores' }, { a: 'middle', c: 'k' });
    s += part('<rect class="sheet" x="96" y="352" width="1088" height="222" rx="14"/>' + text(124, 394, 'Your turn: a small test for your own bot', B), KP({ on: 5, wait: 0 })) + [['Ask a question', 5, '@ask'], ['Change the page, and ask again', 5, '@change'], ['The old answer comes back? Add the three checks', 6, '@old']].map(function (q, i) { return d.num(140, 436 + i * 46, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 444 + i * 46, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('w17g', false, [[0, G]]); v.move('w17q', false, [[0, n > 1 ? Q : GONE]]); v.move('w17a', false, [[0, n > 2 ? A : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { v.move('w17q', true, v.slide(Q, L(2, '@question', 0), 640, -160)); v.glow('w17gr', true, L(2, '@looks', 0), 1300); } }, 3: function (mv) { rest(3); if (mv) v.move('w17a', true, v.slide(A, L(3, '@answer', 0), 640, -220)); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
