/* Steps 10 to 17: the script reads a reply, fraud alone, twenty old cases, the noise, the misses, the server, real tickets, the summary. */
(function () {
  var k = KIT, S = k.S, t = k.z, W = k.w4, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok;
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', BADT = 'font-weight:650;fill:#8E4636';

  S[10] = function () {
    var s = t.box(96, 112, 250, 'Your script', 'code', A(['1@script'])) + t.b(420, 150, '1. Find the labels', O(2, '@finds')) + t.b(700, 150, '2. Are they allowed?', O(3, '@checks'));
    s += t.code(96, 200, 700, 'Reply 1', [[' ' + tok.d('&lt;think&gt; ... &lt;/think&gt;'), 0, 0], ['{' + tok.s('"category"') + ': ' + tok.s('"fraud"') + ', ' + tok.s('"priority"') + ': ' + tok.s('"high"') + '}', 0, 0, ['2@labels']]], A()) + t.line('M126,289 H430', O(2, '@drops'), RED, 0, 3) + t.txt(560, 286, 'thinking: dropped', O(2, '@drops'), { c: 'k' }) + t.badge(836, 326, 1, O(3, '@allowed')) + t.ltag('Both allowed', 866, 326, N(3, '@allowed'));
    s += t.code(96, 382, 700, 'Reply 2', [['{' + tok.s('"category"') + ': ' + tok.s('"stolen account"') + ', ...}', 0, 0, ['4@invents']]], A(), 40) + t.badge(836, 440, 0, O(4, '@wrong')) + t.ltag('Invented: wrong', 866, 440, N(4, '@wrong'));
    s += t.code(96, 520, 700, 'Reply 3', [['Sure! This looks like fraud.', 0, 0, ['5@cannot']]], A(), 40) + t.badge(836, 578, 0, O(5, '@wrong')) + t.ltag('No labels: wrong', 866, 578, N(5, '@wrong'));
    return { s: s, dy: -8 };
  };

  S[11] = function () {
    var X = 96, s = t.sheet(X, 112, 640, 338, A()) + t.b(X + 24, 150, 'Ticket', A()) + t.b(X + 130, 150, 'Gold label', A(['2@gold'])) + t.b(X + 372, 150, 'Label of the model', A()) + t.line('M' + X + ',166 H' + (X + 640), A());
    [['2', 'duplicate charge', 'duplicate charge', 1], ['7', 'autopay', 'autopay', 1], ['11', 'fraud', 'account access', 0], ['19', 'fees', 'duplicate charge', 0], ['20', 'fraud', 'fraud', 1]].forEach(function (q, i) { var y = 206 + i * 52, w = O(1, L(1, '@compares') + i * 200); s += t.row(X, y, 640, q[0], '', i === 2 ? { on: 0, now: ['4@grace', '6@fraud'] } : i === 4 ? { on: 0, now: ['6@fraud'] } : A()) + t.txt(X + 130, y, q[1], A()) + t.txt(X + 372, y, q[2], A()) + t.badge(X + 606, y - 8, q[3], w); });
    s += t.person('Kate', 800, 210, 1.1, A(['2@person']), {}, 0) + t.ltag('A person decides it', 846, 176, N(2, '@decided'));
    s += t.b(800, 306, 'Accuracy', A()) + t.bar(800, 324, 380, 44, '#EEF0F4', A()) + t.bar(800, 324, 228, 44, BLUE, N(3, '@matches'), '3 of 5', '#1F2A44');
    s += t.b(800, 430, 'Fraud alone: recall', A()) + t.bar(800, 448, 380, 44, '#EEF0F4', A()) + t.bar(800, 448, 190, 44, RED, N(6, '@one'), '1 of 2', '#fff') + t.tag('Recall', 1118, 424, N(7, '@recall'));
    s += t.tag('Hides Grace', 416, 494, N(4, '@hide')) + t.tag('One missed case costs the most', 640, 566, N(8, '@missed')) + t.note(X, 636, 'Made-up predictions, scored by hand on the page', A());
    return { s: s };
  };

  S[12] = function () {
    var g = { x: 282, y: 300, f: 1 }, s = W.desk(g, A(['1@helper', '3@helper']), 0, A(['2@grace', '3@grace', '4@she'])), i, x, y, fall = { 3: 1, 9: 1, 16: 1 }, miss = { 6: 1, 16: 1 };
    s += k.part(k.label(150, 480, 'Grace', t.at(g, -84, -26, -3)), A(['2@grace'])) + t.tag('New helper', 330, 480, A(['1@helper']));
    s += t.b(600, 134, '20 old cases', A());
    for (i = 0; i < 20; i++) { x = 600 + (i % 10) * 58; y = 154 + Math.floor(i / 10) * 84; s += k.part('<rect x="' + x + '" y="' + y + '" width="50" height="74" rx="8" fill="' + (fall[i] ? '#F6E9E4' : '#fff') + '" stroke="' + (fall[i] ? RED : '#C3CAD8') + '" stroke-width="1.6"/><path d="M' + (x + 10) + ',' + (y + 16) + ' h30 M' + (x + 10) + ',' + (y + 28) + ' h20" stroke="' + (fall[i] ? '#D9A89A' : '#D3D8E3') + '" stroke-width="4" stroke-linecap="round"/>', t.KP(A())) + '<g transform="translate(' + (x + 25) + ' ' + (y + 53) + ')">' + k.part(miss[i] ? k.xmark(0, 0) : k.tick(0, 0), t.KP(O(3, L(3, '@compares') + i * 60))) + '</g>'; }
    s += t.ltag('18 of 20 right', 600, 364, N(3, '@hers')) + t.b(600, 440, 'Falls on the head', O(4, '@falls'));
    [1, 1, 0].forEach(function (q, i) { x = 600 + i * 70; s += k.part('<rect x="' + x + '" y="460" width="58" height="80" rx="8" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/><g transform="translate(' + (x + 29) + ' 500) scale(1.3)">' + (q ? k.tick(0, 0) : k.xmark(0, 0)) + '</g>', t.KP(O(4, L(4, '@alone') + i * 160))); });
    s += t.ltag('1 of 3 missed', 830, 500, N(4, '@miss')) + t.note(600, 600, 'Example cases', A());
    return { s: s };
  };

  S[13] = function () {
    var s = t.b(96, 166, 'Prompt A', A()) + k.cells(250, 158, 20, 20, function (i) { return i < 17 ? 'ok' : 'bad'; }, { on: 1, wait: '@seventeen', step: 30 }, 30, 36) + t.b(980, 166, '17 of 20', O(1, '@seventeen')) + t.b(96, 226, 'Prompt B', A()) + k.cells(250, 218, 20, 20, function (i) { return i < 16 ? 'ok' : 'bad'; }, { on: 1, wait: '@sixteen', step: 30 }, 30, 36) + t.b(980, 226, '16 of 20', O(1, '@sixteen'));
    s += t.tag('Is A better?', 206, 290, N(2, '@better')) + t.tag('Nobody knows', 402, 290, N(3, '@know')) + t.tag('One ticket: 5 points', 826, 290, N(4, '@five'));
    var X = 300, u = 8, r = function (y, n, a, b, o, c, no) { return t.b(96, y + 30, n, o) + t.bar(X, y, 100 * u, 44, '#EEF0F4', o) + t.bar(X + a * u, y, (b - a) * u, 44, c, no) + t.b(X + a * u - 10, y + 30, String(a), no, 'end') + t.b(X + b * u + (b > 95 ? -10 : 10), y + 30, String(b), no, b > 95 ? 'end' : 'start'); };
    s += t.txt(X, 366, 'A score of 80 percent really means', A()) + r(384, '20 tickets', 62, 98, A(), BLUE, N(5, '@between')) + r(452, '400 tickets', 76, 84, A(), NAVY, N(6, '@smaller')) + t.line('M' + (X + 80 * u) + ',376 V506', O(5, '@eighty'), '#46536E', 1, 2.4);
    s += [0, 20, 40, 60, 80, 100].map(function (q) { return t.note(X + q * u, 534, String(q), A(), 'middle'); }).join('') + t.note(96, 600, 'Computed on the page: 95 percent range of the score', O(5, '@score'));
    return { s: s };
  };

  S[14] = function () {
    var s = t.b(96, 146, 'Prompt A: 17 of 20', A()) + t.tag('1. The misses', 420, 138, N(1, '@misses')) + t.tag('2. The score', 620, 138, N(1, '@score')) + t.sheet(96, 180, 1088, 312, A()) + t.b(120, 220, 'Miss', A()) + t.b(560, 220, 'Cause', A()) + t.b(880, 220, 'Repair', O(2, '@repair')) + t.line('M96,238 H1184', A());
    [['Reply cut off, no JSON', 'The format is bad', 'First: the format', 3, '@format', '@first'], ['7: autopay, bill due today', 'The rule is unclear', 'Write the rule again', 4, '@rule', '@write'], ['A label that you do not accept', 'The gold label is wrong', 'Repair the label', 5, '@gold', '@wrong']].forEach(function (q, i) { var y = 292 + i * 76; s += t.row(96, y, 1088, q[0], '', { on: 0, now: [q[3] + q[4]] }) + t.txt(560, y, q[1], O(q[3], q[4])) + t.b(880, y, q[2], O(q[3], q[5])); });
    s += t.tag('The score: where to search', 350, 558, N(6, '@score')) + t.tag('The misses: what to fix', 800, 558, N(7, '@fix')) + t.note(96, 630, 'Example misses', A());
    return { s: s };
  };

  S[15] = function () {
    var s = W.ticket(96, 150, A(['1@tickets']), 420) + t.net(680, 220, .85, 'n15', A(), 'Model') + t.h(530, 590, 220, A());
    s += t.win(856, 118, 328, 330, 'Server: the allowed set', 'serve', A(['3@server'])) + ['payment failed', 'duplicate charge', 'autopay', 'account access', 'fees', 'fraud', 'general'].map(function (q, i) { return t.txt(884, 210 + i * 35, q, A()); }).join('');
    s += t.h(772, 844, 220, O(3, '@enforce')) + t.msg(560, 380, ['stolen account'], O(3, '@only'), { fill: '#F4E2DD' }) + t.badge(780, 403, 0, O(3, '@set')) + t.tag('Real tickets need more', 306, 366, N(2, '@more'));
    s += t.card(560, 480, 300, ['Shape of the reply', 'always right'], N(4, '@shape'), GREEN) + t.badge(832, 512, 1, O(4, '@shape')) + t.card(884, 480, 300, ['The label', 'can still be wrong'], N(4, '@label'), RED) + t.note(96, 600, 'Structured output of the server', O(3, '@server'));
    return { s: s };
  };

  S[16] = function () {
    var s = t.msg(96, 128, ['Bad reply'], A(['1@reply']), { fill: '#F4E2DD' }) + t.h(256, 330, 151, O(1, '@try')) + t.box(342, 121, 220, 'One more try', 'code', N(1, '@try')) + t.h(574, 690, 151, O(2, '@send')) + t.msg(566, 88, ['bad also'], O(2, '@bad'), { fill: '#F4E2DD' }) + t.person('Kate', 736, 200, 1.2, A(['2@person']), {}, 'A person');
    s += t.ltag('general', 900, 151, A(['3@general'])) + t.h(888, 784, 151, O(3, '@same'));
    s += t.b(96, 330, 'Test set: a few hundred tickets', A()); var i;
    for (i = 0; i < 200; i++) s += i % 20 ? '' : k.part(Array.from({ length: 20 }, function (_, j) { return '<rect x="' + (96 + (i / 20) * 42 + (j % 4) * 9.4) + '" y="' + (350 + Math.floor(j / 4) * 9.4) + '" width="7" height="7" rx="1.6" fill="' + (i ? '#A9BEDC' : NAVY) + '"/>'; }).join(''), t.KP(i ? O(4, L(4, '@hundred') + (i / 20) * 90) : A()));
    s += t.b(640, 330, 'Accuracy of each category', A()) + [['fees', 96], ['autopay', 94], ['fraud', 58]].map(function (q, j) { var y = 350 + j * 52; return t.txt(640, y + 28, q[0], A()) + t.bar(760, y, 380, 38, '#EEF0F4', A()) + t.bar(760, y, 3.8 * q[1], 38, j === 2 ? RED : BLUE, j === 2 ? N(5, '@weak') : O(4, L(4, '@alone') + j * 120)); }).join('') + t.b(1000, 482, 'weak', O(5, '@weak'));
    s += t.tag('A fixed set protects the format', 280, 570, N(6, '@format')) + t.tag('Only a test protects Grace', 860, 570, N(7, '@test')) + t.note(96, 636, 'Example values', O(4, '@measure'));
    return { s: s };
  };

  S[17] = function () {
    var s = t.person('Grace', 150, 330, 1.35, A(), { pose: 'phone' }) + W.ticket(230, 118, A(), 420) + t.h(662, 728, 200, A()) + t.paper(740, 118, 444, 164, 'Queue: fraud', GREEN, A(['1@right'])) + t.row(740, 218, 444, 'Ticket 11: Grace', 'now', A()) + t.badge(1150, 148, 1, O(1, '@right'));
    s += [['Labels chosen by a person', 2, '@person'], ['Read each miss', 2, '@miss'], ['A rule for two labels', 3, '@rule'], ['One change in each run', 4, '@one'], ['Fraud on its own', 5, '@fraud'], ['No trust in a small gap', 6, '@small']].map(function (q, i) { return t.tag(q[0], [400, 700, 990][i % 3], 354 + Math.floor(i / 3) * 56, A([q[1] + q[2]])); }).join('');
    s += t.code(230, 466, 700, 'Run the three prompts', [['uv run python w04/classifier/classify.py'.replace('w04/classifier/', ''), 0, 0]], A(['8@run'])) + t.ltag('Choose one', 960, 536, N(8, '@choose'));
    return { s: s };
  };
})();
