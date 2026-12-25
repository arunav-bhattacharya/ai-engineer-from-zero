/* Steps 8 to 15: the window of four, the code, a long text, the layers above each other, the attention sinks, both kinds of layers, one fact in three places, what to do. */
(function () {
  var S = KIT.S, k = KIT, t = k.n1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, bold = t.bold, at = t.at, RED = t.RED, BRICK = t.BRICK, BLUE = t.BLUE, TEAL = t.TEAL, L = k.when, ln = t.ln, DRAW = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  var ALL = Array.from({ length: 12 }, function (_, i) { return i; }), upto = function (i) { return ALL.slice(0, i + 1); }, inW = function (i) { return upto(i).filter(function (j) { return i - j < 4; }); }, outW = function (i) { return upto(i).filter(function (j) { return i - j >= 4; }); };
  var TC = function (i) { return t.TX + i * t.TW + 32; }, ring = function (a, b, c) { return '<rect x="' + (t.TX + a * t.TW + 1) + '" y="' + (t.TY - 24) + '" width="' + ((b - a) * t.TW + 62) + '" height="48" rx="10" fill="none" stroke="' + c + '" stroke-width="3"/>'; };
  var lost = '<rect x="' + (t.TX + 2 * t.TW + 6) + '" y="' + (t.GY + 11 * t.GH + 3) + '" width="52" height="20" rx="4" fill="#F6E9E4" stroke="' + BRICK + '" stroke-width="2" stroke-dasharray="5 4"/>';

  // step 8: the same text, now with a window
  S[8] = function () {
    var s = '';
    ALL.forEach(function (i) {
      s += part(t.tok(i), KP({ on: 0 })) + part(t.rowName(i), KP({ on: 0 })) + part(t.gr(i, inW(i)), KP({ on: 0, now: ['2@itself', '3@forty'].concat(i === 11 ? ['5@last'] : []) }));
      if (outW(i).length) s += part(t.gr(i, outW(i)), KP({ on: 0, off: '2@three' })) + part(i === 11 ? t.gr(i, [0, 1, 3, 4, 5, 6, 7], 0, 1) : t.gr(i, outW(i), 0, 1), KP({ on: 2, wait: '@three' }));
      s += part(text(1138, t.GY + i * t.GH + 21, inW(i).length, { a: 'middle' }), KP({ on: 3, wait: L(3, '@that') + i * 60 }));
    });
    s += part(t.cell(11, 2, 0, 1), KP({ on: 2, off: '6@rule', wait: '@three' }));
    s += part(label(0, t.TY, 'Window: 4', null, { left: 85 }), { on: 1, now: ['1@window'], wait: '@window' }) + t.note(1138, t.GY - 10, 'Reads', { on: 3, wait: 0 }, 'middle');
    s += part(label(0, 622, '42 reads, not 78', null, { right: 1184 }), { on: 3, now: ['3@forty'], wait: '@forty' });
    s += part(ring(2, 2, BRICK), KP({ on: 4, wait: '@rule' })) + part(label(TC(2), 146, 'Rule: no dogs', [TC(2), 200]), { on: 4, now: ['4@rule', '6@rule'], wait: '@rule' });
    s += part(label(0, 146, 'Can I keep a dog?', [TC(11), 200], { right: 1160 }), { on: 4, now: ['4@question', '5@last'], wait: '@question' });
    s += part(ring(8, 11, NAVY), KP({ on: 5, wait: '@nine' }));
    s += part(lost, KP({ on: 6, wait: '@rule+450' })) + part(label(TC(2), 626, 'Outside the window', [TC(2), t.GY + 12 * t.GH + 2]), { on: 6, now: ['6@outside'], wait: '@outside' });
    return { s: s };
  };

  // step 9: the code and its real output
  S[9] = function () {
    var g1 = 742, g2 = 974, gy = 414, z = 14, s = '';
    s += part(t.sqg(g1, gy, 12, z), KP({ on: 0, now: ['1@pictures', '4@seventy'] })) + part(t.sqg(g2, gy, 12, z, 4), KP({ on: 0, now: ['1@pictures', '6@forty'] })) + t.line(g1 + 84, 618, 'No window', { on: 0 }, '', 'middle') + t.line(g2 + 84, 618, 'Window of 4', { on: 0 }, '', 'middle');
    s += k.code(85, 112, 520, 'window_attention.py', [['q, k = np.indices((n, n))', []], ['causal = k &lt;= q', ['2@first', '5@last']], ['window = causal &amp; (q - k &lt; w)', ['1@line', '3@second']]], { on: 1, wait: '@program' });
    s += t.card(85, 362, 520, 190, { on: 2, wait: '@says' }, t.GREY) + [['q', 'the token that reads', 2, '@token'], ['k', 'the token that it reads', 2, '@before'], ['w', 'the window, here 4', 3, '@window']].map(function (q, i) { return part(k.mono(112, 412 + i * 50, k.tok.n(q[0])) + text(146, 412 + i * 50, q[1]), KP({ on: q[2], wait: q[3] })); }).join('');
    s += t.paper(660, 112, 520, 256, 'Output', NAVY, { on: 4, wait: '@program' });
    [['full causal: 78 query-key pairs', 4, '@seventy', ['4@seventy']], ['x x x x x x x x x x x x', 5, '@last', ['5@twelve']], ['window 4: 42 query-key pairs', 6, '@window', ['6@forty']], ['. . . . . . . . x x x x', 6, '@last', ['6@four']]].forEach(function (q, i) { var y = 206 + i * 42; s += part(k.hi(672, y, 496) + k.mono(684, y + 8, q[0]), KP({ on: q[1], now: q[3], wait: q[2] })); });
    s += part(text(1040, 256, '12 marks', B), KP({ on: 5, wait: '@twelve' })) + part(text(1040, 340, '4 marks', B), KP({ on: 6, wait: '@four' }));
    s += t.note(85, 590, 'Real run. One pair is one read.', { on: 4, wait: '@seventy' }) + t.note(85, 618, 'The rows show what the last token reads.', { on: 5, wait: '@last' });
    return { s: s };
  };

  // step 10: a real length, bars on one scale: 640 units for 8,590,000,128 reads
  S[10] = function () {
    var X = 300, u = 640 / 8590000128, s = '', z = 17, bar = function (y, w, v, o, c) { return part('<rect class="hl" x="' + (X - 7) + '" y="' + (y - 26) + '" width="' + (w + 14) + '" height="52" rx="8"/><rect class="bar" x="' + X + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="5"/>', KP(o)) + part(text(X + w + 16, y + 8, v, B), KP({ on: o.on, wait: o.wait })); };
    s += part(t.sqg(340, 170, 12, z), KP({ on: 0, off: 2 })) + part(t.sqg(720, 170, 12, z, 4), KP({ on: 0, off: 2, now: ['1@window'] })) + t.line(340 + 6 * z, 420, '78 reads', { on: 0, off: 2 }, '', 'middle') + t.line(720 + 6 * z, 420, '42 reads', { on: 0, off: 2 }, '', 'middle') + part(label(632, 500, 'And with a real text?'), { on: 1, off: 2, now: ['1@real'], wait: '@real' });
    s += t.card(85, 112, 1097, 226, { on: 2, wait: 0 }, NAVY) + part(text(112, 156, '131,072 tokens', B) + text(300, 156, 'as long as a thick book'), KP({ on: 2, wait: '@one' }));
    s += t.line(X - 16, 218, 'Full attention', { on: 3, wait: '@full' }, '', 'end') + bar(210, 8590000128 * u, '8,590,000,128', { on: 3, now: ['3@eight'], wait: '@eight' });
    s += t.line(X - 16, 290, 'Window: 4,096', { on: 4, wait: '@window' }, '', 'end') + bar(282, 528484352 * u, '528,484,352', { on: 4, now: ['4@half'], wait: '@half' }) + part(label(0, 282, '16.3 times less work', null, { left: 600 }), { on: 5, now: ['5@sixteen'], wait: '@sixteen' });
    s += t.card(85, 370, 1097, 226, { on: 6, wait: 0 }, NAVY) + part(text(112, 414, '262,144 tokens', B) + text(300, 414, 'twice the length'), KP({ on: 6, wait: '@twice' }));
    s += t.line(X - 16, 476, 'Full attention', { on: 6, wait: '@length' }, '', 'end') + part('<path d="M' + (X + 5) + ',449 H1080 l-14,10 l14,9 l-14,10 l14,9 H' + (X + 5) + ' a5,5 0 0 1 -5,-5 V454 a5,5 0 0 1 5,-5 Z" fill="#A9B5CD"/><path d="M1096,449 H1158 V487 H1096 l-14,-9 l14,-10 l-14,-9 Z" fill="#A9B5CD"/>' + text(X + 18, 476, '34,359,869,440: 4 times the work. This bar is cut', B), KP({ on: 6, wait: '@length' }));
    s += t.line(X - 16, 548, 'Window: 4,096', { on: 6, wait: '@window' }, '', 'end') + bar(540, 1065355264 * u, '1,065,355,264', { on: 6, now: ['6@twice#2'], wait: '@only' }) + part(label(0, 540, 'About twice the work', null, { left: 600 }), { on: 6, now: ['6@twice#2'], wait: '@about' });
    s += t.note(85, 630, 'Real output of our program: reads in one layer, for one head', { on: 3, wait: '@eight' });
    return { s: s };
  };

  // step 11: a trace of the rule goes from layer to layer
  S[11] = function () {
    var X = 340, P = 40, n = 21, Y = function (l) { return 576 - l * 54; }, F = ['#C07F6E', '#CE9A8C', '#DBB5AA', '#E6CBC4', '#EEDCD7', '#F4E9E6'], s = '', l, cell = function (c, y, f, st) { return '<rect x="' + (X + c * P) + '" y="' + (y - 15) + '" width="' + (P - 6) + '" height="30" rx="5" fill="' + (f || '#fff') + '" stroke="' + (st || '#C9D1DF') + '" stroke-width="1.4"/>'; };
    var row = function (r) { var o = '', c; for (c = 0; c < n; c++) o += c === 1 + 3 * r ? '' : cell(c, Y(r)); return o; };
    var nu = function (x, o) { return part(k.halo(x, 214, 30, 14) + draw('Figure', x, 214, 1.15, Object.assign({}, t.NURSE, o)), KP({ on: 0, now: ['1@nurses'] })); };
    s += nu(130, {}) + nu(210, { flip: 1, hair: '#8A4B2E' }) + part(label(0, 262, 'The picture has a limit', null, { left: 85 }), { on: 1, now: ['1@limit'], wait: '@picture' });
    var W = [L(2, '@layer'), L(2, '@next'), L(3, '@second'), L(3, '@third'), L(5, '@travel'), L(5, '@through')], ON = [2, 2, 3, 3, 5, 5], NM = ['Text', 'Layer 1', 'Layer 2', 'Layer 3', 'Layer 4', 'Layer 5'];
    for (l = 0; l < 6; l++) {
      var bo = l < 2 ? { on: 1, wait: '@limit' } : { on: l < 4 ? 3 : 5, wait: l < 4 ? '@second' : '@travel' };
      s += part(row(l) + t.small(X - 14, Y(l) + 7, NM[l], 'end'), KP(bo));
      s += part(cell(1 + 3 * l, Y(l)), KP(Object.assign({ off: ON[l] + '@' + ['layer', 'next', 'second', 'third', 'travel', 'through'][l] }, bo))) + part('<rect class="hl" x="' + (X + (1 + 3 * l) * P - 5) + '" y="' + (Y(l) - 20) + '" width="' + (P + 4) + '" height="40" rx="8"/>' + cell(1 + 3 * l, Y(l), F[l], BRICK), KP({ on: ON[l], wait: W[l] }));
      if (l) { var a = [X + (1 + 3 * (l - 1)) * P + 30, Y(l - 1) - 15], b = [X + (1 + 3 * l) * P + 2, Y(l) + 17], d = Math.atan2(b[1] - a[1], b[0] - a[0]), q = Math.hypot(b[0] - a[0], b[1] - a[1]) - 11; s += part(arrow('M' + a[0] + ',' + a[1] + ' L' + (a[0] + q * Math.cos(d)).toFixed(1) + ',' + (a[1] + q * Math.sin(d)).toFixed(1), b, BRICK, { a: d * 180 / Math.PI }), DRAW({ on: ON[l], wait: W[l] - 100 })); }
    }
    s += part(label(X + P + 17, 624, 'Rule: no dogs', [X + P + 17, 594]), { on: 2, now: ['2@layer'], wait: '@layer' }) + part(label(X + 4 * P + 17, Y(1) - 56, 'A kind of summary', [X + 4 * P + 17, Y(1) - 18]), { on: 2, off: '3@second', now: ['2@summary'], wait: '@kind' });
    s += t.card(400, 112, 330, 118, { on: 4, now: ['4@mistral'], wait: '@model' }) + t.line(424, 156, 'Mistral 7B v0.1', { on: 4, wait: '@mistral' }, bold) + t.line(424, 194, '32 layers, window 4,096', { on: 4, wait: '@thirty' });
    s += t.card(752, 112, 430, 118, { on: 5, now: ['5@theory'], wait: 0 }) + t.line(776, 156, 'In theory, 32 layers reach back', { on: 5, wait: '@theory' }) + t.line(776, 194, '32 × 4,096 = 131,072 tokens', { on: 5, wait: '@trace' }, bold);
    s += part(label(0, 624, 'Paler: small details are lost', null, { right: 1180 }), { on: 6, now: ['6@details'], wait: '@summary' });
    return { s: s };
  };

  // step 12: the attention sinks, flat
  S[12] = function () {
    var s = '', T2 = '#5E9698';
    ALL.forEach(function (i) {
      var sk = outW(i).filter(function (j) { return j < 2; }), gh = outW(i).filter(function (j) { return j > 1 && !(i === 11 && j === 2); });
      s += part(t.tok(i), KP({ on: 0 })) + part(t.rowName(i), KP({ on: 0 })) + part(t.gr(i, inW(i)), KP({ on: 0, now: ['1@window'].concat(i === 11 ? ['7@last'] : []) })) + part(t.gr(i, gh, 0, 1), KP({ on: 0 }));
      if (sk.length) s += part(t.gr(i, sk, 0, 1), KP({ on: 0, off: '5@first' })) + part(t.gr(i, sk, T2), KP({ on: 5, wait: L(5, '@first') + 200 + i * 60 }));
      s += part(text(1138, t.GY + i * t.GH + 21, inW(i).length, { a: 'middle' }), KP({ on: 0, off: sk.length ? '5@fifty' : 99 })) + (sk.length ? part(text(1138, t.GY + i * t.GH + 21, inW(i).length + sk.length, { a: 'middle' }), KP({ on: 5, wait: '@fifty+450' })) : '');
    });
    s += part(t.cell(11, 2, 0, 1), KP({ on: 0, off: '7@rule' })) + t.note(1138, t.GY - 10, 'Reads', { on: 0 }, 'middle') + part(label(0, t.TY, 'Window: 4', null, { left: 85 }), { on: 0, now: ['1@window'] });
    s += part(label(0, 622, '42 reads', null, { right: 1184 }), { on: 0, off: '5@fifty' }) + part(label(0, 622, '57 reads', null, { right: 1184 }), { on: 5, now: ['5@fifty'], wait: '@fifty+450' });
    s += part(ring(0, 1, T2), KP({ on: 2, wait: '@first' })) + part(label(0, 146, 'Much attention', [TC(0) + 32, 200], { right: 444, from: [TC(0) + 32, 166] }), { on: 2, off: '3@attention', now: ['2@attention'], wait: '@first' }) + part(label(0, 146, 'Attention sinks', [TC(0) + 32, 200], { right: 444, from: [TC(0) + 32, 166] }), { on: 3, now: ['3@sinks', '4@tokens', '5@first'], wait: '@attention+450' });
    s += t.model(158, 352, .62, '', { on: 4, now: ['4@model', '6@model'], wait: '@drops' }) + part(t.badge(104, 440, 'bad') + text(126, 448, 'Bad'), KP({ on: 4, off: '6@keeps', wait: '@very' })) + part(t.badge(104, 440, 'ok') + text(126, 448, 'Stable'), KP({ on: 6, wait: '@stable' }));
    s += part(ring(2, 2, BRICK), KP({ on: 7, wait: '@rule' })) + part(label(0, 146, 'Rule: no dogs', [TC(2), 200], { left: 460, from: [TC(2), 166] }), { on: 7, now: ['7@rule'], wait: '@rule' });
    s += part(lost, KP({ on: 7, wait: '@rule+450' })) + part(label(TC(2), 626, 'Still not seen', [TC(2), t.GY + 12 * t.GH + 2]), { on: 7, now: ['7@still'], wait: '@still' });
    return { s: s };
  };

  // step 13: both kinds of layers, and the memory in scale: 640 units for 17,408 MiB
  S[13] = function () {
    var s = '', X = 372, P = 24, i, X0 = 372, u = 640 / 17408, fig = function (x, f, o) { return part(k.halo(x, 226, 30, 14) + draw('Figure', x, 226, 1.1, f), KP(o)); };
    s += fig(130, t.NURSE, { on: 0, now: ['1@both', '3@window'] }) + fig(270, t.DOC, { on: 0, now: ['1@both', '3@global'] }) + t.line(130, 264, 'Window', { on: 0 }, '', 'middle') + t.line(270, 264, 'Global', { on: 0 }, '', 'middle');
    s += t.line(X, 134, 'Gemma 3 4B: 34 layers', { on: 2, wait: '@gemma' }, bold);
    var W = [], G = []; for (i = 0; i < 34; i++) ((i + 1) % 6 ? W : G).push(i);
    var LB = function (list, y, h, c) { return list.map(function (j) { return '<rect x="' + (X + j * P) + '" y="' + y + '" width="18" height="' + h + '" rx="4" fill="' + c + '"/>'; }).join(''); };
    s += part(LB(W, 178, 46, '#A9B5CD'), KP({ on: 2, wait: '@thirty' })) + part(LB(G, 152, 72, '#A9B5CD'), KP({ on: 2, off: '3@five', wait: '@thirty' })) + part(LB(G, 152, 72, NAVY), KP({ on: 3, wait: '@five' }));
    s += part(label(0, 262, '29 window layers', [X + 3 * P + 9, 227], { left: X, from: [X + 3 * P + 9, 242] }), { on: 3, now: ['3@twenty'], wait: '@twenty' }) + part(label(0, 262, '5 global layers', [X + 11 * P + 9, 227], { left: X + 242, from: [X + 11 * P + 9, 242] }), { on: 3, now: ['3@five'], wait: '@five' });
    s += t.card(85, 304, 1097, 290, { on: 4, wait: 0 }) + t.line(112, 348, 'Memory of all layers for 131,072 tokens', { on: 4, wait: '@text' }, bold);
    [['Gemma 3 4B', 2676, '2,676 MiB', 4, '@two', '4@two'], ['All layers global', 17408, '17,408 MiB', 5, '@seventeen', '5@seventeen'], ['Mistral 7B v0.1', 512, '512 MiB', 6, '@half', '6@half']].forEach(function (q, j) {
      var y = 396 + j * 66, w = q[1] * u, nm = q[3] === 5 ? '@every' : q[3] === 4 ? '@layers' : '@mistral';
      s += t.line(X0 - 18, y + 8, q[0], { on: q[3], wait: nm }, '', 'end') + part('<rect class="hl" x="' + (X0 - 7) + '" y="' + (y - 25) + '" width="' + (w + 14) + '" height="50" rx="8"/><rect class="bar" x="' + X0 + '" y="' + (y - 18) + '" width="' + w + '" height="36" rx="5"/>', KP({ on: q[3], now: [q[5]], wait: q[4] })) + part(text(X0 + w + 16, y + 8, q[2], B), KP({ on: q[3], wait: q[4] }));
    });
    s += part(label(0, 528, 'No layer keeps page two', null, { left: 560 }), { on: 7, now: ['7@keeps'], wait: '@layer' }) + t.note(85, 628, 'Real output of our program, with the config values of each model', { on: 4, wait: '@two' });
    return { s: s };
  };

  // step 14: one fact in three places
  S[14] = function () {
    var C = [590, 820, 1050], s = '', y0 = 304, H = 96, nm = ['start', 'middle', 'end'];
    s += t.line(112, 156, 'One long text', { on: 0 }, bold) + part('<rect x="480" y="128" width="690" height="42" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + ln('M496,143 H1154 M496,155 H1154', '#DDE1E9', 4), KP({ on: 0 }));
    C.forEach(function (x, i) { s += part('<rect x="' + (x - 35) + '" y="122" width="70" height="54" rx="8" fill="' + NAVY + '"/><text x="' + x + '" y="157" text-anchor="middle" style="fill:#fff;font-weight:650">Fact</text>', KP({ on: 1, wait: L(1, '@fact') + i * 420 })) + t.line(x, 214, ['Start', 'Middle', 'End'][i], { on: 1, wait: L(1, '@fact') + i * 420 }, '', 'middle'); });
    s += part('<rect class="sheet" x="85" y="' + (y0 - 62) + '" width="1097" height="' + (3 * H + 24) + '" rx="12"/><path class="rule" d="M100,' + (y0 + 38) + ' H1168 M100,' + (y0 + 38 + H) + ' H1168"/>', KP({ on: 1, wait: '@places' }));
    [['Two window layers', 'very small model', 2, '@two', '3@first', ['106', '117', '1000'], [3, '@found']], ['One window, one global', 'very small model', 2, '@small', '4@second', ['1000', '1000', '1000'], [4, '@found']], ['qwen3.5:4b', '8 of 32 layers read all', 5, '@larger', '5@larger', ['Found', 'Found', 'Found'], [6, '@found']]].forEach(function (q, r) {
      var y = y0 + r * H;
      s += part('<rect class="hl" x="97" y="' + (y - 42) + '" width="360" height="74" rx="8"/>' + text(112, y - 12, q[0], B), KP({ on: q[2], now: [q[4]].concat(r === 2 ? ['6@layers'] : []), wait: q[3] })) + part(text(112, y + 19, q[1]), KP({ on: r === 2 ? 6 : q[2], wait: r === 2 ? '@eight' : q[3] }));
      q[5].forEach(function (v, c) { var ok = +v !== 106 && +v !== 117; s += part('<rect class="hl' + (ok ? '' : ' hbad') + '" x="' + (C[c] - 110) + '" y="' + (y - 34) + '" width="220" height="60" rx="8"/>' + t.badge(C[c] - 88, y - 4, ok ? 'ok' : 'bad') + text(C[c] - 66, y + 4, r === 2 ? v : v.replace('1000', '1,000') + ' of 1,000'), KP({ on: q[6][0], now: [q[6][0] + q[6][1]], wait: L(q[6][0], q[6][1]) + c * 300 })); });
    });
    s += t.note(85, 586, 'Real runs on our computer. A guess is right in about 100 of 1,000 tests.', { on: 3, wait: '@found' }) + t.note(85, 614, "qwen3.5:4b read Nina's contract with 28,000 tokens, one time for each place.", { on: 5, wait: '@contract' });
    return { s: s };
  };

  // step 15: what to do now
  S[15] = function () {
    var s = t.paper(660, 112, 522, 176, 'Model card', '#8793AC', { on: 0, now: ['1@number'] }) + t.row(660, 212, 522, 'Goes in', 'up to 32,000 tokens', { on: 0, now: ['1@goes'] }) + t.row(660, 256, 522, 'What it finds', 'not on the card', { on: 1, now: ['1@finds'], wait: '@finds' }, 1), W = 540, box = function (i, h, y, o) { return t.card(85, y, W, h, o) + part('<circle cx="122" cy="' + (y + 36) + '" r="17" fill="#E6ECF6" stroke="' + NAVY + '" stroke-width="1.6"/>' + text(122, y + 44, i, { a: 'middle', s: bold }), KP({ on: o.on, wait: o.wait })); };
    s += box(1, 158, 112, { on: 2, now: ['2@config'], wait: '@open' }) + t.line(156, 156, 'Open the config file', { on: 2, wait: '@config' }, bold) + part(k.mono(156, 194, 'sliding_window'), KP({ on: 2, wait: '@model' })) + part(k.mono(156, 230, 'layer_types'), KP({ on: 2, wait: '@model' })) + part(text(604, 230, 'Count the global ones', { a: 'end' }), KP({ on: 2, wait: '@count' }));
    s += box(2, 178, 292, { on: 3, now: ['3@fact'], wait: '@take' }) + t.line(156, 336, 'One fact in three places', { on: 3, wait: '@fact' }, bold) + part('<rect x="156" y="368" width="440" height="34" rx="7" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 3, wait: '@longest' })) + [['Start', 186, '@start'], ['Middle', 376, '@middle'], ['End', 566, '@end']].map(function (q) { return part('<rect x="' + (q[1] - 17) + '" y="362" width="34" height="46" rx="6" fill="' + NAVY + '"/>' + text(q[1], 442, q[0], { a: 'middle' }), KP({ on: 3, wait: q[2] })); }).join('');
    s += box(3, 72, 492, { on: 4, now: ['4@ask'], wait: 0 }) + t.line(156, 536, 'Ask for the fact each time', { on: 4, wait: '@fact' }, bold);
    var f = function (x, w, now, o, tx) { return part(k.halo(x, 500, 46, 22) + draw('Figure', x, 500, 1.75, w), KP(Object.assign({ now: [now] }, o))) + part(label(x, 556, tx), Object.assign({ now: [now] }, o)); };
    s += f(790, t.NURSE, '5@cheap', { on: 5, wait: 0 }, 'Window: cheap') + f(1050, t.DOC, '5@read', { on: 5, wait: '@one' }, 'Global: page two') + part(t.pg(1096, 392, 44, 58, '2', BRICK, '#FBF1ED'), KP({ on: 5, wait: '@page' })) + part('<g transform="translate(838 396) scale(1.5)">' + PRO.clipFace(0, 0, 1) + '</g>', KP({ on: 5, wait: '@long' }));
    return { s: s };
  };
})();
