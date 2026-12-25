/* Steps 10 to 18: the changed question, the check in code, the endings, the vote, the order number, the record, the stream and its pages, the summary. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, MIA = t.MIA, tok = k.tok;
  var chips = function (x, y, list, o) { return k.words(x, y, list, { gap: 7, pad: 22 }).map(function (w) { return k.part(w.s.replace('class="card"', 'fill="#fff" stroke="#C3CAD8" stroke-width="1.4"'), { on: o.on, cls: 'keep', wait: o.wait }); }).join(''); };

  // step 10: the question changes on its way
  S[10] = function () {
    var s = t.win(96, 112, 420, 500, 'Acme BillPay help', 'chat', { on: 0 }) + t.ask(500, 190, ['When does AutoPay run?'], { on: 0, now: ['2@autopay'] }) + t.ask(500, 266, ['and on weekends?'], { on: 0 }) + t.ask(500, 372, ['Who won the 1998', 'football World Cup?'], { on: 0, now: ['1@football'] }) + t.tag('The same chat', 210, 540, { on: 2, now: ['2@chat'], wait: '@same' });
    s += t.h(530, 588, 412, { on: 3, wait: '@model' }) + t.net(674, 412, .78, 'n10', { on: 0, now: ['3@model', '4@changed'] }, 'Small model') + t.ar('M674,330 V232 H792', [804, 232], { on: 4, wait: '@changed' });
    s += t.paper(818, 126, 366, 218, 'The new question', '#C07F6E', { on: 4, wait: '@changed', now: ['4@question#2'] }) + ['When does AutoPay run', 'if the scheduled date is', 'a weekend or holiday?'].map(function (q, i) { return t.txt(844, 226 + i * 36, q, { on: 4, wait: '@into' }); }).join('') + t.tag('3 times of 3', 674, 180, { on: 4, now: ['4@times'], wait: '@times' });
    s += t.v(1000, 358, 414, { on: 5, wait: '@search' }) + t.src(904, 430, 'autopay.md', { on: 5, now: ['5@document'], wait: '@document' }) + t.tag('A source, but no football', 1000, 536, { on: 5, now: ['5@source'], wait: '@source' });
    s += t.person(MIA, 1000, 400, 2.2, { on: 0, off: '4@changed', now: ['2@mia'] }, { pose: 'phone', flip: 1 }, 'Mia');
    return { s: s };
  };

  // step 11: are her words still there
  S[11] = function () {
    var A = ['who', 'won', 'the', '1998', 'football', 'world', 'cup'], B1 = ['when', 'does', 'autopay', 'run', 'if', 'the', 'scheduled'], B2 = ['date', 'is', 'a', 'weekend', 'or', 'holiday'], hot = k.words(96, 188, A, { gap: 7, pad: 22 });
    var s = t.txt(96, 140, 'Her question', { on: 0 }, t.B) + chips(96, 188, A, { on: 0 }) + [3, 4, 5].map(function (i) { var w = hot[i]; return k.part('<rect x="' + (w.x - 4) + '" y="163" width="' + (w.w + 8) + '" height="50" rx="11" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', { on: 2, cls: 'keep', wait: L(2, '@longer') + (i - 3) * 160 }) + t.no(w.x + w.w / 2, 240, { on: 3, wait: L(3, '@lost') + (i - 3) * 160 }); }).join('') + t.note(700, 194, 'Words with 4 letters or more', { on: 2, wait: '@longer' });
    s += t.txt(96, 306, 'The new question', { on: 0 }, t.B) + chips(96, 354, B1, { on: 0 }) + chips(96, 412, B2, { on: 0 }) + t.box(860, 300, 324, 84, 'code', 'keeps_words()', { on: 0, now: ['1@code', '2@must'] });
    s += t.res(930, 404, 'Words are lost', 0, { on: 3, now: ['3@lost'], wait: '@lost' });
    s += t.box(96, 500, 330, 84, 'data', 'Search: her own words', { on: 3, now: ['3@searches'], wait: '@searches' }) + t.h(440, 500, 542, { on: 4, wait: '@question' }) + t.answer(516, 503, ["I don't know based on the", 'Acme BillPay docs.'], { on: 4, now: ['4@refusal'], wait: '@refusal' }) + t.res(930, 518, 'Refusal, 3 of 3', 1, { on: 4, now: ['4@three'], wait: '@three' });
    return { s: s };
  };

  // step 12: show the search question, and three looks
  S[12] = function () {
    var X = 680, W = 504, s = t.win(96, 112, 520, 350, 'Acme BillPay help', 'chat', { on: 0, now: ['2@page'] }) + t.ask(600, 186, ['How much is the late fee?'], { on: 0 }) + k.part(t.hl(112, 262, 420, 84) + '<rect x="112" y="262" width="420" height="84" rx="10" fill="#EEF2FA" stroke="#8DA3C4" stroke-width="1.6"/>' + k.text(130, 296, 'Searched for:', t.B) + k.text(130, 328, 'the late fee and AutoPay'), { on: 2, now: ['2@question', '3@mistake'], cls: 'keep', wait: '@shows' }) + t.answer(112, 376, ['The late fee is $30 [1].'], { on: 0 });
    s += t.tag('The check has gaps', 220, 560, { on: 1, now: ['1@every'], wait: '@not' }) + t.note(96, 494, 'Example words', { on: 2, wait: '@shows' }) + t.tag('Mia sees it', 500, 560, { on: 3, now: ['3@herself'], wait: '@see' });
    s += t.bt(X, 146, 'Each ending has its own look', { on: 0 }) + [['Refusal', ['The help docs do not cover this,', 'so the bot did not guess.'], '#EEF2FA', '#8DA3C4', 5, '@refusal'], ['Error', ['Try again.', 'request 8e0ff1602382'], '#F6E9E4', '#C07F6E', 6, '@error'], ['Weak answer', ['No source supports this well.', 'Check the sources.'], '#F6EEE0', '#C9A66B', 7, '@weak']].map(function (q, i) { var y = 172 + i * 142, o = { on: q[4], wait: q[5] }; return k.part(t.hl(X, y, W, 124) + '<rect x="' + X + '" y="' + y + '" width="' + W + '" height="124" rx="12" fill="#fff" stroke="#C3CAD8" stroke-width="1.6"/>', { on: 0, now: ['4@own'], cls: 'keep' }) + k.part(t.hl(X, y, W, 124) + '<rect x="' + X + '" y="' + y + '" width="' + W + '" height="124" rx="12" fill="' + q[2] + '" stroke="' + q[3] + '" stroke-width="1.8"/>' + k.text(X + 24, y + 80, q[1][0]) + k.text(X + 24, y + 110, q[1][1]), { on: q[4], now: [q[4] + q[5]], cls: 'keep', wait: q[5] }) + t.txt(X + 24, y + 36, q[0], { on: 0 }, t.B); }).join('');
    s += t.tag('Calm, not an error', X + 372, 200, { on: 5, now: ['5@calm'], wait: '@calm' }) + t.tag('The request id', X + 388, 342, { on: 6, now: ['6@id'], wait: '@id' }) + t.tag('No score', X + 414, 484, { on: 7, now: ['7@score'], wait: '@score' });
    return { s: s };
  };

  // step 13: the vote and the record
  S[13] = function () {
    var X = 690, W = 494, s = t.person(MIA, 160, 470, 1.4, { on: 5, wait: 0 }, { pose: 'phone' }, 'Mia') + t.person(MIA, 930, 430, 2.4, { on: 0, off: 5, now: ['2@mia', '4@she'] }, { pose: 'phone', flip: 1 }, 'Mia') + t.win(270, 112, 360, 490, 'Help chat', 'chat', { on: 0 }) + t.ask(614, 186, ['How do I add', 'a crypto wallet?'], { on: 1, now: ['2@crypto'] });
    s += t.answer(286, 296, ['You can pay with a', 'credit card or a', 'gift card. [4]'], { on: 3, now: ['3@bot'], wait: '@pay' }) + t.thumb(320, 474, 1, { on: 3, wait: '@card' }) + t.thumb(376, 474, 0, { on: 3, now: ['4@thumbs'], wait: '@card' }) + k.part('<circle cx="376" cy="474" r="25" fill="none" stroke="' + RED + '" stroke-width="4"/>', { on: 4, cls: 'keep', wait: '@down' });
    s += t.ar('M410,474 H658 V200 H664', [676, 200], { on: 5, wait: '@vote' });
    s += t.paper(X, 126, W, 160, 'The vote', '#C07F6E', { on: 5, now: ['5@vote'], wait: 0 }) + t.mono(X + 26, 226, 'score     0', { on: 5, wait: '@vote' }) + k.part('<rect class="hl" x="' + (X + 14) + '" y="238" width="' + (W - 28) + '" height="38" rx="8"/><text class="mono" x="' + (X + 26) + '" y="264">trace_id  0ea6f2864189</text>', { on: 5, now: ['5@id'], cls: 'keep', wait: '@trace' });
    s += t.v(X + W / 2, 300, 356, { on: 6, wait: '@trace' }) + t.paper(X, 370, W, 232, 'The full record of this request', '#5E9698', { on: 6, wait: '@trace', now: ['6@record', '7@record'] }) + [['Question', 'crypto wallet', '@open'], ['Search', '4 texts', '@read'], ['Answer', 'cites [4]', '@happened']].map(function (q, i) { return t.row(X, 472 + i * 48, W, q[0], q[1], { on: i ? 7 : 6, wait: i ? q[2] : '@record' }); }).join('');
    return { s: s };
  };

  // step 14: the number of the order
  S[14] = function () {
    var X = 830, W = 354, s = t.place({ room: { on: 0 }, ph: { on: 0, now: ['4@pharmacist'] }, counter: { on: 0 } }) + t.put('OrderBook', -14, 2, 41, .95, { on: 0, now: ['4@record'] }, {}, 0, 14) + t.put('MedBox', 16, 2, 41, .95, { on: 2, now: ['2@box'], wait: '@brings' }, { c: '#C48C7D' }, 0, 14) + t.put('Figure', -12, -34, 0, 1, { on: 0, now: ['2@mia', '3@she'] }, MIA);
    var b = t.at(16, 2, 54);
    s += t.pin(596, 118, 'The wrong box', [b[0] + 4, b[1]], { on: 2, now: ['2@wrong'], wait: '@wrong' });
    s += t.box(X, 126, W, 78, 0, 'Order 4821', { on: 0, now: ['1@number', '3@number'] }) + t.v(X + W / 2, 220, 268, { on: 4, wait: '@opens' }) + t.paper(X, 282, W, 230, 'The record of the order', '#C07F6E', { on: 4, wait: '@opens', now: ['4@record'] }) + [['Order read', 1], ['Shelf found', 1], ['Box taken', 0]].map(function (q, i) { return t.row(X, 384 + i * 48, W, q[0], '', { on: 4, now: i === 2 ? ['4@wrong'] : [], wait: i === 2 ? '@step' : '@record' }) + (q[1] ? t.ok : t.no)(X + W - 40, 376 + i * 48, { on: 4, wait: i === 2 ? '@wrong' : '@finds' }); }).join('');
    s += t.tag('No number, no record', X + W / 2, 566, { on: 5, now: ['5@nobody'], wait: '@nobody' }) + t.note(110, 616, 'Example order', { on: 1, wait: '@number' });
    return { s: s };
  };

  // step 15: the cause, and the test
  S[15] = function () {
    var s = t.paper(96, 112, 700, 238, 'Trace 0ea6f2864189', '#5E9698', { on: 0 }) + k.part('<rect class="hl" x="106" y="180" width="680" height="72" rx="10"/>' + k.text(122, 224, 'Text [4]', t.B) + k.text(240, 224, 'You cannot pay with ... a gift card'), { on: 1, now: ['1@text'], cls: 'keep', wait: '@text' }) + t.ok(766, 216, { on: 1, wait: '@right' }) + k.part('<rect class="hl" x="106" y="264" width="680" height="72" rx="10"/>' + k.text(122, 308, 'Answer', t.B) + k.text(240, 308, 'You can only pay with ... gift card'), { on: 2, now: ['2@model'], cls: 'keep', wait: '@model' }) + t.no(766, 300, { on: 2, wait: '@turned' });
    var i, d = ''; for (i = 0; i < 31; i++) d += '<circle cx="' + (862 + (i % 8) * 40) + '" cy="' + (190 + Math.floor(i / 8) * 40) + '" r="12" fill="' + (i === 19 ? RED : '#C9D3E6') + '"/>';
    s += t.bt(850, 146, '31 runs, 1 error', { on: 3, wait: '@runs' }) + k.part(d, { on: 3, cls: 'keep', wait: '@runs' });
    s += t.paper(96, 394, 520, 210, 'The new test case', '#8E9F66', { on: 4, now: ['4@test'], wait: 0 }) + t.txt(122, 498, 'How do I add a crypto wallet?', { on: 4, wait: '@question' }) + t.txt(122, 550, 'Right result:', { on: 5, wait: '@result' }) + t.res(270, 519, 'Refusal', 1, { on: 5, now: ['5@refusal'], wait: '@refusal' });
    s += t.paper(664, 394, 520, 210, 'Before the log', '#84749B', { on: 6, now: ['6@duty'], wait: '@duty' }) + t.txt(690, 498, 'My card 4111 1111 1111 1111', { on: 7, wait: '@card' }) + t.txt(690, 556, 'My card [CARD ending 1111]', { on: 7, wait: '@model' }, { s: t.OKT }) + t.tag('Vote, id, cause', 1000, 362, { on: 8, now: ['8@id'], wait: '@vote' });
    s += t.person(MIA, 260, 540, 1.5, { on: 0, off: 4, now: [] }, { pose: 'phone' }, 'Mia');
    return { s: s };
  };

  // step 16: one stream
  S[16] = function () {
    var s = t.box(96, 300, 180, 92, 'serve', 'Server', { on: 0 }) + t.h(290, 340, 346, { on: 0 }) + t.paper(356, 176, 300, 350, 'The messages', '#5E9698', { on: 0, now: ['3@stream', '3@messages'] }) + ['start', 'status', 'sources', 'token', 'done'].map(function (q, i) { return t.mono(384, 280 + i * 48, q, { on: 0 }); }).join('');
    s += t.ar('M670,240 H764', [776, 240], { on: 0 }) + t.win(792, 126, 392, 200, 'Page', 'chat', { on: 0, now: ['1@page'] }) + t.txt(812, 218, 'AutoPay runs the', { on: 0 }) + t.txt(812, 252, 'business day before.', { on: 0 }) + t.tag('Another page?', 988, 296, { on: 1, now: ['1@another'], wait: '@another' }) + t.tag('What stays the same?', 506, 134, { on: 2, off: '3@stays', now: ['2@stays'], wait: '@stays' }) + t.tag('This stays', 506, 134, { on: 3, now: ['3@same'], wait: '@stays' });
    s += t.ar('M670,470 H764', [776, 470], { on: 4, wait: '@client' }) + t.win(792, 370, 392, 216, 'Command line', 'code', { on: 4, now: ['4@command'], wait: '@command' }) + t.mono(812, 466, '[request 3de44c47d947]', { on: 5, wait: '@read' }) + t.mono(812, 506, 'exit 0', { on: 5, wait: '@change' }) + t.tag('No change', 1060, 546, { on: 5, now: ['5@change'], wait: '@change' }) + t.no(620, 320, { on: 5, wait: '@skipped' }) + t.no(620, 368, { on: 5, wait: '@skipped' }) + t.tag('Two are skipped', 506, 576, { on: 5, now: ['5@skipped'], wait: '@skipped' });
    return { s: s };
  };

  // step 17: two pages, one contract
  var TEAM = { top: '#A394B8', topD: '#84749B', hair: '#2B2523', cut: 'crop', pants: '#4A5265', pantsD: '#3B4254' };
  S[17] = function () {
    var s = t.person(TEAM, 190, 290, 1.5, { on: 0, now: ['1@users'] }, {}, 'Your team') + t.person(MIA, 740, 290, 1.5, { on: 0, now: ['1@users', '3@customers'] }, {}, 'Customers');
    s += t.win(300, 126, 290, 210, 'Streamlit', 'chat', { on: 0, now: ['2@streamlit', '5@page'] }) + t.txt(320, 208, 'For your team', { on: 0 }) + t.txt(320, 246, 'Internal tool', { on: 2, wait: '@tool' }) + t.txt(320, 284, 'Demo', { on: 2, wait: '@demo' }) + t.win(860, 126, 324, 210, 'HTML, JavaScript', 'chat', { on: 0, now: ['3@html', '5@page'] }) + t.txt(880, 208, 'For your customers', { on: 0 }) + t.txt(880, 246, 'Your own design', { on: 3, wait: '@design' }) + t.txt(880, 284, 'Accessibility', { on: 3, wait: '@accessibility' }) + t.note(880, 318, 'We did not run this page', { on: 4, wait: '@run' });
    s += t.ar('M445,416 V362', [445, 350], { on: 0 }, NAVY, { a: -90 }) + t.ar('M1022,416 V362', [1022, 350], { on: 0 }, NAVY, { a: -90 }) + k.part(t.hl(96, 430, 1088, 74) + '<rect x="96" y="430" width="1088" height="74" rx="12" fill="#E7F0EF" stroke="#5E9698" stroke-width="2"/>' + k.text(122, 476, 'The contract:', t.B) + ['start', 'status', 'sources', 'token', 'done'].map(function (q, i) { return '<text class="mono" x="' + (340 + i * 170) + '" y="476">' + q + '</text>'; }).join(''), { on: 0, now: ['5@stream', '5@contract'], cls: 'keep' }) + t.ar('M640,556 V528', [640, 516], { on: 0 }, NAVY, { a: -90 }) + t.box(540, 564, 200, 62, 'serve', 'Server', { on: 0, now: ['5@server'] });
    return { s: s };
  };

  // step 18
  S[18] = function () {
    var X = 96, R = [['How did it end?', 'Show it', 2, '@ended', '#5E9698'], ['What did it search for?', 'Show that question', 2, '@searched', NAVY], ['A stop', 'Keep the words, and mark them', 3, '@keep', '#C9A66B'], ['Refusal, error, weak answer', 'Three different looks', 4, '@give', '#C07F6E'], ['A vote', 'It carries the trace id', 5, '@trace', '#84749B']];
    var s = t.person(MIA, 720, 330, 1.6, { on: 0, now: ['1@mia'] }, {}, 'Mia') + R.map(function (r, i) { return t.card(X, 112 + i * 104, 470, [r[0], r[1]], { on: i ? r[2] : 1, now: [r[2] + r[3]], wait: i === 1 ? '@searched' : 0 }, r[4]); }).join('') + t.tag('What can she trust?', 1000, 190, { on: 1, now: ['1@trust'], wait: '@trust' }) + t.box(850, 260, 300, 76, 0, 'Answer, vote, test', { on: 5, now: ['5@test'], wait: '@answer' });
    s += t.paper(620, 420, 564, 200, 'Now: the lab on the page', '#8793AC', { on: 6, now: ['6@lab'], wait: '@lab' }) + t.txt(646, 526, '1. Ask two AutoPay questions', { on: 7, wait: '@two' }) + t.txt(646, 574, '2. Ask about football in the same chat', { on: 7, wait: '@football' });
    return { s: s };
  };
})();
