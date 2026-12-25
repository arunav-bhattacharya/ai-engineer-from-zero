/* Steps 10 to 17: the retry, what never gets better, the three calls, the breakfast, the pairs, await, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, VIC = k.CAST.Victor, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };

  S[10] = function () {
    var s = '', x = [96, 330, 660], w = 150, y = 180;
    s += t.txt(96, 146, 'The tries of the loop', { on: 0, now: ['4@loop'] }, B) + ['503', '503', '200'].map(function (q, i) { return t.ghost(x[i], y, w, 90, { on: 0 }) + t.bar(x[i], y, w, 90, i < 2 ? '#F4E2DD' : '#E6EFE6', i < 2 ? RED : GREEN, q, i === 0 ? { on: 1, wait: '@five', now: ['1@five', '5@first'] } : { on: 5, wait: i === 1 ? '@two' : '@third', now: [i === 1 ? '5@two' : '5@answer'] }) + t.txt(x[i] + w / 2, y + 128, 'Try ' + (i + 1), { on: 0 }, MID); }).join('');
    s += t.ghost(1034, y, w, 90, { on: 0 }) + t.txt(1034 + w / 2, y + 128, 'Try 4', { on: 0, now: ['7@four'] }, MID) + t.no(1034 + w / 2, y + 45, { on: 7, wait: '@gives' });
    s += [[246, 330, '0.2 s'], [480, 660, '0.4 s'], [810, 1034, '0.8 s']].map(function (q, i) { return part('<path d="M' + (q[0] + 8) + ',' + (y + 45) + ' H' + (q[1] - 8) + '" stroke="' + NAVY + '" stroke-width="3" stroke-dasharray="7 7"/>' + text((q[0] + q[1]) / 2, y + 30, q[2], MB), KP({ on: 6, wait: L(6, i ? '@double' : '@waits') + (i > 1 ? 400 : 0) })); }).join('');
    s += t.paper(96, 360, 520, 200, 'The answer 503', RED, { on: 0, now: ['1@five', '2@service'] }) + t.txt(122, 470, 'The service is not available now', { on: 2, wait: '@service' }, B) + t.txt(122, 522, 'A second try can help', { on: 3, wait: '@second' }, G);
    s += t.who(VIC, 760, 540, 1.7, { on: 0, now: ['4@victor'] }, {}, 'Victor') + t.block(884, 390, 300, 66, 'Double each wait', '#DCE5F4', '#8DA3C4', { on: 6, now: ['6@double'], wait: '@double' }) + t.block(884, 484, 300, 66, 'Stop after 4 tries', '#F4E2DD', RED, { on: 7, now: ['7@after'], wait: '@after' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 654;
    s += t.who(VIC, 300, 460, 2.2, { on: 0, off: 3 }, {}, 'Victor') + t.paper(96, 112, 530, 246, 'Repeat', GREEN, { on: 3, wait: 0, now: ['3@repeats'] }) + [['Timeouts', '@timeouts'], ['Lost connections', '@lost'], ['Server errors: 5xx', '@server'], ['Too many requests: 429', '@many']].map(function (q, i) { return t.txt(122, 212 + i * 40, q[0], { on: 3, wait: q[1] }) + t.ok(586, 204 + i * 40, { on: 3, wait: q[1] }); }).join('');
    s += t.paper(X, 112, 530, 246, 'Do not repeat', RED, { on: 0, now: ['1@never', '2@bad'] }) + t.txt(X + 26, 218, 'A bad request: other 4xx', { on: 2, wait: '@bad' }, B) + t.no(X + 490, 210, { on: 2, wait: '@bad' }) + t.txt(X + 26, 270, 'It stays bad', { on: 2, wait: '@stays' }, BAD);
    s += t.block(96, 396, 240, 62, 'Try 1: 40 dollars', '#DCE5F4', '#8DA3C4', { on: 4, wait: '@write', now: ['4@write', '5@payment'] }) + t.block(96, 484, 240, 62, 'Try 2: 40 dollars', '#DCE5F4', '#8DA3C4', { on: 5, now: ['5@two'], wait: '@two' });
    s += t.tag('key K-7', 440, 427, { on: 6, now: ['6@key'], wait: '@key' }) + t.tag('key K-7', 440, 515, { on: 6, now: ['6@key'], wait: '@same' }) + t.ar('M516,427 H618', [630, 427], { on: 6, wait: '@key' }) + t.ar('M516,515 H618', [630, 515], { on: 6, wait: '@same' });
    s += t.paper(X, 386, 530, 172, 'The partner', '#5E9698', { on: 6, wait: 0, now: ['6@partner'] }) + t.txt(X + 26, 486, 'One payment of 40 dollars', { on: 6, wait: '@partner' }, G) + t.ok(X + 490, 478, { on: 6, wait: '@partner' }) + t.txt(X + 26, 534, 'Same key: a repeat, no new work', { on: 6, wait: '@repeat' });
    s += t.tag('Only what can get better, and only a few tries', 460, 608, { on: 7, now: ['7@only', '7@stop'], wait: 0 }) + t.note(1184, 608, 'Example payment', { on: 4, wait: '@write' }, 'end');
    return { s: s };
  };

  var X0 = 330, U = 230;
  S[12] = function () {
    var s = '', y = 150, bc = ['#DCE5F4', '#8DA3C4'];
    s += t.txt(96, y + 34, 'One by one', { on: 0, now: ['1@after'] }, B) + [0, 1, 2].map(function (i) { return t.ghost(X0 + i * U, y, U - 8, 54) + t.bar(X0 + i * U, y, U - 8, 54, bc[0], bc[1], 'Call ' + (i + 1), { on: 1, wait: L(1, '@three') + i * 300, now: ['1@three', '2@waits'] }); }).join('') + t.txt(X0 + 3 * U + 20, y + 36, '3 s', { on: 1, wait: '@seconds' }, { s: 'font-size:32px;font-weight:650' });
    s += t.txt(96, y + 160, 'All at once', { on: 0, now: ['5@one'] }, B) + [0, 1, 2].map(function (i) { return t.ghost(X0, y + 92 + i * 68, U - 8, 54) + t.bar(X0, y + 92 + i * 68, U - 8, 54, '#E6EFE6', GREEN, 'Call ' + (i + 1), { on: 5, wait: L(5, '@three') + i * 150, now: ['5@together'] }); }).join('') + t.txt(X0 + U + 20, y + 196, '1 s', { on: 6, wait: '@one' }, { s: 'font-size:32px;font-weight:650;fill:#4C7A57' });
    s += t.axis(X0, 460, 3 * U + 20, 3, U, 's') + t.paper(680, 236, 504, 180, 'async_demo.py', '#84749B', { on: 4, wait: 0, now: ['4@function'] }) + t.line(692, 330, 480, 'async def fetch(...)', { on: 4, wait: '@async', now: ['4@async'] }) + t.line(692, 384, 480, 'await asyncio.gather(...)', { on: 5, wait: '@waits', now: ['5@together'] });
    s += t.tag('Most of the time: a wait', 230, 580, { on: 2, now: ['2@waits'], wait: '@waits' }) + t.tag('Like coroutines in Kotlin', 560, 580, { on: 3, now: ['3@coroutines'], wait: '@coroutines' }) + t.tag('One thread waits for all three', 940, 580, { on: 5, now: ['5@thread'], wait: '@thread' });
    return { s: s };
  };

  // the kitchen: the table with the kettle, the toaster, the pan
  var R = { x: 400, y: 384, f: 1.45 }, at = function (u, v, z) { return t.at(R, u, v, z || 0); };
  var steam = function (x, y) { return '<path d="M' + (x - 8) + ',' + y + ' q-7,-9 0,-18 t0,-18 M' + (x + 8) + ',' + y + ' q-7,-9 0,-18 t0,-18" fill="none" stroke="#8DA3C4" stroke-width="3" stroke-linecap="round"/>'; };
  var kitchen = function (who, th, on) {
    var tb = at(16, -8), z = at(-52, -8), s = t.pic('Kitchen', R.x, R.y, R.f, { on: 0 }), p = [[tb[0] - 62, tb[1] - 74], [tb[0] - 2, tb[1] - 46], [tb[0] + 60, tb[1] - 16]];
    s += part(k.halo(z[0], z[1], 40, 19) + draw('Figure', z[0], z[1], 1.55, VIC), KP({ on: 0, now: who })) + t.tag('Victor', 190, 540, { on: 0, now: who });
    s += t.pic('KitchenTable', tb[0], tb[1], 2.1, { on: 0 }, {}, [80, 38]);
    s += t.pic('Kettle', p[0][0], p[0][1], 1.5, { on: 0, now: th[0] }) + part(steam(p[0][0], p[0][1] - 52), KP(on[0]));
    s += part(k.halo(p[1][0], p[1][1], 34, 16) + draw('Toaster', p[1][0], p[1][1], 1.5, {}), KP({ on: 0, now: th[1] })) + part(draw('Toaster', p[1][0], p[1][1], 1.5, { bread: 1 }), KP(on[1]));
    s += t.pic('Pan', p[2][0], p[2][1], 1.6, { on: 0, now: th[2] }) + part(steam(p[2][0], p[2][1] - 26), KP(on[2]));
    return s;
  };
  var X1 = 800, V = 116, lab = ['Water', 'Toast', 'Eggs'];
  S[13] = function () {
    var s = kitchen(['1@victor', '3@he', '4@he'], [['2@water', '3@kettle'], ['2@toast', '4@toaster'], ['2@eggs', '5@eggs']], [{ on: 3, wait: '@kettle', off: '4@puts' }, { on: 4, wait: '@bread', off: '5@last' }, { on: 5, wait: '@eggs', off: 6 }]);
    s += t.paper(764, 116, 420, 380, 'One after the other', RED, { on: 0, now: [] }) + lab.map(function (q, i) { var y = 206 + i * 72; return t.ghost(X1 + i * V, y, V - 6, 52) + t.bar(X1 + i * V, y, V - 6, 52, '#DCE5F4', '#8DA3C4', q, { on: [3, 4, 5][i], wait: ['@waits', '@puts', '@makes'][i], now: [['3@waits', '4@waits', '5@eggs'][i]] }); }).join('') + part('<path d="M' + X1 + ',434 h' + 3 * V + '" stroke="#8793AC" stroke-width="2.4"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (X1 + i * V) + ',434 v9" stroke="#8793AC" stroke-width="2.4"/>' + text(X1 + i * V, 468, String(i * 4) + (i === 3 ? '' : ''), MID); }).join(''), KP({ on: 0 }));
    s += t.tag('4 minutes for each thing', 974, 542, { on: 2, now: ['2@four'], wait: '@four' }) + t.tag('12 minutes, and cold water', 974, 596, { on: 6, now: ['6@twelve'], wait: '@twelve' });
    return { s: s };
  };
  S[14] = function () {
    var s = kitchen(['1@he', '2@victor', '3@he', '5@victor'], [['1@kettle'], ['1@toaster'], ['1@pan']], [{ on: 1, wait: '@kettle', off: 4 }, { on: 3, wait: '@ready' }, { on: 1, wait: '@pan', off: 4 }]);
    s += t.paper(764, 116, 420, 380, 'All three at once', GREEN, { on: 0, now: ['2@three'] }) + lab.map(function (q, i) { var y = 206 + i * 72; return t.ghost(X1, y, V - 6, 52) + t.bar(X1, y, V - 6, 52, '#E6EFE6', GREEN, q, { on: 1, wait: ['@kettle', '@toaster', '@pan'][i], now: ['2@same'] }); }).join('') + part('<path d="M' + X1 + ',434 h' + 3 * V + '" stroke="#8793AC" stroke-width="2.4"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (X1 + i * V) + ',434 v9" stroke="#8793AC" stroke-width="2.4"/>' + text(X1 + i * V, 468, String(i * 4), MID); }).join(''), KP({ on: 0 })) + t.txt(X1 + V + 70, 270, 'no wait', { on: 6, wait: '@stopped' }, G) + t.txt(X1 + V + 70, 306, 'between things', { on: 6, wait: '@between' }, G);
    s += t.tag('4 minutes', 974, 542, { on: 4, now: ['4@four'], wait: '@four' }) + t.tag('Still one person', 974, 596, { on: 5, now: ['5@one'], wait: '@still' });
    return { s: s };
  };

  S[15] = function () {
    var s = t.txt(290, 132, 'The kitchen', { on: 0 }, B) + t.txt(740, 132, 'The code', { on: 0 }, B), rows = [['Kettle, toaster, pan', 'The three calls', 1, '@calls', '@kettle', '#DCE5F4', '#8DA3C4'], ['Victor', 'The one thread', 2, '@thread', '@victor', '#DCE5F4', '#8DA3C4'], ['Start all, then wait', 'asyncio.gather(...)', 3, '@gather', '@starts', '#E6EFE6', GREEN], ['Look after another thing', 'await', 4, '@await', '@another', '#E6EFE6', GREEN]];
    var ic = [function (x, y) { return draw('Kettle', x, y + 20, 1.7, {}); }, function (x, y) { return draw('Figure', x, y + 40, 1.05, VIC); }, function (x, y) { return draw('Kettle', x - 42, y + 14, .95, {}) + draw('Toaster', x, y + 16, 1, {}) + draw('Pan', x + 42, y + 14, .95, {}); }, function (x, y) { return draw('Toaster', x, y + 20, 1.7, { bread: 1 }); }];
    rows.forEach(function (q, i) {
      var y = 208 + i * 116;
      s += part(ic[i](176, y), KP({ on: 0 })) + t.block(270, y - 30, 320, 60, q[0], '#fff', '#AEB8CB', { on: 0, now: [q[2] + q[4]] }) + t.ar('M606,' + y + ' H708', [720, y], { on: q[2], wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) + 150 }) + t.block(740, y - 30, 444, 60, q[1], q[5], q[6], { on: q[2], wait: q[3], now: [q[2] + q[3]] });
    });
    return { s: s };
  };

  S[16] = function () {
    var s = '';
    s += t.paper(96, 118, 530, 330, 'A call with no await', RED, { on: 0, now: ['3@calls', '1@trap'] }) + t.line(108, 226, 506, 'fetch(client, 1)', { on: 3, wait: '@calls', now: ['3@forgets'] }) + t.txt(122, 290, '?', { on: 2, wait: '@guess', off: 4 }, { s: 'font-size:40px;font-weight:650' }) + t.txt(122, 290, 'Nothing runs', { on: 4, wait: 0 }, BAD) + t.txt(122, 346, 'Kotlin: no build', { on: 5, wait: '@refuses' }) + t.txt(122, 402, 'Python: only a warning', { on: 5, wait: '@warning' }) + t.txt(596, 290, 'no request', { on: 6, wait: '@never' }, Object.assign({ a: 'end' }, B));
    s += t.paper(654, 118, 530, 330, 'A normal sleep in async code', RED, { on: 0, now: ['7@second'] }) + t.line(666, 226, 506, 'time.sleep(1)', { on: 7, wait: '@sleep', now: ['7@sleep'] }) + ['Call 1', 'Call 2', 'Call 3'].map(function (q, i) { return t.block(680 + i * 164, 262, 150, 56, q, '#E6EFE6', GREEN, { on: 0, off: '8@stop' }) + t.block(680 + i * 164, 262, 150, 56, q, '#F1F3F7', '#8793AC', { on: 8, wait: L(8, '@stop') + i * 120 }); }).join('') + t.txt(680, 372, 'The one thread is blocked', { on: 8, wait: '@blocks' }, BAD) + t.txt(680, 416, 'All calls stop', { on: 8, wait: '@stop' }, BAD);
    s += t.block(96, 484, 530, 64, 'await fetch(client, 1)', '#E6EFE6', GREEN, { on: 9, now: ['9@await'], wait: '@forget' }) + t.block(654, 484, 530, 64, 'await asyncio.sleep(1)', '#E6EFE6', GREEN, { on: 9, now: ['9@slow'], wait: '@slow' });
    s += t.tag('2 traps', 640, 600, { on: 7, now: ['7@trap'], wait: '@trap' });
    return { s: s };
  };

  S[17] = function () {
    var s = '', c = [[['Three calls together', 'one thread waits for all'], 2, '@three', '#6E86AB'], [['Narrow errors', 'and your own names'], 3, '@narrow', '#5E9698'], [['The word with', 'it closes what you open'], 4, '@with', GREEN], [['A timeout', 'on each client'], 5, '@timeout', '#84749B'], [['A second try', 'only for what can get better'], 5, '@repeat', RED], [['The word await', 'before each async call'], 6, '@await', NAVY]];
    s += c.map(function (q, i) { var x = 96 + (i % 2) * 400, y = 124 + Math.floor(i / 2) * 128; return t.ghost(x, y, 384, 96, { on: 0, off: q[1], wait: L(q[1], q[2]) }) + t.card(x, y, 384, q[0], { on: q[1], wait: q[2], now: [q[1] + q[2]] }, q[3]); }).join('') + part('<rect x="270" y="262" width="436" height="76" rx="12" fill="#FBFAF7"/>' + text(488, 307, 'Correct and fast: but how?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2, wait: 0 }));
    s += t.who(VIC, 1050, 420, 1.9, { on: 0, now: ['7@now'] }, {}, 0) + t.tag('Victor', 1050, 474, { on: 0, now: ['7@now'] });
    s += t.ltag('1  Start the partner service', 96, 560, { on: 7, now: ['7@start'], wait: '@start' }) + t.ltag('2  One by one', 440, 560, { on: 8, now: ['8@one'], wait: '@run' }) + t.ltag('3  All at once', 650, 560, { on: 8, now: ['8@once'], wait: '@all' });
    return { s: s };
  };
})();
