/* Steps 1 to 8: the perfect score, the copied phrases, the new messages, the licence, three sets, the limits. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, ZOE = k.CAST.Zoe, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#B98D5E', OLIVE = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, LINE = '#E3E0D9';
  // a room at the left side of the frame, with a desk; o: when it is there
  t.at = function (room, f, desk, o, now, who) { var T = { x: 392, y: 396, f: 1.62, n: room, U: 98, V: 62, o: f || {} }; return t.room(T, o) + t.thing(T, desk, 4, -6, 0, Object.assign({}, o, { now: now }), { who: who || ZOE }, 46); };
  // n right answers of all: squares in one row, or in two rows of half the number. f(i) = right?
  t.squares = function (x, y, all, per, right, o, z) { z = z || 30; var s = '', i, g = z + 6; for (i = 0; i < all; i++) s += '<rect x="' + (x + (i % per) * g) + '" y="' + (y + Math.floor(i / per) * g) + '" width="' + z + '" height="' + z + '" rx="6" fill="' + (i < right ? '#C9DAC7' : '#F0D5CC') + '" stroke="' + (i < right ? '#8FAE8C' : '#D3A294') + '" stroke-width="1.2"/>'; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (per * g + 8) + '" height="' + (Math.ceil(all / per) * g + 8) + '" rx="10"/>' + s, KP(o)); };
  t.lock = function (x, y, z, o) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-11,-6 V-16 A11,11 0 0 1 11,-16 V-6" fill="none" stroke="#5A6884" stroke-width="5"/><rect x="-19" y="-7" width="38" height="30" rx="6" fill="' + NAVY + '"/><circle cx="0" cy="6" r="4" fill="#fff"/><path d="M0,8 V15" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>', KP(o)); };

  S[1] = function () {
    var X = 744, W = 440, s = t.at('TalkRoom', {}, 'LapDesk', { on: 0 }, ['1@zoe', '2@she', '5@zoe']);
    s += t.tag('Zoe', 392, 620, { on: 0, now: ['1@zoe', '2@she', '5@zoe'] });
    s += t.sheet(X, 112, W, 176, { on: 0, now: ['1@helper'] }) + t.txt(X + 24, 152, 'Her helper sorts messages', { on: 0 }, B) + ['dispute', 'late fee', 'autopay', 'moving', 'other'].map(function (q, i) { var x = [X + 24, X + 158, X + 292, X + 24, X + 158][i], y = i < 3 ? 172 : 228; return part('<rect x="' + x + '" y="' + y + '" width="124" height="44" rx="8" fill="#EAF0F9" stroke="#C3D3E8" stroke-width="1.2"/>' + text(x + 62, y + 30, q, M), KP({ on: 1, wait: L(1, '@queues', i * 100) })); }).join('');
    s += t.sheet(X, 312, W, 72, { on: 2, now: ['2@line'], wait: '@wrong' }) + t.txt(X + 24, 356, 'Wrong queue? One more line', { on: 2, wait: '@wrong' });
    s += t.sheet(X, 408, W, 96, { on: 3, now: ['3@twenty', '5@perfect'], wait: '@friday' }) + t.txt(X + 24, 464, 'Friday', { on: 3, wait: '@friday' }) + t.txt(X + W - 24, 464, '20 of 20 pass', { on: 3, wait: '@twenty' }, { a: 'end', s: t.GOODT.s });
    s += t.sheet(X, 528, W, 96, { on: 4, now: ['4@better'], wait: '@monday' }) + t.txt(X + 24, 584, 'Monday', { on: 4, wait: '@monday' }) + t.txt(X + W - 24, 584, 'no better than before', { on: 4, wait: '@better' }, { a: 'end', s: t.BADT.s });
    return { s: s };
  };

  S[2] = function () {
    var s = '', D = [['The bill doubled and I used the same power.', 'The bill doubled'], ['I was overcharged on the internet bill.', 'overcharged on the internet'], ['I relocated and need the service in my new flat.', 'relocated and need']];
    s += t.paper(96, 112, 560, 270, 'Messages that failed', RED, { on: 0, now: ['1@failed'] }) + D.map(function (q, i) { return t.txt(120, 226 + i * 56, q[0], { on: 0 }); }).join('');
    s += t.ar('M670,264 H712', [726, 264], { on: 2, wait: '@copied' }) + t.paper(740, 112, 444, 270, 'Prompt', BLUE, { on: 0, now: ['2@prompt', '3@prompt'] }) + D.map(function (q, i) { return part('<rect class="hl" x="752" y="' + (196 + i * 56) + '" width="420" height="44" rx="8"/>' + k.mono(764, 226 + i * 56, '"' + q[1] + '"'), KP({ on: 2, now: ['2@exact'], wait: L(2, '@exact', i * 250) })); }).join('') + t.txt(764, 226, 'Sort each message into a queue.', { on: 0, off: '2@exact' });
    s += t.sheet(96, 420, 1088, 188, { on: 0, now: ['4@numbers'] }) + t.txt(120, 478, 'Old prompt', { on: 0 }) + t.squares(276, 455, 20, 20, 13, { on: 0, now: ['5@thirteen'] }) + t.txt(1160, 478, '13 of 20', { on: 5, wait: '@thirteen' }, { a: 'end', s: t.bold }) + t.txt(120, 560, 'New prompt', { on: 0 }) + t.squares(276, 537, 20, 20, 20, { on: 6, wait: '@new', now: ['6@twenty'] }) + t.txt(1160, 560, '20 of 20', { on: 6, wait: '@twenty' }, { a: 'end', s: t.GOODT.s });
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 96, a = 300, b = 752;
    s += t.sheet(X, 112, 1088, 300, { on: 0, now: [] }) + t.txt(a, 156, '20 messages that shaped it', { on: 0 }, B) + part('<rect class="hl" x="' + (b - 14) + '" y="126" width="260" height="44" rx="8"/>' + text(b, 156, '20 new messages', B), KP({ on: 0, now: ['2@never'] })) + t.line('M96,180 H1184 M96,296 H1184', { on: 0 }, LINE);
    [['Old prompt', 13, 13, 206], ['New prompt', 20, 13, 322]].forEach(function (q, i) { s += t.txt(X + 24, q[3] + 38, q[0], { on: 0 }, B) + t.squares(a, q[3], 20, 10, q[1], { on: 0 }, 26) + t.txt(a + 336, q[3] + 38, String(q[1]), { on: 0 }, B); if (i) s += part('<text x="' + (b + 150) + '" y="' + (q[3] + 46) + '" text-anchor="middle" style="' + t.bold + ';font-size:44px">?</text>', KP({ on: 0, off: '3@thirteen', now: [1, 2] })); s += t.squares(b, q[3], 20, 10, q[2], i ? { on: 3, wait: '@thirteen', now: ['3@thirteen'] } : { on: 0 }, 26) + t.txt(b + 336, q[3] + 38, String(q[2]), i ? { on: 3, wait: '@thirteen' } : { on: 0 }, i ? t.BADT : B); });
    s += t.tag('The copied phrases do not come back', 902, 446, { on: 4, now: ['4@phrases'], wait: '@phrases' });
    s += t.card(96, 490, 640, ['The model of this lab is a small program', 'It follows the prompt exactly: the same result each time'], { on: 5, now: ['6@program', '7@same'], wait: '@lab' }, SAND) + t.card(768, 490, 416, ['Cases that shaped a prompt', 'cannot judge it'], { on: 8, now: [8], wait: '@cases' }, RED);
    return { s: s };
  };

  S[4] = function () {
    var X = 744, W = 440, s = t.at('ZoeRoom', {}, 'SheetDesk', { on: 0, off: '5@practice' }, ['1@zoe', '4@sheet']) + t.at('TestRoom', { kind: 'school' }, 'TabletDesk', { on: 5, off: '6@real', wait: '@practice' }, ['5@test']) + t.at('TestRoom', { kind: 'centre' }, 'TestBooth', { on: 6, wait: '@real' }, ['6@test']);
    s += t.tag('Zoe learns at home', 392, 620, { on: 0, off: '5@practice', now: ['4@learn'] }) + t.tag('At the driving school', 392, 620, { on: 5, off: '6@real', now: ['5@practice'], wait: '@practice' }) + t.tag('In the test centre', 392, 620, { on: 6, now: ['6@real'], wait: '@real' });
    s += t.txt(X, 140, '60 new messages', { on: 0 }, B) + t.squares(X + 4, 170, 60, 12, 0, { on: 0, off: '2@three' }, 30).replace(/#F0D5CC/g, '#E4EAF5').replace(/#D3A294/g, '#B9C9E2');
    [['Exercise sheet', 'Read why each answer is wrong', 4, '@exercise', '@read', OLIVE], ['Practice test', 'See only a score', 5, '@practice', '@score', TEAL], ['Real test', 'It counts one time', 6, '@real', '@counts', NAVY]].forEach(function (q, i) {
      var y = 164 + i * 154; s += t.sheet(X, y, W, 136, { on: 2, now: [q[2] + q[3]], wait: L(2, '@three', i * 150) }) + t.num(X + 40, y + 40, i + 1, { on: 2, wait: L(2, '@three', i * 150) }, q[5]) + t.txt(X + W - 24, y + 48, '20 messages', { on: 2, wait: L(2, '@three', i * 150) }, { a: 'end' }) + t.txt(X + 74, y + 48, q[0], { on: q[2], wait: q[3] }, B) + t.txt(X + 74, y + 96, q[1], { on: q[2], wait: q[4] });
    });
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96, W = 560, Z = 688, V = 496, R = ['I dispute my gas bill.', 'How do I turn on autopay?', 'The bill doubled ...', 'I am moving next month.'];
    s += t.paper(X, 112, W, 330, 'Repair set: read each failure', OLIVE, { on: 0, now: ['1@repair'] }) + R.map(function (q, i) { var y = 226 + i * 54, bad = i === 2; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 24, y, q), KP({ on: 1, now: bad ? ['2@failure'] : [], wait: L(1, '@first', i * 100) })) + t[bad ? 'no' : 'ok'](X + W - 40, y - 8, { on: 2, wait: L(2, '@reads', i * 60) }); }).join('');
    s += t.tag('Change the prompt', X + 400, 540, { on: 2, now: ['2@changes'], wait: '@changes' }) + t.ar('M' + (X + 400) + ',456 V498', [X + 400, 512], { on: 2, wait: '@changes' }, NAVY, { a: 90 });
    s += t.obj('SheetDesk', X + 130, 580, 1.25, { on: 0, now: ['1@set'] }, {}, 46) ;
    s += t.paper(Z, 112, V, 330, 'Choice set: only the scores', TEAL, { on: 0, now: ['3@choice'] }) + [['First prompt', '13 of 20'], ['One example for each queue', '19 of 20'], ['The copied phrases', '13 of 20']].map(function (q, i) { return t.row(Z, 236 + i * 66, V, q[0], q[1], { on: i ? 4 : 0, now: ['4@scores'], wait: i ? L(4, '@versions', i * 200) : 0 }); }).join('');
    s += t.obj('TabletDesk', Z + 110, 580, 1.25, { on: 0, now: ['3@set'] }, {}, 46) + t.no(Z + 206, 532, { on: 5, wait: '@reads' }) + t.txt(Z + 230, 526, 'Each message she reads', { on: 5, wait: '@reads' }, B) + t.txt(Z + 230, 560, 'shapes her next idea', { on: 5, wait: '@shapes' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 96, Z = 560, V = 624, g = [1, 2].map(function () { return ''; });
    s += t.sheet(X, 112, 420, 350, { on: 0, now: ['1@holdout', '2@sealed'] }) + t.txt(X + 24, 154, 'Holdout: 20 messages', { on: 0 }, B) + t.squares(X + 40, 196, 20, 5, 0, { on: 0 }, 52).replace(/#F0D5CC/g, '#E4EAF5').replace(/#D3A294/g, '#B9C9E2') + part('<rect x="' + (X + 360) + '" y="170" width="1" height="1" fill="none"/>', KP({ on: 0 })) + t.lock(X + 370, 300, 1.7, { on: 0, off: '2@opens' }) + t.ok(X + 370, 300, { on: 2, wait: '@opens' });
    s += t.win(Z, 112, V, 350, 'The code of the lab', 'code', { on: 0, now: ['3@lab'] }) + part(k.mono(Z + 26, 212, 'lab.open_final()'), KP({ on: 0 })) + t.ok(Z + 40, 252, { on: 2, wait: '@opens' }) + t.txt(Z + 66, 260, 'open, one time', { on: 2, wait: '@once' }, t.GOODT) + part(k.mono(Z + 26, 332, 'lab.open_final()'), KP({ on: 3, wait: '@code' })) + t.no(Z + 40, 374, { on: 3, wait: '@refuses' }) + part(k.mono(Z + 66, 380, 'SealBroken: final set already'), KP({ on: 3, wait: '@refuses' })) + part(k.mono(Z + 66, 412, 'opened in round 1'), KP({ on: 3, wait: '@refuses' }));
    s += t.sheet(X, 498, 1088, 104, { on: 0, now: ['4@read'] }) + t.obj('TestBooth', X + 90, 572, .9, { on: 0, now: ['1@third'] }, {}, 46) + t.txt(X + 180, 558, 'Like the real test: it counts one time', { on: 0, off: '4@what' }, B) + t.txt(X + 180, 558, 'What you read in a set decides what it can still prove', { on: 4, wait: '@what' }, B);
    return { s: s };
  };

  S[7] = function () {
    var s = '', i, X = 96, u = 1000 / 8, x = function (n) { return 140 + (n - 13) * 142; };
    s += t.txt(X, 134, 'One experiment', { on: 0 }, B);
    for (i = 0; i < 6; i++) s += t.sheet(X + i * 184, 156, 148, 62, { on: i < 2 ? 0 : i < 4 ? 1 : 2, now: i === 5 ? ['2@luck'] : [], wait: i < 2 ? 0 : i < 4 ? L(1, '@on', i * 200) : i === 4 ? '@more' : '@wins' }) + t.txt(X + i * 184 + 74, 196, i === 5 ? 'luck?' : 'idea, run', { on: i < 2 ? 0 : i < 4 ? 1 : 2, wait: i < 2 ? 0 : i < 4 ? L(1, '@on', i * 200) : i === 4 ? '@more' : '@luck' }, i === 5 ? { a: 'middle', s: t.BADT.s } : M) + (i ? t.ar('M' + (X + i * 184 - 32) + ',187 h14', [X + i * 184 - 6, 187], { on: i < 2 ? 0 : i < 4 ? 1 : 2, wait: i < 2 ? 0 : i < 4 ? L(1, '@on', i * 200) : i === 4 ? '@more' : '@wins' }) : '');
    s += [['1', 'A margin', 4, '@margin', TEAL], ['2', 'The number of rounds', 3, '@limits', PLUM], ['3', 'The money', 3, '@limits', SAND]].map(function (q, i) { var y0 = X + i * 372; return t.sheet(y0, 262, 344, 76, { on: 3, now: i ? [] : ['4@margin'], wait: L(3, '@three', i * 200) }) + t.num(y0 + 40, 300, q[0], { on: 3, wait: L(3, '@three', i * 200) }, q[4]) + t.txt(y0 + 74, 308, q[1], { on: 3, wait: L(3, '@limits', i * 100) }, B); }).join('');
    s += t.sheet(X, 382, 1088, 216, { on: 0, now: [] }) + t.txt(X + 24, 424, 'Right answers on the choice set', { on: 0 }, B) + t.line('M140,520 H1140', { on: 0 }, '#8793AC', 3) + [13, 14, 15, 16, 17, 18, 19, 20].map(function (n) { return t.txt(x(n), 566, String(n), { on: 0 }, n === 13 ? BM : M) + t.line('M' + x(n) + ',512 V528', { on: 0 }, '#8793AC', 2); }).join('');
    s += t.rect(x(15) - 20, 492, 1144 - x(15), 18, TEAL, { on: 5, wait: '@beat' }) + t.txt((x(15) + 1124) / 2, 478, 'better by at least 2: it can win', { on: 5, wait: '@two' }, { a: 'middle', s: t.GOODT.s }) + t.rect(x(13) - 20, 492, 60, 18, NAVY, { on: 4, wait: '@margin' }) + t.txt(x(13) - 20, 478, 'now', { on: 4, wait: '@margin' }, B) + t.rect(x(14) - 30, 492, 60, 18, RED, { on: 6, wait: '@one' }) + t.txt(x(14), 478, 'noise', { on: 6, now: ['6@noise'], wait: '@noise' }, { a: 'middle', s: t.BADT.s });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, W = 420, Z = 548, V = 636;
    s += t.paper(X, 112, W, 300, 'Rounds: 3 at most', PLUM, { on: 0, now: ['1@rounds'] }) + [1, 2, 3, 4].map(function (n) { var x = X + 66 + (n - 1) * 96; return t.num(x, 226, n, { on: n === 1 ? 0 : 1, wait: n === 1 ? 0 : L(1, n < 4 ? '@rounds' : '@three', n * 100) }, n < 4 ? PLUM : '#B9C1D0') + (n === 4 ? t.no(x + 24, 204, { on: 1, wait: '@three' }) : ''); }).join('') + t.txt(X + 24, 312, 'Each round also tunes the prompt:', { on: 2, wait: '@tunes' }) + t.txt(X + 24, 348, 'she keeps what scored well', { on: 2, wait: '@keeps' }, B);
    s += t.paper(Z, 112, V, 300, 'Money: 1 dollar at most', SAND, { on: 0, now: ['3@money'] }) + t.row(Z, 226, V, 'The model reads one message', '$0.002', { on: 0 }) + t.row(Z, 276, V, 'The first round', '$0.32', { on: 3, wait: '@money' }) + t.sheet(Z + 24, 312, V - 48, 40, { on: 3, now: [], wait: '@money' }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.rect(Z + 26, 314, (V - 52) * .32, 36, SAND, { on: 3, wait: '@dollar' }) + t.note(Z + 24, 390, 'Example price', { on: 0 });
    s += t.txt(Z + 24 + (V - 52) * .32 + 14, 341, 'of $1.00', { on: 3, wait: '@dollar' });
    s += t.card(X, 452, 300, ['Is the money enough?', 'before each call'], { on: 4, now: ['4@checks'], off: '6@why', wait: '@checks' }, SAND) + t.ar('M410,499 H452', [466, 499], { on: 5, off: '6@why', wait: '@not' }, RED) + t.card(482, 452, 300, ['Not enough', 'The call does not run'], { on: 5, off: '6@why', now: ['5@run'], wait: '@not' }, RED);
    s += t.card(X, 452, 300, ['1  Set the limits'], { on: 6, now: ['6@before', '8@limits'], wait: '@why' }, TEAL) + t.ar('M410,482 H476', [490, 482], { on: 6, wait: '@before' }) + t.card(506, 452, 240, ['2  Run'], { on: 6, now: ['8@run'], wait: '@run' }, BLUE) + t.ar('M760,482 H826', [840, 482], { on: 7, wait: '@result' }) + t.card(856, 452, 328, ['3  Result', 'Each reason sounds good'], { on: 7, now: ['7@reason'], wait: '@result' }, RED);
    return { s: s + t.tag('First the limits, then the run', 420, 596, { on: 8, now: [8], wait: '@set' }) };
  };
})();
