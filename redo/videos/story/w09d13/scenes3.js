/* Steps 11 to 14: how sure is a result? One scale of true rates and one field of 100 tests go through steps 11 to 13. All numbers: labs/w09/range_steps.py (the ranges: wilson() of labs/coder/experiment.py) */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.w3, u = k.o9, n = k.nums, C = n.C, part = k.part, text = k.text, NAVY = k.NAVY, KP = t.KP, L = t.L, T = u.T, up = u.up, tiny = u.tiny, X = 96, W = 1088, bold = 'font-weight:650', B = { s: bold }, HALF = 532, X2 = 652;
  var DARK = '#1E3566', dotAt = function (x, y, o) { return part('<circle class="own" cx="' + x + '" cy="' + y + '" r="13" fill="' + DARK + '" stroke="#fff" stroke-width="2.5"/>', KP(o)); }, AX = 140, U = 10, YA = 258, px = function (q) { return AX + q * U; }, G = function (x, y) { return { x: x, y: y, z: 0, rx: -10, ry: 0 }; }, MIX = function (a, b) { return Object.assign({}, a, b); };
  // the scale of the true rates, from 0 to 100 percent
  function axis(o) { return part('<path class="own" d="M' + px(0) + ',' + YA + ' H' + px(100) + '" stroke="#4A5876" stroke-width="3" stroke-linecap="round"/>' + [0, 25, 50, 75, 100].map(function (q) { return '<path class="own" d="M' + px(q) + ',' + (YA - 6) + ' v12" stroke="#4A5876" stroke-width="2.4"/>' + text(px(q), YA + 32, q + '%', { a: 'middle', c: 'k' }); }).join('') + text(1184, YA - 16, 'True rate', { a: 'end', s: bold }), KP(o)); }
  // a rate on the scale: 'm' measured, 'try' open, 'ok' possible, 'no' out
  function pin(q, kind, o, y) { var x = px(q), c = { m: DARK, 'try': '#4680DB', ok: C.green, no: C.clay }[kind], w = kind === 'try' ? 92 : 78; y = y || 186;
    return part('<path class="own" d="M' + x + ',' + (y + 20) + ' V' + YA + '" stroke="' + c + '" stroke-width="3"' + (kind === 'try' ? ' stroke-dasharray="6 5"' : '') + '/><rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - 26) + '" width="' + (w + 12) + '" height="52" rx="14"/>' + (kind === 'try' ? '<rect class="own" x="' + (x - w / 2) + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' : '<rect x="' + (x - w / 2) + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="10" fill="' + c + '"/>') + text(x, y + 8.2, q + '%' + (kind === 'try' ? ' ?' : ''), { a: 'middle', s: bold + (kind === 'try' ? '' : ';fill:#fff') }) + (kind === 'ok' ? k.tick(x + w / 2, y - 18) : kind === 'no' ? k.xmark(x + w / 2, y - 18) : ''), KP(o)); }
  // 18 trials: `a` of them succeed
  function tiles(x, y, a, p, o, o2) { var z = p - 6, s = '', g = '', i; for (i = 0; i < 18; i++) { s += '<rect class="own" x="' + (x + i * p) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="6" fill="#DDE2EC"/>'; if (i < a) g += '<rect x="' + (x + i * p) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="6" fill="' + C.green + '"/>'; } return part(s, KP(o)) + part(g, KP(o2 || o)); }
  // 100 small squares, one for each test of 18 trials; m of them are blue
  function field(x, y, m, o, o2) { var s = '', b = '', i, p = 24.2, r; for (i = 0; i < 100; i++) { r = '<rect class="own" x="' + (x + (i % 20) * p).toFixed(1) + '" y="' + (y + Math.floor(i / 20) * p).toFixed(1) + '" width="20" height="20" rx="5" fill="'; s += r + '#DDE2EC"/>'; if (i < m) b += r + '#3E74D0"/>'; } return part(s, KP(o)) + (m ? part(b, KP(o2)) : ''); }
  function open(x, y, w, o) { return part('<rect class="own" x="' + x + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + w / 2, y + 8.2, '?', { a: 'middle', s: bold }), KP(o)); }
  function res(x, y, w, s, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 26) + '" width="' + (w + 12) + '" height="52" rx="14"/>' + n.chip(x, y, w, s, c), KP(o)); }
  // one card: an agent with a true rate, what it reaches, and 100 of its tests. q: { x, rate, sum, about, side, m, say, c, off, on: [sheet, sum, about, field, blue, result] } (options)
  function agent(q) {
    var x = q.x, y = 316, o = function (i) { return MIX({ off: q.off }, q.on[i]); }, xr = x + 368;
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (HALF + 12) + '" height="312" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + HALF + '" height="300" rx="12"/>' + text(x + 24, y + 42, 'An agent with the true rate ' + q.rate, B), KP(o(0)))
      + n.eq(x + 24, y + 88, [{ v: '18', w: 58, c: '' }, '×', { v: q.rate, w: 74, c: '#4680DB' }, '=', { v: q.sum, w: 74, big: 1, o: q.on[2] }], MIX({ off: q.off }, q.on[1])) + part(text(x + 344, y + 96, q.about, B), KP(o(2)))
      + field(x + 24, y + 128, q.m, o(3), o(4)) + part(text(x + 24, y + 280, q.side + ':', B), KP(o(3))) + (q.ask ? open(xr - 24, y + 272, 164, MIX(q.ask, {})) : '') + res(xr - 24, y + 272, 164, q.say, '#3E74D0', o(5));
  }
  var A = function (on, wait, now) { return { on: on, wait: wait || 0, now: now || [] }; };
  var top = function (o, o2, o3) { return part(text(X, 120, 'No file', B), KP(A(0))) + tiles(210, 112, 5, 36, o, o2) + part('<rect class="hl" x="872" y="86" width="312" height="52" rx="12"/>' + text(884, 120, '5 of 18', B), KP(MIX(o2, { now: o2.now }))) + part(text(980, 120, '=', B) + n.chip(1010, 112, 78, '28%', DARK), KP(o3)); };

  // step 11: 28 percent was measured. Is 40 percent possible?
  S[11] = function () {
    var s = '', R = [['No file', '5 of 18'], ['House rules', '3 of 18'], ['Skill', '11 of 18'], ['Both files', '13 of 18']], F = { on: 3, off: 5 };
    s += top(A(0), A(2, '@five', ['2@five']), A(2, '@twenty')) + axis(A(2, '@twenty')) + pin(28, 'm', A(2, '@twenty', ['2@twenty']));
    s += R.map(function (r, i) { var x = X + i * 278; return part('<rect class="hl" x="' + (x - 6) + '" y="334" width="266" height="152" rx="16"/><rect class="sheet" x="' + x + '" y="340" width="254" height="140" rx="12"/>' + text(x + 24, 386, r[0], B) + text(x + 24, 440, r[1], { s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 3, now: i ? [] : ['2@no'] })) + open(x + 170, 432, 62, { on: 1, off: 3, wait: L(1, '@sure') + i * 120 }); }).join('');
    // a count = the true rate and some luck
    s += [['True rate', 96, 3, '@count'], ['Luck', 480, 3, '@luck'], ['What we count', 864, 3, '@count']].map(function (c, i) { return part('<rect class="hl" x="' + (c[1] - 6) + '" y="334" width="332" height="152" rx="16"/><rect class="sheet" x="' + c[1] + '" y="340" width="320" height="140" rx="12"/>' + text(c[1] + 24, 384, c[0], B) + (i === 1 ? text(c[1] + 24, 440, 'Good or bad') : i === 2 ? text(c[1] + 24, 440, '5 of 18') + n.chip(c[1] + 180, 432, 78, '28%', DARK) : ''), KP({ on: 3, off: 5, now: i === 1 ? ['3@luck'] : i === 0 ? ['4@rate'] : ['3@count'], wait: i === 1 ? '@luck' : i ? '@count' : '@luck' })); }).join('') + open(120, 432, 90, { on: 3, off: 5, wait: '@luck' });
    s += part(text(448, 420, '+', { a: 'middle', s: bold + ';font-size:30px' }) + text(832, 420, '=', { a: 'middle', s: bold + ';font-size:30px' }), KP({ on: 3, off: 5, wait: '@luck' }));
    s += t.ar('M466,186 H528', [540, 186], { on: 4, off: 5, wait: '@higher' }, '#4680DB') + t.ar('M374,186 H312', [300, 186], { on: 4, off: 5, wait: '@lower' }, '#4680DB', { a: 180 }) + t.tag('Which true rates are possible?', 900, 186, { on: 4, off: 5, now: ['4@possible'], wait: '@which' });
    // one test of an agent with 40 percent, and 100 tests of it
    s += part('<rect class="hl" x="90" y="310" width="544" height="312" rx="16"/><rect class="sheet" x="96" y="316" width="532" height="300" rx="12"/>' + text(120, 358, 'One test: 18 trials', B), KP(A(5, '@eighteen'))) + part(text(120, 404, 'Usual luck: about 7 succeed'), KP(A(5, '@succeeds'))) + tiles(120, 436, 7, 27, A(5, '@succeeds'), A(5, '@seven'));
    s += part(text(120, 496, 'Bad luck: 5, or even fewer'), KP(A(6, '@bad'))) + tiles(120, 528, 5, 27, A(6, '@bad'), A(6, '@five')) + part('<rect class="hl" x="114" y="566" width="500" height="44" rx="10"/>' + text(120, 596, '21 of 100: not rare, so 40% is possible', B), KP(A(8, '@not', ['8@possible'])));
    s += pin(40, 'try', { on: 5, off: '8@stays', wait: '@forty', now: ['5@forty'] }) + pin(40, 'ok', A(8, '@stays', ['8@stays']));
    s += agent({ x: X2, rate: '40%', sum: '7.2', about: 'about 7', side: '5 or fewer', m: 21, say: '21 of 100', on: [A(5, '@take'), A(5, '@eighteen'), A(5, '@seven'), A(6, '@often'), A(7, '@happens'), A(7, '@twenty', ['7@twenty'])], ask: { on: 6, off: '7@twenty', wait: '@often' } });
    return { s: s, dy: 14 };
  };

  // step 12: 60 percent and 10 percent are out. The rates that stay are the range
  S[12] = function () {
    var g = G(px(31.5), 239);
    var s = v.scene(v.glass('r12g', 390, 34, '', { d: 26, r: 10, e: 4 }), { on: 6 }, 'r12cam', [2600, '50% 36%']);
    s += part('<rect class="own" x="' + px(12) + '" y="216" width="390" height="42" rx="10" fill="#BFD5F8"/>', KP(A(8, 0))) + top(A(0), A(0), A(0)) + axis(A(0)) + pin(28, 'm', A(0)) + pin(40, 'ok', A(0));
    s += agent({ x: X2, rate: '40%', sum: '7.2', about: 'about 7', side: '5 or fewer', m: 21, say: '21 of 100', off: '4@ten', on: [A(0), A(0), A(0), A(0), A(0), A(0)] });
    s += agent({ x: X, rate: '60%', sum: '10.8', about: 'about 11', side: '5 or fewer', m: 0, say: 'under 1 of 100', on: [A(1, 0), A(1, '@sixty'), A(1, '@eleven'), A(1, '@trials'), A(2, '@less'), A(2, '@less', ['2@less'])], ask: { on: 1, off: '2@less', wait: '@trials' } });
    s += pin(60, 'try', { on: 1, off: '3@out', wait: '@sixty', now: ['1@sixty'] }) + pin(60, 'no', A(3, '@out', ['3@out']));
    s += agent({ x: X2, rate: '10%', sum: '1.8', about: 'about 2', side: '5 or more', m: 3, say: '3 of 100', on: [A(4, '@ten'), A(4, '@ten'), A(4, '@two'), A(5, 0), A(5, '@three'), A(5, '@three', ['5@three'])], ask: { on: 5, off: '5@three', wait: 0 } });
    s += pin(10, 'try', { on: 4, off: '5@out', wait: '@ten', now: ['4@ten'] }) + pin(10, 'no', A(5, '@out', ['5@out']));
    s += part(text(px(12) + 10, 248, '12%', B), KP(A(7, '@twelve'))) + part(text(px(51) - 10, 248, '51%', { a: 'end', s: bold }), KP(A(7, '@fifty')));
    s += t.tag('The range: what stays', 990, 186, { on: 6, off: 8, now: ['6@range'], wait: '@stay' }) + t.tag('In here, most of the time', 985, 186, { on: 8, now: ['8@somewhere'], wait: 0 });
    return { s: s, dy: 14, go: u.stage([['r12g', up(6, g)]], { 6: function () { v.move('r12g', true, [[0, tiny(g)], [T(6, '@stay', 0), tiny(g), v.OUT], [T(6, '@stay', 0) + 700, g]]); } }, 8) };
  };

  // step 13: one true rate, 45 percent, can give both results
  S[13] = function () {
    var s = '', g = [G(px(31.5), 148), G(px(59.5), 206)];
    s += part('<rect class="own" x="' + px(39) + '" y="122" width="120" height="136" rx="8" fill="#BFD5F8"/>', KP(A(3, '@both#2')));
    s += v.scene(v.glass('r13a', 390, 40, '', { d: 30, r: 12, e: 4 }) + v.glass('r13b', 410, 40, '', { d: 30, r: 12, e: 4 }), { on: 0 }, 'r13cam', [2600, '50% 26%']);
    s += axis(A(0)) + part(text(X, 156, 'No file', B) + text(px(12) - 14, 156, '12%', { a: 'end' }) + text(px(51) + 14, 156, '51%') + text(px(51) + 92, 156, '5 of 18', B), KP(A(0))) + part(text(X, 214, 'Skill alone', B) + text(px(80) + 92, 214, '11 of 18', B), KP(A(1, '@skill'))) + part(text(px(39) - 14, 214, '39%', { a: 'end' }), KP(A(2, '@thirty'))) + part(text(px(80) + 14, 214, '80%'), KP(A(2, '@eighty')));
    s += part('<path class="own" d="M' + px(45) + ',116 V' + YA + '" stroke="#2F5FB3" stroke-width="3.4"/><rect x="' + (px(45) - 39) + '" y="84" width="78" height="38" rx="10" fill="#3E74D0"/>' + text(px(45), 111, '45%', { a: 'middle', s: bold + ';fill:#fff' }), KP(A(4, '@forty')));
    s += dotAt(px(28), 148, A(0)) + dotAt(px(61), 206, A(1, '@eleven')) + part('<rect class="sheet" x="96" y="430" width="1088" height="92" rx="12"/>' + text(120, 484, 'A range holds each true rate that is still possible for this result.', B), KP({ on: 0, off: 3 }));
    // the two results
    [[X, 'No file: 5 of 18', 5, 0, 0, '5 or fewer', 11, 4, '@eleven', '@hundred'], [X2, 'Skill alone: 11 of 18', 11, 1, '@skill', '11 or more', 13, 5, '@thirteen', '@hundred']].forEach(function (q) {
      var x = q[0]; s += part('<rect class="hl" x="' + (x - 6) + '" y="306" width="544" height="104" rx="16"/><rect class="sheet" x="' + x + '" y="312" width="532" height="92" rx="12"/>' + text(x + 24, 345, q[1], B), KP(A(q[3], q[4], q[3] ? ['1@eleven'] : []))) + tiles(x + 24, 376, q[2], 27, A(q[3], q[4]));
      s += part('<rect class="sheet" x="' + x + '" y="418" width="532" height="180" rx="12"/>' + text(x + 24, 454, '45%: ' + q[5], B), KP(A(4, '@rate'))) + field(x + 24, 472, q[6], A(4, '@rate'), A(q[7], q[8])) + open(x + 344, 446, 164, { on: 4, off: q[7] + q[8], wait: '@rate' }) + res(x + 344, 446, 164, q[6] + ' of 100', '#3E74D0', A(q[7], q[8], [q[7] + q[8]]));
    });
    s += part('<rect class="sheet" x="96" y="430" width="1088" height="92" rx="12"/>' + text(120, 484, 'One true rate for both results: is there one?', B), KP({ on: 3, off: 4, wait: 0 })) + open(1090, 476, 70, { on: 3, off: 4, wait: 0 });
    s += t.ltag('Only luck: one agent can give both', X, 626, { on: 6, now: ['6@luck'], wait: '@same' }) + t.ltag('The ranges overlap a lot: no proof', X2, 626, { on: 7, now: ['7@overlap'], wait: '@overlap' });
    return { s: s, dy: -4, go: u.stage([['r13a', up(0, g[0])], ['r13b', up(2, g[1])]], { 2: function () { v.move('r13b', true, [[0, tiny(g[1])], [T(2, '@range', 0), tiny(g[1]), v.OUT], [T(2, '@range', 0) + 700, g[1]]]); } }, 7) };
  };

  // step 14: the same 72 trials in two large groups
  S[14] = function () {
    var P = function (x, y) { return { x: x, y: y, z: 0, rx: -10, ry: -8 }; }, Q = function (q, y, z) { return { x: 420 + q * 6.4, y: y, z: z || 0, rx: -10, ry: 0 }; }, X0 = 420, V = 6.4, N = [['none', 'slate'], ['rules', 'sky'], ['skill', 'sand'], ['both', 'mint']], TOP = [P(214, 146), P(498, 146), P(782, 146), P(1066, 146)], AA = [P(760, 146), P(930, 146), P(214, 146), P(384, 146)], BB = [P(760, 146), P(214, 146), P(930, 146), P(384, 146)];
    var R = [['With the skill', 50, 80, 66.7, 4, '@twenty', '24 of 36', 288, 5, '@fifty', '@with'], ['Without it', 12, 38, 22.2, 4, '@eight', '8 of 36', 346, 5, '@thirty', '@without'], ['With the rules', 30, 60, 44.4, 7, '@sixteen', '16 of 36', 450, 7, '@sixteen', '@house'], ['Without them', 30, 60, 44.4, 7, '@without', '16 of 36', 504, 7, '@without', '@without']], EX = [['18 trials', 29, 71, '9 of 18', 288, '@trials'], ['36 trials', 34, 66, '18 of 36', 346, '@smaller']];
    var box = function (r, y) { return Q((r[1] + r[2]) / 2, y); }, pos = function (m, i) { return m < 1 ? 0 : m < 2 ? TOP[i] : m < 7 ? AA[i] : BB[i]; }, s = '', th = [], ac;
    s += part('<rect class="own" x="' + (X0 + 38 * V) + '" y="258" width="' + 12 * V + '" height="112" rx="6" fill="#CFE8DF"/>', KP(A(6, '@no')));
    s += v.scene(N.map(function (q, i) { return v.solid('q2b' + i, q[0], 150, 74, q[1], { d: 50, fs: 27, r: 18 }); }).join('') + R.map(function (r, i) { return v.glass('q2g' + i, (r[2] - r[1]) * V, 44, '', { d: 36, r: 13, e: 5 }); }).join('') + EX.map(function (r, i) { return v.glass('q2e' + i, (r[2] - r[1]) * V, 44, '', { d: 36, r: 13, e: 5 }); }).join(''), { on: 0 }, 'q2cam', [2600, '50% 50%']);
    s += t.tag('36 with it', 299, 216, { on: 2, off: 7, now: ['2@skill'], wait: '@skill' }) + t.tag('36 without it', 845, 216, { on: 2, off: 7, now: ['2@compare'], wait: '@not' }) + t.tag('36 with them', 299, 216, { on: 7, now: ['7@with'], wait: '@house' }) + t.tag('36 without them', 845, 216, { on: 7, now: ['7@without'], wait: '@house' });
    s += part('<path class="own" d="M' + X0 + ',560 H' + (X0 + 100 * V) + '" stroke="#4A5876" stroke-width="3" stroke-linecap="round"/>' + [0, 25, 50, 75, 100].map(function (q) { return '<path class="own" d="M' + (X0 + q * V) + ',554 v12" stroke="#4A5876" stroke-width="2.4"/>' + text(X0 + q * V, 592, q + '%', { a: 'middle', c: 'k' }); }).join('') + text(X, 568, 'True rate', B), KP(A(3, 0)));
    // each trial counts two times; then the two groups as a sum
    s += [['Question 1: does the skill help?', '@counts'], ['Question 2: do the house rules help?', '@both']].map(function (q, i) { var x = X + i * 556; return part('<rect class="sheet" x="' + x + '" y="290" width="532" height="116" rx="12"/>' + text(x + 24, 336, q[0], B) + text(x + 24, 376, 'All 72 trials count'), KP({ on: 1, off: 2, wait: q[1] })); }).join('');
    s += [['With the skill', 'skill', 'both', 300, '@skill'], ['Without it', 'none', 'rules', 372, '@not']].map(function (q) { return part(text(X, q[3] + 8, q[0], B), KP({ on: 2, off: 3, wait: q[4] })) + n.eq(300, q[3], [{ v: q[1] + ': 18', w: 130, c: q[1] === 'skill' ? C.teal : '#6B7F9E' }, '+', { v: q[2] + ': 18', w: 130, c: q[2] === 'both' ? C.green : '#4B7BD0' }, '=', { v: '36 trials', w: 140, big: 1, o: { wait: L(2, q[4]) + 500 } }], { on: 2, off: 3, wait: q[4] }); }).join('');
    s += EX.map(function (r) { return part(text(X, r[4] + 8, r[0], B) + text(300, r[4] + 8, r[3]) + text(1184, r[4] + 8, r[1] + '% to ' + r[2] + '%', { a: 'end', c: 'k' }), KP({ on: 3, off: 4, wait: r[5] })); }).join('') + t.tag('An example: half of the trials succeed', 740, 404, { on: 3, off: 4, wait: '@trials' }) + t.tag('More trials: a smaller range', 740, 462, { on: 3, off: 4, now: ['3@smaller'], wait: '@smaller' });
    s += R.map(function (r) { return part(text(X, r[7] + 8, r[0], B), KP(A(r[4], r[10]))) + part((r[4] > 4 ? '<rect class="hl" x="288" y="' + (r[7] - 22) + '" width="112" height="44" rx="10"/>' : '') + text(300, r[7] + 8, r[6], B), KP(A(r[4], r[5], r[4] > 4 ? [r[4] + r[5]] : []))) + dotAt(X0 + r[3] * V, r[7], A(r[4], L(r[4], r[5]) + 400)) + part(text(1184, r[7] + 8, r[1] + '% to ' + r[2] + '%', { a: 'end', c: 'k' }), KP(A(r[8], r[9]))); }).join('');
    s += part(text(X0 + 38 * V + 10, 354, '38%', B), KP(A(5, '@thirty', ['5@thirty']))) + part(text(X0 + 50 * V - 10, 296, '50%', { a: 'end', s: bold }), KP(A(5, '@fifty', ['5@fifty'])));
    s += t.tag('The ranges do not touch: the skill helps', 740, 393, { on: 6, now: ['6@touch', '6@helps'], wait: '@touch' }) + t.tag('The same ranges: no clear difference', 740, 621, { on: 8, now: ['8@same', '8@clear'], wait: '@same' });
    ac = {
      1: function () { TOP.forEach(function (p, i) { v.move('q2b' + i, true, v.drop(p, T(1, '@four', i * 140 - 300), 600, 120)); }); },
      2: function () { TOP.forEach(function (p, i) { u.way('q2b' + i, [[0, p], [T(2, '@skill', i * 60 - 600), AA[i], 900]], 900); }); },
      3: function () { EX.forEach(function (r, i) { var b = box(r, r[4]), a = T(3, r[5], 0); v.move('q2e' + i, true, [[0, tiny(b)], [a, tiny(b), v.OUT], [a + 560, b]]); }); },
      7: function () { AA.forEach(function (p, i) { u.way('q2b' + i, [[0, p], [i * 60 + 100, BB[i], 800]], 800); }); }
    };
    N.forEach(function (q, i) { th.push(['q2b' + i, function (m) { return pos(m, i); }]); }); EX.forEach(function (r, i) { th.push(['q2e' + i, function (m) { return m === 3 && box(r, r[4]); }]); });
    R.forEach(function (r, i) { th.push(['q2g' + i, up(r[4], box(r, r[7]))]); var f = ac[r[4]]; ac[r[4]] = function () { if (f) f(); var a = T(r[4], r[5], 0), b = box(r, r[7]); v.move('q2g' + i, true, [[0, tiny(b)], [a, tiny(b), v.OUT], [a + 560, b]]); }; });
    return { s: s, dy: 0, go: u.stage(th, ac, 8) };
  };
})();
