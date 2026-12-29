/* Steps 9 to 17: the job (ticket, trace, repair), the quiet error, the card number, the numbers, when to use it, dos and don'ts, the whole picture */
(function () {
  var S = KIT.S, k = KIT, t = k.p1, w = k.work, C = k.tokd, L = k.when, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = '#8E4636', KP = t.KP, B = t.B, at = t.at, RED = t.RED, R = t.HALL2, bold = t.bold;
  var lab = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); };
  var TR = [['invoke_agent answer', 'The full answer', '2,804 ms'], ['chat qwen3.5:4b', 'Write the question again', '2,258 ms'], ['retrieval search', 'Find the texts', '25 ms'], ['chat qwen3.5:4b', 'Write the reply', '521 ms']];

  // step 11: from the ticket to the page of the trace
  S[11] = function () {
    var s = '', x0 = 700, px = .1, a = [0, 0, 2258, 2283], d = [2804, 2258, 25, 521], v = ['2.8 s', '2.3 s', '0.02 s', '0.5 s'], ry = function (i) { return 386 + i * 52; };
    s += w.win(96, 106, 1088, 116, 'Support ticket 214', 'ticket', { on: 0, now: ['1@ticket'] }) + w.txt(120, 200, 'The bot told a customer', { on: 0 }) + w.txt(392, 200, 'the wrong late fee', { on: 0 }) + part('<rect class="hl" x="768" y="168" width="400" height="44" rx="8"/>' + text(782, 200, 'Trace id') + k.mono(884, 200, 'cb2f341a26d9'), KP({ on: 2, now: ['2@id', '3@id'], wait: '@id' }));
    s += w.win(96, 246, 1088, 340, 'Phoenix', 'trace', { on: 3, now: ['4@page'], wait: '@puts' }) + part('<rect class="hl" x="112" y="302" width="1056" height="44" rx="12"/><rect x="118" y="306" width="1044" height="36" rx="18" fill="#EEF1F6"/>' + k.mono(140, 331, 'phoenix.example.com/redirects/traces/<tspan style="' + bold + '">cb2f341a26d9</tspan>'), KP({ on: 3, now: ['3@address'], wait: '@puts' }));
    TR.forEach(function (q, i) {
      var Y = ry(i) + 14, X = x0 + a[i] * px, W = Math.max(4, d[i] * px);
      s += part('<rect class="hl" x="108" y="' + (Y - 24) + '" width="1064" height="48" rx="8"/>' + (i ? t.elbow(134, i === 1 ? ry(0) + 30 : ry(i - 1) + 14, Y, 16) : '') + text(120 + (i ? 40 : 0), Y + 8, q[1], i ? {} : B), KP({ on: 4, now: ['4@lines'].concat(i === 1 ? ['5@first'] : []), wait: '@opens+' + (300 + i * 200) }));
      s += part('<rect x="' + X + '" y="' + (Y - 14) + '" width="' + W + '" height="28" rx="' + (i === 2 ? 1 : 5) + '" fill="' + (i ? '#8DA3C4' : NAVY) + '"/>' + text(X + W + 12, Y + 8, v[i]), KP({ on: 5, wait: '@time+' + i * 200 })) + part(text(1156, Y + 8, 'ok', { a: 'end', s: bold + ';fill:#4B7A55' }), KP({ on: 6, now: [], wait: '@ok' }));
    });
    s += lab(96, 622, 'Four times ok, but the fee is wrong', { on: 6, now: ['6@wrong', '6@ok'], wait: '@fee' }) + lab(560, 622, 'Next: open each step', { on: 7, now: ['7@look'], wait: '@look' }) + t.note(1184, 628, 'Real run, simple drawing', { on: 5, wait: '@time' }, 'end');
    return { s: s };
  };

  S[12] = function () {
    // the three steps of the opening come back as solid blocks. The second one turns to clay and slides out
    var v = k.studio, D = k.d3, T = { rx: -12, ry: -11 }, X = 430, Y = [192, 358, 524], s = '', tr = {};
    var C = [['1', 'Write the question again', "what's the late fee now?", 'What is the current late fee?', [1, '@opens'], [2, '@wrote']], ['2', 'Find the texts', 'What is the current late fee?', 'late-fees-2025.md: … $25 …', [4, '@search'], [4, '@found']], ['3', 'Write the reply', 'the page with $25', 'The late fee is $25 for any …', [6, '@second'], [6, '@told']]];
    var row = function (id, y, a, b, hot, w) { return D.grp(id, '<div class="a t" style="left:-236px;top:' + y + 'px;white-space:nowrap;font-size:24px;line-height:1.3;font-weight:500;color:' + (hot ? '#FFE9E3' : '#66728C') + '">' + a + '</div><div class="a t" style="left:-176px;top:' + y + 'px;white-space:nowrap;font-size:24px;line-height:1.3;font-weight:' + w + ';color:' + (hot ? '#fff' : '#1B2438') + '">' + b + '</div>'); };
    var block = function (id, q, hot) { return D.blk(id, 640, 142, 64, hot ? v.KIND.hot : D.WHITE, D.disc(-272, -38, 20, hot ? 'rgba(255,255,255,.26)' : '#4680DB') + D.txt(-272, -38, 24, q[0], '#fff') + '<div class="a t" style="left:-236px;top:-55px;white-space:nowrap;font-size:25px;line-height:1.3;font-weight:700;color:' + (hot ? '#fff' : '#1B2438') + '">' + q[1] + '</div>' + row(id + 'i', -13, 'In', q[2], hot, 500) + row(id + 'o', 22, 'Out', q[3], hot, 650), 20); };
    s += v.scene(v.shade('t11s', 700, 60, .16) + block('t11a', C[0]) + block('t11b', C[1]) + block('t11x', C[1], 1) + block('t11c', C[2]), { on: 0 }, 't11', [2600, '34% 45%']);
    s += t.mark(860, 192, 'ok', { on: 3, wait: '@right' }) + part(label(0, 192, 'Right', null, { left: 890 }), { on: 3, now: ['3@right'], wait: '@right' });
    s += t.mark(910, 358, 'bad', { on: 5, wait: '@first' }) + part(label(0, 358, 'First wrong line', null, { left: 940 }), { on: 5, now: ['5@first'], wait: '@first' });
    s += lab(860, 500, 'It did its job', { on: 7, now: ['7@job'], wait: '@job' }) + lab(860, 554, 'No new prompt', { on: 7, now: ['7@prompt'], wait: '@prompt' });
    var at = function (i) { return Object.assign({ x: X, y: Y[i], z: 0 }, T); }, OUT = Object.assign({}, at(1), { x: X + 40, z: 130 }), hide = function () { return [[0, { o: 0 }]]; }, show = function (n, w) { return function () { var a = L(n, w, 0); return [[0, { x: -14, o: 0 }], [a, { x: -14, o: 0 }, v.OUT], [a + 320, {}]]; }; };
    var bump = function (p, a) { return [[0, p], [a, p, v.IO], [a + 260, Object.assign({}, p, { z: 46 }), v.IO], [a + 640, p]]; };
    tr.t11s = { 0: hide, 6: function () { var p = { x: X + 10, y: 612, z: -80 }; return [[0, Object.assign({ o: 0 }, p)], [900, Object.assign({ o: 0 }, p)], [1300, p]]; } };
    tr.t11a = { 0: function () { return [[0, at(0)]]; }, 1: function () { return bump(at(0), L(1, '@opens', 0)); }, 7: function () { return [[0, at(0)]]; } };
    tr.t11b = { 0: hide, 3: function () { return v.slide(at(1), L(3, '@down', 0), 720, 300); } }; tr.t11x = { 0: hide };
    tr.t11c = { 0: hide, 6: function () { return v.slide(at(2), L(6, '@second', -200), 720, 300); }, 7: function () { return bump(at(2), L(7, '@model', 0)); } };
    [['t11a', C[0]], ['t11b', C[1]], ['t11c', C[2]]].forEach(function (q) { tr[q[0] + 'i'] = { 0: hide }; tr[q[0] + 'o'] = { 0: hide }; tr[q[0] + 'i'][q[1][4][0]] = show(q[1][4][0], q[1][4][1]); tr[q[0] + 'o'][q[1][5][0]] = show(q[1][5][0], q[1][5][1]); });
    ['t11xi', 't11xo'].forEach(function (id) { tr[id] = { 0: function () { return [[0, {}]]; } }; });
    var after = function () { v.move('t11b', false, [[0, Object.assign({}, OUT, { o: 0 })]]); v.move('t11x', false, [[0, OUT]]); };
    return { s: s, go: D.play(tr, 7, { 5: function (mv) { if (!mv) return after(); var a = L(5, '@first', 0); D.swap('t11b', 't11x', at(1), a, [[a + 1100, OUT]]); }, 6: after, 7: after }) };
  };

  // step 13: the old page goes out, the new page comes in, the index is built again, a test stays
  S[13] = function () {
    var s = '', X = 660, W = 524;
    // the store of the help pages is a tray of glass: the old page falls out as clay, the new page drops in
    var v = k.studio, D = k.d3, G = { x: 356, y: 200, z: 0, rx: -15, ry: -8 }, PO = v.on(G, { x: -119, y: 4, z: -8 }), PN = v.on(G, { x: 119, y: 4, z: -8 }), OF = { x: 250, y: 302, z: 40, rx: -15, ry: -8 }, tr = {}, pg = function (id, a, b, c) { return v.solid(id, a, 222, 72, c, { d: 40, fs: 22, sub: b }); };
    s += w.txt(96, 114, 'Help pages: rag/docs', { on: 0 }, { s: bold }) + v.scene(pg('t12o', 'late-fees-2025.md', '$25', 'slate') + pg('t12x', 'late-fees-2025.md', '$25', 'clay') + pg('t12n', 'late-fees.md', '$30', 'mint') + v.glass('t12g', 506, 108, '', { d: 66, r: 22, e: 7 }), { on: 0 }, 't12', [2600, '28% 26%']);
    s += w.txt(478, 210, 'No new page', { on: 2, off: '3@new', now: ['2@nobody'], wait: '@nobody' }, { a: 'middle', c: 'k' });
    tr.t12g = { 0: function () { return [[0, G]]; } }; tr.t12o = { 0: function () { return [[0, { o: 0 }]]; }, 1: function () { return v.drop(PO, L(1, '@finds', 0), 700, 60); } }; tr.t12x = { 0: function () { return [[0, { o: 0 }]]; } };
    tr.t12n = { 0: function () { return [[0, { o: 0 }]]; }, 3: function () { return v.drop(PN, L(3, '@new', 0), 760, 120); } };
    var gone = function () { v.move('t12o', false, [[0, { o: 0 }]]); v.move('t12x', false, [[0, OF]]); };
    k.dir = 'bot';
    s += w.term(96, 346, 520, 196, 'Terminal of Tom', { on: 3, wait: '@takes' }) + w.typ('n13a', 108, 412, 496, '$ rm rag/docs/late-fees-2025.md', { on: 3, now: ['3@out'], wait: '@takes' }, L(3, '@takes', 0) + 80, 42) + w.cmd(108, 446, 496, '$ cp rules/late-fees.md rag/docs/', { on: 3, now: ['3@new'], wait: '@puts' }) + w.typ('n13b', 108, 480, 496, '$ uv run python -m rag.ingest', { on: 4, now: ['4@builds'], wait: 0 }, L(4, '@builds', 0) - 250, 44) + w.cmd(108, 514, 496, 'Indexed 27 chunks, 768 dims, ...', { on: 4, now: ['4@find'], wait: '@find' });
    s += t.paper(X, 106, W, 252, 'Trace cb2f341a26d9', '#8793AC', { on: 0, off: 5 }) + [['Question', "what's the late fee now?"], ['Search', 'late-fees-2025.md'], ['Answer', 'The late fee is $25 …']].map(function (q, i) { return t.row(X, 214 + i * 54, W, [[X + 26, q[0], 'fill:#5A6884'], [X + 140, q[1], bold]], { on: 0, off: 5 }); }).join('') + t.mark(X + W - 34, 260, 'bad', { on: 0, off: 5 }) + t.mark(X + W - 34, 314, 'bad', { on: 0, off: 5 });
    s += t.paper(X, 106, W, 252, 'New trace 2eeb80485be2', NAVY, { on: 5, now: ['5@asked'], wait: '@asked' });
    s += [['Question', "what's the late fee now?", 5, '@question', []], ['Search', 'late-fees.md', 6, '@search', ['6@page']], ['Answer', 'The late fee is $30.', 6, '@says', ['6@thirty']]].map(function (q, i) { return t.row(X, 214 + i * 54, W, [[X + 26, q[0], 'fill:#5A6884'], [X + 140, q[1], bold]], { on: q[2], now: q[4], wait: q[3] }); }).join('') + t.mark(X + W - 34, 260, 'ok', { on: 6, wait: '@page' }) + t.mark(X + W - 34, 314, 'ok', { on: 6, wait: '@thirty' });
    s += w.ide(X, 384, W, 188, 'tests/test_late_fee.py', { on: 7, now: ['7@tests'], wait: 0 }) + [['hits = search(', C.s('"late fee now"') + ')'], ['pages = [h[', C.s('"source"') + '] ' + C.k('for') + ' h ' + C.k('in') + ' hits]'], [C.k('assert') + ' ', C.s('"late-fees.md"') + ' ' + C.k('in') + ' pages']].map(function (q, i) { return w.src(X + 12, 458 + i * 36, W - 24, i + 1, q[0] + q[1], { on: 7, now: i === 2 ? ['7@mistake'] : [], wait: '@adds+' + i * 250 }); }).join('');
    s += lab(96, 572, 'First wrong step: repaired', { on: 6, now: ['6@finds'], wait: '@finds' }) + lab(96, 619, 'The prompt did not change', { on: 6, now: [], wait: '@says' }) + t.note(1184, 620, 'Real runs, in a short form', { on: 5, wait: '@asked' }, 'end');
    return k.typed({ s: s, dy: 4, go: D.play(tr, 7, { 3: function (mv) { if (!mv) return gone(); var a = L(3, '@out', 0); D.swap('t12o', 't12x', PO, a, v.fall(PO, OF, a + 260, 1000).slice(1)); }, 4: gone, 5: gone, 6: gone, 7: gone }) }, 7);
  };

  S[14] = function () {
    var x = 85, w = 640, s = t.paper(x, 112, w, 300, 'Trace b0a099ce7a6e', NAVY, { on: 0, now: ['1@trace'], wait: 0 }), ry = [226, 292, 358], D = [['The full answer', '353 ms', 'ok', 0, 0, []], ['Tool: find the payment', '0 ms', 'error', 2, '@tool', ['4@tool', '7@error']], ['Model: write the reply', '352 ms', 'ok', 5, '@model', ['5@model']]];
    D.forEach(function (q, i) {
      var y = ry[i], bad = i === 1;
      s += t.row(x, y + 8, w, [[x + 28 + (i ? 42 : 0), q[0], i ? '' : bold], [x + 480, q[1], '', 'end']], { on: q[3], now: q[5], wait: q[4] }, bad, 54) + part('<text x="' + (x + w - 28) + '" y="' + (y + 8) + '" text-anchor="end" style="' + bold + ';fill:' + (bad ? '#A06353' : '#4B7A55') + '">' + q[2] + '</text>', KP({ on: bad ? 4 : q[3], wait: bad ? '@error' : q[4] }));
      if (i) s += part(t.elbow(x + 42, i === 1 ? ry[0] + 18 : ry[1], y, 18), KP({ on: q[3], wait: q[4] }));
    });
    s += part(label(0, 462, 'KeyError: no payment P-9999', [x + w - 60, ry[1] + 16], { right: x + w, from: [x + w - 60, 442] }), { on: 4, now: ['4@error', '7@error'], off: '5@model', wait: '@error' });
    s += lab(85, 462, 'An error that no user sees', { on: 1, off: '4@error', now: ['1@error'], wait: '@error' });
    // the user sees only the chat
    s += k.work.phone(866, 100, 284, { on: 3, now: ['3@user'], wait: 0 }, { h: 356, name: 'Bill company' }) + k.work.chat(866, 100, 284, [{ me: 1, t: ['When will it post?', 'Payment P-9999'], o: { on: 3, now: ['3@asks'], wait: '@asks' } }, { t: ['It will post once', 'you verify your', 'identity ...'], o: { on: 6, off: '7@invented', wait: '@said' } }]) + k.work.chat(866, 180, 284, [{ hot: 1, t: ['It will post once', 'you verify your', 'identity ...'], o: { on: 7, now: ['7@invented'], wait: '@invented' } }]);
    s += part(text(85, 470, 'Five runs of the same question', B), KP({ on: 6, wait: '@five' }));
    ['Wrong number', 'Identity check', 'Still waiting', 'Not found', 'Wrong number'].forEach(function (q, i) { var X = 85 + i * 222; s += part('<rect class="hl' + (i === 1 ? ' hbad' : '') + '" x="' + (X - 5) + '" y="487" width="216" height="66" rx="12"/><rect class="sheet" x="' + X + '" y="492" width="206" height="56" rx="9"/>' + text(X + 103, 528, q, { a: 'middle' }), KP({ on: 6, now: i === 1 ? ['6@identity'] : [], wait: '@runs+' + i * 160 })); });
    s += part(label(410, 600, 'Invented'), { on: 7, now: ['7@invented'], wait: '@invented' }) + t.note(1180, 596, 'Real runs, qwen3.5:4b, answers shortened', { on: 6, wait: '@runs' }, 'end');
    return { s: s };
  };

  S[15] = function () {
    var x = 85, w = 1095, y = 206, ry = [318, 380, 442], s = part(t.bub(85, 118, 560, 'Was card 4111 1111 1111 1111 charged twice?'), KP({ on: 2, now: [], wait: '@types' })) + t.note(670, 147, 'A test card, it belongs to nobody', { on: 2, wait: '@number' });
    s += part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="290" rx="14"/>' + k.paper(x, y, w, 276, '', NAVY), KP({ on: 0, now: ['1@trace'] }));
    s += [['Span', 111], ['Time', 392], ['Tokens', 512], ['Text', 660]].map(function (q) { return part(text(q[1], y + 52, q[0], { c: 'k' }), KP({ on: 0 })); }).join('') + '<path class="rule" d="M111,' + (y + 70) + ' H1154"/>'.replace('<path', '<path');
    [['The full answer', '811 ms', '', 1], ['Tool: find the payment', '0 ms', '', 0], ['Model: write the reply', '810 ms', '72 + 50', 1]].forEach(function (q, i) {
      s += t.row(x, ry[i] + 8, w, [[111, q[0], bold], [392, q[1]], [512, q[2]]], { on: 0 }, 0, 54);
      if (q[3]) s += part('<rect class="hl hbad" x="650" y="' + (ry[i] - 24) + '" width="516" height="48" rx="8"/>' + text(660, ry[i] + 8, 'Was card 4111 1111 1111 1111 charged …'), KP({ on: 3, off: '5@cover', now: ['3@number'], wait: '@two' })) + part('<rect class="hl" x="650" y="' + (ry[i] - 24) + '" width="516" height="48" rx="8"/>' + text(660, ry[i] + 8, 'Was card [card number] charged …'), KP({ on: 5, now: ['5@save'], wait: '@cover+450' }));
      else s += t.line(660, ry[i] + 8, 'P-1001', { on: 3, wait: '@two' });
    });
    s += lab(650, 524, 'Too much text', { on: 1, off: 3, now: ['1@much'], wait: '@much' });
    s += part(label(1070, 524, '2 of 3 lines'), { on: 3, off: 5, now: ['3@two'], wait: '@two' });
    s += part('<rect x="380" y="' + (y + 20) + '" width="248" height="246" rx="10" fill="none" stroke="' + GREEN + '" stroke-width="2.4"/>', KP({ on: 4, wait: '@times' })) + part(label(504, 524, 'Safe to save'), { on: 4, now: ['4@safe'], wait: '@safe' });
    s += part(label(0, 524, 'First cover, then save', null, { left: 650 }), { on: 5, now: ['5@cover'], wait: '@first' }) + t.note(85, 600, 'Real run of our test. The covered text is an example.', { on: 3, wait: '@test' });
    return { s: s };
  };

  S[16] = function () {
    var g = [92.6, 92.3, 87.3, 89.3, 90.4, 93.2, 94.7, 78.4], c = [.110, .110, .109, .110, .110, .109, .109, .199], s = '', x0 = 104, d = 78, i;
    s += part(k.paper(790, 118, 390, 210, 'One trace', NAVY) + [0, 1, 2, 3].map(function (i) { return (i ? t.elbow(822, 200 + (i - 1) * 32 + (i === 1 ? 8 : 0), 200 + i * 32, 14) : '') + '<rect x="' + (i ? 844 : 814) + '" y="' + (193 + i * 32) + '" width="' + [250, 190, 60, 130][i] + '" height="14" rx="4" fill="' + (i ? '#8DA3C4' : NAVY) + '"/>'; }).join(''), KP({ on: 0, off: 5 })) + part(label(985, 366, 'Explains one answer'), { on: 1, off: 5, now: ['1@explains'], wait: '@explains' }) + part(label(985, 424, '400 answers each day'), { on: 1, off: 5, now: ['1@thousands'], wait: '@thousands' });
    s += part(text(x0, 142, 'Good answers of 100', B) + '<path d="M' + (x0 - 6) + ',330 h636" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 2, wait: '@share' })) + part(text(x0, 400, 'Cost of one answer, in cents', B) + '<path d="M' + (x0 - 6) + ',560 h636" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 2, wait: '@cost' }));
    for (i = 0; i < 8; i++) {
      var X = x0 + i * d, h = g[i] * 1.4, H = c[i] * 520, bad = i === 7;
      s += part('<rect x="' + X + '" y="' + (330 - h) + '" width="52" height="' + h + '" rx="4" fill="' + (bad ? RED : '#8DA3C4') + '"/>' + text(X + 26, 330 - h - 10, String(Math.round(g[i])), { a: 'middle', s: bad ? bold : '' }), KP({ on: bad ? 4 : 2, now: bad ? ['4@falls'] : [], wait: bad ? '@falls' : '@share+' + i * 90 }));
      s += part('<rect x="' + X + '" y="' + (560 - H) + '" width="52" height="' + H + '" rx="4" fill="' + (bad ? RED : '#A9B5CD') + '"/>' + text(X + 26, 560 - H - 10, c[i].toFixed(2), { a: 'middle', s: bad ? bold : '' }), KP({ on: bad ? 4 : 2, now: [], wait: bad ? '@eight' : '@cost+' + i * 90 }));
      s += part(text(X + 26, 588, (i ? '' : 'Day ') + (i + 1), { a: 'middle', c: 'k' }), KP({ on: 2, wait: '@day' }));
    }
    s += lab(360, 134, 'Checked by a second model', { on: 3, now: ['3@second'], wait: '@second' }); s += t.note(x0, 634, 'Made-up week of our exercise', { on: 2, wait: '@count' });
    s += t.paper(790, 118, 390, 178, 'Alert, day 8', RED, { on: 5, now: ['5@alert'], wait: '@alert' }) + t.row(790, 222, 390, [[816, 'Good answers'], [1154, '-13 points', bold, 'end']], { on: 5, wait: '@tells' }) + t.row(790, 268, 390, [[816, 'Cost'], [1154, '+82 %', bold, 'end']], { on: 5, wait: '@changed' });
    s += part(arrow('M985,304 V334', [985, 346], NAVY, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@open' }) + t.paper(790, 354, 390, 226, 'Traces of day 8', NAVY, { on: 6, now: ['6@traces'], wait: '@traces' });
    s += ['First trace', 'Second trace', 'Third trace'].map(function (q, i) { return t.row(790, 458 + i * 46, 390, [[850, q]], { on: 6, now: ['6@read'], wait: '@traces+' + (i * 160) }); }).join('') + part(arrow('M824,438 V550', [824, 564], NAVY, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@top' });
    return { s: s };
  };

  // step 17: a table that fills row by row
  S[17] = function () {
    var s = '', X = 96, W = 1088, X2 = 650, Q = [['One answer is wrong', 'Its trace: the first wrong step', 2, '@wrong', '@open', 1], ['One answer is slow', 'Its trace: the longest step', 3, '@slow', '@open', 1], ['A number of the full bot changed', 'Some traces from that day', 4, '@number', '@open', 1], ['A small script with one model call', 'No trace: print the text and read it', 5, '@script', '@no', 0], ['How many answers are good?', 'No trace: run your tests', 7, '@many', '@tests', 0]];
    s += part(k.paper(X, 106, W, 526, '', NAVY) + text(X + 28, 152, 'What you want to explain', { c: 'k' }) + text(X2 + 44, 152, 'What to open', { c: 'k' }), KP({ on: 0 }));
    Q.forEach(function (q, i) {
      var y = 216 + i * 90;
      s += part('<path d="M' + (X + 24) + ',' + (y - 46) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="510" height="66" rx="9"/>' + text(X + 28, y + 8, q[0], B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] }));
      s += part('<rect class="hl" x="' + (X2 - 6) + '" y="' + (y - 34) + '" width="524" height="66" rx="9"/>' + k.tick(X2 + 18, y) + text(X2 + 44, y + 8, q[1]), KP({ on: q[2], now: i === 3 ? ['6@print'] : [q[2] + (i === 4 ? '@job' : '@find')].slice(0, i < 2 || i === 4 ? 1 : 0), wait: q[4] }));
    });
    return { s: s, dy: 4 };
  };

  // step 18: two columns, each rule with its reason
  S[18] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 148, c2 = [['Do', '#E3EFE3', [
      ['Give each step its own span', 'One span for all shows only the end', 2, '@give', '@because'],
      ['Save the trace id with each answer', 'It leads from a complaint to the trace', 3, '@save', '@find'],
      ['Save what the search found', 'An old page shows only there', 4, '@save', '@because']]],
      ['Do not', '#F6E9E3', [
      ['Trace only the model call', 'The mistake often starts before it', 5, '@trace', '@because'],
      ['Save card numbers or emails', 'All developers can open a trace', 6, '@save', '@because'],
      ['Trust the word OK', 'It only means that nothing crashed', 7, '@trust', '@because']]]];
    c2.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 5 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? 5 : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 10) + '" width="' + (W - 20) + '" height="' + (H - 20) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 58) : k.tick(x + 35, y + 58)) + text(x + 62, y + 66, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 102, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 19: the whole picture, and the work for the viewer
  S[19] = function () {
    var s = '', BX = 270, PX = 600, y = function (i) { return 184 + i * 44; }, N = ['answer', 'rewrite', 'search', 'write'], T = [['Take one wrong answer of your bot', 6, '@take'], ['Write each step: in and out', 7, '@write'], ['Repair the first wrong line', 8, '@stop']];
    s += w.who('cu7', 150, 268, 1.35, { on: 0, now: ['2@customer'] }, {}, 'Customer') + part(arrow('M202,232 H240', [254, 232], NAVY), { on: 0, cls: 'draw keep' });
    s += w.win(BX, 106, 250, 238, 'Bot', 'chat', { on: 0, now: ['2@bot'] }) + part(arrow('M534,232 H572', [586, 232], NAVY), { on: 2, cls: 'draw keep', wait: '@writes' });
    // the trace tool is a box of glass, and each step of the bot sends one block into it
    var v = k.studio, D = k.d3, G = { x: 750, y: 230, z: 0, rx: -10, ry: -14 }, tr = {}, PB = function (i, more) { return v.on(G, Object.assign({ x: 0, y: -46 + i * 45, z: -10 }, more)); };
    s += v.scene(v.shade('t18s', 340, 40, .16) + N.map(function (q, i) { return v.solid('t18b' + i, q, 224, 38, i ? 'sky' : 'blue', { d: 44, fs: 22, r: 11 }) + (i === 2 ? v.solid('t18x', q, 224, 38, 'clay', { d: 44, fs: 22, r: 11 }) : ''); }).join('') + v.glass('t18g', 276, 240, D.txt(0, -95, 24, 'Trace tool'), { d: 76, r: 26, e: 7 }), { on: 2, wait: '@bot' }, 't18', [2600, '58% 30%']);
    N.forEach(function (q, i) { s += part(text(BX + 26, y(i) + 7, q, i ? {} : B), KP({ on: 1, wait: i * 120 }));
      tr['t18b' + i] = { 0: function () { return [[0, { o: 0 }]]; }, 2: function () { return v.slide(PB(i), L(2, '@writes', 0) + i * 260, 760, -330); }, 4: function () { var a = L(4, '@reads', 0) + i * 300, p = PB(i); return [[0, p], [a, p, v.IO], [a + 220, PB(i, { z: 34 }), v.IO], [a + 520, p]]; } }; });
    tr.t18x = { 0: function () { return [[0, { o: 0 }]]; } }; tr.t18g = { 0: function () { return [[0, G]]; } }; tr.t18s = { 0: function () { return [[0, { x: 750, y: 372, z: -60 }]]; } };
    var OUT = PB(2, { x: 40, z: 6 }), bad = function () { v.move('t18b2', false, [[0, { o: 0 }]]); v.move('t18x', false, [[0, OUT]]); };
    s += w.who('Tom', 1086, 268, 1.35, { on: 0, now: ['4@tom'] }) + part(arrow('M1034,232 H930', [916, 232], NAVY, { a: 180 }), { on: 3, cls: 'draw keep', wait: '@leads' }) + part(label(976, 150, 'Trace id'), { on: 3, now: ['3@id'], wait: '@id' });
    s += lab(BX, 390, 'Only the steps that you marked are here', { on: 5, now: ['5@marked'], wait: '@shows' });
    s += part(k.paper(96, 432, 1088, 200, '', NAVY) + text(124, 472, 'Your turn', B) + '<path class="rule" d="M124,490 H1156"/>', KP({ on: 6, wait: 0 }));
    T.forEach(function (q, i) { var Y = 522 + i * 40; s += part('<rect class="hl" x="112" y="' + (Y - 20) + '" width="620" height="40" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += part('<rect x="780" y="502" width="376" height="40" rx="12" fill="#F3DFD8"/>' + text(968, 530, 'A wrong answer of your bot', { a: 'middle' }), KP({ on: 6, wait: '@wrong' })) + ['Step 1', 'Step 2', 'Step 3'].map(function (q, i) { var x = 780 + i * 128, bad = i === 1; return part('<rect class="sheet" x="' + x + '" y="558" width="120" height="58" rx="9"/>' + text(x + 14, 595, q), KP({ on: 7, wait: '@write+' + i * 250 })) + part(bad ? k.xmark(x + 100, 587) : i ? '' : k.tick(x + 100, 587), KP({ on: 8, wait: i ? '@first' : 0 })); }).join('');
    return { s: s, go: D.play(tr, 8, { 3: function (mv) { v.glow('t18gr', mv, L(3, '@keeps', 0), 1500); }, 4: function (mv) { if (!mv) return bad(); var a = L(4, '@wrong', -100); D.swap('t18b2', 't18x', PB(2), a, [[a + 850, OUT]]); }, 5: bad, 6: bad, 7: bad, 8: bad }) };
  };
})();
