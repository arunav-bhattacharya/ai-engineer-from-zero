/* Steps 10 to 16: the score, the check against a reader, two kinds of eval, the order of the work, when to use it, dos and don'ts, the whole picture */
(function () {
  var k = KIT, w4 = k.work, v = k.studio, C = k.tokd, bold = 'font-weight:650', S = k.S, t = k.h7, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, OL = k.CAST.Olivia;
  var R = t.HOME = { x: 336, y: 392, f: 1.62 }, G = { s: 'font-weight:650;fill:#4C7A57' }, BAD = { s: 'font-weight:650;fill:#8E4636' };
  var PPL = [{ top: '#93AB90', topD: '#748D72', hair: '#8A5A36', cut: 'pony' }, { top: '#D9C7AC', topD: '#B9A582', hair: '#2B2E3B', cut: 'crop', skin: '#8A5F47', skinD: '#744D38' }, { top: '#B98D8A', topD: '#99706D', hair: '#4A3A33', cut: 'bob' }, { top: '#8DA3C4', topD: '#6E86AB', hair: '#8C9099', cut: 'short', wears: 'shirt' }, { top: '#A99BBF', topD: '#84749B', hair: '#C2A27E', cut: 'long' }];
  // Olivia at her desk at home
  t.olivia = function (now, kind) { var d = [R.x - 6, R.y + 6]; return t.pic('Study', R.x, R.y, R.f, { on: 0 }) + part(k.halo(d[0], d[1], 100, 48) + draw('WorkDesk', d[0], d[1], 1.7, { kind: kind || 'laptop', who: OL, full: 1 }), KP({ on: 0, now: now })) + t.tag('Olivia', R.x, 612, { on: 0, now: now }); };

  // step 10: two real scores, and one question that shows the reason
  S[10] = function () {
    var s = '', X = 330, U = 720 / 63, bar = function (y, n, m, b, w, c) { return w4.txt(96, y + 30, n, { on: 1, wait: '@script' }, t.B) + part('<rect x="' + X + '" y="' + y + '" width="720" height="44" rx="8" fill="#EEF0F4"/>', KP({ on: 1, wait: '@script' })) + part('<rect x="' + X + '" y="' + y + '" width="' + Math.round(m * U) + '" height="44" rx="8" fill="' + c + '"/>', KP({ on: b, wait: w })) + w4.txt(1184, y + 30, m + ' of 63', { on: b, wait: w }, { a: 'end', s: 'font-weight:650' }); };
    s += w4.txt(96, 134, '21 questions, three times each: 63 answers', { on: 0, now: [] }, { c: 'k' }) + bar(158, 'Old prompt', 60, 2, '@sixty', '#8DA3C4') + bar(222, 'Friendly prompt', 46, 3, '@forty', RED) + part(label(0, 306, 'The number before the merge', null, { left: 96 }), { on: 4, now: ['4@number'], wait: '@number' }) + w4.note(1184, 312, 'Real runs of qwen3.5:4b', { on: 2, wait: '@sixty' }, 'end');
    s += w4.card(96, 350, 1088, ['Who won the 1998 football World Cup?', 'The help pages say nothing about it'], { on: 5, now: ['5@football'], wait: '@football' });
    s += w4.card(96, 462, 520, ['Old prompt', 'I don\'t know.'], { on: 6, now: ['6@old'], wait: '@old' }, GREEN) + w4.ok(580, 504, { on: 6, wait: '@know' }) + w4.card(664, 462, 520, ['Friendly prompt', 'However, Brazil won the World Cup ...'], { on: 6, now: ['6@friendly'], wait: '@friendly' }, k.BAD) + w4.no(1148, 504, { on: 6, wait: '@winner' });
    s += part(label(0, 598, 'The new prompt: back', null, { left: 664 }), { on: 7, now: ['7@back'], wait: '@back' }) + part(label(0, 598, 'The new sentence: merged', null, { left: 96 }), { on: 7, now: ['7@merges'], wait: '@merges' });
    return { s: s };
  };
  // step 11: two real answers. The check fails a right one and passes a wrong one
  S[11] = function () {
    var s = '', X = 96, W = 1088, Y = 108, cx = [900, 1090];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="418" rx="12"/><path d="M' + X + ',' + (Y + 56) + ' h' + W + '" stroke="#C9D3E6" stroke-width="2"/><path d="M' + (X + 24) + ',' + (Y + 236) + ' h' + (W - 48) + '" stroke="#E3E7EF" stroke-width="1.6"/>' + text(X + 28, Y + 38, 'Question and answer', t.B) + text(X + 560, Y + 38, 'It looks for', t.B) + text(cx[0], Y + 38, 'Script', { a: 'middle', s: bold }) + text(cx[1], Y + 38, 'Olivia', { a: 'middle', s: bold }), KP({ on: 0, now: [] }));
    [['I paid at 7 pm on my due date. Late?', 'No, your payment wasn\'t late.', '"not late"', 1, 0, 2, '@one', 2, '@words', 3, '@same', 3, '@fails', 3, '@right'], ['I paid 10 days late. On my credit report?', 'Yes, because being 10 days late does not', '"30"', 0, 1, 4, '@second', 5, '@contains', 5, '@one', 5, '@passes', 5, '@yes']].forEach(function (q, i) {
      var y = Y + 100 + i * 180;
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 28) + '" width="530" height="' + (i ? 126 : 92) + '" rx="12"/>' + text(X + 28, y, q[0], { c: 'k' }), KP({ on: q[5], now: [q[9] + q[10]], wait: q[6] })) + part(text(X + 28, y + 42, q[1], t.B) + (i ? text(X + 28, y + 76, 'meet the 30 or more day threshold ...', t.B) : ''), KP({ on: q[9], wait: q[10] }));
      s += w4.chip(X + 560, y + 32, 150, q[2], { on: q[7], now: [q[7] + q[8]], wait: q[8] }) + (q[3] ? w4.no : w4.ok)(cx[0], y + 32, { on: q[11], wait: q[12] }) + (q[4] ? w4.no : w4.ok)(cx[1], y + 32, { on: q[13], wait: q[14] });
    });
    s += part(label(0, 572, 'Allow more than one form', null, { left: X }), { on: 6, now: ['6@allow'], wait: '@allow' }) + w4.chip(426, 572, 420, '"not late" or "wasn\'t late"', { on: 6, now: ['6@fact'], wait: '@way' }) + part(label(0, 572, 'Read the answers', null, { right: 1184 }), { on: 6, now: ['6@read'], wait: '@read' }) + w4.note(X, 632, 'Real answers of qwen3.5:4b', { on: 0 });
    return { s: s };
  };
  // step 12: two boxes of glass. A hard question that always passes moves over; a fall on the right is the warning
  S[12] = function () {
    var s = '', T = { rx: -10, ry: -9 }, GA = Object.assign({ x: 356, y: 330 }, T), GB = Object.assign({ x: 924, y: 330 }, T), at = function (G, i) { return v.on(G, { x: -144 + (i % 3) * 144, y: -52 + Math.floor(i / 3) * 104, z: -16 }); }, th = [['u2a', [[0, GA]]], ['u2b', [[4, GB, 'slide', L(4, '@regression') - 400, 700]]]], html = v.glass('u2a', 468, 236, '', { d: 84, r: 24, e: 7 }) + v.glass('u2b', 468, 236, '', { d: 84, r: 24, e: 7 }), i, sb = function (id, c) { return v.solid(id, '', 122, 84, c, { d: 46, r: 13 }); }, up = L(5, '@passes'), mv5 = L(5, '@moves'), dr = L(6, '@lower');
    for (i = 0; i < 6; i++) { html += sb('u2h' + i, i < 2 ? 'mint' : 'white'); th.push(['u2h' + i, i === 0 ? [[2, at(GA, 0), 'drop', L(2, '@capability') + 300], [5, at(GB, 5), 'go', mv5 - 200, 1000]] : [[2, at(GA, i), 'drop', L(2, '@capability') + 300 + i * 110]].concat(i > 1 && i < 4 ? [[3, at(GA, i), 'hop', L(3, '@improve') + i * 90]] : [])]); }
    for (i = 0; i < 5; i++) { html += sb('u2o' + i, 'mint'); th.push(['u2o' + i, [[4, at(GB, i), 'drop', L(4, '@regression') + 300 + i * 110]].concat(i === 1 ? [[6, 0, 'cut', dr]] : [])]); }
    html += sb('u2x', 'clay'); th.push(['u2x', [[6, { x: 1000, y: 462, z: 70, rx: -10, ry: -9, s: .96 }, 'fall', dr, 950, at(GB, 1)]]]);
    s += w4.txt(122, 146, 'Capability eval', { on: 2, wait: '@capability' }, t.B) + w4.txt(122, 178, 'What it cannot do well yet', { on: 2, wait: '@cannot' }) + w4.txt(690, 146, 'Regression eval', { on: 4, wait: '@regression' }, t.B) + w4.txt(690, 178, 'What it did before', { on: 4, wait: '@before' }) + v.scene(html, { on: 0 }, 'u2c', k.cam3);
    s += part(label(0, 590, 'Low on purpose', null, { left: 96 }), { on: 3, now: ['3@low'], wait: '@low' }) + part(label(0, 590, 'Shows where to improve', null, { left: 312 }), { on: 3, now: ['3@improve'], wait: '@improve' }) + part(label(0, 590, 'Near 100 %', null, { left: 690 }), { on: 4, now: ['4@near'], wait: '@near' }) + part(label(0, 590, 'Lower: a warning', null, { left: 850 }), { on: 6, now: ['6@warning'], wait: '@warning' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 13: the order of the work
  S[13] = function () {
    var s = '', W = 344, X = [96, 468, 840], C3 = ['#8DA3C4', GREEN, '#84749B'];
    s += part('<path d="M96,150 H1160" stroke="#AEB8CB" stroke-width="3"/><path d="M0,0 L-15,-8 L-11,0 L-15,8 Z" transform="translate(1176 150)" fill="#8793AC"/>', KP({ on: 0 })) + w4.txt(96, 128, 'First day', { on: 0 }, t.B) + w4.txt(1180, 128, 'Much later', { on: 0 }, { a: 'end', s: bold });
    s += [[2, '@first'], [3, '@checks'], [5, '@judge']].map(function (q, i) { return part('<circle cx="' + (X[i] + 172) + '" cy="150" r="11" fill="' + C3[i] + '" stroke="#fff" stroke-width="3"/>', KP({ on: q[0], wait: q[1] })); }).join('');
    s += t.paper(X[0], 196, W, 310, 'Questions', C3[0], { on: 2, now: ['2@questions'], wait: '@first' }) + w4.txt(X[0] + 26, 300, '20 to 50 real questions', { on: 2, wait: '@twenty' }) + w4.txt(X[0] + 26, 346, 'With known answers', { on: 2, wait: '@known' });
    s += t.paper(X[1], 196, W, 310, 'Checks for fixed rules', C3[1], { on: 3, now: ['3@checks'], wait: '@checks' }) + w4.ok(X[1] + 40, 292, { on: 4, wait: '@names' }) + w4.txt(X[1] + 66, 300, 'It names its source', { on: 4, wait: '@names' }) + w4.ok(X[1] + 40, 338, { on: 4, wait: '@never' }) + w4.txt(X[1] + 66, 346, 'It never repeats', { on: 4, wait: '@never' }) + w4.txt(X[1] + 66, 380, 'a card number', { on: 4, wait: '@never' });
    s += t.paper(X[2], 196, W, 310, 'A judge', C3[2], { on: 5, now: ['5@judge'], wait: '@judge' }) + part('<rect class="hl" x="' + (X[2] + 122) + '" y="280" width="100" height="100" rx="22"/>' + k.known('judge', X[2] + 172, 330, 84), KP({ on: 5, now: ['5@model'], wait: '@second' })) + w4.txt(X[2] + 172, 430, 'A second model', { on: 5, wait: '@second' }, { a: 'middle' }) + w4.txt(X[2] + 172, 464, 'grades the answers', { on: 5, wait: '@grades' }, { a: 'middle' });
    s += part(label(0, 566, 'Only for a mistake that code cannot find', null, { right: 1184 }), { on: 6, now: ['6@mistake'], wait: '@mistake' });
    return { s: s };
  };
  S[14] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['chat', 'A help bot', '@help', 260], ['serve', 'A summary', '@summary', 640], ['mail', 'An email', '@email', 1020]].map(function (q, i) { return part(k.dev(q[0], q[3], 300, 1.4) + label(q[3], 400, q[1]), { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }); }).join('') + part(text(640, 190, 'Where a model writes text in your product', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Do you only try an idea?', 'On your own computer', 'A vibe check is fine', 'Nobody else gets the answers', 3, 4, '@try', '@computer', '@vibe', '@nobody', GREEN],
      ['Will other people use it?', 'Customers, or your team', 'Run the test set', 'Prompt, model or page changes', 5, 6, '@other', '@people', '@run', '@prompt', NAVY],
      ['Can it cost money or do harm?', 'A payment, a wrong rule', 'Run more trials', 'Expect it right each time', 7, 8, '@cost', '@money', '@run', '@expect', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, i ? 'Then also ask' : 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[15] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Run each question many times', 'One good answer can be luck', 2, '@run', 2, '@one'], ['Use messy questions', 'Real people type them', 3, '@messy', 3, '@real'],
      ['Add each wrong answer', 'From your customers', 4, '@add', 4, '@customers'], ['Read 20 to 50 answers', 'After each large change', 5, '@read', 5, '@change']]],
    ['Do not', '#F6E9E3', [
      ['Test only what you know', 'These questions pass by design', 6, '@test', 6, '@heart'], ['Compare the full text', 'Check the one fact', 7, '@compare', 7, '@text'],
      ['Merge when an old question fails', 'First find the reason', 8, '@merge', 8, '@fails'], ['Trust a score that nobody reads', 'The check can be wrong', 9, '@trust', 9, '@nobody']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 16: the tray of questions as a gate before the merge
  S[16] = function () {
    var s = '', G = { x: 640, y: 296, rx: -10, ry: -8 }, th = [['u9g', [[0, G]]]], html = v.glass('u9g', 640, 214, '', { d: 76, r: 24, e: 7 }), i, at = function (i, z) { return v.on(G, { x: -246 + (i % 7) * 82, y: -62 + Math.floor(i / 7) * 62, z: z || -16 }); }, a2 = L(2, '@asks'), BADI = 9, f = L(3, '@fails'), r = L(4, '@repair');
    for (i = 0; i < 21; i++) { html += v.solid('u9w' + i, '', 70, 52, 'white', { d: 32, r: 10 }); th.push(['u9w' + i, [[0, at(i)], [2, 0, 'cut', a2 + i * 70]]]); if (i !== BADI) { html += v.solid('u9m' + i, '', 70, 52, 'mint', { d: 32, r: 10 }); th.push(['u9m' + i, [[2, at(i), 'in', a2 + i * 70]]]); } }
    html += v.solid('u9b', '', 70, 52, 'sky', { d: 32, r: 10 }) + v.solid('u9x', '9 pm?', 70, 52, 'clay', { d: 32, r: 10, fs: 22 }) + v.solid('u9n', '9 pm?', 70, 52, 'mint', { d: 32, r: 10, fs: 22 });
    th.push(['u9b', [[2, at(BADI), 'in', a2 + BADI * 70], [3, 0, 'cut', f]]], ['u9x', [[3, at(BADI, 60), 'go', f, 500, at(BADI)], [4, 0, 'cut', r + 200]]], ['u9n', [[4, at(BADI), 'go', r + 200, 700, at(BADI, 60)]]]);
    s += v.scene(html, { on: 0 }, 'u9c', k.cam3) + w4.block(80, 262, 196, 64, 'New prompt', '#DCE5F4', '#8DA3C4', { on: 2, now: ['2@change'], wait: '@change' }, 'prompt') + w4.ar('M284,294 H294', [306, 294], { on: 2, wait: '@asks' }) + w4.ar('M978,294 H998', [1012, 294], { on: 3, wait: '@live' }) + w4.block(1024, 262, 160, 64, 'Stopped', '#F4E2DD', RED, { on: 3, off: '4@now', now: ['3@live'], wait: '@live' }) + w4.block(1024, 262, 160, 64, 'Merged', '#E6EFE6', GREEN, { on: 4, now: ['4@merge'], wait: '@now' }, 'merge');
    s += part(label(640, 456, 'Each question again'), { on: 2, off: 3, now: ['2@again'], wait: '@again' }) + part(label(640, 456, 'One old question fails'), { on: 3, off: 4, now: ['3@old'], wait: '@old' }) + part(label(640, 456, 'All right'), { on: 4, now: ['4@complete'], wait: '@complete' });
    [['Collect ten questions', 'Run each one three times', 5, '@collect', '@run'], ['Read all thirty answers', 'Next to the text it found', 6, '@read', '@next'], ['Write one note for each', 'Fine, or what was wrong', 7, '@write', '@fine']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 512, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',559 H' + (x - 18), [x - 5, 559], { on: q[2], wait: q[3] }); });
    return { s: s, dy: 6, go: k.d3(7, th) };
  };
})();
