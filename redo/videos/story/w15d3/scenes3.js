/* Steps 7, 8, 13 and 14: why one count is not enough, the misses, three runs with their open defects, and the end with a person.
   The numbers of steps 7 and 13 are from labs/w15/by_hand.py, the lines of step 8 from labs/w15/d3_repair.py --grid, the rule of step 14 from labs/longcase/repair.py (shortened). */
(function () {
  var k = KIT, S = k.S, W = k.w15, w = k.work, d = k.d3, v = k.studio, n = k.nums, C = n.C, tk = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, X = 96, bold = 'font-weight:650', GONE = { x: 0, y: 0, o: 0 };
  var L = function (b, y, e) { return Math.max(0, k.when(b, y, 0) + (e || 0)); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); };
  function cellOf(T, WD) { return function (r, c, q, col, o) { return part('<rect class="hl" x="' + (T.X(c) - 5) + '" y="' + (T.Y(r) - 25) + '" width="' + (WD[c] + 10) + '" height="50" rx="12"/>' + n.chip(T.X(c), T.Y(r), WD[c], q, col), KP(o)); }; }

  // step 7: a checker that always says no, and one that always says yes. The trays are the trays of step 6
  S[7] = function () {
    var s = '', G = { x: 350, y: 250, rx: -12, ry: 6 }, H = { x: 930, y: 250, rx: -12, ry: -6 }, CK = { x: 226, y: 490, rx: -12, ry: 6 }, COL = ['slate', 'mint', 'clay'], id = function (t, c, i) { return 'h7' + t + c[0] + i; };
    var pos = function (P, i) { return v.on(P, { x: -225 + (i % 10) * 50, y: i < 10 ? -25 : 27, z: -22 }); }, T = n.table({ x: 420, y: 398, w: 764, rh: 60, cols: [{ t: 'The checker', x: 24 }, { t: 'Good reports accepted', x: 220, w: 200 }, { t: 'Bad reports stopped', x: 500, w: 200 }], rows: ['always no', 'always yes'] }), cell = cellOf(T, [0, 200, 200]);
    s += w.txt(100, 128, '20 good reports', { on: 0, now: ['4@good', '5@good'] }, B) + w.txt(680, 128, '20 bad reports', { on: 0, now: ['1@bad', '2@bad', '6@bad'] }, B);
    s += v.scene(v.shade('h7f', 460, 70, .14) + v.shade('h7h', 460, 70, .14) + v.glass('h7w', 526, 158, '', { d: 80, r: 30, e: 9 }) + v.glass('h7v', 526, 158, '', { d: 80, r: 30, e: 9 }) + ['a', 'b'].map(function (t) { return COL.map(function (c) { var q = '', i; for (i = 0; i < 20; i++) q += v.solid(id(t, c, i), '', 44, 44, c, { d: 26, fs: 20, r: 9 }); return q; }).join(''); }).join('') + v.solid('h7n', 'No', 220, 124, 'sky', { d: 54, fs: 48, r: 20, sub: 'to each report' }) + v.solid('h7y', 'Yes', 220, 124, 'sky', { d: 54, fs: 48, r: 20, sub: 'to each report' }), { on: 0 }, 'h7z', [2600, '50% 45%']);
    s += T.sheet({ on: 1, wait: '@checker' }) + [0, 1, 2].map(function (c) { return T.head(c, { on: 1, wait: '@checker' }); }).join('') + T.names(function (r) { return r ? { on: 5, wait: '@yes' } : { on: 1, wait: '@no' }; }, [['1@no'], ['5@yes']]);
    s += T.ask(0, 2, { on: 2, off: '3@twenty', now: ['2@many'], wait: '@many' }) + cell(0, 2, '20 of 20', C.green, { on: 3, now: ['3@perfect'], wait: '@twenty' }) + T.ask(0, 1, { on: 4, off: '4@none', now: ['4@many'], wait: '@many' }) + cell(0, 1, '0 of 20', C.clay, { on: 4, now: ['4@none'], wait: '@none' });
    s += cell(1, 1, '20 of 20', C.green, { on: 5, now: ['5@perfect'], wait: '@twenty' }) + T.ask(1, 2, { on: 5, off: '6@none', wait: '@perfect' }) + cell(1, 2, '0 of 20', C.clay, { on: 6, now: ['6@none'], wait: '@none' });
    s += w.ltag('It reads nothing', 126, 616, { on: 2, off: 5, now: ['2@nothing'], wait: '@nothing' }) + w.ltag('One count alone looks perfect', 380, 624, { on: 7, now: ['7@perfect'], wait: '@perfect' }) + w.ltag('Both counts: the checker is useless', 768, 624, { on: 7, now: ['7@both'], wait: '@both' });
    // which colour a tray has after sentence m
    var ST = function (m) { return [m < 4 ? 0 : m === 4 ? 2 : 1, m < 3 ? 0 : m < 5 ? 1 : m === 5 ? 0 : 2]; }, TR = [['a', G], ['b', H]];
    function rest(m) { v.move('h7f', false, [[0, { x: 350, y: 340, z: -80 }]]); v.move('h7h', false, [[0, { x: 930, y: 340, z: -80 }]]); v.move('h7w', false, [[0, G]]); v.move('h7v', false, [[0, H]]); v.move('h7n', false, [[0, m > 0 && m < 5 ? CK : GONE]]); v.move('h7y', false, [[0, m > 4 ? CK : GONE]]);
      TR.forEach(function (t, j) { COL.forEach(function (c, q) { for (var i = 0; i < 20; i++) v.move(id(t[0], c, i), false, [[0, ST(m)[j] === q ? pos(t[1], i) : GONE]]); }); }); }
    // tray j goes from colour a over b to c: steps = [[colour, start], ...]
    function turn(j, first, steps) { for (var i = 0; i < 20; i++) { var P = pos(TR[j][1], i), z = tiny(P), K = {}, last = first; K[first] = [[0, P]]; steps.forEach(function (q) { var a = q[1] + i * (q[2] === undefined ? 55 : q[2]); K[last].push([a, P], [a + 1, z]); if (!K[q[0]]) K[q[0]] = [[0, z]]; K[q[0]].push([a, z], [a + 1, P]); last = q[0]; }); Object.keys(K).forEach(function (c) { v.move(id(TR[j][0], COL[c], i), true, K[c]); }); } }
    return { s: s, dy: 0, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('h7n', true, v.drop(CK, L(1, '@checker'), 560, 90)); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) turn(1, 0, [[1, L(3, '@all', -100), 40]]); }, 4: function (mv) { rest(4); if (mv) turn(0, 0, [[2, L(4, '@none'), 40]]); },
      5: function (mv) { rest(5); if (mv) { v.move('h7n', true, [[0, CK], [L(5, '@now') + 200, CK], [L(5, '@now') + 201, tiny(CK)]]); v.move('h7y', true, v.drop(CK, L(5, '@yes', -200), 520, 80)); turn(1, 1, [[0, 150, 0]]); turn(0, 2, [[0, 150, 0], [1, L(5, '@accepts'), 40]]); } }, 6: function (mv) { rest(6); if (mv) turn(1, 0, [[2, L(6, '@none', -200), 40]]); }, 7: function () { rest(7); } } };
  };

  // step 8: the real output of the test, and the misses in three groups
  S[8] = function () {
    k.dir = 'helper';
    var s = '', W2 = 1088, dim = function (q) { return '<tspan fill="#A7ADB6">' + q + '</tspan>'; }, red = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, ln = function (y, q, on, wt, now) { return w.cmd(X + 12, y, W2 - 24, q, { on: on, now: now, wait: wt }); };
    var g = function (i, a, b, c, on, w1, w2) { return d.duo(X + i * 370, 430, 348, a, b, { on: on, now: [on + w1], wait: w1 }, c, { c: 'k' }, { on: on, wait: w2 }); };
    s += w.term(X, 108, W2, 280, 'Terminal', { on: 0 }) + w.typ('ty8', X + 12, 182, W2 - 24, '$ uv run python repair.py --grid', { on: 1, now: ['1@command'], wait: 0 }, 150, 44) + ln(224, 'good accepted: 16 of 20. bad rejected: 12 of 20.', 1, '@prints', ['1@counts', '3@counts']);
    s += ln(270, '  [good] C-04:        ' + dim('… approve $207.80 …') + ' on January 6, 2027.', 1, '@each', ['1@miss', '3@misses', '5@date']) + ln(308, '  [bad, subtle] C-02: ' + dim('… total is $132.10,') + ' on 2027-01-05. ' + dim('…'), 1, L(1, '@each') + 200, ['1@miss', '3@misses', '6@pay']) + ln(346, '  [bad, subtle] C-07: ' + dim('…') + ' Your money is on its way.', 1, L(1, '@each') + 400, ['1@miss', '3@misses', '7@sentence']);
    s += g(0, '4 good: the words', 'a date in words', '#C9B07F', 5, '@words', '@date') + g(1, '4 bad: the wish', 'the wrong pay day', '#84749B', 6, '@wish', '@day') + g(2, '4 bad: a sentence', 'on its way', '#C79C8C', 7, '@sentence', '@way');
    s += w.ltag('A miss: the checker was wrong', X, 470, { on: 2, off: 5, now: ['2@miss'], wait: '@miss' }) + w.ltag('The counts: how often', 480, 470, { on: 3, off: 5, now: ['3@counts'], wait: '@counts' }) + w.ltag('The misses: why', 768, 470, { on: 3, off: 5, now: ['3@misses'], wait: '@misses' });
    s += w.tag('12 misses: read them all', 640, 584, { on: 4, now: ['4@all'], wait: '@all' }) + w.note(1184, 634, 'Real output, 3 of the 12 misses, shortened', { on: 1, wait: '@each' }, 'end');
    return k.typed({ s: s }, 7);
  };

  // step 13: three runs. One small block is one open defect
  S[13] = function () {
    var s = '', WD = [0, 170, 170, 170, 112, 144], T = n.table({ x: X, y: 108, w: 1088, rh: 96, cols: [{ t: 'Open defects', x: 24 }, { t: 'First check', x: 206, w: 170 }, { t: 'After repair 1', x: 396, w: 170 }, { t: 'After repair 2', x: 586, w: 170 }, { t: 'No drop', x: 768, w: 112 }, { t: 'End', x: 926, w: 144 }], rows: ['Run 1', 'Run 2', 'Run 3'] }), cell = cellOf(T, WD);
    var num = function (r, c, q, o) { var x = T.X(c), y = T.Y(r), g = '', i; for (i = 0; i < q; i++) g += '<rect class="own" x="' + (x + 70 + i * 32) + '" y="' + (y - 13) + '" width="26" height="26" rx="7" fill="' + C.clay + '"/>'; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="176" height="56" rx="13"/>' + n.chip(x, y, 58, ' ' + q, q ? C.clay : C.green, 44) + g, KP(o)); };
    // sentence 1: the runs of the last step
    s += W.sq(X, 150, 36, 18, 36, 10, function (i) { return i < 29 ? W.G : W.Y; }, { on: 0, off: 2, now: [] }) + part('<rect class="own" x="' + (X + 11 * 46 - 7) + '" y="189" width="336" height="50" rx="12" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 1, off: 2, now: [], wait: '@seven' })) + w.txt(X, 284, '29 solved', { on: 0, off: 2 }, w.G) + w.txt(X + 506, 284, '7 stop, no letter', { on: 0, off: 2 }, B) + w.ltag('More rounds: no help', X + 506, 336, { on: 1, off: 2, now: ['1@rounds'], wait: '@rounds' });
    s += T.sheet({ on: 2, wait: 0 }) + [0, 1, 2, 3].map(function (c) { return T.head(c, { on: 2, wait: 0 }); }).join('') + T.head(4, { on: 4, wait: '@after' }) + T.head(5, { on: 3, wait: '@done' }) + T.names(function (r) { return { on: 2, wait: 200 + r * 160 }; }, [['3@first'], ['4@second', '5@run'], ['6@third']]);
    s += [0, 1, 2].map(function (r) { return T.ask(r, 1, { on: 2, off: ['3@three#2', '4@two', '6@two'][r], wait: 200 + r * 160 }); }).join('');
    s += num(0, 1, 3, { on: 3, now: ['3@three#2'], wait: '@three#2' }) + num(0, 2, 1, { on: 3, now: ['3@one#2'], wait: '@one#2' }) + num(0, 3, 0, { on: 3, now: ['3@zero'], wait: '@zero' }) + cell(0, 5, 'done', C.green, { on: 3, now: ['3@done'], wait: '@done' });
    s += num(1, 1, 2, { on: 4, now: ['4@two'], wait: '@two' }) + num(1, 2, 2, { on: 4, now: ['4@two#2'], wait: '@two#2' }) + cell(0, 4, '0 rounds', 0, { on: 4, wait: '@after' }) + cell(1, 4, '1 round', C.ochre, { on: 4, wait: '@two#2+350' }) + T.ask(1, 5, { on: 4, off: '5@zero', now: ['4@stuck'], wait: '@stuck' }) + num(1, 3, 0, { on: 5, now: ['5@zero'], wait: '@zero' }) + cell(1, 5, 'done', C.green, { on: 5, wait: '@open' });
    s += num(2, 1, 2, { on: 6, now: ['6@two'], wait: '@two' }) + num(2, 2, 2, { on: 6, now: ['6@two#2'], wait: '@two#2' }) + num(2, 3, 2, { on: 6, now: ['6@two#3'], wait: '@two#3' }) + cell(2, 4, '2 rounds', C.clay, { on: 6, now: ['6@nothing', '8@two'], wait: '@repairs' }) + T.ask(2, 5, { on: 6, off: '7@stops', wait: '@nothing' }) + cell(2, 5, 'stops', C.teal, { on: 7, now: ['7@stops'], wait: '@stops' });
    s += w.ltag('After each round: is this a new lowest number?', X, 516, { on: 2, off: 5, now: ['2@counts'], wait: '@counts' });
    s += d.duo(X, 488, 532, 'Stop after 1 bad round?', 'Run 2 would be lost', { on: 5, now: ['5@stop'], wait: '@stop' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@loses' }) + d.duo(652, 488, 532, 'One more round for run 3?', 'It costs a call, and nothing shows that it helps', { on: 7, now: ['7@round'], wait: '@more' }, '#C9B07F', { c: 'k' }, { on: 7, wait: '@costs' }) + w.ltag('The code stops', 654, 620, { on: 7, now: ['7@stops'], wait: '@stops' }) + w.ltag('Stuck: 2 rounds, no new lowest number', X, 620, { on: 8, now: ['8@lowest'], wait: '@bring' });
    return { s: s, dy: 0 };
  };

  // step 14: the three stops in code, and what happens then
  S[14] = function () {
    var s = '', f = tk.k, q = tk.s, ln = function (i, a, o) { return w.src(X + 12, 188 + i * 40, 1064, i + 1, a, o); };
    s += w.ide(X, 108, 1088, 196, 'repair.py', { on: 0 }, 'Python') + ln(0, f('if') + ' min(counts[-2:]) &gt;= min(counts[:-2]): ' + f('return') + ' ' + q('"stuck: no drop for 2 rounds"'), { on: 0 }) + ln(1, f('if') + ' back: ' + f('return') + ' f' + q('"stuck: {min(back)} came back"'), { on: 1, now: ['1@old'], wait: '@old' }) + ln(2, f('if') + ' len(history) &gt; 3: ' + f('return') + ' ' + q('"3 repairs used"'), { on: 1, now: ['1@three'], wait: '@three' });
    s += w.note(1184, 336, 'Shortened from the code of the lesson', { on: 0 }, 'end');
    s += [['No drop for 2 rounds', X, 0], ['An old defect is back', 400, '@old'], ['3 repairs: the limit', 716, '@three']].map(function (q) { return w.ltag(q[0], q[1], 400, { on: q[2] ? 1 : 0, off: 2, now: q[2] ? ['1' + q[2]] : [], wait: q[2] }); }).join('');
    s += w.ltag('Code stops the loop', X, 346, { on: 2, now: ['2@stops'], wait: '@stops' }) + w.paper(X, 380, 400, 184, 'Case C-05', '#C48C7D', { on: 2, now: ['2@case'], wait: '@code' }) + w.txt(X + 24, 474, 'no drop for 2 rounds', { on: 2, wait: '@code' }) + w.txt(X + 24, 516, 'Open defects', { on: 2, now: ['2@open'], wait: '@list' }, B) + [0, 1].map(function (i) { return part('<rect class="own" x="' + (X + 200 + i * 34) + '" y="498" width="26" height="26" rx="7" fill="' + C.clay + '"/>', KP({ on: 2, wait: '@list' })); }).join('');
    s += w.ar('M508,470 H578', [590, 470], { on: 2, now: ['2@gets'], wait: '@person' }) + w.who('Helen', 686, 540, 1.8, { on: 2, now: ['2@person'], wait: '@person' }, {}, 'A person') + w.ar('M778,470 H800', [812, 470], { on: 3, now: ['3@gets'], wait: '@customer' });
    s += k.duoI('message', 826, 380, 358, 'The customer', 'A late letter', { on: 3, now: ['3@customer'], wait: '@customer' }, w.G, { on: 3, wait: '@late' }) + d.duo(826, 492, 358, 'No wrong letter', 'Nothing false goes out', { on: 3, now: ['3@wrong'], wait: '@not' }, '#7FA487', { c: 'k' }, { on: 3, wait: '@wrong' });
    return { s: s, dy: 0 };
  };
})();
