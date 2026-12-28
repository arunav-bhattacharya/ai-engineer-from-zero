/* Steps 7, 8, 9, 14 and 15: the chance of each piece, the block of the schema, the shares again, each next place, and why a model invents an amount. All chances are example numbers (labs/w03/schema_block.py). */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, b = k.sb, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = k.when, B = w.B, bold = 'font-weight:650', NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, mix = b.mix, PC = b.PC;
  var P4 = ['about', '1', '4', 'maybe'], V4 = [50, 30, 10, 10], P3 = ['not given', '4', 'null'], V3 = [90, 6, 4], BX = 206, BW = 560, Y1 = 556, Y2 = 612;

  // step 7: the model gives each possible piece a chance
  S[7] = function () {
    var s = '', T = b.table(P4), F = { off: 6 }, at = [[7, '@about', '@fifty'], [7, '@digit', '@thirty'], [8, '@digit', '@ten'], [8, '@maybe', '@ten#2']], y = 330, bx = T.X(2), bw = 700;
    s += w.txt(96, b.RY + 8, 'The reply', { on: 0 }, B) + [0, 1, 2].map(function (i) { return b.put(i, 0, { on: i ? 1 : 0, now: ['4@reply'], wait: i ? L(1, '@pieces', 0) + i * 380 : 0 }); }).join('');
    s += b.slot(476, 120, '?', { on: 2, off: 9, now: ['2@place', '4@colon'], wait: '@place' });
    // the way to a chance
    s += k.duoI('llm', 96, y, 370, 'The model', 'Writes piece after piece', { on: 0, off: 6, now: ['1@model'] }) + w.ar('M474,' + (y + 47) + ' H500', [512, y + 47], mix(F, { on: 2, wait: '@points' })) + t.duo(520, y, 312, 'Points', 'For every possible piece', mix(F, { on: 2, now: ['2@points', '3@points'], wait: '@points' }), NAVY) + w.ar('M840,' + (y + 47) + ' H866', [878, y + 47], mix(F, { on: 3, wait: '@chance' })) + t.duo(886, y, 298, 'Chances', 'One for each piece', mix(F, { on: 3, now: ['3@chance'], wait: '@chance' }), C.blue);
    s += w.note(886, y + 130, 'How: see “Temperature”', mix(F, { on: 3, wait: '@temperature' }));
    s += w.ltag('The email: Please pay 120.50 …', 640, b.RY, { on: 5, now: ['5@hundred'], wait: '@email' });
    // the four pieces
    s += T.sheet({ on: 6, wait: '@look' }) + T.head(0, { on: 6, wait: '@look' }) + b.names(T, P4, function (r) { return { on: 6, wait: L(6, '@four', 0) + r * 160 }; }, [['7@about', '9@about'], ['7@digit'], ['8@digit'], ['8@maybe']]) + T.head(1, { on: 6, wait: '@numbers' });
    P4.forEach(function (q, r) { s += T.ask(r, 1, { on: 6, off: at[r][0] + at[r][2], wait: L(6, '@numbers', 0) + r * 60 }) + b.cell(T, r, 1, 96, V4[r] + '%', 0, { on: at[r][0], now: [at[r][0] + at[r][2], r ? '' : '9@half'].filter(Boolean), wait: at[r][2] }) + part(n.bar(bx, T.Y(r), bw, V4[r] / 100, PC[q], 30), KP({ on: at[r][0], wait: at[r][2] })); });
    s += w.note(1184, 498, 'Example numbers: a full bar is 100%', { on: 6, wait: '@numbers' }, 'end');
    s += b.piece(476, b.RY, 120, 'about', PC.about, { on: 9, now: ['9@comes'], wait: '@about' }) + w.ltag('No schema: “about” in half of all replies', 96, 546, { on: 9, now: ['9@half'], wait: '@half' }) + w.ltag('The code cannot calculate with “about”', 640, 546, { on: 10, now: ['10@cannot'], wait: '@cannot' });
    return { s: s };
  };

  // step 8: block two pieces, then divide what is left by its sum
  S[8] = function () {
    var s = '', T = b.table(P4), LF = [[3, 0, '@zero'], [4, 30, '@thirty'], [4, 10, '@ten'], [3, 0, '@zero']], DV = [0, ['30 ÷ 40 =', '75%', '@thirty', '@seventy'], ['10 ÷ 40 =', '25%', '@ten', '@twenty']];
    s += b.reply(3) + b.slot(476, 120, '?', { on: 0, off: 9, now: ['1@next'] }) + b.piece(476, b.RY, 120, '1', PC[1], { on: 9, now: ['9@picks'], wait: '@picks' });
    s += T.sheet({ on: 0 }, 50) + T.names({ on: 0 }, [['3@about'], ['8@digit', '9@left'], ['8@digit#2', '9@left'], ['3@maybe']]) + b.names(T, P4, { on: 0 }, []) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + P4.map(function (q, r) { return b.cell(T, r, 1, 96, V4[r] + '%', 0, { on: 0 }); }).join('');
    s += w.ltag('Schema: a number comes next', 640, b.RY, { on: 1, now: ['1@schema', '1@number'], wait: '@schema' });
    s += T.head(2, { on: 2, wait: '@server' }) + [0, 3].map(function (r) { return b.no(T, r, { on: 2, wait: L(2, '@blocks', 0) + r * 100 }); }).join('') + [1, 2].map(function (r) { return b.ok(T, r, { on: 2, wait: L(2, '@digits', 0) + r * 120 }); }).join('');
    s += T.head(3, { on: 3, wait: '@fall' }) + LF.map(function (q, r) { return b.cell(T, r, 3, 80, q[1], q[1] ? PC[P4[r]] : 0, { on: q[0], now: [q[0] + q[2]].concat(q[1] ? ['4@together', '5@together'] : []), wait: q[2] }); }).join('') + b.sum(T, '40', { on: 4, now: ['4@forty', '6@forty'], wait: '@forty' });
    // the bar of all chances: before, and now
    s += w.txt(96, Y1 + 8, 'Before', { on: 3, wait: 0 }) + b.strip(BX, Y1, BW, P4.map(function (q, r) { return [q, V4[r], { on: 3, wait: 0 }]; })) + b.strip(BX, Y1, BW, [['about', 50, { on: 3, wait: '@zero' }, '#C3CAD8'], ['', 40, { on: 99 }], ['maybe', 10, { on: 3, wait: '@zero' }, '#C3CAD8']]);
    s += w.txt(96, Y2 + 8, 'Now', { on: 5, wait: 0 }) + b.open(BX, Y2, BW, 'All together: 100%', { on: 5, off: '7@seventy', now: ['5@hundred'], wait: '@must' }) + b.strip(BX, Y2, BW, [['1', 75, { on: 7, now: [], wait: '@seventy' }], ['4', 25, { on: 7, now: [], wait: '@twenty' }]]);
    s += T.head(4, { on: 6, wait: '@divides' }) + T.head(5, { on: 6, wait: '@divides' });
    [1, 2].forEach(function (r) { var d = DV[r]; s += T.ask(r, 5, { on: 6, off: '7' + d[3], wait: '@divides' }) + b.div(T, r, d[0], { on: 6, now: ['7' + d[2]], wait: L(6, '@each', 0) + r * 250 }) + b.cell(T, r, 5, 110, d[1], PC[P4[r]], { on: 7, now: ['7' + d[3]], wait: d[3] }); });
    s += w.ltag('30 ÷ 10 = 3 times', 800, Y1, { on: 8, now: ['8@three'], wait: '@three' }) + w.ltag('75 ÷ 25 = 3 times', 800, Y2, { on: 8, now: ['8@three', '8@change'], wait: L(8, '@times', 0) + 300 });
    s += w.ltag('Can never come here', T.X(4), T.Y(0), { on: 10, now: ['10@never'], wait: '@never' }) + w.note(124, T.bottom + 31, 'Example numbers', { on: 0 });
    return { s: s };
  };

  // step 9: the same work at each next place
  S[9] = function () {
    var s = '', PY = 214, PH = 282, X1 = 96, X2 = 662, W = 522, A = { off: 4 }, y = function (i) { return PY + 98 + i * 66; }, L3 = L(3, '@picks', 0);
    s += b.reply(3) + b.put(3, PC[1], { on: 0, now: ['1@digit'] });
    s += b.slot(534, 46, '?', { on: 1, off: '3@picks', now: ['1@next', '2@here'], wait: '@next' }) + [4, 5, 6, 7, 8].map(function (i) { return b.put(i, i < 8 ? '#5676AE' : 0, { on: 3, now: ['3@picks'], wait: L3 + (i - 4) * 190 }); }).join('');
    s += k.duoI('llm', X1, PY + 60, W, 'The model', 'Picks a piece for this place', { on: 1, off: 2, now: ['1@next'], wait: 0 }) + k.duoI('guardrail', X2, PY + 60, W, 'The server', 'Blocks each piece that does not fit', { on: 1, off: 2, now: ['1@server'], wait: '@server' });
    s += w.paper(X1, PY, W, PH, 'Can come here', GREEN, { on: 2, off: 4, wait: 0 }) + w.paper(X2, PY, W, PH, 'Blocked', BAD, { on: 3, off: 4, wait: 0 });
    [['Another digit', ['0', '1', '…', '9'], '@digit'], ['The decimal point', ['.'], '@point'], ['The end of the number', [',', '}'], '@end']].forEach(function (q, i) {
      var o = { on: 2, off: 4, now: ['2' + q[2]], wait: q[2] }; s += part('<rect class="hl" x="' + (X1 + 10) + '" y="' + (y(i) - 29) + '" width="' + (W - 20) + '" height="58" rx="10"/>' + k.tick(X1 + 36, y(i)) + text(X1 + 62, y(i) + 8.2, q[0]), KP(o)) + q[1].map(function (z, j) { return b.piece(X1 + 330 + j * 46, y(i), 40, z, 0, { on: 2, off: 4, wait: q[2] }, 40); }).join(''); });
    [['Words', ['about', 'maybe']], ['Other signs', ['{', '"']], ['A second point later', ['.']]].slice(0, 2).forEach(function (q, i) { var o = { on: 3, off: 4, wait: L(3, '@other', 0) + i * 350 }; s += part(k.xmark(X2 + 36, y(i)) + text(X2 + 62, y(i) + 8.2, q[0]), KP(o)) + q[1].map(function (z, j) { return b.piece(X2 + 230 + j * (i ? 56 : 112), y(i), i ? 48 : 104, z, i ? '#8793AC' : PC.about, o, 40); }).join(''); });
    s += w.txt(X2 + 24, y(2) + 8, 'The model cannot pick these', { on: 3, off: 4, now: [], wait: '@blocked' }, w.BAD);
    // the four things that happen at each place
    var fx = 96; ['1. Chances', '2. Block', '3. Share again', '4. Pick a piece'].forEach(function (q, i) { var FW = k.tw(q) + 34; s += w.ltag(q, fx, 596, { on: 1, now: i === 1 ? ['1@same', '3@blocked'] : i === 3 ? ['1@same', '3@picks'] : ['1@same'], wait: L(1, '@same', 0) + i * 180 }); if (i < 3) s += w.ar('M' + (fx + FW + 12) + ',596 h40', [fx + FW + 64, 596], { on: 1, wait: L(1, '@same', 0) + i * 180 }); fx += FW + 78; });
    s += w.txt(96, 556, 'The same work for each place', { on: 1, wait: '@same' }, B);
    // the place of a field name
    s += b.slot(794, 162, '?', { on: 4, off: '4@pass', now: ['4@place'], wait: 0 }) + b.put(9, '#5676AE', { on: 4, now: ['4@pass'], wait: '@pass' });
    s += w.paper(X1, PY, W, 176, 'The names in the schema', GREEN, { on: 4, now: ['4@schema'], wait: 0 }) + [['"amount"', 'Is there already', 0], ['"pay_date"', 'Can come', 1]].map(function (q, i) { var yy = PY + 86 + i * 54, o = { on: 4, wait: i ? '@name' : 0 }; return b.piece(X1 + 24, yy, 168, q[0], i ? '#5676AE' : 0, o, 40) + (i ? part(k.tick(X1 + 222, yy) + text(X1 + 246, yy + 8.2, q[1], w.G), KP({ on: 4, wait: '@pass' })) : w.txt(X1 + 212, yy + 8, q[1], o, { c: 'k' })); }).join('');
    s += w.paper(X2, PY, W, 176, 'Another name', BAD, { on: 4, now: [], wait: '@only' }) + b.piece(X2 + 24, PY + 86, 168, '"payDate"', '#8793AC', { on: 4, wait: '@only' }, 40) + part(k.xmark(X2 + 222, PY + 86) + text(X2 + 246, PY + 94.2, 'Blocked', w.BAD), KP({ on: 4, wait: '@schema' })) + w.txt(X2 + 24, PY + 148, 'It is not in the schema', { on: 4, wait: '@schema' }, { c: 'k' });
    s += [10, 11, 12].map(function (i, j) { return b.put(i, 0, { on: 5, wait: L(5, '@piece', 0) + j * 420 }); }).join('') + part('<rect class="own" x="218" y="108" width="906" height="72" rx="18" fill="none" stroke="#3F8F5F" stroke-width="4"/>', KP({ on: 5, wait: '@end' }));
    s += k.duoI('guardrail', X1, 416, W, 'The server holds the shape', 'At each place, to the last piece', { on: 5, now: ['5@shape'], wait: '@server' });
    return { s: s };
  };

  // the start of the steps 14 and 15: the reply, the message with no amount
  function head(o) { return b.reply(3) + w.ltag('The message: What is the capital of Australia?', 616, b.RY, o); }

  // step 14: a message with no amount, and a schema that permits null
  S[14] = function () {
    var s = '', T = b.table(P3), LF = [0, 6, 4], at = [[3, '@words', '@ninety'], [4, '@digit', '@six'], [4, '@null', '@four#2']], K = { on: 7, wait: '@only' }, A = { on: 0, off: 2 };
    s += head({ on: 0, now: ['1@message'] }) + b.slot(476, 120, '?', { on: 0, off: 9, now: ['2@place'] }) + b.piece(476, b.RY, 120, '4', PC[4], { on: 9, now: ['9@number'], wait: '@comes' });
    s += t.duo(96, 250, 480, 'The invented reply: amount 400.0', 'No amount stands in the message', mix(A, { now: ['1@number'] }), BAD) + w.ltag('Why?', 620, 297, { on: 1, off: 2, now: ['1@why'], wait: 0 });
    s += T.sheet({ on: 2, wait: 0 }, 50) + T.names({ on: 2, wait: 0 }, [['3@words'], ['4@digit', '7@digit'], ['4@null', '5@null', '8@null']]) + T.head(0, { on: 2, wait: 0 }) + T.head(1, { on: 2, wait: '@numbers' });
    P3.forEach(function (q, r) { var a = at[r]; s += b.piece(T.X(0), T.Y(r), 144, q, PC[q], { on: a[0], wait: a[1] }, 40) + T.ask(r, 1, { on: 2, off: a[0] + a[2], wait: L(2, '@numbers', 0) + r * 80 }) + b.cell(T, r, 1, 96, V3[r] + '%', 0, { on: a[0], now: [a[0] + a[2]], wait: a[2] }); });
    s += w.ltag('null in JSON = None in Python: no value', T.X(2), T.Y(2), { on: 5, off: 6, now: ['5@value', '5@none'], wait: '@null' });
    s += w.ltag('Schema: a number or null', 116, T.bottom + 24, { on: 6, now: ['6@schema'], wait: '@schema' }) + T.head(2, { on: 6, wait: 0 }) + b.ok(T, 1, { on: 6, wait: '@number' }) + b.ok(T, 2, { on: 6, wait: '@null' }) + b.no(T, 0, { on: 6, wait: '@blocks' });
    s += T.head(3, { on: 7, wait: 0 }) + LF.map(function (v, r) { return b.cell(T, r, 3, 80, v, v ? PC[P3[r]] : 0, { on: 7, now: r === 1 ? ['7@six', '8@six'] : r ? ['8@four'] : ['7@left'], wait: r ? L(7, '@only', 0) + 100 * r : 0 }); }).join('') + b.sum(T, '10', { on: 7, now: ['7@ten', '7@ten#2', '8@ten', '8@ten#2'], wait: '@ten' });
    s += T.head(4, { on: 7, wait: '@six' }) + T.head(5, { on: 7, wait: '@what' });
    [['6 ÷ 10 =', '60%', 7, '@six', '@sixty', '@six'], ['4 ÷ 10 =', '40%', 8, '@four', '@forty', '@four']].forEach(function (d, i) { var r = i + 1; s += T.ask(r, 5, { on: 7, off: '8' + d[4], wait: '@what' }) + b.div(T, r, d[0], { on: d[2], now: ['8' + d[5]], wait: d[3] }) + b.cell(T, r, 5, 110, d[1], PC[P3[r]], { on: 8, now: ['8' + d[4]], wait: d[4] }); });
    var y1 = 528, y2 = 582;
    s += w.txt(96, y1 + 8, 'Before', { on: 4, wait: '@null' }) + b.strip(BX, y1, BW, P3.map(function (q, r) { return [q, V3[r], { on: 4, wait: '@null' }]; })) + b.strip(BX, y1, BW, [['not given', 90, { on: 6, wait: '@blocks' }, '#C3CAD8']]) + w.txt(96, y2 + 8, 'Now', { on: 7, wait: '@only' }) + b.open(BX, y2, BW, 'All together: 100%', { on: 7, off: '8@sixty', wait: '@only' }) + b.strip(BX, y2, BW, [['4', 60, { on: 8, wait: '@sixty' }], ['null', 40, { on: 8, wait: '@forty' }]]);
    s += w.ltag('A number comes more often', 800, y1, { on: 9, now: ['9@often'], wait: '@often' }) + w.ltag('No fact in the message', 800, y2, { on: 9, now: ['9@fact'], wait: '@fact' }) + w.note(1184, 640, 'Example numbers', { on: 2, wait: '@numbers' }, 'end');
    return { s: s };
  };

  // step 15: the same message, and a schema with no null
  S[15] = function () {
    var s = '', T = b.table(P3), M = { off: 6 }, y = 506, LF = [0, 6, 0];
    s += head({ on: 0, now: ['2@message', '5@fact'] }) + b.slot(476, 120, '?', { on: 0, off: '3@blocked', now: ['2@what'] }) + b.piece(476, b.RY, 120, '4', PC[4], { on: 3, off: '6@null', now: ['3@blocked'], wait: '@blocked' }) + b.piece(476, b.RY, 120, 'null', PC['null'], { on: 6, now: ['6@found'], wait: '@null' });
    s += T.sheet({ on: 0 }, 50) + T.names({ on: 0 }, [[], [], ['1@null', '6@stay']]) + b.names(T, P3, { on: 0 }) + [0, 1, 2].map(function (c) { return T.head(c, { on: 0 }); }).join('') + P3.map(function (q, r) { return b.cell(T, r, 1, 96, V3[r] + '%', 0, { on: 0 }); }).join('');
    s += b.no(T, 0, { on: 0 }) + b.ok(T, 1, { on: 0 }) + b.ok(T, 2, { on: 0, off: '1@out' }) + b.no(T, 2, { on: 1, off: '6@stay', wait: '@out' }) + b.ok(T, 2, { on: 6, wait: '@stay' });
    s += w.ltag('Schema: a number or null', 116, T.bottom + 24, { on: 0, off: '1@out' }) + w.ltag('Schema: only a number', 116, T.bottom + 24, { on: 1, off: '6@stay', now: ['1@only'], wait: '@out' }) + w.ltag('Schema: a number or null', 116, T.bottom + 24, { on: 6, now: ['6@schema'], wait: '@stay' });
    s += T.head(5, { on: 2, wait: 0 }) + T.ask(1, 5, { on: 2, off: '3@blocked', wait: 0 }) + T.head(3, mix(M, { on: 3, wait: 0 })) + T.head(4, mix(M, { on: 3, wait: '@because' }));
    s += LF.map(function (v, r) { return b.cell(T, r, 3, 80, v, v ? PC[P3[r]] : 0, mix(M, { on: 3, now: r === 1 ? ['3@number'] : [], wait: '@number' })); }).join('') + b.sum(T, '6', mix(M, { on: 3, wait: L(3, '@number', 0) + 350 })) + b.div(T, 1, '6 ÷ 6 =', mix(M, { on: 3, now: ['3@all'], wait: '@because' })) + b.cell(T, 1, 5, 110, '100%', PC[4], mix(M, { on: 3, now: ['3@blocked', '4@each'], wait: '@blocked' }));
    s += [['60%', 1], ['40%', 2]].map(function (q) { return b.cell(T, q[1], 5, 110, q[0], PC[P3[q[1]]], { on: 6, now: q[1] > 1 ? ['6@null'] : [], wait: '@stay' }); }).join('');
    s += t.duo(96, y, 526, 'Each shape is right', 'A number stands in the field', { on: 4, off: 5, now: ['4@right'], wait: '@shape' }, GREEN) + t.duo(658, y, 526, 'Each amount is invented', 'The message has no amount', { on: 4, off: 5, now: ['4@invented'], wait: '@invented' }, BAD);
    s += k.duoI('guardrail', 96, y, 526, 'The server can take pieces away', 'It blocks what does not fit', { on: 5, off: 6, now: ['5@away'], wait: '@server' }) + t.duo(658, y, 526, 'It cannot give the model a fact', 'No amount comes from the schema', { on: 5, off: 6, now: ['5@cannot'], wait: '@cannot' }, BAD);
    s += t.duo(96, y, 526, 'Keep null in the schema', 'Then the model can say: I found no amount', { on: 6, now: ['6@null'], wait: '@null' }, GREEN, 0, { on: 6, wait: '@say' }) + w.note(1184, 640, 'Example numbers', { on: 0 }, 'end');
    return { s: s };
  };
})();
