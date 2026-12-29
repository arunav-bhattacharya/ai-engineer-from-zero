/* Steps 1 to 8: the wrong answer, the score, the hat shop (one time), the record of one answer, the notes. */
(function () {
  var S = KIT.S, k = KIT, t = k.r7, P = PRO, K = P.K, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, L = t.L, C = k.tokd;
  var Q1 = ['How long until my hat', 'gets here?'], A1 = ['Your hat will arrive', 'in 14 days.'];

  // step 2: the issue, the wrong answer, the help page, the settings
  S[2] = function () {
    var w = k.work, s = '', PX = 88, X = 356, W = 432, R = 816, RW = 372;
    s += w.phone(PX, 106, 238, { on: 0, now: ['4@bot'] }, { name: 'Hat shop' }) + w.chat(PX, 106, 238, [{ me: 1, t: 'How long until my hat gets here?', o: { on: 0 } }, { t: 'Your hat will arrive in 14 days.', o: { on: 0, now: ['4@bot'] } }]);
    s += w.who('Rosa', 1000, 470, 2.4, { on: 0, off: '3@help', now: ['1@rosa'] });
    s += w.issue(X, 106, W, 216, 'Bot is wrong', 14, { on: 2, now: ['2@issue'], wait: '@issue' }, { by: 'this morning', repo: 'hat-shop / help-bot' }) + w.comment(X + 16, 236, W - 32, 'support', [['Some answers are wrong.', '', { on: 2, wait: '@wrong' }]], { on: 2, wait: '@github' });
    s += t.paper(R, 106, RW, 178, 'Help page', '#5E9698', { on: 3, now: ['3@page', '4@right'], wait: '@help' }) + t.row(R, 204, RW, 'To send it', '2 days', { on: 3, wait: '@two' }) + t.row(R, 252, RW, 'In the post', '3 to 5 days', { on: 3, wait: '@three' });
    s += t.ide(X, 352, W, 104, 'settings.yaml', { on: 5, now: ['5@settings'], wait: '@settings' }) + t.src(X + 12, 428, W - 24, 1, C.k('model') + ': qwen3.5:4b', { on: 5, now: ['5@model'], wait: '@model' });
    s += t.card(R, 352, RW, ['A larger model: qwen3.5:9b', 'It costs more money'], { on: 6, now: ['6@larger'], wait: '@pays' }, '#84749B') + t.who('Rosa', 560, 568, 1.1, { on: 6, now: ['6@rosa'], wait: '@rosa' }, {}, 0) + t.tag('Does it repair this?', 730, 530, { on: 6, now: ['6@repairs'], wait: '@repairs' });
    return { s: s, dy: 14 };
  };

  // step 3: a score does not say what to repair
  S[3] = function () {
    var s = '', X = 660, w = 524, rows = [['Helpful', 2, 222], ['Friendly', 4, 286], ['Clear', 5, 350]];
    s += k.work.phone(199, 106, 264, { on: 0, now: [] }, { h: 380, name: 'Hat shop' }) + k.work.chat(199, 106, 264, [{ me: 1, t: 'How long until my hat gets here?', o: { on: 0 } }, { t: 'Your hat will arrive in 14 days.', o: { on: 0, now: ['3@answer'] } }]);
    s += t.paper(X, 118, w, 268, 'Score', '#5E9698', { on: 0, now: ['1@score', '2@number'] });
    s += rows.map(function (q, i) { var o = ''; for (var j = 0; j < 5; j++) o += '<circle cx="' + (X + 290 + j * 50) + '" cy="' + (q[2] - 8) + '" r="15" fill="#fff" stroke="#A9B5CD" stroke-width="1.8"/>'; return part(text(X + 26, q[2], q[0]) + o, KP({ on: 1, wait: L(1, '@score') + i * 300 })); }).join('');
    s += part('<circle cx="' + (X + 340) + '" cy="214" r="15" fill="#4680DB"/>', KP({ on: 4, wait: '@two' })) + part('<circle cx="' + (X + 440) + '" cy="278" r="15" fill="#8DA3C4"/><circle cx="' + (X + 490) + '" cy="342" r="15" fill="#8DA3C4"/>', KP({ on: 1, wait: '@points' })) + t.note(1184, 408, 'Example score', { on: 1, wait: '@points' }, 'end');
    s += t.ltag('Not known: what to repair', 190, 524, { on: 4, now: ['4@repair'], wait: '@still' });
    s += t.card(X, 420, w, ['The real fault: the days are wrong', 'No line of the score names it'], { on: 5, now: ['5@fault', '5@days'], wait: 0 }, RED);
    s += part(label(0, 606, '1  Read the answers', null, { left: 200 }), { on: 6, now: ['6@read'], wait: '@read' }) + part(arrow('M480,606 H656', [668, 606], NAVY), { on: 6, cls: 'draw keep', wait: '@decide' }) + part(label(0, 606, '2  Decide what to measure', null, { left: 684 }), { on: 6, now: ['6@measure'], wait: '@decide' });
    return { s: s };
  };

  // step 4: the hat shop. Thirty parcels, the first idea, and one note for each hat
  S[4] = function () {
    var s = '', R = { x: 372, y: 398, f: 1.42 }, i, j, z, q, p = at(R, -14, 22), box = '';
    s += part(draw('KnitRoom', R.x, R.y, R.f), KP({ on: 0 })) + t.owner(p[0], p[1], R.f, { on: 0, now: ['2@owner', '4@owner'] }) + t.tag('Owner of the shop', p[0] - 40, 612, { on: 2, now: ['2@owner', '4@owner'], wait: '@owner' });
    for (z = 0; z < 2; z++) for (j = 2; j >= 0; j--) { box = ''; for (i = 0; i < 5; i++) { q = at(R, 0 + i * 21, -56 + j * 17, z * 13); box += draw('ParcelBox', q[0], q[1], R.f * .74, { flat: z }); } s += part(box, KP({ on: 2, wait: L(2, '@thirty') - 200 + (z * 3 + 2 - j) * 160 })); }
    s += t.tag('30 parcels', 610, 586, { on: 2, now: ['2@thirty'], wait: '@parcels' });
    s += t.paper(736, 112, 448, 194, 'The first idea', '#A394B8', { on: 2, now: ['2@wool'], wait: '@wanted' }) + part([['teal', 800], ['brick', 868], ['blue', 936]].map(function (c) { return draw('YarnBall', c[1], 278, 1, { r: 32, c: c[0] }); }).join('') + text(990, 236, 'Better wool', B), KP({ on: 2, wait: '@wool' })) + t.txt(990, 272, 'Costs a lot', { on: 3, wait: '@costs' });
    s += t.ltag('Why did they come back?', 736, 340, { on: 3, now: ['3@why'], wait: '@why' });
    s += t.pic('Parcel', 810, 520, 2.5, { on: 4, now: ['4@parcel'], wait: '@open' }, {}, 0) + part(arrow('M880,500 H902', [914, 500], NAVY), { on: 4, cls: 'draw keep', wait: '@look' }) + t.hat(966, 540, .9, { on: 4, now: ['4@hat'], wait: '@look' }, { c: 'teal' });
    s += [['too small', '@small', 414], ['wrong color', '@wrong', 496], ['too late', '@late', 578]].map(function (m) { return t.memo(1108, m[2], m[0], { on: 5, now: ['5' + m[1]], wait: m[1] }, 152); }).join('');
    return { s: s };
  };

  // step 5: the piles, the count, and the line that was wrong
  S[5] = function () {
    var s = '', T = { x: 480, y: 480, f: 1.5 }, b = [-125, -45, 35, 118].map(function (u) { return at(T, u, 0, 39); }), PX = 916, PW = 268, i;
    var st = function (i, n, o, now) { var h = (n - 1) * 8 + 74; return part('<ellipse class="halo" cx="' + b[i][0] + '" cy="' + (b[i][1] - h / 2) + '" rx="50" ry="' + (h / 2 + 12) + '"/>' + draw('HatStack', b[i][0], b[i][1], 1, { n: n, s: .66, d: 8, c: [['teal', 'blue', 'plum', 'olive', 'brick', 'sand'], ['navy', 'plum', 'blue', 'teal'], ['brick', 'sand', 'olive', 'plum']][i] }), KP(Object.assign({ now: now || [] }, o))); };
    s += part(draw('LongTable', T.x, T.y, T.f, { U: 160, V: 27 }), KP({ on: 0 })) + t.owner(176, 474, 2.7, { on: 0, now: ['1@owner', '5@owner'], cls: 'keep' }, { pose: 'carry' });
    // he stands at the table, and the hats go from his hands to their piles
    var PUT = [[3, '@hats', '2@fourteen'], [2, '@similar', '2@eight'], [2, '@pile', '2@seven']], HAND = [236, 356];
    s += PUT.map(function (q, i) { return '<g id="h5' + i + '">' + st(i, q[0], { on: 1, off: q[2], wait: q[1] }) + '</g>'; }).join('');
    s += st(0, 14, { on: 2, wait: '@fourteen' }, ['4@largest']) + st(1, 8, { on: 2, wait: '@eight' }) + st(2, 7, { on: 2, wait: '@seven' });
    s += [['too small', '14', 0, 480, 146, '@fourteen', '@small'], ['wrong color', '8', 1, 640, 230, '@eight', '@color'], ['too late', '7', 2, 742, 314, '@seven', '@late']].map(function (q) { var x0 = b[q[2]][0] + 34, w = k.tw(q[0]) + 44; return part('<path class="lead" d="M' + (x0 + 8) + ',' + q[4] + ' H' + (q[3] - w / 2 - 4) + '"/>', KP({ on: 2, wait: q[5] })) + t.memo(q[3], q[4], q[0], { on: 2, now: ['2' + q[6]].concat(q[2] ? [] : ['4@pile']), wait: q[5] }) + t.big(q[3] + w / 2 + 14, q[4] + 12, q[1], { on: 2, wait: q[5] }); }).join('');
    s += t.hat(b[3][0], b[3][1], .6, { on: 3, now: ['3@baby'], wait: '@baby' }, { c: 'sand', buttons: 1, loose: 1, pom: 0 }) + t.memo(860, 470, 'loose button', { on: 3, now: ['3@loose'], wait: '@loose' }) + part('<path class="lead" d="M' + (b[3][0] + 40) + ',470 H766"/>', KP({ on: 3, wait: '@loose' })) + t.big(966, 482, '1', { on: 3, wait: '@button' });
    s += t.paper(PX, 112, PW, 178, 'Size table', '#5E9698', { on: 4, now: ['4@size', '5@line'], wait: '@size' }) + t.txt(PX + 26, 212, 'Medium', { on: 4, wait: '@table' }) + t.txt(PX + 26, 256, 'Large', { on: 4, wait: '@table' }) + t.txt(PX + PW - 26, 256, '60 cm', { on: 4, wait: '@table' }, { a: 'end' });
    s += t.txt(PX + PW - 26, 212, '57 cm', { on: 4, off: '5@corrected', wait: '@table' }, { a: 'end', s: t.BAD.s }) + t.txt(PX + PW - 26, 212, '55 cm', { on: 5, wait: '@corrected' }, { a: 'end', s: t.G.s }) + t.ltag('One line, no cost', PX, 334, { on: 5, now: ['5@cost'], wait: '@cost' });
    s += t.ltag('Better wool, old table', 860, 556, { on: 6, now: ['6@better'], wait: '@better' }) + part(draw('ParcelBox', 890, 632, 1.05) + draw('ParcelBox', 940, 632, 1.05) + text(984, 630, 'They come back'), KP({ on: 6, wait: '@come' })) + t.note(PX + PW, 410, 'Example parcels', { on: 2, wait: '@fourteen' }, 'end');
    var put = function (n) { return function (mv) { PUT.forEach(function (q, i) { var d = [HAND[0] - b[i][0], HAND[1] - b[i][1]], a = k.when(1, q[1], 0); k.fly('h5' + i, mv && n === 1, n === 1 ? [[0, d, 1], [a + 250, d, 1, 'ease-out'], [a + 600, [d[0] / 2, d[1] / 2 - 110 - i * 30], 1, 'ease-in'], [a + 1000, [0, 0], 1]] : [[0, [0, 0], 1]]); }); }; }, go = {};
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = put(n); });
    return { s: s, go: go };
  };

  // step 6: each part of the shop next to its part of the bot
  S[6] = function () {
    var s = '', X = 96, W = 1088, Y = 110, HD = 54, H = 94, C1 = 300, C2 = 650, R = [
      [draw('ParcelBox', 190, 0, 1.55), 24, 'A parcel', 'One answer, to open and read', 2, '@parcel', '@answer'],
      ['<rect class="sheet" x="146" y="-20" width="88" height="40" rx="3" style="fill:#FFFFFF;stroke:#CDBFA6"/><path d="M160,-6 h60 M160,6 h38" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>', 0, 'The note', 'The first fault in this answer', 3, '@note', '@first'],
      [draw('HatStack', 190, 0, 1, { n: 4, s: .5, d: 7 }), 34, 'A pile', 'A failure type: one kind of fault', 4, '@pile', '@failure'],
      ['<text x="190" y="13" text-anchor="middle" style="font-size:38px;font-weight:650">14</text>', 0, 'The number', 'The count: where to start', 5, '@number', '@count'],
      [draw('YarnBall', 172, 0, 1, { r: 19, c: 'teal' }) + draw('YarnBall', 210, 0, 1, { r: 19, c: 'brick' }), 20, 'Better wool', 'A larger model: not the first step', 6, '@wool', '@larger']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 5 * H + 4) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the hat shop', B) + text(C2, Y + 36, 'In the work on the bot', B), KP({ on: 0 }));
    s += t.txt(X + W - 26, Y + 36, 'Error analysis', { on: 1, wait: '@error' }, { a: 'end', s: 'font-weight:650;fill:' + NAVY });
    R.forEach(function (r, i) { var y = Y + HD + 2 + i * H + H / 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (y - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<g transform="translate(0 ' + (y + r[1]) + ')">' + r[0] + '</g>' + text(C1, y + 8, r[2]), KP({ on: 1, wait: 300 + i * 200 })) + part(arrow('M500,' + y + ' H600', [612, y], NAVY), { on: r[4], cls: 'draw keep', wait: i === 4 ? 0 : r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (y - 26) + '" width="520" height="52" rx="8"/>' + text(C2, y + 8, r[3]), KP({ on: r[4], now: [r[4] + r[6]], wait: r[6] })); });
    return { s: s };
  };

  // step 7: how the bot makes an answer, and the way of the record into a file
  S[7] = function () {
    var s = '', Y = 164, g = '', i, BL = ['#DCE5F4', '#8DA3C4'], TR = 96, TW = 400, TY = 372, LX = 560, LW = 280, FX = 904, FW = 280;
    s += t.block(96, Y - 36, 190, 72, 'Question', BL[0], BL[1], { on: 0, now: ['3@question', '5@question'] }, 'chat') + t.block(366, Y - 36, 190, 72, 'Search', '#E3EFE3', '#7FA487', { on: 1, now: ['3@search'], wait: '@bot' }) + k.llm(730, Y - 4, .72, 'm6', { on: 1, now: ['4@model'], wait: L(1, '@bot') + 300 }, 0) + t.txt(730, Y + 76, 'Model', { on: 1, wait: L(1, '@bot') + 300 }, { a: 'middle', s: t.bold }) + t.block(900, Y - 36, 190, 72, 'Answer', '#F0EDE6', '#B9AE9C', { on: 1, now: ['4@answer', '5@answer'], wait: L(1, '@made') + 200 }, 'chat');
    s += t.ar('M294,' + Y + ' H342', [354, Y], { on: 3, wait: '@question' }) + t.ar('M564,' + Y + ' H640', [652, Y], { on: 3, now: ['3@fits'], wait: '@fits' }) + t.ar('M806,' + Y + ' H876', [888, Y], { on: 4, now: ['4@writes'], wait: '@writes' });
    for (i = 0; i < 10; i++) g += k.page(384 + i * 27, 266, .52, 0);
    s += part(g, KP({ on: 2, wait: '@ten' })) + part(k.page(384 + 4 * 27, 266, .52, NAVY), KP({ on: 3, wait: '@picks' })) + t.txt(366, 316, '10 help texts', { on: 2, wait: '@help' }) + t.ar('M461,244 V218', [461, 206], { on: 3, wait: '@picks' }, NAVY, { a: -90 }) + t.txt(608, Y - 14, 'Text', { on: 3, wait: '@fits' }, { a: 'middle' });
    // the ten help texts of the shop (facts/shop.py); the search picks one, the fifth, as in the small row above
    s += ['Delivery time', 'Sizes', 'Shipping cost', 'Refunds', 'Returns', 'Made to order', 'Baby hats', 'Washing', 'Wool', 'Other countries'].map(function (q, i) { var x = 96 + i % 5 * 214, W1 = i % 5 === 4 ? 232 : 204, y = 404 + Math.floor(i / 5) * 92; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W1 + 12) + '" height="78" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W1 + '" height="66" rx="12"/>' + k.page(x + 22, y + 33, .6, 0) + text(x + 42, y + 41, q), KP({ on: 2, off: 5, now: i === 4 ? ['2@returns', '3@picks', '4@reads'] : i < 2 ? ['2' + ['@delivery', '@sizes'][i]] : [], wait: L(2, '@ten') + i * 90 })) + (i === 4 ? part(k.page(x + 22, y + 33, .6, NAVY), KP({ on: 3, off: 5, wait: '@picks' })) : ''); }).join('');
    s += t.paper(TR, TY, TW, 226, 'Trace: the record of one answer', NAVY, { on: 5, now: ['5@record'], wait: '@saves' }) + [['Question', 'How long until ...', '@question'], ['Help text', 'Returns', '@help'], ['Answer', 'In 14 days', '@answer']].map(function (r, i) { return t.row(TR, TY + 104 + i * 48, TW, r[0], r[1], { on: 5, now: ['5' + r[2]], wait: r[2] }); }).join('');
    s += t.ar('M506,484 H540', [552, 484], { on: 6, wait: '@keeps' }) + t.win(LX, TY, LW, 226, 'Langfuse', 'serve', { on: 6, now: ['6@langfuse'], wait: '@keeps' }) + [0, 1, 2].map(function (i) { return part(k.page(LX + 40, TY + 82 + i * 50, .6, NAVY) + text(LX + 66, TY + 90 + i * 50, ['Trace 1', 'Trace 2', 'Trace 3 ...'][i]), KP({ on: 6, wait: L(6, '@stores') + i * 250 })); }).join('');
    s += t.ar('M850,484 H884', [896, 484], { on: 7, now: ['7@exports'], wait: '@exports' }) + t.win(FX, TY, FW, 226, 'answers.csv', 'data', { on: 7, now: ['7@csv'], wait: '@exports' }) + part(['M' + FX + ',470 H' + (FX + FW), 'M' + FX + ',516 H' + (FX + FW), 'M' + FX + ',562 H' + (FX + FW), 'M' + (FX + 94) + ',422 V598', 'M' + (FX + 188) + ',422 V598'].map(function (d) { return '<path d="' + d + '" stroke="#C9D3E6" stroke-width="1.6"/>'; }).join('') + [0, 1, 2, 3].map(function (r) { return [0, 1, 2].map(function (c) { return '<path d="M' + (FX + 14 + c * 94) + ',' + (446 + r * 46) + ' h' + [62, 40, 54, 48][(r + c) % 4] + '" stroke="' + (r ? '#B9C1D0' : '#6E86AB') + '" stroke-width="5" stroke-linecap="round"/>'; }).join(''); }).join(''), KP({ on: 7, wait: '@file' })) + t.tag('30 traces', FX + FW / 2, 626, { on: 7, now: ['7@thirty'], wait: '@thirty' });
    return { s: s, go: {} };
  };

  // step 8: read from the top, stop at the first fault
  var X = 624, W = 560, third = function (y, h, icon, name, rows, o) { return t.third(X, y, W, h, icon, name, rows, o); };
  S[8] = function () {
    var s = '';
    s += third(112, 104, 'chat', 'Question', ['How long until my hat gets here?'], { on: 0, now: ['2@question'] }) + third(240, 170, 'data', 'Help text from the search', ['Returns', 'You can send a hat back within 30', 'days if nobody wore it. ...'], { on: 0, now: ['3@returns'] }) + third(434, 104, 'chat', 'Answer', ['Your hat will arrive in 14 days.'], { on: 0, now: ['5@fourteen'] });
    s += part(arrow('M' + (X - 26) + ',116 V222', [X - 26, 234], NAVY, { a: 90 }), { on: 1, cls: 'draw keep', wait: '@top' }) + part(label(0, 164, 'Read from the top', null, { right: X - 48 }), { on: 1, now: ['1@top'], wait: '@reads' });
    s += t.card(96, 250, 356, ['Delivery', '2 days + 3 to 5 days'], { on: 3, now: ['3@delivery'], wait: L(3, '@not') }, GREEN) + part('<path d="M466,297 H596" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="3 8" stroke-linecap="round"/>' + k.cross(531, 297), KP({ on: 3, wait: '@delivery' })) + t.txt(96, 380, 'The search did not pick it', { on: 3, wait: '@delivery' });
    s += part('<rect x="' + (X - 9) + '" y="231" width="' + (W + 18) + '" height="188" rx="15" fill="none" stroke="' + RED + '" stroke-width="3"/>', KP({ on: 4, wait: '@first' })) + t.ltag('First fault: the search', X, 588, { on: 4, now: ['4@first'], wait: '@first' }) + t.txt(X + 270, 596, 'Then the wrong days', { on: 5, wait: '@after' }, t.BAD);
    s += t.memo(206, 462, 'wrong help text', { on: 4, now: ['4@wrong', '6@first'], wait: '@note' }) + t.txt(330, 470, 'Only the first fault', { on: 6, wait: '@only' });
    s += part(k.cell(120, 550, 'ok', 44) + text(152, 558, 'Pass', B), KP({ on: 7, wait: '@pass' })) + part(k.cell(256, 550, 'bad', 44) + text(288, 558, 'Fail', B), KP({ on: 7, now: [], wait: '@fail' }));
    s += part([1, 2, 3, 4, 5].map(function (i) { return '<circle cx="' + (76 + i * 44) + '" cy="616" r="17" fill="#F1F3F7" stroke="#C3CAD8" stroke-width="1.5"/>' + text(76 + i * 44, 624.4, String(i), { a: 'middle', c: 'k' }); }).join('') + text(334, 624, 'needs more time', { c: 'k' }), KP({ on: 8, wait: '@score' }));
    return { s: s };
  };

  // step 9: the file in a spreadsheet. The question of each fault: facts/run-4b-k1.jsonl
  S[9] = function () {
    var s = '', X = 88, W = 1104, Y = 106, C = [X + 24, 494, 650, 806, 910], H = 62, y = function (i) { return Y + 134 + i * H; }, FA = [1, 2, 6, 8, 9, 17, 21, 22, 24, 25, 28, 29, 30], R = [
      [['How long until my hat gets here?', 0, 0], ['In 14 days', 0, 0], ['returns', 0, 0], ['Fail', 1, '@result'], ['wrong help text', 1, '@note']],
      [['Do you ship to Canada?', 2, '@canada'], ['Yes', 2, '@yes'], ['to Canada', 2, '@yes'], ['Pass', 2, '@pass'], ['', 2, 0]],
      [['I need it by Saturday.', 3, '@saturday'], ['Yes', 4, '@yes'], ['3 to 5 days', 4, '@three'], ['Fail', 5, '@note'], ['right text, used badly', 5, '@right#2']],
      [['Do you gift wrap?', 6, '@gift'], ['No', 6, '@invents'], ['nothing', 6, '@text'], ['Fail', 6, '@invents'], ['no help text, invented', 6, '@answer']]];
    s += t.win(X, Y, W, 60 + 50 + 4 * H, 'Spreadsheet: answers.csv', 'data', { on: 0, now: ['1@spreadsheet'] }) + part('<path d="M' + X + ',' + (Y + 100) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + [1, 2, 3].map(function (i) { return '<path d="M' + (X + 14) + ',' + (y(i) - 40) + ' H' + (X + W - 14) + '" stroke="#E3E7EF" stroke-width="1.6"/>'; }).join('') + ['Question', 'Answer', 'Help text'].map(function (h, i) { return text(C[i], Y + 84, h, B); }).join(''), KP({ on: 0 }));
    s += part('<rect class="hl" x="' + (C[3] - 12) + '" y="' + (Y + 58) + '" width="92" height="38" rx="7"/>' + text(C[3], Y + 84, 'Result', B), KP({ on: 1, now: ['1@result'], wait: '@result' })) + part('<rect class="hl" x="' + (C[4] - 12) + '" y="' + (Y + 58) + '" width="270" height="38" rx="7"/>' + text(C[4], Y + 84, 'Note', B), KP({ on: 1, now: ['1@note'], wait: '@note' }));
    R.forEach(function (r, i) { r.forEach(function (c, j) { if (!c[0]) return; s += part('<rect class="hl" x="' + (C[j] - 12) + '" y="' + (y(i) - 28) + '" width="' + [384, 146, 146, 92, 270][j] + '" height="42" rx="7"/>' + text(C[j], y(i), c[0], j === 3 ? (c[0] === 'Pass' ? t.G : t.BAD) : j === 4 ? B : {}), KP({ on: c[1], now: c[1] && (j === 4 || j === 0) ? [c[1] + c[2]] : [], wait: c[2] })); }); });
    // the thirty answers: a square gets its colour when she has read it (the numbers of the questions in the run: 2, 3, 9, 22)
    var ce = function (n, st, o) { return t.sq(118 + (n - 1) % 15 * 48, 520 + Math.floor((n - 1) / 15) * 48, st, 40, o); }; for (var c30 = 1; c30 <= 30; c30++) s += ce(c30, 'off', { on: 1, wait: L(1, '@opens') + c30 * 30 });
    s += ce(2, 'bad', { on: 1, wait: '@note' }) + ce(3, 'ok', { on: 2, wait: '@pass' }) + ce(9, 'bad', { on: 5, wait: '@note' }) + ce(22, 'bad', { on: 6, wait: '@invents' }) + t.ltag('30 answers', 850, 544, { on: 1, off: '7@seventeen', now: [], wait: '@opens' });
    s += k.cells(118, 520, 30, 15, function (i) { return FA.indexOf(i + 1) < 0 ? 'ok' : 'bad'; }, { on: 7, wait: '@reads', step: 60 }, 40, 48) + t.ltag('17 pass', 850, 520, { on: 7, now: ['7@seventeen'], wait: '@seventeen' }) + t.ltag('13 notes', 850, 568, { on: 7, now: ['7@thirteen'], wait: '@thirteen' });
    s += t.note(96, 626, 'Real run: 30 example questions, qwen3.5:4b, marked by hand', { on: 7, wait: '@thirty' });
    return { s: s };
  };
})();
