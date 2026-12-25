/* Steps 10 to 18: the second loss, the clerk who knows his pile by heart, the prompt format, the served copy, the rules. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, tok = k.tok, X4 = 770, W4 = 410;

  S[10] = function () {
    var s = h.chart(), PX = h.PX, PY = h.PY, Z = 900, V = 280;
    s += h.curve(h.TR, '#5E9698', { on: 0 }) + h.txt(PX(24), PY(.30), 'training rows', { on: 0 }, { s: 'font-weight:650;fill:#3F7578' });
    s += h.tag('Best at zero? Your guess', PX(66), PY(.36), { on: 1, off: 3, now: [1, 2] });
    s += h.curve(h.VA, '#84749B', { on: 3, wait: '@second' }) + h.txt(PX(64), PY(.24), 'rows that it never saw', { on: 4, wait: '@never' }, { s: 'font-weight:650;fill:#6A5B80' });
    s += h.raw('<circle cx="' + PX(25) + '" cy="' + PY(.101) + '" r="13" fill="none" stroke="' + NAVY + '" stroke-width="3.4"/><path d="M' + PX(25) + ',' + (PY(.101) + 15) + ' V478" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="4 5"/>', { on: 5, wait: '@lowest' }) + h.tag('Lowest: step 25', PX(25) + 10, 570, { on: 5, now: ['5@lowest'], wait: '@twenty' });
    s += h.frames([[Z, 250, V, 128], [Z, 404, V, 128]]) + h.card(Z, 130, V, ['Known rows', 'loss 0 at step 60'], { on: 0, now: [1] }, h.TEAL) + h.card(Z, 250, V, ['New rows', 'lowest at step 25,', 'then it goes up'], { on: 5, now: ['5@lowest'], wait: '@lowest' }, h.PLUM) + h.card(Z, 404, V, ['After step 25', 'it learns the rows', 'by heart'], { on: 6, now: ['6@heart'], wait: '@after' }, h.RED) + h.tag('Overfitting', Z + V / 2, 580, { on: 7, now: ['7@overfitting'], wait: '@name' });
    return { s: s };
  };

  S[11] = function () {
    var s = h.room({ on: 0, now: ['1@olivia', '5@she'] }, { on: 0, now: ['2@clerk', '3@he', '4@he', '6@clerk'] });
    s += h.desk('MailPile', -14, { on: 0, now: ['2@pile'] }, { n: 6, c: h.TC[0] }) + h.desk('MailPile', 18, { on: 4, now: ['4@letter'], wait: '@letter' }, { n: 1 });
    s += h.tag('Clerk', 170, 620, { on: 0, now: ['2@clerk', '3@he', '6@clerk'] }) + h.tag('Olivia', 300, 620, { on: 0, now: ['1@olivia', '5@she'] }) + h.lead('Wrong tray', 590, 620, h.at(h.R, 62, 44, 22), { on: 4, now: ['4@tray'], wait: '@wrong' });
    s += h.paper(X4, 116, W4, 190, 'The same pile again', h.TEAL, { on: 0, now: ['2@again'] }) + [0, 1, 2].map(function (i) { return h.pic('Mail', X4 + 76 + i * 112, 272, 2.5, { on: 0 }, { stamp: h.TC[i] }, 8); }).join('') + h.raw([0, 1, 2].map(function (i) { return '<circle cx="' + (X4 + 76 + i * 112 + 30.5) + '" cy="225" r="17" fill="none" stroke="' + NAVY + '" stroke-width="3"/>'; }).join(''), { on: 3, wait: '@stamp' }) + h.ok(X4 + 378, 240, { on: 3, wait: '@no' });
    s += h.paper(X4, 330, W4, 170, 'A new letter', h.RED, { on: 4, now: ['4@letter'] }) + h.pic('Mail', X4 + 76, 482, 2.5, { on: 4, wait: '@letter' }, { stamp: '#46536E' }, 8) + h.txt(X4 + 146, 460, 'wrong tray', { on: 4, wait: '@wrong' }, h.BAD) + h.no(X4 + 300, 452, { on: 4, wait: '@wrong' });
    s += h.card(X4, 524, W4, ['Stop the practice in time'], { on: 5, now: ['5@stopped'], wait: '@stopped' }, GREEN) + h.tag('Clerk = overfitted model', X4 + W4 / 2 - 6, 622, { on: 6, now: ['6@model'], wait: '@model' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 90, xs = [250, 520, 790, 1060];
    s += h.txt(X, 146, 'The run and its checks', { on: 0 }, B) + h.raw('<path d="M110,230 H1180" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>', { on: 0 });
    [25, 50, 75, 100].forEach(function (v, i) { s += h.raw('<circle cx="' + xs[i] + '" cy="230" r="13" fill="' + (i ? '#A9B2C4' : NAVY) + '"/>', { on: 0 }) + h.txt(xs[i], 190, 'step ' + v, { on: 0 }, i ? h.MID : { a: 'middle', s: B.s }) + h.txt(xs[i], 278, ['0.101', '0.243', '0.164', '0.158'][i], { on: 0 }, { a: 'middle' }); });
    s += h.note(1180, 318, 'loss on unseen rows, one run', { on: 0 }, 'end') + h.cell(155, 300, 190, 60, 'Keep this one', { on: 1, now: ['1@keeps'], wait: '@keeps' }, '#EAF1E8', GREEN, B);
    s += h.paper(X, 396, 520, 130, 'Way 1: train again, fewer steps', h.TEAL, { on: 0, now: ['2@again'] }) + h.mono(X + 26, 498, '--iters 25', { on: 2, wait: '@fewer' }) + h.paper(660, 396, 520, 130, 'Way 2: save a copy at each check', h.PLUM, { on: 2, now: ['2@save'] }) + h.mono(686, 498, '--save-every 25', { on: 2, wait: '@copy' });
    s += h.tag('Stop where the loss on unseen rows is lowest', 640, 590, { on: 3, now: ['3@stop'], wait: '@stop' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', col = function (x, t, c, o) { return h.paper(x, 226, 340, 270, t, c, o); }, X = 90, Y = 470, Z = 850, W = 340;
    s += h.card(X, 112, 480, ['Loss: only a signal'], { on: 0, now: ['1@signal'] }) + h.card(610, 112, 580, ['Real score: right labels of 48 test rows'], { on: 2, now: ['2@score', '2@labels'], wait: '@real' }, GREEN);
    s += col(X, 'Training row', h.TEAL, { on: 0, now: ['4@training'] }) + h.txt(X + 26, 330, 'message', { on: 0 }) + part(k.hi(X + 14, 364, 312) + k.mono(X + 24, 372, '&lt;think&gt;&lt;/think&gt;', {}), { cls: 'code', on: 0, now: ['4@format'] }) + h.txt(X + 26, 430, 'label', { on: 0 }, B);
    s += col(Y, 'Test, the same end', GREEN, { on: 0 }) + h.txt(Y + 26, 330, 'message', { on: 0 }) + h.mono(Y + 26, 372, '&lt;think&gt;&lt;/think&gt;', { on: 4, wait: '@exact' }) + h.txt(Y + 26, 430, 'label', { on: 4, wait: '@format' }, h.GOOD) + h.ok(Y + 300, 422, { on: 4, wait: '@format' });
    s += col(Z, 'Test, another end', h.RED, { on: 0, now: ['3@trap', '5@another'] }) + h.txt(Z + 26, 330, 'message', { on: 0 }) + part(k.hi(Z + 14, 364, 312) + k.mono(Z + 24, 372, '&lt;think&gt;', {}), { cls: 'code', on: 5, now: ['5@shape'], wait: '@another' }) + h.txt(Z + 26, 430, 'reasoning, no label', { on: 5, wait: '@shape' }, h.BAD) + h.txt(Z + 26, 470, 'score: toward zero', { on: 7, wait: '@zero' });
    s += h.tag('In the lab, you break it on purpose', 330, 560, { on: 6, now: ['6@break'], wait: '@break' }) + h.tag('It still knows the labels', 840, 560, { on: 7, now: ['7@knows'], wait: '@knows' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 90, W = 640, Z = 780, V = 400;
    s += h.paper(X, 116, W, 330, 'The same 48 rows', NAVY, { on: 0, now: ['2@rows'] }) + [['The model alone', '@alone'], ['The long prompt', '@prompt'], ['The adapter', '@adapter']].map(function (q, i) { return h.txt(X + 26, 236 + i * 72, q[0], { on: 3, wait: q[1] }, B) + h.cell(X + W - 176, 204 + i * 72, 150, 50, '? of 48', { on: 0 }); }).join('');
    s += h.paper(Z, 116, V, 330, 'The same as in the training', GREEN, { on: 0, now: ['1@same'] }) + h.txt(Z + 66, 226, 'system line', { on: 1, wait: '@system' }) + h.ok(Z + 38, 218, { on: 1, wait: '@system' }) + h.txt(Z + 66, 282, 'prompt format', { on: 1, wait: '@format' }) + h.ok(Z + 38, 274, { on: 1, wait: '@format' }) + h.txt(Z + 26, 372, 'Your run decides', { on: 4, wait: '@run' }, B) + h.txt(Z + 26, 410, 'the page gives no final score', { on: 4, wait: '@page' });
    s += h.cell(X, 480, 300, 64, '1 row = about 2 points', { on: 5, now: ['5@row'], wait: '@row' }) + h.cell(X + 340, 480, 300, 64, '1 or 2 rows = noise', { on: 6, now: ['6@noise'], wait: '@gap' }, '#F6E9E4', h.RED) + h.cell(Z, 480, V, 64, 'Unseen rows, same format', { on: 7, now: ['7@unseen'], wait: '@unseen' }, '#EAF1E8', GREEN, B);
    s += h.raw([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47].map(function (i) { return '<rect x="' + (X + i * 22.7) + '" y="574" width="17" height="26" rx="4" fill="#C48C7D"/>'; }).join(''), { on: 0 });
    s += h.note(X, 628, '48 test rows', { on: 0 });
    return { s: s };
  };

  S[15] = function () {
    var s = h.room(null, { on: 0, now: ['1@clerk', '4@he'] });
    s += h.desk('MailPile', 8, { on: 0 }, { n: 4 }) + h.tag('Clerk', 170, 620, { on: 0, now: ['1@clerk', '4@he'] }) + h.lead('Six trays', 590, 620, h.at(h.R, 62, 44, 22), { on: 0, now: ['4@trays'] });
    s += h.paper(X4, 116, W4, 200, 'In the practice', h.TEAL, { on: 0, now: ['2@practice'] }) + h.pic('Mail', X4 + 100, 290, 3.6, { on: 0 }, { stamp: h.TC[1] }, 8) + h.txt(X4 + 190, 236, 'address', { on: 2, wait: '@address' }, B) + h.txt(X4 + 190, 272, 'on the front', { on: 2, wait: '@front' }) + h.ok(X4 + 360, 228, { on: 2, wait: '@front' });
    s += h.paper(X4, 340, W4, 200, 'In the test', h.RED, { on: 3, now: ['3@test'] }) + h.pic('Mail', X4 + 100, 514, 3.6, { on: 3, wait: '@address' }, { blank: 1 }, 8) + h.txt(X4 + 190, 460, 'nothing in front:', { on: 3, wait: '@address' }) + h.txt(X4 + 190, 496, 'it is on the back', { on: 3, wait: '@back' }, h.BAD);
    s += h.tag('Address side = prompt format', X4 + W4 / 2 - 8, 600, { on: 5, now: ['5@format'], wait: '@side' });
    s += h.tag('Where to look?', 360, 620, { on: 4, now: ['4@look'], wait: '@where' });
    return { s: s };
  };

  S[16] = function () {
    var s = '';
    s += h.net(210, 280, 1.2, 'm16', { on: 0, now: ['3@changes'] }, 'Small model') + h.txt(368, 292, '+', { on: 0 }, { a: 'middle', s: 'font-weight:650;font-size:44px' }) + h.cell(420, 220, 200, 120, ['Adapter', 'only changes'], { on: 0, now: ['1@adapter', '2@adapter'] }, '#F3EEF6', h.PLUM, B);
    s += h.ar([[640, 280], [800, 280]], { on: 3, wait: '@fuses' }) + h.tag('Fuse', 716, 232, { on: 3, now: ['3@fuses'], wait: '@fuses' }) + h.win(820, 140, 360, 280, 'One normal model', 'model', { on: 3, now: ['3@normal'] }, '#EAF1E8') + h.raw('<g transform="translate(1000 306)"><g transform="scale(1.1)">' + k.net('') + '</g></g>', { on: 3, wait: '@saves' });
    s += h.fig('Olivia', 180, 580, 1.4, { on: 0, now: ['1@olivia', '3@she'] }, {}, 0) + h.ltag('Wants it in her bot', 240, 540, { on: 1, now: ['1@bot'], wait: '@use' }) + h.card(600, 480, 580, ['mlx_lm.fuse', 'adds the changes, saves a model folder'], { on: 3, now: ['3@tool'], wait: '@tool' }, h.TEAL);
    s += h.frames([[600, 480, 580, 94]]) + h.note(520, 384, 'not a model by itself', { on: 2, wait: '@alone' }, 'middle');
    return { s: s };
  };

  S[17] = function () {
    var s = '', Y = 116;
    s += h.win(90, Y, 330, 190, 'Bot', 'chat', { on: 0, now: ['2@bot'] }) + h.txt(116, 222, 'one line + message', { on: 2, wait: '@line' }) + h.win(850, Y, 330, 190, 'Server on her Mac', 'serve', { on: 0, now: ['1@model', '4@server'] }, '#EAF1E8') + h.raw('<g transform="translate(1015 238)"><g transform="scale(.82)">' + k.net('') + '</g></g>', { on: 1, wait: '@serves' });
    s += h.ar([[430, 200], [838, 200]], { on: 2, wait: '@sends' }) + h.ar([[838, 260], [430, 260]], { on: 2, wait: '@gets' }) + h.tag('autopay', 634, 304, { on: 2, now: ['2@label'], wait: '@label' }) + h.txt(116, 270, 'gets one label', { on: 2, wait: '@gets' });
    s += h.fig('Olivia', 150, 470, 1.4, { on: 0, now: ['3@she', '4@she'] }, { pose: 'type' }) + h.paper(260, 356, 560, 170, 'The same test, two times', NAVY, { on: 4, now: ['4@test'] }) + h.row(260, 456, 560, 'The adapter', '? of 48', { on: 4, wait: '@same' }) + h.row(260, 504, 560, 'The served copy', '? of 48', { on: 4, now: ['5@lower'], wait: '@server' });
    s += h.frames([[850, 356, 330, 94], [850, 470, 330, 94]]) + h.card(850, 356, 330, ['Lower score?', 'Look at the format'], { on: 5, now: ['5@format'], wait: '@lower' }, h.RED) + h.card(850, 470, 330, ['Your own tests only', 'not for production'], { on: 6, now: ['6@tests', '7@production'], wait: '@only' }, h.OLIVE);
    s += h.tag('Fuse, then check that the score is the same', 640, 608, { on: 8, now: ['8@fuse', '8@same'], wait: '@fuse' });
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 330, W = 850, r = [['Keep the test rows out of the training', 4, '@keep', h.RED], ['Stop when the loss on unseen rows is lowest', 5, '@stop', h.PLUM], ['Use the same prompt format everywhere', 6, '@use', h.TEAL], ['Score the served copy again', 7, '@score', NAVY]];
    s += h.fig('Olivia', 180, 330, 1.9, { on: 0, now: ['1@olivia', '2@she'] }) + h.tag('New messages', 180, 440, { on: 2, now: ['2@messages'], wait: '@messages' }) + h.tag('vs. long prompt', 188, 496, { on: 2, now: ['2@prompt'], wait: '@compares' });
    s += h.frames([0, 1, 2, 3].map(function (i) { return [X + 54, 120 + i * 84, W - 54, 60]; }));
    r.forEach(function (q, i) { var y = 120 + i * 84; s += h.raw('<circle cx="' + (X + 16) + '" cy="' + (y + 30) + '" r="21" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + text(X + 16, y + 38, String(i + 1), { a: 'middle', s: B.s }), { on: 0 }) + h.card(X + 54, y, W - 54, [q[0]], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, q[3]); });
    s += h.paper(X + 54, 470, W - 54, 136, 'Your task: three scores', GREEN, { on: 9, now: ['8@task', '9@train'] }) + [['The model alone', '@alone', 0], ['The long prompt', '@prompt', 270], ['The adapter', '@adapter#2', 540]].map(function (q) { return h.txt(X + 80 + q[2], 576, q[0], { on: 9, wait: q[1] }); }).join('');
    return { s: s };
  };
})();
