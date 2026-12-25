/* Steps 10 to 20: the order of the work, the baseline, three jobs, adapters, a merge, the places, the vendor score, the rules, the task. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', X = 96, W = 1088, JOBS = ['Labels', 'Receipts', 'Replies'], JC = ['#8DA3C4', '#93AB90', '#A394B8'];
  // a small file of an adapter: a thin bar with a notch
  var chip = function (x, y, w, c, t, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="70" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="56" rx="9" fill="#fff" stroke="' + c + '" stroke-width="2.4"/><rect x="' + x + '" y="' + y + '" width="14" height="56" rx="5" fill="' + c + '"/>' + text(x + 32, y + 36, t), KP(o)); };

  S[10] = function () {
    var s = '', w = 236, Y = 150, x = function (i) { return X + i * 284; }, T = [['1  Test', ['messages with', 'the right label'], 2, '@messages', ['2@messages', '3@test']], ['2  Prompt', ['improve it as far', 'as it goes'], 4, '@improves', ['4@prompt']], ['3  Documents', ['if the bot', 'needs facts'], 5, '@facts', ['5@documents']], ['4  Baseline', ['the score of the', 'simplest way'], 6, '@measures', ['6@baseline', '7@baseline']]];
    s += T.map(function (q, i) { return z.paper(x(i), Y, w, 190, q[0], [NAVY, TEAL, VIO, GREEN][i], { on: 0, now: q[4] }) + z.txt(x(i) + 24, Y + 104, q[1], { on: q[2], wait: q[3] }) + (i ? z.ar('M' + (x(i) - 42) + ',' + (Y + 95) + ' H' + (x(i) - 18), [x(i) - 6, Y + 95], { on: q[2], wait: q[3] }) : ''); }).join('');
    s += z.sheet(X, 400, W, 210, { on: 0, now: ['3@without', '6@score'] }) + z.txt(X + 26, 446, 'Did a training help?', { on: 0 }, B) + z.txt(X + 26, 506, 'Without a test', { on: 3, wait: '@without' }) + z.txt(X + 250, 506, 'nobody can tell', { on: 3, wait: '@cannot' }, { s: NO }) + z.txt(X + 26, 566, 'With a test', { on: 6, wait: '@measures' }) + z.txt(X + 250, 566, 'compare two scores', { on: 6, wait: '@score' }, { s: OK });
    s += z.rtag('Olivia does not train yet', X + W - 26, 506, { on: 1, now: ['1@train'], off: 7, wait: '@not' }) + z.rtag('The simplest approach that works', X + W - 26, 506, { on: 7, now: ['7@simplest'], wait: '@simplest' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', g = 47;
    s += z.sheet(X, 112, 620, 330, { on: 0, now: ['2@correctly'] }) + z.txt(X + 26, 158, '48 test messages, the local model', { on: 0 }, B) + k.cells(X + 52, 206, 48, 12, function () { return 'off'; }, { on: 0, step: 0 }, 38, g) + k.cells(X + 52, 206, 40, 12, function () { return 'ok'; }, { on: 2, wait: '@forty', step: 25 }, 38, g) + k.cells(X + 52 + 4 * g, 206 + 3 * g, 8, 12, function () { return 'bad'; }, { on: 2, wait: L(2, '@forty') + 1200, step: 25 }, 38, g);
    s += z.txt(X + 26, 416, '40 right, 8 wrong', { on: 2, wait: '@correctly' });
    s += z.paper(748, 112, 436, 200, 'The baseline', GREEN, { on: 0, now: ['3@percent'] }) + part('<text x="966" y="262" text-anchor="middle" style="font-size:72px;font-weight:650;fill:#4C7A57">83%</text>', KP({ on: 3, wait: '@eighty' })) + z.note(966, 296, 'Your number can be different', { on: 3, wait: '@different' }, 'middle');
    s += z.tile(748, 342, 436, 100, 'model', 'A training must beat it', ['only for a clear gap'], { on: 4, now: ['4@gap'], wait: '@trains' });
    s += z.sheet(X, 474, W, 140, { on: 0, now: ['5@model', '5@again'] }) + z.chain(X + 26, 520, [['Base model', { on: 0 }], ['The vendor stops it', { on: 5, now: ['5@retires'], wait: '@retires' }], ['Train again', { on: 5, now: ['5@again'], wait: '@train' }]]) + z.txt(X + 26, 588, 'First the test and the baseline, then the training', { on: 6, wait: '@build' }, B);
    return { s: s };
  };

  S[12] = function () {
    var s = '', w = 318, y = function (i) { return 112 + i * 114; };
    s += [['1  Label messages', 'Stop my water payment.', '2@label'], ['2  Read receipts', 'shop, date, amount', '2@read'], ['3  Write replies', 'in the company style', '2@write']].map(function (q, i) { return z.tile(X, y(i), w, 104, '', q[0], [q[1]], { on: 0, now: i ? [q[2]] : [q[2], '1@three'] }) + z.push(X + w + 16, y(i) + 52, 106, 16, JC[i], { on: 4, now: [], wait: L(4, '@pull') + i * 150 }); }).join('');
    s += z.win(556, 112, 300, 332, 'One model', 'model', { on: 0, now: ['3@model'] }) + z.net(706, 290, 1.1, 'n12', { on: 0 }, 0) + z.txt(706, 420, 'learns all three jobs', { on: 3, wait: '@all' }, { a: 'middle' });
    s += z.sheet(884, 112, 300, 332, { on: 4, now: ['4@pull'] }) + z.txt(910, 158, 'The jobs pull', { on: 4, wait: '@jobs' }, B) + JOBS.map(function (t, i) { var yy = 214 + i * 74, d = [90, -60, 40][i]; return z.txt(910, yy, t, { on: 4, wait: '@pull' }) + part('<path d="M1100,' + (yy - 22) + ' v30" stroke="#C3CAD8" stroke-width="2"/>', KP({ on: 4, wait: '@pull' })) + z.ar('M1100,' + (yy - 7) + ' H' + (1100 + d * .62 - Math.sign(d) * 12), [1100 + d * .62, yy - 7], { on: 4, wait: L(4, '@pull') + 200 + i * 140 }, NAVY, d < 0 ? { a: 180 } : {}); }).join('');
    s += z.sheet(X, 486, W, 126, { on: 0, now: ['4@change'] }) + z.txt(X + 26, 560, 'Change one job', { on: 0 }, B) + z.ar('M330,552 H396', [408, 552], { on: 4, wait: '@change' }, RED) + z.tags(428, 552, JOBS.map(function (t, i) { return ['Train ' + t.toLowerCase() + ' again', { on: 4, now: ['4@run'], wait: L(4, '@new') + i * 160 }]; }));
    return { s: s };
  };

  S[13] = function () {
    var s = '', w = 330, x = function (i) { return X + 26 + i * 353; };
    s += z.sheet(X, 112, W, 366, { on: 0, now: [] }) + JOBS.map(function (t, i) { return chip(x(i), 146, w, JC[i], 'Adapter: ' + t.toLowerCase(), { on: 1, now: i === 1 ? ['1@adapter', '4@one'] : ['1@adapter', '4@two'], wait: L(1, '@adapter') + i * 200 }) + z.ar('M' + (x(i) + w / 2) + ',214 V262', [x(i) + w / 2, 274], { on: 3, wait: '@share' }, NAVY, { a: 90 }) + z.txt(x(i) + 32, 244, '', { on: 1 }); }).join('');
    s += part('<rect class="hl" x="' + (X + 19) + '" y="279" width="' + (W - 38) + '" height="176" rx="15"/><rect x="' + (X + 26) + '" y="286" width="' + (W - 52) + '" height="162" rx="12" fill="#EDF1F8" stroke="' + BLUE + '" stroke-width="1.8"/>', KP({ on: 0, now: ['2@base', '3@base'] })) + z.net(X + 160, 366, .85, 'n13', { on: 0 }, 0) + z.txt(X + 290, 356, 'One base model', { on: 0 }, B) + z.txt(X + 290, 398, 'It does not change', { on: 2, wait: '@change' }) + z.rtag('shared by all three', X + W - 56, 366, { on: 3, now: ['3@three'], wait: '@three' });
    s += z.tags(X, 552, [['An adapter: a small file of extra numbers', { on: 2, now: ['2@file', '2@numbers'], wait: '@small' }], ['Change one, keep the other two', { on: 4, now: ['4@change'], wait: '@change' }]]);
    return { s: s };
  };

  S[14] = function () {
    var s = '', y = function (i) { return 112 + i * 110; };
    s += ['Model for labels', 'Model for receipts'].map(function (t, i) { return z.tile(X, 126 + i * 128, 320, 108, 'model', t, ['after its own training'], { on: 0, now: ['2@several'] }) + z.ar(i ? 'M428,308 H476 V262 H512' : 'M428,180 H476 V218 H512', [524, i ? 262 : 218], { on: 2, wait: '@combines' }); }).join('');
    s += z.win(536, 126, 260, 236, 'A merge', 'model', { on: 0, now: ['1@merge', '2@one'] }) + z.net(666, 250, .85, 'n14', { on: 2, wait: '@one' }, 0) + z.txt(666, 338, 'no extra training', { on: 2, wait: '@extra' }, { a: 'middle' });
    s += z.paper(828, 126, 356, 236, 'The error on one job', RED, { on: 0, now: ['3@worse'] }) + z.row(828, 230, 356, 'Its own model', '0.000', { on: 3, wait: '@merged' }, OK) + z.row(828, 284, 356, 'The merge', '0.080', { on: 3, now: ['3@worse'], wait: '@worse' }, NO) + z.note(852, 338, 'A toy test with two models', { on: 3, wait: '@worse' });
    s += z.sheet(X, 416, W, 196, { on: 4, now: ['4@adapters'] }) + z.txt(X + 26, 464, 'For a payments team', { on: 4, wait: '@payments' }, B) + JOBS.map(function (t, i) { return chip(X + 26 + i * 353, 494, 330, JC[i], 'Adapter: ' + t.toLowerCase(), { on: 4, now: ['4@adapters'], wait: L(4, '@separate') + i * 150 }); }).join('') + z.rtag('often the easiest to run', X + W - 26, 452, { on: 4, now: ['4@easiest'], wait: '@easiest' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', Y = 270;
    s += z.sheet(X, 112, W, 320, { on: 0 }) + z.txt(X + 26, 158, 'Training on the platform of OpenAI', { on: 0 }, B) + part('<path d="M' + (X + 50) + ',' + Y + ' H' + (X + W - 50) + '" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>', KP({ on: 0 }));
    s += [['May 2026', 'no new customers', 150, 0, 0, []], ['December 15, 2026', 'closed for all', 520, 2, '@december', ['2@shut', '2@all']], ['January 14, 2027', 'their models stop', 880, 3, '@models', ['3@stop']]].map(function (q, i) { return part('<rect class="hl" x="' + (X + q[2] - 130) + '" y="196" width="280" height="190" rx="14"/><circle cx="' + (X + q[2]) + '" cy="' + Y + '" r="14" fill="' + (i ? RED : '#fff') + '" stroke="' + (i ? RED : BLUE) + '" stroke-width="4"/>' + text(X + q[2] + 10, Y - 34, q[0], { a: 'middle', s: B.s }) + text(X + q[2] + 10, Y + 58, q[1], { a: 'middle', s: i ? NO : '' }) + (i === 2 ? text(X + q[2] + 10, Y + 94, 'with their base models', { a: 'middle' }) : ''), KP({ on: q[3], now: q[5], wait: q[4] })); }).join('');
    s += z.tile(X, 476, 526, 136, 'serve', 'Hosted training', ['The vendor can close it'], { on: 0, now: ['2@tuning'] }) + z.tile(658, 476, 526, 136, 'model', 'Open models', ['You have the weights, so you can train'], { on: 0, now: ['4@open'] });
    return { s: s };
  };

  S[16] = function () {
    var s = '', Z = 560, w = 624;
    s += z.atDesk('Olivia', 290, 340, 2.3, { on: 0, now: ['1@olivia'] }) + z.tag('Olivia', 290, 484, { on: 0, now: ['1@olivia'] });
    s += [['model', 'Her own Mac', 'free, with a small model', 1, '@mac', ['1@mac', '3@mac']], ['serve', 'A rented GPU', 'a computer of another company', 2, '@rent', ['2@gpu']], ['code', 'A hosted service', 'you send the examples', 2, '@hosted', ['2@service', '4@service']]].map(function (q, i) { return z.tile(Z, 112 + i * 124, w, 108, q[0], q[1], [q[2]], { on: q[3], now: q[5], wait: q[4] }); }).join('') + z.rtag('in this course', Z + w - 20, 146, { on: 3, now: ['3@train'], wait: '@course' });
    s += z.sheet(X, 530, W, 92, { on: 4, now: ['4@withdraw', '5@stay'] }) + z.txt(X + 26, 584, 'A service: can go away', { on: 4, wait: '@withdraw' }, { s: NO }) + z.txt(X + 464, 584, 'Your adapter and the open model: stay with you', { on: 5, wait: '@adapter' }, { s: OK });
    return { s: s };
  };

  S[17] = function () {
    var s = '', w = 470, Z = 600, V = 584;
    s += z.paper(X, 112, w, 262, 'The post of a vendor', VIO, { on: 0, now: ['1@vendor', '2@claims'] }) + z.txt(X + 24, 206, 'Banking questions, 77 kinds', { on: 0 }) + z.row(X, 268, w, 'Small trained model', '88.8%', { on: 2, now: ['2@eighty'], wait: '@eighty' }) + z.row(X, 324, w, 'GPT-5.4', '82.5%', { on: 3, now: ['3@large'], wait: '@large' });
    s += z.net(X + 235, 490, 1.05, 'n17', { on: 0, now: ['1@model'] }, 0) + z.tag('The small model', X + 235, 598, { on: 0, now: ['1@model'] });
    s += [['1', 'Who gave the scores?', 5, '@who', 'A second model, no person', 6, '@second', '6@graded'], ['2', 'Did the test stay out of the training?', 7, '@did', 'The post is not clear', 8, '@post', '8@clear']].map(function (q, i) { var y = 112 + i * 256; return z.sheet(Z, y, V, 230, { on: i ? 7 : 4, now: [q[2], q[7]] }) + part('<circle cx="' + (Z + 50) + '" cy="' + (y + 62) + '" r="26" fill="#DCE5F4" stroke="' + BLUE + '" stroke-width="1.8"/>' + text(Z + 50, y + 70, q[0], { a: 'middle', s: B.s }), KP({ on: i ? 7 : 4 })) + z.txt(Z + 94, y + 70, q[1], { on: q[2], wait: q[3] }, B) + z.txt(Z + 94, y + 150, q[4], { on: q[5], wait: q[6] }, { s: NO }) + z.badge(Z + 50, y + 142, 0, { on: q[5], wait: q[6] }); }).join('');
    return { s: s };
  };

  S[18] = function () {
    var s = '', w = 526, Z = 658, f = function (x, t, c, a, b, o) { return z.paper(x, 112, w, 400, t, c, o); };
    s += f(X, 'The test is in the training', RED, 0, 0, { on: 0, now: ['1@test'] }) + f(Z, 'The test stays out', GREEN, 0, 0, { on: 0, now: ['2@checks'] });
    var set = function (x, inn) { return part('<rect x="' + (x + 26) + '" y="200" width="' + (inn ? 300 : 220) + '" height="150" rx="12" fill="#F6F8FC" stroke="' + BLUE + '" stroke-width="1.6"/>' + text(x + 46, 234, 'Training'), KP({ on: 0 })) + k.cells(x + 62, 270, 10, 5, function () { return 'blue'; }, { on: 0, step: 0 }, 26, 34); };
    s += set(X, 1) + part('<rect x="' + (X + 236) + '" y="256" width="76" height="62" rx="10" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.8"/>' + text(X + 274, 295, 'Test', { a: 'middle' }), KP({ on: 1, wait: '@saw' })) + z.ltag('It shows only memory', X + 26, 432, { on: 1, now: ['1@memory'], wait: '@memory' }) + z.badge(X + w - 50, 432, 0, { on: 1, wait: '@memory' });
    s += set(Z, 0) + part('<rect x="' + (Z + 300) + '" y="200" width="200" height="150" rx="12" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + text(Z + 400, 266, 'Her own', { a: 'middle' }) + text(Z + 400, 300, 'messages', { a: 'middle' }), KP({ on: 2, now: ['2@messages'], wait: '@own' })) + z.ltag('It shows what it can do', Z + 26, 432, { on: 2, now: ['2@keeps'], wait: '@keeps' }) + z.badge(Z + w - 50, 432, 1, { on: 2, wait: '@out' });
    s += z.tags(X, 576, [['Who graded it?', { on: 3, now: ['3@graded'], wait: '@who' }], ['What did the training see?', { on: 3, now: ['3@training'], wait: '@what' }]]);
    return { s: s };
  };

  S[19] = function () {
    var s = '', w = 526, Z = 658;
    s += z.win(X, 112, w, 270, 'The labels', 'chat', { on: 0, now: ['2@labels', '5@habits'] }) + z.net(X + 110, 280, .95, 'n19', { on: 0 }, 0) + z.txt(X + 230, 240, 'Wrong labels', { on: 0 }) + z.txt(X + 230, 290, 'Training repairs them', { on: 2, wait: '@labels' }, B) + z.txt(X + 230, 340, 'a habit', { on: 5, wait: '@habits' }, { s: OK });
    s += z.win(Z, 112, w, 270, 'The late fee', 'chat', { on: 0, now: ['3@fee', '5@facts'] }) + part(k.page(Z + 110, 268, 2.5), KP({ on: 0, now: [] })) + z.txt(Z + 230, 240, 'Invented fee', { on: 0 }) + z.txt(Z + 230, 290, 'A document gives it', { on: 3, wait: '@document' }, B) + z.txt(Z + 230, 340, 'a fact', { on: 5, wait: '@facts' }, { s: OK });
    s += z.sheet(X, 424, W, 190, { on: 4, now: [4] }) + [['Habits: fine-tune. Facts: RAG.', 5, '@fine'], ['A good prompt first. Train for the gap that is left.', 6, '@measure'], ['Keep the test out of the training.', 7, '@keep']].map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (440 + i * 54) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + text(X + 72, 471 + i * 54, q[0]), KP({ on: q[1], now: [q[1]], wait: q[2] })) + z.badge(X + 42, 463 + i * 54, 1, { on: q[1], wait: q[2] }); }).join('');
    return { s: s };
  };

  S[20] = function () {
    var s = '';
    s += z.atDesk('Olivia', 290, 350, 2.4, { on: 0, now: ['1@task'] }) + z.tag('Your turn', 290, 500, { on: 0, now: ['1@task'] });
    s += z.code(560, 112, 624, 'Terminal', [['uv run python w11/baseline.py', 2, ['2@baseline'], '@get']], { on: 0, now: ['2@messages'] }) + z.txt(584, 278, 'Write down your number', { on: 2, wait: '@forty' }, B);
    s += z.sheet(560, 316, 624, 296, { on: 0, now: ['3@decide'] }) + z.txt(586, 362, 'Three requests: which tool?', { on: 0 }, B) + [['Questions on 40 pages of terms', 416], ['Labels for many messages a day', 474], ['Replies, with a new tone each month', 532]].map(function (q, i) { return part('<circle cx="600" cy="' + (q[1] - 8) + '" r="14" fill="#DCE5F4" stroke="' + BLUE + '" stroke-width="1.6"/>' + text(630, q[1], q[0]), KP({ on: 3, wait: L(3, '@three') + i * 160 })); }).join('');
    s += z.tags(X, 566, [['Prompt', { on: 3, now: ['3@prompt'], wait: '@prompt' }], ['RAG', { on: 3, now: ['3@rag'], wait: '@rag' }], ['Fine-tune', { on: 3, now: ['3@tune'], wait: '@fine' }]]);
    return { s: s };
  };
})();
KIT.z.late({"1": ["Two faults"], "5": ["First day: with a list", "After hundreds of letters"], "6": ["The price book"], "8": ["Narrow", "Stable", "Frequent", "A small model"], "9": ["Your data decides the kind"], "10": ["2  Prompt", "3  Documents", "4  Baseline"], "11": ["The baseline"], "14": ["The error on one job"]});
