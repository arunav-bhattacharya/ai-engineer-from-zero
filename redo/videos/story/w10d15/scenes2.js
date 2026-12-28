/* Steps 9 to 16: each call, the pages, the large model, tokens or dollars, the table, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.q1, w4 = k.work, v = k.studio, F = k.tokd, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, BLUE = t.BLUE, bold = t.bold, L = k.when;
  // step 9: three calls for one question. Each tray holds the same large block again
  S[9] = function () {
    var s = '', T = { rx: -10, ry: -8 }, Y = [204, 338, 472], AT = [[3, '@first', '@pages'], [4, '@second', '@everything'], [5, '@third', '@everything']], N = ['1,208', '1,375', '1,451'], html = '', th = [];
    AT.forEach(function (q, r) { var P = Object.assign({ x: 640, y: Y[r] }, T), j; html += v.glass('c9g' + r, 800, 108, '', { d: 66, r: 22, e: 7 }) + v.solid('c9p' + r, k.signed('document', 'Question and all help pages', 30), 480, 66, 'sand', { d: 44, fs: 27, r: 14 }); th.push(['c9g' + r, [[q[0], P, 'slide', L(q[0], q[1]) - 200, 600]]], ['c9p' + r, [[q[0], v.on(P, { x: -138, y: 0, z: -10 }), 'drop', L(q[0], q[2])]]]);
      for (j = 0; j < r; j++) { html += v.solid('c9d' + r + j, 'Data', 108, 66, 'violet', { d: 44, fs: 27, r: 14 }); th.push(['c9d' + r + j, [[q[0], v.on(P, { x: 176 + j * 122, y: 0, z: -10 }), 'drop', r === 1 ? L(4, '@data') : L(5, '@everything') + 300 + j * 200]]]); }
      s += w4.txt(96, Y[r] + 8, 'Call ' + (r + 1), { on: q[0], wait: q[1] }, B) + part(text(1184, Y[r] + 10, N[r], { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: q[0], wait: L(q[0], q[2]) + 500 })); });
    // sentences 1 and 2: one question, one answer, and three calls between them
    s += v.scene(v.solid('c9q', k.signed('question', 'One question', 34), 260, 110, 'sky', { d: 54, fs: 31, r: 20 }) + v.solid('c9a', k.signed('answer', 'One answer', 34), 260, 110, 'mint', { d: 54, fs: 31, r: 20 }) + [0, 1, 2].map(function (i) { return v.solid('c9k' + i, 'Call ' + (i + 1), 200, 72, 'violet', { d: 44, fs: 27, r: 15 }); }).join(''), { on: 0, off: 3 }, 'c9s1', k.cam3) + part(label(1010, 410, 'Many tokens'), { on: 1, off: 3, now: ['1@tokens'], wait: '@tokens' });
    th.push(['c9q', [[1, Object.assign({ x: 270, y: 320 }, T), 'drop', 250]]], ['c9a', [[1, Object.assign({ x: 1010, y: 320 }, T), 'drop', L(1, '@answer') - 200]]]);
    [0, 1, 2].forEach(function (i) { th.push(['c9k' + i, [[2, Object.assign({ x: 640, y: 222 + i * 98 }, T), 'drop', L(2, '@calls') + i * 420]]]); });
    s += w4.txt(1184, 122, 'Tokens that it reads', { on: 3, wait: '@reads' }, { a: 'end', c: 'k' }) + v.scene(html, { on: 0 }, 'c9s', k.cam3) + part(label(0, 126, 'One question, more than one call', null, { left: 96 }), { on: 2, off: 3, now: ['2@once'], wait: '@calls' }) + part(label(0, 582, 'Each page costs you three times', null, { left: 96 }), { on: 6, now: ['6@three'], wait: '@page' }) + w4.note(1184, 590, 'One real try of the messy question', { on: 3, wait: '@reads' }, 'end');
    return { s: s, go: k.d3(6, th) };
  };
  // step 10: with and without the pages: nearly the same right answers, less than half of the tokens
  S[10] = function () {
    var s = '', T = { rx: -10, ry: -8 }, Y = [188, 386], N = [22, 21], html = '', th = [], z = 560 / 3403, w = L(3, '@twenty');
    [0, 1].forEach(function (r) { var P = Object.assign({ x: 680, y: Y[r] }, T), i, b = r ? 2 : 0; html += v.glass('u0g' + r, 690, 88, '', { d: 56, r: 20, e: 7 }); th.push(['u0g' + r, [[b, P].concat(r ? ['slide', L(2, '@runs') - 200, 600] : [])]]);
      for (i = 0; i < 30; i++) { var I = v.on(P, { x: -319 + i * 22, y: 0, z: -12 }), ok = i < N[r]; html += v.solid('u0x' + r + i, '', 17, 52, ok ? 'mint' : 'clay', { d: 24, r: 6 }); if (r) html += v.solid('u0w' + i, '', 17, 52, 'sky', { d: 24, r: 6 }); th.push(['u0x' + r + i, [r ? [3, I, 'in', w + i * 24 - 40] : [0, I]]]); if (r) th.push(['u0w' + i, [[2, I, 'drop', L(2, '@thirty') + i * 18, 460], [3, 0, 'cut', w + i * 24]]]); } });
    // sentence 1: the prompt without its pages. The pages leave the tray, and only the question stays
    var Q0 = Object.assign({ x: 680, y: Y[1] }, T);
    html += v.solid('u0q', k.signed('question', 'Question', 30), 190, 60, 'sky', { d: 44, fs: 27, r: 14 }) + v.solid('u0h', k.signed('document', 'All help pages', 30), 420, 60, 'sand', { d: 44, fs: 27, r: 14 });
    th[th.findIndex(function (q) { return q[0] === 'u0g1'; })][1] = [[0, Q0]];
    th.push(['u0q', [[0, v.on(Q0, { x: -224, y: 0, z: -10 })], [2, 0, 'cut', L(2, '@runs') - 100]]], ['u0h', [[0, v.on(Q0, { x: 104, y: 0, z: -10 })], [1, Object.assign({}, T, { x: 830, y: 500, z: 0 }), 'go', L(1, '@takes'), 900], [2, 0, 'cut', L(2, '@runs') - 100]]]);
    s += [['With all pages', '22 of 30', 0, 0, 3403, '3,403', '#8793AC'], ['Without pages', '21 of 30', 3, '@twenty', 1385, '1,385', '#5B9B6E']].map(function (q, r) { return w4.txt(96, Y[r] + 8, q[0], { on: r ? 1 : 0, wait: r ? '@takes' : 0 }, B) + part(text(1184, Y[r] + 10, q[1], { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: q[2], wait: q[3] })) + part('<rect x="310" y="' + (Y[r] + 62) + '" width="' + q[4] * z + '" height="40" rx="10" fill="' + q[6] + '"/>' + text(310 + q[4] * z + 18, Y[r] + 91, q[5] + ' tokens', B), KP({ on: r ? 4 : 0, wait: r ? '@half' : 0 })); }).join('');
    s += v.scene(html, { on: 0 }, 'u0s', k.cam3) + part(label(0, 540, 'Less than half for one right answer', null, { left: 310 }), { on: 4, now: ['4@half'], wait: '@half' }) + part(label(0, 596, 'Test again after each cut', null, { left: 310 }), { on: 5, now: ['5@test'], wait: '@test' }) + w4.note(1184, 604, 'Real runs of qwen3.5:4b', { on: 0 }, 'end');
    return { s: s, go: k.d3(5, th) };
  };
  // step 11: the messy question on two models, and the tokens for one right answer
  S[11] = function () {
    var s = '', T = { rx: -10, ry: -8 }, Y = [208, 332], N = [1, 6], html = '', th = [], z = 640 / 13320, at = [3, 5], w = [L(3, '@one'), L(5, '@needs')];
    [0, 1].forEach(function (r) { var P = Object.assign({ x: 690, y: Y[r] }, T), i; html += v.glass('m1g' + r, 540, 96, '', { d: 60, r: 20, e: 7 }); th.push(['m1g' + r, [[1, P, 'slide', r ? L(1, '@large') : 100, 600]]]);
      for (i = 0; i < 10; i++) { var I = v.on(P, { x: -230 + i * 51, y: 0, z: -12 }); 
        // sentences 1 and 2: the simple question, all right on both models
        html += v.solid('m1u' + r + i, '', 42, 56, 'sky', { d: 30, r: 10 }) + v.solid('m1s' + r + i, '', 42, 56, 'mint', { d: 30, r: 10 });
        th.push(['m1u' + r + i, [[1, I, 'drop', L(1, '@questions') + r * 200 + i * 40, 480], [2, 0, 'cut', L(2, '@right') + r * 200 + i * 45]]], ['m1s' + r + i, [[2, I, 'in', L(2, '@right') + r * 200 + i * 45 - 40], [3, 0, 'cut', L(3, '@messy') - 100]]]);
        html += v.solid('m1w' + r + i, '', 42, 56, 'sky', { d: 30, r: 10 }) + v.solid('m1x' + r + i, '', 42, 56, i < N[r] ? 'mint' : 'clay', { d: 30, r: 10 }); th.push(['m1w' + r + i, [[3, I, 'drop', L(3, '@messy') + 100 + i * 40, 480], [at[r], 0, 'cut', w[r] + i * 45]]], ['m1x' + r + i, [[at[r], I, 'in', w[r] + i * 45 - 40]]]); } });
    s += [['Small model', '1 or 2 of 10', '13,320', 13320, 4, '@thirteen', '#C4604A'], ['Large model', '6 of 10', '3,462', 3462, 5, '@three', NAVY]].map(function (q, r) { var y = 440 + r * 62; return w4.txt(96, Y[r] - 4, q[0], { on: 1, wait: r ? '@large' : 0 }, B) + w4.txt(96, Y[r] + 30, 'Simple: 10 of 10', { on: 3, wait: '@messy' }, { c: 'k' }) + part(text(1184, Y[r] + 10, '10 of 10', { a: 'end', s: 'font-size:26px;font-weight:700' }), KP({ on: 2, off: '3@messy', wait: '@right' })) + part(text(1184, Y[r] + 10, q[1], { a: 'end', s: 'font-size:26px;font-weight:700' }), KP({ on: at[r], wait: r ? '@needs' : '@one' })) + w4.txt(96, y + 30, q[0], { on: q[4], wait: q[5] }) + part('<rect x="290" y="' + y + '" width="' + q[3] * z + '" height="44" rx="10" fill="' + q[6] + '"/>' + text(290 + q[3] * z + 18, y + 31, q[2] + ' tokens', B), KP({ on: q[4], wait: q[5] })); }).join('');
    // where the 13,320 comes from: the tokens of all ten tries, and one of them is right
    s += part(text(308, 471, 'All tokens of ten tries ÷ 1 right answer', { s: 'fill:#fff' }), KP({ on: 4, wait: '@thirteen' }));
    s += v.scene(html, { on: 0 }, 'm1s', k.cam3) + part(label(0, 126, 'The simple question', null, { left: 430 }), { on: 2, off: '3@messy', now: ['2@simple'], wait: '@simple' }) + part(label(0, 126, 'The messy question', null, { left: 430 }), { on: 3, now: ['3@messy'], wait: '@messy' }) + part(label(0, 594, 'In tokens, the small model loses', null, { left: 96 }), { on: 6, now: ['6@loses'], wait: '@loses' }) + w4.note(1184, 602, 'Real runs, the middle of three tests', { on: 4, wait: '@thirteen' }, 'end');
    return { s: s, go: k.d3(6, th) };
  };
  // step 12: 4 times the tokens against 20 times the price, then the customers with a wrong answer
  S[12] = function () {
    var s = '', T = { rx: -10, ry: -10 }, html = '', th = [], i, at = function (x, y) { return Object.assign({ x: x, y: y }, T); };
    for (i = 0; i < 4; i++) { html += v.solid('w2a' + i, '', 58, 58, 'sky', { d: 46, r: 12 }); th.push(['w2a' + i, [[2, at(380 + i * 72, 206), 'drop', L(2, '@four') + i * 110]]]); }
    for (i = 0; i < 20; i++) { html += v.solid('w2b' + i, '', 58, 58, 'sand', { d: 46, r: 12 }); th.push(['w2b' + i, [[3, at(380 + (i % 10) * 72, 320 + Math.floor(i / 10) * 72), 'drop', L(3, '@twenty') + i * 50, 480]]]); }
    s += v.scene(html, { on: 0 }, 'w2s', k.cam3) + part(label(0, 126, 'Tokens, or dollars?', null, { left: 96 }), { on: 1, now: ['1@dollars'], wait: '@dollars' });
    s += [['Small model', '4 times the tokens', 206, 2, '@small', '@four'], ['Large model', '20 times the price', 356, 3, '@token', '@twenty']].map(function (q) { return w4.txt(96, q[2] - 6, q[0], { on: q[3], wait: q[4] }, B) + w4.txt(96, q[2] + 28, q[1], { on: q[3], wait: q[5] }, { c: 'k' }); }).join('');
    // the two sums: the tokens of the messy question, and the example prices for one million tokens that a model reads
    s += [['13,320', 104, 720, '@four'], ['3,462', 92, 868, '@four'], ['about 4', 104, 1004, '@four']].map(function (q, i) { return part((i ? text(q[2] - 22, 215, i === 1 ? '÷' : '=', { a: 'middle', s: bold + ';font-size:26px' }) : '') + k.nums.chip(q[2], 206, q[1], q[0], ['#C4604A', NAVY, '#4B7BD0'][i], 42), KP({ on: 2, wait: [L(2, '@needs'), L(2, '@needs') + 250, L(2, '@four') + 300][i] })); }).join('') + w4.txt(380, 452, 'Price for one million tokens: $2.00 ÷ $0.10 = 20', { on: 3, wait: '@costs' }, B);
    s += k.duo(96, 190, 530, 'In tokens', 'The small model loses', { on: 1, off: 2, now: [], wait: 0 }, RED) + k.duo(654, 190, 530, 'In dollars', 'Which model wins?', { on: 1, off: 2, now: ['1@dollars'], wait: '@dollars' }, NAVY);
    s += k.duo(96, 482, 530, 'In dollars, the small model wins', 'Four is less than twenty', { on: 4, now: ['4@wins', '5@price'], wait: '@less' }, GREEN, 0, { on: 4, wait: '@less' }) + k.duo(654, 482, 530, '8 or 9 of 10 answers are wrong', 'Each one can cost a call to support', { on: 6, now: ['6@wrong'], wait: '@eight' }, RED, 0, { on: 6, wait: '@call' }) + w4.note(96, 612, 'Example prices: Haiku 5.5 for the small one, Sonnet 5.5 for the large one', { on: 3, wait: '@prices' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 13: the comment with the table, and the router as the decision
  S[13] = function () {
    var s = '', X = 96, W = 640, c = [122, 330, 548], T = { rx: -10, ry: -12 }, html = v.solid('r3r', k.signed('router', 'Router', 32), 168, 150, 'violet', { d: 80, fs: 29, r: 16 }) + v.solid('r3a', k.signed('llm', 'Small', 32), 170, 84, 'sky', { d: 60, fs: 30, r: 16 }) + v.solid('r3b', k.signed('llm', 'Large', 32), 170, 84, 'blue', { d: 60, fs: 30, r: 16 }), th = [['r3r', [[4, Object.assign({ x: 846, y: 290 }, T), 'drop', L(4, '@router')]]], ['r3a', [[2, Object.assign({ x: 1078, y: 200 }, T), 'drop', L(2, '@small')]]], ['r3b', [[3, Object.assign({ x: 1078, y: 380 }, T), 'drop', L(3, '@large')]]]];
    s += w4.pr(X, 108, W, 330, 'Cheaper model', 58, { on: 0, now: ['1@pull'] }) + ['Right answers', 'Small', 'Large'].map(function (q, i) { return w4.txt(c[i], 206, q, { on: 1, wait: '@table' }, { c: 'k' }); }).join('') + [['Simple', '10 of 10', '10 of 10', 2, '@simple', '2@simple'], ['Messy', '1 to 2 of 10', '1 to 7 of 10', 3, '@messy', '3@messy'], ['Price for 1,000', '$0.18 to $0.20', '$3.02 to $3.33', 5, '@numbers', '5@lowest']].map(function (q, i) { var y = 262 + i * 56; return part(k.hi(X + 12, y - 8, W - 24) + [0, 1, 2].map(function (j) { return text(c[j], y, q[j], j ? {} : B); }).join(''), KP({ on: 1, now: [q[5]], wait: L(1, '@table') + i * 200 })); }).join('');
    s += v.scene(html, { on: 0 }, 'r3s', k.cam3) + w4.ar('M936,262 C958,262 940,200 966,200', [980, 200], { on: 4, wait: '@sends' }, NAVY) + w4.ar('M936,316 C958,316 940,380 966,380', [980, 380], { on: 4, wait: '@sends' }, NAVY) + part(label(1078, 126, 'Simple questions'), { on: 2, now: ['2@simple'], wait: '@simple' }) + part(label(1078, 456, 'Messy questions'), { on: 3, now: ['3@messy'], wait: '@messy' });
    s += k.duo(X, 494, 530, 'Not one model or the other', 'A router: each question to the right one', { on: 4, now: ['4@router'], wait: '@model' }, NAVY, 0, { on: 4, wait: '@router' }) + k.duo(654, 494, 530, 'Three tests, not one', 'The lowest and the highest number', { on: 5, now: ['5@three'], wait: '@test' }, GREEN, 0, { on: 5, wait: '@lowest' }) + w4.note(X, 624, 'Real runs without the pages. Dollars for 1,000 right answers of all three questions', { on: 1, wait: '@table' }) + w4.note(1184, 624, 'Messy in the middle test: 1 and 6 of 10', { on: 3, wait: '@messy' }, 'end');
    return { s: s, dy: -4, go: k.d3(5, th) };
  };
  S[14] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['llm', 'A new model', '@model', 260], ['prompt', 'A new prompt', '@prompt', 640], ['document', 'Other documents', '@documents', 1020]].map(function (q, i) { return part(k.known(q[0], q[3], 290, 128) + label(q[3], 400, q[1]), { on: 1, off: 2, now: ['1' + q[2]], wait: q[2] }); }).join('') + part(text(640, 190, 'Before you change one of these', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Can code see the right answer?', 'An amount, a word, a state', 'Write the check first', 'Then test with real questions', 3, 4, '@code', '@right', '@write', '@test', GREEN],
      ['Do you pay for tokens?', 'An API with a price', 'Compare in dollars', 'With the prices of today', 5, 6, '@pay', '@token', '@compare', '@prices', NAVY],
      ['Can a wrong answer harm?', 'Money, health, trust', 'Right answers first', 'The price comes second', 7, 8, '@wrong', '@harm', '@right', '@price', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: 2, now: [r[4]], wait: (L(2, '@three') + i * 250) }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: 2, wait: (L(2, '@three') + i * 250) + 200 });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'Then ask', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[15] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Count each try', 'Also the failed ones', 2, '@count', 2, '@failed'], ['Each kind of question alone', 'Simple, messy, no answer', 3, '@look', 3, '@alone'],
      ['Test three times', 'The numbers move', 4, '@run', 4, '@three'], ['Read the failed answers', 'A check can be too strict', 5, '@read', 5, '@check']]],
    ['Do not', '#F6E9E3', [
      ['Compare only token prices', 'You pay for wrong tries too', 6, '@compare', 6, '@token'], ['Leave out the failed tries', 'They are in the bill', 7, '@leave', 7, '@failed'],
      ['Trust one single run', 'It can be luck', 8, '@trust', 8, '@run'], ['Cut without a new test', 'A question can need the page', 9, '@cut', 9, '@test']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? c[2][0][2] : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? c[2][0][2] : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 16: the scale of the opening: ten tries of the messy question on the left, the one right answer on the right
  S[16] = function () {
    var s = '', G = { x: 640, y: 250, rx: -10, ry: -10 }, c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, i, html = v.solid('z6b', '', 700, 18, 'white', { d: 40, r: 9 }) + v.solid('z6t', '', 30, 190, 'slate', { d: 30, r: 10 }) + v.solid('z6f', '', 260, 22, 'slate', { d: 130, r: 11 }) + v.solid('z6l', '', 380, 18, 'slate', { d: 120, r: 9 }) + v.solid('z6r', '', 300, 18, 'slate', { d: 120, r: 9 }) + v.solid('z6o', 'Right', 150, 70, 'mint', { d: 80, fs: 32, r: 14 }), th = [['z6b', [[0, c(0, -70)]]], ['z6t', [[0, c(0, 30, -30)]]], ['z6f', [[0, c(0, 134)]]], ['z6l', [[0, c(-330, 74)]]], ['z6r', [[0, c(330, 74)]]], ['z6o', [[3, c(330, 28), 'drop', L(3, '@right')]]]];
    [-1, 1].forEach(function (q, j) { html += v.solid('z6h' + j, '', 8, 130, 'slate', { d: 8, r: 4 }); th.push(['z6h' + j, [[0, c(q * 330, 2, -90)]]]); });
    for (i = 0; i < 6; i++) { html += v.solid('z6c' + i, 'Try', 104, 40, i ? 'clay' : 'mint', { d: 70, fs: 24, r: 11 }); th.push(['z6c' + i, [[2, c(-446 + (i % 3) * 116, 43 - Math.floor(i / 3) * 42), 'drop', L(2, '@all') + i * 160, 560]]]); }
    s += v.scene(html, { on: 0 }, 'z6s', k.cam3) + part(label(640, 126, 'The cheap model'), { on: 1, now: ['1@cheap'], wait: '@cheap' }) + part(label(0, 126, 'All tries', null, { left: 96 }), { on: 2, now: ['2@count'], wait: '@all' }) + part(label(0, 126, 'The price of one right answer', null, { right: 1184 }), { on: 3, now: ['3@price'], wait: '@know' }) + part(label(640, 440, 'And the harm of a wrong one'), { on: 4, now: ['4@harm'], wait: '@harm' });
    [['Three questions', 'And a check for each one', 5, '@take', '@check'], ['Ten times each', 'Add up all the tokens', 6, '@run', '@add'], ['Change one thing', 'And compare', 7, '@change', '@compare']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 500, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',547 H' + (x - 18), [x - 5, 547], { on: q[2], wait: q[3] }); });
    return { s: s, go: k.d3(7, th) };
  };
})();
