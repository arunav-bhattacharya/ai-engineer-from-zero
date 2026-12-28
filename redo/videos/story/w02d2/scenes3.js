/* Steps 7, 8 and 11 to 13: one bar for all chances, the random number, and the way from a score to a chance (the numbers of labs/w02/temperature_steps.py). */
(function () {
  var k = KIT, S = k.S, t = k.g, c = k.c4, n = k.nums, C = n.C, KP = t.KP, B = t.B, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, tag = t.ltag, mix = c.mix, W3 = ['hot', 'good', 'blue'];

  // step 7: the chances side by side, and the place where each part starts and ends
  S[7] = function () {
    var s = '', y = 172, z = 246, T = n.table({ x: 96, y: 300, w: 1088, head: 54, rh: 58, rows: ['Start', 'Fresh', 'Today', 'Warm'], cols: [{ t: 'Token', x: 56 }, { t: 'Starts at', x: 300, w: 90 }, { t: 'Its chance', x: 540, w: 110 }, { t: 'Ends at', x: 810, w: 90 }] });
    var V = [['0', '37%', '37'], ['37', '20%', '57'], ['57', '14%', '71'], ['71', '6.5%', '77.5']], at = [[3, '@zero#2', '@seven', '@thirty'], [4, '@thirty', '@fifty', '@twenty'], [5, '@today', '@today+350', '@today'], [5, '@warm', '@warm+350', '@warm']];
    s += part(k.logo('ollama', 128, y, 54), KP({ on: 0, off: 2 })) + tag('Ollama picks one of these tokens', 176, y, { on: 1, off: 2, now: ['1@pick'], wait: 0 }) + tag('By chance', 590, y, { on: 1, off: 2, now: ['1@chance'], wait: '@chance' });
    var d = c.tray('k7', y, { on: 2, wait: 0 }, function (i) { return [[2, 'drop', L(2, '@side', 0) + i * 160, 700]].concat(i < 2 ? [[3 + i, 'hop', L(3 + i, i ? '@part' : '@start', 0)]] : i < 4 ? [[5, 'hop', L(5, i === 2 ? '@today' : '@warm', 0)]] : []); }); s += d.s;
    [['0', 0, 3, '@zero'], ['37', 37, 3, '@seven'], ['57', 57, 4, '@fifty'], ['71', 71, 5, '@today+350'], ['77.5', 77.5, 5, '@warm+350'], ['100', 100, 3, '@hundred']].forEach(function (q, i) { s += c.mark(q[1], z, { on: q[2], now: i === 1 ? ['3@seven', '4@thirty'] : [q[2] + q[3].replace(/\+.*/, '')], wait: q[3] }, q[0]); });
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['2@start', '3@start'], ['4@fresh'], ['5@today'], ['5@warm']]) + c.dots(T, 96, ['Start', 'Fresh', 'Today', 'Warm'], { on: 0 }) + T.head(0, { on: 0 }) + T.head(2, { on: 0 }) + T.head(1, { on: 3, wait: 0 }) + T.head(3, { on: 3, wait: 0 });
    V.forEach(function (v, r) { var a = at[r], col = [C.blue, C.teal][r]; s += c.cell(T, r, 2, 110, v[1], col, { on: 0, now: r < 2 ? [a[0] + a[3]] : [] }) + c.cell(T, r, 1, 90, v[0], 0, { on: a[0], now: r < 2 ? [a[0] + a[1]] : [], wait: a[1] }) + c.cell(T, r, 3, 90, v[2], 0, { on: a[0], now: [a[0] + a[2].replace(/\+.*/, '')], wait: a[2] })
      + part(text((T.mid(1) + T.mid(2)) / 2 - 5, T.Y(r) + 9, '+', { a: 'middle', s: t.bold + ';font-size:26px;fill:#4A5876' }) + text((T.mid(2) + T.mid(3)) / 2 + 5, T.Y(r) + 9, '=', { a: 'middle', s: t.bold + ';font-size:26px;fill:#4A5876' }), KP({ on: a[0], wait: a[2] })); });
    s += t.note(1184, 634, 'Rounded numbers', { on: 5, wait: '@rest' }, 'end') + tag('All the other tokens: the rest', 96, 626, { on: 5, now: ['5@other'], wait: '@other' });
    return { s: s, go: d.go };
  };

  // step 8: a random number points to one place of the bar
  S[8] = function () {
    var s = '', y = 172, z = 246, i, j, px = c.px, T = n.table({ x: 96, y: 336, w: 1088, head: 54, rh: 66, rows: ['Yesterday', 'Today'], cols: [{ t: 'Day', x: 28 }, { t: 'Random number', x: 250, w: 100 }, { t: 'It is between', x: 530, w: 180 }, { t: 'First word', x: 850, w: 130 }] });
    var d = c.tray('k8', y, { on: 0 }, function (i) { return [[0]].concat(i === 0 ? [[3, 'hop', L(3, '@part', 0)]] : i === 1 ? [[6, 'hop', L(6, '@part', 0)]] : []); }); s += d.s;
    [[0, ['2@zero']], [37, ['2@thirty', '5@thirty']], [57, ['5@fifty#2']], [71, []], [77.5, []], [100, []]].forEach(function (q) { s += c.mark(q[0], z, { on: 0, now: q[1] }); });
    var P = '<path class="own" d="M0,0 L-13,24 H13 Z" fill="' + NAVY + '"/>', num = function (v, o) { return part('<g transform="translate(' + px(v) + ' 218)">' + P + '</g>' + n.chip(px(v) - 32, 262, 64, v, NAVY, 40), KP(o)); };
    s += part('<g id="p8">' + P + n.chip(-32, 44, 64, '?', NAVY, 40) + '</g>', { on: 1, off: 2, cls: 'keep plain', wait: '@number' }) + tag('A random number from 0 to 100', 96, 310, { on: 1, off: 2, now: ['1@random'], wait: '@random' });
    s += num(25, { on: 2, off: 4, wait: '@twenty' }) + num(50, { on: 4, off: 7, wait: '@fifty' });
    var Q = { off: 7 };
    s += T.sheet({ on: 2, off: 7, wait: 0 }) + T.heads({ on: 2, off: 7, wait: 0 }) + T.names(function (r) { return { on: r ? 4 : 2, off: 7, wait: 0 }; }, [['3@yesterday'], ['6@today']]);
    s += c.cell(T, 0, 1, 90, 25, 0, { on: 2, off: 7, now: ['2@twenty'], wait: '@twenty' }) + c.cell(T, 0, 2, 180, '0 and 37', 0, { on: 2, off: 7, now: ['2@between'], wait: '@between' }) + c.cell(T, 0, 3, 130, 'Start', C.blue, { on: 3, off: 7, now: ['3@start#2'], wait: '@start' });
    s += c.cell(T, 1, 1, 90, 50, 0, { on: 4, off: 7, now: ['4@fifty', '5@fifty'], wait: '@fifty' }) + T.ask(1, 3, { on: 4, off: '6@fresh', wait: '@which' }) + c.cell(T, 1, 2, 180, '37 and 57', 0, { on: 5, off: 7, now: ['5@between'], wait: '@between' }) + c.cell(T, 1, 3, 130, 'Fresh', C.teal, { on: 6, off: 7, now: ['6@fresh#2'], wait: '@fresh' });
    // one hundred places of the same size, and one hundred tries
    var U = 10.88, row = function (a, b, y0, col) { var g = ''; for (var q = a; q < b; q++) g += '<rect class="own" x="' + (96 + q * U + 1).toFixed(2) + '" y="' + y0 + '" width="' + (U - 2) + '" height="30" rx="2.500" fill="' + col + '"/>'; return g; };
    s += t.txt(96, 322, '100 places on the bar', { on: 7, wait: 0 }, B) + part(row(0, 100, 340, '#C9D3E4'), KP({ on: 7, wait: 0 })) + tag('Each place: the same chance', 380, 314, { on: 7, now: ['7@same'], wait: '@each' });
    s += part(row(0, 37, 340, C.blue), KP({ on: 8, wait: '@thirty' })) + tag('Start has 37 of the 100 places', 730, 314, { on: 8, now: ['8@thirty'], wait: '@thirty' });
    var seed = 8, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, isS = [], cnt = 0; for (i = 0; i < 100; i++) isS.push(i < 37); for (i = 99; i > 0; i--) { j = Math.floor(rnd() * (i + 1)); var h = isS[i]; isS[i] = isS[j]; isS[j] = h; }
    s += t.txt(96, 430, '100 tries', { on: 9, wait: 0 }, B); for (j = 0; j < 10; j++) { var g = ''; for (i = 0; i < 10; i++) { var m = j * 10 + i; g += '<rect class="own" x="' + (96 + (m % 25) * 26) + '" y="' + (450 + Math.floor(m / 25) * 26) + '" width="21" height="21" rx="5" fill="' + (isS[m] ? C.blue : '#C9D3E4') + '"/>'; } s += part(g, KP({ on: 9, wait: 200 + j * 170 })); }
    s += t.duo(790, 454, 394, 'Start: about 37 of 100', 'The other tokens: about 63', { on: 9, now: ['9@thirty'], wait: '@wins' }, C.blue) + tag('Sampling = a random pick', 96, 592, { on: 10, now: ['10@sampling'], wait: '@sampling' });
    s += t.note(1184, 634, 'The random numbers and the tries are examples', { on: 2, wait: '@example' }, 'end');
    return { s: s, go: k.both(d.go, { 1: function (mv) { var a = L(1, '@random', 0), q = [[0, 4], [a, 4], [a + 700, 92], [a + 1400, 30], [a + 2000, 66], [a + 2600, 48]]; k.fly('p8', mv, q.map(function (e) { return [e[0], [px(e[1]), 218], 1, 'cubic-bezier(.45,0,.5,1)']; })); } }) };
  };

  // ---- the table of the three words: the same place in steps 11 and 13
  var three = function (cols) { return n.table({ x: 96, y: 176, w: 1088, head: 52, rh: 58, rows: W3, cols: cols }); }, SC = [2, 1, -1];

  // step 11: the simplest try, a division by the sum
  S[11] = function () {
    var s = '', A = { off: 3 }, T = three([{ t: 'Word', x: 56 }, { t: 'Score', x: 190, w: 84 }, { t: 'Score ÷ sum', x: 340, w: 150 }, { t: 'Chance', x: 536, w: 100 }]), ax = 916, u = 210, o0 = { on: 4, wait: 0 };
    // sentences 1 and 2: the open question, and where the chances come from
    s += t.duo(96, 128, 300, 'Temperature', 'One number', { on: 0, off: 3, now: ['1@number'] }, NAVY) + t.ar('M412,175 H560', [572, 175], { on: 0, off: 3 }) + part(k.slot(604, 175, 72, '?'), KP({ on: 0, off: 3 })) + t.ar('M708,175 H856', [868, 175], { on: 0, off: 3 }) + t.duo(884, 128, 300, 'Other chances', 'Start: 96, 40 or 18 times', { on: 0, off: 3, now: ['1@this'] }, C.blue);
    s += k.duoI('llm', 96, 390, 300, 'The model', 'Reads the text', { on: 2, off: 3, now: ['2@model'], wait: 0 }) + t.ar('M412,437 H456', [468, 437], { on: 2, off: 3, wait: '@scores' }) + t.duo(484, 390, 356, 'Scores', 'A better fit, a higher score', { on: 2, off: 3, now: ['2@scores', '2@higher'], wait: '@scores' }, NAVY, 0, { on: 2, off: 3, wait: '@higher' }) + t.ar('M1034,374 V246', [1034, 234], { on: 2, off: 3, wait: '@scores' }, null, { a: -90 }) + part('<path d="M856,437 H1034 V374" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linejoin="round"/>', KP({ on: 2, off: 3, wait: '@scores' }));
    // the example
    s += c.soup({ on: 3, now: [], wait: '@text' }, { wait: '@soup' }) + t.note(1184, 142, 'Example numbers', { on: 3, wait: '@example' }, 'end') + tag('What comes next?', 400, 136, { on: 3, off: 7, now: ['3@text'], wait: '@soup' });
    var h0 = { on: 3, wait: '@text' }; s += T.sheet(h0, 54) + T.head(0, h0) + T.head(1, h0) + T.names(function (r) { return { on: r > 1 ? 5 : 4, wait: ['@hot', '@good', '@blue'][r] }; }, [['4@hot', '8@hot'], ['4@good', '8@good'], ['5@blue', '9@blue']]) + c.dots(T, 96, W3, function (r) { return { on: r > 1 ? 5 : 4, wait: ['@hot', '@good', '@blue'][r] }; });
    SC.forEach(function (v, r) { s += c.cell(T, r, 1, 84, v, 0, { on: r > 1 ? 5 : 4, now: [['4@two', '7@two', '8@two'], ['4@one', '7@one', '8@one'], ['5@minus', '7@minus', '9@minus']][r], wait: ['@two', '@one', '@minus'][r] }); });
    s += tag('Does not fit', 420, T.Y(2), { on: 5, off: 7, now: ['5@fit'], wait: '@not' });
    s += c.full(512, { on: 6, now: ['6@hundred'], wait: '@bar' });
    // the sum, then a line for each word
    s += part(text(152, 449, 'Sum', B), KP({ on: 7, wait: '@sum' })) + n.eq(286, 441, [{ v: 2, o: { wait: '@two' } }, '+', { v: 1, o: { wait: '@one' } }, '−', { v: 1, o: { wait: '@minus' } }, '=', { v: 2, big: 1, o: { wait: '@is', now: ['7@is', '8@two#2', '9@two'] } }], { on: 7 });
    s += T.head(2, { on: 7, wait: '@divide' }) + T.head(3, { on: 7, wait: '@divide' }) + c.axis(ax, 216, 404, { on: 8, wait: 0 });
    [['2 ÷ 2 =', '100%', 1, 8, '@two', '@hundred'], ['1 ÷ 2 =', '50%', .5, 8, '@one#2', '@fifty'], ['−1 ÷ 2 =', '−50%', -.5, 9, '@minus', '@fifty']].forEach(function (q, r) {
      var y = T.Y(r); s += part('<rect class="hl' + (r > 1 ? ' hbad' : '') + '" x="' + (T.X(2) + 6) + '" y="' + (y - 25) + '" width="138" height="50" rx="10"/>' + text(T.mid(2), y + 8.4, q[0], { a: 'middle' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + c.cell(T, r, 3, 100, q[1], r > 1 ? C.clay : k.WC[W3[r]], { on: q[3], now: [q[3] + q[5]], wait: q[5] }) + c.side(ax, y, q[2], u, k.WC[W3[r]], { on: q[3], now: r > 1 ? ['10@smaller'] : [], wait: q[5] }); });
    s += tag('Below zero', 800, 441, { on: 10, now: ['10@nothing'], wait: '@smaller' }) + tag('This try fails', 96, 612, { on: 10, now: ['10@fails'], wait: '@try' });
    return { s: s };
  };

  // step 12: first 2 more for each score, then e to the power
  S[12] = function () {
    var s = '', A = { on: 0, off: 4 }, V = [2, 1, -1, -5], R = [4, 3, 1, -3], ax = 920, u = 44, i, T = n.table({ x: 96, y: 112, w: 1088, head: 54, rh: 64, rows: W3.concat('Another token'), cols: [{ t: 'Word', x: 56 }, { t: 'Score', x: 250, w: 84 }, { t: 'Add 2', x: 376, w: 130 }, { t: 'Above zero?', x: 540, w: 100 }] });
    var on = function (r) { return r > 2 ? { on: 3, off: 4, wait: '@another' } : A; };
    s += T.sheet(A) + T.head(0, A) + T.head(1, A) + T.head(3, { on: 1, off: 4, wait: '@above' }) + T.head(2, { on: 2, off: 4, wait: '@add' }) + T.names(on, [[], [], ['2@blue'], ['3@another']]) + c.dots(T, 96, W3, A) + c.axis(ax, 152, 416, { on: 2, off: 4, wait: '@add' });
    V.forEach(function (v, r) { var y = T.Y(r), w = [['@score', '@score+200'], ['@score', '@score+350'], ['@score', '@one'], ['@two', '@still']][r], b = r > 2 ? 3 : 2, bad = r > 2;
      s += c.cell(T, r, 1, 84, v, 0, { on: bad ? 3 : 0, off: 4, now: bad ? ['3@minus'] : ['1@score'], wait: bad ? '@minus' : 0 }) + (bad ? '' : T.ask(r, 3, { on: 1, off: '2@add', wait: '@above' }));
      s += part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (T.X(2) - 4) + '" y="' + (y - 25) + '" width="138" height="50" rx="10"/>' + text(T.mid(2), y + 8.4, n.f(v) + ' + 2 =', { a: 'middle' }), KP({ on: b, off: 4, now: bad ? ['3@two'] : [], wait: w[0] })) + c.cell(T, r, 3, 84, R[r], bad ? C.clay : 0, { on: b, off: 4, now: r === 2 ? ['2@one'] : bad ? ['3@still'] : [], wait: w[1] }) + c.side(ax, y, R[r], u, k.WC[W3[r]], { on: b, off: 4, now: bad ? ['3@below'] : [], wait: w[1] }); });
    s += tag('Each score must become a number above zero', 96, 490, { on: 1, off: 4, now: ['1@above'], wait: '@number' }) + tag('Still below zero', 640, 490, { on: 3, off: 4, now: ['3@below'], wait: '@still' });
    // the ladder: one step up multiplies by e, one step down divides by e
    var Z = { off: 99 }, sc = [3, 2, 1, 0, -1, -5], ex = [20, 7.4, 2.7, 1, .4, .007], yy = function (i) { return 184 + i * 76; }, X = 330, at = [[6, '@three', '@twenty'], [6, '@two', '@seven'], [5, '@one', '@itself'], [7, '@zero', '@one'], [7, '@minus', '@four'], [8, '@smaller', '@smaller+300']], how = ['= 7.4 × e', '= e × e', '= e', '= e ÷ e', '= 1 ÷ e', ''];
    s += part(text(150, 136, 'Score', { a: 'middle', s: t.bold }) + text(X, 136, 'e to the power of the score', B), KP({ on: 4, wait: '@function' })) + tag('A score goes in, a number above zero comes out', 480, 260, { on: 4, off: 5, now: ['4@power'], wait: '@function' }) + tag('e = about 2.7', 990, 130, { on: 5, now: ['5@fixed'], wait: '@letter' });
    sc.forEach(function (v, i) { var a = at[i], y = yy(i), w = Math.max(i > 4 ? 3 : 8, ex[i] * 27), v0 = i === 0 ? 'about 20' : i > 4 ? '0.007' : ex[i];
      s += part('<rect class="hl" x="104" y="' + (y - 28) + '" width="92" height="56" rx="12"/><rect class="sheet" x="110" y="' + (y - 22) + '" width="80" height="44" rx="10"/>' + text(150, y + 9.4, n.f(v), { a: 'middle', s: t.bold + ';font-size:26px' }), KP(i > 4 ? { on: 8, now: ['8@smaller'], wait: '@smaller' } : { on: 4, now: [a[0] + a[1]], wait: L(4, '@score', 0) + i * 90 })) + (i > 4 ? '' : part('<rect class="own" x="' + X + '" y="' + (y - 19) + '" width="84" height="38" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(X + 42, y + 8.2, '?', { a: 'middle', s: t.bold }), KP({ on: 4, off: a[0] + a[2], wait: L(4, '@score', 0) + i * 90 }))) + part('<rect class="own" x="' + X + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="' + Math.min(7, w / 2) + '" fill="#6F87AB"/>' + text(X + w + 16, y + 9.4, v0, { s: t.bold + ';font-size:26px' }), KP({ on: a[0], wait: a[2] })) + (how[i] ? part(text(X + w + 30 + k.tw('' + v0) * 1.25, y + 8.6, how[i], { c: 'k' }), KP({ on: a[0], wait: L(a[0], a[2], 0) + 200 })) : ''); });
    [[2, 1, 6, '@multiplies', '× e'], [1, 0, 6, '@three', '× e'], [2, 3, 7, '@divides', '÷ e'], [3, 4, 7, '@minus', '÷ e']].forEach(function (q, j) { var up = q[1] < q[0], y0 = yy(q[0]) + (up ? -25 : 25), y1 = yy(q[1]) + (up ? 38 : -38), o = { on: q[2], wait: q[3] }, m = (yy(q[0]) + yy(q[1])) / 2 + 8; [[150, up ? '+ 1' : '− 1'], [X + 14, q[4]]].forEach(function (z) { s += t.ar('M' + z[0] + ',' + y0 + ' V' + y1, [z[0], y1 + (up ? -9 : 9)], o, null, { a: up ? -90 : 90, k: .8 }) + part(text(z[0] + 18, m, z[1], B), KP(o)); }); });
    s += part([0, 1, 2].map(function (q) { return '<circle class="own" cx="150" cy="' + (yy(4) + 29 + q * 9) + '" r="2.500" fill="#8793AC"/>'; }).join(''), KP({ on: 8, wait: '@smaller' }));
    s += tag('Always above zero', 560, yy(5) - 20, { on: 8, now: ['8@above'], wait: '@always' }) + tag('Higher score, higher result', 700, yy(1) + 40, { on: 9, now: ['9@higher'], wait: '@higher' }) + tag('The best token stays in front', 700, yy(2) + 26, { on: 9, now: ['9@front'], wait: '@best' });
    return { s: s };
  };

  // step 13: softmax, by hand
  S[13] = function () {
    var s = '', EX = ['7.4', '2.7', '0.4'], PC = ['70%', '26%', '4%'], sh = [70, 26, 4], T = three([{ t: 'Word', x: 56 }, { t: 'Score', x: 190, w: 84 }, { t: 'e to the power', x: 350, w: 100 }, { t: 'Result ÷ sum', x: 540, w: 160 }, { t: 'Chance', x: 736, w: 100 }]), at = [[6, '@seven', '@seventy'], [7, '@good', '@twenty'], [7, '@blue', '@four']], cs = [];
    s += c.soup({ on: 0 }) + T.sheet({ on: 0 }, 54) + T.names({ on: 0 }, [['1@hot', '6@hot'], ['2@good', '7@good'], ['3@blue', '7@blue']]) + c.dots(T, 96, W3, { on: 0 }) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + T.head(2, { on: 1, wait: 0 }) + T.head(3, { on: 5, wait: 0 }) + T.head(4, { on: 5, wait: 0 });
    SC.forEach(function (v, r) {
      s += c.cell(T, r, 1, 84, v, 0, { on: 0, now: [['1@two'], ['2@one'], ['3@minus']][r] }) + c.cell(T, r, 2, 100, EX[r], 0, { on: r + 1, now: [(r + 1) + ['@seven', '@two', '@zero'][r]].concat('4@add', r ? [] : ['6@seven']), wait: ['@seven', '@two', '@zero'][r] });
      var a = at[r], y = T.Y(r); s += T.ask(r, 4, { on: 5, off: a[0] + a[2], wait: '@divide' }) + part('<rect class="hl" x="' + (T.X(3) - 6) + '" y="' + (y - 25) + '" width="172" height="50" rx="10"/>' + text(T.mid(3), y + 8.4, EX[r] + ' ÷ 10.5 =', { a: 'middle' }), KP({ on: 5, now: [a[0] + a[1]], wait: L(5, '@result', 0) + r * 140 })) + c.cell(T, r, 4, 100, PC[r], k.WC[W3[r]], { on: a[0], now: [a[0] + a[2]], wait: a[2] }) + part(n.bar(960, y, 200, sh[r] / 100, k.WC[W3[r]]), KP({ on: a[0], wait: a[2] })); });
    s += T.sum(2, '10.5', { on: 4, now: ['4@ten', '5@sum', '6@ten'], wait: '@is' });
    s += c.full(512, { on: 0, off: '8@fill' }) + n.strip(96, 512, 1080, 50, W3.map(function (w, r) { return { t: w, end: r > 1 ? 0 : undefined, v: sh[r], c: k.WC[w], o: { on: 8, now: ['8@part'], wait: L(8, '@fill', 0) + 350 + r * 260 } }; }), { on: 8, wait: L(8, '@fill', 0) + 200 });
    s += tag('Softmax', 446, 90 + 46, { on: 9, now: ['9@softmax'], wait: '@softmax' }) + tag('1. e to the power', 572, 136, { on: 9, now: ['9@first'], wait: '@first' }) + tag('2. Divide by the sum', 790, 136, { on: 9, now: ['9@divide'], wait: '@then' }) + tag('The same for all tokens in the list', 96, 624, { on: 10, now: ['10@all'], wait: '@same' });
    s += tag('No part below zero', 96, 624, { on: 8, off: 10, now: ['8@below'], wait: L(8, '@below', 0) - 500 }) + t.note(1184, 634, 'Rounded numbers', { on: 6, wait: '@about' }, 'end');
    return { s: s };
  };
})();
