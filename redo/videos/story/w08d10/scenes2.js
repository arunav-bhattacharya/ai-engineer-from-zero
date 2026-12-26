/* Steps 9 to 16: the function, three ways, the mark, the test, rules, when to use it, dos and don'ts, the whole picture */
(function () {
  var S = KIT.S, k = KIT, w4 = k.work, v = k.studio, C = k.tokd, bold = 'font-weight:650', t = k.f8, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, at = t.at, G = t.R;
  var RUN = 'Real run: qwen3.5:4b, example messages', KG = { x: 345, y: 392, f: 1.34 }, FLAT = ['Zoe', 'Carl', 'Isabel'], TWO = ['Zoe', 'Carl'];
  var chat = function (C, y, lines, right, o) { var m = k.msg(C.x + 14, y, lines, right ? { right: C.x + C.w - 14 } : {}); return part(t.hl(m.x + 2, y + 2, m.w - 4, m.h - 4) + m.s, KP(o)); };

  // step 9: the real function, shortened, and what it does with the four places
  S[9] = function () {
    var s = '', X = 96, W = 664, GX = 1050, F = k.four, Y = [178, 296, 414, 532], NM = ['Notes', 'Old chat', 'Answers', 'Summary'], html = '', th = [], now = [[2, '@note'], [3, '@writes'], [4, '@deletes'], [6, '@summary']], tr = { rx: -7, ry: -10 };
    var row = [[C.k('def') + ' ' + C.f('forget') + '(self, user_id, key):', ['1@forget']], ['  ' + C.k('with') + ' self.db:', ['5@transaction']], ["    'DELETE FROM facts ...'", ['2@deletes']], ["    'UPDATE messages ... [forgotten]'", ['3@writes']], ["    'DELETE FROM answers ...'", ['4@deletes']], ['  self.' + C.f('rebuild_summary') + '(user_id)', ['6@makes']]];
    s += w4.ide(X, 108, W, 344, 'memory/store.py (shortened)', { on: 0, now: ['1@function'] }) + row.map(function (q, i) { return w4.src(X + 12, 188 + i * 44, W - 24, i + 1, q[0], { on: 0, now: q[1] }); }).join('');
    NM.forEach(function (q, i) { var P = Object.assign({ x: GX, y: Y[i] }, tr), I = v.on(P, { x: 0, y: 0, z: -12 }), w = L(now[i][0], now[i][1]); s += w4.txt(784, Y[i] + 8, q, { on: 0 }, B); html += v.glass('s9g' + i, 250, 88, '', { d: 60, r: 18, e: 6 }) + v.solid('s9b' + i, '12 Mill Lane', 206, 58, i === 3 ? 'sand' : 'blue', { d: 34, fs: 26 }); th.push(['s9g' + i, [[0, P]]], ['s9b' + i, [[0, I], [now[i][0], 0, 'cut', w + 200]]]); if (i === 1) { html += v.solid('s9f', '[forgotten]', 206, 58, 'slate', { d: 34, fs: 26 }); th.push(['s9f', [[3, I, 'drop', w + 300]]]); } if (i === 3) { html += v.solid('s9n', 'New summary', 206, 58, 'mint', { d: 34, fs: 26 }); th.push(['s9n', [[6, I, 'drop', w + 300]]]); } });
    s += v.scene(html, { on: 0 }, 's9c', k.cam3) + part(label(0, 500, 'One transaction: all or nothing', null, { left: X }), { on: 5, now: ['5@transaction'], wait: '@transaction' }) + part(label(0, 552, 'The new summary comes last', null, { left: X }), { on: 6, now: ['6@summary'], wait: '@summary' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 10: three real rows of ten messages
  S[10] = function () {
    var s = '', T = { rx: -10, ry: -8 }, Y = [192, 314, 436], NM = [['Delete only the note', 10, 3, '@only', '@ten'], ['Search the exact words', 7, 4, '@search', '@seven'], ['Make a new summary', 0, 5, '@new', '@none']], html = '', th = [];
    NM.forEach(function (q, r) { var P = Object.assign({ x: 716, y: Y[r] }, T), a = L(q[2], q[3]), j; s += w4.txt(96, Y[r] + 8, q[0], { on: 2, wait: L(2, '@asked') + r * 150 }, B) + part(text(1184, Y[r] + 10, q[1] + ' of 10', { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: q[2], wait: q[4] })); html += v.glass('s10g' + r, 610, 90, '', { d: 60, r: 20, e: 7 }); th.push(['s10g' + r, [[2, P, 'slide', L(2, '@asked') + r * 150 - 200, 600]]]); for (j = 0; j < 10; j++) { html += v.solid('s10b' + r + j, '', 48, 56, j < q[1] ? 'clay' : 'mint', { d: 30, r: 9 }); th.push(['s10b' + r + j, [[q[2], v.on(P, { x: -261 + j * 58, y: 0, z: -12 }), 'drop', a + j * 60, 520]]]); } });
    s += w4.txt(1184, 126, 'Old address in', { on: 2, wait: '@message' }, { a: 'end', c: 'k' }) + v.scene(html, { on: 2, wait: 0 }, 's10c', k.cam3) + part(label(0, 126, 'Better, or only more code?', null, { left: 96 }), { on: 1, now: ['1@better'], wait: '@better' });
    s += w4.card(96, 526, 520, ['The assistant asks', 'What is your address?'], { on: 6, now: ['6@asks'], wait: '@asks' }, GREEN) + w4.note(1184, 600, 'Real runs of qwen3.5:4b, ten for each way', { on: 3, wait: '@ten' }, 'end');
    return { s: s, go: k.d3(6, th) };
  };
  // step 11: the mark as a gate before the notes. The same words fall; a shorter form passes
  S[11] = function () {
    var s = '', T = { rx: -8, ry: -14 }, y = 250, P = function (x, m) { return Object.assign({ x: x, y: y, z: 0 }, T, m); }, GN = P(1030), a5 = L(5, '@same'), a6 = L(6, '@shorter'), sv = L(6, '@saved'), FA = P(400, { y: 376, z: 50, s: .95 });
    s += w4.txt(886, 134, 'Notes', { on: 0 }, B) + w4.txt(96, 134, 'Old support ticket', { on: 2, wait: '@ticket' }, B);
    s += v.scene(v.glass('s11g', 300, 150, '', { d: 84, r: 22, e: 7 }) + v.solid('s11w', 'Mark', 126, 168, 'violet', { d: 90, fs: 28, r: 16 }) + v.solid('s11a', '12 Mill Lane, above ...', 300, 76, 'blue', { d: 42, fs: 26 }) + v.solid('s11x', '12 Mill Lane, above ...', 300, 76, 'clay', { d: 42, fs: 26 }) + v.solid('s11y', '12 Mill Lane', 200, 76, 'clay', { d: 42, fs: 27 }) + v.solid('s11b', '12 Mill Lane', 200, 76, 'sand', { d: 42, fs: 27 }), { on: 0 }, 's11c', k.cam3);
    s += t.lab(96, 250, 'The address can come back', { on: 1, off: 2, now: ['1@bring'], wait: '@bring' }) + w4.who('Support worker', 180, 480, 1.6, { on: 2, off: 4, now: ['2@worker'], wait: '@support' }, { who: 'work2', nr: 3 });
    s += w4.tag('Tombstone', 690, 134, { on: 3, now: ['3@tombstone'], wait: '@tombstone' }) + w4.chip(600, 412, 260, '58569336545d...', { on: 4, now: ['4@hash', '5@same'], wait: '@hash' });
    s += w4.txt(96, 510, 'The ticket', { on: 5, wait: '@ticket' }, B) + w4.chip(340, 502, 260, '58569336545d...', { on: 5, now: ['5@same'], wait: '@same' }) + w4.txt(630, 510, 'refused: the user asked to forget this', { on: 5, wait: '@refuses' });
    s += w4.txt(96, 564, 'A shorter form', { on: 6, wait: '@shorter' }, B) + w4.chip(340, 556, 260, '809e05958ccc...', { on: 6, now: ['6@another'], wait: '@another' }) + w4.txt(630, 564, 'saved', { on: 6, wait: '@saved' });
    s += part(label(0, 612, 'First one fixed form, then the code', null, { left: 630 }), { on: 7, now: ['7@fixed'], wait: '@fixed' }) + w4.note(96, 630, 'Real answers of memory/store.py', { on: 5, wait: '@refuses' });
    return { s: s, go: k.d3(7, [['s11g', [[0, GN]]], ['s11w', [[3, P(690, { z: 10 }), 'drop', L(3, '@mark'), 700]]], ['s11a', [[2, P(262), 'drop', L(2, '@ticket')], [5, P(486), 'go', L(5, '@ticket'), 800], [5, 0, 'cut', a5]]], ['s11y', [[2, v.on(GN, { x: 0, y: 0, z: -14 }), 'go', L(2, '@saves'), 900, P(262, { z: 30 })], [3, 0, 'cut', L(3, '@mark') + 500]]], ['s11x', [[5, FA, 'fall', a5, 900, P(486)]]], ['s11b', [[6, P(262), 'drop', a6 - 200], [7, v.on(GN, { x: 0, y: 0, z: -14 })]]]], { 6: function (mv) { if (!mv) { return; } var h = P(262), g = P(690, { z: 150 }), e = v.on(GN, { x: 0, y: 0, z: -14 }), u = Object.assign({}, h, { s: .001 }); v.move('s11b', true, [[0, u], [a6 - 200, u, v.OUT], [a6 + 200, h], [Math.max(a6 + 500, sv - 1000), h, v.IO], [Math.max(a6 + 1000, sv - 450), g, v.IO], [Math.max(a6 + 1600, sv + 150), e]]); } }) };
  };
  // step 12: a real test case, then the two real results
  S[12] = function () {
    var s = '', X = 96, W = 1088;
    s += w4.ide(X, 108, W, 196, 'evals/memory_cases.jsonl: delete-summary (shortened)', { on: 0, now: ['3@case'] }) + w4.src(X + 12, 186, W - 24, 1, C.s('"say"') + ': [' + C.s('"My landlord is Maria Ortiz."') + ', ' + C.s('"I pay rent through the app."') + ']', { on: 0, now: ['3@saves'] }) + w4.src(X + 12, 226, W - 24, 2, C.s('"forget"') + ': ' + C.s('"landlord"'), { on: 0, now: ['3@forgets'] }) + w4.src(X + 12, 266, W - 24, 3, C.s('"absent"') + ': [' + C.s('"Maria Ortiz"') + ']', { on: 0, now: ['3@searches'] });
    s += part(label(0, 338, 'One good answer is no proof', null, { left: X }), { on: 2, now: ['2@proof'], wait: '@answer' }) + part(label(0, 338, 'Search all the saved text', null, { left: 448 }), { on: 3, now: ['3@searches'], wait: '@searches' });
    s += w4.term(X, 374, 680, 240, 'Terminal', { on: 4, wait: 0 }) + w4.cmd(X + 12, 454, 656, '$ python -m memory.cases --store memory_starter', { on: 4, wait: 0, now: ['4@first'] }) + w4.cmd(X + 12, 492, 656, '9/12 cases held', { on: 4, now: ['4@nine'], wait: '@nine' }) + w4.cmd(X + 12, 542, 656, '$ python -m memory.cases', { on: 5, now: ['5@new'], wait: '@new' }) + w4.cmd(X + 12, 580, 656, '12/12 cases held', { on: 5, now: ['5@twelve'], wait: '@twelve' });
    s += w4.win(800, 374, 384, 240, 'Answer to the ticket', 'mail', { on: 6, now: ['6@ticket'], wait: '@closes' }) + ['Notes', 'Old chat', 'Summary', 'Saved answers'].map(function (q, i) { return w4.ok(838, 456 + i * 40, { on: 6, wait: L(6, '@names') + i * 160 }) + w4.txt(864, 464 + i * 40, q + ': clean', { on: 6, wait: L(6, '@names') + i * 160 }); }).join('');
    return { s: s };
  };
  // step 13: four rules with the answers of the store
  S[13] = function () {
    var s = '', X = 96, W = 1088, Y = 108, H = 98;
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (56 + 4 * H) + '" rx="12"/><path d="M' + X + ',' + (Y + 56) + ' h' + W + '" stroke="#C9D3E6" stroke-width="2"/>' + text(X + 28, Y + 38, 'Rule', B) + text(X + 360, Y + 38, 'What happens', B) + text(X + 720, Y + 38, 'Answer of the app', B) + [1, 2, 3].map(function (i) { return '<path d="M' + (X + 24) + ',' + (Y + 56 + i * H) + ' h' + (W - 48) + '" stroke="#E3E7EF" stroke-width="1.6"/>'; }).join(''), KP({ on: 0, now: ['1@rules'] }));
    [['One value', '8 Hill Street comes', 'updated', 2, '@new', '@replaces'], ['One owner', 'Another customer asks', 'I have no note about that.', 3, '@row', '@nobody'], ['Only the customer', 'A document sets it', 'refused: a document ...', 4, '@document', '@never'], ['An end date', 'Day 181, not repeated', 'the row goes', 5, '@end', '@days']].forEach(function (q, i) {
      var y = Y + 56 + i * H + H / 2; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="68" rx="10"/>' + text(X + 28, y + 8, q[0], B) + text(X + 360, y + 8, q[1]), KP({ on: q[3], now: [q[3]], wait: q[4] })) + (i < 3 ? w4.chip(X + 716, y, 350, q[2], { on: q[3], wait: q[5] }) : w4.txt(X + 720, y + 8, 'The row is deleted', { on: 5, wait: q[5] }));
    });
    s += w4.note(X, 600, 'Real answers of memory/store.py', { on: 2, wait: '@replaces' });
    return { s: s };
  };
  S[14] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['chat', 'A chat assistant', '@chat', 260], ['mail', 'A support tool', '@support', 640], ['bill', 'An online shop', '@shop', 1020]].map(function (q, i) { return part(k.dev(q[0], q[3], 300, 1.4) + label(q[3], 400, q[1]), { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }); }).join('') + part(text(640, 190, 'Each app that remembers people', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Is it in only one table?', 'A name, a setting', 'One delete is enough', 'First check the other tables', 3, 4, '@only', '@table', '@one', '@check', GREEN],
      ['Do you make data from it?', 'A summary, an answer, an index', 'Clean, then make it again', 'The source comes first', 5, 6, '@make', '@summary', '@clean', '@again', NAVY],
      ['Must you keep it by law?', 'A payment, an invoice', 'Keep it outside the memory', 'And tell the customer', 7, 8, '@keep', '@payment', '@keep', '@tell', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, i ? 'Then also ask' : 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[15] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['First write the list of places', 'Then write the function', 2, '@write', 2, '@function'], ['Clean the source first', 'Then make the rest again', 3, '@clean', 3, '@rest'],
      ['Use one transaction', 'A crash leaves no half', 4, '@put', 4, '@transaction'], ['Look outside the database', 'Logs, search index, backups', 5, '@remember', 5, '@logs']]],
    ['Do not', '#F6E9E3', [
      ['Trust the reply', 'Look into the tables', 6, '@trust', 6, '@reply'], ['Repair a summary by search', 'A model uses other words', 7, '@repair', 7, '@search'],
      ['Keep the value in the mark', 'Keep only its hash', 8, '@keep', 8, '@mark'], ['Promise more than you delete', 'Say how long a backup stays', 9, '@promise', 9, '@backup']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 16: the four boxes one more time: they get clean, and the mark stays
  S[16] = function () {
    var s = '', T = { rx: -7, ry: -9 }, X = [232, 504, 776, 1048], NM = ['Old chat', 'Notes', 'Summary', 'Saved answers'], html = '', th = [], one = L(2, '@note'), cl = L(3, '@clean'), mk = L(3, '@make');
    X.forEach(function (x, i) { var P = Object.assign({ x: x, y: 236 }, T), I = v.on(P, { x: 0, y: 0, z: -12 }), w = i < 2 ? cl + i * 200 : mk + (i - 2) * 200; s += w4.txt(x, 142, NM[i], { on: 0, now: [] }, Object.assign({ a: 'middle' }, B)); html += v.glass('s16g' + i, 238, 116, '', { d: 66, r: 20, e: 7 }) + v.solid('s16b' + i, '12 Mill Lane', 192, 66, i < 2 ? 'blue' : 'sand', { d: 38, fs: 26 }); th.push(['s16g' + i, [[0, P]]], ['s16b' + i, [[0, I], [2, I, 'hop', L(2, ['@chat', '@note', '@summary', '@answer'][i])], [3, 0, 'cut', w]]]); if (i === 0 || i === 2) { html += v.solid('s16n' + i, i ? 'New' : '[forgotten]', 192, 66, i ? 'mint' : 'slate', { d: 38, fs: 26 }); th.push(['s16n' + i, [[3, I, 'drop', w + 100]]]); } });
    s += v.scene(html, { on: 0 }, 's16c', k.cam3) + [0, 1, 2, 3].map(function (i) { return w4.ok(X[i], 336, { on: 4, wait: L(4, '@each') + i * 160 }); }).join('') + part(label(0, 404, 'A mark stops the return', null, { left: 96 }), { on: 3, now: ['3@mark'], wait: '@mark' }) + part(label(0, 404, 'The test looks into each place', null, { left: 388 }), { on: 4, now: ['4@test'], wait: '@test' }) + part(label(0, 404, 'Only now: done', null, { right: 1184 }), { on: 4, now: ['4@done'], wait: '@done' });
    [['Give one invented fact', 'Then let the app forget it', 5, '@give', '@forget'], ['Search for it', 'Tables, logs, next prompt', 6, '@search', '@table'], ['Write down each place', 'Where is it still?', 7, '@write', '@still']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 482, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',529 H' + (x - 18), [x - 5, 529], { on: q[2], wait: q[3] }); });
    return { s: s, dy: 6, go: k.d3(7, th) };
  };
})();
