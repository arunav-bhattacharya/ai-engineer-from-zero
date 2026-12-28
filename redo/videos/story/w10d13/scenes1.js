/* Steps 2 to 9: the prompt file, twenty new messages, the way to a license (one time), the three sets, the run, the margin, the limits.
   All numbers: real runs of labs/promptlab (a stand-in model, so each run is the same): v1 13/13/13, v2 19/19/19, v3 20/13/13. */
(function () {
  var k = KIT, S = k.S, t = k.g, h = k.h, L = k.when, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd, T = { rx: -11 }, ZO = k.CAST.Zoe;
  var at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); };
  // a bar of twenty, with its count at the right
  var bar = function (x, y, w, n, c, name, b, wd, now) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 9) + '" width="' + (w - 24) + '" height="48" rx="9"/>' + text(x + 28, y + 23, name, B) + '<rect x="' + (x + 330) + '" y="' + y + '" width="' + (w - 500) + '" height="30" rx="15" fill="#EEF2F9"/><rect x="' + (x + 330) + '" y="' + y + '" width="' + (w - 500) * n / 20 + '" height="30" rx="15" fill="' + c + '"/>' + text(x + w - 28, y + 23, n + ' of 20', { a: 'end', s: 'font-weight:650' }), KP({ on: b, now: now || [], wait: wd })); };
  k.bar20 = bar;

  // step 2: the prompt as a file, and the copied phrases
  S[2] = function () {
    var X = 96, s = t.ide(X, 106, 720, 296, 'prompts / triage.txt', { on: 1, now: ['1@file'], wait: '@file' }) + t.src(X + 12, 192, 696, 1, 'Sort the message into one queue: dispute,', { on: 1, now: ['1@tells'], wait: '@tells' }) + t.src(X + 12, 230, 696, 2, 'late_fee, autopay, moving or other.', { on: 1, now: [], wait: '@tells+300' });
    [[' ', '"overcharged on the internet" → dispute', '@internet', 4], [' ', '"penalty for paying" → late_fee', '@copied', 3], [' ', '"relocated and need" → moving', '@copied+300', 3], [' ', '… and four more phrases', '@copied+600', 3]].forEach(function (q, i) { s += t.src(X + 12, 268 + i * 38, 696, q[0], q[1], { on: 3, now: i ? ['3@phrase'] : ['3@phrase', '4@internet'], wait: i ? q[2] : '@copied' }, 'add'); });
    s += k.work.who('Zoe', 1014, 214, 1.4, { on: 1, now: ['3@zoe'], wait: 0 });
    s += t.duo(844, 300, 340, '7 of 20 failed', 'The first test', { on: 2, now: ['2@seven'], wait: '@seven' }, RED, 0, { on: 2, wait: '@failed' });
    s += t.duo(X, 424, 532, 'The test now: 20 of 20', 'With seven copied phrases', { on: 4, now: ['4@twenty'], wait: '@test' }, '#7FA487', t.G, { on: 4, wait: '@twenty' }) + t.duo(652, 424, 532, '“… overcharged for water”', 'This phrase is not in the prompt', { on: 5, now: ['5@water', '5@phrase'], wait: '@writes' }, RED, t.BAD, { on: 5, wait: '@phrase' });
    s += t.note(X, 556, 'A sketch of the file. The phrases are those of the lab', { on: 3, wait: '@copied' });
    return { s: s, dy: 14 };
  };

  // step 3: old and new messages
  S[3] = function () {
    var X = 96, W = 1088, s = t.paper(X, 106, W, 172, 'The 20 messages of the test', NAVY, { on: 0, now: [] }) + bar(X, 184, W, 13, '#A9C0E6', 'The old prompt', 0, 0) + bar(X, 232, W, 20, '#8CC7A4', 'With copied phrases', 0, 0);
    s += t.paper(X, 296, W, 172, '20 messages that the prompt never saw', '#84749B', { on: 1, now: ['1@never'], wait: '@takes' }) + bar(X, 374, W, 13, '#A9C0E6', 'The old prompt', 2, '@old', ['2@old']) + bar(X, 422, W, 13, '#DDA08F', 'With copied phrases', 2, '@copied', ['2@copied', '3@nothing']);
    s += t.duo(X, 490, 532, 'Nothing changed for the customers', '13 before, and 13 after', { on: 3, now: ['3@nothing'], wait: '@changed' }, RED, 0, { on: 3, wait: '@customers' }) + t.duo(652, 490, 532, 'A message that shaped a prompt', 'Cannot judge it', { on: 4, now: ['4@shaped', '4@judge'], wait: '@messages' }, NAVY, 0, { on: 4, wait: '@cannot' });
    s += t.note(1184, 618, 'A small lab: code plays the model', { on: 5, wait: '@lab' }, 'end');
    return { s: s, dy: 0 };
  };

  var roomAt = function (room, f, desk, o, now) { var R = { x: 392, y: 396, f: 1.62, n: room, U: 98, V: 62, o: f || {} }; return h.room(R, o) + h.thing(R, desk, 4, -6, 0, Object.assign({}, o, { now: now }), { who: ZO }, 46); };
  // step 4: the way to a license, one time
  S[4] = function () {
    var s = roomAt('ZoeRoom', {}, 'SheetDesk', { on: 0, off: '3@practice' }, ['1@you', '1@sheet']) + roomAt('TestRoom', { kind: 'school' }, 'TabletDesk', { on: 3, off: '4@real', wait: '@practice' }, ['3@test']) + roomAt('TestRoom', { kind: 'centre' }, 'TestBooth', { on: 4, wait: '@real' }, ['4@test']);
    // what is on the sheet, and what the practice test shows
    s += t.paper(752, 238, 432, 226, 'The sheet', '#8DA3C4', { on: 1, off: 3, now: ['1@questions', '2@mistake'], wait: '@exercise+300' });
    [['What does this sign mean?', 342, 1], ['Who drives first?', 388, 0]].forEach(function (q) { s += t.txt(778, q[1], q[0], { on: 1, off: 3, wait: '@questions' }) + part(q[2] ? k.tick(1150, q[1] - 8) : k.xmark(1150, q[1] - 8), KP({ on: 2, off: 3, wait: '@mistake' })); });
    s += t.txt(778, 434, 'Why: right comes before left', { on: 2, off: 3, wait: '@read' }, t.BAD);
    s += t.paper(752, 360, 432, 130, 'Your score', '#5E9698', { on: 3, off: 4, now: ['3@score'], wait: '@score' }) + t.txt(778, 456, '17 of 20', { on: 3, off: 4, wait: '@score' }, { s: 'font-weight:650;font-size:32px' });
    s += h.tag('At home', 392, 616, { on: 0, off: '3@practice' }) + h.tag('At the driving school', 392, 616, { on: 3, off: '4@real', wait: '@practice' }) + h.tag('At the real test', 392, 616, { on: 4, wait: '@real' });
    s += t.duo(752, 116, 432, '1. Exercise sheet', 'You read why an answer is wrong', { on: 1, now: ['1@sheet', '2@why'], wait: '@exercise' }, '#8DA3C4', 0, { on: 2, wait: '@read' }) + t.duo(752, 238, 432, '2. Practice test', 'It shows only your score', { on: 3, now: ['3@practice', '3@score'], wait: '@practice' }, '#5E9698', 0, { on: 3, wait: '@score' }) + t.duo(752, 360, 432, '3. Real test', 'New questions, one time', { on: 4, now: ['4@real', '4@never'], wait: '@real' }, NAVY, 0, { on: 4, wait: '@never' }) + t.duo(752, 482, 432, 'No license for a good sheet', 'Only the real test counts', { on: 5, now: ['5@license'], wait: '@license' }, RED, 0, { on: 5, wait: '@good' });
    return { s: s, dy: 0 };
  };

  // step 5: the names
  S[5] = function () {
    var X = 96, CC = [X + 30, X + 390, X + 740], s = '';
    s += t.grid(X, 116, 1088, 54, 104, CC, [['On the way to a license', { on: 0 }], ['In the experiment', { on: 1, wait: '@sets' }], ['What Zoe sees', { on: 1, wait: '@twenty' }]], [
      [['The exercise sheet', { on: 2, now: ['2@sheet'], wait: '@exercise' }], ['Repair set: the first 20', { on: 2, now: ['2@repair'], wait: '@repair' }, B, 330], ['Each failure', { on: 2, now: ['2@failure'], wait: '@failure' }]],
      [['The practice test', { on: 3, now: ['3@practice'], wait: '@practice' }], ['Choice set: the 20 new ones', { on: 3, now: ['3@choice'], wait: '@choice' }, B, 330], ['Only the scores', { on: 3, now: ['3@scores'], wait: '@scores' }]],
      [['The real test', { on: 4, now: ['4@real'], wait: '@real' }], ['Holdout: 20 more', { on: 4, now: ['4@holdout'], wait: '@holdout' }, B, 330], ['Nothing, until one wins', { on: 4, now: ['4@sealed'], wait: '@sealed' }]]], { on: 0 });
    // which messages each set holds, before the sets have their names
    [['The first 20 messages', '@first', '2@repair'], ['The 20 new ones', '@new', '3@choice'], ['20 more', '@more', '4@holdout']].forEach(function (q, i) { s += t.txt(CC[1], 230 + i * 104, q[0], { on: 1, off: q[2], now: [], wait: q[1] }); });
    return { s: s, dy: 30 };
  };

  // step 6: three trays, and what flows back into the prompt
  S[6] = function () {
    var F = { d: 34, r: 12, fs: 24 }, tray = function (id, x, title, items) { return k.d3({ id: id, P: { x: x, y: 238, rx: -8, ry: (640 - x) / 30 }, W: 326, H: 250, g: { d: 60 }, title: title, cam: [2500, '50% 40%'], items: items }); }, it = function (key, tx, c, y, b, wd, more) { return { k: key, t: tx, w: 270, h: 52, c: c, f: F, x: 0, y: y, z: -12, up: 110, path: [[b, 'drop', L(b, wd, 0), 640]].concat(more || []) }; };
    var a = tray('k6a', 266, 'Repair set', [it('a', '“… overcharged …”', 'white', -22, 0, 0), it('b', '“… a penalty …”', 'white', 42, 0, 0)].map(function (q) { q.path = [[0]]; return q; })), b = tray('k6b', 640, 'Choice set', [{ k: 'n', t: 'Only the score', w: 250, h: 92, c: 'sky', f: { d: 40, r: 16, fs: 31 }, x: 0, y: 14, z: -12, path: [[0], [1, 'hop', L(1, '@choice', 0)]] }]), c = tray('k6c', 1014, 'Holdout', [{ k: 'n', t: 'Sealed', w: 250, h: 92, c: 'blue', f: { d: 40, r: 16, fs: 34 }, x: 0, y: 14, z: -12, path: [[0], [4, 'hop', L(4, '@holdout', 0)]] }]), s = a.s + b.s + c.s;
    s += t.duo(96, 414, 532, 'A message that Zoe reads', 'Becomes an idea for the prompt', { on: 2, now: ['2@reads', '2@idea'], wait: '@message' }, '#8DA3C4', 0, { on: 2, wait: '@idea' }) + t.duo(652, 414, 532, 'Then it is an exercise sheet', 'It can judge nothing', { on: 3, now: ['3@second', '3@nothing'], wait: '@second' }, RED, t.BAD, { on: 3, wait: '@judge' });
    s += t.duo(96, 522, 532, 'A second look at the holdout', 'The code refuses it', { on: 4, now: ['4@second'], wait: '@refuses' }, NAVY, 0, { on: 4, wait: '@second' }) + part(label(918, 565, 'What you read decides what it proves'), { on: 5, now: ['5@prove'], wait: '@read' });
    return { s: s, dy: -4, go: k.both(k.both(a.go, b.go), c.go) };
  };

  // step 7: the run
  S[7] = function () {
    k.dir = 'bills'; var X = 96, W = 1088, s = t.term(X, 106, W, 188, 'Terminal: the choice set, shortened', { on: 2, now: ['2@run'], wait: 620 });
    s += k.work.typ('ty7', X + 12, 188, W - 24, '$ uv run python -m promptlab.experiment', { on: 2, now: ['2@run'], wait: 620 }, L(2, '@starts', 0) + 900, 42);
    [['<tspan fill="#FFA39A">selection  v3 13/20 vs 13/20 (+0): rejected</tspan>', 3, '@thirteen', 1], ['selection  v2 19/20 vs 13/20 (+6): finalist', 4, '@nineteen', 0]].forEach(function (q, i) { s += t.cmd(X + 12, 188 + [2, 1][i] * 40, W - 24, q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, q[3]); });
    s += t.paper(X, 304, W, 220, 'The 20 messages of the choice set', NAVY, { on: 2, now: [], wait: '@compares' }) + k.bar20(X, 382, W, 13, '#A9C0E6', 'The old prompt', 2, '@old', ['2@old']) + k.bar20(X, 430, W, 13, '#DDA08F', 'v3: copied phrases', 3, '@phrases', ['3@phrases', '5@copied']) + k.bar20(X, 478, W, 19, '#8CC7A4', 'v2: short examples', 4, '@examples', ['4@examples', '5@example']);
    s += t.ide(X, 200, 532, 112, 'v2: a short example', { on: 1, off: 2, now: ['1@example'], wait: '@idea' }) + t.src(X + 12, 284, 508, ' ', '"I was overcharged" → dispute', { on: 1, off: 2, now: ['1@queue'], wait: '@example' }, 'add') + t.ide(652, 200, 532, 112, 'v3: a copied phrase', { on: 1, off: 2, now: ['1@copied'], wait: '@no' }) + t.src(664, 284, 508, ' ', '"overcharged on the internet" → …', { on: 1, off: 2, now: ['1@phrases'], wait: '@copied' }, 'add');
    return k.typed({ s: s, dy: 6 }, 5);
  };

  // step 8: the margin
  S[8] = function () {
    var F = { d: 40, r: 14, fs: 26 }, s = '', X = function (n) { return 180 + (n - 11) * 104; };
    var d = k.d3({ id: 'k8', g: 0, cam: [2500, '50% 32%'], items: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(function (n) { return { k: 'n' + n, t: n, w: 88, h: 74, c: n < 13 ? 'white' : n === 13 ? 'slate' : n === 14 ? 'white' : 'white', c2: n === 14 ? 'clay' : n > 14 ? 'mint' : 0, f: F, at: at(X(n), 206), path: [[0]].concat(n === 14 ? [[1, 'hop', L(1, '@one', 0), 760, 0, 1]] : n > 14 ? [[2, 'hop', L(2, '@win', 0) + (n - 15) * 90, 640, 0, 1]] : []) }; }) });
    s += d.s + t.txt(96, 134, 'Right answers of 20 on the choice set', { on: 0 }, B) + t.mid(X(13), 284, 'old prompt', { on: 0 }, { s: 'fill:#4A5670' }) + t.mid(X(14), 284, 'luck?', { on: 1, now: ['1@luck'], wait: '@luck' }, t.BAD) + part('<path d="M' + (X(14) + 52) + ',150 V300" stroke="#2F6FD6" stroke-width="3" stroke-dasharray="8 7" fill="none"/>', KP({ on: 2, wait: '@margin' })) + t.mid(X(16) + 26, 284, 'margin: at least 2 more', { on: 2, now: ['2@margin'], wait: '@margin' }, t.G);
    s += t.duo(96, 336, 532, 'Set it before the first run', 'After it, each gain looks good', { on: 2, now: ['2@before', '3@before'], wait: '@before' }, NAVY, 0, { on: 3, wait: 0 }) + t.duo(652, 336, 532, '2 of 20 can still be luck', 'Small gain: many more messages', { on: 4, now: ['4@luck', '4@more'], wait: '@two' }, '#8DA3C4', 0, { on: 4, wait: '@small' });
    return { s: s, dy: 40, go: d.go };
  };

  // step 11: three rounds and one dollar
  S[11] = function () {
    var F = { d: 52, r: 20, fs: 30 }, s = '';
    var d = k.d3({ id: 'k9', g: 0, cam: [2500, '50% 32%'], items: ['Round 1', 'Round 2', 'Round 3'].map(function (q, i) { return { k: 'r' + i, t: q, sub: ['Two ideas', 'Two ideas', 'The last one'][i], w: 300, h: 112, c: ['sky', 'sky', 'violet'][i], f: F, at: at(246 + i * 394, 186), up: 30, path: [[2, 'drop', L(2, '@three', 0) + i * 200, 720]] }; }) });
    s += part(label(640, 186, 'One more idea each day: one wins by luck'), { on: 1, off: 2, now: ['1@luck'], wait: '@idea' }) + d.s + t.ar('M404,186 H468', [480, 186], { on: 2, wait: '@three+300' }) + t.ar('M798,186 H862', [874, 186], { on: 2, wait: '@three+500' });
    s += t.duo(96, 296, 1088, 'After many rounds, the prompt fits the choice set too well', 'She keeps what scores well there', { on: 3, now: ['3@fits', '3@keeps'], wait: '@prompt' }, RED, 0, { on: 3, wait: '@keeps' });
    s += t.paper(96, 408, 1088, 154, 'Money: $1.00 for the full experiment', NAVY, { on: 4, now: ['4@money', '4@dollar'], wait: '@money' }) + part('<rect x="126" y="486" width="1028" height="30" rx="15" fill="#EEF2F9"/>', KP({ on: 4, wait: '@dollar' })) + part('<rect x="126" y="486" width="329" height="30" rx="15" fill="#8DA3C4"/>' + text(126, 546, 'Round 1: $0.32'), KP({ on: 5, now: ['5@checks'], wait: '@checks' })) + part('<rect x="455" y="486" width="271" height="30" rx="15" fill="#B9C8DF"/>' + text(480, 546, 'With round 2: $0.58'), KP({ on: 5, now: [], wait: '@checks+450' }));
    s += part('<path d="M1154,478 V524" stroke="#C07F6E" stroke-width="4" stroke-linecap="round"/>' + text(1154, 546, 'At $1.00: stop', { a: 'end', s: 'font-weight:650' }), KP({ on: 5, now: ['5@stops'], wait: '@stops' })) + t.note(1184, 596, 'Example price', { on: 5, wait: '@checks' }, 'end');
    return { s: s, dy: 6, go: d.go };
  };
})();
