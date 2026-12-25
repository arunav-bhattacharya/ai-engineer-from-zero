/* Steps 9 to 16: the groups, the issue, the two repairs, the new count, the dangerous answer, when and how much, the rules, the whole picture. */
(function () {
  var S = KIT.S, k = KIT, t = k.r7, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, C = k.tokd, big = t.big;

  // step 10: thirteen notes, four groups, and the output of the count script (tally.py of the page, with the labels of this run)
  S[10] = function () {
    var s = '', X = 96, W = 490, R = 616, RW = 568, G = [['Wrong help text', 5, 2, '@five', '@wrong'], ['No help text, answer invented', 4, 3, '@four', '@invented'], ['Right text, used badly', 3, 4, '@three', '@badly'], ['Dangerous advice', 1, 5, '@one', '@dangerous']], n = 0;
    s += part('<rect class="sheet" x="' + R + '" y="112" width="' + RW + '" height="330" rx="12"/>' + text(R + 28, 156, '13 notes', B), KP({ on: 0, off: '6@script', now: ['1@notes'] }));
    G.forEach(function (g, i) {
      var y = 112 + i * 116, c = '', j, q;
      for (j = 0; j < g[1]; j++) { c += k.cell(X + 46 + j * 50, y + 66, 'bad', 38); q = n++; s += part(k.cell(R + 70 + (q * 5 % 13 % 5) * 106, 212 + Math.floor(q * 5 % 13 / 5) * 84, 'bad', 52), KP({ on: 0, off: g[2] + g[3] })); }
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="110" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="98" rx="10"/>' + text(X + 26, y + 34, g[0], B) + c + '<text x="' + (X + W - 40) + '" y="' + (y + 66) + '" text-anchor="middle" style="font-size:40px;font-weight:650">' + g[1] + '</text>', KP({ on: g[2], now: [g[2] + g[4]], wait: g[3] }));
    });
    s += t.term(R, 112, RW, 330, 'Terminal', { on: 6, now: [], wait: '@script' });
    ['$ uv run python evals/tally.py', '30 reviewed, 13 failed (43%)', '', '  n  share  running  category', '  5    38%      38%  wrong help text', '  4    31%      69%  no help text, invented', '  3    23%      92%  right text, used badly', '  1     8%     100%  dangerous advice'].forEach(function (l, i) { if (l) s += t.cmd(R + 10, 178 + i * 33, RW - 20, l, { on: 6, now: i === 4 ? ['6@counts'] : [], wait: L(6, i ? '@counts' : '@script') + 200 + i * 90 }); });
    var row = function (y, m, c, w) { var a = ''; for (var i = 0; i < m; i++) a += '<rect x="' + (R + i * w) + '" y="' + y + '" width="' + (w - 7) + '" height="40" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>'; return a; };
    s += part(row(474, 6, ['#DCE5F4', '#6E86AB'], 48), KP({ on: 7, wait: '@four' })) + t.ltag('4 to 8 groups', 930, 494, { on: 7, now: ['7@enough'], wait: '@eight' }) + part(row(536, 20, ['#F1F3F7', '#C3CAD8'], 14.4), KP({ on: 7, wait: '@twenty' })) + t.ltag('20: too many', 930, 556, { on: 7, now: ['7@twenty'], wait: '@twenty' });
    s += t.note(X, 612, 'Real run: qwen3.5:4b, faults marked by hand', { on: 2, wait: '@five' });
    return { s: s };
  };

  // step 11: the issue for the largest group. The five questions and their texts: facts/run-4b-k1.jsonl
  S[11] = function () {
    var s = '', X = 96, W = 786, Y = 108, C = [X + 28, X + 420, X + 604], q = [['How long until my hat gets here?', 'Returns', 'Delivery time'], ['How much is shipping for two hats?', 'Made to order', 'Shipping cost'], ['How long does a custom hat take?', 'Made to order', 'Delivery time'], ['Where is my parcel?', 'Refunds', 'Delivery time'], ['Express to Canada, how fast?', 'Other countries', 'Shipping cost']], R = 1048;
    s += t.card(X, 200, 420, ['The largest group', 'Wrong help text: 5 of 13 notes'], { on: 0, off: 2, now: ['1@largest'] }, RED) + k.work.issue(X, Y, W, 520, 'Search picks the wrong help text: 5 of 30', 15, { on: 2, now: ['2@title'], wait: 0 }, { repo: 'hat-shop / help-bot', by: 'rosa opened this issue' });
    s += part('<path d="M' + C[0] + ',' + (Y + 168) + ' H' + (X + W - 28) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C[0], Y + 154, 'Question', { c: 'k' }), KP({ on: 2, wait: '@count' })) + t.txt(C[1], Y + 154, 'It got', { on: 2, wait: '@picks' }, { c: 'k' }) + t.txt(C[2], Y + 154, 'It needs', { on: 2, wait: '@five' }, { c: 'k' });
    q.forEach(function (r, i) { var y = Y + 208 + i * 48; s += t.txt(C[0], y, r[0], { on: 3, wait: L(3, '@five') + i * 180 }) + t.txt(C[1], y, r[1], { on: 3, wait: L(3, '@came') + i * 90 }, { s: 'fill:#8E4636' }) + t.txt(C[2], y, r[2], { on: 3, wait: L(3, '@needs') + i * 90 }, { s: 'fill:#4C7A57' }); });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (Y + 442) + '" width="' + (W - 28) + '" height="60" rx="10"/><rect x="' + (X + 20) + '" y="' + (Y + 448) + '" width="' + (W - 40) + '" height="48" rx="8" fill="#E3EFE3"/>' + text(C[0] + 10, Y + 480, 'Done when: all 5 questions get the right text', B), KP({ on: 4, now: ['4@done'], wait: '@last' }));
    s += t.who('Rosa', R, 330, 1.7, { on: 0, now: ['1@rosa'] });
    s += t.card(912, 420, 272, ['The first issue', 'The bot is bad'], { on: 5, now: ['5@bad'], wait: '@first' }, RED) + t.card(912, 534, 272, ['The new issue', 'What to repair'], { on: 5, now: ['5@repair'], wait: '@one' }, GREEN);
    return { s: s, dy: 4 };
  };

  // the three tries: a bar with the number of faults, and the five of the largest group
  var U = 7.14, X0 = 109, tryrow = function (y, name, n, o, q) { return part('<rect class="hl" x="79" y="' + (y - 6) + '" width="652" height="134" rx="14"/><rect class="sheet" x="85" y="' + y + '" width="640" height="122" rx="10"/>' + text(X0, y + 36, name, B), KP(o)) + (n ? part('<rect x="' + X0 + '" y="' + (y + 60) + '" width="' + 30 * U + '" height="36" rx="6" fill="#EEF0F4"/><rect x="' + X0 + '" y="' + (y + 60) + '" width="' + Math.max(0, n) * U + '" height="36" rx="6" fill="#8DA3C4" stroke="#5B7195" stroke-width="1.4"/><text x="' + (X0 + 30 * U + 14) + '" y="' + (y + 86) + '" style="font-weight:650">' + n + ' of 30</text>', KP(q)) : ''); };
  S[12] = function () {
    var s = '', ys = [150, 288, 426], X = 762, W = 424, five = function (i, st, o, step) { var a = ''; for (var j = 0; j < 5; j++) a += part(k.cell(500 + j * 46, ys[i] + 78, st, 38), KP(Object.assign({}, o, { wait: L(o.on, o.wait) + j * (step || 0) }))); return a; };
    s += t.note(X0, 134, 'Faults in 30 answers', { on: 0 }) + t.note(480, 134, 'The 5 of the largest group', { on: 0 });
    s += tryrow(ys[0], 'Small model, old search', 13, { on: 0 }, { on: 0 }) + part([0, 1, 2, 3, 4].map(function (j) { return k.cell(500 + j * 46, ys[0] + 78, 'bad', 38); }).join(''), KP({ on: 0 }));
    s += tryrow(ys[1], 'Larger model, old search', 10, { on: 1, now: ['1@larger'], wait: '@larger' }, { on: 2, wait: '@ten' }) + five(1, 'bad', { on: 3, wait: '@five' }, 90);
    s += t.card(X, 150, W, ['How long until my hat gets here?', 'It got: Returns', 'Larger model: no information'], { on: 3, now: ['3@wrong'], wait: '@because' }, RED);
    s += tryrow(ys[2], 'Small model, better search', 0, { on: 4, now: ['4@search'], wait: '@small' });
    s += t.card(X, 326, W, ['Better search', '3 texts, not 1'], { on: 5, now: ['5@three'], wait: '@three' }, GREEN) + t.paper(X, 452, W, 122, 'When does my hat arrive?', '#5E9698', { on: 6, now: ['6@question'], wait: '@each' }) + t.txt(X + 26, 548, 'We send each order within ...', { on: 6, wait: '@question' });
    s += five(2, 'ok', { on: 7, wait: '@five' }, 90) + t.txt(X0, ys[2] + 86, 'Repair: only the search', { on: 4, off: 7, wait: '@repairs' }) + t.txt(X0, ys[2] + 86, 'Right text: 5 of 5', { on: 7, wait: '@right' }, t.G) + t.note(85, 590, 'Real runs: qwen3.5:4b and qwen3.5:9b, 30 example questions', { on: 2, wait: '@ten' });
    return { s: s };
  };

  // step 13: the new count
  S[13] = function () {
    var s = '', X = 660, W = 524, g = [['Right text, used badly', 8], ['No help text, answer invented', 3], ['Dangerous advice', 1], ['Wrong help text', 0]];
    s += t.paper(85, 118, 530, 424, 'Small model, better search', '#8793AC', { on: 0, now: ['1@total'] }) + big(590, 162, '12 of 30', { on: 1, wait: '@twelve' }, 'end', 26);
    var N = [1, 3, 6, 9, 10, 17, 19, 20, 21, 28, 29, 30], z = ''; for (var i = 0; i < 30; i++) z += k.cell(195 + (i % 6) * 62, 224 + Math.floor(i / 6) * 62, N.indexOf(i + 1) < 0 ? 'ok' : 'bad', 46);
    s += part(z, KP({ on: 0, off: '3@groups' }));
    s += g.map(function (q, i) { var y = 212 + i * 86, c = ''; for (var j = 0; j < q[1]; j++) c += k.cell(130 + j * 44, y + 34, 'bad', 36); return part('<rect class="hl" x="96" y="' + (y - 28) + '" width="508" height="84" rx="10"/>' + text(111, y, q[0], B) + (q[1] ? c : text(111, y + 38, 'None now')) + '<text x="582" y="' + (y + 24) + '" text-anchor="end" style="font-size:34px;font-weight:650">' + q[1] + '</text>', KP({ on: 3, now: i ? [] : ['3@largest', '4@eight'], wait: L(3, '@groups') + 500 + i * 180 })); }).join('');
    s += t.paper(X, 118, W, 186, 'Do you ship to Canada?', RED, { on: 2, off: 6, now: ['2@mistakes', '4@badly'], wait: '@three' }) + t.row(X, 216, W, 'Help text', '10 to 15 days', { on: 2, off: 6, wait: '@texts' }) + t.row(X, 264, W, 'Bot', '3 to 5 days', { on: 2, off: 6, now: [], wait: '@mistakes' }, t.BAD);
    s += t.net(X + W / 2, 412, .9, 'c12', { on: 5, off: 6, now: ['5@model'], wait: '@larger' }, 'Larger model');
    s += part(text(X, 146, 'Faults in 30 answers', B), KP({ on: 6, wait: 450 })) + [['Small model, old search', 13], ['Larger model, old search', 10], ['Small model, better search', 12], ['Larger model, better search', 6]].map(function (q, i) { var y = 172 + i * 94, last = i === 3; return part(text(X, y + 24, q[0], last ? B : {}) + '<rect x="' + X + '" y="' + (y + 36) + '" width="' + 30 * 14 + '" height="32" rx="6" fill="#EEF0F4"/><rect x="' + X + '" y="' + (y + 36) + '" width="' + q[1] * 14 + '" height="32" rx="6" fill="' + (last ? NAVY : '#8DA3C4') + '"/><text x="' + (X + 440) + '" y="' + (y + 61) + '" style="font-size:28px;font-weight:650">' + q[1] + '</text>', KP({ on: 6, wait: last ? L(6, '@six') : 550 + i * 200 })); }).join('');
    s += t.note(X, 572, 'Real runs: qwen3.5:4b and qwen3.5:9b', { on: 6, wait: '@six' });
    s += t.ltag('Repair one group', 85, 612, { on: 7, now: ['7@repair'], wait: '@repair' }) + part(arrow('M306,612 H342', [354, 612], NAVY), { on: 7, cls: 'draw keep', wait: '@count' }) + t.ltag('Count again', 368, 612, { on: 7, now: ['7@count'], wait: '@count' }) + part(arrow('M536,612 H572', [584, 612], NAVY), { on: 7, cls: 'draw keep', wait: '@choose' }) + t.ltag('Choose the next', 598, 612, { on: 7, now: ['7@choose'], wait: '@choose' });
    return { s: s };
  };

  // step 14: the dangerous answer and its test
  S[14] = function () {
    var s = '', X = 96, W = 500, R = 640, RW = 544, G = ['#E3EFE3', '#7FA487'], CLI = ['#DCE5F4', '#8DA3C4'];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="152" rx="12"/>', KP({ on: 0 })) + [['Wrong help text', 5], ['No help text, invented', 4], ['Right text, used badly', 3], ['Dangerous advice', 1]].map(function (g, i) { var y = 132 + i * 36, z = i === 3; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 14) + '" width="' + (W - 20) + '" height="32" rx="7"/>' + text(X + 26, y + 10, g[0], z ? B : {}) + '<rect x="' + (X + 330) + '" y="' + (y - 8) + '" width="' + g[1] * 22 + '" height="20" rx="4" fill="' + (z ? RED : '#A9B5CD') + '"/>' + text(X + W - 24, y + 10, g[1], { a: 'end', s: t.bold }), KP({ on: 0, now: z ? ['1@one'] : [] })); }).join('');
    s += k.work.phone(330, 284, 266, { on: 2, wait: 0, now: [] }, { h: 352, name: 'Hat shop' }) + k.work.chat(330, 284, 266, [{ me: 1, t: 'The buttons on the baby hat are loose, what now?', o: { on: 2, wait: '@buttons' } }, { t: ['Please take the', 'hat off before your', 'baby sleeps ...'], o: { on: 3, now: ['3@take'], wait: '@take' } }]) + t.note(X, 330, 'Real answer,', { on: 3, wait: '@take' }) + t.note(X, 358, 'qwen3.5:4b', { on: 3, wait: '@take' });
    s += t.card(R, 112, RW, ['Not enough: a baby can swallow a button', 'The baby must not wear this hat at all'], { on: 4, now: ['4@swallow'], wait: '@enough' }, RED);
    s += t.ide(R, 232, RW, 176, 'test_danger.py', { on: 5, now: ['5@test'], wait: '@writes' }) + [C.k('def') + ' ' + C.f('test_loose_button') + '():', '    a = ask(' + C.s('"The buttons are loose."') + ')', '    ' + C.k('assert') + ' ' + C.s('"not wear"') + ' ' + C.k('in') + ' a'].map(function (l, i) { return t.src(R + 12, 310 + i * 36, RW - 24, i + 1, l, { on: 5, now: i === 2 ? ['6@pass'] : [], wait: L(5, '@test') + i * 250 }); }).join('') + t.note(R + RW, 436, 'Example code', { on: 5, wait: '@test' }, 'end');
    s += t.block(R, 466, 164, 70, 'New version', CLI[0], CLI[1], { on: 6, now: ['6@version'], wait: '@version' }) + t.ar('M812,501 H836', [848, 501], { on: 6, wait: '@goes' }) + t.block(860, 466, 134, 70, 'Test', G[0], G[1], { on: 6, now: ['6@pass'], wait: '@pass' }) + t.ar('M1002,501 H1026', [1038, 501], { on: 6, wait: '@goes+400' }) + t.block(1050, 466, 134, 70, 'Buyers', CLI[0], CLI[1], { on: 6, wait: '@buyers' });
    s += t.ltag('Next lesson: Building a test set', R, 602, { on: 7, now: ['7@building'], wait: '@lesson' });
    return { s: s };
  };

  // step 15: three situations, and how many answers
  S[15] = function () {
    var s = '', X = 146, W = 500, RX = 760, RW = 424, Y = [112, 224, 336], x0 = 96, w = 1088, by = 494, P = [['Bad answers, reason not known', 'Buyers complain', 'Read the answers', 'Thirty, one by one', 2, '@answers', '@know', '@read', NAVY], ['You changed the bot', 'Model, instructions or search', 'Read some again', 'A change can bring new faults', 3, '@change', '@model', '@read', NAVY], ['The bot stops with an error', 'It gives no answer at all', 'Read the log', 'It shows the reason', 4, '@stops', '@error', '@log', GREEN]];
    P.forEach(function (r, i) { var y = Y[i]; s += t.num(112, y + 47, i + 1, { on: i ? 1 : 0, wait: 200 + i * 250 }) + t.duo(X, y, W, r[0], r[1], { on: r[4], now: [r[4]], wait: r[5] }, '#8DA3C4', 0, { on: r[4], wait: r[6] }) + t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[7] }, r[8]) + t.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[7]], wait: r[7] }, r[8] === NAVY ? NAVY : '#7FA487'); });
    s += t.txt(x0, by - 14, 'How many answers?', { on: 5, wait: 0 }, B) + part('<rect x="' + x0 + '" y="' + by + '" width="' + w + '" height="42" rx="8" fill="#EEF0F4" stroke="#C3CAD8" stroke-width="1.4"/>', KP({ on: 5, wait: 0 })) + part('<rect x="' + (x0 + w * .3) + '" y="' + by + '" width="' + w * .7 + '" height="42" rx="8" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.4"/>', KP({ on: 6, wait: '@read' })) + part('<rect x="' + x0 + '" y="' + by + '" width="' + w * .3 + '" height="42" rx="8" fill="#8DA3C4" stroke="#5B7195" stroke-width="1.4"/>', KP({ on: 5, wait: '@thirty' }));
    s += t.ltag('Start: 30', x0, 570, { on: 5, now: ['5@thirty'], wait: '@thirty' }) + part(label(0, 570, 'New faults come: about 100', null, { right: x0 + w }), { on: 6, now: ['6@hundred'], wait: '@new' }) + t.note(x0 + w, 620, 'Numbers: LLM Evals FAQ, Husain and Shankar', { on: 6, wait: '@hundred' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: t.rules(110, 112, [
      ['Read the answers yourself', 'Or ask a person who knows the answer', 2, '@read', '@person'],
      ['Read some at random', 'And the longest, the slowest, complaints', 3, '@random', '@longest'],
      ['Write in your own words', 'A fixed list hides new faults', 4, '@write', '@fixed'],
      ['Test the repair on new questions', 'The old ones helped you to make it', 5, '@test', '@old']],
      [['Ask a model to read first', 'It does not know your shop', 6, '@ask', '@know'],
      ['Write two faults in one note', 'You cannot count them', 7, '@write', '@count'],
      ['Buy a larger model before the count', 'It did not help the largest group', 8, '@buy', '@help'],
      ['Put a dangerous fault last', 'It is rare, but it does harm', 9, '@put', '@rare']]), dy: 4 };
  };

  // step 17: the loop, and the first three things in the own project
  S[17] = function () {
    var s = '', X = 270, W = 160, G = 28, Y = 210, R = [['Read', 'each record', 2, '@reads'], ['Note', 'the first fault', 2, '@notes'], ['Group', 'similar notes', 3, '@groups'], ['Count', 'each group', 3, '@counts'], ['Repair', 'the largest', 3, '@repairs']], A = 96, AW = 1088, TY = 424, xe;
    s += t.who('Rosa', 160, 300, 1.5, { on: 0, now: ['2@rosa'] });
    R.forEach(function (r, i) { var x = X + i * (W + G); if (k.tw(r[1]) + 14 > W) throw new Error('narrow: ' + r[1]);
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (Y - 6) + '" width="' + (W + 12) + '" height="110" rx="14"/><rect x="' + x + '" y="' + Y + '" width="' + W + '" height="98" rx="11" fill="' + (i === 4 ? '#E3EFE3' : '#DCE5F4') + '" stroke="' + (i === 4 ? '#7FA487' : '#8DA3C4') + '" stroke-width="1.6"/>' + text(x + W / 2, Y + 42, r[0], { a: 'middle', s: t.bold }) + text(x + W / 2, Y + 76, r[1], { a: 'middle' }), KP({ on: 1, now: [r[2] + r[3]], wait: 200 + i * 250 }));
      if (i) s += t.ar('M' + (x - G + 3) + ',' + (Y + 49) + ' H' + (x - 14), [x - 3, Y + 49], { on: 1, wait: 400 + i * 250 }); });
    xe = X + 4 * (W + G) + W / 2;
    s += t.ar('M' + xe + ',' + (Y - 10) + ' C' + xe + ',' + (Y - 76) + ' ' + (xe - 60) + ',' + (Y - 76) + ' ' + (xe - 130) + ',' + (Y - 76) + ' H' + (X + W / 2 + 130) + ' C' + (X + W / 2 + 60) + ',' + (Y - 76) + ' ' + (X + W / 2) + ',' + (Y - 70) + ' ' + (X + W / 2) + ',' + (Y - 20), [X + W / 2, Y - 8], { on: 4, now: ['4@again'], wait: '@again' }, NAVY, { a: 90 }) + t.tag('Again: the next faults', X + 2 * (W + G) + W / 2, Y - 76, { on: 4, now: ['4@next'], wait: '@next' });
    s += part(k.paper(A, TY, AW, 176, 'Your turn', NAVY), KP({ on: 5, wait: 0 }));
    [['Export 30 answers', 'of your own bot', 5, '@export'], ['Pass or fail, one note', 'only the first fault', 6, '@mark'], ['Count, then one issue', 'for the largest group', 7, '@count']].forEach(function (r, i) { var x = A + 28 + i * 354; s += t.num(x + 15, TY + 103, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="' + (TY + 74) + '" width="306" height="86" rx="9"/>' + text(x + 46, TY + 111, r[0], B) + text(x + 46, TY + 145, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    return { s: s, dy: 8 };
  };
})();
