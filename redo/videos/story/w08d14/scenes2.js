/* Steps 9 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.o14, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, at = t.at, KP = t.KP, RED = t.RED, X = 700, W = 484, R = X + W;

  // step 9: the owner at the door, and a person in the app
  S[9] = function () {
    var s = '', o = at(40, -44), p = at(78, 13, 90);
    s += t.room({ on: 0 }) + t.person('baker', { on: 0 }) + t.table('baker', { on: 0 }) + t.cake('baker', { tiers: 1, f: '#8DA3C4' }, { on: 0, now: ['1@birthday'] }) + t.person('packer', { on: 0 }) + t.table('packer', { on: 0 }) + t.cake('packer', { tiers: 3 }, { on: 2, now: ['2@wedding#2'], wait: '@wedding' });
    s += t.owner(30, -46, { on: 1, now: ['2@owner', '2@himself'], wait: 200 }) + part(label(0, 566, 'The owner', [at(30, -46)[0], at(30, -46)[1] + 6], { left: 180 }), { on: 2, now: ['2@owner'], wait: '@owner' });
    s += part(k.halo(762, 144, 60, 40) + draw('TierCake', 762, 158, 2.4, { tiers: 1, f: '#8DA3C4' }), { on: 1, now: ['1@birthday'], wait: '@birthday' }) + part(label(0, 146, 'Bake a new one', null, { left: 850 }), { on: 1, now: ['1@loss'], wait: '@small' });
    s += part(k.halo(762, 270, 60, 52) + draw('TierCake', 762, 300, 2.5, { tiers: 3 }), { on: 2, now: ['2@wedding'], wait: '@wedding' }) + part(label(0, 270, 'Only one day', null, { left: 850 }), { on: 2, now: ['2@one'], wait: '@one' });
    s += part(label(0, 370, 'Approval gate', null, { left: X }), { on: 3, now: ['3@approval'], wait: '@approval' }) + part('<rect class="hl" x="' + (X - 6) + '" y="400" width="372" height="124" rx="14"/>' + k.ask(X, 406, 360, 'Pay $41.75 to Metro Water?') + k.yes(X, 406, 360), KP({ on: 3, now: ['3@yes'], wait: '@gate' }));
    s += part(k.halo(1132, 512, 44, 20) + draw('Figure', 1132, 512, 1.4, Object.assign({ pose: 'phone', flip: 1 }, k.CAST.Emma)), KP({ on: 3, now: ['3@person'], wait: '@person' }));
    s += t.cell(X, 588, 238, 'Read a bill: no gate', { on: 4, wait: '@only' }) + t.cell(X + 262, 588, 222, 'Pay a bill: a gate', { on: 4, now: ['4@costs'], wait: '@costs' }, 'v');
    return { s: s };
  };

  // step 10: five layers, from the lowest one
  S[10] = function () {
    var s = '', cx = 420, H = 76, y = function (i) { return 520 - i * 80; }, w = [600, 520, 440, 360, 280], N = ['1  One question, one contract', '2  Checks', '3  Loop', '4  Graph', '5  Gate'], M = ['says what done means', 'find the faults', 'sends the message back', 'puts the steps in order', 'a person says yes'], ON = [[2, '@first', '@contract'], [2, '@then', '@checks'], [3, '@loop', '@message'], [4, '@then', '@graph'], [4, '@gate', '@gate']];
    s += part('<ellipse cx="' + cx + '" cy="608" rx="330" ry="12" fill="#17233F" fill-opacity=".10"/><rect x="' + (cx - 326) + '" y="598" width="652" height="12" rx="6" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/>', KP({ on: 1, wait: 0 })) + part(k.halo(980, 330, 150, 130) + draw('TierCake', 980, 400, 6.4, {}), { on: 1, off: 2, now: ['1@cake'], wait: 0 });
    s += N.map(function (q, i) { var o = ON[i], x = cx - w[i] / 2, d = '', j, m = Math.round(w[i] / 24); for (j = 0; j < m; j++) d += '<circle cx="' + (x + (j + .5) * w[i] / m) + '" cy="' + (y(i) + H - 2) + '" r="5" fill="#D9B8B3"/>'; return part('<rect class="card" x="' + x + '" y="' + y(i) + '" width="' + w[i] + '" height="' + H + '" rx="9"/>' + text(cx, y(i) + 44, q, { a: 'middle', s: t.bold }) + d, { on: o[0], now: [o[0] + o[2]].concat(i === 1 ? ['3@check'] : []), wait: o[1] }) + part('<path class="lead" d="M' + (x + w[i] + 10) + ',' + (y(i) + 38) + ' H806" stroke-dasharray="2 7"/>' + text(820, y(i) + 46, M[i]), KP({ on: o[0], wait: L(o[0], o[2], 0) + 250 })); }).join('');
    s += part(arrow('M82,590 V216', [82, 204], GREEN, { a: -90 }), { on: 5, cls: 'draw keep', wait: '@add' }) + part(label(0, 142, 'Next layer: only when this one works', null, { left: 96 }), { on: 5, now: ['5@works'], wait: '@works' });
    s += t.note(1184, 142, 'Advice: Anthropic, OpenAI, a post on X', { on: 6, wait: '@advice' }, 'end') + t.note(1184, 168, 'No controlled study found', { on: 6, wait: '@no' }, 'end');
    return { s: s };
  };

  // step 11: each line of the form is right, and the cake is wrong
  S[11] = function () {
    var s = '', gx = 818, gy = 566;
    s += part(k.msg(96, 112, ['Pay $41.75 to City Power'], {}).s + '<rect class="hl" x="414" y="108" width="250" height="54" rx="9"/>' + text(426, 143, 'Check of the app: yes'), KP({ on: 1, now: ['1@check'], wait: 0 }));
    s += t.paper(X, 112, W, 214, 'Automatic check', '#93AB90', { on: 1, off: 3, now: ['1@check'], wait: 0 }) + ['Format', 'Payment status', 'Amount'].map(function (q, i) { return part(text(X + 26, 212 + i * 46, q) + k.tick(X + W - 44, 204 + i * 46), KP({ on: 1, off: 3, wait: 200 + i * 200 })); }).join('');
    s += part(k.halo(290, 380, 196, 170) + draw('TierCake', 290, 480, 1, { rx: 146, words: ['Happy birthday', 'Lucy and Paul'], fs: 27 }), { on: 2, now: ['2@cake', '4@cake'], wait: '@cake' }) + part(k.halo(560, 470, 50, 90) + draw('Cook', 556, 546, 1.9, Object.assign({}, t.WHO.helper, { flip: 1 })), { on: 2, now: ['2@helper', '5@helper'], wait: 200 });
    s += t.form(X, 112, W, { sheet: { on: 3, wait: 0 }, lines: [{ on: 3, now: ['3@three'], wait: 0 }, { on: 3, now: ['3@names'], wait: 0 }, { on: 3, now: ['3@no'], wait: 0 }], ticks: [{ on: 3, wait: '@layers' }, { on: 3, wait: '@names' }, { on: 3, wait: '@nuts' }] });
    s += part(label(0, 362, 'No line for the words on the cake', null, { left: X }), { on: 4, now: ['4@no'], wait: '@no' });
    s += part(k.halo(gx, gy - 56, 118, 96) + draw('TierCake', gx, gy, 1, { rx: 90, h: [.66, .46, .4], words: ['Happy wedding', 'Paul and Lucy'], fs: 20 }), { on: 5, now: ['5@good'], wait: '@good' }) + part(text(950, 446, 'Form: Lucy and Paul') + text(950, 482, 'Cake: Paul and Lucy'), KP({ on: 5, wait: '@paul' })) + part(k.cross(896, 440), KP({ on: 5, wait: '@not' }));
    s += part(label(290, 596, 'A bad one passes'), { on: 6, now: ['6@bad'], wait: '@bad' }) + t.note(290, 636, 'false acceptance', { on: 6, wait: '@passes' }, 'middle') + part(label(0, 552, 'A good one stops', null, { left: 956 }), { on: 6, now: ['6@good'], wait: '@good' }) + t.note(960, 592, 'false rejection', { on: 6, wait: '@stops' });
    return { s: s };
  };

  // step 12: the test of the helper
  S[12] = function () {
    var s = '', G = [{ tiers: 3 }, { tiers: 2, f: '#8DA3C4' }, { tiers: 1 }, { tiers: 3, f: '#A394B8' }, { tiers: 2 }], D = [{ tiers: 3, nuts: 1 }, { tiers: 3, tilt: 16 }, { tiers: 1, bare: 1, c: '#E6D3BC', d: '#CDB79A' }, { tiers: 2, nuts: 1, f: '#8DA3C4' }, { tiers: 2, tilt: 14, f: '#A394B8' }], ok = [[1, 1, 0, 1, 1], [0, 1, 1, 0, 1]], y = [172, 372], x = function (i) { return 96 + i * 120; }, w2 = L(2, '@photos', 0);
    var paper = function (a, b) { return '<g transform="translate(' + a + ' ' + b + ')"><rect x="-12" y="-15" width="24" height="30" rx="2.5" fill="#fff" stroke="#8793AC" stroke-width="1.4"/><path d="M-12,-15 h24 v6 h-24 Z" fill="#B98F8C"/><path d="M-7,-2 h14 M-7,4 h14 M-7,10 h8" stroke="#A7B0C2" stroke-width="2"/></g>'; };
    s += [G, D].map(function (row, j) { return row.map(function (c, i) { return part(draw('TierCake', x(i) + 52, y[j] + 76, 1.5, c), KP({ on: 1, off: '2@photos', wait: L(1, '@old', 0) + (j * 5 + i) * 60 })) + part(t.photo(x(i), y[j], c, j ? '#F1ECE7' : '#EAF0F3'), KP({ on: 2, wait: w2 + (j * 5 + i) * 40 })) + part(paper(x(i) + 16, y[j] + 84), KP({ on: 4, wait: L(4, '@form', 0) + (j * 5 + i) * 40 })) + part(t.badge(x(i) + 90, y[j] + 88, ok[j][i]), KP({ on: 4, wait: L(4, '@not', 0) + (j * 5 + i) * 90 })); }).join(''); }).join('');
    s += part(label(0, 142, 'Good', null, { left: 96 }) , { on: 3, now: ['3@good'], wait: '@good' }) + part(label(0, 342, 'Bad', null, { left: 96 }), { on: 3, now: ['3@bad'], wait: '@bad' }) + t.note(204, 149, 'judged by the owner', { on: 3, wait: '@judged' }) + t.note(190, 349, 'judged by the owner', { on: 3, wait: '@judged' });
    s += part(k.halo(852, 330, 64, 30) + draw('Figure', 852, 330, 2.1, t.OWNER) + label(852, 372, 'The owner'), { on: 1, now: ['1@owner', '3@he', '5@owner'], wait: 0 }) + part(k.halo(1062, 330, 64, 30) + draw('Cook', 1062, 330, 2.1, Object.assign({}, t.WHO.helper, { flip: 1 })) + label(1062, 372, 'The helper'), { on: 1, now: ['1@helper', '4@helper'], wait: '@helper' });
    s += t.note(96, 512, 'The helper says: tick = it can leave, cross = it goes back', { on: 4, wait: '@sees' });
    s += [['Good cakes that pass', '4 of 5', '@good'], ['Bad cakes that stop', '2 of 5', '@bad']].map(function (q, i) { return part('<rect class="hl" x="' + (X + 40) + '" y="' + (424 + i * 62) + '" width="444" height="54" rx="9"/>' + text(X + 60, 459 + i * 62, q[0]) + text(R - 20, 459 + i * 62, q[1], { a: 'end', s: t.bold }), KP({ on: 5, now: ['5' + q[2]], wait: q[2] })); }).join('') + t.note(X + 60, 566, 'Example numbers', { on: 5, wait: '@numbers' });
    return { s: s };
  };

  // step 13: verifier_grid.py, the line "rules": TP 14 FN 6 TN 8 FP 12
  S[13] = function () {
    var s = '', gx = [96, 700], sq = function (x, y, c, good) { return '<rect x="' + x + '" y="' + y + '" width="38" height="38" rx="7" fill="' + (c === '' ? '#fff' : good ? '#EAF1E8' : '#F6E4DE') + '" stroke="' + (c === '' ? '#B9C1D0' : good ? GREEN : RED) + '" stroke-width="1.6"/>' + (c === 'v' ? k.tick(x + 19, y + 19) : c === 'x' ? '<path d="M' + (x + 12.5) + ',' + (y + 12.5) + ' l13,13 m0,-13 l-13,13" stroke="#46536E" stroke-width="3" stroke-linecap="round"/>' : ''); };
    s += [0, 1].map(function (g) { return Array.from({ length: 20 }, function (_, i) { var x = gx[g] + (i % 10) * 47, y = 178 + (i > 9 ? 47 : 0), b = g + 3, first = i < (g ? 8 : 14), c = g ? (first ? 'x' : 'v') : (first ? 'v' : 'x'); return part(sq(x, y, ''), KP({ on: 1, off: b + (g ? (first ? '@stopped' : '@passed') : (first ? '@passed' : '@stopped')), wait: L(1, '@forty', 0) + (g * 20 + i) * 15 })) + part(sq(x, y, c, first), KP({ on: b, wait: g ? (first ? '@stopped' : '@passed') : (first ? '@passed' : '@stopped') })); }).join(''); }).join('');
    s += part(label(0, 142, '20 good answers', null, { left: 96 }), { on: 2, now: ['2@good'], wait: '@good' }) + part(label(0, 142, '20 bad answers', null, { left: 700 }), { on: 2, now: ['2@bad'], wait: '@bad' });
    s += part(label(0, 306, '14 pass', null, { left: 96 }), { on: 3, now: ['3@fourteen'], wait: '@fourteen' }) + part(label(0, 306, '6 stop', null, { left: 230 }), { on: 3, now: ['3@six'], wait: '@six' }) + part(label(0, 306, '8 stop', null, { left: 700 }), { on: 4, now: ['4@eight'], wait: '@eight' }) + part(label(0, 306, '12 pass', null, { left: 830 }), { on: 4, now: ['4@twelve', '5@twelve'], wait: '@twelve' }) + t.note(566, 313, 'red = a mistake', { on: 3, wait: '@six' }, 'end');
    s += t.card(96, 366, 484, ['A good answer that stopped', 'It says failed, in small letters.', 'The contract wants FAILED.'], { on: 3, now: ['3@format'], wait: '@format' }, RED);
    s += t.card(700, 366, 484, ['A bad answer that passed', 'Fields: FAILED, 41.75', 'Sentence: Pay $41.75 to City Power'], { on: 5, now: ['5@each'], wait: '@each' }, RED) + part(k.tick(1150, 429), KP({ on: 5, wait: '@fields' })) + part(k.xmark(1150, 463), KP({ on: 5, wait: '@wrong' }));
    s += part(label(0, 542, 'Reads the fields', null, { left: 700 }), { on: 6, now: ['6@reads'], wait: '@reads' }) + part(label(0, 542, 'Not the sentence', null, { left: 920 }), { on: 6, now: ['6@sentence'], wait: '@not' });
    s += t.note(96, 614, 'Our test: 40 answers that we wrote and judged, and the six checks of run_contract.py', { on: 1, wait: '@tested' });
    return { s: s };
  };

  // step 14: the three gates of the lesson, run 1; each bar has 20 answers as its full length
  S[14] = function () {
    var s = '', x = [96, 330, 780], w = 270, y = [206, 262, 318], N = ['First check', 'Judge', 'Both together'], V = [[8, 10, 14], [14, 18, 13]], ON = [[1, 1], [2, 2], [3, 4]], WT = [['@added', '@added'], ['@ten', '@ten'], ['@fourteen', '@thirteen']];
    s += part(text(x[1], 146, 'Bad answers that stop', B) + text(x[2], 146, 'Good answers that pass', B) + '<path d="M96,166 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 1, wait: 0 }));
    s += N.map(function (n, i) { var b = i === 0 ? 1 : i === 1 ? 1 : 3, now = i === 1 ? ['1@judge', '2@judge'] : i === 2 ? ['3@together'] : []; return part('<rect class="hl" x="86" y="' + (y[i] - 26) + '" width="190" height="52" rx="9"/>' + text(x[0], y[i] + 8.4, n, B), KP({ on: b, now: now, wait: i === 0 ? 0 : i === 1 ? '@judge' : '@first' })) + [0, 1].map(function (c) { return part('<rect x="' + x[c + 1] + '" y="' + (y[i] - 17) + '" width="' + w + '" height="34" rx="6" fill="#EEF0F4"/><rect class="bar" x="' + x[c + 1] + '" y="' + (y[i] - 17) + '" width="' + w * V[c][i] / 20 + '" height="34" rx="6"/>' + text(x[c + 1] + w + 16, y[i] + 8.4, V[c][i] + ' of 20'), KP({ on: ON[i][c], now: i && !(i === 1 && c) ? [ON[i][c] + WT[i][c]] : [], wait: i ? WT[i][c] : 200 })); }).join(''); }).join('');
    s += part(label(0, 384, '6 bad ones still pass', null, { left: x[1] }), { on: 3, now: ['3@six'], wait: '@six' }) + part(label(0, 384, 'The price: fewer good ones', null, { left: x[2] }), { on: 4, now: ['4@price'], wait: '@price' });
    s += t.note(96, 442, 'Run 1 of 3 on our computer, judge: qwen3.5:4b. In the three runs, the judge stopped 10 to 13 of the 20 bad answers.', { on: 2, wait: '@judge' });
    s += part(k.halo(180, 556, 80, 66) + draw('TierCake', 180, 590, 3, {}), { on: 5, now: ['5@cake#2'], wait: '@cake' }) + part(label(0, 556, 'The cake stays the same', null, { left: 270 }), { on: 5, now: ['5@same'], wait: '@same' });
    s += t.model(724, 552, .62, '', { on: 6, now: ['6@model'], wait: '@model' }, 0) + part(arrow('M792,552 H838', [850, 552], NAVY), { on: 6, cls: 'draw keep', wait: '@writes' });
    s += [['M-22,-16 h40 M-22,-2 h30 M-22,12 h38', 1], ['M-22,-16 h26 M-22,-2 h40 M-22,12 h18', 2], ['M-22,-16 h36 M-22,-2 h16 M-22,12 h30', 3]].map(function (q, i) { return part('<g transform="translate(' + (906 + i * 112) + ' 540)"><rect class="hl" x="-41" y="-41" width="82" height="78" rx="11"/><rect class="sheet pile" x="-36" y="-36" width="72" height="68" rx="7"/><path d="' + q[0] + '" stroke="#8DA3C4" stroke-width="5" stroke-linecap="round"/></g>' + text(906 + i * 112, 606, 'Run ' + q[1], { a: 'middle' }), KP({ on: 6, now: ['6@test'], wait: L(6, '@new', 0) + i * 260 })); }).join('');
    return { s: s };
  };

  // step 15: what to do
  S[15] = function () {
    var s = '', T = [['Write what done means', 1, '@write'], ['Add one layer, then test it', 2, '@add'], ['Judge ten answers yourself', 3, '@ten'], ['Give them to your checker', 4, '@checker']], cx = 930;
    s += T.map(function (r, i) { var Y = 160 + i * 84; return part('<rect class="hl" x="96" y="' + (Y - 32) + '" width="470" height="64" rx="11"/><circle cx="130" cy="' + Y + '" r="18" fill="#E3EAF5"/>' + text(130, Y + 8.4, i + 1, { a: 'middle', s: t.bold }) + text(166, Y + 8.4, r[0]), KP({ on: r[1], now: [r[1]], wait: i ? r[2] : 0 })); }).join('');
    s += part(k.halo(cx, 330, 220, 190) + draw('TierCake', cx, 440, 1, { rx: 160, words: ['Happy wedding', 'Lucy and Paul'], fs: 29 }), KP({ on: 1, wait: 200 }));
    s += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var x = 110 + i * 46; return part('<rect class="hl" x="' + (x - 23) + '" y="477" width="46" height="46" rx="9"/><rect x="' + (x - 18) + '" y="482" width="36" height="36" rx="7" fill="' + (i < 5 ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (i < 5 ? GREEN : RED) + '" stroke-width="1.6"/>' + (i < 5 ? k.tick(x, 500) : k.xmark(x, 500)), KP({ on: 3, now: ['4@ten'], wait: L(3, '@mark', 0) + i * 90 })); }).join('') + t.note(96, 556, 'Five good and five bad ones, with a reason for each', { on: 3, wait: '@reason' });
    s += part(label(0, 604, 'Count: bad ones that pass, good ones that stop', null, { left: 96 }), { on: 4, now: ['4@mistakes'], wait: '@count' }) + part(label(cx, 604, 'Then trust the checker'), { on: 5, now: ['5@trust'], wait: '@trust' });
    return { s: s };
  };
})();
