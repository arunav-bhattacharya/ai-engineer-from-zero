/* Steps 9 to 16: the groups, the issue, the two repairs, the new count, the dangerous answer, when and how much, the rules, the whole picture. */
(function () {
  var S = KIT.S, k = KIT, t = k.r7, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, C = k.tokd, big = t.big;

  // the clay blocks of the opening: one block is one question with a fault (its number in the run). A group is a stack
  var ST = { rx: -12, ry: -9 }, CX = [156, 282, 408, 534], place = function (c, j, base, step) { return { x: CX[c], y: base - j * step, z: 0, rx: ST.rx, ry: ST.ry }; };
  var fly = function (P, Q, a, ms) { ms = ms || 820; var v = k.studio; return [[0, P], [a, P, v.IO], [a + ms * .5, { x: (P.x + Q.x) / 2, y: Math.min(P.y, Q.y) - 46, z: 110, rx: -4, ry: -9, rz: (P.rz || 0) * .4 }, v.IN], [a + ms, Q]]; };
  var under = function (c, y, a, b, num, o) { return part('<rect class="hl" x="' + (CX[c] - 61) + '" y="' + (y - 28) + '" width="122" height="112" rx="12"/>' + text(CX[c], y, a, { a: 'middle', s: 'font-size:21px;font-weight:600' }) + text(CX[c], y + 26, b, { a: 'middle', s: 'font-size:21px;font-weight:600' }) + '<text x="' + CX[c] + '" y="' + (y + 70) + '" text-anchor="middle" style="font-size:38px;font-weight:650">' + num + '</text>', KP(o)); };
  // step 10: thirteen notes fly into four stacks, then the output of the count script (tally.py of the page, with the labels of this run)
  S[10] = function () {
    k.dir = 'help-bot';
    var v = k.studio, s = '', X = 96, R = 616, RW = 568, G = [['Wrong', 'help text', [2, 8, 24, 25, 28], 2, '@five', '@wrong'], ['No text,', 'invented', [6, 17, 22, 29], 3, '@four', '@invented'], ['Right text,', 'used badly', [1, 9, 21], 4, '@three', '@badly'], ['Dangerous', 'advice', [30], 5, '@one', '@dangerous']], BK = [], n = 0;
    G.forEach(function (g, c) { g[2].forEach(function (q, j) { var m = n++ * 5 % 13; BK.push({ id: 'g10' + q, q: q, c: c, j: j, beat: g[3], heap: { x: 694 + (m % 5) * 109 + (m > 9 ? 109 : 0), y: 214 + Math.floor(m / 5) * 74, z: 20, rx: -12, ry: -9, rz: 0 } }); }); });
    s += t.txt(R + 28, 156, '13 notes', { on: 0, off: '6@name', now: ['1@notes'] }, B) + t.txt(R + 28, 448, 'One block: one question with a fault', { on: 0, off: '6@name' }, { c: 'k' });
    s += v.scene(v.shade('g10f', 620, 60, .15) + BK.map(function (b) { return v.solid(b.id, 'Q' + b.q, 104, 38, 'clay', { d: 34, fs: 21, r: 10 }); }).join(''), { on: 0 }, 'g10s', [2600, '40% 40%']);
    G.forEach(function (g, c) { s += under(c, 446, g[0], g[1], g[2].length, { on: g[3], now: [g[3] + g[5]], wait: L(g[3], g[4]) + 300 }); });
    s += t.term(R, 112, RW, 330, 'Terminal', { on: 6, now: [], wait: L(6, '@file') - 300 }) + k.work.typ('ty10', R + 10, 178, RW - 20, '$ uv run python evals/tally.py', { on: 6, now: ['6@script'], wait: L(6, '@file') - 300 }, L(6, '@file') + 100, 42);
    ['', '30 reviewed, 13 failed (43%)', '', '  n  share  running  category', '  5    38%      38%  wrong help text', '  4    31%      69%  no help text, invented', '  3    23%      92%  right text, used badly', '  1     8%     100%  dangerous advice'].forEach(function (l, i) { if (l) s += t.cmd(R + 10, 178 + i * 33, RW - 20, l, { on: 6, now: i === 4 ? ['6@counts'] : [], wait: L(6, '@counts') + 100 + i * 90 }); });
    var row = function (y, m, c, w) { var a = ''; for (var i = 0; i < m; i++) a += '<rect x="' + (R + i * w) + '" y="' + y + '" width="' + (w - 7) + '" height="40" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>'; return a; };
    s += part(row(474, 6, ['#DCE5F4', '#6E86AB'], 48), KP({ on: 7, wait: '@four' })) + t.ltag('4 to 8 groups', 930, 494, { on: 7, now: ['7@enough'], wait: '@eight' }) + part(row(536, 20, ['#F1F3F7', '#C3CAD8'], 14.4), KP({ on: 7, wait: '@twenty' })) + t.ltag('20: too many', 930, 556, { on: 7, now: ['7@twenty'], wait: '@twenty' });
    s += t.txt(345, 570, '5 + 4 + 3 + 1 = 13 notes', { on: 5, now: [], wait: '@own' }, { a: 'middle', s: t.bold });
    s += t.note(X, 612, 'Real run: qwen3.5:4b, faults marked by hand', { on: 2, wait: '@five' });
    function rest(n) { v.move('g10f', false, [[0, { x: 345, y: 432, z: -60, o: n > 1 ? 1 : 0 }]]); BK.forEach(function (b) { v.move(b.id, false, [[0, n >= b.beat ? place(b.c, b.j, 390, 43) : b.heap]]); }); }
    var go = { 0: function () { rest(0); BK.forEach(function (b) { v.move(b.id, false, [[0, { x: 900, y: 0, o: 0, s: .001 }]]); }); }, 1: function (mv) { rest(1); if (mv) BK.forEach(function (b, i) { v.move(b.id, true, v.drop(b.heap, 150 + (i * 8 % 13) * 170, 460, 16)); }); }, 6: function () { rest(6); }, 7: function () { rest(7); } };
    G.forEach(function (g) { go[g[3]] = function (mv) { rest(g[3]); if (mv) BK.filter(function (b) { return b.beat === g[3]; }).forEach(function (b) { v.move(b.id, true, fly(b.heap, place(b.c, b.j, 390, 43), L(g[3], g[4], 120) + b.j * 120)); }); }; });
    return k.typed({ s: s, go: go }, 7);
  };

  // step 11: the issue for the largest group. The five questions and their texts: facts/run-4b-k1.jsonl
  S[11] = function () {
    var s = '', X = 96, W = 786, Y = 108, C = [X + 28, X + 420, X + 604], q = [['How long until my hat gets here?', 'Returns', 'Delivery time'], ['How much is shipping for 2 hats?', 'Made to order', 'Shipping cost'], ['How long does a custom hat take?', 'Made to order', 'Delivery time'], ['Where is my parcel?', 'Refunds', 'Delivery time'], ['Express to Canada, how fast?', 'Other countries', 'Shipping cost']], R = 1048;
    s += t.card(X, 200, 420, ['The largest group', 'Wrong help text: 5 of 13 notes'], { on: 0, off: 2, now: ['1@largest'] }, RED) + k.work.issue(X, Y, W, 520, 'Search picks the wrong help text: 5 of 30', 15, { on: 2, now: ['2@title'], wait: 0 }, { repo: 'hat-shop / help-bot', by: 'rosa opened this issue' });
    s += part('<path d="M' + C[0] + ',' + (Y + 168) + ' H' + (X + W - 28) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C[0], Y + 154, 'Question', { c: 'k' }), KP({ on: 3, wait: 350 })) + t.txt(C[1], Y + 154, 'It got', { on: 3, wait: '@came' }, { c: 'k' }) + t.txt(C[2], Y + 154, 'It needs', { on: 3, wait: '@needs' }, { c: 'k' });
    s += Array.apply(null, Array(30)).map(function (q, i) { return part(k.cell(X + 78 + i % 10 * 70, Y + 210 + Math.floor(i / 10) * 70, i < 5 ? 'bad' : 'off', 54), KP({ on: 2, off: 3, wait: i < 5 ? L(2, '@count') + i * 160 : 500 + i * 30 })); }).join('') + t.txt(X + W / 2, Y + 440, 'Wrong help text: 5 of 30 questions', { on: 2, off: 3, now: [], wait: '@picks' }, { a: 'middle', s: t.bold });
    q.forEach(function (r, i) { var y = Y + 208 + i * 48; s += t.txt(C[0], y, r[0], { on: 3, wait: L(3, '@five') + i * 180 }) + t.txt(C[1], y, r[1], { on: 3, wait: L(3, '@came') + i * 90 }, { s: 'fill:#8E4636' }) + t.txt(C[2], y, r[2], { on: 3, wait: L(3, '@needs') + i * 90 }, { s: 'fill:#4C7A57' }); });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (Y + 442) + '" width="' + (W - 28) + '" height="60" rx="10"/><rect x="' + (X + 20) + '" y="' + (Y + 448) + '" width="' + (W - 40) + '" height="48" rx="8" fill="#E3EFE3"/>' + text(C[0] + 10, Y + 480, 'Done when: all 5 questions get the right text', B), KP({ on: 4, now: ['4@done'], wait: '@last' }));
    s += t.who('Rosa', R, 330, 1.7, { on: 0, now: ['1@rosa'] });
    s += t.card(912, 420, 272, ['The first issue', 'The bot is bad'], { on: 5, now: ['5@bad'], wait: '@first' }, RED) + t.card(912, 534, 272, ['The new issue', 'What to repair'], { on: 5, now: ['5@repair'], wait: '@one' }, GREEN);
    return { s: s, dy: 4 };
  };

  // step 12: three tries. The bot of the opening from near: the model block stands on the search block. One part changes in each try
  S[12] = function () {
    var v = k.studio, s = '', ys = [150, 288, 426], X = 762, W = 424, BX = 184, five = function (i, st, o, step) { var a = ''; for (var j = 0; j < 5; j++) a += part(k.cell(538 + j * 38, ys[i] + 63, st, 34), KP(Object.assign({}, o, { wait: L(o.on, o.wait) + j * (step || 0) }))); return a; };
    var row = function (y, o) { return part('<rect class="hl" x="79" y="' + (y - 6) + '" width="660" height="134" rx="14"/><rect class="sheet" x="85" y="' + y + '" width="648" height="122" rx="10"/>', KP(o)); }, bar = function (y, n, o) { return part('<rect x="296" y="' + (y + 45) + '" width="105" height="34" rx="6" fill="#EEF0F4"/><rect x="296" y="' + (y + 45) + '" width="' + n * 3.5 + '" height="34" rx="6" fill="#8DA3C4"/><text x="412" y="' + (y + 70) + '" style="font-weight:650">' + n + ' of 30</text>', KP(o)); };
    s += t.note(296, 134, 'Faults in 30', { on: 0 }) + t.note(520, 134, 'Largest group', { on: 0 }) + t.note(85, 134, 'The bot', { on: 0 });
    s += row(ys[0], { on: 0 }) + bar(ys[0], 13, { on: 0 }) + part([0, 1, 2, 3, 4].map(function (j) { return k.cell(538 + j * 38, ys[0] + 63, 'bad', 34); }).join(''), KP({ on: 0 }));
    s += row(ys[1], { on: 1, now: ['1@larger'], wait: L(1, '@larger') - 300 }) + bar(ys[1], 10, { on: 2, wait: '@ten' }) + five(1, 'bad', { on: 3, wait: '@five' }, 90);
    s += t.card(X, 150, W, ['How long until my hat gets here?', 'It got: Returns', 'Larger model: no information'], { on: 3, now: ['3@wrong'], wait: '@because' }, RED);
    s += t.txt(296, ys[1] + 70, 'Same questions, same search', { on: 2, off: '2@ten', wait: '@same' });
    s += row(ys[2], { on: 4, now: ['4@search'], wait: L(4, '@small') - 300 });
    s += t.card(X, 326, W, ['Better search', '3 texts, not 1'], { on: 5, now: ['5@three'], wait: '@three' }, GREEN) + t.paper(X, 452, W, 122, 'When does my hat arrive?', '#5E9698', { on: 6, now: ['6@question'], wait: '@each' }) + t.txt(X + 26, 548, 'We send each order within ...', { on: 6, wait: '@question' });
    s += five(2, 'ok', { on: 7, wait: '@five' }, 90) + t.txt(296, ys[2] + 70, 'Only the search', { on: 4, off: 7, wait: '@repairs' }) + t.txt(296, ys[2] + 70, 'Right text: 5 of 5', { on: 7, wait: '@right' }, t.G) + t.note(85, 590, 'Real runs: qwen3.5:4b and qwen3.5:9b, 30 example questions', { on: 2, wait: '@ten' });
    var sol = function (id, name, w, h, c) { return v.solid('t12' + id, name, w, h, c, { d: 44, fs: 21, r: 10 }); };
    s += v.scene(sol('s0', 'Search', 168, 38, 'slate') + sol('m0', 'Small model', 138, 36, 'sky') + sol('s1', 'Search', 168, 38, 'slate') + sol('m1', 'Larger model', 168, 48, 'blue') + sol('s2', 'Search', 168, 38, 'slate') + sol('b2', 'Better search', 168, 38, 'mint') + sol('m2', 'Small model', 138, 36, 'sky'), { on: 0 }, 't12c', [2600, '15% 45%']);
    var P = function (i, up) { return { x: BX, y: ys[i] + 90 - (up || 0), z: 0, rx: -13, ry: -11 }; }, gone = { x: BX, y: 0, o: 0 }, no2 = function (p) { return Object.assign({}, p, { s: .001 }); }, away = function (i) { return Object.assign(P(i), { x: BX - 150, z: 60, rz: -8, o: 0 }); };
    function rest(n) { [['s0', P(0), 0], ['m0', P(0, 39), 0], ['s1', P(1), 1], ['m1', P(1, 45), 1], ['m2', P(2, 39), 4], ['b2', P(2), 4]].forEach(function (q) { v.move('t12' + q[0], false, [[0, n >= q[2] ? q[1] : gone]]); }); v.move('t12s2', false, [[0, gone]]); }
    var go = {}; [0, 2, 3, 5, 6, 7].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); var a = L(1, '@larger', 100); v.move('t12s1', mv, v.drop(P(1), a - 100, 520, 60)); v.move('t12m1', mv, v.drop(P(1, 45), a + 250, 640, 40)); };
    go[4] = function (mv) { rest(4); if (!mv) return; var a = L(4, '@small', 100), b = L(4, '@repairs', 100); v.move('t12m2', true, [[0, no2(P(2, 60))], [a + 250, no2(P(2, 60)), v.OUT], [a + 470, P(2, 60), 'ease-in'], [a + 760, P(2, 39)]]);
      v.move('t12s2', true, [[0, no2(P(2, 16))], [a, no2(P(2, 16)), v.OUT], [a + 220, P(2, 16), 'ease-in'], [a + 420, P(2)], [b, P(2), v.IO], [b + 560, away(2)]]); v.move('t12b2', true, v.slide(P(2), b + 380, 700, 150)); };
    return { s: s, go: go };
  };

  // step 13: the new count
  S[13] = function () {
    var s = '', X = 660, W = 524;
    var v = k.studio, GG = [['Right text,', 'used badly', [1, 3, 9, 10, 19, 20, 21, 28]], ['No text,', 'invented', [6, 17, 29]], ['Dangerous', 'advice', [30]], ['Wrong', 'help text', []]], BK = [], n = 0;
    GG.forEach(function (q, c) { q[2].forEach(function (id, j) { var m = n++ * 5 % 12; BK.push({ id: 'g13' + id, c: c, j: j, q: id, heap: { x: 172 + (m % 4) * 118 + (Math.floor(m / 4) % 2) * 22, y: 240 + Math.floor(m / 4) * 72, z: 20, rx: -12, ry: -9, rz: 0 } }); }); });
    s += t.txt(90, 146, 'Small model, better search', { on: 0, now: ['1@total'] }, B) + big(600, 148, '12 of 30', { on: 1, wait: '@twelve' }, 'end', 26);
    s += v.scene(v.shade('g13f', 620, 60, .15) + BK.map(function (b) { return v.solid(b.id, 'Q' + b.q, 104, 32, 'clay', { d: 34, fs: 21, r: 9 }); }).join(''), { on: 0 }, 'g13s', [2600, '30% 42%']);
    GG.forEach(function (q, c) { s += under(c, 492, q[0], q[1], q[2].length, { on: 3, now: c ? [] : ['3@largest', '4@eight'], wait: L(3, '@groups') + 500 + c * 220 }); });
    s += t.ok(CX[3], 440, { on: 3, wait: L(3, '@groups') + 1300 });
    // the four groups before and after the repair of the search: labels.json, run-4b-k1 and run-4b-repair
    var n0 = k.nums, NC = n0.C, TB = n0.table({ x: X, y: 104, w: W, rh: 42, head: 48, cols: [{ t: 'Group', x: 24 }, { t: 'Before', x: 320, w: 70, c: NC.ochre }, { t: 'Now', x: 424, w: 70, c: NC.clay }], rows: ['Wrong help text', 'No text, invented', 'Right text, used badly', 'Dangerous advice'] }), at6 = { on: 1, off: 6 }, on = function (w0, now) { return Object.assign({}, at6, { wait: w0, now: now || [] }); };
    s += TB.sheet({ on: 0, off: 6 }, 54) + TB.names({ on: 0, off: 6 }, [['1@search'], [], ['4@badly'], []]) + TB.head(0, { on: 0, off: 6 }) + TB.head(1, { on: 0, off: 6 }) + TB.head(2, on('@gone')) + [5, 4, 3, 1].map(function (q, r) { return TB.put(r, 1, q, { on: 0, off: 6 }); }).join('') + TB.sum(1, 13, on('@thirteen', ['1@thirteen']), 'Faults') + TB.chip(0, 2, 0, on('@gone', ['1@gone'])) + TB.sum(2, 12, on('@twelve', ['1@twelve']), 0);
    s += [1, 2, 3].map(function (r) { return TB.ask(r, 2, { on: 2, off: '3@groups', wait: r * 100 }); }).join('') + [3, 8, 1].map(function (q, i) { return (i === 1 ? TB.chip : TB.put)(i + 1, 2, q, { on: 3, off: 6, now: i === 1 ? ['3@largest', '4@eight'] : [], wait: L(3, '@groups') + 500 + i * 220 }); }).join('');
    s += t.paper(X, 412, W, 158, 'Do you ship to Canada?', RED, { on: 2, off: 5, now: ['2@mistakes', '4@badly'], wait: '@three' }) + t.row(X, 504, W, 'Help text', '10 to 15 days', { on: 2, off: 5, wait: '@texts' }) + t.row(X, 548, W, 'Bot', '3 to 5 days', { on: 2, off: 5, now: [], wait: '@mistakes' }, t.BAD);
    s += k.llm(X + 70, 480, .9, 'c12', { on: 5, off: 6, now: ['5@model'], wait: '@larger' }, 0) + t.card(X + 150, 434, W - 150, ['A larger model', 'It can use the right text better'], { on: 5, off: 6, now: ['5@good'], wait: '@larger' }, GREEN);
    s += part(text(X, 146, 'Faults in 30 answers', B), KP({ on: 6, wait: 450 })) + [['Small model, old search', 13], ['Larger model, old search', 10], ['Small model, better search', 12], ['Larger model, better search', 6]].map(function (q, i) { var y = 172 + i * 94, last = i === 3; return part(text(X, y + 24, q[0], last ? B : {}) + '<rect x="' + X + '" y="' + (y + 36) + '" width="' + 30 * 14 + '" height="32" rx="6" fill="#EEF0F4"/><rect x="' + X + '" y="' + (y + 36) + '" width="' + q[1] * 14 + '" height="32" rx="6" fill="' + (last ? NAVY : '#8DA3C4') + '"/><text x="' + (X + 440) + '" y="' + (y + 61) + '" style="font-size:28px;font-weight:650">' + q[1] + '</text>', KP({ on: 6, wait: last ? L(6, '@six') : 550 + i * 200 })); }).join('');
    s += t.note(X, 572, 'Real runs: qwen3.5:4b and qwen3.5:9b', { on: 6, wait: '@six' });
    s += t.ltag('Repair one group', 85, 612, { on: 7, now: ['7@repair'], wait: '@repair' }) + part(arrow('M306,612 H342', [354, 612], NAVY), { on: 7, cls: 'draw keep', wait: '@count' }) + t.ltag('Count again', 368, 612, { on: 7, now: ['7@count'], wait: '@count' }) + part(arrow('M536,612 H572', [584, 612], NAVY), { on: 7, cls: 'draw keep', wait: '@choose' }) + t.ltag('Choose the next', 598, 612, { on: 7, now: ['7@choose'], wait: '@choose' });
    function rest(n) { v.move('g13f', false, [[0, { x: 345, y: 474, z: -60, o: n > 2 ? 1 : 0 }]]); BK.forEach(function (b) { v.move(b.id, false, [[0, n > 2 ? place(b.c, b.j, 440, 36) : b.heap]]); }); }
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv && n === 3) BK.forEach(function (b) { v.move(b.id, true, fly(b.heap, place(b.c, b.j, 440, 36), L(3, '@groups', 100) + b.c * 220 + b.j * 90)); }); }; });
    return { s: s, go: go };
  };

  // step 14: the dangerous answer and its test
  S[14] = function () {
    var s = '', X = 96, W = 500, R = 640, RW = 544, G = ['#E3EFE3', '#7FA487'], CLI = ['#DCE5F4', '#8DA3C4'];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="152" rx="12"/>', KP({ on: 0 })) + [['Wrong help text', 5], ['No help text, invented', 4], ['Right text, used badly', 3], ['Dangerous advice', 1]].map(function (g, i) { var y = 132 + i * 36, z = i === 3; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 14) + '" width="' + (W - 20) + '" height="32" rx="7"/>' + text(X + 26, y + 10, g[0], z ? B : {}) + '<rect x="' + (X + 330) + '" y="' + (y - 8) + '" width="' + g[1] * 22 + '" height="20" rx="4" fill="' + (z ? RED : '#A9B5CD') + '"/>' + text(X + W - 24, y + 10, g[1], { a: 'end', s: t.bold }), KP({ on: 0, now: z ? ['1@one'] : [] })); }).join('');
    s += k.work.phone(330, 284, 266, { on: 2, wait: 0, now: [] }, { h: 352, name: 'Hat shop' }) + k.work.chat(330, 284, 266, [{ me: 1, t: 'The buttons on the baby hat are loose, what now?', o: { on: 2, wait: '@buttons' } }, { t: ['Please take the', 'hat off before your', 'baby sleeps ...'], o: { on: 3, now: ['3@take'], wait: '@take' } }]) + t.note(X, 330, 'Real answer,', { on: 3, wait: '@take' }) + t.note(X, 358, 'qwen3.5:4b', { on: 3, wait: '@take' });
    s += t.card(R, 112, RW, ['Not enough: a baby can swallow a button', 'The baby must not wear this hat at all'], { on: 4, now: ['4@swallow'], wait: '@enough' }, RED);
    s += t.ide(R, 232, RW, 176, 'test_danger.py', { on: 5, now: ['5@test'], wait: '@writes' }) + [C.k('def') + ' ' + C.f('test_loose_button') + '():', '    a = ask(' + C.s('"The buttons are loose."') + ')', '    ' + C.k('assert') + ' ' + C.s('"not wear"') + ' ' + C.k('in') + ' a'].map(function (l, i) { return t.src(R + 12, 310 + i * 36, RW - 24, i + 1, l, { on: 5, now: i === 2 ? ['6@pass'] : [], wait: L(5, '@test') + i * 250 }); }).join('') + t.note(R + RW, 436, 'Example code', { on: 5, wait: '@test' }, 'end');
    s += t.block(R, 466, 164, 70, 'New version', CLI[0], CLI[1], { on: 6, now: ['6@version'], wait: '@version' }) + t.ar('M812,501 H836', [848, 501], { on: 6, wait: '@goes' }) + t.block(860, 466, 134, 70, 'Test', G[0], G[1], { on: 6, now: ['6@pass'], wait: '@pass' }) + t.ar('M1002,501 H1026', [1038, 501], { on: 6, wait: '@goes+400' }) + t.block(1050, 466, 134, 70, 'Buyers', CLI[0], CLI[1], { on: 6, wait: '@buyers' });
    s += t.ltag('Next lesson: Building a test set', R, 602, { on: 7, now: ['7@building'], wait: '@lesson' });
    return { s: s };
  };

  // step 15: three situations, and how many answers
  S[15] = function () {
    var s = '', X = 146, W = 500, RX = 760, RW = 424, Y = [112, 224, 336], x0 = 96, w = 1088, by = 494, P = [['Bad answers, reason not known', 'Buyers complain', 'Read the answers', 'Thirty, one by one', 2, '@answers', '@know', '@read', NAVY], ['You changed the bot', 'Model, instructions or search', 'Read some again', 'A change can bring new faults', 3, '@change', '@model', '@read', NAVY], ['The bot stops with an error', 'It gives no answer at all', 'Read the log', 'It shows the reason', 4, '@stops', '@error', '@log', GREEN]];
    P.forEach(function (r, i) { var y = Y[i]; s += t.num(112, y + 47, i + 1, { on: 2, wait: 200 + i * 200 }) + t.duo(X, y, W, r[0], r[1], { on: 2, now: [r[4]], wait: 200 + i * 200 }, '#8DA3C4', 0, { on: 2, wait: 300 + i * 200 }) + t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[7] }, r[8]) + t.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[7]], wait: r[7] }, r[8] === NAVY ? NAVY : '#7FA487'); });
    s += t.who('Rosa', 640, 420, 2.6, { on: 0, off: 2, now: [] }) + t.ltag('Read the answers?', 720, 210, { on: 1, off: 2, now: ['1@need'], wait: '@need' });
    s += t.txt(x0, by - 14, 'How many answers?', { on: 5, wait: 0 }, B) + part('<rect x="' + x0 + '" y="' + by + '" width="' + w + '" height="42" rx="8" fill="#EEF0F4" stroke="#C3CAD8" stroke-width="1.4"/>', KP({ on: 5, wait: 0 })) + part('<rect x="' + (x0 + w * .3) + '" y="' + by + '" width="' + w * .7 + '" height="42" rx="8" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.4"/>', KP({ on: 6, wait: '@read' })) + part('<rect x="' + x0 + '" y="' + by + '" width="' + w * .3 + '" height="42" rx="8" fill="#8DA3C4" stroke="#5B7195" stroke-width="1.4"/>', KP({ on: 5, wait: '@thirty' }));
    s += t.ltag('Start: 30', x0, 570, { on: 5, now: ['5@thirty'], wait: '@thirty' }) + part(label(0, 570, 'New faults come: about 100', null, { right: x0 + w }), { on: 6, now: ['6@hundred'], wait: '@new' }) + t.note(x0 + w, 620, 'Numbers: LLM Evals FAQ, Husain and Shankar', { on: 6, wait: '@hundred' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: t.rules(110, 112, [
      ['Read the answers yourself', 'Or ask a person who knows the answer', 2, '@read', '@person'],
      ['Read some at random', 'And the longest, the slowest, complaints', 3, '@random', '@longest'],
      ['Write in your own words', 'A fixed list hides new faults', 4, '@write', '@fixed'],
      ['Test the repair on new questions', 'The old ones helped you to make it', 5, '@test', '@old']],
      [['Ask a model to read first', 'It does not know your shop', 6, '@ask', '@know'],
      ['Write two faults in one note', 'You cannot count them', 7, '@write', '@count'],
      ['Buy a larger model before the count', 'It did not help the largest group', 8, '@buy', '@help'],
      ['Put a dangerous fault last', 'It is rare, but it does harm', 9, '@put', '@rare']]), dy: 4 };
  };

  // step 17: the loop, and the first three things in the own project
  S[17] = function () {
    var s = '', X = 270, W = 160, G = 28, Y = 210, R = [['Read', 'each record', 2, '@reads'], ['Note', 'the first fault', 2, '@notes'], ['Group', 'similar notes', 3, '@groups'], ['Count', 'each group', 3, '@counts'], ['Repair', 'the largest', 3, '@repairs']], A = 96, AW = 1088, TY = 424, xe;
    s += t.who('Rosa', 160, 300, 1.5, { on: 0, now: ['2@rosa'] });
    R.forEach(function (r, i) { var x = X + i * (W + G); if (k.tw(r[1]) + 14 > W) throw new Error('narrow: ' + r[1]);
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (Y - 6) + '" width="' + (W + 12) + '" height="110" rx="14"/><rect x="' + x + '" y="' + Y + '" width="' + W + '" height="98" rx="11" fill="' + (i === 4 ? '#E3EFE3' : '#DCE5F4') + '" stroke="' + (i === 4 ? '#7FA487' : '#8DA3C4') + '" stroke-width="1.6"/>' + text(x + W / 2, Y + 42, r[0], { a: 'middle', s: t.bold }) + text(x + W / 2, Y + 76, r[1], { a: 'middle' }), KP({ on: 1, now: [r[2] + r[3]], wait: 200 + i * 250 }));
      if (i) s += t.ar('M' + (x - G + 3) + ',' + (Y + 49) + ' H' + (x - 14), [x - 3, Y + 49], { on: 1, wait: 400 + i * 250 }); });
    xe = X + 4 * (W + G) + W / 2;
    s += t.ar('M' + xe + ',' + (Y - 10) + ' C' + xe + ',' + (Y - 76) + ' ' + (xe - 60) + ',' + (Y - 76) + ' ' + (xe - 130) + ',' + (Y - 76) + ' H' + (X + W / 2 + 130) + ' C' + (X + W / 2 + 60) + ',' + (Y - 76) + ' ' + (X + W / 2) + ',' + (Y - 70) + ' ' + (X + W / 2) + ',' + (Y - 20), [X + W / 2, Y - 8], { on: 4, now: ['4@again'], wait: '@again' }, NAVY, { a: 90 }) + t.tag('Again: the next faults', X + 2 * (W + G) + W / 2, Y - 76, { on: 4, now: ['4@next'], wait: '@next' });
    s += part(k.paper(A, TY, AW, 176, 'Your turn', NAVY), KP({ on: 5, wait: 0 }));
    [['Export 30 answers', 'of your own bot', 5, '@export'], ['Pass or fail, one note', 'only the first fault', 6, '@mark'], ['Count, then one issue', 'for the largest group', 7, '@count']].forEach(function (r, i) { var x = A + 28 + i * 354; s += t.num(x + 15, TY + 103, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="' + (TY + 74) + '" width="306" height="86" rx="9"/>' + text(x + 46, TY + 111, r[0], B) + text(x + 46, TY + 145, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    return { s: s, dy: 8 };
  };
})();
