/* Steps 14 to 18: add to each score (nothing changes), divide each score (this is the temperature), and the temperatures 1, 0.2 and 1.5 with the tokens of Emma. */
(function () {
  var k = KIT, S = k.S, t = k.g, c = k.c4, n = k.nums, C = n.C, KP = t.KP, B = t.B, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, tag = t.ltag, mix = c.mix, EAS = 'cubic-bezier(.4,0,.3,1)';
  // what the viewer knows from step 13: the first two words, before the change
  function before(T, now) {
    var o = { on: 0 }, s = T.sheet(o) + T.colhl(1, []) + T.head(0, o) + T.head(1, o) + T.head(2, o) + T.names(function (r) { return r < 2 ? o : now.names[r]; }, now.hl || []) + c.dots(T, 400, ['hot', 'good'], o);
    return s + c.cell(T, 0, 1, 74, 2, 0, mix(o, { now: now.h || [] })) + c.cell(T, 1, 1, 74, 1, 0, mix(o, { now: now.g || [] })) + c.cell(T, 0, 2, 90, '7.4', 0, mix(o, { now: now.eh || [] })) + c.cell(T, 1, 2, 90, '2.7', 0, mix(o, { now: now.eg || [] }));
  }
  var TWO = function () { var T = c.two(); return T; }, head = function (T, a, o) { return tag(a, (T.mid(3) + T.mid(4)) / 2 - 100, 138, o); };

  // step 14: one more for each score
  S[14] = function () {
    var s = c.ladder(), T = TWO(), i, go = {}, up = function (mv) { k.fly('w14h', mv, [[0, [0, 0], 1], [L(3, '@three', 0) - 250, [0, 0], 1, EAS], [L(3, '@three', 0) + 450, [0, -80], 1]]); k.fly('w14g', mv, [[0, [0, 0], 1], [L(3, '@two#2', 0) - 250, [0, 0], 1, EAS], [L(3, '@two#2', 0) + 450, [0, -80], 1]]); };
    s += c.rung('w14h', 'hot', 2, { on: 0, now: ['3@hot', '9@words'] }) + c.rung('w14g', 'good', 1, { on: 0, now: ['3@good', '9@words'] }) + c.gap('g14a', 2, 1, 1, { on: 0, off: 3 }) + c.gap('g14b', 3, 2, 1, { on: 9, now: ['9@gap', '10@gap'], wait: '@gap' });
    s += before(T, { h: ['3@two'], g: ['3@one'], eh: ['5@seven'], eg: ['5@two'], names: { 2: { on: 9, wait: '@gap' }, 3: { on: 6, wait: '@hot' } } }) + tag('Before', (T.mid(1) + T.mid(2)) / 2 - 45, 138, { on: 0 });
    s += head(T, 'Now: add 1 to each', { on: 2, now: ['2@adds'], wait: '@adds' }) + T.head(3, { on: 2, wait: '@score' }) + T.head(4, { on: 3, wait: 0 });
    s += T.ask(0, 3, { on: 2, off: '3@three', wait: '@score' }) + T.ask(1, 3, { on: 2, off: '3@two#2', wait: '@score' }) + c.cell(T, 0, 3, 74, 3, 0, { on: 3, now: ['3@three'], wait: '@three' }) + c.cell(T, 1, 3, 74, 2, 0, { on: 3, now: ['3@two#2'], wait: '@two#2' });
    s += T.ask(0, 4, { on: 3, off: '7@twenty', wait: 0 }) + T.ask(1, 4, { on: 3, off: '7@seven', wait: 0 }) + c.cell(T, 0, 4, 90, 20, 0, { on: 7, now: ['7@twenty', '8@this'], wait: '@twenty' }) + c.cell(T, 1, 4, 90, '7.4', 0, { on: 7, now: ['7@seven', '8@this'], wait: '@seven' });
    s += c.val(T, 3, 1, '7.4 ÷ 2.7', '2.7', { on: 6, now: ['6@two'], wait: '@had' }, { wait: '@two' }) + c.open(T, 3, 3, { on: 6, off: '8@two', wait: '@much' }) + part(text((T.mid(3) + T.mid(4)) / 2 + 22, T.Y(3) + 8.4, '20 ÷ 7.4 =', { a: 'end' }), KP({ on: 8, wait: 0 })) + part('<rect class="hl" x="' + ((T.mid(3) + T.mid(4)) / 2 + 28) + '" y="' + (T.Y(3) - 26) + '" width="88" height="52" rx="13"/>' + n.chip((T.mid(3) + T.mid(4)) / 2 + 34, T.Y(3), 76, '2.7', 0, 40), KP({ on: 8, now: ['8@two'], wait: '@two' }));
    s += c.val(T, 2, 1, '2 − 1', '1', { on: 9, now: [], wait: '@gap' }) + c.val(T, 2, 3, '3 − 2', '1', { on: 9, now: ['9@still'], wait: '@still' });
    // the two words share one bar, before and now
    s += t.txt(400, 522, 'Before', { on: 1, wait: 0 }) + c.pair(500, 492, 684, .73, 'hot', 'good', { on: 1, now: ['1@chances'], wait: 0 }) + t.txt(400, 586, 'Now', { on: 4, wait: 0 }) + part('<rect class="own" x="501" y="556" width="682" height="44" rx="8" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="7 6"/>' + text(842, 586, 'Does hot win more often?', { a: 'middle', s: t.bold }), KP({ on: 4, off: '8@so', wait: 0 })) + c.pair(500, 556, 684, .73, 'hot', 'good', { on: 8, now: ['8@same'], wait: '@chances' });
    s += tag('First try: score + 1', 96, 514, { on: 2, now: ['2@add'], wait: '@simplest' }) + tag('Nothing changes', 96, 570, { on: 8, now: ['8@same'], wait: '@same' }) + tag('Only the gap counts', 96, 626, { on: 10, now: ['10@only'], wait: '@only' });
    for (i = 0; i <= 10; i++) (function (q) { go[q] = q === 3 ? up : function () { ['w14h', 'w14g'].forEach(function (id) { k.fly(id, false, [[0, [0, q < 3 ? 0 : -80], 1]]); }); }; })(i);
    return { s: s, go: go };
  };

  // step 15: divide each score by two
  S[15] = function () {
    var s = c.ladder(), T = TWO(), i, go = {}, dn = function (mv) { k.fly('w15h', mv, [[0, [0, 0], 1], [L(2, '@one', 0) - 250, [0, 0], 1, EAS], [L(2, '@one', 0) + 450, [0, 80], 1]]); k.fly('w15g', mv, [[0, [0, 0], 1], [L(2, '@one', 0) - 250, [0, 0], 1, EAS], [L(2, '@one', 0) + 450, [0, 40], 1]]); }, o0 = { on: 0 };
    s += c.rung('w15h', 'hot', 2, { on: 0, now: ['2@hot'] }) + c.rung('w15g', 'good', 1, { on: 0, now: ['2@good'] }) + c.gap('g15a', 2, 1, 1, { on: 0, off: 2, now: ['1@gap'] }) + c.gap('g15b', 1, .5, '0.5', { on: 3, now: ['3@half'], wait: '@half' });
    s += before(T, { h: [], g: [], names: { 2: o0, 3: o0 } }) + tag('Before', (T.mid(1) + T.mid(2)) / 2 - 45, 138, o0) + c.val(T, 2, 1, '2 − 1', '1', { on: 0, now: ['3@one'] }) + c.val(T, 3, 1, '7.4 ÷ 2.7', '2.7', { on: 0, now: ['5@two'] });
    s += head(T, 'Now: divide by 2', { on: 1, off: '7@temperature', now: ['1@divide'], wait: '@divide' }) + T.head(3, { on: 1, wait: '@divide' }) + T.head(4, { on: 3, wait: '@only' });
    s += T.ask(0, 3, { on: 1, off: '2@one', wait: '@scores' }) + T.ask(1, 3, { on: 1, off: '2@half', wait: '@scores' }) + c.cell(T, 0, 3, 74, 1, 0, { on: 2, now: ['2@one', '4@hot'], wait: '@one' }) + c.cell(T, 1, 3, 74, '0.5', 0, { on: 2, now: ['2@half', '4@half'], wait: '@half' });
    s += c.open(T, 2, 3, { on: 1, off: '3@now', wait: '@gap' }) + c.val(T, 2, 3, '1 − 0.5', '0.5', { on: 3, now: ['3@half'], wait: '@now' }, { wait: '@half' });
    s += T.ask(0, 4, { on: 3, off: '4@two', wait: '@only' }) + T.ask(1, 4, { on: 3, off: '4@six', wait: '@only' }) + c.cell(T, 0, 4, 90, '2.7', 0, { on: 4, now: ['4@two', '5@now'], wait: '@two' }) + c.cell(T, 1, 4, 90, '1.6', 0, { on: 4, now: ['4@six', '5@now'], wait: '@six' });
    s += c.val(T, 3, 3, '2.72 ÷ 1.65', '1.6', { on: 5, now: ['5@six'], wait: '@now' }, { wait: '@six' }, 0, 22) + t.note(1184, 634, 'With one more digit: 2.72 and 1.65', { on: 5, off: 7, wait: '@now' }, 'end');
    s += t.txt(400, 522, 'Before', { on: 0, off: 8 }) + c.pair(500, 492, 684, .73, 'hot', 'good', { on: 0, off: 8 }) + t.txt(400, 586, 'Now', { on: 1, off: 8, wait: 0 }) + part('<rect class="own" x="501" y="556" width="682" height="44" rx="8" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="7 6"/>' + text(842, 586, '?', { a: 'middle', s: t.bold }), KP({ on: 1, off: '6@so', wait: 0 })) + c.pair(500, 556, 684, .62, 'hot', 'good', { on: 6, off: 8, now: ['6@wins'], wait: '@hot' });
    s += tag('Second try: score ÷ 2', 96, 514, { on: 1, off: 8, now: ['1@two'], wait: '@divide' }) + tag('Good wins more', 96, 570, { on: 6, off: 8, now: ['6@more'], wait: '@good' });
    s += head(T, '2 = the temperature', { on: 7, now: ['7@temperature'], wait: '@temperature' }) + tag('First: score ÷ temperature. Then softmax', 500, 626, { on: 7, off: 8, now: ['7@divides'], wait: '@divides' });
    s += t.duo(96, 510, 520, 'Score × number', 'A higher number helps the best token', { on: 8, now: ['8@multiply'], wait: '@multiply' }, '#8DA3C4', 0, { on: 8, wait: '@higher' }) + t.duo(664, 510, 520, 'Score ÷ temperature', 'A higher temperature helps the others', { on: 9, now: ['9@division'], wait: '@division' }, '#7FA487', 0, { on: 9, wait: '@higher' });
    for (i = 0; i <= 9; i++) (function (q) { go[q] = q === 2 ? dn : function () { k.fly('w15h', false, [[0, [0, q < 2 ? 0 : 80], 1]]); k.fly('w15g', false, [[0, [0, q < 2 ? 0 : 40], 1]]); }; })(i);
    return { s: s, go: go };
  };

  // ---- the table of the three temperatures. done: the rows that stand there from the start
  var ROWS = [['4', '3.4', '0.6', '65%'], ['20', '17', '3', '95%'], ['2.7', '2.3', '0.4', '60%']];
  function temps(done, hl, light) {
    var T = c.temps(), o = { on: 0 }, s = T.sheet(o) + T.heads(o) + [[1, C.blue, 74], [2, C.teal, 78]].map(function (q) { return part('<rect class="own" x="' + (T.mid(q[0]) - q[2] - 25) + '" y="129" width="18" height="18" rx="5" fill="' + q[1] + '"/>', KP(o)); }).join('') + T.names(o, hl || []), r;
    for (r = 0; r < done; r++) s += ROWS[r].map(function (v, j) { return c.cell(T, r, j + 1, j > 2 ? 110 : 90, v, j > 2 ? C.blue : 0, mix(o, { now: (light && light[r + '' + j]) || [] })); }).join('');
    for (r = done; r < 3; r++) s += T.ask(r, 4, r === done ? { on: 0, off: [['7@sixty'], ['8@ninety'], ['6@sixty']][r][0] } : o);
    return { T: T, s: s };
  }
  function set(T, r, j, o) { return c.cell(T, r, j + 1, j > 2 ? 110 : 90, ROWS[r][j], j > 2 ? C.blue : 0, o); }

  // step 16: temperature one, and the bar of Emma
  S[16] = function () {
    var q = temps(0, [['4@one']]), T = q.T, s = q.s, P = c.BAR;
    s += set(T, 0, 0, { on: 2, now: ['2@four'], wait: '@four' }) + set(T, 0, 1, { on: 2, now: ['2@three'], wait: '@three' }) + set(T, 0, 2, { on: 3, now: ['3@gap'], wait: '@gap' }) + set(T, 0, 3, { on: 7, now: ['7@sixty'], wait: '@sixty' });
    s += c.line(0, 'Score ÷ temperature', [{ v: 4, c: C.blue, o: { now: ['4@division'] } }, '÷', { v: 1 }, '=', { v: 4, big: 1 }], { on: 4, wait: '@division' }) + n.eq(820, c.ROW(0), [{ v: 3.4, c: C.teal }, '÷', { v: 1 }, '=', { v: 3.4, big: 1 }], { on: 4, wait: '@changes' });
    s += t.txt(96, c.ROW(1) + 8.2, 'e to the power of the score', { on: 5, wait: '@e' }) + n.eq(420, c.ROW(1), [{ v: 55, c: C.blue, o: { on: 5, now: ['5@fifty', '7@fifty'], wait: '@fifty' } }, '+', { v: 30, c: C.teal, o: { on: 5, now: ['5@thirty'], wait: '@thirty' } }, '=', { v: 85, big: 1, o: { on: 6, now: ['6@eighty', '7@eighty'], wait: '@eighty' } }], {});
    s += t.txt(822, c.ROW(1) + 8.2, '20 × 2.7 = about 55', { on: 5, now: ['5@multiplies'], wait: '@multiplies' });      // three gave 20, one step up is times e
    s += t.txt(96, c.ROW(2) + 8.2, 'Chance of Start', { on: 7, wait: 0 }) + n.eq(420, c.ROW(2), [{ v: 55, c: C.blue, o: { wait: '@fifty' } }, '÷', { v: 85, o: { wait: '@eighty' } }, '=', { v: '65%', big: 1, o: { now: ['7@sixty'], wait: '@sixty' } }], { on: 7 });
    s += n.eq(820, c.ROW(2), [{ v: 37, c: C.blue, o: { wait: '@thirty' } }, '÷', { v: 57, o: { wait: '@fifty' } }, '=', { v: '65%', big: 1, o: { now: ['9@sixty'], wait: '@sixty' } }], { on: 9 });
    s += n.strip(96, 570, 1080, 40, P.map(function (p, i) { return { t: p[0], end: i > 3 ? 0 : undefined, v: p[1], c: k.TC[i], ink: i > 1 ? '#17233F' : 0, o: { on: 0, now: [['1@tokens', '2@start', '8@start'], ['1@tokens', '2@fresh', '8@fresh']][i] || [] } }; }), { on: 0 });
    s += part(text(96 + 1080 * .185 + 66, 598.2, '37', { a: 'middle', s: t.bold + ';fill:#fff' }), KP({ on: 8, now: [], wait: '@thirty' })) + part(text(96 + 1080 * .47 + 66, 598.2, '20', { a: 'middle', s: t.bold + ';fill:#fff' }), KP({ on: 8, wait: '@twenty' }));
    s += tag('The measured bar of Emma', 96, 440, { on: 1, off: 4, now: ['1@real'], wait: '@app' }) + tag('Only the gap of 0.6 is real', 500, 440, { on: 3, off: 4, now: ['3@agrees'], wait: '@agrees' });
    return { s: s, dy: -6 };
  };

  // step 17: temperature 0.2
  S[17] = function () {
    var q = temps(1, [[], ['1@zero', '3@temperature']], { '02': ['4@six'] }), T = q.T, s = q.s, i, X = 300, U = 680;
    // one is five times 0.2
    s += part(text(X - 20, 424, 'One', { a: 'end', s: t.bold }) + '<rect class="own" x="' + X + '" y="392" width="' + U + '" height="48" rx="9" fill="#6F87AB"/>' + text(X + U / 2, 424, '1', { a: 'middle', s: t.bold + ';fill:#fff' }), KP({ on: 1, off: 3, wait: 0 })) + part(text(X - 20, 494, 'Five times', { a: 'end', s: t.bold }), KP({ on: 1, off: 3, wait: '@five' }));
    for (i = 0; i < 5; i++) s += part('<rect class="own" x="' + (X + i * U / 5 + 2) + '" y="462" width="' + (U / 5 - 4) + '" height="48" rx="9" fill="#8294B5"/>' + text(X + (i + .5) * U / 5, 494, '0.2', { a: 'middle', s: t.bold + ';fill:#fff' }), KP({ on: 1, off: 3, wait: i ? L(1, '@one', 0) + i * 220 : '@zero' }));
    s += tag('A division by 0.2 = five times larger', X, 566, { on: 2, off: 3, now: ['2@five'], wait: '@division' });
    s += c.line(0, 'Score ÷ temperature', [{ v: 4, c: C.blue, o: { wait: '@divides' } }, '÷', { v: .2, o: { now: ['3@zero'], wait: '@zero' } }, '=', { v: 20, big: 1, o: { now: ['3@twenty'], wait: '@twenty' } }], { on: 3, wait: '@divides' }) + n.eq(820, c.ROW(0), [{ v: 3.4, c: C.teal, o: { wait: '@divides' } }, '÷', { v: .2, o: { wait: '@zero' } }, '=', { v: 17, big: 1, o: { now: ['3@seventeen'], wait: '@seventeen' } }], { on: 3 });
    s += set(T, 1, 0, { on: 3, now: ['3@twenty'], wait: '@twenty' }) + set(T, 1, 1, { on: 3, now: ['3@seventeen'], wait: '@seventeen' }) + set(T, 1, 2, { on: 4, now: ['4@three', '5@gap', '8@gap'], wait: '@three' }) + set(T, 1, 3, { on: 8, now: ['8@ninety'], wait: '@ninety' });
    s += c.line(1, 'Scores with the same gap', [{ v: 3, c: C.blue, o: { now: ['5@three', '6@three'], wait: '@three' } }, '−', { v: '0 ', c: C.teal, o: { now: ['5@zero', '6@zero'], wait: '@zero' } }, '=', { v: 3, big: 1, o: { wait: '@same' } }], { on: 5, wait: '@scores' });
    s += t.txt(96, c.ROW(2) + 8.2, 'e to the power of 3 and 0', { on: 6, wait: 0 }) + n.eq(420, c.ROW(2), [{ v: 20, c: C.blue, o: { now: ['6@twenty', '7@twenty'], wait: '@twenty' } }, '+', { v: 1, c: C.teal, o: { now: ['6@one'], wait: '@one' } }, '=', { v: 21, big: 1, o: { now: ['6@twenty#2', '7@twenty#2'], wait: '@twenty#2' } }], { on: 6 });
    s += t.txt(96, c.ROW(3) + 8.2, 'Chance of Start', { on: 7, wait: 0 }) + n.eq(420, c.ROW(3), [{ v: 20, c: C.blue, o: { wait: '@twenty' } }, '÷', { v: 21, o: { wait: '@twenty#2' } }, '=', { v: '95%', big: 1, o: { on: 8, now: ['8@ninety'], wait: '@ninety' } }], { on: 7 });
    s += t.duo(800, 481, 384, 'Start: 96 of 100 tries', 'The count of Emma', { on: 9, now: ['9@ninety'], wait: '@count' }, C.blue) + part(n.bar(824, 600, 336, .96, C.blue), KP({ on: 9, wait: '@ninety' }));
    return { s: s, dy: -6 };
  };

  // step 18: temperature 1.5, and all three
  S[18] = function () {
    var q = temps(2, [['2@gap'], ['9@below'], ['1@one', '10@above']], { '00': ['8@scores'], '01': ['8@scores'], '02': ['2@six'] }), T = q.T, s = q.s, E = { off: 8 }, ln = function (i, name, items, o) { return t.txt(96, c.ROW(i) + 8.2, name, mix({ off: 8 }, { on: o.on, wait: 0 })) + n.eq(420, c.ROW(i), items, mix({ off: 8 }, o)); };
    s += tag('Does Start win more often, or less often?', 96, 412, { on: 1, off: 2, now: ['1@more'], wait: '@does' });
    s += set(T, 2, 0, { on: 2, wait: '@divide' }) + set(T, 2, 1, { on: 2, wait: '@divide+150' }) + set(T, 2, 2, { on: 2, now: ['2@four', '6@gap'], wait: '@four' }) + set(T, 2, 3, { on: 6, now: ['6@sixty'], wait: '@sixty' });
    s += ln(0, 'Gap ÷ temperature', [{ v: .6, o: { now: ['2@six'], wait: '@six' } }, '÷', { v: 1.5, o: { now: ['2@one'], wait: '@divide' } }, '=', { v: .4, big: 1, o: { now: ['2@four'], wait: '@four' } }], { on: 2 });
    s += ln(1, 'Scores with the same gap', [{ v: .4, c: C.blue, o: { now: ['3@four'], wait: '@four' } }, '−', { v: '0 ', c: C.teal, o: { now: ['3@zero#2'], wait: '@zero#2' } }, '=', { v: .4, big: 1, o: { wait: '@zero#2+300' } }], { on: 3 });
    s += ln(2, 'e to the power of 0.4 and 0', [{ v: 1.5, c: C.blue, o: { now: ['4@five', '5@five'], wait: '@one' } }, '+', { v: 1, c: C.teal, o: { now: ['4@one#2'], wait: '@one#2' } }, '=', { v: 2.5, big: 1, o: { now: ['4@two', '5@two'], wait: '@two' } }], { on: 4 });
    s += ln(3, 'Chance of Start', [{ v: 1.5, c: C.blue, o: { wait: '@one' } }, '÷', { v: 2.5, o: { wait: '@two' } }, '=', { v: '60%', big: 1, o: { on: 6, now: ['6@sixty'], wait: '@sixty' } }], { on: 5 });
    s += t.duo(800, 481, 384, 'Start: 18 of 100 tries', 'On the full bar, with all tokens', { on: 7, off: 8, now: ['7@eighteen'], wait: '@full' }, C.blue) + part(n.bar(824, 600, 336, .18, C.blue), KP({ on: 7, off: 8, wait: '@eighteen' }));
    // the end: three bars of the same two tokens, from a low to a high temperature
    [['0.2', .95, 'Gap 3', 9, '@below'], ['1', .65, 'Gap 0.6', 8, 0], ['1.5', .6, 'Gap 0.4', 10, '@above']].forEach(function (r, i) { var y = 392 + i * 66; s += t.txt(96, y + 30, 'Temperature ' + r[0], { on: 8, wait: i * 120 }) + t.txt(300, y + 30, r[2], { on: 8, wait: i * 120 }, B) + c.pair(420, y, 764, r[1], 'Start', 'Fresh', { on: 8, now: i === 1 ? [] : [r[3] + r[4]], wait: i * 120 }); });
    s += tag('Same scores, another division', 96, 612, { on: 8, now: ['8@division'], wait: '@same' }) + tag('Low: the best token', 480, 612, { on: 9, now: ['9@best'], wait: '@best' }) + tag('High: the other tokens', 740, 612, { on: 10, now: ['10@other'], wait: '@other' });
    return { s: s, dy: -6 };
  };
})();
