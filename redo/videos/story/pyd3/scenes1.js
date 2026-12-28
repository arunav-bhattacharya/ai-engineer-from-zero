/* Steps 2 to 8: the issue and the function, the hint as a note, the warehouse (the comparison), the type checker, where it runs, a name that can be missing, three records */
(function () {
  var k = KIT, S = k.S, z = k.zz, w = k.z, v = k.studio, draw = k.draw, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, KP = z.KP, B = z.B, C = k.tokd, GONE = k.jn.GONE;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', SAND = '#5E9698', NO = 'font-weight:650;fill:#8E4636', P = { rx: -11, ry: -8 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); };
  function steps(n, f) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (m) { f(i, m); }; })(i); return go; }
  k.stepsOf = steps; k.flatAt = at;
  // blocks of a flat 3D scene: [id, text, color, x, y, w, h, first beat, word, last beat, sub]
  k.blocks = function (id, N, where, n) { return { s: v.scene(N.map(function (q) { return v.solid(q[0], q[1], q[5], q[6], q[2], { d: 54, fs: 28, r: 16, sub: q[10] || '' }); }).join(''), { on: 0 }, id, [2600, where]), go: function (b, m) { N.forEach(function (q) { var here = b >= q[7] && !(q[9] && b >= q[9]); v.move(q[0], false, [[0, here ? at(q[3], q[4]) : GONE]]); if (b === q[7]) v.move(q[0], m, v.drop(at(q[3], q[4]), q[8] ? L(b, q[8], 0) : 150, 560, 24)); }); } }; };
  var DEF = C.k('def') + ' ' + C.f('add_fee') + '(amount: ' + C.f('float') + ', fee: ' + C.f('float') + '):';

  // step 2: the issue, the function, the JSON
  S[2] = function () {
    var s = '', X = 96, W = 470, R2 = 590, RW = 594;
    s += w.issue(X, 106, W, 238, 'Total is 1001.50', 31, { on: 0, now: ['1@issue'] }, { by: 'today', repo: 'bills / service' }) + w.comment(X + 16, 236, W - 32, 'support', [['Paid $100 + $1.50', 'bill: $1001.50', { on: 1, wait: '@wrong' }, '#8E4636']], { on: 0 });
    s += w.who('Victor', 330, 578, 2, { on: 0, now: ['1@victor', '5@why'] });
    s += w.ide(R2, 106, RW, 158, 'fees.py', { on: 1, now: ['2@function'], wait: 0 }) + w.src(R2 + 12, 184, RW - 24, 1, DEF, { on: 1, now: ['2@amount', '3@float'], wait: 300 }) + w.src(R2 + 12, 226, RW - 24, 2, '    ' + C.k('return') + ' amount + fee', { on: 1, now: ['2@sum'], wait: 500 });
    s += w.duo(R2, 288, RW, 'float: a number with decimals', 'In Kotlin, a text cannot go in here', { on: 3, now: ['3@float'], wait: '@number' }, BLUE, { on: 3, wait: '@kotlin' });
    s += w.ide(R2, 406, RW, 158, 'payment.json', { on: 4, now: ['4@json'], wait: '@json' }) + w.src(R2 + 12, 484, RW - 24, 1, '{ ' + C.s('"biller"') + ': ' + C.s('"Power Co"') + ',', { on: 4, now: [], wait: '@json' }) + w.src(R2 + 12, 526, RW - 24, 2, '  ' + C.s('"amount"') + ': ' + C.s('"100"') + ', ' + C.s('"fee"') + ': ' + C.s('"1.5"') + ' }', { on: 4, now: ['4@amount', '5@text'], wait: '@amount' });
    return { s: s, dy: 0 };
  };

  // step 3: a hint is a note; two texts stick together
  S[3] = function () {
    var s = '', q = k.blocks('b3', [['h3', 'float', 'sand', 300, 170, 200, 62, 1, '@types'], ['a3', '"100"', 'sky', 250, 300, 190, 84, 3, '@two', 4], ['b3b', '"1.5"', 'violet', 530, 300, 170, 84, 3, '@texts', 4], ['j3', '"1001.5"', 'clay', 388, 300, 360, 84, 4, '@side']], '34% 38%', 5);
    s += q.s + w.tag('+', 390, 300, { on: 3, off: 4, now: ['3@plus'], wait: '@plus' }) + w.txt(430, 180, 'a hint: only a note', { on: 1, now: ['1@note'], wait: '@note' }, B);
    s += w.duo(760, 112, 424, 'For people and for tools', 'Not for the running program', { on: 1, now: ['1@people'], wait: '@people' }, SAND, { on: 2, wait: '@itself' }) + w.duo(760, 230, 424, 'Plus joins two texts', 'With numbers, it adds them', { on: 3, now: ['3@join'], wait: '@join' }, BLUE) + w.duo(760, 348, 424, 'It looks like a number', 'So nobody sees the fault', { on: 5, now: ['5@looks'], wait: '@looks' }, RED);
    s += w.term(96, 456, 532, 152, 'Python: two numbers', { on: 3, now: [], wait: 0 }).replace('>zsh<', '>python<') + w.cmd(108, 534, 508, '&gt;&gt;&gt; add_fee(100.0, 1.5)', { on: 3, now: [], wait: 0 }) + w.cmd(108, 578, 508, '101.5', { on: 3, now: [], wait: 0 });
    s += w.term(652, 456, 532, 152, 'Python: two texts', { on: 3, now: [], wait: '@call' }).replace('>zsh<', '>python<') + w.cmd(664, 534, 508, '&gt;&gt;&gt; add_fee("100", "1.5")', { on: 3, now: ['3@goes'], wait: '@call' }) + w.cmd(664, 578, 508, '<tspan fill="#FFA39A">\'1001.5\'</tspan>', { on: 4, now: ['4@one'], wait: '@look' }, 1);
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  var label4 = function (t, p, to) { return k.label(p[0], p[1], t, to); };
  // step 4: a warehouse with a receiving desk
  S[4] = function () {
    var R = { x: 390, y: 420, f: 1.55 }, HAND = { top: '#5E9698', topD: '#47787B', hair: '#3A2C28', cut: 'bob', pants: '#36425C', pantsD: '#2A3550' }, q = function (u, vv, h) { return z.at(R, u, vv, h); }, D = [4, -4], c = q(D[0], D[1]), wk = q(D[0] - 22, D[1] + 27), TB = 28, bx = q(D[0] + 14, D[1] + 1, TB), sh = q(-4, 55, 80), dr = q(-78, 0), od = q(D[0] - 19, D[1] - 3, TB), out = q(-66, -4), X = 736, F = R.f * .62;
    // a small sheet that lies on the desk: the order
    var pt = function (u, vv) { var e = q(u, vv, TB + .4); return e[0].toFixed(1) + ',' + e[1].toFixed(1); }, u0 = D[0] - 31, v0 = D[1] - 14, sheet = '<path d="M' + pt(u0, v0) + ' L' + pt(u0 + 20, v0) + ' L' + pt(u0 + 20, v0 + 24) + ' L' + pt(u0, v0 + 24) + ' Z" fill="#fff" stroke="#6E7F9E" stroke-width="1.4" stroke-linejoin="round"/>' + [18, 13, 8].map(function (e, i) { return '<path d="M' + pt(u0 + 4, v0 + e) + ' L' + pt(u0 + (i === 2 ? 11 : 16), v0 + e) + '" stroke="' + (i ? '#A9B5CB' : NAVY) + '" stroke-width="2.4" stroke-linecap="round"/>'; }).join('');
    // the open box with the stones, and the list of faults that goes on it
    var stones = draw('MoveBox', bx[0], bx[1], F, { open: 1, label: 'plates', p: 'back' }) + draw('Stones', bx[0], bx[1] - 24 * F, F * 1.15) + draw('MoveBox', bx[0], bx[1], F, { open: 1, label: 'plates', p: 'front' });
    var lx = bx[0] + 4, ly = bx[1] - 74, list = '<g><rect x="' + (lx - 19) + '" y="' + ly + '" width="42" height="54" rx="4" fill="#fff" stroke="#6E7F9E" stroke-width="1.4"/>' + [14, 27, 40].map(function (e) { return '<path d="M' + (lx - 12) + ',' + (ly + e - 3) + ' l6,6 m0,-6 l-6,6" stroke="#B4513C" stroke-width="2.2" stroke-linecap="round"/><path d="M' + lx + ',' + (ly + e) + ' h15" stroke="#C98B7D" stroke-width="2.6" stroke-linecap="round"/>'; }).join('') + '</g>';
    var s = part(k.under(R.x, R.y, 112, 70, R.f) + draw('Warehouse', R.x, R.y, R.f), KP({ on: 0, now: ['1@warehouse'] }));
    s += part('<g id="sb">' + draw('MoveBox', sh[0], sh[1], F, { label: 'plates' }) + '</g>', KP({ on: 3, off: 4, now: ['3@shelf'], wait: '@box' }));
    s += part(k.halo(wk[0], wk[1], 44, 21) + draw('Figure', wk[0], wk[1], R.f, HAND), { on: 0, off: '4@opens', now: ['2@worker', '4@worker'] }) + part(k.halo(wk[0], wk[1], 44, 21) + draw('Figure', wk[0], wk[1], R.f, Object.assign({ pose: 'type' }, HAND)), { on: 4, now: ['4@opens', '4@compares'], wait: '@opens' });
    s += part(k.halo(c[0], c[1], 88, 46) + draw('PackTable', c[0], c[1], R.f), KP({ on: 4, now: ['4@desk'], wait: '@receiving' })) + part(sheet, KP({ on: 4, now: [], wait: '@desk' })) + part(draw('MoveBox', bx[0], bx[1], F, { label: 'plates' }), KP({ on: 4, off: '4@opens', wait: '@desk' }));
    s += part('<g id="bb">' + stones + part(list, KP({ on: 5, wait: '@list' })) + '</g>', KP({ on: 4, wait: '@opens' }));
    s += part(label4('Order: plates', q(-22, -56), od), { on: 4, off: 5, now: ['4@order'], wait: '@compares' }) + part(label4('List of faults', q(-20, -56), [out[0] + 6, out[1] - 24]), { on: 5, now: ['5@list'], wait: '@list' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="106" width="460" height="252" rx="18"/><rect class="sheet" x="' + X + '" y="112" width="448" height="240" rx="14"/>', KP({ on: 1, now: ['1@box'], wait: '@box' })) + part(draw('MoveBox', 960, 268, 1.6, { label: 'plates' }), KP({ on: 1, off: '2@stones', wait: '@box' })) + part(draw('MoveBox', 960, 268, 1.6, { open: 1, label: 'plates', p: 'back' }) + draw('Stones', 960, 268 - 24 * 1.6, 1.6 * 1.15) + draw('MoveBox', 960, 268, 1.6, { open: 1, label: 'plates', p: 'front' }), KP({ on: 2, wait: '@stones' }));
    s += w.txt(X + 22, 334, 'Label: plates', { on: 1, now: [], wait: '@plates' }, B) + w.txt(X + 426, 334, 'Inside: stones', { on: 2, now: [], wait: '@stones' }, { a: 'end', s: NO });
    s += w.duo(X, 376, 448, 'Nobody opens it', 'The stones go to the shelf', { on: 3, now: ['3@nobody'], wait: '@nobody' }, RED, { on: 3, wait: '@shelf' }) + w.duo(X, 494, 448, 'The receiving desk opens each box', 'A bad box goes back with a list', { on: 4, now: ['4@receiving', '5@list'], wait: '@receiving' }, GREEN, { on: 5, wait: '@back' });
    var E = 'cubic-bezier(.4,0,.2,1)', d1 = [dr[0] - sh[0], dr[1] - sh[1]], up = [d1[0] * .5, -46], t1 = L(3, '@go', 0), d2 = [out[0] - bx[0], out[1] - bx[1]], t2 = L(5, '@goes', 0);
    // 3: the closed box goes from the door up to the shelf. 5: the bad box goes from the desk back to the door
    return { s: s, dy: 0, go: { 3: function (mv) { k.fly('sb', mv, [[0, d1, 1], [t1, d1, 1, E], [t1 + 500, up, 1, E], [t1 + 1000, [0, 0], 1]]); }, 4: function (mv) { k.fly('bb', mv, [[0, [0, 0], 1]]); }, 5: function (mv) { k.fly('bb', mv, [[0, [0, 0], 1], [t2, [0, 0], 1, E], [t2 + 450, [d2[0] * .5, d2[1] * .5 - 40], 1, E], [t2 + 950, d2, 1]]); } } };
  };

  // step 5: the type checker. The lines are the output of mypy for this file
  S[5] = function () {
    k.dir = 'bill-service';
    var s = '', X = 96, q = k.blocks('b5', [['l5', 'float', 'sand', 640, 420, 330, 130, 1, '@hint', 4, 'the label']], '50% 50%', 5);
    s += q.s + k.duoI('find', X, 106, 570, 'A type checker: mypy', 'It reads your files, and does not run them', { on: 2, now: ['2@checker'], wait: '@checker' }, 0, { on: 3, wait: '@reads' }) + w.duo(690, 106, 494, 'It compares each call', 'With the hints of the function', { on: 3, now: ['3@compares'], wait: '@compares' }, BLUE, { on: 3, wait: '@hints' });
    s += w.ltag('The hint is the label. Who reads it?', X, 236, { on: 1, now: ['1@label'], wait: '@label' });
    s += w.ide(X, 266, 526, 112, 'hints_demo.py', { on: 4, now: ['4@file'], wait: 0 }) + w.src(X + 12, 346, 502, 7, C.f('add_fee') + '(' + C.s('"100"') + ', ' + C.s('"1.5"') + ')', { on: 4, off: 5, now: ['4@call'], wait: 200 }) + w.src(X + 12, 346, 502, 7, C.f('add_fee') + '(' + C.n('100.0') + ', ' + C.n('1.5') + ')', { on: 5, now: ['5@numbers'], wait: 0 });
    s += w.duo(646, 274, 538, '2 errors in one line', 'Each value is a text', { on: 4, now: ['4@errors'], wait: '@errors' }, RED, { on: 4, wait: '@value' });
    s += w.term(X, 400, 1088, 240, 'Terminal', { on: 4, now: ['4@finds'], wait: 300 }) + w.typ('ty5', X + 12, 468, 1064, '$ mypy hints_demo.py', { on: 4, now: [], wait: 300 }, L(4, '@small'), 45) + w.cmd(X + 12, 505, 1064, '<tspan fill="#FFA39A">hints_demo.py:7: error: Argument 1 … has incompatible type "str"; expected "float"</tspan>', { on: 4, now: ['4@two'], wait: '@finds' }, 1) + w.cmd(X + 12, 542, 1064, '<tspan fill="#FFA39A">hints_demo.py:7: error: Argument 2 … has incompatible type "str"; expected "float"</tspan>', { on: 4, now: ['4@two'], wait: L(4, '@finds') + 250 }, 1) + w.cmd(X + 12, 579, 1064, '$ mypy hints_demo.py', { on: 5, now: [], wait: '@and' }) + w.cmd(X + 12, 614, 1064, 'Success: no issues found in 1 source file', { on: 5, now: ['5@no'], wait: '@no' });
    return k.typed({ s: s, dy: 0, go: steps(5, q.go) }, 5);
  };

  // step 6: the editor and the pull request
  S[6] = function () {
    k.dir = 'bill-service';
    var s = '', X = 96, W = 640, R2 = 760, RW = 424, wave = 'M' + (X + 170) + ',262 ' + Array.apply(null, Array(9)).map(function () { return 'q4,-6 8,0 q4,6 8,0'; }).join(' ');
    s += w.num(112, 134, 1, { on: 2, wait: '@first' }) + w.txt(140, 142, 'Your editor', { on: 2, now: ['2@editor'], wait: '@first' }, B) + w.ide(X, 162, W, 150, 'hints_demo.py', { on: 2, now: ['2@editor'], wait: '@first' }) + w.src(X + 12, 250, W - 24, 7, C.f('add_fee') + '(' + C.s('"100"') + ', ' + C.s('"1.5"') + ')', { on: 2, now: ['2@call'], wait: '@first' }) + part('<path d="' + wave + '" fill="none" stroke="#E07A6A" stroke-width="2.6"/>', KP({ on: 2, wait: '@red' }));
    s += w.duo(R2, 162, RW, 'A red line', 'While you type', { on: 2, now: ['2@red'], wait: '@red' }, RED, { on: 2, wait: '@type' });
    s += w.num(112, 356, 2, { on: 3, wait: '@second' }) + w.txt(140, 364, 'The pull request', { on: 3, now: ['3@pull'], wait: '@second' }, B) + w.pr(X, 384, W, 150, 'Add a fee', 32, { on: 3, now: ['3@pull'], wait: '@second' }) + part('<circle cx="' + (X + 40) + '" cy="486" r="15" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/><path d="M' + (X + 35) + ',481 l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>' + text(X + 66, 494, 'mypy: 2 errors', { s: NO }), KP({ on: 3, wait: '@wrong' }));
    s += w.duo(R2, 384, RW, 'No merge', 'The wrong call does not go in', { on: 3, now: ['3@stops'], wait: '@stops' }, RED, { on: 3, wait: '@merge' }) + w.duo(R2, 506, RW, 'Kotlin: the compiler does it', 'Python: you switch it on', { on: 4, now: ['4@compiler'], wait: '@kotlin' }, PLUM, { on: 4, wait: '@python' });
    s += w.term(X, 162, W, 120, 'Terminal', { on: 0, off: 2, now: ['1@remember'] }) + w.cmd(X + 12, 246, W - 24, '$ mypy hints_demo.py', { on: 0, off: 2, now: ['1@command'] });
    s += w.ltag('Let it run by itself', R2, 134, { on: 1, now: ['1@run'], wait: '@itself' });
    return { s: s, dy: 0 };
  };

  // step 7: a name or None. Real output of narrow_demo.py
  S[7] = function () {
    var s = '', X = 96, W = 610, D = function (n, y, st, on, q, now, m) { return w.src(X + 12, y, W - 24, n, st, { on: on, now: now || [], wait: q }, m); };
    s += w.ide(X, 106, W, 238, 'names.py', { on: 0, now: ['1@function'] }) + D(1, 184, C.k('def') + ' ' + C.f('label') + '(name: ' + C.f('str') + ' | ' + C.k('None') + ') -&gt; ' + C.f('str') + ':', 1, '@another', ['2@none']) + D(2, 224, '    ' + C.k('if') + ' name ' + C.k('is') + ' ' + C.k('None') + ':', 4, '@check', ['4@none'], 'add') + D(3, 264, '        ' + C.k('return') + ' ' + C.s('"UNKNOWN"'), 4, '@unknown', ['4@unknown'], 'add') + D(4, 304, '    ' + C.k('return') + ' name.' + C.f('upper') + '()', 1, '@writes', ['1@capital', '5@line']);
    var q = k.blocks('b7', [['n7', 'Power Co', 'sky', 830, 170, 190, 78, 1, '@company'], ['u7', 'POWER CO', 'mint', 1080, 170, 200, 78, 1, '@letters'], ['m7', 'None', 'clay', 830, 284, 190, 78, 2, '@missing'], ['k7', 'UNKNOWN', 'mint', 1080, 284, 200, 78, 4, '@unknown']], '75% 32%', 5);
    s += q.s + w.ar('M936,170 H956', [968, 170], { on: 1, wait: '@letters' }) + w.ar('M936,284 H956', [968, 284], { on: 4, wait: '@unknown' }) + w.tag('stops', 1074, 284, { on: 3, off: 4, now: ['3@stops'], wait: '@stops' });
    s += w.term(X, 362, 1088, 126, 'Terminal: Python', { on: 3, now: [], wait: 0 }).replace('>zsh<', '>python<') + w.cmd(X + 12, 430, 1064, '&gt;&gt;&gt; label(None)', { on: 3, now: [], wait: 0 }) + w.cmd(X + 12, 465, 1064, '<tspan fill="#FFA39A">AttributeError: \'NoneType\' object has no attribute \'upper\'</tspan>', { on: 3, now: ['3@error'], wait: '@stops' }, 1);
    s += w.duo(X, 504, 340, 'str | None', 'Kotlin: String?', { on: 2, now: ['2@write'], wait: '@write' }, BLUE, { on: 2, wait: '@write' }) + w.duo(470, 504, 340, 'None: no value', 'No capital letters', { on: 3, now: ['3@none'], wait: '@none' }, RED, { on: 3, wait: '@capital' }) + w.duo(844, 504, 340, 'After the check', 'The name is a text', { on: 5, now: ['5@after'], wait: '@after' }, GREEN, { on: 5, wait: '@text' });
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 8: three gates and the same bad payment. Real output of three_records.py
  S[8] = function () {
    var s = '', X = [250, 640, 1030], NM = ['Typed dict', 'Dataclass', 'Pydantic'], T = [[3, '@typed'], [4, '@dataclass'], [5, '@pydantic']], gl = function (i) { return Object.assign(at(X[i], 236), {}); }, bl = function (i, dy) { return Object.assign(at(X[i], 236 + (dy || 0)), { z: 6 }); };
    s += v.scene(X.map(function (x, i) { return v.solid('o8' + i, '"oops"', 170, 74, 'clay', { d: 50, fs: 30, r: 14 }) + v.glass('g8' + i, 260, 128, '', { d: 104, r: 22, e: 7 }); }).join('') + v.solid('cd8', k.signed('source', 'Your code', 34), 330, 130, 'sky', { d: 70, fs: 30, r: 18, sub: 'the checker reads it' }) + v.solid('dt8', k.signed('document', 'Data of tomorrow', 34), 330, 130, 'sand', { d: 70, fs: 30, r: 18, sub: 'nobody checks it' }), { on: 0 }, 'g8s', [2600, '50% 34%']);
    s += X.map(function (x, i) { return w.txt(x, 346, NM[i], { on: 2, now: [T[i][0] + T[i][1]], wait: L(2, '@three') + i * 200 }, { a: 'middle', s: B.s }) + w.duo(x - 160, 364, 320, ['It goes in', 'It goes in', 'It stops'][i], ['A dict with hints', 'The data class', 'Each field is checked'][i], { on: T[i][0], now: [T[i][0] + T[i][1]], wait: ['@takes', '@takes', '@refuses'][i] }, [RED, RED, GREEN][i], { on: T[i][0], wait: T[i][1] }); }).join('');
    s += w.ltag('The checker reads only code, and not the data of tomorrow', 96, 114, { on: 1, now: ['1@code'], wait: '@code' });
    s += w.term(96, 478, 1088, 154, 'uv run python three_records.py', { on: 4, now: [], wait: 0 }) + w.cmd(108, 556, 1064, '<tspan fill="#FFA39A">dataclass: BillData(id=\'B-107\', amount=\'oops\')</tspan>', { on: 4, now: ['4@dataclass'], wait: '@takes' }, 1) + w.cmd(108, 600, 1064, 'Pydantic refused: Input should be a valid number, unable to parse string as a number', { on: 5, now: ['5@refuses'], wait: '@refuses' });
    return { s: s, dy: 0, go: steps(5, function (n, m) { [['cd8', 380, '@code'], ['dt8', 900, '@data']].forEach(function (c) { var p = at(c[1], 330); v.move(c[0], false, [[0, n === 1 ? p : GONE]]); if (n === 1 && m) v.move(c[0], true, v.drop(p, L(1, c[2], 0), 560, 40)); if (n === 2 && m) v.move(c[0], true, [[0, p, 'ease-in'], [360, Object.assign({}, p, { y: p.y + 30, o: 0 })]]); }); X.forEach(function (x, i) {
      var b = T[i][0]; v.move('g8' + i, false, [[0, n >= 2 ? gl(i) : GONE]]); if (n === 2) v.move('g8' + i, m, v.drop(gl(i), L(2, '@three', 0) + i * 200, 560, 30));
      var end = i === 2 ? Object.assign(bl(i, 0), { x: 836, z: 10, y: 236, s: .68 }) : bl(i); v.move('o8' + i, false, [[0, n >= b ? end : GONE]]);
      if (n === b && m) { if (i < 2) v.move('o8' + i, true, v.drop(end, L(b, '@takes', 0), 620, 50)); else { var a = Math.max(L(5, '@checks', 0), 400); v.move('o82', true, [[0, GONE], [a, Object.assign({}, end, { x: X[2] - 330, o: 0 }), v.OUT], [a + 200, Object.assign({}, end, { x: X[2] - 290 }), v.IN], [a + 620, Object.assign({}, end, { x: X[2] - 170 }), v.OUT], [a + 1000, end]]); } } }); }) };
  };
})();
