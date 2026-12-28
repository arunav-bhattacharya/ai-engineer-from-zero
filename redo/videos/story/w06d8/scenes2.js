/* Steps 10 to 14: the printed prompt, eighteen questions, the version conflict, when a framework is worth it, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, VIO = C.VIO, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw;

  S[10] = function () {
    var s = '', X = 96, W = 800, R = 924, RW = 260, ln = function (i, q, op, bad) { return w.cmd(X + 14, 188 + i * 40, W - 28, q, op, bad); }, who = function (i, n, q, c, op, sign) { return w.block(R, 174 + i * 40, RW, n * 40 - 10, q, c[0], c[1], op, sign); };
    s += w.term(X, 112, W, 380, 'The real prompt', { on: 1, now: ['1@prompt'], wait: 0 });
    s += ln(0, 'You are an expert Q&amp;A system ...', { on: 2, wait: '@framework' }) + ln(1, '1. ' + no('Never directly reference the given'), { on: 2, now: ['3@never'], wait: L(2, '@framework') + 250 }, 1) + ln(2, no('   context in your answer.'), { on: 2, now: ['3@context'], wait: L(2, '@framework') + 250 }, 1) + ln(4, 'file_path: /Users/grace/rag/docs/late-fees.md', { on: 2, now: ['5@path'], wait: L(2, '@framework') + 500 }) + ln(5, 'The late fee is $30.', { on: 1, now: ['4@text'], wait: '@prints' }) + ln(7, 'Query: ' + yes('How much is the late fee?'), { on: 1, now: ['2@question'], wait: '@goes' });
    s += who(0, 5, 'The framework', BAD, { on: 2, now: ['2@framework'], wait: '@framework' }) + who(5, 1.2, 'Her pages', SAND, { on: 2, now: ['4@pages'], wait: 0 }, 'document') + who(7, 1.2, 'The question', BLUE, { on: 2, now: ['2@question'], wait: '@question' }, 'question');
    s += k.duo(X, 520, 530, 'So: no source in the answer', 'And a user name goes to the model', { on: 4, now: ['4@must'], wait: '@must' }, CLAY, 0, { on: 5, wait: '@user' }) + k.duo(654, 520, 530, 'Her own prompt', 'Now: “The late fee is $30.” [late-fees.md]', { on: 6, now: ['6@prompt'], wait: '@gives' }, '#7FA487', 0, { on: 6, wait: '@source' });
    return { s: s, dy: 0 };
  };

  // step 11: four bots, one table
  S[11] = function () {
    var s = '', X = 96, W = 1088, Y = 222, H = 80, A = [X + 28, X + 440, X + 790, X + 1060], R = [['Her own code', 16, 129, 'yes', 2, '@own'], ['LangChain', 15, 70, 'yes', 2, '@langchain'], ['LlamaIndex, her values', 15, 72, 'yes', 2, '@llamaindex'], ['LlamaIndex, nothing set', 17, 10, 'never', 3, '@nothing']];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="400" rx="12"/>' + text(A[0], 156, 'The bot', { c: 'k' }) + text(A[1], 156, 'Right, of 18', { c: 'k' }) + '<path d="M' + (X + 24) + ',176 H' + (X + W - 24) + '" stroke="#DCE4F1" stroke-width="2"/>', KP({ on: 0, now: [] })) + w.txt(A[2], 156, 'Lines', { on: 5, now: ['5@code'], wait: 0 }, { a: 'end', c: 'k' }) + w.txt(A[3], 156, 'Names a source', { on: 4, now: ['4@source'], wait: 0 }, { a: 'end', c: 'k' });
    R.forEach(function (r, i) { var y = Y + i * H, last = i === 3;
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 40) + '" width="' + (W - 20) + '" height="66" rx="10"/>' + text(A[0], y, r[0], B), KP({ on: 1, now: [r[4] + r[5]].concat(last ? ['4@bot'] : []), wait: L(1, '@each') + i * 260 })) + (i ? part('<path d="M' + (X + 24) + ',' + (y - 47) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: 0 })) : '');
      s += part('<rect x="' + A[1] + '" y="' + (y - 21) + '" width="180" height="26" rx="8" fill="#EDF1F8"/><rect x="' + A[1] + '" y="' + (y - 21) + '" width="' + r[1] * 10 + '" height="26" rx="8" fill="' + (last ? '#8FAFE3' : '#4680DB') + '"/>' + text(A[1] + 194, y, String(r[1]), B), KP({ on: r[4], wait: r[5] }));
      s += w.txt(A[2], y, i === 3 ? 'about 10' : String(r[2]), { on: 5, wait: L(5, i === 3 ? '@ten' : '@seventy') + (i === 3 ? 0 : i * 160) }, { a: 'end', s: w.bold }) + w.txt(A[3], y, r[3], { on: 4, wait: last ? '@none' : '@answers' }, { a: 'end', s: (last ? w.BAD : w.G).s }); });
    s += w.ok(X + 14, 566, { on: 6, wait: '@less' }) + w.txt(X + 42, 574, 'Less code', { on: 6, now: ['6@yes'], wait: '@less' }, B) + w.no(X + 254, 566, { on: 6, wait: '@better' }) + w.txt(X + 282, 574, 'Better answers: not shown', { on: 6, now: ['6@show'], wait: '@better' }, B) + part(k.small(X + W, 574, 'qwen3.5:4b, one run for each bot', 'end'), KP({ on: 2, wait: 0 }));
    return { s: s, dy: 2 };
  };

  // step 12: two needs, no version; two projects; and a default of the model
  S[12] = function () {
    var s = '', X = 96, W = 1088;
    s += k.duo(X, 112, 340, 'langchain-anthropic', 'It needs a version below 2', { on: 2, now: ['2@langchain'], wait: 0 }, CLAY, 0, { on: 2, wait: '@below' }) + k.duo(844, 112, 340, 'Her code: llm.py', 'It needs 2.3 or newer', { on: 3, now: ['3@code'], wait: 0 }, '#8DA3C4', 0, { on: 3, wait: '@newer' }) + w.block(470, 112, 340, 94, 'The Claude library', SAND[0], SAND[1], { on: 1, now: ['1@libraries', '2@library'], wait: '@libraries' }, 'claude');
    s += w.txt(640, 258, 'The framework and your code: two versions?', { on: 1, off: 2, wait: '@they' }, { a: 'middle' });
    k.dir = 'help-bot';
    s += w.term(X, 230, W, 132, 'Terminal', { on: 2, now: ['3@install'], wait: '@needs' }) + w.typ('ty12', X + 14, 303, W - 28, '$ uv add langchain-anthropic==1.7.6', { on: 2, wait: '@needs' }, L(2, '@needs') + 400, 45) + w.cmd(X + 14, 341, W - 28, no('your project\'s requirements are unsatisfiable'), { on: 3, now: ['3@stops'], wait: '@fits' }, 1);
    s += k.duo(X, 386, 532, 'One project for each framework', 'envs/langchain and envs/llamaindex', { on: 4, now: ['4@project'], wait: '@gives' }, '#7FA487', 0, { on: 4, wait: '@own' }) + k.duo(652, 386, 532, 'Exact versions', 'They are in the file uv.lock', { on: 4, now: ['4@exact'], wait: '@exact' }, '#7FA487');
    s += part('<rect class="sheet" x="' + X + '" y="504" width="' + W + '" height="128" rx="12"/>', KP({ on: 5, wait: 0 }));
    [['The model thinks first', 700, '2 minutes, then a stop', 6, '@two', CLAY, 5, '@thinks'], ['Without this step', 9, '1.3 seconds', 7, '@same', '#7FA487', 7, 0]].forEach(function (q, i) { var y = 552 + i * 50; s += w.txt(X + 26, y, q[0], { on: q[6], wait: q[7] }, B) + part('<rect x="' + (X + 330) + '" y="' + (y - 20) + '" width="' + (i ? 9 : 420) + '" height="24" rx="' + (i ? 4 : 8) + '" fill="' + q[5] + '"/>' + text(X + 330 + (i ? 9 : 420) + 18, y, q[2]), KP({ on: q[3], wait: q[4] })); });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[13] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 248, 380], P = [['Many kinds of sources?', 'PDF files, a wiki, tickets', 'A framework', 'Its loaders read them', 2, '@many', '@loaders', '@use', '#8DA3C4'], ['An agent that asks a person?', 'Before it acts', 'A framework', 'It has a ready one', 3, '@agent', '@take', '@ready', '#8DA3C4'], ['A small and fixed flow?', 'Search, then answer', 'Plain code', 'You see all that it does', 4, '@small', '@plain', '@enough', '#7FA487']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@three') + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: i ? r[4] : 1, now: [r[4] + r[5]], wait: i ? 0 : '@questions' }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], {}, { on: r[4], wait: r[7] }); });
    s += part('<rect class="sheet" x="96" y="506" width="1088" height="112" rx="12"/>', KP({ on: 5, now: [], wait: 0 })) + w.txt(124, 572, 'Grace:', { on: 5, wait: '@grace' }, B) + w.txt(214, 572, 'plain code, with a table that shows why', { on: 5, now: ['5@keeps'], wait: '@keeps' }) + w.ok(1140, 564, { on: 5, wait: '@show' });
    return { s: s, dy: 2 };
  };

  S[14] = function () {
    return { s: k.dos([
      ['Print one real prompt', 'You see each rule in it', 2, '@print', '@see'],
      ['Set the size and the number', 'Your pages are not the examples', 3, '@set', '@pages'],
      ['Write down exact versions', 'An update can change a default', 4, '@write', '@update'],
      ['Ask your test questions again', 'After each update', 5, '@ask', '@after']], [
      ['Choose by the number of lines', 'Short code can hide a fault', 6, '@choose', '@short'],
      ['Start with an agent', 'More steps, and each can fail', 7, '@start', '@steps'],
      ['Mix two in one project', 'Their libraries can collide', 8, '@put', '@libraries'],
      ['Trust one more right answer', '18 questions are too few', 9, '@trust', '@eighteen']]), dy: 2 };
  };
})();
