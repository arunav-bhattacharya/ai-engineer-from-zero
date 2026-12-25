/* Steps 1 to 8: the wrong answer, the lamp, the scans of the parcel, the real trace. */
(function () {
  var S = KIT.S, k = KIT, t = k.p1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, R = t.HALL, bold = t.bold;

  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Tom', app: 'Bill company', x: 236, y: 118, w: 396, h: 470, nx: 146, ny: 460 });
    s += C.who({ on: 1, now: ['1@tom'] }) + C.win({ on: 1, wait: '@chat' }) + C.q(184, ["what's the late fee now?"], { on: 1, wait: '@what' });
    s += C.a(250, ['The late fee is $25 for any', 'payment that posts after', 'the due date.'], { on: 2, now: ['2@bot', '5@answer', '6@answer'], wait: '@bot' });
    s += t.paper(716, 118, 464, 130, 'New rules of the company', '#8793AC', { on: 2, now: ['2@rules'], wait: '@rules' }) + t.row(716, 218, 464, [[742, 'Late fee'], [1154, '30 dollars', bold, 'end']], { on: 2, wait: '@thirty' });
    s += t.paper(716, 292, 464, 150, 'Server log', NAVY, { on: 3, now: ['3@server'], wait: '@server' });
    s += part('<rect class="hl" x="728" y="372" width="440" height="50" rx="8"/>' + k.mono(742, 405, 'POST /chat'), KP({ on: 3, now: ['3@line', '4@says'], wait: '@line' })) + part(k.mono(908, 405, '200 OK'), KP({ on: 3, wait: '@line' })) + part(k.mono(1072, 405, '2.8 s'), KP({ on: 3, wait: '@line' }));
    s += part('<rect x="894" y="376" width="110" height="42" rx="8" fill="none" stroke="#2C4273" stroke-width="2"/>', { on: 4, now: ['4@ok', '5@ok'], wait: '@ok', cls: 'plain' });
    s += part(label(0, 486, 'An answer went out', null, { left: 716 }), { on: 5, now: ['5@went'], wait: '@went' }) + t.mark(1006, 486, 'ok', { on: 5, wait: '@went+300' });
    s += part(label(0, 538, 'The answer is right', null, { left: 716 }), { on: 5, now: ['5@right'], wait: '@right' }) + t.mark(1006, 538, 'bad', { on: 5, wait: '@right+300' });
    s += part(label(0, 604, 'Where did it go wrong?', null, { left: 716 }), { on: 6, now: ['6@point'], wait: '@point' });
    return { s: s };
  };

  S[2] = function () {
    var s = t.thing('FlatHall', R, 0, 0, { on: 0 }), m = at(R, -28, 48), d = at(R, -30, 66, 84);
    s += t.tom(R, 62, 10, { on: 0, now: ['1@tom', '2@he'] }, { pose: 'phone', flip: 1 }) + part(label(545, 140, 'The new flat of Tom', d, { from: [470, 160] }), { on: 2, off: 3, now: ['2@flat'], wait: '@flat' });
    s += t.paper(700, 118, 480, 196, 'Web shop', '#8793AC', { on: 1, now: ['2@shop'], wait: '@lamp' }) + t.pic('FloorLamp', 790, 300, 1.12, { on: 1, now: ['1@lamp', '2@lamp'], wait: '@lamp' }, {}, 34) + t.line(860, 232, 'Floor lamp', { on: 1, wait: '@lamp' }, bold) + t.line(860, 268, 'Ordered by Tom', { on: 2, wait: '@ordered' });
    s += t.paper(700, 350, 480, 160, 'Your parcel', '#5E9698', { on: 3, now: ['3@page', '5@word'], wait: '@web' }) + t.mark(748, 462, 'ok', { on: 3, wait: '@delivered' }) + part('<text x="780" y="475" style="font-size:38px;font-weight:650">Delivered</text>', KP({ on: 3, wait: '@delivered' }));
    s += part('<ellipse class="halo" cx="' + m[0] + '" cy="' + m[1] + '" rx="58" ry="29"/>', { on: 4, now: ['4@parcel'], wait: '@no', cls: 'plain' }) + part(label(0, 596, 'No parcel on the mat', [m[0], m[1] + 6], { left: 96, from: [m[0], 576] }), { on: 4, now: ['4@parcel'], wait: '@parcel' });
    s += part(label(0, 560, 'Where is the lamp?', null, { left: 700 }), { on: 5, now: ['5@where'], wait: '@where' });
    return { s: s };
  };

  S[3] = function () {
    var s = '', y = 238, r = function (n, w, now) { return { on: n, now: now, wait: w }; }, x = 300, w = 680;
    s += part(k.halo(200, y, 74, 34) + draw('PackTable', 200, y, 1.5, {}) + draw('ParcelBox', 200, y - 42, 1.5, { flat: 1 }), KP({ on: 1, now: ['2@place', '4@shop'], wait: '@list' })) + part(label(200, 316, 'Shop'), { on: 1, now: ['4@shop'], wait: '@list+200' });
    s += part(arrow('M296,' + y + ' H412', [426, y], NAVY), { on: 2, cls: 'draw keep', wait: '@way' });
    s += part(k.halo(590, y + 4, 130, 58) + draw('SortBelt', 590, y, 1.18, {}), KP({ on: 2, now: ['2@place', '2@scans', '5@depot'], wait: '@each' })) + part(label(590, 336, 'Depot'), { on: 2, now: ['5@depot'], wait: '@each+200' });
    s += part(arrow('M734,' + y + ' H846', [860, y], NAVY), { on: 2, cls: 'draw keep', wait: '@way+300' });
    s += part(k.halo(980, y, 92, 42) + draw('PostVan', 980, y, 1.4, {}), KP({ on: 2, now: ['2@place', '6@driver'], wait: '@each+300' })) + t.pic('Courier', 1106, y + 44, 1.4, { on: 2, now: ['2@scans', '6@driver'], wait: '@each+300' }, { flip: 1, scan: 1 }) + part(label(1020, 336, 'Van and driver'), { on: 2, now: ['6@driver'], wait: '@each+400' });
    s += t.scans(x, 376, w, 44, { on: 1, now: ['1@list'], wait: '@list' }, [r(4, '@first', ['4@line']), r(5, '@second', ['5@line']), r(6, '@last', ['6@lines']), r(6, '@last+350', ['6@lines'])]);
    // the three kinds of cells, before the first line is there
    s += [['Time', 26, '@time'], ['Place', 166, '@place'], ['What happened', 268, '@thing']].map(function (q) { return part(text(x + q[1], 479, q[0], { c: 'k' }), KP({ on: 3, off: 4, wait: q[2] })); }).join('');
    s += t.note(1004, 636, 'Example parcel', { on: 4, wait: '@line' });
    return { s: s };
  };

  S[4] = function () {
    var x = 85, w = 570, g = 62, y = 118, r = function (i, n) { return { on: 0, now: n }; }, ry = function (i) { return y + 72 + g * (i + .5); };
    var s = t.scans(x, y, w, g, { on: 0, now: ['1@lines'] }, [r(0, ['1@top', '2@line', '6@start']), r(1, ['4@depot']), r(2, ['4@driver']), r(3, ['4@driver', '6@delivered'])]);
    s += part(arrow('M676,' + ry(0) + ' V' + (ry(3) - 4), [676, ry(3) + 10], NAVY, { a: 90 }), { on: 1, off: 3, cls: 'draw keep', wait: '@top' });
    s += t.mark(x + w - 34, ry(0), 'bad', { on: 2, now: [], wait: '@lakeside' }) + [1, 2, 3].map(function (i) { return t.mark(x + w - 34, ry(i), 'ok', { on: 4, wait: '@' + ['depot', 'driver', 'driver'][i - 1] + '+' + (i * 200) }); }).join('');
    s += part(k.halo(820, 268, 74, 34) + draw('HomeHouse', 820, 268, 1.5, { tone: 'brick' }), KP({ on: 3, now: ['3@town'], wait: '@town' })) + part(label(820, 344, 'Before: Lakeside'), { on: 3, now: ['3@before'], wait: '@town' });
    s += part(k.halo(1070, 268, 74, 34) + draw('HomeHouse', 1070, 268, 1.3, { tone: 'teal', flats: 1 }), KP({ on: 3, wait: '@before' })) + part(label(1070, 344, 'Now: Brookfield'), { on: 3, wait: '@before' });
    s += t.paper(710, 408, 470, 132, 'Account in the web shop', '#8793AC', { on: 5, now: ['5@account'], wait: '@account' }) + t.row(710, 510, 470, [[736, 'Address'], [1154, 'Lakeside', bold, 'end']], { on: 5, now: ['5@old', '6@mistake'], wait: '@old' }, 1);
    s += part(arrow('M700,510 H690 V600 H60 V' + ry(0) + ' H64', [78, ry(0)], RED), { on: 6, cls: 'draw keep', wait: '@mistake' }) + part(label(370, 600, 'The mistake was at the start'), { on: 6, now: ['6@mistake'], wait: '@mistake+300' });
    return { s: s };
  };

  S[5] = function () {
    var X = 85, W = 430, X2 = 660, W2 = 520, y0 = 206, g = 90, s = t.card(X, 112, W, 520, { on: 1, wait: '@answer' }) + t.card(X2, 112, W2, 520, { on: 1, wait: '@answer' }) + t.line(X + 120, 152, 'The parcel', { on: 1, wait: '@trip' }, bold) + t.line(X2 + 90, 152, 'An answer of the bot', { on: 1, wait: '@answer' }, bold);
    var ic = [draw('ParcelBox', X + 60, y0 + 8, 1.5, { flat: 1 }), k.paper(X + 36, y0 + g - 30, 48, 60, '', '#5E9698') + '<path d="M' + (X + 44) + ',' + (y0 + g - 10) + ' h32 m-32,12 h32 m-32,12 h22" stroke="#A7B0C2" stroke-width="3"/>', '<rect class="sheet" x="' + (X + 32) + '" y="' + (y0 + 2 * g - 14) + '" width="56" height="28" rx="6"/><path d="M' + (X + 42) + ',' + (y0 + 2 * g) + ' h36" stroke="#5E9698" stroke-width="4" stroke-linecap="round"/>', '<path d="' + [0, 6, 10, 18, 22, 30, 34, 42].map(function (d) { return 'M' + (X + 39 + d) + ',' + (y0 + 3 * g - 18) + ' v36'; }).join(' ') + '" stroke="#2C4273" stroke-width="3"/>', t.badge(X + 60, y0 + 4 * g, 'ok')];
    var rows = [['One parcel', 'One question', '', 2, '@parcel', '@question', 'chat'], ['The list of scans', 'Trace', 'all steps of one question', 3, '@list', '@trace', 'code'], ['One scan', 'Span', 'one step, start to end', 4, '@line', '@span', 0], ['Parcel number', 'Trace id', 'the same on each line', 5, '@number', '@id', 0], ['Delivered', '200 OK', 'only: it went out', 6, '@delivered', '@ok', 'serve']];
    rows.forEach(function (q, i) {
      var y = y0 + i * g, n = q[3];
      s += part('<rect class="hl" x="' + (X + 108) + '" y="' + (y - 24) + '" width="' + (W - 122) + '" height="48" rx="8"/>' + ic[i] + text(X + 120, y + 8, q[0]), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 + 78) + '" y="' + (y - 24) + '" width="' + (W2 - 92) + '" height="48" rx="8"/>' + (q[6] ? k.icon(q[6], X2 + 46, y, 1.1) : i === 2 ? '<rect x="' + (X2 + 22) + '" y="' + (y - 7) + '" width="48" height="14" rx="4" fill="#8DA3C4"/>' : '<text x="' + (X2 + 46) + '" y="' + (y + 8) + '" text-anchor="middle" style="font-weight:650">id</text>') + text(X2 + 90, y + 8, q[1], B) + (q[2] ? text(X2 + 214, y + 8, q[2]) : ''), KP({ on: n, now: [n + q[5]], wait: q[5] }));
      s += part(arrow('M' + (X + W + 12) + ',' + y + ' H' + (X2 - 28), [X2 - 14, y], NAVY), { on: n, cls: 'draw keep', wait: q[5] });
    });
    return { s: s };
  };

  // the four rows of the real trace: name in the file, what it is, time in ms
  var TR = [['invoke_agent answer', 'The full answer', '2,804 ms'], ['chat qwen3.5:4b', 'Write the question again', '2,258 ms'], ['retrieval search', 'Find the texts', '25 ms'], ['chat qwen3.5:4b', 'Write the reply', '521 ms']];

  S[6] = function () {
    var x = 85, w = 1095, y = 118, g = 66, ry = function (i) { return y + 118 + g * (i + .5); }, s = t.paper(x, y, w, 118 + 4 * g + 10, 'Trace cb2f341a26d9', NAVY, { on: 1, now: ['1@trace'], wait: '@trace' });
    s += [['Span', x + 30], ['What it does', 560], ['Time', 1010, 'end'], ['Status', 1150, 'end']].map(function (q) { return part(text(q[1], y + 96, q[0], { c: 'k', a: q[2] || '' }), KP({ on: 1, wait: '@trace' })); }).join('');
    var W = [[3, '@first', ['3@first']], [4, '@one', ['4@call']], [5, '@two', ['5@search']], [6, '@three', ['6@second']]];
    TR.forEach(function (q, i) {
      var d = i ? 44 : 0, Y = ry(i);
      s += part((i ? t.elbow(x + 46, i === 1 ? ry(0) + 18 : ry(i - 1), Y, 20) : ''), KP({ on: 3, wait: '@three' }));
      s += part('<rect class="hl" x="' + (x + 12) + '" y="' + (Y - 28) + '" width="' + (w - 24) + '" height="56" rx="8"/>' + k.mono(x + 30 + d, Y + 8, q[0]), KP({ on: 3, now: W[i][2], wait: i ? '@three' : '@first' }));
      s += t.line(560, Y + 8, q[1], { on: W[i][0], wait: i ? ['@writes', '@finds', '@writes'][i - 1] : '@full' }, bold) + part(text(1010, Y + 8, q[2], { a: 'end' }), KP({ on: W[i][0], wait: W[i][1] })) + part('<text x="1150" y="' + (Y + 8) + '" text-anchor="end" style="' + bold + ';fill:#4B7A55">ok</text>', KP({ on: 7, now: [], wait: '@each+' + i * 180 }));
    });
    s += t.card(85, 530, 560, 84, { on: 2, now: ['2@page'], wait: '@page' }, RED) + t.line(108, 565, 'late-fees-2025.md', { on: 2, wait: '@page' }, bold) + t.line(108, 598, 'The late fee is $25 for any payment …', { on: 2, wait: '@page' });
    s += t.note(1180, 566, 'Real run on our computer', { on: 1, wait: '@computer' }, 'end') + t.note(1180, 596, 'The old page is there on purpose', { on: 2, wait: '@purpose' }, 'end');
    return { s: s };
  };

  S[7] = function () {
    var x0 = 420, px = .25, y = 190, g = 84, c = ['#2C4273', '#8DA3C4', RED, '#8DA3C4'], a = [0, 0, 2258, 2283], d = [2804, 2258, 25, 521], v = ['2.8 s', '2.3 s', '0.02 s', '0.5 s'], s = '';
    var w = [[2, ['2@full']], [3, ['3@first', '5@slow']], [4, ['4@search']], [1, []]];
    s += part('<path d="' + [0, 1, 2].map(function (i) { return 'M' + (x0 + i * 250) + ',146 V508'; }).join(' ') + '" stroke="#E3E0D9" stroke-width="1.6"/>' + [0, 1, 2].map(function (i) { return text(x0 + i * 250, 538, i + ' s', { a: 'middle', c: 'k' }); }).join(''), KP({ on: 1, wait: '@time' }));
    TR.forEach(function (q, i) {
      var Y = y + i * g, X = x0 + a[i] * px, W = Math.max(4, d[i] * px);
      s += part((i ? t.elbow(106, i === 1 ? y + 18 : Y - g, Y, 16) : '') + text(85 + (i ? 44 : 0), Y + 8, q[1], i ? {} : B), KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (Y - 26) + '" width="' + (W + 12) + '" height="52" rx="8"/><rect x="' + X + '" y="' + (Y - 18) + '" width="' + W + '" height="36" rx="' + (i === 2 ? 1 : 5) + '" fill="' + c[i] + '"/>', KP({ on: 1, now: w[i][1], wait: '@bar+' + i * 220 }));
      s += part(text(X + W + 14, Y + 8, v[i], B), KP({ on: i === 3 ? 4 : i + 2, wait: ['@two', '@most', '@short', '@short+400'][i] }));
    });
    s += part(label(0, 600, 'Slow step: look at the longest bar', null, { left: 85 }), { on: 5, now: ['5@slow'], wait: '@slow' }) + t.note(1180, 600, 'Times of the same real run', { on: 1, wait: '@bar' }, 'end');
    return { s: s };
  };

  S[8] = function () {
    var x = 85, w = 790, h = 142, y = [112, 290, 468], s = '';
    var C = [['1  Write the question again', "what's the late fee now?", 'What is the current late fee?', 2, '@first', '@wrote', ['2@first', '3@right']], ['2  Find the texts', 'What is the current late fee?', 'late-fees-2025.md: … $25 …', 4, '@search', '@found', ['4@search', '5@first']], ['3  Write the reply', 'the page with $25', 'The late fee is $25 for any …', 6, '@second', '@gave', ['6@second', '7@model']]];
    C.forEach(function (q, i) {
      s += t.card(x, y[i], w, h, { on: 1, now: q[6], wait: '@open+' + i * 200 }, i === 1 ? RED : NAVY) + t.line(x + 24, y[i] + 38, q[0], { on: 1, wait: '@open+' + i * 200 }, bold);
      s += part(text(x + 54, y[i] + 80, 'In', { c: 'k' }) + text(x + 130, y[i] + 80, q[1]), KP({ on: q[3], wait: q[4] })) + part(text(x + 54, y[i] + 118, 'Out', { c: 'k' }) + text(x + 130, y[i] + 118, q[2], B), KP({ on: q[3], wait: q[5] }));
      if (i) s += part(arrow('M' + (x + 380) + ',' + (y[i - 1] + h + 6) + ' V' + (y[i] - 20), [x + 380, y[i] - 7], NAVY, { a: 90 }), { on: i === 1 ? 3 : 6, cls: 'draw keep', wait: i === 1 ? '@down' : '@second' });
    });
    s += t.mark(910, y[0] + 71, 'ok', { on: 3, wait: '@right' }) + part(label(0, y[0] + 71, 'Right', null, { left: 940 }), { on: 3, now: ['3@right'], wait: '@right' });
    s += t.mark(910, y[1] + 71, 'bad', { on: 5, wait: '@first' }) + part(label(0, y[1] + 71, 'First wrong line', null, { left: 940 }), { on: 5, now: ['5@first'], wait: '@first' });
    s += t.pic('Courier', 948, y[2] + 118, 1.25, { on: 7, now: ['7@driver'], wait: '@driver' }, {}) + part(draw('ParcelBox', 1000, y[2] + 116, 1.1, {}), KP({ on: 7, now: [], wait: '@label' })) + part(label(0, y[2] + 40, 'Did its job', null, { left: 1010 }), { on: 7, now: ['7@job'], wait: '@job' });
    return { s: s };
  };
})();
