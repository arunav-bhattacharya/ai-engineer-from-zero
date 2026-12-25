/* Steps 1 to 7: the rounds in a row, the dinner, who is who, the two blocks, the clock, the scores, the evidence. */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED;
  var BLUE = '#8DA3C4', LIGHT = '#B7C5DC', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', SAND = '#E3CBA8', PALE = '#EEF0F4', INK = '#1F2A44';
  var W = k.w14 = {};
  W.th = function (x, y, z, name, o, rx) { return k.part(k.halo(x, y, (rx || 30) * z, (rx || 30) * z * .5) + k.draw(name, x, y, z, {}), t.KP(o)); };
  W.kitchen = function (g, o, m) { return t.room('HomeKitchen', g, 104, 66, o) + t.who('Zoe', g, -20, -26, m); };
  W.dot = function (x, y, on, o, c) { return k.part('<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (on ? (c || NAVY) : '#F3F4F7') + '" stroke="' + (on ? (c || NAVY) : '#C9D0DC') + '" stroke-width="1.6"/>', t.KP(o)); };
  // four empty points, then n full ones at o
  W.pts = function (x, y, n, o, c) { var s = '', i; for (i = 0; i < 4; i++) { s += W.dot(x + i * 32, y, 0, A()); if (i < n) s += W.dot(x + i * 32, y, 1, O(o.on, (typeof o.wait === 'string' ? L(o.on, o.wait) : (o.wait || 0)) + i * 90), c); } return s; };
  W.sq = function (x, y, n, cols, size, gap, f, o) { var s = '', i; for (i = 0; i < n; i++) { var c = f(i); s += '<rect x="' + (x + (i % cols) * (size + gap)) + '" y="' + (y + Math.floor(i / cols) * (size + gap)) + '" width="' + size + '" height="' + size + '" rx="4" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.3"/>'; } return k.part(s, t.KP(o)); };
  W.G = ['#DDE8DA', '#93AB90']; W.B = ['#E8C4B8', RED]; W.P = ['#E3E8F1', '#A9B6CC']; W.E = ['#F3F4F7', '#D3D8E3']; W.Y = ['#C6D2E6', '#7F93B6'];

  S[1] = function () {
    var R = [['Design plan', 'design'], ['Short answers', 'short'], ['Coding drills', 'coding'], ['Project story', 'project']];
    var s = t.person('Zoe', 150, 330, 1.7, A(['1@zoe', '5@she'])) + t.b(270, 130, 'Trained alone', A(['1@map']));
    s += R.map(function (r, i) { return t.sheet(270 + i * 230, 150, 220, 84, A(['2@' + r[1]])) + t.txt(286 + i * 230, 200, r[0], A()) + t.badge(468 + i * 230, 192, 1, O(2, '@' + r[1])); }).join('');
    s += t.b(270, 300, 'All rounds in a row', O(3)) + t.sheet(270, 320, 910, 130, N(3, 0, ['5@mock'])) + ['Design', 'Call', 'Code', 'Story'].map(function (r, i) { return t.bar(294 + i * 218, 344, 206, 48, i % 2 ? LIGHT : BLUE, O(3, L(3, '@all') + i * 200), r, INK); }).join('') + t.line('M294,420 H1154', O(3, '@clock'), NAVY, 0, 4);
    s += t.ltag('First time in the real interview?', 270, 490, N(4, '@real')) + t.ltag('Full mock at home: a rehearsal', 270, 540, N(5, '@mock', ['6@rehearsal'])) + t.paper(800, 480, 380, 110, 'Her score', RED, N(6, '@scores', ['7@score'])) + t.txt(824, 572, 'Ready, or not?', O(7, '@ready'));
    return { s: s, dy: 6 };
  };

  S[2] = function () {
    var g = { x: 320, y: 330, f: 1.24 }, s = W.kitchen(g, A(['1@cook']), A(['1@zoe', '7@she'])) + k.part(k.label(150, 530, 'Zoe', t.at(g, -20, -26, -3)), A(['1@zoe']));
    var D = [['SoupHot', 'Soup', 'soup', 750, 1.15], ['FishWhole', 'Fish', 'fish', 912, 1.15], ['CakeZ', 'Cake', 'cake', 1080, 1.3]];
    s += t.b(660, 116, 'Each on its own day', A(['2@different'])) + t.sheet(660, 134, 524, 170, A()) + D.map(function (d) { return W.th(d[3], 246, d[4], d[0], A(['1@' + d[2]])) + t.badge(d[3] + 62, 164, 1, O(1, '@' + d[2])); }).join('');
    s += t.b(660, 350, 'Saturday: all three', A(['3@saturday'])) + t.sheet(660, 368, 524, 210, A(['3@three'])) + W.th(1080, 484, 1.3, 'CakeZ', A(['4@whole'])) + W.th(912, 484, 1.15, 'FishWhole', { on: 0, off: '5@fish' }) + W.th(912, 484, 1.15, 'FishCut', { on: 5, wait: '@fish', now: [] }) + W.th(750, 484, 1.15, 'SoupHot', { on: 0, off: '5@cold' }) + W.th(750, 484, 1.15, 'SoupOff', { on: 5, wait: '@cold', now: [6] });
    s += k.part(k.draw('Timer', 1146, 410, 1.35, {}), t.KP(A(['4@timer']))) + t.tag('Cold soup', 750, 546, N(5, '@cold', [6])) + t.tag('Her note: cook the soup last', 390, 580, N(7, '@writes'));
    return { s: s };
  };

  S[3] = function () {
    var y = [170, 292, 414, 536], s = t.b(96, 120, 'In the kitchen', A()) + t.b(620, 120, 'In the interview', A());
    s += W.th(150, y[0] + 26, .95, 'FishWhole', A(['1@dish'])) + W.th(126, y[1] + 24, .7, 'SoupHot', A(['2@dinner'])) + W.th(190, y[1] + 28, .7, 'FishWhole', A(['2@dinner'])) + W.th(250, y[1] + 22, .8, 'CakeZ', A(['2@dinner'])) + k.part(k.draw('Timer', 150, y[2] + 14, 1.9, {}), t.KP(A(['3@timer']))) + t.sheet(116, y[3] - 36, 68, 76, A(['4@note'])) + t.line('M128,' + (y[3] - 16) + ' H172 M128,' + y[3] + ' H172 M128,' + (y[3] + 16) + ' H156', A(), '#8793AC');
    s += t.ltag('One dish', 220, y[0], A(['1@dish'])) + t.ltag('The dinner', 304, y[1], A(['2@dinner'])) + t.ltag('The timer', 220, y[2], A(['3@timer'])) + t.ltag('Her note', 220, y[3], A(['4@note']));
    ['@drill', '@mock', '@script', '@scores'].forEach(function (q, i) { s += t.h(476, 592, y[i], O(i + 1, q)); });
    s += t.box(620, y[0] - 30, 250, 'One drill', 'code', N(1, '@drill')) + ['Design', 'Call', 'Code', 'Story'].map(function (r, i) { return t.bar(620 + i * 116, y[1] - 28, 110, 56, i % 2 ? LIGHT : BLUE, N(2, L(2, i ? '@round' : '@mock') + i * 150), r, INK); }).join('') + t.box(620, y[2] - 30, 250, 'Mock script', 'code', N(3, '@script')) + t.mono(890, y[2] + 7, 'w14/mock.py', O(3, '@clock')) + t.card(620, y[3] - 46, 330, ['Scores after each round', 'with evidence'], N(4, '@scores'), PLUM) + t.person('Zoe', 1130, y[2] + 60, 1.5, A(['4@she']));
    return { s: s, dy: 2 };
  };

  S[4] = function () {
    var X = 96, u = 19.6, s = '', T = function (y) { return [0, 5, 15, 25, 35, 45].map(function (m) { return t.note(X + m * u, y, m + (m === 45 ? ' min' : ''), A(), m ? 'middle' : 'start'); }).join(''); };
    s += t.b(X, 128, 'Block 1', A(['1@blocks'])) + t.bar(X, 146, 45 * u, 74, PALE, A()) + t.bar(X, 146, 45 * u, 74, NAVY, O(3, '@design'), 'Design: 45 minutes') + T(248);
    s += t.b(X, 350, 'Block 2', A(['1@blocks'])) + t.bar(X, 368, 45 * u, 74, PALE, A()) + t.bar(X, 368, 5 * u - 4, 74, SAND, O(6, '@five'), 'Call: 5', INK) + t.bar(X + 5 * u, 368, 30 * u - 4, 74, BLUE, O(7, '@code'), 'Code: 30 minutes', INK) + t.bar(X + 35 * u, 368, 10 * u, 74, LIGHT, O(8, '@ten'), 'Story: 10', INK) + T(470);
    s += t.ltag('A design task that she did not use before', X, 296, N(4, '@picks')) + t.ltag('One day or two days', 420, 112, N(2, '@both')) + t.ltag('Together: about 90 minutes', X, 530, N(1, '@ninety')) + t.ltag('Then the hard questions', 480, 530, N(8, '@hard'));
    s += t.person('Zoe', 1100, 330, 1.7, A(['2@zoe', '7@she', '8@she']));
    return { s: s, dy: 10 };
  };

  S[5] = function () {
    var s = t.code(96, 116, 540, 'The plan of the loop', [['uv run python w14/mock.py --plan', 0], ['screen: 5 min', 0], ['design: 45 min', 0], ['coding: 30 min', 0], ['story: 10 min', 0]], A(['1@script', '6@order']));
    s += t.person('Zoe', 1130, 380, 1.3, A(['2@her'])) + k.part(k.draw('Timer', 690, 170, 2.1, {}), t.KP(A(['1@clock', '6@clock']))) + t.msg(740, 128, ['Now the deep dive:', 'the part that decides success'], O(1, '@speaks'), { fill: '#DCE5F4' }) + t.msg(740, 238, ['reliability:', '1 to 4, and evidence?'], O(2, '@asks'), { fill: '#DCE5F4' }) + t.tag('+ 5 minutes', 816, 350, N(3, '@five'));
    var R = ['Design', 'Call', 'Code', 'Story'];
    s += t.b(96, 450, 'Drills', A(['4@drill'])) + R.map(function (r, i) { return t.bar(220 + i * 170, 422, 120, 44, i % 2 ? LIGHT : BLUE, A(), r, INK); }).join('') + t.b(96, 526, 'Mock', A(['5@mock'])) + t.bar(220, 498, 630, 44, PALE, A()) + R.map(function (r, i) { return t.bar(220 + i * 158, 498, 156, 44, i % 2 ? LIGHT : BLUE, O(5, L(5, '@work') + i * 200), r, INK); }).join('');
    s += t.ltag('One skill', 900, 444, N(4, '@skill')) + t.ltag('One after the other', 900, 510, N(5, '@after')) + t.line('M220,572 H850', A(), '#C9D0DC', 0, 4) + t.line('M220,572 H850', O(6, '@clock'), NAVY, 0, 4) + t.ltag('The clock decides', 900, 572, N(6, '@decide'));
    return { s: s, dy: 6 };
  };

  S[6] = function () {
    var s = t.person('Zoe', 140, 340, 1.6, A(['1@zoe', '3@she'])) + t.msg(96, 120, ['That was good!'], O(1, '@good'), { fill: '#DCE5F4' }) + t.tag('No score yet', 176, 446, N(2, '@feeling'));
    s += t.paper(320, 112, 420, 330, 'Code', BLUE, A(['4@code'])) + [['Solving the problem', 'solved', 3], ['Quality', 'quality', 3], ['Tests', 'tests', 2], ['How she talked', 'talked', 3]].map(function (r, i) { var y = 222 + i * 58; return t.txt(344, y, r[0], A(['4@' + r[1]])) + W.pts(602, y - 7, r[2], { on: 4, wait: '@' + r[1] }); }).join('');
    s += t.paper(764, 112, 420, 330, 'Design', PLUM, A(['5@design'])) + [['Plan for failures', 'failures', 2], ['Tests', 'tests', 1], ['Security', 'security', 1], ['Cost', 'cost', 1]].map(function (r, i) { var y = 222 + i * 58; return t.txt(788, y, r[0], A(['5@' + r[1]])) + W.pts(1046, y - 7, r[2], { on: 5, wait: '@' + r[1] }); }).join('');
    s += t.tag('1 to 4 points', 750, 486, N(3, '@points')) + t.tag('No company published this list', 520, 542, N(6, '@company')) + t.tag('From prep sites and candidates', 910, 542, N(7, '@prep')) + t.note(96, 604, 'Example points', A());
    return { s: s, dy: 4 };
  };

  S[7] = function () {
    var R = [['Failures', 2, 'no plan for a provider that is down', { on: 2, wait: '@two' }, { on: 2, wait: '@plan' }], ['Tests', 1, 'she named no test plan', { on: 4, wait: 0 }, { on: 4, wait: 250 }], ['Security', 1, 'no filter for permissions', { on: 4, wait: 500 }, { on: 4, wait: 750 }], ['Cost', 1, 'no numbers at all', { on: 4, wait: 1000 }, { on: 4, wait: 1250 }]];
    var s = t.paper(96, 112, 700, 330, '1. Her scores, with evidence', PLUM, A(['1@score', '6@write'])) + R.map(function (r, i) { var y = 222 + i * 58; return t.txt(120, y, r[0], A(i ? [] : ['2@example'])) + W.pts(250, y - 7, r[1], r[3]) + t.txt(400, y, r[2], O(r[4].on, r[4].wait)) + (i ? t.line('M120,' + (y - 36) + ' H772', A(), '#E3E7EF') : ''); }).join('');
    s += t.paper(850, 112, 334, 330, '2. The model answer', TEAL, A(['4@model'])) + t.txt(1017, 300, 'closed', { on: 0, off: '4@after' }, { a: 'middle' }) + ['Two paths for a request', 'A second provider', 'Filter by permission', 'The cost for one day'].map(function (q, i) { return t.txt(874, 222 + i * 58, q, O(4, L(4, '@after') + 500 + i * 200)); }).join('');
    s += t.h(806, 842, 270, O(4, '@after')) + t.person('Zoe', 160, 560, 1.15, A(['1@she', '4@she', '5@she']), {}, 0) + t.ltag('Evidence first, then the answer', 250, 490, N(3, '@order', ['6@before'])) + t.ltag('Answer first: she grades what she just read', 250, 542, N(5, '@reads')) + t.badge(766, 542, 0, O(5, '@grades')) + t.note(250, 604, 'Points and evidence as in the example of the page, shortened', A());
    return { s: s, dy: 4 };
  };
})();
