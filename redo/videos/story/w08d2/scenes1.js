/* Steps 1 to 8 */
(function () {
  var N_ONE = 30, N_A1 = 20, N_A2 = 20, N_A3 = 3;   // from the runs (facts/)
  var k = KIT, S = k.S, t = k.m2, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, A = t.A, at = t.at, X = t.PX, Y = t.PY, W = t.PW;
  var MAN = { top: '#8E9F66', topD: '#72824E', hair: '#8A6A4A', cut: 'short', wears: 'blazer', pants: '#5A5346', pantsD: '#484237' };
  // the name of Victor below the hall
  var tag = function (s, x, o) { return part(label(x, 604, s), o); }; t.tag = tag;
  // labels above the two machines
  var mlab = function (kind, s, o) { var p = at(A, (kind === 'old' ? t.OLD : t.NEW)[0], 44, kind === 'old' ? 78 : 86); return part(label(kind === 'old' ? 186 : 540, kind === 'old' ? 140 : 206, s, [p[0], p[1] - 4]), o); }; t.mlab = mlab;

  // step 1: a question, an error, an answer with no amount
  S[1] = function () {
    var C = k.chatPlace({ name: 'Victor', app: 'Bill app', x: 224, y: 112, w: 448, h: 430, nx: 140, ny: 470 }), s = '';
    s += C.win({ on: 0 }) + C.who({ on: 0, now: ['1@victor'] }) + C.q(182, ['How much do I owe City Power?'], { on: 2, wait: 0 });
    s += k.brain(824, 220, .92, 'm1', { on: 3, now: ['3@model', '5@model'], wait: '@model' });
    s += part(arrow('M684,206 H722', [734, 206], NAVY), { on: 3, cls: 'draw keep', wait: '@model' });
    s += part(k.win(984, 140, 200, 162, 'Tool', 'code'), KP({ on: 3, wait: '@tool' })) + part(text(1084, 244, 'bills', { a: 'middle', s: t.bold }), KP({ on: 3, wait: '@tool' })) + part(arrow('M914,196 H962', [974, 196], NAVY), { on: 3, cls: 'draw keep', wait: '@calls' });
    s += part(arrow('M974,248 H926', [914, 248], RED, { a: 180 }), { on: 4, cls: 'draw keep', wait: '@back' }) + part(label(1084, 344, 'Error 400'), { on: 4, now: ['4@400'], wait: '@error#2' });
    s += C.a(262, ['Sorry, but I was unable to', 'retrieve that information for you.'], { on: 5, now: ['5@sorry'], wait: '@sorry' });
    s += part(text(712, 424, '20 runs, no amount', B), KP({ on: 6, wait: '@twenty' })) + t.grid(712, 446, t.rep(20, 'bad', 0), 10, 6, L(6, '@twenty'), 40, 27) + t.note(712, 548, 'Real runs on our computer', { on: 6, wait: '@no' });
    s += part(k.dev('bill', 1132, 480, .9), KP({ on: 7, now: ['7@bill'], wait: '@bill' })) + t.note(1132, 548, '$62.40', { on: 7, wait: '@database' }, 'middle');
    return { s: s, dy: 20, go: { 3: function (mv) { if (mv) k.pulse('m1', mv, [L(3, '@model')]); }, 5: function (mv) { if (mv) k.pulse('m1', mv, [L(5, '@answers')]); } } };
  };

  // step 2: the old machine
  S[2] = function () {
    var s = t.hall({ on: 0 }), v0 = at(A, 0, -36);
    s += t.machine('old', { on: 0, now: ['3@old', '6@machine'] }) + t.machine('new', { on: 0, now: ['2@machines'] });
    s += t.man(t.NEW[0] - 22, 2, MAN, { on: 0, now: ['2@man'] }, { pose: 'carry' });
    s += t.man(-34, -46, k.CAST.Victor, { on: 0, off: '3@goes', now: ['1@victor'] }, {}) + t.victor('old', { on: 3, now: ['3@victor', '5@victor', '7@he'], wait: '@goes' });
    s += mlab('old', 'Old machine', { on: 3, now: ['3@old'], wait: '@old' }) + mlab('new', 'New machine', { on: 2, now: ['2@new'], wait: '@new' });
    s += part(t.ticket(944, 250, 'To the airport', 1.3), KP({ on: 1, off: 4, wait: '@ticket' })) + part(label(944, 346, 'Victor needs this ticket'), { on: 1, off: 4, now: ['1@ticket'], wait: '@ticket' });
    s += t.front('old', 380, { on: 4, now: ['6@machine'], wait: 0 }) + t.ftitle('Tickets', { on: 4 });
    s += t.field(0, 'Zone', { on: 4, now: ['4@zone'], wait: '@zone' }) + t.field(1, 'Tariff code', { on: 4, now: ['4@tariff'], wait: '@tariff' }) + t.field(2, 'Number of this station', { on: 4, now: ['4@number'], wait: '@number' });
    s += t.val(0, '2', { on: 5, wait: '@guesses' }) + t.val(1, '10', { on: 5, wait: L(5, '@guesses', 300) }) + t.val(2, '1', { on: 5, wait: L(5, '@guesses', 600) });
    s += part('<rect x="' + (X + 42) + '" y="' + (Y + 288) + '" width="' + (W - 84) + '" height="56" rx="8" fill="#F4E2DD" stroke="#A06353" stroke-width="1.6"/>' + text(X + W / 2, Y + 325, 'Error 12', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 6, now: [], wait: '@error' }));
    s += t.card(X, 526, W, ['What is wrong?', 'What does he do next?'], { on: 7, now: ['7@next'], wait: '@something' }, RED);
    return { s: s };
  };

  // step 3: the new machine
  S[3] = function () {
    var s = t.hall({ on: 0 }) + t.machine('old', { on: 0 }) + t.machine('new', { on: 0, now: ['1@machine', '4@machine'] });
    s += t.man(t.NEW[0] - 22, 2, MAN, { on: 0, off: '1@leaves' }, { pose: 'carry' }) + t.victor('old', { on: 0, off: '1@tries' }, { pose: 'stand' }) + t.victor('new', { on: 1, now: ['1@victor', '3@he'], wait: '@tries' });
    s += mlab('new', 'New machine', { on: 1, now: ['1@new'], wait: '@new' }) + mlab('old', 'Old machine', { on: 0 });
    s += t.front('new', 392, { on: 1, wait: '@new' }) + t.ftitle('Where do you go?', { on: 1, wait: '@new' });
    s += t.btn(0, { on: 2, now: ['2@airport', '3@button'], wait: '@button' }) + t.btext(0, 'To the airport', { on: 2, wait: '@words' }) + t.num(0, { on: 2, wait: '@button' }) + t.btn(1, { on: 2, wait: '@button' }) + t.num(1, { on: 2, wait: '@button' }) + t.btext(1, 'City center', { on: 2, wait: '@words' });
    s += part(label(0, Y + 115, 'One press', null, { right: X + W - 56 }), { on: 3, off: 4, now: ['3@one'], wait: '@one' });
    s += part('<path d="M' + (X + 42) + ',' + (Y + 262) + ' H' + (X + W - 42) + '" stroke="#C6D4E8" stroke-width="1.6"/>' + text(X + 42, Y + 300, 'Zone and tariff') + text(X + W - 42, Y + 300, 'found inside', { a: 'end' }), KP({ on: 4, now: [], wait: '@zone' }));
    s += t.row(X + 18, Y + 350, W - 36, 'Price', '$4.00', { on: 5, now: ['5@price'], wait: '@price' }) + t.note(X, Y + 424, 'Example price', { on: 5, wait: '@four' });
    s += t.card(X, 572, W, ['One machine for one full task'], { on: 6, now: ['6@full'], wait: '@new' }, GREEN);
    return { s: s };
  };
  // step 4: each part of the app beside its object
  S[4] = function () {
    var s = t.hall({ on: 0 }) + t.machine('old', { on: 0 }) + t.machine('new', { on: 0, now: ['3@machine', '5@machine'] }) + t.victor('new', { on: 0, now: ['2@victor'] });
    var R = [['Victor', 'Model', 'model', 2, '@victor', '@model'], ['Ticket machine', 'Tool', 'serve', 3, '@machine', '@tool'], ['Text on the button', 'Description', 'chat', 4, '@text', '@description'], ['Work inside', 'Your code', 'code', 5, '@work', '@code']];
    s += part(text(X, 140, 'In the station', B) + text(980, 140, 'In the app', B), KP({ on: 1, wait: 0 }));
    s += R.map(function (r, i) { var y = 196 + i * 88, w = k.tw(r[0]) + 30; return part(label(0, y, r[0], null, { left: X }), { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + part(arrow('M' + (X + w + 12) + ',' + y + ' H956', [968, y], NAVY), { on: r[3], cls: 'draw keep', wait: r[5] }) + part(label(0, y, r[1], null, { left: 980, icon: r[2] }), { on: r[3], now: [r[3] + r[5]], wait: r[5] }); }).join('');
    s += t.note(980, 502, 'hidden from the model', { on: 5, wait: '@never' });
    s += t.card(X, 546, W, ['Write for a reader', 'who cannot look inside'], { on: 6, now: ['6@reader'], wait: '@write' }, GREEN);
    return { s: s };
  };

  // step 5: two raw tools or one
  S[5] = function () {
    var s = '', Xa = 96, Xb = 680, w = 504, i, pg = '';
    for (i = 0; i < 24; i++) pg += k.page(116 + i * 38, 618, .72);
    s += part(text(Xa, 134, 'Two raw tools', B), KP({ on: 0 })) + part(text(Xb, 134, 'One tool for the task', B), KP({ on: 0 })) + part('<path d="M640,116 V560" stroke="#D3D8E3" stroke-width="1.6"/>', KP({ on: 0 })) + part(pg, KP({ on: 0 })) + part(label(1100, 618, '24 bills'), { on: 1, now: ['1@twenty'], wait: '@twenty' });
    s += t.card(Xa, 156, 244, ['list_bills', 'All the numbers'], { on: 2, now: ['2@lists'], wait: '@lists' }) + t.card(Xa + 260, 156, 244, ['get_bill', 'One single bill'], { on: 2, now: ['2@opens'], wait: '@opens' });
    var c = [['List', '@list', 96, 70], ['Open', '@open', 196, 80], ['Open again', '@open', 306, 142], ['Compare', '@compare', 478, 122]];
    s += c.map(function (q, j) { return part('<rect x="' + q[2] + '" y="278" width="' + q[3] + '" height="42" rx="8" fill="#fff" stroke="#8DA3C4" stroke-width="1.5"/>' + text(q[2] + q[3] / 2, 307, q[0], { a: 'middle' }) + (j ? arrow('M' + (c[j - 1][2] + c[j - 1][3] + 6) + ',299 H' + (q[2] - 17), [q[2] - 5, 299], '#6E86AB') : ''), KP({ on: 3, wait: L(3, q[1]) + (j === 2 ? 350 : 0) })); }).join('');
    s += t.note(96, 352, 'about 5 calls for one question', { on: 3, wait: '@often' });
    s += t.grid(96, 374, t.rep(16, 'ok', 14, 'bad'), 10, 4, L(4, '@gave'), 40) + part(label(0, 520, '16 of 30 right', null, { left: 96 }), { on: 4, now: ['4@sixteen'], wait: '@sixteen' });
    s += t.card(Xb, 156, w, ['find_unpaid_bills', 'The unpaid bills of one company'], { on: 5, now: ['5@finds'], wait: '@one' });
    s += part('<rect x="680" y="278" width="110" height="42" rx="8" fill="#fff" stroke="#8DA3C4" stroke-width="1.5"/>' + text(735, 307, 'One call', { a: 'middle' }), KP({ on: 6, wait: 0 })) + t.note(680, 352, 'your code does the search', { on: 6, wait: '@enough' });
    s += t.grid(680, 374, t.rep(N_ONE, 'ok', 0), 10, 6, L(6, '@enough') , 40) + part(label(0, 520, N_ONE + ' of 30 right', null, { left: 680 }), { on: 6, now: ['6@thirty'], wait: '@thirty' });
    s += t.note(96, 566, 'Real runs of a small model on our computer', { on: 4, wait: '@runs' }) + part(label(0, 520, 'One tool, one full task', null, { right: 1184 }), { on: 7, now: ['7@one'], wait: '@build' });
    return { s: s };
  };

  // step 6: two texts change places
  S[6] = function () {
    var s = t.hall({ on: 0 }) + t.machine('old', { on: 0 }) + t.machine('new', { on: 0, now: ['1@machine'] }) + t.victor('new', { on: 0, now: ['1@victor', '5@victor', '7@victor'] });
    s += t.front('new', 262, { on: 0 }) + t.ftitle('Where do you go?', { on: 0 }) + t.btn(0, { on: 0 }) + t.btn(1, { on: 0, now: ['5@button'] }) + [0, 1].map(function (i) { return t.num(i, { on: 0, now: ['2@number'] }); }).join('');
    s += [0, 1].map(function (i) { var a = ['To the airport', 'City center']; return t.btext(i, a[i], { on: 0, off: '4@wrong' }) + t.btext(i, a[1 - i], { on: 4, wait: '@wrong' }); }).join('');
    s += part(label(0, 416, 'Number', null, { left: X }), { on: 2, off: 4, now: ['2@number'], wait: '@number' }) + part(label(0, 416, 'Text', null, { left: X + 130 }), { on: 2, off: 4, now: ['2@text', '3@text'], wait: '@text' });
    s += part(label(0, 416, 'The two texts changed places', null, { left: X }), { on: 4, now: ['4@places'], wait: '@wrong' });
    s += part(t.ticket(X + 166, 508, 'City center', 1.3, 1), KP({ on: 6, wait: '@gets' })) + part(label(0, 594, 'The wrong ticket', null, { left: X }), { on: 6, now: ['6@city'], wait: '@ticket' }) + part(label(0, 594, 'The text was wrong', null, { right: X + W }), { on: 7, now: ['7@text'], wait: '@text' });
    return { s: s };
  };

  // step 7: the runs with the two descriptions
  S[7] = function () {
    var s = '', w = 536, Xs = [96, 648], nm = ['billpay_find_bills', 'billpay_get_payment_status'], ds = ['Search the user\'s bills by payee name', 'Get one payment\'s status by its ID'], TY = 296, c = [120, 288, 490, 1070];
    s += [0, 1].map(function (i) { var x = Xs[i], o = i ? { on: 2, wait: '@checks' } : { on: 0 }; return t.paper(x, 112, w, 148, 'Tool ' + (i + 1), i ? '#84749B' : '#6B87B5', o)
      + part(k.mono(x + 24, 206, nm[i]), KP(Object.assign({}, o, { off: '4@names' }))) + part(k.mono(x + 24, 206, i ? 'tool_b' : 'tool_a'), KP({ on: 4, off: '5@names', wait: '@names' })) + part(k.mono(x + 24, 206, nm[i]), KP({ on: 5, wait: '@names' }))
      + part(text(x + 24, 242, ds[i]), KP(Object.assign({}, o, { off: '5@swapped' }))) + part(text(x + 24, 242, ds[1 - i], { s: 'fill:#8E4636' }), KP({ on: 5, wait: '@swapped' })); }).join('');
    s += part(arrow('M644,178 H672', [684, 178], NAVY) + label(0, 178, 'Name', null, { left: 692 }), { on: 1, off: 2, now: ['1@name'], wait: '@name' }) + part(arrow('M644,234 H672', [684, 234], NAVY) + label(0, 234, 'Description', null, { left: 692 }), { on: 1, off: 2, now: ['1@description'], wait: '@description' });
    s += part('<rect class="sheet" x="96" y="' + TY + '" width="1088" height="262" rx="12"/><path class="rule" d="M96,' + (TY + 52) + ' H1184"/>' + text(c[0], TY + 35, 'Names', B) + text(c[1], TY + 35, 'Descriptions', B) + text(c[2], TY + 35, 'Right tool, 20 runs', B), KP({ on: 2, wait: '@gave' }));
    s += [['Clear', 'Good', N_A1, 3, '@clear'], ['Empty', 'Good', N_A2, 4, '@names'], ['Clear', 'Swapped', N_A3, 5, '@kept']].map(function (r, i) { var y = TY + 88 + i * 68, on = r[3], e = i === 2 ? 6 : on, W2 = i === 2 ? '@now' : i ? '@enough' : '@picked'; return part('<rect class="hl" x="108" y="' + (y - 28) + '" width="1064" height="56" rx="8"/>' + text(c[0], y + 8, r[0]) + text(c[1], y + 8, r[1]), KP({ on: on, now: [on + r[4]], wait: r[4] })) + t.grid(c[2], y - 13, t.rep(r[2], 'ok', 20 - r[2], 'bad'), 20, e, L(e, W2), 35, 26 - 5) + part(text(c[3], y + 8, r[2] + ' of 20', B), KP({ on: e, wait: e === 4 ? '@enough' : e === 3 ? '@right' : '@only' })); }).join('');
    s += t.note(96, 588, 'Real runs of a small model on our computer: four questions, five times each', { on: 3, wait: '@runs' });
    s += part(label(0, 626, 'Check the description first', null, { left: 96 }), { on: 7, now: ['7@description'], wait: '@check' });
    return { s: s };
  };

  // step 8: the real description
  S[8] = function () {
    var s = '', D = [['Search the signed-in user\'s bills by payee name', 'and status.', 'What it does', 2, '@job', '@searches'], ['Use it when the user names a company (for example', '\'my power bill\') instead of a bill ID.', 'When to use it', 3, '@when', '@company'], ['Returns at most `limit` bills, latest due date first,', 'plus a count of further matches.', 'What comes back', 4, '@says', '@back'], ['It only reads data. To pay a bill, use', 'billpay_schedule_payment instead.', 'When to take another tool', 5, '@says', '@another']];
    s += part(k.paper(96, 112, 660, 456, 'Description of billpay_find_bills', '#6B87B5'), KP({ on: 0 }));
    s += D.map(function (d, i) { var y = 220 + i * 92; return part('<path d="M122,' + (y - 8) + ' h520 M122,' + (y + 22) + ' h300" stroke="#E6E9F0" stroke-width="10" stroke-linecap="round"/>', KP({ on: 0, off: d[3] + d[4] })) + part('<rect class="hl" x="108" y="' + (y - 36) + '" width="636" height="80" rx="8"/>' + text(122, y - 2, d[0]) + text(122, y + 30, d[1]), KP({ on: d[3], now: [d[3] + d[4]], wait: d[4] })) + part(arrow('M768,' + (y + 4) + ' H800', [812, y + 4], NAVY) , { on: d[3], cls: 'draw keep', wait: d[5] }) + part(label(0, y + 4, d[2], null, { left: 824 }), { on: d[3], now: [d[3] + d[5]], wait: d[5] }); }).join('');
    s += part(label(0, 612, 'A note for a new colleague', null, { left: 96 }), { on: 6, now: ['6@note'], wait: '@note' });
    return { s: s };
  };
})();
