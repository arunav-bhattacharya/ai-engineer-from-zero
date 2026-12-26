/* Steps 1 to 9: three ads, two questions, the car, the real jobs, the model as a service, two answers to one question. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SAM = k.CAST.Sam, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', PL = '#84749B';
  function lines(x, y, ws) { return ws.map(function (w, i) { return '<path d="M' + x + ',' + (y + i * 20) + ' h' + w + '" stroke="#D3D8E3" stroke-width="6" stroke-linecap="round"/>'; }).join(''); }

  S[2] = function () {
    var s = '', X = 300, W = 280, G = 24, A = [['AI Engineer', 'Payments Support', TEAL], ['ML Engineer', 'Risk', PL], ['AI Platform', 'Engineer', OL]], w = ['@sends', '@job', '@ads'];
    s += t.fig(SAM, 170, 470, 1.6, { on: 0, now: ['1@sam', '5@backend'] }, { pose: 'phone' }, 'Sam');
    s += t.msg(X, 112, ['Which of these people do we need?'], { on: 1, now: ['2@question'], wait: '@manager' }, { fill: '#F0EDE6' }) + t.note(X + 440, 143, 'Message of the manager', { on: 1, wait: '@manager' });
    A.forEach(function (a, i) { var x = X + i * (W + G); s += t.paper(x, 196, W, 236, a[0], a[2], { on: 1, now: ['1@ads', '2@which', '3@titles'], wait: L(1, '@three') + i * 260 }) + part(text(x + 26, 294, a[1]) + lines(x + 28, 330, [210, 170, 220, 130]), KP({ on: 1, wait: L(1, '@three') + i * 260 })); });
    s += t.tag('The titles sound alike', X + 444, 480, { on: 3, now: ['3@alike'], off: 4, wait: '@alike' });
    s += t.card(X, 476, 430, ['What does an AI engineer do?', 'One week, from day to day'], { on: 4, now: ['4@engineer'], wait: '@engineer' }, TEAL) + t.card(X + 456, 476, 432, ['What does Sam know already?', 'He builds backends'], { on: 5, now: ['5@backend'], wait: '@developer' }, OL);
    s += t.note(X, 618, 'Fake ads for practice', { on: 1, wait: '@ads' });
    return { s: s };
  };

  function roles(all) {
    var X = 96, Y = 112, s = '', xs = [X + 26, X + 380, X + 700], H = 66, R = [['Data scientist', 'Business data', 'Reports, forecasts, a predictor', '5@scientist', '5@starts', '5@ships', 5], ['Machine learning engineer', 'Training data', 'A trained model', '6@machine', '6@starts', '6@ships', 6]];
    var N = function (q) { return all ? { on: 0 } : { on: +q.split('@')[0], wait: '@' + q.split('@')[1] }; };
    s += t.sheet(X, Y, 1088, 256, all ? { on: 0 } : { on: 2, wait: '@questions' }) + part(text(xs[0], Y + 38, 'Role', B) + '<path class="rule" d="M' + X + ',' + (Y + 58) + ' h1088"/>', KP(all ? { on: 0 } : { on: 2, wait: '@questions' }));
    s += t.txt(xs[1], Y + 38, 'Starts with', all ? { on: 0 } : { on: 3, wait: '@start' }, B) + t.txt(xs[2], Y + 38, 'Ships', all ? { on: 0 } : { on: 4, wait: '@ship' }, B);
    R.forEach(function (r, i) { var y = Y + 58 + H * (i + .5); s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 25) + '" width="1068" height="50" rx="8"/>' + text(xs[0], y + 8, r[0], B), KP(Object.assign({ now: all ? [] : [r[3]] }, N(r[3])))) + t.txt(xs[1], y + 8, r[1], N(r[4])) + t.txt(xs[2], y + 8, r[2], N(r[5])); });
    return s;
  }
  S[3] = function () {
    var s = roles(0), i, y = 520;
    s += t.fig(SAM, 1090, 580, 1.5, { on: 0, off: 7, now: ['1@sam', '2@he'] }, { flip: 1 }, 'Sam') + t.ltag('What do they start with?', 420, 456, { on: 3, off: 5, now: ['3@start'], wait: '@start' }) + t.ltag('What do they ship?', 420, 520, { on: 4, off: 5, now: ['4@ship'], wait: '@ship' });
    s += [['AI Engineer', 190], ['ML Engineer', 366], ['AI Platform Engineer', 590]].map(function (q) { return t.tag(q[0], q[1], 456, { on: 0, off: 3, now: ['1@titles'] }); }).join('');
    s += t.tag('The titles do not help', 372, 530, { on: 1, off: 3, wait: '@not' });
    // training: a pile of examples, the program, its guesses
    s += t.txt(96, 428, 'Training', { on: 8, now: ['8@training'], wait: '@training' }, B);
    for (i = 0; i < 21; i++) s += part(k.page(112 + (i % 7) * 43, 466 + Math.floor(i / 7) * 52, .78, CB), KP({ on: 7, wait: L(7, '@many') + i * 45 }));
    s += t.tag('Very many examples', 242, 624, { on: 7, now: ['7@examples'], wait: '@examples' }) + t.ar('M410,' + y + ' H506', [518, y], { on: 7, wait: '@examples' });
    s += t.net(622, y - 8, .9, 'n2', { on: 7, now: ['7@changes'], wait: '@program' }, 'It changes a little') + t.ar('M720,' + y + ' H810', [822, y], { on: 7, wait: '@guesses' });
    s += [['Early guesses', .2, RED], ['Later guesses', .55, CB], ['At the end', .92, GREEN]].map(function (q, j) { var yy = 462 + j * 58; return part(text(846, yy + 8, q[0]) + '<rect x="1016" y="' + (yy - 13) + '" width="168" height="26" rx="6" fill="#EEF0F4"/><rect x="1016" y="' + (yy - 13) + '" width="' + 168 * q[1] + '" height="26" rx="6" fill="' + q[2] + '"/>', KP({ on: 7, wait: L(7, '@guesses') + 150 + j * 260 })); }).join('') + t.note(1184, 636, 'A sketch, no measured values', { on: 7, wait: '@good' }, 'end');
    return { s: s, go: { 7: function (mv) { if (mv) k.pulse('n2', mv, [L(7, '@examples'), L(7, '@changes')]); } } };
  };

  S[4] = function () {
    var v = k.studio, P = { x: 376, y: 492, rx: -10, ry: -15 }, PART = [['Your rules', -76], ['Tests', 76], ['Cost limit', 113]], none = { x: 0, y: 0, o: 0 };
    var s = roles(1), y = 337, X = 96, xs = [122, 476, 796];
    s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 26) + '" width="1068" height="50" rx="8"/>' + text(xs[0], y + 8, 'AI engineer', B), KP({ on: 1, now: ['1@engineer', '3@third'], wait: 0 })) + t.txt(xs[1], y + 8, 'A ready model', { on: 1, wait: '@model' }) + t.txt(xs[2], y + 8, 'A product feature on it', { on: 1, wait: '@product' });
    s += t.fig(SAM, 142, 566, 1.24, { on: 0, now: ['2@sam'] }, {}, 'Sam') + k.work.phone(560, 384, 340, { on: 2, now: ['2@assistant', '3@feature'], wait: '@assistant' }, { h: 260, name: 'Bill-pay app' }) + k.work.chat(560, 384, 340, [{ me: 1, t: 'When is my bill due?', o: { on: 2, wait: '@support' } }, { t: 'It is due on the 5th.', o: { on: 2, wait: '@app' } }], { at: 98 });
    s += v.scene(v.shade('g4u', 240, 40, .16) + k.prod3('g4m', 168, 112) + PART.map(function (q, i) { return k.slab3('g4p' + i, q[0], 180); }).join(''), { on: 1, wait: 0 }, 'g4c', [2600, '30% 70%']) + t.ar('M484,508 H530', [542, 508], { on: 2, wait: '@assistant' });
    s += t.tag('A product feature', 1078, 470, { on: 3, now: ['3@feature'], wait: '@feature' }) + t.tag('Starts with?', 1080, 534, { on: 4, now: ['4@starts'], wait: '@starts' }) + t.tag('Ships?', 1080, 598, { on: 4, now: ['4@ships'], wait: '@ships' });
    function rest(n) { v.move('g4m', false, [[0, n ? P : none]]); v.move('g4u', false, [[0, n ? { x: 376, y: 634 } : none]]); PART.forEach(function (q, i) { v.move('g4p' + i, false, [[0, n ? v.on(P, { x: 0, y: q[1] }) : none]]); }); }
    return { s: s, go: { 0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; v.move('g4m', true, v.slide(P, L(1, '@model') - 100, 700, -240)); PART.forEach(function (q, i) { v.move('g4p' + i, true, k.lock3(P, q[1], L(1, '@product') + i * 230)); }); },
      2: function () { rest(2); }, 3: function () { rest(3); }, 4: function () { rest(4); } } };
  };

  // the three places. m: 0 the comparison, 1 the names of the jobs
  function places(m) {
    var s = '', a = 246, b = 640, c = 1000, y = 330, ly = 470, W = { x: 1012, y: 330, f: 1.08 };
    // 1: the two people, large, and a finished car; from sentence 2 they are small below the three places
    s += t.fig(SAM, 290, 500, 2.6, { on: 0, off: 2, now: ['1@sam'] }, {}) + t.fig(t.BOSS, 450, 500, 2.6, { on: 0, off: 2, now: ['1@manager'] }, { flip: 1 }) + t.tag('Sam and his manager', 370, 580, { on: 0, off: 2, now: ['1@manager'] }) + t.pic('Car', 880, 440, 3.3, { on: 1, off: 2, now: ['1@car'], wait: '@car' }, {}, [150, 76]);
    s += t.fig(SAM, 420, 640, 1.2, { on: 2, now: [] }, {}) + t.fig(t.BOSS, 484, 640, 1.2, { on: 2, now: [] }, { flip: 1 }) + t.ltag('Sam and his manager', 110, 610, { on: 2, now: [] });
    s += t.fig(t.MAKER, a - 122, y + 46, 1.7, { on: 2, now: ['2@first'], wait: '@first' }, {}) + t.pic('Engine', a + 22, y + 42, 2.2, { on: 2, now: ['2@engines'], wait: '@engines' }, { stand: 1 }, [90, 44]);
    s += t.fig(t.TRIPS, b - 116, y + 46, 1.7, { on: 3, now: ['3@second'], wait: '@second' }, { pose: 'hold' }) + t.pic('TripDesk', b + 14, y + 44, 1.9, { on: 3, now: ['3@trips'], wait: '@trips' }, {}, [92, 46]);
    s += t.pic('Workshop', W.x, W.y, W.f, { on: 4, now: ['4@third'], wait: '@third' }) + t.pic('Car', W.x - 8, W.y + 6, 1.95, { on: 4, now: ['4@car', '5@car'], wait: '@builds' }, {}, [90, 46]) + t.fig(t.BUILD, W.x - 150, W.y + 2, 1.5, { on: 4, now: ['4@third'], wait: '@third' }, {});
    s += t.ar('M' + (a - 20) + ',170 C' + (a + 120) + ',104 820,96 ' + (c - 40) + ',214', [c - 32, 225], { on: 4, wait: '@finished' }, NAVY, { a: 54 }) + t.tag('The engine', 560, 118, { on: 4, now: ['4@engine'], wait: '@engine' });
    [['Builds engines', a, 2, '@engines'], ['Studies trips', b, 3, '@trips'], ['Builds the car', c + 12, 4, '@around']].forEach(function (q) { s += t.tag(q[0], q[1], ly + 18, { on: q[2], wait: q[3] }); });
    s += t.tag('Takes a long time', a, 546, { on: 2, off: 4, now: ['2@long'], wait: '@takes' });
    return s;
  }
  S[5] = function () { return { s: places() + t.tag('Customers drive it', 1012, 560, { on: 5, now: ['5@customers'], wait: '@customers' }) }; };

  // step 7: the names of the jobs
  S[7] = function () {
    var s = '', X = [100, 474, 848], w = 336, o0 = { on: 0 };
    s += t.fig(t.MAKER, 176, 276, 1.5, { on: 0, now: ['2@machine'] }, {}) + t.pic('Engine', 316, 274, 1.9, { on: 0, now: ['2@model', '2@engine'] }, { stand: 1 }, [80, 40]);
    s += t.fig(t.TRIPS, 540, 276, 1.5, { on: 0, now: ['3@person'] }, { pose: 'hold' }) + t.pic('TripDesk', 676, 274, 1.6, { on: 0, now: ['3@trips'] }, {}, [80, 40]);
    s += t.fig(t.BUILD, 908, 276, 1.5, { on: 0, now: ['4@builds', '7@person'] }, {}) + t.pic('Car', 1062, 272, 1.8, { on: 0, now: ['4@car', '7@car'] }, {}, [90, 46]);
    [['Builds the engine', 'ML engineer', 2, '@machine', '#84749B'], ['Studies the trips', 'Data scientist', 3, '@scientist', '#8DA3C4'], ['Builds the car', 'AI engineer', 4, '@engineer', '#5E9698']].forEach(function (r, i) {
      s += t.txt(X[i] + w / 2, 354, r[0], o0, { a: 'middle' }) + t.card(X[i] + 60, 378, w - 120, [r[1]], { on: r[2], now: [r[2] + r[3]].concat(i === 2 ? ['7@engineer'] : []), wait: r[3] }, r[4]);
    });
    s += t.tag('Engine = model', 316, 128, { on: 2, now: ['2@model'], wait: '@model' }) + t.tag('Car = product', 1062, 128, { on: 4, now: ['4@product'], wait: '@product' });
    s += t.sheet(100, 470, 1084, 158, { on: 5, now: [], wait: '@brake' }) + t.txt(128, 512, 'Brake test = eval', { on: 5, now: ['5@eval'], wait: '@eval' }, B);
    s += t.txt(128, 556, 'Question: When is my bill due?', { on: 6, wait: '@question' }) + t.txt(128, 598, 'Check: does the answer name the 5th?', { on: 6, wait: '@check' }) + t.ar('M570,576 H664', [676, 576], { on: 6, wait: '@answer' }, GREEN) + t.txt(700, 584, 'It is due on the 5th.', { on: 6, wait: '@answer' }) + t.ok(938, 576, { on: 6, wait: '@model' });
    return { s: s };
  };

  S[6] = function () {
    var f = 1.75, X = 560, Y = 370, s = '', P = PRO.Q, at = function (u, v) { var q = P(0, 0, u, v); return [X + f * q[0], Y + f * q[1]]; }, a = at(-120, 0), e1 = at(26, 0), e2 = at(44, 0), mark = function (u) { var c = at(u, -23), d = at(u, 23); return 'M' + c + ' L' + d; };
    s += t.pic('TestTrack', X, Y, f, { on: 0, now: [] }, { U: 190, line: 96 });
    s += part('<path d="' + mark(68) + '" stroke="#2C4273" stroke-width="5" stroke-linecap="round"/>', KP({ on: 3, wait: '@stops' })) + part('<path d="' + mark(86) + '" stroke="#5C8A67" stroke-width="5" stroke-linecap="round"/>', KP({ on: 3, wait: '@different' }));
    s += part('<g id="car5">' + k.halo(a[0], a[1], 76, 36) + draw('Car', a[0], a[1], f) + '</g>', KP({ on: 0, now: ['1@car', '2@brakes'] }));
    var w = at(96, 34), bd = at(-60, 62);
    s += t.fig(t.BUILD, 830, 330, 1.5, { on: 0, now: ['1@person'] }, { flip: 1 }) + t.tag('Builder of the car', 960, 270, { on: 0, now: ['1@person'] });
    s += t.tag('Same speed, two times', 230, 440, { on: 2, off: 4, now: ['2@speed'], wait: '@two' }) + t.tag('First stop', at(68, -23)[0] - 92, 590, { on: 3, now: ['3@stops'], wait: '@stops' }, { from: 0 }) + t.tag('Second stop', at(86, -23)[0] + 40, 612, { on: 3, now: ['3@different'], wait: '@different' });
    var l1 = at(68, -23), l2 = at(86, -23); s += part('<path class="lead" d="M' + l1 + ' L' + (l1[0] - 40) + ',' + 570 + '"/>', KP({ on: 3, wait: '@stops' })) + part('<path class="lead" d="M' + l2 + ' L' + (l2[0] + 10) + ',' + 592 + '"/>', KP({ on: 3, wait: '@different' }));
    s += t.card(820, 110, 364, ['Stop at one exact place?'], { on: 4, now: ['4@exact'], wait: '@ask' }, RED) + t.no(1156, 141, { on: 4, wait: '@exact' });
    s += t.card(300, 110, 440, ['Stop before the white line?'], { on: 5, now: ['5@before'], wait: '@asks' }, GREEN) + t.ok(710, 141, { on: 5, wait: '@before' }) + t.tag('White line', 960, 590, { on: 5, now: ['5@line'], wait: '@white' });
    var ln = at(99, 23); s += part('<path class="lead" d="M' + ln + ' L920,570"/>', KP({ on: 5, wait: '@white' }));
    var D = function (p) { return [p[0] - a[0], p[1] - a[1]]; };
    return { s: s, go: { 0: function () { k.fly('car5', false, [[0, [0, 0], 1]]); }, 1: function () { k.fly('car5', false, [[0, [0, 0], 1]]); },
      2: function (mv) { k.fly('car5', mv, [[0, [0, 0], 1], [L(2, '@tests'), [0, 0], 1, 'cubic-bezier(.3,.1,.2,1)'], [L(2, '@tests') + 1700, D(e1), 1]]); },
      3: function (mv) { var T = L(3, '@slightly'); k.fly('car5', mv, [[0, D(e1), 1], [Math.max(100, T - 900), D(e1), 1], [Math.max(300, T - 650), D(e1), 0], [Math.max(320, T - 630), [0, 0], 0], [Math.max(500, T - 400), [0, 0], 1, 'cubic-bezier(.3,.1,.2,1)'], [T + 1300, D(e2), 1]]); },
      4: function () { k.fly('car5', false, [[0, D(e2), 1]]); }, 5: function () { k.fly('car5', false, [[0, D(e2), 1]]); } } };
  };

  S[8] = function () {
    var s = '', d = ['', '', ''], i, x, y, g = 13.4, cols = 33, X = 100, Y = 172, c;
    for (i = 0; i < 889; i++) { x = X + (i % cols) * g; y = Y + Math.floor(i / cols) * g * 1.17; c = i < 622 ? 0 : i < 875 ? 1 : 2; d[c] += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="8.6" height="11" rx="2"/>'; }
    s += t.txt(X, 140, '889 ads for AI engineers', { on: 0 }, B) + part('<g fill="#C3CAD8">' + d.join('') + '</g>', KP({ on: 0, off: '6@seventy' }));
    s += part('<g fill="#4680DB">' + d[0] + '</g><g fill="#C3CAD8">' + d[1] + '</g><g fill="' + RED + '">' + d[2] + '</g>', KP({ on: 6, off: '7@others', wait: '@seventy' })) + part('<g fill="#4680DB">' + d[0] + '</g><g fill="' + CB + '">' + d[1] + '</g><g fill="' + RED + '">' + d[2] + '</g>', KP({ on: 7, wait: '@others' }));
    s += part('<g fill="' + RED + '">' + d[2] + '</g>', KP({ on: 5, off: '6@seventy', wait: '@percent' }));
    var Z = 620, W = 560, bar = function (y, name, val, w, col, o, now) { return part(text(Z, y, name, B) + '<rect x="' + Z + '" y="' + (y + 16) + '" width="' + W + '" height="40" rx="7" fill="#EEF0F4"/>', KP({ on: o.on, wait: o.wait })) + t.bar(Z, y + 16, w * W, 40, col, { on: o.von || o.on, wait: o.vw || o.wait }) + t.txt(Z + W, y, val, { on: o.von || o.on, wait: o.vw || o.wait }, { a: 'end', s: t.bold }); };
    s += t.card(Z, 236, 500, ['How many jobs are about training?', 'About half, a quarter, a tenth, or less?'], { on: 3, off: 5, now: ['3@guess', '4@many'], wait: '@guess' });
    s += bar(218, 'Training of models', 'Under 2 %', .02, RED, { on: 5, wait: '@under' }) + bar(346, 'Apps on a ready model', 'About 70 %', .7, NAVY, { on: 6, wait: '@seventy' }) + bar(474, 'Platform and backend work', 'About 28.5 %', .285, CB, { on: 7, wait: '@others' });
    s += t.tag('A model sorted the ads: estimates', 830, 594, { on: 8, now: ['8@estimates'], wait: '@sorted' }) + t.note(X, 636, 'Study of AI Shipping Labs, January 2026', { on: 2, wait: '@study' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', x = 660, v = k.studio, P = { x: 772, y: 420, rx: -10, ry: -15 }, KNOW = [['Retries', -79, '@retries'], ['Rate limits', 79, '@rate'], ['Logs', 116, '@logs']], none = { x: 0, y: 0, o: 0 };
    s += t.fig(SAM, 150, 380, 1.6, { on: 0, now: ['1@sam', '5@sam'] }, { pose: 'type' }, 'Sam') + t.win(290, 230, 250, 150, 'His code', 'code', { on: 0, now: ['3@code'] }) + part('<path d="M314,312 h150 M314,334 h190 M314,356 h110" stroke="#C3CAD8" stroke-width="7" stroke-linecap="round"/>', KP({ on: 0 }));
    s += [['Database', 'data', 132], ['Payment service', 'serve', 232]].map(function (q) { return t.sheet(x + 20, q[2], 300, 64, { on: 0 }) + part(k.icon(q[1], x + 56, q[2] + 32, 1.1) + text(x + 86, q[2] + 40, q[0]), KP({ on: 0 })); }).join('');
    s += t.ar('M552,276 C600,276 600,164 656,164', [668, 164], { on: 0 }, '#8793AC') + t.ar('M552,300 C600,300 600,264 656,264', [668, 264], { on: 0 }, '#8793AC') + t.ar('M552,330 C600,330 600,420 656,420', [668, 420], { on: 3, wait: '@service' });
    s += v.scene(k.prod3('g9m', 176, 118) + KNOW.map(function (q, i) { return k.slab3('g9p' + i, q[0], 188); }).join(''), { on: 3, wait: '@model' }, 'g9c', [2600, '60% 56%']);
    s += [['Slow', '4@slow', 364], ['Costs money for each call', '4@costs', 420], ['Sometimes wrong', '4@wrong', 476]].map(function (q) { return t.ltag(q[0], 892, q[2], { on: 4, now: [q[1]], wait: '@' + q[1].split('@')[1] }); }).join('');
    s += t.tag('Sam knows these three', 772, 602, { on: 5, now: ['5@knows'], wait: '@knows' });
    s += t.tag('Much of it', 414, 440, { on: 2, off: 5, now: [2], wait: 0 });
    function rest(n) { v.move('g9m', false, [[0, n >= 3 ? P : none]]); KNOW.forEach(function (q, i) { v.move('g9p' + i, false, [[0, n >= 5 ? v.on(P, { x: 0, y: q[1] }) : none]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); v.move('g9m', mv, v.slide(P, Math.max(0, L(3, '@model') - 100), 700, 240)); }, 4: function () { rest(4); },
      5: function (mv) { rest(5); if (mv) KNOW.forEach(function (q, i) { v.move('g9p' + i, true, k.lock3(P, q[1], Math.max(0, L(5, q[2]) - 200))); }); } } };
  };

  // step 10: two answers, two kinds of tests
  S[10] = function () {
    var s = '', d = k.dn, X = 96;
    s += t.fig(SAM, 150, 250, 1.4, { on: 0, now: ['1@sam'] }, { pose: 'phone' }, 'Sam') + part(k.msg(236, 176, ['When is my bill due?']).s, KP({ on: 0 })) + t.tag('Asked two times', 612, 199, { on: 2, now: ['2@times'], wait: '@times' });
    s += d.table(X, 320, 1088, [X + 26, X + 440, X + 766], ['The answer of the assistant', 'Normal test: the exact text', 'Eval: names the 5th?'], [
      [['It is due on the 5th.', 2, '@gets'], ['The same text: passes', 4, '@compares'], ['Yes: passes', 5, '@fact']],
      [['Your payment is due March 5.', 2, '@sentences'], ['Other words: fails', 4, '@fails', { s: 'fill:#8E4F41;font-weight:650' }], ['Yes: passes', 6, '@pass', { s: 'fill:#3F6B4C;font-weight:650' }]],
      [['It is due on the 8th.', 6, '@wrong'], ['Other words: fails', 6, '@wrong'], ['No: fails', 6, '@fails']]], { h: 60 });
    s += part(k.tick(X + 384, 407) + k.tick(X + 384, 467), KP({ on: 3, wait: '@right' })) + t.no(X + 384, 527, { on: 6, wait: '@wrong' });
    s += t.txt(760, 150, 'Like the brake test', { on: 7, wait: '@brake' }, B) + part('<path d="M1080,168 V262" stroke="' + NAVY + '" stroke-width="7" stroke-linecap="round"/>', KP({ on: 7, wait: '@line' })) + t.txt(1096, 222, 'The line', { on: 7, wait: '@line' }) + t.ar('M764,190 H972', [984, 190], { on: 7, wait: '@place' }, '#8793AC') + t.ar('M764,240 H1026', [1038, 240], { on: 7, wait: '@change' }, '#8793AC');
    s += t.note(X, 608, 'Example answers', { on: 2, wait: '@sentences' });
    return { s: s };
  };
})();
