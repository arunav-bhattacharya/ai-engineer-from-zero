/* Steps 9 to 15: the repeat, who votes, the new page, from a signal to a test, which feedback, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.w3, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  // step 9: the words of two questions as blocks
  S[9] = function () {
    var s = '', W1 = [['how', 0], ['much', 0], ['the', 1], ['late', 1], ['fee', 1]], W2 = [['what', 0], ['the', 1], ['late', 1], ['fee', 1], ['amount', 0]], html = '', list = [], put = function (W, j, y, n0) { var x = 330; W.forEach(function (q, i) { var wd = 40 + q[0].length * 17, P = { x: x + wd / 2, y: y, z: 0, rx: -14, ry: -3 }, id = 'g9' + j + i, on = q[1], d = i * 130; html += v.solid(id, q[0], wd, 66, 'sand', { d: 40, fs: 28, r: 13 }) + (on ? v.solid(id + 'm', q[0], wd, 66, 'mint', { d: 40, fs: 28, r: 13 }) : ''); x += wd + 26; var a = function () { return L(3, '@' + (q[0] === 'the' ? 'words' : q[0]), q[0] === 'the' ? -500 : 0); }; list.push({ id: id, at: function (n) { return n > 1 && !(on && n > 2) && P; }, m: { 2: function () { return v.drop(P, L(2, '@words', 0) + d + j * 300, 560, 110); }, 3: on ? function () { return t.goes(P, a()); } : null } }); if (!on) delete list[list.length - 1].m[3]; if (on) list.push({ id: id + 'm', at: function (n) { return n > 2 && P; }, m: { 3: function () { var b = a(); return t.comes(P, b, [[b + 380, mix(P, { y: P.y - 14, z: 36 }), v.IO], [b + 760, P]]); } } }); }); };
    put(W1, 0, 178, 2); put(W2, 1, 276, 2);
    s += w.txt(96, 186, 'Question 1', { on: 0, now: ['1@repeat'] }, B) + w.txt(96, 284, 'Question 2', { on: 0, now: ['1@repeat'] }, B) + v.scene(html, { on: 0 }, 'g9', [2600, '50% 40%']) + part(label(0, 128, 'No model necessary', null, { right: 1184 }), { on: 1, now: ['1@model'], wait: '@model' }) + part(label(0, 276, '“is” is too short', null, { right: 1184 }), { on: 2, now: ['2@short'], wait: '@short' });
    s += t.duo(96, 346, 530, '3 words in both, 7 in all', '3 / 7 = 0.43', { on: 3, now: ['3@seven', '4@three'], wait: '@seven' }, NAVY, 0, { on: 4, wait: '@zero' }) + t.duo(654, 346, 530, 'The limit is 0.4', 'So this is a repeat', { on: 4, now: ['4@limit'], wait: '@limit' }, GREEN, 0, { on: 4, wait: '@repeat' });
    s += t.duo(96, 452, 1088, 'Why did you charge me 30 dollars?', 'No word in both, 0 / 10 = 0: the script misses it', { on: 5, now: ['5@different', '5@misses'], wait: '@different' }, BAD, 0, { on: 5, wait: '@misses' }) + t.duo(96, 562, 1088, 'Larger teams use a small model', 'The script is a good start', { on: 6, now: ['6@model'], wait: '@teams' }, EDGE, 0, { on: 6, wait: '@start' });
    return { s: s, dy: -10, go: t.act(6, list) };
  };

  // step 10: all answers, and the ones with a vote
  S[10] = function () {
    var s = '', TW = 500, CX = [350, 930], html = '', list = [], CL = [[2, 7, 11, 16], [0, 2, 5, 7, 9, 12, 14, 17, 18]], N0 = [2, 3], WD = ['@practice', '@forty'];
    s += [['All the answers', '@all'], ['The answers with a vote', '@vote']].map(function (q, j) { return w.txt(CX[j], 134, q[0], { on: 0, now: [N0[j] + q[1]] }, mid); }).join('');
    CX.forEach(function (cx, j) { var P = { x: cx, y: 240, rx: -16, ry: -5 }; html += v.shade('g10s' + j, 520, 60, .1) + v.glass('g10w' + j, TW, 142, '', { d: 74, r: 24, e: 7 }); list.push({ id: 'g10s' + j, at: function () { return { x: cx, y: 340, z: -200 }; } }, { id: 'g10w' + j, at: function () { return P; } });
      for (var i = 0; i < 20; i++) (function (i) { var q = v.on(P, { x: -TW / 2 + 45 + (i % 10) * 45.5, y: i < 10 ? -29 : 29, z: -16 }), id = 'g10t' + j + '_' + i; html += v.solid(id, '', 38, 46, CL[j].indexOf(i) < 0 ? 'mint' : 'clay', { d: 34, r: 9 }); var m = {}; m[N0[j]] = function () { return v.drop(q, L(N0[j], WD[j], -300) + i * 50, 480, 100); }; list.push({ id: id, at: function (n) { return n >= N0[j] && q; }, m: m }); })(i); });
    s += v.scene(html, { on: 0 }, 'g10', [2600, '50% 30%']) + t.duo(96, 376, 508, '20% bad', 'In the practice week', { on: 2, now: ['2@twenty'], wait: '@twenty' }, EDGE) + t.duo(676, 376, 508, '45% bad', 'Angry people click more often', { on: 3, now: ['3@forty', '4@angry'], wait: '@forty' }, BAD, 0, { on: 4, wait: '@angry' });
    s += t.duo(96, 488, 508, 'Selection bias', 'The people who vote are different', { on: 5, now: ['5@selection'], wait: '@selection' }, NAVY, 0, { on: 5, wait: '@different' }) + t.duo(676, 488, 508, 'Long and friendly', 'Thumbs up, also when it is false', { on: 6, now: ['6@friendly'], wait: '@long' }, BAD, 0, { on: 6, wait: '@false' });
    return { s: s, go: t.act(6, list) };
  };

  // step 11: thumbs up for seven days
  S[11] = function () {
    var s = '', UP = [61, 60, 56, 31, 75, 100, 91], html = v.solid('g11f', '', 860, 16, 'slate', { d: 90, r: 8 }), list = [], xs = function (i) { return 330 + i * 116; }, BY = 342;
    list.push({ id: 'g11f', at: function () { return { x: 678, y: BY + 12, z: -10, rx: -13, ry: -3 }; } });
    UP.forEach(function (n, i) { var h = n * 1.98, q = { x: xs(i), y: BY - h / 2, z: 0, rx: -13, ry: -3 }, hot = i > 4; html += v.solid('g11b' + i, n, 78, h, hot ? 'blue' : 'sand', { d: 60, fs: 28, r: 12 }); list.push({ id: 'g11b' + i, at: function (b) { return b > 0 && q; }, m: { 1: function () { return v.drop(q, i < 5 ? 100 + i * 110 : L(1, i === 5 ? '@one' : '@percent', 0), 640, 140); }, 3: hot ? function () { return hop(q, L(3, '@day', 0) + (i - 5) * 200, 12); } : function () { return [[0, q], [10, q]]; } } }); });
    s += w.txt(96, 250, 'Thumbs up,', { on: 0 }, B) + w.txt(96, 282, 'in percent', { on: 0 }, { c: 'k' }) + v.scene(html, { on: 0 }, 'g11', [2600, '55% 45%']) + UP.map(function (n, i) { return w.txt(xs(i), 394, 'Day ' + (i + 1), { on: 0, now: i === 5 ? ['1@six', '3@day'] : [] }, { a: 'middle' }); }).join('');
    s += t.duo(96, 424, 350, 'The signals', 'The same as before', { on: 2, now: ['2@signals'], wait: '@signals' }, EDGE, 0, { on: 2, wait: '@same' }) + t.duo(465, 424, 719, 'A new page from day 6', 'Thumbs only after a copy: mostly happy people vote', { on: 3, now: ['3@new', '4@copies'], wait: '@new' }, BAD, 0, { on: 4, wait: '@only' });
    s += t.duo(96, 536, 530, 'Compare the same page', 'With the same version of the page', { on: 5, now: ['5@compare'], wait: '@compare' }, NAVY, 0, { on: 5, wait: '@same' }) + t.duo(654, 536, 530, 'Do not tune for thumbs', 'The bot learns to please, not to be right', { on: 6, now: ['6@tune'], wait: '@tune' }, BAD, 0, { on: 6, wait: '@please' });
    return { s: s, go: t.act(6, list) };
  };

  // a word with or without a sign, in the middle of its block: all words of a row stand on one line
  var line = function (sign, word, z) { return (sign ? k.signed(sign, word, z) : '<span style="display:inline-flex;align-items:center;min-height:' + z + 'px">' + word + '</span>').replace('display:inline-flex;', 'display:inline-flex;vertical-align:middle;'); };
  // step 12: signal, trace, cause, test
  S[12] = function () {
    var s = '', X = 96, W = 1088, xs = function (i) { return X + 116 + i * 285; }, at = function (i) { return { x: xs(i), y: 178, z: 0, rx: -14, ry: -4 }; }, ST = [[line('', 'Signals', 32), 'sand', 1, '@feedback'], [line('trace', 'Trace', 32), 'sky', 3, '@trace'], [line('', 'Cause', 32), 'clay', 4, '@bot'], [line('test', 'Test', 32), 'mint', 5, '@test']];
    s += v.scene(v.shade('g12g', 1100, 60, .1) + ST.map(function (b, i) { return v.solid('g12b' + i, b[0], 208, 92, b[1], { d: 60, fs: 30, r: 18 }); }).join(''), { on: 0 }, 'g12', [2600, '50% 25%']) + [0, 1, 2].map(function (i) { return w.ar('M' + (xs(i) + 118) + ',180 H' + (xs(i) + 152), [xs(i) + 166, 180], { on: ST[i + 1][2], wait: ST[i + 1][3] }); }).join('');
    s += w.term(X, 270, W, 184, 'The answer at the top of the list', { on: 2, now: [], wait: '@answer' }) + w.cmd(X + 12, 346, W - 24, 'score 7   down, regen, stop, rephrase', { on: 2, now: ['2@points', '3@stopped'], wait: '@top' }) + w.cmd(X + 12, 388, W - 24, '<tspan fill="#FFA39A">bot:   AutoPay runs on the due date. [1]</tspan>', { on: 4, now: ['4@said'], wait: '@said' }, 1) + w.cmd(X + 12, 430, W - 24, 'page:  AutoPay runs 2 days before the due date.', { on: 4, now: ['4@page'], wait: '@page' });
    s += w.ide(X, 474, W, 120, 'testset.jsonl', { on: 5, now: [], wait: 0 }) + w.src(X + 12, 558, W - 24, 1, '{' + C.s('"question"') + ': ' + C.s('"when does autopay take the money"') + ', ' + C.s('"must_contain"') + ': ' + C.s('"2 days before"') + '}', { on: 5, now: ['5@question', '5@right'], wait: '@writes' }) + w.txt(X, 636, 'If the fault comes back, this test shows it at once', { on: 6, now: ['6@test'], wait: '@test' }, w.G);
    return { s: s, dy: -4, go: t.act(6, [{ id: 'g12g', at: function () { return { x: 640, y: 256, z: -220 }; } }].concat(ST.map(function (b, i) { var q = at(i), m = {}; m[b[2]] = function () { return v.drop(q, L(b[2], b[3], 0), 640, 120); }; if (i === 3) m[6] = function () { return hop(q, L(6, '@test', 0), 14); }; return { id: 'g12b' + i, at: function (n) { return n >= b[2] && q; }, m: m }; }))) };
  };

  // step 13: three questions from top to bottom, and the best choice at the right
  S[13] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Where does the bot fail?', 'You want to find the faults', 'Yes', 'Sort by the signals', 'Read the worst answers', 2, 3, '@fails', '@sort', '@read', GREEN],
      ['Is the bot better now?', 'You changed something', 'Yes', 'Run your tests', 'A vote does not say what is right', 4, 5, '@change', '@run', '@vote', GREEN],
      ['Do people like the page?', 'You want an opinion', 'Yes', 'Ask, with one tap', 'After the job is done', 6, 7, '@like', '@ask', '@after', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: i ? 1 : 0, now: [r[5]], wait: i ? '@three+' + i * 250 : 0 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, i ? { on: 1, now: [r[5]], wait: '@three+' + i * 250 } : { on: 0, now: [r[5]] }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: i ? 1 : 0, wait: i ? '@three+' + i * 250 : 0 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['Or', 'Or'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 14: two columns. Each rule has its reason under it
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Show the coverage', 'A few votes say little', 2, '@coverage', '@little'],
      ['Log signal and answer number', 'You want to open the trace', 3, '@number', '@trace'],
      ['Read answers with no signal too', 'Voters are not normal users', 4, '@no', '@voters'],
      ['Make a test from each fault', 'It cannot come back in silence', 5, '@test', '@silence']]],
      ['Do not', '#F6E9E3', [
      ['Trust one signal alone', 'It can mean two things', 7, '@trust', '@two'],
      ['Use the thumbs as your score', 'Friendly answers win votes', 8, '@thumbs', '@friendly'],
      ['Send the full chat with a vote', 'It can hold private data', 9, '@send', '@private']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 0, wait: j ? '@these' : 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? 6 : 1, wait: j ? '@these' : 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 15: the path, and the task
  S[15] = function () {
    var s = '', X = 96, TY = 430, xs = function (i) { return X + 112 + i * 288; }, at = function (i) { return { x: xs(i), y: 214, z: 0, rx: -14, ry: -3 }; }, ST = [[line('answer', 'Answer', 33), t.ICE, 1, '@date'], [line('', 'Signals', 33), 'sand', 2, '@ask'], [line('trace', 'Trace', 33), 'sky', 3, '@trace'], [line('test', 'Test', 33), 'mint', 4, '@test']];
    s += v.scene(v.shade('g15g', 1160, 60, .1) + ST.map(function (b, i) { return v.solid('g15b' + i, b[0], 212, 104, b[1], { d: 64, fs: 31, r: 19 }); }).join(''), { on: 0 }, 'g15', [2600, '50% 25%']) + [0, 1, 2].map(function (i) { return w.ar('M' + (xs(i) + 122) + ',216 H' + (xs(i) + 154), [xs(i) + 168, 216], { on: ST[i + 1][2], wait: ST[i + 1][3] }); }).join('');
    s += [['A wrong date', 1, '@wrong'], ['Asks again, stops', 2, '@stop'], ['Shows the fault', 3, '@fault'], ['Keeps the date', 4, '@right']].map(function (q, i) { return part(label(xs(i), 334, q[0]), { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    s += part(k.paper(X, TY, 1088, 200, 'Your turn: one repeat in your own logs', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Open your logs', 'A chat, or a search box', 5, '@logs', '@search'], ['Find a repeat', 'The same thing, two times', 6, '@find', '@two'], ['Read the answer', 'Between the two questions', 7, '@read', '@between']].forEach(function (q, i) { var x = X + 26 + [0, 330, 690][i]; s += t.num(x + 16, TY + 102, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 110, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 150, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, go: t.act(7, [{ id: 'g15g', at: function () { return { x: 640, y: 300, z: -120 }; } }].concat(ST.map(function (b, i) { var q = at(i), m = {}; m[b[2]] = function () { return v.drop(q, L(b[2], b[3], 0), 640, 130); }; return { id: 'g15b' + i, at: function (n) { return n >= b[2] && q; }, m: m }; }))) };
  };
})();
