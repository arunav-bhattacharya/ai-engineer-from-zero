/* Steps 1 to 9: the question in the issue, the party shop (one time), the tokenizer, its list, three languages. */
(function () {
  var k = KIT, S = k.S, t = k.t1, h = k.work, d = k.dn, KP = h.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, W = 'idempotency'.split('');

  // step 2: the new button, the question on GitHub, the price page, the first guess
  S[2] = function () {
    var s = '', X = 250, w = 372, R = 676, rw = 508;
    s += h.who('Alice', 158, 470, 1.6, { on: 0, now: ['1@alice', '4@alice'] });
    s += h.win(X, 112, w, 300, 'Ticket 101', 'chat', { on: 0, now: ['1@app', '1@tickets'] }) + ['I paid my bill on Monday,', 'but the app says that', 'it is late.'].map(function (q, i) { return h.txt(X + 24, 206 + i * 34, q, { on: 0 }); }).join('');
    s += part('<rect class="hl" x="' + (X + 18) + '" y="326" width="220" height="62" rx="14"/><rect x="' + (X + 24) + '" y="332" width="208" height="50" rx="10" fill="' + NAVY + '"/>' + text(X + 128, 365.2, 'Summarize', { a: 'middle', s: 'fill:#fff;font-weight:650' }), KP({ on: 2, now: ['2@button'], wait: '@button' }));
    s += h.ar('M' + (X + 128) + ',392 V448', [X + 128, 460], { on: 2, now: ['2@sends'], wait: '@sends' }, NAVY, { a: 90 }) + h.net(X + 128, 512, .62, 'm1', { on: 2, now: ['2@model'], wait: '@language' }, 'Language model');
    s += h.issue(R, 106, rw, 142, 'What do 1 million clicks cost?', 88, { on: 3, now: ['3@github', '3@asks'], wait: '@github' }, { repo: 'ticket-app / web', by: 'by the team lead' });
    s += h.win(R, 270, rw, 116, 'Price page of the model', 'data', { on: 4, now: ['4@price'], wait: '@price' }) + h.row(R, 354, rw, '1 million tokens', '$1', { on: 4, now: ['6@tokens'], wait: '@one' });
    s += d.duo(R, 412, rw, 'First guess: $100', '1 million tickets, 100 words in each', { on: 5, now: ['5@guess'], wait: '@one' }, '#C79C8C');
    s += h.no(R + rw - 32, 446, { on: 6, wait: '@not' }) + h.tag('How many tokens?', R + 118, 560, { on: 6, now: ['6@many'], wait: '@many' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m1', mv, [L(2, '@model', 0)]); } } };
  };

  // step 3: the order
  S[3] = function () {
    var s = '', X = 660, w = 540, w2 = L(2, '@happy', 0);
    s += t.home({ on: 1, wait: 0 }) + t.alice({ on: 1, now: ['1@alice'], wait: 0 }) + t.cAlice({ on: 1, now: ['1@alice'], wait: 150 });
    s += part(k.win(X, 112, w, 434, 'Party shop', 'serve', '#F1EDF5'), { on: 1, cls: 'keep', wait: '@shop' }) + part(text(X + 28, 206, 'Text of the banner'), { on: 1, cls: 'keep', wait: '@shop+200' });
    s += part('<rect x="' + (X + 28) + '" y="224" width="' + (w - 56) + '" height="56" rx="9" fill="#fff" stroke="#8793AC" stroke-width="1.5"/>', { on: 1, cls: 'keep', wait: '@shop+200' });
    s += t.tiles(X + 40, 252, ['HAPPY', 'BIRTHDAY', 'APARAJITA'], { n: 1, w: 146, g: 11 }).map(function (c, i) { return part('<rect class="hl" x="' + c.x + '" y="231" width="146" height="42" rx="7"/>' + text(c.cx, 260.4, ['HAPPY', 'BIRTHDAY', 'APARAJITA'][i], { a: 'middle', s: 'font-weight:650' }), { on: 2, now: ['2@types', '3@words'], cls: 'keep', wait: ['@happy', '@birthday', '@aparajita'][i] }) + part(text(c.cx, 316, i + 1, { a: 'middle', c: 'k' }), { on: 3, off: 4, cls: 'keep', wait: L(3, '@three', 0) + i * 160 }); }).join('');
    s += part(label(0, 366, '3 words, so 3 pieces?', null, { left: X + 28 }), { on: 3, now: ['3@pieces'], wait: '@expects' }) + part(k.cross(X + 322, 366), { on: 4, cls: 'keep', wait: '@not' });
    s += part('<path d="M' + (X + 28) + ',424 H' + (X + w - 28) + '" stroke="#8793AC" stroke-width="1.6" stroke-dasharray="7 7"/><g transform="translate(' + (X + 60) + ' 424) scale(1.15)"><g fill="none" stroke="#2C4273" stroke-width="2.2" stroke-linecap="round"><circle cx="-12" cy="-8" r="5"/><circle cx="-12" cy="8" r="5"/><path d="M-8,-5 L16,8 M-8,5 L16,-8"/></g></g>', { on: 5, cls: 'keep', wait: '@cuts' });
    s += part(label(0, 484, 'Cut into pieces from the stock', null, { left: X + 28 }), { on: 5, now: ['5@cuts'], wait: '@cuts' });
    return { s: s };
  };

  // step 4: the banner
  S[4] = function () {
    var s = '', c = t.C, X = 850, w = 340, N = 'APARAJITA'.split(''), row = function (y, a, b, o) { return part(k.hi(X + 14, y, w - 28) + text(X + 32, y + 8.2, a) + text(X + w - 34, y + 8.2, b, { a: 'end' }), Object.assign({ cls: 'keep' }, o)); };
    s += part(t.string(96, 790, 150), { on: 1, cls: 'keep', wait: 0 }) + part(t.flag(142, 154, 230, 'HAPPY', c.HAPPY), { on: 1, now: ['1@happy', '5@common'], wait: '@happy' }) + part(t.flag(396, 154, 340, 'BIRTHDAY', c.BIRTHDAY), { on: 2, now: ['2@birthday', '5@common'], wait: '@birthday' });
    s += part(text(257, 292, '1 piece', { a: 'middle' }), { on: 1, cls: 'keep', wait: '@one' }) + part(text(566, 292, '1 piece', { a: 'middle' }), { on: 2, cls: 'keep', wait: '@one' });
    s += part(t.string(96, 790, 360), { on: 3, cls: 'keep', wait: '@name' }) + N.map(function (q, i) { return part(t.flag(142 + i * 67, 364, 58, q, c.APARAJITA), { on: 3, now: ['3@nine', '5@rare'], wait: L(3, '@nine', 0) + i * 130 }); }).join('') + part(text(439, 502, '9 pieces', { a: 'middle' }), { on: 3, cls: 'keep', wait: L(3, '@letters', 0) });
    s += part(k.paper(X, 112, w, 316, 'Receipt', NAVY), { on: 1, cls: 'keep', wait: '@piece' }) + row(202, 'HAPPY', '1', { on: 1, wait: '@piece+200' }) + row(250, 'BIRTHDAY', '1', { on: 2, wait: '@piece' }) + row(298, 'APARAJITA', '9', { on: 3, wait: '@letters' });
    s += part('<path class="rule" d="M' + (X + 26) + ',334 H' + (X + w - 26) + '"/>', { on: 4, cls: 'keep', wait: '@together' }) + row(374, 'Pieces', '11', { on: 4, now: ['4@eleven'], wait: '@eleven' });
    s += part(label(0, 582, 'Common word: one piece', null, { left: 96 }), { on: 5, now: ['5@common'], wait: '@common' }) + part(label(0, 582, 'Rare word: many pieces', null, { left: 452 }), { on: 5, now: ['5@rare'], wait: '@rare' });
    return { s: s };
  };

  // the item numbers of the pieces: each letter has its own number, so A is the same number four times
  var ITEM = { HAPPY: 1042, BIRTHDAY: 1187, A: 2001, P: 2016, R: 2018, J: 2010, I: 2009, T: 2020 }, ORDER = ['HAPPY', 'BIRTHDAY'].concat('APARAJITA'.split('')).map(function (q) { return ITEM[q]; });

  // step 5: the packer
  S[5] = function () {
    var s = '', X = 900, w = 290, t4 = L(4, '@bag', 0), t5 = L(4, '@after', 500), b = t.H(-26, 48, 68);
    s += t.room({ on: 1, wait: 0 }) + t.table({ on: 1, now: ['4@parcel'], wait: 100 }) + t.filled(1, { on: 4, off: 5, wait: t4 + 1000 }) + t.filled(2, { on: 4, off: 5, wait: t4 + 2150 }) + t.filled(3, { on: 4, wait: t4 + 3300 }) + t.packer({ on: 1, now: ['1@packer', '4@packer', '5@packer'], wait: '@packer' }) + t.cPacker({ on: 1, now: ['1@packer', '4@packer', '5@packer'], wait: '@packer' });
    s += part(k.paper(X, 104, w, 510, 'Order', NAVY), { on: 1, cls: 'keep', wait: '@order' }) + ORDER.map(function (q, i) { return part(k.hi(X + 14, 190 + i * 38, w - 28) + text(X + 34, 198.2 + i * 38, 'Item ' + q), { on: 2, now: ['2@packer', '5@numbers'], cls: 'keep', wait: L(2, '@number', 0) + i * 90 }); }).join('');
    s += part(label(0, 118, 'Closed bags with a number', [b[0] + 30, b[1] + 16], { left: 500, from: [590, 138] }), { on: 3, now: ['3@bags'], wait: '@closed' });
    s += t.bag('p4', { on: 4, now: [], wait: 0 }) + t.cParcel({ on: 4, off: 5, now: ['4@parcel'], wait: '@parcel' });
    s += part(label(0, 612, 'How many letters A?', null, { left: 516 }), { on: 5, off: '5@cannot', now: ['5@many'], wait: '@how' }) + part(label(0, 612, 'Letters A: he cannot say', null, { left: 516 }), { on: 5, now: ['5@cannot'], wait: '@cannot' });
    return { s: s, go: { 4: function (mv) { t.pack('p4', mv, [t4, t4 + 1150, t4 + 2300]); }, 5: function () { k.fly('p4', false, [[0, [0, 0], 0]]); } } };
  };


  // step 6: one sentence of a ticket. Each real part gets its place
  S[6] = function () {
    var s = '', X = 96, w = 142, g = 15, T = ['Please', 'refund', 'the', 'charge', 'back', 'today', '.'], ID = [8256, 18376, 290, 8363, 2205, 4044, 13], cx = function (i) { return X + w / 2 + i * (w + g); }, Y = 322, Z = 410;
    s += h.win(X, 112, 480, 118, 'Ticket', 'chat', { on: 0, now: ['1@ticket', '4@sentence'] }) + h.txt(X + 24, 205, 'Please refund the chargeback today.', { on: 0 });
    s += h.ar('M590,171 H646', [658, 171], { on: 2, now: ['2@cuts'], wait: '@cuts' }) + h.block(668, 132, 220, 78, 'Tokenizer', '#DCE5F4', '#8DA3C4', { on: 2, now: ['2@tokenizer'], wait: '@tokenizer' }, 'code') + h.tag('Like the order page', 1040, 171, { on: 2, now: ['2@order'], wait: '@order' });
    s += h.ar('M778,216 V276', [778, 288], { on: 3, wait: 0 }, NAVY, { a: 90 });
    var v = k.studio, TL = { rx: -17, ry: 0 }, BH = 60, YB = 336, ps = function (i, more) { return Object.assign({ x: cx(i), y: YB, z: 0 }, TL, more); }, one1 = function (i, more) { return ps(i, Object.assign({ x: X + 544 + (i - 3) * w }, more)); };
    s += v.scene(T.map(function (q, i) { return v.solid('g6s' + i, q, w, BH, 'sky', { d: 40, fs: 24 }) + v.solid('g6b' + i, q, w, BH, 'blue', { d: 40, fs: 24 }) + v.solid('g6n' + i, ID[i], w, BH, 'violet', { d: 40, fs: 24 }); }).join(''), { on: 2, wait: '@cuts' }, 'g6c', [2600, '50% 46%']);
    s += T.map(function (q, i) { return h.txt(cx(i), 402, q, { on: 7, wait: L(7, '@number', 0) + i * 110 }, { a: 'middle', c: 'k' }); }).join('');
    s += h.tag('1 token', cx(0) + 60, 257, { on: 3, off: 4, now: ['3@token'], wait: '@token' });
    s += h.txt(X, 280, '5 words', { on: 4, wait: '@five' }, B) + h.txt(X + 110, 280, '7 tokens', { on: 4, wait: '@seven' }, B);
    s += h.ltag('Token ID, like the item number', X, 452, { on: 7, now: ['7@id'], wait: '@id' });
    s += h.net(cx(3), 552, .68, 'm5', { on: 8, now: ['8@model'], wait: '@model' }, 0) + h.ar('M' + cx(3) + ',418 V484', [cx(3), 496], { on: 8, now: ['8@gets'], wait: '@gets' }, NAVY, { a: 90 }) + h.ltag('Model, like the packer', cx(3) + 86, 552, { on: 8, now: ['8@packer'], wait: '@packer' });
    s += part(t.small(X, 634, 'Real pieces and numbers: o200k_base, a tokenizer of OpenAI'), { on: 4, cls: 'keep', wait: '@sentence' });
    var none = { x: 0, y: 0, o: 0 }, LIT = { 3: [0], 4: [0, 1, 2, 3, 4, 5, 6], 5: [1], 6: [3, 4, 6] };
    // where each block is when sentence n has ended. The blue ones are the tokens that the voice names
    function rest(n) { T.forEach(function (q, i) { var b = (LIT[n] || []).indexOf(i) >= 0; v.move('g6s' + i, false, [[0, n >= 2 && n < 7 && !b ? ps(i) : none]]); v.move('g6b' + i, false, [[0, b ? ps(i, { y: YB - 4, z: 20 }) : none]]); v.move('g6n' + i, false, [[0, n >= 7 ? ps(i) : none]]); }); }
    function hop(mv, n, i, a) { if (!mv) return; var p = ps(i), up = ps(i, { y: YB - 26, z: 60 }), e = ps(i, { y: YB - 4, z: 20 }), way = [[0, p], [a, p, v.OUT], [a + 260, up, v.IO], [a + 640, e]]; v.move('g6s' + i, true, way); v.tint('g6s' + i, 'g6b' + i, way, a + 60, 200); }
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@cuts', 300), c = Math.max(a + 900, L(2, '@pieces', -100)); T.forEach(function (q, i) { v.move('g6s' + i, true, [[0, one1(i, { x: one1(i).x + 300, z: 90, o: 0 })], [a, one1(i, { x: one1(i).x + 300, z: 90, o: 0 }), v.OUT], [a + 640, one1(i)], [c, one1(i), v.OUT], [c + 240, ps(i, { y: YB - 12, rz: (i - 3) * .9 }), v.IO], [c + 600, ps(i)]]); }); },
      3: function (mv) { rest(3); hop(mv, 3, 0, L(3, '@piece', 0)); },
      4: function (mv) { rest(4); T.forEach(function (q, i) { hop(mv, 4, i, L(4, '@seven', 0) - 300 + i * 110); }); },
      5: function (mv) { rest(5); hop(mv, 5, 1, L(5, '@refund', 0)); },
      6: function (mv) { rest(6); hop(mv, 6, 3, L(6, '@chargeback', 0)); hop(mv, 6, 4, L(6, '@chargeback', 0) + 180); hop(mv, 6, 6, L(6, '@period', 0)); },
      // each block turns over: the word goes away, and its number stands there
      7: function (mv) { rest(7); if (!mv) return; T.forEach(function (q, i) { var a = L(7, '@number', 0) - 200 + i * 110; v.move('g6s' + i, true, [[0, ps(i)], [a, ps(i), v.IN], [a + 260, ps(i, { rx: 72, z: 30 })], [a + 290, ps(i, { rx: 80, z: 30, o: 0 })]]); v.move('g6n' + i, true, [[0, ps(i, { rx: -96, z: 30, o: 0 })], [a + 240, ps(i, { rx: -96, z: 30, o: 0 })], [a + 270, ps(i, { rx: -90, z: 30 }), v.OUT], [a + 640, ps(i)]]); }); },
      8: function (mv) { rest(8); if (!mv) return; k.pulse('m5', mv, [L(8, '@numbers', 0)]); T.forEach(function (q, i) { var a = L(8, '@numbers', 0) - 250 + Math.abs(i - 3) * 70; v.move('g6n' + i, true, [[0, ps(i)], [a, ps(i), v.IO], [a + 260, ps(i, { y: YB + 10, z: 30 }), v.IO], [a + 620, ps(i)]]); }); }
    } };
  };

  // step 7: the letters that the model never gets
  S[7] = function () {
    var s = '', X = 622, P3 = [['id', 2, 1211], ['empot', 5, 189183], ['ency', 4, 2799]], at = X, i;
    s += h.phone(96, 104, 440, { on: 0, now: ['2@asks'] }, { h: 322, name: 'Chat with the model' }) + h.chat(96, 104, 440, [{ me: 1, t: ['How many letters e are', 'in the word idempotency?'], o: { on: 2, wait: '@how' } }, { t: '3', o: { on: 3, now: [], wait: '@three' } }], { at: 100 }) + h.no(200, 321, { on: 4, wait: '@only' }) + h.txt(222, 329, 'The word has 2', { on: 4, wait: '@only' }, h.BAD);
    s += h.txt(96, 444, 'Asked ten times', { on: 3, wait: '@ten' }, B); for (i = 0; i < 10; i++) s += part('<rect class="card" x="' + (96 + i * 47) + '" y="454" width="41" height="42" rx="7"/>' + text(116.5 + i * 47, 483.4, '3', { a: 'middle' }), KP({ on: 3, now: [], wait: L(3, '@ten', 0) + i * 100 }));
    s += t.tiles(X, 150, W).map(function (c, i) { return part(c.s, { on: 2, now: i === 2 || i === 7 ? ['4@two'] : [], wait: L(2, '@idempotency', 0) + i * 45 }); }).join('');
    P3.forEach(function (q, i) {
      var w = q[1] * 50 - 6, c = at + w / 2; at += w + 6;
      s += part('<path d="M' + (c - w / 2 + 4) + ',182 v9 H' + (c + w / 2 - 4) + ' v-9" fill="none" stroke="#8793AC" stroke-width="1.8"/>' + arrow('M' + c + ',192 V218', [c, 230], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: L(5, '@cuts', 0) + i * 160 });
      s += part('<rect class="card" x="' + (c - w / 2) + '" y="236" width="' + w + '" height="48" rx="8"/>' + text(c, 268.4, q[0], { a: 'middle' }), { on: 5, now: ['5@pieces'], wait: L(5, '@three', 0) + i * 160 });
      s += part('<path d="M' + c + ',286 V313" stroke="#8793AC" stroke-width="1.6"/><rect class="card" x="' + (c - (i ? w / 2 : 47)) + '" y="314" width="' + (i ? w : 94) + '" height="48" rx="8"/>' + text(c, 346.4, q[2], { a: 'middle' }), { on: 5, now: ['5@numbers'], wait: L(5, '@numbers', 0) + i * 160 });
    });
    s += h.net(894, 440, .56, 'm6', { on: 5, now: ['5@model'], wait: '@model' }, 0) + h.ar('M894,366 V382', [894, 394], { on: 5, now: ['5@gets'], wait: '@gets' }, NAVY, { a: 90 }) + h.ltag('Gets no letters', 966, 440, { on: 5, now: ['5@letters'], wait: '@letters' });
    s += h.term(96, 512, 560, 114, 'Python', { on: 6, now: ['6@code'], wait: '@code' }) + h.cmd(108, 570, 536, '&gt;&gt;&gt; "idempotency".count("e")', { on: 6, now: ['6@line'], wait: '@line' }) + h.cmd(108, 604, 536, '2', { on: 6, now: ['6@right'], wait: '@right' });
    s += d.duo(690, 522, 494, 'Exact work belongs in code', 'Letters, digits, check numbers', { on: 7, now: ['7@code'], wait: '@code' }, '#7FA487', { wait: '@letters' });
    s += part(t.small(1184, 646, 'Pieces: o200k_base. Answers: qwen3.5:4b on a laptop', 'end'), { on: 5, cls: 'keep', wait: '@cuts' });
    return { s: s, dy: -6 };
  };

  // step 8: join the pair that comes most often
  S[8] = function () {
    var s = '', X = 96, PX = 770, pw = 414, y1 = 196, y2 = 268, y3 = 340, y4 = 412, one = t.one, n = function (y, c, o) { return part(text(X + 520, y + 8.4, c, { c: 'k' }), Object.assign({ cls: 'keep' }, o)); }, up = { on: 0, off: 3 };
    s += part(t.tok(X, 150, ['refund']).map(function (q) { return q.s; }).join(''), Object.assign({ now: ['1@common'] }, up)) + part(text(X + 130, 158.4, 'one token'), KP(up)) + part(t.tok(X, 214, ['charge', 'back']).map(function (q) { return q.s; }).join(''), Object.assign({ now: ['1@chargeback'] }, up)) + part(text(X + 230, 222.4, 'two tokens'), KP(up)) + h.ltag('Who decides?', X, 290, Object.assign({ now: ['1@who'] }, up));
    s += part([0, 1, 2, 3].map(function (i) { return k.page(560 + i * 50, 196 + i * 14, 1.7); }).join('') + label(0, 330, 'A very large amount of text', null, { left: 500 }), { on: 2, off: 3, now: ['2@text'], wait: '@very' }) + h.ar('M770,220 H890', [902, 220], { on: 2, off: 3, now: ['2@learns'], wait: '@learns' }) + h.block(912, 182, 230, 76, 'Tokenizer', '#DCE5F4', '#8DA3C4', { on: 2, off: 3, now: ['2@tokenizer'], wait: '@tokenizer' }, 'code');
    s += h.txt(X, 146, 'A small text, in letters', { on: 3, wait: 0 }, B) + n(137.6, 'How often', { on: 4, wait: '@small' });
    var v = k.studio, bw = 45, st = 50, TL = { rx: -15, ry: 0 }, at = function (i, len, y, more) { return Object.assign({ x: X + bw / 2 + i * st + (len - 1) * st / 2, y: y, z: 0 }, TL, more); }, sz = function (len) { return bw + (len - 1) * st; };
    var ONE = [['l', 0, 1, 3, 4], ['a', 1, 1, 3, 4], ['t', 2, 1, 3, 5], ['e', 3, 1, 3, 6], ['la', 0, 2, 4, 5], ['lat', 0, 3, 5, 6], ['late', 0, 4, 6, 99]], REST = [['bill', y2], ['fee', y3], ['chargeback', y4]];      // name, place, letters, from, until
    s += v.scene(ONE.map(function (q, i) { return v.solid('g8a' + i, q[0], sz(q[2]), 46, i > 3 ? 'blue' : 'sky', { d: 26, fs: 25 }); }).join('') + REST.map(function (r, m) { return r[0].split('').map(function (c, i) { return v.solid('g8r' + m + i, c, bw, 46, m === 2 ? 'violet' : 'sky', { d: 26, fs: 25 }); }).join(''); }).join(''), { on: 3, wait: 0 }, 'g8c', [2600, '26% 42%']);
    s += n(y1, '6 times', { on: 4, wait: '@six' }) + n(y2, '4 times', { on: 4, wait: '@six+150' }) + n(y3, '2 times', { on: 4, wait: '@six+300' }) + n(y4, '1 time', { on: 4, wait: '@six+450' });
    s += h.paper(PX, 112, pw, 234, 'Joins', NAVY, { on: 4, wait: '@together' });
    [['1', 'l + a', 'la', 4, '@become', '@one'], ['2', 'la + t', 'lat', 5, '@join', '@join'], ['3', 'lat + e', 'late', 6, '@three', '@late']].forEach(function (r, i) { var y = 206 + i * 50; s += part(k.hi(PX + 12, y, pw - 24) + text(PX + 28, y + 8.2, r[0], { c: 'k' }) + text(PX + 90, y + 8.2, r[1]) + text(PX + pw - 28, y + 8.2, r[2], { a: 'end', s: h.bold }), KP({ on: r[3], now: [r[3] + r[5]], wait: r[4] })); });
    s += h.tag('Common word: 1 piece', PX + 150, 392, { on: 6, now: ['6@piece'], wait: '@piece' }) + h.tag('Rare word: many pieces', PX + 156, 446, { on: 7, now: ['7@small'], wait: '@small' });
    s += d.duo(X, 500, 1088, 'This method is byte pair encoding (BPE)', 'Byte: one small unit of text. Pair: two neighbors.', { on: 8, now: ['8@encoding'], wait: 0 }, NAVY, { wait: '@unit' });
    var none = { x: 0, y: 0, o: 0 }, pl = function (i) { var q = ONE[i]; return at(q[1], q[2], y1); };
    function rest(n) { ONE.forEach(function (q, i) { v.move('g8a' + i, false, [[0, n >= q[3] && n < q[4] ? pl(i) : none]]); }); REST.forEach(function (r, m) { r[0].split('').forEach(function (c, i) { v.move('g8r' + m + i, false, [[0, n >= 3 ? at(i, 1, r[1]) : none]]); }); }); }
    // block b slides to block a, and the two become block c
    function join(mv, a, b, c, w) { if (!mv) return; var p = pl(b), q = Object.assign({}, p, { x: p.x - 5 }), e = pl(c), gone = function (p) { return Object.assign({}, p, { o: 0 }); };
      v.move('g8a' + b, true, [[0, p], [w, p, v.IO], [w + 200, Object.assign({}, p, { x: p.x + 7, z: 20 }), v.IN], [w + 440, q], [w + 500, gone(q)]]); v.move('g8a' + a, true, [[0, pl(a)], [w + 440, pl(a)], [w + 500, gone(pl(a))]]);
      v.move('g8a' + c, true, [[0, gone(e)], [w + 420, gone(e)], [w + 470, e, v.OUT], [w + 640, Object.assign({}, e, { y: e.y - 12, z: 40 }), v.IO], [w + 960, e]]); }
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@single', 200); [0, 1, 2, 3].forEach(function (i) { v.move('g8a' + i, true, v.drop(pl(i), a + i * 60, 520, 90)); }); REST.forEach(function (r, m) { r[0].split('').forEach(function (c, i) { v.move('g8r' + m + i, true, v.drop(at(i, 1, r[1]), a + 150 + m * 130 + i * 45, 520, 90)); }); }); },
      4: function (mv) { rest(4); join(mv, 0, 1, 4, L(4, '@become', 0)); }, 5: function (mv) { rest(5); join(mv, 4, 2, 5, L(5, '@join', 0)); }, 6: function (mv) { rest(6); join(mv, 5, 3, 6, Math.max(0, L(6, '@late', 500))); },
      7: function (mv) { rest(7); if (mv) REST[2][0].split('').forEach(function (c, i) { var p = at(i, 1, y4), a = L(7, '@small', 0) - 500 + i * 50; v.move('g8r2' + i, true, [[0, p], [Math.max(10, a), p, v.OUT], [Math.max(10, a) + 220, Object.assign({}, p, { y: p.y - 14, z: 30 }), v.IO], [Math.max(10, a) + 560, p]]); }); },
      8: function () { rest(8); }
    } };
  };

  // step 9: the list, and two models with two lists
  S[9] = function () {
    var s = '', X = 96, w = 420, R = 580, V = [['a', '64', 3, '@single'], ['&#160;the', '290', 1, '@list'], ['&#160;refund', '18376', 1, '@list'], ['&#160;charge', '8363', 1, '@list'], ['back', '2205', 1, '@list']];
    s += h.paper(X, 112, w, 486, 'Vocabulary', NAVY, { on: 0, now: ['1@vocabulary'] }) + h.txt(X + 28, 214, 'Piece', { on: 0 }, { c: 'k' }) + h.txt(X + w - 28, 214, 'Token ID', { on: 0 }, { a: 'end', c: 'k' });
    V.forEach(function (r, i) { var y = 262 + i * 52; s += part(k.hi(X + 14, y, w - 28) + text(X + 30, y + 8.2, r[0].replace('&#160;', '')) + text(X + w - 30, y + 8.2, r[1], { a: 'end', s: h.bold }), KP({ on: r[2] === 3 ? 1 : 1, now: r[2] === 3 ? ['3@single'] : [], wait: L(1, '@list', 0) + i * 150 })); });
    s += part(k.hi(X + 14, 546, w - 28) + text(X + 30, 554.2, 'All pieces') + text(X + w - 30, 554.2, 'about 200,000', { a: 'end', s: h.bold }), KP({ on: 2, now: ['2@hundred'], wait: '@about' }));
    s += h.txt(R, 146, 'A rare word needs more pieces', { on: 3, wait: '@rare' }, B) + part(t.tok(R, 190, ['Apar', 'aj', 'ita']).map(function (q) { return q.s; }).join(''), { on: 3, now: ['3@more'], wait: '@rare' });
    s += h.txt(R, 268, 'Each model family has its own list', { on: 4, wait: '@each' }, B);
    s += h.win(R, 368, 236, 140, 'Ticket 103', 'chat', { on: 5, now: ['5@ticket'], wait: '@same' }) + h.txt(R + 24, 462, 'in Bengali', { on: 5, wait: '@same' });
    [['Older list', '100,000 pieces', '647 tokens', 292, '@older'], ['Newer list', '200,000 pieces', '182 tokens', 462, '@newer']].forEach(function (r, i) { s += part('<rect class="hl" x="892" y="' + (r[3] - 6) + '" width="298" height="142" rx="14"/><rect class="sheet" x="898" y="' + r[3] + '" width="286" height="130" rx="11"/>' + text(922, r[3] + 38, r[0], B) + text(922, r[3] + 72, r[1], { c: 'k' }), KP({ on: 4, now: ['4@own'], wait: i ? '@list+300' : '@list' })) + h.txt(922, r[3] + 108, r[2], { on: 5, wait: r[4] }, i ? h.G : h.BAD) + h.ar('M826,' + (424 + i * 28) + ' C862,' + (424 + i * 28) + ' 850,' + (r[3] + 65) + ' 880,' + (r[3] + 65), [892, r[3] + 65], { on: 5, now: ['5' + r[4]], wait: r[4] }); });
    s += part(t.small(1184, 628, 'Real counts: cl100k_base and o200k_base of OpenAI', 'end'), { on: 5, cls: 'keep', wait: '@older' });
    return { s: s };
  };

  // step 10: three languages
  S[10] = function () {
    var s = '', Y = [260, 366, 472], N = [['English', 'Your bill is due on Friday.', 7, 7], ['Hindi', 'आपका बिल शुक्रवार को देय है।', 29, 9], ['Bengali', 'আপনার বিল শুক্রবার দিতে হবে।', 35, 7]], w1 = ['@english', '@hindi', '@bengali'], w2 = ['@seven', '@twentynine', '@thirtyfive'], Z = 330 / 35, bx = 476, cx = 900, sb = [2, 3, 3];
    N.forEach(function (r, i) {
      s += part(text(96, Y[i] - 10, r[0], B) + text(96, Y[i] + 24, r[1]), { on: i ? 3 : 0, cls: 'keep', wait: i ? w1[i] : 0 });
      s += part('<rect class="bar" x="' + bx + '" y="' + (Y[i] - 17) + '" width="' + r[2] * Z + '" height="34" rx="6"/>' + text(bx + r[2] * Z + 12, Y[i] + 8.2, r[2]), { on: sb[i], now: [sb[i] + (i ? '@' + (i === 1 ? 'hindi' : 'bengali') : '@seven')], wait: w1[i] });
      s += part('<rect class="bar" x="' + cx + '" y="' + (Y[i] - 17) + '" width="' + r[3] * Z + '" height="34" rx="6"/>' + text(cx + r[3] * Z + 12, Y[i] + 8.2, r[3]), { on: 5, now: ['5@seven'], wait: L(5, '@seven', 0) + i * 350 });
    });
    s += part(text(bx, 160, 'Older tokenizer', B) + text(bx, 192, 'about 100,000 pieces', { c: 'k' }), { on: 2, cls: 'keep', wait: '@older' }) + part(text(cx, 160, 'Newer tokenizer', B) + text(cx, 192, 'about 200,000 pieces', { c: 'k' }), { on: 5, cls: 'keep', wait: '@newer' });
    s += part(label(0, 574, 'Old text: mostly English', null, { left: 96 }), { on: 4, now: ['4@english'], wait: '@old' }) + part(arrow('M392,574 H436', [448, 574], NAVY) + label(0, 574, 'Very small pieces for others', null, { left: 460 }), { on: 4, now: ['4@small'], cls: 'draw', wait: '@other' }) + part(label(0, 574, 'Measure each one', null, { left: cx }), { on: 6, now: ['6@measure'], wait: '@measure' });
    return { s: s };
  };

})();
