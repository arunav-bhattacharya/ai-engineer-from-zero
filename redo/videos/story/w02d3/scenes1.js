/* Steps 1 to 8: the wrong date, the call, the kitchen (one time), the window, what must fit, the cut, the long chat */
(function () {
  var k = KIT, S = k.S, t = k.t3, w = k.work, u = k.dv, KP = w.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, C3 = t.C;
  var badt = { c: 'badt', s: w.bold };

  // step 2: the issue, the notes of the case, the log
  S[2] = function () {
    var s = '', PX = 88, X = 356, W = 420, DX = 804, DW = 384, Y = function (i) { return 196 + i * 35; };
    s += w.phone(PX, 106, 238, { on: 0, now: ['1@app'] }) + w.chat(PX, 106, 238, [{ me: 1, t: 'When does my refund come?', o: { on: 1, wait: '@app' } }, { t: ['7–10', 'business days'], o: { on: 1, now: ['3@answer'], wait: '@card' } }]);
    s += w.who('Grace', 930, 470, 2.4, { on: 0, off: '4@opens', now: ['1@grace'] });
    s += w.issue(X, 106, W, 266, 'Wrong refund date', 31, { on: 2, now: ['2@issue'], wait: '@waits' }, { by: 'this morning' }) + w.comment(X + 16, 236, W - 32, 'support', [['App', '7–10 business days', { on: 3, now: ['3@answer'], wait: '@answer' }, '#8E4636'], ['Agent', 'June 12', { on: 3, now: ['3@agent'], wait: '@agent' }, '#4C7A57']], { on: 2, wait: '@github' });
    s += w.win(DX, 106, DW, 508, 'Database: 12 notes', 'data', { on: 4, now: ['4@database'], wait: '@opens+350' });
    t.NOTES.forEach(function (n, i) { s += part('<rect class="hl" x="' + (DX + 10) + '" y="' + (Y(i) - 17) + '" width="' + (DW - 20) + '" height="34" rx="6"/>' + text(DX + 52, Y(i) + 8, i + 1, { a: 'end', c: 'k' }) + text(DX + 70, Y(i) + 8, n, i === 2 ? B : {}), KP({ on: 4, now: i === 2 ? ['4@three', '6@three'] : [], wait: L(4, '@case', 0) + i * 70 })); });
    s += w.term(X, 388, W, 226, 'app.log', { on: 5, now: ['5@log'], wait: '@log' });
    ['$ tail -4 app.log', 'issue 31: case opened', 'notes sent: 12', 'answer: 200 OK', 'errors: 0'].forEach(function (l, i) { s += w.cmd(X + 12, 453 + i * 34, W - 24, l, { on: 5, now: i === 4 ? ['5@no'] : i === 2 ? ['6@twelve'] : [], wait: L(5, '@log', 0) + 250 + i * 200 }); });
    return { s: s, dy: 4 };
  };

  // step 3: one call, the model, the answer; and then the next call
  S[3] = function () {
    var s = '', X = 96, W = 420, CY = 292, NX = 668, AX = 844;
    s += w.win(X, 112, W, 354, 'One call', 'chat', { on: 0, now: ['1@call', '2@call'] });
    [['Instructions', '“Use the notes. Be short.”', 176, C3.ins, 3, '@instructions', '@use'], ['12 notes of the case', '“Refund by June 12”, and 11 more', 270, C3.note, 4, '@twelve', '@case'], ['The question', '“When does my refund come?”', 364, C3.q, 4, '@question', '@customer']].forEach(function (r) {
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (r[2] - 5) + '" width="' + (W - 20) + '" height="90" rx="13"/><rect x="' + (X + 16) + '" y="' + r[2] + '" width="' + (W - 32) + '" height="80" rx="10" fill="' + r[3] + '"/>' + text(X + 34, r[2] + 34, r[0], B), KP({ on: 1, now: [r[4] + r[5]], wait: L(1, '@text', 0) + (r[2] - 176) * 4 })) + w.txt(X + 34, r[2] + 65, r[1], { on: 1, wait: L(1, '@text', 0) + (r[2] - 176) * 4 });
    });
    s += w.net(NX, CY - 30, 1, 'n2', { on: 1, now: ['1@model', '5@model', '7@nothing'], wait: '@model' }, 'Model');
    s += w.ar('M524,' + CY + ' H566', [578, CY], { on: 5, now: ['5@reads'], wait: '@reads' }) + w.ar('M758,' + CY + ' H860', [872, CY], { on: 5, now: ['5@writes'], wait: '@writes' }, GREEN);
    s += w.phone(884, 106, 264, { on: 1, wait: '@app' }, { h: 390 }) + w.chat(884, 106, 264, [{ me: 1, t: 'When does my refund come?', o: { on: 1, now: ['4@question'], wait: '@app+400' } }, { t: ['7–10', 'business days'], o: { on: 5, now: ['5@answer'], wait: '@answer' } }]) + part(label(1016, 416, 'This is in no note', null, { cls: 'badt' }), { on: 6, now: ['6@only'], wait: '@only' });
    s += u.duo(X, 516, 420, 'All that the model knows', 'Only the text of this call', { on: 6, now: ['6@text'], wait: '@knows' }) + u.duo(540, 516, 288, 'After the answer', 'It keeps nothing', { on: 7, now: ['7@nothing'], wait: '@after' }) + u.duo(852, 516, 332, 'The next call', 'All the text again', { on: 7, now: ['7@next'], wait: '@next' });
    return { s: s, dy: 6, go: { 5: function (mv) { k.pulse('n2', mv, [L(5, '@reads', 0)]); } } };
  };

  // step 4: the kitchen
  S[4] = function () {
    var s = '', X = t.X;
    s += t.room({ on: 0 }) + t.table({ on: 0 }) + t.shade({ on: 0, now: ['5@whiteboard', '6@board'] }) + t.lines([.96, .7, .9, .66, .58], 0, { on: 5, wait: '@whiteboard' });
    s += t.grace({ on: 1, now: [1, '2@she'], wait: 0 }) + t.cGrace({ on: 1, now: [1], wait: 0 }) + t.cook({ on: 3, now: ['3@volunteer', '4@cook', '5@he'], wait: '@volunteer' }) + t.cCook({ on: 3, now: ['3@volunteer', '4@cook'], wait: '@volunteer' });
    s += w.txt(X, 156, 'Each week another cook', { on: 3, off: 5, wait: '@week' }, B) + [0, 1, 2].map(function (i) { return part(k.halo(X + 60 + i * 150, 330, 34, 16) + k.draw('Cook', X + 60 + i * 150, 330, 1.35, Object.assign({ cap: 1 }, t.COOKS[i])) + k.note(X + 60 + i * 150, 372, ['This week', 'Next week', 'Later'][i], 'middle'), KP({ on: 3, off: 5, wait: L(3, '@week', 0) + 150 + i * 330 })); }).join('');
    s += part(label(0, 450, 'Not at the meetings', null, { left: X }), { on: 4, off: 5, now: ['4@not'], wait: '@not' });
    s += t.board({ on: 5, wait: '@whiteboard' }) + t.ROWS.map(function (r, i) { return t.line(i, { on: 5, now: [], wait: L(5, '@whiteboard', 0) + 250 + i * 200 }); }).join('');
    s += part(label(0, 520, 'All that the cook knows', null, { left: X }), { on: 5, now: ['5@cooks'], wait: '@cooks' }) + part('<rect x="' + (X - 13) + '" y="' + (t.Y - 13) + '" width="' + (t.W + 26) + '" height="' + (t.HH + 26) + '" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="3.4"/>', KP({ on: 6, wait: '@fixed' })) + part(label(0, 520, 'Full', null, { right: X + t.W }), { on: 6, now: ['6@full'], wait: '@full' });
    return { s: s };
  };

  // step 5: the helper wipes the oldest line, and each real part gets its place
  S[5] = function () {
    var s = '', w3 = L(2, '@wipes', 0), X = t.X;
    s += t.room({ on: 0 }) + t.shade({ on: 0, now: ['4@board', '6@board'] }) + t.table({ on: 0 });
    s += t.lines([.96], 0, { on: 0, off: '2@wipes+400' }) + t.lines([.7, .9, .66, .58], 1, { on: 0 }) + t.lines([.62], 0, { on: 2, wait: w3 + 1500 });
    s += t.cook({ on: 0, off: 5, now: ['4@cook'] }) + t.cook({ on: 5, now: ['5@he', '6@cook'], wait: 0 }, { flip: 0, pose: 'type' }) + t.cCook({ on: 0, off: '6@cook', now: ['4@cook'] });
    s += t.helper({ on: 1, now: ['1@helper', '2@wipes', '7@helper'], wait: '@helper' }) + part(label(0, 626, 'Helper', [t.ph[0], t.ph[1] + 2], { left: 96, from: [140, 606] }), { on: 1, off: '7@helper', now: ['1@helper', '2@wipes'], wait: '@helper' });
    s += t.board({ on: 0 }) + t.line(0, { on: 0, off: '2@wipes+400', now: ['2@oldest'] }) + t.ROWS.slice(1).map(function (r, i) { return t.line(i + 1, { on: 0 }); }).join('');
    s += part(text(X, 526, 'New line: Delivery at 9'), KP({ on: 1, off: '2@wipes+1400', wait: '@delivery' })) + t.line(0, { on: 2, now: [], wait: w3 + 1500 }, 'Delivery at 9');
    s += part('<rect x="' + X + '" y="496" width="404" height="52" rx="9" fill="' + C3.bad + '" stroke="' + BAD + '" stroke-width="1.2" stroke-dasharray="7 6"/>' + text(X + 18, 530.4, 'Gone: 40 guests, two without nuts', { s: 'fill:' + BAD }), KP({ on: 3, wait: '@forty' }));
    s += t.onTable('NutBag', 30, { on: 5, wait: '@make' }) + t.onTable('NutCake', -4, { on: 5, now: ['5@nut'], wait: '@nut' });
    s += part(label(0, 626, 'Nut cake', [t.at(22, -22, 30)[0], t.at(22, -22, 30)[1] + 4], { left: 480, from: [530, 606] }), { on: 5, now: ['5@cake'], wait: '@cake' });
    s += part(label(0, 626, 'Model', [t.pc[0], t.pc[1] + 3], { left: 322, from: [t.pc[0] + 50, 606], icon: 'model' }), { on: 6, now: ['6@model'], wait: '@cook' }) + part(label(0, 596, 'Text of one call', [1156, 466], { left: X + 254, from: [1156, 576], icon: 'chat' }), { on: 6, now: ['6@text'], wait: '@board' }) + part(label(0, 626, 'Server', [t.ph[0], t.ph[1] + 2], { left: 96, from: [140, 606], icon: 'serve' }), { on: 7, now: ['7@server'], wait: '@helper' });
    return { s: s };
  };

  // step 6: the name, and the size
  S[6] = function () {
    var s = '', X = 96, Y = 128, W = 560, H = 190, RX = 700, RW = 484, TY = 402, BY = 512, BW = 700;
    s += part('<rect class="hl" x="' + (X - 8) + '" y="' + (Y - 8) + '" width="' + (W + 16) + '" height="' + (H + 16) + '" rx="15"/><rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="11" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 0, now: ['1@space', '3@limit'] }));
    [['Instructions', C3.ins, 16, 160], ['Notes', C3.note, 184, 200], ['Question', C3.q, 392, 152]].forEach(function (r, i) { s += part('<rect class="hl" x="' + (X + r[2] - 4) + '" y="' + (Y + 72) + '" width="' + (r[3] + 8) + '" height="104" rx="11"/><rect x="' + (X + r[2]) + '" y="' + (Y + 76) + '" width="' + r[3] + '" height="96" rx="8" fill="' + r[1] + '"/>' + text(X + r[2] + r[3] / 2, Y + 132, r[0], { a: 'middle' }), KP({ on: 0, now: ['2@text'] })); });
    s += w.txt(X + 20, Y + 46, 'Context window', { on: 1, wait: '@context' }, B);
    s += u.duo(RX, Y - 8, RW, 'Context', 'All the text for the answer', { on: 2, now: ['2@context'], wait: 0 }, NAVY, {}, { on: 2, wait: '@text' }) + u.duo(RX, Y + 102, RW, 'Window', 'The most text in one call', { on: 3, now: ['3@window'], wait: 0 }, NAVY, {}, { on: 3, wait: '@most' });
    s += w.txt(X, TY - 34, 'Tokens: small pieces of text', { on: 4, wait: '@tokens' }, B);
    k.words(X, TY, ['When', 'does', 'my', 'refund', 'come', '?'], { gap: 6 }).forEach(function (q, i) { s += part(q.s, { on: 4, now: ['4@pieces'], wait: L(4, '@pieces', 0) + i * 110 }); });
    s += part(label(0, TY, '1 token: about 4 characters', null, { left: RX }), { on: 5, now: ['5@four'], wait: '@token' });
    [['Very large', 1, '1,000,000', '@large', BY + 48], ['Small', 4096 / 1e6, '4,096', '@small', BY]].forEach(function (r) { s += part(text(X, r[4] + 8, r[0]) + '<rect class="bar" x="' + (X + 136) + '" y="' + (r[4] - 16) + '" width="' + Math.max(4, BW * r[1]) + '" height="32" rx="4"/>' + text(X + 136 + BW * r[1] + 16, r[4] + 8, r[2] + ' tokens', B), KP({ on: 6, now: ['6' + r[3]], wait: r[3] })); });
    s += w.txt(X, BY - 38, 'Size of a window', { on: 6, wait: 0 }, B);
    s += part(label(0, BY, 'The server of Grace', null, { left: 480, icon: 'serve' }), { on: 7, now: ['7@server'], wait: '@server' }) + w.ar('M470,' + BY + ' H420', [408, BY], { on: 7, wait: '@four' }, NAVY, { a: 180 });
    return { s: s, dy: 14 };
  };

  // step 7: what must fit. The bar and the sum. One scale: 0.155 px for a token
  S[7] = function () {
    var s = '', Z = .155, X = 96, Y = 190, H = 84, W = 4096 * Z, a = X + 600 * Z, b = a + 80 * Z, c = b + 5400 * Z, n = 450 * Z, w4 = L(4, '@twelve', 0), TX = 96, TW = 620, TY = 330, R = 54, i;
    s += part('<rect class="hl" x="' + (X - 8) + '" y="' + (Y - 20) + '" width="' + (W + 16) + '" height="' + (H + 40) + '" rx="14"/>', KP({ on: 0, now: ['1@window'] })) + t.frame(X - 5, Y - 12, W + 5, H + 24, { on: 0 }) + w.txt(X, Y - 30, 'The window: 4,096 tokens', { on: 0 }, B);
    s += t.block(X, Y, 600 * Z, H, C3.ins, { on: 2, now: ['2@instructions'], wait: '@instructions' }) + t.block(a, Y, 80 * Z, H, '#9DB3DC', { on: 3, now: ['3@question'], wait: '@question' });
    for (i = 0; i < 12; i++) { var x = b + i * n, out = x + n > X + W + 4; s += t.block(x, Y, n, H, C3.note, { on: 4, now: [], wait: w4 + i * 110 }); if (out) s += part('<rect x="' + (x + 1) + '" y="' + Y + '" width="' + (n - 2) + '" height="' + H + '" rx="4" fill="' + C3.bad + '" stroke="' + BAD + '" stroke-width="1.2"/>', KP({ on: 6, wait: '@not' })); s += part(text(x + n / 2, Y + H / 2 + 8, i + 1, { a: 'middle', c: 'k' }), KP({ on: 4, wait: w4 + i * 110 })); }
    s += t.block(c, Y, 500 * Z, H, C3.ans, { on: 5, now: ['5@answer'], wait: '@answer' }) + part('<rect x="' + (c + 1) + '" y="' + Y + '" width="' + (500 * Z - 2) + '" height="' + H + '" rx="4" fill="' + C3.bad + '" stroke="' + BAD + '" stroke-width="1.2"/>', KP({ on: 6, wait: '@not' }));
    s += part(text(X + W + 24, Y - 30, 'Outside', { s: 'font-weight:650;fill:' + BAD }), KP({ on: 6, wait: '@not' }));
    s += part('<rect class="sheet" x="' + TX + '" y="' + TY + '" width="' + TW + '" height="' + (5 * R + 20) + '" rx="12"/>', KP({ on: 1, wait: '@counts' }));
    [['Instructions', '600', C3.ins, 2, '@instructions', '@six'], ['Question', '80', '#9DB3DC', 3, '@question', '@eighty'], ['12 notes of 450', '5,400', C3.note, 4, '@note', '@five'], ['Room for the answer', '500', C3.ans, 5, '@answer', '@five']].forEach(function (r, i) { var y = TY + 36 + i * R; s += part('<rect class="hl" x="' + (TX + 10) + '" y="' + (y - 23) + '" width="' + (TW - 20) + '" height="46" rx="8"/><rect x="' + (TX + 24) + '" y="' + (y - 11) + '" width="22" height="22" rx="5" fill="' + r[2] + '" stroke="#8793AC" stroke-width="1.1"/>' + text(TX + 62, y + 8, r[0]), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + w.txt(TX + TW - 28, y + 8, r[1], { on: r[3], wait: r[5] }, { a: 'end', s: w.bold }); });
    s += part('<path d="M' + (TX + 24) + ',' + (TY + 10 + 4 * R) + ' H' + (TX + TW - 24) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(TX + 24, TY + 46 + 4 * R, 'Together', B), KP({ on: 6, wait: '@together' })) + w.txt(TX + TW - 28, TY + 46 + 4 * R, '6,580', { on: 6, wait: '@six' }, { a: 'end', s: w.bold });
    s += w.card(764, 390, 420, ['It does not fit', 'The call needs 6,580 tokens', 'The window has 4,096'], { on: 6, now: ['6@not'], wait: '@not' }, BAD) + w.note(764, 612, 'Example sizes', { on: 2, wait: '@six' });
    return { s: s, dy: 6 };
  };

  // step 8: an error, or a cut. One scale: 1,088 px for 6,032 tokens
  S[8] = function () {
    var s = '', X = 96, W = 1088, Z = W / 6032, Y = 288, H = 62, x2 = X + W - 2046 * Z, i, NY = 500, IW = 164, NX = X + IW + 12, NW = 76;
    s += w.win(X, 108, 532, 118, 'Some services', 'serve', { on: 1, now: ['2@services'], wait: '@happens' }) + w.txt(X + 24, 200, 'Text in: 6,580 tokens', { on: 1, off: '2@error', wait: '@text' }) + w.txt(X + 24, 200, 'Error 400: prompt is too long', { on: 2, wait: '@error' }, badt);
    s += w.win(652, 108, 532, 118, 'Ollama, on the server of Grace', 'ollama', { on: 1, now: ['3@ollama', '4@ollama'], wait: '@server' }) + w.txt(676, 200, 'Text in: 6,580 tokens', { on: 1, off: '4@cut', wait: '@own' }) + w.txt(676, 200, 'It cuts the text. No error', { on: 4, wait: '@cut' }, badt);
    s += part('<rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="8" fill="' + C3.note + '" stroke="#8793AC" stroke-width="1.2"/>', KP({ on: 5, wait: '@test' })) + w.txt(X, Y - 16, 'Our test: one text of 6,032 tokens', { on: 5, wait: '@test' }, B) + w.txt(X + W, Y - 16, 'Window: 4,096', { on: 5, wait: '@tokens' }, { a: 'end' });
    s += part('<rect x="' + (X + 6) + '" y="' + (Y + 1) + '" width="' + (x2 - X - 6) + '" height="' + (H - 2) + '" fill="' + C3.bad + '"/>' + text((X + x2) / 2, Y + H / 2 + 8, 'Cut: 3,981 tokens', { a: 'middle', s: 'fill:' + BAD }), KP({ on: 5, wait: '@kept' }));
    s += part('<rect x="' + X + '" y="' + (Y - 3) + '" width="6" height="' + (H + 6) + '" rx="2" fill="' + NAVY + '"/>' + text(X, Y + H + 32, 'First 5'), KP({ on: 5, wait: '@five' })) + part('<rect class="card" x="' + x2 + '" y="' + (Y - 3) + '" width="' + (X + W - x2) + '" height="' + (H + 6) + '" rx="7"/>' + text((x2 + X + W) / 2, Y + H / 2 + 8, 'Last 2,046', { a: 'middle' }), { on: 5, now: ['5@two'], wait: '@two' });
    s += w.txt(X, NY - 44, 'The call for issue 31', { on: 6, wait: '@case' }, B);
    var gone = function (x, ww, tt, bad, o) { return part('<rect x="' + x + '" y="' + (NY - 24) + '" width="' + ww + '" height="48" rx="8" fill="' + (bad ? C3.bad : 'none') + '" stroke="' + (bad ? BAD : '#B9C1D0') + '" stroke-width="1.5" stroke-dasharray="6 6"/>' + text(x + ww / 2, NY + 8.2, tt, { a: 'middle', c: bad ? 'badt' : 'k' }), KP(o)); };
    s += part('<rect class="card" x="' + X + '" y="' + (NY - 24) + '" width="' + IW + '" height="48" rx="8"/>' + text(X + IW / 2, NY + 8.2, 'Instructions', { a: 'middle' }), KP({ on: 6, off: '6@instructions', wait: '@case' })) + gone(X, IW, 'Instructions', 1, { on: 6, wait: '@instructions' });
    for (i = 0; i < 12; i++) { var x = NX + i * NW, last = i > 7; s += part('<rect class="card" x="' + x + '" y="' + (NY - 24) + '" width="' + (NW - 8) + '" height="48" rx="8"/>' + text(x + NW / 2 - 4, NY + 8.2, i + 1, { a: 'middle' }), KP({ on: 6, off: last ? 0 : '6@only', now: last ? ['6@last'] : [], wait: L(6, '@case', 0) + i * 40 })); if (!last) s += gone(x, NW - 8, i + 1, i === 2, { on: 6, wait: '@only' }); }
    s += part(label(0, 588, 'Note 3 is gone', [NX + 2 * NW + 34, NY + 26], { left: NX + NW }), { on: 7, now: ['7@note'], wait: '@note' }) + part(label(0, 588, 'The model sees these four', null, { right: X + W }), { on: 7, now: ['7@answers'], wait: '@answers' });
    return { s: s, dy: 8 };
  };

  // step 9: a chat sends everything again
  S[9] = function () {
    var s = '', X = 96, CW = 396, BX = 540, T = [[1, 560], [5, 1800], [10, 3350], [15, 4900], [20, 6450]], w5 = L(4, '@one', 0), w6 = L(4, '@twenty', 0), M = [['Question 1', C3.q, 0], ['Answer 1', C3.ans, 0], ['Question 2', C3.q, 0], ['Answer 2', C3.ans, 0], ['Question 3', NAVY, 1]];
    s += w.phone(X + 28, 106, 340, { on: 0 }, { h: 420 }) + w.chat(X + 28, 106, 340, M.map(function (m, i) { return { me: i % 2 === 0, t: m[0], o: { on: m[2] ? 3 : 1, now: m[2] ? ['3@new'] : ['3@all'], wait: m[2] ? '@new' : 300 + i * 200 } }; }), { at: 100, gap: 11 });
    s += w.card(X, 546, CW, ['The model keeps nothing', 'So question 3 sends all five'], { on: 2, now: ['2@nothing', '3@again'], wait: '@model' });
    s += part('<rect class="sheet" x="' + BX + '" y="112" width="644" height="406" rx="12"/>' + text(BX + 28, 152, 'Question', B) + text(BX + 616, 152, 'Tokens sent', { a: 'end', s: w.bold }) + '<path d="M' + BX + ',172 H' + (BX + 644) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 3, now: [], wait: '@sends' }));
    s += T.map(function (r, i) { var y = 216 + i * 62, W = 450 * r[1] / 6450; return part(text(BX + 62, y + 8.2, r[0], { a: 'end' }) + '<rect class="bar" x="' + (BX + 84) + '" y="' + (y - 19) + '" width="' + W + '" height="38" rx="6"/>' + text(BX + 84 + W + 12, y + 8.2, r[1].toLocaleString('en-US')), KP({ on: 4, now: i === 0 ? ['4@one'] : i === 4 ? ['4@twenty'] : [], wait: i === 0 ? 200 : w5 + (w6 - w5) * i / 4 })); }).join('');
    s += w.card(BX, 546, 310, ['All 20 together', '70,100 tokens'], { on: 5, now: ['5@seventy'], wait: '@together' }) + w.card(BX + 334, 546, 310, ['In a full window', 'the first lines go'], { on: 6, now: ['6@lose'], wait: '@lose' }, BAD);
    s += w.note(BX + 616, 506, 'Example numbers', { on: 4, wait: '@example' }, 'end');
    return { s: s, dy: 0 };
  };
})();
