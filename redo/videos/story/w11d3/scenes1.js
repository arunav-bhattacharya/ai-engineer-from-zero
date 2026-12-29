/* Steps 2 to 5 and 8 to 11: the question of the manager, the post office (one time), the fee, the test, the better prompt, the three questions. */
(function () {
  var k = KIT, S = k.S, z = k.z, t = k.w3, u = k.o3, w = k.work, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, NO = z.NO, OK = z.OK, draw = k.draw, TEAL = '#5E9698', C = k.tokd, X = 96, W = 1088;

  S[2] = function () {
    var s = z.person('Olivia', 176, 296, 1.8, { on: 0, now: ['1@olivia', '6@she'] }, {}, 0) + z.tag('Olivia', 176, 350, { on: 0, now: ['1@olivia', '6@she'] });
    s += u.duo(330, 106, 300, 'The support bot', 'Labels each message', { on: 1, now: ['1@bot'], wait: '@bot' }, NAVY) + z.ltag('Not trained', 330, 238, { on: 1, now: ['1@nobody'], wait: '@nobody' }) + z.ltag('No numbers yet', 330, 300, { on: 6, now: ['6@none'], wait: '@numbers' });
    s += w.issue(660, 100, 524, 282, 'Do we need our own model?', 31, { on: 2, now: ['2@issue'], wait: '@issue' }, { by: 'manager', repo: 'bill-app / support' }) + w.comment(680, 246, 484, 'manager', [['Other teams train their own model.', '', { on: 2, now: ['2@other'], wait: '@other' }], ['Do we need one too?', '', { on: 2, now: ['2@need', '6@answer'], wait: '@need' }]], { on: 2, wait: '@other' });
    s += u.shell(X, 394, W, 5, 'Terminal: the log of the bot', [['message  "Stop paying water on its own each month."', { on: 4, now: ['4@stop'], wait: '@customer' }], ['label    cancel_payment                  should be: autopay', { on: 4, now: ['4@label'], wait: '@picks' }, 'bad'], ['', { on: 4 }], ['message  "What is the late fee?"', { on: 5, now: ['5@late'], wait: '@asks' }], ['reply    "The late fee is $10."          should be: $15', { on: 5, now: ['5@number'], wait: '@names' }, 'bad']], { on: 3, wait: '@log' });
    return { s: s, dy: 0 };
  };

  // the post office. d.n: letters in the boxes from the start; d.more: they fill later
  var R = { x: 350, y: 396, f: 1.42 }, post = function (d) {
    var s = part(k.under(R.x, R.y, 104, 66, R.f) + draw('PostRoom', R.x, R.y, R.f, { n: d.n }), KP({ on: 0, now: d.now || [] }));
    (d.more || []).forEach(function (q) { s += part(draw('PostRoom', R.x, R.y, R.f, { n: q[0] }), KP(q[1])); });
    return s;
  }, DAN = function (u, v, o, f) { var a = z.at(R, u, v); return z.person('Daniel', a[0], a[1], R.f, o, f || {}, 0); };


  S[3] = function () {
    // the letters go from the heap, through his hand, into a box on the wall: one with the list, then three fast ones without it
    var s = '', c = z.at(R, 56, -12), d = z.at(R, -14, 6), Z = 720, V = 464, EZ = 'cubic-bezier(.4,0,.2,1)', heap = [c[0], c[1] - 32 * R.f], hand = [d[0] + 34, d[1] - 74], bx = function (i) { return z.at(R, -41.5 + (i % 3) * 29.4, 66, 94 - 26 - (i / 3 | 0) * 25.6); },
      FL = [[2, 2, '@put', 0, 1500], [3, 3, '@hand', 0, 800], [5, 3, '@hand', 330, 800], [4, 3, '@hand', 660, 800]];
    s += post({ n: 2, now: [], more: [[3, { on: 2, wait: L(2, '@put') + 1850 }], [15, { on: 3, wait: '@hundreds' }], [18, { on: 3, wait: L(3, '@hand') + 1350 }]] }) + DAN(-14, 6, { on: 0, now: ['1@daniel', '2@he', '3@hand'] }, { pose: 'carry' }) + z.tag('Daniel', d[0] - 46, d[1] + 34, { on: 0, now: ['1@daniel'] });
    s += part(k.halo(c[0], c[1], 54, 28) + draw('ShopTable', c[0], c[1], R.f) + draw('LetterHeap', c[0], c[1] - 27 * R.f, R.f, { n: 5 }), KP({ on: 0, now: ['2@letter'] })) + z.lead('Six boxes', 530, 150, z.at(R, 24, 66, 82), { on: 2, now: ['2@six', '2@boxes'], wait: '@six' });
    FL.forEach(function (q, i) { var p = bx(q[0]); s += part('<g id="lt' + i + '">' + draw('LetterHeap', p[0], p[1], R.f * 1.6, { n: 1 }) + '</g>', KP({ on: q[1], off: q[1] + q[2] + '+' + (q[3] + q[4] + 350), wait: q[2] + '+' + q[3] })); });
    s += z.paper(Z, 116, V, 226, 'First day: with a list', NAVY, { on: 2, now: ['2@list'], wait: '@first' }) + ['Read the letter', 'Read the list', 'Find the box'].map(function (q, i) { return z.txt(Z + 26, 218 + i * 46, (i + 1) + '   ' + q, { on: 2, wait: [L(2, '@letter'), L(2, '@needs'), L(2, '@for')][i] }); }).join('');
    s += z.paper(Z, 384, V, 180, 'After hundreds of letters', GREEN, { on: 3, now: ['3@hundreds'], wait: '@hundreds' }) + ['Read the letter', 'The hand finds the box'].map(function (q, i) { return z.txt(Z + 26, 486 + i * 46, (i + 1) + '   ' + q, { on: 3, wait: L(3, '@hand') + i * 260 }); }).join('') + z.ltag('No list', Z, 606, { on: 3, now: ['3@without'], wait: '@without' });
    var go = function (n) { return function (mv) { FL.forEach(function (q, i) { if (q[1] !== n) return; var p = bx(q[0]), a = L(n, q[2]) + q[3], T = q[4], f = [heap[0] - p[0], heap[1] - p[1]], h = [hand[0] - p[0], hand[1] - p[1]]; k.fly('lt' + i, mv, [[0, f, 1], [a, f, 1, EZ], [a + T * .4, h, 1], [a + T * .55, h, 1, EZ], [a + T, [0, 0], 1]]); }); }; };
    return { s: s, go: { 2: go(2), 3: go(3) } };
  };
  S[4] = function () {
    var s = '', c = z.at(R, 14, -8), q = z.at(R, 24, -8), pc = z.at(R, -6, -8), g = z.at(R, 76, -12), Z = 720, V = 464, H = 33 * R.f, row = function (i, a, b, o, f) { return z.row(Z, 346 + i * 50, V, a, b, o, f); };
    s += post({ n: 18 }) + DAN(8, 18, { on: 0, now: ['2@daniel', '3@daniel'] }) + part(k.halo(c[0], c[1], 74, 38) + draw('ShopCounter', c[0], c[1], R.f), KP({ on: 0 })) + part(draw('PriceBookShut', q[0], q[1] - H, R.f), KP({ on: 0, off: '2@opens' })) + part(draw('PriceBook', q[0], q[1] - H, R.f), KP({ on: 2, now: ['2@book', '3@book'], wait: '@opens' })) + part(draw('ParcelBox', pc[0], pc[1] - H, R.f * .72, { flat: 1 }), KP({ on: 0, now: ['1@parcel'] }));
    s += z.person('Grace', g[0], g[1], R.f, { on: 0, now: ['1@customers'] }, { flip: 1 }, 0) + z.tag('Customer', g[0], g[1] + 36, { on: 0, now: ['1@customers'] });
    s += z.msg(Z, 114, ['What does this parcel cost?'], { on: 1, now: ['1@price'], wait: '@customers' }, { fill: '#DCE5F4' }) + z.ltag('Practice does not help', Z, 204, { on: 1, now: ['1@practice'], wait: '@practice' });
    s += z.paper(Z, 244, V, 262, 'The price book', TEAL, { on: 2, now: ['2@book'], wait: '@opens' }) + row(0, 'Letter', '1.00', { on: 2, wait: '@opens' }) + row(1, 'Small parcel', '', { on: 2, now: ['2@number', '3@price'], wait: '@opens' }) + z.val(Z, 396, V, '4.50', { on: 2, off: '3@new', wait: '@opens' }) + z.val(Z, 396, V, '5.00', { on: 3, wait: '@new' }) + row(2, 'Large parcel', '9.00', { on: 2, wait: '@opens' }) + z.note(Z + 24, 490, 'Example numbers', { on: 2, wait: '@opens' });
    s += z.ltag('One new page, no new practice', Z, 562, { on: 3, now: ['3@page', '3@practice'], wait: '@page' });
    return { s: s };
  };
  S[5] = function () {
    var s = z.txt(236, 140, 'Post office', { on: 0 }, B) + z.txt(746, 140, 'Your bot', { on: 0 }, B), D = k.CAST.Daniel;
    [['Practice with letters', 'Fine-tuning with examples', 'data', 1, '@practice', '@fine', draw('LetterHeap', 160, 200, 2.2, { n: 5 })], ['The right box', 'The right label', 'code', 1, '@box', '@label', '<rect x="136" y="272" width="48" height="34" rx="5" fill="#8DA3C4" stroke="#5F769B" stroke-width="1.6"/><rect x="142" y="288" width="36" height="12" rx="2" fill="#fff"/>'], ['The price book', 'The document with the fees', 'doc', 2, '@price', '@document', draw('PriceBook', 160, 388, 2.3)], ['A look into the book', 'RAG: the lines go into the prompt', 'model', 3, '@finds', '@prompt', k.ink.portrait(160, 497, .62, 'Daniel', 1, {})]].forEach(function (q, i) {
      var y = 200 + i * 92; s += part(q[6], KP({ on: q[3], wait: q[4] })) + part('<rect class="hl" x="222" y="' + (y - 28) + '" width="300" height="56" rx="10"/>' + text(236, y + 8, q[0]), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + t.right(540, 676, y, { on: q[3], wait: q[5] }) + t.box(696, y, 460, q[2], q[1], { on: q[3], now: [q[3] + q[5]], wait: q[5] });
    });
    s += u.duo(X, 538, 520, 'Daniel', 'One email: he knows the new rule', { on: 4, now: ['4@email'], wait: '@daniel' }, GREEN, { on: 4, wait: '@email' }) + u.duo(X + 568, 538, 520, 'A model', 'It needs a new training', { on: 4, now: ['4@training'], wait: '@model' }, RED, { on: 4, wait: '@training' });
    return { s: s, dy: -6 };
  };

  S[10] = function () {
    // all ten lines of the saved run (.work/story/w11d3/run/bot.out)
    k.dir = 'bill-app'; var s = u.shell(80, 96, 1120, 11, 'Terminal', [['$ uv run python fee_bot.py', { on: 1, now: ['1@prove'], wait: 0 }, 0, 'ty10', k.when(1, '@prove', 0)],
      ['no document  The late fee for overdue payments is $15.', { on: 2, now: ['3@tries'], wait: '@document' }], ['no document  The late fee for your account is currently $15.00.', { on: 3, now: [], wait: '@five' }], ['no document  The late fee for Acme BillPay is $15.', { on: 3, now: [], wait: '@tries' }], ['no document  The standard late fee for our services is $10.', { on: 3, now: ['3@three'], wait: '@three' }, 'bad'], ['no document  The standard late fee for your account is $5.00.', { on: 3, now: ['3@different'], wait: '@different' }, 'bad'],
      ['one line     The late fee for Acme BillPay is $15.', { on: 4, now: ['4@now'], wait: '@now' }], ['one line     The late fee for payments arriving after 5 PM Eastern on the due date is $15.', { on: 4, now: [], wait: '@all' }], ['one line     The late fee for payments arriving after 5 PM ET on the due date is $15.', { on: 4, now: [], wait: '@five' }], ['one line     The late fee is $15.', { on: 4, now: ['4@answers'], wait: '@five+200' }], ['one line     The late fee is $15.', { on: 4, now: ['4@answers'], wait: '@answers' }]], { on: 0 });
    s += u.duo(80, 550, 536, 'No document', '5 tries, 3 different fees', { on: 3, now: ['3@sounds'], wait: '@sounds' }, RED) + u.duo(664, 550, 536, 'One line from the help docs', '5 tries, 5 right answers', { on: 4, now: ['4@right', '5@document'], wait: '@right' }, GREEN);
    return k.typed({ s: s, dy: 0 }, 5);
  };

  S[11] = function () {
    k.dir = 'bill-app'; var s = '', K = function (a, b) { return '{' + C.s('"message"') + ': ' + C.s('"' + a + '"') + ', ' + C.s('"label"') + ': ' + C.s('"' + b + '"') + '}'; };
    s += u.file(X, 106, W, 'test.jsonl: 48 messages', [[K('Is the money for gas gone?', 'payment_status').replace('Is the money for gas gone?', 'Was the money for gas taken out yet?'), { on: 3, now: ['3@messages'], wait: '@messages' }], [K('I need to call off the rent payment.', 'cancel_payment'), { on: 3, now: ['3@label'], wait: '@right' }], [K('Stop paying water on its own each month.', 'autopay'), { on: 3, wait: '@right' }]], { on: 3, wait: '@takes' }, 'shorter here');
    s += z.ltag('Labels: a habit', X, 140, { on: 1, off: 3, now: ['1@habit'], wait: '@habit' }) + z.ltag('How bad is the bot today?', X, 200, { on: 2, off: 3, now: ['2@bad'], wait: '@how' });
    s += z.ltag('This is the test. No training sees it.', X, 332, { on: 3, now: ['3@test', '3@training'], wait: '@test' });
    s += u.shell(X, 372, 640, 3, 'Terminal: shortened', [['$ uv run python better_prompt.py --test', { on: 4, now: ['4@runs'], wait: 0 }, 0, 'ty11', k.when(4, '@runs', 0)], ['test.jsonl', { on: 5, now: [], wait: 0 }], ['names only        35/48 = 73%', { on: 5, now: ['5@thirty'], wait: '@thirty' }]], { on: 4, wait: 0 });
    s += part(text(790, 436, '35 of 48', { s: 'font-size:52px;font-weight:700;letter-spacing:-.03em;fill:#2F6FE0' }), KP({ on: 5, wait: '@right' })) + z.txt(792, 482, '13 labels are wrong', { on: 5, wait: '@thirteen' }, { s: NO }) + u.duo(X, 554 - 4, W, 'The baseline', 'Each new idea must beat this number', { on: 6, now: ['6@baseline'], wait: '@baseline' }, NAVY, { on: 6, wait: '@result' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[12] = function () {
    var s = '', X0 = 420, U = 13, bar = function (n, y) { return P3(X0 + n * U / 2, y); }, P3 = function (x, y) { return { x: x, y: y, z: 0, rx: -10, ry: 0 }; }, v = k.studio, B1 = bar(35, 458), B2 = bar(46, 534);
    s += u.shell(X, 106, W, 2, 'The log: one of the 12 misses in 48 other messages', [['message  "I want gas on a recurring monthly payment."', { on: 2, now: ['2@misses'], wait: '@misses' }], ['label    schedule_payment                 should be: autopay', { on: 2, now: ['2@reason', '3@payment'], wait: '@reason' }, 'bad']], { on: 2, wait: '@reads' }) + part('<rect class="hl" x="' + (X - 6) + '" y="118" width="452" height="80" rx="14"/><rect class="sheet" x="' + X + '" y="124" width="440" height="68" rx="12"/>' + k.page(X + 34, 158, .9) + text(X + 62, 166, 'test.jsonl: 48 messages', B) + '<path d="M' + (X + 400) + ',154 v-7 a8,8 0 0 1 16,0 v7" fill="none" stroke="#6B7893" stroke-width="3.4"/><rect x="' + (X + 395) + '" y="153" width="26" height="20" rx="4" fill="#6B7893"/>', KP({ on: 0, off: 2, now: ['1@test'] })) + z.ltag('The test stays closed', X + 464, 158, { on: 1, off: 2, now: ['1@test'], wait: '@not' });
    s += u.file(X, 254, W, 'The new prompt', [[('- autopay: wants automatic monthly payments turned on, off or changed'), { on: 4, now: ['4@line'], wait: '@line' }, 'add'], [('- schedule_payment: wants a one-time payment sent on a date'), { on: 4, now: ['4@each'], wait: '@each' }, 'add']], { on: 4, wait: 0 }, '6 lines, 2 here');
    s += z.txt(X, 466, 'Only the names', { on: 4, wait: '@test' }) + z.txt(X, 542, 'One line for each label', { on: 4, wait: '@forty' }) + t.rect2(X0, 432, 48 * U, 52, { on: 4, wait: '@test' }) + t.rect2(X0, 508, 48 * U, 52, { on: 4, wait: '@forty' }) + z.txt(X0 + 48 * U + 22, 466, '48', { on: 4, wait: '@test' }, { c: 'k' }) + z.txt(X0 + 48 * U + 22, 542, '48', { on: 4, wait: '@forty' }, { c: 'k' });
    s += v.scene(v.solid('n0a', '35', 35 * U, 52, 'sand', { d: 34, r: 10, fs: 26 }) + v.solid('n0b', '46', 46 * U, 52, 'mint', { d: 34, r: 10, fs: 26 }), { on: 1 }, 'n0cam', [2600, '50% 60%']) + z.ltag('2 messages are left', X0, 596, { on: 5, now: ['5@two'], wait: '@two' });
    return { s: s, dy: 0, go: u.stage([['n0a', u.up(4, B1)], ['n0b', u.up(4, B2)]], { 4: function () { v.move('n0a', true, v.slide(B1, u.T(4, '@test', 0), 700, -160)); v.move('n0b', true, v.slide(B2, u.T(4, '@forty', 0), 800, -200)); } }, 5) };
  };

  S[13] = function () {
    return { s: u.qa([['Does it miss a fact?', 'A fee, a date, a rule', 'Use a document', 'No training', 2, '@fact', 2, '@document'], ['Do the rules change often?', 'Or is the job very broad?', 'Keep the prompt', 'Training keeps the old rules', 3, '@rules', 3, '@keep'], ['Is it one small job?', 'Always the same, and very often', 'A training can pay off', 'If the test still shows a gap', 5, '@small', 6, '@training']]), dy: 6 };
  };
})();
