/* Steps 2 to 9: the issue and the parts, the fire drill (the comparison), the wrapper, the normal day, no answer, no record, the empty answer, the crash */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.z, v = k.studio, G = k.sv, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = h.B, KP = h.KP, C = k.tokd, o = h.o;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', SAND = '#5E9698', P = { rx: -11, ry: -8 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); };
  function steps(n, f) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (m) { f(i, m); }; })(i); return go; }
  k.stepsOf = steps; k.flatAt = at;
  var row = function (x, y, w0, s, on, q, bad) { return w.cmd(x + 12, y, w0 - 24, s, { on: on, now: [on + q], wait: q }, bad); };

  // step 2: the issue, and the parts of the app as blocks
  S[2] = function () {
    var s = '', X = 96, W = 440, N = [['s2a', 'App', 'blue', 700, 300, 150, 120, 1, '@app'], ['s2b', 'Bank', 'sky', 990, 160, 180, 76, 2, '@bank'], ['s2c', 'Policy', 'sky', 990, 262, 180, 76, 3, '@policy'], ['s2d', 'Model', 'sky', 990, 364, 180, 76, 3, '@model'], ['s2e', 'Letter', 'sand', 700, 520, 170, 76, 3, '@letter']];
    s += w.issue(X, 106, W, 238, 'App denies a real payment', 73, { on: 0, now: ['1@issue'] }, { by: 'today', repo: 'pay-help / api' }) + w.comment(X + 16, 236, W - 32, 'customer', [['PAY-302 is real', 'app: no record', { on: 1, wait: '@false' }, '#8E4636']], { on: 0 });
    s += w.who('Mia', 316, 572, 2.1, { on: 0, now: ['1@mia'] });
    s += v.scene(N.map(function (n) { return v.solid(n[0], k.sig(n[1], 30), n[5], n[6], n[2], { d: 56, fs: 29, r: 16 }); }).join('') + ['s2b', 's2c', 's2d'].map(function (q, i) { return v.solid(q + 'x', k.sig(['Bank', 'Policy', 'Model'][i], 30, 1), 180, 76, 'clay', { d: 56, fs: 29, r: 16 }); }).join(''), { on: 0 }, 's2sc', [2600, '68% 40%']);
    s += h.ar('M884,160 C840,160 850,270 812,270', [800, 270], { on: 2, wait: '@reads' }, { a: 180 }) + h.ar('M884,262 C850,262 850,296 812,296', [800, 296], { on: 3, wait: '@rules' }, { a: 180 }) + h.ar('M884,364 C840,364 850,322 812,322', [800, 322], { on: 3, wait: '@makes' }, { a: 180 }) + h.ar('M700,372 V456', [700, 468], { on: 3, wait: '@letter' }, { a: 90 });
    s += w.duo(820, 474, 364, 'Rules in code', 'Compare letter and data', { on: 4, now: ['4@rules'], wait: '@rules' }, GREEN, { on: 4, wait: '@compare' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { N.forEach(function (q, i) { var bad = n === 5 && i > 0 && i < 4; v.move(q[0], false, [[0, n >= q[7] && !bad ? at(q[3], q[4]) : G.GONE]]); if (i > 0 && i < 4) v.move(q[0] + 'x', false, [[0, bad ? at(q[3], q[4]) : G.GONE]]); if (n === q[7]) v.move(q[0], m, v.drop(at(q[3], q[4]), L(n, q[8], 0), 580, 24)); if (m && bad) { var p = at(q[3], q[4]), way = [[0, p], [100, p]]; v.move(q[0], true, way); v.tint(q[0], q[0] + 'x', way, L(5, q[8], 0), 260); } }); }) };
  };

  // step 3: the fire drill in a school
  S[3] = function () {
    var X = 760, W = 424, s = h.hall(o(0), {});
    s += part(k.draw('SchoolHall', 372, 408, 1.3, { a: 'tape' }), KP(o('2@blocks')));
    s += h.kids([[-10, -34], [24, -40], [58, -46], [92, -52]], o(0, '2@class 4@class'), {}) + h.man(h.TEACH, -62, 0, o(0, '2@teacher 4@teacher'), {});
    s += part('<path d="M462,486 h236 a14,14 0 0 1 14,14 v28 a14,14 0 0 1 -14,14 h-236 a14,14 0 0 1 -14,-14 v-28 a14,14 0 0 1 14,-14 Z" fill="#fff" stroke="#8DA3C4" stroke-width="1.8"/><path d="M466,487.4 L446,452 L496,487.4 Z" fill="#fff"/><path d="M466,486 L446,452 L496,486" fill="none" stroke="#8DA3C4" stroke-width="1.8" stroke-linejoin="round"/>' + text(580, 522, 'This door is blocked!', { a: 'middle' }), KP({ on: 4, wait: '@calls' }));
    s += h.tag('Teacher', 190, 612, o(0, '2@teacher 4@teacher')) + h.tag('The class', 340, 612, o(0, '2@class 4@class'));
    s += w.duo(X, 130, W, 'The fire drill', 'Nobody waits for a real fire', { on: 1, now: ['1@drill'], wait: '@real' }, BLUE) + w.duo(X, 246, W, 'One door is blocked', 'On purpose', { on: 2, now: ['2@door'], wait: '@blocks' }, RED, { on: 2, wait: '@purpose' }) + w.duo(X, 362, W, 'Only one', 'So the cause is clear', { on: 3, now: ['3@one'], wait: '@one' }, SAND, { on: 3, wait: '@clear' }) + w.duo(X, 478, W, 'A good class stops', 'It calls the teacher', { on: 4, now: ['4@stops'], wait: '@stops' }, GREEN, { on: 4, wait: '@calls' });
    return { s: s, dy: 0 };
  };

  // step 4: the wrapper as a glass cover, with its code
  S[4] = function () {
    var s = '', X = 96, W = 536, Q = { x: 924, y: 288, z: -60, ry: -16, rx: -18, s: .86 }, D = function (n, y, st, now, q) { return w.src(X + 12, y, W - 24, n, st, { on: 3, now: now || [], wait: q }); };
    s += v.scene(G.html('v4'), { on: 0 }, 'v4m', [2200, '71% 42%']) + w.tag('A fault', 1010, 134, { on: 1, now: ['1@fault'], wait: '@fault' });
    s += w.ide(X, 106, W, 262, 'faults.py', { on: 3, now: ['3@function'], wait: 0 }) + D(1, 184, C.k('def') + ' ' + C.f('slow') + '(name, args):', ['3@function'], '@small') + D(2, 222, '    ' + C.k('if') + ' name == ' + C.s('"get_bill"') + ':', ['3@bank'], '@bank') + D(3, 260, '        time.' + C.f('sleep') + '(' + C.n('60') + ')', ['3@holds'], '@holds') + D(4, 298, '    ' + C.k('return') + ' ' + C.f('tool') + '(name, args)', [], '@holds');
    s += w.duo(X, 392, W, 'The app stays the same', 'The real bank too', { on: 2, now: ['2@change'], wait: '@app' }, GREEN, { on: 2, wait: '@real' }) + w.duo(X, 506, 340, 'The app does not know it', 'So it acts as on a bad day', { on: 4, now: ['4@know'], wait: '@know' }, BLUE, { on: 4, wait: '@bad' }) + w.duo(470, 506, 520, 'One thing at a time', 'With two faults, the cause is not clear', { on: 5, now: ['5@one'], wait: '@one' }, SAND, { on: 5, wait: '@two' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { v.move('v4g', false, [[0, Q]]); var bad = Object.assign(G.all('base'), { bank: 'bad' }); G.set('v4', n < 3 ? G.all('base') : bad, n > 0 ? 'bank' : ''); if (!m) return; if (n === 1) G.cover('v4', 'bank', L(1, '@fault', 0)); if (n === 3) G.turn('v4', 'bank', 'base', 'bad', L(3, '@holds', 0)); }) };
  };

  // step 5: twelve runs with no fault
  S[5] = function () {
    var s = '', N = Array.apply(null, Array(12)).map(function (q, i) { return at(180 + (i % 6) * 104, 226 + Math.floor(i / 6) * 118); });
    s += w.who('Mia', 640, 420, 2.6, { on: 0, off: '1@six', now: ['1@mia'] }) + w.txt(130, 134, '6 cases, 2 runs for each', { on: 1, now: ['1@six'], wait: '@six' }, B) + v.scene(N.map(function (q, i) { return v.solid('d5' + i, '', 78, 78, 'slate', { d: 50, r: 14 }) + v.solid('e5' + i, '', 78, 78, i < 10 ? 'mint' : 'sand', { d: 50, r: 14 }); }).join(''), { on: 0 }, 'n5', [2600, '34% 38%']);
    s += w.duo(130, 446, 270, '10 are solved', 'The rules pass', { on: 2, now: ['2@ten'], wait: '@ten' }, GREEN, { on: 2, wait: '@solved' }) + w.duo(424, 446, 310, '2 stop', 'A person sees why', { on: 2, now: ['2@two'], wait: '@two' }, SAND, { on: 2, wait: '@person' });
    s += w.paper(800, 106, 384, 300, 'Look here first', NAVY, { on: 3, now: ['3@number'], wait: '@number' }) + part('<text x="992" y="318" text-anchor="middle" style="font-size:120px;font-weight:700;fill:#4C7A57">0</text>', KP({ on: 3, wait: '@zero' })) + w.txt(992, 374, 'wrong letters go out', { on: 3, now: [], wait: '@wrong' }, { a: 'middle' }) + w.duo(800, 446, 384, 'With each fault', 'This number must stay 0', { on: 4, now: ['4@fault'], wait: '@fault' }, NAVY, { on: 4, wait: '@number' });
    return { s: s, dy: 4, go: steps(4, function (n, m) { N.forEach(function (q, i) { v.move('d5' + i, false, [[0, n === 1 ? q : G.GONE]]); v.move('e5' + i, false, [[0, n > 1 ? q : G.GONE]]); if (n === 1) v.move('d5' + i, m, v.drop(q, L(1, '@six', 0) + i * 70, 460, 20)); if (n === 2 && m) { var a = L(2, i < 10 ? '@ten' : '@two', 0) + (i % 10) * 60, way = [[0, q], [a, q, v.OUT], [a + 200, Object.assign({}, q, { y: q.y - 14 }), v.IO], [a + 560, q]]; v.move('d5' + i, true, way); v.tint('d5' + i, 'e5' + i, way, a + 80, 220); } }); }) };
  };

  // step 6: the bank does not answer. Real output of d5_faults.py "slow tool"
  S[6] = function () {
    k.dir = 'api';
    var s = '', T = [['t6a', '5 s', 'sand', 372, 150, 2, '@five'], ['t6b', '5 s more', 'sand', 582, 190, 2, '@tries'], ['t6c', 'Stop', 'clay', 784, 130, 2, '@stops']];
    s += v.scene(v.solid('t60', 'App calls', 170, 76, 'blue', { d: 54, fs: 28, r: 15 }) + T.map(function (q) { return v.solid(q[0], q[1], q[4], 76, q[2], { d: 54, fs: 28, r: 15 }); }).join('') + v.solid('t6m', k.sig('Model', 30), 170, 76, 'slate', { d: 54, fs: 28, r: 15 }) + v.solid('t6k', k.sig('Bank', 30, 1), 170, 76, 'clay', { d: 54, fs: 28, r: 15 }), { on: 0 }, 't6s', [2600, '46% 28%']);
    s += w.tag('no answer', 372, 272, { on: 2, now: ['2@five'], wait: '@five' }) + w.tag('no answer', 582, 272, { on: 2, now: ['2@tries'], wait: '@tries' }) + w.tag('no answer', 1084, 272, { on: 1, off: 5, now: ['1@answer'], wait: '@answer' }) + w.tag('never called', 1084, 272, { on: 5, now: ['5@model'], wait: '@never' });
    s += w.term(96, 306, 1088, 172, 'Terminal', { on: 4, now: ['4@reason'], wait: 0 }) + w.cmd(108, 378, 1064, '$ uv run python -m faults "slow tool"', { on: 4, now: [], wait: 0 }) + row(96, 414, 1088, '<tspan fill="#FFA39A">12 x FAILED: get_bill gave no answer in 5 s. Do not guess the data.</tspan>', 4, '@answer', 1) + row(96, 450, 1088, 'solved 0 of 12, wrong out 0, stopped 12. 0 tokens', 5, '@tokens');
    s += w.duo(96, 500, 340, 'A time limit', 'Then one more try', { on: 2, now: ['2@limit'], wait: '@limit' }, BLUE, { on: 2, wait: '@tries' }) + w.duo(470, 500, 340, 'This call only reads', 'So a second try is safe', { on: 3, now: ['3@safe'], wait: '@safe' }, GREEN) + w.duo(844, 500, 340, 'No tokens', 'No invented bill', { on: 5, now: ['5@invent'], wait: '@invent' }, TEAL);
    return { s: s, dy: 0, go: steps(5, function (n, m) { v.move('t60', false, [[0, n ? at(184, 190) : G.GONE]]); if (n === 1) v.move('t60', m, v.drop(at(184, 190), L(1, '@call', 0), 560, 24)); T.forEach(function (q) { v.move(q[0], false, [[0, n >= 2 ? at(q[3], 190) : G.GONE]]); if (n === 2) v.move(q[0], m, v.drop(at(q[3], 190), L(2, q[6], 0), 560, 24)); }); v.move('t6k', false, [[0, n && n < 5 ? at(1084, 190) : G.GONE]]); if (n === 1) v.move('t6k', m, v.drop(at(1084, 190), L(1, '@bank', 0), 560, 24)); v.move('t6m', false, [[0, n >= 5 ? at(1084, 190) : G.GONE]]); if (n === 5) v.move('t6m', m, v.drop(at(1084, 190), L(5, '@model', 0), 560, 24)); }) };
  };

  // step 7: no record is an answer; no answer is not
  S[7] = function () {
    var s = '', D = function (n, y, st, on, q, m) { return w.src(108, y, 1064, n, st, { on: on, now: on ? [on + q] : ['1@fault'], wait: on ? q : 0 }, m); };
    s += w.ide(96, 102, 1088, 112, 'checker.py, before', { on: 0, now: ['1@fault'] }) + w.ide(96, 456, 1088, 186, 'checker.py, after', { on: 5, now: ['5@two'], wait: 0 }) + w.src(108, 182, 1064, 1, 'if err: return None              # each error: "no record"', { on: 1, now: ['2@line'], wait: '@fault' }, 'del') + D(1, 534, C.k('if') + ' text.' + C.f('startswith') + '(' + C.s('"FAILED"') + '):', 5, '@two', 'add') + D(2, 574, '    ' + C.k('raise') + ' ' + C.f('Stop') + '(text)', 5, '@ends', 'add') + D(3, 614, C.k('return') + ' ' + C.n('None') + ' ' + C.k('if') + ' err ' + C.k('else') + ' json.' + C.f('loads') + '(text)', 5, '@record', 'add');
    s += v.scene(v.solid('r7a', 'No record', 250, 78, 'mint', { d: 58, fs: 31, r: 16 }) + v.solid('r7b', 'No answer', 250, 78, 'clay', { d: 58, fs: 31, r: 16 }), { on: 0 }, 'r7', [2600, '50% 66%']);
    s += w.duo(400, 234, 370, 'The bank looked', 'And found nothing', { on: 3, now: ['3@looked'], wait: '@looked' }, GREEN, { on: 3, wait: '@found' }) + w.duo(400, 346, 370, 'Nobody knows', 'If the payment exists', { on: 4, now: ['4@nobody'], wait: '@nobody' }, RED) + w.duo(814, 234, 370, 'An answer', 'For the customer', { on: 5, now: ['5@customer'], wait: '@answer' }, GREEN, { on: 5, wait: '@customer' }) + w.duo(814, 346, 370, 'A stop with a reason', 'For a person', { on: 5, now: ['5@person'], wait: '@goes' }, SAND, { on: 5, wait: '@person' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { [['r7a', 280, 3, '@record'], ['r7b', 394, 4, '@answer']].forEach(function (q) { v.move(q[0], false, [[0, n >= q[2] ? at(236, q[1]) : G.GONE]]); if (n === q[2]) v.move(q[0], m, v.drop(at(236, q[1]), L(n, q[3], 0), 580, 24)); }); }) };
  };

  // step 8: the status is ok, the box is empty
  S[8] = function () {
    k.dir = 'api';
    var s = '', g = Object.assign({ x: 490, y: 226, z: 0 }, P);
    s += v.scene(v.solid('b8', k.sig('Bank', 32), 170, 90, 'sky', { d: 58, fs: 30, r: 16 }) + v.solid('o8', 'status: ok', 200, 58, 'mint', { d: 48, fs: 27, r: 13 }) + v.glass('g8', 230, 130, '', { d: 120, r: 22, e: 7 }) + v.solid('p8', 'App', 170, 90, 'blue', { d: 58, fs: 30, r: 16 }), { on: 0 }, 'e8', [2600, '40% 32%']);
    s += w.ar('M292,226 H346', [358, 226], { on: 1, wait: '@says' }) + w.ar('M628,226 H686', [698, 226], { on: 1, wait: '@sends' }) + w.txt(490, 332, 'no data', { on: 1, now: ['1@data'], wait: '@data' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' });
    s += w.duo(910, 112, 274, 'Only the status?', 'An empty bill', { on: 2, now: ['2@status'], wait: '@status' }, RED, { on: 2, wait: '@empty' }) + w.duo(910, 230, 274, 'Look at the data', 'Empty: try, stop', { on: 3, now: ['3@looks'], wait: '@data' }, GREEN, { on: 3, wait: '@empty' });
    s += w.term(96, 360, 1088, 140, 'Terminal', { on: 3, now: [], wait: '@empty' }) + w.cmd(108, 434, 1064, '$ uv run python -m faults "empty tool"', { on: 3, now: [], wait: '@empty' }) + row(96, 472, 1088, '<tspan fill="#FFA39A">12 x FAILED: get_bill returned no data. Do not guess the data.</tspan>', 3, '@stops', 1);
    s += w.duo(96, 516, 520, 'The model gives an empty reply', 'The app asks for this one part again', { on: 4, now: ['4@model'], wait: '@model' }, PLUM, { on: 4, wait: '@asks' }) + w.duo(664, 516, 520, 'One more call', '0 wrong letters in 12 runs', { on: 5, now: ['5@one'], wait: '@one' }, GREEN, { on: 5, wait: '@wrong' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { var W0 = { b8: [at(190, 226), '@second'], g8: [g, '@sends'], o8: [at(490, 134), '@well'], p8: [at(790, 226), '@data'] }; Object.keys(W0).forEach(function (q) { v.move(q, false, [[0, n >= 1 ? W0[q][0] : G.GONE]]); if (n === 1) v.move(q, m, v.drop(W0[q][0], L(1, W0[q][1], 0), 580, 24)); }); }) };
  };

  // step 9: three calls, the saved state, the resume
  S[9] = function () {
    var s = '', X = [230, 500, 770], N = ['1 Question', '2 Plan', '3 Letter'];
    s += v.scene(v.shade('sh9', 700, 70, .15) + v.solid('bd9', '', 640, 24, 'slate', { d: 130, r: 10 }) + N.map(function (q, i) { return v.solid('c9' + i, q, 200, 80, 'sky', { d: 56, fs: 29, r: 16 }) + v.solid('k9' + i, q, 180, 66, 'mint', { d: 54, fs: 27, r: 14 }); }).join('') + v.solid('x9', '3 Letter', 200, 80, 'clay', { d: 56, fs: 29, r: 16 }) + v.solid('n9', '3 Letter', 200, 80, 'blue', { d: 56, fs: 29, r: 16 }), { on: 0 }, 'c9s', [2600, '40% 40%']);
    s += w.txt(130, 134, 'Calls to the model', { on: 0, now: ['2@calls'] }, B) + w.tag('the program dies', 770, 270, { on: 1, off: 4, now: ['1@dies'], wait: '@dies' }) + w.tag('runs again', 770, 270, { on: 4, now: ['4@again'], wait: '@again' }) + w.txt(130, 470, 'Saved state: one file', { on: 3, now: ['3@file'], wait: '@file' }, B);
    s += w.duo(916, 112, 268, '2 are finished', 'The letter is open', { on: 2, now: ['2@finished'], wait: '@finished' }, GREEN, { on: 2, wait: '@letter' }) + w.duo(916, 232, 268, 'Each result', 'is in the file', { on: 3, now: ['3@saved'], wait: '@saved' }, TEAL) + w.duo(916, 352, 268, 'A resume', 'Only the letter runs', { on: 4, now: ['4@resume'], wait: '@only' }, BLUE);
    s += w.duo(96, 510, 1088, '12 of 12 runs kept their finished calls', 'After the crash, the next start pays only for the open call', { on: 5, now: ['5@twelve'], wait: '@twelve' }, GREEN, { on: 5, wait: '@kept' });
    return { s: s, dy: 0, go: steps(5, function (n, m) {
      v.move('sh9', false, [[0, { x: 440, y: 444, z: -90, o: n > 2 ? 1 : 0 }]]); v.move('bd9', false, [[0, n > 2 ? Object.assign(at(410, 424), { rx: -24 }) : G.GONE]]);
      X.forEach(function (x, i) { v.move('c9' + i, false, [[0, i === 2 && n > 0 ? G.GONE : at(x, 200)]]); var p = Object.assign(at(200 + i * 210, 364), { z: 20 }); v.move('k9' + i, false, [[0, n > 2 && i < 2 ? p : G.GONE]]); if (n === 3 && i < 2) v.move('k9' + i, m, v.drop(p, L(3, '@saved', 0) + i * 240, 620, 120)); });
      v.move('x9', false, [[0, n > 0 && n < 4 ? at(X[2], 200) : G.GONE]]); v.move('n9', false, [[0, n > 3 ? at(X[2], 200) : G.GONE]]); if (!m) return; var p2 = at(X[2], 200), way = [[0, p2], [100, p2]];
      if (n === 1) { v.move('c92', true, way); v.tint('c92', 'x9', way, L(1, '@dies', 0), 260); } if (n === 4) { v.move('x9', true, way); v.tint('x9', 'n9', way, L(4, '@only', 0), 260); } }) };
  };
})();
