/* Steps 9 to 16. The numbers and the texts of the program: .work/story/w08d13/facts/ */
(function () {
  var k = KIT, S = k.S, t = k.b13, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED;
  var DEF = [['R2', 'Amount'], ['R3', 'Pay date'], ['R4', 'Memo'], ['R5', 'Account'], ['R6', 'Approval']];
  var form = '<rect x="-26" y="-34" width="52" height="68" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.8"/><path d="M-15,-18 h30 M-15,-6 h30 M-15,6 h22 M-15,18 h26" stroke="#A7B0C2" stroke-width="2.6" stroke-linecap="round"/>';

  // step 9: one row for each round of the real run, one column for each defect
  S[9] = function () {
    var s = '', x = function (j) { return 372 + j * 132; }, y = function (i) { return 250 + i * 70; }, CX = 1076, M = ['xxxxx', 'vxxvx', 'vvxvx', 'vbxvx'], N = [5, 3, 2, 3];
    s += part('<rect class="sheet" x="96" y="116" width="1084" height="394" rx="12"/><path class="rule" d="M96,200 H1180"/>' + text(122, 152, 'Defect', B) + DEF.map(function (d, j) { return text(x(j), 152, d[0], { a: 'middle', s: t.bold }) + t.small(x(j), 182, d[1], 'middle'); }).join('') + text(CX, 152, 'Open', { a: 'middle', s: t.bold }), KP({ on: 1, wait: '@run' }));
    N.forEach(function (v, i) {
      var on = i < 3 ? 2 : 3, w = ['@first', '@three', '@two', '@round'][i];
      s += part(k.hi(108, y(i), 1060) + text(122, y(i) + 8, ['First draft', 'Round 1', 'Round 2', 'Round 3'][i]), { on: on, now: [on + w, i === 3 ? '9' : ''].filter(function (q) { return q !== '9' && q; }), wait: w, cls: 'keep' });
      s += part(M[i].split('').map(function (c, j) { return c === 'b' ? '' : t.sq(x(j), y(i), c); }).join(''), KP({ on: on, wait: L(on, w, 0) + 200 }));
      s += part('<rect class="hl" x="' + (CX - 30) + '" y="' + (y(i) - 30) + '" width="60" height="60" rx="12"/>' + t.num(CX, y(i), v, i === 3 ? 'x' : ''), KP({ on: on, now: i === 3 ? ['3@count'] : [], wait: i === 3 ? '@count' : L(on, w, 0) + 500 }));
    });
    s += part('<rect class="hl" x="' + (x(1) - 30) + '" y="' + (y(3) - 30) + '" width="60" height="60" rx="12"/>' + t.sq(x(1), y(3), 'b'), KP({ on: 3, now: ['3@date', '4@gone'], wait: '@date' }));
    s += part('<rect class="sheet" x="96" y="534" width="1084" height="52" rx="10"/>', KP({ on: 4, wait: '@writes' })) + part(k.hi(108, 560, 520) + k.mono(120, 568, 'BACK: R3:pay_date'), { cls: 'code', on: 4, now: ['4@back'], wait: '@back' }) + part(k.mono(520, 568, 'EXHAUSTED: stuck: R3:pay_date came back.'), { cls: 'code', on: 5, wait: '@stops' });
    s += part(label(0, 622, 'The loop stops, one more round was left', null, { right: 1180 }), { on: 5, now: ['5@stops'], wait: '@stops' }) + t.note(96, 628, 'Real run with qwen3.5:4b on our computer', { on: 1, wait: '@real' });
    return { s: s };
  };

  // step 10: the fixed name, and the two signs
  S[10] = function () {
    var s = '', row = function (x, y, c, on, w) { return c.map(function (q, i) { return part((/\d/.test(q) ? t.num(x + i * 62, y, q) : t.sq(x + i * 62, y, q)), KP({ on: on, wait: L(on, w, 0) + i * 260 })); }).join(''); };
    s += part(text(96, 144, 'Name of a defect', B) + '<rect class="sheet" x="330" y="112" width="250" height="52" rx="10"/>' + k.mono(358, 146, 'R3:pay_date'), KP({ on: 2, wait: '@fixed' })) + part(label(700, 138, 'Rule R3'), { on: 2, now: ['2@rule'], wait: '@rule' }) + part(label(894, 138, 'Field pay_date'), { on: 2, now: ['2@field'], wait: '@field' });
    s += t.paper(96, 196, 528, 180, 'Sign 1: it comes back', RED, { on: 3, now: ['3@first'], wait: '@first' }) + part(text(122, 318, 'R3', B), KP({ on: 3, wait: '@name' })) + row(200, 310, ['x', 'x', 'v', 'b'], 3, '@name') + part(label(0, 310, 'Open again', null, { left: 454 }), { on: 3, now: ['3@open'], wait: '@open' });
    s += t.paper(652, 196, 528, 180, 'Sign 2: no progress', RED, { on: 4, now: ['4@second'], wait: '@second' }) + part(text(678, 318, 'Open', B), KP({ on: 4, wait: '@count' })) + row(784, 310, ['5', '3', '3', '3'], 4, '@count') + part(label(0, 310, 'Two flat', null, { left: 1036 }), { on: 4, now: ['4@two'], wait: '@two' });
    s += t.code(96, 390, 1084, 'From the program of the lesson', [["back = sorted(ids &amp; gone)", 3, ['3@gone', '5@one'], '@gone'], ["if len(counts) > PATIENCE and min(counts[-PATIENCE:])", 4, ['4@rounds', '5@one'], '@rounds'], ["        >= min(counts[:-PATIENCE]):", 4, ['4@rounds', '5@one'], '@rounds']], { on: 3, wait: '@gone' });
    s += part(label(0, 624, 'The count comes from code, not from the model', null, { left: 96 }), { on: 6, now: ['6@count', '6@code'], wait: '@count' });
    return { s: s };
  };

  // step 11: one record, and the reason for the day
  S[11] = function () {
    var s = '', J = [['"id":        "R3:pay_date"', 2, ['2@record'], '@record'], ['"location":  "pay_date"', 3, ['3@location'], '@location'], ['"evidence":  "\'2027-01-03\'"', 3, ['3@evidence'], '@evidence'], ['"fix_hint":  "a date on or before 2027-01-01"', 4, ['4@hint'], '@hint']];
    s += t.code(96, 116, 700, 'One defect record: four of its six fields', J, { on: 2, now: ['2@each'], wait: '@each' }) + t.card(836, 130, 344, ['Better line', 'Room, photo, what is right'], { on: 2, now: ['2@better'], wait: '@better' }, '#4F8587') + part(label(0, 270, 'What, where, what is right', null, { right: 1180 }), { on: 2, wait: L(2, '@inspector', 0) });
    var X0 = 168, D = [['1 January', 'v'], ['2 January', ''], ['3 January', 'x']];
    s += D.map(function (d, i) { var x = X0 + i * 224, q = [5, 5, 5][i], w = ['@days', '@two', '@third'][i]; return part('<rect class="hl" x="' + (x - 6) + '" y="394" width="184" height="112" rx="14"/><rect class="sheet" x="' + x + '" y="400" width="172" height="100" rx="10"/><path d="M' + x + ',428 V410 a10,10 0 0 1 10,-10 h152 a10,10 0 0 1 10,10 V428 Z" fill="' + (i === 2 ? RED : i ? '#8DA3C4' : GREEN) + '"/>' + text(x + 86, 472, d[0], { a: 'middle', s: t.bold }), KP({ on: q, now: i === 2 ? ['5@due'] : i ? [] : [], wait: i === 2 ? '@third' : L(5, '@bank', 0) + (1 - i) * 300 })); }).join('');
    s += part(label(X0 + 448 + 86, 540, 'The bill is due'), { on: 5, now: ['5@due'], wait: '@due' }) + part(arrow('M600,540 H378', [366, 540], NAVY, { a: 180 }), { on: 5, cls: 'draw keep', wait: '@two' }) + part(label(430, 588, 'The bank needs two days'), { on: 5, now: ['5@two'], wait: '@needs' }) + part(label(X0 + 86, 540, 'Last day to pay'), { on: 5, wait: L(5, '@days', -300) });
    s += t.model(1000, 440, .8, 'm11', { on: 6, now: ['6@model'], wait: '@model' }) + part(label(1000, 586, 'Before: it had to guess'), { on: 6, now: ['6@guess'], wait: '@before' });
    return { s: s };
  };

  // step 12: the same draft, now with the list
  S[12] = function () {
    var s = '', y = function (i) { return 226 + i * 52; }, R = [['Account', 'checking', 'ACC-1001', 3], ['Amount in cents', '41.75', '4175', 0], ['Pay date', '2027-01-03', '2027-01-01', 1], ['Memo', 'Water bill payment …', 'Payment for BILL-1002', 2], ['Approved by', '(empty)', '(empty)', 4]];
    s += t.paper(96, 116, 470, 356, 'First draft', '#8793AC', { on: 1, now: ['1@first'], wait: '@first' }) + R.map(function (r, i) { return part(text(122, y(i), r[0]) + text(496, y(i), r[1], { a: 'end', s: t.bold }), KP({ on: 1, wait: L(1, '@draft', 0) + i * 120 })) + part(t.bad(532, y(i) - 8), KP({ on: 1, wait: L(1, '@list', 0) + i * 120 })); }).join('');
    s += t.model(642, 296, .56, 'm12', { on: 2, now: ['2@call'], wait: '@call' }) + part(arrow('M570,296 H578', [588, 296], NAVY) + arrow('M698,296 H708', [718, 296], NAVY), { on: 2, cls: 'draw keep', wait: '@call' });
    s += t.paper(724, 116, 456, 356, 'After one call', '#4F8587', { on: 2, wait: '@repairs' }) + R.map(function (r, i) { return part((i < 4 ? '<rect class="hl" x="736" y="' + (y(i) - 32) + '" width="432" height="46" rx="8"/>' : '<rect class="hl hbad" x="736" y="' + (y(i) - 32) + '" width="432" height="46" rx="8"/>') + text(750, y(i), r[0]) + text(1112, y(i), r[2], { a: 'end', s: t.bold }) + (i < 4 ? t.good(1146, y(i) - 8) : t.bad(1146, y(i) - 8)), KP({ on: 2, now: i < 4 ? ['2@four'] : ['4@approval'], wait: L(2, '@repairs', 0) + 300 + i * 160 })); }).join('');
    s += part(text(122, 540, 'Open defects', B) + t.num(310, 532, '5'), KP({ on: 3, wait: '@count' })) + part(arrow('M344,532 H402', [414, 532], NAVY), { on: 3, cls: 'draw keep', wait: '@from' }) + part('<rect class="hl" x="417" y="502" width="60" height="60" rx="12"/>' + t.num(447, 532, '1', 'v'), KP({ on: 3, now: ['3@one'], wait: '@one' }));
    s += part('<rect class="sheet" x="84" y="586" width="1110" height="52" rx="10"/>' + k.mono(100, 620, 'BLOCKED: needs: approved_by (only a person can approve: leave it null and ask)'), KP({ on: 5, wait: '@stops' }));
    s += part(label(0, 532, 'Only a person can repair this one', null, { right: 1180 }), { on: 4, now: ['4@no'], wait: '@no' });
    return { s: s };
  };

  // step 13: the signature in the flat, the approval in the app
  S[13] = function () {
    var s = '', FX = 390, FY = 250;
    s += part(text(96, 128, 'The flat', B), KP({ on: 1, wait: 0 })) + part('<rect class="hl" x="' + (FX - 8) + '" y="' + (FY - 8) + '" width="197" height="241" rx="10"/>' + draw('GasForm', FX, FY, 1.5, {}), KP({ on: 1, now: ['1@sign'], off: '2@paper', wait: 0 })) + part('<rect class="hl" x="' + (FX - 8) + '" y="' + (FY - 8) + '" width="197" height="241" rx="10"/>' + draw('GasForm', FX, FY, 1.5, { ok: 1 }), KP({ on: 2, now: ['2@paper'], wait: '@paper' }));
    s += k.solid(draw('Builder', 200, 480, 2.5, { tool: 'box' }), { on: 1, now: ['1@builder'], off: '2@sam', wait: '@builder' }, k.halo(200, 480, 60, 26)) + part(label(206, 540, 'Builder: cannot sign'), { on: 1, now: ['1@cannot'], off: '2@sam', wait: '@cannot' });
    s += k.solid(draw('Figure', 160, 480, 2.5, Object.assign({}, k.CAST.Sam, { pose: 'phone' })), { on: 2, now: ['2@sam'], wait: '@sam' }, k.halo(160, 480, 60, 26)) + part(label(160, 540, 'Sam calls'), { on: 2, now: ['2@calls'], wait: '@calls' });
    s += k.solid(draw('Figure', 300, 480, 2.5, { top: '#8DA3C4', topD: '#6E86AB', hair: '#8C9099', pose: 'hold' }), { on: 2, now: ['2@tests'], wait: '@person' }, k.halo(300, 480, 60, 26)) + part(label(326, 594, 'Gas company: tests the pipe', [300, 506], { from: [300, 574] }), { on: 2, now: ['2@tests'], wait: '@tests' });
    s += part(text(690, 128, 'The app', B), KP({ on: 3, wait: '@app' })) + t.paper(690, 150, 490, 150, 'Payment request', '#8793AC', { on: 3, wait: '@app' }) + part(text(716, 262, 'Approved by') + '<rect class="hl" x="940" y="232" width="222" height="44" rx="8"/>' + text(1152, 262, '?', { a: 'end', s: t.bold }), KP({ on: 3, now: ['3@approve'], off: '4@name', wait: '@app' }));
    s += part(text(716, 262, 'Approved by') + text(1112, 262, 'customer', { a: 'end', s: t.bold }) + k.cross(1146, 254), KP({ on: 4, off: '6@approves', wait: '@name' })) + part(label(0, 340, 'The model wrote this name', null, { right: 1180 }), { on: 4, now: ['4@model', '4@customer'], off: 6, wait: '@wrote' });
    s += part(label(0, 398, 'Only an approval on record counts', null, { right: 1180 }), { on: 5, now: ['5@only', '5@record'], wait: '@only' });
    s += part(text(716, 262, 'Approved by') + text(1112, 262, 'Sam', { a: 'end', s: t.bold }) + k.tick(1146, 254), KP({ on: 6, wait: '@approves' }));
    s += t.code(690, 440, 490, 'With the approval of Sam', [['round 0: 0 open', 6, ['6@no'], '@no'], ['ACCEPTED, all rules pass', 6, ['6@bank'], '@payment']], { on: 6, wait: '@no' });
    return { s: s };
  };

  // step 14: three kinds of feedback, three runs each
  S[14] = function () {
    var s = '', C = [['One line', 2, '@one', ['53222', '5323', '5333'], 'Stuck', 'x'], ['New start', 3, '@new', ['5333', '5333', '5333'], 'Stuck', 'x'], ['List of defects', 5, '@list', ['51', '51', '521'], 'Only the approval is open', 'v']];
    s += t.note(96, 134, 'Open defects after each check, three runs for each kind', { on: 1, wait: '@three' });
    C.forEach(function (c, i) {
      var x = 96 + i * 368, on = c[1];
      s += t.paper(x, 158, 348, 340, c[0], c[5] === 'v' ? '#4F8587' : '#8793AC', { on: on, now: [on + c[2]], wait: c[2] });
      c[3].forEach(function (r, j) { r.split('').forEach(function (v, m) { var last = m === r.length - 1; s += part((last ? '<rect class="hl" x="' + (x + 22 + m * 58) + '" y="' + (240 + j * 82) + '" width="58" height="58" rx="12"/>' : '') + t.num(x + 51 + m * 58, 269 + j * 82, v, last ? c[5] : ''), KP({ on: on, wait: L(on, c[2], 0) + 400 + j * 380 + m * 130, now: last ? [i === 0 ? '2@stuck' : i === 1 ? '4@stuck' : '5@approval'] : [] })); }); });
      s += part(label(x + 174, 544, c[4]), { on: i === 1 ? 4 : on, now: [i === 0 ? '2@stuck' : i === 1 ? '4@stuck' : '5@only'], wait: i === 2 ? '@only' : '@stuck' });
    });
    s += t.note(96, 622, 'Real runs with qwen3.5:4b on our computer. New start: the task again, no feedback', { on: 3, wait: '@task' });
    return { s: s };
  };

  // step 15: the three ends
  S[15] = function () {
    var s = '', W = 344, x = function (i) { return 96 + i * 370; };
    [['Accepted', 'No defect is open', 2, 'accepted', GREEN, 'open'], ['Blocked', 'Ask this person', 3, 'blocked', '#8DA3C4', 'ask'], ['Exhausted', 'Do not use the last draft', 4, 'exhausted', RED, 'not']].forEach(function (c, i) {
      s += t.paper(x(i), 120, W, 330, c[0], c[4], { on: c[2], now: [c[2] + '@' + c[3]], wait: '@' + c[3] }) + part('<rect class="hl" x="' + (x(i) + 14) + '" y="388" width="' + (W - 28) + '" height="44" rx="8"/>' + text(x(i) + W / 2, 418, c[1], { a: 'middle', s: t.bold }), KP({ on: c[2], now: [c[2] + '@' + c[5]], wait: '@' + c[5] }));
    });
    s += k.solid(draw('Figure', x(0) + 130, 366, 1.9, Object.assign({}, k.CAST.Sam, { pose: 'hold' })), { on: 2, now: ['2@sam'], wait: '@sam' }, k.halo(x(0) + 130, 366, 46, 20)) + part('<rect class="hl" x="' + (x(0) + 186) + '" y="232" width="76" height="106" rx="12"/>' + draw('Keys', x(0) + 224, 252, 1.25), KP({ on: 2, now: ['2@keys'], wait: '@keys' }));
    s += part(draw('GasForm', x(1) + 64, 214, 1, {}), KP({ on: 3, wait: '@only' })) + k.solid(draw('Figure', x(1) + 256, 366, 1.9, { top: '#8DA3C4', topD: '#6E86AB', hair: '#8C9099', flip: 1, pose: 'hold' }), { on: 3, now: ['3@person'], wait: '@person' }, k.halo(x(1) + 256, 366, 46, 20));
    s += part(['5', '3', '2', '3'].map(function (v, i) { return t.num(x(2) + 76 + i * 64, 236, v, i === 3 ? 'x' : ''); }).join(''), KP({ on: 4, wait: '@stuck' })) + part('<g transform="translate(' + (x(2) + 172) + ' 324)">' + form + k.cross(26, 30) + '</g>', KP({ on: 4, wait: '@draft' }));
    s += t.card(96, 480, 520, ['Builder', 'remembers the last visit'], { on: 6, now: ['6@builder'], wait: '@builder' }, '#C9B7A0') + t.card(660, 480, 520, ['Model', 'knows only what your code sends'], { on: 6, now: ['6@model', '6@code'], wait: '@model' });
    return { s: s };
  };

  // step 16: try it
  S[16] = function () {
    var s = '', y = function (i) { return 164 + i * 94; }, X = 96, W = 760;
    var R = [['Count the open defects after each round', 1, 'count'], ['Give each defect a fixed name', 2, 'fixed'], ['Stop: one comes back, or two flat rounds', 3, 'stop'], ['Send a list: what is wrong, what is right', 4, 'list'], ['Ask a person for each approval', 5, 'ask']];
    R.forEach(function (r, i) { s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y(i) - 42) + '" width="' + (W + 12) + '" height="84" rx="14"/><rect class="sheet" x="' + X + '" y="' + (y(i) - 36) + '" width="' + W + '" height="72" rx="10"/><circle cx="' + (X + 42) + '" cy="' + y(i) + '" r="19" fill="#E1E8F5"/>' + text(X + 42, y(i) + 8.2, i + 1, { a: 'middle', s: t.bold }) + text(X + 82, y(i) + 8.2, r[0], B), KP({ on: r[1], now: [r[1] + '@' + r[2]], wait: '@' + r[2] })); });
    var P = ['5321'.split('').map(function (v, i) { return t.num(i * 56, 0, v, i === 3 ? 'v' : ''); }).join(''), '<g transform="translate(-20 0)"><rect class="sheet" x="0" y="-26" width="206" height="52" rx="10"/>' + k.mono(26, 8, 'R3:pay_date') + '</g>', ['x', 'v', 'b'].map(function (c, i) { return t.sq(i * 56, 0, c); }).join(''), '<g transform="translate(20 0) scale(.9)">' + form + '</g>', '<path d="M-10,14 q12,-40 24,-10 q6,18 16,-8 q8,-18 14,4 q6,16 24,-6" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/><path d="M-16,26 H86" stroke="#5A6884" stroke-width="1.8"/>'];
    P.forEach(function (p, i) { s += part('<g transform="translate(930 ' + y(i) + ')">' + p + '</g>', KP({ on: R[i][1], wait: L(R[i][1], '@' + R[i][2], 0) + 300 })); });
    return { s: s };
  };
})();
