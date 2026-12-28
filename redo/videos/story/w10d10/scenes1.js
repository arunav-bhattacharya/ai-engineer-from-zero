/* Steps 2 to 8: the dashboard, the cook, what each part means, how to ask, what people do, several signals, the next message */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.w3, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  // step 2: one vote for thirteen answers
  S[2] = function () {
    var s = '', X = 262, W = 922, html = '', list = [], at = function (i) { return { x: X + 46 + i * 69, y: 402, z: 0, rx: -14, ry: -3 }; };
    s += w.who('Emma', 158, 440, 1.6, { on: 0, now: ['1@emma', '2@she'] }) + part(k.paper(X, 104, W, 104, 'The dashboard: thumbs up', NAVY), KP({ on: 0, now: ['1@number'] })) + w.txt(X + 26, 193, 'Day 1', { on: 1, wait: '@one' }) + w.txt(X + W - 26, 193, '61%', { on: 1, now: ['1@share'], wait: '@share' }, { a: 'end', s: w.bold });
    s += [['1,783 answers', 'In one week', 4, '@eighteen'], ['138 votes', 'Thumbs up or down', 4, '@hundred'], ['8% coverage', 'Answers with a vote', 5, '@coverage']].map(function (q, i) { return t.duo(X + i * 313, 232, 296, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, i === 2 ? BAD : EDGE); }).join('') + w.note(X, 612, 'Practice logs, made up: feedback/make_fake_logs.py', { on: 2, wait: '@practice' });
    for (var i = 0; i < 13; i++) (function (i) { var q = at(i); html += v.solid('g2t' + i, i ? '' : '+1', 58, 70, i ? t.ICE : 'blue', { d: 44, fs: 27, r: 13 }); list.push({ id: 'g2t' + i, at: function (n) { return n > 5 && q; }, m: { 6: function () { return v.drop(q, i ? L(6, '@twelve', 0) + i * 90 : L(6, '@vote', 0), 520, 36); } } }); })(i);
    s += w.term(X, 215, W, 128, 'events.jsonl', { on: 3, off: 4, now: [], wait: '@same' }) + w.cmd(X + 12, 283, W - 24, '{"trace_id": "e2ad126ddd62", "event": "regen"}', { on: 3, off: 4, wait: '@form' }) + w.cmd(X + 12, 317, W - 24, '{"trace_id": "e2ad126ddd62", "event": "stop"}', { on: 3, off: 4, wait: '@logs' });
    // the logs of one week stand in the free place until the thirteen answers come
    var LG = { x: 723, y: 440, z: 0, rx: -14, ry: -5 }; html += v.shade('g2g', 480, 60, .1) + v.solid('g2l', k.signed('log', '<span>Practice logs,<br>one week</span>', 52), 340, 130, 'sand', { d: 76, fs: 32, r: 22 }); list.push({ id: 'g2g', at: function (n) { return n > 1 && n < 6 && { x: 723, y: 540, z: -200 }; } }, { id: 'g2l', at: function (n) { return n > 1 && n < 6 && LG; }, m: { 2: function () { return v.drop(LG, L(2, '@logs', 0), 640, 90); }, 3: function () { return hop(LG, L(3, '@form', 0)); }, 6: function () { return t.goes(LG, 0); } } });
    s += v.scene(html, { on: 0 }, 'g2', [2600, '60% 50%']) + t.duo(X, 480, W, 'One vote for thirteen answers', 'The others say nothing on the dashboard', { on: 6, now: ['6@twelve', '6@nothing'], wait: '@twelve' }, NAVY, 0, { on: 6, wait: '@nothing' });
    return { s: s, go: t.act(6, list) };
  };

  // step 3: the cook, one time
  S[3] = function () {
    var s = f.room('Kitchen', { on: 0 }), X = 690, W = 494;
    s += f.thing('Cook', -20, 16, 0, { on: 0, now: ['1@cook', '4@cook', '6@cook'] }, f.COOK, 26, 13) + f.thing('CookCounter', -8, -24, 0, { on: 0 }, {}, 60, 30) + part(label(336, 600, 'Cook'), { on: 0, now: ['1@cook', '4@cook'] });
    [[-40, 0], [-10, 1], [20, .5]].forEach(function (q, i) { s += f.thing('PlateBack', q[0], -24, 40, { on: 4, now: ['4@plate'], wait: L(4, '@plate') + i * 260 }, { left: q[1] }, 18, 9); });
    s += part(k.paper(X, 104, W, 168, 'The comment cards', NAVY), KP({ on: 2, now: ['2@card'], wait: 0 })) + w.txt(X + 26, 200, 'Almost nobody writes on it', { on: 2, now: ['2@nobody'], wait: '@almost' }) + w.txt(X + 26, 244, 'Only the very happy, the very angry', { on: 3, now: ['3@happy', '3@angry'], wait: '@happy' });
    s += [0, 1, 2].map(function (i) { var x = 790 + i * 148; return part(k.draw('CafeTable', x, 440, 2) + '<path d="M' + (x - 26) + ',385 l26,-13 l26,13 l-26,13 Z" fill="#fff" stroke="#8792A8" stroke-width="1.4" stroke-linejoin="round"/><path d="M' + (x - 13) + ',385 l15,-7.500 M' + (x - 5) + ',389 l15,-7.500" stroke="#A9B2C4" stroke-width="1.8" stroke-linecap="round"/>', KP({ on: 2, off: 4, wait: L(2, '@table', 0) + i * 140 })); }).join('') + part(label(938, 484, 'A comment card on each table'), { on: 2, off: 4, now: ['2@card'], wait: '@card' });
    s += part(k.paper(X, 294, W, 216, 'The plates that come back', '#B98D5E'), KP({ on: 4, now: ['4@plate'], wait: '@each' }));
    [['Empty', 'A good sign', 0, 5, '@empty', '@good', w.G.s], ['Full', 'A bad sign', 1, 5, '@full', '@bad', w.BAD.s]].forEach(function (q, i) { var y = 398 + i * 74; s += part(k.draw('PlateBack', X + 70, y, 2.3, { left: q[2] }) + text(X + 150, y + 8, q[0], B), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + w.txt(X + W - 26, y + 8, q[1], { on: q[3], wait: q[5] }, { a: 'end', s: q[6] }); });
    s += t.duo(X, 530, W, 'One plate can mislead', 'So the cook looks at many plates', { on: 6, now: ['6@mislead'], wait: '@mislead' }, EDGE, 0, { on: 6, wait: '@many' });
    return { s: s };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the restaurant', B) + text(C2, Y + 36, 'In your app', B), KP({ on: 0 }));
    [['The comment card', 'The vote', 'Two thumbs under an answer', 1, '@comment', '@vote', '@thumbs'], ['The plates', 'The signals', 'Things that people do after an answer', 2, '@plates', '@signals', '@people'], ['The dish', 'One answer', 'Your bot made it', 3, '@dish', '@answer', '@bot'], ['The cook', 'You', 'Each answer has a record of its steps', 4, '@cook', '@you', '@record']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="390" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 42) + '" width="520" height="84" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 27, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: the right moment for a vote
  S[5] = function () {
    var s = '', X = 400, W = 784;
    s += w.phone(110, 104, 246, { on: 0, now: [] }, { name: 'Help bot' }) + w.chat(110, 104, 246, [{ me: 1, t: 'How much is the late fee?', o: { on: 1, wait: '@vote' } }, { t: 'The late fee is $30.', o: { on: 4, wait: 0 } }]) + w.chat(110, 104, 246, [{ t: 'The late …', o: { on: 3, off: 4, wait: '@answer' } }], { at: 186 });
    s += part('<rect class="hl" x="124" y="366" width="110" height="50" rx="12"/>' + f.thumb(154, 391, 1, 1.2) + f.thumb(204, 391, 0, 1.2), KP({ on: 4, now: ['4@thumbs'], wait: '@thumbs' })) + part('<rect class="hl" x="120" y="418" width="226" height="102" rx="16"/><rect class="sheet" x="126" y="424" width="214" height="90" rx="14"/>' + text(142, 456, 'Did this work?', B) + text(142, 494, 'Yes', { s: w.G.s }) + text(214, 494, 'No', { s: w.BAD.s }), KP({ on: 5, now: ['5@question'], wait: '@question' }));
    s += [['While the answer comes in', 'Ask nothing', 3, '@still', '@nobody', BAD], ['After the answer', 'Two thumbs, one tap', 4, '@after', '@tap', GREEN], ['After a full job', 'One question', 5, '@job', '@question', GREEN], ['Each time', 'Say what happens with the vote', 6, '@say', '@happens', NAVY]].map(function (q, i) { return t.duo(X, 118 + i * 118, W, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    // the vote itself, until the four moments come
    var VT = { x: 792, y: 280, z: 0, rx: -14, ry: -5 }; s += v.scene(v.shade('g5g', 420, 60, .1) + v.solid('g5v', 'A vote', 300, 140, 'mint', { d: 80, fs: 38, r: 24 }), { on: 0 }, 'g5', [2600, '60% 40%']) + part(label(792, 430, 'Each tap is work', null, { hot: 1 }), { on: 2, off: 3, now: ['2@work'], wait: '@tap' }) + part(label(792, 430, 'A person gives it on purpose'), { on: 1, off: 2, now: ['1@person'], wait: '@person' });
    return { s: s, go: t.act(6, [{ id: 'g5g', at: function (n) { return n > 0 && n < 3 && { x: 792, y: 390, z: -200 }; } }, { id: 'g5v', at: function (n) { return n > 0 && n < 3 && VT; }, m: { 1: function () { return v.drop(VT, L(1, '@vote', 0), 640, 120); }, 2: function () { return hop(VT, L(2, '@tap', 0)); }, 3: function () { return t.goes(VT, 0); } } }]) };
  };

  // step 6: four signals, and the line in the log
  S[6] = function () {
    var s = '', X = 96, W = 1088;
    s += [['Copy', 'It was probably good', 2, '@copies', '@good', w.G.s], ['A click for a new answer', 'It probably missed the point', 3, '@clicks', '@missed', w.BAD.s], ['A stop', 'It probably went the wrong way', 4, '@stops', '@wrong', w.BAD.s], ['A change in the text', 'It shows exactly what was wrong', 5, '@changes', '@exactly', w.bold]].map(function (q, i) { var y = 108 + i * 84; return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="1100" height="84" rx="13"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="72" rx="12"/>' + text(X + 78, y + 45, q[0], B), KP({ on: 0, now: [q[2] + q[3]] })) + t.num(X + 40, y + 36, i + 1, { on: 0 }) + w.ar('M560,' + (y + 36) + ' H624', [638, y + 36], { on: q[2], wait: q[4] }) + w.txt(662, y + 45, q[1], { on: q[2], wait: q[4] }, { s: q[5] }); }).join('');
    s += w.term(X, 462, W, 150, 'The log: events.jsonl', { on: 6, now: [], wait: 0 }) + w.cmd(X + 12, 538, W - 24, '{"trace_id": "e2ad126ddd62", "event": "regen"}', { on: 6, now: ['6@signal', '6@number'], wait: '@writes' }) + w.cmd(X + 12, 582, W - 24, '{"trace_id": "e2ad126ddd62", "event": "stop"}', { on: 6, now: ['6@number'], wait: '@log' });
    return { s: s };
  };

  // step 7: seven days. The three bad signals added, and the copies under them
  S[7] = function () {
    var s = '', BADS = [9, 10, 24, 30, 14, 12, 13], COPY = [32, 32, 27, 22, 33, 34, 32], html = v.solid('g7f', '', 860, 16, 'slate', { d: 90, r: 8 }), list = [], xs = function (i) { return 330 + i * 116; }, BY = 332;
    list.push({ id: 'g7f', at: function () { return { x: 678, y: BY + 12, z: -10, rx: -13, ry: -3 }; } });
    BADS.forEach(function (n, i) { var h = n * 6.4, q = { x: xs(i), y: BY - h / 2, z: 0, rx: -13, ry: -3 }, hot = i === 2 || i === 3; html += v.solid('g7b' + i, n, 74, h, hot ? 'clay' : 'sand', { d: 60, fs: 28, r: 12 }); list.push({ id: 'g7b' + i, at: function (b) { return (hot ? b > 3 : b > 0) && q; }, m: hot ? { 4: function () { return v.drop(q, L(4, i === 2 ? '@three' : '@four', 0), 700, 170); } } : { 1: function () { return v.drop(q, 200 + i * 160, 600, 130); } } }); });
    s += w.txt(96, 250, 'Bad signals,', { on: 0 }, B) + w.txt(96, 282, 'in percent', { on: 0 }, { c: 'k' }) + w.txt(96, 424, 'Copies', { on: 0, now: ['6@copy'] }, B);
    s += v.scene(html, { on: 0 }, 'g7', [2600, '55% 45%']) + BADS.map(function (n, i) { return w.txt(xs(i), 384, 'Day ' + (i + 1), { on: 1, now: i === 2 ? ['4@three'] : i === 3 ? ['4@four'] : [], wait: 200 + i * 160 }, { a: 'middle' }) + w.txt(xs(i), 424, COPY[i] + '%', { on: 6, now: i === 2 || i === 3 ? ['6@fewer'] : [], wait: L(6, '@copy') + i * 80 }, { a: 'middle', s: i === 2 || i === 3 ? w.BAD.s : w.bold }); }).join('');
    s += t.duo(96, 454, 350, 'A copy', 'Perhaps for a complaint', { on: 2, now: ['2@copies'], wait: '@copies' }, EDGE, 0, { on: 2, wait: '@complaint' }) + t.duo(465, 454, 350, 'A stop', 'Perhaps only too long', { on: 3, now: ['3@stops'], wait: '@stops' }, EDGE, 0, { on: 3, wait: '@long' }) + t.duo(834, 454, 350, 'Three together', 'On the same two days', { on: 5, now: ['5@answer', '5@complain'], wait: '@more' }, BAD);
    s += t.duo(96, 562, 1088, 'Several signals move together', 'Much stronger than one alone', { on: 6, now: ['6@stronger'], wait: '@stronger' }, GREEN, 0, { on: 6, wait: '@alone' });
    return { s: s, dy: -12, go: t.act(6, list) };
  };

  // step 8: the second question sends its mark back
  S[8] = function () {
    var s = '', BX = [[204, 212], [456, 212], [743, 282], [1032, 216]], at = function (i) { return { x: BX[i][0], y: 250, z: 0, rx: -14, ry: -4 }; }, BL = [['Late fee?', 'sky', 2, '@fee', 'question'], ['Answer 1', t.ICE, 2, '@answers', 'answer'], ['Late fee again?', 'sky', 3, '@again', 'question'], ['Answer 2', t.ICE, 6, '@new', 'answer']], MK = { x: 743, y: 156, z: 40, rx: -14, ry: -4 }, GO = { x: 456, y: 156, z: 40, rx: -14, ry: -4 };
    s += v.scene(v.shade('g8g', 1080, 70, .12) + v.solid('g8f', '', 1100, 18, 'slate', { d: 110, r: 9 }) + BL.map(function (b, i) { return v.solid('g8b' + i, k.signed(b[4], b[0], 28), BX[i][1], 104, b[1], { d: 74, fs: 29, r: 18 }); }).join('') + v.solid('g8m', 'Bad mark', 156, 58, 'clay', { d: 34, fs: 27, r: 14 }), { on: 0 }, 'g8', [2600, '50% 30%']);
    s += w.txt(96, 128, 'One chat', { on: 0, now: ['1@message'] }, B);
    s += t.duo(96, 388, 530, 'How much is the late fee?', 'The first question', { on: 2, now: ['2@asks'], wait: '@asks' }, EDGE) + t.duo(654, 388, 530, 'What is the late fee amount?', 'The same question, other words', { on: 3, now: ['3@same'], wait: '@asks' }, EDGE, 0, { on: 3, wait: '@words' });
    s += w.txt(96, 520, 'Which answer does it judge?', { on: 4, now: ['4@which'], wait: '@which' }, B) + t.duo(96, 544, 530, 'The answer before it', 'It did not help', { on: 5, now: ['5@before'], wait: '@before' }, BAD, 0, { on: 5, wait: '@help' }) + t.duo(654, 544, 530, 'The new answer', 'It has no mark yet', { on: 6, now: ['6@new'], wait: '@new' }, NAVY, 0, { on: 6, wait: '@yet' });
    return { s: s, dy: -6, go: t.act(6, [{ id: 'g8g', at: function () { return { x: 640, y: 350, z: -240 }; } }, { id: 'g8f', at: function () { return { x: 640, y: 316, z: 0, rx: -14, ry: -4 }; } }].concat(BL.map(function (b, i) { var q = at(i), m = {}; m[b[2]] = function () { return v.drop(q, L(b[2], b[3], 0), 640, 140); }; if (i === 1) m[5] = function () { return hop(q, L(5, '@before', 500), 10); }; return { id: 'g8b' + i, at: function (n) { return n >= b[2] && q; }, m: m }; })).concat([{ id: 'g8m', at: function (n) { return n > 3 && (n > 4 ? GO : MK); }, m: { 4: function () { return v.drop(MK, L(4, '@judge', 0), 600, 90); }, 5: function () { var a = L(5, '@before', 200); return [[0, MK], [a, MK, v.IO], [a + 420, mix(MK, { x: 600, y: 122 }), v.IO], [a + 900, GO]]; } } }])) };
  };
})();
