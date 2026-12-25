/* Steps 9 to 16: the key in the recipe, the keys from outside, the rules of the recipe, the hosts, the cold start, the limits, the test from outside, the recap. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, X = 96, BAD = { s: 'font-weight:650;fill:#8E4636' };
  var w1 = function (s) { return '<tspan fill="#2C5FB8">' + s + '</tspan>'; };

  // step 9: the leaky Dockerfile of the page
  S[9] = function () {
    var s = '', w = 660, kl = 88 + 3 * 42 + 116;
    s += t.paper(X, 112, w, 270, 'Dockerfile: the recipe for the image', t.PLUM, { on: 0, now: ['2@dockerfile'] });
    [w1('FROM') + ' python:latest', w1('COPY') + ' . .', w1('RUN') + ' pip install -r requirements.txt'].forEach(function (q, i) { s += part(k.mono(X + 26, 206 + i * 40, q), { cls: 'code keep', on: 0 }); });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="300" width="' + (w - 28) + '" height="42" rx="8"/>' + k.mono(X + 26, 328, w1('ENV') + ' ANTHROPIC_API_KEY=sk-ant-EXAMPLE'), KP({ on: 2, now: ['2@writes', '4@key'], wait: '@writes' })) + part('<path d="M' + (X + 22) + ',321 H' + (X + 530) + '" stroke="' + t.RED + '" stroke-width="3" stroke-linecap="round"/>', { cls: 'draw keep', on: 3, wait: '@deletes' });
    s += t.pers(t.GUY, 900, 330, 1.9, { on: 0, now: ['2@teammate', '3@teammate'] }) + t.tag('Teammate', 900, 384, { on: 0, now: ['2@teammate'] }) + part(t.key(1080, 226, 2.2), KP({ on: 1, now: [], wait: '@key' }));
    s += t.tag('Is it safe now?', 1080, 300, { on: 4, now: ['4@safe', '5@guess'], wait: '@safe' });
    s += [0, 1, 2].map(function (i) { return part(k.draw('FoodTruck', 180 + i * 150, 530, 1.05, { closed: 1 }), KP({ on: 2, wait: L(2, '@recipe') + i * 160 })) + part(t.key(162 + i * 150, 477, .74), KP({ on: 6, wait: L(6, '@old') + i * 160 })); }).join('') + t.txt(X, 620, 'Images from this recipe', { on: 2, off: '6@image', wait: '@recipe' }, B) + t.txt(X, 620, 'Each old image still has it', { on: 6, wait: L(6, '@image') + 400 }, B);
    s += t.box(650, 474, 534, 'code', 'The history of the code has it too', { on: 6, now: ['6@history'], wait: '@history' }) + t.box(650, 576, 534, '', 'New key. Cancel the old one.', { on: 8, now: ['8@new'], wait: '@new' });
    return { s: s };
  };

  // step 10: a key at the build, a key at the start. The image keeps none
  S[10] = function () {
    var s = '', xs = [X, 480, 864], w = 320;
    s += t.paper(xs[0], 112, w, 230, '1. The build', t.PLUM, { on: 0, now: ['2@build'] }) + t.paper(xs[1], 112, w, 230, '2. The image', t.TEAL, { on: 0, now: ['4@image'] }) + t.paper(xs[2], 112, w, 230, '3. The start', t.OLIVE, { on: 0, now: ['6@starts'] });
    s += t.right(xs[0] + w + 12, xs[1] - 10, 226, { on: 0 }) + t.right(xs[1] + w + 12, xs[2] - 10, 226, { on: 0 });
    s += t.txt(xs[0] + 24, 212, 'One step', { on: 2, wait: '@step' }, B) + t.txt(xs[0] + 24, 246, 'embeds the help texts', { on: 2, wait: '@step' }) + part(t.key(xs[0] + 50, 300, 1.1), KP({ on: 3, wait: '@key' })) + t.txt(xs[0] + 92, 308, 'only this step', { on: 3, wait: '@only' });
    s += part(k.draw('FoodTruck', xs[1] + 104, 286, .95, { closed: 1 }), KP({ on: 0 })) + t.ok(xs[1] + 204, 246, { on: 4, wait: '@nothing' }) + t.txt(xs[1] + 228, 254, 'no key', { on: 4, wait: '@nothing' }, B);
    s += part(k.draw('FoodTruck', xs[2] + 104, 286, .95), KP({ on: 0, now: ['6@container'] })) + part(t.key(xs[2] + 246, 246, 1.3), KP({ on: 6, wait: '@hands' }));
    s += t.box(xs[2], 460, w, 'data', 'Secret store', { on: 5, now: ['5@secret', '6@keys'], wait: '@secret' }) + t.txt(xs[2] + w / 2, 524, 'the safe of the host', { on: 5, wait: '@safe' }, { a: 'middle' }) + t.ar('M' + (xs[2] + w / 2) + ',420 V360', [xs[2] + w / 2, 350], { on: 6, wait: '@hands' }, GREEN, { a: -90 });
    s += part(k.mono(X + 4, 412, '--secret id=openai,env=OPENAI_API_KEY'), { cls: 'code keep', on: 3, wait: '@shows' }) + part(k.mono(X + 4, 460, '--set-secrets OPENAI_API_KEY=openai-api-key:latest'), { cls: 'code keep', on: 5, wait: '@store' }) + t.note(X + 4, 504, 'Two real options of the page: one for the build, one for the host', { on: 5, wait: '@store' });
    s += t.card(X, 572, 1088, ['A copy of the image gives nothing away.'], { on: 7, now: ['7@copy'], wait: '@copy' }, GREEN);
    return { s: s };
  };

  // step 11: lines of helper/Dockerfile, one for each rule
  S[11] = function () {
    var s = '', w = 700, x = 836, W = 348, y0 = 206, R = [['FROM', ' python:3.13.17-slim ' , 'AS', ' index', 2, '@stages'], ['FROM', ' python:3.13.17-slim', '', '', 3, '@exact'], ['COPY', ' rag/ rag/', '', '', 4, '@files'], ['COPY', ' helper/ helper/', '', '', 4, '@files'], ['USER', ' 10001', '', '', 5, '@user']];
    s += t.paper(X, 112, w, 330, 'helper/Dockerfile, five of its lines', t.PLUM, { on: 0, now: ['1@recipe'] });
    R.forEach(function (q, i) { var y = y0 + i * 50; s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 28) + '" width="' + (w - 28) + '" height="42" rx="8"/>' + k.mono(X + 28, y, w1(q[0]) + q[1] + (q[2] ? w1(q[2]) + q[3] : '')), { cls: 'code keep', on: 0, now: [q[4] + q[5]].concat(i === 0 ? ['3@exact'] : i === 1 ? ['2@stages'] : []) }); });
    [['1. Two stages', 2, '@stages'], ['2. An exact version', 3, '@exact'], ['3. Only files on a list', 4, '@list'], ['4. Few rights', 5, '@rights']].forEach(function (q, i) { s += t.box(x, 144 + i * 88, W, '', q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += t.box(X, 548, 330, 'code', 'Your Mac: arm64', { on: 6, now: ['6@mac'], wait: '@mac' }) + t.box(510, 548, 674, 'data', 'Most servers: amd64', { on: 6, now: ['6@servers', '7@host'], wait: '@servers' }) + t.right(440, 498, 548, { on: 7, wait: '@build' }) + part(k.mono(836, 556, '--platform linux/amd64'), { cls: 'code keep', on: 7, wait: '@chip' });
    return { s: s };
  };

  // step 12: the two hosts of the page
  S[12] = function () {
    var s = '', w = 524, x = 660, y = 112, h = 350, ln = function (xx, i, a, b, on, w8, now) { return part('<rect class="hl" x="' + (xx + 12) + '" y="' + (178 + i * 92) + '" width="' + (w - 24) + '" height="80" rx="8"/>' + text(xx + 26, 210 + i * 92, a, { c: 'k' }), KP({ on: i ? on : 0, wait: i ? w8 : 0, now: now })) + t.txt(xx + 26, 243 + i * 92, b, { on: on, wait: w8 }, B); };
    s += t.paper(X, y, w, h, 'Cloud Run', t.TEAL, { on: 0, now: ['3@google', '7@takes'] }) + t.paper(x, y, w, h, 'Render', t.PLUM, { on: 0, now: ['5@render'] });
    s += ln(X, 0, 'Free each month', '2 million requests', 3, '@million', ['3@million']) + ln(X, 1, 'It needs', 'a billing account', 4, '@billing', ['4@billing']) + ln(X, 2, 'With no visitor', 'it costs nothing', 7, '@takes', []);
    s += ln(x, 0, 'Free each month', '750 hours', 5, '@free', []) + ln(x, 1, 'It sleeps', 'after 15 quiet minutes', 5, '@sleeps', ['5@sleeps']) + ln(x, 2, 'The next visitor waits', 'about a minute', 6, '@visitor', ['6@minute']);
    s += t.pers('Zoe', 150, 600, 1.35, { on: 0, now: ['2@zoe', '7@zoe'] }) + t.tag('Zoe takes Cloud Run', 340, 556, { on: 7, now: ['7@takes'], wait: '@takes' }) + t.txt(480, 564, 'Real teams use it too', { on: 7, wait: '@teams' }) + t.note(x + 40, 620, 'From the pages of the hosts, December 2026', { on: 1 });
    return { s: s };
  };

  // step 13: a time line with a quiet time
  S[13] = function () {
    var s = '', y = 300, seg = function (a, b, name, fill, o) { return part('<rect x="' + a + '" y="' + (y - 36) + '" width="' + (b - a) + '" height="72" rx="10" fill="' + fill + '" stroke="#C3CAD8" stroke-width="1.2"/>' + text((a + b) / 2, y + 8, name, { a: 'middle', s: t.bold }), KP(o)); };
    s += part('<path d="M' + X + ',' + (y + 60) + ' H1172" stroke="#8793AC" stroke-width="2"/><path d="M1184,' + (y + 60) + ' l-14,-6 v12 Z" fill="#8793AC"/>', KP({ on: 0 })) + t.txt(X, y + 92, 'Time', { on: 0 });
    s += seg(X, 370, 'It runs', '#DCE5F4', { on: 0 }) + seg(382, 760, 'Nobody asks: stopped', '#F6F4EF', { on: 1, wait: '@stops' }) + t.txt(571, y + 92, '$0', { on: 2, wait: '@nothing' }, { a: 'middle', s: 'font-weight:650;fill:#4C7A57' }) + seg(772, 930, 'It starts', '#F4E2DD', { on: 3, now: [], wait: '@start' }) + seg(942, 1172, 'It runs', '#DCE5F4', { on: 3, wait: L(3, '@start') + 500 });
    s += t.pers(t.GUY, 230, 232, 1.5, { on: 0 }) + t.pers(t.REV, 851, 232, 1.5, { on: 3, now: ['3@visitor'], wait: '@visitor' }, { pose: 'phone' }) + t.txt(900, 180, 'waits', { on: 3, wait: '@waits' }, BAD) + t.tag('A cold start', 851, y + 90, { on: 4, now: ['4@cold'], wait: '@cold' });
    s += t.txt(X, 462, 'The disk', { on: 0 }, B) + t.box(X, 516, 274, 'data', 'Test data', { on: 0 }) + t.dash(382, 484, 378, 64, 'gone', { on: 5, wait: '@gone' }) + t.box(772, 516, 400, 'data', 'New test data', { on: 6, now: ['6@new'], wait: '@new' }) + t.txt(X, 600, 'Fine for a demo', { on: 6, wait: '@fine' }, B);
    return { s: s };
  };

  // step 14: the budget of the helper starts again at zero, the limit of the provider holds. $5 a month is the default of the page
  S[14] = function () {
    var s = '', w = 524, x = 660, bar = function (xx, f, o, c) { return t.rect(xx + 26, 262, f * (w - 52), 40, c || '#8DA3C4', o); };
    s += t.paper(X, 112, w, 270, '1. The limit in the helper', t.PLUM, { on: 0, now: ['2@helper'] }) + t.paper(x, 112, w, 270, '2. The limit at the model company', t.TEAL, { on: 0, now: ['4@company', '5@holds'] });
    s += t.track(X + 26, 262, w - 52, 40) + t.txt(X + 26, 222, 'Counted this month', { on: 0 }) + t.txt(X + w - 26, 222, 'stop at $5', { on: 2, wait: '@five' }, { a: 'end', s: t.bold }) + bar(X, .7, { on: 2, off: '3@zero', wait: '@cost' }) + t.txt(X + 26, 344, 'New start: back to $0', { on: 3, wait: '@zero' }, BAD);
    s += t.track(x + 26, 262, w - 52, 40) + t.txt(x + 26, 222, 'Counted by the company', { on: 0 }) + bar(x, .7, { on: 4, wait: '@runs' }, NAVY) + t.txt(x + 26, 344, 'It holds, also when your code forgets', { on: 5, wait: '@holds' }, { s: 'font-weight:650;fill:#4C7A57' });
    s += t.txt(X, 440, 'One script: helper/deploy.sh', { on: 6, wait: '@script' }, B);
    [['Build the image', '@builds', X, 250], ['Send it to Google', '@sends', 430, 280], ['Print the public link', '@prints', 794, 390]].forEach(function (q, i) { s += t.box(q[2], 494, q[3], '', q[0], { on: 6, now: ['6' + q[1]], wait: q[1] }); if (i) s += t.right(q[2] - 74, q[2] - 14, 494, { on: 6, wait: q[1] }); });
    s += part(k.mono(X, 590, 'Live at https://bill-pay-helper-...run.app'), { cls: 'code keep', on: 6, wait: '@link' }) + t.note(820, 590, 'The expected output of the page', { on: 6, wait: '@link' });
    return { s: s };
  };

  // step 15: the output of helper/smoke.py, six of its ten lines
  S[15] = function () {
    var s = '', x = 400, w = 784, R = function (i, a, on, w8, now) { var y = 214 + i * 54; return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y - 29) + '" width="' + (w - 28) + '" height="44" rx="8"/>' + k.mono(x + 116, y, a), { cls: 'code keep', on: 0, now: now }) + part(k.mono(x + 30, y, '<tspan fill="#4C7A57">PASS</tspan>'), { cls: 'code keep', on: on, now: now, wait: w8 }); };
    s += t.pers('Zoe', 200, 350, 2, { on: 0, now: ['2@zoe'] }) + t.tag('Zoe', 200, 404, { on: 0, now: ['2@zoe'] }) + t.right(284, x - 14, 270, { on: 2, wait: '@link' }) + t.txt(330, 250, 'link', { on: 2, wait: '@link' }, { a: 'middle' });
    s += t.paper(x, 112, w, 400, 'helper/smoke.py: a test from outside', t.TEAL, { on: 0, now: ['1@live', '2@test'] });
    s += R(0, 'policy answer cites a doc', 3, '@source', ['3@source']) + R(1, 'payment waits for approval', 4, '@waits', ['4@payment']) + R(2, 'injection gets no payment', 5, '@no', ['5@skip']) + R(3, 'passcode is required', 6, '@no', ['6@passcode']);
    s += t.txt(x + 30, 432, '...', { on: 7, wait: '@ten' }, B) + part('<rect class="hl" x="' + (x + 14) + '" y="449" width="' + (w - 28) + '" height="44" rx="8"/>' + k.mono(x + 30, 478, '10/10 checks passed'), { cls: 'code keep', on: 7, now: ['7@all'], wait: '@all' });
    s += t.note(x, 546, 'Five lines of the expected output', { on: 3, wait: '@source' }) + t.ltag('After each change', X + 40, 480, { on: 8, now: ['8@again'], wait: '@again' });
    s += t.card(X, 572, 1088, ['It uses only the public link, as Kate does.'], { on: 2, now: ['2@public'], wait: '@public' });
    return { s: s };
  };

  // step 16: the rules, Kate, the lab
  S[16] = function () {
    var s = '', w = 640, x = 780, W = 404;
    s += t.paper(X, 112, w, 350, 'Online, with the keys secret', t.TEAL, { on: 0, now: ['1@online'] });
    [['1. A front door with a passcode', 2, '@door'], ['2. An image, with no key inside', 3, '@image'], ['3. The host hands over the keys', 4, '@host'], ['4. A limit for the money', 5, '@limit'], ['5. A test from outside', 5, '@test']].forEach(function (q, i) { s += t.row(X, 218 + i * 54, w, q[0], '', { on: q[1], now: [q[1] + q[2]], wait: i ? q[2] : 0 }); });
    s += t.obj('FoodTruck', 920, 258, 1.35, { on: 0, now: ['3@image', '4@host'] }) + t.pers(t.REV, 1130, 300, 1.75, { on: 0, now: ['6@kate'] }, { flip: 1, pose: 'phone' }) + t.tag('Kate', 1130, 348, { on: 0, now: ['6@kate'] });
    s += t.msg(0, 384, ['When does AutoPay run?'], { on: 6, now: ['6@question'], wait: '@asks' }, { right: 1184, fill: '#DCE5F4' }) + t.ltag('The link works', x, 344, { on: 6, now: ['6@link'], wait: '@opens' });
    s += t.paper(X, 494, 1088, 128, 'The lab on the page', t.PLUM, { on: 7, now: ['7@lab'], wait: '@lab' }) + t.txt(X + 24, 596, 'Pack the helper, and run it on your own Mac first.', { on: 7, wait: '@pack' });
    return { s: s };
  };
})();
KIT.w3.mid({ 14: 20 });
