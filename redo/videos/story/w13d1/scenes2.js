/* Steps 9 to 14 */
(function () {
  var k = KIT, S = k.S, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, DAN = k.CAST.Daniel, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }

  var SG = { Router: 'router', Search: 'find', Answer: 'answer', Model: 'llm' }, sg = function (t, z) { return SG[t] ? k.signed(SG[t], t, z) : t; };
  // step 9: the viewer and the trace id
  S[9] = function () {
    k.dir = 'bills';
    var s = '', X = 96, W = 1088, i, tr = function (i) { return [X + (i % 4) * 276, 412 + Math.floor(i / 4) * 106]; }, a1 = L(1, '@many', -300);
    s += w.term(X, 108, W, 268, 'Terminal', { on: 0, now: [] }) + w.cmd(X + 12, 174, W - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">bills</tspan>', { on: 0, off: 2, now: [] }) + w.typ('ty9a', X + 12, 174, W - 24, '$ grep -c invoke_agent helper/data/traces.jsonl', { on: 2, now: ['2@command'], wait: 0 }, L(2, '@name'), 44) + w.cmd(X + 12, 206, W - 24, '27', { on: 2, now: ['2@trees'], wait: '@counts' }) + w.typ('ty9b', X + 12, 250, W - 24, '$ uv run python -m helper.trace_view --problems', { on: 3, now: ['3@option'], wait: 0 }, 60, 42) + ['58a2c862', '6826ab1b', '684a982c'].map(function (q, i) { return w.cmd(X + 12, 286 + i * 34, W - 24, 'trace ' + q + '  4 spans   note=model refused', { on: 3, now: i === 2 ? ['6@id', '6@tree'] : [], wait: '@problem' }); }).join('');
    // many trees: a top line with its three children
    for (i = 0; i < 8; i++) { var p = tr(i), o = { on: 1, off: 4, now: [], wait: Math.max(0, a1) + i * 80 }; s += part('<rect class="sheet" x="' + p[0] + '" y="' + p[1] + '" width="260" height="94" rx="11"/><path d="M' + (p[0] + 28) + ',' + (p[1] + 42) + ' V' + (p[1] + 80) + ' M' + (p[0] + 28) + ',' + (p[1] + 52) + ' h16 M' + (p[0] + 28) + ',' + (p[1] + 66) + ' h16 M' + (p[0] + 28) + ',' + (p[1] + 80) + ' h16" stroke="#B4C2DA" stroke-width="2.4" fill="none"/>' + [['#A394B8', 30], ['#8DB4DD', 20], ['#D9B98A', 120]].map(function (c, j) { return '<rect class="own" x="' + (p[0] + 50) + '" y="' + (p[1] + 47 + j * 14) + '" width="' + (c[1] + (i * 7 % 40)) + '" height="9" rx="4.500" fill="' + c[0] + '"/>'; }).join(''), KP(o)) + part('<rect class="hl" x="' + (p[0] + 8) + '" y="' + (p[1] + 7) + '" width="244" height="34" rx="8"/>' + k.mono(p[0] + 20, p[1] + 31, 'invoke_agent'), KP(Object.assign({}, o, { now: ['2@top', '2@name', '2@counts'], wait: o.wait }))); }
    s += w.win(X, 398, 532, 206, 'Help chat', 'chat', { on: 4, now: ['4@customer'], wait: '@customer' }) + part(k.msg(0, 460, ['This reply does not help me.'], { right: X + 512 }).s, KP({ on: 4, wait: '@complains' })) + part(k.msg(X + 20, 526, ['Sorry. Your number is 684a982c.']).s, KP({ on: 5, now: ['5@id', '5@reply'], wait: '@reply' }));
    s += k.duoI('trace', 652, 412, 532, 'The trace id', 'One number on all spans of a turn', { on: 5, now: ['5@number'], wait: '@id' }, 0, { on: 5, now: [], wait: '@number' }) + w.tag('From the id to the tree', 918, 550, { on: 6, now: ['6@finds'], wait: '@finds' }) + w.note(1184, 638, 'Real runs of the lab, shortened. An example chat', { on: 3, wait: '@problem' }, 'end');
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 10: the real tree, read from the top
  S[10] = function () {
    k.dir = 'bills';
    var s = '', X = 96, W = 1088, c = function (y, t, on, wd, now, bad) { return w.cmd(X + 12, y, W - 24, t, { on: on, now: now || [], wait: wd }, bad); };
    s += w.term(X, 108, W, 272, 'Terminal', { on: 0, now: [] }) + w.typ('ty10', X + 12, 172, W - 24, '$ uv run python -m helper.trace_view 684a', { on: 1, now: [], wait: 0 }, 60, 42) + c(212, 'invoke_agent bill-pay-helper   952.9 ms   route=policy', 1, '@reads', ['1@top']) + c(246, '  chat qwen3.5:4b               74.0 ms   step=router  route=policy', 1, '@reads', ['2@router']) + c(280, '  retrieval policy-docs         10.4 ms   kept=scheduled-payments.md#0, …', 1, '@reads', ['3@search', '3@names']) + c(314, '  chat qwen3.5:4b              866.4 ms   step=answer', 1, '@reads') + w.cmd(X + 516, 348, W - 528, '<tspan fill="#FFA39A">note=model refused</tspan>', { on: 1, now: ['5@note'], wait: '@reads' }, 1);
    s += [['Router', 2, '@right', 1], ['Search', 4, '@found', 1], ['Answer', 5, '@refused', 0]].map(function (q, i) { var y = 420 + i * 56; return (q[3] ? w.ok : w.no)(118, y - 8, { on: q[1], wait: q[2] }) + part(k.known(SG[q[0]], 160, y - 8, 30), KP({ on: q[1], wait: q[2] })) + w.txt(184, y, q[0], { on: q[1], wait: q[2] }, B); }).join('') + w.paper(330, 398, 420, 128, 'scheduled-payments.md', '#8DA3C4', { on: 3, now: ['3@first', '4@days'], wait: '@opens' }) + w.txt(354, 498, 'up to 60 days ahead', { on: 4, wait: '@sixty' }, B);
    s += w.block(790, 398, 394, 60, 'Work on this: the answer prompt', d.WARM[0], d.WARM[1], { on: 6, now: ['6@prompt'], wait: '@prompt' }) + w.block(790, 474, 394, 60, 'Do not touch: the search', d.LOC[0], d.LOC[1], { on: 6, now: ['6@search'], wait: '@touch' }) + w.tag('Stop at the first step that looks wrong', 640, 590, { on: 7, now: ['7@stop', '7@first'], wait: '@stop' }) + w.note(1184, 636, 'Real run, shortened', { on: 1, wait: '@reads' }, 'end');
    return k.typed({ s: s, dy: 0 }, 7);
  };

  // step 11: the payment request as solid bars (times of the real run)
  S[11] = function () {
    var s = '', X = 150, K = 102 /* the calls and the gaps end before the end of the full turn */, M = [['1', .716, 'violet', '0.7 s', 0], ['t1', .0007, 'mint', '', 1], ['2', 4.725, 'violet', '4.7 s', 0], ['t2', .0029, 'mint', '', 1], ['3', 3.558, 'violet', '3.6 s', 0]], x = X + .081 * K + 6, N = [], T = [];
    M.forEach(function (q, i) { var ww = Math.max(14, q[1] * K - 6); N.push({ id: 'p1' + i, w: ww, c: q[2], n: q[0], v: q[3], tool: q[4], p: { x: x + ww / 2, y: q[4] ? 438 : 318, rx: -12, ry: -2 } }); x += ww + 6; });
    var A = { x: X + 490, y: 190, rx: -12, ry: -2 };
    s += w.txt(X, 136, 'The full turn', { on: 1, wait: '@time' }, B) + w.txt(X + 180, 136, '9.09 s', { on: 3, wait: '@nine' }, { c: 'k' }) + v.scene(v.solid('p1a', '', 980, 58, 'slate', { d: 44, fs: 24, r: 12 }) + N.map(function (n) { return v.solid(n.id, '', n.w, 58, n.c, { d: 44, fs: 24, r: Math.min(12, n.w / 3) }); }).join(''), { on: 0 }, 'p1z', [2600, '50% 45%']);
    s += w.txt(X + 14, 268, '3 calls of the model', { on: 2, wait: '@three' }, B) + w.txt(X + 264, 268, '9.0 s', { on: 3, wait: '@almost' }, { c: 'k' }) + w.txt(X + 14, 392, '2 tools', { on: 2, wait: '@tools' }, B) + w.txt(X + 116, 392, '0.7 ms and 2.9 ms', { on: 4, wait: '@less' }, { c: 'k' });
    s += d.duo(96, 500, 532, 'A faster tool', 'Saves nothing here', { on: 5, now: ['5@tool'], wait: '@faster' }, '#C79C8C', { c: 'k' }, { on: 5, wait: '@nothing' }) + d.duo(652, 500, 532, 'A shorter prompt, a smaller model', 'Can help', { on: 5, now: ['5@shorter', '5@smaller'], wait: '@shorter' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@help' }) + w.note(1184, 634, 'Real run on our computer. The tools are wider here than their time', { on: 2, wait: '@calls' }, 'end');
    function rest(n) { v.move('p1a', false, [[0, n > 0 ? A : GONE]]); N.forEach(function (q) { v.move(q.id, false, [[0, n > 1 ? q.p : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('p1a', true, v.slide(A, L(1, '@time', 0), 760, -300)); }, 2: function (mv) { rest(2); if (mv) { var a = L(2, '@three', 0), b = L(2, '@tools', 0), i = 0, j = 0; N.forEach(function (q) { v.move(q.id, true, v.slide(q.p, q.tool ? b + (j++) * 240 : a + (i++) * 260, 640, -200)); }); } }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 12: the choice
  S[12] = function () {
    // the three questions stand pale from the start, each one gets full when the voice reads it
    var pale = [['Only one model call?', 'Example: a text gets shorter'], ['Your own project?', 'With several steps'], ['Does a team look at it?', 'Many people, many traces']].map(function (q, i) { var y = 108 + i * 130; return part('<g opacity=".42"><rect class="sheet" x="146" y="' + y + '" width="474" height="94" rx="10"/>' + text(170, y + 39, q[0], B) + text(170, y + 73, q[1], { c: 'k' }) + '</g>', KP({ on: 1, off: i + 2, wait: 200 + i * 250 })); }).join('');
    return { s: pale + d.when([['Only one model call?', 'Example: a text gets shorter', 'Yes', 'One log line', 'No trace', 2, 2, '@one', '@log', '@enough', 'No'], ['Your own project?', 'With several steps', 'Yes', 'A file', 'And a small viewer', 3, 3, '@own', '@file', '@viewer', 'No'], ['Does a team look at it?', 'Many people, many traces', 'Yes', 'Phoenix or Langfuse', 'A viewer in the browser', 4, 4, '@team', '@phoenix', '@browser']], {}) + w.tag('A hosted viewer: count your spans first', 380, 596, { on: 5, now: ['5@count'], wait: '@hosted' }) + w.tag('OpenTelemetry: the same names', 900, 596, { on: 6, now: ['6@opentelemetry', '6@names'], wait: '@names' }) + part(k.logo('opentelemetry', 1116, 596, 34), KP({ on: 6, wait: '@names' })) };
  };

  // step 13: dos and don'ts
  S[13] = function () {
    return { s: d.dos([['A span for each step', 'Router, search, model, tool', 1, '@each', '@router'], ['Numbers and names', 'Model, tokens, time', 2, '@numbers', '@model'], ['The trace id in each reply', 'A complaint leads to its tree', 3, '@id', '@reply'], ['Read from the top', 'To the first wrong step', 4, '@read', '@top']],
      [['Trace only the model call', 'A fault in the search hides', 5, '@only', '@fault'], ['Write words of customers', 'Not into the log of the live app', 6, '@words', '@live'], ['Mask the ids', 'The span loses its tree', 7, '@mask', '@loses']]) };
  };

  // step 14: the whole picture, and your turn
  S[14] = function () {
    var s = '', P = { x: 520, y: 206, rx: -12, ry: -4 }, N = [['a', 'Router', 'violet'], ['b', 'Search', 'sky'], ['c', 'Answer', 'sand']], pos = function (i) { return v.on(P, { x: (i - 1) * 164, y: 4, z: -26 }); };
    s += w.block(96, 176, 140, 60, 'Message', d.LOC[0], d.LOC[1], { on: 1, wait: '@whole' }) + v.scene(v.glass('z4w', 520, 128, '', { d: 74, r: 28, e: 9 }) + N.map(function (n) { return v.solid('z4' + n[0], sg(n[1], 28), 152, 74, n[2], { d: 40, fs: 26 }); }).join(''), { on: 0 }, 'z4z', [2600, '40% 28%']) + w.txt(300, 116, 'The turn', { on: 1, wait: '@whole' }, B) + w.ar('M794,206 H834', [846, 206], { on: 2, wait: '@writes' }, NAVY) + w.block(858, 176, 130, 60, 'The file', d.WARM[0], d.WARM[1], { on: 2, now: ['2@line'], wait: '@line' }) + w.ar('M994,206 H1034', [1046, 206], { on: 3, wait: '@tree' }, NAVY) + w.block(1058, 176, 126, 60, 'The tree', d.GIT[0], d.GIT[1], { on: 3, now: ['3@tree'], wait: '@tree' });
    s += part('<rect class="sheet" x="96" y="336" width="1088" height="236" rx="14"/>' + text(124, 378, 'Your turn: the helper of this lesson', B), KP({ on: 4, wait: 0 })) + [['Send the question of the customer, and print its tree', 4, '@send'], ['Ask it to pay a bill, and find the slowest step', 5, '@pay'], ['Look into the file: are the words of the customer in it?', 6, '@file']].map(function (q, i) { return d.num(140, 424 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 432 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('z4w', false, [[0, P]]); N.forEach(function (q, i) { v.move('z4' + q[0], false, [[0, n > 1 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) N.forEach(function (q, i) { v.move('z4' + q[0], true, v.drop(pos(i), L(2, '@opens', 0) + i * 260, 600, 110)); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
