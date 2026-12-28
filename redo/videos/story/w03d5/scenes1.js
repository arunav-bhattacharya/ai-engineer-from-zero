/* Steps 2 to 9: the issue and the log, the calls to the pizza shop (one time), the status, the two errors with 429, the wait, the bucket */
(function () {
  var k = KIT, S = k.S, t = k.v5, w = k.work, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP;
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], CLAY = '#C07F6E';
  var tag = function (s, x, o) { return part(label(x, 568, s), o); }, no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; };
  k.v5.cols = { BLUE: BLUE, OK: OK, BAD: BAD, CLAY: CLAY, no: no, yes: yes };

  // step 2: the issue, the log, the 27 requests
  S[2] = function () {
    k.dir = 'bill-app'; var s = '', X = 270, TX = 700, TW = 484;
    s += w.who('Victor', 166, 420, 1.6, { on: 0, now: ['1@victor', '7@victor'] });
    s += w.issue(X, 112, 406, 150, 'I paid two times', 58, { on: 0, now: ['1@issue'] }, { repo: 'bill-app / web', by: 'this evening' });
    s += w.term(TX, 112, TW, 214, 'app.log', { on: 2, now: ['2@log'], wait: 0 }) + w.cmd(TX + 12, 190, TW - 24, '19:02:11 POST /payments $62.40', { on: 2, now: ['2@requests'], wait: '@two' }) + w.cmd(TX + 12, 264, TW - 24, '19:02:21 POST /payments $62.40', { on: 2, now: ['2@requests'], wait: '@two' });
    s += w.cmd(TX + 12, 227, TW - 24, no('19:02:21 timeout, no reply'), { on: 3, now: ['3@timeout'], wait: '@timeout' }, 1) + w.cmd(TX + 12, 300, TW - 24, yes('19:02:22 200 OK'), { on: 3, wait: '@waited' });
    s += w.term(X, 356, 914, 124, 'app.log', { on: 4, now: ['4@assistant'], wait: 0 }) + w.cmd(X + 12, 424, 890, '$ grep -c "question 731 .* 529 overloaded_error" app.log', { on: 4, now: ['5@log'], wait: '@assistant' }) + w.cmd(X + 12, 458, 890, no('27'), { on: 5, now: ['5@requests'], wait: '@requests' }, 1);
    s += k.squares(X, 508, 27, 27, 27.8, '#C07F6E', { on: 5 }, 45, L(5, '@requests')) + w.txt(X, 584, '27 requests, 27 errors', { on: 5, wait: '@failed' }, w.BAD);
    s += part(k.note(X, 628, 'Example log. The count of 27 comes from a real run'), KP({ on: 5, wait: '@failed' })) + w.txt(X + 914, 584, 'Too many tries', { on: 6, wait: '@worse' }, { a: 'end', s: 'font-weight:650' });
    return { s: s, dy: 4 };
  };

  // step 3: the busy line passes, the wrong number does not
  S[3] = function () {
    var s = '', X = 492, W = 288, p = t.at(t.Z, 26, -14), num = function (y, hot, c) { return '<text x="' + (X + W - 26) + '" y="' + y + '" text-anchor="end" style="' + t.bold + '">555 01<tspan fill="' + c + '">' + hot + '</tspan></text>'; };
    s += t.home({ on: 0 }) + t.victor({ on: 0, now: ['1@victor', '2@he', '3@he', '4@he'] }) + tag('Victor', 190, { on: 0, now: ['1@victor'] });
    s += t.shop({ on: 0, off: '3@salon' }) + t.clerk({ on: 0, off: '3@salon', now: ['1@shop'] }) + t.counter({ on: 0, off: '3@salon' }) + tag('Pizza shop', 1090, { on: 0, off: '3@salon', now: ['1@shop'] });
    s += t.line('busy', { on: 1, off: '2@free', wait: '@busy' }) + part(label(t.mid, 270, 'Busy'), { on: 1, now: ['1@busy'], off: '2@free', wait: '@busy' });
    s += part(label(300, 128, 'He waits some minutes'), { on: 2, off: '2@free', now: ['2@waits'], wait: '@waits' }) + t.line('ok', { on: 3, wait: '@answers' });
    s += t.line('ok', { on: 2, off: '3@salon', wait: '@free' }) + part(label(t.mid, 270, 'Free'), { on: 2, off: '3@salon', now: ['2@free'], wait: '@free' }) + part(label(1090, 128, 'Time solved it'), { on: 2, off: '3@salon', now: ['2@passed'], wait: '@passed' });
    s += t.salon({ on: 3, wait: '@salon+250' }) + k.solid(draw('Stylist', p[0], p[1], t.Z.f, { flip: 1, pose: 'phone' }), { on: 3, now: ['3@salon'], wait: '@salon+250' }, k.halo(p[0], p[1], 38, 17)) + tag('Hair salon', 1090, { on: 3, now: ['3@salon'], wait: '@salon+250' });
    s += t.paper(X, 474, W, 164, 'The number', RED, { on: 3, wait: '@typed' }) + part(text(X + 24, 568, 'Typed') + num(568, '24', RED), KP({ on: 3, off: '4@correct', wait: '@typed' })) + part(text(X + 24, 568, 'Typed') + num(568, '42', GREEN), KP({ on: 4, wait: '@correct' })) + part(text(X + 24, 614, 'Right') + num(614, '42', GREEN), KP({ on: 3, wait: '@wrong' }));
    s += part(label(t.mid, 270, 'Ten times'), { on: 4, now: ['4@ten'], wait: '@ten' }) + part(label(1080, 128, 'Time does not help'), { on: 4, now: ['4@help'], wait: '@time' });
    return { s: s };
  };

  // step 4: the order is on the list already. Then each case gets its place in an app
  S[4] = function () {
    var s = '', off = { off: 5 }, O = function (o) { return Object.assign({}, off, o); };
    s += t.home(O({ on: 0 })) + t.victor(O({ on: 0, now: ['2@victor', '3@he'] })) + tag('Victor', 190, O({ on: 0 })) + t.shop(O({ on: 0 })) + t.clerk(O({ on: 0, now: ['1@shop', '4@shop'] })) + t.counter(O({ on: 0 })) + tag('Pizza shop', 1090, O({ on: 0 }));
    s += t.list(O({ on: 1, wait: '@wrote' })) + t.order(0, '7:02 Victor', '1 pizza', O({ on: 1, now: ['1@order', '4@finds'], wait: '@wrote' }));
    s += t.line('ok', { on: 0, off: '1@dropped' }) + t.line('cut', { on: 1, off: '3@calls', wait: '@dropped' }) + part(label(t.mid, 270, 'No reply'), { on: 1, off: '3@calls', now: ['1@yes'], wait: '@before' });
    s += part(label(300, 128, 'Is my order there?'), { on: 2, off: '3@calls', now: ['2@know'], wait: '@know' });
    s += t.order(1, 'Order again', '2 pizzas', { on: 3, off: '3@calls', now: ['3@pizzas'], wait: '@two' }) + t.line('ok', O({ on: 3, wait: '@calls+200' })) + part(label(300, 128, 'My name is Victor'), O({ on: 3, now: ['3@name'], wait: '@name' }));
    s += part(draw('PizzaPie', t.at(t.Z, 42, -26, 35)[0], t.at(t.Z, 42, -26, 35)[1], 1.35), KP(O({ on: 4, wait: '@pizza' }))) + part(label(1080, 128, 'One pizza'), O({ on: 4, now: ['4@pizza'], wait: '@pizza' }));
    [['The line is busy', 'It passes with time', 'A busy server', 'Try again later', '@busy'], ['The wrong number', 'It never passes', 'A wrong request', 'Correct it first', '@wrong'], ['The line drops', 'Perhaps the order is there', 'The reply got lost', 'Perhaps the money moved', '@reply']].forEach(function (q, i) { var y = 120 + i * 132, o = { on: 5, now: ['5' + q[4]], wait: 150 + i * 200 }, z = { on: 5, now: ['5' + q[4]], wait: q[4] };
      s += k.duo(150, y, 420, q[0], q[1], o, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], z) + k.duo(726, y, 420, q[2], q[3], z, '#8DA3C4'); });
    s += k.duo(150, 520, 420, 'His name', 'A clerk can also guess', { on: 6, now: ['6@clerk'], wait: '@clerk' }, '#A06353') + w.ar('M590,567 H698', [710, 567], { on: 6, wait: '@server' }) + k.duo(726, 520, 420, 'A clear key', 'A server never guesses', { on: 6, now: ['6@server'], wait: '@server' }, '#8DA3C4');
    return { s: s, dy: 2 };
  };

  // step 5: the status, and who must act
  S[5] = function () {
    var s = '', X = 96, W = 1088, Y = 252, H = 74, R = [['529', 'Too busy', 'Time', 'Try again', 2, '@529', '@time', '@tries'], ['400', 'A wrong request', 'A developer', 'Correct the request', 3, '@400', '@fails', '@fails'], ['401', 'A wrong key', 'A developer', 'Correct the key', 4, '@401', '@wrong', '@wrong'], ['404', 'Often a wrong model name', 'A developer', 'Correct the name', 4, '@404', '@model', '@model']];
    s += w.txt(X, 146, 'The reply starts with a status:', { on: 0 }) + w.chip(X + 372, 138, 480, 'HTTP/1.1 ' + no('529') + '  overloaded_error', { on: 1, now: ['1@status', '1@number'], wait: 0 });
    s += part('<rect class="sheet" x="' + X + '" y="188" width="' + W + '" height="376" rx="12"/>' + text(X + 28, 224, 'Status', { c: 'k' }) + text(X + 170, 224, 'What it says', { c: 'k' }) + text(X + 560, 224, 'Who must act?', { c: 'k' }) + text(X + 806, 224, 'What helps', { c: 'k' }), KP({ on: 1, wait: '@number' }));
    s += R.map(function (r, i) { var y = Y + 30 + i * H, g = i ? OK : BLUE;
      return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 38) + '" width="' + (W - 20) + '" height="62" rx="10"/>' + (i ? '<path d="M' + (X + 24) + ',' + (y - 44) + ' h' + (W - 48) + '" stroke="#E3E7EF" stroke-width="1.6"/>' : '') + k.mono(X + 28, y, r[0]) + text(X + 170, y, r[1]), KP({ on: r[4], now: [r[4] + r[5]], wait: r[5] })) + part(text(X + 560, y, r[2], { s: t.bold + ';fill:' + (i ? '#8E4636' : '#3E6FC0') }) + text(X + 806, y, r[3]), KP({ on: r[4], wait: r[6] })); }).join('');
    s += w.tag('Time does not help here', X + 700, 606, { on: 5, off: 6, now: [5], wait: '@time' }) + w.tag('Try again only when time helps', X + 700, 606, { on: 6, now: ['6@time'], wait: '@try' });
    return { s: s, dy: 2 };
  };

  // step 6: two replies with the same status
  S[6] = function () {
    var s = '', X = [96, 652], W = 532, no = function (q) { return '<tspan fill="#F0808A">' + q + '</tspan>'; }, src = function (j, i, q, o) { return w.src(X[j] + 12, 194 + i * 38, W - 24, i + 1, q, o); }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
    s += w.ide(X[0], 112, W, 246, 'Reply 1', { on: 0, now: [] }) + src(0, 0, 'HTTP/1.1 ' + no('429'), { on: 1, now: ['1@429'], wait: 0 }) + src(0, 1, 'retry-after: 2', { on: 2, now: ['2@seconds'], wait: '@passes' }) + src(0, 2, '"type": ' + st('"rate_limit_error"'), { on: 2, now: ['2@limit'], wait: '@rate' });
    s += w.block(X[0], 382, W, 56, 'Time: wait some seconds', BLUE[0], BLUE[1], { on: 2, now: ['2@seconds'], wait: '@seconds' });
    s += w.ide(X[1], 112, W, 246, 'Reply 2', { on: 3, now: ['3@account'], wait: 0 }) + src(1, 0, 'HTTP/1.1 ' + no('429'), { on: 3, now: ['3@status'], wait: '@same' }) + src(1, 1, '"type": ' + st('"rate_limit_error"'), { on: 3, wait: '@status' }) + src(1, 2, '"details": {"error_code":', { on: 4, now: ['4@line'], wait: '@line' }) + src(1, 3, st('  "enforced_spend_limit_reached"') + '}', { on: 4, now: ['4@enforced'], wait: '@line' });
    s += w.block(X[1], 382, W, 56, 'A person must act on the account', BAD[0], BAD[1], { on: 5, now: ['5@person'], wait: '@person' });
    s += w.txt(X[1], 494, 'The library:', { on: 6, wait: '@library' }) + k.squares(X[1] + 160, 472, 3, 3, 30, '#C07F6E', { on: 6 }, 250, L(6, '@three')) + w.txt(X[1] + 286, 494, '3 requests, 3 errors', { on: 6, wait: '@three' }, w.BAD);
    s += w.ide(X[0], 532, 1088, 100, 'app/assistant.py', { on: 7, now: ['7@code'], wait: 0 }).replace('height="100"', 'height="100"') + w.src(X[0] + 12, 608, 1064, 1, 'if ' + st('"enforced_spend_limit_reached"') + ' in str(error.body):  stop()', { on: 7, now: ['7@read', '7@stop'], wait: 0 });
    return { s: s, dy: 0 };
  };

  // step 7: the header, and the three requests on a line of time
  S[7] = function () {
    var s = '', X = 96, W = 460, AX = 160, U = 220, y = 430, P = [0, 2, 4], dot = function (i, o) { return part('<circle cx="' + (AX + P[i] * U) + '" cy="' + y + '" r="17" fill="#C07F6E"/><path d="M' + (AX + P[i] * U - 6) + ',' + (y - 6) + ' l12,12 m0,-12 l-12,12" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>', KP(o)) + part(text(AX + P[i] * U, y + 50, 'Request ' + (i + 1), { a: 'middle' }), KP(o)); };
    s += w.term(X, 112, W, 176, 'The reply', { on: 0, now: ['2@server'] }) + w.cmd(X + 12, 188, W - 24, 'HTTP/1.1 ' + no('429'), { on: 0 }) + w.cmd(X + 12, 232, W - 24, 'retry-after: 2', { on: 2, now: ['2@header', '3@retry'], wait: '@header' });
    s += w.txt(X + W + 36, 196, 'How long?', { on: 1, now: [], wait: '@long' }, { s: 'font-weight:700;font-size:34px' }) + w.txt(X + W + 36, 240, 'The server says: 2 seconds', { on: 3, wait: '@says' }, B);
    s += part('<path d="M' + (AX - 40) + ',' + y + ' H1140" stroke="#AEB8CB" stroke-width="3" stroke-linecap="round"/>', KP({ on: 4, wait: 0 })) + dot(0, { on: 4, wait: '@test' }) + dot(1, { on: 4, wait: '@seconds' }) + dot(2, { on: 4, wait: '@each' });
    s += [0, 1].map(function (i) { var a = AX + P[i] * U + 26, b = AX + P[i + 1] * U - 26; return part('<path d="M' + a + ',' + (y - 38) + ' C' + (a + 60) + ',' + (y - 82) + ' ' + (b - 60) + ',' + (y - 82) + ' ' + b + ',' + (y - 38) + '" fill="none" stroke="' + NAVY + '" stroke-width="2.6" stroke-linecap="round"/>' + '<rect class="card" x="' + ((a + b) / 2 - 42) + '" y="' + (y - 92) + '" width="84" height="38" rx="10" fill="#fff"/>' + text((a + b) / 2, y - 65, '2.0 s', { a: 'middle', s: t.bold }), KP({ on: 4, now: [], wait: i ? '@each' : '@seconds' })); }).join('');
    s += part('<rect class="sheet" x="' + X + '" y="522" width="1088" height="96" rx="12"/>' + k.logo('claude', X + 44, 570, 32) + text(X + 84, 578, 'Libraries of Claude, OpenAI: automatic', B), KP({ on: 5, now: [], wait: '@libraries' }));
    s += w.block(X + 548, 542, 150, 56, '1 request', BLUE[0], BLUE[1], { on: 6, now: ['6@call'], wait: 0 }) + w.txt(X + 712, 578, '+', { on: 6, wait: '@two' }, B) + w.block(X + 740, 542, 130, 56, '2 more', BLUE[0], BLUE[1], { on: 6, now: ['6@two'], wait: '@two' }) + w.txt(X + 884, 578, '=', { on: 6, wait: '@three' }, B) + w.block(X + 912, 542, 156, 56, '3 requests', OK[0], OK[1], { on: 6, now: ['6@three'], wait: '@three' });
    return { s: s, dy: 2 };
  };

  // step 8: all at one moment, then longer waits with a random part
  S[8] = function () {
    var s = '', X = 96, W = 516, RX = 636, RW = 548, i, r = function (n) { var q = Math.sin(n * 91.7 + 4) * 9973; return q - Math.floor(q); };
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="262" rx="12"/>' + text(X + 24, 150, 'All after exactly 1 second', B) + '<path d="M' + (X + 30) + ',318 H' + (X + W - 30) + '" stroke="#AEB8CB" stroke-width="2.4" stroke-linecap="round"/>' + text(X + 34, 350, '0 s', { c: 'k' }) + text(X + 256, 350, '1 s', { a: 'middle', c: 'k' }) + text(X + W - 34, 350, '2 s', { a: 'end', c: 'k' }), KP({ on: 0, now: ['2@thousand'] }));
    for (i = 0; i < 40; i++) s += part('<circle cx="' + (X + 226 + i % 5 * 15) + '" cy="' + (306 - Math.floor(i / 5) * 15) + '" r="6.4" fill="#C07F6E"/>', KP({ on: 2, now: [], wait: L(2, '@after') + i * 14 }));
    s += w.txt(X + 334, 240, 'Busy again', { on: 3, wait: '@fails' }, w.BAD) + part(k.xmark(X + 480, 232), KP({ on: 3, wait: '@fails' }));
    s += part('<rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="262" rx="12"/>' + text(RX + 24, 150, 'The longest wait doubles', B), KP({ on: 4, now: ['4@longest'], wait: 0 }));
    [[1, '1 s', '@one'], [2, '2 s', '@two'], [4, '4 s', '@four']].forEach(function (q, j) { var y = 178 + j * 62; s += part(text(RX + 24, y + 27, 'Failure ' + (j + 1)) + '<rect x="' + (RX + 150) + '" y="' + y + '" width="' + q[0] * 80 + '" height="38" rx="9" fill="#8DA3C4"/>' + text(RX + 164 + q[0] * 80, y + 27, q[1], B), KP({ on: 4, wait: q[2] })); });
    s += part('<rect class="sheet" x="' + X + '" y="398" width="1088" height="162" rx="12"/>' + text(X + 24, 436, 'Each app picks a random time below 4 seconds', B) + '<path d="M' + (X + 30) + ',506 H' + (X + 1058) + '" stroke="#AEB8CB" stroke-width="2.4" stroke-linecap="round"/>' + text(X + 34, 542, '0 s', { c: 'k' }) + text(X + 1054, 542, '4 s', { a: 'end', c: 'k' }), KP({ on: 5, wait: 0 }));
    for (i = 0; i < 40; i++) s += part('<circle cx="' + (X + 44 + (i + .15 + .7 * r(i)) * 25).toFixed(1) + '" cy="' + (490 - (i % 3) * 11) + '" r="6.4" fill="#5E9698"/>', KP({ on: 5, now: [], wait: L(5, '@random') + r(i + 50) * 900 }));
    s += w.tag('Backoff: a longer wait', RX + 274, 606, { on: 6, now: ['6@backoff'], wait: '@longer' }) + w.tag('Jitter: a random part', X + 258, 606, { on: 6, now: ['6@jitter'], wait: '@random' });
    return { s: s, dy: 2 };
  };

  // step 9: the bucket

})();
