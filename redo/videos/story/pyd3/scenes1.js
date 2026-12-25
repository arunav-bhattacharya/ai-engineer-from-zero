/* Steps 1 to 9: the wrong total, the hints, the label on a box, the checker, None, the bad row. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', X = 96, W = 1088, Z = 658, H = 526;
  z.card = function (x, y, w, h, t, c, o, mono) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"' + (c[2] ? ' stroke-dasharray="8 7"' : '') + '/>' + (mono ? '<g transform="translate(' + (x + w / 2) + ' ' + (y + h / 2 + 7) + ')"><text text-anchor="middle" style="font-family:\'JetBrains Mono\',monospace;font-size:20px;fill:#1F2A44">' + t + '</text></g>' : text(x + w / 2, y + h / 2 + 7, t, { a: 'middle' })), KP(o)); };
  var C = z.C = { b: ['#DCE5F4', BLUE], g: ['#EAF1E8', GREEN], r: ['#F6E9E4', RED], n: ['#F1F3F7', '#C3CAD8'], x: ['#fff', RED, 1] };
  var big = z.big = function (x, y, t, o, c, s) { return part('<text x="' + x + '" y="' + y + '" style="font-size:' + (s || 44) + 'px;font-weight:650;fill:' + (c || NAVY) + '">' + t + '</text>', KP(o)); };

  S[1] = function () {
    var s = z.atDesk('Victor', 270, 330, 2.2, { on: 0, now: ['1@service', '5@victor'] }) + z.tag('Victor', 270, 480, { on: 0, now: ['5@victor'] }), x = 540, w = 644;
    s += z.paper(x, 112, w, 300, 'The report', NAVY, { on: 0, now: ['3@report'] }) + z.row(x, 210, w, 'Payment of the partner', '$100.00', { on: 0, now: ['1@payments', '2@hundred'] }) + z.row(x, 262, w, 'Fee', '$1.50', { on: 0, now: ['1@fee', '2@fee'] }) + z.txt(x + 24, 352, 'Total', { on: 0 }, B) + big(x + w - 176, 360, '1001.5', { on: 3, wait: '@one' }, RED) + z.txt(x + 24, 390, 'no error came', { on: 4, wait: '@error' });
    s += z.ltag('Each function has types', x, 456, { on: 5, now: ['5@types'], wait: '@function' });
    s += z.sheet(X, 524, W, 94, { on: 6, now: [6, 7] }) + z.txt(X + 26, 580, 'How can a wrong value go through?', { on: 6, wait: '@wrong' }, B) + z.txt(X + 560, 580, 'Who can stop it?', { on: 7, wait: '@stop' }, B);
    return { s: s };
  };

  S[2] = function () {
    var s = z.code(X, 112, W, 'Python', [['def add_fee(amount: float, fee: float = 1.5) -> float:', 0, ['1@function', '2@amount', '2@float']], ['    return amount + fee', 0]], { on: 0, now: ['1@function'] }, 46);
    s += z.code(X, 306, W, 'Kotlin', [['fun addFee(amount: Double, fee: Double = 1.5): Double =', 3, ['3@kotlin'], '@kotlin'], ['    amount + fee', 3, [], L(3, '@kotlin') + 200]], { on: 0, now: ['3@kotlin'] }, 46);
    s += z.sheet(X, 500, W, 116, { on: 4, now: ['4@amount'] }) + z.txt(X + 26, 566, 'The call:', { on: 4 }, B) + part(k.mono(X + 140, 566, 'add_fee(' + k.tok.s('"100"') + ', ' + k.tok.s('"1.5"') + ')'), { cls: 'keep', on: 4, wait: '@text' }) + z.txt(X + 480, 566, 'two texts', { on: 4, wait: '@also' }, { s: NO }) + z.ltag('What does Python do?', X + 640, 558, { on: 5, now: ['5@guess', 6], wait: '@guess' });
    return { s: s };
  };

  S[3] = function () {
    var s = '', w = H;
    s += z.code(X, 112, W, 'The function', [['def add_fee(amount: float, fee: float = 1.5) -> float:', 0, ['1@call', '2@hints', '2@types', '5@hints']], ['    return amount + fee', 0, ['3@plus']]], { on: 0 }, 46) + z.rtag('a hint is only a note', X + W - 24, 144, { on: 2, now: ['2@note'], wait: '@note' });
    s += z.paper(X, 306, w, 226, 'What Victor wanted: numbers', GREEN, { on: 0 }) + z.card(X + 24, 390, 110, 54, '100', C.g, { on: 0 }) + z.txt(X + 150, 425, '+', { on: 0 }, B) + z.card(X + 180, 390, 110, 54, '1.5', C.g, { on: 0 }) + z.txt(X + 306, 425, '=', { on: 0 }, B) + big(X + 340, 434, '101.5', { on: 0 }, GREEN);
    s += z.paper(Z, 306, w, 226, 'What came in: texts', RED, { on: 0, now: ['3@texts'] }) + z.card(Z + 24, 390, 110, 54, '"100"', C.r, { on: 0, now: ['3@texts'] }) + z.txt(Z + 150, 425, '+', { on: 0, now: [] }, B) + z.card(Z + 180, 390, 110, 54, '"1.5"', C.r, { on: 0, now: ['3@texts'] }) + z.txt(Z + 306, 425, '=', { on: 3, wait: '@joins' }, B) + big(Z + 340, 434, '1001.5', { on: 3, wait: '@joins', now: ['4@one'] }, RED) + z.txt(Z + 24, 500, 'side by side', { on: 4, wait: '@side' }, { s: NO });
    s += z.ltag('Python ignores type hints when the code runs', X, 588, { on: 5, now: ['5@ignores'], wait: '@ignores' });
    return { s: s };
  };

  // the warehouse
  var R = z.R = { x: 356, y: 396, f: 1.36 }, HAND = { top: '#5E9698', topD: '#47787B', hair: '#3A2C28', cut: 'bob', pants: '#36425C', pantsD: '#2A3550' };
  z.worker = function (u, v, o, flip) { var a = z.at(R, u, v); return part(k.halo(a[0], a[1], 44, 21) + draw('Figure', a[0], a[1], R.f, Object.assign({}, HAND, flip ? { flip: 1 } : {})), o); };
  z.hall = function (o) { return part(k.under(R.x, R.y, 112, 70, R.f) + draw('Warehouse', R.x, R.y, R.f), KP(o)); };
  z.openBox = function (x, y, f, thing, o) { var q = PRO.inBox('Plates'); return part(draw('MoveBox', x, y, f, thing === 'Plates' ? { open: 1, label: 'plates', things: ['Plates'] } : { open: 1, label: 'plates', p: 'back' }) + (thing === 'Stones' ? draw('Stones', x, y - 24 * f, f * 1.15) + draw('MoveBox', x, y, f, { open: 1, label: 'plates', p: 'front' }) : ''), KP(o)); };

  S[4] = function () {
    var a = z.at(R, 6, -20), d = z.at(R, -72, -20), c = 960, s = z.hall({ on: 0, now: ['1@warehouse'] });
    s += z.worker(-22, 10, { on: 0, now: ['2@worker'] }) + part(k.halo(a[0], a[1], 60, 30) + draw('MoveBox', a[0], a[1], R.f * .8, { label: 'plates' }), KP({ on: 0, off: '4@wrong', now: ['1@box', '3@box'] })) + part(draw('ParcelBox', d[0], d[1], R.f), KP({ on: 0 }));
    var h = z.at(R, 74, 14); s += part(k.halo(h[0], h[1], 60, 30) + draw('MoveBox', h[0], h[1], R.f * .8, { label: 'plates' }), KP({ on: 4, now: ['4@shelf'], wait: L(4, '@wrong') + 350 })) + z.tag('to the shelf', h[0] - 10, h[1] + 34, { on: 4, now: ['4@shelf'], wait: '@shelf' });
    s += z.sheet(736, 112, 448, 400, { on: 0, now: [] }) + z.txt(762, 156, 'This box', { on: 0 }, B) + part(draw('MoveBox', c, 388, 2.9, { label: 'plates' }), KP({ on: 0, off: '3@stones' })) + z.openBox(c, 388, 2.9, 'Stones', { on: 3, wait: L(3, '@stones') + 300 }) + z.txt(762, 484, 'Label: plates', { on: 2, now: ['2@label'], wait: '@says' }) + z.txt(1160, 484, 'Inside: stones', { on: 3, wait: '@stones' }, { s: NO, a: 'end' });
    s += z.tag('Nobody opens it', c, 560, { on: 4, now: ['4@nobody'], wait: '@nobody' }) + z.tag('A label stops nothing', 330, 612, { on: 5, now: ['5@label'], wait: '@stops' });
    return { s: s };
  };

  S[5] = function () {
    var s = z.code(X, 112, W, 'pya/hints_demo.py', [['print(add_fee(' + k.tok.s('"100"') + ', ' + k.tok.s('"1.5"') + '))', 0, ['4@call', '6@line'], 0]], { on: 0 }, 50), w = H;
    s += z.ar('M' + (X + 262) + ',236 V268', [X + 262, 280], { on: 2, wait: '@tool' }, NAVY, { a: 90 }) + z.win(X, 292, w, 230, 'mypy: a type checker', 'code', { on: 0, now: ['2@tool', '3@checker', '5@checker'] }) + z.txt(X + 26, 430, 'It runs nothing', { on: 2, wait: '@program', off: '4@hints' }) + z.txt(X + 26, 394, 'the hint wants', { on: 4, wait: '@hints' }) + z.card(X + 200, 364, 110, 46, 'float', C.b, { on: 4, wait: '@hints' }) + z.txt(X + 26, 464, 'the call gives', { on: 4, wait: '@call' }) + z.card(X + 200, 434, 150, 46, 'str: a text', C.r, { on: 4, wait: '@call' }) + z.badge(X + 400, 457, 0, { on: 4, wait: '@not' });
    s += z.ar('M632,407 H638', [650, 407], { on: 5, wait: '@runs' }) + z.paper(Z, 292, w, 230, 'What it reports', RED, { on: 0, now: ['4@reports'] }) + big(Z + 24, 416, '2 errors', { on: 6, wait: '@two' }, RED) + z.txt(Z + 240, 412, 'before the run', { on: 6, wait: '@errors' }) + part(k.mono(Z + 24, 482, 'add_fee(100.0, 1.5)'), { cls: 'keep', on: 7, wait: '@call' }) + z.badge(Z + 330, 474, 1, { on: 7, wait: '@right' }) + z.txt(Z + 360, 482, '101.5', { on: 7, wait: '@right' }, { s: OK });
    s += z.ltag('Who reads the hints?', X, 580, { on: 0, now: ['1@hints'] }) + z.ltag('A tool, before the program starts', X + 280, 580, { on: 2, now: ['2@before'], wait: '@before' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', w = H;
    s += z.win(X, 112, w, 250, 'Your editor', 'code', { on: 0, now: ['1@editor'] }) + part(k.mono(X + 26, 226, 'add_fee(' + k.tok.s('"100"') + ', ' + k.tok.s('"1.5"') + ')'), { cls: 'keep', on: 0 }) + part('<path d="M' + (X + 126) + ',240 q6,-7 12,0 t12,0 t12,0 t12,0 t12,0 M' + (X + 206) + ',240 q6,-7 12,0 t12,0 t12,0 t12,0 t12,0" fill="none" stroke="' + RED + '" stroke-width="2.6"/>', KP({ on: 1, wait: '@check' })) + z.txt(X + 26, 312, 'It marks the fault while you type', { on: 1, wait: '@type' });
    s += z.sheet(Z, 112, w, 250, { on: 0, now: ['2@compiler'] }) + z.txt(Z + 26, 158, 'Who checks the types?', { on: 0 }, B) + z.txt(Z + 26, 222, 'Kotlin', { on: 0 }) + z.card(Z + 150, 194, 340, 46, 'the compiler, always', C.g, { on: 2, wait: '@compiler' }) + z.txt(Z + 26, 300, 'Python', { on: 0 }) + z.card(Z + 150, 272, 340, 46, 'a checker that you start', C.b, { on: 2, wait: '@checker' });
    s += z.sheet(X, 404, W, 122, { on: 0, now: ['3@python'] }) + z.card(X + 26, 438, 230, 54, 'You run the code', C.n, { on: 0 }) + z.ar('M' + (X + 264) + ',465 H' + (X + 300), [X + 312, 465], { on: 0 }) + z.card(X + 322, 438, 230, 54, 'Python starts it', C.n, { on: 0, now: ['3@python'] }) + z.txt(X + 590, 473, 'but it does not start the checker', { on: 3, wait: '@start' }, { s: NO });
    s += z.ltag('A hint is useful only when a tool reads it', X, 584, { on: 4, now: ['4@hint'], wait: '@useful' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', w = H;
    s += z.code(X, 112, w, 'Kotlin', [['fun label(biller: String?)', 2, ['2@question'], '@question']], { on: 0, now: ['2@kotlin'] }, 48) + z.code(Z, 112, w, 'Python', [['def label(biller: str | None)', 3, ['3@none'], '@none'], ['    return biller.upper()', 5, ['5@capital'], '@capital']], { on: 0, now: ['3@python', '5@code'] }, 48);
    s += z.sheet(X, 330, W, 190, { on: 0, now: [] }) + z.txt(X + 26, 374, 'Biller', { on: 0 }, B) + z.txt(X + 560, 374, 'Result', { on: 0 }, B) + z.card(X + 26, 394, 220, 46, '"Power Co"', C.b, { on: 0 }) + z.card(X + 26, 456, 220, 46, 'None', C.x, { on: 0, now: ['1@name', '6@none'] }) + [417, 479].map(function (y, i) { return z.ar('M' + (X + 256) + ',' + y + ' H' + (X + 530), [X + 542, y], { on: i ? 6 : 5, wait: i ? '@stops' : '@capital' }, i ? RED : NAVY); }).join('') + z.txt(X + 560, 425, 'POWER CO', { on: 5, wait: '@letters' }, { s: OK }) + z.txt(X + 560, 487, 'the program stops with an error', { on: 6, wait: '@stops' }, { s: NO });
    s += z.ltag('A biller with no name', X, 578, { on: 1, now: ['1@name'], wait: '@name' }) + z.ltag('The checker finds this without a run', X + 290, 578, { on: 7, now: ['7@checker'], wait: '@finds' });
    return { s: s };
  };

  S[8] = function () {
    var s = z.code(X, 112, 600, 'The repair', [['def label(biller: str | None) -> str:', 0], ['    if biller is None:', 1, ['1@check', '2@none'], '@check'], ['        return ' + k.tok.s('"UNKNOWN"'), 2, ['2@unknown'], '@returns'], ['    return biller.upper()', 0, ['3@line']]], { on: 0 }, 50), c = 960;
    s += z.sheet(736, 112, 448, 400, { on: 0, now: ['4@narrowing'] }) + z.txt(762, 156, 'What the checker knows', { on: 0 }, B) + z.card(790, 186, 340, 56, 'str | None', C.n, { on: 0 }, 1) + z.ar('M' + c + ',252 V284', [c, 296], { on: 1, wait: '@check' }, NAVY, { a: 90 }) + z.card(820, 306, 280, 56, 'Is it None?', C.b, { on: 1, wait: '@check' }) + z.ar('M880,372 V404', [880, 416], { on: 2, wait: '@if' }, RED, { a: 90 }) + z.ar('M1050,372 V404', [1050, 416], { on: 3, wait: '@knows' }, GREEN, { a: 90 }) + z.card(770, 426, 210, 56, 'UNKNOWN', C.x, { on: 2, wait: '@unknown' }) + z.card(1000, 426, 160, 56, 'str: a text', C.g, { on: 3, now: ['3@text'], wait: '@text' });
    s += z.ltag('Narrowing: two types become one', X, 446, { on: 4, now: ['4@narrowing'], wait: '@narrowing' }) + z.ltag('Say that a value can be None, and check for None first', X, 578, { on: 5, now: ['5@say', '5@check'], wait: '@say' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', w = 340, x = function (i) { return X + i * 374; }, D = [['TypedDict', 'a plain dict with hints', 6, '@first', 7, 1], ['dataclass', 'the data class of Python', 8, '@second', 9, 1], ['Pydantic model', 'it checks each field', 10, '@third', 11, 0]];
    s += z.win(X, 112, 420, 116, 'The code of Victor', 'code', { on: 0, now: ['1@code'] }) + z.txt(X + 26, 206, 'the checker sees this', { on: 1, wait: '@sees' }, { s: OK }) + z.sheet(X + 460, 112, 628, 116, { on: 0, now: ['5@row', '2@data', '3@data'] }) + z.txt(X + 486, 156, 'A row from outside', { on: 0 }, B) + part(k.mono(X + 486, 200, '{"id": "B-107", "amount": ' + k.tok.s('"oops"') + '}'), { cls: 'keep', on: 5, wait: '@oops' }) + z.txt(X + 486, 200, 'What comes tomorrow?', { on: 2, off: '5@oops', wait: '@tomorrow' });
    s += D.map(function (q, i) { var m = x(i) + w / 2; return z.ar('M' + m + ',238 V270', [m, 282], { on: q[2], wait: q[3] }, i === 2 ? RED : NAVY, { a: 90 }) + z.paper(x(i), 294, w, 226, q[0], i === 2 ? GREEN : '#8793AC', { on: 0, now: [q[2] + q[3]] }) + z.txt(x(i) + 24, 396, q[1], { on: 5, wait: L(5, '@three') + i * 200 }) + z.badge(x(i) + 42, 462, i === 2 ? 1 : 0, { on: q[4], wait: q[5] ? '@goes' : '@refuses' }) + z.txt(x(i) + 72, 470, q[5] ? 'the row goes in' : 'the row is refused', { on: q[4], wait: q[5] ? '@goes' : '@refuses' }, { s: i === 2 ? OK : NO }); }).join('');
    s += z.atDesk('Victor', 449, 400, 1.7, { on: 0, off: '5@gives' }); s += z.ltag('A check while the program runs', X, 578, { on: 3, now: ['3@check'], wait: '@check' }) + z.ltag('A test with one bad row', X + 400, 578, { on: 4, now: ['4@test'], wait: '@test' });
    return { s: s };
  };
})();
