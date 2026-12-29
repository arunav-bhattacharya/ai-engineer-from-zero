/* Steps 2 to 8: the ticket, the name on the door, the list and the plan, four places, the search, two kinds, why a search is not enough */
(function () {
  var S = KIT.S, k = KIT, w4 = k.work, v = k.studio, C = k.tokd, bold = 'font-weight:650', t = k.f8, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, at = t.at, G = t.R;
  var RUN = 'Real run: qwen3.5:4b, example messages', KG = { x: 345, y: 392, f: 1.34 }, FLAT = ['Zoe', 'Carl', 'Isabel'], TWO = ['Zoe', 'Carl'];
  var chat = function (C, y, lines, right, o) { var m = k.msg(C.x + 14, y, lines, right ? { right: C.x + C.w - 14 } : {}); return part(t.hl(m.x + 2, y + 2, m.w - 4, m.h - 4) + m.s, KP(o)); };

  // step 2: the ticket, the search in the notes, the summary that goes to the model, ten messages
  S[2] = function () {
    k.dir = 'app';
    var s = '', X = 96, R = 590, RW = 594;
    s += w4.win(X, 108, 440, 180, 'Support ticket', 'mail', { on: 0, now: ['1@ticket'] }) + w4.txt(X + 24, 208, 'You said: done. But my old address', { on: 0 }) + w4.txt(X + 24, 242, 'is in a new message.', { on: 0 }) + w4.who('Zoe', 200, 480, 1.7, { on: 0, now: ['1@zoe', '2@she'] });
    s += w4.term(R, 108, RW, 194, 'Terminal: the notes', { on: 2, wait: 0 }) + w4.typ('ty2a', R + 12, 184, RW - 24, '$ sqlite3 memory.db "SELECT count(*) \\', { on: 2, now: ['2@searches'], wait: 0 }, 160, 42) + w4.typ('ty2b', R + 12, 220, RW - 24, "FROM facts WHERE value LIKE '%Mill Lane%'\"", { on: 2, now: ['2@searches'], wait: 130 + 37 * 42 }, 160 + 37 * 42, 42) + w4.cmd(R + 12, 266, RW - 24, '0', { on: 2, now: ['2@zero'], wait: '@zero' });
    s += part(label(0, 582, 'The code worked', null, { left: 96 }), { on: 3, now: ['3@worked'], wait: '@worked' }) + part(label(0, 582, 'The model still got it', null, { left: 322 }), { on: 3, now: ['3@model'], wait: '@model' });
    s += w4.win(R, 334, RW, 116, 'Summary of the old chat', 'doc', { on: 4, now: ['4@summary', '5@summary'], wait: '@summary' }) + w4.txt(R + 24, 426, '... address is 12 Mill Lane, above the old ...', { on: 4, wait: '@text' });
    s += w4.ar('M676,462 V482', [676, 496], { on: 5, wait: '@sends' }, NAVY, { a: 90 }) + k.llm(676, 556, .62, 'm2', { on: 5, now: ['5@model'], wait: '@sends' }, 0) + w4.ar('M742,556 H766', [780, 556], { on: 6, wait: '@ten' }) + k.cells(812, 556, 10, 10, function () { return 'bad'; }, { on: 6, wait: '@ten', step: 60 }, 30, 35) + w4.txt(796, 608, '10 of 10 with the old address', { on: 6, now: [], wait: '@all' }, B) + w4.note(96, 632, 'Real runs of qwen3.5:4b, example messages', { on: 6, wait: '@ten' });
    return k.typed({ s: s }, 6);
  };
  S[3] = function () {
    var s = '', X = 690, Y = 948, p = at(G, 2, 26), c = at(G, 12, 4), q;
    s += t.room('HouseEntry', { on: 0 });
    s += t.zoe(p[0], p[1], 1.8, { on: 0, off: '4@courier', now: ['1@zoe', '3@zoe'] }, { pose: 'carry' });
    s += t.man({ who: 'work', nr: 2 }, c[0], c[1], 1.8, { on: 4, now: ['4@courier', '5@courier'], wait: L(4, '@courier') + 450 }, {}, 'Courier');
    // the parcel: first in his hands, then on the floor beside the door
    q = at(G, 34, 40); var H = [c[0] + 4 - q[0], c[1] - 40 - q[1]], a = L(5, '@leaves'), hold = function () { k.fly('pb3', false, [[0, H, 1]]); };
    s += part('<g id="pb3">' + k.draw('ParcelBox', q[0], q[1], 1.6, {}) + '</g>', KP({ on: 4, now: ['4@parcel', '5@parcel'], wait: L(4, '@courier') + 450 }));
    s += t.bell(X, 150, FLAT, { on: 2, now: ['3@bell'], wait: '@flatmates' }, { off: '3@off', now: [] }) + t.post(Y, 150, FLAT, { on: 4, now: ['4@letter'], wait: '@name' }, 0);
    s += t.lab(X, 420, 'Isabel moved out', { on: 2, now: ['2@moved'], wait: '@moved' });
    s += part('<rect x="' + (Y + 22) + '" y="289" width="192" height="33" rx="6" fill="none" stroke="' + RED + '" stroke-width="2.6"/>', KP({ on: 4, wait: '@still' }));
    return { s: s, go: { 4: hold, 5: function (mv) { k.fly('pb3', mv, mv ? [[0, H, 1], [a, H, 1, 'ease-in-out'], [a + 900, [0, 0], 1]] : [[0, [0, 0], 1]]); } } };
  };
  // step 4: the list gets clean, then a new plan. Then the two pairs
  S[4] = function () {
    var s = '', X = 672, Y = 940, W = 244, p = at(KG, -78, -6);
    s += t.room('FlatKitchen', { on: 0 }, KG) + t.zoe(p[0], p[1], 1.6, { on: 0, now: ['3@zoe'] }, { pose: 'stand', flip: 1 });
    s += t.list(X, 112, FLAT, { on: 1, now: ['1@list', '3@list'], wait: '@list' }, { off: '3@off', now: [] }, W) + t.plan(Y, 112, t.OLD, { on: 1, off: '3@writes', now: ['1@plan', '2@plan'], wait: '@plan' }, W) + t.plan(Y, 112, t.NEW, { on: 3, now: ['3@plan'], wait: '@writes' }, W, 'New plan', 120);
    s += t.lab(Y, 416, 'Isabel: not found', { on: 2, off: 3, now: ['2@not'], wait: '@not' });
    s += t.lab(X, 356, 'Bella = Isabel', { on: 2, off: 4, now: ['2@bella'], wait: '@bella' });
    s += w4.ar('M794,332 V428', [794, 442], { on: 4, wait: '@like' }, NAVY, { a: 90 }) + w4.block(X, 454, W, 62, 'Old chat', '#DCE5F4', '#8DA3C4', { on: 4, now: ['4@chat'], wait: '@chat' }) + w4.ar('M1062,396 V428', [1062, 442], { on: 5, wait: '@like' }, NAVY, { a: 90 }) + w4.block(Y, 454, W, 62, 'Summary', '#E9E2F2', '#A394B8', { on: 5, now: ['5@summary'], wait: '@summary' });
    s += w4.txt(X, 550, 'The original words', { on: 4, wait: '@original' }, { c: 'k' }) + w4.txt(Y, 550, 'Made from the chat', { on: 5, wait: '@made' }, { c: 'k' });
    return { s: s };
  };
  // step 5: the sentence falls into the old chat; from there copies go into the notes and the summary, and from the notes into the saved answers
  S[5] = function () {
    var s = '', F = k.four, A = F.AT, W = 286, H = 132, G = { d: 74, r: 22, e: 7 }, names = [['chat', 2, '@chat'], ['note', 3, '@note'], ['sum', 4, '@summary'], ['ans', 5, '@answer']], html = '', th = [], TOP = { x: 300, y: 210, z: 90, rx: -8, ry: -10 }, way = { chat: ['go', L(2, '@old') - 200, 800, TOP], note: ['go', L(3, '@saved') - 200, 1000, F.IN(A.chat, { z: 40 })], sum: ['go', L(4, '@summary') - 200, 1000, F.IN(A.chat, { z: 40 })], ans: ['go', L(5, '@saved') - 200, 1000, F.IN(A.note, { z: 40 })] };
    s += w4.card(96, 108, 368, ['The customer typed', 'My address is 12 Mill Lane ...'], { on: 0, now: ['1@address', '2@typed'] });
    names.forEach(function (q) { var a = A[q[0]]; s += w4.txt(a[0] - W / 2, a[1] - 108 + (q[0] === 'chat' ? 6 : 0), F.NAME[q[0]], { on: q[0] === 'chat' ? 2 : q[1], wait: q[0] === 'chat' ? 0 : 0 }, B); html += v.glass('s5g' + q[0], W, H, '', G); th.push(['s5g' + q[0], [[q[1], F.P(a), 'slide', 0, 600]]]); });
    names.forEach(function (q) { var w = way[q[0]]; html += v.solid('s5b' + q[0], '12 Mill Lane', 212, 76, q[0] === 'chat' || q[0] === 'note' ? 'blue' : 'sand', { d: 42, fs: 28 }); th.push(['s5b' + q[0], [[q[1], F.IN(A[q[0]])].concat(w)].concat(q[0] === 'chat' ? [[6, F.IN(A.chat), 'hop', L(6, '@one')]] : [[6, F.IN(A[q[0]]), 'hop', L(6, '@four') + ['note', 'sum', 'ans'].indexOf(q[0]) * 140]])]); });
    s += v.scene(html, { on: 0 }, 's5c', k.cam3) + w4.ar('M388,330 C430,280 440,256 474,250', [486, 248], { on: 3, wait: '@found' }, NAVY, { a: -8 }) + w4.ar('M388,420 C430,466 440,480 474,486', [486, 488], { on: 4, wait: '@made' }, NAVY, { a: 8 }) + w4.ar('M798,238 H884', [898, 238], { on: 5, wait: '@asked' });
    s += w4.tag('1 sentence, 4 copies', 1050, 488, { on: 6, now: ['6@copies'], wait: '@copies' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 6: a search in each table. The rows are real output of the store after the first version of forget
  S[6] = function () {
    k.dir = 'app';
    var s = '', X = 96, W = 1088, T6 = [['facts     ', 'value  ', 0, 2, '@zero', 'Notes'], ['messages  ', 'content', 1, 3, '@one', 'Old chat'], ['summaries ', 'text   ', 1, 4, '@one', 'Summary'], ['answers   ', 'answer ', 1, 5, '@one', 'Saved answers']], pad = function (q) { return q.replace(/ /g, '&#160;'); };
    s += w4.term(X, 104, W, 344, 'Terminal: search each table', { on: 0, now: ['1@searches'] }) + w4.typ('ty6', X + 12, 176, W - 24, '$ sqlite3 memory.db', { on: 1, now: ['1@searches'], wait: 0 }, 150, 45) + T6.map(function (q, i) { return w4.cmd(X + 12, 208 + i * 62, W - 24, 'sqlite&gt; ' + pad('SELECT count(*) FROM ' + q[0].trim() + ' WHERE ' + q[1].trim() + " LIKE '%Mill Lane%';"), { on: q[3], wait: 0, now: [q[3]] }) + w4.cmd(X + 12, 238 + i * 62, W - 24, String(q[2]), { on: q[3], wait: q[4], now: [q[3] + q[4]] }); }).join('');
    s += T6.map(function (q, i) { var x = X + i * 276; return w4.card(x, 468, 260, [q[5], q[2] ? 'Still here' : 'Gone'], { on: q[3], now: [q[3]], wait: q[4] }, q[2] ? k.BAD : GREEN) + (q[2] ? w4.no : w4.ok)(x + 226, 494, { on: q[3], wait: q[4] }); }).join('');
    s += part(label(0, 606, 'The list of all places: half of the work', null, { left: X }), { on: 6, now: ['6@list'], wait: '@list' }) + w4.note(1184, 614, 'Real rows of memory/store.py', { on: 2, wait: '@zero' }, 'end');
    return k.typed({ s: s }, 6);
  };
  // step 7: sources at the left, derived data at the right. Out of a source goes only the fact; derived data goes as a whole, and comes back new
  S[7] = function () {
    var s = '', F = k.four, W = 420, H = 118, G = { d: 74, r: 22, e: 7 }, AT = { chat: [306, 262], note: [306, 474], sum: [900, 262], ans: [900, 474] }, html = '', th = [], cut = L(5, '@take'), del = L(6, '@delete'), mk = L(6, '@make');
    s += w4.txt(96, 134, 'Sources', { on: 2, wait: '@sources' }, { s: 'font-size:28px;font-weight:650' }) + w4.txt(690, 134, 'Derived data', { on: 3, wait: '@derived' }, { s: 'font-size:28px;font-weight:650' });
    [['chat', 2, '@chat'], ['note', 2, '@note'], ['sum', 3, '@summary'], ['ans', 3, '@answer']].forEach(function (q) { var a = AT[q[0]], d = q[0] === 'sum' || q[0] === 'ans'; s += w4.txt(a[0] - W / 2, a[1] - 92, F.NAME[q[0]], { on: 0 }, { c: 'k' }); html += v.glass('s7g' + q[0], W, H, '', G); th.push(['s7g' + q[0], [[0, F.P(a)]]]);
      if (!d) { html += v.solid('s7f' + q[0], '12 Mill Lane', 190, 68, 'blue', { d: 40, fs: 25 }) + v.solid('s7r' + q[0], q[0] === 'chat' ? 'I ride a bike' : 'Pay day: 1st', 176, 68, 'white', { d: 40, fs: 25 }) + v.solid('s7x' + q[0], '12 Mill Lane', 190, 68, 'clay', { d: 40, fs: 25 }); th.push(['s7f' + q[0], [[0, F.IN(a, { x: -98 })], [5, 0, 'cut', cut]]], ['s7r' + q[0], [[0, F.IN(a, { x: 98 })]]], ['s7x' + q[0], [[5, F.IN(a, { x: -98 }), 'in', cut - 40], [5, 0, 'cut', cut + 900]]]); }
      else { html += v.solid('s7o' + q[0], q[0] === 'sum' ? '12 Mill Lane, a bike' : 'It is 12 Mill Lane', 330, 68, 'sand', { d: 40, fs: 25 }) + (q[0] === 'sum' ? v.solid('s7n', 'New: a bike', 330, 68, 'mint', { d: 40, fs: 25 }) : ''); th.push(['s7o' + q[0], [[0, F.IN(a)], [6, 0, 'cut', del + (q[0] === 'ans' ? 250 : 0)]]]); if (q[0] === 'sum') th.push(['s7n', [[6, F.IN(a), 'drop', mk]]]); } });
    s += v.scene(html, { on: 0 }, 's7c', k.cam3) + w4.ar('M534,262 H666', [680, 262], { on: 3, wait: '@made' }) + w4.ar('M534,474 H666', [680, 474], { on: 3, wait: '@made' });
    s += part(label(0, 588, 'Take the fact out', null, { left: 96 }), { on: 5, now: ['5@take'], wait: '@take' }) + part(label(0, 588, 'Leave the rest', null, { left: 312 }), { on: 5, now: ['5@rest'], wait: '@rest' }) + part(label(0, 588, 'Delete it, then make it again', null, { left: 690 }), { on: 6, now: ['6@delete'], wait: '@delete' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 8: ten real summaries: three with the exact words, seven with other words
  S[8] = function () {
    var s = '', X = 96, G1 = { x: 640, y: 414, rx: -10, ry: -8 }, html = v.glass('s8g', 1010, 124, '', { d: 74, r: 24, e: 7 }), th = [['s8g', [[4, G1, 'slide', 0, 600]]]], i, at8 = function (i) { return v.on(G1, { x: -432 + i * 96, y: 0, z: -14 }); }, a4 = L(4, '@ten'), th4 = L(4, '@three'), r5 = L(5, '@repairs'), sv = L(5, '@seven');
    for (i = 0; i < 10; i++) { var g = i < 3; html += v.solid('s8w' + i, i + 1, 80, 78, 'white', { d: 40, fs: 28 }) + (g ? v.solid('s8b' + i, i + 1, 80, 78, 'blue', { d: 40, fs: 28 }) + v.solid('s8m' + i, i + 1, 80, 78, 'mint', { d: 40, fs: 28 }) : v.solid('s8c' + i, i + 1, 80, 78, 'clay', { d: 40, fs: 28 }));
      th.push(['s8w' + i, [[4, at8(i), 'drop', a4 + i * 70, 520], g ? [4, 0, 'cut', th4 + i * 120] : [5, 0, 'cut', sv + i * 60]]]); if (g) th.push(['s8b' + i, [[4, at8(i), 'in', th4 + i * 120 - 40], [5, 0, 'cut', r5 + i * 120]]], ['s8m' + i, [[5, at8(i), 'in', r5 + i * 120 - 40]]]); else th.push(['s8c' + i, [[5, at8(i), 'in', sv + i * 60 - 40]]]); }
    s += w4.card(X, 108, 520, ['The customer typed', '12 Mill Lane, above the old bakery'], { on: 3, now: ['3@typed'], wait: '@typed' }) + w4.card(664, 108, 520, ['A model wrote', 'They provided their address at 12 Mill ...'], { on: 2, now: ['2@model'], wait: '@model' }, '#A394B8');
    s += w4.txt(X, 250, 'Search the exact words, then cut them out?', { on: 1, now: [], wait: '@search' }, { c: 'k' }) + w4.txt(X + 34, 302, 'Ten summaries of one chat', { on: 4, wait: '@ten' }, B) + v.scene(html, { on: 4, wait: 0 }, 's8c0', k.cam3) + v.scene(v.glass('s8p', 760, 150, '', { d: 80, r: 24, e: 7 }) + v.solid('s8q', 'Summary', 330, 92, 'sand', { d: 50, fs: 34, r: 15 }) + v.solid('s8r', '12 Mill Lane', 330, 92, 'blue', { d: 50, fs: 34, r: 15 }), { on: 1, off: 3, wait: 0 }, 's8c1', k.cam3);
    s += part(label(0, 534, '3: exactly these words', null, { left: 130 }), { on: 4, now: ['4@three', '5@three'], wait: '@three' }) + part(label(0, 534, '7: other words, the address stays', null, { left: 420 }), { on: 5, now: ['5@seven'], wait: '@seven' }) + w4.note(X, 620, 'Real runs of qwen3.5:4b', { on: 2, wait: '@model' });
    var P8 = { x: 640, y: 400, rx: -10, ry: -8 }, R8 = v.on(P8, { x: 180, y: 0, z: -14 }); th.push(['s8p', [[1, P8, 'slide', 100, 600]]], ['s8q', [[1, v.on(P8, { x: -180, y: 0, z: -14 }), 'drop', 250]]], ['s8r', [[1, R8, 'drop', 400]]]);
    th[th.length - 1][1].push([1, 0, 'cut', L(1, '@cut')]);
    return { s: s, go: k.d3(5, th) };
  };
})();
