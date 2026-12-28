/* Steps 12 to 14: the wait of Nora, on one scale (1 second = 268 units). Step 12: the four parts and their sum. Step 13: the same row, and a second one with the first sentence only. Step 14: a pause of 0.7 seconds and a limit of 0.5 or 0.8.
   Colours: grey = silence, blue = text, violet = the model, green = the voice */
(function () {
  var k = KIT, S = k.S, v = k.studio, w = k.work, t = k.w3, h = k.w6, u = k.o12, n = k.nums, d = k.dw, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, X = 96, U = 268, MB = { a: 'middle', s: B.s }, KC = { a: 'middle', c: 'k' }, SIL = '#7D8AA3', T = u.T;
  var F0 = function (x, y) { return { x: x, y: y, z: 0, rx: -10, ry: 0 }; }, R1 = [['silence', .8, 'slate', SIL], ['text', .3, 'sky', C.blue], ['the model', 1.4, 'violet', C.violet], ['the voice', 1.5, 'mint', C.green]], R2 = [['silence', .8, 'slate', SIL], ['text', .3, 'sky', C.blue], ['model', .4, 'violet', C.violet], ['the voice', 1.1, 'mint', C.green]];
  var x0 = function (R, i) { var a = 0, j; for (j = 0; j < i; j++) a += R[j][1]; return X + a * U; }, mid = function (R, i) { return x0(R, i) + R[i][1] * U / 2; };
  // the scale in seconds under a row
  function secs(y, N, o) { var s = '<path d="M' + X + ',' + y + ' H' + (X + N * U) + '" stroke="#7F8DA8" stroke-width="2.4"/>', i; for (i = 0; i <= N; i++) s += '<path d="M' + (X + i * U) + ',' + (y - 6) + ' v12" stroke="#7F8DA8" stroke-width="2.4"/>' + text(X + i * U, y + 32, i + ' s', { a: i ? 'middle' : 'start', c: 'k' }); return part(s, KP(o)); }
  function row3(id, R) { return R.map(function (r, i) { return v.solid(id + i, r[0], r[1] * U - 4, 74, r[2], { d: 44, r: 12, fs: 24 }); }).join(''); }
  function ghost(x1, x2, y, s, o, H) { H = H || 50; return part('<rect class="hl" x="' + (x1 - 4) + '" y="' + (y - H / 2 - 5) + '" width="' + (x2 - x1 + 8) + '" height="' + (H + 10) + '" rx="13"/><rect class="own" x="' + (x1 + 2) + '" y="' + (y - H / 2 + 1) + '" width="' + (x2 - x1 - 4) + '" height="' + (H - 2) + '" rx="10" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="7 6"/>' + (s ? text((x1 + x2) / 2, y + 8.2, s, MB) : ''), KP(o)); }

  S[12] = function () {
    var s = '', Y = 236, W3 = [[2, '@silence'], [3, '@writes'], [3, '@model'], [3, '@voice']], NB = [[4, '@zero', '0.8'], [5, '@zero', '0.3'], [6, '@one', '1.4'], [7, '@one', '1.5']];
    s += t.txt(X, 136, 'The full answer first', { on: 2, wait: 0 }, B) + secs(292, 4, { on: 1, wait: '@seconds' });
    s += part(k.ink.portrait(186, 494, 2, 'cu11', 1, {}), KP({ on: 1, off: 2, wait: '@nora' })) + t.tag('Nora', 186, 540, { on: 1, off: 2, now: ['1@nora'], wait: '@nora' }) + t.txt(312, 440, 'Nora asks for a longer answer', { on: 1, off: 2, wait: '@asks' }, B) + t.txt(312, 480, 'Then she hears nothing', { on: 1, off: 2, wait: '@nothing' });
    s += t.rect2(X, Y - 37, 4 * U, 74, { on: 1, wait: '@asks' }) + ['1 s', '2 s', '3 s', 'almost 4 s'].map(function (q, i) { return h.block(X + i * U + 3, Y - 34, U - 6, 68, q, h.EMPTY, { on: 1, off: 2, wait: '@nothing+' + i * 420 }); }).join('');
    s += v.scene(row3('w2a', R1), { on: 1 }, 'w2cam', [2600, '50% 36%']);
    s += R1.map(function (r, i) { return d.at(mid(R1, i), 172, NB[i][2], r[3], { on: NB[i][0], now: [NB[i][0] + NB[i][1]], wait: NB[i][1] }, 66, 40); }).join('');
    // the sum grows with each block
    s += d.tx(X, 376, 'Seconds together', { on: 4, now: [], wait: 0 }, B);
    [[428, 5, ['0.8', SIL], ['0.3', C.blue], '1.1', '@together', 0, '@zero', '@one'], [492, 6, ['1.1', 0], ['1.4', C.violet], '2.5', '@makes', 0, '@one', '@two'], [556, 7, ['2.5', 0], ['1.5', C.green], '4.0', '@so', 0, '@one', '@four']].forEach(function (q) { var o = function (z, nw) { return { on: q[1], now: nw ? [q[1] + z] : [], wait: z }; };
      s += (q[1] === 5 ? d.at(X + 40, q[0], q[2][0], SIL, { on: 4, now: ['4@zero'], wait: '@zero' }, 80, 46) : d.at(X + 40, q[0], q[2][0], q[2][1], o(0), 80, 46)) + d.sg(X + 104, q[0], '+', o(q[7])) + d.at(X + 168, q[0], q[3][0], q[3][1], o(q[7], 1), 80, 46) + d.sg(X + 232, q[0], '=', o(q[8])) + d.res(X + 306, q[0], q[4], o(q[8], 1), 100); });
    s += [[1.1, 5, '@one'], [2.5, 6, '@two'], [4, 7, '@four']].map(function (q) { return part('<path d="M' + (X + q[0] * U) + ',196 V292" stroke="' + C.navy + '" stroke-width="3"/>', KP({ on: q[1], now: [], wait: q[2] })) + (q[0] < 4 ? part(k.label(X + q[0] * U, 351, q[0] + ' s'), { on: q[1], now: [q[1] + q[2]], wait: q[2] }) : ''); }).join('');
    s += u.duo(560, 446, 624, 'Nora waits four seconds', 'Then she hears the first word', { on: 7, now: ['7@four'], wait: '@nora' }, t.RED, { on: 7, wait: '@four' });
    var th = R1.map(function (r, i) { return ['w2a' + i, u.up(W3[i][0], F0(mid(R1, i), Y))]; }), ac = {}; R1.forEach(function (r, i) { var f = ac[W3[i][0]]; ac[W3[i][0]] = function () { if (f) f(); v.move('w2a' + i, true, v.slide(F0(mid(R1, i), Y), T(W3[i][0], W3[i][1], 0), 600, -140)); }; });
    return { s: s, dy: 6, go: u.stage(th, ac, 7) };
  };

  S[13] = function () {
    var s = '', Y = 206, Z = 380, W3 = [[5, '@silence'], [5, '@text'], [3, '@model'], [4, '@voice']], NB = [[5, '@same', '0.8'], [5, '@same', '0.3'], [3, '@zero', '0.4'], [4, '@one', '1.1']];
    s += t.txt(X, 112, 'The full answer first', { on: 0 }, B) + v.scene(row3('w3a', R1) + row3('w3b', R2), { on: 0 }, 'w3cam', [2600, '50% 46%']) + R1.map(function (r, i) { return d.at(mid(R1, i), 146, ['0.8', '0.3', '1.4', '1.5'][i], r[3], { on: 0, now: i > 1 ? ['1@parts'] : [] }, 66, 38); }).join('') + part(k.label(0, 112, '4.0 seconds', null, { right: X + 4 * U }), { on: 0, now: ['6@four'] });
    s += secs(256, 4, { on: 0 }) + t.txt(X, 460, 'Sentence by sentence', { on: 2, wait: '@one' }, B);
    s += ghost(x0(R2, 0), x0(R2, 1), Z, 'silence', { on: 2, off: '5@silence', now: [], wait: '@change' }, 74) + ghost(x0(R2, 1), x0(R2, 2), Z, 'text', { on: 2, off: '5@text', now: [], wait: '@change' }, 74) + ghost(x0(R2, 2), x0(R2, 3), Z, '?', { on: 2, off: '3@model', now: [], wait: '@first' }, 74) + ghost(x0(R2, 3), x0(R2, 4), Z, 'voice: the first sentence', { on: 2, off: '4@voice', now: ['2@speak'], wait: '@speak' }, 74) + ghost(x0(R2, 3), x0(R2, 3) + 1 * U, 452, 'model: the next one', { on: 2, now: ['2@next'], wait: '@while' }, 46);
    s += R2.map(function (r, i) { return d.at(mid(R2, i), 320, NB[i][2], r[3], { on: NB[i][0], now: [NB[i][0] + NB[i][1]], wait: NB[i][1] }, 66, 38); }).join('');
    // the new sum
    var y = 526, o = function (b, z, nw) { return { on: b, now: nw ? [b + z] : [], wait: z }; };
    s += d.at(X + 42, y, '1.1', SIL, o(5, '@one', 1), 84, 46) + d.sg(X + 112, y, '+', o(5, '@one')) + d.at(X + 182, y, '0.4', C.violet, o(3, '@zero', 1), 84, 46) + d.sg(X + 252, y, '+', o(4, '@one')) + d.at(X + 322, y, '1.1', C.green, o(4, '@one', 1), 84, 46) + d.sg(X + 392, y, '=', o(5, '@what')) + d.ask(X + 470, y, { on: 5, off: '6@two', now: ['5@sum'], wait: '@what' }, 110, 46) + d.res(X + 470, y, '2.6', { on: 6, now: ['6@two'], wait: '@two' }, 110);
    s += [['start', 42, 5, '@one'], ['model', 182, 3, '@zero'], ['voice', 322, 4, '@one'], ['seconds', 470, 5, '@what']].map(function (q) { return d.tx(X + q[1], y + 44, q[0], o(q[2], q[3]), KC); }).join('');
    s += u.duo(700, 490, 484, 'One sentence is enough to begin', 'The rest comes while the agent speaks', { on: 1, now: ['1@begin', '2@first'], wait: '@full' }, C.green, { on: 1, wait: '@begin' }) + part(k.label(0, 326, '2.6 seconds', null, { left: X + 2.6 * U + 24 }), { on: 6, now: ['6@two'], wait: '@two' }) + part('<path d="M' + (X + 2.6 * U) + ',336 V424" stroke="' + C.navy + '" stroke-width="3"/>', KP({ on: 6, now: [], wait: '@two' }));
    var th = R1.map(function (r, i) { return ['w3a' + i, function () { return F0(mid(R1, i), Y); }]; }).concat(R2.map(function (r, i) { return ['w3b' + i, u.up(W3[i][0], F0(mid(R2, i), Z))]; })), ac = {}; R2.forEach(function (r, i) { var f = ac[W3[i][0]]; ac[W3[i][0]] = function () { if (f) f(); v.move('w3b' + i, true, v.drop(F0(mid(R2, i), Z), T(W3[i][0], W3[i][1], 0), 560, 40)); }; });
    return { s: s, dy: 14, go: u.stage(th, ac, 6) };
  };

  S[14] = function () {
    var s = '', G0 = 560, P = 270, y = [142, 246, 326, 474], i, g = '', END = 1176;
    var lane = function (yy, a, o) { return d.tx(X, yy, a, o, B); }, line = function (x, y1, y2, c, o) { return part('<path d="M' + x + ',' + y1 + ' V' + y2 + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>', KP(o)); };
    s += d.tx(X, 196, 'The limit for silence', { on: 0, off: 2, now: ['1@silence'] }, B) + d.at(430, 196, '0.8 s', SIL, { on: 0, off: 2, now: ['1@number'] }, 110, 54) + w.ar('M498,196 H556', [570, 196], { on: 1, off: 2, wait: '@why' }) + d.at(652, 196, 'less?', C.ochre, { on: 1, off: 2, now: ['1@shorter'], wait: '@why' }, 130, 54) + w.who('Kate', 940, 260, 1.5, { on: 0, off: 2, now: ['1@kate'] });
    // what Nora says, with the sound under it
    s += lane(y[0], 'Nora', { on: 2, wait: 0 }) + d.bar(236, y[0], G0 - 236, 48, C.navy, '“I want to pay …”', { on: 2, now: ['2@want'], wait: '@says' }) + ghost(G0, G0 + .7 * P, y[0], '0.7 s', { on: 2, now: ['2@thinks'], wait: '@thinks' }) + d.bar(G0 + .7 * P, y[0], END - G0 - .7 * P, 48, C.navy, '“… eighty dollars and 33 cents”', { on: 2, now: ['2@amount'], wait: '@amount' });
    var wave = function (a, b, o) { var q = '', j = 0, x; for (x = a + 8; x < b - 6; x += 11, j++) { var H = 6 + (j * 31 % 17) * 1.3; q += '<path d="M' + x + ',' + (190 - H / 2) + ' v' + H + '"/>'; } return part('<g stroke="#76A7F0" stroke-width="4" stroke-linecap="round">' + q + '</g>', KP(o)); };
    s += wave(236, G0, { on: 2, now: [], wait: '@says' }) + wave(G0 + .7 * P, END, { on: 2, now: [], wait: '@amount' }) + part('<path d="M' + (G0 + 8) + ',190 H' + (G0 + .7 * P - 8) + '" stroke="#B9C6DC" stroke-width="3" stroke-linecap="round"/>', KP({ on: 2, now: [], wait: '@thinks' }));
    // the two limits
    s += [[1, 'Limit 0.5', 3, '@limit'], [2, 'Limit 0.8', 4, '@zero']].map(function (q) { return d.tx(X, y[q[0]], q[1], { on: 2, off: q[2] + q[3], now: [], wait: '@says' }, B) + d.ask(706, y[q[0]], { on: 2, off: q[2] + q[3], now: [], wait: '@says' }, 940, 48); }).join('');
    s += lane(y[1], 'Limit 0.5', { on: 3, now: ['3@limit'], wait: '@limit' }) + d.bar(236, y[1], G0 - 236, 48, C.blue, 'it hears this', { on: 3, now: [], wait: '@limit' }) + d.bar(G0, y[1], .5 * P, 48, SIL, '0.5 s', { on: 3, now: ['3@half'], wait: '@half' }) + line(G0 + .5 * P + 2, y[1] - 32, y[1] + 32, C.clay, { on: 3, wait: '@done' }) + part(k.label(0, y[1], 'Cut: no amount', null, { left: G0 + .5 * P + 20 }), { on: 3, now: ['3@never'], wait: '@done' });
    s += lane(y[2], 'Limit 0.8', { on: 4, now: ['4@eight'], wait: '@zero' }) + d.bar(236, y[2], G0 - 236, 48, C.blue, 'it hears this', { on: 4, now: [], wait: '@zero' }) + d.bar(G0, y[2], .7 * P, 48, SIL, 'it waits', { on: 4, now: ['4@waits'], wait: '@waits' }) + d.bar(G0 + .7 * P + 2, y[2], END - G0 - .7 * P - 2, 48, C.blue, 'and it hears the amount', { on: 4, now: ['4@full'], wait: '@hears' });
    s += d.tx(X, 400, 'The price', { on: 5, now: [], wait: 0 }, B) + d.eq(236, 400, [{ v: '0.8', c: SIL, w: 76, o: { wait: 0 } }, '−', { v: '0.5', c: SIL, w: 76, o: { wait: 0 } }, '=', { v: '0.3 s', r: 1, w: 104, o: { now: ['5@three'], wait: '@three' } }], { on: 5 }) + d.tx(612, 400, 'later for each answer', { on: 5, now: ['5@later'], wait: '@later' });
    s += lane(y[3], 'Thinks 1 s', { on: 6, now: ['6@thinks'], wait: 0 }) + d.bar(236, y[3], G0 - 236, 48, C.blue, 'it hears this', { on: 6, now: [], wait: 0 }) + ghost(G0, G0 + P, y[3], '', { on: 6, now: [], wait: '@thinks' }) + d.bar(G0, y[3], .8 * P, 48, SIL, '0.8 s', { on: 6, now: ['6@second'], wait: '@full' }) + line(G0 + .8 * P + 2, y[3] - 32, y[3] + 32, C.clay, { on: 6, wait: '@limit' }) + part(k.label(0, y[3], 'The limit is too short', null, { left: G0 + P + 16 }), { on: 6, now: ['6@short'], wait: '@short' });
    s += u.duo(X, 524, 532, 'A longer limit', 'Safer, but each answer is later', { on: 7, now: ['7@longer'], wait: '@longer' }, NAVYC, { on: 7, wait: '@safer' }) + u.duo(652, 524, 532, 'A shorter limit', 'Faster, but it can cut a sentence', { on: 7, now: ['7@shorter'], wait: '@shorter' }, C.ochre, { on: 7, wait: '@faster' });
    return { s: s, dy: 4 };
  };
  var NAVYC = C.navy;
})();
