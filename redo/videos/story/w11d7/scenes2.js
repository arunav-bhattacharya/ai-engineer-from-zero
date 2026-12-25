/* Steps 9 to 16: the memory of the card, the window, the calculation, numbers, dates, the checkpoint, the next try, the answer. */
(function () {
  var k = KIT, S = k.S, t = k.z, W = k.w11, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', PALE = '#EEF0F4', INK = '#1F2A44';

  S[9] = function () {
    var s = t.b(96, 132, 'The memory of one GPU card', A(['1@card'])) + t.bar(96, 150, 1088, 130, PALE, A()) + t.b(112, 222, 'Free', { on: 0, off: '2@weights' }) + t.bar(96, 150, 480, 130, NAVY, N(2, '@weights'), 'The weights of the model'), U = [['Nina', 'A short text', 100, '@user', 3], ['Leo', 'A short text', 100, '@user', 3], ['Sam', 'A long text', 380, '@long', 5]], x = 582, C = [BLUE, SAGE, TEAL];
    U.forEach(function (q, i) { var w = q[2], cx = [632, 760, 1010][i]; s += t.bar(x, 150, w, 130, C[i], N(q[4], q[4] === 3 ? L(3, '@memory') + i * 250 : '@large')) + t.person(q[0], cx, 462, 1.3, q[4] === 3 ? A(['1@users', '3@user']) : A(['1@users', '5@text']), {}, 0) + t.v(cx, 344, 292, O(q[4], q[4] === 3 ? L(3, '@memory') + i * 250 : '@large')) + t.txt([632, 760, 1010][i], 508, i === 2 ? 'A long text' : 'Short', A(), {}).replace(/<text /, '<text text-anchor="middle" '); x += w + 6; });
    s += t.paper(96, 330, 420, 206, 'KV cache of one user', TEAL, A(['4@notes', '4@cache'])) + ['Is', 'my', 'bill', 'too', 'high', '?'].map(function (q, i) { return k.part('<rect x="' + (120 + i * 62) + '" y="412" width="54" height="36" rx="7" fill="#fff" stroke="#C3CAD8" stroke-width="1.5"/>' + k.text(147 + i * 62, 437, q, { a: 'middle' }), t.KP(A())) + t.bar(120 + i * 62, 458, 54, 44, '#C6DAD8', O(4, L(4, '@token') + 200 + i * 110)); }).join('');
    s += t.tag('One note for each token', 306, 580, N(4, '@read')) + t.tag('Weights, and a cache for each user', 860, 580, N(5, '@cache')) + t.note(96, 636, 'Example sizes', A());
    return { s: s };
  };

  S[10] = function () {
    var s = '', i, x, G = function (i) { return i % 6 === 5; }, row = function (y, title) { s += t.b(96, y - 146, title, A()); };
    row(286, 'All 34 layers keep the full text'); row(516, '5 layers keep it, 29 keep a window');
    for (i = 0; i < 34; i++) { x = 96 + i * 26; s += t.bar(x, 156, 20, 130, RED === 0 ? '' : '#D9A89A', A()) + t.bar(x, 386, 20, 130, PALE, A()) + (G(i) ? t.bar(x, 386, 20, 130, NAVY, { on: 2, wait: L(2, '@few') + i * 25 }) : t.bar(x, 504, 20, 12, TEAL, { on: 3, wait: L(3, '@other') + i * 25 })); }
    s += t.b(1010, 214, '4,352 MiB', N(4, '@four')) + t.b(1010, 444, '756 MiB', N(4, '@less')) + t.tag('Large cache', 1080, 258, N(4, '@more')) + t.tag('Small cache', 1080, 488, N(4, '@one')) + t.tag('Almost six times smaller', 1000, 570, N(5, '@six'));
    s += t.tag('Full text', 160, 570, N(2, '@full')) + t.tag('Only the last part: a window', 410, 570, N(3, '@window')) + t.note(96, 624, 'Gemma 3 4B with 32,768 tokens of text', A());
    return { s: s };
  };

  S[11] = function () {
    var B = [['2', 'key, value'], ['32', 'layers'], ['8', 'heads'], ['128', 'head size'], ['2', 'bytes']], s = t.b(96, 136, 'The cache for one token', A(['1@calculate']));
    s += B.map(function (q, i) { var x = 96 + i * 164; return t.sheet(x, 158, 132, 100, A(i === 0 ? ['1@settings'] : ['1@settings'])) + t.b(x + 66, 200, q[0], A(), 'middle') + t.note(x + 66, 236, q[1], A(), 'middle') + (i ? t.b(x - 16, 214, 'x', A(), 'middle') : ''); }).join('') + t.b(908, 214, '=', O(1, '@hand'), 'middle') + t.sheet(940, 158, 244, 100, N(1, '@hand')) + t.b(1062, 200, '128 KiB', O(1, '@hand'), 'middle') + t.note(1062, 236, 'for each token', O(1, '@hand'), 'middle');
    s += t.b(96, 344, 'The plan for one card', A()) + t.bar(96, 364, 1088, 96, PALE, A()) + t.b(112, 419, 'What goes into it?', { on: 0, off: '2@weights' }) + t.bar(96, 364, 696, 96, NAVY, N(2, '@weights'), 'Weights: 16 GB') + t.bar(798, 364, 186, 96, BLUE, N(2, '@cache'), 'User 1: 4.3', INK) + t.bar(990, 364, 186, 96, SAGE, N(2, '@users'), 'User 2: 4.3', INK);
    s += t.tag('Practice in the lab', 250, 526, N(1, '@practice')) + t.tag('Weights plus the cache of all users', 900, 526, N(2, '@plus')) + t.note(96, 604, 'Llama 3.1 8B in 16 bits, 32,768 tokens for each user', A());
    return { s: s };
  };

  S[12] = function () {
    var s = [['Open models are behind by', 'About 4 months', 2, '@four'], ['One number, 16 bits', '2 bytes', 3, '@two'], ['One number, 4 bits', 'About half a byte', 4, '@half'], ['The adapter trains', 'Less than 1 percent', 5, '@less']].map(function (q, i) { var x = 96 + (i % 2) * 554, y = 116 + Math.floor(i / 2) * 246; return t.paper(x, y, 534, 224, q[0], [BLUE, NAVY, TEAL, GREEN][i], i === 1 ? N(1, '@worth', ['3@two']) : i ? N(q[2], 0, [q[2] + q[3]]) : A(['2@open'])) + t.ltag(q[1], x + 24, y + 190, N(q[2], q[3])); }).join(''), i;
    // the time line of the gap
    s += t.line('M130,232 H600', A(), '#8793AC') + k.part('<circle cx="470" cy="232" r="9" fill="' + NAVY + '"/>', t.KP(O(2, '@closed'))) + t.note(470, 214, 'closed', O(2, '@closed'), 'middle') + k.part('<circle cx="290" cy="232" r="9" fill="' + TEAL + '"/>', t.KP(O(2, '@behind'))) + t.note(290, 214, 'open', O(2, '@behind'), 'middle');
    for (i = 0; i < 16; i++) s += t.bar(674 + i * 29 + (i > 7 ? 14 : 0), 202, 25, 48, NAVY, O(3, L(3, '@sixteen') + i * 40));
    for (i = 0; i < 8; i++) s += t.bar(120 + i * 29, 448, 25, 48, i < 4 ? TEAL : PALE, O(4, i < 4 ? L(4, '@four') + i * 60 : 0));
    s += t.bar(674, 448, 486, 48, PALE, O(5)) + t.bar(674, 448, 7, 48, GREEN, O(5, '@one'));
    return { s: s + t.note(96, 624, 'Epoch AI, May 2026. The adapter: rank 16 on Qwen3.5-2B', A()) };
  };

  S[13] = function () {
    var X = [330, 560, 790], s = t.sheet(96, 112, 760, 360, A()) + ['Dec 2026', 'Feb 2027'].map(function (q, i) { var x = [500, 690][i]; return t.b(x, 152, q, N(i ? 3 : 2, i ? '@february' : '@december'), 'middle') + t.line('M' + x + ',166 V' + (i ? 334 : 250), O(i ? 3 : 2, i ? '@february' : '@december'), RED, 1, 2.2); }).join('') + t.line('M96,170 H856', A());
    s += [['OpenAI', 'fine-tuning', 500, 2, '@ended', BLUE], ['Two speech', 'models', 690, 3, '@stop', BLUE], ['Her model', 'and adapter', 834, 5, '@olivia', GREEN]].map(function (q, i) { var y = 190 + i * 92; return t.b(120, y + 24, q[0], A()) + t.txt(120, y + 54, q[1], A()) + t.bar(290, y, i < 2 ? q[2] - 290 : 544, 56, q[5], i < 2 ? A([q[3] + q[4]]) : A(['5@model'])) + (i < 2 ? t.badge(q[2] + 30, y + 28, 0, O(q[3], q[4])) : ''); }).join('');
    s += t.b(312, 408, 'No date of a vendor', O(5, '@not'), 'start').replace('<text ', '<text style="fill:#fff;font-weight:650" ');
    s += t.tag('A vendor can stop it', 1034, 140, N(1, '@vendor')) + t.code(884, 190, 300, 'Your code', [['"whisper-1"', 3, '@older', ['4@names']]], N(3, '@older', ['4@code'])) + t.badge(1152, 218, 0, O(4, '@fails')) + t.paper(884, 350, 300, 122, 'Planned shutdowns', NAVY, N(6, '@check')) + t.txt(908, 446, 'page of the vendor', O(6, '@planned'));
    s += t.tag('Check the page first', 640, 540, N(6, '@check')) + t.note(96, 604, 'Deprecations page of OpenAI', A());
    return { s: s };
  };

  // the steps of a run
  var X0 = 150, u = 15.2, scale = function (y) { return t.line('M' + X0 + ',' + y + ' H' + (X0 + 60 * u), A(), '#8793AC', 0, 2.4) + [0, 20, 40, 60].map(function (q) { return t.line('M' + (X0 + q * u) + ',' + (y - 7) + ' v14', A(), '#8793AC') + t.note(X0 + q * u, y + 36, q ? 'step ' + q : 'start', A(), 'middle'); }).join(''); };

  S[14] = function () {
    var y = 250, s = t.b(96, 128, 'The training run', A(['2@run'])) + scale(y) + t.bar(X0, y - 24, 40 * u, 18, BLUE, O(2, '@run')) + t.tag('It can stop at any time', 1000, 128, N(2, '@stop', [], 4)) + t.tag('What about a crash?', 600, 128, N(1, '@crash', [], 3));
    s += [20, 40].map(function (q, i) { return W.file(X0 + q * u, 124, String(q), { on: 3, wait: L(3, '@file') + i * 500, now: ['4@checkpoint'] }, GREEN); }).join('') + t.tag('Checkpoint: the adapter at step 40', X0 + 40 * u, 330, N(4, '@checkpoint'));
    s = s.replace('What about a crash?', 'What about a crash?');
    s += t.win(96, 400, 380, 170, 'The computer', 'serve', A(['5@run'])) + t.txt(124, 502, 'training, step 45', A()) + t.win(804, 400, 380, 170, 'Temporal', 'data', N(5, '@temporal')) + t.txt(832, 502, 'watches the job', O(5, '@watches'));
    s += t.h(488, 792, 484, O(5, '@signal')) + t.tag('Heartbeat', 640, 446, N(6, '@heartbeat')) + t.txt(520, 524, 'alive, last file: 40', O(7, '@alive')).replace('', '');
    s += t.note(96, 616, 'Example run with a file every 20 steps', A());
    return { s: s };
  };

  S[15] = function () {
    var y = 236, s = t.b(96, 128, 'First try', A()) + scale(y) + t.bar(X0, y - 24, 45 * u, 18, BLUE, A()) + t.badge(X0 + 45 * u + 18, y - 16, 0, N(1, '@stops')) + t.tag('Stops at step 45', X0 + 45 * u + 60, 150, N(1, '@five')) + W.file(X0 + 40 * u - 40, 116, '40', A(['2@file', '5@file']), GREEN);
    s += t.b(96, 326, 'Next try', A(['2@next'])) + t.line('M' + X0 + ',376 H' + (X0 + 60 * u), A(), '#8793AC', 0, 2.4) + t.bar(X0 + 40 * u, 352, 5 * u, 18, '#D9A89A', N(3, '@five')) + t.bar(X0 + 45 * u, 352, 15 * u, 18, BLUE, O(2, '@goes')) + t.v(X0 + 40 * u, 282, 344, O(2, '@loads'), GREEN) + t.tag('5 steps again', X0 + 42 * u, 412, N(3, '@again')) + t.tag('Reads the last heartbeat', 350, 412, N(2, '@heartbeat'));
    s += t.card(96, 460, 480, ['Step number and saved file', 'The next try needs both'], A(['4@both', '5@number']), NAVY) + t.b(640, 482, 'Score', A()) + t.bar(760, 460, 420, 40, PALE, A()) + t.bar(760, 510, 420, 40, PALE, A()) + t.txt(640, 540, '', A()) + t.bar(760, 460, 300, 40, BLUE, O(6, '@old'), 'Old adapter', INK) + t.bar(760, 510, 360, 40, GREEN, N(6, '@new'), 'New adapter') + t.badge(1152, 530, 1, O(6, '@beats'));
    s += t.note(640, 604, 'Example scores', A());
    return { s: s, dy: 6 };
  };

  S[16] = function () {
    var s = t.person('Olivia', 160, 330, 1.55, A(['1@we', '2@answer', '8@say'])) + t.person(W.BOSS, 1120, 330, 1.55, A(['1@run']), { flip: 1 }, 'Manager') + t.tag('First: her own cases, her data rules', 640, 128, N(2, '@cases'));
    s += [['Facts: RAG', 'Habits: training', 4, '@facts', TEAL], ['Measure first', 'then change one stage', 5, '@measure', BLUE], ['Plan the memory', 'for all users', 6, '@memory', PLUM], ['Save the work', 'a crash costs a few steps', 7, '@save', GREEN]].map(function (q, i) { return t.card(276 + (i % 2) * 372, 176 + Math.floor(i / 2) * 118, 350, [q[0], q[1]], A(['3@four', q[2] + q[3]]), q[4]); }).join('');
    s += W.LES.map(function (q, i) { var x = 96 + (i % 5) * 220, y = 438 + Math.floor(i / 5) * 60; return t.sheet(x, y, 208, 48, { on: 0, now: ['8@ten'] }) + t.txt(x + 104, y + 32, q, A(), { a: 'middle' }); }).join('');
    s += t.tag('Three minutes, aloud', 440, 606, N(8, '@aloud')) + t.tag('Read only what you missed', 830, 606, N(9, '@missed'));
    return { s: s };
  };
})();
