/* Steps 10 to 17: the hours, the evidence, the votes, backend skills, the email, the answers, the end. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE, hole = t.hole;

  // step 10: the hours
  S[10] = function () {
    var s = [['A very large tech company', ['Algorithms', .5, 2, '@algorithm'], ['Practical code', .25, 2, '@week'], ['Design', .25, 2, '@week'], '#5E9698', '2@large'], ['An AI lab or a payments company', ['Algorithms', .1, 3, '@mostly'], ['Practical code', .5, 3, '@practical'], ['Design', .4, 3, '@design'], '#A394B8', '3@lab']].map(function (q, j) {
      var x = 96 + j * 564; return t.paper(x, 112, 524, 320, q[0], q[4], { on: 0, now: ['1@targets', q[5]] }) + [q[1], q[2], q[3]].map(function (b, i) { var y = 190 + i * 78; return t.txt(x + 26, y + 38, b[0], { on: 0 }) + hole(x + 200, y, 300, 58) + k.part('<rect x="' + (x + 200) + '" y="' + y + '" width="' + b[1] * 480 + '" height="58" rx="12" fill="' + ['#C9A66B', '#8DA3C4', '#93AB90'][i] + '"/>', { on: b[2], cls: 'keep', wait: L(b[2], b[3]) + i * 150 }); }).join('');
    }).join('');
    s += t.person(ZOE, 156, 574, 1.3, { on: 0, now: ['1@zoe'] }) + hole(236, 470, 458, 94) + t.card(236, 470, 458, ['The rounds on your map', 'practice these'], { on: 4, now: ['4@map'], wait: '@map' }, GREEN) + hole(726, 470, 458, 94) + t.card(726, 470, 458, ['Interviews in general', 'not a target'], { on: 4, now: ['4@general'], wait: '@general' }, RED) + t.note(1184, 600, 'Example split', { on: 0 }, 'end');
    return { s: s, dy: 6 };
  };

  // step 11: evidence
  S[11] = function () {
    var X = 660, W = 524, s = t.talk(366, 400, 1.42), q = function (u, v) { var p = PRO.Q(0, 0, u, v, 0); return [366 + 1.42 * p[0], 400 + 1.42 * p[1]]; }, a = q(-34, -8), b = q(44, -8);
    s += t.person(t.INT, a[0], a[1], 1.42, { on: 0, now: ['1@somebody', '3@interviewer'] }) + t.person(ZOE, b[0], b[1], 1.42, { on: 0, now: ['1@zoe', '3@zoe'] }, { flip: 1 });
    s += t.paper(X, 112, W, 384, 'Evidence about Zoe', '#8793AC', { on: 0, now: ['1@evidence', '2@evidence'] }) + [['Coding', 'code that she tested', 3, '@working'], ['Design', 'numbers, failures, tests', 4, '@numbers'], ['Project', 'decisions, what broke', 5, '@decisions'], ['Values', 'judgment', 6, '@judgment']].map(function (r, i) { var y = 184 + i * 76; return k.part(t.hl(X + 24, y, W - 48, 62) + '<rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="62" rx="10" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>' + k.text(X + 44, y + 39, r[0], t.B), { on: 0, now: [r[2] + r[3]], cls: 'keep' }) + t.txt(X + 160, y + 39, r[1], { on: r[2], wait: r[3] }); }).join('');
    s += hole(X, 520, W, 74) + t.tag('Thoughtful disagreement helps', X + W / 2, 557, { on: 7, now: ['7@disagreement'], wait: '@disagreement' });
    return { s: s };
  };

  // step 12: the votes
  S[12] = function () {
    var P = [[t.INT, 'Coding', 'yes'], [t.P3, 'Design', 'no'], [t.P4, 'Project', 'yes'], [t.REC, 'Values', 'yes']], s = '';
    P.forEach(function (p, i) { var x = 176 + i * 206, y = 316; s += t.person(p[0], x, 266, 1.6, { on: 0, now: ['2@interviewer', '3@team'] }) + hole(x - 88, y, 176, 116) + t.bt(x, y + 42, p[1], { on: 0 }, 'middle') + t.res(x - (k.tw(p[2]) + 40) / 2, y + 58, p[2], p[2] === 'yes', { on: 2, now: ['2@vote', '3@votes'].concat(i === 0 ? ['5@great'] : i === 1 ? ['5@weak'] : []), wait: L(2, '@vote') + i * 260 }); });
    s += t.person(ZOE, 1064, 266, 1.6, { on: 0, off: '3@hiring' }, { flip: 1 }) + t.person(Object.assign({}, t.GRD, { top: '#7A6A8E', topD: '#64567A' }), 1064, 266, 1.6, { on: 3, now: ['3@manager'], wait: '@hiring' }, { flip: 1 }) + hole(944, 316, 240, 116) + t.bt(1064, 358, 'Hiring manager', { on: 3, wait: '@manager' }, 'middle') + t.txt(1064, 402, 'makes the decision', { on: 3, wait: '@decision' }, { a: 'middle' }) + t.h(890, 934, 374, { on: 3, wait: '@reads' });
    s += t.box(96, 484, 330, 90, 'code', 'Great coding round', { on: 0, now: ['5@great'] }) + hole(476, 484, 330, 90) + t.res(476 + (330 - k.tw('cannot rescue') - 40) / 2, 506, 'cannot rescue', 0, { on: 5, now: ['5@rescue'], wait: '@rescue' }) + t.box(854, 484, 330, 90, 'model', 'Weak design round', { on: 0, now: ['5@weak'] }) + t.note(96, 616, 'Example votes', { on: 0 });
    return { s: s, dy: 6 };
  };

  // step 13: backend skills
  S[13] = function () {
    var s = t.paper(96, 112, 1088, 236, 'One payment, asked for two times', '#5E9698', { on: 0, now: ['4@agent'] }) + t.box(122, 210, 190, 84, 'model', 'Agent', { on: 0, now: ['4@agent'] });
    s += hole(420, 186, 250, 58) + hole(420, 266, 250, 58) + t.box(420, 186, 250, 58, 0, 'Pay bill 1042', { on: 0 }) + t.box(420, 266, 250, 58, 0, 'Pay bill 1042', { on: 2, now: ['2@repeated'], wait: '@repeated' }) + t.h(324, 408, 215, { on: 0 }) + t.h(324, 408, 295, { on: 2, wait: '@repeated' }, RED);
    s += t.box(784, 210, 180, 84, 'serve', 'Bank', { on: 0, now: ['4@money'] }) + t.h(682, 772, 215, { on: 0 }) + t.h(682, 772, 295, { on: 2, wait: '@repeated' }, RED) + hole(1000, 210, 160, 84) + t.txt(1080, 260, 'paid once', { on: 2, wait: '@second' }, { a: 'middle', s: t.OKT });
    s += [['Try again after an error', 'retries', 2, '@retries', '#8793AC'], ['Same request, one effect', 'one payment, not two', 2, '@effect', GREEN], ['Go on after a crash', 'the work is not lost', 3, '@crash', '#A394B8'], ['Evidence for each round', 'each one counts alone', 5, '@evidence', '#C9A66B']].map(function (q, i) { var x = 96 + (i % 2) * 379, y = 378 + (i >> 1) * 114; return hole(x, y, 360, 94) + t.card(x, y, 360, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += t.person(ZOE, 960, 540, 1.9, { on: 0, now: ['1@zoe', '2@she'] }) + t.tag('Design', 1100, 440, { on: 0, now: ['1@design'] }) + t.tag('Project', 1100, 510, { on: 0, now: ['1@project'] }) + t.note(1184, 600, 'Example', { on: 0 }, 'end');
    return { s: s, dy: 6 };
  };

  // step 14: the email
  S[14] = function () {
    var X = 96, W = 640, s = t.win(X, 112, W, 480, 'Email to the recruiter', 'chat', { on: 0, now: ['2@email'] });
    s += [['1. AI assistant', 'allowed? which one?', '3@assistant'], ['2. Languages', 'which can I use?', '4@languages'], ['3. Setup', 'which tool or editor?', '5@setup'], ['4. Length and person', 'how long? who?', '5@length'], ['5. Strong performance', 'what does it look like?', '6@strong']].map(function (q, i) { var y = 180 + i * 80, a = q[2].split('@'), w = '@' + a[1]; return k.part(t.hl(X + 24, y, W - 48, 66) + '<rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="66" rx="10" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>' + k.text(X + 44, y + 42, q[0], t.B), { on: 2, wait: L(2, '@email') + i * 200, now: [q[2]], cls: 'keep' }) + t.txt(X + W - 44, y + 42, q[1], { on: +a[0], wait: L(+a[0], w) + 250 }, { a: 'end' }); }).join('');
    s += t.paper(784, 112, 400, 214, 'My map', '#8793AC', { on: 0, now: ['1@map'] }) + [['Live coding', '1@rounds'], ['System design', '1@rounds']].map(function (q, i) { var y = 184 + i * 66; return hole(808, y, 352, 54) + t.txt(826, y + 35, q[0], { on: 0 }) + t.txt(1142, y + 35, 'no rule', { on: 0, now: [q[1]] }, { a: 'end', s: t.BADT }); }).join('');
    s += t.person(ZOE, 860, 520, 1.8, { on: 0, now: ['2@zoe', '3@she', '4@she', '5@she', '6@she'] }, {}, 'Zoe') + t.person(t.REC, 1100, 520, 1.8, { on: 0, now: ['2@recruiter'] }, { flip: 1 }, 'Recruiter') + t.h(920, 1036, 470, { on: 2, wait: '@email' });
    return { s: s, dy: 6 };
  };

  // step 15: the answers
  S[15] = function () {
    var X = 96, W = 640, s = t.paper(X, 112, W, 300, 'My map', '#8793AC', { on: 0, now: ['5@writes'] }) + t.note(X + 230, 202, 'AI rule', { on: 0 }) + t.note(X + 410, 202, 'language', { on: 0 });
    s += [['Take-home', 'allowed', 'Python', 0, 0], ['Live coding', 'no AI', 'only Python', 2, '@no'], ['System design', '?', '', 0, 0]].map(function (q, i) { var y = 216 + i * 62; return k.part(t.hl(X + 24, y, W - 48, 50, 10) + '<rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="50" rx="10" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>' + k.text(X + 42, y + 33, q[0], t.B), { on: 0, now: i === 1 ? ['2@coding', '3@closes'] : i === 2 ? ['4@open'] : [], cls: 'keep' }) + t.txt(X + 230, y + 33, q[1], { on: q[3], wait: q[4] }, i === 2 ? { s: t.BADT } : {}) + t.txt(X + 410, y + 33, q[2], { on: q[3], wait: i === 1 ? '@only' : 0 }) + (i === 1 ? t.ok(X + W - 50, y + 25, { on: 3, wait: '@closes' }) : ''); }).join('');
    s += t.person(t.REC, 1120, 260, 1.6, { on: 0, now: ['2@recruiter'] }, { flip: 1 }, 'Recruiter') + hole(784, 112, 260, 126) + t.answer(800, 128, ['No AI in live', 'coding. Python only.'], { on: 2, now: ['2@answers'], wait: '@answers' }) + hole(784, 262, 260, 80) + t.answer(800, 272, ['And design?'], { on: 4, now: ['4@asks'], wait: '@asks' }, '#DCE5F4');
    s += hole(784, 380, 400, 94) + t.card(784, 380, 400, ['Last rounds', 'up to three weeks away'], { on: 5, now: ['5@weeks'], wait: '@last' }, '#C9A66B') + hole(784, 498, 400, 94) + t.card(784, 498, 400, ['A rule changes', 'the newest one in writing counts'], { on: 6, now: ['6@newest'], wait: '@changes' }, '#5E9698');
    s += t.desk(ZOE, 416, 540, 1.3, { on: 0, off: '7@early', now: ['4@zoe', '5@she'] }) + t.person(ZOE, 150, 556, 1.35, { on: 7, wait: '@early' }) + [['Ask early', '@early', 160], ['Each round', '@each', 160], ['Keep answers', '@keep', 176]].map(function (q, i) { var x = [212, 384, 556][i]; return hole(x, 470, i > 1 ? 180 : 160, 84) + t.box(x, 470, i > 1 ? 180 : 160, 84, 0, q[0], { on: 7, now: ['7' + q[1]], wait: q[1] }); }).join('');
    return { s: s, dy: 6 };
  };

  // step 16: what to remember
  S[16] = function () {
    var X = 96, R = [['What it tests, what it allows', 'Know both before each round', 2, '@tests', '#8793AC'], ['The loop is a map', 'One line for each round', 3, '@map', '#5E9698'], ['One rule, one round', 'Never carry it to the next one', 4, '@never', RED], ['Practice by company', 'Split your hours by your list', 5, '@practice', '#C9A66B'], ['One vote for each round', 'A good one saves no weak one', 6, '@vote', '#A394B8']];
    var s = R.map(function (r, i) { return hole(X, 112 + i * 100, 500, 94) + t.card(X, 112 + i * 100, 500, [r[0], r[1]], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4]); }).join('');
    s += k.part(k.draw('MuseumHall', 900, 326, 1.02, {}), { on: 0, cls: 'keep' });
    var q = function (u, v) { var p = PRO.Q(0, 0, u, v, 0); return [900 + 1.02 * p[0], 326 + 1.02 * p[1]]; }, a = q(-114, -34), b = q(-30, -34), c = q(66, -8), d = q(108, 16);
    s += t.obj('PhotoSign', a[0], a[1], 1.07, { on: 0 }, {}, 16) + t.obj('PhotoSign', b[0], b[1], 1.07, { on: 0, now: ['4@rule'] }, { no: 1 }, 16) + t.person(t.GRD, d[0], d[1], 1, { on: 0 }, { flip: 1 }) + t.person(ZOE, c[0], c[1], 1, { on: 0, now: ['1@zoe', '2@she'] });
    s += t.tag('What must Zoe know?', 910, 550, { on: 0, now: [1] }) + t.tag('Ask for the rule of each round', 910, 604, { on: 4, now: ['4@carry'], wait: '@carry' });
    return { s: s };
  };

  // step 17: the practice
  S[17] = function () {
    var s = t.win(96, 112, 760, 300, 'loop_check.py', 'code', { on: 0, now: ['1@practice'] }) + hole(122, 196, 708, 180);
    s += t.mono(122, 204, 'uv run python w14/loop_check.py w14/loop.json', { on: 0 });
    s += t.mono(146, 252, 'ASK 3. Live coding     60 min', { on: 2, wait: '@map' }) + t.mono(146, 292, '       AI: unknown', { on: 2, wait: '@map' }) + t.mono(146, 332, 'ASK 4. System design   60 min', { on: 2, wait: L(2, '@map') + 500 }) + t.mono(146, 366, '       AI: unknown', { on: 2, wait: L(2, '@map') + 500 });
    s += t.desk(ZOE, 1020, 300, 1.8, { on: 0 }, 'Zoe');
    s += t.box(96, 460, 330, 110, 'data', 'Map the sample loop', { on: 0, now: ['2@map'] }) + t.h(438, 478, 515, { on: 2, wait: '@find' }) + hole(490, 460, 330, 110) + t.box(490, 460, 330, 110, 0, 'Find two rounds', { on: 2, now: ['2@two'], wait: '@find' }) + t.h(832, 872, 515, { on: 2, wait: '@question' }) + hole(884, 460, 300, 110) + t.box(884, 460, 300, 110, 'chat', 'Ask', { on: 2, now: ['2@question'], wait: '@question' });
    return { s: s, dy: 6 };
  };
})();
