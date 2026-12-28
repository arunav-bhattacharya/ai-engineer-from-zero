/* Steps 2 to 8: the alert, the rules, the juice, the kill switch, one second or thirty, the rollback */
(function () {
  var k = KIT, S = k.S, t = k.v13, w4 = k.work, v = k.studio, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, halo = k.halo, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, bold = 'font-weight:650', B = t.B, KP = t.KP, SX = t.SX;
  var wire = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  t.no = function (i) { var q = t.cr(i, 1); return '<ellipse cx="' + q[0] + '" cy="' + (q[1] - 2) + '" rx="42" ry="22" fill="none" stroke="#B9A5A0" stroke-width="2" stroke-dasharray="6 5"/>' + k.cross(q[0], q[1] - 2); };
  // step 2: the real alert, the bill, and the one changed line
  S[2] = function () {
    var s = '', X = 96, F = k.tokd;
    s += w4.win(X, 108, 620, 150, 'Alert from the bill app', 'mail', { on: 0, now: ['1@alert'] }) + w4.txt(X + 26, 200, 'City Power, $84.20', { on: 0 }, { c: 'k' }) + w4.txt(X + 26, 236, 'The app says: pay on August 7', { on: 2, now: ['2@august'], wait: '@answer' }, B) + w4.who('Zoe', 1000, 236, 1.3, { on: 0, now: ['1@zoe'] });
    s += w4.win(X, 286, 620, 120, 'The bill', 'bill', { on: 3, now: ['3@bill'], wait: 0 }) + w4.txt(X + 26, 382, 'due  07/08/2026', { on: 3, now: ['4@numbers'], wait: '@bill' }, B) + part(label(0, 372, 'July 8', null, { right: 690 }), { on: 3, now: ['3@july'], wait: '@july' });
    s += w4.ide(X, 436, 1088, 140, 'the new billing client', { on: 5, now: ['6@line'], wait: 0 }) + w4.src(X + 12, 512, 1064, ' ', 'month, day, year = map(' + F.k('int') + ', sent.split(' + F.s('"/"') + '))', { on: 5, now: ['5@month'], wait: '@old' }, 'del') + w4.src(X + 12, 552, 1064, ' ', 'day, month, year = map(' + F.k('int') + ', sent.split(' + F.s('"/"') + '))', { on: 5, now: ['5@day', '6@changed'], wait: '@new' }, 'add');
    s += part(label(0, 614, 'August 7 is 30 days too late', null, { left: X }), { on: 6, now: ['6@late'], wait: '@thirty' });
    return { s: s };
  };
  // step 3: the wrong payment goes through the rules; only the comparison with the bill stops it
  S[3] = function () {
    var s = '', G = { x: 640, y: 258, rx: -13, ry: -13 }, c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, X = [-150, 90, 350], html = v.solid('c3f', '', 1060, 20, 'slate', { d: 150, r: 12 }) + ['Amount', 'Day', 'The bill'].map(function (q, i) { return v.solid('c3g' + i, q, 150, 134, i < 2 ? 'mint' : 'violet', { d: 130, r: 14, fs: 29 }); }).join('') + v.solid('c3n', 'Aug 7', 122, 58, 'blue', { d: 60, fs: 28, r: 12 }) + v.solid('c3x', 'Aug 7', 122, 58, 'clay', { d: 60, fs: 28, r: 12 }), th = [['c3f', [[0, c(0, 66)]]], ['c3g0', [[1, c(X[0], -11), 'drop', L(1, '@rules')]]], ['c3g1', [[1, c(X[1], -11), 'drop', L(1, '@rules') + 220]]], ['c3g2', [[4, c(X[2], -11), 'drop', L(4, '@one') - 200]]],
      ['c3n', [[1, c(-440, 27), 'drop', L(1, '@goes')], [2, c(-30, 27), 'go', L(2, '@yes') - 700, 1100], [3, c(212, 27), 'go', L(3, '@yes') - 700, 1100], [4, 0, 'cut', L(4, '@finds')]]], ['c3x', [[4, c(212, 27), 'in', L(4, '@finds') - 40]]]];
    s += v.scene(html, { on: 0 }, 'c3s', k.cam3) + [['Amount: $84.20', 'As on the bill: yes', 2, '@amount', '@yes', GREEN], ['Day: 60 days or less', 'August 7: yes', 3, '@day', '@yes', GREEN], ['The same as the bill?', 'July 8, not August 7: no', 4, '@compares', L(4, '@bill'), RED]].map(function (q, i) { return k.duo(96 + i * 372, 430, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    s += part(label(0, 572, 'It looks every 10 seconds', null, { left: 840 }), { on: 5, now: ['5@seconds'], wait: '@looks' }) + part(label(0, 572, 'What comes first now?', null, { left: 96 }), { on: 6, now: ['6@first'], wait: '@what' });
    return { s: s, go: k.d3(6, th) };
  };
  S[4] = function () {
    var s = t.barn({ peter: { on: 0, now: ['1@peter', '2@he', '5@peter'] } , table: { on: 0, now: ['2@bottles'] } }, { cap: 'old' }), Y = 596;
    s += t.shops({ on: 2, now: ['2@shops', '4@shop'], first: ['2@shops'], wait: '@three' }, 214, 1, 260);
    s += t.sheet(606, 320, 578, 306, { on: 3, wait: '@buys' });
    s += t.bottle(704, Y, 1.2, { cap: 'old' }, { on: 3, off: '4@one', wait: '@buys' }) + part(label(704, 352, 'Old cap'), { on: 3, off: '4@one', wait: '@buys' }) + t.bottle(1076, Y, 1.2, { cap: 'new' }, { on: 3, now: ['3@new'], wait: '@new' }) + part(label(1076, 352, 'New cap'), { on: 3, now: ['3@caps', '5@caps'], wait: '@new' });
    s += t.bottle(704, Y, 1.2, { cap: 'new', bad: 1 }, { on: 4, now: ['4@bottle'], wait: '@one' }) + part(label(704, 352, 'Sour'), { on: 4, now: ['4@sour'], wait: '@sour' });
    s += part(text(890, 440, 'Why is it sour?', { a: 'middle' }), KP({ on: 5, wait: '@why' })) + part(text(890, 482, 'He does not know.', { a: 'middle', c: 'k' }), KP({ on: 5, wait: '@why' })) + part(text(890, 540, 'What is new?', { a: 'middle' }) + text(890, 582, 'The caps', { a: 'middle', s: t.bold }), KP({ on: 5, wait: '@only' }));
    s += part(text(890, 482, 'New caps cost less', { a: 'middle', s: t.bold }), KP({ on: 3, off: '4@calls', wait: '@cost' })) + part(label(SX[0], 284, 'A shop calls'), { on: 4, off: 5, now: ['4@calls'], wait: '@calls' });
    return { s: s };
  };
  S[5] = function () {
    var s = t.barn({ peter: { on: 0, now: ['1@he', '3@he'] }, table: { on: 0, off: '4@old', now: ['1@bottle'] }, table2: { on: 4, now: ['4@caps', '5@bottle'], wait: '@old' }, c2: { cap: 'old' }, f: { pose: 'phone' } }, { cap: 'new' }), i, X = 640;
    s += t.shops({ on: 0, now: ['2@shops', '3@shops'] }) + SX.map(function (_, i) { return t.apples(i, { on: 0 }) + t.juice(i, 1, { on: 0, now: ['4@bottles'] }, { cap: 'new' }, 'j5b' + i) + part(t.no(i), KP({ on: 3, off: '5@shops', wait: L(3, '@sell') + i * 200 })) + t.juice(i, 1, { on: 5, now: ['5@shops'], wait: '@shops' }, { cap: 'old' }); }).join('');
    s += part(label(300, 594, 'Open bottle after bottle?'), { on: 1, off: '3@calls', now: ['1@open'], wait: '@open' });
    for (i = 0; i < 8; i++) s += part(draw('JuiceBottle', X + 30 + i * 68, 600, .5, { cap: 'new', bad: 1 }), KP({ on: 2, off: '3@calls', wait: L(2, '@sell') - 400 + i * 260 }));
    s += part(text(X, 480, 'Sold while he looks for the reason', B), KP({ on: 2, off: '3@calls', wait: '@time' }));
    s += t.calls({ on: 3, off: '4@old', wait: '@calls' }) + part(label(SX[1], 526, 'Please do not sell my juice today'), { on: 3, off: '5@shops', now: ['3@please'], wait: '@please' });
    s += part(text(SX[1], 580, 'Old caps, and the bad bottles come back', { a: 'middle', s: t.bold }), KP({ on: 4, off: 5, wait: '@old' })) + part(text(SX[1], 580, 'A good taste: the shops can sell again', { a: 'middle', s: t.bold }), KP({ on: 5, wait: '@taste' }));
    // the crates with the new caps come back from the shops to the floor of the barn
    var go = {}, way = SX.map(function (_, i) { var a = t.cr(i, 1), b = t.at(t.A, -72 + i * 54, -52); return [b[0] - a[0], b[1] - a[1]]; });
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { SX.forEach(function (_, i) { var a = L(4, '@gets') + i * 180; k.fly('j5b' + i, mv && n === 4, mv && n === 4 ? [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 1000, way[i], 1]] : [[0, n > 3 ? way[i] : [0, 0], 1]]); }); }; });
    return { s: s, go: go };
  };
  // step 6: both versions ask the switch before a payment. The slab closes the way
  S[6] = function () {
    var s = '', T = { rx: -10, ry: -14 }, at = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, T, m); }, html = v.solid('k6o', 'Old version', 190, 78, 'mint', { d: 60, fs: 27, r: 14 }) + v.solid('k6n', 'New version', 190, 78, 'blue', { d: 60, fs: 27, r: 14 }) + v.solid('k6s', 'Switch', 130, 190, 'violet', { d: 90, fs: 30, r: 16 }) + v.solid('k6p', 'Pay', 150, 120, 'slate', { d: 90, fs: 34, r: 16 }) + v.solid('k6w', 'On', 74, 214, 'violet', { d: 170, fs: 32, r: 14 }) + [0, 1].map(function (i) { return v.solid('k6b' + i, '$', 58, 50, 'sand', { d: 40, fs: 30, r: 12 }); }).join(''), g = L(2, '@payment'), a = L(3, '@turns');
    var th = [['k6o', [[0, at(210, 172)]]], ['k6n', [[0, at(210, 300)]]], ['k6s', [[1, at(560, 236), 'drop', L(1, '@switch') - 200]]], ['k6p', [[0, at(1040, 236)]]], ['k6w', [[3, at(790, 226, 30), 'drop', a, 760]]], ['k6b0', [[2, at(900, 190, 40), 'go', g - 300, 1000, at(660, 190, 40)], [3, 0, 'cut', a - 100]]], ['k6b1', [[3, at(700, 262, 40), 'go', a + 700, 700, at(650, 262, 40)]]]];
    s += v.scene(html, { on: 0 }, 'k6z', k.cam3) + [172, 300].map(function (y) { return w4.ar('M328,' + y + ' C400,' + y + ' 400,236 452,236', [466, 236], { on: 2, wait: '@reads' }, NAVY); }).join('') + part(label(0, 372, 'Kill switch', null, { left: 500 }), { on: 1, now: ['1@switch'], wait: '@switch' });
    s += w4.term(96, 408, 530, 112, 'The setting', { on: 2, wait: '@setting' }) + w4.cmd(108, 490, 506, 'actions_paused: False', { on: 2, off: '3@turns', now: ['2@setting'], wait: '@setting' }) + w4.cmd(108, 490, 506, 'actions_paused: True', { on: 3, now: ['3@turns'], wait: '@turns' }) + w4.win(654, 408, 530, 112, 'Bill app', 'chat', { on: 4, now: ['4@app'], wait: 0 }) + w4.txt(678, 500, 'Paused for a moment. Nothing was paid.', { on: 4, now: [], wait: '@customer' });
    s += k.duo(96, 540, 530, 'In a store, outside the code', 'One second, for all versions', { on: 5, now: ['5@setting'], wait: '@outside' }, GREEN, 0, { on: 5, wait: '@versions' }) + k.duo(654, 540, 530, 'In the code', 'A new release: slow', { on: 6, now: ['6@code'], wait: '@part' }, RED, 0, { on: 6, wait: '@release' });
    return { s: s, dy: -6, go: k.d3(6, th) };
  };
  // step 7: the two tries of the drill on one line of time, from the alert to 40 seconds
  S[7] = function () {
    var s = '', T = { rx: -10, ry: -6 }, Y = [262, 462], x = function (q) { return 420 + q * 18; }, at = function (q, y, z) { return Object.assign({ x: x(q), y: y, z: z || 0 }, T); }, html = '', th = [], i;
    [0, 1].forEach(function (r) { html += v.glass('d7g' + r, 860, 128, '', { d: 80, r: 24, e: 7 }); th.push(['d7g' + r, [[1, Object.assign({ x: 750, y: Y[r] }, T), 'slide', L(1, '@step') + r * 200, 600]]]); html += v.solid('d7a' + r, '$', 52, 56, 'clay', { d: 34, fs: 28, r: 12 }); th.push(['d7a' + r, [[r ? 5 : 2, at(-3, Y[r], 0), 'drop', r ? 500 : L(2, '@wrong')]]]); });
    html += v.solid('d7b', 'Customers go back: 30 seconds', 540, 44, 'sky', { d: 40, fs: 25, r: 12 }) + v.solid('d7s', 'Switch', 110, 44, 'violet', { d: 40, fs: 25, r: 12 }); th.push(['d7b', [[4, Object.assign({ x: x(15) + 14, y: Y[0] + 32 }, T), 'slide', L(4, '@thirty'), 700]]], ['d7s', [[5, Object.assign({ x: x(3) + 10, y: Y[1] + 30 }, T), 'drop', L(5, '@switch')]]]);
    for (i = 0; i < 3; i++) { html += v.solid('d7c' + i, '$', 52, 50, 'clay', { d: 34, fs: 28, r: 12 }); th.push(['d7c' + i, [[4, Object.assign({ x: x(6 + i * 12), y: Y[0] - 28 }, T), 'drop', L(4, '@three') + i * 240]]]); }
    s += [['Only go back', '3 more wrong', 0, 1, '@tried', 4, '@three', RED], ['Switch first', 'No other one', 1, 1, '@copy', 6, '@other', GREEN]].map(function (q) { return w4.txt(96, Y[q[2]] - 8, q[0], { on: q[3], wait: q[4] }, B) + w4.txt(96, Y[q[2]] + 28, q[1], { on: q[5], wait: q[6] }, { s: 'font-weight:650;fill:' + (q[2] ? '#4C7A57' : '#8E4636') }); }).join('') + v.scene(html, { on: 0 }, 'd7z', k.cam3);
    s += part(label(0, 126, 'One in four: the new version', null, { left: 96 }), { on: 2, now: ['2@four'], wait: '@one' }) + w4.txt(x(1), 170, 'Alert', { on: 2, wait: '@alert' }, B) + w4.note(1184, 134, 'A simulation with fixed times', { on: 1, wait: '@copy' }, 'end') + part(label(0, 582, 'First stop, last look for the reason', null, { left: 96 }), { on: 7, now: ['7@stop'], wait: '@stop' });
    return { s: s, go: k.d3(7, th) };
  };
  // step 8: two saved versions with their customers; one command moves all of them
  S[8] = function () {
    k.dir = 'bill-app';
    var s = '', T = { rx: -9, ry: -12 }, O = Object.assign({ x: 370, y: 264 }, T), N = Object.assign({ x: 916, y: 264 }, T), i, html = v.glass('r8o', 470, 176, '', { d: 90, r: 24, e: 7 }) + v.glass('r8n', 470, 176, '', { d: 90, r: 24, e: 7 }) + v.solid('r8a', 'Old', 104, 84, 'mint', { d: 50, fs: 28 }) + v.solid('r8b', 'New', 104, 84, 'blue', { d: 50, fs: 28 }), th = [['r8o', [[2, O, 'slide', L(2, '@saves') - 200, 700]]], ['r8n', [[2, N, 'slide', L(2, '@saves'), 700]]], ['r8a', [[2, v.on(O, { x: -160, y: 0, z: -14 }), 'drop', L(2, '@version')]]], ['r8b', [[2, v.on(N, { x: -160, y: 0, z: -14 }), 'drop', L(2, '@version') + 200]]]], sl = function (P, n) { return v.on(P, { x: -66 + (n % 6) * 50, y: -26 + Math.floor(n / 6) * 52, z: -14 }); };
    for (i = 0; i < 12; i++) { html += v.solid('r8c' + i, '', 40, 40, 'sand', { d: 30, r: 20 }); th.push(['r8c' + i, i < 9 ? [[2, sl(O, i), 'drop', L(2, '@version') + 300 + i * 40, 480]] : [[2, sl(N, i - 9), 'drop', L(2, '@version') + 300 + i * 40, 480], [5, sl(O, i), 'go', L(5, '@sends') + (i - 9) * 160, 900]]]); }
    // sentence 1: back from the new version to the old one
    s += v.scene(v.solid('r8x', 'Old version', 270, 116, 'mint', { d: 56, fs: 32, r: 20 }) + v.solid('r8y', 'New version', 270, 116, 'blue', { d: 56, fs: 32, r: 20 }), { on: 0, off: '2@apps' }, 'r8z1', k.cam3) + part(arrow('M744,290 H556', [542, 290], NAVY, { a: 180 }), wire({ on: 1, off: '2@apps', wait: '@back' }));
    th.push(['r8x', [[1, Object.assign({ x: 400, y: 290 }, T), 'drop', L(1, '@time') - 200]]], ['r8y', [[1, Object.assign({ x: 886, y: 290 }, T), 'drop', 300]]]);
    s += [['helper-00001', 134, '75%', '100%'], ['helper-00002', 680, '25%', '0%']].map(function (q, j) { return w4.txt(q[1], 142, q[0], { on: 2, wait: '@saves' }, B) + part(text(q[1] + 470, 142, q[2], { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: 2, off: '5@sends', wait: '@version' })) + part(text(q[1] + 470, 142, q[3], { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: 5, now: [], wait: '@sends' })); }).join('') + v.scene(html, { on: 0 }, 'r8z', k.cam3);
    s += part(label(0, 394, 'Revision: a saved version that never changes', null, { left: 134 }), { on: 3, now: ['3@revision'], wait: '@revision' }) + part(label(0, 394, 'Kept, to study it', null, { left: 680 }), { on: 6, now: ['6@stays'], wait: '@stays' });
    s += w4.term(96, 432, 1088, 156, 'Terminal: Cloud Run', { on: 5, wait: 0 }) + w4.cmd(108, 510, 1064, '$ gcloud run services update-traffic bill-pay-helper \\', { on: 5, now: ['5@command'], wait: '@command' }) + w4.cmd(108, 556, 1064, '    --region "$REGION" --to-revisions helper-00001=100', { on: 5, now: ['5@command'], wait: '@command' });
    return { s: s, go: k.d3(6, th) };
  };
})();
