/* Steps 12 and 14 to 19: the config, the test with three places, the limit of the server, the repair, when a long text makes sense, the rules, the whole path */
(function () {
  var k = KIT, S = k.S, t = k.n1, w = k.z, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = t.B, KP = t.KP, C = k.tokd;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, WRONG = { s: 'font-weight:650;fill:#8E4636' };

  // step 12: the config of Gemma 3 4B, and its 34 layers as blocks
  S[12] = function () {
    var s = '', X = 96, W = 560, P = { rx: -14, ry: -10 }, gone = { x: 900, y: 0, o: 0, s: .001 }, at = function (i) { return Object.assign({ x: 716 + (i % 12) * 40, y: 196 + Math.floor(i / 12) * 74, z: 0 }, P); }, glob = function (i) { return (i + 1) % 6 === 0; };
    s += w.who('Nina', 640, 420, 2.6, { on: 0, off: '1@opens', now: ['1@nina'] }) + w.ide(X, 106, W, 226, 'config.json', { on: 1, now: ['1@config'], wait: '@opens' }) + [['"num_hidden_layers"', '34', 2, '@thirty'], ['"sliding_window"', '1024', 3, '@window'], ['"sliding_window_pattern"', '6', 3, '@sixth']].map(function (q, i) { return w.src(X + 12, 196 + i * 42, W - 24, i + 1, C.s(q[0]) + ': ' + C.n(q[1]) + ',', { on: 2, now: [q[2] + q[3]], wait: L(2, '@config') + i * 250 }); }).join('');
    s += v.scene(Array.apply(null, Array(34)).map(function (q, i) { return v.solid('g' + i, '', 32, 54, glob(i) ? 'violet' : 'sky', { d: 40, r: 7 }); }).join(''), { on: 0 }, 'gem', [2600, '74% 32%']) + w.txt(696, 134, 'Gemma 3 4B: 34 layers', { on: 2, now: ['2@gemma'], wait: '@gemma' }, B);
    s += w.txt(696, 424, '29 window layers', { on: 4, now: ['4@nine'], wait: '@nine' }, { s: 'font-weight:650;fill:#4C6FA8' }) + w.txt(930, 424, '5 global layers', { on: 4, now: ['4@five'], wait: '@five' }, { s: 'font-weight:650;fill:#7B5BA6' });
    s += w.term(X, 352, W, 154, 'long_context_kv.py', { on: 4, now: [], wait: 0 }) + w.cmd(X + 12, 430, W - 24, 'Gemma 3 4B    5 global  29 window', { on: 4, now: ['4@five'], wait: '@read' }) + w.cmd(X + 12, 470, W - 24, 'Mistral 7B    0 global  32 window', { on: 5, now: ['5@mistral'], wait: '@mistral' });
    s += w.note(X, 536, 'Real output, shortened', { on: 4, wait: '@read' });
    s += w.duo(696, 460, 488, 'Mistral 7B v0.1: 0 global layers', 'No layer keeps page two', { on: 5, now: ['5@keeps'], wait: '@global' }, RED, { on: 5, wait: '@keeps' });
    function rest(n) { for (var i = 0; i < 34; i++) v.move('g' + i, false, [[0, n > 1 ? at(i) : gone]]); }
    var go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (m) { rest(n); if (!m) return; if (n === 2) { var a = L(2, '@thirty', 0); for (var i = 0; i < 34; i++) v.move('g' + i, true, v.drop(at(i), a + i * 28, 420, 20)); } if (n === 3) [5, 11, 17, 23, 29].forEach(function (i, j) { var a = L(3, '@sixth', 0) + j * 150, p = at(i); v.move('g' + i, true, [[0, p], [a, p, v.OUT], [a + 240, Object.assign({}, p, { y: p.y - 16 }), v.IO], [a + 620, p]]); }); }; });
    return { s: s, dy: 6, go: go };
  };

  // step 14: three places in one long text, two small models
  S[14] = function () {
    var s = '', X = 96, P = { x: 900, y: 208, z: 0, rx: -12, ry: -8 }, gone = { x: 900, y: 0, o: 0, s: .001 }, F = [-205, 0, 205], f = function (i) { return v.on(P, { x: F[i], y: 0, z: 14 }); }, R = [204 + 400, 780, 956, 1110];
    s += w.ide(X, 106, 476, 212, 'recall_test.py', { on: 1, now: ['1@test', '2@writes'], wait: '@test' }) + [['PLACES = [', '@writes'], ['  ' + C.s('"start"') + ', ' + C.s('"middle"') + ', ' + C.s('"end"'), '@start'], [']', '@end']].map(function (l, i) { return w.src(X + 12, 184 + i * 36, 452, i + 1, l[0], { on: 2, now: i === 1 ? ['2@start'] : [], wait: l[1] }); }).join('') + w.src(X + 12, 184 + 108, 452, 4, C.f('ask') + '(contract(place))', { on: 3, now: ['3@question'], wait: '@question' });
    s += v.scene(v.shade('t11f', 560, 50, .15) + v.solid('t11', '', 540, 60, 'sand', { d: 60, r: 12 }) + [0, 1, 2].map(function (i) { return v.solid('f11' + i, 'fact', 78, 66, 'blue', { d: 44, fs: 24, r: 10 }); }).join(''), { on: 0 }, 't11s', [2600, '70% 30%']) + ['start', 'middle', 'end'].map(function (q, i) { return w.txt(900 + F[i] * .97, 290, q, { on: 2, now: [], wait: ['@start', '@middle', '@end'][i] }, { a: 'middle', s: B.s }); }).join('') + w.ltag('30,000 tokens', 620, 134, { on: 3, now: ['3@long'], wait: '@long' });
    s += w.paper(X, 336, 1088, 208, 'Found, of 1,000 tests for each place', '#84749B', { on: 4, now: ['4@trained'], wait: '@trained' }) + ['start', 'middle', 'end'].map(function (q, i) { return w.txt([700, 880, 1060][i], 378, q, { on: 4, wait: '@trained' }, { a: 'middle', s: B.s }); }).join('');
    [['Only window layers', ['109', '99', '1,000'], 5, '@window', '@end'], ['One window layer, one global layer', ['1,000', '1,000', '1,000'], 6, '@global', '@three']].forEach(function (r, i) { var y = 440 + i * 56; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="1064" height="48" rx="9"/>' + text(X + 28, y, r[0], B), KP({ on: 4, now: [r[2] + r[3]], wait: L(4, '@models') + i * 400 })) + r[1].map(function (n, j) { return w.txt([700, 880, 1060][j], y, n, { on: r[2], now: [], wait: L(r[2], r[4]) + j * 160 }, Object.assign({ a: 'middle' }, n === '1,000' ? RIGHT : WRONG)); }).join(''); });
    s += w.note(X, 580, 'Real run: one digit in a text of 64 tokens. A guess is right in about 100 of 1,000 texts', { on: 5, wait: '@only' });
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (m) { v.move('t11f', false, [[0, { x: 900, y: 252, z: -60, o: 1 }]]); v.move('t11', false, [[0, P]]); [0, 1, 2].forEach(function (i) { v.move('f11' + i, false, [[0, n > 1 ? f(i) : gone]]); if (n === 2) v.move('f11' + i, m, v.drop(f(i), L(2, ['@start', '@middle', '@end'][i], 0), 560, 40)); }); }; });
    return { s: s, dy: 6, go: go };
  };

  // step 15: only the last part, then the full text. Real output of recall_test.py
  S[15] = function () {
    var s = '', X = 96, W = 704, R2 = 824, RW = 360, row = function (y, p, res, ok, n, q) { return w.cmd(X + 12, y, W - 24, ok ? p + '  found   ' + res : '<tspan fill="#FFA39A">' + p + '  MISSED  ' + res + '</tspan>', { on: n, now: [n + q], wait: q }, ok ? 0 : 1); };
    s += w.duo(X, 106, W, 'Suspect 1: the window layers of the model', 'Suspect 2: the limit of the server', { on: 1, now: ['1@model'], wait: '@model' }, '#84749B', { on: 1, wait: '@second' });
    s += w.duo(R2, 106, RW, 'Ollama: 4,000 tokens', 'Memory below 24 GiB', { on: 2, off: '6@raises', now: ['2@setting'], wait: '@setting' }, RED, { on: 2, off: '6@raises', wait: '@four' }) + w.duo(R2, 106, RW, 'Context length: 32,000', 'She raises the setting', { on: 6, now: ['6@context'], wait: '@raises' }, GREEN, { on: 6, wait: '@raises' });
    s += w.term(X, 214, W, 172, 'recall_test.py --last 4096', { on: 3, now: ['3@sends'], wait: '@sends' }) + row(286, 'start ', '"not mentioned"', 0, 4, '@start') + row(322, 'middle', '"not mentioned"', 0, 4, '@middle') + row(358, 'end   ', '"no; The tenant must not keep..."', 1, 4, '@middle');
    s += w.duo(R2, 220, RW, 'Only the last part', '5,427 tokens read', { on: 3, now: ['3@part', '5@wrong'], wait: '@last' }, RED, { on: 3, wait: '@part' }) + w.ltag('The server cut the text', R2, 350, { on: 5, now: ['5@cut'], wait: '@cut' });
    s += w.chip(X, 414, W, '$ OLLAMA_CONTEXT_LENGTH=32768 ollama serve', { on: 6, now: ['6@name'], wait: '@name' });
    s += w.term(X, 444, W, 172, 'recall_test.py', { on: 7, now: ['7@full'], wait: '@sends' }) + row(516, 'start ', '"no; The tenant must not keep..."', 1, 7, '@finds') + row(552, 'middle', '"no; The tenant must not keep..."', 1, 7, '@finds') + row(588, 'end   ', '"no; The tenant must not keep..."', 1, 7, '@finds');
    s += w.duo(R2, 444, RW, '30,645 tokens read', 'Found in all three places', { on: 7, now: ['7@thirty'], wait: '@thirty' }, GREEN, { on: 7, wait: '@finds' }) + w.note(R2, 574, 'Real runs, qwen3.5:4b, shortened', { on: 4, wait: '@misses' });
    return { s: s, dy: 0 };
  };

  // step 16: the check of the number, the test before each version
  S[16] = function () {
    var s = '', X = 96, W = 688, R2 = 808, RW = 376, D = function (n, y, st, on, now, q) { return w.src(X + 12, y, W - 24, n, st, { on: on, now: now ? [now] : [], wait: q }); };
    s += w.ide(X, 106, W, 262, 'contract_app.py', { on: 0, now: ['1@two'] }) + D(1, 184, 'reply = ' + C.f('ask') + '(contract)', 1, '', '@two') + D(2, 222, 'read = reply[' + C.s('"prompt_eval_count"') + ']', 2, '2@reports', '@reports') + D(3, 260, C.k('if') + ' read &lt; ' + C.f('len') + '(contract) / ' + C.n('8') + ':', 3, '3@small', '@small') + D(4, 298, '    ' + C.k('raise') + ' ' + C.f('RuntimeError') + '(' + C.s('"the server cut the text"') + ')', 3, '3@error', '@error');
    s += w.duo(R2, 112, RW, 'Read: 5,427 tokens', 'Much too small: an error', { on: 3, now: ['3@small'], wait: '@small' }, RED, { on: 3, wait: '@error' }) + w.duo(R2, 230, RW, 'Read: 30,645 tokens', 'The full contract: an answer', { on: 3, now: ['3@answer'], wait: '@answer' }, GREEN);
    s += w.paper(X, 392, W, 172, 'Before each new version', '#5E9698', { on: 4, now: ['4@test'], wait: '@test' }) + ['start', 'middle', 'end'].map(function (q, i) { return part('<rect x="' + (X + 28 + i * 216) + '" y="472" width="196" height="64" rx="14" fill="#EAF1E8" stroke="#BFD6C4" stroke-width="1.4"/>' + k.tick(X + 58 + i * 216, 504) + text(X + 86 + i * 216, 512, q, B), KP({ on: 4, now: [], wait: L(4, '@three') + i * 200 })); }).join('');
    s += w.pr(R2, 392, RW, 104, 'Check the size', 42, { on: 5, now: ['5@pull'], wait: '@teammate' }) + part('<rect x="' + (R2 + RW - 116) + '" y="404" width="104" height="32" rx="16" fill="#8250DF"/><text x="' + (R2 + RW - 64) + '" y="427" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#fff">Merged</text>', KP({ on: 5, wait: '@nina' })) + w.approved(R2 + 22, 472, 'A teammate approved it', { on: 5, now: [], wait: '@reads' }) + w.issue(R2, 516, RW, 128, 'App misses the dog rule', 41, { on: 5, now: ['5@closes'], wait: '@closes' }, { repo: 'contract-app / api', state: 'closed' });
    return { s: s, dy: 0 };
  };

  // step 17: which way for which job
  S[17] = function () {
    var s = '', X = 146, W = 540, RX = 800, RW = 384;
    [['A summary, or two versions', 'The full text is necessary', 'Long context', 'And a test with 3 places', 1, '@summary', '@needs', NAVY], ['One fact in many pages', 'A rule, a price, a date', 'A search', 'Only the right page goes in', 2, '@fact', '@search', NAVY], ['One text, many questions', 'The same contract again', 'The text first', 'The server keeps its work', 3, '@same', '@first', '#5E9698'], ['One short page', 'Nothing to win', 'Normal prompt', 'Keep it simple', 4, '@short', '@nothing', '#8793AC']].forEach(function (r, i) { var y = 112 + i * 124;
      s += w.num(112, y + 47, i + 1, { on: i ? 1 : 0, wait: i ? 200 + i * 200 : 0 }) + w.duo(X, y, W, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, r[7]) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[6] }) + w.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]); });
    return { s: s, dy: 2 };
  };

  S[18] = function () {
    return { s: w.rules(110, 112, [
      ['Test at the real length', 'Not with one page', 1, '@test', '@length'],
      ['Question after the long text', 'Near the end', 2, '@question', '@end'],
      ['Ask for the exact rule', 'You can check it in the text', 3, '@rule', '@check'],
      ['Count the memory', 'For all users at one time', 4, '@memory', '@users']],
      [['Trust the model card', 'It says what goes in', 5, '@trust', '@number'],
      ['Test only a fact at the end', 'Each model finds it there', 6, '@fact', '@end'],
      ['Forget the limit of the server', 'It cuts with no error', 7, '@limit', '@server'],
      ['Send the full book', 'For one small question', 8, '@book', '@question']]), dy: 4 };
  };

  // step 19: the whole path
  S[19] = function () {
    var s = '', P = { rx: -11, ry: -8 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); }, gone = { x: 600, y: 0, o: 0, s: .001 }, N = [['q0', 'Long text', '30,000 tokens', 'sand', 200, 250, 196, 1, '@look'], ['q1', 'Window layers', 'the last tokens', 'sky', 530, 182, 220, 2, '@layers'], ['q2', 'Global layers', 'all tokens', 'violet', 530, 326, 220, 3, '@global'], ['q3', 'Answer', 'the rule, in quotes', 'blue', 826, 250, 200, 3, '@all'], ['q4', 'Test', '3 places', 'mint', 1096, 250, 160, 4, '@test']];
    s += v.scene(N.map(function (n) { return v.solid(n[0], n[1], n[6], 96, n[3], { d: 60, fs: 25, r: 16, sub: n[2] }); }).join(''), { on: 0 }, 'q16', [2600, '50% 36%']);
    s += w.ar('M316,234 C352,234 350,182 392,182', [404, 182], { on: 2, wait: '@layers' }) + w.ar('M316,266 C352,266 350,326 392,326', [404, 326], { on: 3, wait: '@global' }) + w.ar('M656,182 C690,182 680,234 704,234', [716, 234], { on: 3, wait: '@all' }) + w.ar('M656,326 C690,326 680,266 704,266', [716, 266], { on: 3, wait: '@all' }) + w.ar('M942,250 H990', [1002, 250], { on: 4, wait: '@test' });
    s += w.paper(96, 428, 1088, 190, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['Open the config', 'count the global layers', 5, '@config'], ['One fact, 3 places', 'in your longest text', 6, '@fact'], ['Ask each time', 'and compare', 7, '@ask']].forEach(function (r, i) { var x = 112 + i * 354; s += w.num(x + 15, 537, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="508" width="306" height="86" rx="9"/>' + text(x + 46, 545, r[0], B) + text(x + 46, 579, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (m) { N.forEach(function (q) { v.move(q[0], false, [[0, n >= q[7] ? at(q[4], q[5]) : gone]]); if (n === q[7]) v.move(q[0], m, v.drop(at(q[4], q[5]), L(n, q[8], 60), 600, 40)); }); }; });
    return { s: s, dy: 0, go: go };
  };
})();
