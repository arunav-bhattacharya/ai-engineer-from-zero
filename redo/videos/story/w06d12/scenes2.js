/* Steps 9 to 15: three ways in one test, a hub, end dates, who writes the links, when, dos and don'ts, the whole way. */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };

  // step 15: three questions, three ways. The number of questions with all their notes, of 24
  S[15] = function () {
    var s = '', XS = [500, 780, 1060], Y0 = 236, DY = 112, I = [], R = [['One hop', 'Which network ...?', [24, 24, 24], 2, ['@search', '@graph', '@graph']], ['Two hops', 'Which bank ...?', [10, 24, 24], 3, ['@ten', '@graph', '@all']], ['Two hops, no name', 'The water company of ...', [0, 0, 22], 4, ['@zero', '@zero', '@together']]];
    s += ['The search', 'The graph', 'Both together'].map(function (n, i) { return w.txt(XS[i], 152, n, { on: 1, now: ['1@' + ['search', 'graph', 'both'][i]], wait: '@' + ['search', 'graph', 'both'][i] }, { a: 'middle', s: w.bold }); }).join('');
    R.forEach(function (r, j) { var y = Y0 + j * DY; s += w.txt(X, y - 2, r[0], { on: r[3], now: [[r[3] + '@hop'], [r[3] + '@hops'], [r[3] + '@name']][j], wait: 0 }, B) + w.txt(X, y + 32, r[1], { on: r[3], wait: 200 }, { c: 'k' }); r[2].forEach(function (v, i) { I.push({ k: 'r' + j + i + 'x', t: v + ' of 24', w: 212, h: 70, c: v > 20 ? 'mint' : v ? 'sand' : 'clay', fs: 28, d: 44, r: 15, p: P(XS[i], y), b: r[3], at: L(r[3], r[4][i]) + (r[4][i] === r[4][i - 1] ? 260 : 0), way: 'drop', up: 70 }); }); });
    s += w.note(X, 566, 'Real test: how many questions got all the notes that they need', { on: 2, wait: 0 }) + w.ltag('The graph helps the search', X, 610, { on: 5, now: ['5@replace'], wait: '@replace' }) + w.ltag('For questions with two hops', 438, 610, { on: 5, now: ['5@kind'], wait: '@helps' });
    var D = k.blocks('g9', I, { on: 0 }, [2800, '55% 45%']); return { s: s + D.s, go: D.all(5) };
  };

  // step 18: an old link gets an end date
  S[18] = function () {
    var s = '', Y = [206, 350], it = function (key, n, c, x, r, b, at, m) { return Object.assign({ k: key, t: n, w: 236, h: 84, c: c, fs: 28, d: 54, r: 17, p: P(x, r === null ? 278 : Y[r]), b: b, at: at, way: 'drop', up: 70 }, m); };
    s += w.ar('M336,262 C400,220 430,208 486,206', [498, 206], { on: 0 }) + w.ar('M336,296 C400,336 430,348 486,350', [498, 350], { on: 4, wait: '@link' }) + w.ar('M756,206 H884', [896, 206], { on: 0 }) + w.ar('M756,350 H884', [896, 350], { on: 4, wait: L(4, '@link') + 500 });
    s += w.txt(624, 134, 'until November 15', { on: 3, now: ['3@end'], wait: '@end' }, { a: 'middle', s: w.bold }) + w.txt(624, 430, 'from November 15', { on: 4, now: ['4@starts'], wait: '@starts' }, { a: 'middle', s: w.bold }) + w.ltag('Two notes, and the model took the old one', X, 478, { on: 2, off: 3, now: ['2@took'], wait: '@model' });
    s += w.ltag('Not deleted: closed', X, 478, { on: 3, now: ['3@delete'], wait: '@delete' });
    s += h.duo(X, 526, 530, 'A payment in October', 'ClearPath, Cedar Bank', { on: 5, now: ['5@october'], wait: '@october' }, OL) + h.duo(654, 526, 530, 'A payment in December', 'TrustWire, Union Crest Bank', { on: 5, now: ['5@december'], wait: '@december' }, TE);
    var D = k.blocks('d11', [it('a', 'Orchard Water', 'blue', 216, null, 0, 0, { hop: [[1, L(1, '@orchard')]] }), it('b', 'ClearPath', 'violet', 624, 0, 0, 0), it('d', 'Cedar Bank', 'mint', 1034, 0, 0, 0, { hop: [[5, L(5, '@cedar')]] }), it('e', 'TrustWire', 'violet', 624, 1, 1, L(1, '@trustwire')), it('f', 'Union Crest Bank', 'mint', 1034, 1, 4, L(4, '@link', 500), { fs: 26, hop: [[5, L(5, '@bank')]] })], { on: 0 }, [2800, '50% 45%']);
    return { s: s + D.s, dy: -2, go: D.all(5) };
  };

  // step 19: who writes the links
  S[19] = function () {
    k.dir = 'help-bot'; var s = '', Y = 176, W = 1088;
    s += [['Copy each foreign key', 236, 2, '@copies'], ['Read the code by fixed rules', 640, 3, '@reads'], ['Read each note', 1044, 4, '@notes']].map(function (r) { return w.txt(r[1], 264, r[0], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, { a: 'middle' }); }).join('') + w.txt(236, 300, 'always right', { on: 2, now: ['2@right'], wait: '@right' }, { a: 'middle', s: 'font-weight:650;fill:' + GREEN }) + w.txt(640, 300, 'no model', { on: 3, wait: '@rules' }, { a: 'middle', s: 'font-weight:650;fill:' + GREEN }) + w.txt(1044, 300, 'some names are wrong', { on: 4, now: ['4@wrong'], wait: '@names' }, { a: 'middle', s: 'font-weight:650;fill:' + BAD });
    s += w.term(X, 332, W, 176, 'Terminal', { on: 4, now: [], wait: '@notes' }) + w.typ('ty19', X + 12, 400, W - 24, '$ uv run python -m rag.graph_extract', { on: 4, wait: '@notes' }, L(4, '@notes') + 250, 44) + w.cmd(X + 12, 440, W - 24, '"Payments to Pioneer Water"  PAID_THROUGH ...', { on: 5, now: ['5@payments'], wait: '@wrote' }, 1) + w.cmd(X + 12, 478, W - 24, '"Pioneer Water"', { on: 5, now: ['5@not'], wait: '@not' });
    s += h.duo(X, 530, 530, 'Names as the model wrote them', '4 to 6 wrong links', { on: 6, now: ['6@compares'], wait: '@code' }, RE) + h.duo(654, 530, 530, 'Names from your tables', '32 of 32 links right', { on: 6, now: ['6@tables', '6@right'], wait: '@tables' }, TE);
    var it = function (key, n, c, x, b, wd, m) { return Object.assign({ k: key, t: n, w: 300, h: 96, c: c, fs: 31, d: 62, r: 20, p: P(x, Y), b: 1, at: L(1, '@three') + (b - 2) * 260, way: 'drop', up: 90, hop: [[b, L(b, wd)]] }, m); };
    var D = k.blocks('s12', [it('a', k.signed('database', '1. Your tables', 34), 'mint', 236, 2, '@tables'), it('b', k.signed('source', '2. A parser', 34), 'sky', 640, 3, '@parser'), it('m', k.signed('llm', '3. A model', 34), 'sand', 1044, 4, '@model')], { on: 0 }, [2600, '50% 35%']);
    return k.typed({ s: s + D.s, go: D.all(6) }, 6);
  };

  S[21] = function () {
    return { s: h.ask3([['Is the answer in one text?', 'What is the late fee?', 'Yes', 'Keep your search', 'And make it better', 2, 2, '@one', '@keep', '@better', 'No'],
      ['Does it need two facts?', 'From two texts', 'Many', 'Build the links', 'For these facts only', 3, 4, '@two', '@build', '@only', 'Then'],
      ['Many hops, billions of links?', 'A very large company', 'Yes', 'Look at a graph database', 'When you measured a reason', 5, 5, '@many', '@look', '@database']], '@three'), dy: 2 };
  };

  S[22] = function () {
    return { s: h.dos([['Keep the source', 'The number of the note', 2, '@keep', '@source'], ['Two dates for each link', 'Start and end', 3, '@give', '@end'], ['Compare each name', 'With your own tables', 4, '@compare', '@tables'], ['Set a limit', 'Two or three hops', 5, '@set', '@hops']],
      [['Build the graph first', 'Look at your questions first', 6, '@build', '@questions'], ['Follow all links of a hub', 'Take the newest ten', 7, '@follow', '@hub'], ['Delete an old link', 'Close it with a date', 8, '@delete', '@close'], ['Mix the links of two users', 'Put a user id into each row', 9, '@mix', '@users']]), dy: 4 };
  };

  // step 23: the way of a question
  S[23] = function () {
    var s = '', Y = 190, XS = [200, 474, 748, 1052], N = ['Search', 'Links', 'Notes', 'Answer'], C = ['violet', 'sky', 'sand', 'mint'], bt = [2, 2, 3, 3], wd = ['@search', '@links', '@notes', '@answers'];
    [['M318,', ' H350', 362, 2, '@query'], ['M592,', ' H624', 636, 3, '@behind'], ['M866,', ' H916', 928, 3, '@model']].forEach(function (a) { s += w.ar(a[0] + Y + a[1], [a[2], Y], { on: a[3], wait: a[4] }); });
    s += [['finds the start', 2, '@start'], ['two hops', 2, '@follows'], ['go to the model', 3, '@go'], ['with a source', 3, '@source']].map(function (r, i) { return w.txt(XS[i], 288, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, { a: 'middle' }); }).join('') + w.ltag('Cedar Bank. The issue is closed', 700, 330, { on: 4, now: ['4@closes', '4@bank'], wait: '@closes' });
    s += w.paper(X, 384, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['Take 30 real questions', 'From your log', 5, '@thirty', '@log'], ['Count', 'Two facts, two texts', 6, '@count', '@two'], ['Decide', 'Worth the work?', 7, '@know', '@worth']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 492, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 500, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 540, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    var D = k.blocks('w15', XS.map(function (x, i) { return { k: 'b' + i, t: i === 1 ? N[i] : k.signed(['find', '', 'document', 'answer'][i], N[i], 34), w: 216, h: 98, c: C[i], fs: 33, d: 60, p: P(x, Y), b: 0, hop: [[bt[i], L(bt[i], wd[i])]] }; }), { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
