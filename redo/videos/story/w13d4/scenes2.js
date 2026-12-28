/* Steps 9 to 15: the script, the message that breaks it, the hidden command, the clean clone, when, dos and don'ts, one minute later.
   The list with FIX: a real run of helper/readme_check.py in a clean copy, 10 lines, shortened. */
(function () {
  var k = KIT, S = k.S, t = k.g, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, KA = k.CAST.Kate, ZO = k.CAST.Zoe;
  var man = function (who, x, y, z, name, o) { return part(k.halo(x, y, 26 * z, 11 * z) + k.draw('Figure', x, y, z, who) + label(x, y + 34, name), o); };

  // step 9: the file of the run, the script, the page. Below it the real list
  S[9] = function () {
    k.dir = 'bill-helper';
    var T = { rx: -11 }, at = function (x) { return Object.assign({ x: x, y: 180, z: 0 }, T); }, F = { d: 50, r: 20, fs: 27 }, s = '';
    var d = k.d3({ id: 'k9', g: 0, cam: [2500, '50% 30%'], items: [
      { k: 'a', t: k.signed('test', 'The last full run', 30), sub: 'A file with the results', w: 320, h: 108, c: 'sky', f: F, at: at(256), up: 130, path: [[2, 'drop', L(2, '@file', 0), 720], [5, 'hop', L(5, '@run', 0)]] },
      { k: 'b', t: k.signed('source', 'A small script', 30), sub: 'readme_check.py', w: 320, h: 108, c: 'violet', f: F, at: at(640), up: 130, path: [[2, 'drop', L(2, '@script', 0), 720], [3, 'hop', L(3, '@script', 0)]] },
      { k: 'c', t: k.signed('document', 'README', 30), sub: 'The table with results', w: 320, h: 108, c: 'mint', f: F, at: at(1024), up: 130, path: [[2, 'drop', L(2, '@page', 0), 720]] }] });
    s += t.duo(96, 136, 532, 'Accuracy: 92%', 'Typed by hand', { on: 1, off: 2, now: ['1@hand'], wait: '@numbers' }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@hand' }) + t.duo(652, 136, 532, 'After the next change', 'Old, and nobody sees it', { on: 1, off: 2, now: ['1@old'], wait: '@after' }, RED, t.BAD, { on: 1, off: 2, wait: '@old' }) + d.s + t.ar('M422,180 H464', [476, 180], { on: 2, wait: '@reads' }) + t.ar('M806,180 H848', [860, 180], { on: 2, wait: '@writes' });
    s += t.term(96, 268, 1088, 226, 'Terminal: our real run, 10 lines, shortened', { on: 3, now: ['3@checks'], wait: 0 });
    [['$ uv run python helper/readme_check.py', 3, '@same', 0], ['FIX  broken relative link: demo/demo.gif', 4, '@dead', 1], ['FIX  TODO left in line 63', 4, '@gaps', 1], ['FIX  no eval run yet', 4, '@gaps+500', 1]].forEach(function (q, i) { s += i ? t.cmd(108, 352 + i * 38, 1064, '<tspan fill="#FFA39A">' + q[0] + '</tspan>', { on: q[1], now: [q[1] + q[2].split('+')[0]], wait: q[2] }, q[3]) : t.typ('ty9a', 108, 352, 1064, q[0], { on: 3, now: ['3@same'], wait: 0 }, L(3, '@same', 0), 45); });
    s += t.duo(96, 514, 1088, 'A run that is not complete', 'The script does not touch the table', { on: 5, now: ['5@complete'], wait: '@complete' }, RED, 0, { on: 5, wait: '@touch' });
    return k.typed({ s: s, dy: 0, go: d.go }, 5);
  };

  // step 10: one message with two wishes
  S[10] = function () {
    var T = { rx: -11 }, F = { d: 40, r: 18, fs: 26 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); }, s = '';
    s += t.duo(96, 108, 420, '“It can make mistakes”', 'Tells the reader nothing', { on: 1, now: ['1@mistakes', '1@nothing'], wait: '@mistakes' }, RED, t.BAD, { on: 1, wait: '@nothing' }) + man(ZO, 170, 354, 1.5, 'Zoe', { on: 2, now: ['2@zoe', '3@she'], wait: 0 });
    var d = k.d3({ id: 'k10', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: 'How much is the late fee?', w: 400, h: 72, c: 'blue', f: F, at: at(480, 276), up: 120, path: [[3, 'drop', L(3, '@late', 0), 700], [4, 'hop', L(4, '@answers', 0)]] },
      { k: 'b', t: 'Also pay my water bill', w: 400, h: 72, c: 'blue', f: F, at: at(480, 366), up: 120, path: [[3, 'drop', L(3, '@also', 0), 700], [4, 'hop', L(4, '@pays', 0)]] },
      { k: 'c', t: 'Answer: $30', w: 300, h: 72, c: 'mint', f: F, at: at(1000, 276), up: 120, path: [[4, 'drop', L(4, '@thirty', 0), 700]] },
      { k: 'd', t: 'Not paid', w: 300, h: 72, c: 'clay', f: F, at: at(1000, 366), up: 120, path: [[4, 'drop', L(4, '@pays', 0), 700]] }] });
    s += d.s + t.ar('M690,276 H826', [838, 276], { on: 4, wait: '@answers' }) + part(label(764, 370, 'lost'), { on: 4, now: ['4@lost'], wait: '@lost' });
    s += t.paper(96, 440, 1088, 118, 'README: Known limits', NAVY, { on: 5, now: ['5@page', '5@limits'], wait: '@writes' }) + t.txt(126, 538, 'A message that asks and pays at once: only one half is done', { on: 5, now: ['5@message'], wait: '@message' });
    s += part(label(640, 592, 'The reader can test it, and Zoe found it first'), { on: 6, now: ['6@test', '6@first'], wait: '@test' });
    return { s: s, dy: 0, go: d.go };
  };

  // step 11: two computers, one of them with a block that nobody wrote down
  S[11] = function () {
    var F = { d: 40, r: 16, fs: 25 }, tray = function (id, x, title, miss) { var a = [['Copy the project', '@commands'], ['Install the libraries', '@commands+200'], ['Start the helper', '@commands+400']], items = a.map(function (q, i) { return { k: 'i' + i, t: q[0], w: 420, h: 54, c: 'sky', f: F, x: 0, y: -62 + i * 66, z: -12, up: 120, path: [[1, 'drop', L(1, '@commands', 0) + i * 220, 680]] }; });
      if (!miss) items.push({ k: 'x', t: 'One more command', w: 420, h: 54, c: 'violet', f: F, x: 0, y: 136, z: -12, up: 120, path: [[2, 'drop', L(2, '@command', 0), 720], [3, 'hop', L(3, '@result', 0)]] });
      return k.d3({ id: id, P: { x: x, y: 268, rx: -8, ry: x < 640 ? 11 : -11 }, W: 500, H: 352, g: { d: 70 }, title: title, cam: [2500, '50% 40%'], items: items }); };
    var a = tray('k11a', 352, 'The computer of Zoe', 0), b = tray('k11b', 928, 'The computer of a stranger', 1), s = a.s + b.s;
    s += part('<rect x="742" y="378" width="372" height="50" rx="14" fill="none" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="8 7"/>' + text(928, 411, 'Not there', { a: 'middle', s: 'font-weight:650;fill:#A24B37' }), KP({ on: 3, wait: '@stranger' }));
    s += t.duo(96, 472, 532, 'Works for Zoe', 'She forgot the command', { on: 4, now: ['2@forgot', '4@zoe'], wait: '@works' }, '#7FA487', 0, { on: 4, wait: '@zoe' }) + t.duo(652, 472, 532, 'Works for nobody else', 'Zoe never starts from zero', { on: 4, now: ['4@nobody', '5@zero'], wait: '@nobody' }, RED, t.BAD, { on: 5, wait: '@never' });
    return { s: s, dy: 0, go: k.both(a.go, b.go) };
  };

  // step 12: the clean clone in the terminal
  S[12] = function () {
    k.dir = 'test';      // the empty folder: the project is copied into it
    var X = 96, s = t.term(X, 106, 700, 366, 'Terminal: an empty folder', { on: 1, now: ['1@folder'], wait: 0 });
    [['$ gh repo clone bill-helper .', 1, '@copy', 0, 'ty12a', 42], ['$ uv sync', 2, '@follow', 0], ['$ uv run python -m helper.main "…"', 2, '@line', 0], ['No index yet. Run: uv run python -m rag.ingest', 3, '@index', 1], ['$ uv run python -m rag.ingest', 4, '@command', 0, 'ty12b', 45], ['$ uv run python -m helper.main "…"', 4, '@again', 0]].forEach(function (q, i) { var o = { on: q[1], now: [q[1] + q[2]], wait: q[2] }; s += q[4] ? t.typ(q[4], X + 12, 192 + i * 46, 676, q[0], Object.assign(o, { wait: 0 }), L(q[1], q[2], 0), q[5]) : t.cmd(X + 12, 192 + i * 46, 676, q[3] ? '<tspan fill="#FFA39A">' + q[0] + '</tspan>' : q[0], o, q[3]); });
    s += t.duo(824, 106, 360, 'A clean clone', 'A copy in an empty folder', { on: 1, now: ['1@clean'], wait: '@clean' }, '#8DA3C4', 0, { on: 1, wait: '@clone' }) + t.duo(824, 222, 360, 'Line by line', 'Copy, do not type', { on: 2, now: ['2@line', '2@memory'], wait: '@line' }, NAVY, 0, { on: 2, wait: '@type' }) + t.duo(824, 338, 360, 'The helper stops', 'Its search has no index', { on: 3, now: ['3@stops'], wait: '@stops' }, RED, t.BAD, { on: 3, wait: '@index' });
    s += t.duo(X, 494, 532, 'The forgotten command', 'Now it is on the page', { on: 4, now: ['4@adds'], wait: '@forgot' }, '#84749B', 0, { on: 4, wait: '@adds' }) + t.duo(652, 494, 532, 'All lines work', 'Zoe writes the date under them', { on: 5, now: ['5@work', '5@date'], wait: '@work' }, '#7FA487', t.G, { on: 5, wait: '@date' });
    return k.typed({ s: s, dy: 4 }, 5);
  };

  // step 13: when
  S[13] = function () {
    var s = '', A = [['A project for a new job?', 'Such as the helper of Zoe', 'Yes', 'Results and limits first', 'Each number with its count', 2, 2, '@job', '@results', '@limits'], ['A library for developers?', 'Other code uses it', 'Yes', 'The first example first', 'To copy and run', 3, 3, '@library', '@first', '@example'], ['A service of your team?', 'It runs day and night', 'Yes', 'How to start it', 'And whom to ask at night', 4, 4, '@service', '@start', '@night']]; A.n0 = 2;
    s += t.duo(420, 250, 440, 'Another person opens it?', 'Then it needs a README', { on: 0, off: 2, now: ['1@person', '1@page'] }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@page' });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Only a test for one day?', 'Two lines are enough', { on: 5, now: ['5@day', '5@two'], wait: '@test' }, '#8E9F66', 0, { on: 5, wait: '@two' });
    return { s: s, dy: 6 };
  };

  // step 14: dos and don'ts
  S[14] = function () {
    return { s: t.dos([
      ['Write for a stranger', 'Your team already knows it', 1, '@stranger', '@because'],
      ['Put a date under the commands', 'Do they still work?', 2, '@date', '@because'],
      ['Ask a person or a new chat', 'You cannot read it fresh', 3, '@person', '@because']], [
      ['A number without its count', 'Nobody can judge it', 4, '@number', '@because'],
      ['Hide a limit', 'A reader can find it', 5, '@limit', '@because'],
      ['A key in an example', 'Everybody can read it', 6, '@key', '@because']]), dy: 30 };
  };

  // step 15: the new page, and four answers
  S[15] = function () {
    var s = man(KA, 170, 330, 1.9, 'Kate', { on: 0, now: ['1@kate', '3@she'] }), X = 300, W = 884;
    s += t.paper(X, 106, W, 340, 'README: Bill helper', NAVY, { on: 1, now: ['1@page'], wait: 0 }) + part(label(X + W / 2, 290, 'Kate has one minute'), { on: 1, off: 2, now: ['1@minute'], wait: '@she' });
    [['What it is', 'Answers and payments, all data is fake', 2, '@what', '@fake'], ['How good it is', '23 tasks, 3 runs each, with the first version', 3, '@good', '@tasks'], ['What breaks it', 'A message that asks and pays at once', 4, '@breaks', '@breaks'], ['How to start it', 'Commands, tested from zero, with a date', 4, '@start', '@commands']].forEach(function (q, i) {
      var y = 218 + i * 60; s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 34) + '" width="' + (W - 28) + '" height="50" rx="9"/>' + text(X + 72, y, q[0], B) + text(X + 300, y, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + t.ok(X + 42, y - 8, { on: q[2], wait: q[4] });
    });
    s += t.duo(96, 476, 532, 'Your turn: your own page', 'Set a clock to 60 seconds', { on: 5, now: ['5@turn', '5@clock'], wait: '@turn' }, '#7FA487', 0, { on: 5, wait: '@clock' }) + t.duo(652, 476, 532, 'Then close it', 'What does a stranger know now?', { on: 6, now: ['6@close', '6@stranger'], wait: '@close' }, '#8DA3C4', 0, { on: 6, wait: '@write' });
    return { s: s, dy: 10 };
  };
})();
