/* Steps 11 to 20 */
(function () {
  var k = KIT, S = k.S, t = k.w6, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KP = t.KP, at = t.at, SAM = k.CAST.Sam;
  var rect = function (x, y, w, h, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="11"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/>', KP(o)); };

  // step 11: a change costs time
  S[11] = function () {
    var s = '', X = 520, W = 664;
    s += part('<rect class="hl" x="89" y="111" width="354" height="174" rx="15"/><rect class="sheet" x="96" y="118" width="340" height="160" rx="10"/>' + text(120, 158, 'Price of the first run', t.B) + '<text x="266" y="232" text-anchor="middle" style="font-size:42px;font-weight:700">about $0.16</text>', KP({ on: 0, now: ['1@price'] })) + t.tag(266, 316, 'small', { on: 1, now: ['1@rarely'], wait: '@rarely' });
    s += t.paper(X, 118, W, 318, 'Time after a change of the model', RED, { on: 2, now: ['2@time'], wait: '@time' });
    s += t.plain(X + 26, 222, 'each chunk again', { on: 3, wait: '@every' }) + Array.from({ length: 24 }, function (_, i) { return part('<rect x="' + (X + 250 + (i % 12) * 32) + '" y="' + (200 + Math.floor(i / 12) * 38) + '" width="26" height="32" rx="4" fill="' + t.BOT[0] + '" stroke="' + t.BOT[1] + '" stroke-width="1.5"/>', KP({ on: 3, wait: L(3, '@embed') + i * 55 })); }).join('');
    s += t.go('M' + (X + 440) + ',282 V308', [X + 440, 322], { on: 3, wait: '@then' }, NAVY, 90) + t.plain(X + 26, 368, 'the index again', { on: 3, wait: '@index' }) + t.block(X + 250, 330, 378, 60, 'search index', t.USER, { on: 3, now: ['3@index'], wait: '@build' });
    s += part('<rect class="sheet" x="96" y="478" width="520" height="66" rx="10"/>' + text(120, 519, 'What does the first run cost?'), KP({ on: 4, wait: '@ask' })) + t.mark(604, 480, 'bad', { on: 4, wait: '@first' }) + part('<rect class="hl" x="657" y="471" width="534" height="80" rx="14"/><rect class="sheet" x="664" y="478" width="520" height="66" rx="10"/>' + text(688, 519, 'What does a change cost?', t.B), KP({ on: 5, now: ['5@change'], wait: '@ask' })) + t.mark(1172, 480, 'ok', { on: 5, wait: '@change' });
    return { s: s };
  };

  // step 12: the length of a vector
  S[12] = function () {
    var s = '', x0 = 420, u = 764 / 3072;
    s += t.block(96, 122, 230, 50, 'three words', t.USER, { on: 0, now: ['2@words'] }) + part('<rect x="96" y="190" width="230" height="86" rx="8" fill="' + t.USER[0] + '" stroke="' + t.USER[1] + '" stroke-width="1.6"/><path d="M116,212 H306 M116,232 H290 M116,252 H240" stroke="#8DA3C4" stroke-width="7" stroke-linecap="round"/>', KP({ on: 0 })) + t.note(96, 302, 'three paragraphs', { on: 0 });
    s += t.go('M336,147 H394', [408, 147], { on: 2, wait: '@gives' }) + t.go('M336,233 H394', [408, 233], { on: 2, wait: '@gives' }) + rect(x0, 127, 768 * u, 40, t.BOT, { on: 2, now: ['1@fixed', '2@numbers'], wait: '@gives' }) + rect(x0, 213, 768 * u, 40, t.BOT, { on: 2, now: ['2@numbers'], wait: '@gives' }) + t.plain(x0 + 768 * u + 18, 155, '768 numbers', { on: 2, wait: '@seven' }) + t.plain(x0 + 768 * u + 18, 241, '768 numbers', { on: 2, wait: '@seven' });
    s += t.ghost(x0, 127, 768 * u, 40, { on: 0 }, 6) + t.ghost(x0, 213, 768 * u, 40, { on: 0 }, 6) + t.ghost(x0, 338, 764, 40, { on: 0 }, 6) + t.say(96, 366, 'Large OpenAI model', { on: 0, now: ['3@large'] }) + rect(x0, 338, 764, 40, t.USER, { on: 3, now: ['3@three'], wait: '@gives' }) + t.plain(x0 + 382, 366, '3,072 numbers', { on: 3, wait: '@three' }, 'middle');
    s += t.tag(0, 420, 'finer meaning, not always better', { on: 4, now: ['4@finer'], wait: '@finer' }, { left: x0 });
    s += t.paper(96, 466, 1088, 150, 'Space in Postgres for one million vectors', '#5E86B0', { on: 5, now: ['5@space'], wait: '@take' }) + t.plain(122, 574, '768 numbers', { on: 6, wait: '@million' }) + rect(x0, 548, 3.1 / 6.2 * 500, 38, t.BOT, { on: 6, now: ['6@three'], wait: '@three' }) + t.plain(x0 + 268, 575, 'about 3.1 GB', { on: 6, wait: '@gigabytes' });
    return { s: s };
  };

  // step 13: the limit of the index
  S[13] = function () {
    var s = '', x0 = 96, u = 1088 / 3072, lx = x0 + 2000 * u;
    s += t.say(x0, 150, 'Default model: 768', { on: 0 }) + rect(x0, 166, 768 * u, 46, t.BOT, { on: 0 }) + t.say(x0, 262, 'Large model: 3,072', { on: 0 }) + rect(x0, 278, 1088, 46, t.USER, { on: 0, now: ['3@large'] });
    s += part('<path d="M' + lx + ',146 V350" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6"/>', KP({ on: 1, wait: '@limit' })) + t.tag(lx, 126, 'Limit of the index: 2,000', { on: 1, now: ['1@limit', '2@two'], wait: '@limit' });
    s += t.mark(x0 + 768 * u + 28, 189, 'ok', { on: 2, wait: '@stops' }) + rect(lx, 278, x0 + 1088 - lx, 46, t.DATA, { on: 3, now: ['3@fit'], wait: '@vector' }) + t.mark(1172, 266, 'bad', { on: 3, wait: '@fit' }) + t.plain((lx + 1184) / 2, 309, 'too long', { on: 3, wait: '@fit' }, 'middle');
    s += t.ghost(96, 390, 520, 94, { on: 0, off: '4@ask' }) + t.ghost(664, 390, 520, 94, { on: 0, off: '4@store' }) + t.card(96, 390, 520, ['Way 1: ask for fewer numbers', 'the setting <tspan style="font-weight:650">dimensions</tspan> of OpenAI'], { on: 4, now: ['4@fewer'], wait: '@ask' }, GREEN) + t.card(664, 390, 520, ['Way 2: half the space for each', '<tspan style="font-weight:650">halfvec</tspan>: up to 4,000 numbers'], { on: 4, now: ['4@half'], wait: '@store' }, GREEN);
    s += t.tag(640, 556, 'First the limit, then the model', { on: 5, now: ['5@check'], wait: '@check' });
    return { s: '<g transform="translate(0,42)">' + s + '</g>' };
  };

  // step 14: cut the vector
  S[14] = function () {
    var s = '', N = 24, w = 40, g = 45.3, x0 = 96, i, sh = function (i) { var a = Math.max(.08, 1 - i / 17); return 'rgb(' + [44, 66, 115].map(function (c) { return Math.round(c + (236 - c) * (1 - a)); }).join(',') + ')'; };
    s += t.say(x0, 156, 'One vector of 768 numbers', { on: 0 });
    for (i = 0; i < N; i++) s += part('<rect x="' + (x0 + i * g) + '" y="190" width="' + w + '" height="70" rx="6" fill="#E6EBF3" stroke="#B9C1D0" stroke-width="1.4"/>', KP({ on: 0, off: '2@useful' })) + part('<rect x="' + (x0 + i * g) + '" y="190" width="' + w + '" height="70" rx="6" fill="' + sh(i) + '" stroke="#8793AC" stroke-width="1.2"/>', KP({ on: 2, off: i > 7 ? '3@cut' : 99, wait: L(2, '@useful') + i * 25 }));
    for (i = 8; i < N; i++) s += part('<rect x="' + (x0 + i * g) + '" y="190" width="' + w + '" height="70" rx="6" fill="none" stroke="#C3CAD8" stroke-width="1.4" stroke-dasharray="5 5"/>', KP({ on: 3, wait: '@cut' }));
    s += t.tag(0, 142, 'only if it was trained for this', { on: 1, now: ['1@trained'], wait: '@trained' }, { right: 1184 });
    s += part('<path d="M96,276 v12 H453 v-12" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>', KP({ on: 2, wait: '@first' })) + t.tag(274, 318, 'the most useful meaning', { on: 2, now: ['2@meaning'], wait: '@first' });
    s += part('<path d="M456,166 V300" stroke="' + RED + '" stroke-width="3.4" stroke-dasharray="8 6"/>', KP({ on: 3, wait: '@cut' })) + t.tag(0, 318, 'the rest goes away', { on: 3, now: ['3@rest'], wait: '@cut' }, { left: 490 });
    s += t.card(96, 402, 520, ['Space', '256 numbers in place of 768'], { on: 4, now: ['4@space'], wait: '@save' }, GREEN) + t.card(664, 402, 520, ['Precision', 'a little less'], { on: 4, now: ['4@precision'], wait: '@lose' }, RED);
    s += t.note(96, 540, 'This works with nomic-embed-text, down to 64 numbers', { on: 4, wait: '@precision' });
    return { s: s };
  };

  // step 15: the length of the arrow
  S[15] = function () {
    var s = '', c = [340, 372], q = 214, d = 40, X = 660, W = 524, e = t.tip(c[0], c[1], q, d), e2 = t.tip(c[0], c[1], q, d, .6);
    s += t.plot(c[0], c[1], q, { on: 0 }) + t.vec(c[0], c[1], q, d, 1, NAVY, { on: 0, off: '3@shorter' });
    s += t.card(X, 118, W, ['Before the cut', 'length 1: the arrow reaches the circle'], { on: 2, now: ['2@one'], off: 99, wait: '@length' }, '#5E86B0');
    s += t.vec(c[0], c[1], q, d, .6, RED, { on: 3, off: '7@arrow', wait: '@shorter' }) + t.card(X, 238, W, ['After the cut', 'too short: do not compare its scores'], { on: 3, now: ['3@shorter'], wait: '@after' }, RED);
    s += part('<rect class="hl" x="' + (X - 6) + '" y="352" width="' + (W + 12) + '" height="106" rx="14"/><rect class="sheet" x="' + X + '" y="358" width="' + W + '" height="94" rx="10"/>' + text(X + W / 2, 414, 'vector ÷ its length', { a: 'middle', s: 'font-size:30px;font-weight:650' }), KP({ on: 5, now: ['5@divide'], wait: '@divide' })) + t.tag(0, 496, 'to normalize', { on: 6, now: ['6@normalizing'], wait: '@called' }, { left: X });
    s += t.vec(c[0], c[1], q, d, 1, GREEN, { on: 7, wait: '@arrow' }) + t.card(X, 536, W, ['After the division', 'the same direction, and length 1 again'], { on: 7, now: ['7@one'], wait: '@direction' }, GREEN);
    s += t.tag(0, 618, 'the circle: length 1', { on: 2, wait: '@one' }, { left: 96 });
    return { s: s };
  };

  // step 16: normalize each vector
  S[16] = function () {
    var s = '', c = [[262, 330], [640, 330], [1018, 330]], nm = ['Chunks', 'Each question', 'After a cut'], W = [['1@chunks', '@chunks', 1], ['1@question', '@question', 1], ['2@cut', '@cut', 2]], A = [[24, 58, 100], [40], [20, 75]], C = ['#7FA287', NAVY, RED];
    c.forEach(function (p, i) {
      var on = i ? W[i][2] : 0;
      s += t.plot(p[0], p[1], 130, { on: on, wait: W[i][1] }) + t.tag(p[0], 164, nm[i], { on: on, now: [W[i][0]], wait: W[i][1] });
      A[i].forEach(function (d) { if (i === 2) s += t.vec(p[0], p[1], 130, d, .6, RED, { on: 2, off: '2@normalize', wait: '@cut' }) + t.vec(p[0], p[1], 130, d, 1, GREEN, { on: 2, wait: '@normalize' }); else s += t.vec(p[0], p[1], 130, d, 1, C[i], { on: on, wait: W[i][1] }); });
    });
    s += t.code(330, 492, 620, 'Normalize again', [['v = v / np.linalg.norm(v)', 2, '@normalize', ['2@normalize']]], { on: 2, wait: '@normalize' });
    s += t.tag(0, 536, 'costs almost nothing', { on: 1, now: ['1@nothing'], off: 2, wait: '@nothing' }, { left: 516 });
    return { s: s };
  };

  // step 17: the check list
  S[17] = function () {
    var s = '', X = 96, W = 540, r = [['Where can the private data go?', 2, '@private'], ['Do the chunks fit into the model?', 3, '@chunks'], ['Does it know the languages?', 3, '@languages'], ['Two or three candidates', 4, '@candidates'], ['Test with 20 to 50 own questions', 6, '@tests']], TX = 690;
    s += t.paper(X, 112, W, 380, 'Choose a model', '#5E86B0', { on: 0, now: ['1@model'] }) + r.map(function (q, i) { var y = 212 + i * 58; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="52" rx="8"/>' + text(X + 72, y, q[0]), KP({ on: q[1], wait: q[2], now: [q[1] + q[2]] })) + t.mark(X + 42, y - 8, 'ok', { on: q[1], wait: L(q[1], q[2]) + 500 }); }).join('');
    s += t.card(TX, 118, 494, ['Public ranking (MTEB)', 'only a hint'], { on: 4, now: ['4@ranking', '5@hint'], wait: '@ranking' }, RED);
    s += t.paper(TX, 252, 494, 240, 'One question of his own', '#7FA287', { on: 6, now: ['6@questions'], wait: '@questions' }) + t.person(TX + 247, 290, 2, k.CAST.Sam, { on: 0, off: '4@ranking', now: ['1@sam', '2@he'] }) + t.tag(TX + 247, 430, 'Sam', { on: 0, off: '4@ranking', now: ['1@sam', '2@he'] }) + t.ghost(TX, 118, 494, 94, { on: 0, off: '4@ranking' }) + t.plain(TX + 26, 352, 'the top 5 chunks', { on: 7, wait: '@question' }) + [0, 1, 2, 3, 4].map(function (i) { return part('<rect x="' + (TX + 26 + i * 88) + '" y="376" width="76" height="64" rx="8" fill="' + (i === 1 ? t.BOT[0] : '#fff') + '" stroke="' + (i === 1 ? GREEN : '#B9C1D0') + '" stroke-width="' + (i === 1 ? 2.4 : 1.4) + '"/>' + text(TX + 64 + i * 88, 416, String(i + 1), { a: 'middle' }), KP({ on: 7, wait: L(7, '@checks') + i * 120 })); }).join('') + t.mark(TX + 190, 378, 'ok', { on: 7, wait: '@right' });
    s += t.tag(TX + 247, 540, 'Is the right chunk in the top 5?', { on: 7, now: ['7@right'], wait: '@right' });
    return { s: s };
  };

  // step 18: one place
  S[18] = function () {
    var s = '', X = 380, W = 520;
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="' + (W + 14) + '" height="374" rx="18"/>' + k.win(X, 112, W, 360, 'Vector store', 'data', '#F6EBE7'), KP({ on: 0, now: [] }));
    s += [0, 1, 2].map(function (i) { return part('<rect x="' + (X + 24) + '" y="' + (378 + i * 28) + '" width="' + (W - 48) + '" height="20" rx="5" fill="' + t.BOT[0] + '" stroke="' + t.BOT[1] + '" stroke-width="1.2"/>', KP({ on: 0 })); }).join('');
    s += part('<rect class="hl" x="' + (X + 18) + '" y="176" width="' + (W - 36) + '" height="184" rx="14"/><rect x="' + (X + 24) + '" y="182" width="' + (W - 48) + '" height="172" rx="10" fill="#fff" stroke="' + t.RULE[1] + '" stroke-width="2"/>', KP({ on: 1, now: ['1@name', '2@place', '4@choice'], wait: '@stores' }));
    s += part(k.mono(X + 44, 226, 'nomic-embed-text'), KP({ on: 1, wait: '@name' })) + t.note(X + W - 44, 226, 'the model', { on: 1, wait: '@model' }, 'end') + part(k.mono(X + 44, 276, 'search_document:'), KP({ on: 1, wait: '@labels' })) + part(k.mono(X + 44, 326, 'search_query:'), KP({ on: 1, wait: '@labels' })) + t.note(X + W - 44, 276, 'for chunks', { on: 1, wait: '@labels' }, 'end') + t.note(X + W - 44, 326, 'for questions', { on: 1, wait: '@labels' }, 'end');
    s += t.block(96, 220, 200, 84, 'Pages', t.BOT, { on: 0, now: ['2@sides'] }) + t.block(984, 220, 200, 84, 'Questions', t.USER, { on: 0, now: ['2@sides', '3@questions'] });
    s += t.go('M' + (X + 14) + ',262 H318', [304, 262], { on: 2, wait: '@read' }, NAVY, 180) + t.go('M' + (X + W - 14) + ',262 H962', [976, 262], { on: 2, wait: '@read' });
    s += t.tag(0, 350, 'cannot change alone', { on: 3, now: ['3@change'], wait: '@change' }, { right: 1184 });
    s += t.tag(640, 540, 'Test it with your questions, write it in one place', { on: 4, now: ['4@place'], wait: '@choose' });
    return { s: s };
  };

  // step 19: the results
  S[19] = function () {
    var s = t.model(230, 190, .8, 'n19a', { on: 0, now: ['1@questions'] }, 'Model B') + t.model(230, 450, .8, 'n19b', { on: 0, now: ['1@pages'] }, 'Model A'), X = 460, W = 724, r = [['Questions and pages', 'two different models', 1, '@failed', RED], ['Model and labels', 'the same on both sides', 2, '@labels', GREEN], ['A new model', 'embed everything again', 3, '@model', RED], ['Long vectors', 'check the limit of the index', 4, '@limit', NAVY], ['After each cut', 'normalize', 5, '@cut', NAVY]];
    s += part(text(230, 588, 'Two models do not mix', { a: 'middle', s: t.bold }), KP({ on: 1, wait: '@different' })) + t.mark(230, 336, 'bad', { on: 1, wait: '@different' });
    r.forEach(function (q, i) { s += t.ghost(X, 112 + i * 98, W, 80); });
    r.forEach(function (q, i) { var y = 112 + i * 98; s += part('<rect class="hl" x="' + (X - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="94" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="80" rx="10"/><path d="M' + X + ',' + (y + 12) + ' v56" stroke="' + q[4] + '" stroke-width="5" stroke-linecap="round"/>' + text(X + 26, y + 49, q[0], t.B) + text(X + 320, y + 49, q[1]), KP({ on: q[2], wait: q[3], now: [q[2] + q[3]] })); });
    return { s: s };
  };

  // step 20: the task
  S[20] = function () {
    var s = '', G = { x: 250, y: 400, f: 2.2 }, a = at(G, 6, 21);
    s += part(draw('Figure', a[0], a[1] + 20, 2.2, Object.assign({ sit: 1, pose: 'type', flip: 1 }, SAM)), KP({ on: 0 })) + k.solid(draw('Desk', G.x, G.y, 2.2), KP({ on: 0 }));
    s += t.code(470, 118, 714, 'Terminal', [['uv run python embed_compare.py', 0, 0, ['1@task', '2@run']]], { on: 0 });
    s += t.paper(470, 286, 714, 178, 'The scores of the pairs', '#5E86B0', { on: 0, now: ['2@scores'] }) + t.row(470, 380, 714, 'With the labels', 'first run', { on: 2, wait: '@remove' }) + t.row(470, 430, 714, 'Without the labels', 'second run', { on: 2, now: ['2@again'], wait: '@run' });
    s += t.tag(0, 520, 'How do the scores move?', { on: 2, now: ['2@move'], wait: '@see' }, { left: 470 });
    return { s: s };
  };
})();
