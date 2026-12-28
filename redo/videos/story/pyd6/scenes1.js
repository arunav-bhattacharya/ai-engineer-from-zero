/* Steps 2 to 12: read and write, the pianist (steps 3 and 4 only), the parts of a drill, the clock, from memory, the groups, the three lines, the red test, the log, the gaps. */
(function () {
  var k = KIT, S = k.S, t = k.t, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var R = { rx: -10, ry: -12 }, at = function (x, y, m) { return Object.assign({ x: x, y: y }, R, m); };
  var PI = { top: '#B0707A', topD: '#93565F', hair: '#3A2A24', cut: 'bun', skin: '#E3BFA2', skinD: '#C79F80', wears: 'blazer', pants: '#4A5265', pantsD: '#3B4254' };

  // step 2: the line that he reads, and the empty file
  S[2] = function () {
    var s = '', X = 254, W = 450, X2 = 728, V = 456;
    s += w.who('Victor', 150, 350, 2, { on: 0, now: ['1@victor', '5@python'] });
    s += w.card(X, 112, 930, ['Kotlin for years, Python for some days', 'He read five lessons'], { on: 1, now: ['1@kotlin', '1@new'], wait: '@kotlin' }, NAVY);
    s += w.ide(X, 230, 930, 112, 'bills.py', { on: 2, now: [], wait: 0 }, 'he can read this') + w.src(X + 12, 308, 906, 4, 'open_bills = len([b ' + C.k('for') + ' b ' + C.k('in') + ' bills ' + C.k('if') + ' b[' + C.s('"status"') + '] == ' + C.s('"due"') + '])', { on: 2, now: ['2@understands', '2@counts'], wait: 0 });
    s += w.ide(X, 358, 930, 112, 'new_file.py', { on: 3, now: [], wait: 0 }, 'and here he stops') + w.src(X + 12, 436, 906, 1, '', { on: 3, wait: 0 }) + part('<path d="M322,416 V446" stroke="#8FB4F5" stroke-width="4" stroke-linecap="round"/>', KP({ on: 3, now: ['3@write'], wait: '@write' }));
    s += w.card(X, 482, W, ['The condition first, or the loop?', 'He must search'], { on: 3, now: ['3@condition', '3@loop'], wait: '@condition' }, BAD) + w.card(X2, 482, V, ['Two skills', 'He trained only one of them'], { on: 4, now: ['4@two', '4@trained'], wait: '@two' }, NAVY) + part(label(254, 610, 'In the next task, he must write', null, { left: X }), { on: 5, now: ['5@write'], wait: '@next' });
    return { s: s, dy: 8 };
  };

  // step 3: the pianist
  S[3] = function () {
    var a = { x: 366, y: 460, f: 2 }, X = 760, W = 424, p = t.at(a, -14, 46), s = part(k.draw('ChoirRoom', a.x, a.y, a.f, {}), KP({ on: 0 })) + k.solid(k.draw('Pianist', p[0], p[1], a.f), t.O('0 1@pianist 2@she 3@fingers'), k.halo(p[0] - 46, p[1] + 20, 72, 36));
    s += part(label(860, 600, 'Will her fingers find the notes?'), { on: 1, off: 2, now: ['1@problem'], wait: '@problem' });
    // the scale: eight small notes that go up, one after the other, while she plays
    var NX = 494, NY = 126, i, st = '';
    for (i = 0; i < 5; i++) st += 'M' + NX + ',' + (NY + i * 11) + ' h236 ';
    s += part('<path d="' + st + '" stroke="#9FB0CC" stroke-width="1.6" fill="none"/>', KP({ on: 2, wait: '@scales' }));
    for (i = 0; i < 8; i++) { var nx = NX + 24 + i * 27, ny = NY + 49.5 - i * 5.5; s += part('<ellipse cx="' + nx + '" cy="' + ny + '" rx="7.6" ry="5.8" transform="rotate(-18 ' + nx + ' ' + ny + ')" fill="' + NAVY + '"/><path d="M' + (nx + 6.8) + ',' + (ny - 2) + ' v-32" stroke="' + NAVY + '" stroke-width="2.4" stroke-linecap="round"/>', KP({ on: 2, wait: L(2, '@scales', 0) + 150 + i * 170 })); }
    s += w.card(X, 126, W, ['She plays scales', 'Each day, from memory'], { on: 2, now: ['2@scales', '2@memory'], wait: '@scales' }, NAVY) + w.card(X, 246, W, ['Her fingers find the notes', 'Nobody plays scales in a concert'], { on: 3, now: ['3@nobody', '3@find'], wait: '@nobody' }, NAVY) + w.card(X, 366, W, ['In the concert', 'She thinks about the music'], { on: 4, now: ['4@concert', '4@music'], wait: '@concert' }, GREEN);
    return { s: s };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['A scale', 'A drill', 'One tiny function, from memory', 2, '@scale', '@drill', 'python'], ['The fingers find the notes', 'The line comes', 'No search', 3, '@fingers', '@line', 'code'], ['The concert', 'The real task', 'At work', 4, '@concert', '@task', 'github'], ['Her ear hears a wrong note', 'A test says: fail', 'For each drill', 5, '@test', '@program', 'pytest']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'The pianist', B) + text(M + 40, Y + 35, 'The developer', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.icon(r[6], M + 508, y + 48), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: a drill has a test', null, { left: X }), { on: 5, now: ['5@test'], wait: '@drill' });
    return { s: s, dy: 6 };
  };

  // step 5: the three parts of a drill, and the test beside it
  S[5] = function () {
    var s = '', X = 85, W = 700, l = function (y, n, a, o, c) { return w.src(X + 12, y, W - 24, n, a, o, c); }, P = function (i) { return at(985, 158 + i * 94); }, N = ['Name', 'Task', 'Empty body'];
    s += w.ide(X, 106, W, 250, 'drills.py', { on: 1, now: ['1@file'], wait: 0 }, 'one drill') + l(184, 27, C.k('def') + ' mask(card):', { on: 1, now: ['1@piece', '2@name', '2@number'], wait: '@piece' }) + l(236, 28, '    ' + C.s('"""mask("4000123412341234")'), { on: 3, now: ['3@text', '3@last'], wait: '@text' }) + l(270, '', '       ' + C.s('returns "************1234"."""'), { on: 3, now: ['3@stars'], wait: '@text' }) + l(324, 29, '    ' + C.k('raise') + ' NotImplementedError', { on: 4, now: ['4@error', '5@line'], wait: '@body' });
    s += w.ide(X, 374, W, 146, 'test_drills.py', { on: 6, now: ['6@second'], wait: '@second' }, 'the test') + l(452, 1, C.k('def') + ' test_d04():', { on: 6, wait: '@test' }) + l(490, 2, '    ' + C.k('assert') + ' mask(...) == ' + C.s('"************1234"'), { on: 6, now: ['6@right'], wait: '@test' });
    s += w.card(X, 538, W, ['You replace the last line with your own code', 'As TODO() in Kotlin'], { on: 5, now: ['5@replace', '5@code'], wait: '@replace' }, GREEN);
    s += part(label(985, 598, 'It knows the right result'), { on: 6, now: ['6@knows'], wait: '@knows' });
    s += v.scene(N.map(function (q, i) { return v.solid('n5' + i, q, 260, 74, ['blue', 'sky', 'slate'][i], { d: 48, fs: 30 }); }).join('') + v.solid('t5', k.signed('test', 'Test', 40), 260, 100, 'mint', { d: 48, fs: 34 }), { on: 0 }, 'q5c', d.CAM);
    var T = at(985, 500), W0 = { 2: '@name', 3: '@task', 4: '@empty' };
    return { s: s, dy: 0, go: d.go(6, function (n) { N.forEach(function (q, i) { put('n5' + i, n >= i + 2, P(i)); }); put('t5', n >= 6, T); }, {
      2: function () { v.move('n50', true, v.drop(P(0), L(2, W0[2], 0), 480, 150)); }, 3: function () { v.move('n51', true, v.drop(P(1), L(3, W0[3], 0), 480, 150)); }, 4: function () { v.move('n52', true, v.drop(P(2), L(4, W0[4], 0), 480, 150)); }, 6: function () { v.move('t5', true, v.drop(T, L(6, '@test', 0), 480, 150)); }
    }) };
  };

  // step 6: the runner with its clock
  S[6] = function () {
    var s = '', X = 85, W = 760, l = function (y, a, o) { return w.cmd(X + 12, y, W - 24, a, o); }, CX = 1020, CY = 226, r = 84, LEN = 2 * Math.PI * r;
    k.dir = 'drills'; s += w.term(X, 106, W, 262, 'Terminal', { on: 1, now: [], wait: '@starts' }) + w.typ('ty6', X + 12, 174, W - 24, '$ uv run python drill.py 4', { on: 1, now: ['1@number'], wait: '@starts' }, L(1, '@small'), 44) + l(222, 'd04: mask("4000123412341234") returns "************1234".', { on: 2, now: ['2@task'], wait: '@shows' }) + l(266, '(target: 1 min)', { on: 2, now: ['2@target'], wait: '@target' }) + l(322, 'd04: PASS in 0:42', { on: 4, now: ['4@pass', '4@time'], wait: '@pass' });
    s += part('<circle cx="' + CX + '" cy="' + CY + '" r="' + r + '" fill="#fff" stroke="#DCE4F1" stroke-width="16"/><text x="' + CX + '" y="' + (CY + 12) + '" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#1B2438">1 min</text>', KP({ on: 2, now: ['2@clock'], wait: '@clock' })) + part('<path d="M' + CX + ',' + (CY - r) + ' A' + r + ',' + r + ' 0 1 1 ' + (CX - r * Math.sin(Math.PI * .6)).toFixed(1) + ',' + (CY - r * Math.cos(Math.PI * .6)).toFixed(1) + '" fill="none" stroke="#4F83D9" stroke-width="16" stroke-linecap="round"/>', { on: 3, cls: 'draw keep', wait: '@types' });
    s += w.ide(X, 386, W, 112, 'drills.py', { on: 2, now: ['3@editor'], wait: '@shows' }, 'his code') + w.src(X + 12, 464, W - 24, 29, C.k('raise') + ' NotImplementedError', { on: 2, off: '3@types', now: [], wait: '@shows' }) + w.src(X + 12, 464, W - 24, 29, C.k('return') + ' ' + C.s('"*"') + ' * (len(card) - 4) + card[-4:]', { on: 3, now: ['3@saves'], wait: '@code' });
    s += w.card(X, 516, 372, ['He may try one line', 'In the Python prompt'], { on: 5, now: ['5@prompt'], wait: '@try' }, GREEN) + w.card(X + 388, 516, 372, ['He never pastes', 'No solution before the end'], { on: 6, now: ['6@pastes', '6@solution'], wait: '@pastes' }, BAD);
    s += w.card(864, 366, 320, ['He types, saves', 'and presses return'], { on: 3, now: ['3@return'], wait: '@saves' }, NAVY) + w.note(864, 554, 'Example time', { on: 4, wait: '@time' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 7: read again, or write from memory
  S[7] = function () {
    var s = '', A = at(230, 220), Bz = at(230, 350), HD = at(1010, 350), MEM = at(620, 350), RD = at(620, 220), STOP = at(1010, 220);
    s += part(arrow('M344,220 H494', [508, 220], NAVY), { on: 2, cls: 'draw keep', wait: 0 }) + part(arrow('M344,350 H494', [508, 350], GREEN), { on: 3, cls: 'draw keep', wait: '@find' }) + part(arrow('M734,350 H884', [898, 350], GREEN), { on: 4, cls: 'draw keep', wait: '@there' });
    s += part(label(1010, 220, 'You think that you can do it'), { on: 2, now: ['2@think'], wait: '@think' });
    s += w.card(85, 440, 352, ['The trap', 'It only feels easy'], { on: 1, now: ['1@trap', '2@know'], wait: '@feels' }, BAD) + w.card(459, 440, 352, ['At work, nobody shows it', 'You must find it yourself'], { on: 3, now: ['3@nobody', '3@memory'], wait: '@nobody' }, NAVY) + w.card(832, 440, 352, ['A wrong try is good', 'If you look at the result after'], { on: 5, now: ['5@wrong', '5@result'], wait: '@wrong' }, GREEN);
    s += part(label(640, 590, 'A paste trains nothing'), { on: 6, now: ['6@paste'], wait: '@paste' });
    s += v.scene(v.solid('a7', 'Read again', 204, 84, 'slate', { d: 44, fs: 30 }) + v.solid('r7', 'It looks clear', 210, 84, 'slate', { d: 44, fs: 28 }) + v.solid('b7', 'Write it', 204, 84, 'blue', { d: 44, fs: 31 }) + v.solid('m7', 'Memory', 204, 84, 'violet', { d: 44, fs: 31 }) + v.solid('h7', 'Faster', 204, 84, 'mint', { d: 44, fs: 32 }), { on: 0 }, 'q7c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { put('a7', n >= 1, A); put('r7', n >= 2, RD); put('b7', n >= 3, Bz); put('m7', n >= 3, MEM); put('h7', n >= 4, HD); }, {
      1: function () { v.move('a7', true, v.drop(A, L(1, '@read', 0), 480, 150)); }, 2: function () { v.move('r7', true, v.drop(RD, 0, 480, 150)); }, 3: function () { v.move('b7', true, v.drop(Bz, L(3, '@work', 0), 480, 150)); v.move('m7', true, v.drop(MEM, L(3, '@memory', 0), 480, 150)); }, 4: function () { v.move('h7', true, v.drop(HD, L(4, '@time#2', 0), 480, 46)); }
    }) };
  };

  // step 8: thirty blocks in three groups
  S[8] = function () {
    var s = '', G8 = [[0, 10, 150, 'sky', 2], [10, 12, 540, 'blue', 3], [22, 8, 930, 'violet', 4]], I = Array.from({ length: 30 }, function (q, i) { return i; }), gr = function (i) { return i < 10 ? 0 : i < 22 ? 1 : 2; }, P = function (i) { var g = G8[gr(i)], j = i - g[0]; return at(g[2] + (j % 4) * 66, 160 + Math.floor(j / 4) * 64); };
    s += [['10 basics', '1 minute each', 2, '@ten', '@one'], ['12 with data', '2 minutes each', 3, '@twelve', '@two'], ['8 that join ideas', '3 minutes each', 4, '@eight', '@three']].map(function (q, i) { return w.card(85 + i * 374, 364, 352, [q[0], q[1]], { on: q[2], now: [q[2] + q[3], q[2] + q[4]], wait: q[3] }, [NAVY, NAVY, VIO][i]); }).join('');
    s += [[['Money as a text', '@money'], ['A loop, a default value', '@loop']], [['Add bills, sort them', '@add'], ['Read broken text', '@broken']], [['Check data', '@check'], ['Wait for many calls', '@wait']]].map(function (c, i) { return c.map(function (q, j) { return part(k.tick(103 + i * 374, 488 + j * 36) + text(125 + i * 374, 496 + j * 36, q[0]), KP({ on: 2 + i, now: [], wait: q[1] })); }).join(''); }).join('');
    s += part(label(400, 600, 'To miss a target on day one is normal'), { on: 5, now: ['5@normal'], wait: '@miss' }) + part(label(900, 600, 'Old ideas, but fast'), { on: 6, now: ['6@fast'], wait: '@fast' });
    s += v.scene(I.map(function (i) { return v.solid('n8' + i, String(i + 1), 54, 50, G8[gr(i)][3], { d: 30, fs: 25 }); }).join(''), { on: 0 }, 'q8c', d.CAM);
    var mv = {}; [2, 3, 4].forEach(function (b, g) { mv[b] = function () { I.filter(function (i) { return gr(i) === g; }).forEach(function (i, j) { var A = P(i), a = L(b, ['@ten', '@twelve', '@eight'][g], -200) + j * 60; v.move('n8' + i, true, [[0, A], [a, A, v.IO], [a + 200, Object.assign({}, A, { y: A.y - 16, z: 40 }), v.IO], [a + 460, A]]); }); }; });
    // all thirty come in at the start; then each group hops at its words
    mv[1] = function () { I.forEach(function (i) { v.move('n8' + i, true, v.drop(P(i), L(1, '@thirty', -200) + i * 45, 380, 90)); }); };
    return { s: s, dy: 6, go: d.go(6, function (n) { I.forEach(function (i) { put('n8' + i, n >= 1, P(i)); }); }, mv) };
  };

  // step 9: Kotlin and Python, three lines
  S[9] = function () {
    var s = '', X = 85, W = 1099, Y = 106, H = 128, code = function (x, y, a, o, c, n) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (n + 10) + '" height="50" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + n + '" height="40" rx="9" fill="#0F1720"/><text class="mono" x="' + (x + 14) + '" y="' + (y + 28) + '" style="font-size:20px;fill:' + c + '">' + a + '</text>', KP(o)); }, Q = [['filter and map', 'bills.filter{it.due}.map{it.id}', '[b.id for b in bills if b.due]', 2, '@filter', '@python', '@brackets'], ['A missing value', 'fee ?: 25', '25 if fee is None else fee', 3, '@blank', '4@none', '4@write'], ['A copy', 'bill.copy(status = "paid")', 'replace(bill, status="paid")', 5, '@copy', '@python', '@replace']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (48 + 3 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 48) + ' h' + W + '"/>' + text(300, Y + 33, 'Kotlin', B) + text(752, Y + 33, 'Python', B), KP({ on: 1, wait: 0 }));
    Q.forEach(function (r, i) { var y = Y + 48 + i * H, m = String(r[5]).match(/^(\d)(@.*)$/), on = m ? +m[1] : r[3], wt = m ? m[2] : r[5]; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 1, wait: 0 })) : '') + part(text(X + 22, y + 44, r[0], B), KP({ on: 1, now: [r[3] + r[4]], wait: L(1, '@three', 0) + i * 260 })) + code(290, y + 18, r[1], { on: r[3], now: [], wait: r[4] }, '#C7D3E6', i ? 340 : 446) + code(752, y + (i ? 18 : 18), r[2], { on: on, now: [on + (m ? '@write' : r[6])], wait: wt }, '#8FD6A8', 412); });
    s += part(k.small(752, Y + 48 + H + 83, 'An empty text, 0 and None are false.'), KP({ on: 3, now: [], wait: '@false' })) + part(k.small(752, Y + 48 + H + 108, 'So a fee of 0 looks like no fee.').replace('<text ', '<text style="font-size:20px;fill:#B4432F" '), KP({ on: 4, now: [], wait: '@zero' }));
    s += part(k.small(290, Y + 48 + 96, 'Two calls, one after the other'), KP({ on: 2, wait: '@filter' })) + part(k.small(752, Y + 48 + 96, 'One line, inside the brackets of a list'), KP({ on: 2, wait: '@brackets' })) + part(k.small(752, Y + 48 + 2 * H + 96, 'from dataclasses import replace'), KP({ on: 5, wait: '@replace' }));
    s += part(label(640, 584, 'Too long? It goes on the list'), { on: 6, now: ['6@list'], wait: '@long' });
    return { s: s, dy: 0 };
  };

  // step 10: what the red test says
  S[10] = function () {
    var s = '', X = 85, W = 1099, cell = function (x, y, ch, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="50" height="56" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/><text x="' + (x + 25) + '" y="' + (y + (ch === '*' ? 46 : 39)) + '" text-anchor="middle" style="font-size:30px;font-weight:700;fill:' + c[2] + '">' + ch + '</text>', KP(o)); }, G1 = ['#E3EFE7', '#7FB89A', '#1F4B33'], R1 = ['#F6DDD5', '#C9604A', '#8A3524'], ROW = function (y, txt, name, on, wt, bad) { return part(text(X + 24, y + 38, name, B), KP({ on: 3, now: [], wait: wt })) + txt.split('').map(function (ch, i) { return cell(330 + i * 52, y, ch, i > 11 ? (bad ? R1 : G1) : ['#EEF2F9', '#C6D2E6', '#5E6B84'], { on: 3, now: [], wait: L(3, wt, 0) + i * 25 }); }).join(''); };
    k.dir = 'drills'; s += w.term(X, 104, W, 178, 'Terminal', { on: 1, now: [], wait: 0 }) + w.cmd(X + 12, 166, W - 24, '$ uv run python drill.py 4', { on: 1, now: [], wait: 0 }) + w.cmd(X + 12, 198, W - 24, '<tspan fill="#FFA39A">d04: FAIL in 0:44</tspan>', { on: 1, now: ['1@fails'], wait: '@fails' }, 1);
    s += w.typ('ty10', X + 12, 230, W - 24, '$ uv run pytest -q -k d04', { on: 2, now: ['2@test'], wait: 0 }, L(2, '@one'), 44) + w.cmd(X + 12, 262, W - 24, "<tspan fill=\"#FFA39A\">AssertionError: assert '************4000' == '************1234'</tspan>", { on: 2, now: ['2@drill', '3@shows'], wait: '@drill' }, 1);
    s += w.card(X, 300, 540, ['He wants to see the solution', 'But first he reads the test'], { on: 1, off: 3, now: ['1@solution', '1@reads'], wait: '@solution' }, NAVY) + w.card(644, 300, 540, ['Only drill four', 'One command, one test'], { on: 2, off: 3, now: ['2@only'], wait: '@only' }, NAVY);
    s += w.ide(X, 416, W, 112, 'drills.py', { on: 1, off: 3, now: [], wait: 0 }, 'his code') + w.src(X + 12, 494, W - 24, 29, '    ' + C.k('return') + ' ' + C.s('"*"') + ' * ' + C.n('12') + ' + card[:' + C.n('4') + ']', { on: 1, off: 3, now: [], wait: 0 });
    s += w.paper(X, 290, W, 196, 'The two lines of the test', '#8793AC', { on: 3, now: [], wait: 0 }) + ROW(355, '************1234', 'Must come out', 3, '@must') + ROW(417, '************4000', 'His code gave', 3, '@code', 1);
    s += w.card(X, 498, 540, ['The stars are right', 'The first four, and not the last four'], { on: 4, now: ['4@stars', '4@first', '4@last'], wait: '@stars' }, BAD) + w.card(644, 498, 540, ['card[:4]  becomes  card[-4:]', 'He repairs it himself'], { on: 5, now: ['5@small', '5@repairs'], wait: '@small' }, GREEN);
    s += part(label(640, 625, 'It talks about your own mistake'), { on: 6, now: ['6@mistake'], wait: '@talks' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 11: the log: green, but too slow
  S[11] = function () {
    var s = '', X = 85, W = 700, U = 440 / 240, Q = [['d04', 38, 60], ['d09', 51, 60], ['d12', 240, 120], ['d16', 95, 120]], x0 = X + 130;
    k.dir = 'drills'; s += w.term(X, 106, W, 98, 'Terminal', { on: 1, now: [], wait: '@looks' }) + w.typ('ty11', X + 12, 174, W - 24, '$ uv run python drill.py --log', { on: 1, now: [], wait: '@looks' }, L(1, '@looks') + 80, 44);
    s += w.paper(X, 222, W, 292, 'Best time, and the target', '#8793AC', { on: 2, now: [], wait: 0 }) + Q.map(function (q, i) { var y = 314 + i * 54, slow = q[1] > q[2]; return part((slow ? '<rect class="hl" x="' + (X + 12) + '" y="' + (y - 26) + '" width="' + (W - 24) + '" height="50" rx="10"/>' : '') + text(X + 28, y + 8, q[0], B) + '<rect x="' + x0 + '" y="' + (y - 15) + '" width="' + (q[1] * U).toFixed(1) + '" height="30" rx="8" fill="' + (slow ? '#C9604A' : '#7FB89A') + '"/>' + text(X + W - 28, y + 8, q[1] + ' s', { a: 'end', s: w.bold }), KP({ on: 2, now: slow ? ['3@four'] : [], wait: L(2, '@time', 0) + i * 200 })) + part('<path d="M' + (x0 + q[2] * U) + ',' + (y - 24) + ' v48" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, wait: L(2, '@target', 0) + i * 120 })); }).join('');
    s += w.card(X, 530, W, ['The code is right, but he had to search', 'Green is not the same as ready'], { on: 4, now: ['4@right', '4@search'], wait: '@right' }, BAD);
    s += w.paper(804, 106, 380, 300, 'The list for tomorrow', NAVY, { on: 5, now: [], wait: '@list' }) + part(label(994, 370, 'Short, and the best plan'), { on: 6, now: ['6@short', '6@plan'], wait: '@short' }) + w.note(804, 440, 'Example times', { on: 2, wait: '@time' });
    s += v.scene(v.solid('a11', 'd12, slow', 250, 66, 'clay', { d: 38, fs: 30 }) + v.solid('b11', 'A fail, too', 250, 66, 'slate', { d: 38, fs: 30 }), { on: 0 }, 'q11c', d.CAM);
    var A = at(985, 224), Z = at(985, 306);
    // sentence 1: thirty green tests, before he opens the log
    var G = Array.from({ length: 30 }, function (q, i) { return i; }), GP = function (i) { return at(334 + (i % 10) * 68, 220 + Math.floor(i / 10) * 70); };
    s += v.scene(G.map(function (i) { return v.solid('g11' + i, String(i + 1), 54, 52, 'mint', { d: 30, fs: 24, r: 13 }); }).join(''), { on: 0, off: '1@looks' }, 'q11g', d.CAM) + part(label(640, 446, 'Is he ready?'), { on: 1, off: '1@looks', now: ['1@ready'], wait: '@ready' });
    return k.typed({ s: s, dy: 0, go: d.go(6, function (n) { put('a11', n >= 5, A); put('b11', n >= 5, Z); G.forEach(function (i) { put('g11' + i, n >= 1, GP(i)); }); }, { 1: function () { G.forEach(function (i) { v.move('g11' + i, true, v.drop(GP(i), 200 + i * 45, 380, 80)); }); }, 5: function () { v.move('a11', true, v.drop(A, L(5, '@slow', 0) + 300, 480, 150)); v.move('b11', true, v.drop(Z, L(5, '@fail', 0), 480, 150)); } }) }, 6);
  };

  // step 12: the repeats on a line of time
  S[12] = function () {
    var s = '', X = [170, 420, 700, 1060], N = ['Today', '1 day', '3 days', '1 week'], P = function (i) { return at(X[i], 196); };
    s += part('<path d="M110,276 H1160" stroke="#B9C5DA" stroke-width="5" stroke-linecap="round"/>' + X.map(function (x) { return '<circle cx="' + x + '" cy="276" r="10" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>'; }).join(''), KP({ on: 1, wait: 0 })) + [0, 1, 2].map(function (i) { return part(label((X[i] + X[i + 1]) / 2, 316, 'forgets a little'), { on: 3, now: ['3@forgets'], wait: L(3, '@forgets', 0) + i * 200 }); }).join('');
    s += w.card(85, 366, 352, ['He waits', 'Not ten times today'], { on: 1, now: ['1@waits'], wait: '@waits' }, NAVY) + w.card(459, 366, 352, ['The next try is hard again', 'This makes it strong'], { on: 3, now: ['3@hard', '3@strong'], wait: '@hard' }, GREEN) + w.card(832, 366, 352, ['Three tries under the target', 'Then it goes off the list'], { on: 6, now: ['6@three', '6@off'], wait: '@three' }, GREEN);
    s += w.card(85, 486, 540, ['Delete the old code first', 'Start with the empty body'], { on: 4, now: ['4@deletes', '4@empty'], wait: '@deletes' }, NAVY) + w.card(644, 486, 540, ['Only look at the old code?', 'Then his memory does nothing'], { on: 5, now: ['5@looks', '5@nothing'], wait: '@looks' }, BAD);
    s += v.scene(N.map(function (q, i) { return v.solid('n12' + i, q, 176, 82, i ? ['', 'sky', 'blue', 'mint'][i] : 'slate', { d: 46, fs: 32 }); }).join(''), { on: 0 }, 'q12c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { N.forEach(function (q, i) { put('n12' + i, n >= (i ? 2 : 1), P(i)); }); }, { 1: function () { v.move('n120', true, v.drop(P(0), L(1, '@today', 0), 480, 150)); }, 2: function () { ['@one', '@three', '@week'].forEach(function (q, j) { v.move('n12' + (j + 1), true, v.drop(P(j + 1), L(2, q, 0), 480, 150)); }); } }) };
  };
})();
