/* Steps 2 to 8: three questions and three screens, the test run, facts or habits, the doctor (one time), the wait times, the repair for each stage.
   0, 37 and 40 of 48: real runs (Qwen3.5-2B). 0.09 s and 2.5 s: a real run on our Mac with a prompt of 2,191 tokens (lesson about inference). */
(function () {
  var k = KIT, S = k.S, t = k.g, z = k.z, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', B = t.B, C = k.tokd, OL = k.CAST.Olivia;

  // step 2: three questions, and the screen for each one
  S[2] = function () {
    var F = { d: 34, r: 24, fs: 27 }, T = { rx: -6 }, at = function (x) { return Object.assign({ x: x, y: 420, z: 0 }, T); }, s = '';
    s += part(k.halo(170, 262, 42, 18) + k.draw('Figure', 170, 262, 1.6, OL) + label(170, 294, 'Olivia'), { on: 0, now: ['1@olivia', '3@she'] });
    s += t.duo(290, 120, 420, 'The voice messages', 'New model name: they work again', { on: 1, now: ['1@voice'], wait: '@writes' }, '#7FA487', t.G, { on: 1, wait: '@work' }) + t.duo(740, 120, 444, 'The label job', 'The same vendor, all day long', { on: 2, now: ['2@label'], wait: '@label' }, RED, 0, { on: 2, wait: '@thousands' });
    s += part(label(737, 266, 'Must this job run on a model of our own?'), { on: 3, now: ['3@own'], wait: '@own' });
    var d = k.d3({ id: 'k2', g: 0, cam: [2500, '50% 60%'], items: [
      { k: 'a', t: 'Good enough?', sub: 'Screen 1: the test run', w: 330, h: 150, c: 'sky', f: F, at: at(266), up: 30, path: [[4, 'drop', L(4, '@good', 200), 760]] },
      { k: 'b', t: 'Fast enough?', sub: 'Screen 2: the times', w: 330, h: 150, c: 'violet', f: F, at: at(640), up: 30, path: [[5, 'drop', L(5, '@fast', 200), 760]] },
      { k: 'c', t: 'How long?', sub: 'Screen 3: shutdown list', w: 330, h: 150, c: 'mint', f: F, at: at(1014), up: 30, path: [[6, 'drop', L(6, '@long', 200), 760]] }] });
    s += d.s; return { s: s, dy: 14, go: d.go };
  };

  // step 3: the result of the test run
  S[3] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 470, X + 940], bar = function (n, c, b, wd) { return function (y) { return part('<rect x="' + CC[1] + '" y="' + (y - 17) + '" width="432" height="34" rx="17" fill="#EEF2F9"/>' + (n ? '<rect x="' + CC[1] + '" y="' + (y - 17) + '" width="' + n * 9 + '" height="34" rx="17" fill="' + c + '"/>' : ''), t.KP({ on: b, wait: wd })); }; };
    s += t.grid(X, 110, W, 54, 88, CC, [['The same open model', { on: 1, wait: '@test' }], ['48 messages', { on: 1, wait: '@forty' }], ['Right', { on: 1, wait: '@label' }]], [
      [['One line of instruction', { on: 2, now: ['2@instruction'], wait: '@small' }, B, 420], bar(0, 0, 2, '@zero'), ['0', { on: 2, now: ['2@zero'], wait: '@zero' }, t.BAD, 120]],
      [['A long prompt with rules', { on: 3, now: ['3@prompt'], wait: '@long' }, B, 420], bar(37, '#B5A3D6', 3, '@thirty'), ['37', { on: 3, now: ['3@thirty'], wait: '@thirty' }, B, 120]],
      [['Short prompt, adapter', { on: 4, now: ['4@adapter'], wait: '@adapter' }, B, 420], bar(40, '#8CC7A4', 4, '@forty'), ['40', { on: 4, now: ['4@forty'], wait: '@forty' }, t.G, 120]]], { on: 0 });
    s += t.duo(X, 466, 532, 'The model can do this job', 'With an adapter: a small add-on', { on: 5, now: ['5@job'], wait: '@model' }, '#7FA487', 0, { on: 5, wait: '@job' }) + t.duo(652, 466, 532, 'The long prompt gets most of the way', 'With no training', { on: 5, now: ['5@prompt'], wait: '@prompt' }, '#84749B', 0, { on: 5, wait: '@no' });
    s += t.note(1184, 596, 'Our runs with Qwen3.5-2B', { on: 2, wait: '@zero' }, 'end');
    return { s: s, dy: 8 };
  };

  // step 4: facts go to the search, habits go to the training
  S[4] = function () {
    var F = { d: 38, r: 16, fs: 25 }, tray = function (id, x, title, list, b) { return k.d3({ id: id, P: { x: x, y: 250, rx: -8, ry: x < 640 ? 11 : -11 }, W: 510, H: 296, g: { d: 70 }, title: title, cam: [2500, '50% 40%'], items: list.map(function (q, i) { return { k: 'i' + i, t: q[0], w: 440, h: 58, c: b === 2 ? 'sky' : 'violet', f: F, x: 0, y: -52 + i * 74, z: -12, up: 130, path: [[b, 'drop', L(b, q[1], 0), 700]] }; }).concat([{ k: 'q', t: 'Is this missing?', w: 440, h: 92, c: 'white', f: F, x: 0, y: 22, z: -12, up: 130, path: [[1, 'drop', L(1, b === 2 ? '@fact' : '@habit', 200), 700], [b, 'out', b === 2 ? 0 : 0]] }]) }); };
    var a = tray('k4a', 352, 'A fact', [['The late fee: $25', '@fee'], ['The price of the month', '@price'], ['A new rule', '@rule']], 2), b = tray('k4b', 928, 'A habit', [['One fixed label', '@label'], ['A fixed form', '@form'], ['A tone', '@tone']], 4), s = a.s + b.s;
    s += t.duo(96, 430, 532, 'It can change tomorrow', 'So send the text with the question: RAG', { on: 2, now: ['2@change', '3@rag'], wait: '@change' }, '#8DA3C4', 0, { on: 3, wait: '@text' }) + t.duo(652, 430, 532, 'It stays the same for months', 'Training can help', { on: 4, now: ['4@months', '5@training'], wait: '@months' }, '#84749B', 0, { on: 5, wait: '@training' });
    s += part(label(640, 566, 'First the long prompt, then the training'), { on: 5, now: ['5@prompt'], wait: '@prompt' });
    return { s: s, dy: 0, go: k.both(a.go, b.go) };
  };

  // step 5: the doctor, one time
  S[5] = function () {
    var g = { x: 336, y: 356, f: 1.34 }, DOC = { who: 'cu13', coat: 1, steth: 1, hair: '#7E7A78', cut: 'bob', pants: '#53606F', pantsD: '#434E5B' }, s = z.room('Clinic', g, 104, 66, { on: 0 }) + z.who('Olivia', g, -46, -10, { on: 0, now: ['2@olivia', '3@her'] }) + z.who(DOC, g, 26, -2, { on: 0, now: ['2@doctor', '3@nothing', '4@question'] }, { flip: 1 });
    s += part(label(150, 566, 'Olivia'), { on: 0, now: ['2@olivia'] }) + part(label(500, 566, 'Doctor'), { on: 0, now: ['2@doctor'] }) + part(label(330, 566, 'Headache'), { on: 2, now: ['2@headache'], wait: '@headache' });
    s += t.duo(740, 116, 444, 'The model is slow', 'Many buy a larger computer', { on: 1, off: 2, now: ['1@slow', '1@larger'], wait: '@slow' }, RED, 0, { on: 1, off: 2, wait: '@buy' });
    s += t.duo(740, 116, 444, 'She wants a strong pill', 'But first, she gets nothing', { on: 2, now: ['2@pill', '3@nothing'], wait: '@pill' }, RED, 0, { on: 3, wait: '@nothing' });
    [['1. Blood pressure', 'normal', 3, '@blood'], ['2. The neck', 'normal', 3, '@neck'], ['3. Water today', 'one small coffee', 4, '@water']].forEach(function (q, i) { s += t.row(740, 268 + i * 56, 444, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, i === 2 ? t.BAD : 0); });
    s += t.duo(740, 440, 444, 'A large glass of water', 'The pill stays in the box', { on: 5, now: ['5@water', '5@pill'], wait: '@glass' }, '#7FA487', 0, { on: 5, wait: '@pill' });
    return { s: s, dy: 0 };
  };

  // step 6: the parts get their real names
  S[6] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 390, X + 740];
    s += t.grid(X, 110, W, 54, 92, CC, [['At the doctor', { on: 0 }], ['At the server', { on: 1, wait: '@model' }], ['Remember', { on: 1, wait: '@headache' }]], [
      [['The headache', { on: 1, wait: '@slow' }], ['The wait of a customer', { on: 2, now: ['2@wait'], wait: '@wait' }, B, 330], ['It does not name the cause', { on: 2, now: ['2@cause'], wait: '@say' }]],
      [['The checks', { on: 1, wait: '@slow+200' }], ['The time of each stage', { on: 3, now: ['3@times'], wait: '@times' }, B, 330], ['Measure first', { on: 3, wait: '@stage' }]],
      [['The water', { on: 1, wait: '@slow+400' }], ['The repair', { on: 4, now: ['4@repair'], wait: '@repair' }, B, 330], ['It fits the cause', { on: 4, now: ['4@fits'], wait: '@fits' }]],
      [['The strong pill', { on: 1, wait: '@slow+600' }], ['A larger computer', { on: 5, now: ['5@computer'], wait: '@computer' }, B, 330], ['Costs money each month', { on: 5, now: ['5@money'], wait: '@money' }, t.BAD]]], { on: 0 });
    return { s: s, dy: 26 };
  };

  // step 7: one request goes through three stations
  S[7] = function () {
    var T = { rx: -11 }, at = function (x, y, zz) { return Object.assign({ x: x, y: y || 196, z: zz || 0 }, T); }, F = { d: 56, r: 20, fs: 28 }, s = '', q = { k: 'q', t: 'Question', w: 150, h: 54, c: 'blue', f: { d: 30, r: 16, fs: 24 }, at: at(120, 322), path: [[0], [1, 'go', L(1, '@place', 0), 700, at(260, 322)], [2, 'go', L(2, '@sends', 0), 900, at(640, 322)]] };
    var d = k.d3({ id: 'k7', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: '1. Wait', sub: 'For a free place', w: 310, h: 112, c: 'slate', f: F, at: at(260), path: [[0], [1, 'hop', L(1, '@waits', 0)]] },
      { k: 'b', t: '2. Read', sub: 'The prompt', w: 310, h: 112, c: 'sky', c2: 'clay', f: F, at: at(640), path: [[0], [1, 'hop', L(1, '@reads', 0)], [5, 'hop', L(5, '@read', 0), 760, 0, 1]] },
      { k: 'c', t: '3. Write', sub: 'Token after token', w: 310, h: 112, c: 'mint', f: F, at: at(1020), path: [[0], [1, 'hop', L(1, '@writes', 0)], [4, 'hop', L(4, '@speed', 0)]] }] });
    s += d.s + t.ar('M424,196 H468', [480, 196], { on: 1, wait: '@reads' }) + t.ar('M804,196 H848', [860, 196], { on: 1, wait: '@writes' });
    var bar = function (y, n, c, tx, val, b, wd) { return part('<rect class="hl" x="88" y="' + (y - 11) + '" width="1104" height="56" rx="10"/>' + k.text(104, y + 25, tx, { s: 'font-weight:650' }) + '<rect x="450" y="' + y + '" width="560" height="34" rx="17" fill="#EEF2F9"/><rect x="450" y="' + y + '" width="' + Math.max(n * 224, 34) + '" height="34" rx="17" fill="' + c + '"/>' + k.text(1176, y + 25, val, { a: 'end', s: 'font-weight:650' }), t.KP({ on: b, now: [b + wd], wait: wd })); };
    s += t.txt(104, 334, 'The time to the first word', { on: 2, now: ['2@first'], wait: '@first' }, B) + bar(362, .09, '#8CC7A4', 'A short question', '0.09 seconds', 2, '@hundredths') + bar(424, 2.5, '#DDA08F', 'A long text before it', '2.5 seconds', 3, '@two');
    s += t.duo(96, 492, 532, 'After the first word', 'Both answers: the same speed', { on: 4, now: ['4@same'], wait: '@after' }, '#7FA487', 0, { on: 4, wait: '@same' }) + t.duo(652, 492, 532, 'The long text makes the difference', 'The model must read it first', { on: 5, now: ['5@long', '5@read'], wait: '@long' }, RED, 0, { on: 5, wait: '@read' });
    s += t.note(1184, 620, 'Our run on a Mac: 2,191 tokens in the long prompt', { on: 3, wait: '@two' }, 'end');
    return { s: s, dy: 0, go: d.go };
  };

  // step 8: the repair for each stage
  S[8] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 440, X + 660];
    s += t.grid(X, 110, W, 54, 92, CC, [['What you see', { on: 0 }], ['Stage', { on: 1, wait: '@line' }], ['The repair', { on: 1, wait: '@places' }]], [
      [['Requests wait in a line', { on: 1, now: ['1@line'], wait: '@requests' }, B, 390], ['1. Wait', { on: 1, wait: '@line' }], ['More places', { on: 1, now: ['1@places'], wait: '@places' }, 0, 390]],
      [['Late first word, long prompt', { on: 2, now: ['2@late'], wait: '@first' }, B, 390], ['2. Read', { on: 2, wait: '@prompt' }], ['Cut it, or save what stays', { on: 2, now: ['2@cut', '2@save'], wait: '@cut' }, 0, 390]],
      [['Each later word is slow', { on: 3, now: ['3@later'], wait: '@later' }, B, 390], ['3. Write', { on: 3, wait: '@slow' }], ['Make the numbers smaller', { on: 3, now: ['3@smaller'], wait: '@make' }, 0, 390]]], { on: 0 });
    s += t.duo(X, 472, 532, 'Change one thing', 'And measure again', { on: 4, now: ['4@one'], wait: '@one' }, '#7FA487', 0, { on: 4, wait: '@measure' }) + t.duo(652, 472, 532, 'Three things at once', 'You do not know which one helped', { on: 5, now: ['5@three'], wait: '@three' }, RED, 0, { on: 5, wait: '@know' });
    return { s: s, dy: 10 };
  };
})();
