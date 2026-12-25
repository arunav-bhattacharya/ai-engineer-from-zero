/* Steps 1 to 9: the command that stops, the big folder, the projects, the manifest, the clean folder, the two kitchens. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE, KATE = t.KATE, PX = 812, PW = 372;
  // a file: a small page and its name
  var file = t.file = function (x, y, w, s, o, c) { return k.part(t.hl(x, y, w, 46, 10) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="9" fill="' + (c || '#F3F5FA') + '" stroke="#C3CAD8" stroke-width="1.5"/>' + k.page(x + 24, y + 23, .6) + k.text(x + 44, y + 31, s), t.KP(o)); };
  var NEW = '#F6E9E4', OWN = '#DCE5F4';

  // step 1
  S[1] = function () {
    var s = t.desk(ZOE, 250, 532, 1.6, { on: 0, now: ['1@zoe', '5@zoe', '8@zoe'] }, 'Zoe') + t.desk(KATE, 960, 532, 1.6, { on: 0, now: ['1@kate', '2@kate', '7@kate'] }, 'Kate');
    s += t.card(446, 486, 300, ['Zoe wants a job', 'Kate reviews her work'], { on: 1, off: '8@fault', now: ['1@job'], wait: '@job' }, '#5E9698');
    s += t.win(620, 112, 564, 230, "The computer of Kate", 'code', { on: 2, now: ['2@copies', '3@stops'], wait: '@copies' }) + t.mono(646, 212, '-m helper.protected_check', { on: 2, wait: '@runs' }) + t.res(646, 232, 'It stops', 0, { on: 3, now: ['3@stops'], wait: '@stops' }) + t.txt(646, 318, 'One file is not there', { on: 4, now: ['4@file'], wait: '@file' }, { s: t.BADT });
    s += t.win(96, 112, 484, 230, 'The Mac of Zoe', 'code', { on: 6, now: ['6@mac'], wait: '@her' }) + t.txt(122, 212, 'The same project', { on: 6, wait: '@own' }) + t.res(122, 238, 'All tests pass', 1, { on: 6, now: ['6@pass'], wait: '@tests' });
    s += t.tag('How can Zoe find it first?', 600, 530, { on: 8, now: ['8@find', 9], wait: '@find' });
    return { s: s, dy: 6 };
  };

  // step 2: the big folder
  S[2] = function () {
    var s = t.paper(96, 112, 700, 480, 'One big folder: many lessons', '#8793AC', { on: 0, now: ['3@folder', '4@every'] });
    s += [['rag/utils.py', 0], ['research/ledger.py', 0], ['protected_starter.py', 1]].map(function (q, i) { return file([122, 122, 480][i], [182, 238, 182][i], [264, 264, 276][i], q[0], { on: 0, now: ['4@file'].concat(q[1] ? ['5@file'] : []) }, q[1] ? NEW : 0); }).join('');
    s += t.sheet(122, 330, 648, 236, { on: 0, now: ['2@project', '5@project'] }) + t.bt(146, 372, 'Her project: the helper', { on: 0 }) + file(146, 396, 262, 'helper/identity.py', { on: 0 }, OWN) + file(146, 460, 262, 'helper/payments.py', { on: 0 }, OWN) + file(430, 396, 262, 'helper/protected.py', { on: 0 }, OWN);
    s += t.v(720, 238, 372, { on: 5, wait: '@finds' }, RED) + t.res(430, 466, 'It takes one more file', 0, { on: 5, now: ['5@another'], wait: '@another' });
    s += t.person(ZOE, 1000, 400, 2.3, { on: 0, off: '7@packages', now: ['1@zoe', '3@she'] }, {}, 'Zoe') + t.paper(830, 112, 354, 320, 'Installed packages', '#A394B8', { on: 7, now: ['7@packages'], wait: '@packages' }) + ['faker', 'pytest', 'rank_bm25'].map(function (q, i) { return t.row(830, 226 + i * 70, 354, q, i < 2 ? 'on the list' : 'forgotten', { on: 7, now: i > 1 ? ['8@forgot'] : [], wait: L(7, '@packages') + 300 + i * 250 }, i > 1 ? { s: t.BADT } : { s: 'font-weight:400' }); }).join('');
    s += t.tag('Python gives no warning', 1006, 550, { on: 6, now: ['6@warning'], wait: '@warning' });
    return { s: s, dy: 6 };
  };

  // step 3: the wrong question
  S[3] = function () {
    var s = t.person(KATE, 180, 400, 2.2, { on: 0, now: ['1@kate', '5@kate'] }, {}, 'Kate') + t.paper(310, 112, 420, 330, 'What Kate has', '#5E9698', { on: 0, now: ['2@only'] });
    s += file(336, 192, 368, 'The files of the project', { on: 1, now: ['2@files'], wait: 0 }, OWN) + file(336, 262, 368, 'The packages that it names', { on: 2, now: ['2@packages'], wait: '@packages' }, OWN) + t.dash(336, 334, 368, 76, 'protected_starter.py', { on: 2, wait: '@names' });
    s += t.person(ZOE, 970, 380, 1.9, { on: 0, off: '3@tests' }, { flip: 1 }, 'Zoe') + t.card(770, 122, 414, ['Zoe tests this', 'works next to all her files'], { on: 3, now: ['3@wrong', '4@works'], wait: '@tests' }, RED) + t.no(1150, 170, { on: 3, wait: '@wrong' }) + t.card(770, 276, 414, ['Kate needs this', 'works alone'], { on: 5, now: ['5@alone'], wait: '@needs' }, GREEN) + t.ok(1150, 324, { on: 5, wait: '@alone' });
    s += t.card(310, 490, 874, ['The trap', 'Your computer can load files that your project does not list'], { on: 6, now: ['6@load'], wait: '@computer' }, '#C9A66B');
    return { s: s, dy: 6 };
  };

  // step 4: the projects
  S[4] = function () {
    var s = [['The helper', 'bill payments, protected', 'the capstone', 'always first', 3, '@capstone', '4@helper', '#5E9698'], ['Search', 'keyword against hybrid', 'a small project', 'ten minutes to read', 6, '@search', '6@ten', '#8793AC'], ['Research agent', 'with its evidence', 'after its two lessons', 'the third one', 7, '@research', '7@third', '#A394B8']].map(function (q, i) {
      var x = 96 + i * 372; return t.paper(x, 112, 344, 236, q[0], q[7], { on: q[4], now: [q[4] + q[5], q[6]], wait: q[5] }) + [q[1], q[2]].map(function (w, j) { return t.txt(x + 26, 214 + j * 42, w, { on: q[4], wait: L(q[4], q[5]) + 400 + j * 300 }); }).join('') + t.bt(x + 26, 314, q[3], { on: q[4], wait: L(q[4], q[5]) + 1100 }); }).join('');
    s += t.desk(ZOE, 640, 340, 2.3, { on: 0, off: '3@capstone', now: ['1@zoe'] }, 'Zoe') + t.desk(ZOE, 640, 524, 1.5, { on: 3, wait: '@capstone', now: ['5@she'] }, 'Zoe') + t.tag('What does she show?', 270, 500, { on: 1, now: ['1@show'], wait: '@chooses' }) + t.tag('Two or three are enough', 1000, 500, { on: 2, now: ['2@enough'], wait: '@two' });
    return { s: s, dy: 6 };
  };

  // step 5: the manifest
  S[5] = function () {
    var X = 96, W = 640, s = t.paper(X, 112, W, 480, 'The manifest of the helper', '#5E9698', { on: 0, now: ['1@manifest', '6@list'] });
    s += [['Files', 'helper/identity.py, ...', 2, '@files'], ['Packages', 'faker==40.43.0', 2, '@packages'], ['Command', '-m helper.protected_check', 3, '@commands'], ['Its line', '10 of 10 cases hold', 3, '@line']].map(function (q, i) { var y = 184 + i * 98; return k.part(t.hl(X + 24, y, W - 48, 82) + '<rect x="' + (X + 24) + '" y="' + y + '" width="' + (W - 48) + '" height="82" rx="10" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>' + k.text(X + 46, y + 50, q[0], t.B) + k.mono(X + 190, y + 50, q[1]), { on: q[2], now: [q[2] + q[3]], wait: i ? q[3] : 0, cls: 'keep' }); }).join('');
    s += t.person(ZOE, 1050, 330, 2.1, { on: 0, now: [] }, { flip: 1 }, 'Zoe') + t.answer(790, 128, ['Extra work?'], { on: 4, now: ['4@extra'], wait: '@extra' });
    s += t.box(790, 420, 394, 78, 'code', 'A script reads it', { on: 5, now: ['5@script'], wait: '@script' }) + t.h(748, 780, 459, { on: 5, wait: '@read' }) + t.tag('On the list = in the project', 987, 556, { on: 6, now: ['6@project'], wait: '@names' });
    return { s: s, dy: 6 };
  };

  // step 6: the clean folder
  S[6] = function () {
    var A = 96, B = 724, W = 460, F = ['helper/identity.py', 'helper/payments.py', 'helper/protected.py'], s = t.paper(A, 112, W, 480, 'The Mac of Zoe', '#8793AC', { on: 0, now: ['4@rest'] });
    s += F.map(function (q, i) { return file(A + 26, 186 + i * 60, 280, q, { on: 0, now: ['2@files'] }, OWN); }).join('') + t.txt(A + 322, 278, 'on the list', { on: 0 }, t.B) + ['protected_starter.py', 'rag/utils.py', 'research/ledger.py'].map(function (q, i) { return file(A + 26, 396 + i * 60, 280, q, { on: 0, now: ['4@rest'] }); }).join('') + t.txt(A + 322, 488, 'not on it', { on: 0 }, { s: t.BADT });
    s += t.person(KATE, 954, 420, 2.2, { on: 0, off: '2@makes', now: ['1@kate'] }, { flip: 1 }, 'Kate') + t.paper(B, 112, W, 480, 'A new, empty folder', GREEN, { on: 2, now: ['2@empty'], wait: '@makes' });
    s += F.map(function (q, i) { return file(B + 26, 186 + i * 60, 280, q, { on: 2, wait: L(2, '@copies') + 200 + i * 350 }, OWN); }).join('') + t.h(568, 712, 269, { on: 2, wait: '@copies' }) + t.box(B + 26, 392, W - 52, 74, 'code', 'The project runs here', { on: 3, now: ['3@runs'], wait: '@runs' });
    s += t.dash(B + 26, 492, W - 52, 76, 'Python cannot see the rest', { on: 4, now: ['4@see'], wait: '@cannot' }) + t.h(712, 568, 530, { on: 4, wait: '@see' }, RED) + t.no(640, 530, { on: 4, wait: '@rest' });
    return { s: s, dy: 6 };
  };

  // step 7: the studio
  var cook = function (u, v, o) { return t.put('Cook', u, v, 0, .95, o, t.COOK); };
  S[7] = function () {
    var s = t.hall('Kitchen') + t.put('Cook', 66, 30, 0, .9, { on: 0, now: ['3@helper'] }, Object.assign({ flip: 1 }, t.HELP)) + cook(-34, 14, { on: 0, now: ['2@studio'] }) + t.put('CookCounter', -30, -14, 0, 1.15, { on: 0 }, { items: 1 }, 0, 30) + t.put('CreamSoup', -8, -26, 35, 1.1, { on: 2, now: ['2@dish'], wait: '@dish' }, {}, 0, 14) + t.put('StudioCamera', 64, -40, 0, 1.05, { on: 0, now: ['1@show'] }, {}, 0, 18);
    var a = t.at(-30, -8, 52), h = t.at(66, 30, 74);
    s += t.pin(200, 118, 'Salt', a, { on: 3, now: ['3@salt', '4@salt'], wait: '@salt' }) + t.pin(640, 128, 'Warm oven', h, { on: 3, now: ['3@oven'], wait: '@oven' });
    s += t.paper(PX, 112, PW, 290, 'Recipe card: soup', '#C9A66B', { on: 0, now: ['4@card'] }) + t.txt(PX + 24, 212, 'Carrots and cream', { on: 0 }) + t.txt(PX + 24, 256, 'Cook for 30 minutes', { on: 0 }) + t.dash(PX + 24, 296, PW - 48, 80, 'Salt?', { on: 4, now: ['4@nobody'], wait: '@nobody' });
    s += t.person(KATE, 872, 560, 1.35, { on: 5, now: ['5@viewer'], wait: '@viewer' }, {}) + t.bt(930, 470, 'A viewer at home', { on: 5, wait: '@home' }) + t.res(930, 500, 'The dish fails', 0, { on: 5, now: ['5@fails'], wait: '@fails' });
    return { s: s };
  };

  // step 8: the empty kitchen
  S[8] = function () {
    var s = t.hall('BareKitchen') + cook(-34, 14, { on: 2, now: ['2@cook', '4@he'], wait: '@cook' }) + t.put('CookCounter', -30, -14, 0, 1.15, { on: 0 }, {}, 0, 30) + t.put('Veg', -56, -12, 35, 1.15, { on: 2, now: ['2@things'], wait: '@only' }, {}, 0, 14) + t.put('CreamSoup', -8, -18, 35, 1.1, { on: 3, now: ['3@dish'], wait: '@dish' }, {}, 0, 14) + t.put('Salt', -30, -8, 35, 1.2, { on: 5, now: ['5@salt'], wait: '@salt' }, {}, 0, 12);
    s += t.pin(640, 128, 'Nothing here', t.at(20, 60, 34), { on: 1, now: ['1@empty'], wait: '@empty' });
    s += t.paper(PX, 112, PW, 290, 'Recipe card: soup', '#C9A66B', { on: 0, now: ['2@card'] }) + t.txt(PX + 24, 212, 'Carrots and cream', { on: 0 }) + t.txt(PX + 24, 256, 'Cook for 30 minutes', { on: 0 }) + t.res(PX + 24, 310, 'Add one spoon of salt', 1, { on: 5, now: ['5@writes'], wait: '@writes' });
    s += t.res(PX + 24, 440, 'The dish has no salt', 0, { on: 3, now: ['3@salt'], wait: '@no' }) + t.card(PX, 508, PW, ['He finds the fault', 'before a viewer does'], { on: 4, now: ['4@fault'], wait: '@sees' }, GREEN);
    return { s: s };
  };

  // step 9: the names
  S[9] = function () {
    var s = t.hall('BareKitchen') + cook(-34, 14, { on: 0 }) + t.put('CookCounter', -30, -14, 0, 1.15, { on: 0 }, {}, 0, 30) + t.put('Veg', -56, -12, 35, 1.15, { on: 0 }, {}, 0, 14) + t.put('CreamSoup', -8, -18, 35, 1.1, { on: 0, now: ['6@dish'] }, {}, 0, 14);
    s += t.pin(640, 128, 'Clean folder', t.at(20, 60, 34), { on: 3, now: ['3@clean'], wait: '@clean' }) + t.pin(200, 606, 'The project', t.at(-56, -18, 34), { on: 2, now: ['2@manifest'], wait: '@manifest' });
    s += [['Studio', "Zoe's Mac", 1, '@mac'], ['Recipe card', 'manifest', 2, '@manifest'], ['Empty kitchen', 'clean folder', 3, '@clean'], ['Viewer', 'Kate', 4, '@kate']].map(function (q, j) { var y = 112 + j * 72; return k.part(t.hl(PX, y, PW, 58) + '<rect class="sheet" x="' + PX + '" y="' + y + '" width="' + PW + '" height="58" rx="10"/>' + k.text(PX + 20, y + 37, q[0]), { on: 0, now: [q[2] + q[3]], cls: 'keep' }) + t.txt(PX + PW - 20, y + 37, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: t.bold }); }).join('');
    s += t.paper(PX, 414, PW, 190, 'One thing is different', '#C9A66B', { on: 5, now: ['5@different'], wait: '@different' }) + t.txt(PX + 24, 514, 'Dish: comes to the table', { on: 6, wait: '@comes' }) + t.txt(PX + 24, 562, 'Program: stops at once', { on: 6, wait: '@stops' }, { s: t.BADT });
    return { s: s };
  };
})();
