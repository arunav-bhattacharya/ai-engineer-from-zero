/* Steps 13 to 20: the trap, the repair, the test, the draft, the limit and the trace, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = t.C, X = 96, K = C2.k, f = C2.f, q = C2.s, st = k.studio;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); };

  // step 13: the node starts again from its first line
  S[13] = function () {
    var s = '', IX = 172, W = 588, U = W - 24, y = function (i) { return 206 + i * 48; }, R = 790, RW = 394;
    s += w.ide(IX, 116, W, 284, 'pay_twice.py', { on: 0, now: ['2@node'] }, 'short form');
    [K('def') + ' ' + f('wrong') + '(state):', '    ' + f('pay') + '(state[' + q('"bill"') + '])', '    answer = ' + f('interrupt') + '(' + q('"Pay?"') + ')', '    ' + K('return') + ' {' + q('"approved"') + ': answer == ' + q('"yes"') + '}'].forEach(function (c, i) { s += w.src(IX + 12, y(i), U, i + 1, c, { on: 0, now: [['4@first'], ['2@pays', '6@pays'], ['2@asks', '3@runs', '4@after', '6@interrupt'], ['6@ends']][i] }, i === 1 ? 'del' : undefined); });
    s += w.txt(R, 140, 'The payments', { on: 2, wait: '@pays' }, B) + w.ltag('The first run', IX, 448, { on: 2, off: '4@whole', wait: '@asks' }) + w.ltag('The second run', IX, 448, { on: 4, off: 7, now: ['4@first'], wait: '@whole' });
    s += w.ok(IX + 14, 516, { on: 5, off: 7, wait: '@keeps' }) + w.txt(IX + 42, 524, 'Saved: the state', { on: 5, off: 7, now: ['5@state'], wait: '@keeps' }) + w.no(IX + 14, 568, { on: 5, off: 7, wait: '@place' }) + w.txt(IX + 42, 576, 'Not saved: the line', { on: 5, off: 7, now: ['5@place'], wait: '@place' });
    // the real output of labs/w08/pay_twice.py (saved in .work/story/w08d9/facts/runs-2026-12-28.txt)
    k.dir = 'bill-app';
    s += w.term(IX, 430, 1184 - IX, 142, 'A real run', { on: 7, now: ['7@run'], wait: 0 }) + w.cmd(IX + 12, 506, 1160 - IX, '$ uv run python pay_twice.py', { on: 7, wait: 0 }) + w.cmd(IX + 12, 546, 1160 - IX, 'wrong: payments before the yes: 1, in total: 2', { on: 7, now: ['7@payments'], wait: '@bill' }, 1) + w.note(IX, 604, 'Shortened: the first line of the run', { on: 7, wait: '@bill' });
    var at = function (i) { return { x: 128, y: y(i), z: 10, rx: -13, ry: -8 }; }, run = function (A, seq) { return function (mv) { var P = A, Z = [[0, A]]; seq.forEach(function (z) { Z.push([Math.max(Z[Z.length - 1][0] + 1, z[1]), P, st.IO], [Math.max(Z[Z.length - 1][0] + 1, z[1]) + 420, at(z[0])]); P = at(z[0]); }); st.move('p10r', mv, mv ? Z : [[0, P]]); }; };
    var D = k.blocks('p10', [{ k: 'r', t: 'run', w: 74, h: 40, c: 'blue', fs: 24, d: 20, r: 12, p: at(0), b: 99 }, { k: 'a', t: '$84.20', w: 230, h: 100, c: 'blue', fs: 42, d: 70, p: { x: 930, y: 340 }, b: 2, at: L(2, '@pays', 200), way: [420, y(1)] }, { k: 'x', t: '$84.20', w: 230, h: 100, c: 'clay', fs: 42, d: 70, p: { x: 930, y: 226 }, b: 6, at: L(6, '@pays', 200), way: [420, y(1)], hop: [[7, L(7, '@two')]] }], { on: 0 }, [2400, '50% 40%']);
    s += w.txt(1078, 348, 'first', { on: 2, wait: '@asks' }, { c: 'k' }) + w.txt(1078, 234, 'again', { on: 6, wait: '@again' }, { s: w.bold + ';fill:' + BAD });
    return { s: s + D.s, go: D.all(7, { 1: run(at(0), []), 2: run(at(0), [[1, L(2, '@pays', -300)], [2, L(2, '@asks', -300)]]), 3: run(at(2), []), 4: run(at(2), [[0, L(4, '@whole')]]), 5: run(at(0), []), 6: run(at(0), [[1, L(6, '@pays', -300)], [2, L(6, '@interrupt')], [3, L(6, '@ends', -300)]]), 7: run(at(3), []) }) };
  };

  // step 14: two nodes
  S[14] = function () {
    var s = '', Y = 236, W = 400, U = W - 24, R = 520, RW = 664; k.dir = 'bill-app';
    s += w.ar('M348,' + Y + ' H400', [412, Y], { on: 3, wait: '@result' }) + w.ar('M660,' + Y + ' H704', [716, Y], { on: 4, wait: '@tools' }) + w.ar('M946,' + Y + ' H996', [1008, Y], { on: 4, wait: '@pays' }, GREEN);
    s += w.txt(226, 156, 'only asks', { on: 2, wait: '@asks' }, { a: 'middle', s: w.bold }) + w.txt(536, 156, 'the state', { on: 3, wait: '@state' }, { a: 'middle', s: w.bold }) + w.txt(832, 156, 'pays', { on: 4, wait: '@pays' }, { a: 'middle', s: w.bold });
    s += w.tag('Starts two times', 226, 330, { on: 5, now: ['5@two'], wait: '@starts' }) + w.tag('One payment', 1092, 330, { on: 5, now: ['5@paid'], wait: '@paid' });
    s += w.ide(X, 390, W, 160, 'pay_twice.py', { on: 4, now: ['4@node'], wait: 0 }, 'short form') + w.src(X + 12, 476, U, 1, K('if') + ' state[' + q('"approved"') + ']:', { on: 4, now: ['4@approved'], wait: '@only' }) + w.src(X + 12, 514, U, 2, '    ' + f('pay') + '(state[' + q('"bill"') + '])', { on: 4, wait: '@pays' });
    s += w.term(R, 390, RW, 178, 'The same test', { on: 5, now: ['5@test'], wait: 0 }) + w.cmd(R + 12, 466, RW - 24, '$ uv run python pay_twice.py', { on: 5, wait: 0 }) + w.cmd(R + 12, 506, RW - 24, 'wrong: payments before the yes: 1, in total: 2', { on: 5, wait: '@test' }, 1) + w.cmd(R + 12, 540, RW - 24, 'right: payments before the yes: 0, in total: 1', { on: 5, now: ['5@time'], wait: '@paid' });
    s += w.ltag('Is the bill still open?', X, 606, { on: 6, now: ['6@open'], wait: '@looks' }) + w.ltag('Change nothing before the stop', 356, 606, { on: 7, now: ['7@nothing'], wait: '@change' });
    var D = k.blocks('r11', [{ k: 'a', t: k.signed(k.ND.approve, 'approve', 36), w: 224, h: 104, c: 'slate', fs: 34, d: 64, p: { x: 226, y: Y }, b: 1, at: L(1, '@repair', -200), hop: [[2, L(2, '@reads')], [5, L(5, '@starts')], [7, L(7, '@before')]] }, { k: 's', t: 'approved: true', w: 226, h: 74, c: 'mint', fs: 26, d: 40, p: { x: 536, y: Y }, b: 3, at: L(3, '@approved'), way: [226, Y] }, { k: 'x', t: k.signed(k.ND.tools, 'tools', 36), w: 200, h: 104, c: 'sand', fs: 34, d: 64, p: { x: 832, y: Y }, b: 1, at: L(1, '@small'), hop: [[4, L(4, '@tools')], [6, L(6, '@tools')]] }, { k: 'p', t: '$84.20', w: 168, h: 104, c: 'blue', fs: 36, d: 64, p: { x: 1098, y: Y }, b: 4, at: L(4, '@pays'), way: [832, Y], hop: [[5, L(5, '@paid')]] }], { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, go: D.all(7) };
  };

  // step 15: the test with a restart
  S[15] = function () {
    var s = '', W = 760, PX = 906, PW = 270, cells = function (y, b, a) { return Array.from({ length: 20 }, function (_, i) { return part('<rect x="' + (X + 26 + (i % 10) * 31) + '" y="' + (y + (i > 9 ? 31 : 0)) + '" width="25" height="25" rx="6" fill="#7FA487"/>', KP({ on: b, wait: L(b, a) + i * 55 })); }).join(''); };
    [['Ask', '@asks'], ['Stop', '@stops'], ['Start again', '@starts'], ['Answer', '@gives']].forEach(function (r, i) { var x = X + i * 196; s += w.block(x, 112, 160, 62, r[0], '#DCE5F4', '#8DA3C4', { on: 1, now: ['2' + r[1]], wait: L(1, '@trust') + i * 300 }) + (i ? w.ar('M' + (x - 30) + ',143 H' + (x - 16), [x - 4, 143], { on: 1, wait: L(1, '@trust') + i * 300 }) : ''); });
    [['Twenty times: yes', 'One payment', 3, '@yes', '@exactly'], ['Twenty times: no', 'No payment', 4, '@no', '@no#2']].forEach(function (r, i) { var y = 214 + i * 176; s += w.paper(X, y, W, 154, r[0], i ? C.plum : C.olive, { on: r[2], now: [r[2] + r[3]], wait: 0 }) + cells(y + 76, r[2], r[3]) + w.ok(X + 390, y + 100, { on: r[2], wait: r[4] }) + w.txt(X + 418, y + 108, r[1], { on: r[2], wait: r[4] }, B) + w.note(X + 418, y + 138, '20 of 20 tries', { on: r[2], wait: r[4] }); });
    s += w.ltag('Read the payments in the database, not the chat', X, 596, { on: 5, now: ['5@database'], wait: '@database' });
    s += w.phone(PX, 112, PW, { on: 6, wait: 0 }, { name: 'Bill agent' }) + w.chat(PX, 112, PW, [{ t: 'Do you confirm this payment?', o: { on: 6, now: ['6@confirm'], wait: '@confirm' } }, { me: 1, t: 'Yes, pay it', o: { on: 7, now: ['7@yes'], wait: 0 } }]) + w.tag('Only text', PX + PW / 2, 440, { on: 7, now: ['7@text'], wait: '@text' });
    return { s: s };
  };

  // step 16: a draft is not the answer
  S[16] = function () {
    var s = '', PW = 256, P2 = 928, M = 414, MW = 452, mid = M + MW / 2;
    s += w.txt(X + PW / 2, 118, 'The draft first', { on: 0 }, { a: 'middle', s: w.bold }) + w.phone(X, 134, PW, { on: 0 }, { name: 'Bill agent' }) + w.chat(X, 134, PW, [{ me: 1, t: 'Is the late fee ever waived?', o: { on: 1, wait: '@rosa' } }, { t: 'Yes, one time each …', o: { on: 2, now: ['2@word', '5@answer'], wait: '@word' } }, { t: 'I don’t know based on the docs.', o: { on: 5, now: ['5@changes'], wait: '@changes' } }]);
    s += w.txt(P2 + PW / 2, 118, 'The steps first', { on: 6, wait: 0 }, { a: 'middle', s: w.bold }) + w.phone(P2, 134, PW, { on: 6, wait: 0 }, { name: 'Bill agent' }) + w.chat(P2, 134, PW, [{ me: 1, t: 'Pay my power bill', o: { on: 6, wait: '@first' } }, { t: 'I look for your bill …', o: { on: 6, now: ['6@look'], wait: '@look' } }, { t: 'City Power: $84.20 is paid.', o: { on: 7, now: ['7@text'], wait: '@text' } }]);
    s += w.block(M, 176, 190, 70, 'agent', '#DCE5F4', '#8DA3C4', { on: 2, now: ['2@model'], wait: '@langgraph' }, k.ND.agent) + w.ar('M614,211 H664', [676, 211], { on: 3, wait: '@check' }) + w.block(M + 272, 176, 180, 70, 'check', '#E3EFE3', '#7FA487', { on: 3, now: ['3@check', '7@check'], wait: '@check' }, k.ND.check) + w.tag('a draft', mid, 290, { on: 3, now: ['3@draft'], wait: '@draft' });
    s += w.tag('The agent works: some seconds', mid, 211, { on: 1, off: 2, now: ['1@seconds'], wait: '@works' });
    s += w.txt(mid, 372, 'Drafts in our test', { on: 4, wait: '@test' }, { a: 'middle', s: w.bold });
    for (var i = 0; i < 22; i++) s += part('<rect x="' + (M + 16 + (i % 11) * 39) + '" y="' + (394 + (i > 10 ? 39 : 0)) + '" width="31" height="31" rx="7" fill="' + (i < 7 ? '#C07F6E' : '#C9D6EA') + '"/>', KP({ on: 4, wait: i < 7 ? L(4, '@seven') + i * 70 : '@test' }));
    s += w.txt(mid, 514, '7 of 22 replaced', { on: 4, now: ['4@seven'], wait: '@seven' }, { a: 'middle', s: w.bold + ';fill:' + BAD }) + w.note(mid, 556, 'The words of the drafts are examples.', { on: 4, wait: '@test' }, 'middle');
    return { s: s };
  };

  // step 17: the limit and the trace
  S[17] = function () {
    var s = '', R = 612, RW = 572, U = RW - 24, y = function (i) { return 206 + i * 38; };
    s += w.txt(X, 128, '1. A limit for the steps', { on: 0, now: ['1@limit'] }, B) + w.txt(R, 128, '2. A trace', { on: 0, now: ['1@trace'] }, B);
    s += w.txt(430, 214, 'the default', { on: 3, wait: '@default' }, { c: 'k' }) + w.txt(430, 302, 'the limit of Daniel', { on: 4, wait: '@limit' }, { c: 'k' }) + w.txt(430, 390, 'a long question', { on: 4, wait: '@long' }, { c: 'k' });
    s += w.ide(R + 40, 150, RW - 40, 212, 'trace.jsonl', { on: 5, now: ['5@trace'], wait: '@trace' });
    ['route', 'agent', 'tools', 'check'].forEach(function (n, i) { s += w.src(R + 52, y(i) + 20, U - 40, i + 1, '{' + q('"thread"') + ': ' + q('"t7"') + ', ' + q('"' + n + '"') + ': …}', { on: 5, now: i === 3 ? ['6@check'] : [], wait: L(5, '@line') + i * 160 }); });
    [['The check with a small model', 18, 7, '@small', '@eighteen', '18 of 22 replaced'], ['The check with the larger model', 7, 7, '@larger', '@seven', '7 of 22 replaced']].forEach(function (r, j) { var Y = 474 + j * 86; s += w.txt(X, Y + 23, r[0], { on: 7, wait: r[3] }); for (var i = 0; i < 22; i++) s += part('<rect x="' + (470 + i * 22.4) + '" y="' + Y + '" width="18" height="32" rx="5" fill="' + (i < r[1] ? '#C07F6E' : '#C9D6EA') + '"/>', KP({ on: 7, wait: L(7, r[3]) + i * 30 })); s += w.txt(1184, Y + 23, r[5].replace(' replaced', ''), { on: 7, now: ['7' + r[4]], wait: r[4] }, { a: 'end', s: w.bold }); });
    ['agent', 'tools', 'agent', 'tools', 'agent'].forEach(function (n, i) { var a = L(2, '@ask', 0) + i * 420; s += w.block(X + i * 222, 486, 160, 66, n, i % 2 ? '#CFE6E6' : '#DCE5F4', i % 2 ? '#5E9698' : '#8DA3C4', { on: 2, off: 7, now: ['2@again'], wait: a }) + (i ? w.ar('M' + (X + i * 222 - 54) + ',519 H' + (X + i * 222 - 20), [X + i * 222 - 8, 519], { on: 2, off: 7, wait: a }) : ''); });
    s += w.note(X, 588, 'Each step costs time and money', { on: 2, off: 7, wait: '@costs' });
    s += w.note(X, 446, 'Drafts that the check replaced', { on: 7, wait: 0 });
    var D = k.blocks('l14', [{ k: 'd', t: '10,007', w: 300, h: 68, c: 'clay', fs: 34, d: 44, p: { x: 256, y: 206 }, b: 3, at: L(3, '@ten'), way: 'side', dx: -160 }, { k: 'l', t: '14', w: 118, h: 68, c: 'mint', fs: 34, d: 44, p: { x: 165, y: 294 }, b: 4, at: L(4, '@limit') }, { k: 'n', t: '9', w: 84, h: 68, c: 'sky', fs: 34, d: 44, p: { x: 148, y: 382 }, b: 4, at: L(4, '@nine') }], { on: 0 }, [2400, '30% 40%']);
    return { s: s + D.s, go: D.all(7) };
  };

  S[18] = function () {
    return { s: h.ask3([['Is one model call enough?', 'A summary of a text', 'Yes', 'A normal function', 'No agent at all', 2, 2, '@summary', '@write'],
      ['Does it end in one request?', 'And nobody must say yes', 'Yes', 'A simple loop', 'Model, tool, model', 3, 3, '@nobody', '@simple'],
      ['A restart, or a yes?', 'A payment, a refund, production', 'Yes', 'A graph with a database', 'It keeps the wait', 4, 5, '@person', '@graph', '@database']], '@graph', { y: [118, 272, 426] }) + w.ltag('You already have Temporal? It can keep such a wait too.', 146, 580, { on: 6, now: ['6@temporal'], wait: '@temporal' }), dy: 2 };
  };

  S[19] = function () {
    return { s: h.dos([['Keep threads in a database', 'A restart must not lose them', 2, '@keep', '@database'], ['Pay after the stop', 'Email and delete too, in a next node', 3, '@put', '@after'], ['Test it with a restart', 'Stop at the approval, start again', 4, '@test', '@approval'], ['Set your own limit', 'The default is very high', 5, '@set', '@steps']],
      [['Change things before the stop', 'The node runs again from its start', 6, '@change', '@before'], ['Take a yes in the chat', 'It is only text', 7, '@take', '@approval'], ['Show a draft as the answer', 'The check can replace it', 8, '@show', '@answer'], ['Keep old copies forever', 'Delete them with a job each night', 9, '@keep', '@delete']]), dy: 4 };
  };

  // step 20: the whole picture
  S[20] = function () {
    var s = '', G = { x: 424, y: 336, rx: -13, ry: -8 }, on = function (x) { return st.on(G, { x: x, y: 2, z: -14 }); }, NX = [186, 412, 638, 864, 1090], NM = ['route', 'agent', 'approve', 'tools', 'check'], CL = ['violet', 'blue', 'slate', 'sand', 'mint'], I = [{ k: 'g', glass: 1, w: 640, h: 92, d: 56, p: G, b: 2, at: L(2, '@node', -200) }];
    NM.forEach(function (n, i) { I.push({ k: n, t: k.signed(k.ND[n], n, 30), w: 166, h: 72, c: CL[i], fs: 28, d: 44, p: { x: NX[i], y: 176 }, b: 0, hop: i === 2 ? [[3, L(3, '@approve')], [4, L(4, '@yes')]] : i === 3 ? [[4, L(4, '@pays')]] : i < 2 ? [[2, L(2, '@node') + i * 500]] : [] }); if (i) s += w.ar('M' + (NX[i] - 136) + ',176 H' + (NX[i] - 106), [NX[i] - 94, 176], { on: 0 }); });
    ['route', 'agent', 'tools', 'agent'].forEach(function (m, i) { I.push({ k: 'c' + i + 'x', t: m, w: 130, h: 58, c: i === 3 ? 'mint' : 'sand', fs: 24, d: 30, p: on(-225 + i * 150), b: 2, at: L(2, '@copy') + i * 260, way: [NX[Math.min(i, 1)], 200] }); });
    s += w.txt(X, 116, 'The graph', { on: 0 }, B) + w.txt(X, 262, 'The thread of Rosa', { on: 2, wait: '@node' }, B) + w.ltag('Restart: nothing is lost', 800, 306, { on: 3, now: ['3@restart'], wait: '@restart' }) + w.ltag('One payment', 800, 364, { on: 4, now: ['4@time'], wait: '@pays' });
    s += w.paper(X, 420, 1088, 196, 'Your turn, with the agent of the lab', NAVY, { on: 6, now: [], wait: 350 });
    s += h.duo(X, 432, 532, 'The change', 'Merged', { on: 5, off: 6, now: ['5@merges'], wait: '@merges' }, GREEN) + w.ok(X + 490, 479, { on: 5, off: 6, wait: '@merges' }) + h.duo(X + 556, 432, 532, 'Issue 72', 'Closed', { on: 5, off: 6, now: ['5@closes'], wait: '@closes' }, GREEN) + w.ok(X + 1046, 479, { on: 5, off: 6, wait: '@closes' });
    [['Ask for a payment', 'Stop it at the approval', 6, '@ask', '@stop'], ['Start it again', 'And say yes', 7, '@start', '@yes'], ['Count the payments', 'It must be one', 7, '@count', '@payments']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 526, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 534, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 572, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    var D = k.blocks('w17', I, { on: 0 }, [2600, '50% 35%']); return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
