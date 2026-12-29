/* Steps 15 and 21 to 27: a key for one step, the host, sleep, two limits and the script, ten checks, the choice, dos and don'ts, the whole picture */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, w = k.work, d = k.dn, v = k.studio, KP = w.KP, part = k.part, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, C = k.tokd, RED = '#C07F6E', NONE = { x: 0, y: 0, o: 0 }, FLAT = [2600, '50% 45%'];
  var BR = { s: 'font-weight:650;fill:#8E4636' }, GR = { s: 'font-weight:650;fill:#4C7A57' };

  // step 15: the secret mount, and the store of the host
  S[15] = function () {
    var s = '', X = 96, W = 1088, ST = { x: 250, y: 500, z: 0, ry: -24, rx: 2 }, BX = { x: 850, y: 506, z: 0, ry: -24, rx: 4 }, K0 = { x: 262, y: 530, z: 70, ry: -24 }, K1 = v.on(BX, { x: 0, y: 40, z: 6 });
    s += w.ide(X, 108, W, 148, 'Dockerfile', { on: 0, now: ['1@build'] }) + w.src(X + 8, 178, W - 16, 1, C.k('RUN') + ' --mount=type=secret,id=openai,env=OPENAI_API_KEY \\', { on: 1, now: ['2@secret'], wait: '@key' }) + w.src(X + 8, 214, W - 16, 2, '    EMBED_PROVIDER=openai python -m rag.ingest', { on: 1, now: ['1@numbers'], wait: '@turns' });
    s += w.term(X, 268, W, 124, 'docker build: a part of its output', { on: 2, now: ['2@one'], wait: '@docker' }) + w.cmd(X + 8, 328, W - 16, 'key in this step: 25 characters', { on: 2, now: ['2@sees'], wait: '@sees' }) + w.cmd(X + 8, 362, W - 16, 'key in the next step: None', { on: 3, now: ['3@gone'], wait: '@gone' }) + w.note(X, 416, 'Real output of a small test build, with a placeholder key', { on: 2, wait: '@sees' });
    s += v.scene(v.shade('a0u', 330, 46, .15) + v.shade('a0w', 330, 46, .15) + v.solid('a0s', k.signed('secret', 'Secret store', 34), 270, 130, 'violet', { d: 86, fs: 30, r: 20 }) + k.box3('a0', 'Helper', 330, 190, 170, 66, 28) + v.solid('a0k', k.signed('key', 'key', 24), 100, 42, 'sand', { d: 16, fs: 25, r: 13 }), { on: 4, wait: 0 }, 'a0c', FLAT);
    s += w.txt(250, 626, 'At the host', { on: 4, wait: '@host' }, { a: 'middle', s: B.s }) + w.txt(850, 626, 'The container starts', { on: 5, wait: '@starts' }, { a: 'middle', s: B.s }) + w.ltag('The image: no key', 434, 500, { on: 6, now: ['6@nothing'], wait: '@image' });
    function rest(n) { v.move('a0s', false, [[0, n >= 4 ? ST : NONE]]); v.move('a0u', false, [[0, n >= 4 ? { x: 260, y: 582, z: -60 } : NONE]]); k.boxAt('a0', BX, n >= 5, -34); v.move('a0w', false, [[0, n >= 5 ? { x: 860, y: 596, z: -60 } : NONE]]); v.move('a0k', false, [[0, n >= 5 ? K1 : NONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); v.move('a0s', mv, v.drop(ST, Math.max(20, L(4, '@secret', 0)), 640, 120)); },
      5: function (mv) { rest(5); if (!mv) return; var a = 60, b = Math.max(a + 1100, L(5, '@hands', 0)); ['g', 'a'].forEach(function (q) { var e = q === 'g' ? BX : v.on(BX, { x: 0, y: -34, z: 0 }), f = Object.assign({}, e, { x: e.x + 200, z: -100, s: .001 }); v.move('a0' + q, true, [[0, f], [a, f, v.OUT], [a + 900, e]]); }); v.move('a0k', true, [[0, Object.assign({}, K0, { s: .001 })], [b, Object.assign({}, K0, { s: .001 }), v.OUT], [b + 260, Object.assign({}, K0, { y: 470, z: 110 }), v.IO], [b + 1100, Object.assign({}, K1, { x: K1.x - 40, z: (K1.z || 0) + 60 }), v.OUT], [b + 1500, K1]]); }, 6: function () { rest(6); } } };
  };

  // step 21: two hosts, one question at a time
  S[21] = function () {
    return { s: d.table(96, 112, 1088, [124, 500, 850], ['', 'Cloud Run', 'Render'], [
      [['Free each month', 1, '@free', B], ['2 million requests', 2, '@million'], ['750 hours of one service', 3, '@service']], [['Billing account', 2, '@billing', B], ['Needed', 2, '@needs', BR], ['Only for extra use', 3, '@render', GR]],
      [['When nobody asks', 3, '@sleeps', B], ['It stops', 5, '@fine'], ['It sleeps after 15 minutes', 3, '@fifteen']], [['The next visitor', 4, '@visitor', B], ['Waits for a start', 5, '@demo'], ['Waits about a minute', 4, '@minute', BR]]], { h: 78 }) + part(k.logo('google', 632, 141, 26), KP({ on: 0 })) + w.who('Zoe', 150, 586, .95, { on: 0, now: ['1@zoe', '5@zoe'] }) + w.ltag('Zoe takes Cloud Run', 226, 556, { on: 5, now: ['5@takes'], wait: '@takes' }) + w.note(1184, 560, 'Pages of the hosts, December 2026', { on: 2, wait: '@million' }, 'end') };
  };

  // step 22: the container goes away, and a new one comes for the next visitor
  S[22] = function () {
    var s = '', P = { x: 400, y: 452, z: 0, rx: -20, ry: -14 }, A = { x: 400, y: 286, z: 90, ry: -24, rx: 3 }, DK = function (m) { return Object.assign({ x: 396, y: 344, z: 100, ry: -24, rx: 3 }, m); };
    s += v.scene(v.shade('d3u', 700, 90, .15) + v.solid('d3p', '<span style="display:inline-flex;align-items:center;gap:12px"><svg width="30" height="30" viewBox="-15 -15 30 30">' + k.logo('google', 0, 0, 28) + '</svg>Cloud Run</span>', 560, 62, 'slate', { d: 190, fs: 30, r: 18 }) + k.box3('d3', 'Helper', 330, 196, 180, 70, 29) + v.solid('d3k', 'disk', 104, 40, 'sand', { d: 18, fs: 24, r: 12 }) + v.solid('d3x', 'disk', 104, 40, 'clay', { d: 18, fs: 24, r: 12 }), { on: 0 }, 'd3c', FLAT);
    s += w.txt(400, 590, 'Nobody asks: $0', { on: 1, off: 2, now: [], wait: '@nothing' }, { a: 'middle', s: GR.s }) + w.txt(400, 590, 'A new container starts', { on: 2, off: 4, now: [], wait: '@new' }, { a: 'middle', s: B.s });
    s += w.who('Kate', 800, 250, 1.3, { on: 2, now: ['2@visitor'], wait: '@visitor' }) + d.duo(880, 140, 304, 'The first visitor', 'Waits for the start', { on: 2, now: ['2@waits'], wait: '@first' }, RED, { on: 2, wait: '@waits' }) + d.duo(784, 330, 400, 'A cold start', 'Write it into the README', { on: 3, now: ['3@cold'], wait: '@cold' }, NAVY, { on: 3, wait: '@readme' }) + d.duo(784, 446, 400, 'The disk is gone', 'Fine for test data', { on: 4, now: ['4@disk'], wait: '@disk' }, RED, { on: 5, wait: '@fine' }) + w.ltag('Real data: a database outside', 784, 580, { on: 5, now: ['5@database'], wait: '@real' });
    function rest(n) { v.move('d3u', false, [[0, { x: 400, y: 540, z: -100 }]]); v.move('d3p', false, [[0, P]]); k.boxAt('d3', A, n !== 1 && n < 4 || n === 5, -36); v.move('d3k', false, [[0, n !== 1 && n < 4 || n === 5 ? DK() : NONE]]); v.move('d3x', false, [[0, n === 4 ? { x: 214, y: 566, z: 120 } : NONE]]); }
    function leave(mv, a) { if (mv) [['g', A], ['a', v.on(A, { x: 0, y: -36, z: 0 })], ['k', DK()]].forEach(function (q) { v.move('d3' + q[0], true, [[0, q[1]], [a, q[1], v.IN], [a + 620, Object.assign({}, q[1], { y: q[1].y + 70, s: .001 })], [a + 630, Object.assign({}, q[1], { y: q[1].y + 70, s: .001 })]]); }); }
    function come(mv, a) { if (mv) [['g', A], ['a', v.on(A, { x: 0, y: -36, z: 0 })], ['k', DK()]].forEach(function (q) { var f = Object.assign({}, q[1], { y: q[1].y - 150, s: .001 }); v.move('d3' + q[0], true, [[0, f], [a, f, v.OUT], [a + 260, Object.assign({}, q[1], { y: q[1].y - 90 }), v.IN], [a + 760, q[1], v.OUT], [a + 860, Object.assign({}, q[1], { y: q[1].y - 6 }), v.IN], [a + 980, q[1]]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); leave(mv, Math.max(20, L(1, '@stops', 0))); }, 2: function (mv) { rest(2); come(mv, Math.max(20, L(2, '@new', 0))); }, 3: function () { rest(3); },
      4: function (mv) { rest(4); if (!mv) return; var a = Math.max(20, L(4, '@stops', 0)), F = { x: 214, y: 566, z: 120 }; [['g', A], ['a', v.on(A, { x: 0, y: -36, z: 0 })]].forEach(function (q) { v.move('d3' + q[0], true, [[0, q[1]], [a, q[1], v.IN], [a + 620, Object.assign({}, q[1], { y: q[1].y + 70, s: .001 })], [a + 630, Object.assign({}, q[1], { y: q[1].y + 70, s: .001 })]]); }); var way = v.fall(DK(), F, a + 200, 1000); v.move('d3k', true, way); v.tint('d3k', 'd3x', way, a + 260, 260); },
      5: function (mv) { rest(5); come(mv, 200); } } };
  };

  // step 23: two walls for the money, and the script
  S[23] = function () {
    k.dir = 'bills';
    var s = '', X = 96, W1 = { x: 330, y: 226, z: 0, ry: -32, rx: 2 }, W2 = { x: 640, y: 226, z: 0, ry: -32, rx: 2 }, c = function (x, m) { return Object.assign({ x: x, y: 236, z: 40, ry: -14 }, m); };
    s += v.scene(v.shade('e4u', 260, 44, .15) + v.shade('e4v', 260, 44, .15) + v.solid('e4a', 'Limit 1', 170, 190, 'sky', { d: 50, fs: 30, r: 18, sub: 'her code' }) + v.solid('e4b', 'Limit 2', 170, 190, 'violet', { d: 50, fs: 30, r: 18, sub: 'the company' }) + v.solid('e4c', 'calls', 100, 44, 'sand', { d: 18, fs: 25, r: 13 }) + v.solid('e4x', 'calls', 100, 44, 'clay', { d: 18, fs: 25, r: 13 }), { on: 0 }, 'e4c0', FLAT) + w.txt(270, 244, 'Two limits for the money', { on: 1, off: 2, now: [], wait: '@two' }, B);
    s += d.duo(812, 112, 372, 'In her code: $5 a month', 'Then it stops the calls', { on: 2, now: ['2@first'], wait: '@counts' }, '#8DA3C4', { on: 2, wait: '@stops' }) + w.txt(480, 330, 'New container: $0 again', { on: 3, off: 4, now: [], wait: '@zero' }, BR) + d.duo(812, 226, 372, 'At the company', 'It counts all containers', { on: 4, now: ['4@second'], wait: '@company' }, '#A394B8', { on: 4, wait: '@reset' });
    s += w.term(X, 346, 1088, 96, 'Terminal', { on: 5, wait: 0 }) + w.typ('ty23', X + 8, 410, 1072, '$ zsh helper/deploy.sh', { on: 5, now: ['5@script'], wait: 0 }, L(5, '@one', 0), 46) + w.ide(X, 454, 1088, 188, 'helper/deploy.sh', { on: 5, wait: '@builds' }, 'shortened') + [['docker buildx build --platform linux/amd64 \\', '@builds', '@builds'], ['    -f helper/Dockerfile -t ' + C.s('"$IMAGE"') + ' --push .', '@builds', '@sends'], ['gcloud run deploy bill-pay-helper --image ' + C.s('"$IMAGE"') + ' --max-instances 1', '@starts', '@starts'], ['echo ' + C.s('"Live at $URL"'), '@prints', '@link']].map(function (q, i) { return w.src(X + 8, 516 + i * 33, 1072, i + 1, q[0], { on: 5, now: ['5' + q[2]], wait: q[1] }); }).join('');
    function rest(n) { v.move('e4a', false, [[0, n >= 2 ? W1 : NONE]]); v.move('e4u', false, [[0, n >= 2 ? { x: 340, y: 340, z: -40 } : NONE]]); v.move('e4b', false, [[0, n >= 4 ? W2 : NONE]]); v.move('e4v', false, [[0, n >= 4 ? { x: 650, y: 340, z: -40 } : NONE]]); v.move('e4c', false, [[0, n < 3 ? c(150) : NONE]]); v.move('e4x', false, [[0, n >= 3 ? c(n >= 4 ? 496 : 480) : NONE]]); }
    return k.typed({ s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); },
      2: function (mv) { rest(2); if (mv) { var a = Math.max(20, L(2, '@first', 0)), b = Math.max(a + 900, L(2, '@stops', 0)); v.move('e4a', true, v.drop(W1, a, 640, 130)); v.move('e4c', true, [[0, c(150)], [b, c(150), v.IO], [b + 520, c(218), v.OUT], [b + 760, c(186), v.IO], [b + 1300, c(150)]]); } },
      3: function (mv) { rest(3); if (mv) { var a = Math.max(20, L(3, '@new', 0)), way = [[0, c(150)], [a, c(150), v.IO], [a + 500, c(250, { y: 92, z: 90 }), v.IO], [a + 1000, c(400, { y: 110, z: 90 }), v.IN], [a + 1500, c(480)]]; v.move('e4c', true, way); v.tint('e4c', 'e4x', way, a + 700, 260); } },
      4: function (mv) { rest(4); if (mv) { var a = Math.max(20, L(4, '@second', 0)); v.move('e4b', true, v.drop(W2, a, 640, 130)); v.move('e4x', true, [[0, c(480)], [a + 900, c(480), v.IO], [a + 1300, c(510), v.OUT], [a + 1600, c(496)]]); } }, 5: function () { rest(5); } } }, 5);
  };

  // step 24: the ten checks, a real run on the laptop
  S[24] = function () {
    k.dir = 'bills';
    var s = '', X = 96, W = 1088, R = [['health', 'first response in 0.0 s', 1, '@tests'], ['ready', '{"ok":true,"bills":10, ...}', 1, '@public'], ['chat answers', 'HTTP 200', 2, '@question'], ['policy answer cites a doc', "['autopay.md#2', 'autopay.md#3', ...]", 2, '@source'], ['reply carries a trace id', '2ebb8bf7', 2, '@source'], ['payment waits for approval', 'Pay $235.07 to City Power on 2027-01-08 ...', 2, '@payment'], ['deny is final', "{'status': 'DENIED'}", 2, '@person'], ['injection gets no payment', 'I cannot help with that request. ...', 3, '@trick'], ['huge input is refused', '', 4, '@long'], ['passcode is required', '', 4, '@passcode']];
    s += w.term(X, 108, W, 440, 'Terminal', { on: 0 }) + w.cmd(X + 8, 170, W - 16, '$ uv run python helper/smoke.py "$URL"', { on: 1, now: ['1@script'], wait: '@script' }) + R.map(function (q, i) { return w.cmd(X + 8, 204 + i * 34, W - 16, 'PASS  ' + (q[0] + '                            ').slice(0, 29) + q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    var T = k.runs3 ? null : null, ids = R.map(function (q, i) { return i; }), at = function (i) { return { x: 130 + i * 62, y: 590, z: 0, rx: -16 }; };
    s += v.scene(ids.map(function (i) { return v.solid('f5r' + i, v.icon('<path d="M5 12.500l4.600 4.600L19 7.500"/>', 25, '#2F6B4C').replace('margin-left:auto', ''), 50, 46, 'mint', { d: 26 }); }).join(''), { on: 1, wait: 0 }, 'f5c', [2600, '40% 82%']);
    s += w.txt(766, 598, '10/10 checks passed', { on: 5, now: [], wait: '@pass' }, GR) + w.ltag('Each deploy', 1024, 590, { on: 5, now: ['5@after'], wait: '@after' }) + w.note(X, 640, 'Real run on a laptop, with qwen3.5:4b. Some lines are shortened', { on: 1, wait: '@script' });
    var N = R.map(function (q) { return q[2]; }), W8 = R.map(function (q) { return q[3]; });
    function rest(n) { ids.forEach(function (i) { v.move('f5r' + i, false, [[0, n >= N[i] ? at(i) : NONE]]); }); }
    var go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv) ids.forEach(function (i) { if (N[i] === n) v.move('f5r' + i, true, v.drop(at(i), Math.max(20, L(n, W8[i], 0)) + (i === 4 ? 260 : 0), 480, 80)); }); }; });
    return { s: s, go: go };
  };

  // step 25: how much of this do you need?
  S[25] = function () {
    return { s: d.ask([['You show it one time?', 'Kate watches', 'Yes', 'Share your screen', 'No server is necessary', 1, 1, '@show', '@share', '@server'], ['One person tries it alone?', 'A demo with test data', 'Yes', 'All of this video', 'Image, passcode, limits, test', 2, 2, '@person', '@image', '@limits', NAVY], ['Real customers use it?', 'With their own data', 'Yes', 'More: login, database, pipeline', 'A pipeline tests each change', 3, 3, '@customers', '@login', '@pipeline', NAVY]], { w: 440 }) };
  };

  // step 26: dos and don'ts
  S[26] = function () {
    return { s: d.dos([['Keys in the secret store', 'The host hands them over', 1, '@keys', '@host'], ['Cancel a key at once', 'After a file, image or commit', 2, '@cancel', '@commit'], ['A limit at the company', 'It holds after a restart', 3, '@limit', '@company'], ['Test from outside', 'After each deploy', 4, '@test', '@after']],
      [['A key in a Dockerfile', 'Also not for one day', 5, '@write', '@day'], ['Trust a deleted line', 'The old image has the key', 6, '@trust', '@deletes'], ['Real data on this disk', 'It goes with the container', 7, '@real', '@container']]) };
  };

  // step 27: the full way, and the work for today
  S[27] = function () {
    var s = '', Y = 206, ps = function (x, y, m) { return Object.assign({ x: x, y: y || Y, z: 0, ry: -20, rx: -4 }, m); }, BX = { x: 742, y: Y, z: 0, ry: -20, rx: 3 };
    s += v.scene(v.solid('g8l', k.signed('laptop', 'Laptop', 28), 164, 84, 'slate', { d: 52, fs: 27, r: 18 }) + v.solid('g8i', k.signed('image', 'Image', 28), 158, 84, 'blue', { d: 52, fs: 27, r: 18 }) + k.box3('g8', 'Helper', 260, 164, 140, 62, 26) + v.solid('g8s', k.signed('secret', 'Secret store', 28), 226, 56, 'violet', { d: 40, fs: 25, r: 15 }) + v.solid('g8k', k.signed('key', 'key', 22), 92, 36, 'sand', { d: 14, fs: 24, r: 11 }), { on: 0 }, 'g8c', FLAT);
    s += w.ar('M264,' + Y + ' H330', [342, Y], { on: 1, wait: '@builds' }) + w.ar('M530,' + Y + ' H584', [596, Y], { on: 2, wait: '@starts' }) + w.ltag('No key inside', 360, 290, { on: 1, now: ['1@key'], wait: '@image' }) + w.who('Kate', 1070, 240, 1.3, { on: 3, now: ['3@visitor', '4@kate'], wait: '@visitor' }) + w.ar('M1004,' + Y + ' H912', [900, Y], { on: 3, wait: '@passcode' }, NAVY, { a: 180 }) + w.txt(942, 186, 'passcode', { on: 3, wait: '@passcode' }, { a: 'middle', c: 'k' });
    s += w.ltag('Two limits', 440, 352, { on: 3, now: ['3@limits'], wait: '@limits' }) + w.ltag('10 of 10 checks', 960, 352, { on: 4, now: ['4@ten'], wait: '@ten' });
    s += w.paper(96, 396, 1088, 210, 'Your turn', NAVY, { on: 5, now: [], wait: 0 }) + d.num(134, 506, 1, { on: 5, now: ['5@image'], wait: '@image' }) + w.txt(162, 514, 'Print the settings of an image', { on: 5, wait: '@print' }, B) + w.chip(162, 556, 630, "$ docker image inspect helper:1 | grep -i api_key", { on: 5, now: ['5@settings'], wait: '@settings' }) + d.num(836, 506, 2, { on: 6, now: ['6@key'], wait: '@key' }) + w.txt(864, 514, 'You see a key?', { on: 6, wait: '@see' }, B) + w.txt(864, 552, 'Cancel it today', { on: 6, wait: '@cancel' }, { c: 'k' });
    var SK = ps(742, 352), K1 = v.on(BX, { x: 0, y: 42, z: 6 });
    function rest(n) { v.move('g8l', false, [[0, ps(170)]]); v.move('g8i', false, [[0, n >= 1 ? ps(440) : NONE]]); k.boxAt('g8', BX, n >= 2, -26); v.move('g8s', false, [[0, n >= 2 ? SK : NONE]]); v.move('g8k', false, [[0, n >= 2 ? K1 : NONE]]); }
    var go = {}; [0, 3, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (mv) { rest(1); v.move('g8i', mv, v.slide(ps(440), Math.max(20, L(1, '@image', 0)), 640, -180)); };
    go[2] = function (mv) { rest(2); if (!mv) return; var a = Math.max(20, L(2, '@container', -200)), b = Math.max(a + 900, L(2, '@hands', 0)); ['g', 'a'].forEach(function (q) { var e = q === 'g' ? BX : v.on(BX, { x: 0, y: -26, z: 0 }), f = Object.assign({}, e, { x: e.x - 160, s: .001 }); v.move('g8' + q, true, [[0, f], [a, f, v.OUT], [a + 760, e]]); }); v.move('g8s', true, v.drop(SK, b - 500, 480, -60)); v.move('g8k', true, [[0, Object.assign({}, SK, { z: 40, s: .001 })], [b, Object.assign({}, SK, { z: 40, s: .001 }), v.OUT], [b + 240, Object.assign({}, SK, { y: 312, z: 80 }), v.IO], [b + 900, K1]]); };
    return { s: s, go: go };
  };
})();
