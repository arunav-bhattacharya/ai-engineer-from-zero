/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, t = k.ra, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, IO = 'ease-in-out', small = k.small;

  // step 8: a score for the answer
  S[8] = function () {
    var s = '', X = 760, y = function (i) { return 206 + i * 66; }, claim = function (yy, a, o) { return part(t.hl(490 - 394 - 6, yy - 34, 352, 68) + '<rect class="sheet" x="96" y="' + (yy - 28) + '" width="340" height="56" rx="10"/>' + text(122, yy + 8, a), KP(o)); }, m = k.msg(96, 110, ['You can pay up to $10,000 per payment', 'and schedule up to 30 days ahead.']);
    s += part(t.hl(90, 104, m.w + 12, m.h + 12) + m.s, KP({ on: 1, now: ['1@half'], wait: 0 })) + part(text(96, 232, 'Its claims', B), KP({ on: 2, wait: '@claims' })) + claim(280, 'Up to $10,000', { on: 2, now: ['2@claims', '3@dollars'], wait: '@claims' }) + claim(402, 'Up to 30 days ahead', { on: 2, now: ['2@claims', '4@days'], wait: L(2, '@claims') + 250 });
    s += part(k.paper(X, 110, 400, 346, 'The four texts', '#8DA3C4'), KP({ on: 2, wait: '@look' })) + t.TEXTS.map(function (n, i) { return part(t.row(X + 22, y(i), 356, i + 1, n), KP({ on: 2, wait: L(2, '@look') + i * 130 })); }).join('');
    s += part(t.mark(X + 22, y(0), 356, 'ok'), KP({ on: 3, wait: '@text' })) + part(arrow('M448,280 H600 V' + y(0) + ' H' + (X + 2), [X + 14, y(0)], GREEN) + k.tick(410, 280), KP({ on: 3, cls: 'draw keep', wait: '@text' }));
    s += part('<path class="wire dash" d="M448,402 H624" stroke="' + BAD + '" stroke-width="2.4"/>' + k.cross(646, 402), KP({ on: 4, wait: '@none' })) + t.bad(530, 456, 'In no text', { on: 4, wait: '@none' });
    s += k.cells(118, 520, 2, 2, function (i) { return i ? 'bad' : 'ok'; }, { on: 5, wait: '@one', step: 220 }, 42, 52) + part(text(210, 528, '1 of 2 claims has a source', B), KP({ on: 5, wait: '@claims' }));
    s += part(label(0, 584, 'Faithfulness: 1 of 2', null, { left: 96 }), { on: 6, now: ['6@faithfulness'], wait: '@faithfulness' }) + part(text(366, 592, 'The answer is true to its texts'), KP({ on: 6, wait: '@true' })) + part(label(0, 528, 'It sounds right: a guess', null, { left: X }), { on: 7, now: ['7@sounds'], wait: '@wrote' });
    return { s: s };
  };

  // step 9: stones in place of pegs
  S[9] = function () {
    var s = '', X = 780, c = t.at(66, 90), a = t.at(160, -34), g = t.at(-30, -70), st = { ropes: 1, hold: 'stones' };
    s += t.meadow({ on: 1, wait: 0 }) + t.tent('up', { on: 1, off: '3@storm', now: ['1@tent', '3@works'], wait: 0 }, st) + t.tent('lean', { on: 3, now: ['3@storm'], wait: L(3, '@storm') + 100 }, { hold: 'stones' });
    s += t.on('CampBag', -30, -70, { on: 1, now: ['1@bag'], wait: '@bag' }, { open: 1 }, [52, 24]) + part(label(g[0], 560, 'No pegs in the bag', [g[0], g[1] + 8]), { on: 2, now: ['2@pegs'], wait: '@pegs' });
    s += t.on('Figure', 160, -34, { on: 2, now: ['2@builder'], wait: '@builder' }, Object.assign({ flip: 1 }, t.BUILD)) + part(label(620, 610, 'Stones', t.at(112, -51)), { on: 2, off: '3@storm', now: ['2@stones'], wait: '@stones' });
    s += part(k.draw('CampStorm', c[0] - 4, 142, 1.15, { w: 210, h: 160 }), KP({ on: 3, wait: '@storm' }));
    s += k.brain(X + 70, 178, .68, 'n9', { on: 4, now: ['4@model', '5@training'], wait: '@model' }) + part(arrow('M' + (X + 142) + ',178 H' + (X + 196), [X + 208, 178], GREEN), KP({ on: 4, cls: 'draw keep', wait: '@same' })) + part(t.hl(X + 212, 144, 196, 68) + '<rect class="sheet" x="' + (X + 218) + '" y="150" width="184" height="56" rx="12"/>' + text(X + 310, 186, 'Right answer', { a: 'middle' }), KP({ on: 4, now: ['4@same', '7@right'], wait: '@same' }));
    s += part('<rect x="' + X + '" y="296" width="400" height="60" rx="10" fill="none" stroke="' + BAD + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(X + 26, 334, 'The right text is not there', { s: t.badf }), KP({ on: 5, wait: '@text' })) + part(label(0, 394, 'It knows it from its training', null, { left: X }), { on: 5, now: ['5@training'], wait: '@knows' });
    s += part(k.paper(X, 438, 190, 96, '', '#5E9698') + text(X + 26, 494, 'New rule', B), KP({ on: 6, wait: '@rule' })) + t.bad(X + 206, 486, 'An old answer', { on: 6, wait: '@old' });
    s += part(label(0, 584, 'Right answer, bad search', null, { left: X }), { on: 7, now: ['7@search'], wait: '@hide' });
    return { s: s, go: { 4: function (mv) { k.pulse('n9', mv, [L(4, '@model', 0)]); } } };
  };

  // step 10: four cases
  S[10] = function () {
    var s = '', X = [296, 746], Y = [212, 432], W = 430, H = 200, pic = function (i, j) { return k.draw('CampBag', X[i] + 70, Y[j] + 126, 1.02, j ? { open: 1 } : {}) + (j ? k.cross(X[i] + 116, Y[j] + 84) : '<circle cx="' + (X[i] + 116) + '" cy="' + (Y[j] + 84) + '" r="15" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/><g transform="translate(' + (X[i] + 116) + ' ' + (Y[j] + 84) + ') scale(.8)">' + k.tick(-1, 0) + '</g>'); };
    var cell = function (i, j, a, b, c, on, w) { return part('<rect class="hl" x="' + (X[i] - 5) + '" y="' + (Y[j] - 5) + '" width="' + (W + 10) + '" height="' + (H + 10) + '" rx="16"/><rect class="sheet" x="' + X[i] + '" y="' + Y[j] + '" width="' + W + '" height="' + H + '" rx="12"/><rect x="' + (X[i] + 1) + '" y="' + (Y[j] + 1) + '" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="11" fill="' + c + '"/>' + pic(i, j), KP({ on: on, now: [on + w[0]], wait: w[0] })) + part(text(X[i] + 156, Y[j] + 92, a, B) + text(X[i] + 156, Y[j] + 128, b), KP({ on: on, wait: w[1] })); };
    var hd = function (i, st, n, o) { return part(k.draw('CampTent', X[i] + 110, 160, .52, { state: st, ropes: st === 'up' ? 1 : 0 }) + text(X[i] + 206, 168, n, B), KP(o)); };
    s += [0, 1].map(function (j) { return [0, 1].map(function (i) { return part('<rect x="' + X[i] + '" y="' + Y[j] + '" width="' + W + '" height="' + H + '" rx="12" fill="none" stroke="#C3CAD8" stroke-width="1.6" stroke-dasharray="7 6"/>', KP({ on: 1, wait: 0 })); }).join(''); }).join('');
    s += part(text(96, Y[0] + 92, 'Bag good', B) + text(96, Y[0] + 124, 'right texts', { c: 'k' }), KP({ on: 1, wait: '@texts' })) + part(text(96, Y[1] + 92, 'Bag bad', B) + text(96, Y[1] + 124, 'a text is missing', { c: 'k', s: 'font-size:22px' }), KP({ on: 1, wait: L(1, '@texts') + 300 }));
    s += hd(0, 'up', 'Tent good', { on: 1, wait: '@answer' }) + hd(1, 'down', 'Tent bad', { on: 1, wait: L(1, '@answer') + 300 });
    s += cell(1, 0, 'Repair the prompt', 'or a stronger model', '#fff', 2, ['@good', '@repair']) + cell(1, 1, 'Repair the search', 'first', '#fff', 3, ['@bad', '@repair']) + cell(0, 1, 'This was luck', 'Repair the search too', '#fff', 4, ['@bad', '@luck']) + cell(0, 0, 'Keep the question', 'Ask it at each change', '#fff', 5, ['@good', '@keep']);
    s += t.ring(X[1] - 6, Y[1] - 6, W + 12, H + 12, { on: 6, now: ['6@jacks'], wait: 0 }) + part(label(0, Y[1] + 170, 'Jack’s question', null, { left: X[1] + 156 }), { on: 6, now: ['6@jacks'], wait: '@jacks' });
    return { s: s, dy: 6 };
  };

  // step 11: faithful, but wrong
  S[11] = function () {
    var s = '', X = 660, row = function (y, a, b, o) { return part(t.hl(90, y - 6, 452, 112) + '<rect class="sheet" x="96" y="' + y + '" width="440" height="100" rx="10"/>' + text(122, y + 42, a, B) + text(122, y + 76, b), KP(o)); }, q = k.msg(X, 142, ['What is the late fee?'], { right: 1180 }), a = k.msg(X, 214, ['The late fee is $25.']);
    s += part(label(0, 420, 'Check: faithfulness', null, { left: X }), { on: 1, off: '4@faithful', now: ['1@faithfulness'], wait: '@hides' }) + part(text(96, 134, 'The help pages', B), KP({ on: 1, wait: 0 })) + row(160, 'Late payment', 'The late fee is $30.', { on: 2, now: ['2@thirty', '6@fact'], wait: '@thirty' }) + row(288, 'Returned payment', 'A returned payment costs $25.', { on: 2, now: ['2@twenty', '4@number'], wait: '@twenty' });
    s += part(q.s, KP({ on: 3, wait: '@asks' })) + part(t.hl(X - 6, 208, a.w + 12, a.h + 12) + a.s, KP({ on: 3, now: ['3@bot', '4@number'], wait: '@bot' }));
    s += part(arrow('M' + (X + 90) + ',268 V338 H562', [550, 338], GREEN, { a: 180 }), KP({ on: 4, cls: 'draw keep', wait: '@number' })) + t.good(X, 420, 'Faithful: in the texts', { on: 4, wait: '@faithful' }) + t.bad(X, 476, 'Wrong fee', { on: 4, wait: '@wrong' });
    s += part(label(0, 476, 'It answers another question', null, { left: 830 }), { on: 5, now: ['5@different'], wait: '@different' });
    s += part(k.paper(96, 436, 440, 150, 'The fact it must have', '#8E9F66') + text(122, 548, '$30', { s: 'font-size:28px;font-weight:700' }), KP({ on: 6, wait: '@fact' })) + part(arrow('M548,548 H636', [648, 548], NAVY), KP({ on: 6, cls: 'draw keep', wait: '@code' })) + part(k.icon('code', X + 18, 548, 1.1) + text(X + 48, 556, 'Is $30 in the answer?') + k.cross(X + 322, 548), KP({ on: 6, wait: '@look' }));
    s += part(small(96, 624, 'The question and the answer are an example; the fees are from the help pages'), KP({ on: 3, wait: '@asks' }));
    return { s: s };
  };

  // step 12: after the repair
  S[12] = function () {
    var s = '', X = 96, y = function (i) { return 212 + i * 58; }, r = function (i, n, st) { return t.row(X + 22, y(i), 356, i + 1, n, st) + (st === 'ok' ? k.tick(X + 350, y(i)) : ''); }, A = 560, m1 = k.msg(A + 18, 184, ['up to 30 days ahead']), m2 = k.msg(A + 18, 184, ['up to 60 days ahead'], { fill: '#E6EFE6' }), D = 916;
    s += part(k.paper(X, 110, 400, 312, 'The search brought', '#8DA3C4') + r(0, 'Limits', 'ok'), KP({ on: 1, wait: 0 })) + part(r(1, t.TEXTS[1]) + r(2, t.TEXTS[2]) + r(3, t.TEXTS[3]), KP({ on: 1, off: '3@now', wait: 0 }));
    s += part(r(1, 'Scheduling ahead', 'ok'), KP({ on: 3, now: ['3@future'], wait: '@future' })) + part(r(2, t.TEXTS[1]) + r(3, t.TEXTS[2]), KP({ on: 3, wait: L(3, '@now') + 700 })) + t.ring(X + 16, y(1) - 28, 368, 56, { on: 3, now: ['3@place'], wait: 0 });
    s += part(t.lens(X + 36, 484, .8) + text(X + 80, 484, 'Search', B) + text(X + 80, 514, 'repaired', { s: t.okf }), KP({ on: 2, wait: '@search' })) + part(t.lock(X + 234, 482) + text(X + 262, 484, 'Prompt', B) + text(X + 262, 514, 'not touched', { c: 'k' }), KP({ on: 2, wait: '@nobody' }));
    s += part(k.win(A, 110, 290, 312, 'The answer', 'chat'), KP({ on: 1, wait: '@question' })) + part(m1.s, KP({ on: 1, off: '4@sixty', wait: '@question' })) + part(m2.s + k.tick(A + 44, 262) + text(A + 66, 270, 'The right number'), KP({ on: 4, wait: '@sixty' })) + k.brain(A + 145, 334, .5, 'n12', { on: 4, now: ['4@model'], wait: 0 }, 0) + part(arrow('M508,266 H534', [546, 266], NAVY), KP({ on: 4, cls: 'draw keep', wait: '@reads' }));
    s += part(text(D, 140, 'Recall', B), KP({ on: 5, wait: '@recall' })) + k.cells(D + 20, 184, 2, 2, function () { return 'ok'; }, { on: 5, wait: '@two', step: 180 }, 40, 48) + part(label(0, 184, '2 of 2', null, { left: D + 116 }), { on: 5, now: ['5@recall'], wait: '@two' });
    s += part(text(D, 266, 'Faithfulness', B), KP({ on: 5, wait: '@claim' })) + k.cells(D + 20, 310, 2, 2, function () { return 'ok'; }, { on: 5, wait: '@claim', step: 180 }, 40, 48) + part(label(0, 310, '2 of 2', null, { left: D + 116 }), { on: 5, now: ['5@claim'], wait: '@source' });
    s += part(k.paper(A, 460, 620, 124, '', NAVY) + text(A + 26, 508, 'Test set', B) + text(A + 26, 550, 'How far ahead …, and what is the most …?'), KP({ on: 6, wait: '@test' })) + part(label(0, 498, 'It stays', null, { right: A + 600 }), { on: 6, now: ['6@stays'], wait: L(6, '@test') + 100 }) + part(small(96, 624, 'The worked example of the lesson'), KP({ on: 2, wait: '@example' }));
    return { s: s, go: { 4: function (mv) { k.pulse('n12', mv, [L(4, '@reads', 0)]); } } };
  };

  // step 13: a question with no answer. The line lies at three heights
  S[13] = function () {
    var s = '', X = 500, Y0 = 122, Hh = 356, yy = function (v) { return Y0 + 40 + (1 - v) * (Hh - 70); }, R = [.93, .84, .74, .66, .57, .42], W = [.63, .47, .37, .30, .22, .13], m = k.msg(96, 112, ['Will it rain tomorrow?'], { fill: '#DCE5F4' }), M = .52, HI = .8, LO = .26;
    var dot = function (x, v, c) { return '<circle cx="' + x + '" cy="' + yy(v) + '" r="10" fill="' + c + '" stroke="#fff" stroke-width="2"/>'; }, cnt = function (a, l) { return a.filter(function (v) { return v > l; }).length; };
    var num = function (l, o) { return part(text(1078, 552, cnt(R, l) + ' of 6', B), KP(o)) + part(text(1078, 602, (6 - cnt(W, l)) + ' of 6', B), KP(o)); };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y0 + '" width="680" height="' + Hh + '" rx="12"/>' + text(X + 26, Y0 + 34, 'Similar', { c: 'k' }) + arrow('M' + (X + 44) + ',' + (Y0 + Hh - 24) + ' V' + (Y0 + 62), [X + 44, Y0 + 50], '#8DA3C4', { a: -90 }), KP({ on: 1, wait: 0 }));
    s += part(t.hl(90, 106, m.w + 12, m.h + 12) + m.s, KP({ on: 2, now: ['2@weather'], wait: '@weather' })) + part(k.halo(200, 306, 88, 40) + k.draw('CampBag', 200, 300, 2, { open: 1 }) + label(0, 390, 'It must stay empty', null, { left: 96 }), { on: 2, now: ['2@bag'], wait: '@bag' });
    s += part(text(X + 446, Y0 + 34, 'Strange questions', B) + W.map(function (v, i) { return dot(X + 500 + (i % 3) * 44, v, '#C08A77'); }).join(''), KP({ on: 3, wait: '@finds' })) + part(text(X + 200, Y0 + 34, 'Real questions', B) + R.map(function (v, i) { return dot(X + 230 + (i % 3) * 44, v, '#5E9698'); }).join(''), KP({ on: 4, wait: 0 }));
    s += '<g id="ln13">' + part('<path d="M' + (X + 70) + ',' + yy(M) + ' H' + (X + 664) + '" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round"/>' + '<rect x="' + (X + 78) + '" y="' + (yy(M) - 17) + '" width="92" height="34" rx="8" fill="' + NAVY + '"/>' + text(X + 124, yy(M) + 8, 'The line', { a: 'middle', s: 'fill:#fff;font-size:21px' }), KP({ on: 4, wait: '@line', cls: 'keep plain' })) + '</g>';
    s += part(label(0, 446, 'Below the line: not to the model', null, { left: 96 }), { on: 4, now: ['4@model'], wait: '@go' });
    s += t.bad(96, 502, 'Too high: no text', { on: 5, wait: '@high' }) + t.bad(96, 558, 'Too low: weak texts', { on: 6, wait: '@low' });
    s += part(k.hi(X, 544, 680) + text(X + 26, 552, 'Real questions that get a right text') , KP({ on: 5, now: ['7@real'], wait: '@real' })) + part(k.hi(X, 594, 680) + text(X + 26, 602, 'Strange questions that get no text'), KP({ on: 5, now: ['7@strange'], wait: L(5, '@real') + 200 }));
    s += num(HI, { on: 5, off: '6@low', wait: '@real' }) + num(LO, { on: 6, off: '7@count', wait: L(6, '@low') + 300 }) + num(M, { on: 7, wait: L(7, '@count') + 300 }) + part(small(96, 628, 'Example numbers') + small(X + 70, Y0 + Hh - 12, 'A dot is the best text of a question'), KP({ on: 3, wait: '@finds' }));
    var P = { m: [0, 0], h: [0, yy(HI) - yy(M)], l: [0, yy(LO) - yy(M)] }, go = {}, stay = function () { k.fly('ln13', false, [[0, P.m, 1]]); }, mv = function (a, b, n, w) { return function (moving) { var z = L(n, w); k.fly('ln13', moving, [[0, a, 1], [z, a, 1, IO], [z + 900, b, 1]]); }; };
    go[0] = go[1] = go[2] = go[3] = go[4] = stay; go[5] = mv(P.m, P.h, 5, '@line'); go[6] = mv(P.h, P.l, 6, '@low'); go[7] = mv(P.l, P.m, 7, '@count');
    return { s: s, go: go };
  };

  // step 14: try it
  S[14] = function () {
    var s = '', X = 470, W = 720, C = [X + 26, X + 250, X + 408, X + 530, X + 622], y = function (i) { return 222 + i * 54; }, bar = function (x, yy, w) { return '<rect x="' + x + '" y="' + (yy - 8) + '" width="' + w + '" height="16" rx="8" fill="#E3E7EF"/>'; }, bag = [1, 0, 1, 1, 0, 1], ten = [1, 0, 1, 0, 0, 1], mk = function (x, yy, ok) { return ok ? k.tick(x, yy) : k.xmark(x, yy); };
    s += part(k.halo(252, 320, 160, 76) + k.draw('CampTent', 252, 300, 1.2, { ropes: 1 }), KP({ on: 1, wait: 0 }));
    s += part(k.paper(X, 110, W, 440, '', NAVY) + text(C[0], 160, '20 questions', B) + '<path class="rule" d="M' + (X + 26) + ',182 H' + (X + W - 26) + '"/>', KP({ on: 1, wait: 0 })) + [0, 1, 2, 3, 4, 5].map(function (i) { return part(i ? bar(C[0], y(i), [0, 170, 150, 180, 140, 164][i]) : text(C[0], y(0) + 8, 'How far ahead?'), KP({ on: 1, wait: L(1, '@questions') + i * 110 })); }).join('');
    s += part(text(C[1], 160, 'Texts', B), KP({ on: 2, wait: '@texts' })) + part(text(C[2], 160, 'Fact', B), KP({ on: 2, wait: '@fact' })) + [0, 1, 2, 3, 4, 5].map(function (i) { return part(i ? bar(C[1], y(i), [0, 110, 130, 100, 124, 112][i]) : text(C[1], y(0) + 8, 'Scheduling'), KP({ on: 2, wait: L(2, '@texts') + i * 90 })) + part(i ? bar(C[2], y(i), 74) : text(C[2], y(0) + 8, '60 days'), KP({ on: 2, wait: L(2, '@fact') + i * 90 })); }).join('');
    s += part('<rect class="hl" x="' + (C[3] - 14) + '" y="126" width="76" height="410" rx="10"/>' + text(C[3] + 24, 160, 'Bag', { a: 'middle', s: 'font-weight:650' }), KP({ on: 3, now: ['3@search', '5@begin', '6@bag'], wait: '@search' })) + bag.map(function (v, i) { return part(mk(C[3] + 24, y(i), v), KP({ on: 3, wait: L(3, '@count') + i * 120 })); }).join('');
    s += part('<rect class="hl" x="' + (C[4] - 14) + '" y="126" width="76" height="410" rx="10"/>' + text(C[4] + 24, 160, 'Tent', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, now: ['4@bot'], wait: '@bot' })) + ten.map(function (v, i) { return part(mk(C[4] + 24, y(i), v), KP({ on: 4, wait: L(4, '@check') + i * 120 })); }).join('');
    s += part(label(0, 592, 'Begin with the search', null, { right: X + W }), { on: 5, now: ['5@begin'], wait: '@begin' }) + part(small(X, 600, 'Example results'), KP({ on: 3, wait: '@count' }));
    s += k.solid(k.draw('CampBag', 300, 520, 1.5, { open: 1 }), { on: 6, now: ['6@bag'], wait: '@bag' }, k.halo(300, 524, 68, 32)) + k.person('Jack', 176, 540, 1.42, { on: 6, now: ['6@look'], wait: '@look' }) + part(label(320, 576, 'First the bag'), { on: 6, now: ['6@bag'], wait: '@bag' });
    return { s: s };
  };
})();
