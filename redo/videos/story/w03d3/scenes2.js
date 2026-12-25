/* Steps 9 to 15: the buffer, the line that drops, the broken stream, the check of the end mark. */
(function () {
  var S = KIT.S, k = KIT, t = k.s3, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, M = t.M, H = t.H;
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var sheet = function (x, y, w, h) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; };

  // step 9: a buffer holds the words
  S[9] = function () {
    var s = '', X = 330, U = 170, W = k.words(376, 236, ['Clear', 'the', 'space'], { gap: 8 }).concat(k.words(376, 288, ['Remove', 'all', '...']));
    s += part(k.win(890, 124, 300, 206, 'Chat app') + k.msg(0, 186, ['How do I paint a wall?'], { right: 1176 }).s, KP({ on: 0, now: ['1@app'] })) + t.dash(910, 250, 260, 58, 'Nothing yet', { on: 0, off: '7@send', now: ['1@empty'] }) + part(text(914, 270, '1. Clear the space'), KP({ on: 7, wait: L(7, '@send') + 700 }));
    s += t.model(170, 220, .86, 'n9', { on: 0, now: ['2@model'] }, 'Model') + part(arrow('M254,220 H332', [346, 220], NAVY), { on: 2, cls: 'draw keep', wait: '@go' });
    s += part(sheet(354, 124, 380, 206) + k.icon('serve', 390, 164, 1.2) + text(420, 172, 'A program between', B), KP({ on: 2, now: ['2@programs', '3@programs', '7@program'], wait: '@programs' }));
    W.forEach(function (q, i) { s += part(q.s, KP({ on: 3, wait: L(3, '@collect') + i * 200 })); });
    s += part(label(0, 372, 'Buffer', null, { left: 354 }), { on: 4, now: ['4@buffer'], wait: '@buffer' });
    s += part('<path d="M746,220 H838" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="6 6"/>', KP({ on: 3, off: '7@send', wait: '@later' })) + t.mark(858, 220, 'bad', { on: 3, off: '7@send', wait: '@later' }) + part(arrow('M746,220 H866', [880, 220], GREEN), { on: 7, cls: 'draw keep', wait: '@send' });
    [['With a buffer', 3.5, 5, '@three', 462], ['Without', .7, 6, '@less', 534]].forEach(function (q, i) { s += part(text(X - 18, q[4] + 8, q[0], { a: 'end' }), KP({ on: q[2], wait: 150 })) + part('<rect class="bar" x="' + X + '" y="' + (q[4] - 22) + '" width="' + q[1] * U + '" height="44" rx="7"/>' + text(X + q[1] * U + 16, q[4] + 8, q[1] + ' seconds', B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); });
    s += t.note(X, 592, 'Time to the first word on the screen, real run with a small model', { on: 5, wait: '@screen' });
    return { s: s, go: { 2: function (mv) { k.pulse('n9', mv, [L(2, '@model'), L(2, '@model') + 1200]); } } };
  };

  // step 10: the line drops
  S[10] = function () {
    var s = t.shop({ on: 0 }) + t.home({ on: 0 }), G = [['flour', 'Flour'], ['sugar', 'Sugar'], ['salt', 'Salt'], ['soap', 'Soap']], n = ['2@four', '3@four'];
    s += t.cart({ on: 0, now: n }, G.map(function (g) { return [g[0], { on: 0 }]; }));
    s += t.daniel({ on: 0, now: ['1@daniel', '5@daniel', '6@he'] }) + part(label(0, 588, 'Daniel', at(M, -34, -36, -3), { left: 128 }), { on: 0, now: ['1@daniel'] });
    s += t.wife({ on: 0, now: ['1@wife', '4@wife'] }) + part(label(0, 588, 'His wife', at(H, 52, -4, -3), { left: 1010 }), { on: 0, now: ['1@wife'] });
    s += part(arrow('M738,300 H602', [588, 300], NAVY, { a: 180 }), { on: 1, off: '2@drops', cls: 'draw keep', wait: '@reads' });
    s += part('<path d="M738,300 H686 M640,300 H588" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="6 6"/>', KP({ on: 2, off: '6@calls', wait: '@drops' })) + t.mark(663, 300, 'bad', { on: 2, off: '6@calls', wait: '@drops' });
    var W = k.words(286, 588, G.map(function (g) { return g[1]; })), e = W[3].x + W[3].w + 12;
    W.forEach(function (q, i) { s += part(q.s, KP({ on: 1, now: n, wait: L(1, '@reads') + i * 330 })); });
    s += part(k.slot(e, 588, 50, '?'), KP({ on: 3, wait: '@full' })) + part(label(0, 588, 'Something is missing', null, { left: e + 62 }), { on: 5, now: ['5@missing'], wait: '@something' });
    s += t.dash(592, 214, 142, 48, 'That is all', { on: 4, off: '6@calls', wait: '@that' }, NAVY) + t.mark(592, 214, 'bad', { on: 5, off: '6@calls', wait: '@hear' });
    s += part(arrow('M588,300 H724', [738, 300], NAVY), { on: 6, cls: 'draw keep', wait: '@calls' }) + part(label(663, 252, 'New call'), { on: 6, now: ['6@calls'], wait: '@again' });
    return { s: s };
  };

  // step 11: nine steps look complete
  S[11] = function () {
    var R = { x: 1000, y: 474, f: .98 }, c = at(R, 14, -10), s = t.chat(85, 112, 390, { on: 0, now: ['1@app'] }, { on: 0 }, function (i) { return i === 9 ? 0 : { on: 0, now: i === 8 ? ['2@nine', '3@nine'] : [] }; });
    s += t.dash(98, 556, 364, 40, '', { on: 4, wait: '@tenth' }, RED);
    s += part(label(0, 194, 'We stopped the stream after step 9', null, { left: 540 }), { on: 2, now: ['2@stopped'], off: '4@tenth', wait: '@stopped' });
    s += part(label(0, 420, 'Looks complete', null, { left: 540 }), { on: 3, now: ['3@complete'], wait: '@complete' });
    s += part(sheet(540, 130, 655, 140) + '<path d="M540,142 v116" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' + text(566, 172, '10. Ventilate and settle', B), KP({ on: 4, now: ['4@tenth'], wait: '@tenth' }));
    s += part(text(566, 212, 'Open the windows for 24 to 48 hours'), KP({ on: 5, wait: '@open' })) + part(text(566, 246, 'before the baby moves in.'), KP({ on: 5, wait: '@before' })) + t.note(1177, 172, 'Real answer, shortened', { on: 5, wait: '@open' }, 'end');
    s += t.thing('WorkRoom', R, 0, 0, { on: 5, wait: '@windows' }) + part(draw('Paint', R.x, R.y, R.f, { p: 1, c: '#CCE0E0' }), KP({ on: 5, wait: '@windows' })) + k.solid(draw('Cot', c[0], c[1], R.f, {}), { on: 5, now: ['5@baby'], wait: '@baby' }, k.halo(c[0], c[1], 46, 23));
    s += part(label(0, 490, 'No error on the screen', null, { left: 540 }), { on: 6, now: ['6@nothing'], wait: '@nothing' });
    return { s: s };
  };

  // step 12: the status 200, and two tests
  S[12] = function () {
    var s = '', y = 172, i, XB = 980, tb = function (x, ttl, on, w, rows, now) { return t.paper(x, 300, 540, 196, ttl, '#8793AC', { on: on, wait: w }) + rows.map(function (r, j) { var yy = 398 + j * 54; return part(k.hi(x + 12, yy, 516) + text(x + 28, yy + 8, r[0]) + '<text class="mono" text-anchor="end" x="' + (x + 512) + '" y="' + (yy + 8) + '">' + r[1] + '</text>', KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join(''); };
    s += part(sheet(85, y - 48, 200, 96) + text(185, y - 6, 'Status', { a: 'middle' }) + '<text x="185" y="' + (y + 30) + '" text-anchor="middle" style="font-size:30px;font-weight:650;fill:#4F7A59">200</text>', KP({ on: 0, now: ['1@status', '1@hundred', '2@status'] })) + part(label(185, 250, 'All is well'), { on: 1, now: ['1@well'], off: 2, wait: '@well' });
    s += part('<path class="wire" pathLength="1" d="M296,' + y + ' H978" stroke="#8793AC" stroke-width="2.4"/>', { on: 2, cls: 'draw keep', wait: '@stream' });
    for (i = 0; i < 9; i++) s += part('<rect x="' + (330 + i * 70) + '" y="' + (y - 24) + '" width="54" height="48" rx="8" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>' + text(357 + i * 70, y + 8, String(i + 1), { a: 'middle' }), KP({ on: 2, wait: L(2, '@first') + i * 170 }));
    s += t.note(330, y + 56, 'The steps of the answer', { on: 2, wait: '@word' });
    s += part('<path d="M' + XB + ',' + (y - 40) + ' V' + (y + 40) + '" stroke="' + RED + '" stroke-width="3"/>' + t.badge(XB, y, 'bad'), KP({ on: 3, wait: '@error' })) + part(label(XB, 250, 'The break'), { on: 3, now: ['3@after'], wait: '@after' });
    s += tb(85, 'Test 1: the server sends an error', 3, 100, [['Error', 'overloaded_error', 4, '@error'], ['Status', '200', 4, '@hundred']]);
    s += tb(655, 'Test 2: the line closes', 5, 100, [['Error', 'none', 5, '@no'], ['Reason for the stop', 'None', 7, '@empty']]);
    s += part(label(0, 540, 'Status 200, but broken', null, { left: 85 }), { on: 4, now: ['4@still'], wait: '@still' }) + part(label(0, 540, 'Looks like a normal end', null, { left: 655 }), { on: 6, now: ['6@complete'], wait: '@complete' });
    s += t.note(85, 600, 'Real runs. We broke both streams on purpose, with a small program between the app and the model.', { on: 3, wait: '@test' });
    return { s: s };
  };

  // step 13: the check in code
  S[13] = function () {
    var K = k.tok.k, Z = k.tok.s, s = t.code(85, 112, 590, 'Read the stream', [
      [K('for') + ' e ' + K('in') + ' stream:', 1, ['2@code'], 150], ['  ' + K('if') + ' e.type == ' + Z('"content_block_delta"') + ':', 2, ['2@collects'], '@collects'], ['    text += e.delta.text', 2, ['2@collects'], L(2, '@collects') + 200], ['    show(e.delta.text)', 2, ['2@shows'], '@shows'],
      ['  ' + K('elif') + ' e.type == ' + Z('"message_delta"') + ':', 3, ['3@reason'], '@reason'], ['    reason = e.delta.stop_reason', 3, ['3@reason'], L(3, '@reason') + 200], ['  ' + K('elif') + ' e.type == ' + Z('"message_stop"') + ':', 3, ['3@end'], '@end'], ['    ended = ' + K('True'), 3, ['3@end'], L(3, '@end') + 200]], { on: 0 });
    s += t.code(692, 112, 503, 'Check the end', [[K('if') + ' ended ' + K('and') + ' reason == ' + Z('"end_turn"') + ':', 4, ['4@did', '4@reason'], '@did'], ['  save(text)', 5, ['5@saves'], '@saves'], [K('else') + ':', 6, ['6@not'], '@not'], ['  mark(' + Z('"not complete"') + ')', 6, ['6@marks'], '@marks']], { on: 1, wait: '@check' });
    s += part(text(704, 400, 'Real runs of this check', B), KP({ on: 7, wait: 100 }));
    [['The full stream', 'saved', 'ok', '@check'], ['Error after step 9', 'not complete', 'bad', '@both'], ['Line closed after step 9', 'not complete', 'bad', '@broken']].forEach(function (q, i) { var y = 446 + i * 56; s += part('<rect class="hl" x="692" y="' + (y - 26) + '" width="503" height="50" rx="9"/>' + t.badge(720, y, q[2]) + text(748, y + 8, q[0]) + text(1183, y + 8, q[1], { a: 'end', s: t.bold }), KP({ on: 7, now: ['7' + q[3]], wait: q[3] })); });
    s += t.note(85, 546, 'Shortened from the program that we ran', { on: 1, wait: 300 });
    return { s: s };
  };

  // step 14: start again or continue
  S[14] = function () {
    var s = '', X = 560, w = 635, row = function (y, h, q, o) { return part(sheet(X, y, w, h) + text(X + 26, y + 44, q, B), KP(o)); };
    s += k.solid(draw('Figure', 160, 330, 1.72, Object.assign({ pose: 'phone' }, t.WIFE)), { on: 0, now: ['2@wife'] }, k.halo(160, 330, 52, 24)) + part(label(160, 374, 'His wife'), { on: 0, now: ['2@wife'] });
    s += part(k.paper(262, 124, 236, 284, 'Shopping list', '#5E9698'), KP({ on: 0 }));
    ['Flour', 'Sugar', 'Salt', 'Soap', 'Shampoo', 'Yeast'].forEach(function (g, i) { var y = 216 + i * 34; s += part('<rect class="hl" x="272" y="' + (y - 25) + '" width="216" height="33" rx="7"/>' + text(320, y, g) + (i < 4 ? k.tick(294, y - 8) : ''), KP({ on: 0, now: i === 4 ? ['2@fifth'] : [] })); });
    s += t.model(160, 510, .78, 'n14', { on: 3, now: ['3@model'], wait: '@model' }, 'Model') + part(arrow('M242,510 H280', [294, 510], NAVY), { on: 3, cls: 'draw keep', wait: '@starts' }) + part(label(0, 510, 'From the first word', null, { left: 304 }), { on: 3, now: ['3@first'], wait: '@first' });
    s += part(text(X, 142, 'What did Daniel see?', B), KP({ on: 1, wait: '@break' }));
    s += row(166, 124, 'No words', { on: 4, now: ['4@no'], wait: '@no' }) + part(arrow('M' + (X + 28) + ',248 H' + (X + 58), [X + 72, 248], NAVY), { on: 4, cls: 'draw keep', wait: '@sends' }) + part(text(X + 88, 256, 'Send the question again'), KP({ on: 4, wait: '@question' }));
    s += row(314, 176, 'Some words', { on: 5, now: ['5@some'], wait: '@some' }) + part(arrow('M' + (X + 28) + ',396 H' + (X + 58), [X + 72, 396], NAVY), { on: 5, cls: 'draw keep', wait: '@removes' }) + part(text(X + 88, 404, 'Remove them and start again'), KP({ on: 5, wait: '@removes' }));
    s += part(arrow('M' + (X + 28) + ',448 H' + (X + 58), [X + 72, 448], NAVY), { on: 6, cls: 'draw keep', wait: '@saved' }) + part('<rect class="hl" x="' + (X + 78) + '" y="428" width="530" height="42" rx="8"/>' + text(X + 88, 456, 'Send the saved words and ask for the rest'), KP({ on: 6, now: ['6@rest'], wait: '@saved' }));
    s += part(label(0, 548, 'Each time: check the end mark', null, { left: X }), { on: 7, now: ['7@check'], wait: '@check' });
    return { s: s, go: { 3: function (mv) { k.pulse('n14', mv, [L(3, '@model'), L(3, '@call')]); } } };
  };

  // step 15: one thing to do
  S[15] = function () {
    var s = t.chat(85, 112, 390, { on: 0 }, { on: 0 }, function (i) { return i === 9 ? 0 : { on: 0, now: i ? [] : ['1@first'] }; }), X = 540, w = 655;
    s += part(label(0, 142, 'First words: early', null, { left: X }), { on: 1, now: ['1@first'], wait: '@first' }) + part(label(0, 142, 'End mark: the answer is complete', null, { left: X + k.tw('First words: early') + 48 }), { on: 1, now: ['1@end'], wait: '@end' });
    [['Ask for a long answer', 3, '@ask'], ['Switch the network off in the middle', 3, '@switch'], ['Does the app say: not complete?', 4, '@say'], ['If not, add the check for the end mark', 5, '@add']].forEach(function (q, i) {
      var y = 204 + i * 102; s += part(sheet(X, y, w, 80) + '<circle cx="' + (X + 44) + '" cy="' + (y + 40) + '" r="21" fill="#E6ECF6" stroke="#8DA3C4" stroke-width="1.5"/>' + text(X + 44, y + 48, String(i + 1), { a: 'middle', s: t.bold }), KP({ on: 2, now: [q[1] + q[2]], wait: i * 160 })) + part(text(X + 84, y + 48, q[0], i === 3 ? B : {}), KP({ on: q[1], wait: q[2] }));
    });
    s += part(label(280, 587, 'This answer is not complete'), { on: 4, now: ['4@not', '5@check'], wait: '@not' });
    return { s: s };
  };
})();
