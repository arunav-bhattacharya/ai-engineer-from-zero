/* Steps 9 to 16: the way up, the wrong reply, the doctor and the easy cases, the test, the new rule, the cache, the limit of the day, what to do. */
(function () {
  var k = KIT, S = k.S, t = k.v10, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, OL = k.CAST.Olivia, tok = k.tok, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  // the 24 questions in their order (facts/policies.txt): 1 right, 0 wrong, 2 not sure
  var SMALL = '111111111111011020101211', LARGE = '111111111111111111121211', ROUTER = '111111111111011111101211', NEW = '111111111111111111121211';
  var st = function (r) { return function (i) { return { 1: 'ok', 0: 'bad', 2: 'off' }[r[i]]; }; }, num = function (r, c) { return r.split(c).length - 1; };

  // step 9: NOT SURE opens the way to the large model
  S[9] = function () {
    var s = '', X = 96, y1 = 340, y2 = 540;
    s += t.paper(X, 112, 500, 130, 'Instructions of the small model', NAVY, { on: 0, now: ['2@instructions'] }) + t.txt(X + 26, 214, 'If you are not sure, say NOT SURE.', { on: 2, wait: '@if' }, B);
    s += t.msg(X, y1 - 38, ['I can only come at 7:30 pm for the', 'concert. Is that fine for a singer?'], { on: 3, now: ['3@singer'], wait: '@asks' }, { fill: '#DCE5F4' }) + t.net(660, y1, .62, 'm9a', { on: 0, now: ['1@model', '4@model'] }, 'Small model') + t.ar('M530,' + y1 + ' H576', [588, y1], { on: 3, wait: '@asks' });
    s += t.card(800, y1 - 30, 212, ['NOT SURE ...'], { on: 4, now: ['4@sure', '5@words'], wait: '@not' }, RED) + t.ar('M734,' + y1 + ' H776', [788, y1], { on: 4, wait: '@not' }) + t.tag('The code finds it', 906, y1 - 74, { on: 5, now: ['5@code'], wait: '@finds' });
    s += t.net(906, y2 - 16, .85, 'm9b', { on: 0, now: ['5@model', '6@model'] }, 'Large model') + t.ar('M906,' + (y1 + 42) + ' V' + (y2 - 110), [906, y2 - 98], { on: 5, wait: '@sends' }, NAVY, { a: 90 });
    s += t.msg(X, y2 - 54, ['No, that is not fine. Singers must', 'arrive at 6 pm ...'], { on: 6, now: ['6@no'], wait: '@says' }, { fill: '#E1ECE2' }) + t.ar('M812,' + (y2 - 16) + ' H532', [520, y2 - 16], { on: 6, wait: '@says' }, GREEN, { a: 180 });
    s += t.tag('Escalation', 1014, y1 + 70, { on: 7, now: ['7@escalation'], wait: '@escalation' }) + t.tag('Two answers to pay', 664, y2 + 34, { on: 7, now: ['7@pays'], wait: '@pays' });
    s += t.person(OL, 1130, 556, 1.35, { on: 8, now: ['8@olivia'], wait: '@goes' }, { flip: 1 }, 'Olivia') + t.ar('M996,' + (y2 - 16) + ' H1072', [1084, y2 - 16], { on: 8, wait: '@goes' }, NAVY, { dash: 1 }) + t.note(X, 636, 'Real replies, shortened', { on: 4, wait: '@not' });
    return { s: s };
  };

  // step 10: a reply that says two things and sounds sure
  S[10] = function () {
    var C = k.chatPlace({ name: 'Olivia', app: 'Assistant of the choir', x: 256, y: 104, w: 432, h: 500 }), s = '', X = 748, W = 436;
    s += t.person(t.MUM, 156, 480, 1.4, { on: 0, now: ['2@mother', '6@mother'] }, { pose: 'phone' }, 'A mother') + C.win({ on: 0 });
    s += C.q(178, ['My daughter is 14 and she does', 'not sing. What does she pay', 'for the concert?'], { on: 2, wait: '@my' }) + C.a(312, ['She pays nothing.'], { on: 4, now: ['4@nothing'], wait: '@she' }) + C.a(378, ['... Therefore, she must pay the', 'full ticket price ...'], { on: 5, now: ['5@pay'], wait: '@says' });
    s += t.paper(X, 104, W, 180, 'Page of the choir', '#5E9698', { on: 0, now: ['3@page'] }) + t.row(X, 204, W, 'A ticket', '9 dollars', { on: 3, now: ['3@ticket'], wait: '@ticket' }) + t.row(X, 254, W, 'Children under 12', 'nothing', { on: 3, now: ['3@children'], wait: '@children' });
    s += t.win(X, 316, W, 118, 'The code looks for NOT SURE', 'code', { on: 6, now: ['6@code'], wait: '@never' }) + t.txt(X + 24, 408, 'Not found: send it', { on: 6, wait: '@sends' }, B) + t.tag('No error', X + 340, 400, { on: 7, now: ['7@error'], wait: '@error' });
    s += t.person(t.ASS, X + 40, 588, 1.35, { on: 8, now: ['8@assistant'], wait: '@assistant' }, {}, 0) + t.dog(X + 124, 592, 1.5, { on: 8, now: ['8@paw'], wait: '@assistant' }, { lift: 1, red: 1 }) + t.tag('Sees it', X + 86, 624, { on: 8, now: ['8@sees'], wait: '@sees' });
    s += t.net(X + 330, 530, .68, 'm10', { on: 8, now: ['8@model'], wait: '@small' }, 0) + t.tag('Does not see it', X + 330, 624, { on: 8, now: ['8@not'], wait: '@not' }) + t.note(270, 634, 'Real reply, shortened', { on: 4, wait: '@she' });
    return { s: s };
  };

  // step 11: the doctor checks an easy case
  S[11] = function () {
    var s = '', R = t.BIG, X = 730, W = 454, y = [218, 268, 318];
    s += t.room(R, { on: 0, now: [] }) + t.who(R, -40, -14, t.ASS, { on: 0, now: ['1@assistant'] }) + t.who(R, 66, 14, t.DOC, { on: 0, now: ['1@doctor', '2@he', '3@doctor', '6@doctor'] }, { flip: 1 }) + t.pet(R, { on: 2, off: '3@paw', now: ['2@dogs'], wait: '@dogs' }) + t.pet(R, { on: 3, now: ['3@finds'], wait: '@finds' }, { lift: 1, red: 1 });
    s += t.tag('Assistant', 300, 610, { on: 0, now: ['1@assistant'] }) + t.tag('Doctor', 540, 610, { on: 0, now: ['1@doctor', '2@he', '3@doctor', '6@doctor'] }) + t.tag('Came for his claws', 564, 122, { on: 3, off: '3@finds', now: ['3@claws'], wait: '@one' }) + t.tag('A sore paw', 564, 122, { on: 3, now: ['3@paw'], wait: L(3, '@sore') + 250 });
    s += t.paper(X, 118, W, 236, 'Questions on the phone', '#8E9F66', { on: 0, now: ['4@phone'] }) + t.row(X, y[0], W, 'Does he walk normally?', '', { on: 0 }) + t.row(X, y[1], W, 'Does he eat?', '', { on: 0 }) + t.row(X, y[2], W, 'Does he lick his paw?', 'new', { on: 5, now: ['5@paw', '6@questions'], wait: '@does' });
    s += t.desk(950, 510, 1.65, { on: 0, now: ['5@desk', '6@desk'] }) + t.tag('Front desk', 950, 614, { on: 0, now: ['5@desk', '6@desk'] });
    return { s: s };
  };

  // one way of the test: 24 squares, three counts, the cost as a bar (100 = large only)
  function way(y, name, r, cost, o, oc, hot) {
    var X = 96, s = '', g = 25.6;
    s += t.txt(X + 24, y + 8, name, { on: 0 }, B) + k.cells(X + 200, y, 24, 24, st(r), o, 22, g);
    s += t.txt(X + 188, y + 44, num(r, '1') + ' right', oc, { s: 'font-weight:650;fill:#4C7A57' }) + t.txt(X + 310, y + 44, num(r, '0') + ' wrong', oc, { s: 'font-weight:650;fill:' + (num(r, '0') ? '#8E4636' : '#6B7894') }) + t.txt(X + 450, y + 44, num(r, '2') + ' not sure', oc);
    s += part('<rect x="' + (X + 836) + '" y="' + (y - 16) + '" width="' + cost * 1.8 + '" height="34" rx="' + Math.min(6, cost) + '" fill="' + (hot || '#8DA3C4') + '"/>', KP(oc)) + t.txt(X + 836 + cost * 1.8 + 12, y + 9, String(cost), oc, B);
    return s;
  }
  // step 12: three ways through the same test
  S[12] = function () {
    var s = '', X = 96, W = 1088, y = [214, 326, 438];
    s += t.sheet(X, 112, W, 400, { on: 0 }) + part('<path class="rule" d="M' + X + ',164 H' + (X + W) + '"/>' + text(X + 24, 147, 'Way', B) + text(X + 188, 147, '24 questions with a known answer', B) + text(X + 836, 147, 'Cost (large: 100)', B), KP({ on: 0 }));
    s += way(y[0], 'Small only', SMALL, 5, { on: 3, wait: '@small', step: 30 }, { on: 3, wait: '@eighteen' }) + way(y[1], 'Large only', LARGE, 100, { on: 4, wait: '@large', step: 30 }, { on: 4, wait: '@twenty' }) + way(y[2], 'Router', ROUTER, 43, { on: 5, wait: '@router', step: 30 }, { on: 5, wait: '@twenty' }, NAVY);
    s += t.ltag('24 questions', X, 562, { on: 2, now: ['2@questions'], wait: '@questions' }) + t.tag('2 wrong answers come through', 474, 562, { on: 6, now: ['6@wrong'], wait: '@two' }) + t.tag('Only a test shows them', 850, 562, { on: 7, now: ['7@test'], wait: '@only' });
    s += t.note(X, 632, 'Real runs on our computer: qwen3.5 4b and 9b; cost with the prices of Claude Haiku 5.5 and Sonnet 5.5', { on: 3, wait: '@eighteen' });
    return { s: s };
  };

  // step 13: two more words in the rule, and the test again
  S[13] = function () {
    var s = '', X = 96, W = 516, Z = 660, V = 524;
    s += t.msg(X, 114, ['My daughter is 14 and she does not sing.', 'What does she pay for the concert?'], { on: 0, now: ['2@daughter'] }, { fill: '#F4E2DD' }) + t.msg(X, 232, ['My husband and I bring our three', 'children, 9, 11 and 13 years old, to the', 'concert. What do we pay?'], { on: 0, now: ['3@family'] }, { fill: '#F4E2DD' });
    s += t.ltag('Two are under 12', X, 398, { on: 3, now: ['3@two'], wait: '@two' }) + t.ltag('Both: the age of a child', X + k.tw('Two are under 12') + 50, 398, { on: 4, now: ['4@both'], wait: '@both' });
    s += t.paper(Z, 112, V, 246, 'The rule of the router', '#5E9698', { on: 0, now: ['4@rule'] }) + t.txt(Z + 24, 212, 'Large model, if the message has:', { on: 0 }) + ['why', 'compare', 'explain'].map(function (w, i, a) { var d = a.slice(0, i).reduce(function (q, b) { return q + k.tw(b) + 50; }, 0); return part(label(0, 260, w, null, { left: Z + 24 + d }), KP({ on: 0 })); }).join('');
    s += part(label(0, 318, 'child', null, { left: Z + 24 }), { on: 4, now: ['4@child#2'], wait: '@child#2' }) + part(label(0, 318, 'daughter', null, { left: Z + 24 + k.tw('child') + 50 }), { on: 4, now: ['4@daughter'], wait: '@daughter' }) + t.txt(Z + 60 + k.tw('child') + k.tw('daughter') + 80, 326, 'new', { on: 4, wait: '@daughter' }, { c: 'k' });
    s += t.sheet(X, 444, 1088, 118, { on: 0 }) + way(490, 'Router', ROUTER, 43, { on: 0, off: '5@ran', step: 0 }, { on: 0, off: '5@ran' }, '#8DA3C4') + way13(490);
    s += t.ltag('0 wrong', X, 604, { on: 6, now: ['6@no'], wait: '@no' }) + t.ltag('About half the cost', X + k.tw('0 wrong') + 50, 604, { on: 6, now: ['6@half'], wait: '@cost' }) + t.tag('New mistake: into the test', 728, 604, { on: 7, now: ['7@add', '7@test'], wait: '@add' }) + t.note(1184, 598, 'Real run: same 24 questions', { on: 5, wait: '@ran' }, 'end') + t.note(1184, 624, 'that shaped the rule', { on: 5, wait: '@ran' }, 'end');
    return { s: s };
  };
  // the second run: squares and counts come after the old ones are gone
  function way13(y) {
    var X = 96, o = { on: 5, wait: L(5, '@ran') + 450, step: 40 }, oc = { on: 6, wait: '@no' }, w = { on: 6, wait: '@cost' };
    return k.cells(X + 200, y, 24, 24, st(NEW), o, 22, 25.6) + t.txt(X + 188, y + 44, num(NEW, '1') + ' right', oc, { s: 'font-weight:650;fill:#4C7A57' }) + t.txt(X + 310, y + 44, num(NEW, '0') + ' wrong', oc, B) + t.txt(X + 450, y + 44, num(NEW, '2') + ' not sure', oc) + part('<rect x="' + (X + 836) + '" y="' + (y - 16) + '" width="' + 49 * 1.8 + '" height="34" rx="6" fill="' + NAVY + '"/>', KP(w)) + t.txt(X + 836 + 49 * 1.8 + 12, y + 9, '49', w, B);
  }

  // step 14: the cache, the equal start, the work that waits
  S[14] = function () {
    var s = '', Z = 660, V = 524, who = [t.ONE, t.MUM, t.STU];
    s += who.map(function (w, i) { return t.person(w, 134 + i * 84, 300, 1.25, { on: 0, now: i ? ['2@singers'] : ['2@singers'] }, { pose: 'phone' }, 0); }).join('') + t.tag('Singers', 218, 340, { on: 0, now: ['2@singers'] });
    s += t.msg(96, 118, ['When do we come?'], { on: 2, now: ['2@when'], wait: '@when' }, { fill: '#DCE5F4' }) + t.ar('M376,236 H632', [644, 236], { on: 2, wait: '@ask' });
    s += t.paper(Z, 112, V, 188, '', '#84749B', { on: 0, now: ['3@keep', '4@store'] }) + t.title(Z, 112, 'Answers to keep', { on: 0, off: '4@cache' }) + t.title(Z, 112, 'Cache', { on: 4, wait: L(4, '@cache') + 450 }) + t.row(Z, 214, V, 'When do we come?', 'At 6 pm', { on: 3, now: ['3@first'], wait: '@first' });
    s += t.ar('M644,276 H388', [376, 276], { on: 3, wait: '@give' }, GREEN, { a: 180 }) + t.tag('No model', 510, 192, { on: 3, now: ['3@model'], wait: '@without' }) + t.txt(Z + 24, 266, 'The same for everybody', { on: 4, wait: '@same' });
    s += t.ltag('What do I owe?', Z, 346, { on: 5, now: ['5@owe'], wait: '@what' }) + t.txt(Z + k.tw('What do I owe?') + 52, 354, 'different for each singer', { on: 5, wait: '@different' });
    s += t.txt(96, 432, 'One call', { on: 0 }, B) + part('<rect x="96" y="450" width="430" height="54" rx="9" fill="#5E9698"/>' + text(120, 485, 'Page of facts: always equal', { s: 'font-weight:650;fill:#fff' }), KP({ on: 0 })) + part('<rect x="532" y="450" width="120" height="54" rx="9" fill="#DCE5F4"/>' + text(592, 485, 'Question', { a: 'middle' }), KP({ on: 0 })) + t.tag('Read again each time', 380, 416, { on: 6, now: ['6@again'], wait: '@reads' });
    s += t.tag('A tenth of the price, or less', 260, 558, { on: 7, now: ['7@tenth'], wait: '@tenth' }) + t.txt(446, 566, 'if it is long', { on: 7, wait: '@long' });
    s += t.card(730, 420, 454, ['Work for tomorrow', 'For example: test runs at night'], { on: 8, now: ['8@work'], wait: '@work' }, NAVY) + t.tag('Half the price', 830, 558, { on: 8, now: ['8@half'], wait: '@half' }) + t.note(96, 632, 'Price rules of the Claude API: prompt caching and Batch API, October 2026', { on: 7, wait: '@providers' });
    return { s: s };
  };

  // step 15: the limit of the day. Real run: 87 % after question 18, 103 % after question 19, 108 % at the end
  S[15] = function () {
    var s = '', X = 96, Y = 268, u = 9.4, bar = function (p, o, c) { return part('<rect x="' + X + '" y="' + Y + '" width="' + p * u + '" height="46" rx="8" fill="' + (c || '#8DA3C4') + '"/>', KP(o)); }, tick = function (p, s1, o) { return part('<path d="M' + (X + p * u) + ',' + (Y - 14) + ' V' + (Y + 60) + '" stroke="#46536E" stroke-width="2.4" stroke-dasharray="6 5"/>', KP(o)) + t.txt(X + p * u, Y - 24, s1, o, { a: 'middle', s: t.bold }); };
    s += part(k.dev('serve', 150, 154, 1), { on: 0, now: ['1@program'] }) + t.ltag('A program with a fault', 220, 136, { on: 1, now: ['1@program'], wait: '@program' }) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return part('<rect x="' + (530 + i * 62) + '" y="112" width="50" height="46" rx="12" fill="#DCE5F4"/>' + text(555 + i * 62, 143, '?', { a: 'middle', s: t.bold }), KP({ on: 1, wait: L(1, '@ask') + i * 110 })); }).join('');
    s += part('<rect x="' + X + '" y="' + Y + '" width="' + 100 * u + '" height="46" rx="8" fill="#fff" stroke="#C3CAD8" stroke-width="1.5"/>', KP({ on: 0 })) + t.txt(X, Y - 24, 'Cost of this day', { on: 0 }, B);
    s += bar(42, { on: 2, wait: '@adds' }) + bar(87, { on: 3, wait: '@eighty' }) + bar(103, { on: 4, wait: '@one' }, RED) + bar(108, { on: 5, wait: '@again' }, RED) + tick(80, '80 %', { on: 3, wait: '@eighty' }) + tick(100, 'Limit', { on: 2, wait: '@limit' });
    s += t.person(OL, 150, 560, 1.35, { on: 0, now: ['3@olivia'] }, { pose: 'phone' }, 'Olivia') + t.card(226, 408, 266, ['Message', '87 % of the limit'], { on: 3, now: ['3@message'], wait: '@message' }, RED);
    s += t.net(600, 430, .5, 'm15a', { on: 0 }, 'Small model') + t.net(600, 556, .5, 'm15b', { on: 0, off: '4@stops' }, 'Large model') + part('<g opacity=".35"><g transform="translate(600 556) scale(.5)">' + k.net('m15c') + '</g></g>' + k.xmark(600, 556), KP({ on: 4, wait: '@stops' })) + t.tag('Closed', 600, 618, { on: 4, now: ['4@stops'], wait: L(4, '@stops') + 450 });
    s += t.msg(706, 380, ['Why must I pay 13 dollars this month? ...'], { on: 5, now: [], wait: '@student' }, { fill: '#DCE5F4' }) + t.msg(706, 446, ['You are paying 12 dollars for the', 'lost book of notes ...'], { on: 5, now: ['5@wrong'], wait: '@small' }) + t.ltag('Wrong again', 706, 566, { on: 5, now: ['5@wrong'], wait: '@wrong' });
    s += t.tag('Protects only money', 1046, 566, { on: 6, now: ['6@money'], wait: '@money' }) + t.note(1184, 636, 'Real run of our 24 questions, with a very low limit', { on: 3, wait: '@eighty' }, 'end');
    return { s: s };
  };

  // step 16: what to do now
  S[16] = function () {
    var s = '', X = 96, W = 580, y = [212, 262, 312, 362, 412];
    s += t.paper(X, 112, W, 336, 'Do this now', NAVY, { on: 0 }) + [['1', 'Take 20 questions, write the right answers', 1, '@take'], ['2', 'Send all to a small and a large model', 2, '@send'], ['3', 'Write one rule for the hard ones', 3, '@write'], ['4', 'Give the small model a way up', 3, '@give'], ['5', 'Test again: wrong answers and cost', 4, '@test']].map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y[i] - 31) + '" width="' + (W - 24) + '" height="44" rx="8"/>' + text(X + 26, y[i], q[0], { c: 'k' }) + text(X + 58, y[i], q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += t.card(X, 494, 280, ['The choir pays', 'about half now'], { on: 5, now: ['5@half'], wait: '@choir' }, GREEN) + t.card(X + 300, 494, 280, ['The student knows', '10 + 3 = 13'], { on: 5, now: ['5@student'], wait: '@student' }, GREEN);
    s += t.desk(980, 270, 1.8, { on: 0, now: [] }) + t.tag('Front desk', 980, 384, { on: 0 }) + t.person(OL, 890, 580, 1.55, { on: 0, now: ['6@olivia'] }, {}, 'Olivia') + t.dog(1030, 590, 1.65, { on: 0, now: ['6@dog', '6@walks'] });
    return { s: s };
  };
})();
