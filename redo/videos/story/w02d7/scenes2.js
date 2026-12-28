/* Steps 9 to 16: the lost rule, its repair with a test, the two answers, numbers to remember, when to use the path, the seven functions, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var mix = t.mix;
  var CLS = ['#DCE5F4', '#8DA3C4'], SAND = ['#F0EDE6', '#C9C2B4'], GRN = ['#E3EFE3', '#7FA487'], EDGE = '#8DA3C4';

  // step 10: thirty turns (history_growth.py), and the line of the window
  S[10] = function () {
    var s = '', X = 186, BY = 520, F = 380 / 9550, g = 32, i, h, n;
    s += w.txt(96, 128, 'Tokens that each turn sends', { on: 0, now: ['1@sends'] }, B) + part('<path d="M' + X + ',' + BY + ' H' + (X + 30 * g) + '" stroke="#8793AC" stroke-width="2"/>', KP({ on: 0 }));
    for (i = 0; i < 30; i++) { n = 560 + 310 * i; h = n * F; s += part('<rect x="' + (X + i * g + 3) + '" y="' + (BY - h) + '" width="' + (g - 7) + '" height="' + h + '" rx="3" fill="' + (i < 12 ? '#A9B5CD' : '#D9A698') + '"/>', KP(i ? { on: 3, now: [], wait: L(3, '@adds') + i * 90 } : { on: 1, now: ['2@first'], wait: '@bot' })); }
    [[0, 'Turn 1'], [12, 'Turn 13'], [29, 'Turn 30']].forEach(function (q, j) { s += part(text(X + q[0] * g + 16, BY + 30, q[1], { a: 'middle' }), KP({ on: [1, 4, 3][j], now: j === 1 ? ['4@thirteen'] : [], wait: ['@bot', '@thirteen', '@answer'][j] })); });
    s += t.duo(230, 200, 560, 'The model remembers nothing', 'So the whole chat goes out again', { on: 1, off: 3, now: ['1@nothing', '1@whole'], wait: '@remembers' }, '#8DA3C4', 0, { on: 1, off: 3, wait: '@whole' });
    s += part(text(X - 6, BY - 40, '560', { s: w.bold }), KP({ on: 2, off: '3@adds', wait: '@five' })) + part(label(0, 250, '+310 for each turn', null, { left: 230 }), { on: 3, now: ['3@three'], wait: '@three' }) + part(text(X + 29 * g + 30, BY - 392, '9,550', { a: 'end', s: w.bold }), KP({ on: 3, wait: '@answer' }));
    s += part('<path d="M' + (X - 14) + ',' + (BY - 4096 * F) + ' H' + (X + 30 * g + 6) + '" stroke="' + BAD + '" stroke-width="3" stroke-dasharray="9 6"/>', KP({ on: 4, now: ['4@window'], wait: '@larger' })) + w.txt(96, BY - 4096 * F - 14, 'Window: 4,096', { on: 4, wait: '@window' }, w.BAD);
    s += w.block(96, 578, 230, 50, 'The rules', '#F6E9E3', '#C79C8C', { on: 5, now: ['5@rules'], wait: '@cuts' }, 'prompt') + part('<path d="M108,603 H314" stroke="' + BAD + '" stroke-width="3"/>', KP({ on: 5, wait: '@start' })) + w.block(338, 578, 420, 50, 'The chat and the question', SAND[0], SAND[1], { on: 5, wait: '@cuts' }, 'message') + w.txt(784, 611, 'The model never got the rule', { on: 6, now: ['6@never'], wait: '@model' }, w.BAD);
    return { s: s };
  };

  // step 11: the function, before and after, the test
  S[11] = function () {
    k.dir = 'support';
    var s = '', X = 96, W = 802, Y = 104, R = 928, ln = function (i, h, o) { return w.src(X + 12, Y + 80 + i * 40, W - 24, i + 1, h, o); }, i, n = 24, F = 300 / 9717;
    s += w.ide(X, Y, W, 312, 'fit.py', { on: 0, now: ['1@function'] }) + ln(0, C.k('def') + ' ' + C.f('fit') + '(messages, budget):', { on: 1, now: ['1@runs'], wait: '@function' }) + ln(1, '    rules, chat = messages[' + C.n('0') + '], messages[' + C.n('1') + ':]', { on: 2, now: ['2@rules'], wait: '@rules' }) + ln(2, '    ' + C.k('while') + ' ' + C.f('len') + '(chat) > ' + C.n('1') + ' ' + C.k('and') + ' ' + C.f('count') + '([rules] + chat) > budget:', { on: 3, now: ['3@long'], wait: '@while' }) + ln(3, '        chat = chat[' + C.n('1') + ':]', { on: 3, now: ['3@oldest'], wait: '@removes' }) + ln(4, '    ' + C.k('return') + ' [rules] + chat', { on: 3, now: [], wait: '@message' });
    s += w.term(X, 440, W, 160, 'Terminal', { on: 4, now: ['4@tests'], wait: '@tests' }) + w.typ('ty11', X + 12, 512, W - 24, '$ uv run pytest tests/test_fit.py', { on: 4, now: [], wait: '@tests' }, L(4, '@tests') + 500, 45) + w.cmd(X + 12, 554, W - 24, '2 passed', { on: 6, now: ['6@pass'], wait: '@pass' });
    // the window as a box of glass: the rules stay on top, and the oldest messages fall out
    var v = k.studio, P = { x: 1054, y: 264, rx: -6, ry: -12 }, GH = 296, Z = 40, B11 = [['r', 'Rules', 'violet'], ['1', 'Message 1', 'sand'], ['2', 'Message 2', 'sand'], ['3', 'Message 3', 'sand'], ['4', 'Message 4', 'sand'], ['q', 'Question', 'sky']], at = function (s) { return v.on(P, { x: 0, y: -GH / 2 + 36 + s * 46, z: -14 }); }, FL = [[985, 458, 0], [1126, 458, 0], [1055, 502, 0]], fl = function (i) { return { x: FL[i][0], y: FL[i][1], z: 30, rx: -10, rz: FL[i][2], s: .72 }; }, w3 = L(3, '@removes', 0), RM = v.on(P, { x: 0, y: -GH / 2 + 36 + 4 * 46, z: -14 });
    var list = [{ id: 'g11w', at: function () { return P; } }, { id: 'g11a', at: function (n) { return n > 4 && RM; }, m: { 5: function () { return v.drop(RM, L(5, '@room', 200), 600, 110); } } }];
    B11.forEach(function (b, i) { var gone = i > 0 && i < 4, up = i > 3 ? i - 3 + 0 : i, m = {};
      if (i === 0 || i === 5) m[2] = function () { var p = at(i), a = L(2, i ? '@newest' : '@rules', 100); return [[0, p], [a, p, v.IO], [a + 280, mix(p, { z: p.z + 44 }), v.IO], [a + 700, p]]; };
      if (gone) m[3] = function () { return t.goes(at(i), w3 + (i - 1) * 560); };
      if (i > 3) m[3] = function () { return [[0, at(i)], [w3 + 1900, at(i), v.IO], [w3 + 2500, at(up)]]; };
      list.push({ id: 'g11' + b[0], at: function (n) { return gone ? n < 3 && at(i) : at(n > 2 ? up : i); }, m: m });
      if (gone) list.push({ id: 'g11x' + i, at: function (n) { return n > 2 && fl(i - 1); }, m: { 3: function () { var a = w3 + (i - 1) * 560; return t.comes(at(i), a, v.fall(at(i), fl(i - 1), 0, 900).slice(1).map(function (q) { return [q[0] + a + 140, q[1], q[2]]; })); } } });
    });
    s += v.scene(v.glass('g11w', 216, GH, '', { d: 60, r: 22, e: 7 }) + B11.map(function (b, i) { var g = i === 0 ? 'prompt' : i === 5 ? 'question' : 'message'; return v.solid('g11' + b[0], k.signed(g, b[1], 24), 178, Z, b[2], { d: 34, fs: 22, r: 10 }) + (i > 0 && i < 4 ? v.solid('g11x' + i, k.signed('message', b[1], 20), 188, Z, 'slate', { d: 34, fs: 29, r: 10 }) : ''); }).join('') + v.solid('g11a', '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:4px"><svg width="28" height="28" viewBox="-12 -12 24 24" style="overflow:visible">' + k.known('answer', 0, 0, 24) + '</svg>Room for reply</span>', 178, 84, 'mint', { d: 34, fs: 22, r: 10 }), { on: 0 }, 'g11', [2200, '80% 30%']);
    s += w.txt(R, 566, 'Before', { on: 4, wait: '@ten' }, { c: 'k' }) + w.txt(1158, 566, '9,717 tokens', { on: 4, now: ['4@ten'], wait: '@ten' }, { a: 'end', s: w.bold }) + w.txt(R, 602, 'After', { on: 5, wait: '@three' }, { c: 'k' }) + w.txt(1158, 602, '3,270 tokens', { on: 5, now: ['5@three'], wait: '@three' }, { a: 'end', s: w.G.s });
    s += w.ok(R + 12, 634, { on: 6, wait: '@closes' }) + w.txt(R + 38, 642, 'Ticket 2 is closed', { on: 6, now: ['6@closes'], wait: '@closes' }, w.G);
    return k.typed({ s: s, dy: -6, go: t.act(6, list) }, 6);
  };

  // step 12: real runs of temperature_test.py
  S[12] = function () {
    var s = '', X = 96, W = 1088, ln = function (y, h, o) { return w.cmd(X + 12, y, W - 24, h, o); }, T0 = 'Don’t forget your credit card bill is due this Friday!', T1 = ['Don’t forget your credit card bill is due this Friday!', 'Don’t forget to send your credit card bill by Friday so you avoid any …', 'Hey, remember your credit card bill comes due this Friday!'];
    s += t.duo(X, 104, 532, 'Temperature', 'A setting for the chances', { on: 0, now: ['2@temperature'] }, NAVY, 0, { on: 1, wait: '@chances' }) + t.duo(X + 556, 104, 532, 'Low value', 'The best token wins almost each time', { on: 3, now: ['3@low'], wait: '@low' }, EDGE, 0, { on: 3, wait: '@best' });
    s += t.duo(X, 224, W, 'Ticket 3: the same question, two answers', 'So the fault is at the pick', { on: 1, off: 4, now: ['1@ticket', '1@pick'], wait: '@ticket' }, BAD, 0, { on: 1, off: 4, wait: '@pick' });
    s += w.term(X, 224, W, 182, 'Three runs at temperature 0', { on: 4, now: ['4@zero'], wait: 450 }) + [0, 1, 2].map(function (i) { return ln(294 + i * 38, (i + 1) + '. ' + T0, { on: 4, now: ['4@one'], wait: L(4, '@three') + i * 300 }); }).join('') + part(label(0, 246, 'One answer', null, { right: 1160 }), { on: 4, now: ['4@one'], wait: '@answer' });
    s += w.term(X, 430, W, 172, 'Three runs at temperature 1.5', { on: 5, now: ['5@higher'], wait: 0 }) + T1.map(function (h, i) { return ln(500 + i * 38, (i + 1) + '. ' + h, { on: 5, now: ['5@different'], wait: L(5, '@gets') + i * 300 }); }).join('') + part(label(0, 452, 'Three answers', null, { right: 1160 }), { on: 5, now: ['5@three'], wait: '@different' });
    s += w.txt(1184, 636, 'Ticket 3: a low value', { on: 6, now: ['6@low'], wait: '@low' }, { a: 'end', s: w.G.s }) + w.txt(706, 636, 'Some hosted models do not accept it', { on: 6, wait: '@some' }, { a: 'middle' }) + w.note(X, 640, 'Real runs (qwen3.5:4b), one line shortened', { on: 4, wait: '@answer' });
    return { s: s };
  };

  // step 13: four numbers, and one example
  S[13] = function () {
    var s = '', X = 96, W = 1088, Y = 104, H = 66, y = function (i) { return Y + i * H + H / 2 + 4; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (4 * H + 8) + '" rx="12"/>', KP({ on: 0 }));
    [['One token in English', 'About 4 characters', 2, '@token', '@four'], ['A small window', 'About 4,000 tokens', 3, '@small', '@four'], ['A large hosted window', 'About 1 million tokens', 3, '@large', '@million'], ['A small hosted model', '$0.10 for 1 million input tokens', 4, '@model', '@ten']].forEach(function (r, i) {
      if (i) s += part('<path d="M' + (X + 24) + ',' + (y(i) - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += t.num(X + 40, y(i), i + 1, { on: 1, now: [], wait: i * 200 }) + part('<rect class="hl" x="' + (X + 64) + '" y="' + (y(i) - 26) + '" width="' + (W - 80) + '" height="52" rx="8"/>' + text(X + 76, y(i) + 8, r[0]), KP({ on: 1, now: [r[2] + r[3]], wait: 200 + i * 200 })) + w.txt(560, y(i) + 8, r[1], { on: r[2], now: [], wait: r[4] }, B);
    });
    s += w.txt(X, 424, 'One example', { on: 5, wait: 0 }, B);
    [['4,000 characters', '@characters'], ['1,000 tokens', '@one'], ['Fits everywhere', '@fits']].forEach(function (q, i) { var x = X + i * 376; s += w.block(x, 446, 336, 72, q[0], i === 2 ? GRN[0] : CLS[0], i === 2 ? GRN[1] : CLS[1], { on: 5, now: ['5' + q[1]], wait: q[1] }) + (i ? w.ar('M' + (x - 34) + ',482 H' + (x - 20), [x - 9, 482], { on: 5, wait: q[1] }) : ''); });
    s += t.duo(X, 546, W, 'Only an estimate', 'Count the real tokens before you promise a budget', { on: 6, now: ['6@estimate'], wait: '@estimate' }, BAD, 0, { on: 6, wait: '@count' });
    return { s: s, dy: 4 };
  };

  // step 14: three questions from top to bottom, and the best choice at the right
  S[14] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Does the log show an error?', 'For example, status 400', 'Yes', 'Read the error', 'It often names the fault', 2, 3, '@error', '@read', '@names', GREEN],
      ['Is a company fact wrong?', 'Or the model does not know it', 'Yes', 'Give it the right page', 'No setting can add a fact', 4, 5, '@known', '@give', '@setting', GREEN],
      ['Is only the result strange?', 'The cost or the answer', 'Yes', 'Use the path', 'Find the stop, then measure', 6, 7, '@cost', '@use', '@stop', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 15: seven empty functions, and two bars of the study
  S[15] = function () {
    k.dir = 'support';
    var s = '', X = 96, W = 560, Y = 104, R = 700, RW = 484, FN = [['count_tokens', '1'], ['cost', '1'], ['notes_that_fit', '2'], ['attention', '3'], ['softmax', '4'], ['top_p', '5'], ['cosine', '']];
    s += w.ide(X, Y, W, 344, 'rebuild.py', { on: 2, now: ['2@file'], wait: 0 }) + FN.map(function (f, i) { var o = { on: 2, now: i < 2 ? ['3@write'] : [], wait: L(2, '@seven') + i * 160 }; return w.src(X + 12, Y + 80 + i * 40, W - 24, i + 1, C.k('def') + ' ' + C.f(f[0]) + '(…): ...', o); }).join('');
    s += t.duo(X, 104, W, 'Three tickets are closed', 'The next one comes soon', { on: 1, off: 2, now: ['1@tickets'], wait: '@three' }, GREEN, 0, { on: 1, off: 2, wait: '@next' });
    s += w.term(X, 464, W, 170, 'Terminal', { on: 3, now: ['3@script'], wait: '@memory' }) + w.typ('ty15', X + 12, 532, W - 24, '$ uv run python check_rebuild.py', { on: 3, now: [], wait: '@memory' }, L(3, '@memory') + 250, 44) + w.cmd(X + 12, 568, W - 24, '<tspan fill="#FFA39A">WRONG  notes_that_fit</tspan>', { on: 3, now: [], wait: '@tells' }) + w.cmd(X + 12, 604, W - 24, '2 of 7 ok', { on: 3, now: [], wait: L(3, '@tells') + 300 });
    s += t.duo(R, 104, RW, 'By heart', 'The next ticket comes with no notes', { on: 0, now: ['1@learn'] }, NAVY, 0, { on: 1, wait: '@notes' });
    s += w.txt(R, 262, 'Questions of all stops, mixed', { on: 4, now: ['4@mixed'], wait: '@questions' }, B) + ['Price?', 'Rule?', 'Answer?', 'Speed?'].map(function (q, i) { return w.block(R + i * 122, 282, 112, 52, q, i % 2 ? SAND[0] : CLS[0], i % 2 ? SAND[1] : CLS[1], { on: 4, now: [], wait: L(4, '@questions') + i * 200 }); }).join('');
    s += w.txt(R, 402, 'A later test, in one study', { on: 5, now: [], wait: '@study' }, B) + [['Mixed', 63, '@mixed', 5, NAVY], ['One kind', 20, '@one', 6, '#A9B5CD']].map(function (q, i) { var y = 450 + i * 62; return part(text(R, y + 8, q[0]) + '<rect x="' + (R + 110) + '" y="' + (y - 21) + '" width="' + q[1] * 4.6 + '" height="42" rx="6" fill="' + q[4] + '"/>' + text(R + 124 + q[1] * 4.6, y + 8, q[1] + '%', B), KP({ on: q[3], now: [q[3] + q[2]], wait: q[2] })); }).join('') + w.note(R, 580, 'Rohrer and Taylor, 2007', { on: 5, wait: '@study' });
    return k.typed({ s: s }, 6);
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Log the token counts', 'They show the cost and a cut', 2, '@write', '@cost'],
      ['Name the stop first', 'Then you know the script', 3, '@name', '@script'],
      ['Test with a long chat', 'A short one never fills the window', 4, '@test', '@short'],
      ['Use the tokenizer of your model', 'Each one cuts in its own way', 5, '@tokenizer', '@each']]],
      ['Do not', '#F6E9E3', [
      ['Count words for a budget', 'The price counts tokens', 6, '@count', '@price'],
      ['Blame the model first', 'It answers only from the window', 7, '@blame', '@window'],
      ['Change two things at one time', 'You do not know what helped', 8, '@change', '@know']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 17: the path with the three tickets at their stops, and the task
  S[17] = function () {
    var s = '', Y = 112, v = k.studio, A = 96, TY = 424, KEY = [['2@tokens'], ['2@window'], ['3@attention'], ['3@scores'], ['3@picked']];
    s += v.scene(t.stops3('g17p'), { on: 0 }, 'g17', [2600, '50% 25%']);
    [[0, 'Ticket 1', 'The cost', '@cost'], [1, 'Ticket 2', 'The lost rule', '@lost'], [4, 'Ticket 3', 'Two answers', '@answers']].forEach(function (q, i) { var x = t.sx(q[0]); s += w.ar('M' + (x + 96) + ',286 V228', [x + 96, 214], { on: 4, wait: q[3] }, BAD, { a: -90 }) + t.duo(x, 292, 192, q[1], q[2], { on: 4, now: ['4' + q[3]], wait: q[3] }, BAD); });
    s += t.duo(560, 292, 380, 'Name the stop first', 'Then measure', { on: 1, now: [], wait: 200 }, GREEN, w.G, { on: 1, wait: 700 });
    s += part(k.paper(A, TY, 1088, 206, 'Your turn: one strange answer of your own', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Name the stop', 'From one to five', 6, '@name', '@stop'], ['Count the tokens', 'Of that call', 6, '@count', '@call'], ['Write two functions', 'On the page, no notes', 7, '@write', '@notes']].forEach(function (q, i) { var x = A + 26 + i * 354; s += t.num(x + 16, TY + 104, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 112, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 152, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 6, go: t.act(7, KEY.map(function (q, i) { var p = t.stopAt(i, Y + 48), m = {}; m[+q[0][0]] = function () { return t.hop(p, L(+q[0][0], q[0].slice(1), 100)); }; return { id: 'g17p' + i, at: function () { return p; }, m: m }; })) };
  };
})();
