/* Steps 10 to 17: the source of the data, the receiving desk, the model, the list of faults, the repair, the recap, the lab. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, C = z.C, R = z.R, big = z.big, TEAL = '#5E9698', X = 96, W = 1088, Z = 658, H = 526;

  S[10] = function () {
    var s = '', w = 440;
    s += z.sheet(X, 112, w, 396, { on: 0, now: ['3@outside', '4@data'] }) + z.txt(X + 26, 158, 'From outside', { on: 0, now: ['1@source'] }, B) + [['JSON from the partner', 3, '@outside'], ['settings and files', 3, '@outside'], ['the reply of an AI model', 4, '@reply']].map(function (q, i) { return z.card(X + 26, 190 + i * 74, 300, 52, q[0], C.b, { on: i < 1 ? 0 : q[1], now: i === 2 ? ['4@reply'] : [], wait: i < 1 ? 0 : L(q[1], q[2]) + i * 200 }) + z.ar('M' + (X + 336) + ',' + (216 + i * 74) + ' H' + (X + 398), [X + 410, 216 + i * 74], { on: i < 1 ? 3 : q[1], wait: i < 1 ? '@use' : L(q[1], q[2]) + i * 200 + 200 }); }).join('');
    s += part('<rect class="hl" x="546" y="105" width="142" height="410" rx="13"/><rect x="553" y="112" width="128" height="396" rx="10" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="2"/>' + text(617, 300, 'Pydantic', { a: 'middle', s: B.s }) + text(617, 330, 'model', { a: 'middle' }), KP({ on: 3, now: ['3@pydantic', '5@door'], wait: '@pydantic' }));
    s += z.sheet(744, 112, 440, 396, { on: 0, now: ['2@code'] }) + z.txt(770, 158, 'Inside: your own code', { on: 0 }, B) + z.card(858, 190, 300, 52, 'a value that you build', C.n, { on: 0, now: ['2@values'] }) + z.ar('M1008,252 V276', [1008, 288], { on: 2, wait: '@dataclass' }, NAVY, { a: 90 }) + z.card(858, 300, 300, 52, 'dataclass', C.g, { on: 2, now: ['2@dataclass'], wait: '@dataclass' }) + z.ar('M690,444 H834', [846, 444], { on: 5, wait: '@pass' }, GREEN) + z.card(858, 418, 300, 52, 'a checked object', C.g, { on: 5, now: ['5@checked'], wait: '@checked' });
    s += z.ltag('Check outside data once, at the door', X, 572, { on: 5, now: ['5@once'], wait: '@once' });
    return { s: s };
  };

  S[11] = function () {
    var s = z.hall({ on: 0, now: ['1@warehouse'] }), c = z.at(R, -20, 2), p = z.at(R, -10, 24), g = z.at(R, 76, 14), b = z.at(R, -34, -48), TH = 27 * R.f, x = 700, w = 484;
    s += z.worker(-14, 28, { on: 0, now: ['2@worker', '3@she'] }) + part(k.halo(c[0], c[1], 70, 36) + draw('ShopTable', c[0], c[1], R.f), KP({ on: 0, now: ['1@desk'] }));
    s += part(draw('ParcelBox', c[0], c[1] - TH, R.f), KP({ on: 0, off: '2@opens' })) + part(draw('MoveBox', c[0], c[1] - TH, R.f * .62, { open: 1, label: 0, flat: 1, things: ['Plates'] }), KP({ on: 2, off: '4@goes', wait: L(2, '@opens') + 300 }));
    s += part(k.halo(g[0], g[1], 50, 26) + draw('MoveBox', g[0], g[1], R.f * .62, { label: 0 }), KP({ on: 4, now: ['4@good'], wait: L(4, '@goes') + 350 })) + z.tag('Good', g[0] + 6, g[1] + 34, { on: 4, now: ['4@good'], wait: L(4, '@goes') + 350 });
    s += part(k.halo(b[0], b[1], 50, 26) + draw('MoveBox', b[0], b[1], R.f * .62, { label: 0 }), KP({ on: 5, now: ['5@bad'], wait: '@back' })) + z.tag('Goes back', b[0], b[1] + 34, { on: 5, now: ['5@back'], wait: '@back' });
    s += z.paper(x, 112, w, 208, 'The order', TEAL, { on: 0, now: ['3@order'] }) + z.txt(x + 24, 212, 'Plates, 6 pieces', { on: 0 }) + z.txt(x + 24, 262, 'None is broken', { on: 0 }) + [204, 254].map(function (y, i) { return z.badge(x + w - 44, y, 1, { on: 3, wait: L(3, '@compares') + i * 300 }); }).join('');
    s += z.paper(x, 356, w, 232, 'The list for a bad box', RED, { on: 5, now: ['5@list'], wait: '@bad' }) + ['two broken plates', '4 pieces, and not 6', 'no name of the sender'].map(function (t, i) { return z.txt(x + 60, 454 + i * 46, t, { on: 5, wait: L(5, '@list') + i * 250 }) + z.badge(x + 38, 446 + i * 46, 0, { on: 5, wait: L(5, '@list') + i * 250 }); }).join('');
    s += z.tag('The receiving desk', 330, 612, { on: 1, now: ['1@receiving'], wait: '@receiving' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', a = X + 26, c = 490, d = 822, y = function (i) { return 238 + i * 78; };
    s += z.sheet(X, 112, W, 396, { on: 0, now: ['2@payment'] }) + part('<path class="rule" d="M' + X + ',184 H' + (X + W) + '"/><rect class="hl" x="' + (c - 16) + '" y="120" width="330" height="380" rx="10"/><rect class="hl" x="' + (d - 16) + '" y="120" width="360" height="380" rx="10"/>', KP({ on: 0 })) + z.txt(a, 158, 'The payment that came', { on: 0 }, B) + z.txt(c, 158, 'Job 1: convert', { on: 3, now: ['4@converts'], wait: '@two' }, B) + z.txt(d, 158, 'Job 2: apply the rules', { on: 3, now: ['7@rules'], wait: L(3, '@two') + 300 }, B);
    s += [['amount', '"84.20"', 'Decimal 84.20', 5, '@exact', 'above 0, two decimals at most', 8, '@above'], ['paid_on', '"2026-11-03"', 'date 2026-11-03', 6, '@real', 'a date, or None', 0], ['status', '"settled"', 'a text', 0, 0, 'settled, pending or failed', 9, '@one']].map(function (q, i) { return z.txt(a, y(i), q[0], { on: 0 }) + part(k.mono(a + 110, y(i), q[1]), { cls: 'keep', on: 0 }) + (i < 2 ? z.ar('M' + (a + 300) + ',' + (y(i) - 7) + ' H' + (c - 28), [c - 16, y(i) - 7], { on: q[3], wait: q[4] }) + z.txt(c, y(i), q[2], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, { s: OK }) : '') + (q[6] ? z.txt(d, y(i), q[5], { on: q[6], now: [q[6] + q[7]], wait: q[7] }) : ''); }).join('');
    s += z.ltag('The model is the desk: it opens each payment', X, 572, { on: 2, now: ['1@desk', '2@opens'], wait: '@opens' }) + z.txt(a, 474, 'biller', { on: 0 }) + part(k.mono(a + 110, 474, '"Power Co"'), { cls: 'keep', on: 0 }) + z.txt(d, 474, 'no empty text', { on: 9, wait: L(9, '@words') });
    return { s: s };
  };

  S[13] = function () {
    var s = '', w = 300, row = function (y, t1, t2, o1, o2) { return z.card(X, y, w, 64, t1, C.b, o1) + z.card(X + 788, y, w, 64, t2, C.g, o2); };
    s += z.paper(490, 112, 300, 250, 'The model Payment', GREEN, { on: 0, now: ['1@model'] }) + ['payment_id', 'biller', 'amount', 'status', 'paid_on'].map(function (t, i) { return part(k.mono(514, 206 + i * 32, t), { cls: 'keep', on: 0 }); }).join('');
    s += row(140, 'JSON text', 'a checked object', { on: 0, now: ['1@read'] }, { on: 0, now: ['5@object'] }) + z.ar('M404,172 H466', [478, 172], { on: 1, wait: '@read' }) + z.ar('M798,172 H860', [872, 172], { on: 1, wait: '@text' });
    s += row(270, 'JSON text again', 'the same object', { on: 1, now: ['1@write'], wait: '@write' }, { on: 1, wait: '@write' }) + z.ar('M876,302 H814', [802, 302], { on: 1, wait: '@write' }, NAVY, { a: 180 }) + z.ar('M482,302 H420', [408, 302], { on: 1, wait: '@write' }, NAVY, { a: 180 });
    s += z.sheet(X, 400, H, 130, { on: 0, now: ['2@field', '3@refuse'] }) + z.txt(X + 26, 444, 'A field that it does not know', { on: 0 }, B) + z.txt(X + 26, 496, 'ignored', { on: 2, wait: '@ignores' }) + z.txt(X + 160, 496, 'or refused, if you say so', { on: 3, wait: '@refuse' }, { s: NO });
    s += z.sheet(Z, 400, H, 130, { on: 0, now: ['4@service', '5@reply'] }) + z.txt(Z + 26, 444, 'Later: the same model for an AI service', { on: 0 }, B) + z.txt(Z + 26, 496, 'the reply comes back as a checked object', { on: 5, wait: '@reply' }, { s: OK });
    s += z.ltag('Write the rules one time: each payment gets the same check', X, 588, { on: 6, now: ['6@rules'], wait: '@write' });
    return { s: s };
  };

  // the four faults. t: the time of a line i
  var F = [['payment_id', '"1001"', 'P- and four digits'], ['biller', '""', 'no empty text'], ['amount', '-5', 'greater than 0'], ['status', '"done"', 'one of three words']];
  S[14] = function () {
    var s = '', w = 440, x = 620, v = 564;
    s += z.paper(X, 112, w, 330, 'A payment', NAVY, { on: 0, now: ['1@payment'] }) + F.map(function (q, i) { var y = 212 + i * 58; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (w - 24) + '" height="46" rx="8"/>' + k.mono(X + 24, y, q[0]), KP({ on: 0 })) + part(k.mono(X + 210, y, q[1]), { cls: 'keep', on: 0 }) + z.badge(X + w - 40, y - 8, 0, { on: 1, wait: L(1, '@breaks') + i * 180 }); }).join('');
    s += z.ar('M546,277 H596', [608, 277], { on: 3, wait: '@gets' }, RED) + z.paper(x, 112, v, 330, 'ValidationError', RED, { on: 0, now: ['3@error', '3@list'] }) + z.txt(x + 24, 212, 'one error, and then the next one?', { on: 2, off: '3@list', wait: '@expects' }) + F.map(function (q, i) { var y = 212 + i * 58; return part(k.mono(x + 24, y, q[0]), { cls: 'keep', on: 3, wait: L(3, '@four') + 200 + i * 150 }) + z.txt(x + 230, y, q[2], { on: 4, wait: L(4, '@says') + i * 150 }, { s: NO }); }).join('');
    s += z.sheet(X, 480, W, 116, { on: 0, now: ['5@json'] }) + z.txt(X + 26, 546, 'Text that is not correct JSON', { on: 0 }) + z.ar('M450,539 H596', [608, 539], { on: 5, wait: '@same' }, RED) + z.txt(x + 24, 546, 'the same type of error', { on: 5, wait: '@same' }, { s: NO });
    return { s: s };
  };

  S[15] = function () {
    var s = '', ls = function (x, y, o) { return z.paper(x, y, 280, 204, 'The list', RED, o) + F.map(function (q, i) { return part(k.mono(x + 24, y + 98 + i * 29, q[0]), { cls: 'keep', on: 0 }); }).join(''); };
    s += ls(500, 112, { on: 0, now: ['1@list', '2@list', '4@list'] });
    s += z.tile(X, 130, 280, 140, 'serve', 'The partner', ['repairs all four', 'in one step'], { on: 0, now: ['1@partner'] }) + z.ar('M490,200 H398', [386, 200], { on: 1, wait: '@back' }, NAVY, { a: 180 });
    s += z.tile(904, 130, 280, 140, 'model', 'An AI model', ['can use the list too'], { on: 0, now: ['2@model'] }) + z.ar('M790,200 H882', [894, 200], { on: 2, wait: '@use' });
    s += z.sheet(X, 330, W, 210, { on: 0, now: ['3@reply'] }) + z.txt(X + 26, 376, 'Your code and the AI model', { on: 0 }, B) + [['first reply', C.r, 3, '@fails'], ['the check fails', C.n, 3, '@check'], ['messages go back', C.b, 3, '@messages'], ['a new reply', C.g, 3, '@new']].map(function (q, i) { var x = X + 26 + i * 262; return z.card(x, 414, 224, 60, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + (i ? z.ar('M' + (x - 30) + ',444 H' + (x - 22), [x - 8, 444], { on: q[2], wait: q[3] }) : ''); }).join('') + z.txt(X + 26, 516, 'The model sees the exact complaint', { on: 3, wait: '@asks' }, { s: OK });
    s += z.ltag('One clear list saves many rounds', X, 596, { on: 4, now: ['4@one'], wait: '@one' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', w = H;
    s += z.sheet(X, 112, W, 104, { on: 0, now: ['1@wrong', '2@hints'] }) + part(k.mono(X + 26, 172, 'add_fee(' + k.tok.s('"100"') + ', ' + k.tok.s('"1.5"') + ')'), { cls: 'keep', on: 0 }) + z.txt(X + 400, 172, 'the hints stopped nothing', { on: 2, wait: '@nobody' }) + big(1010, 182, '1001.5', { on: 0 }, RED, 40);
    s += z.paper(X, 254, w, 242, '1  Your own code', NAVY, { on: 0, now: ['3@checker'] }) + z.card(X + 26, 346, 170, 56, 'your code', C.b, { on: 0 }) + z.ar('M' + (X + 204) + ',374 H' + (X + 236), [X + 248, 374], { on: 3, wait: '@read' }) + z.card(X + 258, 346, 240, 56, 'type checker', C.g, { on: 3, wait: '@checker' }) + z.txt(X + 26, 456, 'before it runs', { on: 3, wait: '@before' }, { s: OK });
    s += z.paper(Z, 254, w, 242, '2  Data from outside', GREEN, { on: 0, now: ['4@outside'] }) + z.card(Z + 26, 346, 170, 56, 'JSON', C.b, { on: 0 }) + z.ar('M' + (Z + 204) + ',374 H' + (Z + 236), [Z + 248, 374], { on: 4, wait: '@door' }) + z.card(Z + 258, 346, 240, 56, 'model with rules', C.g, { on: 4, wait: '@model' }) + z.txt(Z + 26, 456, 'at the door', { on: 4, wait: '@door' }, { s: OK });
    s += z.ltag('The total of 1001.5 cannot come back', X, 562, { on: 5, now: ['5@total'], wait: '@total' }) + z.badge(X + 466, 562, 1, { on: 5, wait: '@back' });
    return { s: s };
  };

  S[17] = function () {
    var s = z.atDesk('Victor', 290, 380, 2.5, { on: 0, now: ['1@page'] }) + z.tag('Your turn', 290, 556, { on: 0, now: [] }), x = 540, v = 644;
    s += z.code(x, 122, v, '1  Run the program with the fault', [['uv run python pya/hints_demo.py', 1, ['1@run'], '@run']], { on: 0 }, 50) + z.txt(x + 24, 296, 'Look closely at the second number', { on: 1, wait: '@fault' }, { s: NO });
    s += z.code(x, 356, v, '2  Let the type checker find it', [['uv run --with mypy mypy pya/hints_demo.py', 2, ['2@checker'], '@let']], { on: 0 }, 50) + z.txt(x + 24, 530, 'It reports 2 errors in 1 file', { on: 2, wait: '@find' }, { s: OK });
    return { s: s };
  };
})();
KIT.z.late({"2": ["Kotlin"], "5": ["mypy: a type checker", "What it reports"], "7": ["Python"], "9": ["TypedDict", "dataclass", "Pydantic model"]});
