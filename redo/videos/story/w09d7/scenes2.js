/* Steps 10 to 18: the numbers, the debates, the mixed questions, the path as a whole. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, VI = k.CAST.Victor, X = 800;
  var bar = function (x, y, w, H, c, t, o, tx, f) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="7" fill="' + c + '"/>' + text(tx === undefined ? x + w + 14 : tx, y + H / 2 + 8, t, f || B), h.KP(o)); };

  S[10] = function () {
    var s = '', X = 90, z = 260;
    s += h.fig(Object.assign({ flip: 1 }, VI), 1090, 280, 1.6, { on: 0 }, {}, 'Victor') + h.ltag('Who measured it?', 790, 136, { on: 1, now: ['1@source'], wait: '@source' });
    s += h.txt(X, 146, 'Score on research tasks', { on: 0 }, B) + h.txt(X, 207, 'One agent', { on: 0 }) + bar(z, 172, 200, 54, '#A9C4C6', '', { on: 0 }) + h.txt(X, 283, 'A team', { on: 0 }) + bar(z, 248, 380, 54, '#5E9698', '90.2% better', { on: 3, now: ['3@better'], wait: '@better' });
    s += h.txt(X, 386, 'Tokens', { on: 0 }, B) + h.txt(X, 447, 'A chat', { on: 0 }) + bar(z, 412, 50, 54, '#E3C3B9', '1', { on: 0 }) + h.txt(X, 523, 'A team', { on: 0 }) + bar(z, 488, 725, 54, '#C07F6E', 'about 15 times', { on: 4, now: ['4@fifteen'], wait: '@fifteen' });
    s += h.tag('Source: Anthropic', 198, 606, { on: 2, now: ['2@anthropic'], wait: '@anthropic' }) + h.note(334, 613, 'its own research test', { on: 2, wait: '@anthropic' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', Z = 452, u = 3.3;
    s += h.txt(90, 146, 'A team against one agent', { on: 0 }, B) + h.raw('<path d="M' + Z + ',176 V350" stroke="#8793AC" stroke-width="2.4"/>' + text(Z, 382, '0', { a: 'middle' }), { on: 0 });
    s += bar(Z, 190, 81 * u, 56, '#5C8A67', '+81%', { on: 2, now: ['2@parallel'], wait: '@gained' }) + h.txt(Z - 20, 226, 'Parallel tasks in finance', { on: 0 }, { a: 'end' });
    s += bar(Z - 70 * u, 280, 70 * u, 56, '#C07F6E', '39% to 70% worse', { on: 3, now: ['3@worse'], wait: '@did' }, Z + 16) + h.txt(90, 316, 'Planning', { on: 0 });
    s += h.txt(90, 440, 'Errors grew up to', { on: 0 }, B) + h.txt(90, 496, 'No checker', { on: 0 }) + bar(260, 464, 17.2 * 34, 50, '#C07F6E', '17.2 times', { on: 5, now: ['5@seventeen'], wait: '@seventeen' }) + h.txt(90, 566, 'A checker', { on: 0 }) + bar(260, 534, 4.4 * 34, 50, '#5E9698', '4.4 times', { on: 6, now: ['6@four'], wait: '@four' });
    s += h.raw('<path d="M260,456 V592" stroke="#8793AC" stroke-width="2.4"/>', { on: 0 }) + h.tag('Source: Google', 1090, 138, { on: 0, now: ['1@google', '4@study'] }) + h.card(790, 330, 390, ['One study, one date', 'Look at the source again'], { on: 7, now: ['7@study', '8@source'], wait: '@study' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 90, W = 520, Z = 660;
    s += h.txt(X, 146, 'Sources disagree', { on: 0 }, B) + h.tag('MCP', 760, 138, { on: 2, now: ['2@mcp'], wait: '@mcp' }) + h.txt(812, 146, 'or', { on: 2, wait: '@command' }) + h.tag('Command line', 938, 138, { on: 2, now: ['2@tools'], wait: '@command' }) + h.ltag('Both sides', 330, 138, { on: 1, now: ['1@both'], wait: '@both' });
    s += h.paper(X, 190, W, 330, 'Tools on your computer', h.OLIVE, { on: 0, now: ['3@local'] }) + h.txt(X + 26, 304, 'MCP', { on: 0 }) + h.raw('<rect x="' + (X + 26) + '" y="322" width="440" height="42" rx="6" fill="#C07F6E"/>', { on: 3, wait: '@tokens' }) + h.txt(X + 26, 416, 'Command line', { on: 0 }) + h.raw('<rect x="' + (X + 26) + '" y="434" width="70" height="42" rx="6" fill="#5C8A67"/>', { on: 3, wait: '@save' }) + h.txt(X + 112, 463, 'fewer tokens', { on: 3, wait: '@save' }, h.GOOD);
    s += h.paper(Z, 190, W, 330, 'Shared tools with a login', h.PLUM, { on: 0, now: ['4@shared'] }) + h.cell(Z + 180, 290, 160, 64, 'MCP', { on: 4, now: ['4@mcp'], wait: '@mcp' }, '#F3EEF6', h.PLUM, B) + [0, 1, 2].map(function (i) { return h.cell(Z + 26 + i * 164, 424, 140, 60, 'Team ' + (i + 1), { on: 0 }) + h.ar([[Z + 96 + i * 164, 416], [Z + 96 + i * 164, 390], [Z + 260, 390], [Z + 260, 364]], { on: 4, wait: L(4, '@mcp') + i * 120 }); }).join('');
    s += h.tag('Both sides agree', Z + W / 2, 580, { on: 4, now: ['4@agree'], wait: '@agree' }) + h.note(X, 560, 'The bars are an example', { on: 3, wait: '@tokens' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 90, W = 1090, y1 = 112, y2 = 354;
    s += h.box(X, y1, W, 224, { on: 0, now: ['1@one'] }) + h.box(X, y2, W, 224, { on: 0, now: [] });
    s += h.cell(X + 26, y1 + 26, 330, 60, 'One agent', { on: 0, now: ['1@agent'] }, '#EAF1F8', '#8DA3C4', B) + h.cell(X + W - 356, y1 + 26, 330, 60, 'Many agents', { on: 0, now: ['1@many', '2@many'] }, '#F3EEF6', h.PLUM, B) + h.txt(X + 545, y1 + 64, 'or', { on: 0 }, h.MID);
    s += h.txt(X + W - 356, y1 + 126, 'Good on research', { on: 2, wait: '@well' }, h.GOOD) + h.txt(X + W - 356, y1 + 166, 'Choices can clash', { on: 3, wait: '@clash' }, h.BAD) + h.txt(X + 26, y1 + 126, 'Sees all the context', { on: 3, wait: '@context' }, h.GOOD);
    s += h.tag('The shape of the task decides', X + 496, y1 + 194, { on: 4, now: ['4@shape'], wait: '@shape' });
    s += h.cell(X + 26, y2 + 26, 330, 60, 'Your own loop', { on: 0, now: ['5@own', '6@loop'] }, '#EAF1F8', '#8DA3C4', B) + h.cell(X + W - 356, y2 + 26, 330, 60, 'A framework', { on: 0, now: ['5@framework', '7@framework'] }, '#F3EEF6', h.PLUM, B) + h.txt(X + 545, y2 + 64, 'or', { on: 0 }, h.MID);
    s += h.txt(X + 26, y2 + 126, 'You see each step', { on: 6, wait: '@shows' }, h.GOOD) + h.txt(X + W - 356, y2 + 126, 'Saved progress, tracing', { on: 7, wait: '@saved' }, h.GOOD) + h.tag('Decide for each feature', X + 545, y2 + 194, { on: 8, now: ['8@decide'], wait: '@decide' });
    s += h.tag('When do you choose it, and what can go wrong?', 640, 620, { on: 9, now: [9], wait: '@when' });
    return { s: s };
  };

  S[14] = function () {
    var s = h.city({ on: 0 }, { stairs: 1 }), PK = [[-112, -14], [100, -14], [100, -3]], RV = [[-112, -14], [-34, -14], [-34, -42], [98, -42], [98, -14]];
    s += h.way(PK, { on: 2, off: 4, wait: '@two' }, h.RED) + h.way(RV, { on: 2, off: 3, wait: L(2, '@two') + 500 }, h.TEAL) + h.way(PK, { on: 6, wait: '@both' }, h.RED) + h.way(RV, { on: 4, wait: '@river' }, h.TEAL);
    s += h.lead('Station', 690, 590, h.at(h.C, 104, 0, 10), { on: 0, now: ['2@station'] });
    s += h.fig('Victor', X + 40, 290, 1.6, { on: 0, now: ['1@victor'] }) + h.pic('TravelCase', X + 130, 298, 2.6, { on: 0, now: ['5@suitcase', '6@suitcase', '7@suitcase'] }, {}, 13) + h.ltag('Heavy', X + 190, 240, { on: 5, now: ['5@heavy'], wait: '@heavy' });
    s += h.card(X, 374, 380, ['Through the park', 'short, but many stairs'], { on: 3, now: ['3@short'], wait: '@park' }, h.RED) + h.card(X, 484, 380, ['Along the river', 'longer, but flat'], { on: 4, now: ['4@longer', '5@long'], wait: '@river' }, h.TEAL) + h.ok(X + 350, 531, { on: 5, wait: '@better' });
    s += h.tag('Name both ways', 196, 600, { on: 6, now: ['6@both'], wait: '@both' }) + h.tag('Suitcase = your task', 450, 600, { on: 7, now: ['7@shape'], wait: '@shape' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', Q = ['How does a run survive?', 'Which agent is to blame?', 'Where does the id come from?', 'Which part stops it?'], Z = 640;
    s += h.txt(90, 146, 'Questions in any order', { on: 0 }, B);
    Q.forEach(function (t, i) { s += h.card(90 + (i % 2) * 40, 176 + i * 88, 420, [t], { on: 0, now: i === 3 ? ['7@part'] : i === 0 ? ['1@questions'] : [] }, [h.PLUM, h.OLIVE, h.TEAL, NAVY][i]); });
    s += h.ltag('Mix them', 90, 576, { on: 2, now: ['2@mix'], wait: '@mix' }) + h.ltag('First find the idea', 248, 576, { on: 3, now: ['3@idea', '4@skill'], wait: '@idea' });
    s += h.fig('Victor', Z + 270, 330, 2.1, { on: 0, off: 5, now: ['4@interview'] });
    s += h.card(Z, 116, 250, ['The yes', '$84.20'], { on: 6, now: ['6@approved'], wait: '@approved' }, GREEN) + h.card(Z + 290, 116, 250, ['The agent asks', '$842.00'], { on: 6, now: ['6@agent'], wait: '@agent' }, h.RED);
    s += h.paper(Z + 70, 336, 400, 200, 'The gate', NAVY, { on: 7, now: ['8@gate'] }) + h.txt(Z + 96, 448, 'Exact request = the yes?', { on: 8, wait: '@compares' }) + h.txt(Z + 96, 498, 'No: the payment stops', { on: 8, wait: '@yes' }, h.BAD);
    s += h.ar([[Z + 125, 218], [Z + 125, 272], [Z + 220, 272], [Z + 220, 326]], { on: 8, wait: '@compares' }) + h.ar([[Z + 415, 218], [Z + 415, 272], [Z + 320, 272], [Z + 320, 326]], { on: 8, wait: '@compares' });
    s += h.tag('Your guess?', Z + 270, 272, { on: 7, off: 8, now: [7], wait: '@which' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', y = 250, xs = [170, 440, 760, 1056];
    s += h.txt(90, 146, 'The record of one run', { on: 0 }, B) + h.raw('<path d="M110,' + y + ' H1180" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>', { on: 0 });
    [['Proposal', 0, 0, NAVY], ['The payment waits', 0, 0, NAVY], ['The worker crashes', 2, '@crashes', h.RED], ['A new worker goes on', 4, '@continues', GREEN]].forEach(function (q, i) { s += h.raw('<circle cx="' + xs[i] + '" cy="' + y + '" r="14" fill="' + q[3] + '"/>', { on: q[1], wait: q[2] }) + h.txt(xs[i], y + 52, q[0], { on: q[1], wait: q[2] }, { a: 'middle', s: i === 2 ? h.BAD.s : i === 3 ? h.GOOD.s : B.s }); });
    s += h.tag('One day', 600, 210, { on: 2, now: ['2@day'], wait: '@waits' }) + h.tag('What happens to the run?', 960, 190, { on: 3, off: 4, now: [3], wait: '@what' });
    s += h.win(90, 356, 520, 220, 'Temporal', 'data', { on: 0, now: ['4@temporal'] }, '#F3EEF6') + h.txt(152, 460, 'Proposal saved', { on: 0 }) + h.ok(124, 452, { on: 0 }) + h.txt(152, 520, 'Wait saved', { on: 2, wait: '@waits' }) + h.ok(124, 512, { on: 2, wait: '@waits' });
    s += h.paper(660, 356, 520, 220, 'A question stops you?', h.TEAL, { on: 5, now: ['5@question'] }) + h.txt(686, 466, 'Which lesson does it belong to?', { on: 5, wait: '@lesson' }) + h.txt(686, 526, 'The name is half the answer', { on: 6, wait: '@name' }, B);
    return { s: s };
  };

  S[17] = function () {
    var s = h.city({ on: 0 });
    s += h.way([[-34, 40], [-34, -14], [-82, -14], [-82, 14], [-94, 14], [-94, 28]], { on: 3, wait: L(3, '@showed') + 900 }, h.TEAL) + h.way([[-34, -14], [100, -14], [100, -3]], { on: 3, wait: '@showed' });
    s += h.lead('Station', 690, 590, h.at(h.C, 104, 0, 10), { on: 0, now: ['2@station'] }) + h.lead('Museum', 148, 146, h.at(h.C, -108, 44, 26), { on: 0, now: ['2@museum'] });
    s += h.fig(h.WOMAN, X + 190, 290, 1.7, { on: 0, now: ['1@woman', '3@she'] }, { pose: 'type' }, 'The woman') + h.fig('Victor', X + 30, 300, 1.4, { on: 0, now: ['2@visitor'] }, {}, 0) + h.fig(h.YOU, X + 350, 300, 1.4, { on: 2, now: ['2@one'], wait: '@next' }, { flip: 1 }, 0);
    s += h.card(X, 392, 380, ['First the place on the map', 'then the way'], { on: 3, now: ['3@place', '3@way'], wait: '@place' }) + h.card(X, 510, 380, ['Map = list of lessons', 'Place = one lesson'], { on: 4, now: ['4@lessons'], wait: '@lessons' }, h.PLUM);
    return { s: s };
  };

  S[18] = function () {
    var s = '', xs = [190, 415, 640, 865, 1090], w = ['@tools', '@gate', '@durable', '@log', '@tests'];
    s += h.raw('<path d="M110,190 H1170" stroke="#C3CAD8" stroke-width="10" stroke-linecap="round"/>', { on: 0 }) + h.ltag('One payment', 90, 130, { on: 0, now: ['2@payment'] });
    ['Tools', 'Gate', 'Durable run', 'Log', 'Tests'].forEach(function (t, i) { s += h.raw('<circle cx="' + xs[i] + '" cy="190" r="24" fill="#fff" stroke="' + NAVY + '" stroke-width="3"/>' + text(xs[i], 198, String(i + 1), { a: 'middle', s: B.s }), { on: 0 }) + h.tag(t, xs[i], 250, { on: 2, now: ['2' + w[i]], wait: w[i] }); });
    [['The approval lives in your code', 'Silence means no', 3, '@approval', NAVY], ['Work in steps: one agent', 'Parallel work: a team with a checker', 4, '@one', h.TEAL], ['Count a test only when', 'each try passes', 5, '@count', h.OLIVE], ['Give both sides', 'of a debate', 6, '@both', h.PLUM]].forEach(function (q, i) { var x = 90 + (i % 2) * 560, y = 312 + Math.floor(i / 2) * 118; s += h.card(x, y, 530, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); });
    s += h.tag('Now you: seven questions, out loud, no notes', 640, 594, { on: 7, now: [7], wait: '@page' });
    return { s: s };
  };
})();
