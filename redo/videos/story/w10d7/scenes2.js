/* Steps 10 to 17: the two release gates, the hidden wait, the settings, the four moves, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, C2 = k.tokd, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, X = 96, K = C2.k, f = C2.f, q = C2.s, st = k.studio;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, PL = '#84749B', TE = '#5E9698', BL = '#8DA3C4', OL = '#8E9F66', RE = '#C07F6E', P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; };
  // ten tests in a row, the last three fail
  var ten = function (id, Y, b, a, hop) { return Array.from({ length: 10 }, function (_, i) { return { k: id + i + 'x', t: i < 7 ? '' : i === 7 ? '' : i === 8 ? 'card' : 'trick', w: 70, h: 58, c: i < 7 ? 'mint' : 'clay', fs: 20, d: 32, r: 12, p: P(330 + i * 86, Y), b: b, at: b ? L(b, a) + i * 70 : 0, way: 'drop', up: 60, hop: hop && i > 7 ? hop : [] }; }); };

  S[10] = function () {
    var s = '';
    s += w.block(96, 220, 280, 84, 'A change', '#DCE5F4', '#8DA3C4', { on: 1, off: 2, now: ['1@change'], wait: '@change' }) + w.block(500, 220, 280, 84, 'What stops it?', '#E3EFE3', '#7FA487', { on: 1, off: 2, now: ['1@stops'], wait: '@stops' }) + w.block(904, 220, 280, 84, 'A worse bot', '#F6E9E3', '#C79C8C', { on: 1, off: 2, now: ['1@worse'], wait: '@worse' }) + w.ar('M388,262 H476', [488, 262], { on: 1, off: 2, wait: '@change' }) + w.ar('M792,262 H880', [892, 262], { on: 1, off: 2, wait: '@worse' });
    s += w.txt(X, 226, 'Runs now', { on: 2, wait: '@requests' }, B) + w.txt(X, 346, 'The change', { on: 2, wait: '@requests' }, B) + w.ltag('An eval: ten test requests', X, 136, { on: 2, now: ['2@eval'], wait: '@eval' });
    s += w.txt(1184, 226, '7', { on: 4, now: ['4@old'], wait: '@old' }, { a: 'end', s: w.bold }) + w.txt(1184, 346, '7', { on: 4, now: ['4@change'], wait: '@passes' }, { a: 'end', s: w.bold });
    s += w.paper(X, 432, 1088, 150, 'Gate one: is the change worse than the version that runs now?', TE, { on: 3, now: ['3@gate'], wait: '@gate' }) + w.txt(X + 26, 540, 'Allowed: one test fewer', { on: 3, wait: '@compares' }, { c: 'k' }) + w.txt(X + 420, 540, 'Now failing: none', { on: 5, now: ['5@nothing'], wait: '@nothing' }) + w.ok(X + 900, 532, { on: 5, wait: '@opens' }) + w.txt(X + 928, 540, 'open', { on: 5, now: ['5@opens'], wait: '@opens' }, B);
    s += w.txt(X, 632, 'A card number comes back, and a trick works: in both versions', { on: 6, now: ['6@fail'], wait: '@fail' }, { s: w.bold + ';fill:' + BAD });
    var D = k.blocks('e10', ten('a', 218, 2, '@ten', [[6, L(6, '@same')]]).concat(ten('b', 338, 4, '@change', [[6, L(6, '@same', 200)]])), { on: 0 }, [2600, '50% 35%']); return { s: s + D.s, go: D.all(6) };
  };

  S[11] = function () {
    var s = '';
    s += w.txt(X, 226, 'The change', { on: 0 }, B) + part('<path d="M' + (330 + 7.5 * 86) + ',148 V282" stroke="' + NAVY + '" stroke-width="3" stroke-dasharray="8 7"/>', KP({ on: 2, wait: '@line' })) + w.txt(330 + 7.5 * 86, 134, '8 of 10', { on: 2, now: ['2@eight'], wait: '@eight' }, { a: 'middle', s: w.bold });
    s += w.txt(330 + 8.5 * 86, 316, 'must pass', { on: 3, now: ['3@must'], wait: '@must' }, { a: 'middle', s: w.bold + ';fill:' + BAD });
    s += h.duo(X, 372, 516, 'Gate one compares', 'It sees only a new fault', { on: 1, now: ['1@first', '5@new'], wait: '@first' }, TE) + h.duo(668, 372, 516, 'Gate two has a fixed line', 'It sees an old fault too', { on: 2, now: ['2@second', '5@old'], wait: '@second' }, PL);
    s += w.ok(X + 14, 516, { on: 1, wait: '@only' }) + w.txt(X + 42, 524, 'open', { on: 1, wait: '@only' }) + w.no(682, 516, { on: 4, wait: '@stops' }) + w.txt(710, 524, 'closed: 7 of 10, and two that must pass', { on: 4, now: ['4@stops'], wait: '@stops' }, { s: w.bold + ';fill:' + BAD });
    s += w.ltag('You need both', X, 588, { on: 5, now: ['5@both'], wait: '@both' });
    var D = k.blocks('e11', ten('b', 218, 0, '@first', [[4, L(4, '@two')]]), { on: 0 }, [2600, '50% 35%']); return { s: s + D.s, go: D.all(5) };
  };

  // step 12: ten minutes, three times
  S[12] = function () {
    var s = '', A = 96;
    s += w.block(100, 174, 340, 88, 'Time limit: ?', '#F1F3F7', '#8793AC', { on: 1, off: '3@ten', now: ['1@settings', '3@wait'], wait: '@settings' }) + w.block(466, 174, 340, 88, 'More tries: ?', '#F1F3F7', '#8793AC', { on: 1, off: '4@two', now: ['1@nobody', '4@tries'], wait: '@nobody' });
    // Mia and her phone: her message, and no answer
    s += k.w.person(k.CAST.Mia, 190, 584, 2.9, { on: 2, off: 5, now: ['2@mia'], wait: '@hangs' }, { pose: 'phone' }, 'Mia') + w.phone(350, 304, 262, { on: 2, off: 5, wait: '@hangs' }, { name: 'Bill bot', h: 326 }) + w.chat(350, 304, 262, [{ me: 1, t: 'Pay my power bill', o: { on: 2, off: 5, wait: '@hangs' } }]) + part(k.dots(400, 490), KP({ on: 2, off: 5, wait: '@empty' })) + w.ltag('No answer', 640, 476, { on: 2, off: 5, now: ['2@empty'], wait: '@empty' });
    s += w.ltag('Nobody sees it', 850, 306, { on: 4, now: ['4@nobody'], wait: '@nobody' });
    s += w.txt(X, 398, 'A default: a value that nobody wrote', { on: 5, now: ['5@default'], wait: '@default' }, B);
    k.dir = 'bill-app';
    s += w.term(X, 420, 1088, 212, 'Terminal of Max', { on: 6, now: [], wait: 0 }) + ['$ uv run python -c \'import anthropic, openai; \\', '  print(anthropic.Anthropic(api_key="x").max_retries, \\', '  openai.OpenAI(api_key="x").timeout)\''].map(function (q, i) { return w.cmd(X + 12, 494 + i * 36, 1064, q, { on: 6, wait: '@prints' }); }).join('') + w.cmd(X + 12, 606, 1064, '<tspan fill="#FFA39A">2 Timeout(connect=5.0, read=600, write=600, pool=600)</tspan>', { on: 6, now: ['6@really'], wait: '@values' }, 1);
    var D = k.blocks('d12', [{ k: 'a', t: '10 minutes', w: 340, h: 88, c: 'blue', fs: 32, d: 54, p: P(270, 218), b: 3, at: L(3, '@ten'), way: 'side', dx: -140 }, { k: 'b', t: 'again: 10 minutes', w: 340, h: 88, c: 'clay', fs: 30, d: 54, p: P(636, 218), b: 4, at: L(4, '@two'), way: 'side', dx: -140 }, { k: 'd', t: 'again: 10 minutes', w: 340, h: 88, c: 'clay', fs: 30, d: 54, p: P(1002, 218), b: 4, at: L(4, '@two', 500), way: 'side', dx: -140 }], { on: 0 }, [2600, '50% 35%']);
    return { s: s + D.s, go: D.all(6) };
  };

  // step 13: the settings file
  S[13] = function () {
    var s = '', W = 560, U = W - 24, R = 690, y = function (i) { return 192 + i * 44; };
    s += w.ide(X, 108, W, 382, 'settings.py', { on: 0, now: ['1@file'] }, 'Python') + w.txt(R, 142, 'Without it', { on: 2, wait: 0 }, B);
    [['timeout = 30', 'Mia waits ten minutes', 2, '@thirty'], ['max_retries = 0', 'two more waits', 2, '@retry'], ['run_in_parallel = ' + K('False'), 'the model starts before the check ends', 3, '@must'], ['capture_text = ' + K('False'), 'the trace keeps private text', 4, '@text'], ['budget_db = ' + q('"postgres://…"'), 'nobody counts the money', 5, '@database'], ['stream_events = [' + q('"error"') + ', ' + q('"done"') + ']', 'half a reply looks complete', 6, '@signal']].forEach(function (r, i) { s += w.src(X + 12, y(i), U, i + 1, r[0], { on: r[2], now: [r[2] + r[3]], wait: r[3] }) + w.no(R + 14, y(i), { on: r[2], wait: r[3] }) + w.txt(R + 42, y(i) + 8, r[1], { on: r[2], wait: r[3] }); });
    s += w.note(X, 526, 'Short names for six settings of the page', { on: 2, wait: 0 });
    s += w.card(X, 556, 1088, ['Measure first: a prompt of 45,037 tokens kept its start on our computer'], { on: 7, now: ['7@measure', '7@prompts'], wait: '@measure' }, OL);
    return { s: s };
  };

  // step 14: four moves
  S[14] = function () {
    var s = '';
    s += w.txt(X, 140, '“Is the bot safe?”', { on: 1, now: ['1@safe'], wait: '@safe' }, B);
    [['The idea', 'A model can believe any text', 3, '@first', '@believe', PL], ['The layers', 'In the order of one request', 4, '@second', '@order', BL], ['One number', '14 of 20 fooled, no money lost', 5, '@third', '@fourteen', TE], ['The limit', 'The gate stops only what it checks', 6, '@fourth', '@only', RE]].forEach(function (r, i) { var y = 174 + i * 106; s += h.num(X + 18, y + 47, i + 1, { on: 2, wait: L(2, '@four') + i * 150 }) + h.duo(X + 56, y, 560, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, r[5], 0, { on: r[2], wait: r[4] }); });
    s += w.who('Max', 966, 420, 2.2, { on: 0, now: ['1@max'] }) + w.ltag('About one minute', 870, 560, { on: 7, now: ['7@minute'], wait: '@minute' });
    return { s: s };
  };

  S[15] = function () {
    return { s: h.ask3([['Can it change something?', 'Money, an order', 'Yes', 'A gate in code', 'Before the change', 2, 2, '@money', '@gate', '@before', 'Also'],
      ['Does it read text from outside?', 'Emails from anybody', 'Yes', 'Send a false one', 'Before each release', 3, 3, '@emails', '@send', '@before', 'Also'],
      ['Did something change?', 'The prompt, the model, a library', 'Yes', 'Test set and both gates', 'Run them again', 4, 4, '@prompt', '@run', '@again']], '@three', { y: [118, 272, 426] }) + w.ltag('Only a draft that a person reads? A short look is enough', 146, 580, { on: 5, now: ['5@draft', '5@short'], wait: '@draft' }), dy: 2 };
  };

  S[16] = function () {
    return { s: h.dos([['Send one bad request', 'Through all layers together', 2, '@send', '@through'], ['Keep a list of known payees', 'A new one needs a call', 3, '@keep', '@call'], ['Test with fair messages', 'A check can be wrong too', 4, '@test', '@fair'], ['Write each limit into a file', 'Each time limit, each retry', 5, '@write', '@retry']],
      [['Ask the model to judge itself', 'The same text fools it again', 6, '@ask', '@safe'], ['Trust a reply that says paid', 'Look for the tool call', 7, '@trust', '@look'], ['Only compare two versions', 'An old fault stays', 8, '@release', '@compare'], ['Test each layer only alone', 'A trace can keep the first text', 9, '@test', '@trace']]), dy: 4 };
  };

  // step 17: the whole picture
  S[17] = function () {
    var s = '', Y = 170;
    s += k.rowar(Y, []) + w.tag('The false email stops here', 918, 258, { on: 2, now: ['2@gate'], wait: '@gate' });
    [['Gate one compares', '@compares', 3, TE], ['Gate two has a fixed line', '@fixed', 3, PL], ['All settings in one file', '@file', 4, OL]].forEach(function (r, i) { s += w.card(X + i * 370, 300, 348, [r[0]], { on: r[2], now: [r[2] + r[1]], wait: r[1] }, r[3]); });
    s += w.ltag('The issue is closed', X, 398, { on: 5, now: ['5@closes'], wait: '@closes' });
    s += w.paper(X, 432, 1088, 190, 'Your turn', NAVY, { on: 6, now: [], wait: 0 });
    [['Write the layers', 'In one file, from memory', 6, '@write', '@memory'], ['Send the false email', 'Through all of them', 7, '@send', '@through'], ['Say which one stops it', 'And why', 7, '@say', '@stops']].forEach(function (r, i) { var x = 124 + i * 362; s += h.num(x + 14, 536, i + 1, { on: r[2], wait: r[3] }) + w.txt(x + 44, 544, r[0], { on: r[2], wait: r[3] }, B) + w.txt(x + 44, 582, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    var D = k.blocks('w17', k.row6(Y, [0, 0, 0, 0, [[2, L(2, '@gate')]]]), { on: 0 }, [2600, '50% 35%']); return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();
