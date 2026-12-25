/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.v13, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, halo = k.halo, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SX = t.SX;
  var wire = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  // a red card for a fault
  var red = t.red = function (cx, y, s, o) { var w = k.tw2(s, 24, 650) + 36; return part('<rect class="bad" x="' + (cx - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/>' + text(cx, y + 8.2, s, { a: 'middle', s: t.bold + ';fill:#8E4636' }), KP(o)); };

  // step 1: the wrong day
  S[1] = function () {
    var s = '', X = 236, W = 372, R = X + W - 14, PX = 720, PW = 464;
    s += part(halo(146, 440, 42, 19) + draw('Figure', 146, 440, 1.3, Object.assign({ pose: 'phone' }, k.CAST.Peter)) + label(146, 484, 'Peter'), { on: 0, now: ['1@peter', '3@he'] });
    s += part(k.win(X, 112, W, 470, 'Bill app') + k.input(X + 16, 520, W - 32), KP({ on: 0 }));
    s += part(k.msg(0, 182, 'When is my power bill due?', { right: R }).s, KP({ on: 1, wait: '@when' }));
    var m = k.msg(X + 14, 248, ['Your power bill is due', 'on August 7.']); s += part('<rect class="hl" x="' + (X + 7) + '" y="241" width="' + (m.w + 14) + '" height="' + (m.h + 14) + '" rx="16"/>' + m.s, KP({ on: 2, now: ['2@answers'], wait: '@answers' })) + t.note(X + 18, 350, 'Real answer of a small model', { on: 2, wait: '@answers' });
    s += part(k.msg(0, 376, 'Pay it on that day.', { right: R }).s, KP({ on: 3, wait: '@pay' })) + part('<rect class="sheet" x="' + (X + 14) + '" y="438" width="' + (W - 28) + '" height="60" rx="12"/>' + text(X + 32, 476, 'August 7') + text(R - 18, 476, '$84.20', { a: 'end', s: t.bold }), KP({ on: 3, wait: '@day' }));
    s += t.paper(PX, 112, PW, 300, 'Letter of the power company', '#A06353', { on: 4, now: ['4@letter'], wait: '@letter' }) + t.row(PX, 216, PW, 'You paid', 'August 7', { on: 4, now: [], wait: '@payment' }) + t.row(PX, 322, PW, 'Too late', '30 days', { on: 4, now: ['4@thirty'], wait: '@thirty' }, 1);
    s += t.row(PX, 269, PW, 'The bill was due', 'July 8', { on: 5, now: ['5@july'], wait: '@right' }) + t.row(PX, 375, PW, 'Late fee', 'to pay', { on: 5, now: ['5@fee'], wait: '@late' }, 1) + t.note(PX, 442, 'Example letter', { on: 4, wait: '@letter' });
    s += part(label(0, 498, 'New version', null, { left: PX, icon: 'code' }), { on: 6, now: ['6@version'], wait: '@new' }) + part(text(PX, 552, 'It came on the day of his question.'), KP({ on: 6, wait: '@new' }));
    return { s: s };
  };

  // step 2: two ways to read two numbers, then the rules
  S[2] = function () {
    var s = '', V = 352, W = 346, RX = 760, RW = 424, ver = function (y, n, how, day, ok, a, b) {
      return part('<rect class="hl" x="' + (V - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="118" rx="15"/><rect class="sheet" x="' + V + '" y="' + y + '" width="' + W + '" height="104" rx="10"/><path d="M' + V + ',' + (y + 10) + ' v84" stroke="' + (ok ? GREEN : RED) + '" stroke-width="4" stroke-linecap="round"/>' + text(V + 22, y + 38, n, B) + text(V + W - 20, y + 38, how, { a: 'end', c: 'k' }), KP(a)) + part(text(V + 22, y + 80, day, { s: 'font-size:28px;font-weight:650' + (ok ? '' : ';fill:#8E4636') }) + (ok ? k.tick(V + W - 34, y + 70) : k.xmark(V + W - 34, y + 70)), KP(b)); };
    s += t.paper(96, 150, 180, 150, 'The bill', '#A06353', { on: 0, now: ['1@numbers'] }) + part(text(186, 268, '07/08', { a: 'middle', s: 'font-size:38px;font-weight:650' }), KP({ on: 1, wait: '@due' }));
    s += part(arrow('M286,206 C316,206 300,164 330,164', [342, 164], NAVY), wire({ on: 2, wait: 0 })) + ver(112, 'Old version', 'month / day', 'July 8', 1, { on: 2, now: ['2@old'], wait: '@old' }, { on: 2, wait: '@july' });
    s += part(arrow('M286,246 C316,246 300,292 330,292', [342, 292], NAVY), wire({ on: 3, wait: 0 })) + ver(240, 'New version', 'day / month', 'August 7', 0, { on: 3, now: ['3@new', '3@day'], wait: '@new' }, { on: 3, wait: '@august' });
    s += part(arrow('M708,292 H738', [750, 292], NAVY), wire({ on: 4, wait: '@sent' })) + t.paper(RX, 112, RW, 246, 'Rules for each payment', '#6B87B5', { on: 4, now: ['4@rules'], wait: '@rules' });
    s += t.row(RX, 214, RW, 'Amount: at most $84.20', '', { on: 5, now: ['5@amount'], wait: '@amount' }) + t.row(RX, 264, RW, 'Day: at most 60 days ahead', '', { on: 5, now: ['5@day'], wait: '@day' }) + part(k.tick(RX + RW - 36, 206), KP({ on: 5, wait: '@right' })) + part(k.tick(RX + RW - 36, 256), KP({ on: 5, wait: '@away' })) + t.row(RX, 326, RW, 'Next step', 'wait for his yes', { on: 5, now: ['5@yes'], wait: '@yes' }) + t.note(RX, 390, 'Real run of our bill helper, with this bill', { on: 5, wait: '@amount' });
    s += t.sheet(96, 432, 1088, 176, { on: 2, wait: '@july' });
    s += part(text(124, 474, 'Two days to pay', B), KP({ on: 2, off: 6, wait: '@july' })) + part('<path d="M180,530 H1100" stroke="#AEB8CB" stroke-width="3" stroke-linecap="round"/><circle cx="300" cy="530" r="11" fill="' + GREEN + '"/>' + text(300, 578, 'July 8', { a: 'middle', s: t.bold }), KP({ on: 2, off: 6, wait: '@july' })) + part('<path d="M314,530 H966" stroke="' + RED + '" stroke-width="5"/><circle cx="980" cy="530" r="11" fill="#8E4636"/>' + text(980, 578, 'August 7', { a: 'middle', s: t.bold + ';fill:#8E4636' }) + text(640, 512, '30 days later', { a: 'middle' }), KP({ on: 3, off: 6, wait: '@august' }));
    s += part(text(124, 474, 'The check of the result', B), KP({ on: 6, wait: L(6, '@check') + 350 })) + part(text(124, 536, 'The app says') + text(124, 576, 'August 7', { s: 'font-size:28px;font-weight:650;fill:#8E4636' }), KP({ on: 6, wait: '@compares' })) + part(text(460, 536, 'The bill says') + text(460, 576, 'July 8', { s: 'font-size:28px;font-weight:650' }), KP({ on: 6, wait: '@bill' })) + part('<path d="M340,556 h44 M340,570 h44" stroke="#8E4636" stroke-width="4" stroke-linecap="round"/><path d="M374,544 l-24,38" stroke="#8E4636" stroke-width="4" stroke-linecap="round"/>', KP({ on: 6, wait: L(6, '@bill') + 300 })) + red(900, 556, 'Not the same day: stop', { on: 6, wait: '@itself' });
    return { s: s };
  };

  // step 3: new caps
  S[3] = function () {
    var s = t.barn({ peter: { on: 0, now: ['1@peter', '2@he', '6@peter'] } , table: { on: 0, now: ['2@bottles'] } }, { cap: 'old' }), Y = 596;
    s += t.shops({ on: 2, now: ['2@shops', '5@shop'], first: ['2@shops'], wait: '@three' }, 214, 1, 260);
    s += t.sheet(606, 320, 578, 306, { on: 3, wait: '@buys' });
    s += t.bottle(704, Y, 1.2, { cap: 'old' }, { on: 3, off: 5, wait: '@buys' }) + part(label(704, 352, 'Old cap'), { on: 3, off: 5, wait: '@buys' }) + t.bottle(1076, Y, 1.2, { cap: 'new' }, { on: 3, now: ['3@new', '4@bottles'], wait: '@new' }) + part(label(1076, 352, 'New cap'), { on: 3, now: ['3@caps', '6@caps'], wait: '@new' });
    s += part(k.tick(806, 464) + text(830, 472, 'It is full'), KP({ on: 4, off: 5, wait: '@full' })) + part(k.tick(806, 514) + text(830, 522, 'Its cap is on'), KP({ on: 4, off: 5, wait: '@cap' }));
    s += t.bottle(704, Y, 1.2, { cap: 'new', bad: 1 }, { on: 5, now: ['5@bottle'], wait: '@customer' }) + part(label(704, 352, 'Sour'), { on: 5, now: ['5@sour'], wait: '@sour' });
    s += part(text(890, 440, 'Why is it sour?', { a: 'middle' }), KP({ on: 6, wait: '@why' })) + part(text(890, 482, 'He does not know.', { a: 'middle', c: 'k' }), KP({ on: 6, wait: '@why' })) + part(text(890, 540, 'What is new?', { a: 'middle' }) + text(890, 582, 'The caps', { a: 'middle', s: t.bold }), KP({ on: 6, wait: '@only' }));
    return { s: s };
  };

  // step 4: the three calls
  S[4] = function () {
    var s = t.barn({ peter: { on: 0, now: ['1@he', '3@he'] }, table: { on: 0, now: ['1@bottle'] }, f: { pose: 'phone' } }, { cap: 'new' }), i, X = 640;
    s += t.shops({ on: 0, now: ['2@shops', '3@shops'] }) + SX.map(function (_, i) { return t.apples(i, { on: 0, now: ['5@apples'] }) + t.juice(i, 1, { on: 0, off: '3@sell', now: ['2@bottles'] }, { cap: 'new' }) + part(t.no(i), KP({ on: 3, wait: L(3, '@sell') + i * 200 })); }).join('');
    s += part(label(300, 594, 'Open bottle after bottle?'), { on: 1, off: '3@calls', now: ['1@open'], wait: '@open' });
    for (i = 0; i < 8; i++) s += part(draw('JuiceBottle', X + 30 + i * 68, 600, .5, { cap: 'new', bad: 1 }), KP({ on: 2, off: '3@calls', wait: L(2, '@sell') - 400 + i * 260 }));
    s += part(text(X, 480, 'Sold while he looks for the reason', B), KP({ on: 2, off: '3@calls', wait: '@time' }));
    s += t.calls({ on: 3, wait: '@calls' }) + part(label(SX[1], 526, 'Please do not sell my juice today'), { on: 3, now: ['3@please'], wait: '@please' });
    s += part(text(SX[1], 580, 'Three calls: some minutes', { a: 'middle' }), KP({ on: 4, off: '5@shops', wait: '@three' })) + part(text(SX[1], 580, 'The apples stay on sale', { a: 'middle' }), KP({ on: 5, off: 6, wait: '@still' })) + part(text(SX[1], 580, 'No new bad bottle goes out', { a: 'middle' }), KP({ on: 6, wait: '@no' }));
    s += part(label(300, 594, 'Now he has time to think'), { on: 6, now: ['6@time'], wait: '@peter' });
    return { s: s };
  };
  // the empty place of the juice in front of shop i
  t.no = function (i) { var q = t.cr(i, 1); return '<ellipse cx="' + q[0] + '" cy="' + (q[1] - 2) + '" rx="42" ry="22" fill="none" stroke="#B9A5A0" stroke-width="2" stroke-dasharray="6 5"/>' + k.cross(q[0], q[1] - 2); };

  // step 5: the kill switch
  S[5] = function () {
    var s = '', VX = 96, VW = 250, SWX = 470, SW = 290, LX = 884, LW = 300, y = [214, 356];
    var ver = function (i, nm, now) { return part('<rect class="hl" x="' + (VX - 7) + '" y="' + (y[i] - 47) + '" width="' + (VW + 14) + '" height="94" rx="15"/><rect class="sheet" x="' + VX + '" y="' + (y[i] - 40) + '" width="' + VW + '" height="80" rx="10"/>' + k.icon('code', VX + 38, y[i], 1.2) + text(VX + 72, y[i] + 8, nm, B), KP({ on: 0, now: now })); };
    s += ver(0, 'Old version', ['3@version']) + ver(1, 'New version', ['3@version']) + t.paper(LX, 174, LW, 222, 'Payments', '#5E9698', { on: 0 });
    s += part(draw('VillageShop', 560, 290, 1, { c: 'sage' }) + text(560, 396, 'Do not sell today', { a: 'middle' }), KP({ on: 1, off: 2, wait: '@call' }));
    s += part('<rect x="535" y="178" width="160" height="160" rx="18" fill="#DDE4EE" stroke="#98A4B9" stroke-width="1.6"/><ellipse cx="615" cy="268" rx="56" ry="46" fill="#46536E"/><path d="M563,250 v14 a52,42 0 0 0 104,0 v-14 Z" fill="#8E4F41"/><ellipse cx="615" cy="248" rx="52" ry="42" fill="#B0675B" stroke="#7D4238" stroke-width="1.6"/><path d="M582,236 q14,-18 40,-18" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, off: 3, wait: '@button' })) + part(label(615, 378, 'One button: the motor stops'), { on: 2, off: 3, now: ['2@button'], wait: '@button' });
    s += part('<rect class="hl" x="' + (SWX - 7) + '" y="167" width="' + (SW + 14) + '" height="236" rx="15"/>' + k.paper(SWX, 174, SW, 222, 'Kill switch', NAVY) + text(SWX + SW / 2, 278, 'Payments paused', { a: 'middle' }), KP({ on: 3, now: ['3@setting', '6@setting'], wait: '@setting' }));
    s += t.toggle(SWX + 104, 330, 0, { on: 3, off: '4@switch', wait: '@setting' }) + part(text(SWX + 166, 338, 'off', B), KP({ on: 3, off: '4@switch', wait: '@setting' })) + t.toggle(SWX + 104, 330, 1, { on: 4, wait: '@switch' }) + part(text(SWX + 166, 338, 'on', B), KP({ on: 4, wait: '@switch' }));
    s += [0, 1].map(function (i) { return part(arrow('M356,' + y[i] + ' H446', [458, y[i]], NAVY), wire({ on: 3, wait: '@reads' })); }).join('') + part(arrow('M770,286 H860', [872, 286], NAVY), wire({ on: 3, off: '4@switch', wait: '@asks' })) + part('<path d="M770,286 H804" stroke="' + RED + '" stroke-width="2.4"/>' + k.cross(822, 286), KP({ on: 4, wait: '@switch' }));
    s += t.row(LX, 278, LW, 'Power bill', '$84.20', { on: 3, off: '4@switch', wait: '@payment' }) + part(text(LX + 24, 278, 'No new payment'), KP({ on: 4, wait: '@paused' }));
    var m = k.msg(SWX, 444, ['Payments are paused for a moment.', 'Nothing was paid, and your bill is safe.']); s += part('<rect class="hl" x="' + (SWX - 7) + '" y="437" width="' + (m.w + 14) + '" height="' + (m.h + 14) + '" rx="17"/>' + m.s, KP({ on: 4, now: ['4@says'], wait: '@says' })) + t.note(SWX, 550, 'The text of the app in our run', { on: 4, off: 6, wait: '@says' });
    s += part(k.msg(96, 444, 'When is my bill due?', { fill: '#DCE5F4' }).s, KP({ on: 5, wait: '@questions' })) + part(k.msg(96, 502, 'On August 7.', {}).s + k.xmark(298, 525), KP({ on: 5, wait: '@wrong' }));
    s += part(label(615, 128, 'A setting, outside the code'), { on: 6, now: ['6@outside'], wait: '@outside' });
    s += part(text(SWX, 582, 'To change it, nobody starts a new version.'), KP({ on: 6, wait: '@nobody' }));
    return { s: s };
  };

  // step 6: two runs
  S[6] = function () {
    var s = '', x = function (q) { return 462 + q * 19.6; }, Y = [322, 498], i, slip = function (q, y, o) { return part(halo(x(q), y, 26, 30) + k.slip(x(q), y, 1, '#A06353') + '<circle cx="' + (x(q) + 15) + '" cy="' + (y + 16) + '" r="9.5" fill="#8E4636" stroke="#fff" stroke-width="1.6"/><path d="M' + (x(q) + 11.4) + ',' + (y + 12.4) + ' l7.2,7.2 m0,-7.2 l-7.2,7.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>', o); };
    var bar = function (a, b, y, c, f, nm, o) { return part('<rect x="' + x(a) + '" y="' + (y + 38) + '" width="' + (b - a) * 19.6 + '" height="40" rx="7" fill="' + f + '" stroke="' + c + '" stroke-width="1.6"/>' + text(x(a) + 16, y + 66.2, nm), KP(o)); };
    var lane = function (i, nm, sub, o) { return part('<path d="M' + x(-10) + ',' + Y[i] + ' H' + x(34) + '" stroke="#B9C1D0" stroke-width="3" stroke-linecap="round"/>' + text(96, Y[i] - 2, nm, B) + text(96, Y[i] + 30, sub), KP(o)); };
    s += part(text(96, 140, 'Requests of the users', B), KP({ on: 0 })) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var nw = i % 4 === 3; return part(t.dot(116 + i * 40, 184, '#8DA3C4'), KP({ on: 0, off: nw ? '2@four' : 99 })) + (nw ? part(t.dot(116 + i * 40, 184, '#A06353'), KP({ on: 2, wait: '@four' })) : ''); }).join('') + part(label(0, 184, 'One in four: the new version', null, { left: 436 }), { on: 2, now: ['2@one'], wait: '@one' }) + t.note(1184, 624, 'Simulation on our computer, with fixed times', { on: 1, wait: '@computer' }, 'end');
    s += part(k.dev('serve', 640, 340, 1.7) + label(640, 446, 'A small copy of the service'), { on: 1, off: 2, now: ['1@copy'], wait: '@small' });
    s += lane(0, 'Run 1', 'only go back', { on: 2, wait: '@seconds' }) + part('<path d="M' + x(0) + ',274 V' + (Y[1] + 84) + '" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="6 5"/>' + text(x(0), 262, 'Alarm', { a: 'middle', s: t.bold }), KP({ on: 2, wait: '@check' })) + part([10, 20, 30].map(function (q) { return '<path d="M' + x(q) + ',' + (Y[0] - 7) + ' v14" stroke="#B9C1D0" stroke-width="3"/>' + text(x(q), 262, q + ' s', { a: 'middle', c: 'k' }); }).join(''), KP({ on: 2, wait: '@check' }));
    s += slip(-6, Y[0], { on: 3, now: ['3@request'], wait: '@one' });
    s += bar(0, 30, Y[0], '#8DA3C4', '#E3EAF6', 'All users go back: 30 seconds', { on: 4, wait: '@send' });
    s += [6, 18, 30].map(function (q, i) { return slip(q, Y[0], { on: 5, now: ['5@three'], wait: L(5, '@three') + i * 260 }); }).join('') + part(text(x(35), Y[0] + 12, '+3', { s: 'font-size:34px;font-weight:650;fill:#8E4636' }), KP({ on: 5, wait: '@requests' }));
    s += lane(1, 'Run 2', 'switch first', { on: 6, wait: 0 }) + part('<path d="M' + x(1) + ',' + (Y[1] - 7) + ' v14 M' + [6, 0].join(',') + '" stroke="none"/>' + slip2(x(-6), Y[1]), KP({ on: 6, wait: 0 })) + part('<circle cx="' + x(1) + '" cy="' + Y[1] + '" r="9" fill="' + NAVY + '" stroke="#fff" stroke-width="2"/>', KP({ on: 6, wait: '@switch' })) + part(label(0, Y[1] - 38, 'Switch on: 1 second', null, { left: x(1) + 8 }), { on: 6, now: ['6@switch'], wait: '@switch' });
    s += bar(1, 31, Y[1], '#8DA3C4', '#E3EAF6', 'All users go back: 30 seconds', { on: 6, wait: '@second#2' }) + part(text(x(35), Y[1] + 12, '+0', { s: 'font-size:34px;font-weight:650;fill:' + GREEN }), KP({ on: 6, wait: '@more' }));
    return { s: s };
  };
  function slip2(x, y) { return k.slip(x, y, 1, '#A06353') + '<circle cx="' + (x + 15) + '" cy="' + (y + 16) + '" r="9.5" fill="#8E4636" stroke="#fff" stroke-width="1.6"/><path d="M' + (x + 11.4) + ',' + (y + 12.4) + ' l7.2,7.2 m0,-7.2 l-7.2,7.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'; }

  // step 7: the old caps
  S[7] = function () {
    var s = t.barn({ peter: { on: 0, now: ['1@peter', '4@he'] }, table: { on: 0, off: '4@start' }, table2: { on: 4, now: ['4@start'], wait: '@start' }, c2: { cap: 'old' } }, { cap: 0 }), X = [712, 1064], Y = 262;
    s += t.sheet(600, 108, 584, 516, { on: 0 });
    s += part(halo(X[0], Y + 12, 100, 50) + draw('CapBox', X[0], Y, 1.12, { cap: 'old' }), { on: 1, now: ['1@worked', '2@old', '4@box'], wait: '@last' }) + part(label(X[0], 344, 'Old caps'), { on: 1, now: ['1@worked', '2@old'], wait: '@last' });
    s += part(draw('CapBox', X[1], Y, 1.12, { cap: 'new' }), KP({ on: 0, off: '5@closed' })) + part(halo(X[1], Y + 12, 100, 50) + draw('CapBox', X[1], Y, 1.12, { cap: 'new', shut: 1 }), { on: 5, now: ['5@box', '6@throw'], wait: '@closed' }) + part(label(X[1], 344, 'New caps'), { on: 0, now: ['5@new'] });
    s += t.bottle(X[0] - 40, 596, 1.12, { cap: 'old' }, { on: 2, wait: '@years' }) + part(k.tick(X[0] + 24, 500) + text(X[0] + 46, 508, 'worked') + text(X[0] + 46, 540, 'for years'), KP({ on: 2, wait: '@years' }));
    s += part('<ellipse cx="' + X[1] + '" cy="478" rx="52" ry="30" fill="none" stroke="#9AA5BA" stroke-width="2" stroke-dasharray="7 6"/>' + text(X[1], 487, '?', { a: 'middle', s: 'font-size:30px;font-weight:650' }) + text(X[1], 548, 'A third kind', { a: 'middle' }), KP({ on: 3, off: '5@puts', wait: '@third' })) + part(k.cross(X[1] + 50, 452), KP({ on: 3, off: '5@puts', wait: '@now' }));
    s += t.bottle(X[1] - 76, 596, 1.12, { cap: 0 }, { on: 5, wait: '@bottle' }) + part(k.cross(X[1] - 76, 418) + text(X[1] - 28, 508, 'no bottle') + text(X[1] - 28, 540, 'gets one'), KP({ on: 5, wait: '@bottle' }));
    s += part(label(300, 594, 'Find the reason later'), { on: 6, now: ['6@reason'], wait: '@reason' });
    return { s: s };
  };

  // step 8: two revisions
  S[8] = function () {
    var s = '', CX = 640, CW = 510, y = [226, 346], i, us = [150, 212, 274, 336, 398];
    var rev = function (i, nm, id, o) { return part('<rect class="hl" x="' + (CX - 7) + '" y="' + (y[i] - 53) + '" width="' + (CW + 14) + '" height="106" rx="15"/><rect class="sheet" x="' + CX + '" y="' + (y[i] - 46) + '" width="' + CW + '" height="92" rx="10"/><path d="M' + CX + ',' + (y[i] - 36) + ' v72" stroke="' + (i ? '#84749B' : '#748D72') + '" stroke-width="4" stroke-linecap="round"/>' + text(CX + 24, y[i] - 6, nm, B) + text(CX + 24, y[i] + 26, id, { c: 'k' }), KP(o)); };
    var pc = function (i, v, o) { return part(text(CX + CW - 26, y[i] + 13, v, { a: 'end', s: 'font-size:38px;font-weight:650' }), KP(o)); };
    s += part('<rect x="606" y="112" width="578" height="304" rx="16" fill="#F3F6FB" stroke="#AEB8CB" stroke-width="1.4"/>', KP({ on: 0 })) + part(text(630, 154, 'Cloud Run', B), KP({ on: 2, wait: '@cloud' }));
    s += rev(0, 'Old revision', 'helper-00001', { on: 0, now: ['3@old', '5@old'] }) + rev(1, 'New revision', 'helper-00002', { on: 0, now: ['6@new'] }) + part(label(0, 146, 'Revision: one saved version', null, { right: 1160 }), { on: 2, off: 4, now: ['2@revision'], wait: '@revision' }) + part(text(CX + 226, y[0] + 9, 'never changes'), KP({ on: 3, off: 4, wait: '@never' }));
    s += [0, 1, 2, 3].map(function (i) { return part(t.dot(130, 196 + i * 52, '#8DA3C4'), KP({ on: 0 })); }).join('') + part(text(130, 420, 'Users', { a: 'middle' }), KP({ on: 0 }));
    s += part(arrow('M164,280 H300', [312, 280], NAVY), wire({ on: 0 })) + part('<rect class="hl" x="317" y="233" width="154" height="94" rx="15"/><rect class="sheet" x="324" y="240" width="140" height="80" rx="10"/>' + text(394, 288, 'Router', { a: 'middle', s: t.bold }), KP({ on: 0, now: ['4@router'] }));
    s += part(arrow('M474,268 C540,268 550,226 616,226', [628, 226], NAVY, { w: 5 }), wire({ on: 4, wait: '@sends' })) + part(arrow('M474,292 C540,292 550,346 616,346', [628, 346], NAVY), wire({ on: 4, off: '5@sends', wait: '@four' }));
    s += pc(0, '75%', { on: 4, off: '5@sends', wait: '@sends' }) + pc(1, '25%', { on: 4, off: '5@sends', wait: '@four' }) + pc(0, '100%', { on: 5, wait: '@sends' }) + pc(1, '0%', { on: 5, now: [], wait: '@sends' });
    s += part(k.paper(96, 446, 1088, 182, 'Rollback', NAVY), KP({ on: 5, wait: 0 })) + part(k.hi(108, 540, 1064) + k.mono(120, 548, 'gcloud run services update-traffic bill-pay-helper \\'), { on: 5, cls: 'code', wait: 200 }) + part(k.hi(108, 590, 1064) + k.mono(120, 598, '  --region "$REGION" --to-revisions GOOD_REVISION=100'), { on: 5, cls: 'code', now: ['5@all'], wait: 350 }) + part(text(1158, 489, 'one command', { a: 'end', c: 'k' }), KP({ on: 5, wait: 0 }));
    s += part(text(CX + 226, y[1] + 9, 'to study later'), KP({ on: 6, wait: '@study' }));
    return { s: s };
  };
})();
