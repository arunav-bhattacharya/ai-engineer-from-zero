/* Steps 9 to 16: two limits, two pages, the canvas, the scope, a number for each goal, the guardrails, the fake data, the end. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, pill = t.pill, ZOE = k.CAST.Zoe, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold };
  var BIG = { a: 'middle', s: 'font-size:58px;font-weight:650' }, lk = function (x, y) { return '<path d="M' + (x - 11) + ',' + (y - 5) + ' v-9 a11,11 0 0 1 22,0 v9" fill="none" stroke="' + RED + '" stroke-width="4"/><rect x="' + (x - 17) + '" y="' + (y - 5) + '" width="34" height="26" rx="5" fill="' + RED + '"/>'; };

  // step 9: two limits, and the ideas that go
  S[9] = function () {
    var s = '', X = 96, Z = 640;
    s += t.txt(X, 144, 'Two limits', { on: 0, now: [] }, B) + t.sheet(X, 166, 236, 210, { on: 0, now: ['2@three'] }) + t.txt(X + 118, 262, '3', { on: 2, wait: '@three' }, BIG) + t.txt(X + 118, 322, 'jobs at most', { on: 2, wait: '@jobs' }, M) + t.sheet(X + 264, 166, 236, 210, { on: 0, now: ['3@one'] }) + t.txt(X + 382, 262, '1', { on: 3, wait: '@one' }, BIG) + t.txt(X + 382, 322, 'write action', { on: 3, wait: '@write' }, M);
    s += t.sheet(X, 408, 500, 170, { on: 0, now: ['4@action'] }, '#F6F8FC') + part(k.icon('data', X + 60, 468, 1.8), KP({ on: 0 })) + t.txt(X + 120, 456, 'A write action', { on: 0 }, B) + t.txt(X + 120, 494, 'Changes data or moves money', { on: 4, wait: '@changes' }) + t.txt(X + 120, 532, 'Here: it schedules a payment', { on: 4, wait: '@schedules' });
    s += t.paper(Z, 112, 544, 466, 'Other ideas', RED, { on: 0, now: ['5@cuts'] }) + ['Five agents', 'A voice', 'Refunds and disputes', 'A second write action', 'Real money, real cards'].map(function (q, i) { var y = 220 + i * 70, w = L(5, '@all') + i * 150; return t.txt(Z + 70, y, q, { on: 0 }) + t.no(Z + 42, y - 8, { on: 5, wait: w }) + part('<path d="M' + (Z + 352) + ',' + (y - 8) + ' h' + [150, 110, 160, 130, 140][i] + '" stroke="' + CB + '" stroke-width="7" stroke-linecap="round"/>', KP({ on: 5, wait: L(5, '@writes') + i * 120 })); }).join('') + t.txt(Z + 352, 152, 'Cut, because', { on: 5, wait: '@why' });
    return { s: s };
  };

  // step 10: two pages, a minute or days, the first question
  S[10] = function () {
    var s = '', pg = function (x, n, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="150" width="172" height="222" rx="12"/><rect class="sheet" x="' + x + '" y="156" width="160" height="210" rx="8"/>' + text(x + 80, 196, n, BM) + '<path d="M' + (x + 24) + ',232 h112 M' + (x + 24) + ',260 h90 M' + (x + 24) + ',288 h104 M' + (x + 24) + ',316 h70" stroke="#D3D8E3" stroke-width="7" stroke-linecap="round"/>', KP(o)); }, Z = 540, W = 644;
    s += pg(96, 'Canvas', { on: 0, now: ['1@two', '3@canvas'] }) + pg(284, 'Scope', { on: 0, now: ['1@two'] });
    s += t.sheet(Z, 112, W, 254, { on: 0 }) + t.txt(Z + 24, 154, 'What does a cut cost?', { on: 0 }, B) + t.txt(Z + 24, 206, 'On paper', { on: 0 }) + t.bar(Z + 200, 184, 10, 34, GREEN, { on: 2, wait: '@paper' }) + t.txt(Z + 226, 210, '1 minute', { on: 2, wait: '@minute' }, B) + t.txt(Z + 24, 286, 'In code', { on: 0 }) + t.bar(Z + 200, 264, 330, 34, RED, { on: 2, wait: '@project' }) + t.txt(Z + 546, 290, 'days', { on: 2, wait: '@days' }, B) + t.note(Z + 24, 342, 'A sketch, not to scale', { on: 2, wait: '@days' });
    s += t.sheet(96, 410, 1088, 190, { on: 0, now: ['3@question'] }, '#F6F8FC') + t.fig(ZOE, 150, 574, 1.6, { on: 0, now: ['1@zoe', '5@she'] }, { pose: 'point' }) + t.txt(230, 446, 'The first question', { on: 0 }, B) + t.txt(230, 494, 'Does this need AI at all?', { on: 4, wait: 0 }, { s: 'font-size:28px;font-weight:650' }) + t.txt(230, 540, 'A rule or a database query does the job', { on: 5, wait: '@rule' }) + t.ar('M682,532 H760', [772, 532], { on: 5, wait: '@job' }) + t.tag('Use that', 856, 532, { on: 5, now: ['5@uses'], wait: '@uses' });
    return { s: s };
  };

  // step 11: nine fields
  S[11] = function () {
    var s = '', F = [['Problem', 'what hurts today', '2@problem', 0], ['Users', 'who, and how often', '2@users', 0], ['Job to be done', 'the task for the helper', '', 0], ['Data', 'what the model reads', '2@data', 0], ['Model approach', 'code, search, or tools?', '', 0], ['Risks', 'the worst wrong answer', '4@risks', 1], ['Human in the loop', 'the person who checks', '4@person', 1], ['Cost', 'price for each day', '4@cost', 1], ['Upkeep', 'the work after the launch', '4@upkeep', 1]];
    F.forEach(function (q, i) { var x = 96 + (i % 3) * 372, y = 112 + Math.floor(i / 3) * 158, n = q[2] ? +q[2][0] : 0, now = q[2] ? [q[2]] : []; if (i === 8) now.push('5@upkeep'); s += t.sheet(x, y, 344, 134, { on: 0, now: now }) + (q[3] ? part('<rect x="' + x + '" y="' + y + '" width="8" height="134" rx="4" fill="' + NAVY + '"/>', KP({ on: 3, wait: L(3, '@four') + (i - 5) * 150 })) : '') + t.txt(x + 28, y + 54, (i + 1) + '. ' + q[0], { on: 1, wait: L(1, '@nine') + i * 90 }, B) + t.txt(x + 28, y + 96, q[1], { on: n || 2, wait: q[2] ? '@' + q[2].split('@')[1] : '@names' }); });
    s += t.tag('The most care', 300, 612, { on: 3, now: ['3@care'], wait: '@care' }) + t.tag('A new model: test again', 984, 612, { on: 5, now: ['5@tests'], wait: '@tests' });
    return { s: s };
  };

  // step 12: what is in, what is out, and the menu
  S[12] = function () {
    var s = '', col = function (x, w, h, c, now, R, n, wd) { return t.paper(x, 112, w, 326, h, c, { on: n === 2 ? 2 : 0, wait: 0, now: now }) + R.map(function (q, i) { var y = 216 + i * 62; return (c === RED ? t.no(x + 42, y - 8, { on: n, wait: L(n, wd) + i * 180 }) : t.ok(x + 42, y - 8, { on: n, wait: L(n, wd) + i * 180 })) + t.txt(x + 72, y, q, { on: n, wait: L(n, wd) + i * 180 }); }).join(''); };
    s += col(96, 530, 'In the scope', GREEN, ['2@does'], ['Answer with a source', 'Look up the bills', 'Prepare one payment', 'All data is fake'], 1, '@scope') + col(654, 530, 'Out of the scope', RED, ['2@not', '4@missing', '5@reason'], ['Real money and real cards', 'A second write action', 'Refunds and disputes', 'Five agents and a voice'], 2, '@not');
    s += t.sheet(96, 470, 530, 130, { on: 3, wait: 0, now: ['3@menu'] }, '#F6F8FC') + ['soup', 'salad', 'pasta'].map(function (q, i) { return part(draw('Dish', 316 + i * 104, 540, 2.3, { dish: q }), KP({ on: 3, wait: L(3, '@menu') + i * 130 })); }).join('') + t.txt(122, 544, 'The menu', { on: 3, wait: 0 }, B);
    s += t.sheet(654, 470, 530, 130, { on: 3, wait: '@list', now: ['3@list', '4@manager', '5@answer'] }, '#F6F8FC') + t.txt(680, 544, 'Not on the menu', { on: 3, wait: '@list', off: 4 }, B) + t.txt(884, 544, 'nine other dishes', { on: 3, off: 4, wait: '@dishes' }) + t.fig(t.HOST, 710, 586, 1.25, { on: 4, now: ['4@manager'], wait: '@manager' }, {}) + part(k.msg(760, 488, ['Why is it missing?'], { fill: '#EEF0F4' }).s, KP({ on: 4, wait: '@ask' })) + part(k.msg(906, 542, ['The reason is here.'], { fill: '#DCE5F4' }).s, KP({ on: 5, wait: '@answer' }));
    s += t.fig(ZOE, 919, 420, 2.4, { on: 0, off: 2, now: [] }, {});
    return { s: s };
  };

  // step 13: fast, and under four seconds
  S[13] = function () {
    var s = '', X = 330, u = 84, x0 = X + 30, y0 = 470;
    s += t.fig(ZOE, 200, 440, 2.2, { on: 0, now: ['1@zoe', '5@she'] }, {}) + t.tag('Zoe', 200, 508, { on: 0, now: ['1@zoe', '5@she'] });
    s += t.sheet(X, 112, 854, 120, { on: 0, now: ['1@goal', '4@goal', '5@goal'] }) + t.txt(X + 26, 152, 'Goal in the scope', { on: 0 }, B) + t.txt(X + 26, 200, 'Fast answers', { on: 1, off: '5@new', wait: '@fast' }, { s: 'font-size:28px;font-weight:650' }) + t.txt(X + 26, 200, 'Each answer in under 4 seconds', { on: 5, wait: '@new' }, { s: 'font-size:28px;font-weight:650' }) + t.tag('No number', X + 400, 192, { on: 4, off: '5@new', now: ['4@number'], wait: '@number' });
    s += t.sheet(X, 260, 854, 330, { on: 0 }, '#F6F8FC') + t.txt(X + 26, 302, 'The demo', { on: 0 }, B) + part('<path d="M' + x0 + ',' + y0 + ' H' + (x0 + 9.4 * u) + '" stroke="#B9C1D0" stroke-width="2.4"/>' + [0, 2, 4, 6, 8].map(function (v) { return '<path d="M' + (x0 + v * u) + ',' + (y0 - 6) + ' v12" stroke="#B9C1D0" stroke-width="2.4"/>' + text(x0 + v * u, y0 + 38, v + ' s', M); }).join(''), KP({ on: 0 }));
    s += t.bar(x0, y0 - 66, 9 * u, 54, CB, { on: 2, wait: '@nine' }) + t.tag('9 seconds', x0 + 7.8 * u, y0 - 100, { on: 2, now: ['2@nine'], wait: '@nine' }) + t.tag('Did it fail?', X + 330, 300, { on: 3, off: '5@new', now: ['3@fail', '4@nobody'], wait: 0 });
    s += part('<path d="M' + (x0 + 4 * u) + ',' + (y0 - 120) + ' V' + (y0 + 8) + '" stroke="' + RED + '" stroke-width="4" stroke-dasharray="9 7"/>', KP({ on: 5, wait: '@four' })) + t.tag('The limit', x0 + 4 * u, y0 - 140, { on: 5, now: ['5@four'], wait: '@four' }) + t.tag('A clear no: 9 is more than 4', X + 427, 556, { on: 6, now: ['6@test', '6@no'], wait: '@test' });
    return { s: s };
  };

  // step 14: three levels, the guardrails, the script
  S[14] = function () {
    var s = '', X = 96, W = 560, Z = 690, V = 494, R = [['Users', '30 % fewer payment questions', '1@users'], ['Product', '80 % solved without a person', '1@product'], ['System', 'under 4 seconds', '1@system']];
    s += t.paper(X, 112, W, 266, 'Goals', TEAL, { on: 0, now: [] }) + R.map(function (q, i) { var y = 222 + i * 58, w = '@' + q[2].split('@')[1]; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="50" rx="8"/>' + text(X + 26, y, q[0], B) + text(X + 160, y, q[1]), KP({ on: 1, now: [q[2]], wait: w })); }).join('');
    s += t.paper(X, 408, W, 200, 'Guardrails: never worse', RED, { on: 2, wait: '@never', now: ['2@guardrails'] }) + [['0', 'payments without a yes', 3, '@payment', '3@zero'], ['0', 'full card numbers in answers', 3, '@zero', '']].map(function (q, i) { var y = 514 + i * 52; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 34, y, q[0], B) + text(X + 76, y, q[1]), KP({ on: q[2], now: q[4] ? [q[4]] : [], wait: q[3] })); }).join('');
    s += t.win(Z, 112, V, 340, 'scope_lint.py', 'code', { on: 4, wait: 0, now: ['4@script'] }) + t.txt(Z + 24, 204, 'Checks each goal in SCOPE.md', { on: 4, wait: 0 }, B) + t.txt(Z + 24, 252, 'A goal without a number:', { on: 4, wait: '@reads' }) + part(k.mono(Z + 24, 290, 'System: p95 fast'), { cls: 'code keep', on: 4, wait: '@reads' }) + part('<rect x="' + (Z + 14) + '" y="318" width="' + (V - 28) + '" height="112" rx="8" fill="#F8ECE8"/>', KP({ on: 4, wait: '@finds' })) + part(k.mono(Z + 24, 358, 'FAIL  Success metric'), { cls: 'code keep', on: 4, wait: '@finds' }) + part(k.mono(Z + 24, 398, '      has no number'), { cls: 'code keep', on: 4, wait: '@finds' });
    s += t.fig(ZOE, 760, 600, 1.45, { on: 4, wait: 0, now: [] }, {}) + t.fig(ZOE, 937, 440, 2.8, { on: 0, off: 4, now: ['1@she'] }, {}) + t.tag('Zoe', 937, 520, { on: 0, off: 4, now: ['1@she'] }) + t.tag('A number for each goal', 980, 560, { on: 4, now: ['4@number'], wait: '@number' }) + t.note(850, 490, 'Output of the script, shortened', { on: 4, wait: '@finds' });
    return { s: s };
  };

  // step 15: the real data stays closed
  S[15] = function () {
    var s = '', Z = 600, W = 584;
    s += t.sheet(96, 112, 330, 330, { on: 0, now: ['2@real'] }, '#F6F8FC') + part(k.icon('data', 261, 210, 3) + text(261, 306, 'Real data of the company', BM), KP({ on: 0 })) + t.tag('One query away', 261, 350, { on: 2, off: 3, now: ['2@query'], wait: '@query' }) + part(lk(261, 366), KP({ on: 3, wait: 0 })) + t.txt(261, 420, 'She does not touch it', { on: 3, wait: '@touch' }, M);
    s += t.fig(ZOE, 512, 400, 2, { on: 0, now: ['2@zoe', '3@she'] }, {}, 'Zoe');
    s += t.paper(Z, 112, W, 330, 'The data of the helper', TEAL, { on: 0, now: ['1@data'] }) + [['Bills and users', 'invented by a program', '4@bills', '4@bills'], ['Documents', 'made up for the course', '4@documents', '4@documents'], ['Test card', '', '5@card', '5@card']].map(function (q, i) { var y = 222 + i * 78, n = +q[2][0], w = '@' + q[2].split('@')[1]; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 38) + '" width="' + (W - 24) + '" height="62" rx="8"/>' + text(Z + 26, y, q[0], B), KP({ on: 1, now: [q[3]], wait: L(1, '@data') + i * 140 })) + t.txt(Z + 226, y, q[1], { on: n, wait: w }); }).join('') + part('<rect x="' + (Z + 226) + '" y="344" width="230" height="54" rx="9" fill="#DCE5F4" stroke="' + CB + '" stroke-width="1.6"/>' + k.mono(Z + 246, 377, '**** 4242'), { cls: 'code keep', on: 5, now: ['5@digits'], wait: '@digits' });
    s += t.win(96, 474, 1088, 144, 'scope_lint.py', 'code', { on: 0, now: ['6@script'] }) + part(k.mono(120, 566, 'python helper/scope_lint.py'), { cls: 'code keep', on: 0, off: '6@script' }) + part(k.mono(120, 566, 'FAIL  a full card number appears in the file;'), { cls: 'code keep', on: 6, wait: '@script' }) + part(k.mono(120, 598, '      keep only the last 4 digits'), { cls: 'code keep', on: 6, wait: '@finds' });
    return { s: s };
  };

  // step 16: the dinner is ready, the plan too
  S[16] = function () {
    var z = 1.3, X = 700, W = 484, s = t.cook(372, 390, z, { zoe: ['1@zoe'], table: [] }), R = [['Three jobs', 2, '@three'], ['One write action', 2, '@one'], ['Clear limits', 3, '@limits'], ['A number for each goal', 3, '@number'], ['Only fake data', 3, '@fake']];
    s += [0, 1, 2].map(function (i) { return t.plate(i, z, { on: 0 }); }).join('') + t.tag('Zoe', 150, 584, { on: 0, now: ['1@zoe'] }) + t.tag('A plan that she can finish', 440, 600, { on: 1, now: ['1@finish'], wait: '@finish' });
    s += t.paper(X, 112, W, 350, 'The plan', TEAL, { on: 0, now: ['1@plan'] }) + R.map(function (q, i) { var y = 214 + i * 52; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 72, y, q[0]), KP({ on: 1, now: [q[1] + q[2]], wait: L(1, '@plan') + i * 130 })) + part('<circle cx="' + (X + 42) + '" cy="' + (y - 8) + '" r="14" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.6"/>' + k.tick(X + 42, y - 8), KP({ on: q[1], wait: q[2] })); }).join('');
    s += t.card(X, 494, W, ['Now: choose your own project', 'Write its scope, and run the check.'], { on: 4, now: ['4@choose', '5@scope'], wait: '@open' }, NAVY);
    return { s: s };
  };
})();
