/* Steps 1 to 9: the sure answer, the page and what it hides, the pharmacy, the named messages, the follow-up, the stop. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, MIA = t.MIA, tok = k.tok;
  var FOOT = ['Who won the 1998', 'football World Cup?'], RUNS = ['AutoPay runs the', 'business day before.'];

  // step 1: football goes in, AutoPay comes out
  S[1] = function () {
    var s = t.person(MIA, 170, 470, 1.6, { on: 0, now: ['1@mia', '4@mia'] }, { pose: 'phone' }, 'Mia') + t.win(296, 112, 470, 490, 'Acme BillPay help', 'chat', { on: 0, now: ['1@chat'] });
    s += t.ask(750, 196, FOOT, { on: 1, wait: '@who' }) + t.answer(312, 320, RUNS, { on: 2, now: ['2@answers', '3@answer'], wait: '@answers' }) + t.src(312, 424, 'autopay.md', { on: 2, now: ['2@source'], wait: '@source' });
    s += t.box(840, 210, 344, 84, 0, 'She asked: football', { on: 1, now: ['1@football', '4@question'], wait: '@football' }) + t.v(1012, 312, 372, { on: 2, wait: '@autopay' }) + t.box(840, 386, 344, 84, 0, 'The answer: AutoPay', { on: 2, now: ['2@autopay'], wait: '@autopay' }) + t.tag('It looks sure', 1012, 530, { on: 3, now: ['3@sure'], wait: '@sure' }) + t.no(1150, 342, { on: 4, wait: '@not' });
    return { s: s, dy: 6 };
  };

  // step 2: what the page hides
  S[2] = function () {
    var s = t.person(MIA, 170, 450, 1.6, { on: 0, now: ['1@mia'] }, {}, 'Mia') + t.win(296, 112, 430, 420, 'Acme BillPay help', 'chat', { on: 0, now: ['1@page'] }) + t.ask(710, 190, FOOT, { on: 0 }) + t.answer(312, 304, RUNS, { on: 0 }) + t.src(312, 404, 'autopay.md', { on: 0 });
    s += k.part('<path d="M764,112 V532" stroke="#8792A8" stroke-width="3" stroke-dasharray="4 10" stroke-linecap="round"/>', { on: 0, cls: 'keep' }) + t.bt(800, 146, 'Behind the page', { on: 1, wait: '@page' }) + t.dash(800, 180, 384, 150, 'What it searched for', { on: 1, now: ['2@searched'], wait: '@shows' }) + t.dash(800, 370, 384, 150, 'How the answer ended', { on: 1, now: ['2@ended'], wait: '@her' });
    s += t.tag('What must the page show?', 740, 594, { on: 3, now: ['3@show', '4@question'], wait: '@show' });
    return { s: s };
  };

  // the pharmacy: the same places in steps 3, 4 and 14
  t.place = function (o) { return t.room(o.room, { gap: 1 }) + t.put('Figure', 6, 40, 0, 1, o.ph, t.PH) + t.counter(o.counter); };

  // step 3
  S[3] = function () {
    var X = 830, W = 354, s = t.place({ room: { on: 0 }, ph: { on: 0, now: ['2@pharmacist', '3@pharmacist', '4@says'] }, counter: { on: 0, now: ['1@counter'] } });
    s += t.put('MedBox', 14, 2, 41, .95, { on: 2, now: ['2@box'], wait: '@box' }, {}, 0, 14) + t.put('Figure', -12, -34, 0, 1, { on: 0, now: ['1@mia', '2@her'] }, MIA);
    s += t.paper(X, 112, W, 158, 'The label', '#8DA3C4', { on: 2, now: ['2@label'], wait: '@label' }) + t.txt(X + 24, 212, 'What it is', { on: 2, wait: '@what' }) + t.txt(X + 24, 250, 'Where it comes from', { on: 2, wait: '@where' });
    s += t.box(X, 292, W, 70, 0, '"I still look for it."', { on: 3, now: ['3@says'], wait: '@says' }) + t.box(X, 384, W, 70, 0, '"We do not have it."', { on: 4, now: ['4@too'], wait: '@not' }) + t.pin(584, 118, 'Empty place', [566, 224], { on: 4, now: ['4@medicine'], wait: '@medicine' }) + t.paper(X, 476, W, 116, 'Order 4821', '#C07F6E', { on: 5, now: ['5@number'], wait: '@order' }) + t.txt(X + 24, 574, 'The number of the order', { on: 5, wait: '@number' });
    s += t.card(X, 112, W, ['The counter', 'one asks, one answers'], { on: 0, off: '2@label', now: ['1@counter'] }, '#8DA3C4');
    return { s: s };
  };

  // step 4
  S[4] = function () {
    var X = 810, W = 374, s = t.place({ room: { on: 0 }, ph: { on: 0, now: ['6@pharmacist'] }, counter: { on: 0, now: ['1@counter'] } }) + t.put('MedBox', 14, 2, 41, .95, { on: 0, now: ['2@box', '6@box'] }, {}, 0, 14) + t.put('Figure', -12, -34, 0, 1, { on: 0 }, MIA);
    var c = t.at(34, -10, 18);
    s += t.pin(660, 612, 'Chat page', [c[0], c[1]], { on: 1, now: ['1@page'], wait: '@page' }) + t.pin(584, 122, 'Refusal', [566, 224], { on: 3, now: ['3@refusal'], wait: '@refusal' });
    s += [['Counter', 'chat page', 1, '@page'], ['Label', 'source', 2, '@source'], ['Missing medicine', 'refusal', 3, '@refusal'], ['Order number', 'trace id', 4, '@trace']].map(function (q, i) { var y = 112 + i * 74; return k.part(t.hl(X, y, W, 58) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="58" rx="10"/>' + k.text(X + 20, y + 37, q[0]), { on: 0, now: [q[2] + q[3]], cls: 'keep' }) + t.txt(X + W - 20, y + 37, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: t.bold }); }).join('');
    s += t.card(X, 424, W, ['Pharmacy', 'The check comes first'], { on: 6, now: ['6@checks'], wait: '@checks' }, GREEN) + t.card(X, 530, W, ['Chat', 'The words come first'], { on: 6, now: ['6@words'], wait: '@chat' }, RED);
    return { s: s };
  };

  // step 5: the named messages
  S[5] = function () {
    var X = 316, W = 420, s = t.box(96, 300, 170, 92, 'serve', 'Server', { on: 0, now: ['3@server'] }) + t.win(790, 112, 394, 470, 'Acme BillPay help', 'chat', { on: 0 });
    s += t.ask(1168, 186, ['When does AutoPay run?'], { on: 2, now: ['2@mia'], wait: '@asks' }) + t.h(280, 306, 346, { on: 3, wait: '@send' }) + t.paper(X, 112, W, 470, 'The messages', '#5E9698', { on: 4, now: ['4@messages'], wait: '@small' }) + t.h(742, 780, 346, { on: 4, wait: '@sends' });
    s += [['start', 'trace_id 8e0f...', 5, '@start'], ['sources', '4 texts', 6, '@sources'], ['token', '30 small pieces', 7, '@piece'], ['done', 'refused, cited', 8, '@done']].map(function (q, i) { var y = 216 + i * 94; return k.part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 34) + '" width="' + (W - 20) + '" height="78" rx="10"/><text class="mono" x="' + (X + 26) + '" y="' + (y + 12) + '" style="font-weight:700">' + q[0] + '</text>' + k.text(X + W - 24, y + 12, q[1], { a: 'end' }), { on: q[2], now: [q[2] + q[3]].concat(i === 3 ? ['9@refused'] : []), cls: 'keep', wait: q[3] }); }).join('');
    s += t.txt(806, 264, 'Writing from 4 sources', { on: 6, off: '8@done', wait: '@found' }) + ['AutoPay runs', 'the business day', 'before [2].'].map(function (q, i) { return t.txt(806, 312 + i * 34, q, { on: 7, wait: L(7, '@words') + i * 500 }); }).join('') + t.src(806, 406, 'autopay.md', { on: 8, now: ['9@sources'], wait: '@ended' }) + t.txt(806, 496, 'Not refused', { on: 9, wait: '@refused' }, { s: t.OKT });
    s += t.tag('No large block', 181, 450, { on: 3, now: ['3@block'], off: 5, wait: '@block' });
    s += t.person(MIA, 520, 420, 2, { on: 0, off: '4@small', now: ['2@mia'] }, { pose: 'phone' }, 'Mia');
    return { s: s };
  };

  // step 6: the follow-up
  S[6] = function () {
    var s = t.person(MIA, 160, 330, 1.4, { on: 0, now: ['1@mia'] }, { pose: 'phone' }, 'Mia') + t.answer(250, 236, ['and on weekends?'], { on: 0, now: ['1@types', '2@words'] }, '#DCE5F4') + t.tag('Which topic?', 366, 326, { on: 2, now: ['2@autopay'], wait: '@name' });
    s += t.paper(96, 430, 420, 170, 'The last 6 messages', '#8793AC', { on: 0, now: ['3@messages', '6@remembers'] }) + t.txt(122, 526, 'When does AutoPay run?', { on: 0 }) + t.txt(122, 570, 'The business day before.', { on: 0 });
    s += t.h(490, 588, 260, { on: 4, wait: '@call' }) + t.ar('M530,514 H650 V384', [650, 372], { on: 4, wait: '@uses' }, NAVY, { a: -90 }) + t.net(676, 262, .78, 'n6', { on: 0, now: ['4@model'] }, 'Small model') + t.h(764, 806, 260, { on: 4, wait: '@write' });
    s += t.paper(820, 150, 364, 180, 'The full question', '#5E9698', { on: 4, wait: '@write', now: ['4@question', '5@question'] }) + t.txt(846, 250, 'Does AutoPay run', { on: 4, wait: '@full' }) + t.txt(846, 284, 'on weekends?', { on: 4, wait: '@full' }) + t.note(820, 362, 'The words changed from run to run', { on: 5, wait: '@three' });
    s += t.v(1002, 384, 436, { on: 5, wait: '@search' }) + t.src(884, 450, 'autopay.md', { on: 5, now: ['5@document'], wait: '@document' }) + t.res(884, 520, 'Right, 3 of 3', 1, { on: 5, now: ['5@right'], wait: '@right' });
    return { s: s };
  };

  // step 7: stop
  var LONG = ['AutoPay pays your bill each month.', 'It runs the business day before', 'the due date. You choose the', 'account that it uses. You can'];
  var stop = function (x, y, o) { return k.part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="64" height="56" rx="14"/><rect x="' + x + '" y="' + y + '" width="48" height="40" rx="10" fill="#2C4273"/><rect x="' + (x + 17) + '" y="' + (y + 13) + '" width="14" height="14" rx="2.5" fill="#fff"/>', t.KP(o)); };
  S[7] = function () {
    var s = t.person(MIA, 960, 470, 1.9, { on: 0, now: ['1@mia', '2@she'], off: 3 }, { pose: 'phone', flip: 1 }, 'Mia') + t.win(96, 112, 620, 490, 'Acme BillPay help', 'chat', { on: 0 }) + t.ask(700, 186, ['Tell me all about AutoPay.'], { on: 0, now: ['1@asks'] });
    s += LONG.map(function (q, i) { return t.txt(120, 290 + i * 42, q, { on: 1, now: ['4@words'], wait: L(1, '@long') + i * 260 }); }).join('') + k.part('<rect x="114" y="538" width="516" height="44" rx="10" fill="#fff" stroke="#C3CAD8" stroke-width="1.6"/>', { on: 0, cls: 'keep' }) + stop(648, 540, { on: 1, now: ['2@presses'], wait: '@long' }) + t.tag('Stop', 636, 490, { on: 2, now: ['2@stop'], wait: '@stop' });
    s += t.bt(790, 206, 'What must the page do?', { on: 3, wait: '@guess' }) + [['Delete the words', 236], ['Keep the words', 338], ['Show an error', 440]].map(function (q, i) { return t.box(790, q[1], 394, 80, 0, q[0], { on: 3, now: ['4@page'], wait: L(3, '@guess') + 300 + i * 260 }); }).join('');
    return { s: s, dy: 4 };
  };

  // step 8: keep and mark; the script ends
  S[8] = function () {
    var X = 630, W = 554, s = t.win(96, 112, 480, 440, 'Acme BillPay help', 'chat', { on: 0 }) + LONG.map(function (q, i) { return t.txt(116, 208 + i * 38, q, { on: 0 }); }).join('') + k.part(t.hl(112, 372, 448, 54) + '<rect x="112" y="372" width="448" height="54" rx="10" fill="#F6EEE0" stroke="#C9A66B" stroke-width="1.6"/>' + k.text(130, 407, 'Stopped. The answer is incomplete.'), { on: 1, now: ['1@marks', '2@part#2'], cls: 'keep', wait: '@marks' });
    s += t.res(116, 460, 'Kept', 1, { on: 1, now: ['1@keeps'], wait: '@keeps' }) + t.tag('A part can still help', 380, 484, { on: 2, now: ['2@help'], wait: '@help' });
    s += t.paper(X, 112, W, 300, 'ui/app.py (shortened)', '#5E9698', { on: 3, now: ['3@script'], wait: '@builds' }) + [['ss.turns.append(turn)', 212], ['st.write_stream(text_only())', 256], ['show_footer(turn)', 356]].map(function (q) { return t.mono(X + 26, q[1], q[0], { on: 3, wait: '@python' }); }).join('');
    s += k.part('<path d="M' + (X + 26) + ',298 H' + (X + W - 26) + '" stroke="' + RED + '" stroke-width="3" stroke-dasharray="11 8"/>', { on: 4, cls: 'keep', wait: '@stop' }) + t.tag('Stop: the script ends', X + 400, 298, { on: 4, now: ['4@ends'], wait: '@stop' }) + t.no(X + 270, 349, { on: 4, wait: '@code' }) + t.txt(X + 302, 356, 'never runs', { on: 4, wait: '@code' }, { s: t.BADT });
    s += t.box(X, 450, 230, 90, 'code', 'Python script', { on: 3, now: ['3@python'], wait: '@python' }) + t.h(X + 244, X + 310, 495, { on: 3, wait: '@web' }) + t.box(X + 324, 450, 230, 90, 'chat', 'Web page', { on: 3, now: ['3@web'], wait: '@web' });
    s += t.person(MIA, 900, 400, 2.3, { on: 0, off: '3@builds', now: ['2@mia'] }, { pose: 'phone', flip: 1 }, 'Mia');
    return { s: s, dy: 14 };
  };

  // step 9: save first
  S[9] = function () {
    var X = 96, W = 500, s = t.paper(X, 112, W, 330, 'Saved turns of the page', '#8793AC', { on: 0, now: ['2@saves'] });
    s += [['Turn 1', 'done'], ['Turn 2', 'done']].map(function (q, i) { return t.row(X, 218 + i * 56, W, q[0], q[1], { on: 0 }); }).join('') + t.row(X, 330, W, 'Turn 3', '', { on: 2, now: ['2@turn', '3@turn', '7@turn'], wait: '@turn' }) + t.txt(X + W - 20, 330, 'running', { on: 2, off: '3@note', wait: '@turn' }, { a: 'end', s: t.bold }) + t.txt(X + W - 20, 330, 'stopped', { on: 3, wait: '@note' }, { a: 'end', s: t.BADT }) + t.row(X, 386, W, 'Turn 4', 'her next message', { on: 3, now: ['3@message'], wait: '@next' });
    s += t.box(X, 474, W, 70, 0, 'Stopped. The answer is incomplete.', { on: 3, now: ['3@note'], wait: '@note' }) + t.tag('Save it, then stream', X + W / 2, 596, { on: 7, now: ['7@save'], wait: '@save' });
    s += t.box(670, 126, 180, 78, 'chat', 'Page', { on: 0 }) + t.box(1004, 126, 180, 78, 'serve', 'Server', { on: 0, now: ['4@server', '5@wrote'] }) + t.h(866, 988, 165, { on: 0, off: '4@closed' }) + k.part('<path d="M866,165 H904 M950,165 H988" stroke="' + RED + '" stroke-width="2.8" stroke-dasharray="7 6"/>' + k.cross(927, 165, RED), { on: 4, cls: 'keep', wait: '@closed' });
    s += t.paper(690, 268, 270, 130, 'Trace', '#C07F6E', { on: 5, now: ['5@wrote'], wait: '@mac' }) + t.txt(714, 372, 'stopped, after 1.2 s', { on: 5, wait: '@stopped' }) + t.v(1094, 222, 300, { on: 0 }) + t.net(1094, 386, .8, 'n9', { on: 0, now: ['6@model'] }, 'Model') + t.res(1034, 516, 'Stopped', 0, { on: 6, now: ['6@stopped'], wait: '@stopped' });
    return { s: s, dy: 6 };
  };
})();
