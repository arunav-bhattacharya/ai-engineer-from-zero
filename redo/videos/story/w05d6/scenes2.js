/* Steps 10 to 15: the minimum score, the same model for both, the two commands, the change of a page, when you need an index, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw;

  // step 10: three questions on one scale, and a limit between them
  S[10] = function () {
    var s = '', X = 96, W = 1088, X0 = 470, X1 = 980, sx = function (v) { return X0 + (v - .4) / .5 * (X1 - X0); }, Y = [212, 296, 380];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="336" rx="12"/>' + text(X + 26, 154, 'The question', { c: 'k' }) + text(X0, 154, 'Its best score', { c: 'k' }), KP({ on: 0 }));
    [['Can you waive my late fee?', .82, 1, 0, '@chunk', '#7FA487', 0], ['How do I bake bread?', .52, 2, 0, '@best', CLAY, 1], ['Is my password safe?', .59, 4, 0, '@gets', '#7FA487', 0]].forEach(function (q, i) { var y = Y[i];
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 36) + '" width="' + (W - 20) + '" height="' + (i === 1 ? 80 : 62) + '" rx="10"/>' + text(X + 26, y + 4, q[0], B) + '<path d="M' + X0 + ',' + (y - 4) + ' H' + X1 + '" stroke="#E3E9F3" stroke-width="8" stroke-linecap="round"/>', KP({ on: q[2], now: [q[2]], wait: q[3] })) + part('<circle cx="' + sx(q[1]) + '" cy="' + (y - 4) + '" r="13" fill="' + q[5] + '" stroke="#fff" stroke-width="3"/>' + text(1040, y + 4, q[1].toFixed(2), { a: 'middle', s: w.bold }), KP({ on: q[2], wait: q[4] })); });
    s += w.txt(X + 26, 330, 'Best chunk: a bank account', { on: 2, wait: '@bank' }, { c: 'k' });
    s += part('<path d="M' + sx(.5) + ',176 V408" stroke="' + CLAY + '" stroke-width="3" stroke-dasharray="4 8" stroke-linecap="round"/>' + text(sx(.5), 436, '0.5', { a: 'middle', s: w.BAD.s }), KP({ on: 3, off: '5@sets', now: ['3@guess'], wait: '@minimum' })) + w.txt(1160, 300, 'passes', { on: 3, off: '5@below', wait: '@gets' }, { a: 'end', s: w.BAD.s });
    s += part('<path d="M' + sx(.55) + ',176 V408" stroke="#4680DB" stroke-width="4" stroke-linecap="round"/>' + text(sx(.55), 436, '0.55', { a: 'middle', s: w.bold }), KP({ on: 5, now: ['5@minimum'], wait: L(5, '@sets') + 420 })) + w.txt(1160, 300, 'out', { on: 5, wait: L(5, '@below') + 420 }, { a: 'end', s: w.BAD.s }) + w.txt(1160, 216, 'in', { on: 5, wait: '@below' }, { a: 'end', s: w.G.s }) + w.txt(1160, 384, 'in', { on: 5, wait: '@below' }, { a: 'end', s: w.G.s });
    s += t.msg(X, 468, ['How do I bake bread?'], { on: 5, wait: '@below' }) + t.msg(X + 300, 468, ['I do not know.'], { on: 5, now: ['5@know'], wait: '@say' }, { fill: '#fff' });
    s += k.duo(X, 544, 532, '10 questions with an answer', 'Note the lowest score', { on: 6, now: ['6@ten'], wait: '@ten' }, '#7FA487') + k.duo(652, 544, 532, '10 questions with no answer', 'Note the highest score', { on: 6, wait: '@do' }, CLAY);
    return { s: s, dy: 0 };
  };

  // step 11: two models, two ways to turn meaning into numbers
  S[11] = function () {
    var s = '', X = 96, W = 532, R = 652;
    s += w.block(X, 112, 190, 64, 'A chunk', SAND[0], SAND[1], { on: 1, now: ['1@index'], wait: 0 }) + w.block(X, 206, 190, 64, 'A question', BLUE[0], BLUE[1], { on: 1, wait: '@index' });
    s += k.part(k.label(0, 144, 'The index is useless', null, { left: 360 }), { on: 1, off: 2, wait: '@useless' }) + k.part(k.label(0, 238, 'And no error comes', null, { left: 360 }), { on: 1, off: 2, wait: '@no' });
    [['Model A', 2.7, 144, '@a', '@index'], ['Model B', 5.3, 238, '@b', '@question']].forEach(function (q, i) { var y = q[2]; s += w.ar('M296,' + y + ' H336', [348, y], { on: 2, wait: i ? 500 : 0 }) + w.block(360, y - 32, 170, 64, q[0], '#EDE6F6', '#BBA7DB', { on: 2, now: [i ? '3@b' : '3@a'], wait: i ? '@own' : '@model' }) + w.ar('M540,' + y + ' H580', [592, y], { on: 2, wait: '@turn' }) + t.vec(608, y - 12, 12, q[1], { on: 2, wait: '@numbers' }); });
    s += w.block(970, 159, 214, 64, 'A score', BAD[0], BAD[1], { on: 4, now: ['4@scores'], wait: '@scores' }) + w.txt(1077, 260, 'It means nothing', { on: 4, now: ['4@nothing'], wait: '@mean' }, { a: 'middle', s: w.BAD.s }) + k.part(k.label(1077, 126, 'No error comes'), { on: 4, now: ['4@still'], wait: '@still' });
    // the same text gets other numbers from each model
    s += part('<rect class="sheet" x="' + X + '" y="330" width="1088" height="236" rx="14"/>' + text(X + 28, 376, 'The same text in both models: “late fee”', B), KP({ on: 2, off: 5, now: [], wait: '@own' })) + [['Model A', 2.7, 436], ['Model B', 5.3, 506]].map(function (q, i) { return w.txt(X + 28, q[2] + 8, q[0], { on: 2, off: 5, wait: '@turn' }) + t.vec(X + 160, q[2] - 14, 20, q[1], { on: 2, off: 5, wait: '@numbers' }, 28); }).join('') + w.txt(X + 1060, 479, 'Different numbers', { on: 2, off: 5, now: ['4@nothing'], wait: '@numbers+500' }, { a: 'end', s: w.BAD.s });
    s += w.ide(X, 306, W, 206, 'rag/index/meta.json', { on: 5, now: ['5@settings'], wait: 0 }, '') + [['"embed_model"', st('"nomic-embed-text"') + ',', '@name'], ['"dims"', '768,', '@file'], ['"chunks"', '27', '@file']].map(function (q, i) { return w.src(X + 12, 388 + i * 40, W - 24, i + 2, '  ' + q[0] + ': ' + q[1], { on: 5, now: i ? (i === 1 ? ['6@length'] : []) : ['5@name'], wait: q[2] }); }).join('');
    s += k.duo(R, 306, W, 'Ingest writes the name', 'The model that made the index', { on: 5, now: ['5@writes'], wait: '@writes' }, '#84749B') + k.duo(R, 418, W, 'The search reads it there', 'And it uses the same model', { on: 5, now: ['5@reads'], wait: '@search' }, '#8DA3C4');
    s += w.term(X, 536, 1088, 98, 'Terminal: the last line of the error', { on: 6, now: ['6@stops'], wait: 0 }) + w.cmd(X + 14, 606, 1060, no('ValueError: Question vector has 512 dims, index has 768. Rebuild the index.'), { on: 6, now: ['6@message'], wait: '@wrong' }, 1);
    return { s: s, dy: 0 };
  };

  // step 12: a real run of the two files
  S[12] = function () {
    k.dir = 'help-bot';
    var s = '', X = 330, W = 854, ln = function (y, q, op, bad) { return w.cmd(X + 14, y, W - 28, q, op, bad); };
    s += w.who('Daniel', 200, 420, 1.9, { on: 0, now: ['1@daniel'] });
    s += w.term(X, 112, W, 384, 'Terminal', { on: 0, now: ['1@terminal'] }) + w.typ('ty12', X + 14, 182, W - 28, '$ uv run python -m rag.ingest', { on: 1, now: ['2@first'], wait: 0 }, L(1, '@runs'), 42) + ln(218, yes('Indexed 27 chunks, 768 dims, model=nomic-embed-text'), { on: 2, now: ['2@chunks'], wait: '@builds' });
    s += ln(272, '$ uv run python -m rag.retrieve \\', { on: 3, now: ['3@second'], wait: '@second' }) + ln(308, '    "Can you waive my late fee?"', { on: 3, now: ['3@question'], wait: L(3, '@second') + 200 });
    [['0.818', 'Courtesy waiver'], ['0.681', 'Fee amount'], ['0.678', 'When a late fee applies'], ['0.663', 'Credit reporting']].forEach(function (q, i) { s += ln(350 + i * 37, '  ' + q[0] + '  keep  late-fees.md &gt; ' + (i ? q[1] : yes(q[1])), { on: 4, now: i ? [] : ['4@waiver'], wait: L(4, '@four') + i * 220 }); });
    s += w.block(X, 518, 415, 70, 'Now: it finds the text', OK[0], OK[1], { on: 5, wait: 0 }) + w.block(X + 439, 518, 415, 70, 'Part two: it writes an answer', BLUE[0], BLUE[1], { on: 5, now: ['5@part'], wait: '@answer' });
    s += part(k.small(X, 628, 'Real run. The first line of the second output is left out'), KP({ on: 4, wait: '@four' }));
    return k.typed({ s: s, dy: 2 }, 5);
  };

  // step 14: three questions
  S[14] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 256, 396], P = [['Do all pages fit into one prompt?', 'And they stay short', 'No index', 'You pay for all text, each time', 2, '@fit', '@send', '3@pay', '#7FA487'], ['Some hundred pages?', 'And one program', 'Three files', 'No server to run', 4, '@hundred', '@files', '4@enough', '#7FA487'], ['A million chunks?', 'Or many programs that write', 'A database', 'Many can write at one time', 5, '@many', '@database', '5@use', '#8DA3C4']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] }, z = r[7].split('@');
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@always', 0) + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4] + r[5]], wait: L(1, '@index', 0) + i * 420 }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], {}, { on: +z[0], wait: '@' + z[1] }); });
    s += part('<rect class="sheet" x="96" y="530" width="1088" height="92" rx="12"/>', KP({ on: 6, now: [], wait: 0 })) + w.txt(124, 586, 'Then:', { on: 6, wait: 0 }, B) + w.txt(204, 586, 'ingest writes to the database, the search reads from it', { on: 6, now: ['6@reads'], wait: '@writes' }) + w.txt(1160, 586, 'The bot: the same', { on: 6, now: ['6@same'], wait: '@same' }, { a: 'end', s: w.G.s });
    return { s: s, dy: 2 };
  };

  S[15] = function () {
    return { s: k.dos([
      ['Look at the pages first', 'An old copy gives an old answer', 2, '@look', '@old'],
      ['Put the title into each chunk', 'It makes sense alone', 3, '@put', '@sense'],
      ['Save the name of the model', 'The search needs the same one', 4, '@save', '@same'],
      ['Build again after each change', 'The index is a copy', 5, '@build', '@copy']], [
      ['Choose the minimum by feeling', 'Measure it with your questions', 6, '@choose', '@measure'],
      ['Trust a high score alone', 'The old fee had one too', 7, '@trust', '@old'],
      ['Start with a database server', 'It only adds work here', 8, '@start', '@adds'],
      ['Cut inside a sentence', 'Cut at a heading or a paragraph', 9, '@cut', '@heading']]), dy: 2 };
  };
})();
