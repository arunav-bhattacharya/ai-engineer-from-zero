/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, t = k.qr, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, tok = k.tok, small = k.small;
  var CHAT = '#EDF1F8', STEP = '#E9E4F0', FIND = '#E4EFEF', PAGE = '#93AB90';

  // step 8: people say it in another way than the text
  S[8] = function () {
    var s = '', X = 664, V = 936, W = 536, r = function (i) { return 164 + 56 * i + 28; };
    s += t.lib({ on: 1, wait: 0 }, { now: ['3@librarian'] }, { now: ['2@helen'] }) + t.hname({ on: 1, now: ['2@helen'], wait: 0 }) + t.lname({ on: 1, now: ['3@librarian'], wait: 0 });
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="170" rx="12"/><path class="rule" d="M' + X + ',164 H' + (X + W) + '"/>' + text(X + 26, 145, 'People say', B), KP({ on: 1, wait: '@people' })) + part(text(V, 145, 'The text says', B), KP({ on: 1, wait: '@other' }));
    s += t.hsay('They have brown spots.', { on: 2, off: 4, now: ['2@brown'], wait: '@brown' }) + part(k.hi(X + 10, r(0), W - 20) + text(X + 26, r(0) + 8, 'brown spots'), KP({ on: 2, now: ['2@brown', '3@both'], wait: '@brown' })) + part(text(V, r(0) + 8, 'plant diseases'), KP({ on: 3, wait: '@plant' }));
    s += t.book('leaf', X + 268, 440, 2.3, 'Plant diseases', { on: 3, off: '4@app', now: ['3@book'], wait: '@book' });
    s += t.msg(X, 314, ['My payment bounced.'], { on: 4, now: ['4@payment'], wait: '@payment' }, { fill: '#DCE5F4' }) + part(k.hi(X + 10, r(1), W - 20) + text(X + 26, r(1) + 8, 'bounced'), KP({ on: 4, now: ['4@bounced'], wait: '@bounced' })) + part(text(V, r(1) + 8, 'returned'), KP({ on: 5, wait: '@returned' }));
    s += part(k.paper(X, 384, W, 172, 'The help texts', PAGE), KP({ on: 5, wait: '@help' })) + part(k.hi(X + 14, 474, W - 28) + text(X + 26, 482, 'A <tspan style="font-weight:750">returned</tspan> payment costs $25 …'), KP({ on: 5, now: ['5@returned'], wait: L(5, '@help') + 300 })) + part(k.hi(X + 14, 522, W - 28) + text(X + 26, 530, 'We do not retry a <tspan style="font-weight:750">returned</tspan> payment.'), KP({ on: 5, now: ['5@returned'], wait: L(5, '@help') + 600 }));
    s += part(k.xmark(X + 12, 599) + text(X + 34, 607, 'A search for “bounced” finds no text', { s: t.badf }), KP({ on: 6, wait: '@search' }));
    return { s: s };
  };

  // step 9: four questions, eight lists, one list
  S[9] = function () {
    var s = '', end = '2@bot', y = function (i) { return 190 + i * 104; }, Q4 = [['My payment bounced.', 'Will you try it again?'], ['bank returned my payment'], ['returned payment fee'], ['retry a returned payment']], C = ['#C3CAD8', '#D9C3A6', '#B9C9E4', '#CDBBD6'];
    // the librarian tries three times
    s += part(k.draw('LoanDesk', 330, 400, 2.1, { who: t.LIB }), KP({ on: 1, off: end, wait: 0 })) + part(label(330, 550, 'The librarian'), { on: 1, off: end, now: ['1@librarian'], wait: '@librarian' }) + part(k.win(660, 170, 500, 300, 'Library catalogue', 'data', '#E6EEE3'), KP({ on: 1, off: end, wait: 0 }));
    s += [['brown spots', '@brown', 0], ['brown leaves', '@tries', 0], ['plant diseases', '@after', 1]].map(function (q, i) { return part(t.field(684, 240 + i * 72, 400, q[0]), KP({ on: 1, off: end, wait: q[1] })) + part((q[2] ? k.tick : k.xmark)(1122, 263 + i * 72), KP({ on: 1, off: end, wait: L(1, q[1]) + 400 })); }).join('');
    // the bot: one line for each version. A short bar is a text, the green one is on many lists
    var P = [[1, 0], [0, 1], [0, 2], [1, 0]], mini = function (x, yy, g, c) { var z = '<rect class="card" x="' + x + '" y="' + (yy - 33) + '" width="104" height="66" rx="8" style="fill:#fff;stroke:#C3CAD8"/>'; for (var i = 0; i < 3; i++) z += '<rect x="' + (x + 14) + '" y="' + (yy - 22 + i * 17) + '" width="76" height="11" rx="4" fill="' + (i === g ? GREEN : C[(c + i) % 4]) + '"/>'; return z; };
    s += Q4.map(function (q, i) { var on = i === 0 ? 2 : i === 1 ? 2 : 2, wd = i === 0 ? '@bot' : L(2, '@three') + i * 260; return part(t.hl(90, y(i) - 42, 376, 84) + '<rect class="sheet" x="96" y="' + (y(i) - 36) + '" width="364" height="72" rx="10"/>' + (q[1] ? text(122, y(i) - 6, q[0]) + text(122, y(i) + 24, q[1]) : text(122, y(i) + 8, q[0])), KP({ on: on, now: i === 0 ? ['4@question'] : i === 1 ? ['3@bank'] : [], wait: wd })); }).join('');
    s += part(text(96, 134, 'Four questions', B), KP({ on: 4, wait: '@set' })) + part(text(560, 134, 'By words', B) + text(700, 134, 'By meaning', B), KP({ on: 5, wait: '@search' }));
    s += [0, 1, 2, 3].map(function (i) { return t.go('M472,' + y(i) + ' H536', [548, y(i)], NAVY, { on: 5, wait: L(5, '@each') + i * 120 }) + part(mini(560, y(i), i ? P[i][0] : -1, i) + mini(700, y(i), P[i][1], i + 2), KP({ on: 5, wait: L(5, '@search') + i * 160 })) + part('<path class="wire" d="M812,' + y(i) + ' H846 V346 H' + 872 + '" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 5, cls: 'keep', wait: '@merge' })); }).join('') + part('<path class="tip" d="M0,0 L-13,-6.5 L-10,0 L-13,6.5 Z" transform="translate(884 346)" fill="' + NAVY + '"/>', KP({ on: 5, wait: '@merge' }));
    s += part(k.paper(888, 232, 312, 230, 'One list', NAVY) + [1, 2, 3].map(function (i) { return '<rect x="914" y="' + (312 + i * 34) + '" width="' + (260 - i * 30) + '" height="20" rx="6" fill="' + C[i] + '"/>'; }).join(''), KP({ on: 5, wait: '@puts' })) + part('<rect x="914" y="308" width="260" height="26" rx="7" fill="' + GREEN + '"/>', KP({ on: 6, wait: '@top' })) + part(label(1044, 506, 'On many lists: to the top'), { on: 6, now: ['6@many'], wait: '@many' });
    s += part(label(1044, 566, 'Multi-query'), { on: 7, now: ['7@multi'], wait: '@multi' }) + part(small(96, 588, 'Example versions'), KP({ on: 2, wait: '@three' }));
    return { s: s };
  };

  // step 10: the made-up answer
  S[10] = function () {
    var s = '', A = 420, Z = 880, Y = 108, W = 320, ln = function (x, i, h, o) { return part(t.hl(x + 14, Y + 72 + i * 34, W - 28, 34) + text(x + 26, Y + 97 + i * 34, h), KP(o)); };
    s += t.msg(96, 190, ['fees?'], { on: 1, now: ['1@fees'], wait: '@one' }, { fill: '#DCE5F4' }) + part(text(96, 170, 'The question', B), KP({ on: 1, wait: 0 }));
    s += part(k.paper(Z, Y, W, 262, 'A real help text', PAGE), KP({ on: 2, wait: '@very' })) + ['A returned payment', 'costs <tspan style="font-weight:750">$25</tspan>, and the', 'payment amount is', 'added back to your', 'balance.'].map(function (h, i) { return ln(Z, i, h, { on: 2, now: i === 0 ? ['5@words'] : i === 1 ? ['5@numbers'] : [], wait: '@very' }); }).join('');
    s += part(label(0, 270, 'One word', null, { left: 96 }), { on: 2, off: 3, now: ['2@word'], wait: '@one' });
    s += t.go('M192,213 H222', [234, 213], NAVY, { on: 3, wait: '@model' }) + k.brain(296, 210, .62, 'n10', { on: 3, now: ['3@model'], wait: '@model' }) + t.go('M360,213 H398', [410, 213], GREEN, { on: 3, wait: '@writes' });
    s += part(k.paper(A, Y, W, 262, 'A made-up text', BAD), KP({ on: 3, wait: '@writes' })) + ['A returned payment fee', 'of <tspan style="font-weight:750">$15</tspan> applies when', 'your bank sends a', 'payment back. Debit', 'card payments cost $3.'].map(function (h, i) { return ln(A, i, h, { on: 3, now: i === 0 ? ['5@words'] : i === 1 ? ['3@guesses', '5@numbers'] : [], wait: L(3, '@short') + i * 200 }); }).join('');
    s += t.go('M752,213 H856', [868, 213], NAVY, { on: 4, wait: '@search' }) + part(label(810, 414, 'Search by meaning', null), { on: 4, now: ['4@meaning'], wait: '@meaning' }) + part('<path d="M810,392 V230" stroke="#9AA5BA" stroke-width="1.6"/>', KP({ on: 4, wait: '@meaning' }));
    s += part(k.xmark(438, 414) + text(458, 422, 'Wrong numbers', { s: t.badf }), KP({ on: 5, wait: '@wrong' })) + part(k.tick(438, 452) + text(458, 460, 'Right words', { s: t.okf }), KP({ on: 5, wait: '@right' })) + part(k.tick(1010, 414) + text(1034, 422, 'Found', { s: t.okf }), KP({ on: 5, wait: '@finds' }));
    s += part(label(0, 414, 'HyDE', null, { left: 96 }), { on: 6, now: ['6@hyde'], wait: '@hyde' }) + part(text(96, 470, 'H = hypothetical,'), KP({ on: 6, wait: '@hypothetical' })) + part(text(96, 502, 'only supposed'), KP({ on: 6, wait: '@supposed' }));
    s += [['To the user', '@show', 420], ['As a source', '@use', 760]].map(function (q, i) { return part('<rect class="bad" x="' + q[2] + '" y="530" width="230" height="56" rx="10"/>' + k.cross(q[2] + 36, 558) + text(q[2] + 66, 566, q[0], { s: t.badf }), KP({ on: 7, wait: q[1] })); }).join('') + part(text(96, 566, 'The made-up text:', B), KP({ on: 7, wait: 0 })) + part(small(96, 626, 'An example from the lesson'), KP({ on: 3, wait: '@writes' }));
    return { s: s, go: { 3: function (mv) { k.pulse('n10', mv, [L(3, '@model', 0)]); } } };
  };

  // step 11: filters
  S[11] = function () {
    var s = '', end = '4@app', C = t.C, F = 470, P = 560, ok = function (i) { return part(k.tick(P + 560, 202 + i * 42), KP({ on: 7, wait: L(7, '@checks') + i * 200 })); };
    s += t.lib({ on: 1, off: end, wait: 0 }, { now: ['3@librarian'] }, { now: ['2@helen'] }) + t.hname({ on: 1, off: end, now: ['2@helen'], wait: 0 }) + t.lname({ on: 1, off: end, now: ['3@librarian'], wait: 0 });
    s += part(k.win(C.x, C.y, C.w, C.h, 'Library catalogue', 'data', '#E6EEE3'), KP({ on: 1, off: end, wait: 0 })) + part(text(C.x + 24, C.y + 105, 'Word', { c: 'k' }) + t.field(C.x + 110, C.y + 74, 366), KP({ on: 1, off: end, wait: '@search' })) + part(text(C.x + 24, C.y + 165, 'Year', { c: 'k' }) + '<rect x="' + (C.x + 110) + '" y="' + (C.y + 134) + '" width="366" height="46" rx="10" fill="#fff" stroke="#AEB8CB" stroke-width="1.5"/><path d="M' + (C.x + 444) + ',' + (C.y + 153) + ' l7,8 l7,-8" fill="none" stroke="' + NAVY + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 1, off: end, wait: '@filters' }));
    s += t.hsay('Roses, from last year?', { on: 2, off: end, now: ['2@roses'], wait: '@roses' }) + t.words(C.x + 110, C.y + 74, 'roses', { on: 3, off: end, wait: '@roses' }) + t.words(C.x + 110, C.y + 134, 'last year', { on: 3, off: end, wait: '@year' }) + t.ring(C.x + 105, C.y + 130, 376, 54, { on: 3, off: end, now: ['3@field'], wait: 0 }) + t.book('rose', 940, 434, 1.55, 'Roses', { on: 3, off: end, now: [], wait: L(3, '@year') + 400 });
    s += part(label(0, 128, 'Last March: a date', null, { left: 420 }), { on: 4, off: '5@model', now: ['4@march'], wait: '@march' }) + part(label(0, 180, 'Over $200: an amount', null, { left: 420 }), { on: 4, off: '5@model', now: ['4@hundred'], wait: '@over' });
    // the plan
    s += t.msg(96, 124, ['Bills from last March', 'over $200'], { on: 4, now: ['4@bills'], wait: '@bills' }, { fill: '#DCE5F4' }) + t.go('M226,212 V262', [226, 274], NAVY, { on: 5, wait: '@model' }, { a: 90 }) + k.brain(226, 340, .74, 'n11', { on: 5, now: ['5@model', '6@know'], wait: '@model' }) + t.go('M308,336 H' + (F + 50) + ' V230 H' + (P - 18), [P - 6, 230], GREEN, { on: 5, wait: '@makes' });
    s += k.code(P, 108, 640, 'The plan', [[tok.k('"query"') + ':      ' + tok.s('"bills"'), ['5@bills']], [tok.k('"date_from"') + ':  ' + tok.s('"2026-03-01"'), ['5@dates']], [tok.k('"date_to"') + ':    ' + tok.s('"2026-03-31"'), ['5@dates']], [tok.k('"min_amount"') + ': ' + tok.n('200'), ['5@amount']]], { on: 5, wait: '@plan', colour: '#84749B' });
    s += part(k.dev('cal', 160, 520, 1.05), { on: 6, now: ['6@today'], wait: '@date' }) + part(label(0, 520, 'Today is 2026-12-11', null, { left: 232 }), { on: 6, now: ['6@today'], wait: '@date' }) + t.go('M122,466 V340 H136', [148, 340], NAVY, { on: 6, wait: '@today' });
    s += [0, 1, 2, 3].map(ok).join('') + part(k.win(P, 420, 640, 150, 'Your code', 'code', FIND), KP({ on: 7, wait: '@code' })) + t.go('M880,374 V404', [880, 416], NAVY, { on: 7, wait: '@code' }, { a: 90 }) + part(k.tick(P + 40, 498) + text(P + 64, 506, 'Checks each value'), KP({ on: 7, wait: '@checks' })) + part(k.tick(P + 40, 540) + text(P + 64, 548, 'Decides whose bills this user can see', B), KP({ on: 7, wait: '@decides' }));
    s += part(small(96, 610, 'The plan of the lesson, with example dates'), KP({ on: 5, wait: '@plan' }));
    return { s: s, go: { 5: function (mv) { k.pulse('n11', mv, [L(5, '@model', 0)]); } } };
  };

  // step 12: which of them to use
  S[12] = function () {
    var s = '', T = 108, r = function (i) { return T + 58 + 54 * i + 27; }, X = [122, 460, 860], R = [['The full question', 'The subject is missing', 'Always'], ['More versions', 'Other words', 'Measure first'], ['A made-up answer', 'A very short question', 'Measure first']], i, sx = function (i) { return 118 + i * 45.4; };
    s += part('<rect class="sheet" x="96" y="' + T + '" width="1104" height="224" rx="12"/><path class="rule" d="M96,' + (T + 56) + ' H1200"/>' + text(X[0], T + 37, 'The step', B) + text(X[1], T + 37, 'It repairs', B) + text(X[2], T + 37, 'When to use it', B), KP({ on: 1, wait: 0 }));
    s += R.map(function (q, i) { return part(k.hi(106, r(i), 1084) + text(X[0], r(i) + 8, q[0]), KP({ on: 1, now: i ? ['3@' + ['', 'versions', 'made'][i]] : ['2@full'], wait: L(1, '@steps') + i * 250 })) + part(text(X[1], r(i) + 8, q[1]), KP({ on: i ? 3 : 2, wait: i ? ['', '@versions', '@answers'][i] : '@subject' })) + part(text(X[2], r(i) + 8, q[2], { s: i ? 'font-weight:650' : t.okf }), KP({ on: i ? 3 : 2, wait: i ? L(3, '@measure') + i * 150 : '@always' })); }).join('');
    // 24 search models from weak to strong
    s += part(text(96, 388, '24 search models', B), KP({ on: 4, wait: L(4, '@eleven') - 200 }));
    for (i = 0; i < 24; i++) s += part('<rect x="' + (sx(i) - 18) + '" y="410" width="36" height="36" rx="7" fill="' + k.P.mix('#E3E9F3', '#5F79A6', i / 23) + '" stroke="#8DA3C4" stroke-width="1.3"/>', KP({ on: 4, wait: L(4, '@eleven') + i * 45 }));
    s += part(small(1200, 388, 'Weller and others, 2024: 11 methods', 'end'), KP({ on: 4, wait: '@study' }));
    s += part(text(96, 480, 'Weak'), KP({ on: 5, wait: '@weak' })) + part(arrow('M190,508 V474', [190, 462], GREEN, { a: -90, w: 3.4, k: 1.3 }) + text(212, 492, 'Better', { s: t.okf }), KP({ on: 5, wait: '@weak' })) + part(text(1200, 480, 'Strong', { a: 'end' }), KP({ on: 5, wait: '@strong' })) + part(arrow('M1090,462 V496', [1090, 508], BAD, { a: 90, w: 3.4, k: 1.3 }) + text(1068, 492, 'Often worse', { a: 'end', s: t.badf }), KP({ on: 5, wait: '@worse' }));
    s += part(label(0, 572, 'Each step: one more model call', null, { left: 96 }), { on: 6, now: ['6@call'], wait: '@each' }) + t.go('M478,572 H526', [538, 572], NAVY, { on: 6, wait: '@user' }) + part(label(0, 572, 'The user waits longer', null, { left: 550 }), { on: 6, now: ['6@waits'], wait: '@waits' });
    return { s: s };
  };

  // step 13: the full way
  S[13] = function () {
    var s = '', c = [236, 640, 1044], w = 280, Y = 108, x = function (i) { return c[i] - w / 2; }, h = 196, T = 372, P4 = ['After the cutoff', 'Same-day posting', 'On-time rule', 'Another text'];
    s += t.box(x(0), Y, w, 300, 'Chat', 'chat', CHAT, { on: 1, now: ['2@types'], wait: 0 }) + t.box(x(1), Y, w, h, 'New step', 'model', STEP, { on: 1, now: ['3@step'], wait: 300 }) + t.box(x(2), Y, w, h, 'Search', 'data', FIND, { on: 1, now: ['4@search'], wait: 600 }) + part(t.field(x(2) + 18, Y + 76, w - 36), KP({ on: 1, wait: 600 })) + part('<g transform="translate(' + c[1] + ' ' + (Y + 122) + ') scale(.8)">' + k.net('n13') + '</g>', KP({ on: 1, wait: 300 }));
    s += t.msg(0, Y + 66, ['and on weekends?'], { on: 2, now: ['2@and'], wait: '@and' }, { right: x(0) + w - 16 }) + t.go('M' + (x(0) + w + 10) + ',' + (Y + 99) + ' H' + (x(1) - 16), [x(1) - 4, Y + 99], NAVY, { on: 3, wait: '@reads' });
    s += t.go('M' + (x(1) + w + 10) + ',' + (Y + 99) + ' H' + (x(2) - 16), [x(2) - 4, Y + 99], NAVY, { on: 3, wait: '@writes' }) + part(t.hl(c[1] - 178, 324, 356, 92) + '<rect class="sheet" x="' + (c[1] - 172) + '" y="330" width="344" height="80" rx="10"/>' + text(c[1], 362, 'Do payments on weekends', { a: 'middle' }) + text(c[1], 394, 'count on the same day?', { a: 'middle' }), KP({ on: 3, now: ['3@question', '6@question'], wait: '@full' }));
    s += t.words(x(2) + 18, Y + 76, 'full question', { on: 4, wait: '@gets' }) + part(k.paper(x(2), T - 40, w, 252, 'Four texts', PAGE), KP({ on: 4, wait: '@texts' })) + t.go('M' + c[2] + ',310 V318', [c[2], 328], NAVY, { on: 4, wait: '@texts' }, { a: 90 }) + P4.map(function (q, i) { return part(k.hi(x(2) + 14, 420 + i * 42, w - 28) + text(x(2) + 30, 428 + i * 42, q, i > 2 ? { c: 'k' } : {}), KP({ on: 4, now: i < 3 ? ['4@payment'].concat(i ? [] : ['5@one']) : [], wait: L(4, '@texts') + 150 + i * 160 })); }).join('');
    s += part(t.hl(94, 446, 698, 118) + '<rect class="sheet" x="100" y="452" width="686" height="106" rx="10"/><path d="M100,462 a10,10 0 0 1 10,-10" fill="none"/>' + text(126, 494, 'Payments made after 8 pm Eastern, or on weekends and') + text(126, 530, 'bank holidays, post the <tspan style="font-weight:750">next business day</tspan>.'), KP({ on: 5, off: 6, now: ['5@payments'], wait: '@says' })) + t.go('M892,420 H846 V505 H804', [792, 505], GREEN, { on: 5, off: 6, wait: '@says' }, { a: 180 });
    s += t.msg(x(0) + 14, Y + 132, ['They count on the', 'next business day.'], { on: 5, now: ['5@answer'], wait: '@answer' }) + t.go('M236,444 V426', [236, 414], GREEN, { on: 5, off: 6, wait: '@answer' }, { a: -90 });
    s += part(label(640, 486, 'Wrong answer? Look here first', [640, 418]), { on: 6, now: ['6@look'], off: 99, wait: '@look' }) + part(small(96, 610, 'Example order of the texts'), KP({ on: 4, wait: '@texts' }));
    return { s: s, go: { 3: function (mv) { k.pulse('n13', mv, [L(3, '@step', 0)]); } } };
  };

  // step 14: try it with ten questions
  S[14] = function () {
    var s = '', X = 430, y = function (i) { return 184 + i * 40; }, w = [150, 118, 172, 134, 160, 110, 146, 176, 124, 156], b = [1, 0, 0, 2, 0, 1, 0, 0, 1, 0], a = [3, 2, 3, 3, 1, 3, 2, 3, 3, 2];
    var row = function (x, i, n, o) { return part([0, 1, 2, 3].map(function (j) { return '<rect x="' + (x + j * 34) + '" y="' + (y(i) - 13) + '" width="26" height="26" rx="5" fill="' + (j < n ? '#CFE0D0' : '#F1F3F7') + '" stroke="' + (j < n ? GREEN : '#C3CAD8') + '" stroke-width="1.4"/>'; }).join(''), KP(o)); }, i;
    s += part(k.draw('LoanDesk', 236, 380, 1.9, { who: t.LIB }), KP({ on: 1, wait: 0 }));
    s += part(k.win(X, 104, 770, 492, '', '') + text(X + 30, 146, 'Ten follow-ups', B), KP({ on: 1, wait: 0 })) + part(text(X + 296, 146, 'As it is', B), KP({ on: 2, wait: '@send' })) + part(text(X + 530, 146, 'Full question', B), KP({ on: 3, wait: '@full' }));
    s += part('<path class="rule" d="M' + X + ',160 H' + (X + 770) + '"/>', KP({ on: 1, wait: 0 }));
    for (i = 0; i < 10; i++) s += part(text(X + 30, y(i) + 8, i + 1, { c: 'k' }) + '<rect x="' + (X + 66) + '" y="' + (y(i) - 13) + '" width="' + w[i] + '" height="26" rx="10" fill="#DCE5F4"/>', KP({ on: 1, wait: L(1, '@ten') + i * 90 })) + row(X + 296, i, b[i], { on: 2, wait: L(2, '@read') + i * 70 }) + row(X + 530, i, a[i], { on: 3, wait: L(3, '@search') + i * 70 });
    s += t.ring(X + 284, 114, 158, 472, { on: 2, now: ['2@four'], wait: 0 }) + t.ring(X + 518, 114, 172, 472, { on: 4, now: ['4@better'], wait: 0 });
    s += part(label(236, 520, 'Add the new step'), { on: 4, now: ['4@add'], wait: '@add' }) + t.ring(X + 14, 114, 690, 472, { on: 5, now: ['5@both'], wait: 0 }) + part(label(236, 572, 'Log both versions'), { on: 5, now: ['5@both'], wait: '@keep' });
    s += part(label(236, 160, 'A good question first'), { on: 6, now: ['6@good'], wait: '@good' }) + part(small(X, 628, 'Example. Green: a text that helps'), KP({ on: 2, wait: '@read' }));
    return { s: s };
  };
})();
