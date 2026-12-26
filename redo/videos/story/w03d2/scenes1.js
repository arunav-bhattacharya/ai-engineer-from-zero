/* Steps 1 to 9: the issue, the two requests, the clinic (one time), a call from zero, the list in the code, the second call, the table, the price. Counts and answers: qwen3.5:4b on our computer. */
(function () {
  var k = KIT, S = k.S, h = k.w6, t = k.g, L = k.when, part = k.part, draw = k.draw, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, at = h.at, R = h.ROOM;
  var msg = function (x, y, T, o, f) { return part(k.msg(x, y, T, f).s, KP(o)); };
  var USER = '#8DA3C4', BOT = '#7FA287';
  // one message of the list as a row: role, text
  var line = k.line3 = function (x, y, w, role, s, o, c) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 27) + '" width="' + (w + 10) + '" height="54" rx="11"/><rect x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="8" fill="' + ({ user: '#DCE5F4', assistant: '#E6EFE6', system: '#E9E1EF' }[role] || '#F6F8FC') + '" stroke="' + ({ user: USER, assistant: BOT, system: '#84749B' }[role] || '#B9C1D0') + '" stroke-width="1.6"/>' + text(x + 16, y + 8, role, B) + text(x + 142, y + 8, s), KP(o)); };

  S[2] = function () {
    var s = '', X = 96, IX = 366, IW = 470, w = k.work;
    s += w.phone(X, 106, 238, { on: 0, now: ['1@app'] }, { name: 'Bill app', input: 0 }) + w.chat(X, 106, 238, [{ t: 'Hello!', o: { on: 0 } }, { me: 1, t: ['My name is Sam.', 'My bill is due', 'on the 20th.'], o: { on: 3, wait: '@gives' } }, { t: 'Thank you!', o: { on: 3, wait: '@name' } }, { me: 1, t: ['What is my', 'name?'], o: { on: 3, wait: '@asks' } }, { t: ['I do not know', 'your name.'], o: { on: 3, wait: '@know' } }], { at: 97, gap: 6 });
    s += t.who('Nina', 1010, 306, 1.75, { on: 0, now: ['1@nina', '3@nina'] });
    s += w.issue(IX, 106, IW, 266, 'The bot forgets my name', 71, { on: 2, now: ['2@issue'], wait: 0 }, { repo: 'bill-app / chat', by: 'this morning' }) + w.comment(IX + 16, 236, IW - 32, 'support', [['First message', 'it says my name', { on: 2, now: [], wait: '@waits' }, '#4C7A57'], ['Next message', 'the name is gone', { on: 2, now: [], wait: '@github' }, '#8E4636']], { on: 2, wait: '@problem' });
    s += t.term(IX, 396, 818, 146, 'Terminal: log of the app', { on: 4, now: ['4@log'], wait: 0 }) + t.cmd(IX + 12, 470, 794, '$ grep -c ERROR app.log', { on: 4, wait: '@error' }) + t.cmd(IX + 12, 508, 794, '0', { on: 4, wait: '@log' });
    s += part(label(0, 590, 'What does the app send?', null, { left: IX }), { on: 4, now: ['4@sends'], wait: '@see' });
    return { s: s, dy: 4 };
  };

  S[3] = function () {
    var s = '', X = 96, W = 1088, a = [['request 1', 0, 0], ['  user: My name is Sam, and my card bill is due on the 20th.', 2, '@name']], b = [['request 2', 3, '@second'], ['  user: What is my name?', 3, '@question']];
    s += t.ide(X, 104, W, 112, 'chat.py', { on: 0, now: ['1@line'] }) + t.src(X + 12, 184, W - 24, 31, C.f('print') + '(messages)   ', { on: 1, wait: '@prints' }, 'add');
    s += t.term(X, 246, W, 254, 'Terminal: what goes to the model', { on: 0, now: ['1@request'] });
    a.concat(b).forEach(function (l, i) { s += t.cmd(X + 12, 322 + i * 42, W - 24, l[0], { on: l[1] || 1, now: i === 1 ? ['2@message'] : i === 3 ? ['3@only', '4@one'] : [], wait: l[1] ? l[2] : '@sends' }); });
    s += t.duo(X, 526, 532, 'The name is not there', 'So the model cannot know it', { on: 4, now: ['4@name'], wait: '@one' }, RED) + t.duo(652, 526, 532, 'Nina thought: the model remembers', 'It does not', { on: 5, now: ['5@remembers'], wait: '@thought' }, '#8DA3C4', t.BAD, { on: 5, wait: '@not' });
    return { s: s, dy: 4 };
  };

  // step 4: the clinic, the only step with it
  S[4] = function () {
    var s = '', X = 730, W = 454, q = at(R, 56, -34), n = at(R, -14, 3, 28), f = at(R, -46, 2, 29), E = 'cubic-bezier(.45,0,.2,1)';
    s += h.thing('Clinic', R, 0, 0, { on: 0 });
    s += h.desk(R, h.DOC1, { on: 1, off: '2@doctor', now: ['1@doctor'], wait: '@doctor' }) + h.desk(R, h.DOC1, { on: 2, off: 3, now: ['2@writes'], wait: '@writes' }) + h.sits(R, h.DOC2, { on: 3, now: ['3@another', '4@she', '5@she'], wait: 0 }) + h.desk(R, null, { on: 0 });
    // his note stays on the desk, and goes into the file
    s += h.file(R, { on: 4, now: ['4@file', '5@read'], wait: '@file' }) + h.sheet(R, 'nt', { on: 2, off: 5, now: ['2@note'], wait: '@note' });
    s += h.fig(R, 56, -34, { on: 0, off: 4, now: ['1@you'] }, Object.assign({ flip: 1 }, k.CAST.Tom)) + h.tag(q[0], q[1] + 34, 'You', { on: 0, off: 4, now: ['1@you'] });
    // he comes from the desk and looks at the knee
    s += h.fig(R, 74, -16, { on: 2, off: '2@writes', now: ['2@looks'], wait: '@doctor' }, Object.assign({ pose: 'type' }, h.DOC1)) + part('<circle cx="' + q[0] + '" cy="' + (q[1] - 26) + '" r="15" fill="none" stroke="#2F62C0" stroke-width="3.4"/>', { on: 2, off: '2@writes', wait: '@looks' });
    // she reads the file before you come in
    s += h.fig(R, 56, -34, { on: 5, wait: 0 }, Object.assign({ flip: 1 }, k.CAST.Tom)) + h.tag(q[0], q[1] + 34, 'You', { on: 5, wait: 0 });
    var v = function (y, who, a, b, on, w, n, wb, c, wc) { var d = c ? -10 : 0; return part('<rect class="hl" x="' + (X - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="126" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="112" rx="10"/>' + draw('Figure', X + 52, y + 101, 1, who) + text(X + 108, y + 46 + d, a, B), KP({ on: on, wait: w, now: n })) + part(text(X + 108, y + 82 + 1.4 * d, b), KP({ on: on, wait: wb })) + (c ? part(text(X + 108, y + 100, c), KP({ on: on, wait: wc })) : ''); };
    s += v(118, h.DOC1, 'First visit', 'A doctor looks at your knee', 2, '@first', ['2@visit'], '@knee', 'He writes: painful knee', '@note') + v(252, h.DOC2, 'Second visit', 'She never met you', 3, '@second', ['3@never'], '@never');
    s += t.paper(X, 392, W, 212, 'Your file', '#5E86B0', { on: 4, now: ['4@file'], wait: '@file' }) + t.row(X, 496, W, 'First visit', 'painful knee', { on: 4, now: ['5@read'], wait: '@notes' }) + t.row(X, 552, W, 'Second visit', 'continues from here', { on: 5, now: ['5@continue'], wait: '@continue' });
    return { s: s, go: { 4: function (mv) { var g = L(4, '@notes', 0), d = [f[0] - n[0], f[1] - n[1]]; k.fly('nt', mv, [[0, [0, 0], 1], [g, [0, 0], 1, E], [g + 700, d, 1], [g + 900, d, 0]]); } } };
  };

  S[5] = function () {
    var X = 96, CC = [X + 124, X + 420, X + 700], H = 86, Y = 112, r = function (pic, a, b, d, n, wa, wb, wc) { return [function (y) { return part(pic(y), KP({ on: 0 })) + part(text(CC[0], y + 8, a), KP({ on: 0, now: [n + wa] })); }, [b, { on: n, now: [n + wb], wait: wb }, B], [d, { on: n, wait: wc }]]; };
    var sheet = function (c, n, x0) { x0 = n === 1 ? 10 : 0; return function (y) { return [0, 1, 2].slice(0, n).map(function (i) { return '<rect x="' + (X + 34 + x0 + i * 9) + '" y="' + (y - 26 + i * 5) + '" width="34" height="44" rx="4" fill="#fff" stroke="' + c + '" stroke-width="2"/><path d="M' + (X + 41 + x0 + i * 9) + ',' + (y - 13 + i * 5) + ' h20 m-20,10 h20 m-20,10 h12" stroke="' + c + '" stroke-width="2" stroke-linecap="round"/>'; }).join(''); }; };
    var s = t.grid(X, Y, 1088, 58, H, CC, [['At the clinic', { on: 0 }], ['In the app', { on: 1, wait: '@place' }], ['What it does', { on: 1, wait: '@place+300' }]], [
      r(function (y) { return k.ink.portrait(X + 60, y + 27, .62, 'cu13', 1, {}); }, 'The doctor on duty', 'The model', 'Reads and answers', 2, '@doctor', '@model', '@model+300'),
      r(sheet('#5E86B0', 3), 'The file', 'The list', 'Goes with each call', 3, '@file', '@list', '@sends'),
      r(sheet('#6F87AB', 1), 'One note', 'One message', 'A question or a reply', 4, '@note', '@message', '@chat'),
      r(function (y) { return k.icon ? '<g transform="translate(' + (X + 62) + ' ' + y + ') scale(1.6)">' + k.icon('data', 0, 0) + '</g>' : ''; }, 'The clinic', 'Your code', 'Keeps the list', 5, '@clinic', '@code', '@keeps'),
      r(sheet('#84749B', 1), 'The page with the rules', 'System prompt', 'Stands at the front', 6, '@page', '@system', '@front')]);
    s += part('<rect x="' + (CC[1] - 24) + '" y="' + (Y - 6) + '" width="262" height="' + (58 + 5 * H + 16) + '" rx="14" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 7, wait: '@app' }));
    return { s: s, dy: 4 };
  };

  // step 6: two calls, and nothing between them
  S[6] = function () {
    var s = '', Y = [122, 330], X = 96, d = [['Call 1', ['My name is Sam.'], ['Thank you, Sam.'], 2, '@first', '@text', '@reply', 'n5a'], ['Call 2', ['What is my name?'], ['I do not know', 'your name.'], 3, '@second', '@second', '@never', 'n5b']];
    d.forEach(function (c, i) {
      var y = Y[i]; s += part('<rect class="sheet" x="' + X + '" y="' + y + '" width="1088" height="156" rx="14" style="fill:#F6F8FC"/>' + text(X + 26, y + 42, c[0], B), KP({ on: 0, now: [] })) + msg(X + 26, y + 64, c[1], { on: c[3], wait: c[5] }, { fill: '#DCE5F4' });
      s += t.ar('M' + (X + 330) + ',' + (y + 86) + ' H' + (X + 424), [X + 436, y + 86], { on: c[3], wait: c[5] }) + part('<g transform="translate(' + (X + 530) + ' ' + (y + 78) + ') scale(.78)"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(c[7]) + '</g>', KP({ on: 0, now: ['1@model', '5@model'] }));
      s += t.ar('M' + (X + 622) + ',' + (y + 86) + ' H' + (X + 716), [X + 728, y + 86], { on: c[3], wait: c[6] }, GREEN) + msg(X + 748, y + (c[2].length > 1 ? 44 : 64), c[2], { on: c[3], wait: c[6] }, i ? { fill: '#F6E9E3' } : {});
    });
    s += part(label(626, 304, 'Nothing stays in the model'), { on: 2, now: ['2@nothing', '3@zero'], wait: '@nothing' });
    s += t.duo(X, 512, 440, 'Stateless', 'No state between two calls', { on: 4, now: ['4@stateless'], wait: '@name' }, NAVY, 0, { on: 4, wait: '@state' }) + t.duo(560, 512, 300, 'Its training', 'The same for all', { on: 5, now: ['5@training'], wait: '@training' }, '#8DA3C4') + t.duo(884, 512, 300, 'This one call', 'The text that you send', { on: 5, now: ['5@text'], wait: '@text' }, '#7FA287');
    return { s: s, dy: 4, go: { 2: function (mv) { if (mv) k.pulse('n5a', mv, [L(2, '@text', 700)]); }, 3: function (mv) { if (mv) k.pulse('n5b', mv, [L(3, '@second', 700)]); } } };
  };

  // step 7: the list in the code
  S[7] = function () {
    var s = '', X = 96, W = 640, y = function (i) { return 190 + i * 46; }, Z = 772, V = 412;
    s += t.ide(X, 108, W, 396, 'chat.py', { on: 0, now: ['1@code'] });
    [['history = []', 1, '@list', undefined, ['2@empty']], ['', 0, 0], [C.k('def') + ' ' + C.f('ask') + '(text):', 0, 0, undefined, ['2@turn']], ['    history.append(' + C.f('user') + '(text))', 3, '@adds', 'add', ['3@adds']], ['    reply = ' + C.f('chat') + '(history)', 4, '@sends', 'add', ['4@full']], ['    history.append(' + C.f('bot') + '(reply))', 5, '@adds', 'add', ['5@adds']], ['    ' + C.k('return') + ' reply', 0, 0]].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 1, l[0], { on: l[1], now: l[4] || [], wait: l[2] }, l[3]); });
    // the list is the board of the opening: a box of glass, and each message is one more block in it
    var d = k.d3({ id: 'k7', P: { x: Z + V / 2, y: 226, rx: -8, ry: -15 }, W: V - 22, H: 236, g: { d: 74 }, title: 'The list', cam: [2300, '76% 34%'], items: [
      { k: 'e', t: 'empty', w: 330, h: 62, c: k.PALE, f: { d: 40, r: 14 }, x: 0, y: -28, path: [[0], [3, 'out', L(3, '@question', 500)]] },
      { k: 'u', t: 'My name is Sam.', sub: 'user', w: 330, h: 74, c: 'sky', f: { d: 46, r: 14 }, x: 0, y: -26, up: 170, path: [[3, 'drop', L(3, '@question', 100), 740]] },
      { k: 'a', t: 'Thank you, Sam.', sub: 'assistant', w: 330, h: 74, c: 'mint', f: { d: 46, r: 14 }, x: 0, y: 60, up: 170, path: [[5, 'drop', L(5, '@reply', 100), 740]] }],
      more: { 4: function (mv) { if (mv) k.studio.glow('k7Gr', true, L(4, '@full', 0), 1600); } } });
    s += d.s + t.ar('M' + (Z + V / 2) + ',362 V372', [Z + V / 2, 384], { on: 4, wait: '@sends' }, NAVY, { a: 90 });
    s += t.net(Z + V / 2, 430, .56, 'n6', { on: 4, now: ['4@model'], wait: '@model' }, 'Model');
    [['1. Add the question', 3, '@first', 96], ['2. Send the full list', 4, '@sends', 468], ['3. Add the reply', 5, '@last', 840]].forEach(function (q) { s += part('<rect class="hl" x="' + (q[3] - 6) + '" y="532" width="356" height="72" rx="13"/><rect class="sheet" x="' + q[3] + '" y="538" width="344" height="60" rx="10"/>' + text(q[3] + 24, 576, q[0], B), KP({ on: q[1], now: [q[1]], wait: q[2] })); });
    return { s: s, dy: 4, go: k.both(d.go, { 4: function (mv) { if (mv) k.pulse('n6', mv, [L(4, '@model', 0)]); } }) };
  };

  // step 8: three messages, and the runs
  S[8] = function () {
    var s = '', X = 96, W = 640, Z = 772, V = 412;
    s += t.paper(X, 108, W, 268, 'Request 2: the full list', '#5E86B0', { on: 1, wait: '@reads', now: ['1@request'] }) + line(X + 24, 206, W - 48, 'user', 'My name is Sam, and my card ...', { on: 2, wait: '@first' }) + line(X + 24, 264, W - 48, 'assistant', 'Thank you, Sam.', { on: 2, wait: '@reply' }) + line(X + 24, 322, W - 48, 'user', 'What is my name?', { on: 2, wait: '@new' });
    s += t.ar('M748,242 H824', [836, 242], { on: 3, wait: 0 }) + t.net(930, 206, .72, 'n7', { on: 0, now: ['3@model'] }, 'Model') + msg(Z, 318, ['You are Sam, and your bill', 'is due on the 20th.'], { on: 3, now: ['3@answers'], wait: '@answers' }, { fill: '#E1ECE2' });
    s += t.paper(X, 412, 1088, 196, 'Six runs for each request', NAVY, { on: 4, now: [], wait: 0 });
    [['The full list', 'vvvvvv', 4, '@right', '6 of 6'], ['Only the new question', 'xxxxxx', 5, '@never', '0 of 6']].forEach(function (r, j) { var y = 506 + j * 60; s += part(text(X + 26, y + 8, r[0]), KP({ on: r[2], now: [r[2]] })) + r[1].split('').map(function (z, i) { return part(t.sq(X + 300 + i * 50, y, z), KP({ on: r[2], wait: L(r[2], r[3], 0) + i * 100 })); }).join('') + t.txt(X + 624, y + 8, r[4], { on: r[2], wait: r[3] }, B); });
    s += t.duo(X + 740, 494, 324, '3 times: a false name', 'Such as Alex Johnson', { on: 6, now: ['6@invented'], wait: '@three' }, RED, 0, { on: 6, wait: '@alex' });
    return { s: s, dy: 4, go: { 3: function (mv) { if (mv) k.pulse('n7', mv, [L(3, '@reads', 0)]); } } };
  };

  // step 9: the table
  S[9] = function () {
    var s = '', X = 96, W = 700, CC = [X + 26, X + 140, X + 300], Z = 830, V = 354, rows = [['7', 'user', 'My name is Sam, and my ...'], ['7', 'assistant', 'Thank you, Sam.'], ['8', 'user', 'Can I pay half now?'], ['7', 'user', 'What is my name?']];
    s += t.term(X, 104, 440, 116, 'Terminal', { on: 0, now: ['1@app'] }) + t.cmd(X + 12, 186, 416, 'app: started again', { on: 1, wait: '@starts' }) + t.paper(560, 104, 236, 116, 'The list', '#5E86B0', { on: 0, now: ['1@list'] }) + part(k.slot(584, 190, 188, 'empty'), KP({ on: 1, wait: '@empty' }));
    s += t.win(X, 254, W, 354, 'Database: messages', 'postgres', { on: 2, now: ['2@table'], wait: 0 });
    [['chat', '@number'], ['role', '@role'], ['text', '@text']].forEach(function (q, i) { s += t.txt(CC[i], 350, q[0], { on: 3, now: ['3' + q[1]], wait: q[1] }, B); });
    s += part('<path d="M' + (X + 20) + ',366 H' + (X + W - 20) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 3, wait: '@number' }));
    rows.forEach(function (r, j) { var y = 402 + j * 54, mine = r[0] === '7', o = { on: 3, now: mine ? ['4@rows'] : ['5@another'], wait: L(3, '@role', 0) + j * 250 }; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 28) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(CC[0] + 12, y + 3, r[0], B) + text(CC[1], y + 3, r[1]) + text(CC[2], y + 3, r[2]), KP(o)); });
    s += t.term(Z, 104, V, 194, 'SQL', { on: 4, now: ['4@reads'], wait: 0 });
    [[C.k('SELECT') + ' role, text', 'reads'], [C.k('FROM') + ' messages', 'rows'], [C.k('WHERE') + ' chat = ' + C.n('7'), 'one']].forEach(function (l, i) { s += t.cmd(Z + 12, 180 + i * 38, V - 24, l[0], { on: 4, now: i === 2 ? ['5@number'] : [], wait: L(4, '@reads', 0) + i * 350 }); });
    s += t.ar('M1007,310 V344', [1007, 356], { on: 4, wait: '@sends' }, NAVY, { a: 90 }) + t.duo(Z, 370, V, 'The list of chat 7', 'Goes to the model', { on: 4, now: ['4@sends'], wait: '@sends' }, '#5E86B0') + t.duo(Z, 508, V, 'Chat 8: a different person', 'Never in the same list', { on: 5, now: ['5@never'], wait: '@customer' }, RED, 0, { on: 5, wait: '@never' });
    return { s: s, dy: 4 };
  };

  // step 10: the price of the list
  S[10] = function () {
    var s = '', X = 96, W = 1088, bx = 320, u = 1.25, i;
    s += t.paper(X, 104, W, 300, 'What one call sends', NAVY, { on: 0, now: ['1@call'] }) + t.txt(X + W - 44, 138, 'The bill for the model: higher', { on: 1, wait: '@higher' }, { a: 'end', s: 'font-weight:650;fill:#8E4636' });
    s += t.txt(X + 26, 214, 'Turn 1', { on: 0, now: ['2@one'] }, B) + part(text(bx + 53 * u + 26, 214, '53 tokens', B) + text(bx + 53 * u + 170, 214, '1 message'), KP({ on: 2, wait: '@fifty' }));
    s += t.txt(X + 26, 314, 'Turn 10', { on: 0, now: ['3@ten'] }, B);
    // each block is one message. The tray of turn ten is full of old ones, and only the last block is new
    var q = 530 * u / 19, items = [{ k: 'one', t: '', w: 53 * u, h: 46, c: 'sky', f: { d: 34, r: 9 }, at: { x: bx + 53 * u / 2, y: 206, rx: -14 }, path: [[2, 'drop', L(2, '@fifty', 200), 640]], up: 80 }];
    for (i = 0; i < 19; i++) items.push({ k: 'm' + i, t: '', w: q - 5, h: 50, c: i === 18 ? 'blue' : i % 2 ? 'mint' : 'sky', f: { d: 34, r: 7 }, x: (i - 9) * q, y: 0, z: -8, up: 80, path: [[3, 'drop', L(3, '@nineteen', 0) + i * 60, 520]].concat(i === 18 ? [[4, 'hop', L(4, '@one', 0)]] : i < 10 ? [[5, 'out', L(5, '@leave', 0) + i * 50]] : []) });
    items.push({ k: 'sum', t: 'Summary', w: 5 * q, h: 50, c: 'violet', f: { d: 34, r: 9, fs: 22 }, x: -1.5 * q, y: 0, z: -8, dx: -160, path: [[5, 'slide', L(5, '@summary', 100), 700]] });
    var d = k.d3({ id: 'k10', P: { x: bx + 530 * u / 2, y: 306, rx: -14 }, W: 530 * u + 22, H: 70, g: { d: 48, r: 16, e: 5 }, items: items, cam: [2600, '50% 34%'] }); s += d.s;
    s += t.txt(bx, 368, '19 messages, about 530 tokens', { on: 3, wait: '@tokens' }, B) + t.txt(bx + 530 * u + 26, 314, 'New', { on: 4, now: ['4@new'], wait: '@new' }, B);
    s += t.duo(X, 436, 340, 'A provider bills all of it', 'Each time again', { on: 4, now: ['4@bills'], wait: '@bills' }, RED, 0, { on: 4, wait: '@each' });
    s += t.paper(468, 436, 716, 172, 'A shorter list for a long chat', '#7FA287', { on: 5, now: ['5@code'], wait: 0 }) + t.ok(498, 526, { on: 5, wait: '@leave' }) + t.txt(524, 534, 'Leave out old messages', { on: 5, wait: '@leave' }) + t.ok(498, 574, { on: 5, wait: '@summary' }) + t.txt(524, 582, 'Summary: “Sam. Card bill, due on the 20th.”', { on: 5, wait: '@summary' });
    s += t.note(1184, 634, 'Measured with qwen3.5:4b', { on: 2, wait: '@test' }, 'end');
    return { s: s, dy: 2, go: d.go };
  };
})();
