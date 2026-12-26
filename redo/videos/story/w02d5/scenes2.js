/* Steps 10 to 17: only back, heads and layers, the work, the store, the shorter prompt, where, rules, the whole */
(function () {
  var k = KIT, S = k.S, t = k.t5, h = k.work, d = k.dn, KP = h.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650', G = t.G, ORD = ['Baker', 'Plumber', 'Teacher', 'Nurse'], eas = 'cubic-bezier(.4,0,.3,1)';

  // step 11: the table of the program
  S[11] = function () {
    var s = '', M = [['The', 1], ['card', .86, .14], ['was', .5, .28, .22], ['declined', .33, .15, .31, .22], ['because', .21, .17, .22, .14, .26], ['it', .1, .06, .08, .03, .17, .55]], X = 262, w = 152, Y = function (i) { return 214 + i * 56; }, z = L(3, '@zero', 0);
    s += part('<rect class="sheet" x="96" y="112" width="1094" height="446" rx="12"/><path class="rule" d="M116,172 H1170"/>', KP({ on: 0 })) + M.map(function (r, i) { return part(text(X + i * w + w / 2, 152, r[0], { a: 'middle', s: bold }), KP({ on: 0 })) + part('<rect class="hl" x="108" y="' + (Y(i) - 25) + '" width="1070" height="50" rx="8"/>' + text(124, Y(i) + 8.2, r[0], { s: bold }), KP({ on: 0, now: i === 5 ? ['1@word'] : i === 3 ? ['2@row'] : [] })); }).join('');
    s += M.map(function (r, i) { return [0, 1, 2, 3, 4, 5].map(function (j) { var cx = X + j * w + w / 2, cy = Y(i), v = r[j + 1]; return j <= i ? part('<rect x="' + (cx - 46) + '" y="' + (cy - 19) + '" width="92" height="38" rx="7" fill="#8DA3C4" fill-opacity="' + (.2 + .6 * v) + '"/>' + text(cx, cy + 8.2, v.toFixed(2), { a: 'middle' }), KP(i === 5 ? { on: 1, wait: L(1, '@shares', 0) + j * 120 } : { on: 2, wait: L(2, '@row', 0) + j * 120 })) : part('<rect x="' + (cx - 46) + '" y="' + (cy - 19) + '" width="92" height="38" rx="7" fill="#EEF0F4"/>' + text(cx, cy + 8.2, '0.00', { a: 'middle', s: 'fill:#5E6B85' }), KP({ on: 3, wait: z + j * 60 })) + part('<rect x="' + (cx - 47) + '" y="' + (cy - 20) + '" width="94" height="40" rx="7" fill="#5A6884"/>', KP({ on: 5, wait: L(5, '@covers', 0) + j * 60 })); }).join(''); }).join('');
    s += h.ltag('Row: the token that looks', 96, 598, { on: 2, off: 4, now: ['2@row'], wait: '@row' }) + h.ltag('Zero: a later token', 430, 598, { on: 3, off: 4, now: ['3@zero'], wait: '@zero' }) + h.ltag('The next words do not exist yet', 96, 598, { on: 4, off: 5, now: ['4@exist'], wait: '@next' }) + h.ltag('Causal mask: covers the later tokens', 96, 598, { on: 5, now: ['5@causal'], wait: '@causal' });
    s += part(text(1184, 606, 'An example with random numbers', { a: 'end', c: 'k' }), KP({ on: 1, wait: '@shares' }));
    return { s: s };
  };

  // step 12: heads and layers
  S[12] = function () {
    var s = '', col = ['#8DA3C4', '#C07F6E', '#93AB90', '#A394B8', '#5E9698'], g = function (i, x, y, m, z, o) { return part('<rect class="hl" x="' + (x - 10) + '" y="' + (y - 10) + '" width="' + (m * z + 18) + '" height="' + (m * z + 18) + '" rx="10"/><rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (m * z + 10) + '" height="' + (m * z + 10) + '" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.2"/>' + t.tri(x, y, m, z, col[i]), Object.assign({ cls: 'keep' }, o)); }, X = 706, W = 484, ly = function (i) { return 474 - i * 128; };
    s += g(0, 102, 150, 6, 16, { on: 0, now: ['1@round'] }) + [1, 2, 3].map(function (i) { return g(i, 102 + i * 124, 150, 6, 16, { on: 2, now: ['3@each'], wait: L(2, '@side', 0) + (i - 1) * 260 }); }).join('') + part(k.dots(616, 198), { on: 2, cls: 'keep', wait: '@side+900' });
    s += part(label(0, 304, 'One round', null, { left: 96 }), { on: 0, off: 2, now: ['1@round'] }) + part(label(0, 304, 'Heads', null, { left: 96 }), { on: 2, now: ['2@head', '3@head'], wait: '@head' }) + part(label(0, 304, 'Each one looks for something else', null, { left: 220 }), { on: 3, now: ['3@something'], wait: '@something' });
    s += part(k.paper(96, 370, 420, 130, 'GPT-3', '#8793AC'), { on: 4, cls: 'keep', wait: '@older' }) + part(k.hi(108, 466, 396) + text(124, 474.2, '96 heads in each layer'), { on: 4, now: ['4@ninety'], cls: 'keep', wait: '@ninety' });
    s += [0, 1, 2].map(function (i) { var y = ly(i), o = i === 0 ? { on: 4, wait: '@layer' } : i === 1 ? { on: 5, wait: '@next' } : { on: 6, wait: '@dozens' }; return part('<rect class="hl" x="' + (X - 5) + '" y="' + (y - 5) + '" width="' + (W + 10) + '" height="94" rx="13"/><rect x="' + X + '" y="' + y + '" width="' + W + '" height="84" rx="14" class="sheet"/>' + text(X + 24, y + 50, 'Layer ' + (i + 1)) + [0, 1, 2, 3, 4].map(function (j) { return '<g transform="translate(' + (X + 150 + j * 58) + ' ' + (y + 20) + ')">' + t.tri(0, 0, 4, 11, col[j]) + '</g>'; }).join('') + k.dots(X + 454, y + 42), { on: o.on, now: i === 1 ? ['5@next'] : [], cls: 'keep', wait: o.wait }) + (i ? part(arrow('M' + (X + W / 2) + ',' + (y + 124) + ' V' + (y + 102), [X + W / 2, y + 90], NAVY, { a: -90 }) + text(X + W / 2 + 18, y + 114, 'new numbers'), { on: o.on, cls: 'draw keep', wait: o.wait }) : ''); }).join('');
    s += part('<path d="M' + (X + W / 2) + ',200 V178 M' + (X + W / 2) + ',164 V158 M' + (X + W / 2) + ',146 V140" stroke="' + NAVY + '" stroke-width="2.4"/>', { on: 6, cls: 'keep', wait: '@dozens+500' }) + part(label(X + W / 2, 124, 'Dozens of layers'), { on: 6, now: ['6@dozens'], wait: '@dozens' });
    return { s: s };
  };

  function tria(x, y, z, c) { return '<path d="M' + x + ',' + y + ' V' + (y + z) + ' H' + (x + z) + ' Z" fill="' + c + '" stroke="' + NAVY + '" stroke-width="1.6" stroke-linejoin="round"/>'; }

  // step 13: the square growth
  S[13] = function () {
    var v = k.studio, PA = { x: 748, y: 296, ry: -26, rx: 3 }, PB = { x: 1048, y: 236, ry: -26, rx: 3 }, s = '', T = t.TOK.slice(0, 6), z = 36, gr = function (x, y, m, wt, on) { var q = '', i, j; for (i = 0; i < m; i++) { q += h.txt(x - 12, y + i * z + 25, T[i], { on: on ? on : 0, wait: 0 }, { a: 'end' }); for (j = 0; j < m; j++) q += part('<rect x="' + (x + j * z) + '" y="' + (y + i * z) + '" width="' + (z - 3) + '" height="' + (z - 3) + '" rx="5" fill="' + (j <= i ? '#8DA3C4' : '#F1F3F7') + '"/>', KP(j <= i ? { on: wt(i)[0], wait: wt(i)[1] } : { on: on ? on : 0, wait: 0 })); } return q; };
    s += gr(160, 150, 3, function (i) { return [2, ['@one', '@two', '@three#2'][i]]; }) + h.tag('3 tokens', 190, 412, { on: 0, now: ['1@token', '2@tokens'] }) + h.tag('6 scores', 190, 466, { on: 2, now: ['2@six'], wait: '@six' });
    s += h.txt(330, 188, 'One score for each pair:', { on: 1, off: '2@then', wait: '@compares' }, B) + h.txt(330, 226, 'with each token before it', { on: 1, off: '2@then', wait: '@before' }) + h.txt(330, 262, 'and with itself', { on: 1, off: '2@then', wait: '@itself' });
    s += gr(396, 150, 6, function (i) { return [3, L(3, '@tokens', 0) + i * 160]; }, 3) + h.tag('6 tokens', 480, 412, { on: 3, now: ['3@tokens'], wait: 0 }) + h.tag('21 scores', 480, 466, { on: 3, now: ['3@twenty'], wait: '@twenty' });
    s += part('<path class="rule" d="M650,120 V590"/>', KP({ on: 4, wait: 0 })) + v.scene(v.shade('g3u', 150, 30, .16) + k.disc3('g3a', 58, { n: 14 }), { on: 4, wait: 0 }, 'g3c', [2600, '58% 40%']) + h.ltag('1,000 tokens', 690, 412, { on: 4, now: ['4@tokens'], wait: '@thousand' }) + h.ltag('About 500,000', 690, 466, { on: 4, now: ['4@half'], wait: '@half' });
    s += v.scene(v.shade('g3v', 270, 44, .16) + k.disc3('g3b', 118, { n: 28 }), { on: 5, wait: 0 }, 'g3d', [2600, '80% 36%']) + h.ltag('2,000 tokens', 930, 412, { on: 5, now: ['5@tokens'], wait: '@two' }) + h.ltag('About 2 million', 930, 466, { on: 5, now: ['5@million'], wait: '@million' });
    s += h.ltag('Twice the text: up to 4 times the work', 96, 560, { on: 4, now: ['4@four'], wait: '@four' }) + h.ltag('Slow', 690, 560, { on: 6, now: ['6@slow'], wait: '@slow' }) + h.ltag('Each model has a limit', 790, 560, { on: 6, now: ['6@limit'], wait: '@limit' });
    // twice as many words on the edge: four times as many lines
    function rest(n) { v.move('g3a', false, [[0, PA]]); v.move('g3u', false, [[0, { x: PA.x, y: 372 }]]); v.move('g3b', false, [[0, PB]]); v.move('g3v', false, [[0, { x: PB.x, y: 374 }]]); k.grow3('g3a', 'l', 1, 14, false); k.grow3('g3b', 'l', 1, 28, false); }
    var go = {}; [0, 1, 2, 3, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[4] = function (mv) { rest(4); if (!mv) return; var a = Math.max(200, L(4, '@thousand', 0) - 300); v.move('g3a', true, v.slide(PA, a, 700, 160)); v.move('g3u', true, [[0, { x: PA.x, y: 372, o: 0 }], [a + 400, { x: PA.x, y: 372, o: 0 }], [a + 700, { x: PA.x, y: 372 }]]); k.grow3('g3a', 'l', 1, 14, true, a + 700, 900); };
    go[5] = function (mv) { rest(5); if (!mv) return; var a = Math.max(100, L(5, '@two', 0) - 300); v.move('g3b', true, v.slide(PB, a, 700, 160)); v.move('g3v', true, [[0, { x: PB.x, y: 374, o: 0 }], [a + 400, { x: PB.x, y: 374, o: 0 }], [a + 700, { x: PB.x, y: 374 }]]); k.grow3('g3b', 'l', 1, 28, true, a + 700, 1900); };
    return { s: s, go: go };
  };

  // step 14: the store, and the first word
  S[14] = function () {
    var s = '', T = ['can', 'I', 'do', 'now?', 'You'], w = 176, cx = function (i) { return 286 + i * w; }, y0 = 176, bw = [30, 30, 30, 30, 30];
    s += h.txt(cx(0) - 65, 128, 'The prompt', { on: 0 }, B) + h.txt(cx(4) - 65, 128, 'The answer', { on: 1, wait: '@first' }, B) + T.map(function (q, i) { return part(t.tile(cx(i), y0, q, { w: 130, b: i === 4, c: i === 4 ? '#5E9698' : 0 }), KP(i === 4 ? { on: 1, now: ['1@word', '4@word'], wait: '@first' } : { on: 0 })); }).join('');
    s += part('<rect class="hl" x="190" y="212" width="724" height="214" rx="16"/><rect x="196" y="218" width="712" height="202" rx="16" class="sheet"/>', KP({ on: 4, now: ['4@saves', '5@store'], wait: '@saves' }));
    s += ['Key', 'Value'].map(function (q, r) { var y = 268 + r * 100; return part(text(96, y + 8.2, q, B), KP({ on: 2, wait: r ? '@value' : '@key' })) + T.map(function (_, i) { return part('<g transform="translate(' + (cx(i) - 60) + ' ' + y + ') scale(.9)">' + t.strip(8, 0, 118, 2 + i * 2 + r) + '</g>', KP({ on: i === 4 ? 4 : 2, now: i === 4 ? ['4@own'] : [], wait: i === 4 ? '@own' : L(2, r ? '@value' : '@key', 0) + i * 90 })); }).join(''); }).join('');
    s += h.ltag('These do not change', 196, 470, { on: 3, off: 5, now: ['3@change'], wait: '@change' }) + h.ltag('KV cache', 196, 470, { on: 5, now: ['5@kv'], wait: '@store' }) + h.txt(334, 478, 'K = key, V = value', { on: 5, wait: '@key' });
    s += part('<rect x="196" y="520" width="520" height="44" rx="8" fill="' + NAVY + '"/>' + text(456, 549, 'Reads the full prompt', { a: 'middle', s: 'fill:#fff;font-weight:650' }), KP({ on: 6, wait: '@waits' })) + h.txt(96, 550, 'Time', { on: 6, wait: '@waits' }, B) + bw.map(function (v, i) { return part('<rect x="' + (726 + i * 40) + '" y="520" width="' + v + '" height="44" rx="6" fill="#5E9698"/>', KP({ on: 6, wait: L(6, i ? '@next' : '@waits', i ? 0 : 500) + i * 150 })); }).join('') + h.txt(946, 550, 'one block = one word', { on: 6, wait: '@next' });
    s += h.ltag('First word: late', 196, 612, { on: 6, now: ['6@first'], wait: '@first' }) + h.ltag('Next words: faster', 726, 612, { on: 6, now: ['6@next'], wait: '@next' }) + h.ltag('More tokens, more memory', 640, 470, { on: 7, now: ['7@memory'], wait: '@memory' });
    return { s: s };
  };

  // step 15: two pages for nine
  S[15] = function () {
    var v = k.studio, PA = { x: 856, y: 511, ry: -24, rx: 3 }, PB = { x: 1076, y: 511, ry: -24, rx: 3 }, s = '', w = 640, X = 772, W = 412, y = function (i) { return 180 + i * 33; }, C = [['', 'rule = "End each answer with: Case 4471."', { on: 0 }], ['del', 'pages = load_all("help")  # 9 pages', { on: 2, now: ['2@selects'], wait: '@selects' }], ['add', 'pages = load("help", ["failed-payments",', { on: 2, now: ['3@failed'], wait: '@two' }], ['add', '                      "payment-methods"])', { on: 2, now: ['3@methods'], wait: '@two' }], ['del', 'parts = pages[:4] + [rule] + pages[4:]', { on: 4, now: ['4@rule'], wait: '@rule' }], ['add', 'parts = pages + [rule]', { on: 4, now: ['4@end'], wait: '@end' }], ['', 'prompt = "\\n\\n".join(parts + [question])', { on: 0 }]];
    s += h.ide(96, 112, w, 316, 'prompt.py', { on: 0, now: [] });
    C.forEach(function (c, i) { if (c[0] === 'del') { var o = c[2].on; s += h.src(104, y(i), w - 16, i + 1, c[1], { on: 0, off: o + c[2].wait }); } s += h.src(104, y(i), w - 16, i + 1, c[1], c[2], c[0] || undefined); });
    s += h.paper(X, 112, W, 316, 'The prompt', NAVY, { on: 0, now: ['1@pages'] });
    [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(function (i) { var kp = i === 2 || i === 4; s += part('<rect x="' + (X + 24) + '" y="' + (180 + i * 20) + '" width="' + (W - 48) + '" height="16" rx="4" fill="#E8ECF4"/><rect x="' + (X + 32) + '" y="' + (185 + i * 20) + '" width="' + (250 - (i * 47) % 110) + '" height="6" rx="3" fill="#AEB9CE"/>', KP({ on: 0, off: '2@two' })); });
    s += part('<rect x="' + (X + 24) + '" y="230" width="' + (W - 48) + '" height="42" rx="8" fill="#E8ECF4"/>' + text(X + 48, 258, 'failed-payments', B), KP({ on: 2, now: ['3@failed'], wait: '@two' }));
    s += part('<rect x="' + (X + 24) + '" y="280" width="' + (W - 48) + '" height="42" rx="8" fill="#E8ECF4"/>' + text(X + 48, 308, 'payment-methods', B), KP({ on: 2, now: ['3@methods'], wait: '@two' })) + part('<rect x="' + (X + 24) + '" y="330" width="' + (W - 48) + '" height="36" rx="8" fill="#E3EFE3"/>' + text(X + 48, 355, 'The rule', B), KP({ on: 4, now: ['4@rule'], wait: '@end' })) + part('<rect x="' + (X + 24) + '" y="374" width="' + (W - 48) + '" height="40" rx="8" fill="#DCE5F4"/>' + text(X + 48, 401, 'The question', B), KP({ on: 0, now: ['4@question'] }));
    s += h.term(96, 456, w, 134, 'Terminal', { on: 5, now: ['5@measures'], wait: '@measures' }) + h.cmd(104, 516, w - 16, '$ python long_prompt.py', { on: 5, wait: '@measures' }) + h.cmd(104, 544, w - 16, '9 pages   1091 tokens   read: 2.8 s', { on: 6, now: ['6@before'], wait: '@before' }) + h.cmd(104, 572, w - 16, '2 pages    297 tokens   read: 1.1 s', { on: 6, now: ['6@now'], wait: '@now' });
    s += h.note(96, 622, 'Real runs, output shortened: qwen3.5:4b on a laptop', { on: 6, wait: '@before' });
    s += v.scene(v.shade('g5u', 170, 28, .16) + v.shade('g5v', 170, 28, .16) + k.disc3('g5a', 64, { marks: 28, say: '2.8 s', sub: '9 pages' }) + k.disc3('g5b', 64, { marks: 11, say: '1.1 s', sub: '2 pages' }), { on: 6, wait: 0 }, 'g5c', [2600, '76% 72%']) + h.ltag('Fewer tokens, less to compare', X, 616, { on: 7, now: ['7@less'], wait: '@less' });
    function rest() { [['g5a', PA, 'g5u'], ['g5b', PB, 'g5v']].forEach(function (q) { v.move(q[0], false, [[0, q[1]]]); v.move(q[2], false, [[0, { x: q[1].x, y: 586 }]]); }); k.grow3('g5a', 'k', 0, 28, false); k.grow3('g5b', 'k', 0, 11, false); }
    var go = {}; [0, 1, 2, 3, 4, 5, 7].forEach(function (n) { go[n] = rest; });
    // the two clocks run with the same speed: the second one stops much earlier
    go[6] = function (mv) { rest(); if (!mv) return; [['g5a', PA, 'g5u', '@before', 28], ['g5b', PB, 'g5v', '@now', 11]].forEach(function (q) { var a = Math.max(60, L(6, q[3], 0) - 200), g = { x: q[1].x, y: 586 }, h0 = Object.assign({ o: 0 }, g); v.move(q[0], true, v.slide(q[1], a, 600, 140)); v.move(q[2], true, [[0, h0], [a + 300, h0], [a + 600, g]]); k.grow3(q[0], 'k', 0, q[4], true, a + 500, q[4] * 60); }); };
    return { s: s, go: go };
  };

  // the row of tokens with lines from "it" to each earlier token. Widths = the shares of toy_attention.py
  function looks(y, o, x0, g, hf) { hf = hf || 1;
    var R = t.row(x0 || 150, o.L || t.TOK, g || 26), i0 = R[5], W = { card: 7, was: 1.8, declined: 3, because: 1.8 };
    return { R: R, s: R.map(function (r, i) { return part(t.tile(r.x, y, r.t, { b: i === 5, c: i === 5 ? '#5E9698' : 0 }), Object.assign({ on: 0, cls: 'keep' }, o.t && o.t(r.t, i))); }).join(''), arcs: [1, 2, 3, 4].map(function (i, n) { var r = R[i], h = (60 + (5 - i) * 34) * hf, xs = i0.x - 6, d = 'M' + xs + ',' + (y - 30) + ' C' + (xs - 10) + ',' + (y - 30 - h) + ' ' + (r.x + 20) + ',' + (y - 30 - h) + ' ' + r.x + ',' + (y - (o.w && r.t === 'card' ? 52 : 44)); return part(arrow(d, [r.x, y - 32], r.t === 'card' ? NAVY : '#8DA3C4', { a: 98, w: o.w ? W[r.t] : 2.4, k: o.w && r.t === 'card' ? 1.8 : 1 }), Object.assign({ cls: 'draw keep' }, o.a(r.t, n))); }).join('') };
  }

  // step 16: three places, and when not
  S[16] = function () {
    var pre = ['The log', 'The code of the prompt', 'The memory of your computer'].map(function (q, i) { return h.txt(152, 167 + i * 122, q, { on: 1, off: i + 2, wait: L(1, '@meet', 0) + i * 260 }, { c: 'k' }); }).join('');
    var s = pre + d.ask([
      ['The log', 'The answer starts late', 'so', 'Count the tokens', 'How long is the prompt?', 2, 2, '@late', '@look', '@prompt', NAVY],
      ['The code of the prompt', 'It joins many parts', 'so', 'Ask: does it help?', 'For each part, with this question', 3, 3, '@builds', '@does', '@question', NAVY],
      ['The memory of your computer', 'Only with a local model', 'so', 'Look at the memory', 'A long text fills the store', 4, 4, '@computer', '@long', '@fills', NAVY]], { y: 112, h: 122, w: 480 });
    s += part('<path class="rule" d="M96,492 H1184"/>', KP({ on: 5, wait: 0 })) + d.duo(96, 518, 530, 'Short prompt, fast start', 'Change nothing', { on: 5, now: ['5@short'], wait: '@short' }, '#7FA487', { wait: '@change' }) + d.duo(654, 518, 530, '100 pages', 'Search first, and send the best parts', { on: 6, now: ['6@hundred'], wait: '@hundred' }, '#C79C8C', { wait: '@search' });
    return { s: s };
  };

  // step 17: the rules
  S[17] = function () {
    return { s: d.dos([
      ['Measure first', 'Tokens, and time to the first word', 1, '@count', '@measure'], ['Send only what helps', 'Each token costs comparisons', 2, '@send', '@helps'], ['Key rule at the start or the end', 'Close to the question, and test it', 3, '@rule', '@close']],
      [['Hide a rule in the middle', 'It shares 100% with all tokens', 4, '@leave', [5, '@shares']], ['Fill the model with pages', 'Only because it has room', 6, '@send', '@room'], ['Explain an answer with shares', 'Most heads are hard to read', 7, '@use', '@most']]), dy: 2 };
  };

  // step 18: the whole way, and the table of the viewer
  S[18] = function () {
    var s = '', Y = 268, A = looks(Y, { w: 1, L: t.TOK.slice(0, 6), t: function (q) { return { now: q === 'it' ? ['3@word'] : q === 'card' ? ['3@card'] : [], on: 1, wait: '@tokens' }; }, a: function (q) { return { on: 2, wait: q === 'card' ? '@most' : '@share' }; } }, 320, 12, .62);
    s += d.duo(96, Y - 47, 164, 'Prompt', '2 pages', { on: 0, now: ['1@prompt', '4@page'] }, '#8DA3C4', {}, { c: 'k' }) + h.ar('M266,268 H294', [306, 268], { on: 1, wait: '@becomes' }) + A.arcs + A.s;
    s += h.ar('M' + (A.R[5].x + 40) + ',268 H940', [952, 268], { on: 3, wait: '@model' }, GREEN) + d.duo(964, Y - 47, 220, 'Answer', 'about the card', { on: 3, now: ['3@answer', '4@word'], wait: '@answer' }, '#7FA487', {}, { c: 'k' });
    s += h.ltag('Most from the best match', 420, 336, { on: 2, off: 4, now: ['2@best'], wait: '@best' }) + h.ltag('More pages: a later first word', 420, 336, { on: 4, now: ['4@later'], wait: '@later' });
    s += h.paper(96, 400, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['1', 'Your longest prompt', 'count its tokens', 5, '@longest', '@count'], ['2', 'Take out one part', 'that does not help', 6, '@take', '@help'], ['3', 'Time to the first word', 'measure it again', 6, '@measure', '@again']].forEach(function (r, i) { var x = 128 + i * 344; s += d.num(x + 6, 504, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + h.txt(x + 34, 512, r[1], { on: r[3], wait: r[4] }, B) + h.txt(x + 34, 550, r[2], { on: r[3], wait: r[5] }, { c: 'k' }); });
    return { s: s, dy: 6 };
  };
})();
