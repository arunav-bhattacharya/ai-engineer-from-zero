/* Steps 11 to 20: the test with 18 questions, the source that is missing, the versions, the prompt of the framework, the choice. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, tok = k.tok, R = h.R, L = h.L;
  var BOT = [['Her own code', '#5E9698'], ['LangChain', '#8E9F66'], ['LlamaIndex', '#84749B'], ['LlamaIndex', '#C07F6E']];

  S[11] = function () {
    var s = '', w = ['@own', '@langchain', '@two', '@llamaindex'];
    BOT.forEach(function (b, i) { var x = 90 + i * 280; s += h.win(x, 130, 250, 190, b[0], 'chat', { on: i ? 1 : 0, now: i < 2 ? ['1' + w[i]] : [i === 2 ? '2@settings' : '2@defaults'], wait: i ? w[i] : 0 }) + (i > 1 ? h.txt(x + 125, 236, i === 2 ? 'her settings' : 'only defaults', { on: 2, wait: i === 2 ? '@settings' : '@only' }, { a: 'middle', s: B.s }) : h.txt(x + 125, 236, i ? 'four packages' : 'by hand', { on: i ? 1 : 0, wait: i ? w[1] : 0 }, h.MID)) + h.ar([[640, 430], [640, 392], [x + 125, 392], [x + 125, 330]], { on: 3, wait: L(3, '@same') + i * 120 }); });
    s += h.paper(400, 438, 480, 150, '18 questions, one model', NAVY, { on: 3, now: ['3@questions', '3@model'], wait: '@eighteen' }) + h.txt(426, 546, 'Each question has a known answer', { on: 3, wait: '@questions' });
    s += h.tag('Your guess: which one is best?', 640, 626, { on: 5, now: [5], wait: '@which' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 90, u = 30, sc = [16, 15, 15, 17], nm = ['Her own code', 'LangChain', 'LlamaIndex, her settings', 'LlamaIndex, defaults'], co = [129, 70, 72, 0];
    s += h.txt(X, 144, 'Correct answers of 18', { on: 0 }, B) + h.txt(1010, 144, 'Lines of code', { on: 0 }, B);
    sc.forEach(function (v, i) { var y = 172 + i * 76; s += h.txt(X, y + 32, nm[i], { on: 0 }) + h.raw('<rect x="' + (X + 290) + '" y="' + y + '" width="' + 18 * u + '" height="46" rx="8" fill="#EEF0F4"/>', { on: 0 }) + part('<rect class="hl" x="' + (X + 284) + '" y="' + (y - 6) + '" width="' + (18 * u + 12) + '" height="58" rx="12"/><rect x="' + (X + 290) + '" y="' + y + '" width="' + v * u + '" height="46" rx="8" fill="' + ['#5E9698', '#8E9F66', '#84749B', '#C07F6E'][i] + '"/>', h.KP({ on: 1, now: i === 3 ? ['3@highest'] : [], wait: L(1, '@clearly') + i * 150 })) + h.raw('<text x="' + (X + 290 + v * u - 16) + '" y="' + (y + 31) + '" text-anchor="end" style="font-weight:650;fill:#fff">' + v + '</text>', { on: 2, wait: L(2, '@fifteen') + i * 150 }) + h.txt(1010, y + 32, co[i] ? String(co[i]) : 'about 10', { on: i ? 6 : 5, wait: i ? L(6, '@framework') + i * 200 : '@hundred' }, B); });
    s += h.tag('One or two answers prove nothing', 560, 520, { on: 3, now: ['3@prove'], wait: '@one' }) + h.tag('Shorter code', 1070, 520, { on: 6, now: ['6@seventy'], wait: '@seventy' }) + h.note(X, 600, 'One run for each bot, qwen3.5:4b on our computer', { on: 2, wait: '@fifteen' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 90, W = 520, Z = 660, y = 130;
    [[X, 'LlamaIndex, her settings', 0], [Z, 'LlamaIndex, only defaults', 1]].forEach(function (q, i) { s += h.win(q[0], y, W, 260, q[1], 'chat', { on: 0, now: i ? ['2@bot'] : [] }) + h.raw(k.msg(0, y + 70, ['How much is the late fee?'], { right: q[0] + W - 18 }).s, { on: 0 }) + h.raw(k.msg(q[0] + 18, y + 142, [i ? 'The late fee is $30.' : 'The late fee is $30. [late-fees.md#0]'], {}).s, { on: i ? 2 : 0, wait: i ? '@defaults' : 0 }); });
    s += h.tag('Where does it come from?', Z + W / 2, y + 226, { on: 2, now: ['2@where'], wait: '@where' });
    s += h.txt(X, 446, 'With a source: 18 of 18', { on: 1, wait: '@matters' }, B) + k.cells(X + 14, 478, 18, 18, function () { return 'ok'; }, { on: 1, wait: '@matters', step: 30 }, 25, 29) + h.txt(Z, 446, 'With a source: 0 of 18', { on: 3, wait: '@none' }, B) + k.cells(Z + 14, 478, 18, 18, function () { return 'off'; }, { on: 3, wait: '@none', step: 30 }, 25, 29);
    s += h.tag('Less code: certain', X + 150, 580, { on: 4, now: ['4@less'], wait: '@less' }) + h.tag('Better answers: not certain', Z + 170, 580, { on: 5, now: ['5@better'], wait: '@better' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 160, W = 960;
    s += h.win(X, 116, W, 440, 'One project', 'code', { on: 0, now: ['3@project'] }) + h.txt(X + W - 26, 150, 'one version of each library', { on: 3, wait: '@only' }, { a: 'end' });
    s += h.cell(X + 40, 210, 380, 100, ['Code of Grace', 'needs 2.3 or newer'], { on: 1, now: ['6@grace', '6@newer'], wait: '@works' }, '#EAF1F8', '#8DA3C4', B) + h.cell(X + W - 420, 210, 380, 100, ['LangChain package', 'needs below 2'], { on: 2, now: ['5@langchain', '5@below'], wait: '@update' }, '#F3EEF6', h.PLUM, B);
    s += h.txt(X + W / 2, 374, 'Version of the Claude library', { on: 0 }, { a: 'middle', s: B.s }) + h.raw('<path d="M' + (X + 80) + ',440 H' + (X + W - 80) + '" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (X + 80 + i * 260) + ',430 v20" stroke="#8793AC" stroke-width="3"/>' + text(X + 80 + i * 260, 482, String(i), { a: 'middle' }); }).join(''), { on: 0 });
    s += h.raw('<path d="M' + (X + 80) + ',418 H' + (X + 594) + '" stroke="#84749B" stroke-width="9" stroke-linecap="round"/>', { on: 5, wait: '@below' }) + h.raw('<path d="M' + (X + 80 + 2.3 * 260) + ',418 H' + (X + W - 80) + '" stroke="#5B7FAE" stroke-width="9" stroke-linecap="round"/>', { on: 6, wait: '@newer' });
    s += h.tag('No version fits both', X + W / 2, 522, { on: 7, now: ['7@fits'], wait: '@no' }) + h.tag('The install stops', X + W / 2, 602, { on: 7, now: ['7@stops'], wait: '@stops' }) + h.note(X, 612, 'langchain-anthropic 1.7.6, tested', { on: 4, wait: '@real' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 90, W = 340, u = 7.2;
    [['Main project', 'her own bot'], ['LangChain project', 'exact versions'], ['LlamaIndex project', 'exact versions']].forEach(function (q, i) { s += h.win(X + i * 375, 116, W, 150, q[0], 'code', { on: i ? 1 : 0, now: i ? ['1@project'] : [], wait: i ? L(1, '@project') + i * 200 : 0 }, i ? '#F3EEF6' : '#EDF1F8') + h.txt(X + 26 + i * 375, 224, q[1], { on: i ? 1 : 0, wait: '@exact' }); });
    s += h.txt(X, 330, 'One question, one local model', { on: 0 }, B) + h.txt(X, 388, 'Thinks first', { on: 0 }) + part('<rect class="hl" x="244" y="354" width="' + (120 * u + 12) + '" height="58" rx="12"/><rect x="250" y="360" width="' + 120 * u + '" height="46" rx="8" fill="#C07F6E"/>', h.KP({ on: 4, now: ['4@minutes'], wait: '@thought' })) + h.txt(270, 391, '120 seconds, then the bot stopped', { on: 4, wait: '@minutes' }, { s: 'font-weight:650;fill:#fff' });
    s += h.txt(X, 462, 'No thinking', { on: 0 }) + part('<rect class="hl" x="244" y="428" width="21" height="58" rx="9"/><rect x="250" y="434" width="' + 1.3 * u + '" height="46" rx="4" fill="#5C8A67"/>', h.KP({ on: 5, now: ['5@one'], wait: '@answered' })) + h.txt(280, 465, '1.3 seconds', { on: 5, wait: '@one' }, B);
    s += h.tag('New model or version', 230, 570, { on: 6, now: ['6@change'], wait: '@change' }) + h.ar([[378, 570], [456, 570]], { on: 6, wait: '@ask' }) + h.tag('Ask your test questions again', 640, 570, { on: 6, now: ['6@questions'], wait: '@ask' }) + h.note(1180, 512, 'qwen3.5:4b on our computer', { on: 4, wait: '@minutes' }, 'end');
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 330, W = 850;
    s += h.fig('Grace', 180, 420, 1.6, { on: 0, now: ['3@grace', '3@she'] }, { pose: 'type' }) + h.tag('Why no source?', 196, 528, { on: 2, now: ['2@why', '2@source'], wait: '@why' });
    s += h.paper(X, 116, W, 480, 'One real prompt of the framework (shortened)', NAVY, { on: 0, now: ['3@prompt'] });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="258" width="' + (W - 28) + '" height="84" rx="8"/><rect x="' + (X + 14) + '" y="258" width="5" height="84" rx="2" fill="#A06353"/>', h.KP({ on: 4, now: [4], wait: 0 }));
    [['You are an expert Q&amp;A system ...', '@text', 0], ['1. Never directly reference the given context', '@text', 1], ['in your answer.', '@text', 1], ['file_path: /Users/you/...', '@text', 0]].forEach(function (q, i) { s += h.mono(X + 26 + (i === 2 ? 42 : 0), 250 + i * 40, q[0], { on: 3, wait: L(3, q[1]) + i * 180 }); });
    s += h.txt(X + 26, 210, 'She did not write', { on: 3, wait: '@did' }, h.BAD) + h.raw('<path class="rule" d="M' + (X + 26) + ',398 H' + (X + W - 26) + '"/>', { on: 0 }) + h.txt(X + 26, 440, 'Her own text', { on: 0 }, B) + h.mono(X + 26, 482, 'The late fee is $30.', { on: 0 }) + h.mono(X + 26, 522, 'How much is the late fee?', { on: 0 });
    s += h.tag('This rule forbids a source', X + W - 170, 560, { on: 4, now: ['4@never'], wait: '@never' });
    return { s: s };
  };

  S[17] = function () {
    var s = h.kitchen(['1@grace', '3@she'], { pose: 'type' }), X = 760, W = 410;
    s += h.on('Curry', -16, { on: 0, now: ['2@curry'] }) + h.on('KitBag', 12, { on: 1, now: ['3@bag'], wait: '@kit' }, { kind: 'sauce', k: .8 }) + h.tag('Grace', 210, 612, { on: 0, now: ['1@grace', '3@she'] }) + h.lead('Too salty', 420, 612, h.at(R, -16, -36, 30), { on: 2, now: ['2@salty'], wait: '@salty' });
    s += h.pic('KitBag', X + 74, 268, 4.4, { on: 1, off: '3@turned', now: ['1@kit'], wait: '@kit' }, { kind: 'sauce' }, 15) + h.txt(X + 160, 200, 'Front: sauce', { on: 1, off: '3@turned', wait: '@kit' }, B) + h.txt(X + 160, 240, 'She added no salt', { on: 2, off: '3@turned', wait: '@added' });
    s += h.paper(X, 116, W, 300, 'The back of the bag', h.RED, { on: 3, now: ['3@text'], wait: L(3, '@turned') + 350 }) + h.txt(X + 26, 222, 'Tomato, onion, spices', { on: 3, wait: '@read' }) + h.row(X, 280, W, 'Salt', '6 g', { on: 3, now: ['4@salt'], wait: '@small' }) + h.txt(X + 26, 340, 'Already in the sauce', { on: 4, wait: '@already' }, h.BAD) + h.note(X + 26, 392, 'Example number', { on: 3, wait: '@small' });
    s += h.card(X, 470, W, ['Bag = prompt of the framework', 'Read it before you use it'], { on: 5, now: ['5@prompt', '5@read'], wait: '@prompt' });
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 90, W = 520, Z = 660;
    s += h.paper(X, 116, W, 260, 'Use a framework', h.PLUM, { on: 0, now: ['1@framework', '2@helps'] }) + h.txt(X + 66, 226, 'Many kinds of sources', { on: 1, wait: '@many' }) + h.ok(X + 38, 218, { on: 1, wait: '@many' }) + h.note(X + 66, 258, 'PDFs, a wiki, a ticket system', { on: 1, wait: '@sources' }) + h.txt(X + 66, 318, 'One common structure for a team', { on: 2, wait: '@structure' }) + h.ok(X + 38, 310, { on: 2, wait: '@structure' });
    s += h.paper(Z, 116, W, 260, 'Write plain code', h.TEAL, { on: 3, now: ['3@plain', '4@plain'] }) + h.txt(Z + 66, 226, 'A small flow', { on: 3, wait: '@small' }) + h.ok(Z + 38, 218, { on: 3, wait: '@small' }) + h.txt(Z + 66, 318, 'A person reviews each prompt', { on: 3, wait: '@review' }) + h.ok(Z + 38, 310, { on: 3, wait: '@review' });
    s += h.fig('Grace', Z + 90, 560, 1.4, { on: 0, now: ['4@she'] }, {}, 0) + h.ltag('Her bot: small and fixed', Z + 160, 500, { on: 4, now: ['4@small'], wait: '@small' }) + h.txt(Z + 160, 562, 'She keeps her plain code', { on: 4, wait: '@keeps' }, B) + h.ar([[Z + 90, 444], [Z + 90, 384]], { on: 4, wait: '@keeps' });
    s += h.card(X, 470, W, ['Before you choose', 'Print one real prompt, and read it'], { on: 0, now: [5] });
    return { s: s };
  };

  S[19] = function () {
    var s = '', X = 90, rows = [['Read the defaults', 'and set the important ones', 3, '@defaults', h.TEAL], ['One project for each framework', 'with exact versions', 4, '@project', h.PLUM], ['Ask your test questions', 'after each change', 5, '@questions', h.OLIVE], ['Print one real prompt', 'before you ship', 6, '@prompt', NAVY]];
    s += h.cell(X, 120, 330, 84, 'Less code', { on: 0, now: ['1@less'] }, '#EAF1E8', GREEN, B) + h.ok(X + 290, 162, { on: 1, wait: '@less' }) + h.cell(X, 236, 330, 84, 'Better answers', { on: 2, now: ['2@better'], wait: '@better' }, '#F6E9E4', h.RED, B) + h.no(X + 290, 278, { on: 2, wait: '@better' }) + h.cell(X, 352, 330, 84, 'Hidden choices', { on: 2, now: ['2@choices'], wait: '@choices' }, '#F6E9E4', h.RED, B);
    s += h.pic('MealBox', X + 165, 580, 2.4, { on: 0 }, { no: 2 }, 30);
    rows.forEach(function (q, i) { s += h.card(540, 120 + i * 124, 640, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]) + h.raw('<circle cx="490" cy="' + (167 + i * 124) + '" r="22" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + text(490, 175 + i * 124, String(i + 1), { a: 'middle', s: B.s }), { on: q[2], wait: q[3] }); });
    return { s: s };
  };

  S[20] = function () {
    var s = '', X = 90, q = [['Her own code', 'refuses', 1], ['LangChain', 'refuses', 1], ['LlamaIndex', '4 useless pieces', 0]];
    s += h.tag('The lab', X + 50, 140, { on: 0, now: ['1@lab'] }) + h.raw(k.msg(X, 296, ['Who won the 1998', 'football World Cup?'], { fill: '#DCE5F4' }).s, { on: 0 }) + h.txt(X, 420, 'Not in the docs', { on: 2, wait: '@cannot' }, h.BAD);
    q.forEach(function (b, i) { var y = 116 + i * 170, e = { on: 2, wait: L(2, '@question') + 400 + i * 200 }; s += h.win(500, y, 300, 136, b[0], 'chat', { on: 2, now: ['2@three'].concat(i === 2 ? ['3@one'] : []) }) + h.ar([[346, 335], [420, 335], [420, y + 68], [490, y + 68]], e) + h.txt(526, y + 98, i < 2 ? 'no score of 0.5' : 'no limit', { on: i < 2 ? 2 : 3, wait: i < 2 ? '@answer' : '@no' }) + h.ar([[808, y + 68], [890, y + 68]], { on: i < 2 ? 2 : 3, wait: i < 2 ? '@answer' : '@no' }, i < 2 ? GREEN : h.RED) + (i < 2 ? h.tag(b[1], 960, y + 68, { on: 2, wait: '@answer' }) + h.ok(1036, y + 68, { on: 2, wait: '@answer' }) : h.ltag(b[1], 902, y + 68, { on: 3, now: ['3@no'], wait: '@no' })); });
    s += h.tag('You add the rule', 990, 596, { on: 3, now: ['3@add'], wait: '@add' });
    return { s: s };
  };
})();
