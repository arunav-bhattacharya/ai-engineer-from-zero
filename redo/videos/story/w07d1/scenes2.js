/* Steps 10 to 19: the pieces, the fact, the two scores, the benchmarks, the order of work, the thirty answers, the notes, the end. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, OL = k.CAST.Olivia, G = { s: 'font-weight:650;fill:#4C7A57' }, BAD = { s: 'font-weight:650;fill:#8E4636' };

  // step 10
  S[10] = function () {
    var s = part('<rect class="sheet" x="96" y="116" width="1088" height="336" rx="12"/><path class="rule" d="M96,182 H1184"/>' + text(130, 158, 'Tests for normal code', B) + text(560, 158, 'Eval of the help bot', B), KP({ on: 0, now: [] }));
    s += [['Unit test', 'a small check of one answer', 2, '@unit', '@check'], ['Integration test', 'a run of the whole bot: search and model', 3, '@integration', '@run'], ['Test for an old bug', 'each old bug stays in the set as a case', 4, '@old', '@stays']].map(function (q, i) { var y = 228 + i * 78, a = L(q[2], q[3]), b = L(q[2], q[4]); return part(k.hi(108, y, 1064) + text(130, y + 8, q[0], B), { cls: 'keep', on: q[2], wait: Math.min(a, b), now: [q[2] + (a < b ? q[3] : q[4])] }) + t.txt(560, y + 8, q[1], { on: q[2], wait: Math.min(a, b) + 200 }) + t.ar('M400,' + y + ' H520', [534, y], { on: q[2], wait: Math.min(a, b) + 300 }); }).join('');
    s += t.block(150, 508, 150, 60, 'Search', '#fff', '#AEB8CB', { on: 3, now: ['3@search'], wait: '@search' }) + t.net(480, 528, .56, 'm10', { on: 3, now: ['3@model'], wait: '@model' }, 0) + t.block(660, 508, 170, 60, 'Answer', '#E6EFE6', GREEN, { on: 3, wait: '@model' }) + t.ar('M314,538 H392', [404, 538], { on: 3, wait: '@model' }) + t.ar('M546,538 H634', [646, 538], { on: 3, wait: '@model' });
    s += t.block(934, 508, 250, 60, 'Old bug: a new case', '#F4E2DD', RED, { on: 4, now: ['4@bug'], wait: '@bug' }) + t.ar('M1059,496 V474', [1059, 462], { on: 4, wait: '@case' }, NAVY, { a: -90 }) + t.txt(150, 620, 'The whole bot', { on: 3, wait: '@whole' }, B);
    return { s: s };
  };

  // step 11
  S[11] = function () {
    var s = '', X = 96, W = 1088, y = [250, 340], c = [760, 1010];
    s += part('<rect class="sheet" x="' + X + '" y="116" width="' + W + '" height="280" rx="12"/><path class="rule" d="M' + X + ',188 H' + (X + W) + '"/>' + text(X + 28, 162, 'When does AutoPay run?', B), KP({ on: 0 })) + t.txt(c[0], 162, 'Full text', { on: 2, wait: '@full' }, Object.assign({ a: 'middle' }, B)) + t.txt(c[1], 162, 'One fact', { on: 4, wait: '@fact' }, Object.assign({ a: 'middle' }, B));
    s += [['It runs ', '2 days before', ' the due date.', '@two'], ['It runs ', 'two days ahead of', ' your due date.', '@two#2']].map(function (q, i) { return part(k.hi(X + 12, y[i], 540) + '<text x="' + (X + 28) + '" y="' + (y[i] + 8) + '">' + q[0] + '<tspan style="font-weight:650">' + q[1] + '</tspan>' + q[2] + '</text>', { cls: 'keep', on: i ? 3 : 0, wait: i ? q[3] : 0, now: ['3' + q[3]] }); }).join('');
    s += t.ok(c[0], y[0], { on: 3, wait: '@exact' }) + t.no(c[0], y[1], { on: 3, wait: '@fails' }) + t.ok(c[1], y[0], { on: 4, wait: '@fact' }) + t.ok(c[1], y[1], { on: 4, wait: L(4, '@fact') + 250 });
    s += t.tag('Do not compare the words', c[0] - 20, 440, { on: 2, now: ['2@compare'], wait: '@compare' }) + t.tag('2 days?', c[1] + 60, 440, { on: 4, now: ['4@fact'], wait: '@fact' });
    s += [['A change', '#DCE5F4', '#8DA3C4', '@change'], ['The same questions', '#fff', '#AEB8CB', '@same'], ['Check the facts', '#E6EFE6', GREEN, '@facts']].map(function (q, i) { return t.block(96 + i * 382, 520, 324, 66, q[0], q[1], q[2], { on: 5, now: ['5' + q[3]], wait: q[3] }) + (i ? t.ar('M' + (46 + i * 382) + ',553 H' + (72 + i * 382), [84 + i * 382, 553], { on: 5, wait: i === 1 ? '@change' : '@facts' }) : ''); }).join('');
    return { s: s };
  };

  // two bars with a scale; the low and the high score
  function scores(s0) { return part('<path d="M110,520 H470" stroke="#AEB8CB" stroke-width="2"/>', KP({ on: 0 })) + part('<rect class="hl" x="136" y="' + (520 - 148) + '" width="112" height="152" rx="10"/><rect x="142" y="' + (520 - 142) + '" width="100" height="142" rx="8" fill="#8DA3C4"/>' + text(192, 362, '40 %', { a: 'middle', s: 'font-weight:650' }), KP(s0[0])) + part('<rect class="hl" x="326" y="159" width="112" height="365" rx="10"/><rect x="332" y="165" width="100" height="355" rx="8" fill="' + GREEN + '"/>' + text(382, 149, '100 %', { a: 'middle', s: 'font-weight:650' }), KP(s0[1])); }
  // step 12
  S[12] = function () {
    var s = scores([{ on: 0, now: ['2@forty', '3@low', '4@first'] }, { on: 0, now: ['2@one#2'] }]), X = 560, W = 624;
    s += t.tag('Not the bad news', 192, 566, { on: 3, now: ['3@not'], wait: '@not' }) + t.paper(X, 116, W, 330, 'Capability eval', '#6E86AB', { on: 4, now: ['4@capability'], wait: '@first' });
    s += t.txt(X + 26, 216, 'What can the bot not do well yet?', { on: 5, wait: '@asks' }, B) + part(k.msg(X + 26, 246, ['How much is the late fee,', 'and can I pay two bills together?'], { fill: '#DCE5F4' }).s, KP({ on: 5, wait: '@question' })) + t.txt(X + 26, 366, 'Two parts: the bot answers only one', { on: 5, wait: '@two' }) + t.txt(X + 26, 412, 'It starts low on purpose', { on: 6, wait: '@low' });
    s += t.tag('It shows where to improve', X + 160, 500, { on: 6, now: ['6@improve'], wait: '@improve' }) + t.note(1184, 508, 'Example numbers', { on: 0 }, 'end');
    return { s: s };
  };
  // step 13
  S[13] = function () {
    var s = '', X = 120, Y = 440, v = [100, 100, 99, 100, 100, 82, 100], px = function (i) { return X + 120 + i * 88; }, py = function (q) { return Y - q * 2.15; }, d = v.map(function (q, i) { return (i ? 'L' : 'M') + px(i) + ',' + py(q); });
    s += t.paper(96, 112, 700, 400, 'Regression eval', GREEN, { on: 0, now: ['1@regression'] }) + part('<path d="M' + X + ',' + py(100) + ' H770 M' + X + ',' + py(50) + ' H770" stroke="#E3E0D9" stroke-width="1.6"/><path d="M' + X + ',' + Y + ' H770" stroke="#AEB8CB" stroke-width="2"/>' + text(X + 6, py(100) - 10, '100 %', { c: 'k' }) + text(X + 6, py(50) - 10, '50 %', { c: 'k' }) + text(px(3), Y + 40, 'One point for each change of the bot', { a: 'middle' }), KP({ on: 0 }));
    s += part('<path d="' + d.slice(0, 5).join(' ') + '" fill="none" stroke="' + GREEN + '" stroke-width="3.2" stroke-linejoin="round"/>', KP({ on: 3, wait: '@stays' })) + part('<path d="M' + d[4].slice(1) + ' ' + d[5] + '" fill="none" stroke="' + RED + '" stroke-width="3.2"/>', KP({ on: 3, wait: '@drop' }));
    s += v.slice(0, 6).map(function (q, i) { return part('<circle cx="' + px(i) + '" cy="' + py(q) + '" r="8" fill="' + (i === 5 ? RED : GREEN) + '" stroke="#fff" stroke-width="2"/>', KP(i < 5 ? { on: 3, wait: L(3, '@stays') + i * 180 } : { on: 3, wait: '@drop' })); }).join('') + t.tag('A warning', 690, py(82) + 48, { on: 3, now: ['3@warning'], wait: '@warning' });
    s += t.card(830, 128, 354, ['Does it still work?', 'as before the change'], { on: 2, now: ['2@still'], wait: '@asks' }, GREEN) + part(k.msg(830, 252, ['How much is the late fee?'], { fill: '#DCE5F4' }).s, KP({ on: 2, wait: '@correct' })) + part(k.msg(870, 312, ['30 dollars'], { fill: '#E6EFE6' }).s, KP({ on: 2, wait: '@late' })) + t.ok(1042, 336, { on: 2, wait: '@fee' });
    s += t.block(96, 556, 350, 60, 'Hard cases that always pass', '#DCE5F4', '#8DA3C4', { on: 4, now: ['4@hard'], wait: '@hard' }) + t.ar('M460,586 H556', [568, 586], { on: 4, wait: '@move' }) + t.block(580, 556, 280, 60, 'Regression set', '#E6EFE6', GREEN, { on: 4, now: ['4@regression'], wait: '@move' }) + t.note(1184, 616, 'Example numbers', { on: 3, wait: '@stays' }, 'end');
    return { s: s };
  };
  // step 14
  S[14] = function () {
    var s = '', col = function (i, title, c, rows, o) { return t.paper(96 + i * 372, 116, 344, 300, title, c, o) + rows.map(function (q, j) { return t.txt(122 + i * 372, 222 + j * 46, q[0], q[1], q[2]); }).join(''); }, z = { on: 0 };
    s += col(0, 'Capability eval', '#6E86AB', [['40 %', z, B], ['your bot, your docs', z], ['what it cannot do yet', z]], { on: 0, now: ['3@capability'] }) + col(1, 'Regression eval', GREEN, [['100 %', z, B], ['your bot, your docs', z], ['what worked before', z]], { on: 0, now: ['4@regression'] });
    s += col(2, 'Public benchmark', '#84749B', [['compares models', { on: 2, wait: '@models' }, B], ['on general tasks', { on: 2, wait: '@general' }], ['not your docs', { on: 2, wait: '@docs' }], ['not your fees', { on: 2, wait: '@fees' }]], { on: 1, now: ['1@benchmarks'], wait: 0 }) + t.no(1140, 306, { on: 2, wait: '@docs' }) + t.no(1140, 352, { on: 2, wait: '@fees' });
    s += t.tag('Low score: a plan', 268, 470, { on: 3, now: ['3@plan'], wait: '@low' }) + t.tag('A drop: the bad news', 640, 470, { on: 4, now: ['4@bad'], wait: '@drop' });
    s += part('<path class="wire" pathLength="1" d="M196,590 L232,570 L268,578 L304,548 L340,528" fill="none" stroke="#6E86AB" stroke-width="3.4" stroke-linejoin="round"/>', { on: 3, cls: 'draw keep', wait: '@plan' }) + part('<path class="wire" pathLength="1" d="M568,528 L604,528 L640,530 L676,528 L712,590" fill="none" stroke="' + RED + '" stroke-width="3.4" stroke-linejoin="round"/>', { on: 4, cls: 'draw keep', wait: '@drop' });
    return { s: s };
  };

  // steps 15 and 16: the order of the work
  function line(b) { return part('<path d="M96,150 H1160" stroke="#AEB8CB" stroke-width="3"/><path d="M0,0 L-15,-8 L-11,0 L-15,8 Z" transform="translate(1176 150)" fill="#8793AC"/>', KP({ on: 0 })) + t.txt(96, 128, 'Early', { on: 0 }, B) + t.txt(1180, 128, 'Late', { on: 0 }, Object.assign({ a: 'end' }, B)); }
  var dot = function (x, c, o) { return part('<circle cx="' + x + '" cy="150" r="11" fill="' + c + '" stroke="#fff" stroke-width="3"/>', KP(o)); };
  S[15] = function () {
    var s = line(), a = 96, b = 476, W = 344;
    s += part(text(640, 420, 'When does she write what?', { a: 'middle', s: 'font-weight:650' }), KP({ on: 0, off: '3@first' })) + t.tag('One order fits both sides', 640, 300, { on: 2, off: '3@first', now: ['2@order'], wait: '@order' });
    s += dot(a + 172, '#5E9698', { on: 3, wait: '@first' }) + t.paper(a, 196, W, 330, '1  Tasks', '#5E9698', { on: 3, now: ['3@tasks'], wait: '@first' }) + t.txt(a + 26, 300, 'A real question', { on: 3, wait: '@real' }) + t.txt(a + 26, 346, 'The result that you expect', { on: 3, wait: '@result' }) + t.tag('20 to 50 at the start', a + 172, 440, { on: 4, now: ['4@twenty'], wait: '@twenty' });
    s += dot(b + 172, GREEN, { on: 5, wait: '@second' }) + t.paper(b, 196, W, 330, '2  Checks of the rules', GREEN, { on: 5, now: ['5@checks'], wait: '@second' }) + [['It names its source', 6, '@names'], ['It refuses when', 7, '@refuses'], ['It never repeats', 8, '@never']].map(function (q, i) { var y = 300 + i * 78; return t.ok(b + 40, y - 8, { on: q[1], wait: q[2] }) + t.txt(b + 66, y, q[0], { on: q[1], wait: q[2] }) + (i ? t.txt(b + 66, y + 32, ['', 'the docs are silent', 'a card number'][i], { on: q[1], wait: q[2] }) : ''); }).join('');
    s += part('<rect x="856" y="196" width="328" height="330" rx="12" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="8 8"/>' + text(1020, 368, '3  ?', { a: 'middle', c: 'k' }), KP({ on: 5, wait: '@second' }));
    return { s: s };
  };
  S[16] = function () {
    var s = line(), c = 856, W = 328;
    s += dot(268, '#5E9698', { on: 0 }) + dot(648, GREEN, { on: 0 }) + dot(1020, '#84749B', { on: 1, wait: '@third' });
    s += t.paper(96, 196, 344, 330, '1  Tasks', '#5E9698', { on: 0, now: ['4@tasks'] }) + t.txt(122, 300, 'A real question', { on: 0 }) + t.txt(122, 346, 'The result that you expect', { on: 0 }) + t.paper(476, 196, 344, 330, '2  Checks of the rules', GREEN, { on: 0, now: ['4@checks'] }) + ['Source', 'Refusal', 'Card number'].map(function (q, i) { return t.ok(516, 292 + i * 48, { on: 0 }) + t.txt(542, 300 + i * 48, q, { on: 0 }); }).join('');
    s += t.paper(c, 196, W, 330, '3  A judge', '#84749B', { on: 1, now: ['1@judge', '4@judges'], wait: '@third' }) + t.net(c + 164, 330, .66, 'm16', { on: 2, now: ['2@model'], wait: '@second' }, 0) + t.txt(c + 164, 416, 'A second model', { on: 2, wait: '@second' }, { a: 'middle' }) + t.txt(c + 164, 450, 'grades the answers', { on: 2, wait: '@grades' }, { a: 'middle' });
    s += t.tag('First: a real failure that code cannot catch', 900, 584, { on: 3, now: ['3@real'], wait: '@real' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m16', mv, [L(2, '@model')]); } } };
  };

  // step 17
  S[17] = function () {
    var s = '', X = 260, g = 40, i, z = '';
    s += t.txt(96, 134, 'Ten questions, three runs', { on: 0 }, B);
    for (i = 0; i < 10; i++) z += t.txt(96, 176 + i * g + 8, 'Question ' + (i + 1), { on: 0 }) + [0, 1, 2].map(function (j) { return part('<rect x="' + (X + j * 46 - 16) + '" y="' + (176 + i * g - 16) + '" width="32" height="32" rx="6" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>', KP({ on: 3, wait: L(3, '@three') + j * 260 + i * 25 })); }).join('');
    s += z + t.net(486, 260, .7, 'm17', { on: 0, now: ['2@bot'] }, 'Help bot');
    s += t.paper(620, 116, 270, 330, 'outputs.jsonl', '#5E9698', { on: 4, now: ['4@file'], wait: '@thirty' }) + part([0, 1, 2, 3, 4, 5].map(function (j) { return '<path d="M646,' + (212 + j * 34) + ' h' + [200, 170, 206, 150, 190, 176][j] + '" stroke="#B9C5DA" stroke-width="6" stroke-linecap="round"/>'; }).join(''), KP({ on: 4, wait: '@go' })) + t.tag('30 answers', 755, 490, { on: 4, now: ['4@thirty'], wait: '@thirty' }) + t.ar('M556,260 H594', [606, 260], { on: 4, wait: '@go' }) + t.ar('M376,260 H398', [410, 260], { on: 3, wait: '@runs' });
    s += t.txt(930, 134, 'Real questions', { on: 5, wait: '@messy' }, B) + [[['when dose', 'autopay runn'], 156, 5, '@typing', 'Typing errors'], [['late fee? and can i', 'pay by card'], 298, 5, '@two', 'Two things'], [['Do you sell', 'insurance?'], 440, 6, '@not', 'Not in the docs']].map(function (q) { var m = k.msg(930, q[1], q[0], { fill: '#DCE5F4' }); return part(m.s, KP({ on: q[2], wait: q[3] })) + t.ltag(q[4], 930, q[1] + m.h + 28, { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('') + t.note(620, 616, 'Example questions', { on: 5, wait: '@messy' });
    return { s: s };
  };
  // step 18
  S[18] = function () {
    var s = t.olivia(['1@she', '2@she'], 'laptop'), X = 640, W = 544;
    s += t.paper(X, 112, 262, 176, 'The answer', '#8DA3C4', { on: 0, now: ['1@answer'] }) + t.txt(X + 26, 214, 'The late fee', { on: 0 }) + t.txt(X + 26, 246, 'is 20 dollars.', { on: 0 }) + t.paper(X + 282, 112, 262, 176, 'The text', '#5E9698', { on: 1, now: ['1@text'], wait: '@next' }) + t.txt(X + 308, 214, 'Late fee:', { on: 1, wait: '@search' }) + t.txt(X + 308, 246, '30 dollars', { on: 1, wait: '@search' }, B);
    s += t.paper(X, 314, W, 116, 'Her note', '#84749B', { on: 2, now: ['2@note'], wait: '@note' }) + t.txt(X + 26, 408, 'Wrong: the fee is not the fee of the text', { on: 2, wait: '@wrong' }, BAD);
    s += t.txt(X, 484, 'Three runs', { on: 3, wait: '@three' }, B) + ['30 dollars', '20 dollars', '30 dollars'].map(function (q, i) { return t.block(X + 136 + i * 138, 454, 128, 44, q, i === 1 ? '#F4E2DD' : '#E6EFE6', i === 1 ? RED : GREEN, { on: 3, now: i === 1 ? ['3@change'] : [], wait: L(3, '@runs') + i * 200 }); }).join('');
    s += t.card(X, 526, 320, ['After every big change', 'read for 30 minutes'], { on: 4, now: ['4@minutes'], wait: '@habit' }) + t.tag('Read, then score', X + 440, 573, { on: 5, now: ['5@read', '5@scores'], wait: 0 }) + t.note(96, 636, 'Example answers', { on: 0 });
    return { s: s };
  };
  // step 19
  S[19] = function () {
    var s = '', c = [[['Not a test', 'three questions, one time each'], 1, '@not', RED], [['A fixed set', 'after every change'], 2, '@fixed', '#5E9698'], [['More than one run', 'for each question'], 3, '@more', '#6E86AB'], [['Money', 'every trial must be right'], 4, '@money', NAVY], [['New skills low, old skills high', 'and no drop on the old ones'], 5, '@low', GREEN], [['Read the answers', 'before you score them'], 6, '@read', '#84749B']];
    s += c.map(function (q, i) { return t.card(96 + (i % 2) * 400, 124 + Math.floor(i / 2) * 128, 376, q[0], { on: i ? q[1] : 0, wait: i ? q[2] : 0, now: [q[1] + q[2]] }, q[3]); }).join('');
    s += t.who(OL, 1040, 400, 1.7, { on: 0, now: ['7@now'] }, { pose: 'phone' }, 0) + t.tag('Olivia', 1040, 452, { on: 0, now: ['7@now'] });
    s += t.ltag('1  Go to the lab', 96, 560, { on: 7, now: ['7@lab'], wait: '@lab' }) + t.ltag('2  Collect 30 answers', 340, 560, { on: 8, now: ['8@thirty'], wait: '@collect' }) + t.ltag('3  Write one note for each', 640, 560, { on: 8, now: ['8@note'], wait: '@write' });
    return { s: s };
  };
})();
