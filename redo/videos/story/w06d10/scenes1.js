/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.h10, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out', keep = t.keep, PAGE = t.PAGE, NOTE = t.NOTE, BED = '“What does an extra bed cost?”';

  // step 1: the old price, two times
  S[1] = function () {
    var c = k.chatPlace({ name: 'Leo', app: 'Bill app: support', x: 232, y: 106, w: 430, h: 500, nx: 150, ny: 470 }), s = '', X = 730, W = 460, Q1 = ['What is the late fee?'], A1 = ['The late fee is $25.'];
    s += c.who({ on: 1, now: ['1@leo', '4@leo', '6@leo'] }) + c.win({ on: 1, wait: 0 });
    s += keep(text(447, 186, 'Morning', { a: 'middle', c: 'k' }), { on: 1, wait: '@morning' }) + c.q(200, Q1, { on: 1, wait: '@what' }) + c.a(262, A1, { on: 2, now: ['2@twenty'], wait: '@says' });
    s += keep(text(447, 366, 'Evening', { a: 'middle', c: 'k' }), { on: 4, wait: '@evening' }) + c.q(380, Q1, { on: 4, wait: '@asks' }) + c.a(442, A1, { on: 5, now: ['5@twenty'], wait: '@says' });
    s += keep(k.paper(X, 106, W, 190, 'Help page: late fees', PAGE) + text(X + 26, 210, 'The late fee is'), { on: 1, wait: '@fee' }) + keep(text(X + 32 + k.tw('The late fee is'), 210, '$25', B), { on: 1, cls: 'keep plain', off: '3@thirty', wait: '@fee' }) + keep('<rect x="' + (X + 28 + k.tw('The late fee is')) + '" y="184" width="54" height="38" rx="6" fill="#E1E8F5"/>' + text(X + 34 + k.tw('The late fee is'), 210, '$30', { s: bold + ';fill:' + NAVY }), { on: 3, wait: '@thirty' });
    s += t.lab(X + 26, 258, 'Changed at noon', { on: 3, now: ['3@changes'], wait: '@changes' });
    s += keep(k.paper(X, 356, W, 200, 'The bill', '#8793AC') + t.ln(X, 452, W, 'Leo pays', '$25'), { on: 6, wait: '@pays' }) + keep(k.cross(X + 40, 508) + text(X + 68, 516.2, '$5 are missing', { s: bold + ';fill:' + BAD }), { on: 6, wait: '@five' });
    s += t.small(232, 636, 'Real output of our test program', { on: 2, wait: '@says' });
    return { s: s };
  };

  // step 2: the long way and the short way
  S[2] = function () {
    var s = '', Y1 = 196, Y2 = 474, SX = 400, long = ['1@searches'];
    s += t.block(96, 306, 278, 58, 'What is the late fee?', NAVY, { on: 1, now: ['1@question', '5@question'], wait: 0 });
    s += part(arrow('M224,370 V' + Y2 + ' H' + (SX - 22), [SX - 10, Y2], NAVY), { on: 1, cls: 'draw', wait: '@searches' }) + part('<rect class="hl" x="' + (SX - 6) + '" y="' + (Y2 - 78) + '" width="272" height="148" rx="16"/>' + k.win(SX, Y2 - 72, 260, 136, 'Search', 'data', '#F6EBE7') + text(SX + 24, Y2 + 28, 'Help pages'), { on: 1, off: '2@new', now: long, wait: '@searches' }) + part('<rect class="hl" x="' + (SX - 6) + '" y="' + (Y2 - 78) + '" width="272" height="148" rx="16"/>' + k.win(SX, Y2 - 72, 260, 136, 'Search', 'data', '#F6EBE7') + text(SX + 24, Y2 + 12, 'Late fee: $30', B) + text(SX + 24, Y2 + 44, 'the new page'), { on: 2, now: ['2@new', '6@new'], wait: '@new' });
    s += part(arrow('M' + (SX + 268) + ',' + Y2 + ' H716', [728, Y2], NAVY), { on: 1, cls: 'draw', wait: '@model' }) + t.model(808, Y2 - 10, .76, 'm2', { on: 1, now: ['1@model', '3@model'], wait: '@model' }) + part(arrow('M888,' + Y2 + ' H912', [924, Y2], GREEN), { on: 1, cls: 'draw', wait: '@writes' }) + t.block(934, Y2 - 29, 256, 58, 'A new answer', NOTE, { on: 1, now: ['1@answer'], cls: '', wait: '@answer' });
    s += t.lab(SX, 584, 'Time and money, each time', { on: 3, off: 6, now: ['3@costs'], wait: '@costs' });
    s += part('<rect class="hl" x="' + (SX - 6) + '" y="' + (Y1 - 86) + '" width="442" height="164" rx="16"/>' + k.win(SX, Y1 - 80, 430, 152, 'Finished answers', 'serve', '#E9F0E6'), { on: 4, now: ['4@store'], cls: 'keep', wait: '@keeps' }) + t.block(SX + 22, Y1 - 8, 300, 56, 'The late fee is $25.', NOTE, { on: 4, now: ['5@stored', '6@old'], wait: '@answers' });
    s += part(arrow('M224,300 V' + Y1 + ' H' + (SX - 22), [SX - 10, Y1], NAVY), { on: 5, cls: 'draw keep', wait: '@comes' }) + part(arrow('M' + (SX + 438) + ',' + Y1 + ' H912', [924, Y1], GREEN), { on: 5, cls: 'draw keep', wait: '@takes' }) + t.block(934, Y1 - 29, 256, 58, 'The late fee is $25.', NOTE, { on: 5, now: ['6@old'], wait: '@takes' });
    s += keep(k.cross(950, 268) + text(977, 276.2, 'the old number', { s: bold + ';fill:' + BAD }), { on: 6, wait: '@old' });
    s += t.lab(SX, 584, 'Not used for this answer', { on: 6, now: ['6@never'], wait: '@never' });
    return { s: s };
  };

  // the places at the right of steps 3 to 5: the binder with its page above, the box with a note below
  var OX = 800, CXX = 930, W = 260, binder = function (o, f) { return part(k.halo(OX, 216, 104, 50) + k.draw('Binder', OX, 214, 2.25, f), o); }, pg = function (o) { return keep(k.paper(CXX, 122, W, 172, 'Page 12', PAGE), o); }, nt = function (o) { return keep(k.paper(CXX, 382, W, 134, 'Note', NOTE), o); }, PY = 218, NY = 478;

  // step 3: the question of many guests
  S[3] = function () {
    var s = '';
    s += t.lobby({ on: 1, wait: 0 }) + t.desk({ on: 1, now: ['1@desk', '4@receptionist'], wait: 0 }) + t.man(-60, -16, k.CAST.Leo, { on: 1, off: 3, now: ['1@leo'], wait: 0 }) + part(label(0, 612, 'Leo', t.at(-60, -16), { left: 96 }), { on: 1, off: 2, now: ['1@leo'], wait: 0 });
    s += t.guest({ on: 2, now: ['2@guests'], wait: 0 }) + t.tag(BED, 10, -34, 280, { on: 2, off: 5, now: ['2@what'], wait: '@what' });
    s += t.tag('The front desk', 30, 6, 370, { on: 1, off: 2, now: ['1@desk'], wait: '@front' });
    s += [t.G2, t.G3, { top: '#5E9698', topD: '#47787B', hair: '#241D1B' }].map(function (f, i) { var x = 760 + i * 176; return part(k.halo(x, 380, 40, 20) + k.draw('Figure', x, 380, 1.7, Object.assign({}, f)) + label(x, 212, 'Extra bed?'), { on: 2, off: 3, now: ['2@guests'], wait: L(2, '@guests', 0) + i * 260 }); }).join('');
    s += binder({ on: 3, off: '4@opens', now: ['3@binder'], wait: '@binder' }, { h: 18 }) + part(label(0, 330, 'All the rules of the hotel', null, { left: 690 }), { on: 3, off: 4, now: ['3@rules'], wait: '@rules' });
    s += binder({ on: 4, now: ['4@opens'], wait: '@opens' }, { h: 15, open: 1, on: 1, mark: 1 }) + pg({ on: 4, wait: '@page' }) + t.hl(CXX, PY, W, 'Extra bed', '$40', { on: 4, now: ['4@reads'], wait: '@page' }) + keep(text(CXX + 24, PY + 46, 'for one night'), { on: 4, wait: '@page' });
    s += t.man(-34, -50, t.G2, { on: 5, now: ['5@guests'], wait: '@guests' }) + t.man(-66, -54, t.G3, { on: 5, now: ['5@guests'], wait: '@guests' }) + t.tag('The other guests wait', -34, -50, 210, { on: 5, now: ['5@wait'], wait: '@guests' }) + t.lab(690, 400, 'One minute for each question', { on: 5, now: ['5@minute'], wait: '@minute' });
    s += t.small(690, 636, 'Example prices', { on: 4, wait: '@page' });
    return { s: s };
  };

  // step 4: a note
  S[4] = function () {
    var s = '', put = function (mv) { var a = L(2, '@puts', 0); k.fly('n4', mv, [[0, [1010, 330], 0], [a, [1010, 330], 0], [a + 150, [1010, 330], 1, IO], [a + 900, [OX, 400], 1, IO], [a + 1200, [OX, 424], 0]]); }, take = function (mv) { var a = L(3, '@takes', 0); k.fly('n4', mv, [[0, [OX, 424], 0], [a, [OX, 424], 0], [a + 150, [OX, 400], 1, IO], [a + 800, [880, 360], 1]]); };
    s += t.lobby({ on: 1, wait: 0 }) + t.desk({ on: 1, now: ['1@she', '3@she'], wait: 0 }) + t.box({ on: 2, now: ['2@box'], wait: '@box' }, { m: 3 }) + t.guest({ on: 3, now: ['3@guest'], wait: 0 }, t.G3) + t.tag(BED, 10, -34, 280, { on: 3, now: ['3@question'], wait: '@asks' });
    s += binder({ on: 1, now: ['4@binder', '5@first'], wait: 0 }, { h: 18 }) + pg({ on: 1, wait: 0 }) + keep(t.ln(CXX, PY, W, 'Extra bed', '$40') + text(CXX + 24, PY + 46, 'for one night'), { on: 1, wait: 0 });
    s += nt({ on: 1, wait: '@note' }) + t.hl(CXX, NY, W, 'Extra bed', '$40', { on: 1, now: ['1@forty', '3@note', '5@note'], wait: '@note' });
    s += part(k.halo(OX, 470, 84, 40) + k.draw('NoteBox', OX, 468, 4.4, { sh: 0, m: 3 }), { on: 2, now: ['2@box'], wait: '@box' }) + t.fly3('n4', 'Note', 2.2, { on: 2, off: 4, wait: 0 });
    s += part(label(0, 572, 'A few seconds', null, { left: 690 }), { on: 4, off: 5, now: ['4@seconds'], wait: '@seconds' }) + part(label(0, 330, 'The binder stays closed', null, { left: 690 }), { on: 4, off: 5, now: ['4@binder'], wait: '@binder' });
    s += t.lab(690, 330, 'The first one', { on: 5, now: ['5@first'], wait: '@only' }) + t.lab(690, 572, 'The second copy', { on: 5, now: ['5@second'], wait: '@second' });
    return { s: s, go: { 2: put, 3: take } };
  };

  // step 5: the price changes
  S[5] = function () {
    var s = '', put = function (mv) { var a = L(2, '@puts', 0); k.fly('p5', mv, [[0, [890, 130], 0], [a, [890, 130], 0], [a + 150, [890, 130], 1, IO], [a + 900, [824, 196], 1, IO], [a + 1200, [824, 196], 0]]); };
    s += t.lobby({ on: 1, wait: 0 }) + t.desk({ on: 1, now: ['3@receptionist'], wait: 0 }, { box: { m: 4 } }) + t.man(-60, -16, k.CAST.Leo, { on: 1, off: 4, now: ['1@leo', '2@he'], wait: 0 }) + part(label(0, 612, 'Leo', t.at(-60, -16), { left: 96 }), { on: 1, off: 4, now: ['1@leo', '2@he'], wait: 0 }) + t.guest({ on: 3, now: ['3@guest', '4@guest'], wait: 0 }) + part(label(0, 612, '“Forty dollars.”', t.at(30, 6), { left: 370, from: [396, 592] }), { on: 3, off: 4, now: ['3@forty'], wait: '@forty' });
    s += binder({ on: 1, off: '2@puts', wait: 0 }, { h: 18 }) + binder({ on: 2, now: ['2@page', '5@binder'], wait: '@puts' }, { h: 15, open: 1, on: 1, mark: 1 }) + t.fly3('p5', 'Sheet', 1.9, { on: 2, off: 3, wait: 0 });
    s += pg({ on: 1, wait: 0 }) + keep(text(CXX + 24, PY + 8.2, 'Extra bed') + text(CXX + 24, PY + 46, 'for one night'), { on: 1, wait: 0 }) + keep(text(CXX + W - 24, PY + 8.2, '$40', { a: 'end', s: bold }), { on: 0, cls: 'keep plain', off: '1@fifty', wait: 0 }) + keep('<rect x="' + (CXX + W - 76) + '" y="' + (PY - 19) + '" width="60" height="38" rx="6" fill="#E1E8F5"/>' + text(CXX + W - 24, PY + 8.2, '$50', { a: 'end', s: bold + ';fill:' + NAVY }), { on: 1, wait: '@fifty' });
    s += part(k.halo(OX, 470, 84, 40) + k.draw('NoteBox', OX, 468, 4.4, { sh: 0, m: 4 }), { on: 1, now: ['2@box'], wait: 0 }) + nt({ on: 1, wait: 0 }) + t.hl(CXX, NY, W, 'Extra bed', '$40', { on: 1, now: ['3@old'], wait: 0 });
    s += part(label(0, 572, 'Leo forgets the box', null, { left: 690 }), { on: 2, off: 3, now: ['2@forgets'], wait: '@forgets' }) + part(label(0, 612, 'On his bill: $50', t.at(10, -34), { left: 280, from: [306, 592] }), { on: 4, now: ['4@fifty'], wait: '@fifty' });
    s += keep(k.tick(702, 332) + text(728, 340.2, 'The binder is right', { s: bold + ';fill:' + GREEN }), { on: 5, wait: '@right' }) + keep(k.xmark(702, 566) + text(728, 574.2, 'The note is wrong', { s: bold + ';fill:' + BAD }), { on: 5, wait: '@note' });
    return { s: s, go: { 2: put } };
  };

  // steps 6 and 7: the page above, the note below, the list of the binder at the right
  var PX = 680, PW = 244, LX = 950, LW = 240, LY = function (i) { return 206 + i * 44; };
  function list(o, d) { return keep(k.paper(LX, 112, LW, 216, 'List of pages', PAGE) + ['11', '12', '13'].map(function (q, i) { return i === 1 && d ? '' : text(LX + 24, LY(i) + 8.2, 'Page ' + q); }).join('') + text(LX + LW - 24, LY(0) + 8.2, '4 Feb', { a: 'end' }) + text(LX + LW - 24, LY(2) + 8.2, '9 Jan', { a: 'end' }), o); }

  S[6] = function () {
    var s = '';
    s += t.lobby({ on: 1, wait: 0 }) + t.desk({ on: 1, wait: 0 }, { box: { m: 4 } }) + t.man(-60, -16, k.CAST.Leo, { on: 1, now: ['1@leo', '5@leo'], wait: 0 }) + part(label(0, 612, 'Leo', t.at(-60, -16), { left: 96 }), { on: 1, now: ['1@leo', '5@leo'], wait: 0 });
    s += keep(k.paper(PX, 112, PW, 192, '', PAGE) + '<path class="rule" d="M' + (PX + 26) + ',173 H' + (PX + PW - 26) + '"/>', { on: 1, wait: 0 }) + keep(text(PX + 26, 155, 'Page 12', B), { on: 1, off: 2, wait: 0 }) + keep(t.ln(PX, 206, PW, 'Extra bed', '$50'), { on: 1, wait: 0 }) + t.hl(PX, 262, PW, 'Date', '1 March', { on: 2, now: ['2@date'], wait: '@date' }) + part('<rect class="hl" x="' + (PX + 14) + '" y="122" width="116" height="46" rx="8"/>' + text(PX + 26, 155, 'Page 12', B), { on: 2, now: ['2@number'], cls: 'keep', wait: 0 });
    s += keep(k.paper(PX, 364, PW, 224, 'Note', NOTE), { on: 1, wait: '@notes' }) + keep(t.ln(PX, 458, PW, 'Extra bed', '$50'), { on: 1, wait: '@notes' }) + t.hl(PX, 504, PW, 'Page', '12', { on: 3, now: ['3@number'], wait: '@number' }) + t.hl(PX, 550, PW, 'Date', '1 March', { on: 3, now: ['3@date'], wait: '@date' });
    s += list({ on: 4, wait: '@list' }, 1) + t.hl(LX, LY(1), LW, 'Page 12', '1 Mar', { on: 4, now: ['4@dates', '5@date'], wait: '@list' });
    s += t.lab(LX, 384, 'First page of binder', { on: 4, now: ['4@first'], wait: '@list' }) + t.lab(LX, 440, 'Leo adds each date', { on: 5, now: ['5@writes'], wait: '@writes' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', out = function (mv) { var a = L(6, '@throws', 0); k.fly('n7', mv, [[0, [890, 470], 0], [a, [890, 470], 0], [a + 150, [890, 470], 1, IO], [a + 700, [1070, 420], 1, IO], [a + 1100, [1070, 490], 0]]); };
    s += t.lobby({ on: 1, wait: 0 }) + t.desk({ on: 1, now: ['3@receptionist', '4@she', '6@she', '7@she'], wait: 0 }, { box: { m: 4 } }) + t.man(-60, -16, k.CAST.Leo, { on: 1, off: 2, now: ['1@leo'], wait: 0 }) + part(label(0, 612, 'Leo', t.at(-60, -16), { left: 96 }), { on: 1, off: 2, now: ['1@leo'], wait: 0 }) + t.guest({ on: 2, now: ['2@guest'], wait: 0 }) + part(label(0, 612, BED, t.at(10, -34), { left: 280, from: [306, 592] }), { on: 2, off: '6@sixty', now: ['2@price'], wait: '@price' }) + part(label(0, 612, '“Sixty dollars.”', t.at(30, 6), { left: 370, from: [396, 592] }), { on: 6, now: ['6@sixty'], wait: '@sixty' });
    s += keep(k.paper(PX, 112, PW, 192, 'Page 12', PAGE) + text(PX + 24, 270.2, 'Date'), { on: 1, wait: 0 }) + keep(text(PX + 24, 214.2, 'Extra bed') + text(PX + PW - 24, 214.2, '$50', { a: 'end', s: bold }), { on: 0, cls: 'keep plain', off: '1@sixty', wait: 0 }) + keep(text(PX + PW - 24, 270.2, '1 March', { a: 'end', s: bold }), { on: 0, cls: 'keep plain', off: '1@puts', wait: 0 }) + part(k.hi(PX + 10, 206, PW - 20) + text(PX + 24, 214.2, 'Extra bed') + text(PX + PW - 24, 214.2, '$60', { a: 'end', s: bold }), { on: 1, now: ['1@sixty', '6@reads'], cls: 'keep', wait: '@sixty' }) + keep(text(PX + PW - 24, 270.2, '1 June', { a: 'end', s: bold }), { on: 1, wait: '@puts' });
    s += keep(k.paper(PX, 364, PW, 224, 'Note', NOTE), { on: 3, off: '6@throws', wait: '@note' }) + keep(t.ln(PX, 458, PW, 'Extra bed', '$50'), { on: 3, off: '6@throws', wait: '@note' }) + t.hl(PX, 504, PW, 'Page', '12', { on: 3, off: '6@throws', now: ['3@page'], wait: '@note' }) + t.hl(PX, 550, PW, 'Date', '1 March', { on: 3, off: '6@throws', now: ['3@march', '5@dates'], wait: '@note' });
    s += keep(k.paper(PX, 364, PW, 224, 'New note', NOTE) + t.ln(PX, 458, PW, 'Extra bed', '$60') + t.ln(PX, 504, PW, 'Page', '12'), { on: 7, wait: '@writes' }) + t.hl(PX, 550, PW, 'Date', '1 June', { on: 7, now: ['7@date'], wait: '@writes' });
    s += list({ on: 1, wait: 0 }, 1) + keep(t.ln(LX, LY(1), LW, 'Page 12', '1 Mar'), { on: 0, cls: 'keep plain', off: '1@puts', wait: 0 }) + t.hl(LX, LY(1), LW, 'Page 12', '1 June', { on: 1, now: ['4@june', '5@dates'], wait: '@puts' });
    s += t.lab(LX, 384, 'The note is old', { on: 5, now: ['5@old'], wait: '@different' }) + part(k.halo(1070, 566, 40, 20) + k.draw('PaperBin', 1070, 566, 1.8, { full: 0 }), { on: 6, now: ['6@throws'], wait: 0 }) + t.fly3('n7', 'Note', 2.2, { on: 6, off: 7, wait: 0 });
    return { s: s, go: { 6: out } };
  };

  // step 8: a note for staff only
  S[8] = function () {
    var s = '', X = 690, W = 500, chip = function (y, q, c, o) { var w = k.tw(q) + 34; return part('<rect class="hl" x="' + (X + W - 24 - w - 5) + '" y="' + (y + 7) + '" width="' + (w + 10) + '" height="46" rx="11"/><rect x="' + (X + W - 24 - w) + '" y="' + (y + 12) + '" width="' + w + '" height="36" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.8"/>' + text(X + W - 24 - w / 2, y + 38.2, q, { a: 'middle', s: bold + ';fill:' + c }), Object.assign({ cls: 'keep' }, o)); };
    s += t.lobby({ on: 1, wait: 0 }) + t.desk({ on: 1, off: '3@new', now: ['1@box'], wait: 0 }, { box: { m: 4 } }) + t.desk({ on: 3, now: ['3@receptionist', '6@receptionist'], wait: '@new' }, { who: t.NEW, box: { m: 4 } }) + t.guest({ on: 3, now: ['3@guest', '4@guest'], wait: '@guest' });
    s += part(label(0, 612, 'New receptionist', t.at(30, 6), { left: 396, from: [416, 592] }), { on: 3, now: ['3@new'], wait: '@new' }) + t.tag('“A free bed, please!”', 10, -34, 96, { on: 4, off: 5, now: ['4@complains'], wait: '@complains' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="106" width="' + (W + 12) + '" height="172" rx="16"/>' + k.paper(X, 112, W, 160, 'Note', NOTE), { on: 1, now: ['1@note', '2@says', '3@note'], cls: 'keep', wait: '@note' }) + keep(text(X + 26, 208, 'After a complaint:'), { on: 2, wait: '@complaint' }) + keep(text(X + 26, 242, 'staff can give the extra bed for free', B), { on: 2, wait: '@staff' });
    s += keep(k.paper(X, 332, W, 126, 'Note', NOTE) + t.ln(X, 428, W, 'Extra bed', '$60'), { on: 1, wait: 0 });
    s += chip(112, 'Staff', BAD, { on: 5, now: ['5@staff'], wait: '@staff' }) + chip(332, 'Guest', GREEN, { on: 5, now: ['5@guest'], wait: '@guest' });
    s += keep(k.tick(X + 12, 514) + text(X + 40, 522.2, 'Guest: read it aloud'), { on: 6, wait: '@reads' }) + keep(k.xmark(X + 12, 562) + text(X + 40, 570.2, 'Staff: never to a guest'), { on: 6, wait: '@reads+400' });
    return { s: s };
  };
})();
