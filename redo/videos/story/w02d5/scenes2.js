/* Steps 26 to 31: the work, the store, the shorter prompt, where, rules, the whole */
(function () {
  var k = KIT, S = k.S, t = k.t5, h = k.work, d = k.dn, KP = h.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650', G = t.G, ORD = ['Baker', 'Plumber', 'Teacher', 'Nurse'], eas = 'cubic-bezier(.4,0,.3,1)';

  function tria(x, y, z, c) { return '<path d="M' + x + ',' + y + ' V' + (y + z) + ' H' + (x + z) + ' Z" fill="' + c + '" stroke="' + NAVY + '" stroke-width="1.6" stroke-linejoin="round"/>'; }

  // step 26: the square growth
  S[26] = function () {
    var v = k.studio, PA = { x: 748, y: 296, ry: -26, rx: 3 }, PB = { x: 1048, y: 236, ry: -26, rx: 3 }, s = '', T = t.TOK.slice(0, 6), z = 36, gr = function (x, y, m, wt, on) { var q = '', i, j; for (i = 0; i < m; i++) { q += h.txt(x - 12, y + i * z + 25, T[i], { on: on ? on : 0, wait: 0 }, { a: 'end' }); for (j = 0; j < m; j++) q += part('<rect x="' + (x + j * z) + '" y="' + (y + i * z) + '" width="' + (z - 3) + '" height="' + (z - 3) + '" rx="5" fill="' + (j <= i ? '#8DA3C4' : '#F1F3F7') + '"/>', KP(j <= i ? { on: wt(i)[0], wait: wt(i)[1] } : { on: on ? on : 0, wait: 0 })); } return q; };
    s += gr(160, 150, 3, function (i) { return [2, ['@one', '@two', '@three#2'][i]]; }) + h.tag('3 tokens', 190, 412, { on: 0, now: ['1@token', '2@tokens'] }) + h.tag('6 scores', 190, 466, { on: 2, now: ['2@six'], wait: '@six' });
    s += h.txt(330, 188, 'One score for each pair:', { on: 1, off: '2@then', wait: '@compares' }, B) + h.txt(330, 226, 'with each token before it', { on: 1, off: '2@then', wait: '@before' }) + h.txt(330, 262, 'and with itself', { on: 1, off: '2@then', wait: '@itself' });
    s += gr(396, 150, 6, function (i) { return [3, L(3, '@tokens', 0) + i * 160]; }, 3) + h.tag('6 tokens', 480, 412, { on: 3, now: ['3@tokens'], wait: 0 }) + h.tag('21 scores', 480, 466, { on: 3, now: ['3@twenty'], wait: '@twenty' });
    s += part('<path class="rule" d="M650,120 V590"/>', KP({ on: 4, wait: 0 })) + v.scene(v.shade('g3u', 150, 30, .16) + k.disc3('g3a', 58, { n: 14 }), { on: 4, wait: 0 }, 'g3c', [2600, '58% 40%']) + h.ltag('1,000 tokens', 690, 412, { on: 4, now: ['4@tokens'], wait: '@thousand' }) + h.ltag('About 500,000', 690, 466, { on: 4, now: ['4@half'], wait: '@half' });
    s += v.scene(v.shade('g3v', 270, 44, .16) + k.disc3('g3b', 118, { n: 28 }), { on: 5, wait: 0 }, 'g3d', [2600, '80% 36%']) + h.ltag('2,000 tokens', 930, 412, { on: 5, now: ['5@tokens'], wait: '@two' }) + h.ltag('About 2 million', 930, 466, { on: 5, now: ['5@million'], wait: '@million' });
    s += h.ltag('Twice the text: about 4 times as many', 96, 560, { on: 4, now: ['4@four'], wait: '@four' }) + h.ltag('The rest of the work: 2 times', 96, 618, { on: 7, now: ['7@doubles'], wait: '@rest' }) + h.ltag('Time: less than 4 times', 690, 618, { on: 7, now: ['7@less'], wait: '@time' }) + h.ltag('Slow', 690, 560, { on: 6, now: ['6@slow'], wait: '@slow' }) + h.ltag('Each model has a limit', 812, 560, { on: 6, now: ['6@limit'], wait: '@limit' });
    // twice as many words on the edge: four times as many lines
    function rest(n) { v.move('g3a', false, [[0, PA]]); v.move('g3u', false, [[0, { x: PA.x, y: 372 }]]); v.move('g3b', false, [[0, PB]]); v.move('g3v', false, [[0, { x: PB.x, y: 374 }]]); k.grow3('g3a', 'l', 1, 14, false); k.grow3('g3b', 'l', 1, 28, false); }
    var go = {}; [0, 1, 2, 3, 6, 7].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[4] = function (mv) { rest(4); if (!mv) return; var a = Math.max(200, L(4, '@thousand', 0) - 300); v.move('g3a', true, v.slide(PA, a, 700, 160)); v.move('g3u', true, [[0, { x: PA.x, y: 372, o: 0 }], [a + 400, { x: PA.x, y: 372, o: 0 }], [a + 700, { x: PA.x, y: 372 }]]); k.grow3('g3a', 'l', 1, 14, true, a + 700, 900); };
    go[5] = function (mv) { rest(5); if (!mv) return; var a = Math.max(100, L(5, '@two', 0) - 300); v.move('g3b', true, v.slide(PB, a, 700, 160)); v.move('g3v', true, [[0, { x: PB.x, y: 374, o: 0 }], [a + 400, { x: PB.x, y: 374, o: 0 }], [a + 700, { x: PB.x, y: 374 }]]); k.grow3('g3b', 'l', 1, 28, true, a + 700, 1900); };
    return { s: s, go: go };
  };

  // step 27: the store, and the first word
  S[27] = function () {
    var s = '', T = ['can', 'I', 'do', 'now?', 'You'], w = 176, cx = function (i) { return 286 + i * w; }, y0 = 176, bw = [30, 30, 30, 30, 30];
    s += h.txt(cx(0) - 65, 128, 'The prompt', { on: 0 }, B) + h.txt(cx(4) - 65, 128, 'The answer', { on: 1, wait: '@first' }, B) + T.map(function (q, i) { return part(t.tile(cx(i), y0, q, { w: 130, b: i === 4, c: i === 4 ? '#5E9698' : 0 }), KP(i === 4 ? { on: 1, now: ['1@word', '4@word'], wait: '@first' } : { on: 0 })); }).join('');
    s += part('<rect class="hl" x="190" y="212" width="724" height="214" rx="16"/><rect x="196" y="218" width="712" height="202" rx="16" class="sheet"/>', KP({ on: 4, now: ['4@saves', '5@store'], wait: '@saves' }));
    s += ['Key', 'Value'].map(function (q, r) { var y = 268 + r * 100; return part(text(96, y + 8.2, q, B), KP({ on: 2, wait: r ? '@value' : '@key' })) + T.map(function (_, i) { return part('<g transform="translate(' + (cx(i) - 60) + ' ' + y + ') scale(.9)">' + t.strip(8, 0, 118, 2 + i * 2 + r) + '</g>', KP({ on: i === 4 ? 4 : 2, now: i === 4 ? ['4@own'] : [], wait: i === 4 ? '@own' : L(2, r ? '@value' : '@key', 0) + i * 90 })); }).join(''); }).join('');
    s += h.ltag('These do not change', 196, 470, { on: 3, off: 5, now: ['3@change'], wait: '@change' }) + h.ltag('KV cache', 196, 470, { on: 5, now: ['5@kv'], wait: '@store' }) + h.txt(346, 478, 'K = key, V = value', { on: 5, wait: '@key' });
    s += part('<rect x="196" y="520" width="520" height="44" rx="8" fill="' + NAVY + '"/>' + text(456, 549, 'Reads the full prompt', { a: 'middle', s: 'fill:#fff;font-weight:650' }), KP({ on: 6, wait: '@waits' })) + h.txt(96, 550, 'Time', { on: 6, wait: '@waits' }, B) + bw.map(function (v, i) { return part('<rect x="' + (726 + i * 40) + '" y="520" width="' + v + '" height="44" rx="6" fill="#5E9698"/>', KP({ on: 6, wait: L(6, i ? '@next' : '@waits', i ? 0 : 500) + i * 150 })); }).join('') + h.txt(946, 550, 'one block = one word', { on: 6, wait: '@next' });
    s += h.ltag('First word: late', 196, 612, { on: 6, now: ['6@first'], wait: '@first' }) + h.ltag('Next words: faster', 726, 612, { on: 6, now: ['6@next'], wait: '@next' }) + h.ltag('More tokens, more memory', 640, 470, { on: 7, now: ['7@memory'], wait: '@memory' });
    return { s: s };
  };

  // step 28: two pages for nine
  S[28] = function () {
    k.dir = 'bill-chat'; var v = k.studio, PA = { x: 856, y: 511, ry: -24, rx: 3 }, PB = { x: 1076, y: 511, ry: -24, rx: 3 }, s = '', w = 640, X = 772, W = 412, y = function (i) { return 180 + i * 33; }, C = [['', 'rule = "End each answer with: Case 4471."', { on: 0 }], ['del', 'pages = load_all("help")  # 9 pages', { on: 2, now: ['2@selects'], wait: '@selects' }], ['add', 'pages = load("help", ["failed-payments",', { on: 2, now: ['3@failed'], wait: '@two' }], ['add', '                      "payment-methods"])', { on: 2, now: ['3@methods'], wait: '@two' }], ['del', 'parts = pages[:4] + [rule] + pages[4:]', { on: 4, now: ['4@rule'], wait: '@rule' }], ['add', 'parts = pages + [rule]', { on: 4, now: ['4@end'], wait: '@end' }], ['', 'prompt = "\\n\\n".join(parts + [question])', { on: 0 }]];
    s += h.ide(96, 112, w, 316, 'prompt.py', { on: 0, now: [] });
    C.forEach(function (c, i) { if (c[0] === 'del') { var o = c[2].on; s += h.src(104, y(i), w - 16, i + 1, c[1], { on: 0, off: o + c[2].wait }); } s += h.src(104, y(i), w - 16, i + 1, c[1], c[2], c[0] || undefined); });
    s += h.paper(X, 112, W, 316, 'The prompt', NAVY, { on: 0, now: ['1@pages'] });
    [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(function (i) { var kp = i === 2 || i === 4; s += part('<rect x="' + (X + 24) + '" y="' + (180 + i * 20) + '" width="' + (W - 48) + '" height="16" rx="4" fill="#E8ECF4"/><rect x="' + (X + 32) + '" y="' + (185 + i * 20) + '" width="' + (250 - (i * 47) % 110) + '" height="6" rx="3" fill="#AEB9CE"/>', KP({ on: 0, off: '2@two' })); });
    s += part('<rect x="' + (X + 24) + '" y="230" width="' + (W - 48) + '" height="42" rx="8" fill="#E8ECF4"/>' + text(X + 48, 258, 'failed-payments', B), KP({ on: 2, now: ['3@failed'], wait: '@two' }));
    s += part('<rect x="' + (X + 24) + '" y="280" width="' + (W - 48) + '" height="42" rx="8" fill="#E8ECF4"/>' + text(X + 48, 308, 'payment-methods', B), KP({ on: 2, now: ['3@methods'], wait: '@two' })) + part('<rect x="' + (X + 24) + '" y="330" width="' + (W - 48) + '" height="36" rx="8" fill="#E3EFE3"/>' + text(X + 48, 355, 'The rule', B), KP({ on: 4, now: ['4@rule'], wait: '@end' })) + part('<rect x="' + (X + 24) + '" y="374" width="' + (W - 48) + '" height="40" rx="8" fill="#DCE5F4"/>' + text(X + 48, 401, 'The question', B), KP({ on: 0, now: ['4@question'] }));
    s += h.ltag('For the answer, not for the time', 772, 476, { on: 5, off: 7, now: ['5@answer'], wait: '@answer' });
    s += h.term(96, 446, w, 156, 'Terminal', { on: 6, now: ['6@measures'], wait: '@measures' }) + h.typ('tyl', 104, 512, w - 16, '$ python long_prompt.py', { on: 6, wait: '@measures' }, L(6, '@measures', 0) + 60, 45) + h.cmd(104, 546, w - 16, '9 pages   1091 tokens   read: 2.8 s', { on: 7, now: ['7@before'], wait: '@before' }) + h.cmd(104, 581, w - 16, '2 pages    297 tokens   read: 1.1 s', { on: 7, now: ['7@now'], wait: '@now' });
    s += h.note(96, 634, 'Real runs, output shortened: qwen3.5:4b on a laptop', { on: 7, wait: '@before' });
    s += v.scene(v.shade('g5u', 170, 28, .16) + v.shade('g5v', 170, 28, .16) + k.disc3('g5a', 64, { marks: 28, say: '2.8 s', sub: '9 pages' }) + k.disc3('g5b', 64, { marks: 11, say: '1.1 s', sub: '2 pages' }), { on: 7, wait: 0 }, 'g5c', [2600, '76% 72%']) + h.ltag('Fewer tokens, less to compare', X, 616, { on: 8, now: ['8@less'], wait: '@less' });
    function rest() { [['g5a', PA, 'g5u'], ['g5b', PB, 'g5v']].forEach(function (q) { v.move(q[0], false, [[0, q[1]]]); v.move(q[2], false, [[0, { x: q[1].x, y: 586 }]]); }); k.grow3('g5a', 'k', 0, 28, false); k.grow3('g5b', 'k', 0, 11, false); }
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 8].forEach(function (n) { go[n] = rest; });
    // the two clocks run with the same speed: the second one stops much earlier
    go[7] = function (mv) { rest(); if (!mv) return; [['g5a', PA, 'g5u', '@before', 28], ['g5b', PB, 'g5v', '@now', 11]].forEach(function (q) { var a = Math.max(60, L(7, q[3], 0) - 200), g = { x: q[1].x, y: 586 }, h0 = Object.assign({ o: 0 }, g); v.move(q[0], true, v.slide(q[1], a, 600, 140)); v.move(q[2], true, [[0, h0], [a + 300, h0], [a + 600, g]]); k.grow3(q[0], 'k', 0, q[4], true, a + 500, q[4] * 60); }); };
    return k.typed({ s: s, go: go }, 8);
  };

  // the row of tokens with lines from "it" to each earlier token. Widths = the shares of attention_steps.py
  function looks(y, o, x0, g, hf) { hf = hf || 1;
    var R = t.row(x0 || 150, o.L || t.TOK, g || 26), i0 = R[5], W = { card: 7, was: 1.8, declined: 3, because: 1.8 };
    return { R: R, s: R.map(function (r, i) { return part(t.tile(r.x, y, r.t, { b: i === 5, c: i === 5 ? '#5E9698' : 0 }), Object.assign({ on: 0, cls: 'keep' }, o.t && o.t(r.t, i))); }).join(''), arcs: [1, 2, 3, 4].map(function (i, n) { var r = R[i], h = (60 + (5 - i) * 34) * hf, xs = i0.x - 6, d = 'M' + xs + ',' + (y - 30) + ' C' + (xs - 10) + ',' + (y - 30 - h) + ' ' + (r.x + 20) + ',' + (y - 30 - h) + ' ' + r.x + ',' + (y - (o.w && r.t === 'card' ? 52 : 44)); return part(arrow(d, [r.x, y - 32], r.t === 'card' ? NAVY : '#8DA3C4', { a: 98, w: o.w ? W[r.t] : 2.4, k: o.w && r.t === 'card' ? 1.8 : 1 }), Object.assign({ cls: 'draw keep' }, o.a(r.t, n))); }).join('') };
  }

  // step 29: three places, and when not
  S[29] = function () {
    var pre = ['The log', 'The code of the prompt', 'The memory of your computer'].map(function (q, i) { return h.txt(152, 167 + i * 122, q, { on: 1, off: i + 2, wait: L(1, '@meet', 0) + i * 260 }, { c: 'k' }); }).join('');
    var s = pre + d.ask([
      ['The log', 'The answer starts late', 'so', 'Count the tokens', 'How long is the prompt?', 2, 2, '@late', '@look', '@prompt', NAVY],
      ['The code of the prompt', 'It joins many parts', 'so', 'Ask: does it help?', 'For each part, with this question', 3, 3, '@builds', '@does', '@question', NAVY],
      ['The memory of your computer', 'Only with a local model', 'so', 'Look at the memory', 'A long text fills the store', 4, 4, '@computer', '@long', '@fills', NAVY]], { y: 112, h: 122, w: 480 });
    s += part('<path class="rule" d="M96,492 H1184"/>', KP({ on: 5, wait: 0 })) + d.duo(96, 518, 530, 'Short prompt, fast start', 'Change nothing', { on: 5, now: ['5@short'], wait: '@short' }, '#7FA487', { wait: '@change' }) + d.duo(654, 518, 530, '100 pages', 'Search first, and send the best parts', { on: 6, now: ['6@hundred'], wait: '@hundred' }, '#C79C8C', { wait: '@search' });
    return { s: s };
  };

  // step 30: the rules
  S[30] = function () {
    return { s: d.dos([
      ['Measure first', 'Tokens, and time to the first word', 1, '@count', '@measure'], ['Send only what helps', 'Each token costs comparisons', 2, '@send', '@helps'], ['Key rule at the start or the end', 'Close to the question, and test it', 3, '@rule', '@close']],
      [['Hide a rule in the middle', 'Many models miss it there', 4, '@leave', [5, '@models']], ['Fill the model with pages', 'Only because it has room', 6, '@send', '@room'], ['Explain an answer with shares', 'Most heads are hard to read', 7, '@use', '@most']]), dy: 2 };
  };

  // step 31: the whole way, and the table of the viewer
  S[31] = function () {
    var s = '', Y = 268, A = looks(Y, { w: 1, L: t.TOK.slice(0, 6), t: function (q) { return { now: q === 'it' ? ['3@word'] : q === 'card' ? ['3@card'] : [], on: 1, wait: '@tokens' }; }, a: function (q) { return { on: 2, wait: q === 'card' ? '@most' : '@share' }; } }, 320, 12, .62);
    s += d.duo(96, Y - 47, 164, 'Prompt', '2 pages', { on: 0, now: ['1@prompt', '4@page'] }, '#8DA3C4', {}, { c: 'k' }) + h.ar('M266,268 H294', [306, 268], { on: 1, wait: '@becomes' }) + A.arcs + A.s;
    s += h.ar('M' + (A.R[5].x + 40) + ',268 H940', [952, 268], { on: 3, wait: '@model' }, GREEN) + d.duo(964, Y - 47, 220, 'Answer', 'about the card', { on: 3, now: ['3@answer', '4@word'], wait: '@answer' }, '#7FA487', {}, { c: 'k' });
    s += h.ltag('Most from the best match', 420, 336, { on: 2, off: 4, now: ['2@best'], wait: '@best' }) + h.ltag('More pages: a later first word', 420, 336, { on: 4, now: ['4@later'], wait: '@later' });
    s += h.paper(96, 400, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['1', 'Your longest prompt', 'count its tokens', 5, '@longest', '@count'], ['2', 'Take out one part', 'that does not help', 6, '@take', '@help'], ['3', 'Time to the first word', 'measure it again', 6, '@measure', '@again']].forEach(function (r, i) { var x = 128 + i * 344; s += d.num(x + 6, 504, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + h.txt(x + 34, 512, r[1], { on: r[3], wait: r[4] }, B) + h.txt(x + 34, 550, r[2], { on: r[3], wait: r[5] }, { c: 'k' }); });
    return { s: s, dy: 6 };
  };
})();
