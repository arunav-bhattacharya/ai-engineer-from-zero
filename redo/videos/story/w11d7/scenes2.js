/* Steps 9 to 15: the memory of the card, the notes by hand, the shutdown list, the crash of a training, when, dos and don'ts, half a page.
   Gemma 3 4B with 32,768 tokens: 4,352 MiB if all 34 layers keep all of it, 756 MiB with its windows. Card: 24 GB, weights about 8.6 GB in 16 bits. The dates: the deprecations page of OpenAI. */
(function () {
  var k = KIT, S = k.S, t = k.g, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd;

  // step 9: the card as a tray that gets full
  S[9] = function () {
    var P = { x: 640, y: 230, rx: -12 }, W = 1060, H = 224, F = { d: 56, r: 16, fs: 25 }, items = [{ k: 'm', t: k.signed('llm', 'The model', 30), sub: 'One time', w: 330, h: 126, c: 'slate', f: { d: 60, r: 18, fs: 28 }, x: -344, y: 26, z: -12, up: 150, path: [[1, 'drop', L(1, '@numbers', 0), 760], [5, 'hop', L(5, '@model', 0)]] }], i;
    for (i = 0; i < 4; i++) items.push({ k: 'c' + i, t: 'Notes', sub: 'Customer ' + (i + 1), w: 132, h: 126, c: 'sky', f: F, x: -96 + i * 142, y: 26, z: -12, up: 150, path: [[2, 'drop', L(2, '@customer', 0) + i * 260, 700], [4, 'out', L(4, '@long', 100) + i * 60]] });
    items.push({ k: 'x', t: 'Notes of one customer', sub: 'A very long text', w: 560, h: 126, c: 'clay', f: { d: 56, r: 16, fs: 27 }, x: 118, y: 26, z: -12, dx: 300, path: [[4, 'slide', L(4, '@long', -400), 760], [5, 'out', 40]] });
    for (i = 0; i < 4; i++) items.push({ k: 'd' + i, t: 'Notes', sub: 'Customer ' + (i + 1), w: 132, h: 126, c: 'sky', f: F, x: -96 + i * 142, y: 26, z: -12, up: 150, path: [[5, 'drop', L(5, '@notes', 0) + i * 120, 640]] });
    var d = k.d3({ id: 'k9', P: P, W: W, H: H, g: { d: 84 }, title: k.signed('gpu', 'The memory of the card', 26), items: items, cam: [2600, '50% 34%'] }), s = d.s;
    s += t.duo(96, 390, 532, 'KV cache', 'The notes on each token of the text', { on: 2, now: ['2@notes', '3@cache'], wait: '@notes' }, '#8DA3C4', 0, { on: 2, wait: '@token' }) + t.duo(652, 390, 532, 'It grows with the length', 'One long text can take ten places', { on: 3, now: ['3@length', '4@ten'], wait: '@grow' }, RED, 0, { on: 4, wait: '@ten' });
    s += t.duo(96, 498, 1088, 'Memory = the model + the notes of each customer', 'All customers at the same time', { on: 5, now: ['5@add'], wait: '@add' }, NAVY, 0, { on: 5, wait: '@same' });
    return { s: s, dy: 6, go: d.go };
  };

  // step 10: the notes by hand
  S[10] = function () {
    var s = '', X = 96, bar = function (y, n, c, tx, sub, val, b, wd, now) { return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 14) + '" width="1068" height="66" rx="10"/>' + text(X + 28, y + 12, tx, B) + text(X + 28, y + 40, sub, t.GREY) + '<rect x="470" y="' + (y + 2) + '" width="500" height="34" rx="17" fill="#EEF2F9"/><rect x="470" y="' + (y + 2) + '" width="' + n + '" height="34" rx="17" fill="' + c + '"/>' + text(1160, y + 27, val, { a: 'end', s: 'font-weight:650' }), KP({ on: b, now: now, wait: wd })); };
    s += t.ide(X, 106, 1088, 122, 'config.json and a pencil', { on: 1, now: ['1@hand', '1@settings'], wait: 0 }) + t.src(X + 12, 194, 1064, 0, '"num_hidden_layers": ' + C.n('34') + ',  "num_key_value_heads": ' + C.n('4') + ',  "head_dim": ' + C.n('256'), { on: 1, off: '2@formula', now: ['1@numbers'], wait: '@numbers' }) + t.src(X + 12, 194, 1064, 0, 'notes = ' + C.n('2') + ' × layers × heads × head size × bytes × tokens', { on: 2, now: ['2@formula'], wait: '@formula' });
    s += t.paper(X, 248, 1088, 216, 'Notes for one customer, with 32,768 tokens', NAVY, { on: 2, now: [], wait: '@long' }) + bar(326, 480, '#DDA08F', 'Each layer: the full text', '34 layers', '4,352 MiB', 3, '@four', ['3@four']) + bar(398, 83, '#8CC7A4', 'Most layers: a window', '5 full, 29 with 1,024 tokens', '756 MiB', 5, '@less', ['5@less']);
    s += t.duo(X, 486, 532, 'A window', 'Only the last part of the text', { on: 4, now: ['4@window'], wait: '@last' }, '#8DA3C4', 0, { on: 4, wait: '@part' }) + k.duoI('gpu', 652, 486, 532, 'A card with 24 GB', '19 customers, and not 3', { on: 6, now: ['6@nineteen'], wait: '@card' }, t.G, { on: 6, wait: '@nineteen' });
    s += t.note(1184, 614, 'Gemma 3 4B in 16 bits, weights 8.6 GB. Calculated, with no other needs', { on: 6, wait: '@card' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 11: the list of the vendor, and the search in the code
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 430, X + 730];
    s += t.grid(X, 106, W, 52, 62, CC, [['The page of the vendor', { on: 1, wait: '@page' }], ['It stops', { on: 1, wait: '@shutdowns' }], ['New name', { on: 2, wait: '@new' }]], [
      [['gpt-4o', { on: 2, wait: '@name' }, B, 370], ['January 14, 2027', { on: 2, wait: '@date' }], ['gpt-6-luna', { on: 2, wait: '@new' }]],
      [['gpt-4.1', { on: 2, now: ['3@label'], wait: '@name' }, B, 370], ['January 14, 2027', { on: 2, now: ['3@january', '4@date'], wait: '@date' }], ['gpt-6-luna', { on: 2, wait: '@new' }]],
      [['Fine-tuning by yourself', { on: 2, wait: '@name' }, B, 370], ['December 15, 2026', { on: 2, wait: '@date' }], ['none', { on: 2, wait: '@new' }]]], { on: 0 });
    s += t.term(X, 364, W, 132, 'Terminal', { on: 3, now: ['3@code'], wait: 0 }) + t.typ('ty11', X + 12, 434, W - 24, '$ grep -rn "gpt-4.1" src/', { on: 3, now: [], wait: 0 }, L(3, '@looks', 0), 45) + t.cmd(X + 12, 472, W - 24, '<tspan fill="#FFA39A">src/label_job.py:12:MODEL = "gpt-4.1"</tspan>', { on: 3, now: ['3@label'], wait: '@model' }, 1);
    s += k.duoI('test', X, 512, 532, 'A small test looks each week', 'Is one of our names on the list?', { on: 4, now: ['4@test'], wait: '@test' }, 0, { on: 4, wait: '@list' }) + k.duoI('llm', 652, 512, 532, 'Your own model has no such date', 'But the updates are your work', { on: 5, now: ['5@own', '5@updates'], wait: '@own' }, 0, { on: 5, wait: '@updates' });
    s += t.note(1184, 636, 'Three rows of the list of OpenAI, December 2026', { on: 2, wait: '@date' }, 'end');
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 12: the track with its files, and the crash
  S[12] = function () {
    var T = { rx: -11 }, X0 = 130, U = 20.6, at = function (n, y, m) { return Object.assign({ x: X0 + n * U, y: y, z: 0 }, T, m); }, items = [], i, s = '';
    for (i = 0; i < 9; i++) items.push({ k: 's' + i, t: (i + 1) * 5, w: 90, h: 58, c: 'white', c2: i === 8 ? 'clay' : 'sky', f: { d: 34, r: 14, fs: 24 }, at: at(i * 5 + 2.5, 300), path: [[0], i === 8 ? [4, 'hop', L(4, '@stops', 0), 760, 0, 1] : [2, 'hop', L(2, '@run', 0) + i * 170, 560, 0, 1]] });
    [20, 40].forEach(function (n, j) { items.push({ k: 'f' + j, t: 'File ' + n, w: 150, h: 60, c: 'mint', f: { d: 32, r: 16, fs: 25 }, at: at(n - 2.5, 196), up: 90, path: [[2, 'drop', L(2, '@twenty', 0) + j * 600, 680]].concat(j ? [[5, 'hop', L(5, '@loads', 0)]] : []) }); });
    items.push({ k: 'h', t: '♥ file 40', w: 176, h: 58, c: 'violet', f: { d: 30, r: 28, fs: 24 }, at: at(47.6, 196, { x: 1096 }), dx: 160, path: [[3, 'slide', L(3, '@sign', 0), 680], [5, 'hop', L(5, '@reads', 0)]] });
    var d = k.d3({ id: 'k12', g: 0, cam: [2500, '50% 36%'], items: items }); s += d.s;
    s += t.txt(96, 132, 'The training, step after step', { on: 1, now: ['1@train'], wait: '@train' }, B) + t.ar('M' + (X0 + 45.6 * U) + ',352 C' + (X0 + 44 * U) + ',392 ' + (X0 + 40.5 * U) + ',392 ' + (X0 + 39.2 * U) + ',356', [X0 + 38.8 * U, 346], { on: 5, now: ['5@goes'], wait: '@goes' }, GREEN, { a: -106 }) + t.mid(X0 + 42.2 * U, 408, 'Go on from 40', { on: 5, wait: '@goes' }, t.G);
    s += t.duo(96, 436, 340, 'Checkpoint', 'A file at every 20 steps', { on: 2, now: ['2@checkpoint'], wait: '@file' }, '#7FA487', 0, { on: 2, wait: '@twenty' }) + t.duo(470, 436, 340, 'Heartbeat', 'Alive, and the last file', { on: 3, now: ['3@heartbeat'], wait: '@sign' }, '#84749B', 0, { on: 3, wait: '@name' }) + t.duo(844, 436, 340, 'Step 45: it stops', 'Steps 41 to 45 are lost', { on: 4, now: ['4@stops', '5@try'], wait: '@forty' }, RED, 0, { on: 5, wait: '@try' });
    s += t.mid(640, 412, 'The computer can stop in the night', { on: 1, off: 2, now: [], wait: '@computer' }, { s: 'font-weight:650' });
    s += part(label(640, 572, 'Only 5 steps run again'), { on: 6, now: ['6@five'], wait: '@five' });
    return { s: s, dy: 4, go: d.go };
  };

  // step 13: when
  S[13] = function () {
    var s = '', A = [['Must the data stay with you?', 'Bank or health data', 'Yes', 'Test an open model first', 'On your own computer', 2, 2, '@house', '@open', '@test'], ['Millions of small, equal jobs?', 'Labels for messages', 'Yes', 'A small model of your own', 'It can be cheaper', 3, 3, '@small', '@model', '@cheaper'], ['The best answers, hard cases?', 'A long contract', 'Yes', 'Stay with the vendor', 'And watch the dates', 4, 4, '@hard', '@vendor', '@dates']]; A.n0 = 2;
    s += t.duo(420, 250, 440, 'A team that pays for a model', 'Do we need our own?', { on: 0, off: 2, now: ['1@question', '1@team'] }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@pays' });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Many teams do both', 'The small job on their own model, the hard one at the vendor', { on: 5, now: ['5@both'], wait: '@both' }, '#8E9F66', 0, { on: 5, wait: '@small' });
    return { s: s, dy: 6 };
  };

  // step 14: dos and don'ts
  S[14] = function () {
    return { s: t.dos([
      ['Keep one test for all models', 'Only then can you compare', 1, '@test', '@because'],
      ['Read the license', 'Some have limits', 2, '@license', '@because'],
      ['Keep the old version', 'You can go back in one minute', 3, '@old', '@because']], [
      ['Train to teach facts', 'The facts change', 4, '@train', '@because'],
      ['Buy before you measure', 'The cause can be a long prompt', 5, '@buy', '@because'],
      ['Use a model name in ten places', 'One day you must change it', 6, '@ten', '@because']]), dy: 30 };
  };

  // step 15: the half page
  S[15] = function () {
    var s = '', X = 96, W = 1088;
    s += t.paper(X, 110, W, 330, 'The label job: do we need our own model?', NAVY, { on: 1, now: ['1@page'], wait: 0 });
    [['1. How good?', '40 of 48 labels right', 2, '@forty', 'test'], ['2. How fast?', 'First word after 0.09 seconds, with a short prompt', 3, '@hundredths', 'clock'], ['3. How long?', 'The model of the vendor stops in January', 4, '@stops', 'schedule']].forEach(function (q, i) { s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (182 + i * 58) + '" width="' + (W - 28) + '" height="50" rx="9"/>' + k.known(q[4], X + 40, 207 + i * 58, 32) + text(X + 68, 215 + i * 58, q[0], B) + text(X + 290, 215 + i * 58, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); });
    s += part(text(X + 62, 400, 'Yes: the label job moves to our own model before January 14', { s: 'font-weight:650;fill:' + GREEN }), KP({ on: 4, now: ['4@moves'], wait: '@moves' })) + t.ok(X + 40, 392, { on: 4, wait: '@moves' });
    s += t.duo(X, 466, 532, 'Your turn: close the lesson', 'Write three lines for your own app', { on: 5, now: ['5@turn', '5@write'], wait: '@turn' }, '#7FA487', 0, { on: 5, wait: '@write' }) + t.duo(652, 466, 532, 'One number is missing?', 'You know which screen to open', { on: 6, now: ['6@missing'], wait: '@missing' }, '#8DA3C4', 0, { on: 6, wait: '@screen' });
    return { s: s, dy: 14 };
  };
})();
