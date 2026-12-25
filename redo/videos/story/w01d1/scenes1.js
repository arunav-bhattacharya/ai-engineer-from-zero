/* Steps 1 to 9: the three ads, the two questions, the third kind of person, the engine and the car, the study of 889 ads, the skills, a week of Sam. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SAM = k.CAST.Sam, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', PL = '#84749B';
  function lines(x, y, ws) { return ws.map(function (w, i) { return '<path d="M' + x + ',' + (y + i * 20) + ' h' + w + '" stroke="#D3D8E3" stroke-width="6" stroke-linecap="round"/>'; }).join(''); }

  // step 1: the message of the manager and three ads
  S[1] = function () {
    var s = '', X = 300, W = 280, G = 24, A = [['AI Engineer', 'Payments Support', TEAL], ['ML Engineer', 'Risk', PL], ['AI Platform', 'Engineer', OL]], w = ['@sends', '@job', '@ads'];
    s += t.fig(SAM, 170, 470, 1.6, { on: 0, now: ['1@sam', '5@backend'] }, { pose: 'phone' }, 'Sam');
    s += t.msg(X, 112, ['Which of these people do we need?'], { on: 1, now: ['2@question'], wait: '@manager' }, { fill: '#F0EDE6' }) + t.note(X + 440, 143, 'Message of the manager', { on: 1, wait: '@manager' });
    A.forEach(function (a, i) { var x = X + i * (W + G); s += t.paper(x, 196, W, 236, a[0], a[2], { on: 1, now: ['1@ads', '2@which', '3@titles'], wait: L(1, '@three') + i * 260 }) + part(text(x + 26, 294, a[1]) + lines(x + 28, 330, [210, 170, 220, 130]), KP({ on: 1, wait: L(1, '@three') + i * 260 })); });
    s += t.tag('The titles sound alike', X + 444, 480, { on: 3, now: ['3@alike'], off: 4, wait: '@alike' });
    s += t.card(X, 476, 430, ['What does an AI engineer do?', 'One week, from day to day'], { on: 4, now: ['4@engineer'], wait: '@engineer' }, TEAL) + t.card(X + 456, 476, 432, ['What does Sam know already?', 'He builds backends'], { on: 5, now: ['5@backend'], wait: '@developer' }, OL);
    s += t.note(X, 618, 'Fake ads for practice', { on: 1, wait: '@ads' });
    return { s: s };
  };

  // step 2: the table with two questions, two rows, and what training is
  function roles(all) {
    var X = 96, Y = 112, s = '', xs = [X + 26, X + 380, X + 700], H = 66, R = [['Data scientist', 'Business data', 'Reports, forecasts, a predictor', '5@scientist', '5@starts', '5@ships', 5], ['Machine learning engineer', 'Training data', 'A trained model', '6@machine', '6@starts', '6@ships', 6]];
    var N = function (q) { return all ? { on: 0 } : { on: +q.split('@')[0], wait: '@' + q.split('@')[1] }; };
    s += t.sheet(X, Y, 1088, all ? 256 : 256, { on: 0 }) + part(text(xs[0], Y + 38, 'Role', B) + '<path class="rule" d="M' + X + ',' + (Y + 58) + ' h1088"/>', KP({ on: 0 }));
    s += t.txt(xs[1], Y + 38, 'Starts with', all ? { on: 0 } : { on: 3, wait: '@start' }, B) + t.txt(xs[2], Y + 38, 'Ships', all ? { on: 0 } : { on: 4, wait: '@ship' }, B);
    R.forEach(function (r, i) { var y = Y + 58 + H * (i + .5); s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 25) + '" width="1068" height="50" rx="8"/>' + text(xs[0], y + 8, r[0], B), KP(Object.assign({ now: all ? [] : [r[3]] }, N(r[3])))) + t.txt(xs[1], y + 8, r[1], N(r[4])) + t.txt(xs[2], y + 8, r[2], N(r[5])); });
    return s;
  }
  S[2] = function () {
    var s = roles(0), i, y = 520;
    s += t.fig(SAM, 1090, 580, 1.5, { on: 0, off: 7, now: ['1@sam', '2@he'] }, { flip: 1 }, 'Sam') + t.ltag('What do they start with?', 420, 456, { on: 3, off: 5, now: ['3@start'], wait: '@start' }) + t.ltag('What do they ship?', 420, 520, { on: 4, off: 5, now: ['4@ship'], wait: '@ship' });
    s += [['AI Engineer', 190], ['ML Engineer', 366], ['AI Platform Engineer', 590]].map(function (q) { return t.tag(q[0], q[1], 456, { on: 0, off: 3, now: ['1@titles'] }); }).join('');
    // training: a pile of examples, the program, its guesses
    s += t.txt(96, 428, 'Training', { on: 7, wait: '@training' }, B);
    for (i = 0; i < 21; i++) s += part(k.page(112 + (i % 7) * 43, 466 + Math.floor(i / 7) * 52, .78, CB), KP({ on: 7, wait: L(7, '@large') + i * 45 }));
    s += t.tag('Very many examples', 242, 624, { on: 7, now: ['7@examples'], wait: '@examples' }) + t.ar('M410,' + y + ' H506', [518, y], { on: 7, wait: '@examples' });
    s += t.net(622, y - 8, .9, 'n2', { on: 7, now: ['7@changes'], wait: '@program' }, 'It changes a little') + t.ar('M720,' + y + ' H810', [822, y], { on: 7, wait: '@guesses' });
    s += [['Early guesses', .2, RED], ['Later guesses', .55, CB], ['At the end', .92, GREEN]].map(function (q, j) { var yy = 462 + j * 58; return part(text(846, yy + 8, q[0]) + '<rect x="1016" y="' + (yy - 13) + '" width="168" height="26" rx="6" fill="#EEF0F4"/><rect x="1016" y="' + (yy - 13) + '" width="' + 168 * q[1] + '" height="26" rx="6" fill="' + q[2] + '"/>', KP({ on: 7, wait: L(7, '@guesses') + 150 + j * 260 })); }).join('') + t.note(1184, 636, 'A sketch, no measured values', { on: 7, wait: '@good' }, 'end');
    return { s: s, go: { 7: function (mv) { if (mv) k.pulse('n2', mv, [L(7, '@examples'), L(7, '@changes')]); } } };
  };

  // step 3: the third row, and the assistant in the app
  S[3] = function () {
    var s = roles(1), y = 337, X = 96, xs = [122, 476, 796];
    s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 26) + '" width="1068" height="50" rx="8"/>' + text(xs[0], y + 8, 'AI engineer', B), KP({ on: 1, now: ['1@engineer', '3@third'], wait: 0 })) + t.txt(xs[1], y + 8, 'A ready model', { on: 1, wait: '@model' }) + t.txt(xs[2], y + 8, 'A product feature on it', { on: 1, wait: '@product' });
    s += t.fig(SAM, 170, 566, 1.4, { on: 0, now: ['2@sam'] }, {}, 'Sam') + t.win(540, 412, 400, 224, 'Bill-pay app', 'chat', { on: 2, now: ['2@assistant', '3@feature'], wait: '@assistant' }) + part(k.msg(0, 480, ['When is my bill due?'], { right: 924 }).s, KP({ on: 2, wait: '@support' })) + part(k.msg(556, 542, ['It is due on the 5th.'], { fill: '#E1ECE2' }).s, KP({ on: 2, wait: '@app' }));
    s += t.net(380, 510, .74, 'n3', { on: 1, now: ['1@model'], wait: '@model' }, 'Ready model') + t.ar('M462,518 H516', [528, 518], { on: 2, wait: '@assistant' });
    s += t.tag('A product feature', 1078, 470, { on: 3, now: ['3@feature'], wait: '@feature' }) + t.tag('Starts with?', 1080, 534, { on: 4, now: ['4@starts'], wait: '@starts' }) + t.tag('Ships?', 1080, 598, { on: 4, now: ['4@ships'], wait: '@ships' });
    return { s: s };
  };

  // step 4: the engine, the trips and the car
  S[4] = function () {
    var s = '', a = 246, b = 640, c = 1000, y = 330, ly = 470, W = { x: 1012, y: 330, f: 1.08 };
    s += t.fig(SAM, 420, 640, 1.2, { on: 0, now: ['1@sam'] }, {}) + t.fig(t.BOSS, 484, 640, 1.2, { on: 0, now: ['1@manager', '8@team'] }, { flip: 1 }) + t.ltag('Sam and his manager', 110, 610, { on: 0, off: 8, now: ['1@manager'] });
    s += t.fig(t.MAKER, a - 122, y + 46, 1.7, { on: 2, now: ['2@first'], wait: '@first' }, {}) + t.pic('Engine', a + 22, y + 42, 2.2, { on: 1, now: ['1@car', '2@engines', '5@engine'], wait: '@car' }, { stand: 1 }, [90, 44]);
    s += t.fig(t.TRIPS, b - 116, y + 46, 1.7, { on: 3, now: ['3@second'], wait: '@second' }, { pose: 'hold' }) + t.pic('TripDesk', b + 14, y + 44, 1.9, { on: 3, now: ['3@trips', '6@trips'], wait: '@trips' }, {}, [92, 46]);
    s += t.pic('Workshop', W.x, W.y, W.f, { on: 4, now: ['4@third'], wait: '@third' }) + t.pic('Car', W.x - 8, W.y + 6, 1.95, { on: 4, now: ['4@car', '7@car', '8@car'], wait: '@builds' }, {}, [90, 46]) + t.fig(t.BUILD, W.x - 150, W.y + 2, 1.5, { on: 4, now: ['4@third', '8@person'], wait: '@third' }, {});
    s += t.ar('M' + (a - 20) + ',170 C' + (a + 120) + ',104 820,96 ' + (c - 40) + ',214', [c - 32, 225], { on: 4, wait: '@finished' }, NAVY, { a: 54 }) + t.tag('The engine', 560, 118, { on: 4, off: 8, now: ['4@engine'], wait: '@engine' });
    [['Builds engines', a, 2, '@engines'], ['Studies trips', b, 3, '@trips'], ['Builds the car', c + 12, 4, '@around']].forEach(function (q) { s += t.tag(q[0], q[1], ly + 18, { on: q[2], wait: q[3] }); });
    s += t.tag('ML engineer', a, ly + 72 - 6, { on: 5, now: ['5@machine'], wait: '@machine' }) + t.tag('Data scientist', b, ly + 66, { on: 6, now: ['6@scientist'], wait: '@scientist' }) + t.tag('AI engineer', c + 12, ly + 66, { on: 7, now: ['7@engineer', '8@person'], wait: '@engineer' });
    s += t.tag('Model = engine', a + 14, 200, { on: 5, now: ['5@model'], wait: '@model' });
    s += t.tag('The team needs this person', 1012, 604, { on: 8, now: ['8@needs'], wait: '@needs' });
    return { s: s };
  };

  // step 5: 889 ads as dots, and three bars
  S[5] = function () {
    var s = '', d = ['', '', ''], i, x, y, g = 13.4, cols = 33, X = 100, Y = 172, c;
    for (i = 0; i < 889; i++) { x = X + (i % cols) * g; y = Y + Math.floor(i / cols) * g * 1.17; c = i < 622 ? 0 : i < 875 ? 1 : 2; d[c] += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="8.6" height="11" rx="2"/>'; }
    s += t.txt(X, 140, '889 ads for AI engineers', { on: 0 }, B) + part('<g fill="#C3CAD8">' + d.join('') + '</g>', KP({ on: 0, off: '6@seventy' }));
    s += part('<g fill="' + NAVY + '">' + d[0] + '</g><g fill="#C3CAD8">' + d[1] + '</g><g fill="' + RED + '">' + d[2] + '</g>', KP({ on: 6, off: '7@others', wait: '@seventy' })) + part('<g fill="' + NAVY + '">' + d[0] + '</g><g fill="' + CB + '">' + d[1] + '</g><g fill="' + RED + '">' + d[2] + '</g>', KP({ on: 7, wait: '@others' }));
    s += part('<g fill="' + RED + '">' + d[2] + '</g>', KP({ on: 5, off: '6@seventy', wait: '@percent' }));
    var Z = 620, W = 560, bar = function (y, name, val, w, col, o, now) { return part(text(Z, y, name, B) + '<rect x="' + Z + '" y="' + (y + 16) + '" width="' + W + '" height="40" rx="7" fill="#EEF0F4"/>', KP({ on: o.on, wait: o.wait })) + t.bar(Z, y + 16, w * W, 40, col, { on: o.von || o.on, wait: o.vw || o.wait }) + t.txt(Z + W, y, val, { on: o.von || o.on, wait: o.vw || o.wait }, { a: 'end', s: t.bold }); };
    s += t.card(Z, 236, 500, ['How many jobs are about training?', 'About half, a quarter, a tenth, or less?'], { on: 3, off: 5, now: ['3@guess', '4@many'], wait: '@guess' });
    s += bar(218, 'Training of models', 'Under 2 %', .02, RED, { on: 5, wait: '@under' }) + bar(346, 'Apps on a ready model', 'About 70 %', .7, NAVY, { on: 6, wait: '@seventy' }) + bar(474, 'Platform and backend work', 'About 28.5 %', .285, CB, { on: 7, wait: '@others' });
    s += t.tag('A model sorted the ads: estimates', 830, 594, { on: 8, now: ['8@estimates'], wait: '@sorted' }) + t.note(X, 636, 'Study of AI Shipping Labs, January 2026', { on: 2, wait: '@study' });
    return { s: s };
  };

  // step 6: the skills
  S[6] = function () {
    var s = '', X = 96, Z = 340, W = 480, R = [['RAG', 35.9, '2@rag'], ['Prompts', 29.1, '3@prompts'], ['LLM APIs', 25.4, '3@calls'], ['Model training', 6.4, '6@training']];
    s += t.txt(X, 140, 'Share of the ads that ask for it', { on: 0 }, B);
    R.concat([['Python', 82.5, '4@python']]).forEach(function (r, i) { var y = 196 + (i === 4 ? 0 : i + 1) * 74, p = r[2].split('@'), o = { on: +p[0], wait: '@' + p[1] }, py = i === 4; s += t.txt(Z - 20, y + 8, r[0], { on: 0 }, { a: 'end', s: t.bold }) + part('<rect x="' + Z + '" y="' + (y - 20) + '" width="' + W + '" height="40" rx="7" fill="#EEF0F4"/>', KP({ on: 0 })) + t.bar(Z, y - 20, W * r[1] / 100, 40, py ? TEAL : i === 3 ? RED : NAVY, o) + t.txt(Z + W + 18, y + 8, r[1] + ' %', o); });
    s += t.sheet(960, 170, 224, 256, { on: 2, now: ['2@documents'], wait: '@finds' }) + part(k.page(1010, 226, 1, CB) + k.page(1072, 226, 1, CB) + k.page(1134, 226, 1, CB), KP({ on: 2, wait: '@finds' })) + t.ar('M1072,264 V300', [1072, 312], { on: 2, wait: '@parts' }, NAVY, { a: 90 }) + t.txt(1072, 342, 'The right part', { on: 2, wait: '@right' }, { a: 'middle' }) + t.txt(1072, 376, 'goes to', { on: 2, wait: '@model' }, { a: 'middle' }) + t.txt(1072, 408, 'the model', { on: 2, wait: '@model' }, { a: 'middle' });
    s += t.tag('First: build on a model', 480, 566, { on: 5, now: ['5@build'], wait: '@build' }) + t.tag('Later: training', 760, 566, { on: 6, now: ['6@later'], wait: '@leave' }) + t.note(X, 624, 'Study of AI Shipping Labs, 889 ads, January 2026', { on: 0 });
    return { s: s };
  };

  // step 7: 40 conversations, notes, groups
  S[7] = function () {
    var s = '', i, X = 330, G = [['Wrong document', 4, NAVY, '5@wrong'], ['Wrong number', 2, CB], ['Too long', 1, CB], ['Made up', 1, CB]], bad = [3, 8, 14, 17, 21, 26, 33, 38];
    s += t.fig(SAM, 170, 470, 1.6, { on: 0, now: ['1@sam', '3@he'] }, { pose: 'type' }, 'Sam') + t.txt(X, 140, '40 real conversations', { on: 3, wait: '@forty' }, B);
    s += t.sheet(X - 24, 160, 420, 384, { on: 0 }, '#F6F8FC');
    for (i = 0; i < 40; i++) { var x = X + (i % 8) * 48, y = 184 + Math.floor(i / 8) * 70, z = '<rect x="' + x + '" y="' + y + '" width="36" height="52" rx="6" fill="#fff" stroke="#B9C1D0" stroke-width="1.4"/><rect x="' + (x + 12) + '" y="' + (y + 9) + '" width="18" height="10" rx="4" fill="#DCE5F4"/><rect x="' + (x + 6) + '" y="' + (y + 26) + '" width="20" height="16" rx="4" fill="#E4E1DA"/>'; s += part(z, KP({ on: 3, wait: L(3, '@reads') + i * 28 })); if (bad.indexOf(i) >= 0) s += part('<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="40" height="56" rx="7" fill="none" stroke="' + RED + '" stroke-width="3"/>', KP({ on: 3, wait: L(3, '@notes') + bad.indexOf(i) * 90 })); }
    s += t.tag('A sketch of one week', 516, 352, { on: 2, off: '3@reads', now: ['2@sketch'], wait: '@sketch' });
    s += t.txt(790, 140, 'His notes in groups', { on: 4, wait: '@groups' }, B) + t.ar('M736,350 H772', [784, 350], { on: 4, wait: '@puts' });
    G.forEach(function (g, j) { var y = 196 + j * 84, m, q = ''; for (m = 0; m < g[1]; m++) q += '<rect x="' + (1016 + m * 43) + '" y="' + (y - 19) + '" width="38" height="38" rx="6" fill="' + (j ? '#DCE5F4' : NAVY) + '"/>'; s += part('<rect class="hl" x="794" y="' + (y - 30) + '" width="396" height="60" rx="9"/>' + text(800, y + 8, g[0], j ? {} : B) + q, KP({ on: 4, now: j ? [] : ['5@largest'], wait: L(4, '@groups') + j * 200 })); });
    s += t.tag('This week: the search', 990, 566, { on: 5, now: ['5@search'], wait: '@search' }) + t.note(306, 580, 'Example notes', { on: 4, wait: '@notes' });
    return { s: s };
  };

  // step 8: new pieces, the evals, the customers
  S[8] = function () {
    var s = '', X = 96, i, Q = ['How do I stop autopay?', 'When is the cutoff?', 'Can I get a refund?', 'How much is the late fee?'];
    s += t.txt(X, 140, 'The documents', { on: 0 }, B) + part('<rect class="sheet" x="' + X + '" y="166" width="250" height="330" rx="10"/>', KP({ on: 0, off: '1@divided' }));
    for (i = 0; i < 4; i++) s += part('<g transform="translate(0 ' + (166 + i * 82) + ')">' + lines(X + 24, 22, [200, 160]) + '</g>', KP({ on: 0 })) + part('<rect x="' + X + '" y="' + (162 + i * 82) + '" width="250" height="72" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>', KP({ on: 1, wait: L(1, '@divided') + i * 160 }));
    s += t.tag('New pieces', X + 125, 540, { on: 1, now: ['1@divided'], wait: '@divided' }) + t.ar('M362,330 H420', [432, 330], { on: 2, wait: '@runs' });
    s += t.paper(450, 118, 420, 384, 'The evals: saved questions', TEAL, { on: 2, now: ['2@evals'], wait: '@evals' }) + Q.map(function (q, j) { return t.row(450, 226 + j * 66, 420, q, '', { on: 2, wait: L(2, '@saved') + j * 150 }) + part('<rect x="812" y="' + (204 + j * 66) + '" width="30" height="30" rx="6" fill="#fff" stroke="#B9C1D0" stroke-width="1.6"/>', KP({ on: 2, wait: L(2, '@saved') + j * 150 })) + t.ok(826, 219 + j * 66, { on: 2, wait: L(2, '@check') + j * 220 }); }).join('') + t.tag('A check on each answer', 660, 540, { on: 2, now: ['2@check'], wait: '@check' });
    s += t.ar('M886,330 H944', [956, 330], { on: 3, wait: '@goes' }) + t.fig({ top: '#C07F6E', topD: '#A06353', hair: '#4A3A33', long: 1, pants: '#3F4B66', pantsD: '#323D56' }, 1030, 300, 1.4, { on: 3, now: ['3@customers'], wait: '@customers' }, { pose: 'phone' }) + t.fig({ top: '#8DA3C4', topD: '#6E86AB', hair: '#2F2624', cut: 'short', skin: '#A97C5F', skinD: '#946A50', pants: '#4F5668', pantsD: '#3E4556' }, 1122, 300, 1.4, { on: 3, now: ['3@customers'], wait: '@customers' }, { pose: 'phone', flip: 1 }) + t.tag('Customers', 1076, 350, { on: 3, now: ['3@customers'], wait: '@customers' });
    s += t.sheet(974, 404, 210, 130, { on: 3, now: ['3@cost'], wait: '@watches' }) + part(text(994, 438, 'Cost', B) + '<path d="M994,512 H1164" stroke="#C3CAD8" stroke-width="1.6"/><path d="M996,494 L1024,486 L1052,490 L1080,474 L1108,480 L1136,468 L1162,472" fill="none" stroke="' + NAVY + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 3, wait: '@watches' })) + t.note(450, 600, 'Example questions and example cost', { on: 2, wait: '@saved' });
    return { s: s };
  };

  // step 9: the time and the ads
  S[9] = function () {
    var s = '', X = 96, W = 1088, y1 = 180, y2 = 384;
    s += t.txt(X, y1 - 24, 'Development time', { on: 0 }, B) + part('<rect x="' + X + '" y="' + y1 + '" width="' + W + '" height="60" rx="9" fill="#EEF0F4"/>', KP({ on: 0 }));
    s += t.bar(X, y1, W * .6, 60, NAVY, { on: 2, wait: '@sixty' }) + part('<path d="M' + (X + W * .6 - 8) + ',' + y1 + ' H' + (X + W * .8) + ' V' + (y1 + 60) + ' H' + (X + W * .6 - 8) + ' Z" fill="' + CB + '"/>', KP({ on: 2, wait: '@eighty' })) + t.txt(X + 24, y1 + 39, 'Errors and evaluation: 60 to 80 %', { on: 2, wait: '@errors' }, { s: 'font-weight:650;fill:#fff' });
    s += t.tag('Prompt writing is only a small part', X + W * .8 - 30, y1 + 98, { on: 1, now: ['1@prompt'], off: 4, wait: '@prompt' }) + t.note(X, y1 + 90, 'Hamel Husain and Shreya Shankar, about their own work', { on: 2, wait: '@teachers' });
    s += t.txt(X, y2 - 24, 'Ads that name evaluation', { on: 3, wait: '@ads' }, B) + part('<rect x="' + X + '" y="' + y2 + '" width="' + W + '" height="60" rx="9" fill="#EEF0F4"/>', KP({ on: 3, wait: '@ads' })) + t.bar(X, y2, W * .045, 60, RED, { on: 3, wait: '@five' }) + t.txt(X + W * .045 + 18, y2 + 39, '4.5 %', { on: 3, wait: '@five' }, B) + t.note(X, y2 + 90, 'Study of AI Shipping Labs, 889 ads', { on: 3, wait: '@ads' });
    s += t.fig(SAM, 150, 610, 1.2, { on: 0, now: [] }, {}) + t.card(260, 530, 400, ['1. Read real outputs'], { on: 4, now: ['4@read'], wait: '@read' }, TEAL) + t.card(700, 530, 400, ['2. Test each change'], { on: 4, now: ['4@test'], wait: '@test' }, TEAL);
    return { s: s };
  };
})();
