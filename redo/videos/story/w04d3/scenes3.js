/* Steps 5 and 6 (three sums for one digit, one sum for each line) and 14 to 17 (when a vote helps). The numbers of the votes: labs/w04/vote_steps.py.
   Colours: the bill navy, payments ochre, the late fee violet, a result blue; a right try green, a wrong try clay. */
(function () {
  var k = KIT, S = k.S, w = k.z, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, B = w.B, bold = 'font-weight:650', NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED;
  var mix = function (a, b) { return Object.assign({}, a, b); }, RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, eas = 'cubic-bezier(.4,0,.3,1)';
  function open(x, y, W, s, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="' + (W + 12) + '" height="56" rx="13"/><rect class="own" x="' + x + '" y="' + (y - 22) + '" width="' + W + '" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 9, s, { a: 'middle', s: bold + ';font-size:26px' }), KP(o)); }
  function tok(x, y, W, s, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 30) + '" width="' + (W + 12) + '" height="60" rx="14"/>' + n.chip(x, y, W, s, c, 48), KP(o)); }

  // the bill at the right, with a light behind row r in the sentences now[r]; the right amount as three digits
  var BR = [['The bill', '1,240', C.navy], ['First payment', '− 30', C.ochre], ['Second payment', '− 450', C.ochre], ['Late fee', '+ 30', C.violet]], BX = 710, BW = 474;
  function bill(o, now, o2, dig) {
    return w.paper(BX, 104, BW, 334, 'The bill of the customer', '#5E9698', o) + BR.map(function (q, i) { var y = 196 + i * 50; return part('<rect class="hl" x="' + (BX + 12) + '" y="' + (y - 24) + '" width="' + (BW - 24) + '" height="48" rx="9"/>' + text(BX + 28, y + 8.2, q[0]) + n.chip(BX + BW - 124, y, 96, q[1], q[2], 40), KP(mix(o, { now: now[i] || [] }))); }).join('')
      + part('<path class="rule" d="M' + (BX + 24) + ',374 H' + (BX + BW - 24) + '"/>' + text(BX + 28, 412.2, 'The right amount', B), KP(o2)) + ['7', '9', '0'].map(function (q, i) { return part('<rect class="hl" x="' + (BX + BW - 136 + i * 38 - 4) + '" y="381" width="42" height="48" rx="10"/>' + n.chip(BX + BW - 136 + i * 38, 405, 34, q + '', GREEN, 40).replace(/fill="#EEF0F4"/, 'fill="' + GREEN + '"').replace(/style="fill:#5E6B85"/, 'style="' + bold + ';fill:#fff"'), KP(mix(o2, { now: i ? [] : dig || [] }))); }).join('');
  }

  // step 5: the first digit needs all three sums
  S[5] = function () {
    var s = '', X = 96, W = 586, ty = 200, wy = 262, TX = [[126, 122, 'ANSWER'], [260, 44, ':']], SX = 326, A = { off: 5 }, ex = 296, ey = 514;
    s += w.paper(X, 104, W, 200, 'The sheet of the model', '#84749B', { on: 0, now: ['1@sheet'] }) + w.txt(126, 208, 'All the text that it writes', { on: 1, off: 2, wait: '@text' }, { c: 'k' });
    s += TX.map(function (q, i) { return tok(q[0], ty, q[1], q[2], '#8793AC', { on: 2, now: ['2@token'], wait: L(2, '@writes', 0) + i * 450 }); }).join('') + open(SX, ty, 110, '?', { on: 2, off: '9@number', now: ['4@first', '5@digit', '6@seven'], wait: L(2, '@writes', 0) + 900 });
    // the same small amount of work under each token
    s += [126 + 61, 260 + 22, SX + 55].map(function (x, i) { return part('<path d="M' + x + ',228 v14" stroke="#8793AC" stroke-width="2.5" stroke-linecap="round"/><rect class="hl" x="' + (x - 21) + '" y="' + (wy - 17) + '" width="42" height="34" rx="10"/><rect class="own" x="' + (x - 15) + '" y="' + (wy - 12) + '" width="30" height="24" rx="6" fill="' + C.blue + '"/>', KP({ on: 3, now: ['3@same'], wait: L(3, '@token', 0) + i * 200 })); }).join('') + w.txt(448, wy + 8, 'the same small work', { on: 3, wait: '@same' }, { c: 'k' });
    s += w.txt(448, ty + 8, 'the first token', { on: 4, off: '9@number', now: [], wait: '@first' }, B);
    s += k.duoI('llm', X, 348, W, 'The model', 'Writes one token at a time', mix(A, { on: 2, now: ['2@writes'], wait: 0 })) + w.duo(X, 464, W, 'The same small work', 'For each token, short or long', mix(A, { on: 3, now: ['3@same'], wait: '@same' }), C.blue);
    s += w.duo(BX, 104, BW, 'A token', 'A short word, or a part of a word', mix(A, { on: 2, now: ['2@token#2'], wait: '@token#2' }), C.blue) + w.duo(BX, 218, BW, 'With no steps', 'The first tokens hold the full result', mix(A, { on: 4, now: ['4@full'], wait: '@no' }), RED);
    s += bill({ on: 5, wait: 0 }, [['7@it'], ['7@first'], ['7@second'], ['7@late']], { on: 5, now: [], wait: '@right' }, ['5@digit', '5@seven#2', '6@seven']);
    // the chain of three sums
    s += w.txt(96, ey + 8, 'The calculation', { on: 6, wait: '@needs' }, B) + n.eq(ex, ey, [{ v: '1,240', c: C.navy, w: 96, o: { on: 6, wait: '@needs' } }, '−', { v: 30, c: C.ochre, w: 72, o: { on: 7, wait: '@first', now: ['7@first'] } }, '−', { v: 450, c: C.ochre, w: 80, o: { on: 7, wait: '@second', now: ['7@second'] } }, '+', { v: 30, c: C.violet, w: 72, o: { on: 7, wait: '@late', now: ['7@late'] } }], {});
    var RX = ex + 96 + 72 + 80 + 72 + 8 + 4 * 44; s += part(text(RX - 22, ey + 9, '=', { a: 'middle', s: bold + ';font-size:26px;fill:#4A5876' }), KP({ on: 6, wait: '@end' })) + open(RX, ey, 96, '?', { on: 6, now: ['6@end'], wait: '@end' });
    s += [[ex + 98 + 22 + 36, 1], [ex + 98 + 44 + 74 + 22 + 40, 2], [ex + 98 + 44 + 74 + 44 + 82 + 22 + 36, 3]].map(function (q) { return part(text(q[0], ey + 58, 'sum ' + q[1], { a: 'middle', s: bold }), KP({ on: 8, wait: L(8, '@three', 0) + (q[1] - 1) * 200 })); }).join('');
    s += w.ltag('3 sums before the first digit', 96, 622, { on: 8, now: ['8@before'], wait: '@before' });
    s += ['9', '7', '5'].map(function (q, i) { return tok(SX + i * 38, ty, 34, q, C.clay, { on: 9, now: ['9@number'], wait: '@number' }); }).join('') + w.ltag('Too much for one token', 480, 622, { on: 9, now: ['9@much'], wait: '@much' }) + w.ltag('975 only looks right', 820, 622, { on: 9, now: ['9@looks'], wait: '@looks' });
    return { s: s };
  };

  // step 6: each result goes down to the start of the next line
  S[6] = function () {
    var s = '', X = 96, W = 586, Y = [212, 306, 400], x0 = 270, DX = 96 + 72 + 4 + 88, cw = 96, nm = ['First payment', 'Second payment', 'Late fee'], rx = x0 + DX;
    s += w.paper(X, 104, W, 334, 'The sheet of the model', '#84749B', { on: 0, now: ['1@line', '3@sheet'] }) + bill({ on: 0 }, [['2@one'], ['2@first'], ['4@second'], ['6@late']], { on: 0 }, []);
    s += nm.map(function (q, i) { return w.txt(120, Y[i] + 8, 'Line ' + (i + 1), { on: 1, wait: L(1, '@each', 0) + i * 200 }, { c: 'k' }); }).join('');
    var st = function (i, v, n0, at, o) { return '<g id="r6' + i + '">' + tok(x0, Y[i], cw, v, C.blue, mix({ on: n0, cls: 'keep plain', wait: at }, o)) + '</g>'; }, sg = function (x, y, c, o) { return part(text(x + 22, y + 9, c, { a: 'middle', s: bold + ';font-size:26px;fill:#4A5876' }), KP(o)); }, mid = x0 + cw + 2;
    // line 1
    s += tok(x0, Y[0], cw, '1,240', C.navy, { on: 2, now: ['2@one'], wait: '@one' }) + sg(mid, Y[0], '−', { on: 2, wait: '@minus' }) + tok(mid + 44, Y[0], 72, 30, C.ochre, { on: 2, now: ['2@thirty'], wait: '@thirty' }) + sg(rx - 44, Y[0], '=', { on: 2, wait: '@is' }) + tok(rx, Y[0], cw, '1,210', C.blue, { on: 2, now: ['2@ten', '3@result', '4@ten'], wait: '@is' });
    // line 2
    s += st(1, '1,210', 3, '@read', { now: ['4@ten'] }) + sg(mid, Y[1], '−', { on: 4, wait: '@take' }) + tok(mid + 44, Y[1], 72, 450, C.ochre, { on: 4, now: ['4@four'], wait: '@four' }) + sg(rx - 44, Y[1], '=', { on: 4, wait: '@what' }) + open(rx, Y[1], cw, '?', { on: 4, off: '5@seven', now: ['4@left'], wait: '@what' }) + tok(rx, Y[1], cw, 760, C.blue, { on: 5, now: ['5@seven', '6@reads'], wait: '@seven' });
    // line 3
    s += st(2, 760, 6, '@reads', {}) + sg(mid, Y[2], '+', { on: 6, wait: '@adds' }) + tok(mid + 44, Y[2], 72, 30, C.violet, { on: 6, now: ['6@late'], wait: '@late' }) + sg(rx - 44, Y[2], '=', { on: 6, wait: '@fee' }) + tok(rx, Y[2], cw, 790, GREEN, { on: 6, now: ['6@seven'], wait: '@seven' }) + part(k.tick(rx + cw + 32, Y[2]), KP({ on: 6, wait: '@ninety' }));
    s += w.ltag('One small sum for each line', 96, 480, { on: 1, now: ['1@sum', '7@small'], wait: '@one' });
    s += w.duo(96, 522, 530, 'The result before it is already there', 'Each line starts with a finished number', { on: 7, now: ['7@already'], wait: '@result' }, C.blue) + w.duo(654, 522, 530, 'The number stands on the sheet', 'The model does not calculate it again', { on: 8, now: ['8@sheet'], wait: '@number' }, GREEN, { on: 8, wait: '@not' });
    var mv1 = function (id, i, b, q) { return function (mv) { var a = L(b, q, 0), f = [rx - x0, Y[i - 1] - Y[i]]; k.fly(id, mv, [[0, f, 0], [a, f, 0], [a + 60, f, 1, eas], [a + 860, [0, 0], 1]]); }; };
    return { s: s, go: { 3: mv1('r61', 1, 3, '@read'), 6: mv1('r62', 2, 6, '@reads') } };
  };

  // ---- the votes. One scale: 1,000 votes are 900 units, from x = 284
  var V0 = 284, u = .9, OK = '#3F8F5F', NO = '#E3B7A9', ONE = C.ochre;
  function seg(a, m, y, H, c, t, o, ink) { var x = V0 + a * u, W = m * u; return part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - H / 2 - 5) + '" width="' + (W + 8) + '" height="' + (H + 10) + '" rx="11"/><rect class="own" x="' + (x + 1) + '" y="' + (y - H / 2) + '" width="' + (W - 2) + '" height="' + H + '" rx="7" fill="' + c + '"/>' + (t ? text(x + W / 2, y + 8.2, t, { a: 'middle', s: bold + ';fill:' + (ink || '#fff') }) : ''), KP(o)); }
  function mark(x, y, ok) { return '<rect class="own" x="' + (x - 32) + '" y="' + (y - 18) + '" width="64" height="36" rx="9" fill="' + (ok ? '#DDEFE3' : '#F6DDD4') + '"/>' + (ok ? k.tick(x, y) : k.xmark(x, y)); }

  // step 14: three tries, one after the other
  S[14] = function () {
    var s = '', Y = [140, 246, 352, 458], H = 46, F = { off: 4 }, nm = ['All votes', 'Try 1 right', 'Tries 1, 2 right', 'All 3 right'], R = [[4, 1000, 800, '@eight', '@first', '1,000 × 8 ÷ 10 = 800', '800'], [5, 800, 640, '@six', '@eight', '800 × 8 ÷ 10 = 640', '640'], [6, 640, 512, '@five', '@eight', '640 × 8 ÷ 10 = 512', '512']];
    s += w.txt(96, Y[0] + 8, nm[0], { on: 1, wait: '@thousand' }, B) + seg(0, 1000, Y[0], H, '#6F87AB', '1,000 votes', { on: 1, now: ['1@thousand', '4@thousand'], wait: '@thousand' });
    s += [0, 1, 2].map(function (i) { return part('<rect class="hl" x="' + (284 + i * 200 - 6) + '" y="210" width="172" height="76" rx="15"/><rect class="sheet" x="' + (284 + i * 200) + '" y="216" width="160" height="64" rx="12"/>' + text(364 + i * 200, 256, 'Try ' + (i + 1), { a: 'middle', s: bold }), KP({ on: 1, off: 4, now: ['1@tries'], wait: i ? L(1, '@three', 0) + i * 200 : 0 })); }).join('') + w.txt(96, 256, 'Each vote', { on: 1, off: 4, wait: 0 }, B);
    s += w.txt(96, 350, 'Each try', { on: 2, off: 4, wait: 0 }, B) + k.cells(302, 342, 10, 10, function (i) { return i < 8 ? 'ok' : 'bad'; }, { on: 2, off: 4, wait: '@eight', step: 60 }, 34, 42) + w.txt(740, 350, '8 of 10 right', { on: 2, off: 4, now: [], wait: '@ten' }, B);
    s += w.txt(96, 440, 'Wrong tries', { on: 3, off: 4, wait: 0 }, B) + [0, 1, 2].map(function (i) { return tok(284 + i * 116, 432, 100, 760, C.clay, { on: 3, off: 4, now: ['3@same'], wait: L(3, '@wrong', 0) + i * 200 }); }).join('') + w.txt(650, 440, 'the same wrong number', { on: 3, off: 4, wait: '@same' }) + w.note(1184, 634, 'Example: 8 of 10', { on: 2, wait: '@eight' }, 'end');
    R.forEach(function (q, i) { var y = Y[i + 1], o = { on: q[0], wait: q[4] }; s += w.txt(96, y + 8, nm[i + 1], { on: q[0], wait: 0 }, B) + seg(0, q[1], y, H, '#E4EAF4', '', { on: q[0], wait: 0 }) + seg(q[2], q[1] - q[2], y, H, NO, i ? '' : 'wrong', { on: q[0], wait: L(q[0], q[3], 0) + 200 }, '#7A3524') + seg(0, q[2], y, H, OK, q[6], { on: q[0], now: [q[0] + q[3]].concat(i === 2 ? ['7@five'] : i === 0 ? ['5@these'] : ['6@these']), wait: q[3] }) + w.txt(V0, y + 56, q[5].split('=')[0] + '=', { on: q[0], now: [], wait: q[4] }) + w.txt(V0 + k.tw(q[5].split('=')[0] + '=') + 10, y + 56, q[6], { on: q[0], wait: q[3] }, B); });
    s += w.ltag('All three tries right: 512 votes', 96, 588, { on: 7, now: ['7@all'], wait: '@all' });
    return { s: s };
  };

  // ---- the same places in the steps 15 and 16: three bars, a table with one wrong try, three calculations, one try against the vote
  var TY = [128, 170, 212], TB = n.table({ x: 96, y: 248, w: 520, head: 46, rh: 44, rows: ['', '', ''], cols: [{ t: 'Try 1', x: 26, w: 80, a: 'middle' }, { t: 'Try 2', x: 136, w: 80 }, { t: 'Try 3', x: 246, w: 80 }, { t: 'Votes', x: 386, w: 90 }] }), CS = [[1, 1, 0], [0, 1, 1], [1, 0, 1]], QX = 650, QY = [274, 346, 418];
  var nm3 = ['Try 1 right', 'Tries 1, 2 right', 'All 3 right'];
  function caseRow(r, o, now) { return part('<rect class="hl" x="108" y="' + (TB.Y(r) - 21) + '" width="496" height="42" rx="9"/>', KP(mix(o, { now: now || [] }))) + CS[r].map(function (ok, c) { return part(mark(TB.mid(c), TB.Y(r), ok), KP(o)); }).join(''); }
  function calc(i, items, note, o, wn) { return n.eq(QX, QY[i], items.map(function (q) { return typeof q === 'string' ? q : mix({ w: q.w || 74 }, q); }), o) + w.txt(QX + 326, QY[i] + 8, note, mix(o, { wait: wn }), { c: 'k' }); }
  function duel(y, t, m, c, o1, o2) { return w.txt(96, y + 8, t, o1, B) + seg(0, m, y, 40, c, '' + m, o2); }

  // step 15: two right tries are enough
  S[15] = function () {
    var s = '', D = [512, 566], old = [[800, '#A9CDB6'], [640, '#A9CDB6'], [512, OK]];
    s += old.map(function (q, i) { return w.txt(96, TY[i] + 8, nm3[i], { on: 0 }) + seg(0, q[0], TY[i], 32, q[1], '', { on: 0, now: [[], ['2@six'], ['3@five', '6@five']][i] }) + w.txt(V0 + q[0] * u + 14, TY[i] + 8, '' + q[0], { on: 0 }, B); }).join('');
    s += seg(512, 128, TY[1], 32, ONE, '128', { on: 3, now: ['3@hundred'], wait: '@hundred' });
    s += TB.sheet({ on: 1, wait: 0 }) + [0, 1, 2].map(function (c) { return TB.head(c, { on: 1, wait: 0 }); }).join('') + TB.head(3, { on: 1, wait: 0 }) + caseRow(0, { on: 1, wait: '@two' }, ['1@two', '3@only']) + caseRow(1, { on: 4, wait: '@first' }, ['4@first']) + caseRow(2, { on: 4, wait: '@second' }, ['4@second']);
    s += w.ltag('2 right tries of 3: the vote is right', QX, 274, { on: 1, off: 3, now: ['1@only'], wait: '@needs' });
    s += [0, 1, 2].map(function (r) { return TB.chip(r, 3, 128, r ? { on: 4, now: ['4@same'], wait: L(4, '@same', 0) + r * 150 } : { on: 3, wait: '@hundred' }).replace(C.pale, ONE).replace('style="font-weight:650"', 'style="font-weight:650;fill:#fff"'); }).join('');
    s += calc(0, [{ v: 640, c: '#5F9A75', o: { wait: 0 } }, '−', { v: 512, c: OK, o: { wait: '@five', now: ['3@five'] } }, '=', { v: 128, big: 1, o: { wait: '@hundred', now: ['3@hundred', '5@hundred'] } }], 'only try 3 wrong', { on: 3 }, '@only');
    s += calc(1, [{ v: 3, c: '#8793AC', o: { wait: '@three', now: ['5@three'] } }, '×', { v: 128, c: ONE, o: { wait: '@hundred', now: ['5@hundred'] } }, '=', { v: 384, big: 1, o: { wait: '@three#2', now: ['5@three#2'] } }], 'one wrong try', { on: 5 }, '@three#2');
    s += calc(2, [{ v: 512, c: OK, o: { wait: '@five', now: ['6@five'] } }, '+', { v: 384, c: ONE, o: { wait: L(6, '@five', 0) + 500 } }, '=', { v: 896, big: 1, o: { wait: '@eight', now: ['6@eight'] } }], 'the vote is right', { on: 6 }, '@right');
    s += duel(D[0], 'The vote', 896, OK, { on: 6, wait: '@vote' }, { on: 6, now: ['7@vote'], wait: '@eight' }) + duel(D[1], 'One try alone', 800, '#8793AC', { on: 7, wait: '@one' }, { on: 7, now: ['7@eight'], wait: '@eight' }) + w.ltag('Here, the vote helps', 96, 620, { on: 7, now: ['7@helps'], wait: '@here' }) + w.note(1184, 634, 'Example: 1,000 votes, 8 of 10', { on: 0 }, 'end');
    return { s: s };
  };

  // step 16: the same count for a weak model
  S[16] = function () {
    var s = '', D = [512, 566], q0 = [[400, 2, '@four'], [160, 2, '@sixty'], [64, 3, '@sixty']];
    s += q0.map(function (q, i) { return w.txt(96, TY[i] + 8, nm3[i], { on: 0 }) + seg(0, q[0], TY[i], 32, i < 2 ? '#A9CDB6' : OK, '', { on: q[1], now: [q[1] + q[2]].concat(i === 2 ? ['6@sixty'] : []), wait: q[2] }) + w.txt(V0 + q[0] * u + 14, TY[i] + 8, '' + q[0], { on: q[1], wait: q[2] }, B); }).join('');
    s += seg(64, 96, TY[1], 32, ONE, '96', { on: 4, now: ['4@ninety'], wait: '@ninety' });
    s += w.txt(740, 136, 'Each try: 4 of 10 right', { on: 1, now: [], wait: '@right' }, B) + k.cells(757, 184, 10, 10, function (i) { return i < 4 ? 'ok' : 'bad'; }, { on: 1, wait: '@four', step: 60 }, 32, 40);
    s += TB.sheet({ on: 0 }) + [0, 1, 2, 3].map(function (c) { return TB.head(c, { on: 0 }); }).join('') + [0, 1, 2].map(function (r) { return caseRow(r, { on: 0 }, r ? [] : ['4@only']) + TB.ask(r, 3, { on: 0, off: '4@ninety' }) + TB.chip(r, 3, 96, { on: 4, wait: L(4, '@ninety', 0) + r * 150 }).replace(C.pale, ONE).replace('style="font-weight:650"', 'style="font-weight:650;fill:#fff"'); }).join('');
    s += w.ltag('Does a vote help here?', QX, 274, { on: 1, off: 4, now: ['1@help'], wait: '@does' });
    s += calc(0, [{ v: 160, c: '#5F9A75', o: { wait: 0 } }, '−', { v: 64, c: OK, o: { wait: 250 } }, '=', { v: 96, big: 1, o: { wait: '@ninety', now: ['4@ninety', '5@ninety'] } }], 'only try 3 wrong', { on: 4 }, '@only');
    s += calc(1, [{ v: 3, c: '#8793AC', o: { wait: '@three', now: ['5@three'] } }, '×', { v: 96, c: ONE, o: { wait: '@ninety', now: ['5@ninety'] } }, '=', { v: 288, big: 1, o: { wait: '@two', now: ['5@two'] } }], 'one wrong try', { on: 5 }, '@two');
    s += calc(2, [{ v: 64, c: OK, o: { wait: '@sixty', now: ['6@sixty'] } }, '+', { v: 288, c: ONE, o: { wait: L(6, '@sixty', 0) + 450 } }, '=', { v: 352, big: 1, o: { wait: '@three', now: ['6@three'] } }], 'the vote is right', { on: 6 }, '@right');
    s += duel(D[0], 'The vote', 352, C.clay, { on: 6, wait: '@vote' }, { on: 6, now: ['7@vote'], wait: '@three' }) + duel(D[1], 'One try alone', 400, '#8793AC', { on: 7, wait: '@one' }, { on: 7, now: ['7@four'], wait: '@four' }) + w.ltag('The vote makes it worse', QX + 50, D[0], { on: 7, now: ['7@worse'], wait: '@worse' });
    s += w.ltag('A vote finds the most common answer', 96, 620, { on: 8, now: ['8@finds'], wait: '@vote' }) + w.ltag('Here, the mistake is more common', 586, 620, { on: 8, now: ['8@mistake'], wait: '@here' });
    return { s: s };
  };

  // step 17: a short list before a vote
  S[17] = function () {
    var X = 146, W = 500, RX = 760, RW = 424, s = '';
    [['Count with one try', 'How often is it right?', 'A number to start', 'Such as 8 of 10, or 4 of 10', 1, '@counts', '@often', NAVY], ['The same mistake comes more often', 'More often than the right answer', 'No vote', 'It cannot help', 2, '@same', '@cannot', RED], ['The answers do not agree', 'For example five different ones', 'Ask a person', 'A person looks at the case', 3, '@answers', '@person', NAVY], ['Five tries cost five times the tokens', 'You pay for each try', 'Only for expensive mistakes', 'Such as a wrong bill', 4, '@five', '@only', NAVY]].forEach(function (r, i) { var y = 112 + i * 124;
      s += w.num(112, y + 47, i + 1, i ? { on: r[4], wait: 0 } : { on: 0 }) + w.duo(X, y, W, r[0], r[1], i ? { on: r[4], now: [r[4] + r[5]], wait: r[5] } : { on: 0, now: ['1@counts'] }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[6] }) + w.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]); });
    return { s: s, dy: 2 };
  };
})();
