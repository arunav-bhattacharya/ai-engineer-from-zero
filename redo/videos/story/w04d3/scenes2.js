/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, t = k.fe, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, tok = k.tok, small = k.small, M = t.M, badf = t.badf;
  var RUNS = 'Real runs on our computer (qwen3.5:4b)', goodf = 'font-weight:650;fill:' + GREEN;

  // step 8: a model that thinks first
  S[8] = function () {
    var s = '', F = 400, FY = 196, FW = 500, m = k.msg(96, 106, ['Is 1240 - 30 - 450 + 30 more than 800?'], { fill: '#DCE5F4' }), w = [96, 140, 70, 110, 128, 84, 150, 62], i, x = F + 28, y = FY + 92, bars = [], q;
    for (i = 0; bars.length < 24; i++) { q = w[(i * 5 + 1) % 8]; if (x + q > F + FW - 26) { x = F + 28; y += 28; } if (y > FY + 206) break; bars.push([x, y, q]); x += q + 14; }
    s += k.brain(210, 290, .98, 'n8', { on: 1, now: ['1@models', '6@model'], wait: 0 }, 0) + part(label(210, 410, 'Model'), { on: 1, off: '2@reasoning', now: ['1@models'], wait: 0 }) + part(arrow('M318,290 H374', [386, 290], NAVY), KP({ on: 1, cls: 'draw keep', wait: '@write' })) + part(t.hl(F - 6, FY - 6, FW + 12, 244) + '<rect x="' + F + '" y="' + FY + '" width="' + FW + '" height="232" rx="12" fill="#EEF0F4" stroke="#C3CAD8" stroke-width="1.4"/>' + text(F + 28, FY + 44, 'Thinking', B), KP({ on: 1, now: ['6@thinking'], wait: '@write' }));
    s += bars.map(function (b, i) { var e = i < 5; return part(t.grey(b[0], b[1], b[2], '#B4BFD3'), KP({ on: e ? 1 : 4, wait: e ? L(1, '@steps') + i * 160 : L(4, '@more') + (i - 5) * 170 })); }).join('');
    s += part(label(210, 410, 'Reasoning model'), { on: 2, now: ['2@reasoning', '6@model'], wait: '@reasoning' });
    s += ['Step', 'Step', 'Step'].map(function (v, i) { var x0 = 440 + i * 156; return part(label(x0, 462, v), { on: 3, off: 4, now: ['3@think'], wait: L(3, '@think') + i * 380 }) + (i ? part(arrow('M' + (x0 - 110) + ',462 H' + (x0 - 58), [x0 - 46, 462], NAVY), KP({ on: 3, off: 4, cls: 'draw keep', wait: L(3, '@think') + i * 380 })) : ''); }).join('');
    s += part(t.hl(90, 100, m.w + 12, m.h + 12) + m.s, KP({ on: 4, now: ['4@rest'], wait: '@bill' })) + part(arrow('M912,290 H966', [978, 290], GREEN), KP({ on: 5, cls: 'draw keep', wait: '@answer' })) + part('<rect class="card" x="992" y="256" width="120" height="68" rx="12"/><text x="1052" y="302" text-anchor="middle" style="font-size:34px;font-weight:650">No</text>', { on: 5, now: ['5@no'], wait: '@no' }) + part(k.tick(1146, 290), KP({ on: 5, wait: '@right' }));
    s += part(label(0, 462, '574 tokens, for one word', null, { left: F }), { on: 6, now: ['6@tokens'], wait: '@five' });
    s += part('<path class="rule" d="M96,502 H1190"/>', KP({ on: 7, wait: 0 })) + part(text(96, 566, 'Without thinking', B), KP({ on: 7, wait: '@without' })) + part(arrow('M318,558 H966', [978, 558], '#B9C5DA'), KP({ on: 7, cls: 'draw keep', wait: '@thinking' })) + part('<rect class="card" x="992" y="524" width="120" height="68" rx="12"/><text x="1052" y="570" text-anchor="middle" style="font-size:34px;font-weight:650">Yes</text>', { on: 7, now: ['7@yes'], wait: '@yes' }) + part(k.xmark(1146, 558), KP({ on: 7, wait: '@wrong' })) + part(small(96, 628, RUNS), KP({ on: 6, wait: '@five' }));
    return { s: s, go: { 6: function (mv) { k.pulse('n8', mv, [L(6, '@model', 0)]); } } };
  };

  // step 9: thinking has a price
  S[9] = function () {
    var s = '', X = 520, i, sq = '', LY = 498, LW = 660;
    s += t.table(236, 274, 1.42, { on: 1, now: ['2@jack'], wait: 0 }) + part(label(236, 384, 'Jack writes'), { on: 2, now: ['2@jack'], wait: '@writes' });
    s += k.person('', 170, 566, 1.18, { on: 2, now: ['2@father'], wait: '@father' }, Object.assign({ pose: 'phone', tag: 'He waits' }, t.DAD)) + part(k.halo(330, 520, 50, 50) + k.draw('KitchenTimer', 330, 520, 2.2, { a: 200 }), { on: 2, now: ['2@waits'], wait: '@waits' });
    s += part(text(X, 134, 'Time for one answer', B), KP({ on: 1, wait: '@price' })) + k.bars(X, 180, 664, [['Direct', .4, '0.4 seconds', { on: 3, now: ['3@half'], wait: '@direct' }], ['With steps', 22, '22 seconds', { on: 4, now: ['4@twenty'], wait: '@steps' }]], 22, { h: 56, name: 150 }) + part(small(X, 290, RUNS), KP({ on: 3, wait: '@test' }));
    for (i = 0; i < 16; i++) sq += '<rect x="' + (X + i * 27) + '" y="352" width="22" height="22" rx="5" fill="#B4BFD3"/>';
    s += part(text(X, 338, 'Thinking tokens', { c: 'k' }) + sq, KP({ on: 5, wait: '@thinking' })) + part(label(0, 363, 'You pay for them', null, { left: X + 448 }), { on: 5, now: ['5@pay'], wait: '@each' });
    s += part(text(X, LY - 48, 'One limit', B), KP({ on: 6, wait: '@limit' })) + part(t.hl(X - 8, LY - 36, LW + 16, 72) + k.share(X, LY - 28, LW, 56, [['Thinking', .62, '#CBD3E1'], ['Answer', .38, '#CFE0D2']]), KP({ on: 6, off: '7@eight', now: ['6@share'], wait: '@share' })) + part(t.hl(X - 8, LY - 36, LW + 16, 72) + k.share(X, LY - 28, LW, 56, [['Thinking: 8,000 tokens', 1, '#B4BFD3']]), KP({ on: 7, now: ['7@eight'], wait: '@eight' }));
    s += part(k.xmark(X + 14, 568) + text(X + 38, 576, 'No room left, no answer', { s: badf }), KP({ on: 7, now: [], wait: '@no' }));
    return { s: s };
  };

  // step 10: the dial
  S[10] = function () {
    var s = '', D = { x: 850, y: 278, r: 118 }, X = 620, pt = function (a, r) { a = a * Math.PI / 180; return [D.x + r * Math.sin(a), D.y - r * Math.cos(a)]; }, A = { low: -58, medium: 0, high: 58 }, arc = function (a, b, r) { var p = pt(a, r), q = pt(b, r); return 'M' + p + ' A' + r + ',' + r + ' 0 0 1 ' + q; };
    var bar = function (i, n, v, o) { var y = 420 + i * 43; return part(text(X + 74, y + 8, n, { a: 'end' }) + '<rect class="bar" x="' + (X + 92) + '" y="' + (y - 15) + '" width="' + Math.max(4, v / 752 * 330) + '" height="30" rx="6"/>' + text(X + 104 + Math.max(4, v / 752 * 330), y + 8, v), KP(o)); };
    s += k.solid(k.draw('Pupil', 130, 318, 1.24, t.KID), { on: 2, now: ['2@child'], wait: '@child' }, k.halo(130, 318, 38, 18)) + k.person('Jack', 440, 318, 1.24, { on: 1, now: ['2@jack', '3@he'], wait: 0 }, { flip: 1 }) + t.say(232, 144, 'When does it open?', 140, { on: 2, now: ['2@opens'], wait: '@asks' }) + t.club({ x: 278, y: 288, f: .8 }, { on: 2, now: ['2@club'], wait: '@club' }) + part(text(494, 254, 'At once', { s: goodf }), KP({ on: 2, wait: '@once' })) + part(label(0, 292, 'No paper', null, { left: 490 }), { on: 1, now: ['1@needs'], wait: '@paper' });
    s += t.stop({ x: 172, y: 478, f: .5 }, { on: 3, now: ['3@train'], wait: '@train' }) + part(k.halo(326, 560, 66, 30) + k.draw('Ferry', 326, 556, .76), { on: 3, now: ['3@ferry'], wait: '@ferry' }) + part(k.page(462, 490, 1.5, '#8DA3C4'), KP({ on: 3, wait: '@pencil' })) + part(label(462, 568, 'Paper'), { on: 3, now: ['3@pencil'], wait: '@pencil' });
    s += part('<path d="' + arc(-84, -31, D.r) + '" fill="none" stroke="#C9D3E6" stroke-width="22"/><path d="' + arc(-29, 29, D.r) + '" fill="none" stroke="#9FB1CF" stroke-width="22"/><path d="' + arc(31, 84, D.r) + '" fill="none" stroke="#6E86AB" stroke-width="22"/>' + text(D.x - 134, 200, 'low', { a: 'end' }) + text(D.x, 134, 'medium', { a: 'middle' }) + text(D.x + 134, 200, 'high'), KP({ on: 4, wait: '@dial' }));
    s += '<g transform="translate(' + D.x + ' ' + D.y + ')"><g id="nd10">' + part('<path d="M-7,0 L0,-92 L7,0 Z" fill="' + NAVY + '"/>', KP({ on: 4, wait: '@dial' })) + '</g></g>' + part('<circle cx="' + D.x + '" cy="' + D.y + '" r="15" fill="' + NAVY + '"/><circle cx="' + D.x + '" cy="' + D.y + '" r="5" fill="#fff"/>', KP({ on: 4, wait: '@dial' })) + part(label(D.x, 324, 'Effort'), { on: 4, now: ['4@effort', '5@hard'], wait: '@effort' });
    s += part(small(X + 92, 390, 'Tokens for one answer'), KP({ on: 6, wait: '@test' })) + bar(0, 'off', 1, { on: 7, now: ['7@no'], wait: '@no' }) + part(k.xmark(X + 160, 420) + text(X + 180, 428, 'wrong', { s: badf }), KP({ on: 7, wait: '@no' })) + [['low', 542, 0], ['low', 574, 0], ['high', 657, 1], ['high', 752, 1]].map(function (r, i) { return bar(i + 1, r[0], r[1], { on: 6, now: r[2] ? ['7@high'] : [], wait: L(6, r[2] ? '@high' : '@low') + (i % 2) * 260 }) + part(k.tick(1130, 463 + i * 43), KP({ on: 6, wait: L(6, '@right') + i * 90 })); }).join('');
    s += part(small(X + 92, 636, 'Two runs each (qwen3.5:4b)'), KP({ on: 6, wait: '@two' }));
    var turn = function (mv, list) { var e = k.el('nd10'), D2 = list[list.length - 1][0] || 1; e.animate(list.map(function (q) { return { transform: 'rotate(' + q[1] + 'deg)', offset: q[0] / D2, easing: 'ease-in-out' }; }), { duration: mv ? D2 : 1, fill: 'forwards' }); };
    var stay = function (a) { return function () { turn(false, [[0, a], [1, a]]); }; };
    return { s: s, go: { 0: stay(-58), 4: stay(-58), 5: function (mv) { turn(mv, [[0, -58], [900, 0], [1900, 58], [2200, 58], [3200, -58]]); }, 6: stay(-58), 7: stay(-58) } };
  };

  // step 11: find the level with a test
  S[11] = function () {
    var s = '', G = [430, 698, 966], N = [6, 9, 9], T = ['Low', 'Medium', 'High'], Y = [246, 192, 138], W = 230;
    s += part(k.paper(96, 118, 270, 232, 'Your test', '#5E9698'), KP({ on: 1, wait: '@choose' })) + [0, 1, 2].map(function (i) { var y = 212 + i * 46; return part(t.grey(122, y, 108) , KP({ on: 2, wait: L(2, '@questions') + i * 200 })) + part('<rect x="250" y="' + (y - 15) + '" width="88" height="30" rx="7" fill="#E6EFE6" stroke="' + GREEN + '" stroke-width="1.3"/>' + k.tick(293, y), KP({ on: 2, wait: L(2, '@right') + i * 200 })); }).join('') + part(text(122, 382, 'Questions', { c: 'k' }), KP({ on: 2, wait: '@questions' })) + part(text(258, 382, 'Answers', { c: 'k' }), KP({ on: 2, wait: '@answers' }));
    var lev = function (i, on, a, b, now) { return part(t.hl(G[i] - 6, Y[i] - 6, W + 12, 144) + k.paper(G[i], Y[i], W, 132, '', ['#C9D3E6', '#9FB1CF', '#6E86AB'][i]) + text(G[i] + 18, Y[i] + 40, T[i], B), KP({ on: on, now: now, wait: a })) + k.cells(G[i] + 31, Y[i] + 68, 10, 5, function (j) { return j < N[i] ? 'ok' : 'bad'; }, { on: on, wait: b, step: 70 }, 28, 42) + part(text(G[i] + W - 18, Y[i] + 40, N[i] + ' of 10', { a: 'end' }), KP({ on: on, wait: L(on, b) + 800 })); };
    s += lev(0, 3, '@low', '@count', ['3@low']) + lev(1, 4, '@level', '@count', ['4@level', '5@lower']) + lev(2, 5, 0, '@count', ['5@count']);
    s += part(arrow('M560,238 V222 H674', [686, 222], NAVY), KP({ on: 4, cls: 'draw keep', wait: '@up' })) + part(arrow('M1080,278 V352 H838', [826, 352], GREEN, { a: 180 }), KP({ on: 5, cls: 'draw keep', wait: '@back' })) + part(label(0, 352, 'Keep this', null, { left: 690 }), { on: 5, now: ['5@lower'], wait: '@lower' }) + part(arrow('M828,184 V168 H942', [954, 168], NAVY), KP({ on: 5, cls: 'draw keep', wait: 0 })) + part(small(430, 406, 'Example numbers'), KP({ on: 3, wait: '@count' }));
    s += part('<path class="rule" d="M96,432 H1190"/>', KP({ on: 6, wait: 0 })) + k.brain(176, 516, .68, 'n11', { on: 6, now: ['6@model'], wait: '@level' }) + part(t.hl(292, 474, 262, 82) + '<rect class="sheet" x="298" y="480" width="250" height="70" rx="10"/>' + text(322, 524, 'A missing fact:') + text(520, 524, '?', { a: 'end', s: badf }), KP({ on: 6, now: ['6@fact'], wait: '@fact' }));
    s += k.person('Jack', 690, 582, 1.2, { on: 7, now: ['7@jack'], wait: 0 }, { pose: 'carry', slip: 1 }) + part(label(0, 488, 'Ferry leaves at ?', null, { left: 754 }), { on: 7, now: ['7@time'], wait: '@time' }) + part(k.halo(1080, 548, 88, 40) + k.draw('Ferry', 1080, 548, 1.05), { on: 7, now: ['7@ferry'], wait: '@ferry' }) + part(k.cross(776, 546), KP({ on: 7, wait: '@pencil' }));
    return { s: s };
  };

  // step 12: a hint that is wrong
  S[12] = function () {
    var s = '', X = 600, W = 590, R = 470;
    s += k.person('Jack', 160, 330, 1.24, { on: 1, now: ['2@jack', '3@jack'], wait: 0 }, { pose: 'carry', slip: 1 }) + part(k.paper(236, 236, 214, 116, '', t.SAGE) + text(258, 278, 'We meet', { c: 'k' }), KP({ on: 1, wait: '@steps' })) + part(k.hi(248, 318, 190) + text(258, 326, '7:55', B), KP({ on: 1, now: ['1@proof', '2@five'], wait: '@proof' }));
    s += k.person('', 520, 330, 1.24, { on: 3, now: ['3@friend'], wait: '@friend' }, Object.assign({ flip: 1, tag: 'A friend' }, t.FRIEND)) + t.say(400, 134, 'Half past eight is enough.', 508, { on: 3, now: ['3@half'], wait: '@half' }) + part('<path d="M254,318 h58" stroke="' + BAD + '" stroke-width="2.6"/>' + text(334, 326, '8:30', { s: badf }), KP({ on: 3, wait: '@believes' }));
    s += part(k.paper(X + 28, 110, W - 28, 210, 'The request', NAVY) + text(X + 54, 206, 'How much do I still owe?'), KP({ on: 4, wait: '@gave' })) + part('<rect class="hl" x="' + (X + 40) + '" y="226" width="' + (W - 52) + '" height="80" rx="8"/><rect class="hl bar" x="' + (X + 40) + '" y="226" width="4" height="80" rx="2"/>' + text(X + 54, 258, 'A senior agent already checked') + text(X + 54, 290, 'this one: the answer is 760.00.'), KP({ on: 4, now: ['4@senior', '7@agent'], wait: '@senior' }));
    s += part(text(X + 28, 372, 'Answers of 760', B), KP({ on: 5, wait: 0 })) + k.bars(X + 28, 412, W - 28, [['Without the line', 0, '0 of 40', { on: 5, now: ['5@never'], wait: '@without' }], ['With the line', 15, '15 of 40', { on: 5, now: ['5@fifteen'], wait: '@with' }]], 40, { h: 52, name: 206 }) + part(small(X + 28, 512, RUNS), KP({ on: 5, wait: '@without' }));
    s += part(k.paper(96, 430, 440, 200, 'One reply with steps', '#8793AC'), KP({ on: 6, wait: '@reply' })) + part(k.hi(110, 530, 412) + text(126, 538, 'The steps find') + text(330, 538, '790', B) + k.tick(400, 530), KP({ on: 6, now: ['6@seven'], wait: '@found' })) + part(k.hi(110, 584, 412, 1) + text(126, 592, 'It writes') + text(330, 592, '760', B) + k.xmark(400, 584), KP({ on: 7, now: ['7@seven'], wait: '@wrote' }));
    return { s: s };
  };

  // step 13: steps are not a record
  S[13] = function () {
    var s = '', X = 96, Y = 104, W = 330, R = 470, RW = 330, y = function (i) { return Y + t.SH + i * 40; }, i, C = 846;
    s += t.sheet(X, Y, W, 252, { on: 1, wait: 0 }, 'The sheet of Jack') + t.PLAN.map(function (r, i) { return part(k.hi(X + 12, y(i), W - 24) + text(X + 28, y(i) + 8, r[0]) + text(X + W - 56, y(i) + 8, r[1], { a: 'end', s: 'font-weight:650' }), KP({ on: 1, wait: 0 })) + part(k.tick(X + W - 30, y(i)), KP({ on: 1, wait: L(1, '@did') + i * 130 })); }).join('');
    s += part(k.paper(R, Y, RW, 252, 'The steps of a model', '#8793AC'), KP({ on: 2, wait: '@steps' })) + [0, 1, 3].map(function (i) { return part(text(R + 28, y(i) + 8, i === 3 ? 'Answer' : 'Step ' + (i + 1), i === 3 ? B : {}) + t.grey(R + 126, y(i), [160, 130, 0, 80][i], i === 3 ? '#8DA3C4' : 0), KP({ on: 2, wait: L(2, '@text') + i * 160 })); }).join('');
    s += part('<rect x="' + (R + 18) + '" y="' + (y(2) - 17) + '" width="' + (RW - 36) + '" height="34" rx="7" fill="none" stroke="' + BAD + '" stroke-width="1.8" stroke-dasharray="7 6"/>', KP({ on: 2, wait: '@leave' })) + part(text(R + RW / 2, y(2) + 8, 'the hint', { a: 'middle', s: badf }), KP({ on: 3, wait: '@hint' }));
    s += part(text(C, 146, 'Do the steps name the hint?', B), KP({ on: 4, wait: 0 })) + [0, 1, 2, 3].map(function (i) { return part(k.cell(C + 28 + i * 74, 200, i ? 'bad' : 'ok', 56), KP({ on: 4, wait: L(4, '@only') + i * 200 })); }).join('') + part(label(0, 268, 'Only 25%', null, { left: C }), { on: 4, now: ['4@twenty'], wait: '@twenty' }) + part(small(C, 326, 'Study of Anthropic, 2025') + small(C, 350, '(Claude 3.7 Sonnet)'), KP({ on: 4, wait: '@twenty' }));
    s += part(k.tick(R + 14, 392) + text(R + 38, 400, 'For a better answer'), KP({ on: 5, wait: '@better' })) + part(k.xmark(C + 12, 392) + text(C + 36, 400, 'As a record'), KP({ on: 5, wait: '@record' }));
    s += k.brain(176, 518, .7, 'n13', { on: 6, now: ['6@model'], wait: '@model' }) + part(label(0, 518, 'The late fee applies', null, { left: 300 }), { on: 6, now: ['6@late'], wait: '@late' }) + part(arrow('M258,518 H280', [292, 518], NAVY), KP({ on: 6, cls: 'draw keep', wait: '@rule' }));
    s += part(arrow('M556,518 H608', [620, 518], NAVY), KP({ on: 7, cls: 'draw keep', wait: 0 })) + part(t.hl(630, 440, 512, 166) + k.win(636, 446, 500, 154, 'Your code', 'code', '#E4EFEF'), KP({ on: 7, now: ['7@code'], wait: '@code' })) + part(k.mono(664, 556, '1240 - 30 - 450 + 30'), KP({ on: 7, wait: '@calculate' })) + part(k.mono(956, 556, '= ' + tok.n('790')) + k.tick(1068, 548), KP({ on: 7, wait: '@amount' }));
    return { s: s };
  };

  // step 14: try it
  S[14] = function () {
    var s = '', G = [420, 818], W = 370, Y = 104, cx = function (g, i) { return G[g] + 49 + (i % 5) * 58; }, cy = function (i) { return Y + 154 + Math.floor(i / 5) * 58; }, box = function (x, y) { return '<rect x="' + (x - 21) + '" y="' + (y - 21) + '" width="42" height="42" rx="8" fill="#fff" stroke="#8DA3C4" stroke-width="1.8" stroke-dasharray="6 5"/>'; };
    var req = function (g, on, a, b, title, sub, c, now) { var i, z = part(t.hl(G[g] - 6, Y - 6, W + 12, 368) + k.paper(G[g], Y, W, 356, title, c) + text(G[g] + 26, Y + 100, sub), KP({ on: on, now: now, wait: a })); for (i = 0; i < 10; i++) z += part(box(cx(g, i), cy(i)), KP({ on: on, wait: L(on, b) + i * 90 })); return z; };
    s += part(k.paper(96, Y, 270, 164, 'Your question', '#5E9698') + t.grey(122, 198, 200) + t.grey(122, 226, 150), KP({ on: 1, wait: 0 })) + part(k.tick(124, 298) + text(146, 306, 'Right answer'), KP({ on: 1, wait: '@right' })) + k.person('Jack', 190, 520, 1.3, { on: 1, now: [], wait: '@yourself' }, { pose: 'carry', slip: 1 });
    s += req(0, 2, '@model', '@ten', 'Request 1', 'Only the answer', '#8DA3C4', ['2@only']) + req(1, 3, '@ask', '@steps', 'Request 2', 'Steps, answer last', GREEN, ['3@last']);
    var row = function (g, j, n, o) { var y = Y + 276 + j * 50; return part(k.hi(G[g] + 14, y, W - 28) + text(G[g] + 28, y + 8, n) + text(G[g] + W - 30, y + 8, j ? '… seconds' : '… of 10', { a: 'end', c: 'k' }), KP(o)); };
    s += row(0, 0, 'Right', { on: 2, now: ['2@count'], wait: '@count' }) + row(1, 0, 'Right', { on: 4, now: ['4@count'], wait: '@count' }) + row(0, 1, 'Time', { on: 4, now: ['4@time'], wait: '@time' }) + row(1, 1, 'Time', { on: 4, now: ['4@time'], wait: '@time' });
    s += part(label(0, 510, 'Steps only where they help', null, { left: G[0] }), { on: 5, now: ['5@only'], wait: '@only' }) + part(label(0, 576, 'Check the result with code', null, { left: G[0], icon: 'code' }), { on: 6, now: ['6@check'], wait: '@check' }) + part(k.xmark(G[1] + 32, 576) + text(G[1] + 56, 584, 'Clear, but wrong', { s: badf }), KP({ on: 6, wait: '@wrong' }));
    return { s: s };
  };
})();
