/* Steps 9 to 15: cancel, what is gone, two lists, test and open, which step, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.v13, w4 = k.work, v = k.studio, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, halo = k.halo, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, bold = 'font-weight:650', B = t.B, KP = t.KP, SX = t.SX;
  var wire = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  // step 9: the list of the drill. The revision shows which request is wrong
  S[9] = function () {
    var s = '', X = 96, W = 1088, c = [124, 330, 620, 860], R = [['REQ-8', 'helper-00001', 'July 8'], ['REQ-9', 'helper-00002', 'August 7'], ['REQ-10', 'helper-00001', 'July 8']];
    s += w4.win(X, 108, W, 300, 'The payment requests', 'bill', { on: 1, now: ['2@list'], wait: 0 }) + ['Request', 'Revision', 'Pay on', 'State'].map(function (q, i) { return w4.txt(c[i], 200, q, { on: 1, now: i === 1 ? ['2@revision'] : [] }, { c: 'k' }); }).join('');
    s += R.map(function (r, i) { var y = 256 + i * 56, bad = i === 1; return part(k.hi(X + 12, y - 8, W - 24) + text(c[0], y, r[0], B), KP({ on: 1, now: bad ? ['3@nine', '5@cancels'] : ['5@touch'], wait: L(1, '@something') + i * 150 })) + w4.txt(c[1], y, r[1], { on: 2, wait: L(2, '@revision') + i * 150 }, bad ? B : {}) + w4.txt(c[2], y, r[2], { on: bad ? 3 : 2, wait: bad ? '@wrong' : L(2, '@revision') + i * 150 }, bad ? { s: 'font-weight:650;fill:#8E4636' } : {}) + w4.txt(c[3], y, 'waits for a yes', { on: bad ? 4 : 5, off: bad ? '5@cancels' : 99, wait: bad ? '@waits' : '@touch' }) + (bad ? w4.txt(c[3], y, 'cancelled', { on: 5, wait: '@cancels' }, { s: 'font-weight:650;fill:#8E4636' }) : ''); }).join('');
    s += k.duo(X, 446, 530, 'No yes: no money moved', 'So you can still cancel it', { on: 4, now: ['4@money'], wait: '@yes' }, GREEN, 0, { on: 4, wait: '@money' }) + k.duo(X + 558, 446, 530, 'Cancel by revision', 'Leave the right ones alone', { on: 5, now: ['5@cancels'], wait: '@cancels' }, NAVY, 0, { on: 5, wait: '@touch' }) + w4.note(X, 582, 'Three requests from our drill', { on: 1, wait: '@something' });
    return { s: s };
  };
  // step 10: a line from the request to the bank. Before the yes you can cancel; after it, three tasks for people
  S[10] = function () {
    var s = '', G = { x: 640, y: 236, rx: -13, ry: -12 }, c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, html = v.solid('o10f', '', 1060, 20, 'slate', { d: 150, r: 12 }) + v.solid('o10a', 'Request', 180, 96, 'sand', { d: 100, r: 14, fs: 29 }) + v.solid('o10y', 'Yes', 110, 128, 'mint', { d: 120, r: 14, fs: 32 }) + v.solid('o10b', 'Bank', 180, 96, 'sky', { d: 100, r: 14, fs: 30 }) + v.solid('o10p', '$84.20', 128, 54, 'clay', { d: 60, r: 12, fs: 28 }), g = L(1, '@money') - 300;
    var th = [['o10f', [[0, c(0, 62)]]], ['o10a', [[0, c(-400, 4)]]], ['o10y', [[1, c(-40, -12), 'drop', L(1, '@yes') - 200]]], ['o10b', [[0, c(400, 4)]]], ['o10p', [[1, c(150, 25), 'go', g, 1500, c(-230, 25)], [2, c(400, -71), 'go', L(2, '@rollback') - 200, 1100]]]];
    s += v.scene(html, { on: 0 }, 'o10z', k.cam3) + part(label(0, 126, 'No rollback takes it back', null, { right: 950 }), { on: 2, now: ['2@rollback'], wait: '@takes' });
    s += [['1  Find them', 'By revision and by day', 3, '@list'], ['2  Tell each customer', 'And say what comes next', 3, '@tells'], ['3  Pay the late fee', 'The team pays it', 3, '@pays']].map(function (q, i) { return k.duo(96 + i * 372, 396, 344, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[3] }); }).join('');
    s += part('<rect x="96" y="536" width="530" height="54" rx="12" fill="#E3EFE3"/>' + text(120, 571, 'Before the yes: you can cancel', B), KP({ on: 4, now: [], wait: '@yes' })) + part('<rect x="640" y="536" width="544" height="54" rx="12" fill="#F6E9E3"/>' + text(664, 571, 'After it: people must repair it', B), KP({ on: 5, wait: '@time' }));
    return { s: s, go: k.d3(5, th) };
  };
  // step 11: two real lists of the drill, side by side
  S[11] = function () {
    var s = '', X = [96, 654], W = 530, y = [206, 258, 310, 362], row = function (i, r, a, b, o, st) { return part(k.hi(X[i] + 12, y[r] - 8, W - 24) + text(X[i] + 26, y[r], a, st || B) + text(X[i] + W - 26, y[r], b, { a: 'end' }), KP(o)); };
    s += w4.win(X[0], 108, W, 288, 'Before the release', 'serve', { on: 4, now: ['4@saved'], wait: '@saved' }) + row(0, 0, 'helper-00001', '100%', { on: 4, wait: '@list' }) + [1, 2].map(function (r) { return w4.txt(X[0] + 26, y[r], r === 1 ? 'no test address' : 'no job', { on: 4, wait: '@service' }, { c: 'k' }); }).join('');
    s += w4.win(X[1], 108, W, 288, 'After the rollback', 'serve', { on: 1, now: ['5@list'], wait: 0 }) + row(1, 0, 'helper-00001', '100%', { on: 1, wait: '@app' }) + row(1, 1, 'canary', 'test address', { on: 2, off: '5@removes', now: ['2@address', '3@both'], wait: '@address' }) + row(1, 2, 'reminder-sweep', 'job', { on: 2, off: '5@removes', now: ['2@job', '3@both'], wait: '@job' }) + row(1, 3, 'helper-00002', '0%', { on: 5, now: ['5@compares', '6@new'], wait: '@compares' });
    s += ['canary', 'reminder-sweep'].map(function (q, r) { return part(text(X[1] + 26, y[r + 1], q, { c: 'k' }) + '<path d="M' + (X[1] + 22) + ',' + (y[r + 1] - 8) + ' h' + (k.tw(q) + 8) + '" stroke="' + RED + '" stroke-width="2.4"/>' + text(X[1] + W - 26, y[r + 1], 'removed', { a: 'end' }), KP({ on: 5, wait: '@removes' })); }).join('');
    s += part(label(0, 436, 'Both call helper-00002', null, { left: X[1] }), { on: 3, now: ['3@call'], wait: '@call' }) + k.duo(X[0], 480, W, 'Two things too many', 'A test address and a job: removed', { on: 5, now: ['5@removes'], wait: '@compares' }, RED, 0, { on: 5, wait: '@removes' }) + k.duo(X[1], 480, W, 'One difference with a reason', 'The new revision, 0 percent', { on: 6, now: ['6@reason'], wait: '@reason' }, GREEN, 0, { on: 6, wait: '@new' }) + w4.note(X[0], 612, 'The two lists come from our drill', { on: 4, wait: '@list' });
    return { s: s };
  };
  S[12] = function () {
    var s = '', X = 460, W = 724, by = 500, u = 1088 / 41, at = 0, cx = 260;
    s += part(k.paper(96, 112, 328, 246, 'Kill switch', NAVY) + text(cx, 226, 'Payments paused', { a: 'middle' }), KP({ on: 0 })) + t.toggle(cx - 26, 286, 1, { on: 0, off: '4@switch' }) + part(text(cx + 34, 294, 'on', B), KP({ on: 0, off: '4@switch' })) + t.toggle(cx - 26, 286, 0, { on: 4, wait: '@switch' }) + part(text(cx + 34, 294, 'off', B), KP({ on: 4, wait: '@switch' }));
    s += t.paper(X, 112, W, 246, 'Two tests with a known answer', '#6B87B5', { on: 1, now: ['2@questions'], wait: '@clean' }) + part('<rect class="hl" x="' + (X + 12) + '" y="184" width="' + (W - 24) + '" height="50" rx="8"/>' + text(X + 24, 217, 'Your City Power bill is due on July 8.'), KP({ on: 2, now: ['2@day'], wait: '@day' })) + part('<rect class="hl" x="' + (X + 12) + '" y="240" width="' + (W - 24) + '" height="50" rx="8"/>' + text(X + 24, 273, 'I would propose $84.20 to City Power on July 8.'), KP({ on: 2, now: ['2@payment', '3@shows'], wait: '@payment' }));
    s += part(text(X + 24, 330, 'It writes nothing on the list', { c: 'k' }), KP({ on: 3, wait: '@writes' })) + [217, 273].map(function (y, i) { return part(k.tick(X + W - 40, y - 8), KP({ on: 4, wait: L(4, '@right') + i * 200 - 250 })); }).join('') + part(label(cx, 398, 'Payments start again'), { on: 4, now: ['4@payments'], wait: '@start' });
    s += part(text(96, 474, 'From the alert to the start', B), KP({ on: 0 })) + [[1, 'switch on', '#2C4273'], [30, 'users go back', '#8DA3C4'], [4, 'address, job', '#84749B'], [1, 'cancel', '#C07F6E'], [4, 'test', '#748D72'], [1, 'switch off', '#2C4273']].map(function (q, i) { var x0 = 96 + at * u, w = q[0] * u; at += q[0]; return part('<rect x="' + x0 + '" y="' + by + '" width="' + w + '" height="46" fill="' + q[2] + '" stroke="#FBFAF7" stroke-width="1.6"/>' + (q[0] > 1 ? '<text x="' + (x0 + w / 2) + '" y="' + (by + 31.4) + '" text-anchor="middle" style="fill:#fff;' + t.bold + '">' + q[0] + (i === 1 ? ' seconds' : ' s') + '</text>' : ''), KP(i < 4 ? { on: 0 } : { on: 4, wait: i === 4 ? '@right' : '@switch' })); }).join('');
    s += part(text(96, 580, 'switch') + text(96 + 16 * u, 580, 'users go back', { a: 'middle' }) + text(96 + 33 * u, 580, 'clean up', { a: 'middle' }), KP({ on: 0 })) + part(text(1184, 580, 'test, open', { a: 'end' }), KP({ on: 4, wait: '@right' }));
    s += part(text(1184, 482, '41 seconds', { a: 'end', s: 'font-size:34px;font-weight:650' }), KP({ on: 5, wait: '@forty' })) + part(label(0, 624, 'Recovery time', null, { left: 96 }), { on: 6, now: ['6@recovery'], wait: '@recovery' }) + part(text(312, 632, 'The 30 seconds are the slow step'), KP({ on: 6, wait: '@slow' })) + t.note(1184, 632, 'Simulation, with fixed times', { on: 0 }, 'end');
    return { s: s };
  };
  S[13] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['bill', 'Money', '@money', 260], ['serve', 'Data', '@data', 640], ['mail', 'Messages', '@messages', 1020]].map(function (q, i) { return part(k.dev(q[0], q[3], 300, 1.4) + label(q[3], 400, q[1]), { on: 1, off: 2, now: ['1' + q[2]], wait: q[2] }); }).join('') + part(text(640, 190, 'Can your app change something?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Does wrong work go on?', 'Payments, messages', 'Turn on the switch', 'Before you read any code', 3, 4, '@wrong', '@moment', '@turn', '@code', GREEN],
      ['Was there a change?', 'Version, prompt or model', 'Go back', 'To the last one that worked', 5, 6, '@start', '@prompt', '@back', '@worked', NAVY],
      ['Did it write something?', 'Requests, rows, jobs', 'Find it by its revision', 'Cancel it or repair it', 7, 8, '@write', '@something', '@find', '@cancel', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'Then ask', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Save the list', 'Before each release', 2, '@save', 2, '@before'], ['Write the version on it', 'Each payment, each message', 3, '@write', 3, '@each'],
      ['Start with a small part', 'One customer in four, or less', 4, '@small', 4, '@customers'], ['Practice the way back', 'When nothing is wrong', 5, '@practice', 5, '@nothing']]],
    ['Do not', '#F6E9E3', [
      ['Look for the reason first', 'The harm goes on', 6, '@look', 6, '@first'], ['Delete the bad version', 'You need it to find the fault', 7, '@delete', 7, '@find'],
      ['Open without a test', 'Two known answers', 8, '@open', 8, '@test'], ['Forget jobs and addresses', 'They call the bad version', 9, '@forget', 9, '@jobs']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? c[2][0][2] : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? c[2][0][2] : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 15: the evening as a row of blocks; the reason comes last
  S[15] = function () {
    var s = '', G = { x: 640, y: 276, rx: -13, ry: -13 }, c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, N = [['Stop', 'violet', 2, '@switch'], ['Go back', 'mint', 2, '@old'], ['Clean', 'sand', 3, '@cleans'], ['Test', 'sky', 3, '@tests'], ['Open', 'blue', 3, '@opens'], ['Reason', 'slate', 4, '@bad']], html = v.solid('e15f', '', 1100, 20, 'slate', { d: 160, r: 12 }), th = [['e15f', [[0, c(0, 62)]]]];
    N.forEach(function (q, i) { html += v.solid('e15b' + i, q[0], 150, 100, q[1], { d: 110, r: 16, fs: 29 }); th.push(['e15b' + i, [[q[2], c(-440 + i * 176, 2), 'drop', L(q[2], q[3])]]]); });
    s += v.scene(html, { on: 0 }, 'e15z', k.cam3) + part(label(0, 126, 'The reason comes last', null, { right: 1184 }), { on: 4, now: ['4@only'], wait: '@somebody' });
    [['Write one page', 'With the version that works', 5, '@write', '@version'], ['Start the drill', 'And follow your page', 6, '@start', '@follow'], ['Measure the time', 'Repair the slow step', 7, '@measure', '@repair']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 478, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',525 H' + (x - 18), [x - 5, 525], { on: q[2], wait: q[3] }); });
    return { s: s, go: k.d3(7, th) };
  };
})();
