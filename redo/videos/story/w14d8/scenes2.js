/* Steps 10 to 17: synthetic data, the line about people, ten postings, three gaps, four weeks, which line, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.w3, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, q, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(q)); }, clay = function (mv, a, bl, p, at, d) { if (!mv) return; var way = b.hid([[0, p], [at, p, v.IO], [at + 260, Object.assign({}, p, { z: 60 }), v.IO], [at + 740, p]]); v.move(a, true, way); v.tint(a, bl, way, at, d || 300); };

  S[10] = function () {
    var s = '', LB = P(980, 170), PEO = [k.CAST.Mia, t.GUEST, t.BOSS];
    s += part('<rect class="hl" x="90" y="112" width="1100" height="116" rx="20"/><rect class="sheet" x="96" y="118" width="1088" height="104" rx="18"/>' + text(124, 180, 'Built a bill-pay helper: 10 of 10 access tests pass', { s: B.s + ';font-size:27px' }), KP({ on: 1, now: ['2@line'], wait: 0 })) + v.scene(v.solid('l10', 'on synthetic users', 300, 66, 'mint', { d: 54, fs: 29, r: 20 }), { on: 0 }, 'c10', CAM);
    s += head(350, 280, 'What the reader thinks', { on: 2, wait: '@reader' }) + PEO.map(function (q, i) { return part(k.halo(200 + i * 150, 434, 44, 20) + draw('Figure', 200 + i * 150, 434, 1.5, q), KP({ on: 2, now: [], wait: L(2, '@reader') + i * 200 })); }).join('') + part(label(350, 482, 'Real users, real bills'), { on: 2, now: ['2@real'], wait: '@real' });
    s += head(910, 280, 'What the test used', { on: 3, wait: '@program' }) + w.ide(660, 304, 524, 176, 'helper/fakedata.py', { on: 3, now: ['3@program'], wait: '@program' }) + ['fake = Faker("en_US")', 'fake.seed_instance(SEED)', '…  (user_id, fake.name(), last4)'].map(function (q, i) { return w.src(674, 380 + i * 38, 496, 0, q, { on: 3, now: [], wait: L(3, '@users') + i * 200 }); }).join('');
    s += u.duo(96, 512, 524, 'The label is there', 'The reader knows what is real', { on: 5, now: ['5@label'], wait: '@label' }, '#7FA487') + u.duo(660, 512, 524, 'The reader finds it alone', 'It looks like a trick', { on: 5, now: ['5@alone'], wait: '@finds' }, RED);
    return { s: s, dy: 2, go: each(6, function (n, mv) { put('l10', n >= 4 ? LB : off(LB)); if (n === 4) v.move('l10', mv, v.slide(LB, L(4, '@three') - 100, 700, 260)); if (n === 5) up(mv, 'l10', LB, L(5, '@label'), 60); }) };
  };

  S[11] = function () {
    var s = '', TB = P(220, 250), D = ['Helper', 'Search', 'Research', 'Release gate', 'Clean folder'], X = function (i) { return 200 + i * 220; }, AT = function (i) { return P(X(i), 512); };
    s += v.scene(v.solid('t11', 'Team of 12', 232, 120, 'violet', { d: 80, fs: 36, r: 28 }) + D.map(function (q, i) { return v.solid('d11' + i, q, 186, 84, 'mint', { d: 62, fs: 26, r: 22 }); }).join(''), { on: 0 }, 'c11', CAM) + part(label(220, 356, 'No command prints it'), { on: 1, now: ['1@command'], wait: '@command' });
    s += w.ar('M356,214 C396,196 400,160 420,160', [436, 160], { on: 3, wait: '@not' }) + w.ar('M356,276 C396,292 400,300 420,300', [436, 300], { on: 4, wait: '@true' }) + u.duo(456, 112, 340, 'Not true', 'Or nobody can confirm it', { on: 3, now: ['3@not'], wait: '@not' }, RED) + u.duo(836, 112, 348, 'Take it out', 'A line with no proof', { on: 3, now: ['3@out'], wait: '@take' }, RED);
    s += u.duo(456, 252, 340, 'True', 'Your jobs, your own work', { on: 4, now: ['4@jobs'], wait: '@true' }, '#7FA487') + u.duo(836, 252, 348, 'The proof is a person', 'Somebody who was there', { on: 5, now: ['5@person'], wait: '@person' }, '#7FA487') + w.ar('M808,160 H816', [826, 160], { on: 3, wait: '@take' }) + w.ar('M808,300 H816', [826, 300], { on: 5, wait: '@person' });
    s += part('<path d="M96,410 H1184" stroke="#DDE4F0" stroke-width="2"/>', KP({ on: 6, wait: 0 })) + part(label(640, 598, '5 of 5 statements link to a run'), { on: 6, now: ['6@pass'], wait: '@pass' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { put('t11', TB); if (n === 1) v.move('t11', mv, v.drop(TB, L(1, '@team') - 200, 640, 120)); if (n === 2) up(mv, 't11', TB, L(2, '@people'), 70); D.forEach(function (q, i) { put('d11' + i, n >= 6 ? AT(i) : off(AT(i))); if (n === 6) v.move('d11' + i, mv, v.drop(AT(i), i < 3 ? 100 + i * 140 : L(6, '@adds') + (i - 3) * 240, 600, 90)); }); }) };
  };

  // steps 12 and 13: ten postings (the real output of the lab); the missing skills of each one
  var CO = [3, 3, 2, 3, 2, 3, 2, 4, 3, 3], MI = [['tracing', 'cost'], ['tracing', 'ci'], ['tracing', 'workflow'], ['tracing', 'ci'], ['cost', 'sql'], ['cost', 'workflow'], ['tracing', 'fine-tuning'], ['ci'], ['cost', 'sql'], ['tracing', 'ci', 'cost', 'workflow']], PX = function (i) { return 134 + i * 76; }, PB = function (i, j) { return P(PX(i), 522 - j * 58); };
  S[12] = function () {
    var s = '', H = '';
    CO.forEach(function (c, i) { N(c + MI[i].length).forEach(function (j) { var m = j >= c; H += v.solid('p12' + i + '-' + j, '', 56, 46, 'slate', { d: 38, r: 13 }) + v.solid('q12' + i + '-' + j, m ? '!' : '', 56, 46, m ? v.KIND.hot : 'mint', { d: 38, r: 13, fs: 24 }); }); });
    s += v.scene(H + v.solid('r12', 'The résumé', 320, 180, 'mint', { d: 100, fs: 42, r: 36 }) + v.solid('j12', 'The job?', 320, 180, 'slate', { d: 100, fs: 42, r: 36 }), { on: 0 }, 'c12', CAM) + part(label(640, 470, 'Does it fit?'), { on: 1, off: 2, now: ['1@fit'], wait: '@fit' }) + CO.map(function (c, i) { return w.txt(PX(i), 582, 'P' + (i < 9 ? '0' : '') + (i + 1), { on: 2, wait: L(2, '@ten') + i * 80 }, { a: 'middle', c: 'k', s: 'font-size:21px' }); }).join('');
    s += u.duo(890, 118, 294, 'Ten job postings', 'One column for each', { on: 2, now: ['2@ten'], wait: '@ten' }, '#8DA3C4') + u.duo(890, 234, 294, 'One block, one skill', 'The job asks for it', { on: 2, now: ['2@skills'], wait: '@skills' }, '#8DA3C4') + u.duo(890, 350, 294, 'A run shows it', 'Green', { on: 4, now: ['4@green'], wait: '@green' }, '#7FA487') + u.duo(890, 466, 294, 'No run shows it', 'Red', { on: 4, now: ['4@red', '5@gap'], wait: '@red' }, RED);
    return { s: s, dy: 0, go: each(6, function (n, mv) { [['r12', P(420, 300), 200], ['j12', P(860, 300), '@jobs']].forEach(function (q) { put(q[0], n === 1 ? q[1] : off(q[1])); if (n === 1) v.move(q[0], mv, v.drop(q[1], typeof q[2] === 'number' ? q[2] : L(1, q[2]) - 300, 660, 120)); if (n === 2) v.move(q[0], mv, [[0, q[1], v.IN], [400, off(q[1])]]); }); CO.forEach(function (c, i) { N(c + MI[i].length).forEach(function (j) { var m = j >= c, p = PB(i, j), id = 'p12' + i + '-' + j, q = 'q12' + i + '-' + j, done = n >= 4; put(id, n >= 2 && !done ? p : off(p)); put(q, done ? p : off(p)); if (n === 2) v.move(id, mv, v.drop(p, L(2, '@ten') + i * 80 + j * 110, 460, 80)); if (n === 4) clay(mv, id, q, p, L(4, m ? '@red' : '@green') + i * 50, 240); if (n === 5 && m) up(mv, q, p, L(5, '@each') + i * 60, 50); }); }); }) };
  };

  S[13] = function () {
    var s = '', H = '', D = [['Tracing', 'tracing', 2, '@tracing', 210], ['Cost control', 'cost', 3, '@cost', 450], ['Release checks', 'ci', 3, '@automatic', 690]].map(function (r) { return r.concat([N(10).filter(function (i) { return MI[i].indexOf(r[1]) >= 0; })]); }), AT = function (r, j) { return P(r[4], 500 - j * 62); };
    D.forEach(function (r) { r[5].forEach(function (i, j) { H += v.solid('g13' + r[1] + j, 'P' + (i < 9 ? '0' : '') + (i + 1), 150, 50, v.KIND.hot, { d: 56, fs: 25, r: 15 }) + v.solid('h13' + r[1] + j, '!', 56, 46, v.KIND.hot, { d: 38, r: 13, fs: 24 }); }); });
    s += v.scene(H, { on: 0 }, 'c13', CAM) + D.map(function (r) { return head(r[4], 572, r[0], { on: r[2], wait: r[3] }) + w.txt(r[4], 606, r[5].length + ' postings', { on: r[2], wait: L(r[2], r[3]) + 700 }, { a: 'middle', c: 'k' }); }).join('');
    s += u.duo(850, 126, 334, 'Tracing', 'A record of each step', { on: 2, now: ['2@record'], wait: '@record' }, RED) + u.duo(850, 242, 334, 'First: tracing', 'It opens the most doors', { on: 4, now: ['4@first'], wait: '@first' }, '#7FA487') + u.duo(850, 358, 334, 'Samples of the lab', 'Take ten of your own', { on: 5, now: ['5@found'], wait: '@samples' }, '#8DA3C4') + u.duo(850, 474, 334, 'Ten is a small number', 'A direction, not the market', { on: 6, now: ['6@small'], wait: '@ten' }, '#CDB88E');
    return { s: s, dy: 0, go: each(7, function (n, mv) { D.forEach(function (r) { r[5].forEach(function (i, j) { var p = AT(r, j), id = 'g13' + r[1] + j; put(id, n >= r[2] ? p : off(p)); var hd = 'h13' + r[1] + j, T = P(330 + i * 52, 500 - (CO[i] + MI[i].indexOf(r[1])) * 54, { s: .9 }), at = n === r[2] ? Math.max(80, L(n, r[3]) - 300) + j * 130 : 0; put(hd, n >= 1 && n < r[2] ? T : off(T)); if (n === 1) v.move(hd, mv, v.drop(T, 200 + i * 90 + (r[1] === 'ci' ? 60 : 0), 480, 70)); if (n === r[2] && mv) { v.move(hd, true, [[0, T], [at, T, v.IO], [at + 620, p], [at + 760, off(p)]]); v.move(id, true, [[0, off(p)], [at + 520, off(p)], [at + 660, p], [at + 760, p]]); } if (n === 4 && r[1] === 'tracing') up(mv, id, p, L(4, '@first') + j * 80, 60); }); }); }) };
  };

  S[14] = function () {
    var s = '', D = [['Tracing', v.KIND.hot, 'Week 1'], ['Cost control', 'sand', 'Week 2'], ['Release checks', 'sand', 'Week 3'], ['Check all', 'sky', 'Week 4']], X = function (i) { return 224 + i * 278; }, AT = function (i) { return P(X(i), 206); }, RN = function (i) { return P(X(i), 330); };
    s += v.scene(D.map(function (r, i) { return v.solid('d14' + i, r[0], 226, 110, r[1], { d: 74, fs: 27, r: 26 }) + (i < 3 ? v.solid('r14' + i, 'A new run', 176, 58, 'mint', { d: 54, fs: 26, r: 17 }) : ''); }).join(''), { on: 0 }, 'c14', CAM) + D.map(function (r, i) { return head(X(i), 126, r[2], { on: 1, wait: L(1, '@weeks') - 300 + i * 160 }); }).join('');
    s += u.duo(96, 412, 348, 'She adds tracing', 'To her helper', { on: 2, now: ['2@tracing'], wait: '@adds' }, '#8FAFE3') + w.ar('M452,460 H458', [470, 460], { on: 3, wait: '@done' }) + u.duo(478, 412, 348, 'Done?', 'Only with a new result', { on: 3, now: ['3@prints'], wait: '@done' }, '#7FA487') + w.ar('M834,460 H836', [848, 460], { on: 4, wait: '@new' }) + u.duo(856, 412, 328, 'A new line', 'On the résumé', { on: 4, now: ['4@line'], wait: '@line' }, '#7FA487');
    s += u.duo(96, 524, 730, 'Only reading for a week', 'Nothing is there that she can show', { on: 5, now: ['5@nothing'], wait: '@reads' }, RED) + u.duo(856, 524, 328, 'One interview', 'As a practice', { on: 6, now: ['6@interview'], wait: '@interview' }, '#8FAFE3');
    return { s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { var on = i < 3 ? 1 : 6; put('d14' + i, n >= on ? AT(i) : off(AT(i))); if (n === on) v.move('d14' + i, mv, v.drop(AT(i), i < 3 ? L(1, '@three') + i * 260 : L(6, '@fourth'), 640, 110)); if (i < 3) { var o = i ? 4 : 3; put('r14' + i, n >= o ? RN(i) : off(RN(i))); if (n === o) v.move('r14' + i, mv, v.slide(RN(i), i ? L(4, '@then') + i * 260 : L(3, '@run'), 600, 160)); } }); }) };
  };

  S[15] = function () {
    // the three questions stand pale from the start, each one gets full when the voice reads it
    var pale = [['A command prints it?', 'With real data'], ['A command prints it?', 'But a program made the data'], ['Is it about people?', 'And not about code']].map(function (q, i) { var y = 108 + i * 130; return k.part('<g opacity=".42"><rect class="sheet" x="146" y="' + y + '" width="474" height="94" rx="10"/>' + k.text(170, y + 39, q[0], { s: 'font-weight:650' }) + k.text(170, y + 73, q[1], { c: 'k' }) + '</g>', KP({ on: 1, off: i + 2, wait: 200 + i * 250 })); }).join('');
    return { s: pale + u.when([
      ['A command prints it?', 'With real data', 'Yes', 'Keep the line', 'And link it to the run', 2, '@command', 2, '@keep', '@link', GREEN],
      ['A command prints it?', 'But a program made the data', 'Yes', 'Keep it, and say “synthetic”', 'In the same line', 3, '@program', 3, '@keep', '@synthetic', NAVY],
      ['Is it about people?', 'And not about code', 'Yes', 'Name your part', 'And a person who was there', 4, '@people', 4, '@name', '@person', NAVY]
    ]) + u.duo(146, 506, 1038, 'Nobody and nothing can confirm it?', 'Take the line out', { on: 5, now: ['5@nobody'], wait: '@nobody' }, RED, 0, { on: 5, wait: '@take' }), dy: 4 };
  };

  S[16] = function () {
    return { s: u.dos([
      ['Run it in a clean folder', 'Before you send the résumé', 1, '@run', '@before'],
      ['Copy the number', 'From the result', 2, '@copy', '@result'],
      ['Link the project', 'Next to the line', 3, '@link', '@next'],
      ['Start with the largest gap', 'Most postings have it', 4, '@gap', '@most']], [
      ['Make a number round', 'To make it look better', 5, '@number', '@better'],
      ['Hide that data is synthetic', 'The reader finds it', 6, '@hide', '@synthetic'],
      ['Let a program apply for you', 'Read each posting yourself', 7, '@program', '@read']]), dy: 4 };
  };

  S[17] = function () {
    var s = '', TY = 412, V = [124, 560, 900], D = [['Command', 'violet', 2, '@command', 184], ['List', 'sky', 2, '@list', 412], ['Check', 'sand', 3, '@check', 640], ['Résumé', 'mint', 3, '@line', 868], ['Reader', 'mint', 3, '@reader', 1096]], AT = function (r) { return P(r[4], 180); }, NX = P(412, 346);
    s += v.scene(D.map(function (r, i) { return v.solid('d17' + i, r[0], 166, 92, r[1], { d: 68, fs: 29, r: 24 }) + v.solid('e17' + i, r[0], 166, 92, 'slate', { d: 68, fs: 29, r: 24 }); }).join('') + v.solid('n17', 'Next skill', 170, 62, v.KIND.hot, { d: 56, fs: 26, r: 18 }), { on: 0 }, 'c17', CAM) + [0, 1, 2, 3].map(function (i) { return w.ar('M' + (D[i][4] + 98) + ',180 H' + (D[i + 1][4] - 114), [D[i + 1][4] - 100, 180], { on: D[i + 1][2], wait: D[i + 1][3] }); }).join('') + w.ar('M412,238 V280', [412, 292], { on: 4, wait: '@skill' }) + part(label(983, 262, 'The same number for both'), { on: 3, now: ['3@same'], wait: '@same' });
    s += part(k.paper(96, TY - 12, 1088, 218, 'Your turn: one line with a number', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Line', 'Search: 8 of 8 questions', 'Yours', 5, 6, '@line'], ['Command', '… keyword_vs_hybrid.py', '?', 5, 7, '@command'], ['Prints it today?', 'Yes', '?', 5, 7, '@today']].forEach(function (r, i) { s += w.txt(V[i], TY + 92, r[0], { on: r[3], wait: L(5, '@turn') + i * 160 }, { c: 'k' }) + w.txt(V[i], TY + 136, r[1], { on: r[3], wait: L(5, '@turn') + 300 + i * 160 }) + w.txt(V[i], TY + 180, r[2], { on: r[4], wait: r[5] }, i ? { c: 'badt', s: w.bold } : B); });
    return { s: s, dy: 4, go: each(8, function (n, mv) { D.forEach(function (r, i) { var P0 = AT(r), a = Math.max(80, L(n, r[2] === n ? r[3] : 0) - 200) + 420; put('e17' + i, n < r[2] ? P0 : off(P0)); if (n === r[2] && mv) v.move('e17' + i, mv, [[0, P0], [a, P0], [a + 200, off(P0)]]); put('d17' + i, n >= r[2] ? AT(r) : off(AT(r))); if (n === r[2]) v.move('d17' + i, mv, v.drop(AT(r), Math.max(80, L(n, r[3]) - 200), 620, 100)); }); put('n17', n >= 4 ? NX : off(NX)); if (n === 4) v.move('n17', mv, v.drop(NX, L(4, '@skill') - 100, 600, 90)); }) };
  };
})();
