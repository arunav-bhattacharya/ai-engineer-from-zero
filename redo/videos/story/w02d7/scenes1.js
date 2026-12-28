/* Steps 1 to 8: three tickets, the path with its five stops, one step for each stop, the table of the tickets, the first ticket */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var mix = t.mix;
  var CLS = ['#DCE5F4', '#8DA3C4'], SAND = ['#F0EDE6', '#C9C2B4'], GRN = ['#E3EFE3', '#7FA487'], EDGE = '#8DA3C4', SENT = ['Your', 'bill', 'is', 'due', 'on', 'Friday', '.'];

  // step 2: the board of tickets, and the log without an error
  S[2] = function () {
    var s = '', X = 270, W = 914;
    s += w.who('Helen', 158, 430, 1.6, { on: 0, now: ['1@helen', '5@she'] });
    [['Hindi: 4x the cost', 41, 'Same question, 4x price', '@one', 'billing'], ['A rule gets lost', 42, '“You get a refund”', '@two', 'agent'], ['Two answers', 43, '“Yes.” and then “No.”', '@three', 'customer']].forEach(function (q, i) {
      var x = X + i * 310, o = { on: 2, now: ['3' + q[3]], wait: i * 220 }; s += w.issue(x, 104, 294, 236, q[0], q[1], i ? o : Object.assign({}, o, { on: 0, wait: 0 }), { repo: 'pay-bot / support', by: 'today' }) + w.comment(x + 10, 240, 274, q[4], [[q[2]]], i ? Object.assign({}, o, { now: [] }) : { on: 1, now: [], wait: '@support' });
    });
    s += w.term(X, 396, W, 190, 'Log of the bot', { on: 1, now: ['4@log'], wait: '@support' }) + ['turn=1   status=200  in=560   out=250', 'turn=2   status=200  in=870   out=250', 'turn=3   status=200  in=1180  out=250'].map(function (h, i) { return w.cmd(X + 12, 468 + i * 40, W - 24, nb(h), { on: 1, now: [], wait: L(1, '@support') + 300 + i * 200 }); }).join('') + part(label(0, 468, 'No error', null, { right: 1160 }), { on: 5, now: ['5@error', '5@none'], wait: '@error' });
    return { s: s, dy: 6 };
  };

  // step 3: the path
  S[3] = function () {
    var s = '', Y = 262, v = k.studio, YC = Y + 48, WD = ['@tokens', '@window', '@attention', '@scores', '@pick'], w3 = L(3, '@together', 0);
    s += w.block(96, 132, 192, 56, 'Prompt', SAND[0], SAND[1], { on: 0, now: ['1@prompt'] }, 'prompt') + w.block(992, 132, 192, 56, 'Reply', GRN[0], GRN[1], { on: 1, now: ['1@reply'], wait: '@reply' }, 'answer');
    s += w.ar('M192,198 V240', [192, 252], { on: 1, wait: '@path' }, NAVY, { a: 90 }) + w.ar('M1088,252 V212', [1088, 200], { on: 2, wait: '@pick' }, GREEN, { a: -90 });
    s += v.scene(v.shade('g3s', 1160, 60, .1) + t.stops3('g3p') + v.solid('g3t', 'token', 86, 40, 'blue', { d: 20, fs: 21, r: 12 }), { on: 0 }, 'g3', [2600, '50% 30%']);
    s += w.ar('M1088,366 C1088,450 1000,440 900,440 L600,440 C480,440 416,450 416,376', [416, 364], { on: 3, now: [], wait: '@together' }, NAVY, { a: -90 }) + part(text(752, 408, 'The next token takes the same path', { a: 'middle' }), KP({ on: 3, wait: '@together' }));
    s += w.win(96, 492, 1088, 112, 'The question of Helen', 'chat', { on: 4, now: [], wait: 0 }) + part(text(120, 578, 'Which stop does the ticket belong to?', B), KP({ on: 5, now: ['5@asks', '5@stop'], wait: '@asks' })) + w.txt(1160, 578, 'Each stop: its own fault', { on: 4, now: ['4@fault'], wait: '@fault' }, { a: 'end' });
    var run = function () { var a = w3 + 300, R0 = { x: 1088, y: 392, z: 30, rx: -10 }, R1 = { x: 960, y: 440, z: 30, rx: -10 }, R2 = { x: 540, y: 440, z: 30, rx: -10 }, R3 = { x: 416, y: 400, z: 30, rx: -10 }; return [[0, mix(R0, { o: 0 })], [a, mix(R0, { o: 0 })], [a + 160, R0, 'ease-in'], [a + 520, R1], [a + 1500, R2, 'linear'], [a + 1900, R3, 'ease-out'], [a + 2300, mix(R3, { y: 360, s: .6, o: 0 })]]; };
    return { s: s, go: t.act(5, [{ id: 'g3s', at: function () { return { x: 640, y: YC + 62, z: -120 }; } }, { id: 'g3t', at: function () { return 0; }, m: { 3: run } }].concat(WD.map(function (q, i) { var p = t.stopAt(i, YC); return { id: 'g3p' + i, at: function () { return p; }, m: { 1: function () { return v.drop(p, L(1, '@path', 0) + i * 200, 620, 130); }, 2: function () { return t.hop(p, L(2, q, 100)); } } }; }))) };
  };

  // step 4: seven tokens
  S[4] = function () {
    var s = '', W = k.words(383, 380, SENT, { gap: 14 });
    s += w.win(96, 108, 1088, 116, 'One sentence of the bot', 'chat', { on: 0, now: ['1@sentence'] }) + w.txt(120, 196, 'Your bill is due on Friday.', { on: 0, now: ['1@bill'] });
    s += w.ar('M640,236 V268', [640, 280], { on: 2, wait: '@tokenizer' }, NAVY, { a: 90 }) + w.block(520, 288, 240, 52, 'Tokenizer', CLS[0], CLS[1], { on: 2, now: ['2@tokenizer'], wait: '@tokenizer' }, 'tokenizer');
    s += W.map(function (q, i) { return part(q.s, KP({ on: 2, now: ['3@tokens'], wait: L(2, '@cuts') + i * 160 })); }).join('') + part(label(0, 380, '7 tokens', null, { left: 924 }), { on: 3, now: ['3@seven'], wait: '@seven' });
    s += t.duo(96, 486, 532, 'The price', 'A provider counts tokens', { on: 4, now: ['4@price'], wait: '@provider' }, NAVY, 0, { on: 4, wait: '@counts' }) + t.duo(652, 486, 532, 'The window', 'It holds a number of tokens', { on: 4, now: ['4@window'], wait: '@window' }, NAVY, 0, { on: 4, wait: '@counts#2' });
    s += w.txt(96, 624, 'More pieces for the same text: a higher price', { on: 5, now: ['5@costs'], wait: '@pieces' }, w.BAD);
    return { s: s };
  };

  // step 5: the window as a stack
  S[5] = function () {
    var s = '', X = 96, W = 560, R = 720, RW = 464, bl = function (y, h, a, c, o) { return part('<rect class="hl" x="' + (X + 18) + '" y="' + (y - 4) + '" width="' + (W - 36) + '" height="' + (h + 8) + '" rx="10"/><rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="' + h + '" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/>' + text(X + 48, y + h / 2 + 8, a, B), KP(o)); };
    // the window is a box of glass, and the parts of one call drop in as solid blocks
    var v = k.studio, P = { x: X + W / 2 - 2, y: 356, rx: -5, ry: -12, s: .95 }, B5 = [['r', 'The rules of the bot', 84, 'violet', -138, 2, '@rules'], ['c', 'The chat so far', 150, 'sand', -14, 3, '@chat'], ['q', 'The new question', 62, 'sky', 99, 3, '@question'], ['a', 'Room for the reply', 84, 'mint', 179, 4, '@room']], at = function (b) { return v.on(P, { x: 0, y: b[4], z: -20 }); }, KT = [['Your', -212, 70], ['bill', -140, 58], ['is', -82, 42], ['due', -22, 62], ['on', 40, 46], ['Friday', 116, 90], ['.', 184, 30]], ka = function (i) { return v.on(P, { x: KT[i][1], y: -138, z: -10 }); };      // the seven tokens of step 4 drop in at 'go into', and make place for the four parts
    s += v.scene(v.shade('g5s', 620, 50, .13) + v.glass('g5w', W, 496, '', { d: 96, r: 30, e: 10 }) + '<div class="a t" id="g5t" style="left:0;top:0;font-size:24px;font-weight:650;white-space:nowrap;color:#1F2A44">The window of one call</div>' + B5.map(function (b) { return v.solid('g5' + b[0], k.signed({ r: 'prompt', c: 'message', q: 'question', a: 'answer' }[b[0]], b[1], 32), W - 52, b[2], b[3], { d: 60, fs: 25, r: 14 }); }).join('') + KT.map(function (q, i) { return v.solid('g5k' + i, q[0], q[2], 44, 'sky', { d: 30, fs: 21, r: 10 }); }).join(''), { on: 0 }, 'g5', [2200, '30% 45%']);
    var go = t.act(5, [{ id: 'g5s', at: function () { return { x: P.x, y: 604, z: -160 }; } }, { id: 'g5w', at: function () { return P; }, m: { 1: function () { return [[0, mix(P, { ry: -46, z: -160 }), v.OUT], [1200, P]]; } } }, { id: 'g5t', at: function () { return v.on(P, { x: -W / 2 + 30, y: -230, z: 6 }); }, m: { 1: function () { var q = v.on(P, { x: -W / 2 + 30, y: -230, z: 6 }); return [[0, mix(q, { o: 0 })], [1100, mix(q, { o: 0 })], [1400, q]]; } } }].concat(B5.map(function (b) { var m = {}; m[b[5]] = function () { return v.drop(at(b), L(b[5], b[6], 200), 680, 200); }; return { id: 'g5' + b[0], at: function (n) { return n >= b[5] && at(b); }, m: m }; })).concat(KT.map(function (q, i) { return { id: 'g5k' + i, at: function (n) { return n === 1 && ka(i); }, m: { 1: function () { return v.drop(ka(i), Math.max(1250, L(1, '@go', 0)) + i * 110, 560, 46); }, 2: function () { return t.goes(ka(i), 0); } } }; })), { 5: function (mv) { v.glow('g5wr', mv, L(5, '@window', 0), 1700); } });
    s += t.duo(R, 162, RW, 'The tokens go into the window', 'The model sees nothing else', { on: 1, off: 2, now: ['1@tokens'], wait: '@tokens' }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@see' });
    s += t.duo(R, 162, RW, 'They stand at the start', '“Never promise a refund.”', { on: 2, now: ['2@start'], wait: '@start' }, EDGE, 0, { on: 2, wait: L(2, '@start') + 300 }) + w.ar('M680,210 H698', [708, 210], { on: 2, wait: '@start' });
    s += t.duo(R, 290, RW, 'It grows with each turn', 'All old questions and answers', { on: 3, now: ['3@chat'], wait: '@chat' }, EDGE, 0, { on: 3, wait: '@far' }) + w.ar('M680,337 H698', [708, 337], { on: 3, wait: '@chat' });
    s += w.win(R, 430, RW, 174, 'The server of the bot', 'ollama', { on: 5, now: ['5@server'], wait: '@bot' }) + w.txt(R + 24, 514, 'Window: 4,096 tokens', { on: 5, now: ['5@four'], wait: '@window' }, B) + w.txt(R + 24, 556, 'All four parts must fit', { on: 5, wait: '@four' }, { c: 'k' });
    return { s: s, go: go };
  };

  // step 6: due looks back at bill
  S[6] = function () {
    var s = '', X = 220, W = k.words(X, 330, SENT, { gap: 24, pad: 24 }), d = W[3], arc = function (i, z, o, c) { var b = W[i], h = 60 + (3 - i) * 36; return part('<path d="M' + d.cx + ',296 C' + d.cx + ',' + (296 - h) + ' ' + b.cx + ',' + (296 - h) + ' ' + b.cx + ',296" fill="none" stroke="' + (c || '#B9C5DA') + '" stroke-width="' + z + '" stroke-linecap="round"/>', KP(o)); };
    s += w.txt(96, 136, 'The model reads the seven tokens', { on: 0, now: ['1@reads'] }, B) + W.map(function (q, i) { return part(q.s, KP({ on: 0, now: i === 3 ? ['2@due', '3@token'] : i === 1 ? ['4@bill'] : [] })); }).join('');
    s += arc(0, 3, { on: 3, wait: '@back' }) + arc(2, 3, { on: 3, wait: L(3, '@back') + 200 }) + arc(1, 10, { on: 3, now: ['4@most'], wait: L(3, '@back') + 400 }, NAVY);
    s += part(label(d.cx, 440, 'What is due?', [d.cx, 356]), { on: 2, now: ['2@what'], wait: '@what' }) + part(label(W[1].cx - 20, 440, 'The bill', [W[1].cx, 356]), { on: 4, now: ['4@bill'], wait: '@bill' });
    s += t.duo(740, 408, 444, 'Attention', 'A token looks back at others', { on: 3, now: ['3@attention'], wait: '@attention' }, NAVY, 0, { on: 3, wait: '@look' });
    s += t.duo(96, 530, 1088, 'A rule that is not in the window', 'Attention cannot find it, so it has no effect on the answer', { on: 5, now: ['5@rule'], wait: '@rule' }, BAD, 0, { on: 5, wait: '@effect' });
    return { s: s };
  };

  // step 7: chances and one pick (real output of toy_sampler.py at temperature 1)
  S[7] = function () {
    var s = '', W = k.words(96, 172, ['Your', 'credit', 'card', 'payment', 'is'], { gap: 14 }), e = W[4].x + W[4].w, P = [['due', 70.9, 'due: 71%'], ['late', 15.8, '16%'], ['scheduled', 9.6, '10%'], ['declined', 3.5, '4%'], ['banana', .2, '0.2%']], X = 96, y = function (i) { return 290 + i * 58; };
    s += w.txt(96, 128, 'The start of the reply', { on: 0 }, B) + W.map(function (q, i) { return part(q.s, KP({ on: 0, now: ['1@start'] })); }).join('') + part(k.slot(e + 14, 172, 130, ''), KP({ on: 1, off: '4@picked', now: ['1@next'], wait: '@next' }));
    s += w.txt(X, 242, 'Each possible next token', { on: 1, wait: '@next' }, B) + P.map(function (p, i) { return part('<rect class="hl" x="' + (X - 8) + '" y="' + (y(i) - 25) + '" width="730" height="50" rx="8"/>' + text(X, y(i) + 8, p[0]) + '<rect x="' + (X + 150) + '" y="' + (y(i) - 18) + '" width="' + Math.max(5, p[1] * 6) + '" height="36" rx="6" fill="' + (i ? '#A9B5CD' : NAVY) + '"/>', KP({ on: 2, now: i === 0 ? ['3@due'] : i === 1 ? ['3@late'] : [], wait: L(2, '@gives') + i * 180 })) + w.txt(X + 166 + Math.max(5, p[1] * 6), y(i) + 8, i ? p[2] : '71%', { on: 2, wait: L(2, '@chances') + i * 120 }, B); }).join('');
    s += part(k.words(e + 14, 172, ['due'], { pad: 30 })[0].s, KP({ on: 4, now: ['4@picked'], wait: '@picked' })) + w.ok(e + 128, 172, { on: 4, wait: '@picked' });
    s += t.duo(850, 268, 334, 'One pick', 'A small chance can win', { on: 4, now: ['4@one'], wait: '@one' }, NAVY, 0, { on: 4, wait: '@small' }) + t.duo(850, 396, 334, 'Then once again', 'For the next token', { on: 5, now: ['5@path'], wait: '@path' }, GREEN, 0, { on: 5, wait: '@next' });
    s += w.note(X, 612, 'Real output of the lab toy_sampler.py, with invented scores', { on: 2, wait: '@chances' });
    return { s: s };
  };

  // step 8: the three tickets get their stops
  S[8] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, y = function (i) { return Y + HD + i * H + H / 2; }, C1 = 490, C2 = 900;
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(X + 26, Y + 36, 'The ticket', B) + text(C1, Y + 36, 'What it shows', B) + text(C2, Y + 36, 'The stop', B), KP({ on: 0 }));
    [['Hindi costs four times', 'The price counts tokens', '1. Tokens', 3, '@cost', '@counts', '@one'], ['A rule gets lost', 'Only in a long chat', '2. Window', 4, '@rule', '@long', '@window'], ['Two answers', 'The same text each time', '5. One pick', 5, '@third', '@same', '@pick']].forEach(function (r, i) {
      if (i) s += part('<path d="M' + (X + 24) + ',' + (y(i) - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(i) - 30) + '" width="350" height="60" rx="8"/>' + text(X + 26, y(i) + 8, r[0]), KP({ on: 1, now: [r[3] + r[4]], wait: L(1, '@tickets') + i * 200 })) + w.txt(C1, y(i) + 8, r[1], { on: r[3], now: [], wait: r[5] }) + part(k.slot(C2, y(i), 230, '?'), KP({ on: 2, off: r[3] + r[6], now: ['2@stop'], wait: '@find' })) + w.block(C2, y(i) - 28, 230, 56, r[2], CLS[0], CLS[1], { on: r[3], now: [r[3] + r[6]], wait: r[6] });
    });
    s += t.duo(X, 530, W, 'Three places to look, not the whole code', 'One small script for each', { on: 6, now: ['6@three'], wait: '@three' }, GREEN, 0, { on: 6, now: ['6@script'], wait: '@script' });
    return { s: s };
  };

  // step 9: real counts with two tokenizers
  S[9] = function () {
    k.dir = 'support'; var s = '', X = 96, W = 664, R = 784, u = 11, bar = function (x, y, n, a, c, o) { return part(text(x, y + 8, a) + '<rect x="' + (x + 100) + '" y="' + (y - 19) + '" width="' + n * 9 + '" height="38" rx="6" fill="' + c + '"/>' + text(x + 112 + n * 9, y + 8, '' + n, B), KP(o)); }, ln = function (y, h, o) { return w.cmd(X + 12, y, W - 24, nb(h), o); };
    s += w.term(X, 104, W, 214, 'Terminal: the old tokenizer', { on: 0 }) + w.typ('ty9', X + 12, 174, W - 24, '$ uv run python count_tokens.py cl100k_base', { on: 1, now: [], wait: 0 }, L(1, '@counts') + 250, 44) + ln(218, 'English        7 tokens    1.0x English', { on: 2, now: ['2@english'], wait: '@english' }) + ln(256, 'Hindi         29 tokens    4.1x English', { on: 2, now: ['2@hindi', '3@ticket'], wait: '@hindi' });
    s += w.term(X, 344, W, 214, 'Terminal: a newer tokenizer', { on: 4, now: ['4@newer'], wait: 0 }) + w.cmd(X + 12, 414, W - 24, '$ uv run python count_tokens.py o200k_base', { on: 4, now: ['4@counts'], wait: '@counts' }) + ln(458, 'English        7 tokens    1.0x English', { on: 4, wait: '@tokenizer' }) + ln(496, 'Hindi          9 tokens    1.3x English', { on: 5, now: ['5@hindi'], wait: '@hindi' });
    s += w.txt(R, 140, 'Tokens for one sentence', { on: 1, now: ['1@tokens'], wait: '@tokens' }, B) + bar(R, 188, 7, 'English', '#A9B5CD', { on: 2, wait: '@seven' }) + bar(R, 240, 29, 'Hindi', BAD, { on: 2, now: ['3@four'], wait: '@twenty' }) + w.txt(R, 296, 'Four times the input price', { on: 3, now: ['3@price'], wait: '@price' }, w.BAD);
    s += bar(R, 428, 7, 'English', '#A9B5CD', { on: 4, wait: '@tokenizer' }) + bar(R, 480, 9, 'Hindi', GREEN, { on: 5, now: ['5@nine'], wait: '@nine' }) + w.txt(R, 536, 'Only a little more', { on: 5, wait: L(5, '@nine') + 400 }, w.G);
    s += w.ok(108, 602, { on: 6, wait: '@writes' }) + w.txt(134, 610, 'Ticket 1: test the price and the answers of the newer model', { on: 6, now: ['6@ticket'], wait: '@ticket' }, w.G);
    return k.typed({ s: s }, 6);
  };
})();
