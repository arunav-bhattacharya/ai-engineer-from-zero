/* Steps 9 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.fs, v = k.studio, w = k.work, d = k.d3, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, GONE = { x: 0, y: 0, o: 0 };
  // squares for the runs: n of them, m good ones first
  function runs(x, y, n, good, bad, o, z) { var s = '', i; z = z || 22; for (i = 0; i < n; i++) s += '<rect x="' + (x + i % 25 * (z + 5)) + '" y="' + (y + Math.floor(i / 25) * (z + 5)) + '" width="' + z + '" height="' + z + '" rx="5" fill="' + (i < good ? '#7FA487' : bad ? '#E5B9AB' : '#DDE4F0') + '"/>'; return part(s, KP(o)); }

  // step 9: two studies
  S[9] = function () {
    var s = '', P = [200, 340, 480].map(function (x) { return { x: x, y: 482, rx: -14, ry: 4 }; }), O = { x: 1010, y: 482, rx: -14, ry: -6 };
    s += part('<rect class="hl" x="90" y="104" width="536" height="236" rx="20"/><rect class="sheet" x="96" y="110" width="524" height="224" rx="14"/>' + text(124, 154, 'Random labels in the examples', B), KP({ on: 3, now: ['3@random'], wait: 0 })) + [['A text', 'label: wrong', '@random'], ['A text', 'label: right', '@labels']].map(function (q, i) { return part('<rect x="124" y="' + (176 + i * 46) + '" width="110" height="38" rx="10" fill="#F1F3F7"/>' + text(179, 202 + i * 46, q[0], { a: 'middle' }), KP({ on: 3, wait: 200 })) + part((i ? k.tick(262, 195 + i * 46) : k.xmark(262, 195 + i * 46)) + text(286, 203 + i * 46, q[1], { c: 'k' }), KP({ on: 3, wait: q[2] })); }).join('') + part(text(124, 306, 'Right answers: only a few less', w.G), KP({ on: 3, wait: '@little' }));
    s += part('<rect class="hl" x="646" y="104" width="544" height="236" rx="20"/><rect class="sheet" x="652" y="110" width="532" height="224" rx="14"/>' + text(680, 154, 'What the examples show', B), KP({ on: 4, now: ['4@examples'], wait: 0 })) + w.ok(692, 200, { on: 4, wait: '@task' }) + w.txt(718, 208, 'The task', { on: 4, wait: '@task' }) + w.ok(692, 246, { on: 4, wait: '@form' }) + w.txt(718, 254, 'The form', { on: 4, wait: '@form' }) + w.ok(692, 292, { on: 5, wait: '@most' }) + w.txt(718, 300, 'The label that comes most often', { on: 5, wait: '@most' });
    s += w.txt(96, 408, 'All your examples', { on: 6, wait: 0 }, B) + w.txt(950, 408, 'The answer', { on: 6, wait: '@get' }, B) + v.scene(P.map(function (p, i) { return v.solid('r9' + i, 'feat', 122, 64, 'sky', { d: 38, fs: 25 }); }).join('') + v.solid('r9o', 'feat', 150, 72, 'blue', { d: 40, fs: 28 }), { on: 0 }, 'r9c', [2600, '50% 68%']) + w.ar('M566,482 H664', [676, 482], { on: 6, wait: '@get' }, NAVY) + k.brain(760, 478, .56, 'n9', { on: 6, wait: '@say' }, 0) + w.ar('M836,482 H908', [920, 482], { on: 6, wait: '@get' }, NAVY);
    s += w.note(96, 610, 'Studies: Min 2022, Zhao 2021', { on: 2, wait: '@researchers' });
    // sentences 1 and 2: an example has a text and an answer. How much does the answer count?
    var C9 = [['r9p', { x: 300, y: 250, rx: -14, ry: 8 }, '@learn'], ['r9q', { x: 640, y: 250, rx: -14, ry: 0 }, '@answers'], ['r9m', { x: 990, y: 250, rx: -14, ry: -8 }, '@model']];
    s += v.scene(v.solid('r9p', 'A text', 270, 120, 'sand', { d: 70, fs: 34 }) + v.solid('r9q', 'Its answer', 270, 120, 'violet', { d: 70, fs: 34, sub: 'does it count?' }) + v.solid('r9m', 'The model', 270, 120, 'blue', { d: 70, fs: 34, sub: 'a label for each text' }), { on: 1, off: 3, wait: 0 }, 'r9y', [2600, '50% 40%']);
    s += part(label(470, 378, 'One solved example'), { on: 1, off: 3, now: ['1@examples'], wait: '@examples' });
    var go9 = function (n, mv) { C9.forEach(function (q, i) { var o = i > 1 ? 2 : 1; v.move(q[0], false, [[0, n >= o ? q[1] : GONE]]); if (mv && n === o) v.move(q[0], true, v.slide(q[1], L(n, q[2], -100), 620, 160)); }); };
    function rest(n) { P.forEach(function (p, i) { v.move('r9' + i, false, [[0, n > 5 ? p : GONE]]); }); v.move('r9o', false, [[0, n > 5 ? O : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); go9(0); }, 1: function (mv) { rest(1); go9(1, mv); }, 2: function (mv) { rest(2); go9(2, mv); }, 3: function () { rest(3); go9(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function (mv) { rest(6); if (mv) { P.forEach(function (p, i) { v.move('r9' + i, true, v.drop(p, L(6, '@all', 0) + i * 160, 560, 40)); }); v.move('r9o', true, v.slide(O, L(6, '@get', 0), 640, -120)); } } } };
  };

  // step 10: the second example differs in both accidents
  S[10] = function () {
    var s = '', RW = [[['feat', 130], ['(cards)', 140], [': delete an old card', 330], ['(PAY-57)', 170]], [['test', 130], ['(login)', 140], [': add a test for an empty password', 446]]], Y = [178, 262], html = '', at = {};
    RW.forEach(function (r, j) { var P = { x: 640, y: Y[j], rx: -14, ry: -4 }, x = -396; r.forEach(function (q, i) { at['z10' + j + i] = v.on(P, { x: x + q[1] / 2, y: 0, z: 0 }); html += v.solid('z10' + j + i, q[0], q[1], 58, i === 0 ? (j ? 'mint' : 'sky') : i === 3 ? 'sky' : 'slate', { d: 34, fs: 24 }); x += q[1] + 4; }); });
    at.z10n = v.on({ x: 640, y: Y[1], rx: -14, ry: -4 }, { x: 403 - 0, y: 0, z: 0 }); html += v.solid('z10n', 'no ticket', 130, 58, 'mint', { d: 34, fs: 23 });
    s += v.scene(html, { on: 0 }, 'z10c', [2600, '50% 30%']) + w.txt(96, 186, 'Example 1', { on: 0 }, B) + w.txt(96, 270, 'Example 2', { on: 1, wait: '@second' }, B);
    s += part('<rect class="sheet" x="96" y="336" width="1088" height="204" rx="14"/>' + text(124, 378, 'The same hundred runs', B) + text(760, 378, 'One example', { a: 'middle', s: w.bold }) + text(1010, 378, 'Two examples', { a: 'middle', s: w.bold }), KP({ on: 4, wait: '@ran' }));
    [['The right kind', '12 of 50', '7 of 50', 4, '@twelve', '@seven'], ['An invented ticket', '24 of 100', '20 of 100', 5, '@before', '@twenty']].forEach(function (q, i) { var y = 430 + i * 62; s += part('<path d="M124,' + (y - 32) + ' H1156" stroke="#E3E7EF" stroke-width="1.6"/>' + text(124, y + 8, q[0]), KP({ on: q[3], wait: i ? '@invented' : '@test' })) + part(text(760, y + 8, q[1], { a: 'middle', s: w.bold }), KP({ on: q[3], wait: q[4] })) + part('<rect class="hl" x="910" y="' + (y - 24) + '" width="200" height="48" rx="9"/>' + text(1010, y + 8, q[2], { a: 'middle', s: 'font-weight:650;fill:' + BAD }), KP({ on: q[3], now: [q[3] + q[5]], wait: q[5] })); });
    s += w.tag('Only a test tells you this', 640, 580, { on: 6, now: ['6@test'], wait: '@test' }) + w.note(1184, 636, 'Real runs of a small model on our computer', { on: 4, wait: '@ran' }, 'end');
    s += d.duo(96, 350, 530, 'The helpers', 'One more box was enough', { on: 3, off: 4, now: ['3@helpers'], wait: '@helpers' }, GREEN, 0, { on: 3, off: 4, wait: '@understood' }) + d.duo(654, 350, 530, 'This small model', 'One more example is not enough', { on: 3, off: 4, now: ['3@small'], wait: '@small' }, BAD, 0, { on: 3, off: 4, wait: '@not' });
    function rest(n) { Object.keys(at).forEach(function (id) { v.move(id, false, [[0, id[3] === '0' && id.length === 5 || n >= 2 ? at[id] : GONE]]); }); }
    return { s: s, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) ['z1000', 'z1003'].forEach(function (id) { var p = at[id], a = L(1, '@both', 0); v.move(id, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { y: p.y - 10, z: 56 }), v.IO], [a + 860, p]]); }); },
      2: function (mv) { rest(2); if (mv) { [['z1010', '@test'], ['z1011', '@login'], ['z1012', '@add']].forEach(function (q) { v.move(q[0], true, v.drop(at[q[0]], L(2, q[1], 0), 560, 90)); }); v.move('z10n', true, v.slide(at.z10n, L(2, '@no', 0), 600, 160)); } },
      3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); }
    } };
  };

  // step 11: how to pick
  S[11] = function () {
    return { s: d.table(96, 108, 1088, [132, 640], ['A good example …', 'Because …'], [
      [['comes from a wrong result', 2, '@wrong'], ['it repairs what fails now', 2, '@cases']], [['is a real case with fake names', 3, '@real'], ['real data can come out again', 3, '@fake']], [['differs from the others', 4, '@different'], ['no accident is in all of them', 4, '@accident']],
      [['shows one of the kinds', 5, '@kind'], ['a kind that it never saw stays wrong', 5, '@least']], [['has exactly the same form', 6, '@exactly'], ['the model copies mistakes too', 6, '@mistakes']]], { H: 88, HD: 58 }) };
  };

  // step 12: two places, the real input is last in both
  S[12] = function () {
    var s = '', W = 440, X = [326, 954], H = 54, A = [['Instructions', 'violet', 1, 2, '@instructions'], ['&lt;examples&gt; … &lt;/examples&gt;', 'sky', 1, 2, '@tags'], ['The real input', 'blue', 1, 5, '@real']], BB = [['Instructions', 'violet', 2, 3, 0], ['User: an example input', 'sand', 2, 3, '@user'], ['Assistant: the good answer', 'mint', 2, 3, '@answer'], ['User: the real input', 'blue', 2, 5, '@real']], html = '', at = {}, on = {}, wd = {};
    [A, BB].forEach(function (L1, c) { L1.forEach(function (q, i) { var id = 'j12' + c + i; at[id] = { x: X[c], y: 196 + i * 68, rx: -14, ry: c ? -6 : 6 }; on[id] = q[3]; wd[id] = q[4]; html += v.solid(id, q[0], W - 20, H, q[1], { d: 36, fs: 24 }); }); });
    html += v.solid('j12x', 'The start of the answer', W - 20, H, 'clay', { d: 36, fs: 24 });
    s += v.scene(html, { on: 0 }, 'j12c', [2600, '50% 42%']) + w.txt(116, 146, 'Place 1: in the system prompt', { on: 2, wait: '@first' }, B) + w.txt(744, 146, 'Place 2: in the chat', { on: 3, wait: '@second' }, B) + w.tag('Like its own earlier answer', 954, 520, { on: 4, now: ['4@own'], wait: '@own' }) + w.tag('The real input is last', 326, 440, { on: 5, off: 6, now: ['5@last'], wait: '@last' });
    s += part(k.xmark(560, 590) + text(584, 598, 'Claude: error 400', w.BAD), KP({ on: 6, wait: '@reject' })) + w.txt(116, 146, 'The call to the model', { on: 1, off: 2, wait: 0 }, B) + d.duo(96, 180, 530, 'Place 1', 'The system prompt', { on: 1, off: 2, now: ['1@two'], wait: '@example' }, NAVY, 0, { on: 1, off: 2, wait: '@example' }) + d.duo(654, 180, 530, 'Place 2', 'The chat', { on: 1, off: 2, now: ['1@two'], wait: '@two' }, NAVY, 0, { on: 1, off: 2, wait: '@two' });
    var F0 = { x: 326, y: 414, rx: -14, ry: 6 }, F = { x: 326, y: 588, rx: -14, ry: 6, rz: -5, s: .92 }, ids = Object.keys(at);
    function rest(n) { ids.forEach(function (id) { v.move(id, false, [[0, n >= on[id] ? at[id] : GONE]]); }); v.move('j12x', false, [[0, n > 5 ? F : GONE]]); }
    var come = function (n) { ids.forEach(function (id) { if (on[id] === n) v.move(id, true, v.slide(at[id], wd[id] ? L(n, wd[id], 0) : 200, 620, id[3] === '0' ? -200 : 200)); }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) come(2); }, 3: function (mv) { rest(3); if (mv) come(3); }, 4: function (mv) { rest(4); if (mv) { var p = at.j1212, a = L(4, '@own', 0); v.move('j1212', true, [[0, p], [a, p, v.OUT], [a + 280, Object.assign({}, p, { z: 60 }), v.IO], [a + 880, p]]); } }, 5: function (mv) { rest(5); if (mv) come(5); },
      6: function (mv) { rest(6); if (mv) { var a = L(6, '@start', 0); v.move('j12x', true, [[0, Object.assign({}, F0, { x: F0.x + 220, z: 80, o: 0 })], [a, Object.assign({}, F0, { x: F0.x + 220, z: 80, o: 0 }), v.OUT], [a + 560, F0]].concat(v.fall(F0, F, Math.max(a + 900, L(6, '@reject', 0)), 900).slice(1))); } } } };
  };

  // step 13: how many examples (the table of the old film)
  S[13] = function () {
    var s = '', X = 92, W = 1092, xs = [120, 400, 800], Y = 172, G = 90, i;
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="426" rx="12"/><path class="rule" d="M' + X + ',166 H' + (X + W) + '"/>' + text(xs[0], 146, 'Who', t.B) + text(xs[1], 146, 'Number of examples', t.B) + text(xs[2], 146, 'Tested or used with', t.B), KP({ on: 0 }));
    var row = function (i, who, n, m, b, w, w2) { var y = Y + G * (i + .5), g = part(t.hl(X + 10, y - 38, W - 20, 76) + text(xs[0], y + 8, who, t.B), KP({ on: b, now: [b + w], wait: w })), j; for (j = 0; j < n; j++) g += part(k.cell(xs[1] + 12 + j * 27, y, j < 3 || n > 5 ? 'blue' : 'off', 22), KP({ on: b, wait: L(b, w2) + j * 40 })); return g + part(text(n > 5 ? xs[1] + 334 : n ? xs[1] + 150 : xs[1], y + 8, ['0, try this first', '0, examples made it worse', '3 to 5', '12 or more'][i === 0 ? 2 : i === 1 ? 3 : i - 2]), KP({ on: b, wait: w2 })) + (m ? part(text(n > 5 ? 960 : xs[2], y + 8, m), KP({ on: b, wait: w2 })) : ''); };
    s += row(0, 'Anthropic', 5, 'Claude models', 2, '@anthropic', '@three') + row(1, 'Eugene Yan', 12, '', 3, '@eugene', '@twelve') + row(2, 'OpenAI', 0, 'reasoning models', 4, '@openai', '@none') + row(3, 'DeepSeek-R1', 0, 'a reasoning model', 5, '@authors', '@worse');
    s += part(label(0, 588, 'Other models, other tasks', null, { left: X }), { on: 6, now: ['6@models'], wait: '@different' }) + part(label(0, 588, 'Your task: a small test', null, { left: 500 }), { on: 7, now: ['7@test'], wait: '@need' });
    return { s: s };
  };

  // step 14: the results side by side, then the check in code
  S[14] = function () {
    var s = '', Y = 110, H = 58, C1 = [130, 700, 1000], R = [['2 examples: feat, test', '7 of 50', '20 of 100', 0, 0, 0], ['4 examples: feat, test, fix, docs', '25 of 50', '17 of 100', 2, [3, '@twenty'], [4, '@seventeen']], ['4 examples, and a rule for tickets', '26 of 50', '32 of 100', 5, [5, '@now'], [5, '@thirty']], ['4 examples, and a check in code', '25 of 50', '0 of 100', 7, [8, 0], [8, '@no']]], y = function (i) { return Y + 58 + i * H + H / 2; }, N = [0, '@adds', '@rule', '@check'];
    s += part('<rect class="sheet" x="96" y="' + Y + '" width="1088" height="' + (62 + R.length * H) + '" rx="14"/>' + text(C1[0], Y + 38, 'In the prompt', B) + text(C1[1], Y + 38, 'The right kind', B) + text(C1[2], Y + 38, 'Invented ticket', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var a = r[4] || [0, 0], b = r[5] || [0, 0];
      s += part('<path d="M120,' + (y(i) - H / 2) + ' H1160" stroke="#E3E7EF" stroke-width="1.6"/><rect class="hl" x="108" y="' + (y(i) - 25) + '" width="1064" height="50" rx="9"/>' + text(C1[0], y(i) + 8, r[0]), KP({ on: r[3], now: [['1@wrong'], ['2@adds', '3@right'], ['5@rule'], ['7@check', '8@left']][i], wait: N[i] })) + part(text(C1[1], y(i) + 8, r[1], i ? w.G : w.BAD), KP({ on: a[0], wait: a[1] })) + part(text(C1[2], y(i) + 8, r[2], i === 3 ? w.G : w.BAD), KP({ on: b[0], wait: b[1] })); });
    s += w.tag('No example: mostly wrong', 280, 446, { on: 3, off: 7, now: ['3@mostly'], wait: '@mostly' }) + w.tag('Form: examples', 620, 446, { on: 6, off: 7, now: ['6@examples'], wait: '@examples' }) + w.tag('Fact: a check in code', 880, 446, { on: 6, off: 7, now: ['6@fact'], wait: '@fact' });
    s += w.ide(96, 420, 1088, 178, 'check.py', { on: 7, now: ['7@code'], wait: '@check' }, 'Python') + w.src(108, 496, 1064, 1, C.k('for') + ' ticket ' + C.k('in') + ' re.' + C.f('findall') + '(' + C.s('r"[A-Z]+-\\d+"') + ', message):', { on: 7, now: ['7@code'], wait: '@code' }) + w.src(108, 532, 1064, 2, '    ' + C.k('if') + ' ticket ' + C.k('not in') + ' change:', { on: 7, now: ['7@compares'], wait: '@compares' }) + w.src(108, 568, 1064, 3, '        message = message.' + C.f('replace') + '(' + C.k('f') + C.s('" ({ticket})"') + ', ' + C.s('""') + ')', { on: 7, now: ['8@left'], wait: '@change' });
    s += w.note(1184, 636, 'Real runs of a small model on our computer', { on: 0 }, 'end');
    return { s: s };
  };

  // step 15: the choice
  S[15] = function () {
    var s = d.when([['Is the form hard to describe?', 'But easy to show', 'Yes', 'A few examples', 'They must differ', 2, 2, '@easy', '@add', '@differ', 'Then ask'], ['Must a part be exactly right?', 'For example a ticket', 'Yes', 'A check in code', 'A model can still invent it', 3, 3, '@such', '@check', '@code', 'Then ask'], ['Hundreds of solved cases?', 'From your real work', 'Yes', 'The most similar ones', 'Dynamic few-shot', 4, 4, '@cases', '@pick', '@similar']].map(function (r) { return r; }), { y: 172 });
    return { s: w.ltag('First: a short rule with no example', 96, 126, { on: 1, now: ['1@short'], wait: '@first' }) + s };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: d.dos([['Run it with no example first', 'So that you can compare', 1, '@run', '@compare'], ['Add examples that differ', 'One for each kind of result', 2, '@examples', '@each'], ['Keep cases for the test', 'Never put them into the prompt', 3, '@test', '@never'], ['Test again with a new model', 'Each model copies differently', 4, '@again', '@model']],
      [['Use real customer data', 'It can come out in an answer', 5, '@real', '@answer'], ['Add a long list of rare cases', 'You pay for them in each call', 6, '@long', '@pay'], ['Trust a perfect form', 'The content can be wrong', 7, '@trust', '@content']]) };
  };

  // step 17: the whole prompt, and your turn
  S[17] = function () {
    var s = '', X = 96, W = 1088, Q = [['Rule', 'violet'], ['Example: feat', 'sky'], ['Example: fix', 'mint'], ['Real input', 'blue']], P = { x: 280, y: 214, rx: -14, ry: 5 }, at = Q.map(function (q, i) { return v.on(P, { x: 0, y: -78 + i * 52, z: 0 }); });
    s += v.scene(Q.map(function (q, i) { return v.solid('m17' + i, q[0], 320, 42, q[1], { d: 32, fs: 23, r: 10 }); }).join(''), { on: 0 }, 'm17c', [2600, '24% 30%']);
    s += w.ar('M460,214 H524', [536, 214], { on: 2, wait: '@model' }, NAVY) + k.brain(620, 206, .66, 'n17', { on: 0, now: ['2@model'] }) + w.ar('M704,214 H742', [754, 214], { on: 2, wait: '@copies' }, NAVY) + w.block(768, 182, 180, 64, 'Message', d.LOC[0], d.LOC[1], { on: 2, now: ['2@form'], wait: '@copies' }) + w.ar('M956,214 H982', [994, 214], { on: 2, wait: '@code' }, NAVY) + w.block(1006, 182, 178, 64, 'Check in code', d.WARM[0], d.WARM[1], { on: 2, now: ['2@checks'], wait: '@code' });
    s += part('<rect class="sheet" x="' + X + '" y="350" width="' + W + '" height="222" rx="14"/>' + text(X + 28, 392, 'Your turn: one prompt that gives a new form each time', B), KP({ on: 3, wait: 0 }));
    s += [['Put one good result into it', 4, '@put'], ['Run it ten times', 4, '@run'], ['Which part did the model copy, and is it right?', 5, '@which']].map(function (q, i) { return d.num(X + 44, 434 + i * 46, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(X + 74, 442 + i * 46, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { at.forEach(function (p, i) { v.move('m17' + i, false, [[0, n ? p : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) ['@rule', '@examples', '@differ', '@input'].forEach(function (q, i) { v.move('m17' + i, true, v.drop(at[i], L(1, q, 0), 560, 90)); }); }, 2: function (mv) { rest(2); k.pulse('n17', mv, [L(2, '@model', 0)]); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };
})();
