/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, c = k.c2, part = k.part, label = k.label, arrow = k.arrow, text = k.text, note = k.note, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = c.B;
  var ASK = ['Write one short line for', 'the menu board of my café.', 'Today we have tomato soup.'], FRI = ['Start your day with our', 'fresh tomato soup.'], MON = ['Fresh roasted tomato soup', 'served today.'];
  k.LINES = { ASK: ASK, FRI: FRI, MON: MON };

  // step 1: the same question, two lines
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Emma', app: 'Chat app', x: 262, y: 106, w: 420, h: 500 }), BX = 740, bw = 450, cx = BX + bw / 2, day = function (t, o) { return part(text(C.x + C.w / 2, 190, t, { a: 'middle', c: 'k' }), Object.assign({ cls: 'keep' }, o)); };
    s += c.laptop(164, 470, 1.5, { on: 0, now: ['1@emma', '3@she', '5@change'] }) + part(label(164, 556, 'Emma'), { on: 0, now: ['1@emma', '3@she', '5@change'] });
    s += c.menu(BX, 112, bw, 176, 'At the door', { on: 0, now: ['1@door', '3@board'] }) + c.menu(BX, 352, bw, 176, 'At the counter', { on: 0, now: ['1@counter', '4@board'] });
    s += C.win({ on: 0 }) + day('Friday', { on: 2, off: 4, wait: '@friday' }) + C.q(208, ASK, { on: 2, off: 4, wait: '@asks' }) + C.a(334, FRI, { on: 3, off: 4, now: ['3@answer'], wait: '@answer' });
    s += c.write(cx, 196, FRI, { on: 3, wait: '@writes' });
    s += day('Monday', { on: 4, wait: '@monday' }) + C.q(208, ASK, { on: 4, wait: '@asks' }) + C.a(334, MON, { on: 5, now: ['5@now', '6@question'], wait: '@now' }) + c.write(cx, 436, MON, { on: 5, wait: '@different' });
    s += part(label(cx, 606, 'Same question, two lines: why?'), { on: 6, now: ['6@why'], wait: '@why' });
    return { s: s };
  };

  // step 2: the guest
  S[2] = function () {
    var s = '', X = 724, w = 470, Y = function (i) { return 208 + i * 84; }, W = ['@soup', '@pasta', '@salad', '@pie'], N = c.visits, w4 = [0, L(4, '@pasta', 0), L(4, '@salad', 0), L(4, '@pie', 0)];
    s += c.room({ on: 0 }) + c.emma({ on: 0, now: ['1@emmas', '5@emma'] }) + c.cEmma({ on: 0, now: ['1@emmas', '5@emma'] });
    // he comes each day
    s += part(k.paper(X, 112, w, 196, 'One guest, the same table', '#8793AC') + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(function (t, i) { return text(X + 58 + i * 59, 216, t, { a: 'middle', c: 'k' }); }).join(''), { on: 0, off: 2, cls: 'keep' });
    for (var q = 0; q < 7; q++) s += part(k.tick(X + 56 + q * 59, 256), { on: 1, off: 2, cls: 'keep', wait: L(1, '@day', 0) + q * 110 });
    s += c.guest({ on: 1, now: ['1@guest', '3@he', '4@he', '5@orders'], wait: '@guest' }) + c.cGuest({ on: 1, now: ['1@guest', '3@he', '4@he', '5@orders'], wait: '@guest' });
    s += part(k.paper(X, 112, w, 428, 'Menu', NAVY), { on: 2, cls: 'keep', wait: '@menu' }) + part(text(X + 224, 155, 'Last ten visits', B), { on: 3, cls: 'keep', wait: '@ten' });
    c.LIST.forEach(function (d, i) {
      var y = Y(i), nn = i ? ['4' + W[i]] : ['3@soup']; s += part(k.hi(X + 12, y + 1, w - 24).replace(/height="40"/g, 'height="64"').replace(/y="[\d.]+"/g, 'y="' + (y - 31) + '"') + c.sign(X + 62, y + 4, d, 1.7) + text(X + 112, y + 8.2, c.DN[d]), { on: 2, now: nn, cls: 'keep', wait: W[i] });
      for (var j = 0; j < N[i]; j++) s += part('<rect class="bar" x="' + (X + 224 + j * 40) + '" y="' + (y - 15) + '" width="30" height="30" rx="6"/>', { on: i ? 4 : 3, now: nn, cls: 'keep', wait: (i ? w4[i] + 150 : L(3, '@five', 0)) + j * 130 });
    });
    s += c.dish('soup', { on: 3, off: 4, wait: '@soup' }) + [1, 2, 3].map(function (i) { return c.dish(c.LIST[i], { on: 4, off: 5, wait: 0 }, 'd2' + i); }).join('');
    s += part(label(0, 590, 'What does he order today?', null, { left: X }), { on: 5, now: ['5@what'], wait: '@what' });
    return { s: s, go: { 4: function (mv) { [1, 2, 3].forEach(function (i) { var K = [[0, [0, 0], 0], [w4[i], [0, 0], 0], [w4[i] + 200, [0, 0], 1]]; if (i < 3) K.push([w4[i + 1], [0, 0], 1], [w4[i + 1] + 150, [0, 0], 0]); k.fly('d2' + i, mv, K); }); } } };
  };

  // step 3: tokens instead of dishes, with their real chances
  k.TOK = [['Start', 37.4, '37%'], ['Fresh', 20, '20%'], ['Today', 13.8, '14%'], ['Warm', 6.5, '6.5%'], ['All others', 22.3, '22%']];
  S[3] = function () {
    var s = '', X = 560, w = 630, Y = function (i) { return 258 + i * 62; }, on = [[4, '@thirty'], [5, '@twenty'], [5, '@fourteen'], [5, '@six'], [6, '@rest']], nw = ['4@start', '5@fresh', '5@today', '5@warm', '6@other'];
    var C = k.chatPlace({ name: 'Emma', app: 'Chat app', x: 724, y: 112, w: 420, h: 400 });
    s += C.win({ on: 0, off: 2 }) + C.q(182, k.LINES.ASK, { on: 0, off: 2 }) + C.a(312, k.LINES.FRI, { on: 0, off: 2, now: ['1@answer'] }) + part(arrow('M372,480 H620 V350 H704', [716, 350], NAVY), { on: 1, off: 2, now: ['1@writes'], cls: 'draw', wait: '@writes' });
    s += c.solo(176, 404, 2.5, { on: 0, now: ['1@guest'], cls: 'keep' }, 'soup') + part(label(0, 480, 'Guest', null, { left: 150 }), { on: 0, off: '1@like' }) + part(label(0, 480, 'Model = guest', null, { left: 150, icon: 'model' }), { on: 1, now: ['1@model', '3@model'], wait: '@like' });
    s += part(k.paper(X, 168, w, 396, 'Tokens that can come first', NAVY), { on: 2, cls: 'keep', wait: '@list' }) + part(label(0, 540, 'Tokens = dishes', null, { left: 150 }), { on: 2, now: ['2@tokens'], wait: '@tokens' });
    k.TOK.forEach(function (t, i) {
      s += part(k.hi(X + 14, Y(i), w - 28) + text(X + 30, Y(i) + 8.2, t[0]), { on: 2, now: i < 4 ? ['2@words'] : [], cls: 'keep', wait: L(2, '@small', 0) + i * 140 });
      s += part('<rect x="' + (X + 176) + '" y="' + (Y(i) - 15) + '" width="360" height="30" rx="5" fill="#EEF0F4"/>', { on: 3, cls: 'keep', wait: L(3, '@chance', 0) + i * 90 });
      s += part('<rect class="bar" x="' + (X + 176) + '" y="' + (Y(i) - 15) + '" width="' + 3.6 * t[1] + '" height="30" rx="5"/>' + text(X + 548, Y(i) + 8.2, t[2]), { on: on[i][0], now: [nw[i]], cls: 'keep', wait: on[i][1] });
    });
    s += part(label(0, 128, "Emma's question", null, { left: X, icon: 'chat' }) + arrow('M' + (X - 8) + ',128 H186 V210', [186, 222], NAVY, { a: 90 }), { on: 3, now: ['3@question'], cls: 'draw', wait: '@question' });
    s += part(note(X, 604, 'Measured with a small model on a laptop (qwen3.5:4b)'), { on: 4, cls: 'keep', wait: '@small' });
    return { s: s };
  };

  // step 4: one line, one random number
  S[4] = function () {
    var s = '', X = 96, W = 1088, y = 262, h = 66, at = X, px = function (v) { return X + W * v / 100; }, T = k.TOK, t3 = L(3, '@random', 0), t4 = L(3, '@points', 0);
    s += part(text(X, 146, 'Chance of each token', B), { on: 0, cls: 'keep' });
    c.toks(X, 190, T.map(function (t) { return t[0] + ' ' + t[2]; }), 12).forEach(function (q, i) { s += part(q.s, { on: 0, now: ['1@tokens'] }); });
    T.forEach(function (t, i) { var q = W * t[1] / 100, nn = [['2@start', '4@start'], ['5@fresh'], [], ['2@warm'], []][i]; s += part('<rect class="card" x="' + at + '" y="' + y + '" width="' + q + '" height="' + h + '"/>' + text(at + q / 2, y + h / 2 + 8.2, t[0], { a: 'middle', s: i === 3 ? 'font-size:21px' : '' }), { on: 2, now: nn, cls: '', wait: L(2, '@line', 0) + i * 160 }); at += q; });
    s += part(note(X, y + h + 26, '0') + note(X + W, y + h + 26, '100', 'end'), { on: 2, cls: 'keep', wait: '@line' });
    [['Friday', 21], ['Monday', 45]].forEach(function (q, i) { s += part(k.slot(px(q[1]) - 104, 502, 208, 'First word: ?'), { on: 0, off: 4 + i, cls: 'keep' }) + part(text(px(q[1]), 558, q[0], { a: 'middle', c: 'k' }), { on: 0, cls: 'keep' }); });
    var ptr = '<path d="M0,0 L-11,20 H11 Z" fill="' + NAVY + '"/>';
    s += part('<g id="p4">' + ptr + '</g>', { on: 3, off: 4, cls: 'keep plain', wait: '@number' }) + part(label(640, 412, 'Random number from 0 to 100'), { on: 3, off: 4, now: ['3@random'], wait: '@random' });
    [['Friday', 21, 'Start', 4, '@friday', '@first'], ['Monday', 45, 'Fresh', 5, '@monday', '@first']].forEach(function (q) {
      var x = px(q[1]); s += part('<g transform="translate(' + x + ' ' + (y + h + 6) + ')">' + ptr + '</g>' + label(x, 412, q[0] + ': ' + q[1], [x, y + h + 26]), { on: q[3], now: [q[3] + '@points'], wait: q[4] });
      s += part(arrow('M' + x + ',436 V466', [x, 478], NAVY, { a: 90 }) + label(x, 502, 'First word: ' + q[2]), { on: q[3], now: [q[3] + q[5]], cls: 'draw', wait: q[5] });
    });
    s += c.solo(890, 540, 1.75, { on: 0, now: ['6@guest'] }, 'soup') + part(label(0, 612, 'Model = guest', null, { left: 850, icon: 'model' }), { on: 0, off: '6@guest' }) + part(label(0, 612, 'Guest: he has a reason', null, { left: 850 }), { on: 6, now: ['6@guest'], wait: '@guest' });
    s += part(label(0, 612, 'Pick: a random number, no reason', null, { left: 160 }), { on: 6, now: ['6@pick'], wait: '@pick' });
    s += part(note(X + W, y - 14, 'Example numbers: 21 and 45', 'end'), { on: 4, cls: 'keep', wait: '@friday' });
    return { s: s, go: { 3: function (mv) { var z = y + h + 6; k.fly('p4', mv, [[0, [px(2), z], 1], [t3, [px(2), z], 1, 'cubic-bezier(.4,0,.5,1)'], [t3 + 800, [px(92), z], 1, 'cubic-bezier(.5,0,.5,1)'], [Math.max(t3 + 1500, t4), [px(33), z], 1], [Math.max(t3 + 1500, t4) + 500, [px(66), z], 1]]); } } };
  };

  // step 5: two ways
  S[5] = function () {
    var s = '', X = 330, y1 = 154, y2 = 392, R1 = ['Start', 'your', 'day', 'with', 'our', 'fresh', 'tomato', 'soup.'], R2 = ['Fresh', 'roasted', 'tomato', 'soup', 'served', 'today.'], w5 = L(5, '@token', -200), a = c.toks(X, y1, R1), b = c.toks(X, y2, R2);
    s += part(text(96, y1 + 8.2, 'Friday', B), { on: 0, cls: 'keep' }) + part(text(96, y2 + 8.2, 'Monday', B), { on: 0, cls: 'keep' });
    s += part('<g transform="translate(176 270) scale(.78)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m5') + '</g>', { on: 0, now: ['1@model'] }) + part(arrow('M' + (X - 6) + ',' + (y1 + 26) + ' L262,242', [252, 247], NAVY, { a: 152 }) + arrow('M' + (X - 6) + ',' + (y2 - 26) + ' L262,298', [252, 291], NAVY, { a: 218 }), { on: 1, now: ['1@reads'], cls: 'draw', wait: '@reads' });
    [[a, 5], [b, 5]].forEach(function (r, j) { r[0].forEach(function (q, i) { s += part(q.s, i === 0 ? { on: 0, now: [j ? '3@fresh' : '2@start', '1@word'] } : i === 1 ? { on: j ? 4 : 2, now: [j ? '4@roasted' : '2@your'], wait: j ? L(4, '@roasted', 0) : '@your' } : { on: 5, now: ['5@lines'], wait: w5 - 1400 + i * 260 }); }); });
    s += part(k.slot(a[1].x, y1, 96, '?'), { on: 0, off: 2, cls: 'keep' }) + part(k.slot(b[1].x, y2, 96, '?'), { on: 0, off: 4, cls: 'keep' });
    s += part(k.paper(700, 112, 490, 296, 'The text that the model reads', '#8793AC') + k.LINES.ASK.map(function (q, i) { return text(728, 214 + i * 34, q); }).join('') + '<path class="rule" d="M726,306 H1164"/>', { on: 0, off: 2, cls: 'keep' }) + part('<rect class="card" x="728" y="336" width="82" height="44" rx="8"/>' + text(769, 366.2, 'Start', { a: 'middle' }), { on: 0, off: 2, now: ['1@word'] });
    // the chances of the second token
    var list = function (x, y, L3, on, nn, w0) { return L3.map(function (q, i) { return part(k.hi(x - 12, y + i * 42, 560) + text(x + 6, y + 8.2 + i * 42, q[0]) + '<rect x="' + (x + 100) + '" y="' + (y - 11 + i * 42) + '" width="350" height="22" rx="4" fill="#EEF0F4"/><rect class="bar" x="' + (x + 100) + '" y="' + (y - 11 + i * 42) + '" width="' + Math.max(3, 3.5 * q[1]) + '" height="22" rx="4"/>' + text(x + 462, y + 8.2 + i * 42, q[2]), { on: on, now: nn[i], cls: 'keep', wait: w0[i] }); }).join(''); };
    var xa = a[1].x + 6, xb = b[1].x + 6;
    s += list(xa, y1 + 56, [['your', 90.7, '91%'], ['Your', 5.8, '6%'], ['with', 2.4, '2%']], 2, [['2@your'], [], []], ['@your', '@percent', '@percent+150']);
    s += list(xb, y2 + 56, [['tomato', 46.1, '46%'], ['Tomato', 40.7, '41%'], ['roasted', .8, '0.8%']], 3, [['3@tomato'], [], ['3@roasted', '4@small']], ['@tomato', '@percent', '@roasted']);
    var gx = 1004, gy = 420; s += part(text(gx, gy - 20, '20 tries', B), { on: 6, cls: 'keep', wait: 0 });
    for (var i = 0; i < 20; i++) s += part('<rect x="' + (gx + (i % 5) * 37) + '" y="' + (gy + Math.floor(i / 5) * 37) + '" width="29" height="29" rx="6" fill="' + (i === 8 || i === 13 ? '#A9B5CD' : '#fff') + '" stroke="#8793AC" stroke-width="1.4"/>', { on: 6, cls: 'keep', wait: L(6, '@twenty', 0) + i * 60 });
    s += part(label(0, 592, '19 different lines', null, { right: 1194 }), { on: 6, now: ['6@nineteen'], wait: '@nineteen' }) + part(note(1190, 634, 'Only two were the same', 'end'), { on: 6, cls: 'keep', wait: '@different' });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('m5', mv, [L(1, '@reads', 0)]); } } };
  };

  // step 6: the short break and the free day
  S[6] = function () {
    var s = '', X = 724, w = 470, D = [['Work day: a short break', 112, .33, ['soup', 'soup', 'soup', 'soup', 'pasta', 'soup', 'soup', 'soup', 'soup', 'soup'], 2, '@work', 3, L(3, '@nine', -300)], ['Free day', 326, 1, ['soup', 'pasta', 'salad', 'soup', 'pie', 'soup', 'salad', 'pasta', 'soup', 'pie'], 4, '@free', 4, L(4, '@often', -500)]];
    s += c.room({ on: 0 }) + c.emma({ on: 0 }) + c.cEmma({ on: 0 }) + c.guest({ on: 0, now: ['1@guest', '2@his', '3@he', '4@he'] }) + c.cGuest({ on: 0, now: ['1@guest', '2@his', '3@he', '4@he'] });
    s += part(k.paper(X, 112, w, 428, 'Menu', NAVY) + text(X + 224, 155, 'Last ten visits', B) + c.LIST.map(function (d, i) { var y = 208 + i * 84, q = c.sign(X + 62, y + 4, d, 1.7) + text(X + 112, y + 8.2, c.DN[d]); for (var j = 0; j < c.visits[i]; j++) q += '<rect class="bar" x="' + (X + 224 + j * 40) + '" y="' + (y - 15) + '" width="30" height="30" rx="6"/>'; return q; }).join(''), { on: 0, off: 2, cls: 'keep' });
    s += c.dish('soup', { on: 3, off: 4, wait: '@soup' }) + c.dish('salad', { on: 4, wait: '@dish' });
    D.forEach(function (d, j) {
      s += part(k.paper(X, d[1], w, 186, '', j ? '#84749B' : NAVY) + k.hi(X + 14, d[1] + 38, w - 28) + text(X + 74, d[1] + 46.2, d[0], B) + c.clock(X + 42, d[1] + 38, 16, d[2]), { on: d[4], now: [d[4] + (j ? '@time' : '@break'), j ? '5@time' : '5@only'], cls: 'keep', wait: d[5] });
      d[3].forEach(function (q, i) { s += part(c.sign(X + 58 + (i % 5) * 90, d[1] + 98 + Math.floor(i / 5) * 48, q, 1.35), { on: d[6], cls: 'keep', wait: d[7] + i * 110 }); });
    });
    s += part(label(0, 560, 'Same menu, same taste', null, { left: X }), { on: 5, now: ['5@menu'], wait: '@menu' }) + part(label(0, 612, 'Only the time is different', null, { left: X }), { on: 5, now: ['5@only'], wait: '@only' });
    return { s: s };
  };

  // step 7: temperature
  k.RUN = [['0.2', [96, 1, 3, 0, 0]], ['1', [40, 16, 16, 9, 19]], ['1.5', [18, 11, 3, 6, 62]]];
  S[7] = function () {
    var s = '', X = [96, 470, 844], w = 340, V = k.RUN, N = ['Start', 'Fresh', 'Today', 'Warm', 'Others'], on = [[2, '@low', '2@ninety'], [3, '@one', '3@forty'], [4, '@high', '4@eighteen']];
    s += part(k.win(380, 196, 520, 200, 'Chat app: settings', 'chat') + text(412, 312, 'Temperature') + '<rect x="586" y="284" width="280" height="44" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.5"/>' + text(606, 314.2, '1') + '<rect class="ring" x="580" y="278" width="292" height="56" rx="10"/>', { on: 1, off: 2, now: ['1@number'], cls: 'keep', wait: 0 }) + part(label(640, 454, 'Temperature: how free the pick is'), { on: 1, off: 2, now: ['1@temperature'], wait: '@temperature' });
    s += c.rail(266, 134, 748, [[0, 0], [0, .5], [0, 1]], { on: 2, wait: 0 });
    // the sheets with their names stand there from the first number; the bars come one sheet at a time
    V.forEach(function (v, j) {
      var x = X[j], o = on[j], cx = x + w / 2, yy = 166;
      s += part('<circle cx="' + cx + '" cy="134" r="12" fill="' + NAVY + '" stroke="#fff" stroke-width="3"/>', { on: o[0], cls: 'keep', wait: o[1] });
      s += part(k.paper(x, yy, w, 322, 'Temperature ' + v[0], j === 2 ? '#84749B' : NAVY) + N.map(function (q, i) { var y = yy + 92 + i * 48; return text(x + 28, y + 8.2, q) + '<rect x="' + (x + 118) + '" y="' + (y - 12) + '" width="150" height="24" rx="4" fill="#EEF0F4"/>'; }).join(''), { on: 2, cls: 'keep', wait: 0 });
      N.forEach(function (q, i) { var y = yy + 92 + i * 48, last = j === 2 && i === 4; s += part((i === 0 || last ? '<rect class="ring" x="' + (x + 12) + '" y="' + (y - 22) + '" width="' + (w - 24) + '" height="44" rx="8"/>' : '') + (v[1][i] ? '<rect class="bar" x="' + (x + 118) + '" y="' + (y - 12) + '" width="' + Math.max(3, 1.5 * v[1][i]) + '" height="24" rx="4"/>' : '') + text(x + w - 26, y + 8.2, v[1][i], { a: 'end' }), { on: o[0], now: i === 0 ? [o[2]] : last ? ['5@other'] : [], cls: 'keep', wait: L(o[0], i === 0 ? o[2].slice(1) : o[1], 0) + 200 + i * 90 }); });
    });
    s += part(label(266, 530, 'Short break'), { on: 2, now: ['2@short'], wait: '@short' }) + part(label(640, 530, 'As the model gave them'), { on: 3, now: ['3@chances'], wait: '@chances' }) + part(label(1014, 530, 'Free day'), { on: 4, now: ['4@free'], wait: '@free' });
    c.toks(850, 588, ['Azure', 'Delimiter', '_spawn'], 10).forEach(function (t, i) { s += part(t.s, { on: 5, now: ['5@fit'], wait: L(5, '@some', 0) + i * 200 }); });
    s += part(note(96, 592, 'First token in 100 tries for each temperature,') + note(96, 618, 'with a small model on a laptop'), { on: 2, cls: 'keep', wait: '@tries' });
    return { s: s };
  };
})();
