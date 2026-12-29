/* Steps 5 to 8: what an image is, how it is built, what a container is, what a host is */
(function () {
  var k = KIT, S = k.S, w = k.work, d = k.dn, g = k.g3, n = k.nums, KP = w.KP, part = k.part, text = k.text, L = g.L, B = g.B, C = k.tokd, GRAY = '#8793AC';
  var IT = [['source', 'Her code'], ['python', 'Python'], ['package', 'Libraries'], ['document', 'Help pages']], ar = function (d1, tip, o, c, f) { return w.ar(d1, tip, o, c || GRAY, f); };

  // step 5: only the code is not enough; all together in one package is an image
  S[5] = function () {
    var s = '', y = function (i) { return 324 + i * 60; };
    s += k.duoI('laptop', 96, 112, 440, 'The kitchen at home', '= the laptop of Zoe', { on: 0, now: ['1@kitchen'] }, 0, { on: 1, now: [], wait: '@laptop' }) + k.duoI('image', 744, 112, 440, 'The packed truck', '= an image', { on: 5, now: ['5@packed'], wait: '@packed' }, 0, { on: 5, now: [], wait: '@image' });
    s += g.sheet(96, 232, 320, 320, 'Laptop of Zoe', { on: 0, now: ['1@laptop'] }) + IT.map(function (q, i) { return g.item(116, y(i), 280, q[0], q[1], { on: 0, now: i ? [] : ['2@code'] }); }).join('');
    s += g.rack(472, 232, 320, 320, 'Server', { on: 2, now: ['2@server'], wait: '@first' }) + g.item(496, y(0), 272, 'source', 'Her code', { on: 2, wait: '@code' }) + ar('M404,' + y(0) + ' H480', [492, y(0)], { on: 2, wait: '@copies' });
    s += [1, 2, 3].map(function (i) { return g.open(496, y(i), 272, { on: 2, off: '3' + ['', '@python', '@libraries', '@help'][i], wait: L(2, '@what', i * 120) }) + g.miss(496, y(i), 272, IT[i][1], { on: 3, wait: ['', '@python', '@libraries', '@help'][i] }); }).join('') + w.tag('The app does not start', 632, 600, { on: 3, now: ['3@start'], wait: '@app' });
    s += g.sheet(848, 232, 336, 320, 'One package', { on: 4, off: '5@image', wait: '@packs' }) + g.sheet(848, 232, 336, 320, 'An image', { on: 5, now: ['5@package', '6@image'], wait: '@image' }, 'image') + IT.map(function (q, i) { return g.item(868, y(i), 296, q[0], q[1], { on: 4, now: ['5@all'], wait: i ? L(4, '@all', i * 170) : L(4, '@all') }); }).join('');
    s += w.tag('On a disk, like a file', 1016, 584, { on: 6, now: ['6@disk'], wait: '@disk' }) + w.tag('It does not run yet', 1016, 626, { on: 6, now: ['6@run'], wait: '@run' });
    return { s: s };
  };

  // the first recipe, also in step 16 and 17: k.g3.FIRST
  g.FIRST = [C.k('FROM') + ' python:latest', C.k('COPY') + ' . .', C.k('RUN') + ' pip install -r requirements.txt', C.k('CMD') + ' uvicorn helper.api:app --host 0.0.0.0'];
  g.LAY = [['python', 'Python'], ['source', 'Her files'], ['package', 'Libraries']];

  // step 6: the recipe, and each line becomes one step
  S[6] = function () {
    k.dir = 'bills';
    var s = '', W = 612, cy = function (i) { return 180 + i * 42; }, word = ['2@line', '3@line', '3@line#2', '4@last'], say = [['From an image with Python', 2, '@finished'], ['Copies her files into it', 3, '@copies'], ['Installs the libraries', 3, '@installs'], ['Not now: the start, later', 4, '@not']], X = 760, y = function (i) { return 572 - i * 56; }, st = [L(5, '@reads'), L(5, '@reads', 520), L(5, '@reads', 1040)];
    s += w.ide(96, 112, W, 222, 'Dockerfile', { on: 0, now: ['1@recipe', '1@dockerfile'] }) + g.FIRST.map(function (q, i) { return w.src(108, cy(i), W - 24, i + 1, q, { on: 0, now: [word[i]] }); }).join('') + say.map(function (q, i) { return w.txt(740, cy(i) + 8.2, q[0], { on: q[1], now: [], wait: q[2] }, B); }).join('');
    s += k.duoI('document', 96, 420, W, 'The recipe for an image', 'A text file with the name Dockerfile', { on: 1, off: 5, now: ['1@text'], wait: '@recipe' }, 0, { on: 1, off: 5, now: [], wait: '@text' });
    s += w.term(96, 362, W, 236, 'Terminal', { on: 5, wait: 0 }) + w.typ('ty6', 108, 428, W - 24, '$ docker build -t helper:1 .', { on: 5, wait: 0 }, L(5, '@types'), 44) + ['=> [1/3] FROM docker.io/library/python:latest', '=> [2/3] COPY . .', '=> [3/3] RUN pip install -r requirements.txt'].map(function (q, i) { return w.cmd(108, 464 + i * 34, W - 24, q, { on: 5, wait: st[i] }); }).join('') + w.cmd(108, 566, W - 24, '=> => naming to docker.io/library/helper:1', { on: 6, now: ['6@helper'], wait: '@result' }) + w.note(96, 630, 'The output is shortened', { on: 5, wait: '@reads' });
    s += g.sheet(740, 350, 444, 256, 'Three steps of the build', { on: 2, off: '6@image', wait: '@step' }) + g.sheet(740, 350, 444, 256, 'The image: helper:1', { on: 6, now: ['6@image', '6@one'], wait: '@image' }, 'image') + g.LAY.map(function (q, i) { return g.open(X, y(i), 404, { on: 2, off: '5@reads+' + i * 520, wait: L(2, '@step', i * 120) }, 'Step ' + (i + 1)) + g.item(X, y(i), 404, q[0], q[1], { on: 5, now: [], wait: st[i] }); }).join('') + part(k.whale(1140, 382, 46), KP({ on: 5, off: '6@image', wait: '@docker' }));
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 7: one image, two containers
  S[7] = function () {
    k.dir = 'bills';
    var s = '', Y = 134, H = 124, own = function (x, o) { return g.item(x + 52, 308, 220, 'document', 'Its own files', o); };
    s += g.sheet(96, Y, 236, H, 'helper:1', { on: 0, now: ['1@image', '4@image'] }, 'image') + w.txt(118, Y + 92, 'The image', { on: 0 }) + ar('M344,196 H416', [428, 196], { on: 2, off: '5@other', wait: '@container' });
    s += g.crate(440, Y, 324, H, 'helper', { on: 2, off: '5@other', now: ['2@container', '4@two'], wait: '@open' }, { sign: 'whale' }) + g.crate(440, Y, 324, H, 'helper', { on: 5, off: '5@other', wait: '@delete' }, { sign: 'whale', state: 'dead' }) + g.open(440, Y + 62, 324, { on: 5, off: '6@database', wait: '@other+260' }, 'Deleted', H);
    s += w.tag('A container: an image that runs', 602, 308, { on: 2, off: 4, now: ['2@runs'], wait: '@container' }) + g.crate(860, Y, 324, H, 'helper', { on: 4, now: ['4@two', '5@other'], wait: '@two' }, { sign: 'whale' }) + ar('M214,126 V102 H1022 V114', [1022, 126], { on: 4, off: 5, wait: '@two' }, 0, { a: 90 });
    s += own(440, { on: 4, off: '5@delete', now: ['4@files'], wait: '@files' }) + own(860, { on: 4, now: ['4@files'], wait: L(4, '@files', 160) }) + w.tag('No change', 214, 308, { on: 5, now: ['5@not'], wait: '@image' }) + g.crate(440, Y, 324, H, 'Database', { on: 6, now: ['6@database', '6@container'], wait: '@database+260' }, { sign: 'database' });
    // the terminal
    s += w.term(96, 384, 588, 230, 'Terminal', { on: 0, now: [] }) + w.typ('ty7', 108, 450, 564, '$ docker run -d --name one helper:1', { on: 1, now: ['1@docker'], wait: 0 }, L(1, '@command'), 44) + w.cmd(108, 494, 564, '$ docker run -d --name two helper:1', { on: 4, now: ['4@start'], wait: '@start' }) + w.cmd(108, 538, 564, '$ docker rm -f one', { on: 5, now: ['5@delete'], wait: '@delete' }) + w.cmd(108, 576, 564, 'one', { on: 5, wait: L(5, '@delete', 500) }) + w.note(96, 640, 'Without the long id that docker run prints', { on: 1, wait: '@command' });
    // the difference that you know
    s += g.sheet(712, 384, 472, 180, '', { on: 3, off: 7, wait: '@know' }) + part(text(734, 420, 'On the disk', B) + '<path class="rule" d="M732,438 H1164"/>', KP({ on: 3, off: 7, wait: '@disk' })) + part(text(980, 420, 'It runs', B), KP({ on: 3, off: 7, wait: '@start' })) + part(text(734, 480, 'A program file'), KP({ on: 3, off: 7, wait: '@file' })) + part(text(980, 480, 'A program'), KP({ on: 3, off: 7, wait: '@start' })) + part(text(734, 532, 'An image'), KP({ on: 3, off: 7, wait: L(3, '@start', 700) })) + part(text(980, 532, 'A container'), KP({ on: 3, off: 7, wait: L(3, '@start', 1000) })) + [480, 532].map(function (y, i) { return ar('M908,' + (y - 8) + ' H946', [958, y - 8], { on: 3, off: 7, wait: L(3, '@start', i * 900) }); }).join('');
    s += g.sheet(712, 384, 472, 180, 'Docker', { on: 7, now: ['7@docker'], wait: 0 }, 'whale') + part(k.mono(734, 482, 'docker build') + text(948, 482, 'builds the image'), KP({ on: 7, now: [], wait: '@builds' })) + part(k.mono(734, 532, 'docker run') + text(948, 532, 'starts a container'), KP({ on: 7, now: [], wait: '@starts' }));
    return k.typed({ s: s, dy: 0 }, 7);
  };

  // step 8: from the laptop to the store, from the store to the host
  S[8] = function () {
    var s = '', LX = 118, LW = 280, LY = 132, lap = function (o, inner) { return w.laptop(LX, LY, LW, o, inner); }, img = function (x, y, o) { return g.item(x, y, 190, 'image', 'helper:1', o); };
    s += lap({ on: 0, off: '1@closes' }) + g.crate(LX + 30, LY + 38, 220, 94, 'helper', { on: 0, off: '1@closes', now: ['1@container'] }, { sign: 'whale' });
    s += part('<g class="own"><rect x="' + (LX - 22) + '" y="' + (LY + 158) + '" width="' + (LW + 44) + '" height="16" rx="7" fill="#46536E"/><rect x="' + (LX - 22) + '" y="' + (LY + 175) + '" width="' + (LW + 44) + '" height="13" rx="6" fill="#A9B2C4"/></g>', KP({ on: 1, off: 3, wait: '@closes+260' })) + w.tag('The app is gone', LX + 140, 236, { on: 1, off: 3, now: ['1@gone'], wait: '@gone' });
    s += lap({ on: 3, wait: 0 }) + img(LX + 45, LY + 84, { on: 3, now: ['3@image', '5@same'], wait: '@sends' }) + w.txt(LX + 140, 352, 'Laptop of Zoe', { on: 0 }, g.M);
    // the store and the host
    s += g.sheet(500, 132, 234, 196, 'Image store', { on: 3, now: ['3@store'], wait: '@store' }, 'store') + img(522, 244, { on: 3, now: ['5@same'], wait: L(3, '@store', 500) }) + w.ar('M424,' + (LY + 84) + ' H476', [488, LY + 84], { on: 3, wait: '@sends' });
    s += g.rack(826, 120, 358, 232, 'Host', { on: 2, now: ['2@host'], wait: '@place' }) + w.ar('M746,' + (LY + 84) + ' H802', [814, LY + 84], { on: 3, wait: '@takes' }) + g.open(862, 231, 286, { on: 2, off: '3@starts', wait: '@runs' }, 'Your image', 94) + g.crate(862, 184, 286, 94, 'helper', { on: 3, now: ['3@container'], wait: '@starts+260' }, { sign: 'whale' }) + w.txt(1005, 318, 'From helper:1', { on: 5, wait: '@image' }, g.M);
    s += k.duoI('cloud', 96, 420, 500, 'The host = the place for the truck', 'A company with many computers', { on: 2, now: ['2@company'], wait: '@place' }, 0, { on: 2, now: [], wait: '@company' });
    s += w.who('Kate', 700, 530, 1.5, { on: 0, now: ['1@kate'] }) + w.win(800, 420, 384, 150, 'Kate', 'chrome', { on: 0, now: ['4@open'] }) + part('<rect x="820" y="486" width="344" height="42" rx="21" fill="#EEF2F9"/>', KP({ on: 0 })) + w.txt(842, 515, 'No address yet', { on: 0, off: '4@address', now: [] }, { c: 'k' }) + w.txt(842, 515, 'An address for everybody', { on: 4, now: [], wait: '@address+260' }, B) + w.txt(820, 556, 'The app opens', { on: 4, now: [], wait: '@open' }, { s: 'font-weight:650;fill:#4C7A57' }) + w.ar('M1005,410 V376', [1005, 364], { on: 4, wait: '@address' }, 0, { a: -90 });
    s += w.ltag('The image is the same', 96, 556, { on: 5, now: ['5@same'], wait: '@same' }) + w.ltag('Only the computer is another one', 96, 608, { on: 5, now: ['5@computer'], wait: '@computer' });
    return { s: s };
  };
})();
