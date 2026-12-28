/* Steps 1 to 8: the issue, the list on the phone, the stream and its events, the change in the server. */
(function () {
  var S = KIT.S, k = KIT, t = k.s3, w = k.work, h = k.hw, C2 = k.tokd, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, M = t.M, H = t.H;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); };
  var sheet = function (x, y, w, h) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; };

  // step 2: six seconds with an empty screen
  S[2] = function () {
    var s = '', i, PX = 88, PW = 254, X = 370, W = 412, DX = 808;
    s += w.phone(PX, 106, PW, { on: 0, now: ['1@chat'] }, { name: 'Paint shop' }) + w.chat(PX, 106, PW, [{ t: 'Ask us about paint', o: { on: 0 } }, { me: 1, t: 'How do I paint the baby’s room?', o: { on: 3, now: ['3@how'], wait: '@asks' } }, { t: ['1. Clear the space', '2. Protect the floor', '3. Mask the trim', '…'], o: { on: 4, now: ['4@full'], wait: '@full' } }]);
    s += w.who('Daniel', 994, 524, 2.2, { on: 0, now: ['1@daniel', '3@he'] });
    s += w.issue(X, 106, W, 226, 'Chat shows nothing', 23, { on: 2, now: ['2@issue'], wait: '@complaint' }, { by: 'today', repo: 'paint-shop / chat' }) + w.comment(X + 16, 236, W - 32, 'support', [['Customer: “Is it broken?”', '', { on: 2, wait: '@github' }]], { on: 2, wait: '@github' });
    for (i = 0; i < 6; i++) s += t.dash(DX + i * 64, 106, 54, 54, '', { on: 3, wait: '@asks' }) + part('<rect x="' + (DX - 1 + i * 64) + '" y="105" width="56" height="56" rx="10" fill="' + NAVY + '"/><text x="' + (DX + 27 + i * 64) + '" y="141" text-anchor="middle" style="font-weight:650;fill:#fff">' + (i + 1) + '</text>', KP({ on: 3, wait: L(3, '@how') + i * 320 }));
    s += w.note(DX, 192, 'seconds. Real run, shortened text', { on: 4, wait: '@six' });
    s += w.term(X, 358, W, 126, 'Log of the server', { on: 5, now: ['5@log'], wait: '@log' }) + w.cmd(X + 12, 444, W - 24, 'GET /chat ... 200 OK', { on: 5, wait: '@shows' }) + w.txt(X, 526, 'No error', { on: 5, now: ['5@error'], wait: '@error' }, B);
    s += w.ltag('What did the app do?', X, 590, { on: 5, now: ['5@what'], wait: '@what' });
    return { s: s, dy: 4 };
  };

  S[3] = function () {
    var s = '', i, W = ['Clear', 'the', 'space', 'Remove', 'all', 'furniture', 'and', 'decorations', 'to', 'create'], a = k.words(318, 178, W.slice(0, 5)), b = k.words(318, 234, W.slice(5, 9)), T = a.concat(b), X = 318;
    s += t.model(178, 200, .92, 'n2', { on: 0, now: ['1@model', '2@model'] }, 'Model');
    s += part(arrow('M268,200 H292', [306, 200], NAVY), { on: 2, cls: 'draw keep', wait: '@writes' });
    T.forEach(function (q, j) { s += part(q.s, KP({ on: 2, now: j < 5 ? ['5@first'] : [], wait: L(2, '@small') + j * 230 })); });
    s += part(label(0, 296, 'Each piece is a token', null, { left: X }), { on: 2, now: ['2@token'], off: '5@but', wait: '@token' });
    s += part(label(0, 296, 'The app waits for the last one', null, { left: X }), { on: 5, now: ['5@waited'], wait: '@waited' });
    s += part(k.win(850, 118, 330, 208, 'Chat app') + k.msg(0, 180, ['How do I paint the room?'], { right: 1166 }).s, KP({ on: 0 })) + t.dash(872, 246, 286, 58, 'Nothing yet', { on: 0 });
    s += part('<path d="M776,210 H812" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="6 6"/>', KP({ on: 5, wait: '@but' })) + t.mark(828, 210, 'bad', { on: 5, wait: '@but' });
    s += part(text(85, 412, 'The full answer', B), KP({ on: 3, wait: '@computer' }));
    for (i = 0; i < 6; i++) s += part('<rect x="' + (85 + i * 184) + '" y="436" width="172" height="62" rx="10" fill="' + (i ? '#DCE5F4' : NAVY) + '" stroke="' + (i ? '#8DA3C4' : NAVY) + '" stroke-width="1.4"/><text x="' + (171 + i * 184) + '" y="475" text-anchor="middle" style="fill:' + (i ? '#1F2A44' : '#fff') + ';font-weight:' + (i ? 560 : 650) + '">50 tokens</text>', KP(i ? { on: 4, wait: L(4, '@answer') + i * 200 } : { on: 3, wait: '@fifty' })) + part(text(171 + i * 184, 532, 'second ' + (i + 1), { a: 'middle', c: 'k' }), KP(i ? { on: 4, wait: L(4, '@answer') + i * 200 } : { on: 3, wait: '@second' }));
    s += part(label(0, 584, 'About 300 tokens: about 6 seconds', null, { left: 85 }), { on: 4, now: ['4@six'], wait: '@needs' }) + t.note(1177, 592, 'Rounded values of a real run', { on: 4, wait: '@needs' }, 'end');
    s += part(label(0, 372 - 4, 'Blocking call', null, { right: 1180 }), { on: 6, now: ['6@blocking'], wait: '@blocking' });
    return { s: s };
  };

  var shop = function (o) { return t.thing('Market', M, 0, 0, o); }, home = function (o) { return t.thing('HomeKitchen', H, 0, 0, o) + part(draw('FridgeList', H.x, H.y, H.f), KP(o)); };
  var way = function (o) { return part(arrow('M738,300 H602', [588, 300], NAVY, { a: 180 }), Object.assign({ cls: 'draw keep' }, o)); };

  // step 4: the list on the phone
  S[4] = function () {
    var fr = at(H, 83, 38, 60), s = shop({ on: 0 }) + home({ on: 0 });
    s += t.cart({ on: 0 }, [['flour', { on: 3, wait: '@flour' }, 'g3a'], ['sugar', { on: 3, wait: '@sugar' }, 'g3b']]);
    s += t.daniel({ on: 0, now: ['1@you', '2@you', '3@you', '4@you'] }) + part(label(0, 588, 'You', at(M, -34, -36, -3), { left: 128 }), { on: 0, now: ['1@you'] });
    s += part(label(0, 140, 'Shopping list', fr, { right: 1190, from: [fr[0] + 14, 160] }), { on: 1, now: ['1@list'], wait: '@list' });
    s += t.wife({ on: 2, now: ['2@somebody'], wait: 0 }) + part(label(0, 588, 'At home', at(H, 52, -4, -3), { left: 1010 }), { on: 2, now: ['2@home'], wait: 0 });
    s += part(label(645, 588, 'Message: all at the end'), { on: 2, now: ['2@wait'], off: '3@call', wait: '@voice' }) + part(label(645, 588, 'A call: one by one'), { on: 3, now: ['3@call'], wait: '@call' });
    s += part('<rect class="sheet" x="603" y="222" width="120" height="50" rx="14" style="fill:#F0EDE6"/><path d="M618,236 l14,11 l-14,11 Z" fill="' + NAVY + '"/><path d="M645,242 v10 M654,236 v22 M663,240 v14 M672,234 v26 M681,241 v12 M690,237 v20 M699,242 v10" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>', KP({ on: 2, off: '3@call', wait: '@voice' })) + way({ on: 2, off: '3@call', wait: '@message' }) + way({ on: 3, wait: '@call' });
    s += part(label(663, 250, 'Flour'), { on: 3, off: '3@sugar', now: ['3@flour'], wait: '@hear' }) + part(label(663, 250, 'Sugar'), { on: 3, off: 4, wait: '@sugar' }) + part(label(656, 202, 'Start at once'), { on: 4, now: ['4@start'], wait: '@start' });
    var f = t.from(0, -20, 50, 34), g = t.from(1, -30, 50, 58), end = function () { k.fly('g3a', false, [[0, [0, 0], 1]]); k.fly('g3b', false, [[0, [0, 0], 1]]); };
    return { s: s, go: { 3: function (mv) { [['g3a', f, '@flour'], ['g3b', g, '@sugar']].forEach(function (q) { var T = L(3, q[2], 100); k.fly(q[0], mv, [[0, q[1], 1], [T, q[1], 1, 'ease-in-out'], [T + 900, [0, 0], 1]]); }); }, 4: end } };
  };

  // step 5: the line drops
  S[5] = function () {
    var s = shop({ on: 0 }) + home({ on: 0 }), G = [['flour', 'Flour'], ['sugar', 'Sugar'], ['salt', 'Salt'], ['soap', 'Soap']], n = ['1@four', '2@list'];
    s += t.cart({ on: 0, now: n }, G.map(function (g) { return [g[0], { on: 0 }]; }));
    s += t.daniel({ on: 0, now: ['4@you'] }) + part(label(0, 588, 'You', at(M, -34, -36, -3), { left: 128 }), { on: 0, now: [] });
    s += t.wife({ on: 0, now: ['3@person'] }) + part(label(0, 588, 'At home', at(H, 52, -4, -3), { left: 1010 }), { on: 0, now: [] });
    s += way({ on: 0, off: '1@drop' }) + part('<path d="M738,300 H686 M640,300 H588" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="6 6"/>', KP({ on: 1, wait: '@drop' })) + t.mark(663, 300, 'bad', { on: 1, wait: '@drop' });
    var W = k.words(270, 588, G.map(function (g) { return g[1]; })), e = W[3].x + W[3].w + 12;
    W.forEach(function (q, i) { s += part(q.s, KP({ on: 1, now: n, wait: L(1, '@four') + i * 200 })); });
    s += part(k.slot(e, 588, 50, '?'), KP({ on: 2, wait: '@full' })) + part(label(0, 588, 'Something is missing', null, { left: e + 62 }), { on: 4, now: ['4@missing'], wait: '@something' });
    s += t.dash(592, 214, 142, 48, 'That is all', { on: 3, wait: '@that' }, NAVY) + t.mark(592, 214, 'bad', { on: 4, wait: '@hear' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 560, U = 98, x = function (v) { return X + v * U; }, i, F = 0, n1 = L(4, '@customer'), row = function (j) { return j === 0 ? { on: 3, now: ['3@first'], wait: '@first' } : j < 4 ? { on: 4, wait: j * 500 } : { on: 5, wait: 150 + (j - 4) * 260 }; };
    s += t.chat(85, 112, 390, { on: 0 }, { on: 0 }, row);
    s += part(text(X, 142, 'The same question, two calls', B), KP({ on: 0 }));
    var line = function (y, name, o) { return part(text(X, y, name, B), KP(o)); };
    s += line(204, 'Stream', { on: 1, wait: '@stream' }) + part('<rect x="' + X + '" y="222" width="' + 6 * U + '" height="46" rx="9" fill="#fff" stroke="#B9C1D0" stroke-width="1.6"/>', KP({ on: 1, wait: '@stream' }));
    s += ['Clear', 'the', 'space', 'Remove', 'all'].map(function (q, j) { return part('<rect x="' + (X + 10 + j * 115) + '" y="228" width="108" height="34" rx="8" fill="#DCE5F4"/>' + text(X + 64 + j * 115, 253, q, { a: 'middle' }), KP({ on: 2, off: '3@first', wait: L(2, '@sends') + j * 330 })); }).join('');
    s += part('<rect x="' + (X + 5) + '" y="222" width="' + (6 * U - 5) + '" height="46" rx="9" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.6"/>' + text(x(3), 253, 'The customer reads', { a: 'middle' }), KP({ on: 4, wait: '@customer' }));
    s += part('<rect x="' + (X + 1) + '" y="214" width="6" height="62" rx="3" fill="' + NAVY + '"/>', KP({ on: 3, wait: '@first' })) + part(label(0, 310, 'First words: under 0.5 s', null, { left: X }), { on: 3, now: ['3@less'], wait: '@less' }) + part(label(0, 310, 'Time to first token', null, { left: X + k.tw('First words: under 0.5 s') + 48 }), { on: 4, now: ['4@time'], wait: '@time' });
    s += line(388, 'Blocking call', { on: 5, wait: '@both' }) + part('<rect x="' + X + '" y="406" width="' + 6 * U + '" height="46" rx="9" fill="#F1F3F7" stroke="#B9C1D0" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(x(3), 437, 'Empty screen', { a: 'middle', c: 'k' }), KP({ on: 5, wait: '@both' })) + part('<rect x="' + (x(6) - 7) + '" y="398" width="6" height="62" rx="3" fill="' + NAVY + '"/>', KP({ on: 5, wait: '@last' }));
    for (i = 0; i <= 6; i++) s += part('<path d="M' + x(i) + ',478 v8" stroke="#8793AC" stroke-width="1.6"/>' + t.small(x(i), 508, i ? String(i) : '0', 'middle'), KP({ on: 5, wait: '@six' }));
    s += part('<path d="M' + X + ',478 H' + x(6) + '" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 5, wait: '@six' })) + t.note(X, 538, 'Seconds, rounded. Real runs of a small model on our computer', { on: 5, wait: '@six' });
    s += part(label(0, 584, 'Same tokens, same price', null, { left: X }), { on: 6, now: ['6@price'], wait: '@number' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', y1 = 196, y2 = 306, i, ev = function (x, y, w) { return '<rect x="' + x + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="7" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>'; };
    s += [[85, 'chat', 'Chat app', '2@one'], [1005, 'serve', 'Server', '1@server']].map(function (q) { return part(sheet(q[0], 148, 190, 196) + k.icon(q[1], q[0] + 95, 220, 1.9) + text(q[0] + 95, 288, q[2], { a: 'middle', s: t.bold }), KP({ on: 0, now: [q[3]] })); }).join('');
    s += part(text(300, y1 - 40, 'Blocking call', B), KP({ on: 2, wait: '@blocking' })) + part(arrow('M996,' + y1 + ' H300', [286, y1], NAVY, { a: 180 }), { on: 2, cls: 'draw keep', wait: '@sends' }) + part('<rect class="hl" x="524" y="' + (y1 - 32) + '" width="212" height="64" rx="11"/><rect x="530" y="' + (y1 - 26) + '" width="200" height="52" rx="9" fill="#fff" stroke="#8DA3C4" stroke-width="1.6"/>' + text(630, y1 + 8, 'The full answer', { a: 'middle' }), KP({ on: 2, now: ['2@message'], wait: '@large' }));
    s += part('<rect class="hl" x="292" y="' + (y2 - 32) + '" width="678" height="64" rx="16"/><rect x="298" y="' + (y2 - 26) + '" width="666" height="52" rx="14" fill="#F6F8FC" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 3, now: ['3@open'], wait: '@line' })) + part(text(300, y2 + 60, 'Stream: the line stays open', B), KP({ on: 3, wait: '@open' }));
    for (i = 0; i < 9; i++) s += part(ev(322 + i * 70, y2, 54), KP({ on: 3, wait: L(3, '@many') + (8 - i) * 130 }));
    s += part(label(0, y2 + 56, 'One event', [699, y2 + 15], { left: 640 }), { on: 4, now: ['4@event'], wait: '@event' });
    s += w.term(85, 402, 838, 168, 'One event, close up', { on: 4, now: [], wait: '@event' }) + w.cmd(97, 492, 814, 'event: content_block_delta', { on: 4, now: ['4@two', '5@first'], wait: '@two' }) + w.cmd(97, 534, 814, 'data: {… "delta": {"type": "text_delta", "text": "Clear"}}', { on: 4, now: ['4@two', '6@data'], wait: L(4, '@two') + 250 });
    s += w.ltag('Type', 942, 492, { on: 5, now: ['5@type'], wait: '@type' }) + w.ltag('Data: one word', 942, 546, { on: 6, now: ['6@word'], wait: '@data' });
    s += w.note(97, 604, 'Real event. The data line is shortened.', { on: 4, wait: '@two' });
    s += w.ltag('Server-sent events', 942, 436, { on: 7, now: ['7@server'], wait: '@called' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', x = 85, w = 400, y = [142, 274, 432, 566], E = [['message_start', 2, '@first', 72], ['content_block_delta', 3, '@events', 108], ['message_delta', 4, '@event', 108], ['message_stop', 6, '@last', 72]];
    s += t.note(760, 562, 'Real run with 311 text events. Not shown:', { on: 6, wait: '@mark' }) + t.note(760, 590, 'the start and the stop of the text block.', { on: 6, wait: '@mark' });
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
    s += part(sheet(890, y[2] - 54, 290, 108) + k.mono(912, y[2] - 12, 'max_tokens') + text(912, y[2] + 28, 'A limit cut the answer'), KP({ on: 5, now: ['5@max'], wait: '@max' })) + t.mark(1180, y[2] - 54, 'bad', { on: 5, wait: '@cut' });
    s += part(label(0, y[3], 'The end mark', null, { left: 560 }), { on: 6, now: ['6@mark'], wait: '@mark' });
    return { s: s };
  };

  // step 9: the server, before and after
  S[9] = function () {
    var s = '', X = 96, W = 734, U = W - 24, y = function (i) { return 228 + i * 37; }, f = C2.f, K = C2.k, q = C2.s;
    s += w.ide(X, 108, W, 484, 'server.py', { on: 0, now: ['1@server'] }, 'Python');
    s += w.src(X + 12, 190, U, 1, K('from') + ' fastapi ' + K('import') + ' FastAPI', { on: 0, now: ['2@fastapi'] }) + k.part(k.logo('fastapi', 874, 190, 44), KP({ on: 2, wait: '@fastapi' })) + w.ltag('A library for web servers', 908, 190, { on: 2, now: ['2@library'], wait: '@library' });
    s += w.src(X + 12, y(0), U, 12, '@app.' + f('get') + '(' + q('"/chat"') + ')', { on: 0, now: [] }) + w.src(X + 12, y(1), U, 13, K('async def') + ' ' + f('chat') + '(q: str):', { on: 0 });
    s += w.src(X + 12, y(2), U, 14, '    answer = ' + K('await') + ' ' + f('ask') + '(q)', { on: 0, now: ['3@waits'], off: '5@stream' }) + w.src(X + 12, y(2), U, 14, '    answer = ' + K('await') + ' ' + f('ask') + '(q)', { on: 5, wait: '@stream' }, 'del');
    s += w.src(X + 12, y(3), U, 15, '    ' + K('return') + ' answer.text', { on: 0, now: ['3@returns'], off: '5@stream' }) + w.src(X + 12, y(3), U, 15, '    ' + K('return') + ' answer.text', { on: 5, wait: '@stream' }, 'del');
    s += w.src(X + 12, y(4), U, 14, '    events = ' + K('await') + ' ' + f('ask') + '(q, stream=' + K('True') + ')', { on: 5, now: ['5@stream'], wait: '@stream' }, 'add');
    s += w.src(X + 12, y(5), U, 15, '    ' + K('async def') + ' ' + f('pieces') + '():', { on: 6, wait: '@passes' }, 'add') + w.src(X + 12, y(6), U, 16, '        ' + K('async for') + ' e ' + K('in') + ' events:', { on: 6, now: ['6@piece'], wait: L(6, '@passes') + 200 }, 'add') + w.src(X + 12, y(7), U, 17, '            ' + K('yield') + ' ' + f('to_event') + '(e)', { on: 6, now: ['6@yield'], wait: L(6, '@passes') + 400 }, 'add');
    s += w.src(X + 12, y(8), U, 18, '    ' + K('return') + ' ' + f('StreamingResponse') + '(' + f('pieces') + '(),', { on: 7, wait: '@format' }, 'add') + w.src(X + 12, y(9), U, 19, '        media_type=' + q('"text/event-stream"') + ')', { on: 7, now: ['7@event'], wait: L(7, '@format') + 200 }, 'add');
    s += w.ltag('Waits for the full text', 850, y(2) + 20, { on: 3, now: ['3@waits'], off: '5@stream', wait: '@waits' });
    s += h.num(850, y(4), 1, { on: 4, wait: '@three' }) + w.ltag('Ask for a stream', 880, y(4), { on: 5, now: ['5@asks'], wait: '@stream' }) + h.num(850, y(6) + 20, 2, { on: 4, wait: L(4, '@three') + 250 }) + w.ltag('Pass each piece on', 880, y(6) + 20, { on: 6, now: ['6@piece'], wait: '@passes' }) + h.num(850, y(8) + 20, 3, { on: 4, wait: L(4, '@three') + 500 }) + w.ltag('Name the format', 880, y(8) + 20, { on: 7, now: ['7@names'], wait: '@format' });
    return { s: s + w.note(X, 622, 'Short form of the code. The page has the full file.', { on: 1, wait: 0 }) };
  };
})();
