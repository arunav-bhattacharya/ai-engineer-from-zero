/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.v9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, X = t.X, W = t.W, BAD = '#A06353';
  var R1 = ['Heat the oven', 'Cut the fish into pieces', 'Add salt and lemon', 'Add the sauce from page 9', 'One night in the fridge']; t.R1 = R1;

  // step 1: the plan stops in the middle
  S[1] = function () {
    var C = k.chatPlace({ name: 'Victor', app: 'Bill app', x: 216, y: 112, w: 410, h: 400, nx: 136, ny: 440 }), s = '', x = 836, y = function (i) { return 206 + (i - 1) * 52; }, i;
    s += C.win({ on: 0 }) + C.who({ on: 0, now: ['1@victor'] }) + C.q(182, ['Cancel my old payment', 'to City Power, and pay this bill', 'from my new account.'], { on: 2, wait: 0 });
    s += k.brain(728, 216, .72, 'm1', { on: 3, now: ['3@model'], wait: '@model' }) + part(arrow('M634,216 H648', [660, 216], NAVY), { on: 3, cls: 'draw keep', wait: '@model' });
    s += part(k.paper(x - 14, 112, 374, 400, 'The plan', '#84749B'), KP({ on: 3, wait: '@plan' })) + part(arrow('M794,216 H806', [818, 216], NAVY), { on: 3, cls: 'draw keep', wait: '@plan' });
    for (i = 1; i < 7; i++) s += t.step(i, x, y(i), { on: 3, now: i === 3 ? ['4@three'] : i === 4 ? ['5@four'] : [], wait: L(3, '@list') + i * 110 }, 346);
    s += [1, 2, 3].map(function (j) { return t.mark('ok', x + 329, y(j), { on: 4, wait: j === 3 ? L(4, '@cancels') : L(4, '@run') + j * 350 }); }).join('') + t.mark('bad', x + 329, y(4), { on: 5, wait: '@needs' });
    s += part(label(0, y(4), 'No number', null, { right: 788 }), { on: 5, now: ['5@nobody'], wait: '@nobody' }) + part(arrow('M794,' + y(4) + ' H820', [832, y(4)], BAD), { on: 5, cls: 'draw keep', wait: '@nobody' });
    s += t.card(216, 540, 410, ['Old payment: gone'], { on: 6, now: ['6@gone'], wait: '@old' }, RED) + t.card(x - 14, 540, 374, ['New payment: none'], { on: 6, now: ['6@new'], wait: '@new' }, RED);
    s += t.note(216, 632, 'Real plan of a small model, run with test tools', { on: 6, wait: '@app' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m1', mv, [L(3, '@model')]); } } };
  };

  // step 2: twenty runs, and the gap between two steps
  S[2] = function () {
    var s = '', x = function (i) { return 92 + (i - 1) * 184; }, i, w = { 1: '@find', 2: '@find', 3: '@cancel', 4: '@look', 5: '@pay', 6: '@pay' };
    s += part(text(96, 140, 'The same request, 20 runs, no check', B), KP({ on: 0 }));
    for (i = 0; i < 20; i++) s += part(k.cell(116 + (i % 10) * 47, 184 + Math.floor(i / 10) * 47, 'off', 40), KP({ on: 1, off: i < 17 ? '3@seventeen' : '4@three', wait: L(1, '@twenty') + i * 40 }));
    s += t.grid(96, 164, t.rep(17, 'bad'), 10, 3, L(3, '@seventeen'), 45, 40);
    s += [17, 18, 19].map(function (i) { return part(k.cell(116 + (i % 10) * 47, 231, 'blue', 40), KP({ on: 4, wait: '@three' })); }).join('');
    s += part('<rect class="hl" x="612" y="156" width="572" height="48" rx="8"/>' + text(626, 188, '17', { s: 'font-size:30px;font-weight:650' }) + text(678, 187, 'old payment gone, no new payment'), KP({ on: 3, now: ['3@old'], wait: '@old' }));
    s += part('<rect class="hl" x="612" y="208" width="572" height="48" rx="8"/>' + text(626, 240, '3', { s: 'font-size:30px;font-weight:650' }) + text(678, 239, 'failed at the cancel step'), KP({ on: 4, now: ['4@failed'], wait: '@failed' }));
    s += t.note(96, 290, 'Real runs of a small model on our computer, with test tools', { on: 2, wait: '@time' });
    for (i = 1; i < 7; i++) s += t.tile(i, x(i), 436, { on: 0, now: i === 2 ? [] : i === 6 ? [] : i === 4 ? ['5@look', '6@step#1'] : ['5' + w[i]] });
    s += [1, 2, 3, 4, 5].map(function (i) { return part(t.ln('M' + (x(i) + 172) + ',490 h8', '#8793AC', 2.4), KP({ on: 0 })); }).join('');
    s += part(k.slot(x(4) - 58, 354, 280, 'Number of the account'), KP({ on: 6, wait: '@value' })) + part(arrow('M' + (x(4) + 82) + ',382 V418', [x(4) + 82, 431], BAD, { a: 90 }), KP({ on: 6, wait: '@value' })) + part(label(0, 354, 'No step makes it', null, { left: x(4) + 252 }), { on: 6, now: ['6@no'], wait: '@no' });
    return { s: s };
  };

  // step 3: he starts at once
  S[3] = function () {
    var s = t.room({ on: 0 }) + t.victor({ on: 0, now: ['1@victor'] }), i;
    s += t.table(0, { on: 0, off: '2@fish' }) + t.table('whole', { on: 2, off: '4@cuts', wait: '@fish' }, ['2@fish']) + t.table('cut', { on: 4, wait: '@cuts' }, ['4@cuts', '7@whole']);
    s += t.card(X, 112, W, ['Dinner on Saturday', 'Six guests', 'One expensive fish'], { on: 2, off: '3@copy', now: ['2@six'], wait: '@saturday' });
    s += t.big(0, { on: 2, off: '4@cuts', wait: '@fish' }) + t.big(1, { on: 4, wait: '@cuts' });
    s += t.page('Fish for six', { on: 3, now: ['3@copy'], wait: '@copy' }) + t.note(X + W - 26, 156, 'copy of page 8', { on: 3, wait: '@page' }, 'end');
    for (i = 0; i < 5; i++) s += t.bars(i, { on: 3, off: i === 0 ? '4@first' : i === 1 ? '4@cuts' : i === 2 ? '5@line' : i === 3 ? '5@four' : 99, wait: '@page' });
    s += t.rline(0, R1[0], { on: 4, now: ['4@first'], wait: '@first' }) + t.rline(1, R1[1], { on: 4, now: ['4@cuts'], wait: '@cuts' }) + t.rline(2, R1[2], { on: 5, wait: '@line' }) + t.rline(3, R1[3], { on: 5, now: ['5@sauce'], wait: '@four' });
    s += t.sign(3, 0, { on: 6, wait: '@no' }) + part(label(0, 490, 'No page nine', null, { left: X + 280 }), { on: 6, now: ['6@no'], wait: '@no' }) + part(label(0, 550, 'No way back', null, { left: X + 280 }), { on: 7, now: ['7@nobody'], wait: '@nobody' });
    return { s: s };
  };

  // step 4: he reads the page to the end
  S[4] = function () {
    var s = t.room({ on: 0 }) + t.clockHalo({ on: 0, now: ['4@three'] }) + t.victor({ on: 0, now: ['1@victor'] }, { slip: 1 }) + t.table('whole', { on: 0 }, ['1@fish', '5@fish']), i, q = t.clock(), off = '6@recipe';
    s += t.page('Fish for six', { on: 0, off: off, now: ['1@page'] }) + t.note(X + W - 26, 156, 'copy of page 8', { on: 0, off: off }, 'end');
    for (i = 0; i < 5; i++) s += t.bars(i, { on: 0, off: i < 3 ? '1@reads' : i === 3 ? '2@finds' : '3@reads' });
    for (i = 0; i < 3; i++) s += t.rline(i, R1[i], { on: 1, off: off, wait: L(1, '@reads') + i * 500 });
    s += t.rline(3, R1[3], { on: 2, off: off, now: ['2@sauce'], wait: '@finds' }) + t.sign(3, 0, { on: 2, off: off, wait: '@page' }) + t.rline(4, R1[4], { on: 3, off: off, now: ['3@leave'], wait: '@reads' }) + t.sign(4, 0, { on: 4, off: off, wait: '@three' });
    s += part(label(0, 128, 'Guests in three hours', [q[0], q[1] - 18], { left: 80 }), { on: 4, now: ['4@three'], wait: '@guests' });
    s += t.big(0, { on: 0 }, ['5@fish']) + part(label(0, 527, 'Still whole', null, { left: X + 280 }), { on: 5, now: ['5@whole'], wait: '@whole' });
    s += t.page('Fish with potatoes', { on: 6, now: ['6@recipe'], wait: L(6, '@recipe', 500) }, '#5C8A67') + [['One hour', '@one'], ['All of it is in the kitchen', '@everything']].map(function (a, j) { return t.rline(j, a[0], { on: 6, wait: a[1] }).replace(/<text[^>]*class="k">\d<\/text>/, '') + t.sign(j, 1, { on: 6, wait: a[1] }); }).join('');
    s += [2, 3, 4].map(function (i) { return t.bars(i, { on: 6, wait: L(6, '@recipe', 700) }); }).join('');
    return { s: s };
  };

  // step 5: each part of the plan beside its object
  S[5] = function () {
    var X1 = 690, X2 = 948, s = t.room({ on: 0 }) + t.clockHalo({ on: 0, now: ['4@three'] }) + t.victor({ on: 0, now: ['5@victor'] }, { slip: 1 }) + t.table('whole', { on: 0 }, ['2@fish']);
    var R = [['Recipe', 'Plan', 'model', 1, '@recipe', '@plan'], ['Cut in the fish', 'Cancel step', 'code', 2, '@cut', '@cancels'], ['Sauce, page nine', 'Absent value', 'data', 3, '@sauce', '@value'], ['Three hours', 'Limit', 'serve', 4, '@three', '@limit'], ['Reads to the end', 'Check', 'code', 5, '@reads', '@check']];
    s += part(text(X1, 140, 'In the kitchen', B) + text(X2, 140, 'In the app', B), KP({ on: 0 }));
    s += R.map(function (r, i) { var y = 192 + i * 68, w = k.tw(r[0]) + 30; return part(label(0, y, r[0], null, { left: X1 }), { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + part(arrow('M' + (X1 + w + 10) + ',' + y + ' H' + (X2 - 24), [X2 - 12, y], NAVY), { on: r[3], cls: 'draw keep', wait: r[5] }) + part(label(0, y, r[1], null, { left: X2, icon: r[2] }), { on: r[3], now: [r[3] + r[5]], wait: r[5] }); }).join('');
    s += t.card(X1, 524, 494, ['Read the full plan', 'before the first step runs'], { on: 6, now: ['6@full'], wait: '@read' }, GREEN);
    return { s: s };
  };

  // step 6: the references in the real plan
  S[6] = function () {
    var s = '', w = 600, y = [112, 262, 412], D = [['Step 2: find the old payment', 'find_payment returns ', 'payment_id'], ['Step 3: cancel the old payment', 'payment_id: ', '$s2.payment_id'], ['Step 4: look at the balance', 'account_id: ', '$input.NEW_ACCOUNT_ID']];
    s += D.map(function (d, i) { return part('<rect class="hl" x="89" y="' + (y[i] - 7) + '" width="' + (w + 14) + '" height="138" rx="16"/><rect class="sheet" x="96" y="' + y[i] + '" width="' + w + '" height="124" rx="10"/>' + text(120, y[i] + 44, d[0], B) + k.mono(120, y[i] + 92, d[1] + t.ref(d[2])), KP({ on: i ? 1 : 0, now: i === 1 ? ['3@three'] : i === 2 ? ['5@four'] : ['2@plan'], wait: i ? 200 + i * 400 : 0 })); }).join('');
    s += part(arrow('M704,324 H764 Q776,324 776,312 V186 Q776,174 764,174 H720', [708, 174], NAVY, { a: 180 }), { on: 3, cls: 'draw keep', wait: '@reads' }) + part(label(0, 249, 'Reads the payment number', null, { left: 800 }), { on: 3, now: ['3@number'], wait: '@number' });
    s += part(label(0, 324, 'Reference: starts with $', null, { left: 800 }), { on: 4, now: ['4@reference'], wait: '@reference' });
    s += part(arrow('M704,474 H800', [812, 474], BAD), { on: 5, cls: 'draw keep', wait: '@input' }) + part(text(826, 436, 'Input: what the app has'), KP({ on: 5, wait: '@values' })) + part(k.slot(826, 474, 340), KP({ on: 5, wait: '@input' })) + part(text(996, 482, 'empty', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 6, wait: '@empty' }));
    s += t.card(800, 552, 384, ['A gap, seen before step one'], { on: 7, now: ['7@gap'], wait: '@gap' }, GREEN) + t.note(96, 576, 'Three of the six steps in a real plan of a small model', { on: 2, wait: '@real' });
    return { s: s };
  };

  // step 7: the receipt first in the file, last in the run
  S[7] = function () {
    var s = '', x = 96, y = function (i) { return 194 + i * 66; }, xr = 800, H = 66, i, w = 330, a = function (from, to, d) { var X0 = x + w + 6; return arrow('M' + X0 + ',' + from + ' H' + (X0 + d - 12) + ' Q' + (X0 + d) + ',' + from + ' ' + (X0 + d) + ',' + (from + (to > from ? 12 : -12)) + ' V' + (to + (to > from ? -12 : 12)) + ' Q' + (X0 + d) + ',' + to + ' ' + (X0 + d - 12) + ',' + to + ' H' + (X0 + 14), [X0 + 2, to], '#6E86AB', { a: 180 }); };
    s += part(text(x, 146, 'Order in the plan', B), KP({ on: 0 }));
    for (i = 1; i < 7; i++) s += t.step(i, x, y(i - 1), { on: 0, cls: 'keep', now: i === 5 ? ['2@payment'] : i === 6 ? ['2@receipt', '3@receipt'] : i === 1 ? ['2@bill'] : [] }).replace('<g class="in">', '<g class="in"><g id="q7' + i + '">') + '</g>';
    s = s.replace(/<\/g><\/g><\/g>/g, '</g></g></g>');
    var o = { on: 1, off: '3@writes', cls: 'draw keep', wait: '@arrow' }, o2 = { on: 4, cls: 'draw keep', wait: 0 };
    s += part(a(y(0) + 8, y(1) - 8, 26), o) + part(a(y(1) + 8, y(2) - 8, 26), o) + part(a(y(0) - 6, y(4), 76), o) + part(a(y(4) + 8, y(5), 26), o);
    s += part(a(y(1) + 8, y(2) - 8, 26), o2) + part(a(y(2) + 8, y(3) - 8, 26), o2) + part(a(y(1) - 6, y(5) - 4, 76), o2) + part(a(y(5) + 10, y(0), 120), o2);
    s += part(text(xr, 146, 'Order of the run', B) + [0, 1, 2, 3, 4, 5].map(function (j) { return '<rect x="' + xr + '" y="' + (y(j) - 20) + '" width="330" height="40" rx="8" fill="#F6F6F4" stroke="#D3D8E3" stroke-width="1.3" stroke-dasharray="5 5"/>'; }).join(''), KP({ on: 0 }));
    s += t.card(572, 320, 196, ['Your code', 'follows', 'the arrows'], { on: 4, now: ['5@code'], wait: '@arrows' });
    for (i = 1; i < 7; i++) s += t.step(i, xr, y(i - 1), { on: 5, now: i === 6 ? ['6@last'] : [], wait: L(5, '@takes') + (i - 1) * 620 });
    s += t.note(xr, 566, 'Real run of the check', { on: 6, wait: '@test' }) + part(label(0, 612, 'Topological sort', null, { left: xr }), { on: 7, now: ['7@topological'], wait: '@topological' });
    var mv7 = function (m) { var T0 = L(3, '@receipt'); for (var j = 1; j < 7; j++) { var d = j === 6 ? -5 * H : H; if (m) k.fly('q7' + j, true, [[0, [0, 0], 1], [T0, [0, 0], 1, 'ease-in-out'], [T0 + 900, [0, d], 1]]); else k.fly('q7' + j, false, [[0, [0, d], 1]]); } }, st = function () { mv7(false); };
    return { s: s, go: { 3: mv7, 4: st, 5: st, 6: st, 7: st } };
  };

  // step 8: the four problems
  S[8] = function () {
    var s = '', c = [120, 176, 540, 960], y = function (i) { return 212 + i * 74; };
    s += part('<rect class="sheet" x="96" y="112" width="1088" height="372" rx="12"/><path class="rule" d="M96,168 H1184"/>' + text(c[1], 149, 'Problem', B) + text(c[2], 149, 'Example', B) + text(c[3], 149, 'Name in our check', B), KP({ on: 0 }));
    s += [['A value that nobody gives', 'step 4 needs the account', 'unbound input', 2, '@value'], ['A step that is not in the plan', 'step 6 reads from step 9', 'unknown step', 3, '@reads'], ['Steps in a circle', '1 waits for 6, 6 for 5, 5 for 1', 'cycle', 4, '@wait'], ['Too expensive', '6 cents, the limit is 5 cents', 'excess cost', 5, '@cost']].map(function (r, i) { return part('<rect class="hl" x="108" y="' + (y(i) - 28) + '" width="1064" height="56" rx="8"/>' + text(c[0], y(i) + 8.4, i + 1, { c: 'k' }) + text(c[1], y(i) + 8.4, r[0]), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + part(text(c[2], y(i) + 8.4, r[1]) + k.mono(c[3], y(i) + 8, r[2]), KP({ on: r[3], wait: L(r[3], r[4], 700) })); }).join('');
    s += part([1, 2, 3, 4, 5, 6].map(function (i) { return '<rect x="' + (150 + (i - 1) * 74) + '" y="530" width="60" height="60" rx="10" fill="#F1F3F7" stroke="#C3CAD8" stroke-width="1.5"/>' + text(180 + (i - 1) * 74, 568, i, { a: 'middle', c: 'k' }); }).join(''), KP({ on: 0 })) + part(label(0, 560, 'One problem: no step runs', null, { left: 616 }), { on: 6, now: ['6@no'], wait: '@no' });
    s += part(k.cross(116, 560), KP({ on: 6, wait: '@no' }));
    return { s: s };
  };
})();
