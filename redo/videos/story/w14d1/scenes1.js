/* Steps 1 to 9: the email, the map, the rounds, two companies, the gaps, the museum, the bans, the puzzles. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE, hole = t.hole, PX = 812, PW = 372;

  // step 1
  S[1] = function () {
    var s = t.person(ZOE, 176, 440, 2.1, { on: 0, now: ['1@zoe', '7@she'] }, {}, 'Zoe') + t.win(300, 112, 410, 480, 'Email from a recruiter', 'chat', { on: 2, now: ['2@recruiter', '2@email'], wait: '@recruiter' }) + t.win(300, 112, 410, 360, 'Bill-pay helper', 'chat', { on: 0, off: '2@recruiter', now: ['1@helper'] }) + t.ask(690, 190, ['What is the late fee?'], { on: 0, off: '2@recruiter' }) + t.answer(320, 270, ['The late fee is $30.'], { on: 0, off: '2@recruiter' }) + t.ask(690, 350, ['Pay my bill, please.'], { on: 0, off: '2@recruiter' }) + t.card(760, 180, 424, ['The next goal', 'a job as an AI engineer'], { on: 1, off: '4@welcomes', now: ['1@job'], wait: '@wants' }, '#5E9698');
    s += t.txt(326, 214, 'Your next steps:', { on: 2, wait: '@short' }, t.B) + ['1. Take-home task', '2. Live coding', '3. System design', '4. Project talk', '5. Values talk'].map(function (q, i) { return hole(326, 240 + i * 66, 358, 52) + t.txt(346, 274 + i * 66, q, { on: 3, wait: i ? L(3, '@live') + (i - 1) * 180 : '@task' }); }).join('');
    s += [['Take-home', 'AI is welcome', 4, '@welcomes', GREEN], ['Live coding', 'AI: no word about it', 5, '@coding', RED], ['System design', 'AI: no word about it', 5, '@design', RED]].map(function (q, i) { var y = 112 + i * 118; return hole(760, y, 424, 94) + t.card(760, y, 424, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += hole(760, 480, 424, 112) + t.tag('A wrong guess can cost a round', 972, 536, { on: 6, off: '7@what', now: ['6@wrong'], wait: '@wrong' }) + t.tag('What must she know?', 972, 536, { on: 7, now: [7, 8], wait: '@know' });
    return { s: s, dy: 6 };
  };

  // step 2: the map
  S[2] = function () {
    var X = 96, W = 700, s = t.paper(X, 112, W, 330, 'Map of my interviews', '#8793AC', { on: 0, now: ['1@map'] }) + t.note(X + 380, 200, 'what it tests', { on: 0 }) + t.note(X + 570, 200, 'AI rule', { on: 0 });
    s += ['Recruiter call', 'Take-home', 'Live coding', 'System design', 'Project and values'].map(function (q, i) { var y = 210 + i * 45; return hole(X + 24, y, 330, 38) + hole(X + 370, y, 170, 38) + hole(X + 556, y, 120, 38) + t.txt(X + 40, y + 27, (i + 1) + '. ' + q, { on: 2, now: ['2@line'], wait: L(2, '@one') + i * 180 }) + t.txt(X + 380, y + 27, ['your interest', 'real code', 'code, live', 'a whole system', 'you and a team'][i], { on: 2, wait: L(2, '@each') + i * 180 }) + t.txt(X + 610, y + 27, i === 1 ? 'yes' : '?', { on: 2, wait: L(2, '@round') + i * 120 }, { a: 'middle', s: i === 1 ? t.OKT : t.BADT }); }).join('');
    s += t.desk(ZOE, 1000, 276, 1.6, { on: 0, now: ['1@zoe'] }) + hole(836, 370, 348, 72) + t.box(836, 392, 348, 64, 0, 'Product jobs: much alike', { on: 5, now: ['5@alike'], wait: '@products' });
    s += t.box(96, 496, 250, 84, 'chat', 'First call', { on: 0, now: ['4@call'] }) + t.h(360, 440, 538, { on: 3, wait: '@interview' }) + hole(454, 496, 372, 84) + t.box(454, 496, 372, 84, 0, 'The interview loop', { on: 3, now: ['3@loop'], wait: '@interview' }) + t.h(840, 920, 538, { on: 3, wait: '@interview' }) + t.box(934, 496, 250, 84, 'data', 'Offer', { on: 0, now: ['4@offer'] });
    return { s: s, dy: 6 };
  };

  // step 3: six rounds
  S[3] = function () {
    var R = [['1. Recruiter call', '30 minutes', 1, '@recruiter'], ['2. Take-home', 'your own time', 2, '@practical'], ['3. Live coding', '60 minutes', 2, '@live'], ['4. System design', '60 minutes', 3, '@system'], ['5. Past project', '45 minutes', 5, '@past'], ['6. Values', '45 minutes', 5, '@people']], C = ['#8793AC', '#A394B8', '#5E9698', '#C9A66B', '#B98F8C', '#7FA08A'];
    var s = R.map(function (r, i) { var x = 96 + (i % 3) * 379, y = i < 3 ? 116 : 330; return hole(x, y, 330, 94) + t.card(x, y, 330, [r[0], r[1]], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, C[i]); }).join('');
    s += t.h(434, 468, 163, { on: 2, wait: '@practical' }) + t.h(813, 847, 163, { on: 2, wait: '@live' }) + t.h(434, 468, 377, { on: 5, wait: '@past' }) + t.h(813, 847, 377, { on: 5, wait: '@people' }) + t.ar('M1019,222 V270 H261 V306', [261, 318], { on: 3, wait: '@system' }, NAVY, { a: 90 });
    s += hole(96, 474, 709, 118) + t.box(96, 496, 330, 78, 'model', 'Sketch', { on: 4, now: ['4@sketch'], wait: '@sketch' }) + t.box(475, 496, 330, 78, 'data', 'Numbers', { on: 4, now: ['4@numbers'], wait: '@numbers' }) + t.box(854, 496, 330, 78, 'code', 'No code', { on: 4, now: ['4@code'], wait: '@code' }) + t.v(261, 434, 484, { on: 4, wait: '@sketch' });
    s += t.desk(ZOE, 640, 420, 2.1, { on: 0, off: '3@system' }) + t.note(1184, 616, 'Times: the sample loop of the page', { on: 0 }, 'end');
    return { s: s, dy: 6 };
  };

  // step 4: two companies
  S[4] = function () {
    var s = t.paper(96, 112, 1088, 200, 'A usual loop: four or five rounds', '#8793AC', { on: 0, now: ['1@rounds'] }), i;
    for (i = 0; i < 5; i++) s += t.box(122 + i * 210, 196, 194, 84, 0, 'Round ' + (i + 1), { on: 0, off: i === 1 ? '2@puzzle' : 99, now: ['1@five'] });
    s += t.box(332, 196, 194, 84, 0, 'Puzzle', { on: 2, now: ['2@puzzle'], wait: '@puzzle' });
    s += [['Company A', ['Puzzle', 'Puzzle', 'Design', 'Values'], '#5E9698'], ['Company B', ['Take-home', 'Real task', 'Design', 'Project'], '#A394B8']].map(function (q, j) { var x = 96 + j * 384; return t.paper(x, 344, 360, 248, q[0], q[2], { on: 3, now: ['3@companies'], wait: '@two' }) + q[1].map(function (w, i) { return hole(x + 24 + (i % 2) * 160, 416 + (i >> 1) * 78, 152, 64) + t.box(x + 22 + (i % 2) * 162, 414 + (i >> 1) * 78, 154, 64, 0, w, { on: 3, wait: L(3, '@companies') + i * 150 + j * 100 }); }).join(''); }).join('');
    s += t.card(96, 372, 744, ['A site that tracks interview loops', 'four or five rounds in one loop'], { on: 1, off: '3@two', now: ['1@site'], wait: 0 }, '#5E9698') + t.card(96, 490, 744, ['One classic puzzle', 'the other rounds test something else'], { on: 2, off: '3@two', now: ['2@algorithm'], wait: '@only' }, '#C9A66B');
    s += t.person(ZOE, 950, 500, 1.7, { on: 0 }) + t.paper(1016, 380, 168, 140, 'Map', '#C9A66B', { on: 4, now: ['4@map'], wait: '@map' }) + t.txt(1040, 474, '1. Call', { on: 4, wait: '@map' }) + t.txt(1040, 506, '2. Code', { on: 4, wait: '@map' }) + t.tag('Map first, then practice', 1010, 572, { on: 4, now: ['4@practice'], wait: '@practice' }) + t.note(96, 622, 'Example companies', { on: 3, wait: '@companies' });
    return { s: s, dy: 6 };
  };

  // step 5: the gaps
  S[5] = function () {
    var X = 96, W = 520, s = t.paper(X, 112, W, 262, 'AI rules in the email', '#8793AC', { on: 0, now: ['1@email'] });
    s += [['Take-home', 'allowed', '@allows', 1], ['Live coding', '?', '@live', 0], ['System design', '?', '@rule', 0]].map(function (q, i) { var y = 184 + i * 60; return hole(X + 24, y, W - 48, 50) + t.txt(X + 44, y + 33, q[0], { on: 0, now: i === 1 ? ['4@live'] : [] }) + t.txt(X + W - 44, y + 33, q[1], { on: 2, wait: q[2] }, { a: 'end', s: q[3] ? t.OKT : t.BADT }); }).join('');
    s += t.person(ZOE, 168, 562, 1.65, { on: 0, now: ['5@she'] }) + hole(260, 406, 356, 186) + t.answer(280, 424, ['May I use an assistant?'], { on: 4, now: ['4@assistant'], wait: '@assistant' }, '#DCE5F4') + t.res(280, 516, 'She cannot know', 0, { on: 5, now: ['5@know'], wait: '@cannot' });
    s += [['Anthropic', 'no AI in live interviews', 7, '@anthropic', RED], ['Meta', 'one round with, one without', 8, '@meta', '#C9A66B'], ['Canva', 'AI tools for several roles', 9, '@canva', GREEN]].map(function (q, i) { var y = 112 + i * 118; return hole(668, y, 516, 94) + t.card(668, y, 516, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += hole(668, 480, 516, 112) + t.talk(926, 350, 1.2, { on: 0, off: '6@rule' }) + t.person(t.INT, 890, 356, 1.2, { on: 0, off: '6@rule', now: ['4@round'] }) + t.tag('By company', 796, 536, { on: 6, now: ['6@company'], wait: '@company' }) + t.tag('By round', 1050, 536, { on: 6, now: ['6@round'], wait: '@round' });
    return { s: s, dy: 6 };
  };

  // steps 6 and 7: the museum
  var A = { flip: 1 };
  S[6] = function () {
    var s = t.hall() + t.put('PhotoSign', -114, -34, 0, 1.05, { on: 0, now: ['2@photos'] }, {}, 0, 16) + t.put('PhotoSign', -30, -34, 0, 1.05, { on: 0, now: ['3@sign'] }, { no: 1 }, 0, 16);
    s += t.put('Figure', 108, 16, 0, .95, { on: 0, now: ['6@guard'] }, Object.assign({}, A, t.GRD));
    s += t.put('Figure', -108, 6, 0, .95, { on: 0, off: '3@door', now: ['1@zoe', '2@she'] }, Object.assign({ pose: 'phone' }, ZOE)) + t.put('Figure', 6, 6, 0, .95, { on: 3, off: '5@third', now: ['4@her'], wait: '@door' }, ZOE) + t.put('Figure', 66, -8, 0, .95, { on: 5, now: ['6@she'], wait: '@third' }, ZOE);
    s += [['First room', 'photos allowed', 2, '@photos', GREEN], ['Next room', 'no photos', 3, '@no', RED], ['Third room', 'no sign', 5, '@no', '#C9A66B']].map(function (q, i) { var y = 112 + i * 116; return hole(PX, y, PW, 94) + t.card(PX, y, PW, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += hole(PX, 470, PW, 60) + t.res(PX + 34, 477, 'One rule is for one room', 0, { on: 4, now: ['4@nothing'], wait: '@nothing' }) + hole(PX, 544, PW, 60) + t.res(PX + 34, 551, 'No sign: ask the guard', 1, { on: 6, now: ['6@asks'], wait: '@guard' });
    return { s: s };
  };
  S[7] = function () {
    var s = t.hall() + t.put('PhotoSign', -114, -34, 0, 1.05, { on: 0, now: ['3@sign'] }, {}, 0, 16) + t.put('PhotoSign', -30, -34, 0, 1.05, { on: 0, now: ['3@sign'] }, { no: 1 }, 0, 16);
    s += t.put('Figure', 108, 16, 0, .95, { on: 0, now: ['4@guard', '6@guard'] }, Object.assign({}, A, t.GRD)) + t.put('Figure', 66, -8, 0, .95, { on: 0, now: ['6@zoe'] }, Object.assign({ pose: 'phone' }, ZOE));
    var g = t.at(108, 16, 72), h = t.at(-30, -34, 8), m = t.at(-60, 76, 92);
    s += t.pin(700, 196, 'Recruiter', g, { on: 4, now: ['4@recruiter'], wait: '@recruiter' }) + t.pin(212, 606, 'AI rule of the round', h, { on: 3, now: ['3@rule'], wait: '@rule' });
    s += [['Room', 'round', 1, '@round'], ['Camera', 'AI assistant', 2, '@assistant'], ['Sign', 'AI rule', 3, '@rule'], ['Guard', 'recruiter', 4, '@recruiter']].map(function (q, j) { var y = 112 + j * 72; return k.part(t.hl(PX, y, PW, 58) + '<rect class="sheet" x="' + PX + '" y="' + y + '" width="' + PW + '" height="58" rx="10"/>' + k.text(PX + 20, y + 37, q[0]), { on: 0, now: [q[2] + q[3]], cls: 'keep' }) + t.txt(PX + PW - 20, y + 37, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: t.bold }); }).join('');
    s += t.paper(PX, 414, PW, 190, 'One thing is different', '#C9A66B', { on: 5, now: ['5@different'], wait: '@different' }) + t.txt(PX + 24, 514, 'Guard: answers at once', { on: 6, wait: '@answers' }) + t.txt(PX + 24, 562, 'Recruiter: early, in writing', { on: 6, wait: '@early' }, t.B);
    return { s: s };
  };

  // step 8: bans
  S[8] = function () {
    var X = 96, s = t.paper(X, 112, 470, 480, 'A survey of 400 leaders', '#8793AC', { on: 0, now: ['1@bans', '2@survey'] }) + t.gr(X + 28, 186, 10, 10, 38, function () { return '#DDE3EE'; }, { on: 0, now: ['2@four'] }) + t.gr(X + 28, 186, 10, 10, 38, function (r, c) { return r * 10 + c < 62 ? '#C48C7D' : '#DDE3EE'; }, { on: 3, now: ['3@ban'], wait: '@percent' });
    s += t.note(X + 432, 582, '', { on: 0 }) + hole(610, 112, 574, 130) + k.part('<text x="640" y="200" style="font-weight:700;font-size:64px;fill:#8E4636">62%</text>', { on: 3, cls: 'keep', wait: '@percent' }) + t.bt(800, 170, 'ban AI', { on: 3, wait: '@ban' }) + t.txt(800, 206, 'in technical interviews', { on: 3, wait: '@interviews' });
    s += t.person(ZOE, 900, 430, 2.4, { on: 0, off: '3@sixty' }, {}, 'Zoe');
    s += hole(610, 264, 574, 94) + t.card(610, 264, 574, ['Source: a seller of interview services', 'treat the number with care'], { on: 4, now: ['4@company', '4@care'], wait: '@company' }, '#C9A66B');
    s += hole(610, 380, 574, 94) + t.card(610, 380, 574, ['One rule never changes', 'no invented experience'], { on: 5, now: ['5@rule', '6@invent'], wait: '@rule' }, RED) + hole(610, 496, 574, 94) + t.card(610, 496, 574, ['Permission for one round', 'it covers that round only'], { on: 7, now: ['7@only'], wait: '@permission' }, GREEN);
    return { s: s, dy: 6 };
  };

  // step 9: puzzles or tasks
  S[9] = function () {
    var A = 96, W = 440, s = '', sq = function (x, y, n, m, z, c, o) { return t.gr(x, y, 1, m, z, function (r, i) { return i < n ? c : '#DDE3EE'; }, o); };
    s += t.person(ZOE, 640, 206, 1.3, { on: 0, now: ['1@zoe'] }, {}, 'Zoe');
    s += hole(A, 112, W, 130) + t.answer(A + 22, 130, ['Puzzles are dead.'], { on: 2, now: ['2@dead'], wait: '@puzzles' }) + hole(744, 112, W, 130) + t.answer(766, 130, ['It is all puzzles.'], { on: 3, now: ['3@puzzles'], wait: '@nothing' });
    s += t.txt(A + 24, 222, 'Wrong', { on: 4, wait: '@wrong' }, { s: t.BADT }) + t.no(A + W - 40, 176, { on: 4, wait: '@wrong' }) + t.txt(768, 222, 'Wrong', { on: 4, wait: '@wrong' }, { s: t.BADT }) + t.no(744 + W - 40, 176, { on: 4, wait: '@wrong' });
    s += t.paper(A, 296, 526, 230, 'Google', '#5E9698', { on: 0, now: ['5@company', '7@google'] }) + sq(A + 26, 376, 0, 9, 52, '#7FA3A0', { on: 0 }) + sq(A + 26, 376, 7, 9, 52, '#7FA3A0', { on: 7, wait: '@seven' }) + t.bt(A + 26, 474, '7 of 9: algorithms', { on: 7, now: ['7@algorithms'], wait: '@algorithms' });
    s += t.paper(658, 296, 526, 230, 'Stripe', '#A394B8', { on: 0, now: ['5@company', '8@stripe'] }) + sq(684, 379, 0, 10, 47, '#A394B8', { on: 0 }) + sq(684, 379, 10, 10, 47, '#A394B8', { on: 8, wait: '@ten' }) + t.bt(684, 474, '10 of 10: practical tasks', { on: 8, now: ['8@practical'], wait: '@practical' });
    s += hole(96, 548, 1088, 54) + t.txt(120, 583, '74 interviews, reported by candidates', { on: 6, wait: '@seventy' }) + t.txt(1160, 583, 'No date: a rough picture', { on: 9, wait: '@date' }, { a: 'end', s: t.BADT });
    return { s: s, dy: 6 };
  };
})();
