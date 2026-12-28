/* Steps 2 to 4, 6 to 15: the evenings, the dinner (one time), what stands for what, the script, the proof, the order, the AI interviewer and its scores, the simulation, the report, the fake customers, the choice, dos and don'ts */
(function () {
  var k = KIT, S = k.S, V = k.bk, W4 = k.w14, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes };
  var bar = function (x, y, W, name, val, f, c, op, nw) { nw = nw || 300; return part(text(x, y + 28, name, B) + '<rect x="' + (x + nw) + '" y="' + y + '" width="' + (W - nw) + '" height="42" rx="11" fill="#EDF1F8"/><rect class="hl" x="' + (x + nw - 5) + '" y="' + (y - 5) + '" width="' + (W - nw + 10) + '" height="52" rx="14"/><rect x="' + (x + nw) + '" y="' + y + '" width="' + (W - nw) * f + '" height="42" rx="11" fill="' + c + '"/>' + text(x + W + 20, y + 29, val, B), KP(op)); };
  t.bar = bar;

  S[2] = function () {
    var s = '', X = 330, E = [['Monday', 'A system', '@monday', '@system'], ['Tuesday', 'Code', '@tuesday', '@code'], ['Wednesday', 'The project', '@wednesday', '@project']];
    s += w.who('Zoe', 190, 330, 1.8, { on: 0, now: ['1@zoe'] });
    s += w.paper(X, 112, 854, 206, 'One evening, one skill', '#8DA3C4', { on: 1, now: [], wait: '@wants' }) + E.map(function (q, i) { var x = X + 24 + i * 274; return w.txt(x + 129, 205, q[0], { on: 1, now: [], wait: '@wants' }, { a: 'middle', c: 'k' }) + w.block(x, 222, 258, 76, q[1], BLUE[0], BLUE[1], { on: 2, now: ['2' + q[3]], wait: q[2] }); }).join('');
    s += k.duo(X, 346, 415, 'A drill', 'It trains one skill', { on: 3, now: ['3@drill'], wait: '@trains' }, '#8DA3C4') + k.duo(X + 439, 346, 415, 'Not tested', 'The next round, and the clock', { on: 4, now: ['4@round', '4@clock'], wait: '@shows' }, CLAY, 0, { on: 4, wait: '@round' });
    s += w.block(X, 466, 854, 76, 'A mock: all rounds, real times, scores', OK[0], OK[1], { on: 5, now: ['5@mock', '5@full', '5@scores'], wait: '@mock' });
    return { s: s, dy: 2 };
  };

  // step 3: the dinner
  S[3] = function () {
    var g = { x: 372, y: 404, f: 1.52 }, C = 53, on = function (name, u, z, op) { var p = V.at(g, u, C, 33.4); return part('<g filter="url(#blank)">' + k.draw(name, p[0], p[1], g.f * z, {}) + '</g>' + k.draw(name, p[0], p[1], g.f * z, {}), KP(op)); };
    // the food on the counter of the kitchen: the full dinner of the rehearsal
    var s = V.room('HomeKitchen', g, 104, 66, o(0)) + on('SoupHot', -87, .38, { on: 2, wait: '@cooks', off: '3@cold' }) + on('SoupOff', -87, .38, { on: 3, wait: '@cold' }) + on('CakeZ', -63, .34, { on: 2, wait: '@cooks+300' }) + on('FishWhole', 6, .44, { on: 2, wait: '@cooks+150', off: '3@cuts' }) + on('FishCut', 6, .44, { on: 3, wait: '@cuts' });
    s += V.who('Zoe', g, -20, -26, o(0, 0, ['1@zoe'], '2@cooks')) + V.who('Zoe', g, 8, 22, o(2, '@cooks', ['3@cuts']), { pose: 'work' }) + w.tag('Zoe', 372, 608, o(0, 0, ['1@zoe', '4@she']));
    s += w.paper(700, 112, 484, 200, 'Each on its own day', '#93AB90', { on: 1, now: [], wait: '@kitchen' }) + [['SoupHot', '@soup', 790, 1], ['FishWhole', '@fish', 942, 1], ['CakeZ', '@cake', 1094, 1.1]].map(function (q) { return W4.th(q[2], 250, q[3], q[0], o(1, q[1], ['1' + q[1]])); }).join('');
    s += w.paper(700, 336, 484, 220, ' ', '#CDB88E', { on: 2, now: ['2@saturday'], wait: 0 }) + w.txt(726, 379, 'Saturday, the guests: all three', { on: 2, off: '2@once' }, B) + w.txt(726, 379, 'Once before: the full dinner', { on: 2, wait: '@once+280' }, B) + W4.th(790, 474, 1, 'SoupHot', { on: 2, off: '3@cold', now: [], wait: '@three' }) + W4.th(790, 474, 1, 'SoupOff', { on: 3, now: ['3@soup'], wait: '@cold' }) + W4.th(942, 474, 1, 'FishWhole', { on: 2, off: '3@cuts', now: [], wait: '@three' }) + W4.th(942, 474, 1, 'FishCut', { on: 3, now: ['3@fish'], wait: '@cuts' }) + W4.th(1094, 474, 1.1, 'CakeZ', { on: 2, now: [], wait: '@three' });
    s += w.txt(790, 540, 'cold', { on: 3, now: ['3@cold'], wait: '@cold' }, { a: 'middle', s: w.BAD.s }) + '';
    // her notebook, with the one line in it
    s += part('<rect class="hl" x="694" y="566" width="496" height="82" rx="14"/><rect x="700" y="572" width="484" height="70" rx="10" fill="#5F7CA8"/><rect x="716" y="576" width="462" height="62" rx="6" fill="#FFFDF8"/><path d="M760,620 H1160" stroke="#C9D3E4" stroke-width="1.6"/><path d="M748,580 V634" stroke="#E3A79A" stroke-width="1.6"/>' + [588, 607, 626].map(function (y) { return '<circle cx="732" cy="' + y + '" r="4" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.4"/>'; }).join(''), KP({ on: 4, now: ['4@last'], wait: '@writes' })) + w.txt(766, 613, 'Cook the soup last', { on: 4, now: [], wait: '@line' }, B);
    return { s: s };
  };

  S[4] = function () {
    var s = '', Q = [['One dish', 'Soup, or fish, or cake', 'A drill', 'One skill', 1, '@dish', '@drill'], ['The full dinner', 'All dishes, one evening', 'The mock', 'All rounds, one after the other', 1, '@dinner', '@mock'], ['The kitchen timer', 'It rings', 'A script', 'It ends each round', 2, '@timer', '@script'], ['The notebook', 'Cook the soup last', 'The log file', 'Her scores', 3, '@notebook', '@log']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, '#8DA3C4') + (i > 1 ? part(k.known(i === 2 ? 'source' : 'log', 1104, y + 47, 52), KP({ on: q[4], wait: q[6] })) : ''); });
    s += w.block(150, 556, 490, 66, 'You notice a cold soup', SAND[0], SAND[1], { on: 4, now: ['4@soup'], wait: '@soup' }) + w.block(656, 556, 490, 66, 'A weak answer feels fine: score it', BAD[0], BAD[1], { on: 4, now: ['4@answer', '5@scores'], wait: '@answer' });
    return { s: s, dy: 0 };
  };

  // the prompt waits in the sentence before the typing: it stands there alone, and the typed line leaves its own prompt out
  var waits = function (x, y, line, o) { var p = '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> '; if (line.indexOf(p) < 0) throw new Error('no prompt in this line'); return line.replace(p, '') + part('<text class="mono term" xml:space="preserve" x="' + (x + 12) + '" y="' + (y + 7) + '">' + p + '</text>', { on: o.on, wait: o.wait, cls: 'code dark' }); };
  S[6] = function () {
    k.dir = 'interview';
    var s = '', X = 96, W = 720, ln = function (i, q, op) { return w.cmd(X + 14, 196 + i * 40, W - 28, q, op); };
    s += w.term(X, 112, W, 270, 'Terminal', { on: 1, now: ['1@script'], wait: '@small' }) + waits(X + 14, 196, w.typ('ty6', X + 14, 196, W - 28, '$ uv run python mock.py --plan', { on: 2, now: ['2@plan'], wait: 0 }, 300, 45), { on: 1, wait: '@small' }) + ln(1, 'screen: 5 min, Why AI 2, Why us 1.5, ...', { on: 2, now: ['2@rounds'], wait: '@shows' }) + ln(2, 'design: 45 min, Clarify 6, Frame 4, ...', { on: 2, now: ['2@rounds'], wait: L(2, '@shows') + 160 }) + ln(3, 'coding: 30 min, Read 3, Test first 5, ...', { on: 2, now: ['2@rounds'], wait: L(2, '@shows') + 320 }) + ln(4, 'story: 10 min, Story 2, Probe 2, ...', { on: 2, now: ['2@rounds'], wait: L(2, '@shows') + 480 });
    s += w.who('Zoe', 1000, 300, 1.7, { on: 0, now: ['1@zoe'] });
    s += k.duo(X, 414, 346, 'A new task', 'One that she did not have', { on: 3, now: ['3@picks', '3@task'], wait: '@picks' }, '#8DA3C4', 0, { on: 3, wait: '@task' }) + k.duo(467, 414, 346, 'A voice', 'It says each new part', { on: 4, now: ['4@speaks'], wait: '@speaks' }, '#84749B', 0, { on: 4, wait: '@part' }) + k.duo(838, 414, 346, 'A stop', 'It asks for her scores', { on: 5, now: ['5@stops', '5@scores'], wait: '@end' }, '#7FA487', 0, { on: 5, wait: '@stops' });
    s += part(k.small(X, 548, 'Real output of the script, cut at the right side'), KP({ on: 2, wait: '@shows' }));
    return k.typed({ s: s, dy: 2 }, 5);
  };

  S[7] = function () {
    var s = '', X = 96, W = 1088, ln = function (i, q, op) { return w.cmd(X + 14, 194 + i * 38, W - 28, q, op); }, P = ['breakdown        3  two paths: one live, one for documents', 'reliability      2  no plan for an AI service that is down', 'evals            1  not said', 'security         3  filter on the customer before the search', 'cost and latency 1  no number'];
    s += w.term(X, 112, W, 300, 'The design round: 1 to 4 points for each subject', { on: 1, now: [], wait: 0 }) + ln(0, 'Score the design round BEFORE you read any model answer.', { on: 1, now: ['1@not'], wait: '@clock' }) + P.map(function (q, i) { return ln(i + 1, q, { on: 2, now: i === 1 ? ['2@failures', '5@failures'] : i === 2 ? ['2@tests'] : i === 3 ? ['2@security'] : i === 4 ? ['2@cost'] : [], wait: [0, '@failures', '@tests', '@security', '@cost'][i] }); }).join('');
    s += k.duo(X, 440, 532, 'Zoe: my design was good', 'A feeling, not a score', { on: 1, off: 2, now: ['1@thinks'], wait: '@thinks' }, CLAY, 0, { on: 1, off: 2, wait: '@not' });
    s += k.duo(X, 440, 346, 'A number', '1: not said, 4: complete', { on: 2, now: ['2@points', '3@one'], wait: '@points' }, '#8DA3C4') + k.duo(467, 440, 346, 'One line of proof', 'What did I say, or not?', { on: 4, now: ['4@line', '4@proof'], wait: '@line' }, '#7FA487') + k.duo(838, 440, 346, 'Like a bug report', 'One exact line helps', { on: 6, now: ['6@bug', '6@exact'], wait: '@bug' }, '#84749B', 0, { on: 6, wait: '@exact' });
    s += part(k.small(X, 574, 'Example scores'), KP({ on: 2, wait: '@points' }));
    return { s: s, dy: 2 };
  };

  S[8] = function () {
    var s = '', row = function (y, A, n, c, op) { return A.map(function (q, i) { return k.duo(146 + i * 345, y, 298, q[0], q[1], op(i), c[i]) + (i < 2 ? w.ar('M' + (454 + i * 345) + ',' + (y + 47) + ' H' + (470 + i * 345), [482 + i * 345, y + 47], op(i + 1)) : ''); }).join(''); };
    s += w.txt(146, 142, 'The right order', { on: 1, now: [], wait: 0 }, B) + row(166, [['The round', 'On a clock'], ['Your scores', 'With a proof'], ['The solution', 'Open it now']], 0, ['#8DA3C4', '#7FA487', '#7FA487'], function (i) { return { on: 1, now: i === 1 ? ['1@scores', '4@writes'] : i === 2 ? ['1@solution'] : [], wait: [300, '@scores', '@solution'][i] }; });
    s += w.txt(146, 316, 'The wrong order', { on: 2, now: [], wait: 0 }, B) + row(340, [['The round', 'On a clock'], ['The solution', 'All sounds known'], ['Your scores', 'For the text you read']], 0, ['#8DA3C4', CLAY, CLAY], function (i) { return { on: i === 2 ? 3 : 2, now: i === 1 ? ['2@solution', '2@known'] : i === 2 ? ['3@grade'] : [], wait: [0, '@solution', '@grade'][i] }; });
    s += w.block(146, 480, 988, 76, 'Interviewers: first each one alone, then the group', BLUE[0], BLUE[1], { on: 4, now: ['4@interviewers', '4@alone', '4@group'], wait: '@rule' });
    return { s: s, dy: 6 };
  };

  S[9] = function () {
    k.dir = 'interview';
    var s = '', X = 96, W = 1088, ln = function (i, q, op) { return w.cmd(X + 14, 196 + i * 42, W - 28, q, op); };
    s += w.term(X, 112, W, 300, 'The AI interviewer', { on: 1, now: ['1@interviewer'], wait: '@hard' }) + w.typ('ty9', X + 14, 196, W - 28, '$ uv run python interviewer.py design', { on: 1, now: ['1@plays'], wait: '@hard' }, L(1, '@an', 0), 44) + ln(1, 'Interviewer: Design a support assistant for a card bill-pay product ...', { on: 2, now: ['2@task'], wait: '@task' }) + ln(2, '> Start with a vector DB. For scale, Kubernetes. We monitor latency.', { on: 2, now: ['2@answer'], wait: '@types' }) + ln(3, 'Interviewer: What is the estimated cost per conversation ...', { on: 3, now: ['3@question', '4@cost'], wait: '@asks' }) + ln(4, '             when scaling to 1M daily conversations?', { on: 4, now: ['4@million'], wait: 0 });
    s += k.duo(X, 440, 346, 'It asks what is missing', 'One question at a time', { on: 3, now: ['3@missing'], wait: '@short' }, '#8DA3C4') + k.duo(467, 440, 346, 'At home: yes', 'Local, and it costs nothing', { on: 5, now: ['5@laptop', '5@practice'], wait: '@laptop' }, '#7FA487') + k.duo(838, 440, 346, 'In the interview: ask', 'If the company allows it', { on: 6, now: ['6@real', '6@company'], wait: '@real' }, CLAY);
    s += part(k.small(X, 574, 'A real question of a small local model, and a short form of the answer'), KP({ on: 4, wait: 0 }));
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 10: real averages of ten gradings each, on the scale 0 to 5
  S[10] = function () {
    var s = '', X = 96, SX = function (q) { return 372 + q * 152; }, dots = function (A, y, c, op, r) { var seen = {}; return A.map(function (q, i) { var m = seen[q] = (seen[q] || 0) + 1; return part('<circle cx="' + SX(q) + '" cy="' + (y - (m - 1) * 21) + '" r="' + (r || 9) + '" fill="' + c + '" stroke="#fff" stroke-width="1.5"/>', KP({ on: op.on, now: op.now, wait: L(op.on, op.wait) + i * 60 })); }).join(''); };
    s += w.paper(X, 112, 1088, 246, 'Average points, ten tries for each answer', '#8DA3C4', { on: 1, now: [], wait: '@points' });
    s += part([0, 1, 2, 3, 4, 5].map(function (q) { return '<path d="M' + SX(q) + ',186 V322" stroke="' + (q === 1 || q === 4 ? '#8DA3C4' : '#E1E6EF') + '" stroke-width="' + (q === 1 || q === 4 ? 2 : 1.2) + '"/>' + text(SX(q), 346, q, { a: 'middle', c: 'k' }); }).join(''), KP({ on: 1, wait: '@tested' }));
    s += w.txt(122, 226, 'The weak answer', { on: 2, now: ['2@weak'], wait: '@weak' }, B) + w.txt(122, 296, 'The good answer', { on: 2, now: ['2@good', '3@good'], wait: '@good' }, B) + dots([2.0, 2.3, 2.0, 2.2, 2.3, 1.4, 2.7, 1.5, 1.5, 1.8], 228, CLAY, { on: 2, now: ['3@difference'], wait: '@ten' }) + dots([3.7, 4.3, 3.5, 3.3, 3.5, 3.7, 3.0, 4.2, 4.0, 3.8], 298, '#7FA487', { on: 2, now: ['3@difference'], wait: '@ten' });
    s += w.txt(SX(3) + 22, 232, '1.4 to 2.7', { on: 3, now: ['3@difference'], wait: '@difference' }, { s: w.BAD.s }) + w.txt(SX(2) + 22, 302, '3.0 to 4.3', { on: 3, now: ['3@more'], wait: '@more' }, { s: w.G.s });
    s += w.paper(X, 380, 1088, 158, 'The weak answer: points for its test plan', '#CDB88E', { on: 4, now: ['4@nothing'], wait: '@subject' });
    s += w.txt(122, 496, '“We monitor latency.” No word about tests', { on: 4, off: 5, now: [], wait: '@says' });
    s += [2, 3, 3, 1, 1, 1, 1, 1, 0, 1].map(function (q, i) { var c = q === 3 ? BAD : q === 0 ? SAND : BLUE; return w.block(122 + i * 104, 456, 92, 60, String(q), c[0], c[1], { on: 5, now: q === 3 ? ['5@three'] : q === 0 ? ['6@zero'] : q === 1 ? ['5@one'] : [], wait: 100 + i * 90 }); }).join('');
    s += w.block(1050, 272, 118, 46, 'Some: 5', SAND[0], SAND[1], { on: 6, now: ['6@five'], wait: '@five' });
    s += w.block(X, 560, 532, 60, 'The big picture: useful', OK[0], OK[1], { on: 7, now: ['7@picture'], wait: '@trust' }) + w.block(652, 560, 532, 60, 'One single score: check it', BAD[0], BAD[1], { on: 7, now: ['7@single'], wait: '@check' });
    return { s: s, dy: 0 };
  };

  S[11] = function () {
    var s = '', X = 96, W = 940;
    s += k.duo(X, 112, 532, 'One bad score', 'A weak point, or a bad night?', { on: 1, now: ['1@bad', '1@weak'], wait: '@first' }, CLAY, 0, { on: 1, wait: '@weak' }) + k.duo(652, 112, 532, 'About 20% did equally well each time', 'Many interviews, one platform', { on: 2, now: ['3@twenty', '3@equally'], wait: '@platform' }, '#84749B');
    s += w.paper(X, 236, 1088, 306, 'Does the lowest score name the real weak point?', '#8DA3C4', { on: 4, now: [], wait: '@simulation' });
    // the invented person: seven subjects, one of them is really weak
    s += w.txt(X + 26, 330, 'Seven subjects, and their real points', { on: 4, off: '5@lowest', now: [], wait: '@gave' }, B) + [3, 3, 3, 2, 3, 3, 3].map(function (q, i) { return w.block(X + 26 + i * 104, 356, 92, 60, String(q), q === 2 ? BAD[0] : BLUE[0], q === 2 ? BAD[1] : BLUE[1], { on: 4, off: '5@lowest', now: q === 2 ? ['4@weak'] : [], wait: L(4, '@gave') + 100 + i * 80 }); }).join('') + w.txt(X + 780, 394, '+ the luck of each day', { on: 4, off: '5@lowest', now: ['4@days'], wait: '@days' }, B);
    s += [['After 1 mock', 30, 5, '@thirty', CLAY], ['After 3 mocks', 65, 6, '@sixty', '#8DA3C4'], ['After 5 mocks', 81, 6, '@eighty', '#7FA487']].map(function (q, i) { return bar(X + 26, 314 + i * 62, W, q[0], q[1] + '%', q[1] / 100, q[4], { on: q[2], now: i === 0 ? ['5@thirty'] : i === 2 ? ['6@eighty'] : ['6@sixty'], wait: q[3] }, 230); }).join('');
    s += part(k.small(X + 26, 526, 'A simulation: we chose how much luck is in it. The code is on the page'), KP({ on: 4, wait: '@simulation' })) + w.block(X, 562, 1088, 60, 'The proof helps after the first mock: no word about tests', OK[0], OK[1], { on: 7, now: ['7@proof', '7@tests'], wait: '@proof' });
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    k.dir = 'interview';
    var s = '', X = 96, W = 640, C = k.tokd, ln = function (i, q, op) { return w.cmd(X + 14, 196 + i * 42, W - 28, q, op); };
    // sentence 1: the log file, one line for each mock
    s += w.ide(X, 112, W, 214, 'mock_log.jsonl', { on: 1, off: '2@script', now: ['1@log'], wait: '@writes' }, 'the log of Zoe') + [1, 2, 3].map(function (q, i) { return w.src(X + 12, 196 + i * 44, W - 24, q, '{' + C.s('"scores"') + ': {...}, ' + C.s('"evidence"') + ': {...}}' + C.c('  mock ' + q), { on: 1, off: '2@script', now: [], wait: L(1, '@writes') + 350 + i * 420 }); }).join('');
    s += w.term(X, 112, W, 344, 'Terminal', { on: 2, now: [], wait: '@script' }) + ln(0, '$ uv run python mock.py --report', { on: 2, now: ['2@script'], wait: '@script' }) + [[no('1.7') + '  design: evals  (3 mock(s))', ['2@lowest', '3@tests']], ['2.7  design: reliability  (3 mock(s))', []], ['2.7  design: security  (3 mock(s))', []], ['...', []]].map(function (q, i) { return ln(i + 1, q[0], { on: 2, now: q[1], wait: L(2, '@averages') + i * 160 }); }).join('') + ln(5, 'Weakest: design: evals.', { on: 3, now: ['3@same'], wait: '@proofs' });
    s += w.paper(764, 112, 420, 344, 'This week', '#CDB88E', { on: 4, now: ['4@plan'], wait: '@plan' }) + [['Say how I test', '@subject'], ['Failures: a plan B', '@two'], ['Security: the filter', '@two+300']].map(function (q, i) { return k.num(804, 218 + i * 60, i + 1, { on: 4, wait: q[1] }) + w.txt(834, 226 + i * 60, q[0], { on: 4, now: i ? [] : ['4@subject'], wait: q[1] }, B); }).join('') + w.txt(790, 406, 'With drills', { on: 5, now: ['5@drills'], wait: '@drills' });
    s += w.block(X, 484, 640, 72, 'Example scores of three mocks', '#F3F5F9', '#C5CEDD', { on: 2, now: [], wait: '@averages' }) + w.block(764, 484, 420, 72, 'Next mock: a new task', OK[0], OK[1], { on: 5, now: ['5@books', '5@new'], wait: '@books' });
    return { s: s, dy: 2 };
  };

  // step 13: 200 squares: 121 promises, 42 to a person, 37 fine
  S[13] = function () {
    k.dir = 'interview';
    var s = '', X = 96, W = 1088, sq = function (x, y, f) { var q = '', i; for (i = 0; i < 200; i++) q += '<rect x="' + (x + (i % 25) * 19.6) + '" y="' + (y + Math.floor(i / 25) * 19.6) + '" width="16" height="16" rx="4" fill="' + f(i) + '"/>'; return q; };
    s += k.duo(X, 112, 532, 'You', 'A mock before the interview', { on: 1, off: 2, now: [], wait: '@idea' }, '#8DA3C4') + k.duo(652, 112, 532, 'Your AI app', 'A rehearsal before real customers', { on: 1, off: 2, now: ['1@rehearsal'], wait: '@app' }, '#7FA487');
    s += w.term(X, 112, W, 96, 'Terminal', { on: 2, now: [], wait: '@example' }) + w.typ('ty13', X + 14, 186, W - 28, '$ uv run python sim_users.py', { on: 2, now: ['2@programs'], wait: '@example' }, L(2, '@customers', 0), 45);
    s += w.paper(X, 232, 532, 266, 'Before the repair', CLAY, { on: 2, now: [], wait: '@hundred' }) + part(sq(X + 24, 316, function () { return '#C9D5EA'; }), KP({ on: 2, off: '3@promises', wait: '@hundred' })) + part(sq(X + 24, 316, function (i) { return i < 121 ? '#C9705C' : i < 163 ? '#7D9BD0' : '#C9D5EA'; }), KP({ on: 3, wait: '@promises' }));
    s += w.paper(652, 232, 532, 266, 'After the repair', '#7FA487', { on: 4, now: [], wait: '@repair' }) + part(sq(676, 316, function (i) { return i < 163 ? '#7D9BD0' : '#C9D5EA'; }), KP({ on: 4, wait: '@repair' }));
    s += w.block(X, 522, 532, 72, '121 get a false promise', BAD[0], BAD[1], { on: 3, now: ['3@twenty'], wait: '@twenty' }) + w.block(652, 522, 532, 72, '0 false promises, 163 to a person', OK[0], OK[1], { on: 5, now: ['5@zero'], wait: '@zero' });
    return k.typed({ s: s, dy: 2 }, 5);
  };

  S[14] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 242, 368], P = [['Is one skill weak?', 'And you know which one', 'A drill', 'A mock takes too long for this', 2, '@skill', '@drill', '#8DA3C4'], ['Is each skill good on its own?', 'But never all in a row', 'A full mock', 'Look between the rounds', 3, '@good', '@mock', '#7FA487'], ['Is the interview tomorrow?', 'One bad score makes you nervous', 'No mock', 'Read your notes, and sleep', 4, '@tomorrow', '@no', '#84749B']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: 200 + i * 240 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4] + r[5]], wait: 500 + i * 420 }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[7]); });
    s += w.block(96, 506, 1088, 72, 'The evening before: notes and sleep', OK[0], OK[1], { on: 5, now: ['5@notes', '5@sleep'], wait: '@notes' });
    return { s: s, dy: 2 };
  };

  S[15] = function () {
    return { s: k.dos([
      ['Let a clock end each round', 'The real day does the same', 2, '@clock', '@real'],
      ['One line of proof for each score', 'It tells you what to repair', 3, '@write', '@tells'],
      ['Keep all scores in one log', 'Only there you see a pattern', 4, '@keep', '@only'],
      ['Take a new task each time', 'An old one tests your memory', 5, '@take', '@old']], [
      ['Read the solution first', 'Else you grade the solution', 6, '@read', '@else'],
      ['Judge yourself on one mock', 'It can be a bad day', 7, '@judge', '@bad'],
      ['Trust the scores of an AI blindly', 'Look at the proof', 8, '@trust', '@look'],
      ['Use an AI in a real round', 'Unless the company allows it', 9, '@use', '@unless']]), dy: 2 };
  };
})();
