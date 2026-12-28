/* Steps 2 to 9: the pull request, the car (two steps), the parts, the blocks, names and values, the prompt, a number in the wrong place.
   The file is pya/late_fee.py; all outputs are real runs with Python 3.13. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.a1, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, M = { a: 'middle' };
  // one red or green line of a change
  var dl = function (x, y, ww, tx, bad, o) { return part('<rect x="' + x + '" y="' + (y - 25) + '" width="' + ww + '" height="36" rx="6" fill="' + (bad ? 'rgba(214,110,90,.20)' : 'rgba(80,170,110,.20)') + '"/><text class="mono" xml:space="preserve" x="' + (x + 14) + '" y="' + y + '" style="fill:' + (bad ? '#F3B3A5' : '#9ED9AE') + '">' + tx + '</text>', Object.assign({ cls: 'code dark' }, o)); };

  var FILE = [[K('def') + ' ' + F('late_fee') + '(balance, days_late, rate=0.015, cap=25.0):'], ['    ' + K('if') + ' days_late &lt;= 0:'], ['        ' + K('return') + ' 0.0'], ['    fee = balance * rate'], ['    ' + K('return') + ' round(min(fee, cap), 2)']];
  // step 2: the pull request
  S[2] = function () {
    var s = '', X = 96, W = 800;
    s += w.pr(X, 106, W, 340, 'Compute the late fee', 41, { on: 2, now: ['2@review'], wait: 0 }) + w.ide(X + 16, 174, W - 32, 252, 'late_fee.py', { on: 2, now: ['2@files'], wait: '@python' }) + FILE.map(function (q, i) { return w.src(X + 28, 244 + i * 38, W - 56, i + 1, q[0], { on: 2, now: [], wait: L(2, '@compute', 0) + i * 120 }); }).join('');
    s += part('<rect x="266" y="183" width="150" height="33" rx="8" fill="#26323C"/>' + text(341, 206, 'use_fees.py', { a: 'middle', s: 'fill:#A9B4C2;font-size:21px' }), KP({ on: 2, wait: '@python' }));
    s += w.who('Victor', 1050, 310, 2.1, { on: 0, now: ['1@victor', '5@he'] });
    s += w.card(X, 474, 344, ['No braces, no types', 'No main function'], { on: 3, now: ['3@braces', '3@main'], wait: '@braces' }) + w.card(468, 474, 344, ['It looks loose', 'But the rules are strict'], { on: 4, now: ['4@loose', '4@strict'], wait: '@loose' }) + w.card(840, 474, 344, ['He can program', 'Only few rules are new'], { on: 5, now: ['5@program', '5@few'], wait: '@program' }, GREEN);
    return { s: s };
  };

  // step 3: the controls have changed their places
  S[3] = function () {
    var s = h.street(356, 322, 1.14, { car: { now: ['1@car'] }, who: { now: ['4@you'] } }), X = 716;
    s += h.tag('Rental car', 370, 166, { on: 0, now: ['1@car'] }) + h.sheet(X, 106, 468, 376, { on: 0, now: [] }) + h.screen(X + 234, 124, 400, 112, { on: 0 }) + h.dash(X + 234, 324, .94, { odd: 1, id: 'lvL', wheel: { now: ['2@wheel'] }, left: { now: ['3@light'] }, right: { now: [] } }) + h.txt(X + 84, 383, 'wipers', { on: 3, wait: '@wipers' }, M) + h.txt(X + 384, 383, 'light', { on: 3, wait: '@start+500' }, M);
    // the pedals under the dashboard and a road sign behind the windscreen: like at home
    s += part('<rect class="hl" x="1048" y="410" width="104" height="66" rx="10"/>' + [1062, 1112].map(function (x, i) { return '<path d="M' + (x + 13) + ',402 V424" stroke="#3B4966" stroke-width="5" stroke-linecap="round"/><rect x="' + x + '" y="422" width="26" height="' + (i ? 46 : 34) + '" rx="6" fill="#6E86AB" stroke="#33466B" stroke-width="2"/><path d="M' + (x + 6) + ',432 h14 M' + (x + 6) + ',441 h14" stroke="#DCE5F4" stroke-width="2.4" stroke-linecap="round"/>'; }).join(''), { on: 0, now: ['2@pedals'] });
    s += part('<rect class="hl" x="1054" y="136" width="48" height="96" rx="10"/><path d="M1078,172 V226" stroke="#5B6880" stroke-width="4" stroke-linecap="round"/><path d="M1057,160 a21,21 0 1 0 42,0 a21,21 0 1 0 -42,0 Z" fill="#fff" stroke="#C0563F" stroke-width="5"/><text x="1078" y="167" text-anchor="middle" style="font-size:20px;font-weight:700;letter-spacing:-.04em;fill:#22304F">50</text>', { on: 0, now: ['2@road'] });
    s += w.card(96, 504, 344, ['Like at home', 'Pedals, wheel, road signs'], { on: 2, now: ['2@pedals', '2@home'], wait: '@pedals' }, GREEN) + w.card(468, 504, 344, ['In other places', 'The light, and the wipers'], { on: 3, now: ['3@controls'], wait: '@controls' }) + w.card(840, 504, 344, ['You can drive', 'You learn only these few'], { on: 4, now: ['4@drive', '4@few'], wait: '@drive' });
    // he pulls the lever where the light is at home, and the wipers swing
    var a = L(3, '@light', 0), e = L(3, '@wipers', 0) + 150, go = {}, n; for (n = 0; n < 5; n++) go[n] = function (mv) { h.swing(mv); };
    go[3] = function (mv) { h.swing(mv, e); k.fly('lvL', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 300, [4, 16], 1], [a + 900, [4, 16], 1, 'ease-in-out'], [a + 1200, [0, 0], 1]]); };
    return { s: s, go: go };
  };
  // step 4: no lamp
  S[4] = function () {
    var s = h.street(356, 322, 1.14, { car: { now: ['1@car', '3@use'] }, who: { now: [] } }), X = 716;
    s += h.tag('Rental car', 370, 166, { on: 0, now: ['1@car'] }) + h.sheet(X, 106, 468, 376, { on: 0, now: [] });
    // the car at home (the light at the left, and a lamp that comes on), and this car (no lamp at that place)
    var dash = function (odd, o) { return h.dash(X + 234, 298, 1.02, { odd: odd, body: o, gauge: o, left: o, right: o, wheel: o }); };
    s += dash(1, { on: 0, off: '2@home' }) + dash(0, { on: 2, off: '3@this', wait: '@home' }) + dash(1, { on: 3, wait: '@this' });
    s += h.tag('This car', X + 234, 146, { on: 1, off: '2@home', now: [], wait: '@this' }) + h.tag('At home', X + 234, 146, { on: 2, off: '3@this', now: ['2@home'], wait: '@home' }) + h.tag('This car', X + 234, 146, { on: 3, now: ['3@this'], wait: '@this' });
    s += h.lamp(X + 234 - 126, 244, 1, { on: 2, off: '3@this', wait: '@lamp' }) + h.lamp(X + 234 - 126, 244, 0, { on: 3, wait: '@no' });
    s += w.card(96, 504, 530, ['At home', 'A lamp comes on before the trip'], { on: 2, now: ['2@home', '2@lamp'], wait: '@home' }) + w.card(654, 504, 530, ['Here: no lamp', 'You find a fault on the road'], { on: 3, now: ['3@no', '3@fault'], wait: '@no' }, RED);
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['Pedals, wheel, signs', 'What Victor knows', 'functions, conditions, loops', 1, '@python', '@victor', '#DDEBDD'], ['The other controls', 'Few new things', 'the block, the word “or”', 2, '@controls', '@block', '#D8E3F5'], ['The missing lamp', 'No compiler', 'the check comes in the run', 3, '@lamp', '@compiler', '#F0E6D6'], ['The lamp that you add', 'Tests', 'they run before a customer', 4, '@tests', '@tests', '#E7E0F1']], 'The car', 'Python') + tag(640, 596, 'A wrong line can wait for months', { on: 4, now: ['4@wrong', '4@months'], wait: '@wrong' }) }; };

  // step 6: the block
  S[6] = function () {
    var s = '', X = 96, W = 640, KT = [[K('if') + ' (daysLate &lt;= 0) {'], ['    ' + K('return') + ' 0.0'], ['}'], [K('val') + ' fee = balance * rate']], PY = [['    ' + K('if') + ' days_late &lt;= 0:', ['2@colon', '3@lines']], ['        ' + K('return') + ' 0.0', ['3@lines', '3@block']], ['    fee = balance * rate', ['4@line', '4@over']], ['    ' + K('return') + ' round(min(fee, cap), 2)', []]];
    s += w.ide(X, 106, W, 236, 'late_fee.py', { on: 1, now: ['1@file'], wait: '@opens' }) + PY.map(function (q, i) { return w.src(X + 12, 184 + i * 42, W - 24, i + 2, q[0], { on: 1, now: q[1], wait: L(1, '@file', 0) + i * 100 }); }).join('');
    s += w.ide(764, 106, 420, 236, 'LateFee.kt', { on: 2, now: ['2@kotlin', '2@braces'], wait: '@kotlin' }) + KT.map(function (q, i) { return w.src(776, 184 + i * 42, 396, i + 2, q[0], { on: 2, now: [], wait: L(2, '@kotlin', 0) + i * 80 }); }).join('');
    s += w.card(X, 370, 344, ['A colon opens a block', 'Then 4 spaces to the right'], { on: 2, now: ['2@colon', '3@four'], wait: '@colon' }) + w.card(468, 370, 344, ['Back to the left', 'The block is over'], { on: 4, now: ['4@left', '4@over'], wait: '@left' }) + w.card(840, 370, 344, ['The space is code', 'A wrong space is a bug'], { on: 5, now: ['5@space', '5@wrong'], wait: '@space' }, RED) + part('<rect x="145" y="203" width="100" height="36" rx="6" fill="rgba(214,110,90,.30)" stroke="#E08A74" stroke-width="2" stroke-dasharray="6 5"/>', { on: 5, off: 6, wait: '@wrong' }) + w.who('Victor', 180, 578, 1, { on: 0, now: ['1@victor'] }) + tag(700, 540, 'It runs from top to bottom: no main function', { on: 6, now: ['6@main', '6@runs'], wait: '@main' });
    return { s: s };
  };

  // step 7: a label on a value
  S[7] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: -10 }, V1 = A({ x: 330, y: 290, z: 0 }, T), V2 = A({ x: 760, y: 290, z: 0 }, T), N1 = A({ x: 330, y: 180, z: 30 }, T), N2 = A({ x: 760, y: 180, z: 30 }, T);
    s += v.scene(v.shade('l7s', 900, 46, .13) + v.solid('l7a', '120', 260, 110, 'sky', { d: 90, fs: 44, r: 24, sub: 'type: a number' }) + v.solid('l7b', '"paid"', 260, 110, 'sand', { d: 90, fs: 40, r: 24, sub: 'type: a text' }) + v.solid('l7n', 'total', 190, 66, 'blue', { d: 44, fs: 32, r: 18 }), { on: 0 }, 'l7', [2600, '44% 40%']);
    s += w.card(96, 440, 344, ['Kotlin: val total: Int', 'The name has the type'], { on: 2, now: ['2@kotlin', '2@type'], wait: '@kotlin' }) + w.card(468, 440, 344, ['Python: total = 120', 'The name is only a label'], { on: 3, now: ['3@python', '3@label'], wait: '@python' }) + w.card(840, 440, 344, ['The value has the type', 'A number stays a number'], { on: 5, now: ['5@value', '5@stays'], wait: '@value' }, GREEN) + tag(1060, 230, 'total = "paid"', { on: 4, now: ['4@later', '4@text'], wait: '@text' }) + tag(1060, 290, 'No error', { on: 4, now: ['4@complain'], wait: '@complain' });
    tr.l7s = { 0: AT({ x: 560, y: 400, z: -120 }) }; tr.l7a = { 0: H0, 3: function () { return v.slide(V1, L(3, '@value', 0), 640, -260); }, 5: function () { return HOP(V1, L(5, '@value', 0)); } }; tr.l7b = { 0: H0, 4: function () { return v.slide(V2, L(4, '@text', 0) - 300, 640, 260); }, 5: function () { return HOP(V2, L(5, '@type', 0)); } };
    tr.l7n = { 0: AT(N1), 3: function () { return HOP(N1, L(3, '@total', 0)); }, 4: function () { var a = L(4, '@point', 0); return [[0, N1], [a, N1, v.IO], [a + 380, A(N1, { x: 545, y: 130, z: 90 }), v.IO], [a + 760, N2]]; } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 8: the prompt
  S[8] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 700, R = [['>>> 7 / 2', 2, '@seven', ['2@seven'], 0], ['3.5', 2, '@point', ['2@point'], 0], ['>>> -7 // 2', 3, '@two', ['3@slashes'], 0], ['-4', 3, '@down', ['3@down'], 0], ['>>> "1" + 1', 4, '@adds', ['4@adds'], 0], ['<tspan fill="#FFA39A">TypeError: can only concatenate str (not "int") to str</tspan>', 4, '@error', ['4@error', '5@check'], 1]];
    s += w.term(X, 106, 1088, 326, 'Terminal: Python', { on: 1, now: ['1@prompt'], wait: '@sure' }) + w.typ('ty8', X + 12, 176, 1064, '$ uv run python', { on: 1, now: [], wait: '@sure' }, L(1, '@opens', 0) - 150, 45) + w.cmd(X + 12, 215, 1064, '&gt;&gt;&gt; _', { on: 1, off: '2@seven', wait: '@prompt' }) + R.map(function (q, i) { return w.cmd(X + 12, 215 + i * 39, 1064, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.card(X, 454, 344, ['Kotlin: 7 / 2 is 3', 'And -7 / 2 is -3'], { on: 2, now: ['2@kotlin'], wait: '@kotlin' }) + w.card(468, 454, 344, ['Python: // rounds down', 'So -7 // 2 is -4'], { on: 3, now: ['3@rounds'], wait: '@rounds' }) + w.card(840, 454, 344, ['Python checks types', 'When the line runs'], { on: 5, now: ['5@check', '5@runs'], wait: '@check' }, GREEN) + w.note(X, 590, 'Real session, Python 3.13', { on: 2, wait: '@seven' });
    return k.typed({ s: s }, 5);
  };

  // step 9: four places, and 25 falls into the third one
  S[9] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -7 }, px = [180, 420, 660, 900], N = ['balance', 'days_late', 'rate', 'cap'], G = function (i) { return A({ x: px[i], y: 236, z: 0 }, T); }, I = function (i) { return v.on(G(i), { x: 0, y: 18, z: -6 }); };
    s += v.scene(v.shade('d9s', 960, 46, .13) + [['a', '400', 'sky'], ['b', '3', 'sky'], ['c', '0.015', 'white'], ['e', '25', 'white'], ['x', '25', 'clay']].map(function (q) { return v.solid('d9' + q[0], q[1], 150, 62, q[2], { d: 56, fs: 30, r: 16 }); }).join('') + N.map(function (q, i) { return v.glass('d9g' + i, 206, 170, D.txt(0, -56, 25, q, '#17233F', 700), { d: 90, r: 26, e: 7 }); }).join(''), { on: 0 }, 'd9', [2600, '42% 36%']);
    s += tag(900, 362, 'cap: the highest fee', { on: 1, off: 3, now: ['1@highest'], wait: '@highest' });
    s += w.ide(96, 392, 700, 96, 'the call', { on: 3, now: ['3@caller'], wait: 0 }) + w.src(108, 466, 676, 1, F('late_fee') + '(400.0, 3, 25.0)', { on: 3, now: ['3@number', '4@third'], wait: '@sends' });
    s += w.card(96, 512, 344, ['The caller means the cap', 'The third place is the rate'], { on: 4, now: ['4@third', '4@rate'], wait: '@third' }, RED) + w.card(452, 512, 344, ['Default: may be left out', 'Rate 0.015, cap 25'], { on: 2, now: ['2@default'], wait: '@default' }) + w.card(840, 392, 344, ['Right: $6', '400 × 0.015'], { on: 5, now: ['5@right'], wait: '@right' }, GREEN) + w.card(840, 512, 344, ['The customer gets $25', 'And nothing complains'], { on: 5, now: ['5@customer', '5@complains'], wait: '@customer' }, RED);
    tr.d9s = { 0: AT({ x: 560, y: 356, z: -110 }) }; N.forEach(function (q, i) { tr['d9g' + i] = { 0: H0, 1: function () { return v.drop(G(i), L(1, ['@balance', '@days', '@rate', '@cap'][i], 0) - 200, 640, 70); } }; });
    tr.d9a = { 0: H0, 1: function () { return v.drop(I(0), L(1, '@balance', 0) + 500, 560, 90); } }; tr.d9b = { 0: H0, 1: function () { return v.drop(I(1), L(1, '@days', 0) + 500, 560, 90); } }; tr.d9c = { 0: H0, 2: function () { return v.drop(I(2), L(2, '@rate', 0), 560, 90); }, 4: function () { return D.gone(I(2), L(4, '@third', 0)); } }; tr.d9e = { 0: H0, 2: function () { return v.drop(I(3), L(2, '@cap', 0), 560, 90); } };
    tr.d9x = { 0: H0, 3: function () { var p = A(G(2), { y: 118, z: 60 }), a = L(3, '@twenty', 0); return [[0, A(p, { o: 0, x: 1040 })], [a, A(p, { o: 0, x: 1040 })], [a + 80, A(p, { x: 1000 }), v.IO], [a + 700, A(p, { x: 800 })]]; }, 4: function () { var p = A(G(2), { y: 118, z: 60, x: 800 }), a = L(4, '@third', 0) - 300; a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 260, A(p, { x: 660 }), v.IN], [a + 560, I(2)]]; } };
    return { s: s, go: D.play(tr, 5) };
  };
})();
