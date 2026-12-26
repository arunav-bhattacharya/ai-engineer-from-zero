/* Steps 10 to 17: the feed-forward network, the next token, the order, the four questions, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, u = k.dv, KP = w.KP, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, BAD = k.BAD, B = w.B, C = k.tokd, G = w.G, BADT = w.BAD, J = k.CAST.Jack, L = t.L;
  var tab = function (x, y, z, o, n) { return t.gr(x, y, n || 3, 8, z, function (r) { return t.C[r]; }, o); };

  var WORDS = ['Dog', 'bites', 'man'];
  // step 11: each token alone, and the size of the two parts
  S[11] = function () {
    var s = '', i, u1 = 4.1, X = 96, z = 24;
    s += t.sheet(X, 112, 1088, 236, { on: 0, now: [] }) + t.bt(X + 26, 152, 'The feed-forward network', { on: 0, now: ['1@feed'] });
    for (i = 0; i < 3; i++) (function (i) { var y = 176 + i * 54, on = 2, d = i * 160; s += t.box(X + 26, y, 96, 42, 0, WORDS[i], { on: i ? 1 : 0, now: ['2@token'], wait: i ? i * 200 : 0 }) + t.gr(X + 146, y + 9, 1, 8, z, function () { return t.C[i]; }, { on: 2, wait: L(2, '@eight') + d }) + t.h(X + 350, X + 388, y + 21, { on: 2, wait: L(2, '@become') + d }) + t.gr(X + 402, y + 9, 1, 16, z, function () { return t.P[i]; }, { on: 2, now: [], wait: L(2, '@sixteen') + d }) + t.h(X + 798, X + 836, y + 21, { on: 2, wait: L(2, '@then') + d }) + t.gr(X + 850, y + 9, 1, 8, z, function () { return t.C[i]; }, { on: 2, wait: L(2, '@then') + 200 + d }); })(i);
    s += w.win(X, 376, 330, 246, 'Server of the team', 'meta', { on: 3, now: ['3@team', '4@memory'], wait: 0 }) + t.txt(X + 26, 468, 'Llama 3 8B', { on: 3, wait: '@llama' }, B) + t.txt(X + 26, 508, '8 billion parameters', { on: 3, wait: '@eight' }) + t.txt(X + 26, 548, 'All in its memory', { on: 4, wait: '@fill' });
    var bar = function (y, v, n, val, on, tw, c) { return part(text(480, y, n, B) + '<rect class="hl" x="474" y="' + (y + 10) + '" width="' + (v * 3.05 + 12) + '" height="58" rx="10"/><rect x="480" y="' + (y + 16) + '" width="' + v * 3.05 + '" height="46" rx="7" fill="' + c + '"/>' + text(480 + v * 3.05 + 14, y + 47, val), KP({ on: on, now: [on], wait: tw })); };
    s += t.sheet(454, 376, 730, 246, { on: 4, wait: 0 }) + t.txt(1160, 412, 'One of 32 blocks', { on: 4, wait: '@model' }, { a: 'end', c: 'k' }) + bar(434, 42, 'Attention', '42 million', 5, '@attention', '#8DA3C4') + bar(532, 176, 'Feed-forward', '176 million', 6, '@feed', '#93AB90');
    return { s: s, dy: 4 };
  };

  // step 12: from the last row to the next token
  S[12] = function () {
    var s = '', i, NM = ['the', 'cat', 'Dog', 'bites', 'man', 'home', 'a', 'and', 'runs', '.'], V = [2.9, .4, .2, .1, .3, 1.5, 2.3, 1.1, .5, 2.0], P = V.map(function (v) { return Math.exp(v); }), T = P.reduce(function (a, b) { return a + b; }), X = 420, C1 = 76;
    s += tab(96, 176, 32, { on: 0, now: ['1@block'] }) + t.bt(96, 150, 'After the last block', { on: 0 }) + part('<rect x="90" y="237" width="268" height="38" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 2, wait: '@row' })) + t.txt(96, 314, 'The row of the last token', { on: 2, wait: '@row' }) + t.h(372, 414, 256, { on: 2, wait: '@gives' });
    s += t.sheet(X + 10, 112, 754, 210, { on: 2, now: [], wait: '@gives' }) + t.bt(X + 34, 150, '10 scores, one for each token it knows', { on: 2, wait: '@gives' }) + V.map(function (v, i) { var x = X + 28 + i * 72; return part(text(x + 32, 306, NM[i], { a: 'middle' }), KP({ on: 2, wait: '@gives' })) + part('<rect x="' + (x + 12) + '" y="' + (274 - v * 34) + '" width="40" height="' + v * 34 + '" rx="5" fill="#A9BEDC"/>', KP({ on: 3, wait: L(3, '@ten') + i * 80 })); }).join('');
    s += t.ar('M806,332 V356', [806, 370], { on: 4, wait: '@softmax' }, NAVY, { a: 90 }) + part(label(0, 352, 'Softmax 2', null, { left: 826 }), { on: 4, now: ['4@softmax'], wait: '@softmax' });
    s += t.sheet(X + 10, 382, 754, 210, { on: 4, wait: '@scores' }) + t.bt(X + 34, 420, 'Probabilities: together 100%', { on: 4, wait: '@probabilities' }) + P.map(function (p, i) { var x = X + 28 + i * 72, q = p / T, h = q * 215; return part(text(x + 32, 576, NM[i], { a: 'middle' }), KP({ on: 4, wait: '@scores' })) + part('<rect x="' + (x + 12) + '" y="' + (544 - h) + '" width="40" height="' + h + '" rx="5" fill="' + (i ? '#C3D0E4' : '#7FA487') + '"/>' + (i ? '' : text(x + 32, 536 - h, Math.round(q * 100) + '%', { a: 'middle', s: w.bold })), KP({ on: 4, wait: L(4, '@probabilities') + i * 80 })); }).join('');
    s += u.duo(96, 382, 300, 'Temperature', 'Changes softmax 2 only', { on: 5, now: ['5@temperature'], wait: 0 }, NAVY, 0, { on: 5, wait: '@only' }) + u.duo(96, 498, 300, 'Softmax 1', 'In attention: no change', { on: 6, now: ['6@softmax'], wait: '@softmax' }, '#8DA3C4');
    s += t.note(1184, 624, 'Example scores', { on: 3, wait: '@ten' }, 'end');
    return { s: s, dy: 6 };
  };

  var both = function (x, y, r, a, b, o, o2) { var P = function (q, z) { return (x + Math.cos(q) * z) + ',' + (y - Math.sin(q) * z); }, d = a - b; return t.dial(x, y, r, a, NAVY, o) + k.part('<path d="M' + x + ',' + y + ' L' + P(b, r - 14) + '" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + NAVY + '"/>', t.KP(o)) + k.part('<path d="M' + P(b, r * .42) + ' A' + r * .42 + ',' + r * .42 + ' 0 0 0 ' + P(a, r * .42) + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round"/>', t.KP(o2)); };
  var turn = function (id, mv, a, b, at, d) { var D = at + d; k.el(id).animate([{ transform: 'rotate(' + a + 'rad)', offset: 0 }, { transform: 'rotate(' + a + 'rad)', offset: at / D, easing: 'ease-in-out' }, { transform: 'rotate(' + b + 'rad)', offset: 1 }], { duration: mv ? D : 1, fill: 'forwards' }); };

  // step 13: the order
  S[13] = function () {
    var s = '', i, DX = [190, 356, 522], row = function (y, a, o) { return a.map(function (q, i) { return t.box(96 + i * 122, y, 110, 50, 0, q, o(i)); }).join(''); };
    s += row(116, WORDS, function () { return { on: 0, now: ['2@dog'] }; }) + row(184, ['man', 'bites', 'Dog'], function () { return { on: 0, now: ['2@man#2'] }; }) + t.ar('M476,141 C516,141 520,166 548,172', [560, 175], { on: 2, wait: '@same' }, NAVY, { a: 14 }) + t.ar('M476,209 C516,209 520,184 548,180', [560, 177], { on: 2, wait: '@same' }, NAVY, { a: -10 }) + t.box(574, 144, 250, 64, 'model', 'The same scores', { on: 2, now: ['2@scores'], wait: '@same' }) + t.tag('Attention sees no order', 1020, 176, { on: 1, now: ['1@order'], wait: '@order' });
    s += t.sheet(96, 262, 526, 352, { on: 3, now: [], wait: 0 }) + t.bt(122, 302, 'Turn by the position', { on: 3, wait: '@turn' }) + part(label(536, 294, 'RoPE'), { on: 8, now: ['8@rope'], wait: '@rope' });
    for (i = 0; i < 3; i++) s += t.dial(DX[i], 410, 68, 0, NAVY, { on: 3, now: [], wait: L(3, '@point') + i * 150 }, 'd12' + i) + t.txt(DX[i], 520, WORDS[i], { on: 3, wait: L(3, '@point') + i * 150 }, { a: 'middle', s: w.bold }) + t.txt(DX[i], 556, 'Position ' + (i + 1), { on: 4, wait: L(4, '@grows') + i * 150 }, { a: 'middle' });
    s += t.txt(122, 596, 'A hand is a pair of numbers', { on: 3, wait: '@two' }, { c: 'k' });
    [[5, 3, 5, 0], [105, 103, 6, '@one']].forEach(function (n, i) { var x = 652 + i * 276, o = { on: n[2], wait: n[3] }; s += t.sheet(x, 262, 256, 352, { on: n[2], now: i ? ['6@one'] : ['6@five'], wait: n[3] }) + t.txt(x + 128, 302, 'Places ' + n[0] + ' and ' + n[1], { on: 6, wait: i ? '@one' : '@five' }, { a: 'middle', s: w.bold }) + both(x + 128, 410, 68, n[0], n[1], o, { on: i ? 6 : 5, wait: i ? L(6, '@one') + 300 : '@difference' }) + t.txt(x + 128, 520, '2 steps apart', { on: 7, wait: '@steps' }, { a: 'middle' }) + t.txt(x + 128, 560, 'Score 2.8867', { on: 7, now: [], wait: '@score' }, { a: 'middle', s: w.G.s }); });
    s += part(label(780, 566, 'Only this angle'), { on: 5, off: 7, now: ['5@difference'], wait: '@difference' });
    s += t.note(1184, 640, 'Scores from the script of the page', { on: 7, wait: '@score' }, 'end');
    return { s: s, dy: 0, go: { 0: function () { [0, 1, 2].forEach(function (i) { turn('d12' + i, false, 0, 0, 0, 10); }); }, 4: function (mv) { [0, 1, 2].forEach(function (i) { turn('d12' + i, mv, 0, -(i + 1), L(4, '@turns') + i * 400, 900); }); }, 5: function () { [0, 1, 2].forEach(function (i) { turn('d12' + i, false, 0, -(i + 1), 0, 10); }); } } };
  };

  // steps 13 and 14: the four questions
  var QS = [['Do the shapes fit?', 'Yes: Python tells you', 'code'], ['Right numbers in each head?', 'Yes, with the two steps', 'pytest'], ['Does each row add up to 1?', 'Yes, along the rows', 'data'], ['A look at a later token?', 'Not now: cells are closed', 'model']];
  var PX = 576, PW = 608, z = [0, 0], old = { num: z, q: z, ans: z };
  S[14] = function () {
    var s = u.list(QS, [{ num: [1, 300], now: [2], q: [2, 0], ans: [3, '@yes'] }, { num: [1, 500], now: [4, '8@passes'], q: [4, 0], ans: [8, '@passes'] }, { num: [1, 700] }, { num: [1, 900] }]);
    s += t.desk(J, 210, 594, .92, { on: 0, now: ['1@jack'] }) + t.txt(330, 588, 'Jack tests his block', { on: 0 }, { c: 'k' });
    s += w.ide(PX, 112, PW, 214, 'test_block.py', { on: 2, wait: 0, now: ['6@assert'] });
    s += w.src(PX + 12, 188, PW - 24, 1, C.k('assert') + ' heads.shape == (' + C.n('2') + ', ' + C.n('3') + ', ' + C.n('4') + ')', { on: 2, now: ['2@shapes'], wait: '@shapes' }) + w.src(PX + 12, 230, PW - 24, 2, 'token = x[' + C.n('2') + ', :' + C.n('4') + ']   # half of token 3', { on: 5, now: ['5@token'], wait: '@token' }, 'add') + w.src(PX + 12, 272, PW - 24, 3, C.k('assert') + ' (heads[' + C.n('0') + ', ' + C.n('2') + '] == token).' + C.f('all') + '()', { on: 5, now: ['6@assert'], wait: '@compares' }, 'add');
    s += t.txt(PX, 372, 'Token 3', { on: 5, wait: '@token' }, B) + t.half(PX + 100, 344, 2, 0, { on: 5, now: ['5@half'], wait: '@half' }) + t.h(PX + 210, PX + 262, 365, { on: 5, wait: '@row' }) + t.txt(PX + 280, 372, 'Head 1, row 3', { on: 5, wait: '@row' }, B) + t.half(PX + 440, 344, 1, 0, { on: 5, off: 8, now: ['7@fails'], wait: '@head' }) + t.half(PX + 440, 344, 2, 0, { on: 8, now: ['8@passes'], wait: 0 }) + w.no(PX + 566, 365, { on: 7, off: 8, wait: '@fails' }) + w.ok(PX + 566, 365, { on: 8, wait: '@passes' });
    s += w.term(PX, 412, PW, 210, 'Tests', { on: 0, now: ['7@test'] }) + w.cmd(PX + 12, 486, PW - 24, '$ uv run pytest test_block.py', { on: 0 }) + w.cmd(PX + 12, 528, PW - 24, '<tspan fill="#FF6B5E">1 failed</tspan>   reshape(2, 3, 4)', { on: 7, now: ['7@fails'], wait: '@old' }, 1) + w.cmd(PX + 12, 570, PW - 24, '1 passed   reshape(3, 2, 4), then swap', { on: 8, now: ['8@passes'], wait: '@two' });
    return { s: s, dy: 4 };
  };

  S[15] = function () {
    var s = u.list(QS, [old, old, { num: z, now: [1], q: [1, 0], ans: [3, '@row'] }, { num: z, now: [4], q: [4, 0], ans: [5, '@adds'] }]), R = [['0.04', '0.04', '0.04', '0.117'], ['0.18', '0.18', '0.18', '0.526'], ['0.79', '0.79', '0.79', '2.357']], R2 = [['0.2', '0.3', '0.5', '1'], ['0.2', '0.3', '0.5', '1'], ['0.2', '0.3', '0.5', '1']], R3 = [['1.0', '0', '0', '1'], ['0.4', '0.6', '0', '1'], ['0.3', '0.6', '0.1', '1']];
    var grid = function (R, o, st, wn) { return R.map(function (r, i) { return [0, 1, 2].map(function (c) { return part('<rect x="' + (PX + 24 + c * 84) + '" y="' + (190 + i * 46) + '" width="76" height="38" rx="6" fill="' + t.P[c] + '"/>' + text(PX + 62 + c * 84, 217 + i * 46, r[c], { a: 'middle' }), KP(Object.assign({}, o, { wait: wn }))); }).join('') + part(text(PX + 344, 217 + i * 46, r[3], { a: 'end', s: st }), KP(Object.assign({}, o, { wait: wn }))); }).join(''); };
    s += t.sheet(PX, 112, 372, 224, { on: 0, now: ['1@softmax', '2@softmax'] }) + t.bt(PX + 24, 152, 'Softmax', { on: 0 }) + t.txt(PX + 344, 152, 'Row sum', { on: 0 }, { a: 'end', c: 'k' }) + grid(R, { on: 0, off: '3@each' }, 'font-weight:650;fill:#8E4636', 0) + grid(R2, { on: 3, off: '5@adds', wait: '@each' }, w.G.s, L(3, '@each')) + grid(R3, { on: 5, wait: '@adds' }, w.G.s, L(5, '@adds'));
    s += [[1, 0], [2, 0], [2, 1]].map(function (c) { return w.no(PX + 94 + c[0] * 84, 194 + c[1] * 46, { on: 5, off: '5@adds', wait: '@forgot' }); }).join('');
    s += u.duo(PX + 396, 112, 212, 'Columns', 'His setting', { on: 2, now: ['2@columns'], wait: '@columns' }, RED) + u.duo(PX + 396, 236, 212, 'Rows', 'The right one', { on: 3, now: ['3@row'], wait: '@changes' }, '#7FA487');
    s += w.ide(PX, 362, PW, 134, 'block.py', { on: 0, now: ['4@later'] }) + w.src(PX + 12, 436, PW - 24, 8, 'scores[later] = -' + C.f('inf'), { on: 5, now: ['5@line'], wait: '@adds' }, 'add') + w.src(PX + 12, 474, PW - 24, 9, 'parts = ' + C.f('softmax') + '(scores, axis=' + C.n('1') + ')', { on: 0, off: '3@setting' }) + w.src(PX + 12, 474, PW - 24, 9, 'parts = ' + C.f('softmax') + '(scores, axis=-' + C.n('1') + ')', { on: 3, now: ['3@setting'], wait: '@setting' });
    s += part('<rect class="hl" x="' + (PX - 6) + '" y="516" width="' + (PW + 12) + '" height="116" rx="14"/><rect class="sheet" x="' + PX + '" y="522" width="' + PW + '" height="104" rx="12"/>' + text(PX + 24, 560, 'Loss', B) + '<path d="M' + (PX + 100) + ',536 V612 H' + (PX + PW - 24) + '" fill="none" stroke="#9AA5BA" stroke-width="2"/><path d="M' + (PX + 104) + ',544 l80,3 l80,-3 l90,2" fill="none" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 7, wait: 0, now: ['7@loss'] })) + part('<path class="wire" pathLength="1" d="M' + (PX + 356) + ',546 C' + (PX + 400) + ',600 ' + (PX + 470) + ',604 ' + (PX + 572) + ',606" fill="none" stroke="#5C8A67" stroke-width="4" stroke-linecap="round"/>', { on: 7, cls: 'draw keep', wait: '@now' });
    s += w.card(96, 520, 452, ['Three quiet bugs', 'Not one of them gave an error'], { on: 6, now: ['6@three'], wait: 0 }, RED);
    return { s: s, dy: 2 };
  };

  // step 16: when
  S[16] = function () {
    return { s: u.when([
      ['Only the API of a provider?', 'A chat bot, for example', 'Yes', 'No shapes', 'This picture is enough', 2, '@send', 3, '@no', '@picture', GREEN],
      ['A model on your own server?', 'Llama on a team server', 'Yes', 'Read its config file', 'The sizes tell you the memory', 4, '@model', 5, '@read', '@memory', NAVY],
      ['Your own change, or a training?', 'A new attention, for example', 'Yes', 'Shape next to each line', 'And a test of the values', 6, '@change', 7, '@write', '@test', NAVY]
    ]), dy: 60 };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: u.dos([
      ['Start with three tokens', 'You can check them by eye', 2, '@start', '@because'],
      ['Write the shape next to each line', 'As a comment in the code', 3, '@write', '@comment'],
      ['Test one value that you know', 'A right shape can hold wrong ones', 4, '@test', '@because'],
      ['Say what adds up to one', 'For each softmax', 5, '@say', '@softmax']], [
      ['Use reshape to swap two axes', 'It only cuts the row again', 6, '@use', '@because'],
      ['Wait for an error', 'Most of these bugs are quiet', 7, '@wait', '@because'],
      ['Start a long training first', 'The small test must pass before it', 8, '@start', '@small']]), dy: 4 };
  };

  // step 18: the whole picture, and the turn of the viewer
  S[18] = function () {
    var s = '', X = 96, y = 208, TY = 420, V = [X + 28, X + 420, X + 780];
    s += tab(96, y - 30, 20, { on: 0, now: ['2@table'] }) + t.txt(176, y + 62, '(3, 8)', { on: 0 }, { a: 'middle' }) + t.h(266, 304, y, { on: 2, wait: '@table' });
    s += t.sheet(316, 116, 660, 232, { on: 0, now: [] }) + t.bt(340, 152, 'Decoder block', { on: 0 }) + [0, 1].map(function (h) { return t.gr(344, 176 + h * 84, 3, 4, 20, function (r) { return (h ? t.P : t.C)[r]; }, { on: 2, now: ['2@head'], wait: L(2, '@each') + h * 250 }) + t.txt(438, 212 + h * 84, 'Head ' + (h + 1), { on: 2, wait: L(2, '@each') + h * 250 }); }).join('');
    s += t.h(514, 542, 226, { on: 3, wait: 0 }) + t.box(554, 190, 172, 72, 0, 'Attention +', { on: 3, now: ['3@attention', '4@adds'], wait: 0 }) + t.h(736, 762, 226, { on: 3, wait: '@feed' }) + t.box(774, 190, 188, 72, 0, 'Feed-forward +', { on: 3, now: ['3@feed', '4@adds'], wait: '@feed' }) + t.txt(554, 304, 'Mixes the tokens', { on: 3, wait: '@mixes' }, { c: 'k' }) + t.txt(774, 304, 'Each one alone', { on: 3, wait: '@alone' }, { c: 'k' });
    s += t.h(986, 1012, y, { on: 4, wait: '@comes' }) + tab(1024, y - 30, 20, { on: 4, now: ['4@same'], wait: '@comes' }) + t.txt(1104, y + 62, '(3, 8)', { on: 4, wait: '@same' }, { a: 'middle' });
    s += part(k.paper(X, TY, 1088, 210, 'Your turn: one reshape', NAVY), KP({ on: 5, now: ['5@turn'], wait: '@turn' }));
    [['The line', '6@reshape', 'x.reshape(3, 2, 4)'], ['The value that you know', '7@value', 'Half of token 3'], ['Its place after the cut', '7@where', 'Head 1, row 3']].forEach(function (r, i) { var q = r[1].split('@'), o = { on: +q[0], wait: '@' + q[1] }, o2 = { on: +q[0], wait: L(+q[0], '@' + q[1]) + 300 }; s += t.txt(V[i], TY + 100, r[0], o, { c: 'k' }) + t.txt(V[i], TY + 142, r[2], o2) + t.txt(V[i], TY + 184, i ? '?' : 'Your line', o2, i ? { c: 'badt', s: w.bold } : B); });
    s += part(label(0, TY + 178, 'Write the assert', null, { right: 1164 }), { on: 8, now: ['8@assert'], wait: '@write' });
    return { s: s, dy: 4 };
  };
})();
