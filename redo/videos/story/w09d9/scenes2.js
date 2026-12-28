/* Steps 9 to 15: the loop and the limits, what limits cannot do, the restart, the cost, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, z = k.z, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  // step 9: the same ticket goes back and forth, and a wall ends it
  S[9] = function () {
    var s = '', X = 96, W = 1088, at = function (x, y) { return { x: x, y: y, z: 0, rx: -15, ry: -4 }; }, CO = at(240, 236), BI = at(900, 236), WA = { x: 610, y: 210, z: 10, rx: -15, ry: -4 }, FL = at(590, 304), U = [{ x: 240, y: 144, z: 40, rx: -14, ry: -4 }, { x: 900, y: 144, z: 40, rx: -14, ry: -4 }], REST = { x: 446, y: 262, z: 30, rx: -14, ry: -4 }, fl = function (i, a, d) { var p = U[i], q = U[1 - i]; return [[a, p, v.IO], [a + d / 2, mix(p, { x: (p.x + q.x) / 2, y: 116 }), v.IO], [a + d, q]]; };
    s += v.scene(v.shade('g9g', 1060, 70, .12) + v.solid('g9f', '', 960, 18, 'slate', { d: 110, r: 9 }) + v.solid('g9c', k.signed('agent', 'Coordinator', 36), 250, 104, t.ICE, { d: 76, fs: 30, r: 18 }) + v.solid('g9b', k.signed('agent', 'Billing', 36), 220, 104, t.ICE, { d: 76, fs: 30, r: 18 }) + v.solid('g9w', 'Limit: 2', 176, 160, 'blue', { d: 96, fs: 31, r: 16 }) + v.solid('g9t', k.signed('ticket', 'Gas bill', 30), 168, 58, 'violet', { d: 34, fs: 27, r: 14 }), { on: 0 }, 'g9', [2600, '50% 30%']);
    s += part(label(1086, 128, 'No gas bill'), { on: 1, now: ['1@no', '2@nothing'], wait: '@no' });
    s += t.duo(X, 372, 530, 'LangGraph', 'Each visit to an agent is one step', { on: 3, now: ['3@langgraph'], wait: '@langgraph' }, EDGE, 0, { on: 3, wait: '@visit' }) + t.duo(X + 558, 372, 530, 'Its own limit: 10,007 steps', 'Far too late for you', { on: 4, now: ['4@ten'], wait: '@limit' }, BAD, 0, { on: 4, wait: '@thousand' });
    s += w.ide(X, 484, W, 142, 'state.py: the limits for one question', { on: 5, now: ['5@limits'], wait: 0 }) + [['MAX_VISITS = ' + C.n('2'), 'Tickets for one worker', '@two', '@tickets'], ['MAX_MODEL_CALLS = ' + C.n('16'), 'Calls of all agents together', '@sixteen', '@together']].map(function (q, i) { return w.src(X + 12, 566 + i * 40, W - 24, i + 1, q[0], { on: 5, now: ['6' + q[2]], wait: L(5, '@numbers') + i * 260 }) + part(label(0, 566 + i * 40, q[1], null, { right: 1160 }), { on: 6, now: ['6' + q[3]], wait: q[3] }); }).join('');
    return { s: s, dy: -8, go: t.act(6, [{ id: 'g9g', at: function () { return { x: 590, y: 332, z: -240 }; } }, { id: 'g9f', at: function () { return FL; } }, { id: 'g9c', at: function () { return CO; } }, { id: 'g9b', at: function () { return BI; } }, { id: 'g9w', at: function (n) { return n > 4 && WA; }, m: { 5: function () { return v.drop(WA, L(5, '@limits', 0), 700, 180); } } },
      { id: 'g9t', at: function (n) { return n === 0 ? null : n > 4 ? REST : U[0]; }, m: { 1: function () { return v.drop(U[0], L(1, '@gas', 0), 620, 100); }, 2: function () { var a = L(2, '@finds', -900), b = L(2, '@again', 0); return [[0, U[0]]].concat(fl(0, Math.max(60, a), 800), fl(1, Math.max(60, a) + 1100, 800), fl(0, Math.max(b, a + 2300), 650), fl(1, Math.max(b, a + 2300) + 750, 650)); }, 5: function () { var a = L(5, '@limits', 0) + 1000; return [[0, U[0]], [a, U[0], v.IO], [a + 420, mix(U[0], { x: 440, y: 176 }), 'ease-in'], [a + 760, mix(REST, { x: 456 }), v.OUT], [a + 900, REST]]; } } }]) };
  };

  // step 10: ten runs of the gas bill, and the approval with the wrong bill
  S[10] = function () {
    var s = '', X = 96, TW = 640, P = { x: 420, y: 214, rx: -15, ry: -5 }, list = [{ id: 'g10s', at: function () { return { x: 420, y: 306, z: -200 }; } }, { id: 'g10w', at: function () { return P; } }], html = v.shade('g10s', 660, 60, .1) + v.glass('g10w', TW, 116, '', { d: 74, r: 24, e: 7 });
    for (var i = 0; i < 10; i++) (function (i) { var q = v.on(P, { x: -TW / 2 + 54 + i * 59, y: 0, z: -16 }), n0 = i < 8 ? 2 : 3, m = {}; html += v.solid('g10t' + i, i + 1, 48, 80, i < 8 ? 'mint' : 'blue', { d: 40, fs: 25, r: 11 }); m[n0] = function () { return v.drop(q, L(n0, i < 8 ? '@eight' : '@two', 0) + (i < 8 ? i : i - 8) * 130, 520, 110); }; list.push({ id: 'g10t' + i, at: function (n) { return n >= n0 && q; }, m: m }); })(i);
    s += w.txt(X, 130, '“Pay my gas bill”, 10 runs', { on: 0, now: ['1@ten'] }, B) + v.scene(html, { on: 0 }, 'g10', [2600, '40% 30%']);
    s += t.duo(790, 118, 394, '8 runs end alone', '“No gas bill exists”', { on: 2, now: ['2@eight'], wait: '@eight' }, GREEN, 0, { on: 2, wait: '@exists' }) + t.duo(790, 230, 394, '2 runs end at a limit', 'The code stops them', { on: 3, now: ['3@limits'], wait: '@two' }, NAVY, 0, { on: 3, wait: '@code' });
    s += t.duo(X, 342, 530, 'A limit counts steps', 'It cannot know the right bill', { on: 4, now: ['4@counts'], wait: '@limit' }, EDGE, 0, { on: 4, wait: '@know' }) + part(k.paper(X + 558, 342, 530, 246, 'Approval', BAD), KP({ on: 5, now: ['6@approval'], wait: 0 })) + [['Asked for', 'a gas bill', 5, '@test', w.bold], ['Name', 'City Power', 5, '@power', w.BAD.s], ['Amount', '$84.20', 6, '@amount', w.bold]].map(function (q, i) { var y = 436 + i * 44; return w.txt(X + 584, y, q[0], { on: q[2], wait: q[3] }) + w.txt(X + 1062, y, q[1], { on: q[2], now: i === 1 ? ['5@power', '6@name'] : i === 2 ? ['6@amount'] : [], wait: q[3] }, { a: 'end', s: q[4] }); }).join('');
    s += t.duo(X, 447, 530, 'The wrong bill in 3 of 15 runs', 'In an earlier test', { on: 5, now: ['5@three'], wait: '@three' }, BAD) + t.duo(X, 552, 530, 'A person must read it', 'Name and amount', { on: 6, now: ['6@person'], wait: '@person' }, GREEN);
    return { s: s, go: t.act(6, list) };
  };

  // step 11: the saved steps stay, the app goes and comes back
  S[11] = function () {
    var s = '', X = 96, at = function (x, y) { return { x: x, y: y, z: 0, rx: -15, ry: -4 }; }, ST = ['Ticket', 'Bill found', 'Approval'], xs = [250, 500, 750], TR = at(500, 330), SV = xs.map(function (x) { return v.on(TR, { x: x - 500, y: 0, z: -16 }); }), AP = at(250, 176), A1 = at(1040, 176), GO = { x: 1150, y: 420, z: 0, rx: 10, rz: 24, s: .001 }, PY = at(1040, 330);
    s += v.scene(v.shade('g11g', 900, 60, .1) + v.solid('g11a', 'App, start 1', 250, 88, 'slate', { d: 66, fs: 29, r: 18 }) + v.solid('g11n', 'App, start 2', 250, 88, t.ICE, { d: 66, fs: 29, r: 18 }) + v.glass('g11w', 790, 124, '', { d: 76, r: 24, e: 7 }) + ST.map(function (q, i) { return v.solid('g11s' + i, i === 1 ? q : k.signed(i ? 'approval' : 'ticket', q, 32), 226, 88, i === 2 ? 'blue' : 'sand', { d: 46, fs: 28, r: 15 }); }).join('') + v.solid('g11p', '1 payment', 190, 88, 'mint', { d: 60, fs: 28, r: 17 }), { on: 0 }, 'g11', [2600, '50% 35%']);
    s += w.txt(560, 184, 'The app restarts', { on: 1, off: '4@new', now: ['1@restarts'], wait: '@restarts' }, w.BAD) + part(label(0, 420, 'Saved after each step: a checkpointer', null, { left: 110 }), { on: 2, now: ['2@saves', '3@checkpointer'], wait: '@saves' }) + part(label(0, 420, 'thread id: t-water', null, { left: 620 }), { on: 3, now: ['3@thread', '4@thread'], wait: '@name' }) + w.ar('M906,330 H926', [940, 330], { on: 5, wait: '@yes' }, GREEN);
    s += t.duo(X, 470, 530, '10 restarts, 10 payments', 'One for each “yes”, and none two times', { on: 5, now: ['5@ten', '5@one'], wait: '@ten' }, GREEN, 0, { on: 5, wait: '@one' }) + t.duo(X + 558, 470, 530, 'This step starts again', 'So put only the approval into it', { on: 6, now: ['6@again', '6@only'], wait: '@step' }, NAVY, 0, { on: 6, wait: '@only' }) + w.note(X, 594, 'Real runs: “Pay my water bill”, langgraph 1.3.3', { on: 5, wait: '@tested' });
    var a1 = L(1, '@restarts', 0);
    return { s: s, go: t.act(6, [{ id: 'g11g', at: function () { return { x: 500, y: 420, z: -240 }; } }, { id: 'g11w', at: function () { return TR; } }, { id: 'g11a', at: function (n) { return n === 0 && AP; }, m: { 1: function () { return [[0, AP], [a1, AP, 'ease-in'], [a1 + 300, mix(AP, { rz: 10, y: AP.y + 14 }), 'ease-in'], [a1 + 800, mix(AP, { rz: 20, y: AP.y + 40, s: .001 })]]; } } }, { id: 'g11n', at: function (n) { return n > 3 && AP; }, m: { 4: function () { return v.drop(AP, L(4, '@new', 0), 680, 90); } } }, { id: 'g11p', at: function (n) { return n > 4 && PY; }, m: { 5: function () { return v.slide(PY, L(5, '@yes', 0) + 300, 620, -140); } } }].concat(SV.map(function (q, i) { return { id: 'g11s' + i, at: function (n) { return q; }, m: i === 2 ? { 4: function () { return hop(q, L(4, '@approval', 0), 16); }, 6: function () { return hop(q, L(6, '@again', 0), 16); } } : { 2: function () { return hop(q, L(2, '@saves', 0) + i * 260, 10); } } }; }))) };
  };

  // step 12: one simple question, two designs
  S[12] = function () {
    var s = '', X = 96, R1 = 186, R2 = 356, at = function (x, y) { return { x: x, y: y, z: 0, rx: -15, ry: -4 }; }, bx = [], html = v.solid('g12f', '', 880, 16, 'slate', { d: 90, r: 8 }) + v.solid('g12k', '', 880, 16, 'slate', { d: 90, r: 8 }), i;
    for (i = 0; i < 4; i++) { bx.push({ id: 'g12a' + i, q: at(428 + i * 134, R1), n: 2, w: '@four', d: i * 170, t: 'Call ' + (i + 1), c: 'sand' }); bx.push({ id: 'g12b' + i, q: at(428 + i * 134, R2), n: 3, w: '@four', d: i * 170, t: 'Call ' + (i + 2), c: 'sand' }); }
    bx.push({ id: 'g12c', q: at(294, R2), n: 4, w: '@chose', d: 0, t: 'Choose', c: 'violet' }, { id: 'g12d', q: at(964, R2), n: 4, w: '@wrote', d: 0, t: 'Write', c: 'violet' });
    s += w.txt(X, R1 - 10, 'Help', { on: 0, now: ['2@help'] }, B) + w.txt(X, R1 + 22, 'alone', { on: 0, now: ['2@alone'] }, B) + w.txt(X, R2 - 10, 'The', { on: 0, now: ['3@team'] }, B) + w.txt(X, R2 + 22, 'team', { on: 0, now: ['3@team'] }, B);
    s += v.scene(html + bx.map(function (b) { return v.solid(b.id, b.t, 122, 90, b.c, { d: 60, fs: 26, r: 16 }); }).join(''), { on: 0 }, 'g12', [2600, '50% 30%']);
    s += part(label(0, 186, '4 calls', null, { right: 1184 }), { on: 2, now: ['2@four'], wait: '@calls' }) + part(label(0, 356, '6 calls', null, { right: 1184 }), { on: 3, now: ['3@two'], wait: '@two' });
    s += t.duo(X, 470, 530, 'How much is the late fee?', 'One question, two designs', { on: 1, off: 3, now: ['1@late'], wait: '@asked' }, NAVY, 0, { on: 1, off: 3, wait: '@two' });
    s += t.duo(X, 470, 530, 'Two more calls', 'For the coordinator', { on: 3, now: ['4@one', '4@other'], wait: '@more' }, EDGE, 0, { on: 3, wait: '@coordinator' }) + t.duo(X + 558, 470, 530, 'For a simple question', 'You get nothing back for them', { on: 5, now: ['5@simple'], wait: '@simple' }, BAD, 0, { on: 5, wait: '@nothing' }) + w.note(X, 594, 'Real runs: “How much is the late fee?”', { on: 2, wait: '@four' });
    return { s: s, go: t.act(5, [{ id: 'g12f', at: function () { return at(630, R1 + 60); } }, { id: 'g12k', at: function () { return at(630, R2 + 60); } }].concat(bx.map(function (b) { var m = {}; m[b.n] = function () { return v.slide(b.q, L(b.n, b.w, 0) + b.d, 600, 160); }; return { id: b.id, at: function (n) { return n >= b.n && b.q; }, m: m }; }))) };
  };

  // step 13: three questions from top to bottom, and the best choice at the right
  S[13] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Do two parts need other rights?', 'One reads, another one pays', 'Yes', 'Split them', 'Each agent gets its own tools', 2, 3, '@texts', '@split', '@tools', GREEN],
      ['Do other teams own the parts?', 'Each with its own release', 'Yes', 'One agent for each team', 'With its own tests', 4, 5, '@teams', '@agent', '@tests', GREEN],
      ['Is it only one long job?', 'Each step needs the last one', 'Yes', 'Stay with one agent', 'A ticket can lose information', 6, 7, '@long', '@stay', '@lose', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 14: two columns. Each rule has its reason under it
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Give each value one owner', 'You know who wrote it', 2, '@owner', '@know'],
      ['Write short, exact tickets', 'The worker knows only this', 3, '@tickets', '@worker'],
      ['Set your own limits', 'The default can be thousands', 4, '@limits', '@thousands'],
      ['Check the database', 'An answer can claim too much', 5, '@database', '@claim']]],
      ['Do not', '#F6E9E3', [
      ['Let an agent ask for approval', 'Only the app can stop it', 7, '@ask', '@app'],
      ['Give a tool with no need', 'It can be used by mistake', 8, '@tool', '@mistake'],
      ['Build a team for one question', 'Each agent adds calls', 9, '@team', '@adds']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 15: the finished team, and the task
  S[15] = function () {
    var s = '', X = 96, TY = 430, at = function (x, y) { return { x: x, y: y, z: 0, rx: -15, ry: -3 }; }, BL = [['m', 'Message', 'sky', 176, 1, '@message', 172, 236, 'message'], ['c', 'Coordinator', t.ICE, 212, 2, '@coordinator', 408, 236, 'agent'], ['h', 'Help', t.ICE, 160, 2, '@ticket', 666, 170, 'agent'], ['b', 'Billing', t.ICE, 160, 2, '@billing', 666, 302, 'agent'], ['a', 'Approval', 'blue', 174, 3, '@approval', 890, 302, 'approval'], ['p', '1 payment', 'mint', 160, 4, '@row', 1104, 302]];
    s += v.scene(v.shade('g15g', 1100, 60, .1) + BL.map(function (b) { return v.solid('g15' + b[0], b[8] ? k.signed(b[8], b[1], 27) : b[1], b[3], 80, b[2], { d: 50, fs: 27, r: 16 }); }).join(''), { on: 0 }, 'g15', [2600, '50% 25%']);
    s += [['M266,236 H280', [294, 236], 2, '@coordinator'], ['M520,222 C556,214 546,176 564,172', [578, 170], 2, '@sends'], ['M520,250 C556,258 546,296 564,300', [578, 302], 2, '@billing'], ['M756,302 H782', [796, 302], 3, '@approval'], ['M984,302 H998', [1012, 302], 4, '@finds']].map(function (q) { return w.ar(q[0], q[1], { on: q[2], wait: q[3] }); }).join('');
    s += part(label(0, 128, 'Limits: 2 tickets, 16 calls', null, { left: X }), { on: 3, now: ['3@limits'], wait: '@limits' }) + part(label(0, 372, 'Each step is saved', null, { left: X }), { on: 3, now: ['3@keeps'], wait: '@checkpointer' }) + part(label(0, 384, 'Now the answer says: done', null, { right: 1184 }), { on: 4, now: ['4@done'], wait: '@then' });
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: the tools of one agent', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Open one agent', 'Or one automatic job', 5, '@one', '@automatic'], ['List its tools', 'Which one is never needed?', 6, '@list', '@never'], ['Take these tools away', 'Then it cannot misuse them', 7, '@take', '@away']].forEach(function (q, i) { var x = X + 26 + [0, 320, 690][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 2, go: t.act(7, [{ id: 'g15g', at: function () { return { x: 660, y: 372, z: -220 }; } }].concat(BL.map(function (b) { var q = at(b[6], b[7]), m = {}; m[b[4]] = function () { return v.drop(q, L(b[4], b[5], 0), 620, 110); }; return { id: 'g15' + b[0], at: function (n) { return n >= b[4] && q; }, m: m }; }))) };
  };
})();
