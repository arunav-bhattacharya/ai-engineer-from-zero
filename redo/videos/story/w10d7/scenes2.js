/* Steps 10 to 18: the call that hangs, the quiet defaults, the settings, the false claim, the key of a payment, the approval, the four moves, the minute, the end. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, MIA = t.MIA;

  // step 10: ten minutes, and two more times
  S[10] = function () {
    var s = '', X = 376, u = 262, y = 250, bar = function (i, c, op) { return k.part('<rect class="hl" x="' + (X + i * u - 5) + '" y="' + (y - 29) + '" width="' + (u + 2) + '" height="58" rx="12"/><rect x="' + (X + i * u) + '" y="' + (y - 24) + '" width="' + (u - 8) + '" height="48" rx="8" fill="' + c + '" stroke="' + RED + '" stroke-width="1.4"/>', t.KP(op)); };
    s += t.person(MIA, 190, 430, 1.9, o(0, 0, ['2@mia']), { pose: 'phone' }, 'Mia waits') + t.paper(350, 112, 834, 276, 'One model call', NAVY, o(0));
    s += k.part('<rect x="' + X + '" y="' + (y - 24) + '" width="' + (3 * u - 8) + '" height="48" rx="8" fill="#F2F1EE"/>', t.KP(o(0)));
    s += bar(0, '#F4E2DD', o(2, '@hangs', ['2@hangs', '5@limit'])) + t.txt(X + u / 2 - 4, y + 8, 'no answer', o(2, '@hangs'), { a: 'middle' }) + t.txt(X + u / 2, 318, '600 seconds', o(5, '@seconds'), { a: 'middle', s: t.bold }) + t.txt(X + u / 2, 350, '10 minutes', o(5, '@ten'), { a: 'middle' });
    s += [1, 2].map(function (i) { var w = L(6, '@two') + i * 260; return bar(i, '#FBF3F0', o(6, w, ['6@times'])) + t.txt(X + i * u + u / 2 - 4, y + 8, 'try ' + (i + 1), o(6, w), { a: 'middle' }) + t.txt(X + i * u + u / 2, 318, '600 seconds', o(6, w), { a: 'middle', s: t.bold }); }).join('');
    s += t.tag('How long?', 1080, 155, o(3, '@long', ['3@long'])) + t.card(350, 436, 400, ['Client library', 'has a default for this'], o(4, '@default', ['4@libraries', '4@default'])) + t.card(784, 436, 400, ['Your team', 'chose none of these values'], o(7, '@nobody', ['7@nobody']), RED) + t.note(350, 596, 'Printed by two client libraries: 2 retries, 600 seconds', o(5, '@seconds'));
    return { s: s };
  };

  // step 11: three quiet defaults
  S[11] = function () {
    var s = '', X = 96, W = 1088, y = [250, 354, 458], R = [['A tool for agents', 'starts at once', 'before the safety check ends', 2, '@agent', '@safety'], ['A tool for traces', 'keeps the prompts', 'with private data in them', 3, '@tracing', '@private'], ['A tool for budgets', 'needs its database', 'no database, no limit', 4, '@budget', '@limit']];
    s += t.paper(X, 116, W, 400, '', NAVY, o(0, 0, ['1@defaults'])) + t.txt(X + 26, 159, 'Tool', o(0), B) + t.txt(X + 330, 159, 'Its default', o(0), B) + t.txt(X + 680, 159, 'What goes wrong', o(0), B);
    s += R.map(function (r, i) { return t.txt(X + 26, y[i], r[0], o(0)) + k.part('<rect class="hl" x="' + (X + 316) + '" y="' + (y[i] - 34) + '" width="330" height="54" rx="10"/>' + k.text(X + 330, y[i], r[1], B), t.KP(o(r[3], r[4], [r[3]]))) + t.no(X + 694, y[i] - 8, o(r[3], r[5])) + t.txt(X + 720, y[i], r[2], o(r[3], r[5])); }).join('');
    s += t.tag('Quiet: no error, no message', 640, 570, o(1, '@quiet', ['1@quiet']));
    return { s: s };
  };

  // step 12: the settings, and one measure
  S[12] = function () {
    var s = '', X = 96, W = 520, Y = 664;
    s += t.paper(X, 116, W, 330, 'Our settings', NAVY, o(0, 0, ['1@settings'])) + [['Model call: wait', '30 seconds', 2, '@thirty'], ['Hidden retries', '0', 2, '@retries'], ['Private data in traces', 'masked', 1, '@down'], ['Agent starts', 'after the check', 1, '@down']].map(function (q, i) { return t.txt(X + 26, 220 + i * 60, q[0], o(0)) + t.txt(X + W - 26, 220 + i * 60, q[1], o(q[2], i === 3 ? L(1, '@down') + 300 : q[3]), { a: 'end', s: t.bold }); }).join('');
    s += t.paper(Y, 116, W, 330, 'Measure a default first', GREEN, o(3, 0, ['3@measure'])) + t.paper(Y, 116, W, 330, 'Go through each layer', '#5E9698', o(0, 0, ['1@layer'], 3)) + ['Model call', 'Traces', 'Agent start'].map(function (q, i) { return t.chip(Y + 24, 200 + i * 76, W - 48, q, 'q', o(0, 0, i ? [] : ['2@model'], 3), { h: 60, mid: 1 }); }).join('') + t.chip(Y + 24, 200, W - 48, 'Warning: long prompts get cut', 'bad', o(4, '@warning', ['4@warning']), { h: 54 }) + t.txt(Y + 26, 312, 'Our prompt: 45,037 tokens', o(5, '@prompt'), B) + k.part('<rect x="' + (Y + 26) + '" y="336" width="' + (W - 52) + '" height="28" rx="7" fill="#93AB90"/>', t.KP(o(5, '@tokens'))) + t.txt(Y + 26, 410, 'It was not cut', o(5, '@cut'), B) + t.ok(Y + 206, 402, o(5, '@cut'));
    s += t.tag('Not written down = not your choice', 640, 520, o(6, '@default', ['6@never', '6@choice'])) + t.note(Y, 596, 'Real test on our computer, one local model', o(5, '@prompt'));
    return { s: s };
  };

  // step 13: the twenty runs again
  S[13] = function () {
    var s = '', X = 96, g = 54, N = function (a, b, op) { return k.part('<path d="M' + (X + a * g) + ',256 v14 H' + (X + b * g - 12) + ' v-14" fill="none" stroke="#8793AC" stroke-width="2" stroke-linejoin="round"/>', t.KP(op)); };
    s += t.txt(X, 150, 'The false email, 20 times', o(0), B) + t.cells(X + 21, 212, 20, 20, function () { return 'off'; }, { on: 0, off: '2@unknown', step: 0 }, 42, g) + t.cells(X + 21, 212, 20, 20, function (i) { return i < 14 ? 'bad' : 'off'; }, { on: 2, off: '3@something', wait: '@unknown', step: 0 }, 42, g) + t.cells(X + 21, 212, 20, 20, function (i) { return i < 14 ? 'bad' : i < 17 ? 'blue' : 'off'; }, { on: 3, wait: '@something', step: 0 }, 42, g);
    s += N(0, 14, o(2, '@fourteen')) + t.tag('14: an unknown payee', X + 7 * g - 6, 300, o(2, '@fourteen', ['2@fourteen'])) + N(14, 17, o(3, '@three')) + t.tag('3: something else', X + 15.5 * g - 6, 300, o(3, '@three', ['3@three']));
    s += t.net(190, 456, .82, 'm13', o(0, 0, ['4@it']), 'Model') + t.msg(330, 408, ['I paid your bill.'], o(4, '@paid', ['4@paid']), { fill: '#F4E2DD' }) + t.txt(330, 500, 'No tool call', o(4, '@called'), B) + t.no(490, 492, o(4, '@called')) + t.ar('M546,432 H668', [680, 432], o(5, '@check'));
    s += t.card(330, 410, 270, ['The false email', 'an unknown payee'], o(0, 0, ['1@email'], '4@paid'), RED) + t.win(692, 372, 300, 150, 'Claim check', 'code', o(4, '@called', ['5@check'])) + t.txt(716, 472, 'paid, but no call?', o(4, L(4, '@called') + 400), B) + t.tag('Caught', 1090, 446, o(5, '@caught', ['5@caught'])) + t.note(X, 612, 'Real runs on our computer; the words of the reply are an example', o(4, '@paid'));
    return { s: s };
  };

  // step 14: a key, and the amount left
  S[14] = function () {
    var s = '', X = 96, W = 1088, y = [226, 326, 426], R = [['A payment', 'key 42', 'scheduled $120.00', 'a', 3, '@key', L(3, '@key') + 500, '3@payment'], ['After a timeout', 'key 42', 'repeat, no new payment', 'sum', 4, '@timeout', '@not', '4@same#2'], ['A new request', 'key 43', 'refused: $0.00 left', 'bad', 5, '@new', L(6, '@nothing'), '5@new']];
    s += t.txt(X, 142, 'The model only proposes', o(0), B) + t.tag('Your code decides', 520, 134, o(1, '@code', ['1@code', '1@decides'])) + t.paper(X, 180, W, 340, '', NAVY, o(0, 0, ['2@protection']));
    s += t.txt(X + 26, 223, 'Call', o(0), B) + t.txt(X + 330, 223, 'Its key', o(0), B) + t.txt(X + 620, 223, 'What the tool does', o(0), B);
    s += R.map(function (r, i) { var yy = y[i] + 38, on2 = i === 2 ? 6 : r[4]; return t.txt(X + 26, yy + 32, r[0], o(r[4], r[5])) + t.chip(X + 330, yy, 150, r[1], 'q', o(r[4], r[5], [r[7]]), { mid: 1, h: 48 }) + t.chip(X + 620, yy, 440, r[2], r[3], o(on2, r[6], i === 2 ? ['6@refuses'] : i ? ['4@pay'] : []), { h: 48 }); }).join('');
    s += t.ltag('Amount left: $120', X, 566, o(3, 0, [], '5@amount')) + t.ltag('Amount left: $0', X, 566, o(5, '@amount', ['5@left', '6@nothing'])) + t.note(X, 624, 'Real output of the lab, shortened', o(3, '@key'));
    return { s: s };
  };

  // step 15: one exact request, one yes
  S[15] = function () {
    var s = '', X = 330, W = 420, Y = 790;
    s += t.person(MIA, 190, 370, 1.9, o(0, 0, ['2@person']), { pose: 'phone' }, 'Mia') + t.paper(X, 116, W, 256, 'Pay this bill?', NAVY, o(0, 0, ['1@approval', '2@request'])) + t.row(X, 216, W, 'Payee', 'ELECTRIC-CO', o(0)) + t.row(X, 262, W, 'Amount', '$120.00', o(0));
    s += k.part('<rect class="btn" x="' + (X + 24) + '" y="298" width="176" height="50" rx="9"/>' + k.text(X + 112, 331, 'No', { a: 'middle' }), t.KP(o(0))) + k.part('<rect class="btn yes" x="' + (X + 220) + '" y="298" width="176" height="50" rx="9"/>' + k.text(X + 308, 331, 'Yes', { a: 'middle', c: 'yt' }), t.KP(o(0, 0, ['2@yes'])));
    s += t.card(Y, 128, 394, ['Yes', 'only for this exact request'], o(2, '@yes', ['2@exact']), GREEN) + t.card(Y, 258, 394, ['Silence', 'means no'], o(2, '@silence', ['2@silence', '2@no']), RED);
    s += t.net(420, 500, .72, 'm15', o(0, 0, ['3@model']), 'The model proposes') + t.ar('M500,496 H586', [598, 496], o(3, '@proposes')) + t.gate(638, 496, 140, o(3, '@proposes', []), 0) + t.ar('M678,496 H764', [776, 496], o(4, '@code'), GREEN) + t.win(788, 426, 300, 140, 'The code pays', 'code', o(4, '@code', ['4@code', '4@pays'])) + t.ok(816, 520, o(4, '@pays')) + t.txt(844, 528, 'ELECTRIC-CO', o(4, '@pays'));
    return { s: s };
  };

  // step 16: the interview
  S[16] = function () {
    var s = '', M = [['1. The honest idea', 'You cannot stop every trick,', 'so limit what a fooled model can do', 4, '@idea', NAVY], ['2. The layers', 'Mask, checks, router, gate:', 'in the order of a request', 5, '@layers', '#5E9698'], ['3. One number', '14 of 20 runs', 'from your own lab', 6, '@number', '#84749B'], ['4. The limit', 'The gate stops only what it checks', '', 7, '@limit', RED]];
    var ASK = { top: '#6F7F8F', topD: '#5A6875', hair: '#3A2C26', cut: 'bob', wears: 'blazer', pants: '#3F4B66', pantsD: '#323D56' };
    s += t.person(ASK, 180, 480, 1.9, o(0, 0, ['1@somebody']), {}, 'Interview') + t.msg(80, 128, ['How do you stop', 'prompt injection?'], o(1, '@how', ['1@injection']), { fill: '#DCE5F4' }) + t.tag('2 minutes', 180, 580, o(2, '@two', ['2@two']));
    s += t.paper(350, 116, 834, 488, 'The answer: the story of Mia', NAVY, o(0, 0, ['3@story', '3@four']));
    s += M.map(function (q, i) { var y = 200 + i * 98, e = i === 3; return k.part('<rect class="hl" x="362" y="' + (y - 6) + '" width="810" height="88" rx="10"/><rect x="376" y="' + (y + 4) + '" width="5" height="68" rx="2.5" fill="' + q[5] + '"/>', t.KP(o(0, 0, [q[3]].concat(e ? [8] : [])))) + t.txt(400, y + 46, q[0], o(q[3], q[4]), B) + t.txt(680, y + (e ? 46 : 32), q[1], o(e ? 8 : q[3], e ? '@gate' : L(q[3], q[4]) + 300)) + (e ? '' : t.txt(680, y + 62, q[2], o(q[3], L(q[3], q[4]) + 600))); }).join('');
    return { s: s };
  };

  // step 17: the time of the answer
  S[17] = function () {
    var s = '', X = 96, W = 1088, u = W / 120, P = ['idea', 'layers', 'number', 'limit'];
    s += t.txt(X, 160, 'Time for the answer: two minutes', o(0), B) + k.part('<rect x="' + X + '" y="184" width="' + W + '" height="64" rx="10" fill="#EEF0F4"/>', t.KP(o(0))) + k.part('<rect class="hl" x="' + (X - 6) + '" y="178" width="' + (61 * u + 12) + '" height="76" rx="13"/><rect x="' + X + '" y="184" width="' + 61 * u + '" height="64" rx="10" fill="' + NAVY + '"/><text x="' + (X + 24) + '" y="224" style="fill:#fff;font-weight:650">Example answer: 181 words, 61 seconds</text>', t.KP(o(1, '@minute', ['1@minute'])));
    s += t.txt(X + W, 284, '120 s', o(0), { a: 'end' }) + t.txt(X + 61 * u, 284, '61 s', o(1, '@minute'), { a: 'middle' }) + t.tag('No more words', X + 90 * u, 216, o(2, '@words', ['2@words']));
    s += t.person(MIA, 180, 500, 1.6, o(0, 0, ['3@practise']), {}, 'Mia') + t.card(300, 340, 884, ['Practise it aloud', 'and measure the time'], o(3, '@aloud', ['3@aloud', '3@measure']), GREEN);
    s += P.map(function (p, i) { return t.chip(300 + i * 224, 484, 212, ['1. The idea', '2. The layers', '3. One number', '4. The limit'][i], ['q', 'a', 'sum', 'bad'][i], o(4, '@' + p, ['4@' + p]), { h: 60 }); }).join('') + t.note(300, 606, 'Read by the voice of a computer', o(1, '@minute'));
    return { s: s };
  };

  // step 18: the way, the rules, the lab
  S[18] = function () {
    var s = '';
    s += t.card(96, 150, 240, ['Email', 'has a false payee'], o(0), RED) + t.ar('M346,196 H386', [398, 196], o(0)) + t.net(480, 190, .8, 'm18', o(0, 0, ['1@model', '3@model']), 'Model') + t.ar('M560,196 H616', [628, 196], o(0)) + t.gate(668, 196, 150, o(0, 0, ['1@stops', '2@check', '3@code']), 0) + t.ar('M708,196 H872', [884, 196], o(0), NAVY, { dash: 1 }) + t.cut(790, 196, o(1, '@stops')) + t.win(896, 126, 288, 140, 'Bank account', 'data', o(0, 0, ['3@money']), '#F6EBE7') + t.txt(920, 222, 'The money', o(0), B) + t.tag('A check in code', 668, 310, o(2, '@check', ['2@check']));
    s += t.paper(96, 350, 1088, 190, 'Keep these four', NAVY, o(3, 0)) + [['A check in code between model and money', 3, '@put'], ['Two gates: new faults, old faults', 4, '@two'], ['Write down each default', 5, '@write'], ['Test all layers together', 6, '@together']].map(function (q, i) { var x = i % 2 ? 730 : 136, yy = 450 + (i > 1 ? 54 : 0); return t.ok(x, yy - 8, o(q[1], q[2])) + t.txt(x + 28, yy, q[0], o(q[1], q[2]), B); }).join('');
    s += t.tag('Your lab', 156, 590, o(7, '@lab', ['7@lab'])) + t.ltag('Write the layers in one file', 240, 590, o(8, '@write', ['8@write'])) + t.ltag('Send the false email through', 620, 590, o(8, '@send', ['8@send']));
    return { s: s };
  };
})();
