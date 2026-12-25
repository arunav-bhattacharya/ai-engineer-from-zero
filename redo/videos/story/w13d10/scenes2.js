/* Steps 9 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.v13, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, halo = k.halo, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SX = t.SX, red = t.red;
  var wire = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  var fig = function (x, y, z, look, o, f) { return k.solid(draw('Figure', x, y, z, Object.assign({}, look, f)), o, halo(x, y, 32 * z, 14 * z)); };
  // the stall of Peter on the market. what: 'b' a crate of juice on the table
  var stall = function (x, y, z, o) { return part(k.under(x, y, 50, 22, z) + draw('FarmStall', x, y, z, { crates: 2 }), KP(o)); };

  // step 9: the batch number
  S[9] = function () {
    var s = t.barn({ peter: { on: 0, now: ['2@peter', '5@he'] }, table: { on: 0, now: ['1@caps'] } }, { cap: 'old' }), Y = 624, i;
    s += t.shops({ on: 0, now: ['1@shops', '5@shops'] }) + SX.map(function (_, i) { return t.juice(i, 0, { on: 0, off: '2@number', now: ['1@bottles'] }, { cap: 'old' }) + t.juice(i, 1, { on: 0, off: '2@number', now: ['1@bottles'] }, { cap: 'new' }) + t.juice(i, 0, { on: 2, now: ['6@eleven'], wait: '@number' }, { cap: 'old', no: 11 }) + t.juice(i, 1, { on: 2, now: ['4@twelve', '5@send'], wait: '@number' }, { cap: 'new', no: 12 }, 'b9' + i); }).join('');
    s += t.sheet(620, 426, 564, 214, { on: 2, off: '5@calls', wait: '@label' }) + part(halo(700, 626, 44, 12) + draw('JuiceBottle', 700, Y, 1.02, { cap: 'new', no: 12 }), { on: 2, off: '5@calls', now: ['2@label'], wait: '@label' }) + part(text(760, 478, 'The number on the label:') + text(760, 510, 'the day when he filled it'), KP({ on: 2, off: 3, wait: '@day' }));
    for (i = 0; i < 6; i++) s += part(draw('JuiceBottle', 786 + i * 68, Y, .7, { cap: 'new', no: 12 }), KP({ on: 3, off: '5@calls', wait: L(3, '@same') + i * 130 }));
    s += part(text(760, 470, 'One day, one number: a batch', B), KP({ on: 3, off: 4, wait: '@batch' })) + part(text(760, 470, 'New caps: only batch 12', B), KP({ on: 4, off: '5@calls', wait: '@only' }));
    s += part('<path class="wire" pathLength="1" d="M' + SX[2] + ',474 H506" stroke="#84749B" stroke-width="2.4"/><path class="tip" d="M0,0 L-13,-6.5 L-10,0 L-13,6.5 Z" transform="translate(494 474) rotate(180)" fill="#84749B"/>', wire({ on: 5, wait: '@send' })) + part(label(SX[1], 526, 'Batch 12 goes back'), { on: 5, now: ['5@send'], wait: '@send' });
    s += part(label(SX[1], 586, 'Batch 11 stays'), { on: 6, now: ['6@stays'], wait: '@stays' });
    // the three crates go to the barn and stand in front of the left wall
    var to = [t.at(t.A, -66, -46), t.at(t.A, -22, -46), t.at(t.A, 22, -46)], d = function (i) { var q = t.cr(i, 1); return [to[i][0] - q[0], to[i][1] - q[1]]; };
    return { s: s, go: { 0: function () { [0, 1, 2].forEach(function (i) { k.fly('b9' + i, false, [[0, [0, 0], 1]]); }); }, 5: function (mv) { var w = k.when(5, '@send'); [0, 1, 2].forEach(function (i) { var a = d(i), q = t.cr(i, 1); k.fly('b9' + i, mv, [[0, [0, 0], 1], [w + i * 200, [0, 0], 1, 'ease-in-out'], [w + 450 + i * 200, [0, 474 - q[1]], 1, 'ease-in-out'], [w + 1300 + i * 200, [a[0], 474 - q[1]], 1, 'ease-in-out'], [w + 1700 + i * 200, a, 1]]); }); }, 6: function () { [0, 1, 2].forEach(function (i) { k.fly('b9' + i, false, [[0, d(i), 1]]); }); } } };
  };

  // step 10: the list of requests
  S[10] = function () {
    var s = '', X = 96, W = 730, c = [120, 262, 464, 640], y = [220, 290, 360], RX = 1030, R = [['REQ-8', 'helper-00001', 'July 8'], ['REQ-9', 'helper-00002', 'August 7'], ['REQ-10', 'helper-00001', 'July 8']];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="290" rx="12"/><path class="rule" d="M' + X + ',168 H' + (X + W) + '"/>' + ['Request', 'Revision', 'Pay on', 'State'].map(function (q, i) { return i === 1 ? '' : text(c[i], 149, q, B); }).join(''), KP({ on: 0 })) + part('<rect class="hl" x="' + (c[1] - 14) + '" y="122" width="184" height="268" rx="10"/>' + text(c[1], 149, 'Revision', B), KP({ on: 2, now: ['2@batch'], wait: 0 }));
    s += R.map(function (r, i) { var bad = i === 1; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y[i] - 34) + '" width="' + (W - 20) + '" height="58" rx="10"/>' + text(c[0], y[i], r[0], B), KP({ on: 1, now: bad ? ['3@nine'] : ['6@requests'], wait: L(1, '@requests') - 250 + i * 150 })) + part(text(c[1], y[i], r[1], bad ? { s: t.bold } : { c: 'k' }), KP({ on: 2, wait: L(2, '@revision') - 250 + i * 150 })) + part(text(c[2], y[i], r[2], bad ? { s: t.bold + ';fill:#8E4636' } : {}), KP({ on: 1, wait: L(1, '@requests') + i * 150 })) + (bad ? part(text(c[3], y[i], 'waits for yes'), KP({ on: 4, off: '5@cancels', wait: '@waits' })) + part(text(c[3], y[i], 'cancelled', { s: t.bold + ';fill:#8E4636' }) + '<path d="M' + c[0] + ',' + (y[i] - 8) + ' H' + (c[2] + 104) + '" stroke="' + RED + '" stroke-width="2.4"/>', KP({ on: 5, wait: '@cancels' })) : part(text(c[3], y[i], 'waits for yes'), KP({ on: 4, wait: '@waits' }))); }).join('');
    s += t.note(X, 434, 'From our run: three of the requests', { on: 1, wait: '@requests' });
    s += part(halo(RX, 262, 96, 44) + draw('BottleCrate', RX, 250, 1.9, { cap: 'new', no: 12 }), { on: 2, now: ['2@batch', '5@batch'], wait: '@batch' }) + part(label(RX, 350, 'Batch 12'), { on: 2, now: ['2@batch', '5@batch'], wait: '@batch' });
    s += part(k.dev('phone', 160, 542, 1.3), KP({ on: 0 })) + part(text(236, 550, 'The bill app made them'), KP({ on: 1, off: 4, wait: '@requests' })) + t.card(236, 494, 330, ['Do you want to pay?', 'No yes: no money moved'], { on: 4, now: ['4@money'], wait: '@yes' });
    s += t.card(640, 494, 260, ['Request 9', 'cancelled'], { on: 5, now: ['5@cancels'], wait: '@cancels' }, RED) + t.card(924, 494, 260, ['Old revision', 'nobody touches it'], { on: 6, now: ['6@nobody'], wait: '@old' }, GREEN);
    return { s: s };
  };

  // step 11: what is already gone
  S[11] = function () {
    var s = '', PX = 676, W = 508, Y = 428;
    s += stall(270, 296, 1.2, { on: 0 }) + fig(196, Y, 1.2, k.CAST.Peter, { on: 0, now: ['1@peter', '2@he'] }) + part(label(196, Y + 44, 'Peter'), { on: 0, now: ['1@peter', '2@he'] });
    s += fig(410, Y, 1.2, t.CUSTOMER, { on: 1, now: ['1@somebody'], wait: '@somebody' }, { flip: 1 }) + part(label(410, Y + 44, 'Customer'), { on: 1, now: ['1@somebody'], wait: '@somebody' }) + part(draw('JuiceBottle', 470, Y + 6, .34, { empty: 1 }), KP({ on: 1, wait: '@drank' }));
    s += part(label(303, 540, 'Sorry, and the money back'), { on: 2, now: ['2@sorry'], wait: '@sorry' });
    s += part(halo(PX + W / 2, 292, 96, 44) + draw('BottleCrate', PX + W / 2, 280, 1.9, { cap: 'new', no: 12 }) + label(PX + W / 2, 384, 'Came back to Peter'), KP({ on: 0, off: 3 }));
    s += t.paper(PX, 112, W, 188, 'Power bill of Peter', '#5E9698', { on: 3, now: ['3@payment'], wait: '@payment' }) + t.row(PX, 214, W, 'Paid', 'August 7', { on: 3, wait: '@payment' }) + t.row(PX, 264, W, 'The money', 'already gone', { on: 3, now: ['3@went'], wait: '@went' }, 1);
    s += part(label(0, 338, 'The app works again', null, { left: PX }), { on: 4, off: 5, now: ['4@app'], wait: '@repairs' }) + part(label(0, 394, 'This payment is still late', null, { left: PX }), { on: 4, off: 5, now: ['4@payment'], wait: '@payment' });
    s += t.paper(PX, 324, W, 226, 'The work of the team', NAVY, { on: 5, wait: '@team' }) + [['1', 'Find each late payment', '@find'], ['2', 'Tell the user', '@tell'], ['3', 'Pay the late fee', '@pay']].map(function (r, i) { return t.row(PX, 424 + i * 48, W, r[0] + '. ' + r[1], '', { on: 5, now: ['5' + r[2]], wait: r[2] }); }).join('');
    s += part(label(0, 594, 'Waits for his yes: you can still cancel', null, { left: PX }), { on: 6, now: ['6@yes'], wait: '@wait' });
    return { s: s };
  };

  // step 12: before and after
  S[12] = function () {
    var s = '', X = [472, 838], W = 346, y = [222, 274, 326, 378], cx = 256;
    s += part(halo(cx, 306, 116, 56) + draw('CapBox', cx, 292, 1.3, { cap: 'new', shut: 1 }), { on: 0, now: ['1@caps', '2@caps'] }) + part(label(cx, 386, 'New caps'), { on: 0, now: ['1@caps'] });
    s += part('<g transform="translate(' + cx + ' 142)"><rect x="-80" y="-26" width="160" height="52" rx="10" fill="#fff" stroke="#AEB8CB" stroke-width="1.4"/><path d="M-80,-12 V-16 a10,10 0 0 1 10,-10 H70 a10,10 0 0 1 10,10 V-12 Z" fill="#84749B"/></g>' + text(cx, 159, 'each month', { a: 'middle' }), KP({ on: 1, wait: '@month' })) + part(k.cross(cx + 82, 118) + text(cx, 446, 'Cancel this order', { a: 'middle', s: t.bold }), KP({ on: 2, wait: '@cancel' }));
    s += [600, 820, 1040].map(function (x, i) { return part(draw('CapBox', x, 280, .95, { cap: 'new', shut: 1 }) + text(x, 380, 'Month ' + (i + 1), { a: 'middle' }), KP({ on: 1, off: 3, wait: L(1, '@month') + i * 200 })) + part(k.cross(x + 66, 220), KP({ on: 2, off: 3, wait: L(2, '@cancel') + i * 120 })); }).join('');
    var pap = function (i, title, c, o) { return t.paper(X[i], 112, W, 304, title, c, o); }, row = function (i, r, a, b, o, bad) { return t.row(X[i], y[r], W, a, b, o, bad); };
    s += pap(1, 'After the rollback', NAVY, { on: 3, now: ['6@list'], wait: '@run' }) + row(1, 1, 'canary', 'address', { on: 3, off: '4@removes', now: ['3@address', '4@both'], wait: '@address' }, 1) + row(1, 2, 'reminder-sweep', 'job', { on: 3, off: '4@removes', now: ['3@job', '4@both'], wait: '@job' }, 1);
    s += [['canary', 1], ['reminder-sweep', 2]].map(function (r) { return part(text(X[1] + 24, y[r[1]], r[0], { c: 'k' }) + '<path d="M' + (X[1] + 20) + ',' + (y[r[1]] - 8) + ' h' + (k.tw(r[0]) + 8) + '" stroke="' + RED + '" stroke-width="2.4"/>' + text(X[1] + W - 24, y[r[1]], 'removed', { a: 'end' }), KP({ on: 4, wait: '@removes' })); }).join('');
    s += pap(0, 'Before the release', '#748D72', { on: 5, now: ['5@save'], wait: '@save' }) + row(0, 0, 'helper-00001', '100%', { on: 5, wait: '@service' }) + part(text(X[0] + 24, y[1], 'no address', { c: 'k' }), KP({ on: 5, wait: '@service' })) + part(text(X[0] + 24, y[2], 'no job', { c: 'k' }), KP({ on: 5, wait: '@service' }));
    s += row(1, 0, 'helper-00001', '100%', { on: 6, wait: '@again' }) + row(1, 3, 'helper-00002', '0%', { on: 6, now: ['7@revision'], wait: '@compare' });
    s += t.note(X[0], 446, 'The two lists come from our run', { on: 5, wait: '@save' });
    s += t.sheet(96, 490, 1088, 130, { on: 6, wait: '@compare' }) + part(text(124, 534, 'What is different?', B), KP({ on: 6, wait: '@compare' })) + part(text(124, 584, 'helper-00002, with 0%') , KP({ on: 7, wait: '@one' })) + part(label(0, 576, 'Kept on purpose: the team studies it', null, { left: 560 }), { on: 7, now: ['7@stays'], wait: '@stays' });
    return { s: s };
  };

  // step 13: taste first
  S[13] = function () {
    var s = t.barn({ peter: { on: 0, now: ['2@peter', '4@he'] }, table: { on: 0, now: ['1@caps'] } }, { cap: 'old' }), i, o = { on: 0, off: '4@sell' };
    s += t.shops({ on: 0, now: ['1@shops', '4@shops'] }) + SX.map(function (_, i) { return t.juice(i, 0, { on: 0 }, { cap: 'old', no: 11 }) + part(t.no(i), KP({ on: 0, off: '4@sell' })) + t.juice(i, 1, { on: 4, now: ['4@juice'], wait: L(4, '@sell') + i * 150 }, { cap: 'old', no: 13 }); }).join('');
    s += part(label(SX[1], 470, 'The sale is still closed'), { on: 0, off: '2@bottles', now: ['2@not'] });
    s += t.sheet(620, 426, 564, 200, { on: 2, off: '4@calls', wait: '@bottles' }); for (i = 0; i < 4; i++) s += part(draw('JuiceBottle', 676 + i * 68, 610, .88, { cap: 'old' }), KP({ on: 2, off: '4@calls', wait: L(2, '@bottles') + i * 120 }));
    s += part([0, 1, 2, 3, 4, 5, 6].map(function (j) { return '<rect x="' + (948 + j * 30) + '" y="484" width="24" height="24" rx="5" fill="#DDE4CB" stroke="#72824E" stroke-width="1.4"/>'; }).join('') + text(948, 466, 'One week', B), KP({ on: 2, off: '4@calls', wait: '@week' })) + part(k.tick(958, 556) + text(982, 564, 'It is sweet'), KP({ on: 3, off: '4@calls', wait: '@sweet' }));
    s += t.calls({ on: 4, wait: '@calls' }, 250, GREEN) + part(label(SX[1], 526, 'You can sell my juice again'), { on: 4, now: ['4@sell'], wait: '@sell' });
    s += t.card(660, 562, 472, ['Sour again? The sale stays closed'], { on: 5, now: ['5@closed'], wait: '@sour' }, RED);
    return { s: s };
  };

  // step 14: the test and the 41 seconds
  S[14] = function () {
    var s = '', X = 460, W = 724, by = 500, u = 1088 / 41, at = 0, cx = 260;
    s += part(k.paper(96, 112, 328, 246, 'Kill switch', NAVY) + text(cx, 226, 'Payments paused', { a: 'middle' }), KP({ on: 0 })) + t.toggle(cx - 26, 286, 1, { on: 0, off: '4@switch' }) + part(text(cx + 34, 294, 'on', B), KP({ on: 0, off: '4@switch' })) + t.toggle(cx - 26, 286, 0, { on: 4, wait: '@switch' }) + part(text(cx + 34, 294, 'off', B), KP({ on: 4, wait: '@switch' }));
    s += t.paper(X, 112, W, 246, 'Two tests with a known answer', '#6B87B5', { on: 1, now: ['1@test'], wait: '@test' }) + part('<rect class="hl" x="' + (X + 12) + '" y="184" width="' + (W - 24) + '" height="50" rx="8"/>' + text(X + 24, 217, 'Your City Power bill is due on July 8.'), KP({ on: 2, now: ['2@day'], wait: '@day' })) + part('<rect class="hl" x="' + (X + 12) + '" y="240" width="' + (W - 24) + '" height="50" rx="8"/>' + text(X + 24, 273, 'I would propose $84.20 to City Power on July 8.'), KP({ on: 2, now: ['2@payment', '3@shows'], wait: '@payment' }));
    s += part(text(X + 24, 330, 'It writes nothing on the list', { c: 'k' }), KP({ on: 3, wait: '@writes' })) + [217, 273].map(function (y, i) { return part(k.tick(X + W - 40, y - 8), KP({ on: 4, wait: L(4, '@right') + i * 200 - 250 })); }).join('') + part(label(cx, 398, 'Payments start again'), { on: 4, now: ['4@payments'], wait: '@start' });
    s += part(text(96, 474, 'From the alarm to the start', B), KP({ on: 0 })) + [[1, 'switch on', '#2C4273'], [30, 'users go back', '#8DA3C4'], [4, 'address, job', '#84749B'], [1, 'cancel', '#C07F6E'], [4, 'test', '#748D72'], [1, 'switch off', '#2C4273']].map(function (q, i) { var x0 = 96 + at * u, w = q[0] * u; at += q[0]; return part('<rect x="' + x0 + '" y="' + by + '" width="' + w + '" height="46" fill="' + q[2] + '" stroke="#FBFAF7" stroke-width="1.6"/>' + (q[0] > 1 ? '<text x="' + (x0 + w / 2) + '" y="' + (by + 31.4) + '" text-anchor="middle" style="fill:#fff;' + t.bold + '">' + q[0] + (i === 1 ? ' seconds' : ' s') + '</text>' : ''), KP(i < 4 ? { on: 0 } : { on: 4, wait: i === 4 ? '@right' : '@switch' })); }).join('');
    s += part(text(96, 580, 'switch') + text(96 + 16 * u, 580, 'users go back', { a: 'middle' }) + text(96 + 33 * u, 580, 'clean up', { a: 'middle' }), KP({ on: 0 })) + part(text(1184, 580, 'test, open', { a: 'end' }), KP({ on: 4, wait: '@right' }));
    s += part(text(1184, 482, '41 seconds', { a: 'end', s: 'font-size:34px;font-weight:650' }), KP({ on: 5, wait: '@forty' })) + part(label(0, 624, 'Recovery time', null, { left: 96 }), { on: 6, now: ['6@recovery'], wait: '@recovery' }) + part(text(312, 632, 'The 30 seconds are the slow step'), KP({ on: 6, wait: '@slow' })) + t.note(1184, 632, 'Simulation, with fixed times', { on: 0 }, 'end');
    return { s: s };
  };

  // step 15: one crate, a few users
  S[15] = function () {
    var s = '', PX = 660, W = 524, i, few = [3, 9, 14, 17, 6], bx = 1120;
    s += stall(262, 288, 1.2, { on: 0 }) + fig(180, 428, 1.2, k.CAST.Peter, { on: 0, now: ['1@peter', '2@he', '3@he'] }) + part(label(180, 472, 'Peter'), { on: 0, now: ['1@peter', '2@he', '3@he'] });
    s += t.sheet(600, 108, 584, 306, { on: 1, off: 3, wait: '@reason' });
    s += part(draw('JuiceBottle', 700, 330, 1.05, { cap: 'new' }) + '<path d="M672,132 h56" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/><path d="M672,124 v16 M728,124 v16" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>', KP({ on: 1, off: 3, wait: '@reason' })) + red(700, 372, 'Too wide', { on: 1, off: 3, wait: '@wide' }) + part(halo(960, 270, 120, 60) + draw('CapBox', 960, 254, 1.3, { cap: 'best' }), { on: 2, off: 3, now: ['2@better'], wait: '@better' }) + part(label(960, 372, 'Better caps'), { on: 2, off: 3, now: ['2@better'], wait: '@better' });
    s += part(halo(372, 440, 72, 32) + draw('BottleCrate', 372, 430, 1.5, { cap: 'best' }), { on: 3, now: ['3@crate', '4@crate'], wait: '@crate' }) + part(label(372, 516, 'One crate'), { on: 3, now: ['3@crate', '4@crate'], wait: '@crate' }) + t.shops({ on: 3, off: 5, wait: '@only' }, 262, 1.12, 150) + part(text(SX[1], 400, 'Nothing goes to the shops now', { a: 'middle' }), KP({ on: 3, off: 5, wait: '@only' }));
    s += t.paper(PX, 112, W, 268, 'Users of the app', '#6B87B5', { on: 5, wait: '@version' }); for (i = 0; i < 20; i++) { var x = PX + 44 + (i % 10) * 48, y = 216 + Math.floor(i / 10) * 52, nw = few.indexOf(i) >= 0; s += part(t.dot(x, y, '#8DA3C4'), KP({ on: 5, off: nw ? '5@few' : 99, wait: '@app' })) + (nw ? part(t.dot(x, y, '#84749B'), KP({ on: 5, wait: '@few' })) : ''); }
    s += part(t.dot(PX + 44, 340, '#84749B') + text(PX + 66, 346, 'gets the new version'), KP({ on: 5, wait: '@few' })) + part(label(0, 424, 'Canary release', null, { left: PX }), { on: 5, now: ['5@canary'], wait: '@canary' });
    s += part(BIRD(bx, 432, 1), KP({ on: 6, wait: '@bird' })) + part(text(PX, 478, 'It feels bad air first'), KP({ on: 6, wait: '@air' }));
    s += t.sheet(PX, 516, W, 104, { on: 7, wait: '@check' }) + part(text(PX + 24, 558, 'The app: July 8') + text(PX + 24, 596, 'The bill: July 8'), KP({ on: 7, wait: '@answer' })) + part(k.tick(PX + 250, 568) + text(PX + 278, 576, 'the same, each time'), KP({ on: 7, wait: '@bill' }));
    return { s: s };
  };
  // a small canary on a branch, flat, in a calm sand colour
  function BIRD(x, y, z) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-52,34 H50" stroke="#8A6A48" stroke-width="5" stroke-linecap="round"/><path d="M-2,20 v13 M10,20 v13" stroke="#6F5640" stroke-width="2.6" stroke-linecap="round"/><path d="M-22,8 L-54,22 L-46,8 Z" fill="#B99A6E" stroke="#8A6F48" stroke-width="1.4" stroke-linejoin="round"/><path d="M-28,8 C-26,-14 -8,-18 2,-24 C6,-40 34,-40 34,-18 C34,-2 28,22 4,22 C-10,22 -24,18 -28,8 Z" fill="#D8BE93" stroke="#8A6F48" stroke-width="1.6" stroke-linejoin="round"/><path d="M-26,8 C-14,-8 4,-10 12,-2 C8,12 -8,16 -26,8 Z" fill="#C2A272" stroke="#8A6F48" stroke-width="1.2"/><path d="M33,-24 L46,-18 L33,-14 Z" fill="#B0675B" stroke="#7D4238" stroke-width="1"/><circle cx="21" cy="-23" r="2.8" fill="#2F3B56"/></g>'; }

  // step 16: the full order
  S[16] = function () {
    var s = '', X = 96, W = 1088, c = [166, 400, 794], y0 = 206, H = 82, R = [['Stop the harm', 'Call the shops', 'Turn on the switch', 2, '@stop', '@shops', '@switch'], ['Go back', 'The old caps', 'The old revision', 3, '@back', '@caps', '@revision'], ['Take back', 'Batch 12', 'Wrong requests, job', 4, '@take', '@twelve', '@requests'], ['Test, then open', 'Taste, then sell', 'Two tests, then payments', 5, '@test', '@sale', '@payments'], ['Find the reason', 'The caps are too wide', 'The bad line in the code', 6, '@search', '@reason', '@last']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="484" rx="12"/><path class="rule" d="M' + X + ',164 H' + (X + W) + '"/>' + text(c[0], 145, 'The order', B), KP({ on: 0 })) + part(text(c[1], 145, 'The juice', B), KP({ on: 1, wait: '@juice' })) + part(text(c[2], 145, 'The app', B), KP({ on: 1, wait: '@app' }));
    var J = [function (y) { return draw('VillageShop', 0, y + 14, .46, { c: 'sage' }); }, function (y) { return draw('CapBox', 0, y + 2, .4, { cap: 'old' }); }, function (y) { return draw('BottleCrate', 0, y + 12, .72, { cap: 'new' }); }, function (y) { return draw('JuiceBottle', 0, y + 28, .33, { cap: 'old' }); }, function (y) { return draw('JuiceBottle', 0, y + 28, .33, { cap: 'new', bad: 1 }); }];
    var D = [function (y) { return '<rect x="-25" y="' + (y - 14) + '" width="50" height="28" rx="14" fill="' + NAVY + '"/><circle cx="11" cy="' + y + '" r="10.4" fill="#fff"/>'; }, function (y) { return k.dev('serve', 0, y, .52); }, function (y) { return k.slip(0, y, 1, '#A06353'); }, function (y) { return '<rect x="-19" y="' + (y - 19) + '" width="38" height="38" rx="8" fill="#E6EFE6" stroke="' + GREEN + '" stroke-width="1.6"/>' + k.tick(-1, y); }, function (y) { return k.icon('code', 0, y, 1.2); }], at = function (x, q) { return '<g transform="translate(' + x + ' 0)">' + q + '</g>'; };
    s += R.map(function (r, i) { var y = y0 + i * H; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 38) + '" width="' + (W - 20) + '" height="76" rx="10"/><circle cx="136" cy="' + y + '" r="16" fill="#E3EAF6" stroke="#8DA3C4" stroke-width="1.4"/>' + text(136, y + 8, i + 1, { a: 'middle', s: t.bold }) + text(c[0], y + 8, r[0], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + part(at(c[1] + 30, J[i](y)) + text(c[1] + 74, y + 8, r[1]), KP({ on: r[3], wait: r[5] })) + part(at(c[2] + 26, D[i](y)) + text(c[2] + 68, y + 8, r[2]), KP({ on: r[3], wait: r[6] })); }).join('');
    return { s: s };
  };

  // step 17: the runbook
  S[17] = function () {
    var s = '', X = 96, W = 560, y = 212, H = 48, RX = 720, R = ['Turn on the switch', 'Go back to the last good version', 'Remove what it added', 'Cancel its open requests', 'Test, then open'];
    s += t.paper(X, 112, W, 424, 'If a release is bad', NAVY, { on: 0, now: ['2@page'] }) + R.map(function (r, i) { return t.row(X, y + i * H, W, (i + 1) + '. ' + r, '', { on: 2, wait: L(2, '@steps') - 250 + i * 220 }); }).join('') + part(label(0, 584, 'Runbook', null, { left: X }), { on: 2, now: ['2@runbook'], wait: '@runbook' });
    s += part('<path class="rule" d="M' + (X + 24) + ',444 H' + (X + W - 24) + '"/>', KP({ on: 3, wait: '@name' })) + t.row(X, 492, W, 'Your way back', 'helper-00001', { on: 3, now: ['3@version'], wait: '@name' });
    s += fig(1110, 330, 1.3, k.CAST.Peter, { on: 0 }, { flip: 1 }) + part(draw('BottleCrate', 1010, 330, 1.25, { cap: 'old' }), KP({ on: 0 }));
    s += part(k.dev('serve', 800, 220, 1.3), KP({ on: 1, off: '4@break', wait: '@practise' })) + part(k.dev('serve', 800, 220, 1.3) + k.cross(866, 172), KP({ on: 4, wait: '@break' })) + part(label(800, 316, 'A copy of your app'), { on: 4, now: ['4@copy'], wait: '@break' });
    s += t.sheet(RX, 392, 464, 144, { on: 5, wait: '@measure' }) + part(text(RX + 24, 434, 'Recovery time', B) + text(RX + 24, 502, 'alarm') + text(RX + 440, 502, 'payments', { a: 'end' }), KP({ on: 5, wait: '@time' })) + part(arrow('M' + (RX + 24) + ',462 H' + (RX + 426), [RX + 438, 462], NAVY), wire({ on: 5, wait: '@alarm' }));
    s += part(label(0, 584, 'Correct the page, and practise again', null, { right: RX + 464 }), { on: 6, now: ['6@correct'], wait: '@correct' });
    return { s: s };
  };
})();
