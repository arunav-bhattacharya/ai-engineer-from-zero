/* Steps 2 to 9: the task, the parcel shop, what each part means, the time, the questions, the numbers, the price, the path */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.h, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }

  // step 2: the task and three boxes
  S[2] = function () {
    var s = '', X = 262, xs = function (i) { return X + 154 + i * 307; }, BL = [['Search', 'sky', 3, '@search'], ['Model', t.ICE, 3, '@model'], ['Answer', 'mint', 3, '@answer']], q = function (i) { return { x: xs(i), y: 284, z: 0, rx: -14, ry: -4 }; };
    s += w.who('Zoe', 158, 440, 1.6, { on: 0, now: ['1@zoe'] }) + t.duo(X, 104, 922, 'Design a support chatbot', '1 million chats a day, 50 minutes', { on: 1, now: ['1@design'], wait: '@design' }, NAVY, 0, { on: 1, wait: '@fifty' });
    s += v.scene(v.shade('g2g', 900, 60, .1) + BL.map(function (b, i) { return v.solid('g2b' + i, b[0], 226, 100, b[1], { d: 62, fs: 32, r: 19 }); }).join(''), { on: 0 }, 'g2', [2600, '60% 38%']) + [0, 1].map(function (i) { return w.ar('M' + (xs(i) + 128) + ',286 H' + (xs(i + 1) - 140), [xs(i + 1) - 126, 286], { on: 3, wait: ['@model', '@answer'][i] }); }).join('') + part(label(722, 376, 'RAG: search first, then answer'), { on: 3, now: ['3@rag', '4@boxes'], wait: '@rag' });
    s += t.duo(X, 420, 922, 'An interview, or a new bot in your team', 'The same task', { on: 2, off: 5, now: ['2@interview', '2@team'], wait: '@interview' }, EDGE, 0, { on: 2, off: 5, wait: '@same' });
    s += [['Who reads what?', 'The leak', 5, '@who', '6@first'], ['What does it cost?', 'Each day', 5, '@cost', '6@three'], ['What if a part fails?', 'The customer waits', 5, '@fails', '6@three']].map(function (r, i) { return t.duo(X + i * 311, 420, 300, r[0], r[1], { on: r[2], now: [r[2] + r[3], r[4]], wait: r[3] }, i ? EDGE : BAD, 0, { on: r[2], wait: r[3] }); }).join('');
    s += t.duo(X, 530, 922, 'The design must answer all three', 'It starts with the reason for the leak', { on: 6, now: ['6@answer'], wait: '@answer' }, GREEN, 0, { on: 6, wait: '@reason' });
    return { s: s, go: t.act(6, [{ id: 'g2g', at: function () { return { x: 722, y: 352, z: -200 }; } }].concat(BL.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 130); }; return { id: 'g2b' + i, at: function (n) { return n >= b[2] && q(i); }, m: m }; }))) };
  };

  f.CLERK = { top: '#5E9698', topD: '#4A7C7E', hair: '#2F2A2E', cut: 'short', skin: '#E3B999', skinD: '#C99B7C', pants: '#465069', pantsD: '#394259' };
  // step 3: the parcel shop, one time
  S[3] = function () {
    var R = { x: 392, y: 396, f: 1.62, n: 'ParcelShop', U: 104, V: 62, o: {} }, X = 744, W = 440, s = f.room(R, { on: 0 });
    s += f.thing(R, 'ShopShelf', 0, 0, 0, { on: 0, now: ['2@shelves'], off: '3@brings' }, {}, 0) + f.thing(R, 'ShopShelf', 0, 0, 0, { on: 3, wait: '@brings' }, { gone: 1 }, 0) + f.thing(R, 'CloseDesk', -8, -8, 0, { on: 0, now: ['3@clerk', '4@counter'] }, { who: f.CLERK }, 56);
    s += [-40, -12, 20].map(function (u, i) { return '<g id="pb' + i + '">' + f.thing(R, 'ParcelBox', u, -10, 28.4, { on: 3, now: ['4@counter'], wait: L(3, '@brings') + i * 200 }, { z: .62, flat: 1 }, 0) + '</g>'; }).join('') + f.who(R, 72, -22, k.CAST.Zoe, { on: 0, off: '3@shows', now: ['1@zoe'] }, { flip: 1 }) + f.who(R, 72, -22, k.CAST.Zoe, { on: 3, now: ['3@zoe'], wait: '@shows' }, { flip: 1, pose: 'type' });
    // her card in her hands, and the sign on the wall
    var c = f.at(R, 72, -22), cx = c[0] - 58, cy = c[1] - 100;
    s += part('<rect class="hl" x="' + (cx - 5) + '" y="' + (cy - 5) + '" width="72" height="50" rx="9"/><rect x="' + cx + '" y="' + cy + '" width="62" height="40" rx="5" fill="#fff" stroke="#24304A" stroke-width="1.4"/><path d="M' + (cx + .7) + ',' + (cy + 9) + ' V' + (cy + 5) + ' a4.3,4.3 0 0 1 4.3,-4.3 H' + (cx + 57) + ' a4.3,4.3 0 0 1 4.3,4.3 V' + (cy + 9) + ' Z" fill="#2C4273"/><text x="' + (cx + 31) + '" y="' + (cy + 31) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#1F2A44">Zoe</text>', KP({ on: 3, now: ['3@card'], wait: '@card' })) + f.thing(R, 'WallSign', 0, 0, 0, { on: 5, wait: '@sign' }, {}, 0);
    s += part(label(230, 606, 'Clerk'), { on: 0, now: ['3@clerk'] }) + part(label(560, 606, 'Zoe'), { on: 0, now: ['1@zoe', '3@zoe'] });
    s += [['The shelves', 'Parcels of many people', 2, '@shelves', '@many', EDGE], ['The card', 'Only parcels with her name', 3, '@card', '@name', GREEN], ['The counter', 'No parcel of a stranger', 4, '@parcel', '@never', GREEN], ['A sign on the wall', '“Take only your own”: weaker', 5, '@sign', '@weaker', BAD]].map(function (q, i) { return t.duo(X, 118 + i * 116, W, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    return { s: s, go: { 3: function (mv) { [0, 1, 2].forEach(function (i) { var a = L(3, '@brings') + i * 200; k.fly('pb' + i, mv, [[0, [70, -120], 1], [a, [70, -120], 1, 'ease-in-out'], [a + 900, [0, 0], 1]]); }); } } };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the parcel shop', B) + text(C2, Y + 36, 'In the bot', B), KP({ on: 0 }));
    [['The shelves', 'The index', 'All the texts, in small pieces', 1, '@shelves', '@index', '@pieces'], ['The clerk', 'The search with its filter', 'It checks the name first', 2, '@clerk', '@search', '@checks'], ['The counter', 'The text that the model reads', 'Only this can go into an answer', 3, '@counter', '@text', '@only'], ['The sign', 'A rule in the prompt', 'The model can ignore it', 4, '@sign', '@rule', '@ignore']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="390" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 42) + '" width="520" height="84" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 27, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: fifty minutes as solid blocks, each as wide as its time
  S[5] = function () {
    var s = '', X = 96, BL = [['7', 7, 'sky', 3, '@seven', 'Ask'], ['5', 5, 'sand', 4, '@five', 'Task'], ['10', 10, 'blue', 5, '@ten', 'Path'], ['15', 15, 'violet', 5, '@fifteen', 'Deep part'], ['8', 8, 'clay', 6, '@eight', 'Failures'], ['5', 5, 'mint', 6, '@five', 'Close']], U = 19.6, G = 21.5, x = X + 4, FL = { x: 640, y: 290, z: 0, rx: -14, ry: -3 };
    BL.forEach(function (b) { b.w = b[1] * U; b.q = { x: x + b.w / 2, y: 230, z: 0, rx: -14, ry: -3 }; x += b.w + G; });
    s += w.txt(X, 124, 'Fifty minutes', { on: 0, now: ['2@plan'] }, B) + v.scene(v.shade('g5g', 1100, 70, .1) + v.solid('g5f', '', 1110, 18, 'slate', { d: 120, r: 9 }) + BL.map(function (b, i) { return v.solid('g5b' + i, b[0], b.w, 96, b[2], { d: 64, fs: 34, r: 17 }); }).join(''), { on: 0 }, 'g5', [2600, '50% 32%']) + BL.map(function (b) { return w.txt(b.q.x, 356, b[5], { on: b[3], now: [b[3] + b[4]], wait: b[4] }, { a: 'middle', s: w.bold }); }).join('');
    s += t.duo(X, 390, 1088, 'Boxes at once', 'Then no time is left for failures', { on: 1, now: ['1@boxes'], wait: '@boxes' }, BAD, 0, { on: 1, wait: '@over' });
    s += t.duo(X, 500, 350, 'What does the model do?', 'And what stays code?', { on: 4, now: ['4@model'], wait: '@model' }, EDGE, 0, { on: 4, wait: '@normal' }) + t.duo(X + 369, 500, 350, 'Most time: one part', 'It decides the quality', { on: 5, now: ['5@part'], wait: '@part' }, NAVY, 0, { on: 5, wait: '@quality' }) + t.duo(X + 738, 500, 350, 'Time for failures', 'And a short close', { on: 6, now: ['6@failures'], wait: '@failures' }, GREEN, 0, { on: 6, wait: '@close' });
    return { s: s, dy: -4, go: t.act(6, [{ id: 'g5g', at: function () { return { x: 640, y: 322, z: -240 }; } }, { id: 'g5f', at: function () { return FL; } }].concat(BL.map(function (b, i) { var m = {}; m[b[3]] = function () { return v.drop(b.q, L(b[3], b[4], 0), 640, 130); }; return { id: 'g5b' + i, at: function (n) { return n >= b[3] && b.q; }, m: m }; }))) };
  };

  // step 6: four questions, and what each one changes
  S[6] = function () {
    var s = '', X = 96, R = [['Can it move money?', 'Or does it only answer?', 'A person says yes', 2, '@bot', '@move', '@person', BAD], ['How fast must it answer?', 'The first word', 'How many steps you can have', 3, '@fast', '@first', '@steps', EDGE], ['Which private data comes in?', 'For example, card numbers', 'Not in the prompt or the log', 4, '@private', '@card', '@not', BAD], ['How much text is there?', 'A small amount?', 'One prompt, and no search', 5, '@much', '@small', '@no', GREEN]];
    s += R.map(function (r, i) { var y = 112 + i * 122; return t.num(X + 16, y + 47, i + 1, { on: 0 }) + t.duo(X + 48, y, 510, r[0], r[1], { on: r[3], now: [r[3] + r[4]], wait: r[4] }, EDGE, 0, { on: r[3], wait: r[5] }) + w.ar('M' + (X + 574) + ',' + (y + 47) + ' H' + (X + 634), [X + 650, y + 47], { on: r[3], wait: r[6] }) + part('<rect class="hl" x="' + (X + 658) + '" y="' + (y - 6) + '" width="436" height="106" rx="16"/><rect class="sheet" x="' + (X + 664) + '" y="' + y + '" width="424" height="94" rx="13"/>' + text(X + 688, y + 55, r[2], B), KP({ on: r[3], now: [r[3] + r[6]].concat(i > 2 ? ['6@prompt'] : []), wait: r[6] })); }).join('');
    s += w.txt(X + 72, 167, 'Each answer changes the design', { on: 1, off: 2, wait: '@each' }, B);
    return { s: s };
  };

  // step 7: the numbers as one line of blocks, and the real output
  S[7] = function () {
    var s = '', X = 96, W = 1088, T = track('g7', [['1 million', 'sky', 2, '@million'], ['4 turns', 'sky', 2, '@four'], ['46 / second', 'blue', 3, '@forty'], ['139 at peak', 'clay', 5, '@busiest']], 184, 98, 214);
    s += T.s + ['Chats a day', 'In each chat', 'On average', 'Three times more'].map(function (q, i) { return w.txt(T.xs(i), 290, q, { on: [2, 2, 3, 5][i], wait: ['@million', '@turns', '@seconds', '@three'][i] }, { a: 'middle', c: 'k' }); }).join('');
    s += w.term(X, 320, W, 188, 'uv run python capacity.py', { on: 2, now: [], wait: '@million' }) + [['Traffic: 4,000,000 model calls a day = 46.3/s average, 138.9/s at peak', 2, '@calls', ['2@calls', '3@forty', '5@hundred'], 0], ['Input tokens per minute: 16.67M', 4, '@text', ['4@text'], 0], ['which is 8.3x the limit', 4, '@limit', ['4@eight', '6@limit'], 1]].map(function (q, i) { return w.cmd(X + 12, 398 + i * 42, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += t.duo(X, 530, 530, 'Each number is an assumption', 'Say it, so that others can correct it', { on: 1, now: ['1@assumption'], wait: '@says' }, EDGE, 0, { on: 1, wait: '@assumption' }) + t.duo(X + 558, 530, 530, 'Ask for a higher limit', 'Before the first customer comes', { on: 6, now: ['6@ask'], wait: '@ask' }, GREEN, 0, { on: 6, wait: '@before' });
    return { s: s, dy: -4, go: t.act(6, T.go) };
  };

  // step 8: three columns for the price of one day
  S[8] = function () {
    var s = '', X = 96, BL = [['$60,000', 60, 'clay', 1, '@sixty', 'The simple design', 'No cache, one model'], ['$44,800', 44.8, 'sand', 3, '@forty', 'The start in a cache', 'It is always the same'], ['$15,540', 15.54, 'mint', 5, '@fifteen', 'A small model for 7 of 10', 'A router decides']], BY = 366, xs = function (i) { return X + 176 + i * 368; }, FL = { x: 640, y: BY + 12, z: -10, rx: -13, ry: -3 };
    s += v.scene(v.solid('g8f', '', 1100, 16, 'slate', { d: 110, r: 8 }) + BL.map(function (b, i) { return v.solid('g8b' + i, b[0], 250, b[1] * 4.1, b[2], { d: 78, fs: 36, r: 19 }); }).join(''), { on: 0 }, 'g8', [2600, '50% 45%']);
    s += [[1, '@simple', '@example'], [2, '@start', '@always'], [4, '@seven', '@router']].map(function (r, i) { return t.duo(X + i * 369, 412, 350, BL[i][5], BL[i][6], { on: r[0], now: [r[0] + r[1]], wait: r[1] }, [BAD, EDGE, GREEN][i], 0, { on: r[0], wait: r[2] }); }).join('') + t.duo(X, 514, 1088, 'Two decisions: almost four times cheaper', 'A cache for the start, and a router', { on: 6, now: ['6@two'], wait: '@two' }, NAVY, 0, { on: 6, wait: '@four' }) + w.note(X, 646, 'capacity.py, example prices for one day', { on: 1, wait: '@example' });
    return { s: s, dy: -8, go: t.act(6, [{ id: 'g8f', at: function () { return FL; } }].concat(BL.map(function (b, i) { var q = { x: xs(i), y: BY - b[1] * 2.05, z: 0, rx: -13, ry: -3 }, m = {}; m[b[3]] = function () { return v.drop(q, L(b[3], b[4], 0), 700, 160); }; return { id: 'g8b' + i, at: function (n) { return n >= b[3] && q; }, m: m }; }))) };
  };

  // step 9: the path of one message
  S[9] = function () {
    var s = '', X = 96, NM = [['Sign-in', 'sky', 2, '@who'], ['Router', 'sky', 3, '@router'], ['Search', 'blue', 4, '@search'], ['Rank', 'sky', 4, '@ranks'], ['Model', t.ICE, 5, '@model'], ['Check', 'mint', 6, '@check']], xs = function (i) { return X + 88 + i * 182.4; }, at = function (i) { return { x: xs(i), y: 262, z: 0, rx: -16, ry: -4 }; }, mg = function (i) { return { x: xs(i), y: 172, z: 30, rx: -14, ry: -4 }; }, FL = { x: 640, y: 324, z: 0, rx: -16, ry: -4 }, STOP = [0, 1, 2, 4, 5], m = {};
    STOP.forEach(function (c, j) { m[j + 2] = function () { var a = Math.max(40, L(j + 2, NM[c][3], -200)), q = mg(c), p = j ? mg(STOP[j - 1]) : mix(mg(0), { x: 30 }); return j ? [[0, p], [a, p, v.IO], [a + 400, mix(q, { x: (p.x + q.x) / 2, y: q.y - 24 }), v.IO], [a + 840, q]] : v.slide(q, a, 800, -240); }; });
    s += v.scene(v.shade('g9g', 1140, 70, .12) + v.solid('g9f', '', 1110, 18, 'slate', { d: 110, r: 9 }) + NM.map(function (b, i) { return v.solid('g9s' + i, b[0], 150, 92, b[1], { d: 66, fs: 28, r: 16 }); }).join('') + v.solid('g9m', 'Message', 134, 54, 'sand', { d: 30, fs: 24, r: 13 }), { on: 0 }, 'g9', [2600, '50% 30%']);
    s += [['Who is it?', 'The login', 2, '@finds', '@customer'], ['Which model?', 'Small or large', 3, '@chooses', '@small'], ['Search, rank', 'The best texts', 4, '@comes', '@results'], ['The answer', 'With sources', 5, '@writes', '@sources'], ['A last check', 'Then send it', 6, '@last', '@before']].map(function (r, i) { return t.duo(X + i * 219, 392, 212, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, i === 2 ? NAVY : EDGE, 0, { on: r[2], wait: r[4] }); }).join('');
    s += t.duo(X, 512, 1088, 'Beside the path: a worker', 'It brings each changed document into the index', { on: 7, now: ['7@worker'], wait: '@worker' }, GREEN, 0, { on: 7, wait: '@index' });
    return { s: s, go: t.act(7, [{ id: 'g9g', at: function () { return { x: 640, y: 350, z: -240 }; } }, { id: 'g9f', at: function () { return FL; } }].concat(NM.map(function (b, i) { var mm = {}; mm[1] = function () { return v.drop(at(i), L(1, '@path', 0) + i * 150, 620, 130); }; mm[b[2]] = function () { return hop(at(i), L(b[2], b[3], 0), 12); }; return { id: 'g9s' + i, at: function (n) { return n > 0 && at(i); }, m: mm }; })).concat([{ id: 'g9m', at: function (n) { return n > 1 && mg(STOP[Math.min(n - 2, 4)]); }, m: m }])) };
  };
})();
