/* Steps 1 to 9: the red test, the café (one time), the chances, the random pick, the two ways, the temperature. All counts and chances: qwen3.5:4b on a laptop. */
(function () {
  var k = KIT, S = k.S, c = k.c2, t = k.g, KP = t.KP, B = t.B, part = k.part, label = k.label, arrow = k.arrow, text = k.text, note = k.note, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, RED = '#C07F6E';
  var msg = function (x, y, T, o, f) { return part(k.msg(x, y, T, f).s, KP(o)); };
  var ASK = k.ASK = ['Write one short line for', 'the menu board of my café.', 'Today we have tomato soup.'];

  S[2] = function () {
    var s = '', X = 96, RX = 640, RW = 544, w = k.work;
    // the menu app: a form with one field and a button, and the line for the board. No chat, because the owner talks to nobody
    var tx = function (x, y, a, c, wt, mid) { return '<text x="' + x + '" y="' + y + '"' + (mid ? ' text-anchor="middle"' : '') + ' style="font-size:20.5px;fill:' + c + ';font-weight:' + wt + '">' + a + '</text>'; }, FX = X + 22, FW = 194;
    s += w.phone(X, 106, 238, { on: 0, now: ['1@app'] }, { name: 'Menu app', input: 0 }) + part(tx(FX, 236, 'In the kitchen', '#52627F', 500) + '<rect x="' + FX + '" y="248" width="' + FW + '" height="44" rx="11" fill="#fff" stroke="#AEBBD2" stroke-width="1.4"/><rect x="' + FX + '" y="306" width="' + FW + '" height="44" rx="22" fill="#2E5FB4"/>' + tx(FX + FW / 2, 335, 'Write the line', '#fff', 600, 1), KP({ on: 0 }))
      + part(tx(FX + 14, 277, 'Tomato soup', '#111A2E', 560), KP({ on: 2, now: ['2@types'], wait: '@types' })) + part(tx(FX, 392, 'For the menu board', '#52627F', 500), KP({ on: 1, wait: '@menu' }))
      + part('<rect class="hl" x="' + (FX - 6) + '" y="404" width="' + (FW + 12) + '" height="110" rx="16"/><rect x="' + FX + '" y="410" width="' + FW + '" height="98" rx="11" fill="#DCE7F8" stroke="#C3D2EA" stroke-width="1.2"/>' + ['Start your day', 'with our fresh', 'tomato soup.'].map(function (q, i) { return tx(FX + 14, 439 + i * 27, q, '#111A2E', 560); }).join(''), KP({ on: 2, now: ['2@writes'], wait: '@writes' }));
    s += t.who('Emma', 480, 352, 1.9, { on: 0, now: ['1@emma', '5@opens'] });
    s += t.win(RX, 108, RW, 262, 'GitHub: tests of the app', 'github', { on: 3, now: ['3@tests', '4@test'], wait: '@yesterday' }) + t.row(RX, 214, RW, 'Yesterday', 'all green', { on: 3, now: ['3@green'], wait: '@green' }, t.G) + t.row(RX, 270, RW, 'Today', 'one test is red', { on: 4, now: ['4@red'], wait: '@red' }, t.BAD) + t.row(RX, 326, RW, 'Changes in the code', 'none', { on: 4, now: ['4@change'], wait: '@change' });
    s += t.duo(370, 470, 400, 'The same model', 'qwen3.5:4b, on her laptop', { on: 5, now: ['5@model'], wait: '@model' }, '#8DA3C4') + t.duo(784, 470, 400, 'The same question', 'One line about tomato soup', { on: 5, now: ['5@question'], wait: '@question' }, '#8DA3C4');
    return { s: s, dy: 4 };
  };

  S[3] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 184 + i * 38; }, T = ['Start your meal with our fresh tomato ...', "We're serving it hot: our new tomato soup.", "Today's special: claypot tomato soup.", 'Fresh Tomato Soup starts the day.'];
    s += t.ide(X, 104, W, 218, 'test_menu.py', { on: 0, now: ['1@test'] });
    [['SAVED = ' + C.s('"Start your day with our fresh tomato soup."'), ['2@saved', '3@saved']], [C.k('def') + ' ' + C.f('test_menu_line') + '():', []], ['    line = menu_line(' + C.s('"tomato soup"') + ')', ['2@line']], ['    ' + C.k('assert') + ' line == SAVED', ['2@compares', '5@test']]].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 1, l[0], { on: 0, now: l[1] }); });
    s += t.duo(X, 340, 500, 'The saved line', 'Start your day with our fresh ...', { on: 3, now: ['3@start'], wait: '@saved' }, '#7FA487') + t.duo(X, 460, 500, 'The new line', 'Fresh roasted tomato soup ...', { on: 3, now: ['3@fresh'], wait: '@new' }, RED);
    s += t.term(640, 334, 544, 256, 'Terminal: 20 tries', { on: 4, now: ['4@terminal'], wait: 0 });
    T.forEach(function (l, i) { s += t.cmd(652, 410 + i * 38, 520, l, { on: 4, wait: L(4, '@twenty', 0) + i * 260 }); });
    s += t.cmd(652, 562, 520, '...', { on: 4, wait: L(4, '@twenty', 0) + 1040 });
    s += part(label(0, 618, '19 different lines', null, { left: 640 }), { on: 5, now: ['5@nineteen'], wait: '@nineteen' }) + part(label(0, 618, 'Where does this come from?', null, { left: X }), { on: 6, now: ['6@chooses'], wait: 0 });
    return { s: s, dy: 2 };
  };

  // step 4: the guest, the only step with the café
  S[4] = function () {
    var s = '', X = 724, w = 470, W = ['@soup', '@pasta', '@salad', '@pie'], D = [['Work day: a short break', 112, .33, ['soup', 'soup', 'soup', 'soup', 'pasta', 'soup', 'soup', 'soup', 'soup', 'soup'], 4, '@break', L(4, '@nine', -300)], ['Free day', 326, 1, ['soup', 'pasta', 'salad', 'soup', 'pie', 'soup', 'salad', 'pasta', 'soup', 'pie'], 5, '@time', L(5, '@tries', 0)]], nn = ['1@guest', '2@he', '6@his'];
    s += c.room({ on: 0 }) + c.guest({ on: 0, now: nn }) + c.cGuest({ on: 0, now: nn });
    s += part(k.paper(X, 112, w, 428, 'Menu', NAVY) + text(X + 224, 155, 'Last ten visits', B) + c.LIST.map(function (d, i) { return c.sign(X + 62, 212 + i * 84, d, 1.7) + text(X + 112, 216.2 + i * 84, c.DN[d]); }).join(''), { on: 0, off: 4, cls: 'keep' });
    c.LIST.forEach(function (d, i) { for (var j = 0; j < c.visits[i]; j++) s += part('<rect class="bar" x="' + (X + 224 + j * 40) + '" y="' + (193 + i * 84) + '" width="30" height="30" rx="6"/>', { on: i ? 3 : 2, off: 4, cls: 'keep', wait: (i ? L(3, W[i], 0) : L(2, '@five', -300)) + j * 130 }); });
    s += c.dish('soup', { on: 2, off: 3, wait: '@soup' }) + c.dish('pasta', { on: 3, off: 4, wait: '@pasta' }) + c.dish('soup', { on: 4, off: 5, wait: 0 }) + c.dish('salad', { on: 5, wait: '@dishes' });
    D.forEach(function (d, j) {
      s += part(k.paper(X, d[1], w, 186, '', j ? '#84749B' : NAVY) + k.hi(X + 14, d[1] + 38, w - 28) + text(X + 74, d[1] + 46.2, d[0], B) + c.clock(X + 42, d[1] + 38, 16, d[2]), { on: 4 + j, now: [d[4] + d[5], '6@time'], cls: 'keep', wait: 0 });
      d[3].forEach(function (q, i) { s += part(c.sign(X + 58 + (i % 5) * 90, d[1] + 98 + Math.floor(i / 5) * 48, q, 1.35), { on: d[4], cls: 'keep', wait: d[6] + i * 110 }); });
    });
    s += part(label(0, 560, 'Same taste', null, { left: X }), { on: 6, now: ['6@same'], wait: '@taste' }) + part(label(0, 612, 'Only the time is different', null, { left: X }), { on: 6, now: ['6@only'], wait: '@only' });
    return { s: s };
  };

  // step 5: each part gets its name in the app
  S[5] = function () {
    var X = 96, CC = [X + 124, X + 420, X + 680], H = 86, Y = 112, r = function (pic, a, b, d, n, wa, wb, wc) { return [function (y) { return part(pic(y), KP({ on: 0 })) + part(text(CC[0], y + 8, a), KP({ on: 0, now: [n + wa] })); }, [b, { on: n, now: [n + wb], wait: wb }, B], [d, { on: n, wait: wc }]]; };
    var bars = function (y) { return [34, 22, 12].map(function (w, i) { return '<rect x="' + (X + 38) + '" y="' + (y - 18 + i * 13) + '" width="' + w * 1.3 + '" height="9" rx="2" fill="#6F87AB"/>'; }).join(''); };
    var s = t.grid(X, Y, 1088, 58, H, CC, [['In the café', { on: 0 }], ['In the app', { on: 1, wait: '@model' }], ['What it is', { on: 1, wait: '@place' }]], [
      r(function (y) { return k.ink.portrait(X + 62, y + 33, .76, 'Daniel', 1, {}); }, 'The guest', 'The model', 'Writes the text', 2, '@guest', '@model', '@model+300'),
      r(function (y) { return c.sign(X + 62, y + 4, 'soup', 1.8); }, 'The dishes', 'Tokens', 'Small pieces of text', 3, '@dishes', '@tokens', '@small'),
      r(bars, 'How much he likes it', 'Chance', 'From 0 to 100 percent', 4, '@likes', '@chance', '@token'),
      r(function (y) { return k.tick(X + 62, y); }, 'His order', 'The pick', 'One token out of many', 5, '@order', '@pick', '@one'),
      r(function (y) { return c.clock(X + 62, y, 19, .33); }, 'His free time', 'Temperature', 'A number that you set', 6, '@free', '@temperature', '@setting')]);
    s += part('<rect x="' + (CC[1] - 24) + '" y="' + (Y - 6) + '" width="236" height="' + (58 + 5 * H + 16) + '" rx="14" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 7, wait: '@app' }));
    return { s: s, dy: 4 };
  };

  // step 6: tokens with their real chances
  k.TOK = [['Start', 37.4, '37%'], ['Fresh', 20, '20%'], ['Today', 13.8, '14%'], ['Warm', 6.5, '6.5%'], ['All others', 22.3, '22%']];
  S[6] = function () {
    var s = '', X = 600, w = 584, Y = function (i) { return 262 + i * 62; }, on = [[4, '@thirty'], [5, '@twenty'], [5, '@fourteen'], [5, '@six'], [6, '@rest']], nw = ['4@start', '5@fresh', '5@today', '5@warm', '6@other'];
    s += t.term(96, 108, 440, 116, 'Terminal', { on: 0, now: ['1@ollama'] }) + t.cmd(108, 192, 416, '$ ollama run qwen3.5:4b', { on: 1, wait: '@laptop' });
    s += msg(96, 268, ASK, { on: 2, now: ['2@question'], wait: '@question' }, { fill: '#DCE5F4' }) + t.ar('M250,398 V448', [250, 460], { on: 2, wait: '@model' }, NAVY, { a: 90 }) + part('<g transform="translate(250 534) scale(.8)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m5') + '</g>', KP({ on: 0, now: ['1@model', '2@model'] })) + part(label(250, 626, 'Model'), { on: 0, now: ['1@model', '2@model'] });
    s += t.paper(X, 170, w, 402, 'Tokens that can come first', NAVY, { on: 3, wait: 0, now: ['3@list'] }) + t.ar('M340,534 C470,534 480,370 576,370', [588, 370], { on: 3, wait: '@gives' });
    s += part(label(0, 534, 'Not the full line at once', null, { left: 356 }), { on: 2, off: 3, now: ['2@not'], wait: '@not' });
    k.TOK.forEach(function (q, i) {
      s += part(k.hi(X + 14, Y(i), w - 28) + text(X + 30, Y(i) + 8.2, q[0]), { on: 3, now: [nw[i]], cls: 'keep', wait: L(3, '@tokens', 0) + i * 140 }) + part('<rect x="' + (X + 160) + '" y="' + (Y(i) - 15) + '" width="330" height="30" rx="5" fill="#EEF0F4"/>', { on: 3, cls: 'keep', wait: L(3, '@chance', 0) + i * 90 });
      s += part('<rect class="bar" x="' + (X + 160) + '" y="' + (Y(i) - 15) + '" width="' + 3.3 * q[1] + '" height="30" rx="5"/>' + text(X + 502, Y(i) + 8.2, q[2]), { on: on[i][0], now: [nw[i]], cls: 'keep', wait: on[i][1] });
    });
    s += t.note(X + w, 612, 'Measured with qwen3.5:4b', { on: 4, wait: '@start' }, 'end');
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m5', mv, [L(2, '@model', 300)]); } } };
  };

  // step 7: one bar, one random number
  S[7] = function () {
    var s = '', X = 96, W = 1088, y = 262, h = 66, at = X, px = function (v) { return X + W * v / 100; }, T = k.TOK, t3 = L(3, '@random', 0), z = y + h + 18;
    s += part(text(X, 146, 'Chance of each token', B), { on: 0, cls: 'keep' });
    c.toks(X, 190, T.map(function (q) { return q[0] + ' ' + q[2]; }), 12).forEach(function (q) { s += part(q.s, { on: 0, now: ['1@tokens'] }); });
    // the bar is a tray of glass with one block for each token, in the colours of the wheel
    var items = T.map(function (q, i) { var v = W * q[1] / 100, x = at + v / 2 - 640; at += v; return { k: 't' + i, t: q[0], w: v - 5, h: h - 6, c: ['blue', 'sky', 'mint', 'white', 'slate'][i], f: { d: 44, r: 11, fs: i === 3 ? 21.5 : 24 }, x: x, y: 0, z: -8, path: [[2, 'drop', L(2, '@side', 0) + i * 160, 700]].concat(i === 0 ? [[4, 'hop', L(4, '@part', 0)]] : i === 1 ? [[5, 'hop', L(5, '@part', 0)]] : []) }; }), d = k.d3({ id: 'k7', P: { x: 640, y: y + h / 2, rx: -14 }, W: W + 14, H: h + 18, g: { d: 56, r: 18, e: 6 }, items: items, o: { on: 2, wait: 0 }, cam: [2600, '50% 30%'] }); s += d.s; at = X;
    s += part(note(X, z + 20, '0') + note(X + W, z + 20, '100', 'end'), { on: 2, cls: 'keep', wait: '@side' });
    var ptr = '<path d="M0,0 L-11,20 H11 Z" fill="' + NAVY + '"/>';
    s += part('<g id="p6">' + ptr + '</g>', { on: 3, off: 4, cls: 'keep plain', wait: '@number' }) + part(label(640, 412, 'Random number from 0 to 100'), { on: 3, off: 4, now: ['3@random'], wait: '@random' });
    [['Yesterday', 21, 'Start', 4, '@yesterday'], ['Today', 45, 'Fresh', 5, '@today']].forEach(function (q) {
      var x = px(q[1]); s += part('<g transform="translate(' + x + ' ' + z + ')">' + ptr + '</g>' + label(x, 412, q[0] + ': ' + q[1], [x, z + 20]), { on: q[3], now: [q[3] + (q[3] === 4 ? '@pointed' : '@points')], wait: q[4] });
      s += part(arrow('M' + x + ',436 V466', [x, 478], NAVY, { a: 90 }) + label(x, 502, 'First word: ' + q[2]), { on: q[3], now: [q[3] + '@first'], cls: 'draw', wait: '@first' });
    });
    s += part(label(640, 590, 'Sampling = a random pick by chance'), { on: 6, now: ['6@sampling'], wait: '@name' }) + part(note(X + W, z + 58, 'Example numbers: 21 and 45', 'end'), { on: 4, cls: 'keep', wait: '@yesterday' });
    return { s: s, go: k.both(d.go, { 3: function (mv) { k.fly('p6', mv, [[0, [px(2), z], 1], [t3, [px(2), z], 1, 'cubic-bezier(.4,0,.5,1)'], [t3 + 800, [px(92), z], 1, 'cubic-bezier(.5,0,.5,1)'], [t3 + 1500, [px(33), z], 1], [t3 + 2100, [px(66), z], 1]]); } }) };
  };

  // step 8: two ways
  S[8] = function () {
    var s = '', X = 330, y1 = 154, y2 = 392, R1 = ['Start', 'your', 'day', 'with', 'our', 'fresh', 'tomato', 'soup.'], R2 = ['Fresh', 'roasted', 'tomato', 'soup', 'served', 'today.'], w5 = L(5, '@different', 0), a = c.toks(X, y1, R1), b = c.toks(X, y2, R2);
    s += part(text(96, y1 + 8.2, 'Yesterday', B), { on: 0, cls: 'keep' }) + part(text(96, y2 + 8.2, 'Today', B), { on: 0, cls: 'keep' });
    s += part('<g transform="translate(176 270) scale(.78)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m7') + '</g>', { on: 0, now: ['1@model', '6@model'] }) + part(arrow('M' + (X + 30) + ',' + (y1 + 28) + ' C' + (X + 26) + ',236 300,252 266,256', [254, 257], NAVY, { a: 176 }) + arrow('M' + (X + 30) + ',' + (y2 - 28) + ' C' + (X + 26) + ',310 300,292 266,287', [254, 285], NAVY, { a: 190 }), { on: 1, now: ['1@reads'], cls: 'draw', wait: '@reads' });
    [a, b].forEach(function (r, j) { r.forEach(function (q, i) { s += part(q.s, i === 0 ? { on: 0, now: [j ? '3@fresh' : '2@start', '1@word'] } : i === 1 ? { on: j ? 4 : 2, now: [j ? '4@roasted' : '2@your'], wait: j ? '@roasted' : '@your' } : { on: 5, now: ['5@ways', '6@token'], wait: w5 + (i - 2) * 300 }); }); });
    s += part(k.slot(a[1].x, y1, 96, '?'), { on: 0, off: 2, cls: 'keep' }) + part(k.slot(b[1].x, y2, 96, '?'), { on: 0, off: 4, cls: 'keep' });
    var list = function (x, y, L3, on, nn, w0) { return L3.map(function (q, i) { return part(k.hi(x - 12, y + i * 42, 560) + text(x + 6, y + 8.2 + i * 42, q[0]) + '<rect x="' + (x + 100) + '" y="' + (y - 11 + i * 42) + '" width="350" height="22" rx="4" fill="#EEF0F4"/><rect class="bar" x="' + (x + 100) + '" y="' + (y - 11 + i * 42) + '" width="' + Math.max(3, 3.5 * q[1]) + '" height="22" rx="4"/>' + text(x + 462, y + 8.2 + i * 42, q[2]), { on: on, now: nn[i], cls: 'keep', wait: w0[i] }); }).join(''); }, xa = a[1].x + 6, xb = b[1].x + 6;
    s += list(xa, y1 + 56, [['your', 90.7, '91%'], ['Your', 5.8, '6%'], ['with', 2.4, '2%']], 2, [['2@your'], [], []], ['@your', '@percent', '@percent+150']);
    s += list(xb, y2 + 56, [['tomato', 46.1, '46%'], ['Tomato', 40.7, '41%'], ['roasted', .8, '0.8%']], 3, [['3@tomato'], [], ['3@roasted', '4@small']], ['@tomato', '@percent', '@roasted']);
    s += part(label(0, 602, 'One token at a time', null, { left: X }), { on: 6, now: ['6@one'], wait: '@one' }) + t.note(1184, 610, 'Chances measured with qwen3.5:4b', { on: 2, wait: '@percent' }, 'end');
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('m7', mv, [L(1, '@reads', 0)]); } } };
  };

  // step 9: temperature
  k.RUN = [['0.2', [96, 1, 3, 0, 0]], ['1', [40, 16, 16, 9, 19]], ['1.5', [18, 11, 3, 6, 62]]];
  S[9] = function () {
    var s = '', X = [96, 470, 844], w = 340, V = k.RUN, N = ['Start', 'Fresh', 'Today', 'Warm', 'Others'], on = [[2, '@two', '2@ninety'], [3, '@one', '3@forty'], [4, '@five', '4@eighteen']], yy = 284;
    s += t.ide(96, 104, 1088, 150, 'menu.py: the request to the model', { on: 0, now: ['1@request'] }) + t.src(108, 184, 1064, 7, 'messages=[{' + C.s('"role"') + ': ' + C.s('"user"') + ', ' + C.s('"content"') + ': question}],', { on: 0 }) + t.src(108, 224, 1064, 8, 'temperature=' + C.n('0.2') + ',', { on: 1, now: ['1@temperature', '2@sets'], wait: '@number' }, 'add');
    V.forEach(function (v, j) {
      var x = X[j], o = on[j];
      s += part(k.paper(x, yy, w, 304, 'Temperature ' + v[0], j === 2 ? '#84749B' : NAVY) + N.map(function (q, i) { var y = yy + 88 + i * 46; return text(x + 28, y + 8.2, q) + '<rect x="' + (x + 118) + '" y="' + (y - 12) + '" width="150" height="24" rx="4" fill="#EEF0F4"/>'; }).join(''), { on: o[0], cls: 'keep', wait: j ? 0 : 0 });
      N.forEach(function (q, i) { var y = yy + 88 + i * 46, last = j === 2 && i === 4; s += part((i === 0 || last ? '<rect class="ring" x="' + (x + 12) + '" y="' + (y - 21) + '" width="' + (w - 24) + '" height="42" rx="8"/>' : '') + (v[1][i] ? '<rect class="bar" x="' + (x + 118) + '" y="' + (y - 12) + '" width="' + Math.max(3, 1.5 * v[1][i]) + '" height="24" rx="4"/>' : '') + text(x + w - 26, y + 8.2, v[1][i], { a: 'end' }), { on: o[0], now: i === 0 ? [o[2]] : last ? ['5@other'] : [], cls: 'keep', wait: L(o[0], i === 0 ? o[2].slice(1) : o[1], 0) + 200 + i * 90 }); });
    });
    s += t.note(96, 628, 'First token in 100 tries for each temperature (qwen3.5:4b)', { on: 2, wait: '@tries' });
    c.toks(844, 620, ['Azure', 'Delimiter', '_spawn'], 10).forEach(function (q, i) { s += part(q.s, { on: 5, now: ['5@fit'], wait: L(5, '@some', 0) + i * 200 }); });
    return { s: s };
  };

  // step 10: scores, divided by the temperature
  S[10] = function () {
    var s = '', X = 96, CC = [X + 30, X + 290, X + 460, X + 630, X + 770], H = 90, W = 1088, bx = X + 850, f = 1.4;
    [['Scores', 'From the model', 0, ['2@scores', '3@score']], ['Divide', 'By the temperature', 5, ['5@divides']], ['Chances', 'All together 100%', 4, ['4@chances', '6@percent']]].forEach(function (q, i) { s += t.duo(X + i * 384, 108, 320, q[0], q[1], { on: q[2], now: q[3], wait: q[2] === 5 ? '@divides' : q[2] ? '@formula' : 0 }, NAVY); if (i) s += t.ar('M' + (X + i * 384 - 54) + ',155 H' + (X + i * 384 - 22), [X + i * 384 - 10, 155], { on: 5, wait: '@divides' }); });
    var row = function (a, p, q, g, v, o, wa, wg, wv, og, ov) { return [[a, { on: o, wait: wa }, B], [p, { on: o, now: [], wait: wa }], [q, { on: o, wait: wa }], [g, { on: og, now: [og + '@gap'], wait: wg }, B], function (y) { return part('<rect x="' + (CC[4]) + '" y="' + (y - 14) + '" width="' + 100 * f * 1.4 + '" height="28" rx="5" fill="#EEF0F4"/>', KP({ on: ov, wait: wv })) + part('<rect class="bar" x="' + CC[4] + '" y="' + (y - 14) + '" width="' + v * f * 1.4 + '" height="28" rx="5"/>' + text(CC[4] + 100 * f * 1.4 + 14, y + 8.2, v + '%', B), KP({ on: ov, now: [ov + '@percent'], wait: wv })); }]; };
    s += t.grid(X, 246, W, 58, H, CC, [['Temperature', { on: 2, wait: 0 }], ['Start', { on: 2, wait: 0 }], ['Fresh', { on: 2, wait: 0 }], ['Gap', { on: 4, wait: '@gap' }], ['Chance of Start', { on: 4, wait: '@chances' }]], [
      row('1: as they are', '4.0', '3.4', '0.6', 65, 3, '@start', '@gap', '@sixty', 4, 4), row('0.2', '20', '17', '3.0', 95, 5, '@zero', '@gap', '@ninety', 6, 6), row('1.5', '2.7', '2.3', '0.4', 60, 7, '@one', '@gap', '@sixty', 7, 7)], { on: 2, wait: 0 });
    s += part(label(0, 155, 'Fits better: a higher score', null, { left: X + 350 }), { on: 2, off: 5, now: ['2@higher'], wait: '@higher' });
    s += t.note(X, 612, 'Only two tokens. The scores come from the measured chances', { on: 3, wait: '@two' });
    return { s: s, dy: 4 };
  };
})();
