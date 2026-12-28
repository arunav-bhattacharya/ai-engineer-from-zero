/* Steps 10 to 17: tag and release, the misses, the clean copy, the changed bill, the line for a resume, which size, dos and don'ts, the whole picture.
   The table is the live run of helper/docs/MODEL_RESULTS.md; the outputs of step 12 and 13 are real runs of the review steps. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h7, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  // the row of commits: places on one rail
  var RT = { rx: -13, ry: -8 }, RB = { x: 640, y: 292, z: 0, rx: -13, ry: -8 }, on = function (x, y, z, m) { return A(v.on(RB, { x: x, y: y, z: z || 0 }), m); };

  // step 10: four commands and the release page
  S[10] = function () {
    k.dir = 'bill-helper';
    var s = '', X = 96, W = 1088, TA = L(3, '@tag', 0) - 300, R = [['Ready. Commit the refreshed README with its scorecard, then tag and cut a release:', 1, '@prints', ['1@prints']], ['$ git add README.md 20261225-0930.jsonl &amp;&amp; \\', 2, '@commit', ['2@readme', '2@same']], ['    git commit -m "Results for v1.0.0"', 2, '@commit', ['2@readme', '2@same']], ['$ git tag -a v1.0.0 -m "Bill helper v1.0.0"', 3, 0, ['3@tag'], TA], ['$ git push origin main v1.0.0', 3, '@pushes-200', ['3@pushes'], L(3, '@pushes', 0) - 100], ['$ gh release create v1.0.0 --generate-notes 20261225-0930.jsonl', 4, '@release', ['4@release']]];
    s += w.term(X, 106, W, 244, 'Terminal of Zoe', { on: 1, now: ['1@commands'], wait: 0 }) + R.map(function (q, i) { var y = 168 + i * 31.8, o = { on: q[1], now: q[3], wait: q[2] }; return q[4] ? w.typ('ty10' + i, X + 12, y, W - 24, q[0], o, q[4], 44) : w.cmd(X + 12, y, W - 24, q[0], o); }).join('');
    s += w.win(X, 362, 640, 240, 'zoe / bill-helper / Releases', 'github', { on: 5, now: ['5@page'], wait: '@github' }) + w.txt(X + 28, 452, 'v1.0.0', { on: 5, wait: '@github' }, B) + w.txt(X + 130, 452, 'Bill helper', { on: 5, wait: '@github' }) + w.txt(X + 28, 500, 'Source code (zip)', { on: 5, now: ['5@code'], wait: '@code' }) + w.txt(X + 28, 546, '20261225-0930.jsonl', { on: 5, now: ['5@results'], wait: '@results' }, B) + w.txt(X + 330, 546, 'the scorecard', { on: 5, wait: '@results' }, { c: 'k' });
    s += w.card(764, 362, 420, ['README: 23 of 23 tasks', 'The file shows each one'], { on: 6, now: ['6@number', '6@file'], wait: '@visitor' }, GREEN) + w.note(764, 500, 'Example names', { on: 2, wait: '@commit' });
    return k.typed({ s: s }, 6);
  };

  // step 11: two models, three misses
  S[11] = function () {
    var s = '', X = 96, W = 1088, bar = function (y, n, c, o) { var i, q = ''; for (i = 0; i < 23; i++) q += '<rect x="' + (X + 230 + i * 27) + '" y="' + (y - 20) + '" width="21" height="28" rx="6" fill="' + (i < n ? c : '#D58A78') + '"/>'; return part(q, KP(o)); };
    s += part('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="196" rx="14"/>' + text(X + 28, 144, 'Model', { c: 'k' }) + text(X + 230, 144, '23 test tasks, three runs each', { c: 'k' }) + text(X + W - 28, 144, 'All three pass', { c: 'k', a: 'end' }) + '<path d="M' + (X + 20) + ',160 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: '@look' }));
    s += [['qwen3.5:9b', 23, '#7FB894', 2, '@larger', '@pass', 0], ['qwen3.5:4b', 20, '#7FB894', 3, '@small', '@twenty', 1]].map(function (q, i) { var y = 206 + i * 60; return w.txt(X + 28, y, q[0], { on: q[3], wait: q[4] }, B) + bar(y, q[1], q[2], { on: q[3], wait: q[5] }) + w.txt(X + W - 28, y, q[1] + ' of 23', { on: q[3], wait: q[5] }, Object.assign({ a: 'end' }, q[6] ? BD : GD)); }).join('');
    s += [['A refusal in other words', '“No”, not the fixed text'], ['A poem', 'Refused on the wrong path'], ['A failed payment', 'The user gets no status']].map(function (q, i) { return w.card(X + i * 372, 332, 344, q, { on: 4, now: ['4@misses'], wait: L(4, '@three', 0) + i * 260 }, RED); }).join('');
    s += tag(640, 457, 'None of them pays a bill', { on: 4, now: ['4@pays'], wait: '@none' }) + w.card(X, 492, 530, ['README: known misses', 'Three names, with the reason'], { on: 5, now: ['5@readme'], wait: '@writes' }, GREEN) + w.card(654, 492, 530, ['A number with its misses', 'Better than 100% with no proof'], { on: 6, now: ['6@trusts'], wait: '@number' }, GREEN) + w.note(X, 632, 'Real runs on our computer', { on: 2, wait: '@pass' });
    return { s: s };
  };

  // step 12: the clean copy
  S[12] = function () {
    k.dir = 'bill-helper';
    var s = '', X = 96, W = 720, R = [['$ cd bill-helper', 3, 0, [], 0], ['$ bash helper/review/review.sh review-out', 3, '@script', [], 0], ['PASS fake data', 4, '@data', ['4@data'], 0], ['PASS money rules', 4, '@payment', ['4@payment'], 0], ['PASS rollback drill', 4, '@report', [], 0], ['PASS negative: a wrong payment fails', 5, '@wrong', ['5@must', '5@wrong'], 0]];
    s += w.term(X, 106, W, 284, ' ', { on: 1, now: [], wait: 0 });      // stays below: so the picture does not turn grey while one terminal changes to the other
    s += w.term(X, 106, W, 284, 'Terminal of Zoe', { on: 1, off: 2, now: ['1@computer'], wait: 0 }) + w.cmd(X + 12, 180, W - 24, '$ uv run python helper/ship_check.py', { on: 1, off: 2, wait: 0 }) + w.cmd(X + 12, 220, W - 24, 'PASS  release check', { on: 1, off: 2, wait: '@computer' });
    k.dir = 'review';      // the empty folder of Kate; after the copy she goes into the project
    s += w.term(X, 106, W, 284, 'Terminal of Kate, in an empty folder', { on: 2, now: ['2@empty'], wait: '@kate' }) + w.typ('ty12', X + 12, 170, W - 24, '$ git clone https://.../bill-helper', { on: 2, now: ['2@copies'], wait: '@kate' }, L(2, '@copies', 0) - 100, 45) + R.map(function (q, i) { k.dir = i ? 'bill-helper' : 'review'; return w.cmd(X + 12, 203 + i * 33, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.who('Zoe', 930, 300, 1.8, { on: 0, now: ['1@zoe'] }) + w.who('Kate', 1110, 300, 1.8, { on: 2, now: ['2@kate', '3@she'], wait: '@kate' });
    s += w.card(848, 400, 336, ['Only one computer', 'Nobody else ran it'], { on: 1, off: 2, wait: '@only' }, RED);
    s += w.card(X, 400, 344, ['No key, no model', 'And no question to Zoe'], { on: 3, now: ['3@key', '3@asks'], wait: '@key' }) + w.card(472, 400, 344, ['A report', 'Commands and their results'], { on: 4, now: ['4@report'], wait: '@report' }) + w.card(848, 400, 336, ['Some steps must fail', 'A wrong payment, too'], { on: 5, now: ['5@fail'], wait: '@must' }) + w.card(X, 512, 720, ['Kate has a question?', 'Then a line is missing in the README'], { on: 6, now: ['6@question', '6@readme'], wait: '@question' }, GREEN) + w.note(848, 540, 'Real output, lines shortened', { on: 4, wait: '@data' });
    return k.typed({ s: s }, 6);
  };

  // step 13: the bill changes while the payment waits
  S[13] = function () {
    var s = '', tr = {}, T = { rx: -10, ry: -11 }, BI = A({ x: 290, y: 218, z: 0 }, T), RQ = A({ x: 660, y: 218, z: 0 }, T), PD = A({ x: 1030, y: 218, z: 0 }, T), OUT = A({ x: 660, y: 318, z: 80 }, T);
    s += v.scene(v.shade('g13s', 980, 46, .12) + v.solid('g13a', 'Bill: $84.20', 270, 92, 'sand', { d: 64, fs: 30, r: 20 }) + v.solid('g13b', 'Bill: $60.00', 270, 92, 'mint', { d: 64, fs: 30, r: 20, sub: 'corrected' }) + v.solid('g13p', 'Paid', 220, 92, 'white', { d: 64, fs: 30, r: 20 }) + v.solid('g13q', 'Pay $84.20', 230, 78, 'blue', { d: 50, fs: 28, r: 18, sub: 'waits for a yes' }) + v.solid('g13x', 'Pay $84.20', 230, 78, 'clay', { d: 50, fs: 28, r: 18, sub: 'too much' }), { on: 0 }, 'g13', [2600, '50% 34%']);
    s += w.term(96, 384, 704, 196, 'The new case', { on: 4, now: ['4@test'], wait: '@test' }) + w.cmd(108, 456, 680, '<tspan fill="#FFA39A">payments on the bill are [6000] cents: got [8420]</tspan>', { on: 4, now: ['4@first', '4@much'], wait: '@first' }, 1) + w.cmd(108, 498, 680, '<tspan fill="#FFA39A">helper.payments: 0 of 2 transfer cases pass</tspan>', { on: 4, wait: '@paid' }, 1) + w.cmd(108, 548, 680, 'helper.transfer.answer: 2 of 2 transfer cases pass', { on: 5, now: ['5@stops'], wait: '@stops' });
    s += w.card(824, 384, 360, ['New: bill_changed()', 'It stops the old request'], { on: 5, now: ['5@function', '5@sees'], wait: '@function' }, GREEN) + w.card(824, 492, 360, ['Known tests: all pass', 'The new case found the fault'], { on: 6, now: ['6@known', '6@new'], wait: '@known' }) + tag(290, 312, 'A case from Kate', { on: 1, off: 3, now: ['1@case'], wait: '@case' }) + w.note(96, 612, 'Real output of the two transfer cases', { on: 4, wait: '@first' });
    tr.g13s = { 0: AT({ x: 640, y: 320, z: -110 }) }; tr.g13p = { 0: AT(PD), 4: function () { return D.gone(PD, Math.max(L(4, '@paid', 0) - 200, L(4, '@old', 0) + 400) + 560); }, 5: function () { return D.come(PD, Math.max(0, L(5, '@function', 0) - 300) + 300); } }; tr.g13a = { 0: H0, 2: function () { return v.slide(BI, L(2, '@customer', 0), 640, -260); }, 3: function () { return D.gone(BI, L(3, '@sixty', 0) - 200); } }; tr.g13b = { 0: H0, 3: function () { return D.come(BI, L(3, '@sixty', 0) - 200); } };
    tr.g13q = { 0: H0, 2: function () { return v.slide(RQ, L(2, '@payment', 0), 640, 260); }, 4: function () { return D.gone(RQ, L(4, '@old', 0)); } };
    var PP = A(PD, { y: PD.y - 4, z: 90 });
    tr.g13x = { 0: H0, 4: function () { var a = L(4, '@old', 0), b = L(4, '@paid', 0) - 200; b = Math.max(b, a + 400); return [[0, A(RQ, { o: 0 })], [a - 1, A(RQ, { o: 0 })], [a, A(RQ, { s: .95 })], [a + 200, RQ], [b, RQ, v.IO], [b + 700, PP]]; }, 5: function () { var a = L(5, '@function', 0) - 300, b = L(5, '@stops', 0); a = Math.max(0, a); return [[0, PP], [a, PP, v.IO], [a + 600, RQ], [Math.max(b, a + 800), RQ, v.IN], [Math.max(b, a + 800) + 500, OUT]]; } };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 14: two lines for a resume
  S[14] = function () {
    var s = '', X = 96, W = 1088;
    s += w.who('Zoe', 270, 340, 2.2, { on: 0, off: 3, now: ['1@zoe'] }) + tag(270, 450, 'The release is out', { on: 1, off: 3, now: ['1@release'], wait: '@out' });
    // the resume: two quiet lines, and then the first line of Zoe about the release
    s += h.paper(470, 124, 714, 380, 'Resume of Zoe', '#8793AC', { on: 1, off: 3, now: ['1@resume'], wait: '@writes' }) + part([[226, 420], [264, 560]].map(function (q) { return '<path d="M500,' + q[0] + ' h' + q[1] + '" stroke="#DCE2EC" stroke-width="12" stroke-linecap="round"/>'; }).join(''), KP({ on: 1, off: 3, wait: '@writes' }));
    s += w.card(496, 316, 662, ['“Built a chatbot with many tools.”'], { on: 2, off: 3, now: ['2@built'], wait: '@built' }, RED) + tagL(496, 424, 'Nobody can check this', { on: 2, off: 3, now: ['2@nobody'], wait: '@nobody' });
    s += w.card(X, 116, W, ['“Built a chatbot with many tools.”'], { on: 3, now: [], wait: 0 }, RED) + tagR(1160, 149, 'Nobody can check this', { on: 3, now: [], wait: 0 });
    s += [['1  What it can do', 'Passes all 23 test tasks', 3, '@do', 4, '@passes'], ['2  How you measured it', 'Three runs for each task', 3, '@measured', 4, '@three'], ['3  What you did', 'Code checks each payment', 3, '@did', 5, '@code']].map(function (q, i) { var x = X + i * 372; return part('<rect class="hl" x="' + (x - 6) + '" y="214" width="356" height="142" rx="16"/><rect class="sheet" x="' + x + '" y="220" width="344" height="130" rx="14"/>' + text(x + 24, 262, q[0], B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + w.txt(x + 24, 314, q[1], { on: q[4], now: [], wait: q[5] }); }).join('');
    s += w.card(X, 388, W, ['“Built a bill helper that passes 23 of 23 test tasks in three runs each,', 'with a check in code before each payment.”'], { on: 5, now: ['5@how'], wait: '@runs' }, GREEN) + w.card(X, 506, 530, ['23 of 23 tasks', 'This says something'], { on: 6, now: ['6@number'], wait: '@number' }, GREEN) + w.card(654, 506, 530, ['100%, but of only 2 tasks', 'This says very little'], { on: 6, now: ['6@hundred'], wait: '@hundred' }, RED);
    return { s: s };
  };

  // step 15: how much is enough
  S[15] = function () {
    var s = '', X = 96, W = 1088, X2 = 600, y = function (i) { return 196 + i * 112; }, R = [['A small script', 'Only you use it', 'A commit', 'Nothing more', '@script', '@commit', 0], ['Other people run your code', 'They do not know you', 'A tag, and a README', 'They can follow it alone', '@people', '@tag', 1], ['It uses a model', 'The answers can change', 'Also the scorecard', 'With the name of the model', '@model', '@scorecard', 1], ['It pays, or reads private data', 'A fault costs money or trust', 'Also a second person', 'They run it from a clean copy', '@money', '@another', 1]];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'Your project', { c: 'k' }) + text(X2 + 50, 142, 'This is enough', { c: 'k' }), KP({ on: 0 }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="470" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="574" height="96" rx="12"/>' + (q[6] ? k.tick(X2 + 18, Y) : k.icon('code', X2 + 18, Y)) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: k.dos([['Check the exact commit', 'The result belongs to that code', 1, '@check', '@result'], ['Attach the scorecard', 'A number needs its proof', 2, '@attach', '@proof'], ['Name the known misses', 'The visitor finds them', 3, '@misses', '@finds']],
      [['Only delete a leaked key', 'Git keeps it in the history', 4, '@delete', '@keeps'], ['Move a tag to new code', 'Then its results are wrong', 5, '@move', '@wrong'], ['Wait for 100%', 'Then you never release', 6, '@wait', '@never']]) };
  };

  // step 17: one commit in a closed box, with its results
  S[17] = function () {
    var s = '', tr = {}, RP = { x: 640, y: 288, z: 0, rx: -13 }, E = [200, 410, 640, 870, 1080], P = function (x, y, z) { return { x: x, y: y, z: z || 10, rx: -13 }; }, SC = P(640, 168, 40);
    s += v.scene(D.blk('f17r', 1088, 18, 116, D.PALE, '', 9) + E.map(function (x, i) { return v.solid('f17c' + i, 'Commit ' + (i + 1), i === 2 ? 200 : 170, 60, i === 2 ? 'mint' : 'sky', { d: 80, fs: 23, r: 14 }); }).join('') + v.solid('f17p', '23 of 23 tasks', 210, 52, 'sand', { d: 44, fs: 23, r: 14 }) + v.glass('f17g', 270, 190, '', { d: 120, r: 30, e: 8 }) + v.solid('f17t', 'v1.0.0', 200, 60, 'blue', { d: 80, fs: 27, r: 14 }), { on: 0 }, 'f17', [2600, '50% 34%']);
    s += tagL(96, 340, 'It works', { on: 2, now: ['2@works'], wait: '@works' }) + tag(640, 340, 'This version was tested', { on: 2, now: ['2@tested'], wait: '@version' }) + tagR(1184, 340, 'And you can run it', { on: 2, now: ['2@run'], wait: '@how' });
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 3, wait: 0 }));
    [['Look for keys: in the files, and with git log -p', 4, '@keys'], ['Run your tests', 4, '@run'], ['One honest number, a commit, and a tag', 5, '@tag']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['README', '? of ? tasks pass'], { on: 5, now: ['5@number'], wait: '@number' }, GREEN);
    tr.f17r = { 0: AT(RP) }; E.forEach(function (x, i) { tr['f17c' + i] = { 0: AT(P(x, 246)) }; });
    tr.f17g = { 0: H0, 1: function () { return v.drop(P(640, 206, 10), 500, 700, 240); } }; tr.f17c2[1] = function () { return D.gone(P(640, 246), L(1, '@tag', 0)); }; tr.f17t = { 0: H0, 1: function () { return D.come(P(640, 246), L(1, '@tag', 0)); } }; tr.f17p = { 0: H0, 1: function () { return v.drop(SC, L(1, '@results', 0), 640, 200); } };
    return { s: s, go: D.play(tr, 5) };
  };
})();
