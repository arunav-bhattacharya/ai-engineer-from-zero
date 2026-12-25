/* Steps 1 to 8: the big plan, the manager, the thin wrapper, the kitchen, three jobs, the old parts, the chain, the bars. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, pill = t.pill, ZOE = k.CAST.Zoe, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold };
  var line = function (d, o, c, dash) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#B9C1D0') + '" stroke-width="2.4" stroke-linecap="round"' + (dash ? ' stroke-dasharray="8 7"' : '') + '/>', KP(o)); };

  // step 1: the whiteboard
  S[1] = function () {
    var X = 400, W = 784, s = '', i, ax = function (i) { return X + 96 + i * 148; }, br = { on: 0, off: '5@never' };
    s += t.fig(ZOE, 150, 470, 2.2, { on: 0, now: ['1@zoe', '2@she'] }, {}) + t.fig(t.HOST, 312, 470, 2.2, { on: 2, now: ['2@manager'], wait: '@show' }, { flip: 1 }) + t.tag('Hiring manager', 274, 540, { on: 2, now: ['2@manager'], wait: '@hiring' }) + t.tag('Zoe', 126, 540, { on: 0, now: ['1@zoe', '2@she'] }) + t.paper(X, 108, W, 440, 'The first plan of Zoe', '#8793AC', { on: 2, wait: '@plans', now: ['4@whiteboard', '4@plan'] });
    s += t.tag('Goal: AI engineer', 220, 150, { on: 1, now: ['1@job'], wait: '@job' });
    // no place-holders: each agent and server comes at its word
    for (i = 0; i < 5; i++) s += t.net(ax(i), 238, .5, 'a1' + i, { on: 3, now: ['3@agents'], wait: L(3, '@five') + i * 130 }, 0) + t.txt(ax(i), 304, 'Agent ' + (i + 1), { on: 3, wait: L(3, '@five') + i * 130 }, M) + (i ? line('M' + (ax(i - 1) + 50) + ',238 H' + (ax(i) - 50), { on: 3, off: i % 2 ? '5@never' : 9, wait: L(3, '@agents') + i * 100 }) : '');
    s += [0, 1, 2].map(function (j) { return line('M' + ax(j) + ',320 V382', { on: 3, off: j === 1 ? 9 : '5@never', wait: '@cluster' }) + part('<rect class="sheet" x="' + (ax(j) - 56) + '" y="386" width="112" height="74" rx="9"/>' + k.icon('serve', ax(j), 423, 1.3), { on: 3, now: ['3@cluster'], wait: L(3, '@cluster') + j * 120 }); }).join('') + t.txt(ax(1), 500, 'A cluster of servers', { on: 3, wait: '@servers' }, M);
    s += line('M' + ax(4) + ',320 V382', { on: 3, off: '5@never', wait: '@voice' }) + part('<rect class="sheet" x="' + (ax(4) - 56) + '" y="386" width="112" height="74" rx="9"/>' + k.icon('chat', ax(4), 423, 1.3), { on: 3, now: ['3@voice'], wait: '@voice' }) + t.txt(ax(4), 500, 'A voice', { on: 3, wait: '@voice' }, M);
    s += [[(ax(0) + ax(1)) / 2, 238], [(ax(2) + ax(3)) / 2, 238], [ax(0), 352], [ax(2), 352], [ax(4), 352]].map(function (q, j) { return t.no(q[0], q[1], { on: 5, wait: L(5, '@never') + j * 150 }); }).join('');
    s += t.tag('Nothing works from start to end', X + 210, 596, { on: 5, now: ['5@works'], wait: '@works' }) + t.tag('What then?', X + W - 120, 596, { on: 6, now: ['6@what', '6@build'], wait: '@what' });
    return { s: s };
  };

  // step 2: the page of the project, read by the manager
  S[2] = function () {
    var X = 420, W = 764, s = '', R = [['Correct answers', '90 % of the test questions', '3@questions', '3@correctly'], ['Cost of one answer', 'under 1 cent', '4@cost', '4@cost'], ['Time of one answer', 'under 4 seconds', '4@long', '4@long'], ['When something goes wrong', 'what the app does', '5@wrong', '5@app']];
    s += t.fig(t.HOST, 230, 460, 2.3, { on: 0, now: ['1@manager', '5@manager'] }, { pose: 'type' }) + t.tag('Hiring manager', 230, 530, { on: 0, now: ['1@manager', '2@manager', '5@manager'] }) + t.tag('A few minutes', 230, 150, { on: 1, now: ['1@few'], wait: '@few' });
    s += t.paper(X, 108, W, 400, 'The page of the project', TEAL, { on: 0, now: ['1@project'] }) + t.txt(X + W - 26, 152, 'In numbers', { on: 2, wait: '@numbers' }, { a: 'end', s: t.bold });
    s += R.map(function (q, i) { var y = 232 + i * 76, n = +q[2][0]; return part('<path class="rule" d="M' + (X + 24) + ',' + (y + 38) + ' h' + (W - 48) + '"/>', KP({ on: 0 })) + part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="60" rx="8"/>' + text(X + 26, y + 6, q[0], B), KP({ on: 1, now: [q[2]], wait: L(1, '@project') + i * 120 })) + t.txt(X + 400, y + 6, q[1], { on: n, wait: '@' + q[3].split('@')[1] }); }).join('');
    s += t.note(X, 546, 'The numbers are goals from the scope of the helper', { on: 3, wait: '@correctly' }) + t.tag('Advice from people who hire', X + 170, 598, { on: 6, now: ['6@advice'], wait: '@advice' });
    return { s: s };
  };

  // step 3: a thin wrapper, and the place of Zoe
  S[3] = function () {
    var s = '', y = 200, D = function (x, n, w) { return part('<rect x="' + x + '" y="330" width="248" height="86" rx="10" fill="#fff" stroke="#C3CAD8" stroke-width="2"/>', KP({ on: 4, wait: w })) + t.txt(x + 124, 366, n, { on: 4, wait: w }, M) + t.no(x + 124, 394, { on: 4, wait: w }); };
    s += t.sheet(96, 112, 1088, 178, { on: 0, now: ['1@project', '3@wrapper'] }, '#F6F8FC') + part(k.msg(124, y - 26, ['When is my bill due?'], { fill: '#DCE5F4' }).s, KP({ on: 2, wait: '@question' })) + t.ar('M392,' + y + ' H518', [530, y], { on: 2, wait: '@sends' }) + t.net(622, y, .85, 'n3', { on: 0, now: ['2@model', '3@model'] }, 0) + t.ar('M708,' + y + ' H818', [830, y], { on: 2, wait: '@shows' }) + part(k.msg(842, y - 26, ['It is due on the 5th.'], { fill: '#EEF0F4' }).s, KP({ on: 2, wait: '@answer' }));
    s += D(96, 'A test', '@test') + D(376, 'Numbers', '@numbers') + D(656, 'Sources', '@numbers') + D(936, 'A plan for errors', '@plan') + t.tag('A thin wrapper', 208, 144, { on: 3, now: ['3@thin'], wait: '@thin' });
    s += part('<path d="M180,516 H1100" stroke="#C3CAD8" stroke-width="5" stroke-linecap="round"/><circle cx="180" cy="516" r="11" fill="' + RED + '"/><circle cx="1100" cy="516" r="11" fill="' + RED + '"/>' + text(180, 560, 'Thin wrapper', M) + text(1100, 560, 'Five agents', M), KP({ on: 0 })) + part('<rect x="380" y="504" width="240" height="24" rx="12" fill="' + GREEN + '"/>', KP({ on: 5, wait: '@more' })) + t.tag('The project of Zoe', 500, 568, { on: 5, now: ['5@zoe'], wait: L(5, '@more') }) + t.note(96, 626, 'Example question', { on: 2, wait: '@question' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('n3', mv, [L(2, '@model')]); } } };
  };

  // step 4: the kitchen, twelve dishes, three dishes
  S[4] = function () {
    var z = 1.36, X = 760, W = 424, s = t.cook(392, 400, z, { zoe: ['1@zoe', '2@she', '4@she', '5@she'], table: ['3@dish'] }), a = t.at(92, -10), b = t.at(98, -44), T = ['Soup', 'Salad', 'Pasta', 'Pie', 'Fish', 'Rice', 'Beans', 'Bread', 'Curry', 'Tart', 'Cake', 'Ice'], out = { on: 2, off: '4@next', now: [] };
    s += t.fig(t.F1, a[0], a[1], z * 1.05, { on: 3, now: ['3@friends'], wait: '@friends' }, { flip: 1 }) + t.fig(t.F2, b[0], b[1], z * 1.05, { on: 3, now: ['3@friends'], wait: L(3, '@friends') + 180 }, { flip: 1 }) + [0, 1, 2].map(function (i) { return t.plate(i, z, { on: 4, wait: L(4, '@three') + i * 220 }); }).join('');
    s += t.tag('Zoe', 150, 590, { on: 0, now: ['1@zoe'] }) + t.tag('Friends', 640, 590, { on: 3, now: ['3@friends'], wait: '@friends' });
    s += t.paper(X, 112, W, 356, 'The menu', OL, { on: 2, wait: '@planned', now: ['2@planned', '4@chose'] }) + T.map(function (q, i) { return pill(X + 24 + (i % 3) * 130, 214 + Math.floor(i / 3) * 62, q, '#EEF0F4', Object.assign({}, out, { wait: L(2, '@twelve') + i * 70 })); }).join('');
    s += ['Soup', 'Salad', 'Pasta'].map(function (q, i) { var y = 222 + i * 78; return part(draw('Dish', X + 66, y, 1.9, { dish: ['soup', 'salad', 'pasta'][i] }) + text(X + 130, y + 6, q, B), KP({ on: 4, wait: L(4, '@three') + i * 220 })) + t.ok(X + 300, y - 2, { on: 5, wait: L(5, '@taste') + i * 260 }); }).join('');
    s += t.tag('No dish is ready', X + W / 2, 528, { on: 3, off: '4@next', now: ['3@no'], wait: '@no' }) + t.tag('All three are good', X + W / 2, 528, { on: 5, now: ['5@good'], wait: '@all' });
    return { s: s };
  };

  // step 5: three dishes, three jobs
  S[5] = function () {
    var s = '', W = 344, X = [96, 468, 840], N = [['1. Answer', '3@answers', 'soup'], ['2. Look up', '4@looks', 'salad'], ['3. Prepare', '5@prepares', 'pasta']];
    N.forEach(function (q, i) { var x = X[i], n = +q[1][0], w = '@' + q[1].split('@')[1]; s += t.sheet(x, 180, W, 392, { on: 0, now: [q[1]] }) + part(draw('Dish', x + W / 2, 240, 2.6, { dish: q[2] }), KP({ on: 0 })) + t.txt(x + W / 2, 312, q[0], { on: 1, wait: L(1, '@job') + i * 160 }, { a: 'middle', s: t.bold }); });
    s += t.tag('One job is one dish', 640, 140, { on: 1, now: ['1@dish'], wait: '@job' }) + t.tag('Bill-pay helper', 210, 140, { on: 2, now: ['2@helper'], wait: '@helper' });
    s += part(k.page(140, 384, 1.3, CB) + text(180, 380, 'from the docs') + k.mono(180, 416, '[autopay.md#2]'), KP({ on: 3, wait: '@documents' })) + t.tag('With the source', X[0] + W / 2, 510, { on: 3, now: ['3@source'], wait: '@source' });
    s += [['City Power', 'due'], ['Water', 'paid'], ['Phone', 'due']].map(function (q, i) { return part(text(X[1] + 28, 378 + i * 48, q[0]) + text(X[1] + W - 28, 378 + i * 48, q[1], { a: 'end' }) + '<path class="rule" d="M' + (X[1] + 24) + ',' + (392 + i * 48) + ' h' + (W - 48) + '"/>', KP({ on: 4, wait: L(4, '@bills') + i * 130 })); }).join('') + t.tag('The bills of the user', X[1] + W / 2, 528, { on: 4, now: ['4@user'], wait: '@user' });
    s += t.txt(X[2] + W / 2, 380, 'Pay City Power?', { on: 5, wait: '@payment' }, M) + part('<rect x="' + (X[2] + 50) + '" y="410" width="110" height="44" rx="8" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + text(X[2] + 105, 439, 'No', BM) + '<rect x="' + (X[2] + 184) + '" y="410" width="110" height="44" rx="8" fill="' + NAVY + '"/><g style="--c:#fff">' + text(X[2] + 239, 439, 'Yes', { a: 'middle', s: t.bold + ';fill:#fff' }) + '</g>', KP({ on: 5, wait: '@yes' })) + t.tag('First a yes', X[2] + W / 2, 510, { on: 5, now: ['5@yes'], wait: '@yes' });
    return { s: s + t.note(96, 618, 'Example bills', { on: 4, wait: '@bills' }) };
  };

  // step 6: four old parts go into the new folder
  S[6] = function () {
    var s = '', P = [['Search over the documents', 'rag/', '2@search'], ['Tests', 'evals/', '2@tests'], ['Bill tools', 'w08/billpay_tools.py', '2@bill'], ['Approval step', 'a person says yes', '2@approval']];
    P.forEach(function (q, i) { var y = 112 + i * 118; s += t.sheet(96, y, 430, 98, { on: 0, now: [q[2]] }) + t.txt(120, y + 42, q[0], { on: 0 }, B) + (i < 3 ? part(k.mono(120, y + 76, q[1]), { cls: 'code keep', on: 2, wait: '@' + q[2].split('@')[1] }) : t.txt(120, y + 76, q[1], { on: 2, wait: '@approval' })) + t.ok(494, y + 34, { on: 3, wait: L(3, '@each') + i * 150 }) + t.ar('M540,' + (y + 49) + ' C620,' + (y + 49) + ' 640,' + (306 + i * 16) + ' 712,' + (306 + i * 16), [724, 306 + i * 16], { on: 4, wait: L(4, '@imports') + i * 130 }); });
    s += t.paper(740, 146, 444, 370, 'The new folder', TEAL, { on: 0, now: ['4@new'] }) + part(k.mono(766, 250, 'helper/'), { cls: 'code keep', on: 0 }) + ['search', 'tests', 'bill tools', 'approval'].map(function (q, i) { return part(k.mono(766, 306 + i * 44, 'import'), { cls: 'code keep', on: 4, wait: L(4, '@parts') + i * 130 }) + t.txt(870, 306 + i * 44, q, { on: 4, wait: L(4, '@parts') + i * 130 }); }).join('');
    s += t.fig(ZOE, 1100, 460, 1.6, { on: 0, now: ['1@zoe', '3@she'] }, { flip: 1 }) + t.tag('Built earlier', 311, 606, { on: 3, now: ['3@earlier'], wait: '@earlier' }) + t.tag('No copies', 962, 566, { on: 4, now: ['4@copies'], wait: '@copies' });
    return { s: s };
  };

  // step 7: twelve steps in a row
  S[7] = function () {
    var s = '', i, x, y, W = 142;
    s += t.txt(96, 146, 'One answer of a large app', { on: 0 }, B);
    for (i = 0; i < 12; i++) { x = 96 + (i % 6) * 189; y = i < 6 ? 180 : 338; s += t.sheet(x, y, W, 104, { on: 0, now: i < 3 ? ['1@three'] : [] }) + t.txt(x + W / 2, y + 42, 'Step ' + (i + 1), { on: 0 }, BM) + t.txt(x + W / 2, y + 80, '95 %', { on: 3, wait: L(3, '@ninety') + i * 60 }, M) + (i % 6 < 5 ? t.ar('M' + (x + W + 6) + ',' + (y + 52) + ' H' + (x + W + 28), [x + W + 40, y + 52], { on: 2, wait: L(2, '@steps') + i * 60 }) : ''); }
    s += t.ar('M1112,292 V312 H167 V318', [167, 330], { on: 2, wait: L(2, '@steps') + 400 }, NAVY, { a: 90 }) + t.tag('Each step can fail', 640, 484, { on: 2, off: 5, now: ['2@fail'], wait: '@fail' }) + t.tag('How often do all twelve work?', 640, 484, { on: 5, now: ['5@often'], wait: '@often' });
    s += t.card(340, 530, 600, ['95 %, 86 %, or about half?', 'Make a guess'], { on: 4, now: ['4@guess'], wait: '@guess' }, NAVY) + t.note(900, 146, '95 % is an example number', { on: 3, wait: '@ninety' });
    return { s: s };
  };

  // step 8: the bars of the page
  S[8] = function () {
    var s = '', X = 96, V = [[1, 95], [3, 86], [5, 77], [8, 66], [12, 54]], y0 = 500, u = 3.1;
    s += t.sheet(X, 108, 740, 480, { on: 0 }) + t.txt(X + 24, 150, 'Good answers out of 100', { on: 0 }, B) + part('<path d="M' + (X + 24) + ',' + y0 + ' h692" stroke="#B9C1D0" stroke-width="2"/>', KP({ on: 0 }));
    V.forEach(function (v, i) { var x = X + 48 + i * 136, on = v[0] === 3 ? { on: 1, wait: '@eighty', now: ['1@eighty'] } : v[0] === 12 ? { on: 2, wait: '@fifty', now: ['2@fifty'] } : { on: v[0] === 1 ? 0 : 2, wait: v[0] === 1 ? 0 : '@twelve' }, hot = v[0] === 3 || v[0] === 12; s += t.bar(x, y0 - v[1] * u, 96, v[1] * u, v[0] === 12 ? RED : v[0] === 3 ? GREEN : '#C3CAD8', on) + t.txt(x + 48, y0 - v[1] * u - 12, String(v[1]), on, BM) + t.txt(x + 48, y0 + 34, v[0] + (i ? ' steps' : ' step'), { on: 0 }, hot ? BM : M); });
    s += t.note(X + 24, 570, 'A calculated example: each step works in 95 of 100 cases', { on: 3, wait: '@calculation' });
    s += t.sheet(872, 108, 312, 480, { on: 0, now: ['4@small'] }, '#F6F8FC') + t.fig(ZOE, 1028, 330, 2, { on: 0, now: [] }, {}) + t.tag('Not a measurement', 1028, 400, { on: 3, now: ['3@rough', '3@not'], wait: '@rough' }) + t.txt(1028, 476, 'A small system', { on: 4, wait: '@small' }, BM) + t.txt(1028, 512, 'is easier to make', { on: 4, wait: '@easier' }, M) + t.txt(1028, 544, 'reliable', { on: 4, wait: '@reliable' }, M);
    return { s: s };
  };
})();
