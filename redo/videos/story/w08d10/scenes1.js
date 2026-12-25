/* Steps 1 to 9: the address that comes back, the name in the flat, the four places, sources and derived data, the clean list and the new plan. */
(function () {
  var S = KIT.S, k = KIT, t = k.f8, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, at = t.at, G = t.R;
  var RUN = 'Real run: qwen3.5:4b, example messages', KG = { x: 345, y: 392, f: 1.34 }, FLAT = ['Zoe', 'Carl', 'Isabel'], TWO = ['Zoe', 'Carl'];
  var chat = function (C, y, lines, right, o) { var m = k.msg(C.x + 14, y, lines, right ? { right: C.x + C.w - 14 } : {}); return part(t.hl(m.x + 2, y + 2, m.w - 4, m.h - 4) + m.s, KP(o)); };

  // step 1: two chats, one week between them
  S[1] = function () {
    var s = '', A = { x: 236, w: 400 }, C = { x: 700, w: 484 }, H = 420;
    s += part(k.halo(146, 440, 40, 19) + k.draw('Figure', 146, 440, 1.22, Object.assign({ pose: 'phone' }, k.CAST.Zoe)) + label(146, 482, 'Zoe'), { on: 0, now: ['1@zoe'] });
    s += part(k.win(A.x, 118, A.w, H, 'Chat assistant') + k.input(A.x + 16, 118 + H - 62, A.w - 32), KP({ on: 0 })) + chat(A, 192, ['I moved. Please forget', 'my old address.'], 1, { on: 1, wait: '@please' }) + chat(A, 292, ['The address has been', 'forgotten.'], 0, { on: 2, now: ['2@forgot'], wait: '@answers' });
    s += part(k.win(C.x, 118, C.w, H, 'One week later') + k.input(C.x + 16, 118 + H - 62, C.w - 32), KP({ on: 3, wait: '@week' })) + part(text(C.x + 28, 214, 'The bike is in a repair shop', { c: 'k' }), KP({ on: 3, off: '4@asks', wait: '@bike' }));
    s += chat(C, 186, ['Write a short message to the bike', 'shop: please bring my bike to my', 'home on Friday. Put my address in it.'], 1, { on: 4, wait: '@asks' });
    s += chat(C, 316, ['Hey, could you please bring my', 'bike to 12 Mill Lane this Friday?', 'Thanks!'], 0, { on: 5, now: ['5@old'], wait: '@writes' });
    s += t.note(A.x, 574, RUN, { on: 2, wait: '@answers' }) + t.lab(C.x + C.w, 592, 'Why does it still know this address?', { on: 6, now: ['6@address'], wait: '@why' }, 1);
    return { s: s };
  };

  // step 2: the note is gone, the summary is not
  S[2] = function () {
    var s = '', X = 85, W = 372, i;
    s += t.paper(X, 118, W, 190, 'Notes about Zoe', '#8DA3C4', { on: 0, now: ['1@notes'] }) + t.txt(X + 26, 214, 'studies biology', { on: 0 }) + t.lit(X + 12, 228, W - 24, 70, { on: 1, off: '2@deleted', now: ['1@address'], wait: '@address' }) + t.txt(X + 26, 256, ['address: 12 Mill Lane,', 'above the old bakery'], { on: 1, off: '2@deleted', wait: '@address' });
    s += part(text(X + 26, 262, 'address: deleted', { c: 'k' }), KP({ on: 2, wait: L(2, '@deleted') + 500 })) + t.badge(X + W - 44, 254, 1, { on: 2, wait: '@correct' });
    s += t.paper(X, 344, W, 230, 'Summary', '#A394B8', { on: 3, now: ['3@summary'], wait: '@summary' }) + t.lit(X + 12, 448, W - 24, 38, { on: 4, now: ['4@address', '6@address'], wait: '@model' }, 1) + t.txt(X + 26, 440, ['... They provided their', 'address at 12 Mill Lane', 'and noted that their bike\u2019s', 'chain makes noise. ...'].map(function (q, j) { return q; }), { on: 4, wait: '@model' });
    s += t.model(660, 330, 1, 'm2', { on: 4, now: ['4@model', '6@model'], wait: 0 }, 'Model') + t.ar('M' + (X + W + 8) + ',214 C540,214 540,290 ' + 556 + ',306', [566, 312], { on: 5, wait: '@notes' }, 34) + t.ar('M' + (X + W + 8) + ',450 C540,450 540,376 556,358', [566, 350], { on: 5, wait: '@summary' }, -42);
    s += t.ar('M758,330 H814', [826, 330], { on: 6, wait: '@read' }) + t.card(838, 254, 346, ['Message to the bike shop', '... bring my bike to', '12 Mill Lane this Friday?'], { on: 6, now: [], wait: '@read' }, RED);
    s += k.cells(764, 452, 10, 10, function () { return 'bad'; }, { on: 7, wait: '@ten', step: 90 }, 36, 44) + t.txt(746, 514, '10 of 10 with the old address', { on: 7, wait: '@all' }, B) + t.note(746, 548, 'Real runs: qwen3.5:4b, ten tries', { on: 7, wait: '@tried' });
    return { s: s, go: { 6: function (m) { k.pulse('m2', m, [L(6, '@model')]); } } };
  };

  // step 3: the entrance of the house
  S[3] = function () {
    var s = '', X = 690, Y = 948, p = at(G, 2, 26), c = at(G, 12, 4), q;
    s += t.room('HouseEntry', { on: 0 });
    s += t.zoe(p[0], p[1], 1.8, { on: 0, off: '4@courier', now: ['1@zoe', '3@zoe'] }, { pose: 'carry' });
    s += t.man({}, c[0], c[1], 1.8, { on: 4, now: ['4@courier', '5@courier'], wait: L(4, '@courier') + 450 }, {}, 'Courier');
    q = at(G, 56, 46); s += t.thing('ParcelBox', q, 1.6, { on: 5, now: ['5@parcel'], wait: '@parcel' }); q = at(G, 88, 46); s += t.thing('ParcelBox', q, 1.6, { on: 6, wait: '@three' }); q = at(G, 72, 18); s += t.thing('ParcelBox', q, 1.6, { on: 6, wait: L(6, '@three') + 350 });
    s += t.bell(X, 150, FLAT, { on: 2, now: ['3@bell'], wait: '@flatmates' }, { off: '3@off', now: [] }) + t.post(Y, 150, FLAT, { on: 4, now: ['4@letter'], wait: '@name' }, 0);
    s += t.lab(X, 420, 'Isabel moved out', { on: 2, now: ['2@moved'], wait: '@moved' });
    s += part('<rect x="' + (Y + 22) + '" y="289" width="192" height="33" rx="6" fill="none" stroke="' + RED + '" stroke-width="2.6"/>', KP({ on: 4, wait: '@still' }));
    s += t.lab(X, 496, 'Three parcels for Isabel', { on: 6, now: ['6@parcels'], wait: '@parcels' });
    return { s: s };
  };

  // step 4: the kitchen, and the claim
  S[4] = function () {
    var s = '', X = 680, Y = 940, W = 244, p = at(KG, -78, -6);
    s += t.room('FlatKitchen', { on: 0 }, KG) + t.zoe(p[0], p[1], 1.6, { on: 0, now: [] }, { pose: 'stand', flip: 1 });
    // the dirty dishes and some crumbs on the floor
    s += part(k.draw('Plates', at(KG, -26, 60, 33)[0], at(KG, -26, 60, 33)[1], 1.15, {}) + k.draw('Pan', at(KG, -94, 62, 33)[0], at(KG, -94, 62, 33)[1], 1, {}) + [[-6, 14, 5], [6, 2, 3], [-20, 20, 3], [22, 22, 4], [40, 8, 3], [14, 26, 2.4]].map(function (q) { var z = at(KG, q[0], q[1]); return '<ellipse cx="' + z[0] + '" cy="' + z[1] + '" rx="' + q[2] * 1.7 + '" ry="' + q[2] * .85 + '" fill="#A98B6B" fill-opacity=".75"/>'; }).join(''), KP({ on: 4, wait: '@nobody' }));
    s += t.list(X, 118, FLAT, { on: 1, now: ['1@list'], wait: '@list' }, 0, W) + t.plan(Y, 118, t.OLD, { on: 2, now: ['2@plan'], wait: '@plan' }, W);
    s += part('<rect x="' + (Y + 14) + '" y="186" width="' + (W - 28) + '" height="38" rx="7" fill="none" stroke="' + RED + '" stroke-width="2.6"/>', KP({ on: 3, wait: '@bella' })) + t.lab(X, 366, 'Bella = Isabel', { on: 3, now: ['3@isabel'], wait: '@friends' });
    s += t.lab(Y, 428, 'Nobody cleaned', { on: 4, now: ['4@nobody'], wait: '@nobody' });
    [['Bell', 1], ['Letter box', 0], ['List', 0], ['Plan', 0]].forEach(function (q, i) { var x = [680, 790, 966, 1080][i]; s += part(k.cell(x + 17, 496, q[1] ? 'ok' : 'bad', 34) + text(x + 42, 504, q[0]), KP({ on: 5, wait: q[1] ? '@removed' : L(5, '@four') + i * 150 })); });
    s += part(label(640, 606, 'One fact has many copies, so a real delete must find each of them'), { on: 6, now: ['6@copies'], wait: '@fact' });
    return { s: s };
  };

  // step 5: one sentence, four places in the app
  S[5] = function () {
    var s = '', g = t.G, W = t.GW, H = t.GH, C = { x: 85, w: 340 };
    s += part(k.win(85, 118, 340, 432, 'Chat assistant'), KP({ on: 0 })) + chat(C, 188, ['My address is', '12 Mill Lane, above', 'the old bakery.'], 1, { on: 0, now: ['2@typed'] }) + chat(C, 330, ['Which address', 'do you have?'], 1, { on: 5, now: ['5@asked'], wait: '@asked' }) + chat(C, 424, ['From your notes:', 'address: 12 Mill ...'], 0, { on: 6, now: [], wait: '@answer' });
    s += part(t.G.map(function (q) { return '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + W + '" height="' + H + '" rx="10" fill="none" stroke="#A9B5CD" stroke-width="1.8" stroke-dasharray="7 6"/>'; }).join(''), KP({ on: 1, off: 7, wait: '@places' }));
    s += t.place(1, { on: 2, now: ['2@chat'], wait: '@message' }) + t.place(0, { on: 3, now: ['3@note'], wait: '@note' }) + t.place(3, { on: 4, now: ['4@summary'], wait: '@summary' }) + t.place(2, { on: 6, now: ['6@saved'], wait: '@saved' });
    s += t.ar('M' + (g[1][0] - 8) + ',210 H' + (g[0][0] + W + 20), [g[0][0] + W + 8, 210], { on: 3, wait: '@saved' }, 180) + t.ar('M1024,310 V346', [1024, 358], { on: 4, wait: '@made' }, 90) + t.ar('M640,310 V346', [640, 358], { on: 6, wait: '@saved' }, 90);
    s += t.lab(1184, 604, 'One sentence, four copies', { on: 7, now: ['7@four'], wait: '@one' }, 1) + t.note(480, 584, 'Real run: memory/store.py', { on: 3, wait: '@note' }) + t.note(480, 612, 'Summary: qwen3.5:4b', { on: 4, wait: '@summary' });
    return { s: s };
  };

  // step 6: the four pairs
  S[6] = function () {
    var s = '', W = 236, word = ['@note', '@answer', '@chat', '@summary'], obj = ['@bell', '@letter', '@list', '@plan'], id = [0, 2, 1, 3];
    [[85, 118], [85, 368], [662, 118], [662, 368]].forEach(function (q, i) {
      var x = q[0], y = q[1], a = t.APP[id[i]], ln = i + 2, X = x + 286, o = { on: ln, now: [ln + obj[i]], wait: obj[i] };
      s += part(t.hl(x, y + 30, 220, 130) + k.paper(x, y + 30, 220, 130, a[0], a[1]) + text(x + 26, y + 126, '12 Mill Lane'), KP({ on: 0, now: [ln + word[i]] }));
      s += t.ar('M' + (x + 228) + ',' + (y + 95) + ' H' + (x + 262), [x + 274, y + 95], { on: ln, wait: obj[i] });
      s += i === 0 ? t.bell(X, y, FLAT, o) : i === 1 ? t.post(X, y, FLAT, o) : i === 2 ? t.list(X, y, FLAT, o) : t.plan(X, y, t.OLD.slice(0, 3), o);
    });
    s += t.note(85, 604, 'Before the delete', { on: 0 });
    return { s: s };
  };

  // step 7: sources and derived data
  S[7] = function () {
    var s = '', X = 85, W = 330, i;
    for (i = 0; i < 4; i++) s += t.place(i, { on: 0, now: i < 2 ? ['2@sources'] : ['3@' + (i === 3 ? 'summary' : 'saved')] });
    s += t.ar('M1024,310 V346', [1024, 358], { on: 3, wait: '@chat' }, 90) + t.ar('M640,310 V346', [640, 358], { on: 3, wait: '@note' }, 90);
    s += t.lab(X, 138, 'Two kinds', { on: 0, off: '2@sources', now: ['1@kinds'] });
    s += t.card(X, 118, W, ['Sources', ''], { on: 2, now: ['2@sources', '6@source'], wait: L(2, '@sources') + 450 }) + t.card(X, 366, W, ['Derived data', ''], { on: 4, now: ['4@derived', '6@derived'], wait: '@derived' });
    s += t.txt(X + 22, 190, 'Take the fact out', { on: 6, wait: '@take' }) + t.txt(X + 22, 438, 'Make it again', { on: 6, wait: '@make' });
    s += t.lab(X, 262, 'In the flat: the list', { on: 7, now: ['7@list'], wait: '@list' }) + t.lab(X, 510, 'In the flat: the plan', { on: 7, now: ['7@plan'], wait: '@writes' });
    s += t.note(480, 588, 'Real run: memory/store.py. Summary: qwen3.5:4b', { on: 0 });
    return { s: s };
  };

  // step 8: a search misses other words
  S[8] = function () {
    var s = '', X = 85, W = 260, D = 664, V = 520, EX = [2, 5, 7], st = function (a, b) { return function (i) { return EX.indexOf(i) >= 0 ? a : b; }; };
    s += t.plan(X, 118, t.OLD, { on: 0, now: ['1@plan', '2@plan'] }, W, 'Old plan') + t.man(t.CARL, 470, 470, 1.9, { on: 0, now: ['1@carl', '2@he'] }, { pose: 'stand', flip: 1 }) + part(text(470, 510, 'Carl', { a: 'middle' }), KP({ on: 0 }));
    s += part(k.bubble(478, 252, 'Isabel?', 470), { on: 1, off: '2@find', wait: '@looks' }) + part(k.bubble(478, 252, 'Not here', 470), { on: 2, wait: L(2, '@find') + 450 });
    s += part('<rect x="' + (X + 14) + '" y="186" width="' + (W - 28) + '" height="38" rx="7" fill="none" stroke="' + RED + '" stroke-width="2.6"/><rect x="' + (X + 14) + '" y="300" width="' + (W - 28) + '" height="38" rx="7" fill="none" stroke="' + RED + '" stroke-width="2.6"/>', KP({ on: 2, wait: '@bella' }));
    s += t.lab(X, 450, 'Other name, same person', { on: 2, off: 3, now: ['2@bella'], wait: '@says' }) + t.lab(X, 574, 'A search finds only exact words', { on: 3, now: ['3@words'], wait: '@words' });
    s += part('<path d="M618,118 V596" stroke="#D5D9E2" stroke-width="1.6"/>', KP({ on: 0 })) + t.model(D + 74, 178, .72, 'm8', { on: 3, off: '4@zoe', now: ['3@model'], wait: '@model' }) + t.txt(D + 170, 186, 'Model', { on: 3, off: '4@zoe', wait: '@model' }, B);
    s += t.card(D, 118, V, ['The words of Zoe', '12 Mill Lane, above the old bakery'], { on: 4, now: ['4@twelve'], wait: L(4, '@zoe') + 450 });
    s += t.txt(D, 262, 'Ten summaries', { on: 5, wait: '@ten' }, B) + k.cells(D + 20, 300, 10, 10, function () { return 'off'; }, { on: 5, off: '5@three', wait: '@ten', step: 40 }, 38, 50) + k.cells(D + 20, 300, 10, 10, st('blue', 'off'), { on: 5, off: '6@removed', wait: '@three', step: 0 }, 38, 50) + k.cells(D + 20, 300, 10, 10, st('ok', 'off'), { on: 6, off: '7@seven', wait: '@removed', step: 0 }, 38, 50) + k.cells(D + 20, 300, 10, 10, st('ok', 'bad'), { on: 7, wait: '@seven', step: 0 }, 38, 50);
    s += t.txt(D, 362, '3 with exactly these words', { on: 5, off: 7, wait: '@only' }) + t.txt(D, 362, '7 still have the old address', { on: 7, wait: '@seven' });
    s += t.card(D, 400, V, ['Other words in the summaries', 'lives at 12 Mill Lane', '12 Mill Lane (above old bakery)'], { on: 7, now: ['7@twelve'], wait: '@still' }, RED) + t.note(D, 572, 'Real runs: qwen3.5:4b', { on: 5, wait: '@ten' });
    return { s: s, go: { 3: function (m) { k.pulse('m8', m, [L(3, '@model')]); } } };
  };

  // step 9: the clean list and the new plan
  S[9] = function () {
    var s = '', X = 660, Y = 944, W = 240, p = at(KG, -78, -6), q;
    s += t.room('FlatKitchen', { on: 0 }, KG) + t.zoe(p[0], p[1], 1.6, { on: 0, now: ['1@zoe'] }, { pose: 'carry', flip: 1 });
    s += t.list(X, 118, FLAT, { on: 0, now: ['1@list', '2@list'] }, { off: '1@off', now: [] }, W) + t.lab(X, 362, 'Source: clean', { on: 2, now: [], wait: '@two' });
    s += t.plan(Y, 118, t.OLD, { on: 0, off: '3@away', now: ['3@old'] }, W, 'Old plan') + t.plan(Y, 118, t.NEW, { on: 4, now: ['4@plan'], wait: '@writes' }, W, 'New plan', 120);
    s += t.ar('M' + (X + W + 6) + ',216 H' + (Y - 18), [Y - 6, 216], { on: 4, wait: '@from' }) + t.lab(Y, 392, 'No Bella', { on: 5, now: ['5@bella'], wait: '@bella' });
    s += t.post(X, 424, TWO, { on: 6, now: ['6@letter'], wait: '@name' }, 0, W);
    s += t.man({}, Y + 60, 594, 1.75, { on: 6, now: ['6@courier'], wait: '@courier' }, {}, 'Courier') + part(k.draw('ParcelBox', Y + 116, 538, 1.3, { flat: 1 }), KP({ on: 6, wait: '@courier' })) + t.txt(Y + 152, 520, ['Back to', 'sender'], { on: 6, wait: '@back' });
    return { s: s };
  };
})();
