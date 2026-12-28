/* Steps 10 to 17: the key of the payment, the real run, the tries that multiply, the change in the code, the test, the three questions, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, w = k.work, part = k.part, label = k.label, text = k.text, L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = k.v5.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, no = C.no, yes = C.yes, CLAY = C.CLAY;
  var lost = function (x, y, o) { return part(k.xmark(x, y), KP(o)); };

  // step 10: two cases that look the same; the key makes the difference


  // step 11: the real run
  S[11] = function () {
    k.dir = 'bill-app'; var s = '', X = 96, W = 590, R = 716, RW = 468, ln = function (y, q, o, bad) { return w.cmd(X + 14, y, W - 28, q, o, bad); };
    s += w.term(X, 112, W, 440, 'Terminal', { on: 0, now: [] }) + w.typ('ty11', X + 14, 186, W - 28, '$ uv run python pay_twice.py', { on: 1, now: [], wait: 0 }, L(1, '@tests') + 100, 45);
    [['no key', 2, '@without', '@second', 'pay_2, payments: 2'], ['a new key in each try', 3, '@new', '@payment', 'pay_2, payments: 2'], ['the same key', 4, '@same', '@one', 'pay_1, payments: 1']].forEach(function (q, i) { var y = 234 + i * 110, g = i === 2;
      s += ln(y, q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + ln(y + 32, no('  try 1: ReadTimeout, no reply'), { on: q[1], wait: L(q[1], q[2]) + 350 }) + ln(y + 64, (g ? yes : no)('  try 2: 200 ' + q[4]), { on: q[1], now: [q[1] + q[3]], wait: q[3] }); });
    [['No key', 2, '@without', '@second'], ['A new key', 3, '@new', '@payment'], ['The same key', 4, '@same', '@one']].forEach(function (q, i) { var y = 112 + i * 104, g = i === 2;
      s += part('<rect class="hl" x="' + (R - 6) + '" y="' + (y - 6) + '" width="' + (RW + 12) + '" height="100" rx="13"/><rect class="sheet" x="' + R + '" y="' + y + '" width="' + RW + '" height="88" rx="12"/>' + text(R + 24, y + 53, q[0], B), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })) + w.block(R + 196, y + 18, 120, 52, '$62.40', g ? OK[0] : BLUE[0], g ? OK[1] : BLUE[1], { on: q[1], wait: L(q[1], q[2]) + 350 }) + (g ? w.ok(R + RW - 50, y + 44, { on: q[1], wait: q[3] }) : w.block(R + 328, y + 18, 120, 52, '$62.40', BAD[0], BAD[1], { on: q[1], now: [q[1] + q[3]], wait: q[3] })); });
    s += part(k.note(X, 588, 'A real run on our computer. The money is not real'), KP({ on: 1, wait: '@small' }));
    s += k.duo(R, 432, RW, 'Make the key one time', 'Send this key with each try', { on: 5, now: [5], wait: '@makes' }) + k.duo(R, 540, RW, 'A question to the model', 'It moves no money: no key', { on: 6, now: [6], wait: '@question' }, '#5E9698');
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 12: three places in the code, each one tries three times


  // step 13: the change, one line for each decision
  S[13] = function () {
    var s = '', X = 96, W = 720, R = 846, RW = 338, r = [
      [3, '@limits', '+', 'client = Anthropic(max_retries=2, timeout=20)', 'Two limits', 3, '@two'],
      [2, '@deletes', '-', 'for attempt in range(3):', 'The loop goes out', 2, '@loop'],
      [2, '@gives', '-', 'RetryPolicy(maximum_attempts=3)', '', 2, '@workflow'],
      [2, '@one', '+', 'RetryPolicy(maximum_attempts=1)', 'The engine tries once', 2, '@one'],
      [5, '@check', '+', 'if is_spend_limit(error): stop_and_tell()', 'A check for the limit', 5, '@stops'],
      [6, '@key', '+', 'headers={"Idempotency-Key": bill.key}', 'The key of the payment', 6, '@line']];
    s += w.win(X, 112, W, 454, 'What changes in the code', 'code', { on: 0, now: [] }) + r.map(function (q, i) { var y = 180 + i * 62, p = q[2] === '+';
      return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 4) + '" width="' + (W - 28) + '" height="56" rx="10"/><rect x="' + (X + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="48" rx="7" fill="' + (p ? '#DDEEDD' : '#F6E1DC') + '"/>' + k.mono(X + 34, y + 31, q[2] + ' ' + q[3]), KP({ on: p ? q[0] : 0, now: [q[0] + q[1]], wait: p ? q[1] : 0 })) + (q[4] ? w.txt(R, y + 32, q[4], { on: q[5], wait: q[5] === 3 ? L(3, '@two') + 450 : q[6] }, B) : ''); }).join('');
    s += w.txt(R, 212, 'The library stays', { on: 1, off: '3@two', wait: '@library' }, B) + part(label(0, 606, 'Without it: up to 10 minutes', null, { left: X }), { on: 4, off: 5, now: ['4@ten'], wait: '@ten' });
    s += w.txt(X, 610, 'One layer, two limits, one check, one key', { on: 6, wait: '@line' }, { s: 'font-weight:700;font-size:26px' });
    return { s: s, dy: 2 };
  };

  // step 14: the fake server, the test, the pull request
  S[14] = function () {
    k.dir = 'bill-app'; var s = '', X = 96, W = 600, R = 724, RW = 460, T = [['It fails two times', [CLAY, CLAY, '#6FB08D'], 'An answer', 3, '@three', '@answer'], ['It fails all the time', [CLAY, CLAY, CLAY], 'Stop', 4, '@fail', '@stops'], ['The reply gets lost', ['#8DA3C4', '#6FB08D'], 'One payment', 5, '@two', '@one']];
    s += w.term(X, 112, W, 150, 'Terminal', { on: 0, now: ['2@fake'] }) + w.typ('ty14', X + 14, 186, W - 28, '$ uv run python fake_errors.py', { on: 2, now: [], wait: 440 }, 530, 42) + w.cmd(X + 14, 224, W - 28, yes('fake server at http://127.0.0.1:8099'), { on: 2, wait: L(2, '@server') + 220 });
    s += w.cmd(X + 14, 186, W - 28, '<tspan fill="#9A9A96"># how do you test a bad evening?</tspan>', { on: 1, off: 2, wait: '@test' });
    T.forEach(function (q, i) { var y = 286 + i * 72; s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="76" rx="13"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="64" rx="12"/>' + text(X + 24, y + 41, q[0], B), KP({ on: i ? q[3] : 2, now: [q[3] + q[4]], wait: i ? 0 : '@fails' }));
      s += q[1].map(function (c, j) { return part('<rect x="' + (X + 290 + j * 40) + '" y="' + (y + 16) + '" width="32" height="32" rx="8" fill="' + c + '"/>', KP({ on: q[3], wait: L(q[3], q[4]) + j * 260 })); }).join('') + w.txt(X + W - 24, y + 41, q[2], { on: q[3], wait: q[5] }, { a: 'end', s: 'font-weight:650' }); });
    s += w.term(X, 508, W, 134, 'Terminal', { on: 5, now: [], wait: 0 }) + w.cmd(X + 14, 580, W - 28, '$ uv run pytest -q test_retries.py', { on: 5, now: [], wait: 100 }) + w.cmd(X + 14, 616, W - 28, yes('3 passed'), { on: 5, now: ['5@passes'], wait: '@passes' });
    // the pull request: Open, then Merged
    var pr = w.pr(R, 112, RW, 330, 'Retry in one layer', 59, { on: 6, now: ['6@pull'], wait: 0 }), a = pr.indexOf('<rect x="' + (R + RW - 116) + '"'), b = pr.indexOf('<path d="M' + R + ',167', a); if (a > 0 && b > 0) pr = pr.slice(0, a) + pr.slice(b);
    var pill = function (q, c, n, o) { var x = R + RW - 16 - n; return part('<g class="own"><rect x="' + x + '" y="124" width="' + n + '" height="32" rx="16" fill="' + c + '"/>' + k.real.pull(x + 20, 140, '#fff') + '<text x="' + (x + 36) + '" y="147" style="font-size:20px;font-weight:600;fill:#fff">' + q + '</text></g>', KP(o)); };
    s += pr + pill('Open', '#1F883D', 100, { on: 6, off: '6@merges', wait: 0 }) + pill('Merged', '#8250DF', 122, { on: 6, wait: '@merges' });
    s += w.txt(R + 24, 210, 'Fixes #58: paid two times', { on: 6, wait: 100 }) + w.approved(R + 24, 262, 'All checks have passed', { on: 6, wait: '@checks' }) + w.approved(R + 24, 316, 'A colleague approved', { on: 6, wait: '@colleague' }) + part(k.note(R + 24, 414, 'Example pull request'), KP({ on: 6, wait: 100 }));
    s += w.who('Victor', R + 230, 380, 1.7, { on: 0, off: 6, now: ['2@victor', '3@he'] });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 15: three questions in order
  S[15] = function () {
    var s = '', X = 146, W = 480, RX = 756, RW = 428, Y = [112, 226, 340, 454], P = [
      ['Can time repair it?', 'Busy, rate limit, timeout', 'Try again', 'In one layer, with a limit', 2, '@time', '@try', '@limit', '#8DA3C4'],
      ['Is the request wrong?', '400, 401, 404', 'Correct it', 'The request, key or model name', 3, '@request', '@correct', '@name', '#8DA3C4'],
      ['Is the account at its limit?', 'The 429 with one more line', 'Stop, and tell a person', 'No second try', 4, '@account', '@stop', '@person', CLAY],
      ['Does the last try fail too?', 'The limit is reached', 'Use a second model', 'Or show a clear message', 5, '@last', '@second', '@message', '#8DA3C4']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      // three questions have a number. The last row is what to do after them
      s += (i < 3 ? k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@you', 0) + i * 200 }) : '') + k.duo(X, y, W, r[0], r[1], { on: i < 3 ? 1 : 5, now: [r[4] + r[5]], wait: i < 3 ? L(1, '@ask', 0) + i * 380 : 0 }, '#8DA3C4');
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, i === 2 ? CLAY : NAVY) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], {}, { on: r[4], wait: Math.max(L(r[4], r[6]) + 200, L(r[4], r[7])) }); });
    s += w.block(X, 570, 300, 54, 'The log of your app', BLUE[0], BLUE[1], { on: 1, now: ['1@log'], wait: '@log' }, 'code') + w.block(X + 324, 570, 420, 54, 'A review of code that calls a server', BLUE[0], BLUE[1], { on: 6, now: ['6@review'], wait: '@review' });
    return { s: s, dy: 0 };
  };

  S[16] = function () {
    return { s: k.dos([
      ['Read the status and the text', 'They tell you who must act', 2, '@read', '@who'],
      ['Set a limit for tries and time', 'A user does not wait 10 minutes', 3, '@set', '@user'],
      ['Give each payment one key', 'A second try moves no money', 4, '@give', '@second'],
      ['Test with a server that fails', 'Real errors come at a bad moment', 5, '@test', '@real']], [
      ['Treat all errors the same way', 'Each kind needs its own answer', 6, '@treat', '@different'],
      ['Try again in two layers', 'The tries multiply', 7, '@try', '@multiply'],
      ['Make a new key for each try', 'It looks like a new payment', 8, '@make', '@sees'],
      ['Try again at a spend limit', 'Only a person can change it', 9, '@try', '@person']]), dy: 4 };
  };

  // step 17: one question, three ways out; then the two things to do
  S[17] = function () {
    var s = '', X = 96, Q = [['Time', 'Wait, then try again', 2, '@time', '@waits', '#8DA3C4'], ['A developer', 'Correct the request', 3, '@developer', '@corrects', '#8DA3C4'], ['A person', 'The spend limit', 3, '@person', '@message', CLAY]];
    s += w.block(X, 236, 190, 64, 'A call fails', BAD[0], BAD[1], { on: 0, now: ['1@fails'] }) + w.ar('M298,268 H348', [360, 268], { on: 1, wait: '@asks' }) + k.duo(372, 221, 268, 'Who must act?', 'Read the reply', { on: 0, now: ['1@who'] });
    Q.forEach(function (q, i) { var y = 112 + i * 109, m = y + 47; s += k.duo(790, y, 394, q[0], q[1], { on: 1, now: [q[2] + q[3]], wait: 700 + i * 200 }, q[5]) + w.ar(i === 1 ? 'M652,' + m + ' H766' : 'M652,268 C716,268 706,' + m + ' 766,' + m, [778, m], { on: q[2], wait: q[3] }, i === 2 ? CLAY : NAVY); });
    s += w.txt(X, 366, 'One layer, with a limit', { on: 2, wait: '@layer' }, B);
    s += part('<rect class="sheet" x="' + X + '" y="448" width="1088" height="76" rx="12"/>' + text(X + 28, 494, 'Each payment', B), KP({ on: 4, now: ['4@payment'], wait: 0 })) + w.chip(X + 210, 486, 262, 'BILL-2040:day-28', { on: 4, now: ['4@key'], wait: '@key' }) + w.txt(X + 500, 494, 'The customer pays one time', { on: 4, wait: '@customer' }, w.G) + w.ok(X + 1040, 486, { on: 4, wait: '@one#2' });
    s += part('<rect x="' + X + '" y="540" width="1088" height="108" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(X + 26, 584, 'Your turn', B), KP({ on: 5, now: [], wait: '@turn' })) + k.num(X + 180, 576, 1, { on: 5, wait: '@search' }) + w.txt(X + 208, 584, 'Search your code for “except Exception”', { on: 5, wait: '@search' }) + k.num(X + 180, 618, 2, { on: 6, wait: '@each' }) + w.txt(X + 208, 626, 'For each place, write down who must act', { on: 6, wait: '@each' });
    return { s: s, dy: 0 };
  };
})();
