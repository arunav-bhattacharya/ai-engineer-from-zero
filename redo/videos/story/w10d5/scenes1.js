/* Steps 1 to 8: one question and its price, the two models, the wrong reason, the dog at the assistant, the dog at the doctor, the same desk in the app, the rule, the red paw. */
(function () {
  var k = KIT, S = k.S, t = k.v10, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, OL = k.CAST.Olivia, tok = k.tok, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var R1 = t.R1, R2 = t.R2;

  // step 1: a short question goes to an expensive model
  S[1] = function () {
    var C = k.chatPlace({ name: 'Olivia', app: 'Assistant of the choir', x: 262, y: 104, w: 420, h: 500 }), s = '';
    s += t.person(t.ONE, 156, 480, 1.4, { on: 0, now: ['1@singers', 2] }, { pose: 'phone' }, 'A singer') + C.win({ on: 0 });
    s += C.q(196, ['When does the rehearsal start?'], { on: 2, wait: '@when' }) + C.a(290, ['The rehearsal starts at 7 pm.'], { on: 3, now: ['3@answer'], wait: '@answer' }, '#E1ECE2');
    s += t.net(920, 224, 1, 'm1', { on: 3, now: ['3@model', '5@model', '6@model'], wait: '@sends' }, 'Large model') + t.ar('M694,218 H802', [814, 218], { on: 3, wait: '@sends' }) + t.ar('M814,306 H706', [694, 306], { on: 3, wait: '@answer' }, GREEN, { a: 180 });
    s += t.person(OL, 1110, 556, 1.4, { on: 4, now: ['4@olivia', '5@she'], wait: '@olivia' }, { flip: 1 }, 'Olivia') + t.card(730, 440, 290, ['The choir pays', 'for each answer'], { on: 4, now: ['4@pays'], wait: '@pays' });
    s += t.tag('Expensive', 1112, 224, { on: 5, now: ['5@expensive'], wait: '@expensive' }) + t.tag('Does it need this model?', 875, 590, { on: 6, now: [6], wait: '@need' }) + t.note(276, 634, 'Real reply of a model on our computer', { on: 3, wait: '@answer' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m1', mv, [L(3, '@model')]); } } };
  };

  // step 2: tokens in, tokens out, and the price of a token
  S[2] = function () {
    var s = '', X = 96, W = 390, W1 = k.words(X, 176, ['When', 'does', 'the', 'rehearsal', 'start', '?'], { gap: 7, pad: 10 }), Z = 560, u = 27;
    s += t.txt(X, 138, 'Tokens of the question', { on: 0 }, B) + W1.map(function (w, i) { return part(w.s, { on: 0, now: ['1@tokens', '2@question'] }); }).join('');
    s += t.paper(X, 256, W, 246, 'Page of the choir', '#5E9698', { on: 2, now: ['2@page'], wait: '@page' }) + [['Rehearsal', 'Tuesday, 7 pm'], ['Fee', '20 dollars a month'], ['Ticket', '9 dollars']].map(function (q, i) { return t.row(X, 356 + i * 52, W, q[0], q[1], { on: 2, wait: L(2, '@facts') + i * 160 }); }).join('');
    s += t.txt(X, 552, 'Read: 323 tokens', { on: 2, wait: '@question' }, B) + t.txt(X, 586, 'Written: 8 and 14 tokens', { on: 4, wait: '@said' }, B);
    s += t.net(690, 216, .62, 'm2a', { on: 0, now: ['3@small'] }, 'Small model') + t.net(1010, 206, .95, 'm2b', { on: 0, now: ['3@large'] }, 'Large model');
    s += t.tag('7 pm', 690, 370, { on: 4, now: ['4@seven'], wait: '@seven' }) + t.tag('7 pm', 1010, 370, { on: 4, now: ['4@seven'], wait: '@seven' }) + part(k.tick(752, 370) + k.tick(1072, 370), KP({ on: 4, wait: '@right' }));
    s += t.txt(Z, 442, 'Price of one token', { on: 5, wait: '@price' }, B) + part('<rect x="' + Z + '" y="462" width="' + u + '" height="40" rx="6" fill="#93AB90"/>' + text(Z + u + 14, 490, 'Small: 1'), KP({ on: 5, wait: '@price' }));
    s += part('<rect x="' + Z + '" y="520" width="' + 20 * u + '" height="40" rx="6" fill="' + NAVY + '"/>' + text(Z + 18, 548, 'Large: 20', { s: 'font-weight:650;fill:#fff' }), KP({ on: 5, wait: '@twenty' }));
    s += t.tag('Too much for this question', Z + 170, 590, { on: 6, now: [6], wait: '@pays' }) + t.note(1184, 636, 'List prices of Claude Haiku 5.5 and Sonnet 5.5, October 2026', { on: 5, wait: '@price' }, 'end');
    return { s: s };
  };

  // step 3: a wrong reason and the right one
  S[3] = function () {
    var s = '', X = 262, Y = 236, W = 446, Z = 738, V = 446;
    s += t.person(t.STU, 150, 480, 1.4, { on: 0, now: ['2@student', '4@student'] }, { pose: 'phone' }, 'A student') + t.msg(X, 118, ['Why must I pay 13 dollars this month? I am a student.'], { on: 2, now: [], wait: '@why' }, { fill: '#DCE5F4' });
    s += t.win(X, Y, W, 210, 'Small model', 'model', { on: 0, now: ['1@small', '3@small'] }) + t.win(Z, Y, V, 210, 'Large model', 'model', { on: 0, now: ['5@large'] });
    s += ['You are paying 12 dollars for the', 'lost book of notes and 1 dollar', 'as part of your late fee ...'].map(function (q, i) { return t.txt(X + 24, Y + 98 + i * 36, q, { on: 3, wait: i < 1 ? '@says' : L(3, '@says') + i * 250 }); }).join('');
    s += ['... You are paying the $10 student', 'monthly fee plus the $3 late fee.'].map(function (q, i) { return t.txt(Z + 24, Y + 98 + i * 36, q, { on: 5, wait: L(5, '@finds') + i * 250 }); }).join('');
    s += t.tag('Wrong: no lost book', X + W / 2, 490, { on: 4, now: ['4@wrong'], wait: '@wrong' }) + t.tag('Right: 10 + 3 = 13', Z + V / 2, 490, { on: 5, now: ['5@three'], wait: '@three' });
    s += t.tag('Too weak for some', X + W / 2, 546, { on: 6, now: ['6@weak'], wait: '@weak' }) + t.tag('Too expensive for the others', Z + V / 2, 546, { on: 6, now: ['6@expensive'], wait: '@expensive' });
    s += t.tag('Who looks at the question first?', 723, 612, { on: 7, now: [7], wait: '@somebody' }) + t.note(96, 636, 'Real replies, shortened', { on: 3, wait: '@says' });
    return { s: s };
  };

  // the places of the practice in steps 4 and 5
  function practice(day) {
    var s = '', X = 368, W = 392;
    s += t.room(R1, { on: 0, now: day ? [] : ['5@assistant'] }) + t.room(R2, { on: 0, now: day ? ['4@doctor'] : [] });
    s += t.tag('Assistant', R1.x - 184, R1.y - 156, { on: 0, now: day ? ['4@assistant'] : ['5@assistant', '7@assistant'] }) + t.tag('Doctor', R2.x - 170, R2.y - 156, { on: 0, now: day ? ['4@doctor'] : ['6@doctor', '7@doctor'] });
    s += t.who(R1, -36, -12, t.ASS, { on: 0, now: day ? [] : ['6@she'] }) + t.who(R2, -36, -12, t.DOC, { on: 0, now: day ? ['5@doctor'] : [] });
    s += t.desk(600, 474, 1.65, { on: 0, now: day ? ['2@man', '6@man'] : ['3@man'] }, { off: 1 }) + t.tag('Front desk', 600, 578, { on: 0, now: day ? ['2@man', '6@man'] : ['3@desk'] });
    s += t.person(OL, 160, 500, 1.5, { on: 0, now: day ? ['2@olivia'] : ['1@olivia', '2@she', '5@olivia'] }, { pose: 'phone' }, 'Olivia') + t.paper(X, 104, W, 180, 'Two questions', '#8E9F66', { on: day ? 2 : 3, now: day ? ['2@questions'] : ['3@questions'], wait: '@asks' });
    return s;
  }
  // step 4: the claws
  S[4] = function () {
    var s = practice(0), X = 368, W = 392;
    s += t.dog(272, 512, 1.5, { on: 0, off: '5@sends', now: ['1@dog', '2@claws'] }) + t.tag('Claws too long', 180, 612, { on: 2, off: '6@cuts', now: ['2@claws'], wait: '@claws' }) + t.ar('M330,440 H476', [488, 440], { on: 2, off: '5@sends', wait: '@calls' });
    s += t.row(X, 204, W, 'Does he walk normally?', '', { on: 4, now: ['4@walk'], wait: '@walk' }) + t.row(X, 254, W, 'Does he eat?', '', { on: 4, now: ['4@eat'], wait: '@eat' }) + [204, 254].map(function (y, i) { return t.txt(X + W - 24, y, 'yes', { on: 5, wait: L(5, '@yes') + i * 250 }, { a: 'end', s: 'font-weight:650;fill:#4C7A57' }); }).join('');
    s += t.ar('M706,424 C736,372 770,316 866,316', [878, 316], { on: 5, wait: '@sends' }, NAVY, { a: 0 }) + t.pet(R1, { on: 5, now: ['6@claws'], wait: '@assistant' });
    s += t.tag('Claws done', 180, 612, { on: 6, now: ['6@cuts'], wait: L(6, '@cuts') + 450 }) + t.tag('Costs much more', 790, 626, { on: 7, now: ['7@more'], wait: '@costs' });
    return { s: s };
  };
  // step 5: the leg
  S[5] = function () {
    var s = practice(1), X = 368, W = 392;
    s += t.dog(272, 512, 1.5, { on: 0, off: '4@sends', now: ['1@dog', '3@dog'] }, { lift: 1 }) + t.tag('One leg up', 180, 612, { on: 1, off: '5@finds', now: ['1@leg'], wait: '@leg' }) + t.ar('M330,440 H476', [488, 440], { on: 2, off: '4@sends', wait: '@calls' });
    s += t.row(X, 204, W, 'Does he walk normally?', '', { on: 2, now: ['3@walk'], wait: '@questions' }) + t.row(X, 254, W, 'Does he eat?', '', { on: 2, wait: '@questions' }) + t.txt(X + W - 24, 204, 'no', { on: 3, wait: '@not' }, { a: 'end', s: 'font-weight:650;fill:#8E4636' }) + t.txt(X + W - 24, 254, 'yes', { on: 3, wait: '@normally' }, { a: 'end', s: 'font-weight:650;fill:#4C7A57' });
    s += t.ar('M706,500 C776,510 800,546 866,558', [878, 561], { on: 4, wait: '@sends' }, NAVY, { a: 14 }) + t.pet(R2, { on: 4, now: ['5@leg'], wait: '@doctor' }, { lift: 1 });
    s += t.tag('A small thorn', 180, 612, { on: 5, now: ['5@thorn'], wait: L(5, '@finds') + 450 }) + t.tag('Two questions are enough', 600, 624, { on: 6, now: ['6@questions'], wait: '@simple' });
    return { s: s };
  };

  // step 6: the practice above, the app below
  S[6] = function () {
    var s = '', a = 250, b = 640, c = 1030, f = .98, A = Object.assign({}, R1, { x: a, y: 262, f: f }), D = Object.assign({}, R2, { x: c, y: 262, f: f });
    s += t.room(A, { on: 0, now: ['2@assistant'] }) + t.who(A, -36, -12, t.ASS, { on: 0, now: ['2@assistant'] }) + t.pet(A, { on: 0, now: [] }) + t.room(D, { on: 0, now: ['3@doctor'] }) + t.who(D, -36, -12, t.DOC, { on: 0, now: ['3@doctor'] }) + t.desk(b, 270, 1.6, { on: 0, now: ['1@desk', '4@man'] });
    s += t.tag('Assistant', a, 382, { on: 0, now: ['2@assistant'] }) + t.tag('Front desk', b, 382, { on: 0, now: ['1@desk', '4@man'] }) + t.tag('Doctor', c, 382, { on: 0, now: ['3@doctor'] });
    s += t.net(a, 500, .6, 'm6a', { on: 2, now: ['2@model'], wait: '@model' }, 'Small model: easy') + t.net(c, 490, .85, 'm6b', { on: 3, now: ['3@model', '3@hard'], wait: '@model' }, 'Large model: hard');
    s += t.win(b - 130, 436, 260, 118, 'Some code', 'code', { on: 4, now: ['4@code', '5@code'], wait: '@code' }) + part('<path d="M' + (b - 106) + ',512 h120 M' + (b - 106) + ',532 h84" stroke="#C3CAD8" stroke-width="7" stroke-linecap="round"/>', KP({ on: 4, wait: '@code' })) + t.tag('Router', b, 604, { on: 5, now: ['5@router'], wait: '@router' });
    s += t.ar('M498,496 H340', [328, 496], { on: 5, wait: '@picks' }, NAVY, { a: 180 }) + t.ar('M782,496 H922', [934, 496], { on: 5, wait: '@picks' });
    return { s: s };
  };

  // step 7: the real rule, and two questions
  S[7] = function () {
    var s = '', X = 96, W = 640, Z = 780, V = 404, y1 = 366, y2 = 506;
    s += t.paper(X, 112, W, 216, 'The rule of the router (shortened)', '#5E9698', { on: 0, now: ['1@router'] }) + [[tok.k('def') + ' looks_hard(q):', 212, 2, '@rule'], ['    ' + tok.k('return') + ' (any(w ' + tok.k('in') + ' q ' + tok.k('for') + ' w ' + tok.k('in') + ' HARD)', 252, 2, '@rule'], ['            ' + tok.k('or') + ' q.count(' + tok.s('"?"') + ') > ' + tok.n('1') + ')', 292, 3, '@counts']].map(function (q) { return t.mono(X + 24, q[1], q[0], { on: q[2], wait: q[3] }); }).join('');
    s += t.paper(Z, 112, V, 216, 'Hard, if the message has', NAVY, { on: 0 }) + [['why', '@why'], ['compare', '@compare'], ['explain', '@explain']].map(function (q, i) { var w0 = ['why', 'compare', 'explain'].slice(0, i).reduce(function (a, b) { return a + k.tw(b) + 48; }, 0); return part(label(0, 214, q[0], null, { left: Z + 24 + w0 }), { on: 2, now: ['2' + q[1]].concat(i ? [] : ['5@why']), wait: q[1] }); }).join('') + t.row(Z, 286, V, 'or two question marks', '? ?', { on: 3, now: ['3@marks'], wait: '@question' });
    s += t.msg(X, y1, ['When does the rehearsal start?'], { on: 0, now: ['4@question'] }, { fill: '#DCE5F4' }) + t.tag('No sign', 640, y1 + 23, { on: 4, now: ['4@none'], wait: '@none' }) + t.ar('M500,' + (y1 + 23) + ' H564', [576, y1 + 23], { on: 4, wait: '@none' }) + t.ar('M704,' + (y1 + 23) + ' H784', [796, y1 + 23], { on: 4, wait: '@goes' });
    s += t.net(880, y1 + 26, .52, 'm7a', { on: 4, now: ['4@model'], wait: '@goes' }, 0) + t.tag('Small model', 1060, y1 + 23, { on: 4, now: ['4@small'], wait: '@small' });
    s += t.msg(X, y2, ['Why must I pay 13 dollars this', 'month? I am a student.'], { on: 0, now: ['5@student'] }, { fill: '#DCE5F4' }) + t.tag('why', 640, y2 + 38, { on: 5, now: ['5@why'], wait: '@why' }) + t.ar('M500,' + (y2 + 38) + ' H584', [596, y2 + 38], { on: 5, wait: '@why' }) + t.ar('M684,' + (y2 + 38) + ' H770', [782, y2 + 38], { on: 5, wait: '@goes' });
    s += t.net(880, y2 + 38, .8, 'm7b', { on: 5, now: ['5@model'], wait: '@goes' }, 0) + t.tag('Large model', 1060, y2 + 38, { on: 5, now: ['5@large'], wait: '@large' }) + t.tag('No model reads here: cost 0', 270, 624, { on: 6, now: [6], wait: '@no' });
    return { s: s };
  };

  // step 8: the red paw
  S[8] = function () {
    var s = '', R = t.BIG, X = 730, W = 454;
    s += t.room(R, { on: 0, now: [] }) + t.who(R, -40, -14, t.ASS, { on: 0, now: ['2@assistant', '3@she', '4@she'] }) + t.pet(R, { on: 0, off: '3@red', now: ['2@dog'] }) + t.pet(R, { on: 3, now: ['3@one'], wait: '@one' }, { lift: 1, red: 1 });
    s += t.tag('Assistant', 300, 610, { on: 0, now: ['2@assistant', '3@she', '4@she'] }) + t.who(R, 66, 14, t.DOC, { on: 4, now: ['4@doctor', '5@doctor'], wait: '@doctor' }, { flip: 1 }) + t.tag('Doctor', 540, 610, { on: 4, now: ['4@doctor', '5@doctor'], wait: '@doctor' });
    s += t.paper(X, 118, W, 188, 'The two questions', '#8E9F66', { on: 0, now: ['1@questions'] }) + [['Does he walk normally?', 218], ['Does he eat?', 270]].map(function (q) { return t.row(X, q[1], W, q[0], 'yes', { on: 0 }, { s: 'font-weight:650;fill:#4C7A57' }); }).join('');
    s += t.tag('A red paw', X + 74, 352, { on: 3, now: ['3@paw'], wait: '@paw' }) + t.tag('She stops and calls', X + 290, 352, { on: 4, now: ['4@stops'], wait: '@stops' });
    s += t.paper(X, 400, W, 188, 'Olivia pays', RED, { on: 5, now: ['5@pays'], wait: '@olivia' }) + t.row(X, 500, W, 'The assistant', '', { on: 5, now: ['5@assistant'], wait: '@assistant' }) + t.row(X, 552, W, 'The doctor', '', { on: 5, now: ['5@doctor'], wait: '@doctor' }) + t.txt(X, 630, 'Only with a few dogs', { on: 6, wait: '@few' }, B);
    return { s: s };
  };
})();
