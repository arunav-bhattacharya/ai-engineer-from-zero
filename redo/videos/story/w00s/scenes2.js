/* Steps 12 to 20: the services, the signs, make doctor, the kitchen, the same places on the Mac, one repair, the dev container, the next step. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, tok = k.tok, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw;

  S[12] = function () {
    var s = '', X = 96, W = 440, Z = 600, V = 584;
    s += z.win(X, 112, W, 262, 'OrbStack: a container engine', 'serve', { on: 0, now: ['1@engine', '2@orbstack'] }) + z.row(X, 206, W, 'Runs', 'containers', { on: 1, now: ['1@containers'], wait: 300 }) + z.row(X, 256, W, 'Personal use', 'free', { on: 3, now: ['3@personal'], wait: '@free' }, OK) + z.row(X, 306, W, 'Work use', 'paid licence', { on: 3, now: ['3@licence'], wait: '@work' }, NO);
    s += z.code(X, 392, W, 'Terminal', [['make up', 4, ['4@command'], '@command']], { on: 0 }, 44) + z.ar('M544,452 C572,452 572,226 588,226', [600, 226], { on: 4, wait: '@starts' }) + z.ar('M544,452 C572,452 572,498 588,498', [600, 498], { on: 4, wait: '@starts' });
    s += z.cont(Z + 12, 128, V - 12, 200, 'Postgres', { on: 4, now: ['5@postgres'], wait: '@services' }) + z.txt(Z + 36, 220, 'Stores data', { on: 5, wait: '@stores' }) + z.txt(Z + 36, 264, 'Add-on pgvector: search by meaning', { on: 5, now: [], wait: '@search' }, B);
    s += z.cont(Z + 12, 398, V - 12, 200, 'Phoenix', { on: 4, now: ['6@phoenix'], wait: '@services' }) + z.txt(Z + 36, 490, 'Records each model call', { on: 6, wait: '@records' }) + z.txt(Z + 36, 534, 'Zoe can read the call later', { on: 6, wait: '@read' }, B);
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, W = 520, Z = 664, Y = 372;
    s += z.code(X, 112, W, 'Terminal: docker compose ps', [['postgres   (healthy)', 1, ['1@healthy'], '@postgres']], { on: 0 }, 44) + z.badge(X + W - 40, 200, 1, { on: 1, wait: '@healthy' });
    s += z.win(Z, 112, W, 122, 'localhost:6006', 'chat', { on: 1, now: ['1@page'], wait: '@page' }) + z.txt(Z + 24, 206, 'The page of Phoenix', { on: 1, wait: '@phoenix' }, B) + z.badge(Z + W - 40, 198, 1, { on: 1, wait: '@opens' });
    s += z.win(80, 280, 1110, 358, 'The Mac of Zoe', 'serve', { on: 0 }) + z.cont(110, 354, 470, 262, 'App in a container', { on: 3, now: ['3@container'], wait: '@inside' }) + z.win(820, 420, 340, 140, 'Ollama app', 'model', { on: 3, now: [], wait: '@mac' }) + z.txt(844, 520, 'port 11434', { on: 3, wait: '@mac' });
    s += z.txt(134, 446, 'localhost', { on: 3, wait: '@localhost' }, B) + z.ar('M246,438 H420 V476 H258', [246, 476], { on: 3, wait: '@means' }, RED, { a: 180 }) + z.txt(134, 484, 'this box', { on: 3, wait: '@means' }) + z.badge(464, 456, 0, { on: 3, wait: '@not' });
    s += z.mono(134, 560, 'host.docker.internal', { on: 4, wait: '@different' }) + z.ar('M430,552 H796', [812, 552], { on: 4, wait: '@address' }, GREEN) + z.tag('A different address', 706, 594, { on: 4, now: ['4@address'], wait: '@address' });
    return { s: s };
  };

  // one line of the report of the doctor
  var line = function (x, y, w, mark, name, more, o, c) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 29) + '" width="' + (w - 24) + '" height="42" rx="8"/><text class="mono" xml:space="preserve" x="' + (x + 24) + '" y="' + y + '"><tspan fill="' + c + '" font-weight="700">' + mark + '</tspan></text>' + text(x + 110, y, name) + (more ? text(x + w - 24, y, more, { a: 'end', c: 'k' }) : ''), KP(o)); };
  var CK = '#4C7A57', CF = '#8E4636', CS = '#5D6A84';
  S[14] = function () {
    var s = '', X = 96, W = 560, Z = 700, V = 484;
    s += z.tag('Does all of it work?', X + 128, 132, { on: 0, now: [1, '2@works'] });
    s += z.paper(X, 176, W, 414, 'make doctor', '#8793AC', { on: 0, now: ['3@doctor'] }) + [['ok', 'Tools', CK], ['ok', 'Python 3.13', CK], ['ok', 'Local model', CK], ['ok', 'Postgres', CK], ['ok', 'Test chat', CK], ['skip', 'Key for a paid service', CS]].map(function (q, i) { return z.txt(X + 110, 274 + i * 52, q[1], { on: 0 }) + line(X, 274 + i * 52, W, q[0], '', '', { on: 4, wait: L(4, '@tests') + i * 260, now: [] }, q[2]); }).join('');
    s += z.paper(Z, 176, V, 296, 'Four marks', '#5E9698', { on: 0 }) + line(Z, 276, V, 'ok', 'nothing to do', '', { on: 5, now: ['5@ok'], wait: '@ok' }, CK) + line(Z, 328, V, 'skip', 'an optional part', '', { on: 5, now: ['5@skip'], wait: '@skip' }, CS) + line(Z, 380, V, 'warn', 'can wait', '', { on: 6, now: ['6@warning'], wait: '@warning' }, '#6F5F3F') + line(Z, 432, V, 'FAIL', 'repair it now', '', { on: 7, now: ['7@failure'], wait: '@failure' }, CF);
    s += z.ltag('The line under it: what to do', Z, 526, { on: 7, now: ['7@line'], wait: '@line' });
    return { s: s };
  };

  // the kitchen with the cook, the cold room, and the list
  var kitchen = function (R, C, o) {
    var s = part(k.under(R.x, R.y, 118, 76, R.f) + draw('Kitchen', R.x, R.y, R.f) + draw('GasTap', R.x, R.y, R.f, { on: o.gas }), KP({ on: 0, now: o.k || [] })) + part(draw('WallKnives', R.x, R.y, R.f), KP({ on: 0 }));
    return s + part(k.under(C.x, C.y, 104, 68, C.f) + draw('ColdStore', C.x, C.y, C.f), KP({ on: 0, now: o.c || [] }));
  };
  S[15] = function () {
    var s = '', R = { x: 330, y: 372, f: 1.3 }, C = { x: 974, y: 552, f: .64 }, q = z.at(R, 6, -14), X = 764, W = 420, X2 = 760;
    s += kitchen(R, C, { gas: 0, c: ['3@cold'] }) + part(draw('GasTap', R.x, R.y, R.f, { on: 1 }), KP({ on: 6, wait: '@opens' }));
    s += z.person('Cook', q[0], q[1], R.f, { on: 0, now: ['2@cook', '6@cook'] }, { cap: 1, top: '#93AB90', topD: '#748D72', hair: '#5B4032', cut: 'bun', pose: 'hold' }, 0);
    s += z.paper(X, 108, W, 292, 'The list of the cook', '#8E9F66', { on: 0, now: ['2@list', '6@list'] }) + [['Knives', '@knives', 1, 3], ['Cold room', '@cold', 1, 3], ['Stove', '@stove', 0, 4], ['Soup', '@soup', 0, 4], ['Test plate', '@plate', 0, 4]].map(function (r, i) { var y = 200 + i * 44; return z.row(X, y, W, r[0], '', { on: 2, wait: L(2, '@list') + i * 120, now: [r[3] + r[1]] }) + z.badge(X + W - 40, y - 8, r[2], { on: r[3], wait: r[1], off: r[2] ? 99 : '6@again' }) + (r[2] ? '' : z.badge(X + W - 40, y - 8, 1, { on: 6, wait: L(6, '@again') + 100 + (i - 2) * 100 })); }).join('');
    s += z.lead('Knives', 520, 146, z.at(R, -27, 76, 52), { on: 3, off: 5, now: ['3@knives'], wait: '@knives' }) + z.lead('One cause: the gas is off', 596, 146, z.at(R, 4, 76, 54), { on: 5, off: '6@opens', now: ['5@gas'], wait: '@cause' }) + z.lead('The gas is on', 596, 146, z.at(R, 4, 76, 54), { on: 6, now: ['6@gas'], wait: L(6, '@gas') + 200 });
    return { s: s };
  };

  S[16] = function () {
    var s = '', R = { x: 330, y: 330, f: 1.16 }, C = { x: 800, y: 330, f: .86 }, q = z.at(R, 6, -14), P = [214, 470, 800];
    s += kitchen(R, C, { gas: 1, c: ['4@cold'], k: ['1@places'] });
    s += z.person('Cook', q[0], q[1], R.f, { on: 0, now: ['5@cook'] }, { cap: 1, top: '#93AB90', topD: '#748D72', hair: '#5B4032', cut: 'bun', pose: 'hold' }, 0);
    s += z.paper(1000, 116, 184, 200, 'List', '#8E9F66', { on: 0, now: ['5@list'] }) + part([204, 240, 276].map(function (y) { return k.tick(1036, y) + '<path d="M1060,' + y + ' h' + 90 + '" stroke="#C3CAD8" stroke-width="5" stroke-linecap="round"/>'; }).join(''), KP({ on: 0 }));
    s += z.tile(96, 524, 216, 100, 'code', 'Tools', ['= the knives'], { on: 2, now: ['2@tools'], wait: '@tools' }) + z.tile(336, 524, 256, 100, 'model', 'Ollama', ['= stove and soup'], { on: 3, now: ['3@ollama', '3@model'], wait: '@ollama' }) + z.tile(616, 524, 296, 100, 'data', 'Containers', ['= the cold room'], { on: 4, now: ['4@containers', '4@data'], wait: '@containers' }) + z.tile(936, 524, 248, 100, 'serve', 'make doctor', ['= the list'], { on: 5, now: ['5@doctor'], wait: '@doctor' });
    s += z.tag('Only after a change', 1060, 440, { on: 6, now: ['6@change'], wait: '@only' });
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 96, W = 600, Z = 744, V = 440;
    s += z.paper(X, 112, W, 290, 'make doctor', '#8793AC', { on: 0 }) + [['Ollama server', '2@server'], ['Chat model', '2@model'], ['Test chat', '2@chat']].map(function (q, i) { var y = 210 + i * 50; return line(X, y, W, 'FAIL', q[0], '', { on: 0, off: '3@removes', now: i ? [q[1]] : ['1@failures', q[1]] }, CF) + line(X, y, W, 'ok', q[0], '', { on: 3, wait: L(3, '@removes') + 500 + i * 200 }, CK); }).join('') + z.txt(X + 24, 368, 'fix: open the Ollama app', { on: 1, wait: '@because' }, { c: 'k' });
    s += z.win(Z, 112, V, 150, 'Ollama app', 'model', { on: 1, now: ['1@ollama', '3@app'], wait: '@ollama' }) + z.txt(Z + 24, 216, 'not open', { on: 1, off: '3@opens', wait: '@not' }, { s: NO }) + z.txt(Z + 24, 216, 'open', { on: 3, wait: L(3, '@opens') + 500 }, { s: OK }) + z.ltag('One repair, three lines', Z, 316, { on: 3, now: ['3@repair'], wait: '@one' });
    s += z.paper(X, 440, 1088, 186, 'A key for a paid service', RED, { on: 0, now: ['5@key'] }) + z.txt(X + 26, 546, 'A key lets code spend your money', { on: 5, wait: '@spend' });
    s += z.tags(X + 26, 592, [['1  Set a spend limit', { on: 6, now: ['6@limit'], wait: '@first' }], ['2  Never in a file', { on: 6, now: ['6@file'], wait: '@never' }]]) + z.ltag('First failure, then again', Z, 372, { on: 7, now: ['7@first'], wait: '@first' });
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 96, W = 344, Y = 112, H = 200;
    s += z.cont(X, Y, W, H, 'dev', { on: 0, now: ['1@container', '2@container'] }) + z.txt(X + 22, Y + 96, 'Your tools', { on: 2, wait: '@tools' }, B) + z.txt(X + 22, Y + 138, 'The editor opens', { on: 2, wait: '@editor' }) + z.txt(X + 22, Y + 172, 'the code inside', { on: 2, wait: '@editor' });
    s += z.cont(X + 372, Y, W, H, 'ollama', { on: 3, now: ['3@model'], wait: '@model' }) + z.net(X + 372 + W / 2, Y + 124, .66, 'n18', { on: 3, wait: '@model' }, 0) + z.cont(X + 744, Y, W, H, 'postgres', { on: 3, now: ['3@postgres'], wait: '@postgres' }) + z.txt(X + 766, Y + 96, 'The data', { on: 3, wait: '@postgres' }, B);
    s += z.paper(X, 366, 688, 238, 'Measured on the test Mac', '#5E9698', { on: 0 }) + z.row(X, 464, 688, 'First start: download', 'about 12 GB', { on: 4, now: ['4@gigabytes'], wait: '@first' }) + z.row(X, 516, 688, 'Where the model runs', 'normal processor, slower', { on: 5, now: ['5@slower'], wait: '@normal' }) + z.row(X, 568, 688, 'First load of the model', '1 to 4 minutes', { on: 6, now: ['6@minutes'], wait: '@first' });
    s += z.paper(840, 366, 344, 238, 'Not measured', RED, { on: 7, wait: '@not' }) + z.row(840, 464, 344, 'Linux computer', '', { on: 7, now: ['7@linux'], wait: '@linux' }) + z.row(840, 516, 344, 'Windows', '', { on: 7, now: ['7@windows'], wait: '@windows' });
    return { s: s };
  };

  S[19] = function () {
    var s = '', X = 96, W = 640;
    s += z.cont(X, 112, W, 480, 'dev: make doctor', { on: 0, now: ['1@container'] }) + [['ok', 'Python, model, Postgres', CK, 1, '@doctor'], ['skip', 'Mac', CS, 2, '@skip'], ['skip', 'Homebrew', CS, 2, '@skip'], ['skip', 'Docker', CS, 2, '@skip'], ['warn', 'direnv', '#6F5F3F', 2, '@warning'], ['warn', 'Phoenix', '#6F5F3F', 2, '@warning']].map(function (q, i) { return line(X, 220 + i * 62, W, q[0], q[1], '', { on: q[3], wait: L(q[3], q[4]) + (i % 3) * 160, now: q[3] === 2 ? ['2' + q[4]] : [] }, q[2]); }).join('');
    s += z.ltag('That is correct', 790, 360, { on: 3, now: ['3@correct'], wait: '@correct' }) + z.badge(808, 444, 1, { on: 4, wait: '@ready' }) + z.txt(840, 452, 'No FAIL: you are ready', { on: 4, wait: '@ready' }, B);
    return { s: s, dy: 10 };
  };

  S[20] = function () {
    var s = '', R = { x: 350, y: 372, f: 1.5 }, q = z.at(R, 0, 6), X = 704, W = 480;
    s += part(k.under(R.x, R.y, 98, 62, R.f) + draw('PlanRoom', R.x, R.y, R.f), KP({ on: 0 })) + z.atDesk('Zoe', q[0], q[1], R.f, { on: 0, now: ['1@zoe'] }, { mood: 'happy' }) + z.tag('Zoe', 296, 420, { on: 0, now: ['1@zoe'] });
    s += z.paper(X, 108, W, 356, 'Her computer is ready', '#5E9698', { on: 0, now: ['1@ready'] }) + [['One command checks all', 1, '@command'], ['uv owns Python', 2, '@uv'], ['One folder, with git', 3, '@folder'], ['Model: a normal app', 4, '@model'], ['Databases: in containers', 4, '@databases'], ['A key: in no file', 5, '@key']].map(function (r, i) { var y = 204 + i * 47; return z.row(X, y, W, r[0], '', { on: r[1], now: [r[1] + r[2]], wait: r[2] }) + z.badge(X + W - 42, y - 8, 1, { on: r[1], wait: L(r[1], r[2]) + 200 }); }).join('');
    s += z.ltag('Now: install the parts in order', X, 520, { on: 6, now: ['6@install'], wait: '@install' }) + z.ltag('Then: repair the first failure', X, 578, { on: 7, now: ['7@repair'], wait: '@repair' });
    return { s: s };
  };
})();
KIT.z.late({"3": ["Terminal: check your computer"], "4": ["On an Apple chip", "In the mode for Intel"], "5": ["Terminal: one line of code"], "6": ["Terminal"], "7": ["uv.lock", "Terminal"], "8": ["Is the folder right?"], "12": ["Terminal"], "13": ["The Mac of Zoe"], "14": ["Four marks"], "15": ["The list of the cook"], "17": ["A key for a paid service"], "18": ["Measured on the test Mac"]});
