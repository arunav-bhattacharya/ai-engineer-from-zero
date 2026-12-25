/* Steps 8 to 15: the model as interviewer, its scores, the simulated customers, one bad score, the burnt soup, the pattern, the summary. */
(function () {
  var k = KIT, S = k.S, t = k.z, W = k.w14, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok;
  var BLUE = '#8DA3C4', LIGHT = '#B7C5DC', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', SAND = '#E3CBA8', PALE = '#EEF0F4', INK = '#1F2A44';
  W.BOSS = { top: '#3F6B7A', topD: '#325663', hair: '#8C9099', cut: 'short', glasses: true, pants: '#465069', pantsD: '#394259' };
  var CUST = { top: '#7F9158', topD: '#67773F', hair: '#B08A5A', cut: 'long', pants: '#465069', pantsD: '#394259' };

  S[8] = function () {
    var s = t.person('Zoe', 140, 380, 1.6, A(['1@zoe', '3@her', '8@herself'])) + t.win(250, 112, 480, 420, 'Practice interview', 'chat', N(2, '@plays'));
    s += t.msg(274, 178, ['Walk me through a project', 'you built. What broke?'], O(3, '@task'), {}) + t.msg(434, 268, ['I built a helper that', 'answers bill questions.'], O(3, '@answer'), { fill: '#DCE5F4' }) + t.msg(274, 358, ['How did you test it?'], O(4, '@question'), {}) + t.msg(622, 424, ['done'], O(5, '@done'), { fill: '#DCE5F4' }) + t.tag('What she left out', 374, 432, N(4, '@left'));
    s += t.net(890, 184, .8, 'n8', A(['2@model', '6@model']), 'Model') + t.h(744, 812, 184, O(2, '@plays')) + t.ltag('Local and free', 990, 160, N(6, '@free')) + t.ltag('Practice only', 990, 214, A());
    s += t.paper(780, 326, 404, 254, 'Six scores', PLUM, A(['5@six', '7@scores'])) + [['problem solving', 3], ['trade-offs', 2], ['reliability', 2], ['evals', 1], ['security', 2], ['communication', 3]].map(function (q, i) { return t.txt(804, 410 + i * 30, q[0], A()) + t.mono(1110, 410 + i * 30, q[1] + '/4', O(5, L(5, '@scores') + i * 150)); }).join('');
    s += t.ltag('Broken format? She scores herself', 250, 576, N(7, '@breaks', ['8@herself'])) + t.note(780, 604, 'Example answers and scores', A());
    return { s: s, dy: 4 };
  };

  S[9] = function () {
    var s = t.net(180, 210, 1.05, 'n9', A(['2@model']), 'Model') + t.h(276, 338, 210, A()) + t.paper(350, 112, 834, 210, 'One score of the model', PLUM, A(['1@score'])) + t.b(374, 218, 'Reliability', A()) + W.pts(520, 211, 4, O(2, '@kind')) + t.b(374, 276, 'Evidence', A(['3@evidence'])) + t.txt(520, 276, '"We will handle errors."', O(2, '@vague')) + t.ltag('How? No plan named', 830, 270, N(3, '@evidence')) + t.b(790, 218, 'Zoe:', O(3, '@compares')) + W.pts(860, 211, 1, O(3, '@compares'), RED);
    s += t.paper(96, 370, 520, 210, 'Practice', SAGE, A(['4@line', '5@practice'])) + t.person('Zoe', 170, 544, .98, A(['1@she', '5@practice'])  , {}, 0) + t.net(330, 496, .62, 'n9b', A(['7@ai']), 0) + t.txt(420, 488, 'A model asks', A()) + t.txt(420, 524, 'and scores', A()) + t.badge(584, 402, 1, O(5, '@practice'));
    s += t.paper(664, 370, 520, 210, 'Live round', RED, A(['6@live'])) + t.person('Zoe', 740, 544, .98, A(['6@she']), {}, 0) + t.person(W.BOSS, 860, 544, .98, A(['6@company']), {}, 0) + t.txt(930, 488, 'No assistant,', O(6, '@assistant')) + t.txt(930, 524, 'unless they allow it', O(6, '@unless')) + t.badge(1152, 402, 0, O(6, '@no'));
    s += t.note(96, 616, 'Example score', A());
    return { s: s, dy: 2 };
  };

  S[10] = function () {
    var s = t.person('Zoe', 150, 220, 1.3, A(['2@zoe', '7@zoe'])) + t.person(W.BOSS, 330, 220, 1.3, A(['1@interviewer']), {}, 'Interviewer') + t.msg(410, 116, ['How does a team', 'test an agent?'], O(1, '@ask'), {}) + t.ltag('The story of a large bank', 410, 222, N(3, '@bank'));
    s += t.b(96, 344, 'Simulated customers', A(['4@simulated'])) + t.sheet(96, 362, 356, 150, A(['4@simulated', '5@programs'])) + [0, 1, 2].map(function (i) { return t.box(108 + (i % 2) * 170, 376 + Math.floor(i / 2) * 64, 162, ['Late fee', 'Refund', 'Card'][i], 'code', A(['5@programs'])); }).join('');
    s += t.h(462, 500, 436, O(4, '@talked')) + t.box(506, 406, 230, 'New version', 'chat', A(['4@version'])) + t.h(748, 804, 436, O(4, L(4, '@simulated') + 700)) + t.b(816, 344, 'Real customers', A(['4@real'])) + t.sheet(816, 362, 368, 150, A()) + [0, 1, 2, 3].map(function (i) { return t.person([CUST, 'Tom', 'Nina', 'Jack'][i], 870 + i * 86, 486, 1.15, A(['4@real']), { pose: 'phone' }, 0); }).join('');
    s += t.b(720, 140, 'A release takes', A(['6@releases'])) + t.bar(720, 158, 464, 44, PALE, A()) + t.bar(720, 158, 464, 44, SAND, O(6, '@weeks'), 'weeks', INK) + t.bar(720, 214, 464, 44, PALE, A()) + t.bar(720, 214, 30, 44, NAVY, O(6, '@less')) + t.b(764, 244, 'less than a day', O(6, '@less'));
    s += t.tag('Few details shared: she says that too', 640, 566, N(7, '@details'));
    return { s: s, dy: 6 };
  };

  S[11] = function () {
    var e = function () { return W.P; }, B = function (i) { return i < 121 ? W.B : i < 163 ? W.Y : W.G; }, C = function (i) { return i < 163 ? W.Y : W.G; };
    var s = t.b(96, 132, 'The first bot: 200 customers', A(['2@two'])) + W.sq(96, 150, 200, 40, 14, 4, e, A()) + W.sq(96, 150, 200, 40, 14, 4, B, O(3, '@one'));
    s += t.b(96, 312, 'After the repair', O(4)) + W.sq(96, 330, 200, 40, 14, 4, e, O(4)) + W.sq(96, 330, 200, 40, 14, 4, C, O(4, '@none'));
    s += t.ltag('121: a false promise', 850, 170, N(3, '@one')) + t.ltag('42: to a person', 850, 222, N(3, '@tool')) + t.ltag('0: a false promise', 850, 350, N(4, '@none')) + t.ltag('163: to a person', 850, 402, N(4, '@more'));
    s += t.msg(96, 456, ['Can you reverse', 'that payment, please?'], A(['2@customers']), { fill: '#DCE5F4' }) + t.h(382, 424, 488, A()) + t.box(434, 458, 214, 'Support bot', 'chat', A(['2@bot'])) + t.h(658, 704, 488, O(4, '@more')) + t.person('Kate', 756, 530, 1.2, A(['4@person', '5@people']), {}, 0) + t.ltag('People cost money', 850, 472, N(5, '@cost')) + t.ltag('A broken promise costs trust', 836, 524, N(6, '@trust'));
    s += t.note(96, 590, 'Output of the small script on the page', A());
    return { s: s, dy: 6 };
  };

  S[12] = function () {
    var s = t.person('Zoe', 140, 300, 1.6, A(['1@zoe', '3@she'])) + t.paper(250, 112, 380, 250, 'Her first full mock', PLUM, A(['1@mock'])) + [['Design', 1], ['Code', 3], ['Story', 3]].map(function (r, i) { var y = 218 + i * 52; return t.txt(274, y, r[0], A(i ? [] : ['1@bad'])) + W.pts(480, y - 7, r[1], { on: 1, wait: '@mock' }, i ? NAVY : RED); }).join('') + t.tag('Not ready?', 330, 408, { on: 3, wait: '@ready', now: [3], off: '4@little' }) + t.tag('It says very little', 380, 408, N(4, '@little'));
    s += t.b(690, 132, '100 people, many interviews each', A(['5@people'])) + W.sq(690, 152, 100, 20, 19, 5, function () { return W.P; }, A()) + W.sq(690, 152, 100, 20, 19, 5, function (i) { return i < 20 ? W.G : W.P; }, O(6, '@twenty')) + t.ltag('20: the same', 690, 310, N(6, '@same')) + t.ltag('80: up and down', 876, 310, N(6, L(6, '@same') + 900));
    s += t.b(96, 470, 'One person, five interviews', A(['5@interviews'])) + t.line('M96,580 H1184', A(), '#C9D0DC') + [3, 1, 4, 2, 4].map(function (n, i) { return t.bar(430 + i * 150, 580 - n * 26, 90, n * 26, n < 2 ? RED : n > 3 ? NAVY : BLUE, O(7, L(7, '@single') + i * 150)); }).join('') + t.txt(96, 540, 'A good day, a bad day', O(7, '@good'));
    s += t.note(96, 616, 'Example scores. The 20 percent: interviewing.io', A());
    return { s: s };
  };

  S[13] = function () {
    var g = { x: 320, y: 340, f: 1.24 }, s = W.kitchen(g, A(['1@kitchen']), A(['3@her', '5@she'])) + k.part(k.label(150, 540, 'Zoe', t.at(g, -20, -26, -3)), A(['1@her']));
    s += t.b(660, 116, 'One evening', A(['2@evening'])) + t.sheet(660, 134, 524, 176, A()) + W.th(750, 274, 1.35, 'SoupHot', { on: 0, off: '2@burns' }) + W.th(750, 274, 1.35, 'SoupBurnt', { on: 2, wait: '@burns', now: [] }) + t.ltag('The phone rang', 850, 196, N(2, '@phone')) + t.ltag('She can still cook', 850, 252, N(3, '@bad'));
    s += t.b(660, 356, 'Three evenings in a row', A(['4@three'])) + t.sheet(660, 374, 524, 176, A(['4@row'])) + [0, 1, 2].map(function (i) { var x = 746 + i * 176; return W.th(x, 466, 1.05, 'SoupHot', A(['4@three'])) + t.txt(x, 526, 'too much salt', O(4, L(4, '@salt') - 500 + i * 250), { a: 'middle' }); }).join('') + t.tag('A pattern: she can change it', 922, 590, N(5, '@pattern'));
    return { s: s, dy: -2 };
  };

  S[14] = function () {
    var R = [['Tests', 1, 2, 1, '1.3'], ['Security', 1, 2, 2, '1.7'], ['Failures', 2, 3, 3, '2.7'], ['Story', 3, 4, 3, '3.3']];
    var s = t.sheet(96, 112, 600, 320, A(['2@log'])) + t.b(120, 154, 'Her log', A()) + ['Mock 1', 'Mock 2', 'Mock 3', 'Average'].map(function (q, i) { return t.b(320 + i * 102, 154, q, A(i === 3 ? ['2@average'] : i ? [] : ['1@one']), 'middle'); }).join('') + t.line('M96,176 H696', A());
    s += R.map(function (r, i) { var y = 222 + i * 56; return t.row(96, y, 600, r[0], '', i ? A() : A(['2@lowest', '7@pattern'])) + [1, 2, 3].map(function (j) { return t.b(320 + (j - 1) * 102, y, String(r[j]), j === 1 ? A() : O(2, L(2, '@keeps') + j * 250), 'middle'); }).join('') + t.b(632, y, r[4], O(2, '@average'), 'middle'); }).join('') + t.ltag('The lowest', 330, 466, N(2, '@lowest'));
    s += t.paper(740, 112, 444, 200, 'This week: three things', PLUM, N(3, '@three')) + ['Name two test numbers', 'Say where the filter runs', 'Start with the cost for one day'].map(function (q, i) { return t.txt(764, 206 + i * 40, (i + 1) + '. ' + q, O(3, L(3, '@practice') - 300 + i * 300)); }).join('') + t.card(740, 344, 444, ['Next mock: 100 minutes', 'with a new task'], A(['4@mock']), NAVY).replace(/$/, '');
    s += t.person('Zoe', 150, 560, 1.15, A(['1@zoe', '5@she']), {}, 0) + t.box(230, 510, 250, 'Bill-pay helper', 'chat', A(['6@helper'])) + t.h(490, 524, 540, O(6, '@has')) + t.sheet(534, 510, 200, 60, A(['6@results'])) + t.txt(554, 547, 'Test results', A()) + t.sheet(750, 510, 210, 60, A(['6@log'])) + t.txt(770, 547, 'Log of failures', A()) + t.ltag('Real evidence', 986, 540, N(5, '@real')) + t.tag('A pattern, never one mock', 1020, 466, N(7, '@pattern')) + t.note(96, 616, 'Example scores', A());
    return { s: s, dy: 0 };
  };

  S[15] = function () {
    var s = t.person('Zoe', 140, 280, 1.5, A(['1@zoe'])) + t.paper(240, 112, 400, 210, 'The score of one mock', PLUM, A(['1@score'])) + t.txt(264, 218, 'What to practice next', O(2, '@practice')) + t.badge(608, 210, 1, O(2, '@practice')) + t.txt(264, 274, 'Is she ready?', O(3, '@ready')) + t.badge(608, 266, 0, O(3, '@cannot'));
    [['Run on a clock', 'all rounds in a row', '4@clock'], ['Evidence first', 'then open the solution', '5@evidence'], ['Check a model', 'compare with the evidence', '6@check'], ['Look for patterns', 'across several mocks', '7@patterns']].forEach(function (q, i) { s += t.card(690, 104 + i * 108, 494, [(i + 1) + '. ' + q[0], q[1]], A([q[2]]), [NAVY, PLUM, TEAL, SAGE][i]); });
    s += t.code(96, 380, 544, 'Preview the loop', [['uv run python w14/mock.py --plan', 0]], A(['8@preview'])) + t.b(96, 540, 'Your calendar', A(['9@calendar'])) + t.bar(96, 556, 262, 50, PALE, A()) + t.bar(378, 556, 262, 50, PALE, A()) + t.bar(96, 556, 262, 50, NAVY, O(9, '@two'), 'Block 1: 45 minutes') + t.bar(378, 556, 262, 50, BLUE, O(9, L(9, '@two') + 300), 'Block 2: 45 minutes', INK);
    return { s: s, dy: 6 };
  };
})();
