/* Steps 9 to 17 */
(function () {
  var BIG = 10404, SMALL = 586;   // tokens of the full call (facts/out.txt, rows)
  var k = KIT, S = k.S, t = k.m2, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, X = t.PX, Y = t.PY, W = t.PW;
  var BADT = 'font-weight:650;fill:#8E4636';

  // step 9: the number of the station
  S[9] = function () {
    var s = t.hall({ on: 0 }) + t.machine('old', { on: 0, now: ['1@old', '4@machine'] }) + t.machine('new', { on: 0, now: ['5@new'] }) + t.victor('old', { on: 0, now: ['1@victor', '2@victor', '3@he'] });
    s += t.mlab('old', 'Old machine', { on: 0, now: ['1@old'] }) + t.mlab('new', 'New machine', { on: 5, now: ['5@new'], wait: '@new' });
    s += t.front('old', 316, { on: 0, off: '5@new' }) + t.ftitle('Tickets', { on: 0, off: '5@new' }) + ['Zone', 'Tariff code'].map(function (n, i) { return t.field(i, n, { on: 0, off: '5@new' }) + t.val(i, i ? '10' : '2', { on: 0, off: '5@new' }); }).join('');
    s += t.field(2, 'Number of this station', { on: 0, off: '5@new', now: ['1@number', '2@number', '3@field'] }) + part(text(X + W - 107, Y + 239, '?', { a: 'middle', s: BADT }), KP({ on: 2, off: '3@types', wait: '@know' })) + t.val(2, '1', { on: 3, off: '5@new', wait: '@types' });
    s += part(label(0, Y + 354, 'A guess', null, { left: X }), { on: 4, off: '5@new', now: ['4@guess'], wait: '@guess' }) + t.note(X + 128, Y + 361, 'the machine cannot see it', { on: 4, off: '5@new', wait: '@guess' });
    s += t.front('new', 316, { on: 5, wait: '@new' }) + t.ftitle('Where do you go?', { on: 5, wait: '@new' }) + t.btn(0, { on: 5, wait: '@new' }) + t.num(0, { on: 5, wait: '@new' }) + t.btext(0, 'To the airport', { on: 5, wait: '@new' });
    s += t.row(X + 18, Y + 214, W - 36, 'This station', '317', { on: 5, now: ['5@number'], wait: '@number' }) + t.note(X + 42, Y + 252, 'already inside, example number', { on: 5, wait: '@inside' });
    s += t.card(X, 470, W, ['Ask only for a value', 'that the reader can know'], { on: 6, now: ['6@value'], wait: '@asks' }, GREEN);
    return { s: s };
  };

  // step 10: the ID of the user
  S[10] = function () {
    var s = '', Xb = 560, w = 624, R = [['current_user', 12, '3@invented'], ['Six other values', 7], ['Asked Victor', 1]], y = [206, 254, 302], n = 0;
    s += t.paper(96, 112, 400, 224, 'Fields of the tool', '#6B87B5', { on: 0 }) + t.row(96, 206, 400, 'payee', 'City Power', { on: 0 }) + t.row(96, 254, 400, 'status', 'UNPAID', { on: 0 }) + t.row(96, 302, 400, 'user_id', '?', { on: 1, off: '6@field', now: ['1@id', '2@id'], wait: '@id' });
    s += part('<rect x="110" y="272" width="372" height="44" rx="8" fill="none" stroke="#B9C1D0" stroke-width="1.6" stroke-dasharray="6 5"/>' + text(296, 302, 'field taken out', { a: 'middle', c: 'k' }), KP({ on: 6, wait: '@out' }));
    s += t.paper(Xb, 112, w, 224, 'What the model sent as user_id, 20 runs', '#84749B', { on: 3, wait: 0 });
    s += R.map(function (r, i) { var on = i === 0 ? 3 : 3, d = i === 2 ? L(3, '@asked') : L(3, '@invented', i * 500); return part('<rect class="hl" x="' + (Xb + 12) + '" y="' + (y[i] - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(Xb + 24, y[i], r[0]), KP({ on: on, now: i ? (i === 2 ? ['3@asked'] : []) : ['4@current'], wait: d })) + t.grid(Xb + 226, y[i] - 19, t.rep(r[1], i === 2 ? 'ok' : 'bad', 0), 12, on, d, 45, 20) + part(text(Xb + w - 22, y[i], r[1], { a: 'end', s: t.bold }), KP({ on: on, wait: d + 300 })); }).join('');
    s += t.note(Xb, 366, 'Real runs of a small model on our computer', { on: 3, wait: '@runs' });
    s += part(k.halo(140, 560, 36, 17) + draw('Figure', 140, 560, 1.2, Object.assign({ pose: 'phone' }, k.CAST.Victor)) + label(140, 602, 'Victor'), { on: 0, now: ['2@victor', '5@victor'] });
    s += part(k.msg(224, 470, ['How much do I owe City Power?'], { fill: '#DCE5F4' }).s, KP({ on: 0, off: '5@signed' }));
    s += t.card(224, 452, 250, ['Signed in', 'ID: u-100'], { on: 5, now: ['5@signed'], wait: '@signed' }) + part(arrow('M486,499 H550', [562, 499], NAVY), { on: 5, cls: 'draw keep', wait: '@code' });
    s += t.card(574, 452, 270, ['Your code', 'user_id = u-100'], { on: 5, now: ['6@code'], wait: '@code' });
    s += part(arrow('M856,499 H914', [926, 499], NAVY), { on: 7, cls: 'draw keep', wait: 0 }) + t.card(938, 452, 246, ['Database', 'Only his own bills'], { on: 7, now: ['7@bills'], wait: 0 }, GREEN);
    return { s: s };
  };

  // step 11: the check in the code
  S[11] = function () {
    var s = '', c = k.words(296, 212, ['UNPAID', 'PAID', 'ANY'], { gap: 10 });
    s += t.paper(96, 112, 540, 200, 'Fields of the tool', '#6B87B5', { on: 0 }) + t.row(96, 220, 540, 'status', '', { on: 1, now: ['2@status'], wait: '@values' }) + t.row(96, 280, 540, 'limit', '', { on: 1, now: ['5@ten'], wait: '@value' });
    s += c.map(function (q, i) { return part(q.s, { on: 2, now: [], cls: 'keep', wait: ['@unpaid', '@paid', '@any'][i] }); }).join('') + part(text(296, 280, '1 to 10', B), KP({ on: 5, wait: '@ten' }));
    s += part(arrow('M650,212 H692', [704, 212], NAVY), { on: 3, cls: 'draw keep', wait: '@list' }) + part(label(0, 212, 'enum: a fixed list', null, { left: 716 }), { on: 3, now: ['3@enum'], wait: '@list' });
    s += part(label(0, 280, 'Only a request to the model', null, { left: 716 }), { on: 4, now: ['4@request'], wait: '@only' });
    s += k.brain(214, 484, .8, 'm11', { on: 1, off: '6@eleven', now: ['1@model', '4@model'], wait: '@model' }) + part(arrow('M306,484 H1040', [1052, 484], '#8793AC', { dash: 1 }), KP({ on: 1, off: '6@eleven', wait: '@model' })) + part(k.dev('bill', 1130, 484, .95) + text(1130, 556, 'Database', { a: 'middle' }), KP({ on: 0 }));
    s += part(k.msg(96, 340, ['Show me my last 50 paid bills.'], { fill: '#DCE5F4' }).s, KP({ on: 5, wait: '@asked' }));
    s += t.grid(96, 412, t.rep(11, 'bad', 9, 'off'), 10, 6, L(6, '@eleven'), 40, 30) + part(label(0, 520, '11 of 20 sent 50', null, { left: 96 }), { on: 6, now: ['6@fifty'], wait: '@sent' }) + t.note(96, 570, 'Real runs of a small model on our computer', { on: 6, wait: '@runs' });
    s += part(arrow('M486,484 H536', [548, 484], NAVY), { on: 7, cls: 'draw keep', wait: 0 }) + part(k.paper(560, 400, 420, 170, 'Check in your code', '#5C8A67') + k.mono(584, 496, k.tok.k('if not') + ' 1 &lt;= limit &lt;= 10:') + k.mono(584, 536, '    stop'), KP({ on: 7, wait: '@code' })) + part(arrow('M992,484 H1026', null, RED, { dash: 1 }) + k.cross(1040, 484), KP({ on: 7, wait: '@opens' }));
    return { s: s, dy: 14 };
  };

  // step 12: the card and the coins
  S[12] = function () {
    var s = t.hall({ on: 0 }) + t.machine('old', { on: 0, now: ['3@old'] }) + t.machine('new', { on: 0, now: ['1@machine', '2@machine'] }) + t.victor('new', { on: 0, now: ['1@victor', '6@victor'] });
    var tx = function (i, a, b, o, off) { return part('<rect class="hl" x="' + (X + 30) + '" y="' + (Y + 134 + i * 84) + '" width="' + (W - 60) + '" height="74" rx="8"/>' + k.small(X + 42, Y + 160 + i * 84, a) + text(X + 42, Y + 192 + i * 84, b, B), KP(o)); };
    s += t.front('new', 322, { on: 0 }) + t.ftitle('To the airport', { on: 0 }) + part(text(X + W - 42, Y + 58, '$4.00', { a: 'end', s: t.bold }), KP({ on: 0 }));
    s += part('<rect x="' + (X + 42) + '" y="' + (Y + 78) + '" width="68" height="44" rx="6" fill="#A394B8" stroke="#84749B" stroke-width="1.4"/><path d="M' + (X + 42) + ',' + (Y + 91) + ' h68" stroke="#5E5273" stroke-width="7"/><path d="M' + (X + 50) + ',' + (Y + 110) + ' h22" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' + text(X + 126, Y + 108, 'Card'), KP({ on: 1, wait: '@card' })) + part(k.cross(X + 206, Y + 100), KP({ on: 2, wait: '@take' }));
    s += part(label(0, 482, 'Old machine: error 12', null, { left: X }), { on: 3, off: '6@pays', now: ['3@number'], wait: '@number' });
    s += tx(0, '', 'This card does not work here.', { on: 4, off: '5@first', now: ['4@card'], wait: '@card' }) + tx(1, '', 'Please use coins.', { on: 4, off: '5@second', now: ['4@coins'], wait: '@please' });
    s += tx(0, 'What went wrong', 'This card does not work here.', { on: 5, now: ['5@first'], wait: '@first' }) + tx(1, 'What to do next', 'Please use coins.', { on: 5, now: ['5@second'], wait: '@second' });
    s += [0, 1, 2, 3].map(function (i) { return part('<circle cx="' + (X + 24 + i * 40) + '" cy="548" r="17" fill="#E6D9B8" stroke="#A58F5E" stroke-width="1.8"/><circle cx="' + (X + 24 + i * 40) + '" cy="548" r="11.5" fill="none" stroke="#C4B07F" stroke-width="1.4"/>' + text(X + 24 + i * 40, 556, '1', { a: 'middle', s: 'font-size:20px;font-weight:650' }), KP({ on: 6, wait: L(6, '@coins') + i * 120 })); }).join('');
    s += part(arrow('M884,548 H918', [930, 548], GREEN), { on: 6, cls: 'draw keep', wait: '@pays' }) + part(t.ticket(1062, 548, 'To the airport', .96), KP({ on: 6, wait: '@ticket' }));
    return { s: s };
  };

  // step 13: two errors, 20 runs each
  S[13] = function () {
    var s = '', gx = 594, row = function (y, n, on, w, dt) { return t.grid(gx, y, t.rep(n, 'ok', 20 - n, 'off'), 10, on, w, dt || 40, 34); };
    s += k.brain(170, 176, .72, 'm13', { on: 0, now: ['1@model', '2@searched'] }) + part(arrow('M250,176 H296', [308, 176], NAVY), { on: 2, cls: 'draw keep', wait: '@searched' });
    s += t.card(320, 129, 300, ['Search for a bill', 'gas, UNPAID'], { on: 2, now: ['2@gas'], wait: '@searched' }) + part(arrow('M632,176 H678', [690, 176], NAVY), { on: 2, cls: 'draw keep', wait: '@found' }) + t.card(702, 129, 300, ['The tool', 'Found nothing'], { on: 2, now: ['2@nothing'], wait: '@found' });
    s += t.card(96, 296, 460, ['Error 400'], { on: 3, now: ['3@error'], wait: '@error' }, RED) + row(289, 0, 3, L(3, '@no')) + part(text(1012, 334, '0 of 20', { s: 'font-size:30px;font-weight:650' }), KP({ on: 3, wait: '@twenty' }));
    s += t.card(96, 402, 460, ['No UNPAID bills match payee \'gas\'.', 'Try payee \'\' or status ANY.'], { on: 4, now: ['4@next'], wait: '@said' }, GREEN) + row(412, 13, 5, L(5, '@thirteen')) + part(text(1012, 457, '13 of 20', { s: 'font-size:30px;font-weight:650' }), KP({ on: 5, wait: '@twenty' }));
    s += part(text(gx, 272, 'Runs with a new search', B), KP({ on: 3, wait: '@sent' })) + t.note(gx, 520, 'Real runs of a small model on our computer', { on: 3, wait: '@run' });
    s += part(k.halo(130, 626, 26, 12) + draw('Figure', 130, 626, .98, Object.assign({}, k.CAST.Victor, { flip: 1 })), KP({ on: 6, now: ['6@victor'], wait: '@victor' })) + part(k.halo(200, 626, 26, 12) + draw('Figure', 200, 626, .98, { top: '#8E9F66', topD: '#72824E', hair: '#8A6A4A', cut: 'short', wears: 'blazer', pants: '#5A5346', pantsD: '#484237', flip: 1 }), KP({ on: 6, now: ['6@person'], wait: '@person' })) + part(label(0, 590, 'Victor can ask', null, { left: 240 }), { on: 6, now: ['6@ask'], wait: '@ask' });
    s += part(label(0, 590, 'The model has only the text of the tool', null, { left: gx }), { on: 7, now: ['7@text'], wait: '@model' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m13', mv, [L(2, '@searched')]); }, 5: function (mv) { if (mv) k.pulse('m13', mv, [L(5, '@thirteen')]); } } };
  };

  // step 14: a small result
  S[14] = function () {
    var s = '', xb = 420, full = 640, i, rows = '', one = '', cell = function (j, c, st) { return '<rect x="' + (xb + (j % 20) * 32) + '" y="' + (232 + Math.floor(j / 20) * 24) + '" width="27" height="18" rx="3" fill="' + c + '" stroke="' + st + '" stroke-width="1.2"/>'; };
    for (i = 0; i < 60; i++) rows += cell(i, '#E6ECF6', '#8DA3C4');
    // at the left: the ticket and the price list of the station
    s += part(t.ticket(214, 178, 'To the airport', .94), KP({ on: 0, now: [] })) + part(label(214, 250, 'One ticket'), { on: 1, now: ['1@ticket'], wait: '@one' });
    s += part('<g opacity=".95"><rect class="sheet" x="124" y="292" width="180" height="280" rx="8"/><path d="M140,322 h90 M140,344 h70 M140,366 h96 M140,388 h80 M140,410 h64 M140,432 h92 M140,454 h74 M140,476 h88 M140,498 h60 M140,520 h84 M140,542 h70" stroke="#C3CAD8" stroke-width="5" stroke-linecap="round"/><path d="M262,322 h26 M262,344 h26 M262,366 h26 M262,388 h26 M262,410 h26 M262,432 h26 M262,454 h26 M262,476 h26 M262,498 h26 M262,520 h26 M262,542 h26" stroke="#8DA3C4" stroke-width="5" stroke-linecap="round"/></g>', KP({ on: 1, wait: '@full' })) + part(label(214, 606, 'Full price list'), { on: 1, now: ['1@list'], wait: '@price' });
    s += part('<path d="M372,116 V624" stroke="#D3D8E3" stroke-width="1.6"/>', KP({ on: 0 })) + part(text(xb, 146, 'What the tool sends back', B), KP({ on: 2, wait: '@result' })) + part(label(0, 138, 'The model reads all of it', null, { right: 1184 }), { on: 2, now: ['2@reads'], wait: '@model' });
    s += part(text(xb, 214, '60 bills, all fields'), KP({ on: 3, wait: '@sixty' })) + part(rows, KP({ on: 3, wait: '@bills' }));
    s += part('<rect x="' + xb + '" y="316" width="' + full + '" height="34" rx="6" fill="#C9A79C" stroke="#A06353" stroke-width="1.2"/>', KP({ on: 4, wait: '@tokens' })) + part(text(xb, 384, BIG.toLocaleString('en') + ' tokens', B), KP({ on: 4, wait: '@tokens' }));
    s += part(text(xb, 446, '1 bill, five fields'), KP({ on: 5, wait: '@one' })) + part('<rect x="' + xb + '" y="464" width="27" height="18" rx="3" fill="#E6EFE6" stroke="' + GREEN + '" stroke-width="1.4"/>', KP({ on: 5, wait: '@bill' })) + part('<rect x="' + xb + '" y="502" width="' + Math.round(full * SMALL / BIG) + '" height="34" rx="6" fill="#A9C5AE" stroke="' + GREEN + '" stroke-width="1.2"/>', KP({ on: 6, wait: '@tokens' })) + part(text(xb, 570, SMALL.toLocaleString('en') + ' tokens', B), KP({ on: 6, wait: '@tokens' }));
    s += part(label(0, 520, 'The same amount in the answer', null, { left: xb + 180 }), { on: 6, now: ['6@same'], wait: '@answer' }) + t.note(xb, 616, 'Tokens of the full call', { on: 4, wait: '@tokens' }) + part(label(0, 608, 'Let your code search', null, { right: 1184 }), { on: 7, now: ['7@code'], wait: '@code' });
    return { s: s };
  };

  // step 15: the tokens of the tools
  S[15] = function () {
    var s = '', x0 = 250, full = 760, D = [[1, 457, 3, '@one', '@tokens'], [10, 2590, 4, '@ten', '@two'], [30, 7350, 5, '@thirty', '@seven']], i, tool = function (x, y) { return '<rect x="' + x + '" y="' + y + '" width="30" height="38" rx="5" fill="#fff" stroke="#8DA3C4" stroke-width="1.4"/><path d="M' + (x + 7) + ',' + (y + 10) + ' h16 M' + (x + 7) + ',' + (y + 18) + ' h16 M' + (x + 7) + ',' + (y + 26) + ' h9" stroke="#B9C1D0" stroke-width="2.4" stroke-linecap="round"/>'; };
    s += Array.from({ length: 15 }, function (_, i) { return part(tool(96 + i * 42, 150), KP({ on: i < 3 ? 0 : 1, wait: i < 3 ? 0 : L(1, '@many') + i * 40 })); }).join('');
    s += part(arrow('M740,169 H800', [812, 169], NAVY), { on: 2, cls: 'draw keep', wait: '@reads' }) + k.brain(900, 170, .72, 'm15', { on: 0, now: ['2@model'] }, 0) + part(label(0, 170, 'In each call', null, { left: 990 }), { on: 2, now: ['2@each#2'], wait: '@each' });
    s += D.map(function (d, i) { var y = 288 + i * 62; return part(text(x0 - 18, y + 8, d[0] + (i ? ' tools' : ' tool'), { a: 'end' }), KP({ on: 0, now: [d[2] + d[3]] })) + part('<rect x="' + x0 + '" y="' + (y - 18) + '" width="' + Math.max(6, full * d[1] / 7350) + '" height="36" rx="6" fill="' + (i === 2 ? '#C9A79C' : '#A9B9D6') + '" stroke="' + (i === 2 ? '#A06353' : '#6E86AB') + '" stroke-width="1.2"/>', KP({ on: d[2], wait: d[4] })) + part(text(x0 + full * d[1] / 7350 + 16, y + 8, d[1].toLocaleString('en'), B), KP({ on: d[2], wait: d[4] })); }).join('');
    s += t.note(x0, 474, 'Tokens for one short question. Measured on our computer.', { on: 3, wait: '@tokens' });
    s += part(text(96, 540, '8 calls', B), KP({ on: 6, wait: '@eight' })) + Array.from({ length: 8 }, function (_, i) { return part('<rect x="' + (x0 + i * 88) + '" y="512" width="80" height="42" rx="7" fill="#F4E8E3" stroke="#A06353" stroke-width="1.3"/>' + text(x0 + 40 + i * 88, 541, '7,350', { a: 'middle' }), KP({ on: 6, wait: L(6, '@eight') + i * 130 })); }).join('') + part(text(x0 + 716, 541, '= 58,800 tokens', B), KP({ on: 6, wait: '@times' }));
    s += part(label(0, 612, 'Only the tools that the questions need', null, { left: x0 }), { on: 7, now: ['7@tools'], wait: '@only' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m15', mv, [L(2, '@reads')]); } } };
  };

  // step 16: a payment with a yes and a key
  S[16] = function () {
    var s = '', xa = 400, wa = 340, xs = 860, ws = 324, KEY = 'BILL-2040:day-28', yb = 440;
    s += k.brain(180, 232, .84, 'm16', { on: 0, now: ['3@model', '4@model'] });
    s += t.paper(xs, 112, ws, 262, 'Payment service', '#A06353', { on: 0 }) + part(text(xs + 24, 212, 'Money moved'), KP({ on: 0 })) + part(text(xs + ws - 24, 212, '$0', { a: 'end', s: t.bold }), KP({ on: 0, off: '3@yes' })) + part(text(xs + ws - 24, 212, '$62.40', { a: 'end', s: t.bold }), KP({ on: 3, wait: '@yes' }));
    s += part(k.win(xa, 112, wa, 262, 'Bill app', 'chat'), KP({ on: 1, wait: '@tool' })) + part(text(xa + 24, 206, 'Pay City Power') + text(xa + wa - 24, 206, '$62.40', { a: 'end', s: t.bold }), KP({ on: 2, now: [], wait: '@company' })) + part('<rect class="btn" x="' + (xa + 24) + '" y="238" width="138" height="46" rx="8"/>' + text(xa + 93, 269, 'No', { a: 'middle' }), KP({ on: 2, wait: '@amount' })) + part('<rect class="btn" x="' + (xa + 178) + '" y="238" width="138" height="46" rx="8"/>' + text(xa + 247, 269, 'Yes', { a: 'middle' }), KP({ on: 2, off: '3@yes', wait: '@amount' })) + part('<rect x="' + (xa + 178) + '" y="238" width="138" height="46" rx="8" fill="#5C8A67" stroke="#5C8A67" stroke-width="1.4"/>' + text(xa + 247, 269, 'Yes', { a: 'middle', s: 'fill:#fff' }), KP({ on: 3, wait: '@yes' }));
    s += t.note(xa + 24, 340, 'Example payment', { on: 2, wait: '@amount' });
    s += part(arrow('M268,212 H376', [388, 212], NAVY), { on: 1, cls: 'draw keep', wait: '@tool' }) + part(text(328, 192, 'Call 1', { a: 'middle' }), KP({ on: 1, wait: '@tool' })) + part(arrow('M752,212 H836', [848, 212], NAVY), { on: 3, cls: 'draw keep', wait: '@yes' });
    s += part(k.halo(570, 606, 36, 17) + draw('Figure', 570, 606, 1.16, Object.assign({ pose: 'phone' }, k.CAST.Victor)), { on: 2, now: ['2@victor', '3@victor'], wait: '@victor' }) + part(label(0, 570, 'Victor decides', null, { left: 620 }), { on: 3, now: ['3@says'], wait: '@victor' });
    s += part(arrow('M180,350 V' + (yb - 16) + ' Q180,' + yb + ' 196,' + yb + ' H836', [848, yb], NAVY, { dash: 1 }), KP({ on: 4, wait: '@same' })) + part(text(210, yb - 16, 'Call 2, the same payment'), KP({ on: 4, wait: '@second' }));
    s += t.row(xs, 262, ws, KEY, '', { on: 5, now: ['5@key', '6@key'], wait: '@key' }) + t.note(xs + 24, 300, 'the key of this payment', { on: 5, wait: '@key' });
    s += t.card(xs, 400, ws, ['Your code', 'Is this payment new?'], { on: 4, off: '6@same', now: ['4@call'], wait: '@same' });
    s += t.card(xs, 400, ws, ['The same key again', 'No more money moves'], { on: 6, now: ['6@money'], wait: '@same' }, GREEN);
    return { s: s };
  };

  // step 17: the answer, the list, one thing to do
  S[17] = function () {
    var C = k.chatPlace({ name: 'Victor', app: 'Bill app', x: 224, y: 112, w: 420, h: 262, nx: 140, ny: 330 }), s = '', x = 684, w = 500, R = [['One full task', 2, '@task'], ['A text that says when to use it', 2, '@text'], ['Only values that the model knows', 3, '@values'], ['A small result', 4, '@small'], ['Errors with a next step', 4, '@error']];
    s += part(k.win(224, 112, 420, 262, 'Bill app'), KP({ on: 0 })) + C.who({ on: 0, now: ['1@victor'] }) + C.q(182, ['How much do I owe City Power?'], { on: 0 }) + C.a(254, ['You owe City Power $62.40.'], { on: 1, now: ['1@sixty'], wait: '@amount' }, '#E3EDE3') + t.note(240, 344, 'Real answer with the good tool', { on: 1, wait: '@sixty' });
    s += t.paper(x, 112, w, 320, 'A good tool', '#5C8A67', { on: 1, wait: '@tool' }) + R.map(function (r, i) { var y = 212 + i * 48; return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + k.tick(x + 38, y - 8) + text(x + 66, y, r[0]), KP({ on: r[1], now: [r[1] + r[2]], wait: r[2] })); }).join('');
    s += t.paper(96, 470, 700, 154, 'One tool of your own', NAVY, { on: 5, wait: '@tool' });
    s += [['Name', '@name', 122], ['Description', '@description', 230], ['Fields', '@fields', 400]].map(function (q) { return part(label(0, 582, q[0], null, { left: q[2] }), { on: 5, now: ['6' + q[1]], wait: L(5, '@own') }); }).join('') + part(label(0, 582, 'Code', null, { left: 510 }), { on: 5, off: '5@hide', wait: '@own' }) + part(k.slot(510, 582, 236, 'Code: hidden'), KP({ on: 5, wait: '@hide' }));
    s += t.card(836, 490, 348, ['Can you use the tool', 'from this text alone?'], { on: 7, now: ['7@text'], wait: '@you' }, GREEN);
    return { s: s };
  };
})();
