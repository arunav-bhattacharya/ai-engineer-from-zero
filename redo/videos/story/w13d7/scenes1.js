/* Steps 1 to 8: the project page, the jam at the market, the kitchen, the pairs, the ship check, the key, the recorded replies, the tag. */
(function () {
  var k = KIT, S = k.S, t = k.h7, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, L = t.L, G = t.G, BAD = t.BAD, ZOE = k.CAST.Zoe, KATE = k.CAST.Kate, MID = { a: 'middle' }, MB = { a: 'middle', s: 'font-weight:650' };
  var PB = ['#DCE5F4', '#8DA3C4'], PG = ['#E6EFE6', GREEN], PR = ['#F4E2DD', RED], PW = ['#fff', '#AEB8CB'];

  S[1] = function () {
    var s = '', X = 380, W = 804;
    s += t.who(ZOE, 210, 450, 2, { on: 0, now: ['1@zoe'] }, {}, 'Zoe');
    s += t.win(X, 112, W, 420, 'The project page of Zoe', 'code', { on: 0, now: ['1@helper'] });
    s += t.txt(X + 30, 206, 'Bill helper', { on: 0 }, B) + t.paper(X + 30, 236, 350, 270, 'Files', '#84749B', { on: 0 }) + ['helper', 'rag', 'old_test.py'].map(function (q, i) { return t.txt(X + 56, 340 + i * 56, q, { on: 0 }); }).join('') + part('<path d="M' + (X + 56) + ',464 h100" stroke="' + RED + '" stroke-width="3"/>', KP({ on: 3, wait: '@old' })) + t.txt(X + 206, 452, 'a secret key', { on: 3, wait: '@key' }, BAD);
    s += t.paper(X + 408, 236, 370, 270, 'README', '#5E9698', { on: 0, now: ['4@readme'] }) + t.txt(X + 434, 340, 'It answers bill questions.', { on: 0 }) + t.txt(X + 434, 396, 'Pass rate: 87%', { on: 0 }, B) + t.txt(X + 434, 452, 'no longer true', { on: 4, wait: '@longer' }, BAD) + part('<path d="M' + (X + 434) + ',408 h150" stroke="' + RED + '" stroke-width="3"/>', KP({ on: 4, wait: '@number' }));
    s += t.tag('People who hire: a few minutes', X + 200, 590, { on: 2, now: ['2@people'], wait: '@minutes' }) + t.tag('How can a stranger trust it?', X + 610, 590, { on: 5, now: ['5@stranger', 6], wait: '@stranger' });
    return { s: s };
  };

  // the market: a table with ten jars, the seller behind it, the buyer in front
  S[2] = function () {
    var s = '', i, X = 790, W = 394;
    s += t.pic('KitchenTable', 400, 440, 2.6, { on: 0 }, {}, [100, 48]);
    s = part(k.halo(478, 398, 60, 26) + draw('Figure', 478, 398, 2.15, ZOE), KP({ on: 0, now: ['1@zoe', '2@her', '3@takes'] })) + s;
    var spot = function (c, r) { return [278 + (.12 + c * .19) * 181 + (.74 - r * .46) * 75, 340 + (.12 + c * .19) * 94 - (.74 - r * .46) * 42]; }, lp = spot(4, 1);
    for (i = 0; i < 9; i++) { var c = i % 5, r = Math.floor(i / 5), q = spot(c, r); s += t.pic('Jar', q[0], q[1], 1.4, { on: i < 3 ? 0 : 3, wait: i < 3 ? undefined : L(3, '@ten') + i * 90 }); }
    s += t.pic('Jar', lp[0], lp[1], 1.4, { on: 3, wait: '@ten', off: '4@takes' }) + t.pic('Jar', lp[0], lp[1], 1.4, { on: 6, wait: '@back' });
    s += t.tag('Zoe', 580, 270, { on: 0, now: ['1@zoe', '2@her', '3@takes'] });
    s += part(k.halo(600, 570, 56, 26) + draw('Figure', 600, 570, 1.95, Object.assign({}, k.CAST.Max || k.CAST.Sam, { flip: 1 })), KP({ on: 4, wait: 0, now: ['4@buyer', '5@buyer'] })) + t.tag('A buyer', 600, 616, { on: 4, now: ['4@buyer', '5@buyer'], wait: 0 }) + t.pic('Jar', 548, 510, 1.5, { on: 4, wait: '@takes', off: '6@back' });
    s += t.paper(X, 130, W, 190, 'At home', GREEN, { on: 0, now: ['2@home'] }) + t.txt(X + 26, 232, 'Friends know Zoe', { on: 2, wait: '@know' }) + t.txt(X + 26, 282, 'They eat the jam', { on: 2, wait: '@eat' }) + t.ok(X + W - 44, 274, { on: 2, wait: '@eat' });
    s += t.paper(X, 350, W, 240, 'At the market', RED, { on: 3, wait: '@market', now: ['3@market'] }) + t.txt(X + 26, 452, 'No label', { on: 4, wait: '@none' }, B) + t.txt(X + 26, 502, 'What is in it?  How old?', { on: 5, wait: '@what' }) + t.txt(X + 26, 552, 'Back on the table', { on: 6, wait: '@back' }, BAD) + t.no(X + W - 44, 544, { on: 6, wait: '@back' });
    return { s: s };
  };

  var R = { x: 400, y: 396, f: 1.5 };
  S[3] = function () {
    var a = function (u, v, z) { return t.at(R, u, v, z || 0); }, z = a(-34, 4), tb = a(30, 26), s = '', X = 780, W = 404;
    s += t.pic('Kitchen', R.x, R.y, R.f, { on: 0 });
    s += part(k.halo(z[0], z[1], 40, 19) + draw('Figure', z[0], z[1], 1.55, ZOE), KP({ on: 0, now: ['1@works', '2@she'] })) + t.tag('Zoe', z[0] - 74, z[1] - 40, { on: 0, now: ['1@works', '2@she'] });
    s += t.pic('KitchenTable', tb[0], tb[1], 1.6, { on: 0 }, {}, [62, 30]) + t.pic('Jar', tb[0] - 8, tb[1] - 48, 1.9, { on: 0, off: '2@closes', now: ['2@fills'] }, { open: 1 }) + t.pic('Jar', tb[0] - 8, tb[1] - 48, 1.9, { on: 2, wait: '@closes', off: '3@label', now: ['2@closes'] }) + t.pic('Jar', tb[0] - 8, tb[1] - 48, 1.9, { on: 3, wait: '@label', now: ['3@label', '4@jar'] }, { label: 1 }) + t.pic('Jar', tb[0] + 50, tb[1] - 20, 1.7, { on: 4, wait: '@pot' }, { fill: '#C98A6B', open: 1 });
    s += t.paper(X, 116, W, 190, 'The order', '#84749B', { on: 0, now: ['1@order'] }) + [['1  Taste the batch', '@tastes'], ['2  Fill and close the jar', '@closes']].map(function (q, i) { return t.txt(X + 26, 216 + i * 48, q[0], { on: 2, wait: q[1] }) + t.ok(X + W - 44, 208 + i * 48, { on: 2, wait: L(2, q[1]) + 300 }); }).join('');
    s += t.paper(X, 334, W, 206, 'The label', GREEN, { on: 3, wait: 0, now: ['3@label', '5@label'] }) + [['Batch 7', '@number'], ['4 May', '@date'], ['Plums, sugar, lemon', '@what']].map(function (q, i) { return t.txt(X + 26, 430 + i * 42, q[0], { on: 3, wait: q[1] }, i ? {} : B); }).join('');
    s += t.tag('The closed jar stays the same', X + W / 2, 578, { on: 4, now: ['4@same'], wait: '@stays', off: '5@takes' }) + t.tag('The buyer takes it home', X + W / 2, 588, { on: 5, now: ['5@takes'], wait: '@takes' }) + t.note(96, 630, 'Example label', { on: 3, wait: '@number' });
    return { s: s };
  };

  S[4] = function () {
    var s = t.txt(290, 132, 'The jam', { on: 0 }, B) + t.txt(740, 132, 'The release', { on: 0 }, B), rows = [['The first taste', 'The ship check, a script', 2, '@ship', '@taste', PB], ['The closed jar', 'A git tag: one commit', 3, '@git', '@jar', PG], ['The label', 'The scorecard: the results', 4, '@scorecard', '@label', PG], ['The next pot', 'The branch that moves on', 5, '@branch', '@pot', PR]];
    rows.forEach(function (q, i) {
      var y = 208 + i * 116, x = 176, pic = i === 0 ? draw('Jar', x, y + 32, 2.1, { open: 1 }) : i === 1 ? draw('Jar', x, y + 32, 2.1, {}) : i === 2 ? draw('Jar', x, y + 32, 2.1, { label: 1 }) : draw('Jar', x, y + 32, 2.1, { fill: '#C98A6B', open: 1 });
      s += part(pic, KP({ on: 0 })) + t.block(290, y - 30, 280, 60, q[0], '#fff', '#AEB8CB', { on: 0, now: [q[2] + q[4]] }) + t.ar('M590,' + y + ' H702', [716, y], { on: q[2], wait: Math.max(L(q[2], q[3]), L(q[2], q[4])) + 150 }) + t.block(740, y - 30, 444, 60, q[1], q[5][0], q[5][1], { on: q[2], wait: q[3], now: [q[2] + q[3]] });
    });
    return { s: s };
  };

  S[5] = function () {
    var s = '', W = 800, l = [['PASS  no .env or data tracked', 2, '@data', '@searches'], ['PASS  no key-like strings', 2, '@key', '@key'], ['PASS  money rules     22 passed', 3, '@money', '@money'], ['PASS  evals, must-pass gate', 4, '@test', '@full'], ['PASS  README results and links', 5, '@readme', '@numbers']];
    s += t.win(96, 112, W, 420, 'ship_check.py', 'code', { on: 0, now: ['1@ship'] }) + l.map(function (q, i) { return t.line(108, 212 + i * 62, W - 24, q[0], { on: q[1], wait: q[2], now: [q[1] + q[3]] }); }).join('');
    s += t.who(ZOE, 1040, 400, 1.9, { on: 0, now: ['1@zoe'] }, {}, 'Zoe');
    s += t.tag('23 tasks, 3 times', 1045, 520, { on: 4, now: ['4@three'], wait: '@three' }) + t.block(96, 566, W, 60, 'One line with FAIL: no release', '#F4E2DD', RED, { on: 6, now: ['6@fail'], wait: '@fail' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', x = [190, 420, 650], y = 300;
    s += t.paper(96, 118, 700, 300, 'The history in git', '#84749B', { on: 0, now: ['3@git', '3@history'] }) + part('<path d="M' + x[0] + ',' + y + ' H' + x[2] + '" stroke="#8793AC" stroke-width="3"/>', KP({ on: 0 }));
    s += x.map(function (q, i) { var o = i === 2 ? { on: 2, wait: '@delete' } : { on: 0 }; return part('<circle cx="' + q + '" cy="' + y + '" r="17" fill="' + (i === 2 ? '#E6EFE6' : '#DCE5F4') + '" stroke="' + (i === 2 ? GREEN : '#6E86AB') + '" stroke-width="2.6"/>', KP(o)) + part(text(q, y - 40, ['Version 1', 'Version 2', 'Version 3'][i], MID), KP(o)); }).join('');
    s += t.txt(x[0], y + 60, 'key inside', { on: 1, wait: '@finds' }, Object.assign({ a: 'middle' }, BAD)) + t.txt(x[1], y + 60, 'key inside', { on: 1, wait: '@finds' }, Object.assign({ a: 'middle' }, BAD)) + t.txt(x[2], y + 60, 'clean', { on: 2, wait: '@clean' }, Object.assign({ a: 'middle' }, G)) + t.tag('A copy has all versions', 446, 466, { on: 4, now: ['4@copies'], wait: '@copies' });
    s += t.paper(830, 118, 354, 300, 'The key', RED, { on: 0, now: ['1@key'] }) + t.pic('Keys', 1007, 240, 1.9, { on: 0, now: ['5@key', '6@key'] }) + t.txt(1007, 378, 'opens the model account', { on: 0, off: '6@old' }, MID) + t.txt(1007, 378, 'opens nothing', { on: 6, wait: '@old' }, Object.assign({ a: 'middle' }, G));
    s += [['1  Make a new key', '@new'], ['2  Cancel the old key', '@cancels']].map(function (q, i) { return t.block(96 + i * 372, 530, 344, 72, q[0], '#E6EFE6', GREEN, { on: 5, wait: q[1], now: ['5' + q[1]] }); }).join('') + t.block(840, 530, 344, 72, '3  Remove the file', '#DCE5F4', '#8DA3C4', { on: 6, wait: '@removes', now: ['6@removes'] });
    return { s: s };
  };

  S[7] = function () {
    var s = '';
    s += t.paper(96, 118, 520, 330, 'A quick test run', '#5E9698', { on: 1, wait: '@quick', now: ['1@quick'] }) + part(text(356, 296, '91%', { a: 'middle', s: 'font-size:76px;font-weight:650' }), KP({ on: 2, wait: '@ninety' })) + t.txt(356, 344, 'of the tasks pass', { on: 2, wait: '@pass' }, MID) + t.txt(122, 410, 'No important task fails', { on: 2, wait: '@important' }) + t.ok(576, 402, { on: 2, wait: '@important' });
    s += t.paper(650, 118, 534, 330, 'What gives the replies?', '#84749B', { on: 0 }) + part('<rect class="hl" x="670" y="222" width="236" height="102" rx="14"/><rect x="676" y="228" width="224" height="90" rx="10" fill="#F1F3F7" stroke="#8793AC" stroke-width="1.6"/>' + text(788, 266, 'replies_ship.json', MB) + text(788, 298, 'recorded', MID), KP({ on: 0, now: ['1@recorded', '5@old'] })) + t.net(1050, 272, .92, 'r7', { on: 0, now: ['5@model', '6@models'] }, 0) + t.txt(788, 370, 'in use', { on: 1, wait: '@replies' }, Object.assign({ a: 'middle' }, B)) + t.txt(1050, 370, 'not in use', { on: 1, wait: '@place' }, Object.assign({ a: 'middle' }, BAD)) + t.txt(676, 424, 'It tests only the checks', { on: 5, wait: '@checks' }, B);
    s += t.tag('Can she release?', 640, 500, { on: 3, now: ['3@guess', '4@release'], wait: '@guess', off: '5@no' });
    s += t.block(96, 484, 520, 66, 'FAIL  release check', '#F4E2DD', RED, { on: 5, now: ['5@no'], wait: '@no' }) + t.block(650, 484, 534, 66, 'A release: real models, full run', '#E6EFE6', GREEN, { on: 6, now: ['6@full'], wait: '@full' }) + t.tag('Code in a commit', 917, 596, { on: 6, now: ['6@commit'], wait: '@code' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', x = [180, 390, 600, 810, 1020], y = 340;
    s += part('<path d="M' + x[0] + ',' + y + ' H' + x[2] + '" stroke="#8793AC" stroke-width="4"/>', KP({ on: 0 })) + part('<path d="M' + (x[2] + 22) + ',' + y + ' H' + x[4] + '" stroke="#8793AC" stroke-width="4"/>', KP({ on: 5, wait: '@two' })) + x.map(function (q, i) { var o = i < 3 ? { on: 0 } : { on: 5, wait: L(5, '@two') + (i - 3) * 300 }; return part((i === 2 ? '<circle class="hl" cx="' + q + '" cy="' + y + '" r="34"/>' : '') + '<circle cx="' + q + '" cy="' + y + '" r="24" fill="' + (i === 2 ? '#E6EFE6' : '#DCE5F4') + '" stroke="' + (i === 2 ? GREEN : '#6E86AB') + '" stroke-width="3"/>', KP(Object.assign(o, i === 2 ? { now: ['1@version', '3@commit'] } : {}))); }).join('');
    s += t.txt(x[2], y + 72, 'tested', { on: 1, wait: '@tested' }, Object.assign({ a: 'middle' }, G)) + t.txt(x[0], y + 72, 'older commits', { on: 0 }, MID);
    s += t.tag('v1.0.0', x[2], 212, { on: 3, now: ['3@tag', '4@name', '5@tag'], wait: '@tag' }) + t.ar('M' + x[2] + ',236 V286', [x[2], 298], { on: 3, wait: '@tag' }, NAVY, { a: 90 });
    s += t.tag('branch main', x[2], 500, { on: 0, now: ['2@branch'], off: '5@branch' }) + t.ar('M' + x[2] + ',476 V440', [x[2], 428], { on: 0, off: '5@branch' }, NAVY, { a: -90 }) + t.tag('branch main', x[4], 500, { on: 5, now: ['5@branch'], wait: '@branch' }) + t.ar('M' + x[4] + ',476 V396', [x[4], 384], { on: 5, wait: '@branch' }, NAVY, { a: -90 });
    s += t.tag('The tag stays', x[2] - 220, 212, { on: 3, now: ['3@stays'], wait: '@stays' }) + t.tag('The branch moves', x[3] - 6, 500, { on: 2, now: ['2@moves'], wait: '@moves' }) + t.pic('Jar', 180, 230, 2.6, { on: 0 }, { label: 1 });
    return { s: s };
  };
})();
