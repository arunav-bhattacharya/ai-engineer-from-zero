/* Steps 9 to 15: the model with rules, one error with four faults, the list goes back, the repair, which record, the rules, the whole path */
(function () {
  var k = KIT, S = k.S, w = k.z, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, KP = k.zz.KP, B = k.zz.B, C = k.tokd, steps = k.stepsOf, at = k.flatAt, GONE = k.jn.GONE;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, BLUE = '#8DA3C4', TEAL = '#5E9698', PLUM = '#84749B', SAND = '#5E9698';

  // step 9: the model, its two jobs
  S[9] = function () {
    var s = '', X = 96, W = 640, D = function (n, y, st, on, q, now) { return w.src(X + 12, y, W - 24, n, st, { on: on, now: now || [], wait: q }); };
    s += w.ide(X, 106, W, 300, 'models.py', { on: 0, now: ['1@model'] }) + D(1, 184, C.k('class') + ' ' + C.f('Payment') + '(' + C.f('BaseModel') + '):', 1, '@model', ['1@class']) + D(2, 222, '    amount: ' + C.f('Decimal') + ' = ' + C.f('Field') + '(gt=' + C.n('0') + ',', 1, '@fields', ['2@amount', '3@above']) + D('', 260, '                    decimal_places=' + C.n('2') + ')', 1, '@fields', ['3@two']) + D(3, 298, '    status: ' + C.f('Literal') + '[' + C.s('"settled"') + ', ' + C.s('"pending"') + ',', 1, L(1, '@fields') + 200, ['4@status']) + D('', 336, '                    ' + C.s('"failed"') + ']', 1, L(1, '@fields') + 300, ['4@status']) + D(4, 374, '    biller: ' + C.f('str') + ' = ' + C.f('Field') + '(min_length=' + C.n('1') + ')', 1, L(1, '@fields') + 400, ['4@name']);
    var q = k.blocks('b9', [['a9', '"100"', 'sky', 862, 176, 190, 84, 2, '@text'], ['n9', '100', 'mint', 1090, 176, 170, 84, 2, '@exact', 0, 'Decimal']], '76% 28%', 5);
    s += q.s + w.ar('M968,176 H982', [994, 176], { on: 2, wait: '@goes' }) + w.txt(780, 262, 'Job 1: convert', { on: 2, now: ['2@converts'], wait: '@converts' }, B);
    s += w.paper(772, 284, 412, 250, 'Job 2: the rules', TEAL, { on: 3, now: ['3@rules'], wait: '@rules' }) + [['Above zero', 3, '@above'], ['2 decimals at most', 3, '@two'], ['One of three words', 4, '@one'], ['The name is not empty', 4, '@empty']].map(function (r, i) { var y = 386 + i * 42; return part('<rect class="hl" x="784" y="' + (y - 29) + '" width="388" height="40" rx="9"/>' + k.tick(806, y - 8) + text(832, y, r[0], B), KP({ on: r[1], now: [r[1] + r[2]], wait: r[2] })); }).join('');
    s += w.duo(X, 430, W, 'The receiving desk of your program', 'A class with fields and rules', { on: 1, now: ['1@desk'], wait: '@desk' }, NAVY, { on: 1, wait: '@class' }) + w.duo(X, 550, 1088, 'Write the rules one time', 'Each payment gets the same check', { on: 5, now: ['5@write'], wait: '@write' }, GREEN, { on: 5, wait: '@check' });
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 10: four faults, one error. Real output of read_errors.py
  S[10] = function () {
    var s = '', X = 96, W = 470, J = function (n, y, a, b, i) { return w.src(X + 12, y, W - 24, n, C.s('"' + a + '"') + ': ' + b + (i < 3 ? ',' : ''), { on: 1, now: ['1@four'], wait: L(1, '@payment') + i * 160 }); };
    s += w.ide(X, 106, W, 238, 'payment.json', { on: 1, now: ['1@payment'], wait: 0 }) + J(1, 184, 'payment_id', C.s('"1001"'), 0) + J(2, 224, 'biller', C.s('""'), 1) + J(3, 264, 'amount', C.n('-5'), 2) + J(4, 304, 'status', C.s('"done"'), 3);
    s += w.duo(590, 112, 594, 'Many programs stop at the first fault', 'Repair it, and then see the next one', { on: 2, now: ['2@first'], wait: '@first' }, SAND, { on: 2, wait: '@next' }) + w.duo(590, 230, 594, 'The model: one error', 'With all four faults', { on: 3, now: ['3@one'], wait: '@one' }, GREEN, { on: 3, wait: '@four' });
    s += w.term(X, 368, 1088, 236, 'uv run python read_errors.py', { on: 3, now: ['3@error'], wait: 0 }) + [["payment_id  string_pattern_mismatch  should match pattern '^P-\\d{4}$'"], ['biller      string_too_short         should have at least 1 character'], ['amount      greater_than             should be greater than 0'], ["status      literal_error            should be 'settled', 'pending' or 'failed'"]].map(function (r, i) { return w.cmd(X + 12, 446 + i * 42, 1064, '<tspan fill="#FFA39A">' + r[0] + '</tspan>', { on: 3, now: ['3@four'], wait: L(3, '@all') + i * 200 }, 1); }).join('');
    s += w.ltag('field', X, 634, { on: 4, now: ['4@field'], wait: '@field' }) + w.ltag('code', 250, 634, { on: 4, now: ['4@code'], wait: '@code' }) + w.ltag('a sentence for people', 580, 634, { on: 4, now: ['4@sentence'], wait: '@sentence' }) + w.ltag('Broken JSON: the same', 880, 634, { on: 5, now: ['5@broken'], wait: '@broken' });
    return { s: s, dy: -14 };
  };

  // step 11: the list goes back to the partner, and to a model
  S[11] = function () {
    var s = '', q = k.blocks('b11', [['pa', 'Partner', 'sand', 210, 190, 200, 84, 2, '@partner'], ['m1', k.signed('guardrail', 'Check', 32), 'blue', 560, 190, 190, 84, 1, '@what'], ['ai', k.signed('llm', 'AI model', 32), 'violet', 210, 400, 200, 84, 3, '@model'], ['m2', k.signed('guardrail', 'Check', 32), 'blue', 560, 400, 190, 84, 4, '@checks']], '30% 42%', 5);
    s += q.s + w.ar('M322,172 H444', [456, 172], { on: 2, wait: '@partner' }) + k.zz.ar('M456,212 H336', [324, 212], { on: 2, wait: '@sees' }, null, { a: 180 }) + w.txt(388, 158, 'JSON', { on: 2, now: [], wait: '@partner' }, { a: 'middle' }) + w.txt(388, 250, 'the list', { on: 2, now: ['2@faults'], wait: '@sees' }, { a: 'middle', s: B.s });
    s += w.ar('M322,382 H444', [456, 382], { on: 4, wait: '@reply' }) + k.zz.ar('M456,422 H336', [324, 422], { on: 4, wait: '@list' }, null, { a: 180 }) + w.txt(388, 368, 'a reply', { on: 4, now: ['4@reply'], wait: '@reply' }, { a: 'middle' }) + w.txt(388, 460, 'the list', { on: 4, now: ['4@list'], wait: '@list' }, { a: 'middle', s: B.s });
    s += w.duo(724, 130, 460, 'The partner sees all faults', 'One repair, and not four', { on: 2, now: ['2@repairs'], wait: '@all' }, SAND, { on: 2, wait: '@one' }) + w.duo(724, 254, 460, 'A reply of a model', 'It is data from outside too', { on: 3, now: ['3@reply'], wait: '@reply' }, PLUM, { on: 3, wait: '@outside' }) + w.duo(724, 378, 460, 'The check fails?', 'The model writes a new reply', { on: 4, now: ['4@fails'], wait: '@fails' }, BLUE, { on: 4, wait: '@new' });
    s += w.duo(96, 510, 1088, 'You need this in each AI app of this course', 'Pydantic checks what a model writes', { on: 5, now: ['5@need'], wait: '@need' }, GREEN, { on: 5, wait: '@app' });
    return { s: s, dy: 0, go: steps(5, q.go) };
  };

  // step 12: the model at the door, two tests. Real run of test_total.py
  S[12] = function () {
    k.dir = 'bill-service';
    var s = '', X = 96, W = 700, R2 = 816, RW = 368, D = function (n, y, st, on, q, now, m) { return w.src(X + 12, y, W - 24, n, st, { on: on, now: now || [], wait: q }, m); };
    s += w.ide(X, 106, W, 158, 'total.py', { on: 0, now: ['1@model'] }) + D(1, 184, 'payment = ' + C.f('Payment') + '.' + C.f('model_validate_json') + '(text)', 1, '@door', ['1@door'], 'add') + D(2, 226, C.k('return') + ' payment.amount + fee', 2, '@function', ['2@checked']);
    s += w.duo(R2, 112, RW, 'One place: the door', 'Here the JSON comes in', { on: 1, now: ['1@place'], wait: '@place' }, GREEN, { on: 1, wait: '@comes' }) + w.duo(R2, 230, RW, 'Behind it', 'Only checked payments', { on: 2, now: ['2@behind'], wait: '@behind' }, BLUE, { on: 2, wait: '@checked' });
    s += w.ide(X, 288, W, 196, 'test_total.py', { on: 3, now: ['3@test'], wait: 0 }) + D(1, 366, C.k('assert') + ' ' + C.f('total') + '(GOOD) == ' + C.f('Decimal') + '(' + C.s('"101.50"') + ')', 3, '@sends', ['3@total']) + D(2, 406, C.k('with') + ' pytest.' + C.f('raises') + '(ValidationError):', 4, '@second', ['4@stops']) + D(3, 446, '    ' + C.f('total') + '(GOOD.' + C.f('replace') + '(' + C.s('\'"100"\'') + ', ' + C.s('\'"oops"\'') + '))', 4, '@oops', ['4@oops']);
    s += w.term(X, 502, W, 128, 'Terminal', { on: 5, now: [], wait: 0 }) + w.cmd(X + 12, 569, W - 24, '$ uv run pytest test_total.py', { on: 5, now: [], wait: 0 }) + w.cmd(X + 12, 604, W - 24, '2 passed in 0.15s', { on: 5, now: ['5@pass'], wait: '@pass' });
    s += w.pr(R2, 352, RW, 104, 'Check at door', 33, { on: 5, now: ['5@pull'], wait: '@teammate' }) + w.approved(R2 + 22, 432, 'A teammate approved it', { on: 5, now: [], wait: '@says' }) + w.issue(R2, 476, RW, 128, 'Total is 1001.50', 31, { on: 5, now: ['5@closed'], wait: '@issue' }, { repo: 'bills / service', state: 'closed' });
    return { s: s, dy: 0 };
  };

  // step 13: which record
  S[13] = function () {
    var X = 146, W = 540, RX = 800, RW = 384, q = k.blocks('b13', [['y13', 'Your data', 'sand', 640, 330, 330, 130, 1, '@where', 2, 'where from?']], '50% 45%', 5), s = q.s;
    [['From outside', 'JSON, a file, an AI model', 'A Pydantic model', 'It checks each field', 2, '@outside', '@model#2', GREEN], ['Your own code makes it', 'You know the values', 'A dataclass', 'Simple, no check', 3, '@own', '@dataclass', NAVY], ['Some fields of a dict', 'You want help from the editor', 'A typed dict', 'Hints on a plain dict', 4, '@fields', '@typed', '#5E9698'], ['A script with ten lines', 'You run it one time', 'Nothing', 'Keep it simple', 5, '@script', '@none', '#8793AC']].forEach(function (r, i) { var y = 112 + i * 124;
      s += w.num(112, y + 47, i + 1, { on: 2, wait: 200 + i * 150 }) + w.duo(X, y, W, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, r[7]) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[6] }) + w.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]); });
    return { s: s, dy: 2, go: steps(5, q.go) };
  };

  S[14] = function () {
    return { s: w.rules(110, 112, [
      ['A hint for each function', 'People and tools read it', 1, '@hint', '@function'],
      ['The checker in each pull request', 'It never forgets', 2, '@checker', '@pull'],
      ['One check, at the door', 'For all data from outside', 3, '@check', '@door'],
      ['Money in a Decimal', 'A float is not exact', 4, '@money', '@float']],
      [['Trust a hint at run time', 'Python does not read it', 5, '@trust', '@run'],
      ['Check the same data again', 'One time is enough', 6, '@check', '@again'],
      ['Hide an error of the checker', 'The bug stays', 7, '@hide', '@comment'],
      ['Go on with a default value', 'Zero is a wrong amount too', 8, '@go', '@fails']]), dy: 4 };
  };

  // step 15: the whole path
  S[15] = function () {
    var s = '', q = k.blocks('b15', [['z0', k.signed('source', 'Your code', 32), 'sky', 200, 170, 210, 84, 1, '@look'], ['z1', k.signed('find', 'Type checker', 32), 'violet', 520, 170, 250, 84, 2, '@checker', 0, 'before the run'], ['z2', k.signed('document', 'Data', 32), 'sand', 200, 310, 210, 84, 1, '@path', 0, 'from outside'], ['z3', k.signed('guardrail', 'Pydantic model', 32), 'blue', 520, 310, 282, 84, 3, '@model', 0, 'during the run'], ['z4', 'Checked values', 'mint', 900, 240, 250, 100, 4, '@checked', 0, 'your code uses them']], '50% 36%', 7);
    s += q.s + w.ar('M318,170 H368', [380, 170], { on: 2, wait: '@reads' }) + w.ar('M318,310 H352', [364, 310], { on: 3, wait: '@checks' }) + w.ar('M660,170 C710,170 700,226 748,226', [760, 226], { on: 4, wait: '@behind' }) + w.ar('M674,310 C710,310 700,256 748,256', [760, 256], { on: 4, wait: '@behind' });
    s += w.paper(96, 412, 1088, 200, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['Find the place', 'where JSON comes in', 5, '@find'], ['Write a model', 'one rule for each field', 6, '@write'], ['Send the word oops', 'and read the error', 7, '@send']].forEach(function (r, i) { var x = 112 + i * 354; s += w.num(x + 15, 525, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="496" width="306" height="86" rx="9"/>' + text(x + 46, 533, r[0], B) + text(x + 46, 567, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    return { s: s, dy: 4, go: steps(7, q.go) };
  };
})();
