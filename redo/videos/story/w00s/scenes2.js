/* Steps 9 to 15: the containers, the full job (the doctor three times, then the program), the choice, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, M = k.mark, BLUE = k.COL.BLUE, OK = k.COL.OK, RED = k.COL.RED, GREY = k.COL.GREY;

  // step 11: two services in containers, the model outside

  // the lines of a report: [mark, name, rest]
  function rep(x, w, y, list) { return list.map(function (r) { return t.cmd(x, y(r[0]), w, r[1], r[2], r[3]); }).join(''); }

  // step 12: make doctor in the terminal of the editor
  S[12] = function () {
    k.dir = 'ai-from-zero-labs';
    var s = '', X = 96, W = 730, y = function (i) { return 218 + i * 42; }, RX = 862, RW = 322;
    s += t.ide(X, 112, W, 508, 'VS Code: ai-from-zero-labs', { on: 0, now: ['2@inside'] }) + part('<rect x="' + (X + 10) + '" y="176" width="' + (W - 20) + '" height="434" rx="6" fill="#15171A"/>', KP({ on: 0 }));
    s += rep(X + 18, W - 36, y, [
      [1, M('ok', 'git         version 2.56.0'), { on: 3, now: ['4@ok'], wait: '@tests' }],
      [2, M('ok', 'uv          version 0.13.15'), { on: 3, now: ['4@ok'], wait: L(3, '@tests', 0) + 350 }],
      [3, M('ok', 'Python      3.13 in .venv'), { on: 3, now: ['4@ok'], wait: L(3, '@tests', 0) + 700 }],
      [4, M('warn', 'direnv      not found'), { on: 3, now: ['5@warn'], wait: L(3, '@tests', 0) + 1050 }],
      [5, M('FAIL', 'Ollama      nothing at localhost:11434'), { on: 3, now: [6], wait: L(3, '@tests', 0) + 1400 }, 1],
      [6, '&#160;&#160;&#160;&#160;&#160;&#160;&#160;fix: open the Ollama app', { on: 3, now: [7], wait: L(3, '@tests', 0) + 1600 }],
      [7, M('ok', 'Postgres    Postgres 18, pgvector'), { on: 3, now: ['4@ok'], wait: L(3, '@tests', 0) + 1950 }],
      [8, M('skip', 'paid key    not set (optional)'), { on: 3, now: ['5@skip'], wait: L(3, '@tests', 0) + 2300 }]]);
    s += t.typ('ty12', X + 18, y(0), W - 36, '$ make doctor', { on: 2, now: ['2@make'], wait: '@opens' }, L(2, '@types', 0), 46);
    s += t.txt(RX, 146, 'Do they all work?', { on: 1, now: [], wait: '@does' }, B);
    [['Tools', 'tool'], ['Folder', 'source'], ['Model', 'llm'], ['Database', 'database']].forEach(function (q, i) { s += t.block(RX + (i % 2) * 165, 172 + Math.floor(i / 2) * 64, 157, 52, q[0], GREY[0], GREY[1], { on: 1, now: ['1@parts'], wait: L(1, '@all', 0) + i * 160 }, q[1]); });
    [['ok', 'It works', 4, '@ok', '#4C7A57'], ['skip, warn', 'It can wait', 5, '@skip', '#6F5F3F'], ['FAIL', 'Repair it now', 6, '@fail', '#8E4636']].forEach(function (q, i) { s += k.duo(RX, 322 + i * 104, RW, q[0], q[1], { on: q[2], now: [q[2]], wait: q[2] === 5 ? 0 : q[3] }, q[4], 0, { on: q[2], wait: q[2] === 5 ? '@wait' : L(q[2], q[3], 0) + 300 }); });
    return k.typed({ s: s, dy: 6 }, 7);
  };

  // step 13: three runs; one fault behind the other
  S[13] = function () {
    k.dir = 'ai-from-zero-labs';
    var s = '', X = 96, LW = 372, TX = 508, TW = 676, act = function (y, a, b, o, o2, c) { return k.duo(X, y, LW, a, b, o, c || '#8DA3C4', 0, o2); };
    s += k.num(X + 18, 132, 1, { on: 0 }) + t.txt(X + 46, 140, 'First repair', { on: 0 }, B) + act(162, 'Open the Ollama app', 'The server was off', { on: 0, now: ['1@opens'] }, { on: 0 });
    s += t.term(TX, 112, TW, 250, 'make doctor, run two', { on: 0, now: ['1@again'] }) + t.cmd(TX + 14, 180, TW - 28, '$ make doctor', { on: 1, now: ['1@make'], wait: 0 }) + t.cmd(TX + 14, 222, TW - 28, M('ok', 'Ollama       version 0.40.22'), { on: 2, now: ['2@server'], wait: 0 }) + t.cmd(TX + 14, 264, TW - 28, M('FAIL', 'qwen3.5:4b   not pulled'), { on: 3, now: ['3@fail', 4], wait: '@fail' }, 1) + t.cmd(TX + 14, 306, TW - 28, '&#160;&#160;&#160;&#160;&#160;&#160;&#160;fix: ollama pull qwen3.5:4b', { on: 3, now: ['5@repair'], wait: '@model' });
    s += t.tag('Server off: nobody could test the model', TX + TW / 2, 400, { on: 4, off: 5, now: [4], wait: '@first' });
    s += k.num(X + 18, 322, 2, { on: 3, wait: '@but' }) + t.txt(X + 46, 330, 'Second repair', { on: 3, wait: '@but' }, B) + act(352, 'Download the model', 'ollama pull qwen3.5:4b', { on: 3, now: ['3@download', '5@pull'], wait: '@model' }, { on: 3, wait: '@forgot' }) + t.ok(X + LW - 32, 386, { on: 6, wait: 0 }) + t.ok(X + LW - 32, 196, { on: 2, wait: '@ok' });
    s += t.term(TX, 432, TW, 188, 'make doctor, run three', { on: 6, now: ['6@third'], wait: 0 }) + t.cmd(TX + 14, 500, TW - 28, '$ make doctor', { on: 6, wait: 200 }) + t.cmd(TX + 14, 542, TW - 28, M('ok', 'qwen3.5:4b   pulled'), { on: 6, now: ['6@model'], wait: '@sends' }) + t.cmd(TX + 14, 584, TW - 28, M('ok', 'test chat    qwen3.5:4b said \'ready\''), { on: 7, now: ['7@answers'], wait: '@answers' });
    s += k.num(X + 18, 522, 3, { on: 6, wait: 0 }) + t.txt(X + 46, 530, 'Check again', { on: 6, wait: 0 }, B) + t.txt(X + 46, 572, 'The model says: ready', { on: 7, now: [], wait: '@ready' });
    return { s: s, dy: 6 };
  };

  // step 14: the small program runs
  S[14] = function () {
    k.dir = 'ai-from-zero-labs';
    var s = '', X = 96, W = 1088, Y = 112, y = function (i) { return Y + 70 + i * 40; }, N = [['uv', 'uv', '@uv', 'the right Python'], ['hello_model.py', 'source', '@file', 'the question'], ['Ollama', 'ollama', '@ollama', 'the server'], ['Model', 'llm', '@model', 'the answer']];
    s += t.term(X, Y, W, 282, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 14, y(0), W - 28, '$ make doctor', { on: 0 }) + t.cmd(X + 14, y(1), W - 28, k.green('All required checks pass. You are ready.'), { on: 1, now: ['1@all'], wait: '@all' }) + t.cmd(X + 14, y(2), W - 28, '$ uv run python hello_model.py', { on: 2, now: ['2@runs'], wait: '@runs' });
    s += t.cmd(X + 14, y(3), W - 28, 'A large language model is an artificial intelligence that learns patterns from', { on: 4, now: ['4@answer'], wait: '@answer' }) + t.cmd(X + 14, y(4), W - 28, 'huge amounts of text data to help understand and generate human language.', { on: 4, now: ['4@answer'], wait: L(4, '@answer', 0) + 200 });
    N.forEach(function (q, i) { var x = X + i * 284, w = 236; s += (i ? t.ar('M' + (x - 42) + ',462 H' + (x - 18), [x - 6, 462], { on: 3, wait: q[2] }) : '') + t.block(x, 428, w, 68, q[0], BLUE[0], BLUE[1], { on: 2, now: ['3' + q[2]], wait: L(2, '@file', 0) + i * 250 }, q[1]) + t.txt(x + w / 2, 530, q[3], { on: 3, wait: q[2] }, { a: 'middle' }); });
    s += t.chip(X, 590, 560, '$ git commit -m "My Mac is ready"', { on: 5, now: ['5@saves'], wait: '@saves' }) + part(k.tick(690, 589) + text(716, 598, 'Ready for the first lab', B), KP({ on: 5, now: [], wait: '@ready' }));
    return { s: s, dy: 6 };
  };

  // step 15: which way
  S[15] = function () {
    var s = '', X = 146, W = 430, RX = 712, RW = 472, Y = [118, 284, 450], P = [
      ['A Mac with an Apple chip', 'M1 or newer', 'Set it up like Zoe', 'With Homebrew, uv and Ollama', 1, '@apple', '@apple', 1, '@set', '@zoe', GREEN],
      ['Linux or Windows', 'No Apple chip', 'The dev container', 'All tools are inside, VS Code opens it', 2, '@linux', '@windows', 2, '@container', '@container', NAVY],
      ['A paid model later', 'Such as Claude or GPT', 'You need a key', 'A program can spend your money', 5, '@paid', '@claude', 6, '@key', '@spend', '#A06353']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[7], now: [r[7]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 0 }) + k.duo(X, y, W, r[0], r[1], { on: [0, 2, 5][i], now: [r[4]], wait: 0 }, '#8DA3C4', 0, { on: r[4], wait: r[6] });
      s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10], {}, { on: i === 1 ? 3 : r[7], wait: i === 1 ? '@tools' : r[9] });
    });
    s += t.txt(RX + 24, 412, 'Slower: the model has no GPU', { on: 4, now: [], wait: '@slower' }, t.BAD) + t.tag('For this course, the local model is enough', 640, 598, { on: 7, now: [7], wait: 0 });
    return { s: s, dy: 6 };
  };

  S[16] = function () {
    return { s: k.dos([
      ['Repair the first failure first', 'It can hide the next one', 2, '@repair', '@hide'],
      ['Run it after a large change', 'Such as a new version of macOS', 3, '@run', '@new'],
      ['Save in Git after each lesson', 'Then you can go back', 4, '@save', '@back'],
      ['Set a spend limit', 'Before you use a paid key', 5, '@set', '@paid']], [
      ['Install libraries with pip', 'They can go into the wrong Python', 6, '@install', '@wrong'],
      ['Run the model in a container', 'It is slow there on a Mac', 7, '@run', '@slow'],
      ['Write a key into a file', 'Git can carry it to other people', 8, '@write', '@git']]), dy: 4 };
  };

  // step 17: all parts around the check, the loop, and the turn of the viewer
})();
