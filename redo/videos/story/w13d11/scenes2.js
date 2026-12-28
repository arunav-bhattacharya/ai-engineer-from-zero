/* Steps 10 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.w, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KATE = t.KATE, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 }, PX = 812, PW = 372;
  function code(x, y, ww, T, step, first) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + (first || 1), q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  var FIVE = [['Packages', 'deps'], ['Results', 'results'], ['Tests', 'tests'], ['README', 'docs'], ['Keys', 'secrets']];

  // step 10: the scan sees an import, and not a load by name
  S[10] = function () {
    var s = '', X = 96, W = 700, q = C.s, f = C.f, kw = C.k || function (x) { return x; };
    s += w.tag('The scan reads the code, and it does not run it', 640, 126, { on: 1, now: ['1@scan', '1@reads'], wait: '@reads' });
    s += w.ide(X, 160, W, 118, 'A normal import', { on: 2, wait: '@import' }, 'Python') + code(X, 236, W, [['import pytest', 2, '@import', ['2@import']]], 36) + d.duo(824, 172, 360, 'The scan sees it', 'On the list? Yes', { on: 2, now: ['2@list'], wait: '@file' }, '#7FA487', { c: 'k' }, { on: 2, wait: '@list' });
    s += w.ide(X, 306, W, 118, 'A load by name', { on: 4, wait: '@loads' }, 'Python') + code(X, 382, W, [['impl = importlib.' + f('import_module') + '(impl_name)', 4, '@loads', ['4@name']]], 36) + d.duo(824, 318, 360, 'The scan cannot see it', 'The name comes later', { on: 4, now: ['4@see'], wait: '@name' }, '#C79C8C', { c: 'badt' }, { on: 4, wait: '@see' });
    s += w.tag('Why did it not find the starter file?', 640, 470, { on: 3, now: ['3@why', '3@starter'], wait: '@why' }) + d.duo(96, 510, 532, 'The scan', 'Fast', { on: 5, now: ['5@scan'], wait: '@scan' }, '#8DA3C4', { c: 'k' }, { on: 5, wait: '@fast' }) + d.duo(652, 510, 532, 'The clean run', 'Finds what the scan does not see', { on: 5, now: ['5@clean'], wait: '@clean' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@finds' });
    return { s: s };
  };

  // step 11: one line in the manifest, all five checks pass
  S[11] = function () {
    k.dir = 'work'; var X = 324, W = 860, q = C.s, s = w.who('Zoe', 190, 262, 1.7, { on: 0, now: ['2@zoe', '3@she'] }), D = ['deps', 'results', 'tests', 'docs', 'secrets'];
    s += w.ide(X, 110, W, 150, 'projects.json', { on: 0 }, 'JSON') + code(X, 188, W, [[q('"helper/check.py"') + ',', 0, 0], [q('"helper/starter.py"') + ',', 1, '@one', ['1@line', '1@starter']]], 38, 12);
    s += w.term(X, 280, W, 268, 'Terminal', { on: 2, wait: '@runs' }) + w.cmd(X + 12, 346, W - 24, '$ uv run python -m portfolio.check helper', { on: 2, now: ['2@runs'], wait: '@runs' }) + D.map(function (n, i) { return w.cmd(X + 12, 386 + i * 34, 400, '  ' + (n + '         ').slice(0, 9) + 'ok', { on: 2, now: [i === 2 ? '2@fourteen' : '2@five'], wait: i === 2 ? '@fourteen' : '@five' }); }).join('') + w.tag('14 of 14 tests', 960, 454, { on: 2, now: ['2@fourteen'], wait: '@fourteen' });
    s += w.tag('The program did not change', 540, 584, { on: 3, now: ['3@change', '3@right'], wait: '@change' }) + w.tag('Only the list', 900, 584, { on: 4, now: ['4@list'], wait: '@list' });
    return { s: s };
  };

  // step 12: the same line, word for word
  S[12] = function () {
    var s = '', X = 96, OL = { x: 380, y: 250, rx: -10, ry: 8 }, RN = { x: 900, y: 250, rx: -10, ry: -8 };
    s += w.txt(380, 134, 'In the README', { on: 1, wait: '@readme' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(900, 134, 'From the clean run', { on: 3, wait: '@runs' }, { a: 'middle', s: 'font-weight:650' });
    s += v.scene(v.shade('g2f', 380, 60, .14) + v.shade('g2h', 380, 60, .14) + v.solid('g2a', '8/8', 330, 140, 'sky', { d: 60, fs: 64, r: 26, sub: 'recall@2' }) + v.solid('g2x', '7/8', 330, 140, 'clay', { d: 60, fs: 64, r: 26, sub: 'recall@2' }) + v.solid('g2b', '8/8', 330, 140, 'mint', { d: 60, fs: 64, r: 26, sub: 'recall@2' }), { on: 0 }, 'g2z', [2600, '50% 36%']) + w.txt(640, 262, '=', { on: 3, off: '4@different', wait: '@same' }, { a: 'middle', s: 'font-weight:700;font-size:44px' }) + w.txt(640, 262, '≠', { on: 4, off: 5, wait: '@different' }, { a: 'middle', s: 'font-weight:700;font-size:44px;fill:#8E4636' }) + w.txt(640, 262, '=', { on: 5, wait: 0 }, { a: 'middle', s: 'font-weight:700;font-size:44px' });
    s += d.duo(X, 400, 532, 'The code changed last week', 'Perhaps the number is old', { on: 2, now: ['2@code', '2@old'], wait: '@changed' }, '#C9B07F', { c: 'k' }, { on: 2, wait: '@number' }) + d.duo(652, 400, 532, 'One digit is different', 'docs FAIL', { on: 4, now: ['4@different', '4@fails'], wait: '@digit' }, '#C79C8C', { c: 'badt' }, { on: 4, wait: '@fails' }) + w.tag('README: a claim', 440, 550, { on: 5, now: ['5@claim'], wait: '@claim' }) + w.tag('Clean run: the proof', 840, 550, { on: 5, now: ['5@proof'], wait: '@clean' });
    function rest(n) { v.move('g2f', false, [[0, n > 0 ? { x: 380, y: 340, z: -80 } : GONE]]); v.move('g2h', false, [[0, n > 2 ? { x: 900, y: 340, z: -80 } : GONE]]); v.move('g2a', false, [[0, n > 0 && n !== 4 ? OL : GONE]]); v.move('g2x', false, [[0, n === 4 ? OL : GONE]]); v.move('g2b', false, [[0, n > 2 ? RN : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) v.move('g2a', true, v.drop(OL, L(1, '@eight', 0), 640, 140)); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) v.move('g2b', true, v.drop(RN, L(3, '@command', 0), 640, 140)); }, 4: function (mv) { rest(4); if (mv) { var way = [[0, OL], [9000, OL]]; v.move('g2a', true, way); v.move('g2x', true, way); v.tint('g2a', 'g2x', way, L(4, '@digit', 0), 280); } }, 5: function () { rest(5); } } };
  };

  // step 13: four parts, and the key
  S[13] = function () {
    var s = '', X = 96, W = 1088, q = C.s, f = C.f;
    s += w.paper(X, 110, W, 176, 'README', '#8DA3C4', { on: 1, now: ['1@readme'], wait: '@readme' }) + [['Problem', '@problem'], ['Run it', '@run'], ['Results', '@results'], ['Limits', '@limits']].map(function (p, i) { return w.block(X + 24 + i * 264, 194, 248, 60, p[0], d.LOC[0], d.LOC[1], { on: 1, now: ['1' + p[1]], wait: p[1] }) + w.ok(X + 50 + i * 264, 224, { on: 2, wait: L(2, '@all', i * 160) }); }).join('');
    s += w.ide(X, 316, W, 150, 'helper.py', { on: 3, wait: '@files' }, 'Python') + code(X, 394, W, [['API_KEY = ' + q('"sk-…"'), 3, '@secret', ['3@secret', '4@never']]], 38) + code(X, 432, W, [['API_KEY = os.environ[' + q('"API_KEY"') + ']', 5, '@environment', ['5@environment', '5@reads']]], 38, 2);
    s += w.no(X + 700, 394, { on: 4, wait: '@never' }) + w.txt(X + 724, 402, 'Never in the code', { on: 4, wait: '@never' }, { s: 'font-weight:650;fill:#F0B7A6' }) + w.tag('A stranger can find it on GitHub', 350, 510, { on: 3, now: ['3@stranger'], wait: '@github' }) + w.tag('The check does not find each key', 860, 510, { on: 4, now: ['4@find'], wait: '@find' }) + w.tag('Environment variable: a setting of your computer', 640, 566, { on: 5, now: ['5@setting'], wait: '@setting' });
    return { s: s };
  };

  // step 14: five faults, and the order
  S[14] = function () {
    var s = '', X = 96, F = [['deps', 'Two imports not on the list', 2, '1'], ['results', 'The program stops', 3, ''], ['tests', 'The program stops', 3, ''], ['docs', 'No "Run it", no "Limits"', 4, '2'], ['secrets', 'A key in line 5', 4, '3']];
    s += w.paper(X, 108, 1088, 356, 'First draft of the search', '#C48C7D', { on: 1, now: ['1@draft'], wait: '@draft' }) + F.map(function (q, i) { var y = 214 + i * 50, o = { on: 1, wait: '@five' }, g = ['2@packages', '3@results', '3@tests', '4@readme', '4@key'][i]; return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 30) + '" width="1060" height="44" rx="10"/>', KP({ on: 0, now: [g] })) + w.no(X + 38, y - 8, o) + w.txt(X + 66, y, q[0], o, B) + w.txt(X + 220, y, q[1], o, { c: 'k' }); }).join('');
    s += [['1', 206, 2, '@packages', 'first'], ['2', 356, 4, '@readme', ''], ['3', 406, 4, '@key', '']].map(function (q) { return d.num(860, q[1], q[0], { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + w.txt(890, q[1] + 8, q[0] === '1' ? 'Repair this first' : q[0] === '2' ? 'Then the README' : 'Then the key', { on: q[2], wait: q[3] }); }).join('');
    s += w.txt(890, 264, 'Waits for number 1', { on: 3, wait: '@results' }, { c: 'k' }) + w.txt(890, 314, 'Waits for number 1', { on: 3, wait: '@tests' }, { c: 'k' }) + w.tag('A real key on GitHub? Delete it, and make a new one', 640, 530, { on: 5, now: ['5@delete', '5@new'], wait: '@real' }) + w.note(1184, 584, 'Real report, shortened', { on: 1, wait: '@five' }, 'end');
    return { s: s };
  };

  // step 15: the choice
  S[15] = function () {
    return { s: d.when([['Does another person run it?', 'Example: a reviewer', 'Yes', 'A clean run', 'Before each change goes out', 2, 2, '@person', '@check', '@publish', 'No'], ['Is it at work, in a team?', 'Example: a pull request', 'Yes', 'A build server', 'It starts from an empty folder', 3, 3, '@work', '@server', '@empty', 'No'], ['Only a small script for you?', 'Example: rename files', 'Yes', 'No clean run', 'Too much work', 4, 4, '@small', '@need', '@need']], {}) + w.tag('It needs a database? Use a container', 640, 596, { on: 5, now: ['5@container'], wait: '@database' }) };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: d.dos([['One manifest per project', 'Files, packages, results, tests', 1, '@manifest', '@each'], ['Run it in an empty folder', 'Before you publish it', 2, '@run', '@publish'], ['Copy the result line', 'Word for word', 3, '@copy', '@word'], ['Packages and files first', 'The rest needs them', 4, '@packages', '@first']],
      [['Trust: it passes here', 'Your computer has more files', 5, '@trust', '@computer'], ['Write a key into the code', 'Also not for one day', 6, '@key', '@day'], ['Show ten projects', 'Two good ones are better', 7, '@ten', '@two']]) };
  };

  // step 17: the whole picture, and your turn
  S[17] = function () {
    var s = '', P = { x: 640, y: 232, rx: -12, ry: 0 }, at = function (i) { return v.on(P, { x: -196 + i * 98, y: 6, z: -26 }); };
    s += w.block(96, 200, 180, 64, 'Manifest', d.GIT[0], d.GIT[1], { on: 1, now: ['2@manifest'], wait: '@whole' }) + w.ar('M286,232 H346', [358, 232], { on: 2, wait: '@gets' }, NAVY) + v.scene(v.glass('h7w', 540, 150, '', { d: 84, r: 32, e: 10 }) + FIVE.map(function (q, i) { return v.solid('h7' + i, '<span style="display:flex;flex-direction:column;align-items:center;gap:3px"><svg width="26" height="26" viewBox="-12 -12 24 24" style="overflow:visible">' + k.known(k.sign5[i], 0, 0, 24) + '</svg>' + ['deps', 'results', 'tests', 'docs', 'keys'][i] + '</span>', 90, 78, 'mint', { d: 36, fs: 24, r: 14 }); }).join(''), { on: 0 }, 'h7z', [2600, '50% 28%']) + w.txt(640, 126, 'Clean folder: five checks', { on: 2, wait: '@clean' }, { a: 'middle', s: 'font-weight:650' }) + w.ar('M926,232 H988', [1000, 232], { on: 3, wait: '@only' }, NAVY) + w.block(1014, 200, 170, 64, 'Kate', d.LOC[0], d.LOC[1], { on: 3, now: ['3@kate'], wait: '@kate' });
    s += part('<rect class="sheet" x="96" y="350" width="1088" height="230" rx="14"/>' + text(124, 382, 'Your turn: the bill helper', B), KP({ on: 4, wait: 0 })) + [['Run it: <tspan style="font-family:\'JetBrains Mono\',monospace">uv run python -m portfolio.check helper</tspan>', 4, '@run'], ['Take the starter file out of the manifest, and run it again', 5, '@take'], ['Which check fails? Then put the file back', 6, '@which']].map(function (q, i) { return d.num(140, 428 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 436 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('h7w', false, [[0, P]]); FIVE.forEach(function (q, i) { v.move('h7' + i, false, [[0, n > 1 ? at(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) FIVE.forEach(function (q, i) { v.move('h7' + i, true, v.drop(at(i), L(2, '@five', 0) + i * 180, 600, 140)); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();
