/* Steps 1 to 8: the empty screen, the supermarket, the stream and its events. */
(function () {
  var S = KIT.S, k = KIT, t = k.s3, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, M = t.M, H = t.H;
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var sheet = function (x, y, w, h) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; };

  // step 1: six seconds with an empty screen
  S[1] = function () {
    var s = '', i, R = { x: 950, y: 292, f: 1.06 }, X = 752;
    s += k.person('Daniel', 166, 520, 1.62, { on: 0, now: ['1@daniel'] }, { pose: 'phone' });
    s += t.thing('WorkRoom', R, 0, 0, { on: 1, wait: '@first' }) + part(draw('Paint', R.x, R.y, R.f, { p: .42, c: '#CCE0E0' }), KP({ on: 1, wait: '@paint' })) + t.thing('PaintCan', R, -20, 26, { on: 1, wait: '@paint' }, { c: '#8DB4B4' });
    s += part(label(950, 416, "The baby's room"), { on: 1, now: ['1@room'], wait: '@room' });
    var c = at(R, 20, -16); s += k.solid(draw('Cot', c[0], c[1], R.f, {}), { on: 2, now: ['2@baby'], wait: '@night' }, k.halo(c[0], c[1], 48, 24));
    s += t.chat(290, 112, 390, { on: 2, wait: 200 }, { on: 2, wait: '@steps' }, function (n) { return { on: 4, now: ['4@answer'], wait: '@full' }; });
    s += t.dash(330, 330, 310, 64, 'Nothing yet', { on: 3, off: '4@full', wait: '@empty' });
    s += part(text(X, 486, 'Time', B), KP({ on: 3, wait: '@screen' }));
    for (i = 0; i < 6; i++) s += t.dash(X + i * 72, 506, 60, 56, '', { on: 3, wait: '@screen' }) + part('<rect x="' + (X - 1 + i * 72) + '" y="505" width="62" height="58" rx="10" fill="' + NAVY + '"/><text x="' + (X + 30 + i * 72) + '" y="542" text-anchor="middle" style="font-weight:650;fill:#fff">' + (i + 1) + '</text>', KP({ on: 3, wait: L(3, '@empty') + i * 260 }));
    s += t.note(X, 592, 'seconds. Real run, the text is shortened', { on: 4, wait: '@seconds' });
    s += part(label(0, 632 - 4, 'What did the app do?', null, { left: X }), { on: 5, now: ['5@what'], wait: '@what' });
    return { s: s, dy: -4 };
  };

  // step 2: the model writes tokens, the app waits for the last one
  S[2] = function () {
    var s = '', i, W = ['Clear', 'the', 'space', 'Remove', 'all', 'furniture', 'and', 'decorations', 'to', 'create'], a = k.words(318, 178, W.slice(0, 5)), b = k.words(318, 234, W.slice(5, 9)), T = a.concat(b), X = 318;
    s += t.model(178, 200, .92, 'n2', { on: 0, now: ['1@model', '2@model'] }, 'Model');
    s += part(arrow('M268,200 H292', [306, 200], NAVY), { on: 2, cls: 'draw keep', wait: '@writes' });
    T.forEach(function (q, j) { s += part(q.s, KP({ on: 2, now: j < 5 ? ['5@first'] : [], wait: L(2, '@small') + j * 230 })); });
    s += part(label(0, 296, 'Each piece is a token', null, { left: X }), { on: 2, now: ['2@token'], off: '5@but', wait: '@token' });
    s += part(label(0, 296, 'The app waits for the last one', null, { left: X }), { on: 5, now: ['5@waited'], wait: '@waited' });
    s += part(k.win(850, 118, 330, 208, 'Chat app') + k.msg(0, 180, ['How do I paint a wall?'], { right: 1166 }).s, KP({ on: 0 })) + t.dash(872, 246, 286, 58, 'Nothing yet', { on: 0 });
    s += part('<path d="M776,210 H812" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="6 6"/>', KP({ on: 5, wait: '@but' })) + t.mark(828, 210, 'bad', { on: 5, wait: '@but' });
    s += part(text(85, 412, 'The full answer', B), KP({ on: 3, wait: '@computer' }));
    for (i = 0; i < 6; i++) s += part('<rect x="' + (85 + i * 184) + '" y="436" width="172" height="62" rx="10" fill="' + (i ? '#DCE5F4' : NAVY) + '" stroke="' + (i ? '#8DA3C4' : NAVY) + '" stroke-width="1.4"/><text x="' + (171 + i * 184) + '" y="475" text-anchor="middle" style="fill:' + (i ? '#1F2A44' : '#fff') + ';font-weight:' + (i ? 560 : 650) + '">50 tokens</text>', KP(i ? { on: 4, wait: L(4, '@answer') + i * 200 } : { on: 3, wait: '@fifty' })) + part(text(171 + i * 184, 532, 'second ' + (i + 1), { a: 'middle', c: 'k' }), KP(i ? { on: 4, wait: L(4, '@answer') + i * 200 } : { on: 3, wait: '@second' }));
    s += part(label(0, 584, 'About 300 tokens: about 6 seconds', null, { left: 85 }), { on: 4, now: ['4@six'], wait: '@needs' }) + t.note(1177, 592, 'Rounded values of a real run', { on: 4, wait: '@needs' }, 'end');
    s += part(label(0, 372 - 4, 'Blocking call', null, { right: 1180 }), { on: 6, now: ['6@blocking'], wait: '@blocking' });
    return { s: s, go: { 1: function (mv) { k.pulse('n2', mv, [300, 1600]); }, 2: function (mv) { k.pulse('n2', mv, [L(2, '@small'), L(2, '@small') + 1200]); } } };
  };

  // the two places of the story
  var shop = function (o) { return t.thing('Market', M, 0, 0, o); }, home = function (o, l) { return t.thing('HomeKitchen', H, 0, 0, o) + part(draw('FridgeList', H.x, H.y, H.f), KP(l || o)); };
  t.shop = shop; t.home = home;
  // step 3: the list on the fridge
  S[3] = function () {
    var fr = at(H, 83, 38, 60), s = shop({ on: 0 }) + home({ on: 2, wait: '@list' }, { on: 2, wait: '@list' });
    s += t.cart({ on: 0 }, [['flour', { on: 5, wait: '@takes' }, 'g3a'], ['sugar', { on: 6, wait: '@takes' }, 'g3b']]);
    s += t.daniel({ on: 0, now: ['1@daniel', '2@he', '5@he', '6@he'] }) + part(label(0, 588, 'Daniel', at(M, -34, -36, -3), { left: 128 }), { on: 0, now: ['1@daniel', '2@he'] });
    s += part(label(0, 140, 'Shopping list', fr, { right: 1190, from: [fr[0] + 14, 160] }), { on: 2, now: ['2@list'], wait: '@list' });
    s += t.wife({ on: 3, now: ['3@wife', '4@she', '5@she', '6@she'], wait: '@wife' }) + part(label(0, 588, 'His wife', at(H, 52, -4, -3), { left: 1010 }), { on: 3, now: ['3@wife'], wait: '@wife' });
    s += part(label(645, 588, 'Voice message: all at the end'), { on: 3, now: ['3@message'], off: '4@but', wait: '@message' });
    s += part(label(645, 588, 'On the phone: one by one'), { on: 4, now: ['4@phone'], wait: '@phone' });
    var word = function (w, o) { return part(label(663, 250, w), o); }, way = function (o) { return part(arrow('M738,300 H602', [588, 300], NAVY, { a: 180 }), Object.assign({ cls: 'draw keep' }, o)); };
    s += part('<rect class="sheet" x="603" y="222" width="120" height="50" rx="14" style="fill:#F0EDE6"/><path d="M618,236 l14,11 l-14,11 Z" fill="' + NAVY + '"/><path d="M645,242 v10 M654,236 v22 M663,240 v14 M672,234 v26 M681,241 v12 M690,237 v20 M699,242 v10" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>', KP({ on: 3, off: '4@but', wait: '@message' })) + way({ on: 3, off: '4@but', wait: '@sends' }) + way({ on: 4, wait: '@reads' });
    s += word('Flour', { on: 5, off: 6, now: ['5@flour'], wait: '@flour' }) + word('Sugar', { on: 6, off: '6@while', now: ['6@sugar'], wait: '@sugar' }) + word('Salt', { on: 6, now: ['6@next'], wait: '@reads' });
    var f = t.from(0, -20, 50, 34), g = t.from(1, -30, 50, 58);
    return { s: s, go: { 5: function (mv) { var T = L(5, '@takes'); k.fly('g3a', mv, [[0, f, 1], [T, f, 1, 'ease-in-out'], [T + 1000, [0, 0], 1]]); }, 6: function (mv) { var T = L(6, '@takes'); k.fly('g3a', false, [[0, [0, 0], 1]]); k.fly('g3b', mv, [[0, g, 1], [T, g, 1, 'ease-in-out'], [T + 1000, [0, 0], 1]]); } } };
  };

  // step 4: each part has its place
  S[4] = function () {
    var s = part(text(206, 142, 'In the supermarket', B), KP({ on: 0 })) + part(text(800, 142, 'In the chat app', B), KP({ on: 1, wait: '@app' })), y0 = 204, st = 94;
    [['His wife, who reads the list', 'The model', 2, '@model', '@wife', 'model'], ['One thing on the list', 'One token', 3, '@token', '@thing', 'chat'], ['A voice message with the full list', 'A blocking call', 4, '@blocking', '@voice', 'serve'], ['The phone call', 'A stream', 5, '@stream', '@phone', 'serve'], ['The wait for the first thing', 'Time to first token', 6, '@time', '@wait', 'chat']].forEach(function (q, i) {
      var y = y0 + i * st, p = { on: q[2], wait: q[3], now: [q[2] + q[3]] }, x = 142, pic;
      var tick = function (a, c) { return '<rect x="' + (x - 40 + a * 21) + '" y="' + (y - 14) + '" width="16" height="28" rx="4" fill="' + c + '" stroke="#8DA3C4" stroke-width="1.2"/>'; };
      pic = i === 0 ? draw('Figure', x, y + 40, 1.02, Object.assign({ pose: 'phone' }, t.WIFE)) : i === 1 ? draw('ShopGood', x, y + 18, 2.3, { g: 'flour' }) : i === 2 ? '<rect x="' + (x - 44) + '" y="' + (y - 24) + '" width="88" height="48" rx="14" fill="#F0EDE6" stroke="#B9C1D0" stroke-width="1.4"/><path d="M' + (x - 32) + ',' + (y - 9) + ' l13,9 l-13,9 Z" fill="' + NAVY + '"/><path d="M' + (x - 8) + ',' + (y - 5) + ' v10 M' + x + ',' + (y - 11) + ' v22 M' + (x + 8) + ',' + (y - 7) + ' v14 M' + (x + 16) + ',' + (y - 12) + ' v24 M' + (x + 24) + ',' + (y - 6) + ' v12 M' + (x + 32) + ',' + (y - 9) + ' v18" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : i === 3 ? draw('Figure', x, y + 40, 1.02, Object.assign({ pose: 'phone' }, k.CAST.Daniel)) : tick(0, NAVY) + tick(1, '#fff') + tick(2, '#fff') + tick(3, '#fff');
      if (i === 4) pic = '<circle cx="' + x + '" cy="' + y + '" r="27" fill="#fff" stroke="#5A6884" stroke-width="2.4"/><path d="M' + x + ',' + (y - 17) + ' V' + y + ' l10,8" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      s += part(pic, KP({ on: q[2], wait: q[4] })) + part('<rect class="hl" x="194" y="' + (y - 28) + '" width="410" height="56" rx="10"/>' + text(206, y + 8, q[0]), KP({ on: q[2], wait: q[4], now: [q[2] + q[4]] }));
      s += part(arrow('M620,' + y + ' H706', [720, y], NAVY), { on: q[2], cls: 'draw keep', wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) + 150 });
      s += part(sheet(736, y - 32, 440, 64) + k.icon(q[5], 768, y, 1.1) + text(800, y + 8, q[1], i === 3 || i === 4 || i === 2 ? B : {}), KP(p));
      if (i === 3) s += part(text(926, y + 8, 'piece by piece', { c: 'k' }), KP({ on: 5, wait: '@piece' }));
    });
    return { s: s };
  };

  // step 5: the same question as a stream
  S[5] = function () {
    var s = '', X = 560, U = 98, x = function (v) { return X + v * U; }, i, F = L(2, '@first'), n1 = L(3, '@reads'), row = function (j) { return j === 0 ? { on: 2, now: ['3@first'], wait: '@first' } : j < 4 ? { on: 3, wait: n1 + j * 500 } : { on: 4, wait: 150 + (j - 4) * 260 }; };
    s += t.chat(85, 112, 390, { on: 0 }, { on: 1, wait: '@asks' }, row);
    s += part(text(X, 142, 'The same question, two calls', B), KP({ on: 1, wait: '@question' }));
    var line = function (y, name, o) { return part(text(X, y, name, B), KP(o)); };
    s += line(204, 'Stream', { on: 1, wait: '@stream' }) + part('<rect x="' + X + '" y="222" width="' + 6 * U + '" height="46" rx="9" fill="#fff" stroke="#B9C1D0" stroke-width="1.6"/>', KP({ on: 1, wait: '@stream' }));
    s += part('<rect x="' + (X + 5) + '" y="222" width="' + (6 * U - 5) + '" height="46" rx="9" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"/>' + text(x(3), 253, 'Daniel reads', { a: 'middle' }), KP({ on: 3, wait: '@reads' }));
    s += part('<rect x="' + (X + 1) + '" y="214" width="6" height="62" rx="3" fill="' + NAVY + '"/>', KP({ on: 2, wait: '@first' })) + part(label(0, 310, 'First words: less than 0.5 seconds', null, { left: X }), { on: 2, now: ['2@less'], wait: '@less' });
    s += line(388, 'Blocking call', { on: 4, wait: 100 }) + part('<rect x="' + X + '" y="406" width="' + 6 * U + '" height="46" rx="9" fill="#F1F3F7" stroke="#B9C1D0" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(x(3), 437, 'Empty screen', { a: 'middle', c: 'k' }), KP({ on: 4, wait: 100 })) + part('<rect x="' + (x(6) - 7) + '" y="398" width="6" height="62" rx="3" fill="' + NAVY + '"/>', KP({ on: 4, wait: '@last' }));
    for (i = 0; i <= 6; i++) s += part('<path d="M' + x(i) + ',478 v8" stroke="#8793AC" stroke-width="1.6"/>' + t.small(x(i), 508, i ? String(i) : '0', 'middle'), KP({ on: 4, wait: '@seconds' }));
    s += part('<path d="M' + X + ',478 H' + x(6) + '" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 4, wait: '@seconds' })) + t.note(X, 538, 'Seconds, rounded. Real runs of a small model on our computer', { on: 4, wait: '@seconds' });
    s += part(label(0, 584, 'Same tokens, same price', null, { left: X }), { on: 5, now: ['5@price'], wait: '@number' });
    s += part(label(0, 584, 'Shorter first wait', null, { left: X + k.tw('Same tokens, same price') + 48 }), { on: 6, now: ['6@first'], wait: '@only' });
    return { s: s };
  };

  // step 6: who reads the answer
  S[6] = function () {
    var s = '', H6 = 148, Y = [112, 282, 452], O = [{ on: 2, w: '@person' }, { on: 3, w: '@program' }, { on: 4, w: '@models' }], D = [['A stream', 2, '@waits'], ['Wait for the end', 3, '@wait'], ['Show that it works', 6, '@show']];
    Y.forEach(function (y, i) { s += part(sheet(85, y, 1110, H6), KP({ on: 1, now: [O[i].on + O[i].w], wait: i * 180 })); });
    s += part(draw('Figure', 160, Y[0] + 134, 1.36, Object.assign({ pose: 'phone' }, k.CAST.Daniel)), KP({ on: 1, wait: 0 })) + part(text(250, Y[0] + 66, 'A person waits', B) + text(250, Y[0] + 100, 'and reads'), KP({ on: 2, wait: '@person' }));
    s += part(k.icon('code', 160, Y[1] + 74, 2), KP({ on: 1, wait: 180 })) + part(text(250, Y[1] + 66, 'A program', B) + text(250, Y[1] + 100, 'reads the data'), KP({ on: 3, wait: '@program' }));
    s += part('<g transform="translate(160 ' + (Y[2] + 74) + ') scale(.68)">' + k.net('n6') + '</g>', KP({ on: 1, wait: 360 })) + part(text(250, Y[2] + 66, 'A model that', B) + text(250, Y[2] + 100, 'thinks first', B), KP({ on: 4, wait: '@think' }));
    s += part(k.mono(476, Y[1] + 62, '{"steps": ["Clear') + k.mono(476, Y[1] + 98, ' the space", "Prot'), { on: 3, wait: '@half', cls: 'code' }) + t.mark(772, Y[1] + 91, 'bad', { on: 3, wait: '@use' });
    [['1. Clear the space', '@person'], ['2. Protect the floor', '@reads']].forEach(function (q, i) { s += part(text(476, Y[0] + 66 + i * 34, q[0]), KP({ on: 2, wait: q[1] })); });
    s += part('<rect x="476" y="' + (Y[2] + 34) + '" width="390" height="38" rx="8" fill="#F1F3F7" stroke="#B9C1D0" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(671, Y[2] + 61, 'Empty screen', { a: 'middle', c: 'k' }), KP({ on: 4, wait: '@empty' })) + part(text(476, Y[2] + 104, 'First word: after 26 to 61 seconds'), KP({ on: 5, wait: '@twenty' })) + t.note(476, Y[2] + 132, 'Five real runs of a small model', { on: 5, wait: '@test' });
    D.forEach(function (d, i) { s += part(arrow('M878,' + (Y[i] + 74) + ' H902', [916, Y[i] + 74], NAVY), { on: d[1], cls: 'draw keep', wait: d[2] }) + part(label(0, Y[i] + 74, d[0], null, { left: 928 }), { on: d[1], now: [d[1] + d[2]], wait: d[2] }); });
    return { s: s, go: { 4: function (mv) { k.pulse('n6', mv, [L(4, '@think'), L(4, '@think') + 1300]); } } };
  };

  // step 7: one open line with many events
  S[7] = function () {
    var s = '', y1 = 196, y2 = 306, i, ev = function (x, y, w) { return '<rect x="' + x + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="7" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>'; };
    s += [[85, 'chat', 'Chat app', '1@app'], [1005, 'serve', 'Server', '1@server']].map(function (q) { return part(sheet(q[0], 148, 190, 196) + k.icon(q[1], q[0] + 95, 220, 1.9) + text(q[0] + 95, 288, q[2], { a: 'middle', s: t.bold }), KP({ on: 0, now: [q[3]] })); }).join('');
    s += part(text(300, y1 - 40, 'Blocking call', B), KP({ on: 2, wait: '@blocking' })) + part(arrow('M996,' + y1 + ' H300', [286, y1], NAVY, { a: 180 }), { on: 2, cls: 'draw keep', wait: '@gets' }) + part('<rect class="hl" x="524" y="' + (y1 - 32) + '" width="212" height="64" rx="11"/><rect x="530" y="' + (y1 - 26) + '" width="200" height="52" rx="9" fill="#fff" stroke="#8DA3C4" stroke-width="1.6"/>' + text(630, y1 + 8, 'The full answer', { a: 'middle' }), KP({ on: 2, now: ['2@message'], wait: '@large' }));
    s += part('<rect class="hl" x="292" y="' + (y2 - 32) + '" width="678" height="64" rx="16"/><rect x="298" y="' + (y2 - 26) + '" width="666" height="52" rx="14" fill="#F6F8FC" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 3, now: ['3@open'], wait: '@line' })) + part(text(300, y2 + 60, 'Stream: the line stays open', B), KP({ on: 3, wait: '@open' }));
    for (i = 0; i < 9; i++) s += part(ev(322 + i * 70, y2, 54), KP({ on: 4, wait: L(4, '@many') + (8 - i) * 130 }));
    s += part(label(0, y2 + 52, 'One event', [699, y2 + 15], { left: 640 }), { on: 4, off: 5, now: ['4@event'], wait: '@event' });
    s += t.code(85, 402, 838, 'One event, close up', [['event: content_block_delta', 5, ['5@first'], L(5, '@first')], ['data: {"type": "content_block_delta", "index": 0,', 5, ['5@second'], L(5, '@second')], ['       "delta": {"type": "text_delta", "text": ' + k.tok.s('"Clear"') + '}}', 5, ['5@second', '6@piece'], L(5, '@second') + 120]], { on: 5, wait: 100 });
    s += part(label(0, 488, 'Type', null, { left: 942 }), { on: 5, now: ['5@type'], wait: '@type' }) + part(label(0, 536, 'Data', null, { left: 942 }), { on: 5, now: ['5@data'], wait: '@holds' }) + part(label(0, 586, 'A piece of text', null, { left: 942 }), { on: 6, now: ['6@piece'], wait: '@piece' });
    s += t.note(97, 624, 'Real event. Its data is one long row; the picture shows it in two.', { on: 5, wait: '@second' });
    s += part(label(0, 440 - 4, 'Server-sent events', null, { left: 942 }), { on: 7, now: ['7@server'], wait: '@name' });
    return { s: s };
  };

  // step 8: the real events, from the start to the end mark
  S[8] = function () {
    var s = '', x = 85, w = 400, y = [142, 274, 432, 566], E = [['message_start', 2, '@first', 72], ['content_block_delta', 3, '@events', 108], ['message_delta', 4, '@event', 108], ['message_stop', 7, '@last', 72]];
    s += t.note(760, 562, 'Real run with 311 text events. Not shown:', { on: 7, wait: '@mark' }) + t.note(760, 590, 'the start and the stop of the text block.', { on: 7, wait: '@mark' });
    E.forEach(function (e, i) {
      var o = { on: i ? e[1] : 0, now: [e[1] + e[2]], wait: i ? e[2] : 0 }, h = e[3];
      if (i === 1) s += part('<rect class="sheet pile" x="' + (x + 12) + '" y="' + (y[i] - h / 2 + 12) + '" width="' + w + '" height="' + h + '" rx="12"/><rect class="sheet pile" x="' + (x + 6) + '" y="' + (y[i] - h / 2 + 6) + '" width="' + w + '" height="' + h + '" rx="12"/>', KP({ on: 3, wait: '@events' }));
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y[i] - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet' + (i === 1 ? ' pile' : '') + '" x="' + x + '" y="' + (y[i] - h / 2) + '" width="' + w + '" height="' + h + '" rx="12"/>' + k.mono(x + 24, h > 80 ? y[i] - 10 : y[i] + 8, e[0]), KP(o));
      if (i) s += part(arrow('M' + (x + w / 2) + ',' + (y[i - 1] + E[i - 1][3] / 2 + (i === 2 ? 20 : 8)) + ' V' + (y[i] - h / 2 - 20), [x + w / 2, y[i] - h / 2 - 8], NAVY, { a: 90 }), { on: e[1], cls: 'draw keep', wait: e[2] });
    });
    s += part(k.mono(x + 24, y[1] + 28, '"text": ' + k.tok.s('"Clear"')), { on: 3, wait: '@text', cls: 'code' }) + part(k.mono(x + 24, y[2] + 28, '"stop_reason": ' + k.tok.s('"end_turn"')), { on: 4, wait: '@why', cls: 'code' });
    s += part(label(0, y[0], 'A message starts', null, { left: 560 }), { on: 2, now: ['2@starts'], wait: '@says' });
    s += part(label(0, y[1] - 28, 'About 300 events with text', null, { left: 560 }), { on: 3, now: ['3@hundred'], wait: '@hundred' });
    k.words(560, y[1] + 30, ['Clear', 'the', 'space', 'Remove', 'all', '...']).forEach(function (q, j) { s += part(q.s, KP({ on: 3, wait: L(3, '@piece') + j * 160 })); });
    s += part(sheet(560, y[2] - 54, 290, 108) + k.mono(582, y[2] - 12, 'end_turn') + text(582, y[2] + 28, 'The answer is finished'), KP({ on: 5, now: ['5@end'], wait: '@end' })) + t.mark(850, y[2] - 54, 'ok', { on: 5, wait: '@finished' });
    s += part(sheet(890, y[2] - 54, 290, 108) + k.mono(912, y[2] - 12, 'max_tokens') + text(912, y[2] + 28, 'A limit cut the answer'), KP({ on: 6, now: ['6@max'], wait: '@max' })) + t.mark(1180, y[2] - 54, 'bad', { on: 6, wait: '@cut' });
    s += part(label(0, y[3], 'The end mark', null, { left: 560 }), { on: 7, now: ['7@mark'], wait: '@mark' });
    return { s: s };
  };
})();
