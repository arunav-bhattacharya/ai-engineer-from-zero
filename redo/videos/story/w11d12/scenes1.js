/* Steps 2 to 4, 11, 14 and 15: the test calls, the kitchen (one time), the rules measured, the questions, dos and don'ts. */
(function () {
  var k = KIT, S = k.S, t = k.w3, h = k.w6, u = k.o12, w = k.work, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, draw = k.draw, TEAL = '#5E9698', X = 96, W = 1088, BAD = 'font-weight:650;fill:#8E4636', OKK = 'font-weight:650;fill:#4C7A57';
  var P0 = function (x, y) { return { x: x, y: y, z: 0, rx: -10, ry: 0 }; };

  S[2] = function () {
    k.dir = 'bill-app'; var T4 = k.when(4, '@plays', 0) - 700;
    var s = w.who('Kate', 176, 240, 1.5, { on: 0, now: ['1@kate'] });
    s += u.duo(300, 108, 430, 'The voice agent', 'It pays bills by phone', { on: 1, now: ['1@agent'], wait: '@agent' }, NAVY) + u.duo(754, 108, 430, '48 payment requests', 'Spoken by six computer voices', { on: 2, now: ['2@requests'], wait: '@eight' }, TEAL, { on: 2, wait: '@spoken' });
    s += [['Quiet room', '@quiet'], ['Phone line', '@phone'], ['Loud street', '@loud']].map(function (q, i) { return t.box(300 + i * 298, 256, 288, ['chat', 'serve', 'web'][i], q[0], { on: 3, now: ['3' + q[1]], wait: q[1] }); }).join('');
    s += w.term(X, 356, W, 58 + 5 * 35, 'Terminal of Kate: 48 calls on each line', { on: 4, now: [], wait: 0 }) + w.typ('t2', X + 12, 424, W - 24, '$ uv run python voice_errors.py', { on: 4, now: ['4@plays'], wait: 0 }, T4, 46) + [['line          paid right  paid wrong  no clear number', { on: 5, now: ['5@these'], wait: '@these' }], ['quiet room            37           2                9', { on: 5, now: ['5@wrong'], wait: '@six' }, 1], ['phone line            30           1               17', { on: 5, now: ['5@wrong'], wait: '@six' }, 1], ['loud street           24           3               21', { on: 5, now: ['5@wrong'], wait: '@six' }, 1]].map(function (q, i) { return w.cmd(X + 12, 459 + i * 35, W - 24, q[2] ? '<tspan fill="#FFA39A">' + q[0] + '</tspan>' : q[0], q[1], q[2]); }).join('');
    s += t.tag('The texts are in a file', 640, 618, { on: 4, off: 5, now: ['4@file'], wait: '@texts' }) + t.tag('6 wrong payments, and no error message', 640, 618, { on: 6, now: ['6@error'], wait: '@error' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[3] = function () {
    var s = '', PX = 776, PW = 408;
    s += h.kitchen(h.KIT, { on: 0 }, { room: ['1@kitchen'], rosa: ['2@rosa', '4@she'], cook: ['4@cook'], noteOn: { on: 2, wait: '@writes' } }, { on: 4, wait: '@yes' });
    s += h.who(1100, 612, 1.7, { top: '#F1EEE8', topD: '#C9CEDA', hair: '#6B4A35', pose: 'phone', flip: 1, wears: 'shirt' }, { on: 1, now: ['1@waiter', '3@waiter', '4@says'], wait: '@waiter' }) + t.tag('Waiter, in the garden', 910, 626, { on: 1, now: ['1@waiter', '1@garden'], wait: '@waiter' }) + part(k.draw('FarmTree', 910, 596, 1), { on: 1, wait: '@garden', now: [] }) + t.tag('Loud kitchen', 560, 140, { on: 1, off: 4, now: ['1@loud'], wait: '@loud' }) + h.bub(PX + 40, 384, 330, ['Table nine.'], 'r', h.USER, { on: 3, off: 4, now: ['3@nine'], wait: '@said' });
    var ro = h.at(h.KIT, -64, 12), co = h.at(h.KIT, 20, 30); s += h.tag(170, 132, 'Rosa', { on: 0, now: ['2@rosa', '4@she'] }, { to: [ro[0] - 14, ro[1] - 96] }) + h.tag(610, 592, 'Cook', { on: 0, now: ['4@cook'] }, { to: [co[0] + 12, co[1] - 44] });
    s += t.paper(PX, 112, PW, 170, 'Note', '#C07F6E', { on: 2, now: ['2@writes'], wait: '@writes' }) + t.row(PX, 212, PW, 'Soups', '2', { on: 2, now: ['2@soups'], wait: '@two' }) + t.row(PX, 258, PW, 'Table', '', { on: 2, now: ['2@table', '3@table'], wait: '@table' }) + t.txt(PX + PW - 24, 258, '5', { on: 2, off: '4@nine', wait: '@five' }, { a: 'end', s: BAD }) + t.txt(PX + PW - 24, 258, '9', { on: 4, wait: '@nine' }, { a: 'end', s: OKK });
    s += t.tag('Table 5 is a real table', 980, 318, { on: 3, off: 4, now: ['3@real'], wait: '@real' }) + h.bub(PX, 304, PW, ['Two soups, table five?'], 'l', h.BOT, { on: 4, off: '4@cook', now: ['4@reads'], wait: '@reads' }) + h.bub(PX + 40, 384, 330, ['No, table nine.'], 'r', h.USER, { on: 4, off: '4@cook', now: ['4@no'], wait: '@no' }) + h.bub(PX, 304, PW, ['Two soups, table nine?'], 'l', h.BOT, { on: 4, now: [], wait: '@cook' }) + h.bub(PX + 40, 384, 330, ['Yes.'], 'r', h.USER, { on: 4, now: [], wait: '@yes' });
    return { s: s };
  };

  S[4] = function () {
    var s = t.txt(236, 136, 'The kitchen', { on: 0 }, B) + t.txt(746, 136, 'The voice agent', { on: 0 }, B), note = function (y) { return '<rect x="136" y="' + (y - 26) + '" width="48" height="54" rx="5" fill="#fff" stroke="#8FA0BE" stroke-width="1.8"/><path d="M145,' + (y - 12) + ' h30 M145,' + y + ' h30 M145,' + (y + 12) + ' h18" stroke="#C07F6E" stroke-width="3.2" stroke-linecap="round"/>'; };
    [['The note', 'The text that the agent writes', 'doc', 1, '@note', '@text', note(204)], ['The cook', 'The code that pays', 'code', 1, '@cook', '@code', k.ink.portrait(160, 339, .8, 'work', 1, {})], ['Rosa reads the note back', 'It reads amount and bill back', 'chat', 2, '@rosa', '@agent', k.ink.portrait(160, 443, .8, 'Rosa', 1, {})]].forEach(function (q, i) {
      var y = 204 + i * 104; s += part(q[6], KP({ on: q[3], wait: q[4] })) + part('<rect class="hl" x="222" y="' + (y - 28) + '" width="320" height="56" rx="10"/>' + text(236, y + 8, q[0]), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + t.right(556, 676, y, { on: q[3], wait: q[5] }) + t.box(696, y, 460, q[2], q[1], { on: q[3], now: [q[3] + q[5]], wait: q[5] });
    });
    s += u.duo(X, 504, 520, 'Rosa', 'She hears doubt, and she asks again', { on: 3, now: ['3@rosa'], wait: '@rosa' }, GREEN, { on: 3, wait: '@doubt' }) + u.duo(X + 568, 504, 520, 'Your agent', 'It has only text: it needs a rule', { on: 4, now: ['4@text', '4@rule'], wait: '@agent' }, NAVY, { on: 4, wait: '@text' });
    return { s: s, dy: 0 };
  };

  S[11] = function () {
    var s = '', R = [['Pay at once', 91, 6, 47, 2, '@pay'], ['Check the records', 91, 0, 53, 3, '@check'], ['Check and read back', 126, 0, 18, 4, '@check']], X0 = 372, U = 5.6, Y = function (i) { return 382 + i * 62; }, seg = function (i, j) { var r = R[i], a = j === 0 ? 0 : j === 1 ? r[1] : r[1] + r[2]; return P0(X0 + (a + r[1 + j] / 2) * U, Y(i)); };
    k.dir = 'bill-app'; s += u.shell(X, 104, W, 5, 'Terminal of Kate: 144 calls with each rule', [['$ uv run python voice_errors.py', { on: 1, now: [], wait: 0 }], ['policy                 paid right  paid wrong  to a person', { on: 1, now: ['1@runs'], wait: '@runs' }], ['pay what you heard             91           6           47', { on: 2, now: ['2@pay'], wait: '@pay' }], ['check the records              91           0           53', { on: 3, now: ['3@check'], wait: '@check' }], ['check and read back           126           0           18', { on: 4, now: ['4@check'], wait: '@check' }]], { on: 1, wait: 0 });
    s += R.map(function (r, i) { return t.txt(X, Y(i) + 8, r[0], { on: r[4], wait: r[5] }, B); }).join('') + v.scene(R.map(function (r, i) { return v.solid('e1a' + i, String(r[1]), r[1] * U, 52, 'mint', { d: 32, r: 10, fs: 25 }) + (r[2] ? v.solid('e1b' + i, '', r[2] * U, 52, 'clay', { d: 32, r: 6 }) : '') + v.solid('e1c' + i, String(r[3]), r[3] * U, 52, 'slate', { d: 32, r: 10, fs: 25 }); }).join(''), { on: 1 }, 'e1cam', [2600, '50% 60%']);
    s += t.tag('paid right', X0 + 200, 560, { on: 2, now: ['2@right', '4@right'], wait: '@right' }) + t.tag('6 paid wrong', X0 + 420, 560, { on: 2, off: 3, now: ['2@wrong'], wait: '@wrong' }) + t.tag('0 paid wrong', X0 + 420, 560, { on: 3, now: ['3@none', '4@none'], wait: '@none' }) + t.tag('to a person', X0 + 690, 560, { on: 2, now: ['3@person'], wait: '@others' });
    s += t.tag('The price: 2 or 3 turns, and not 1', 640, 612, { on: 5, now: ['5@price', '5@turns'], wait: '@price' });
    var th = [], ac = {}; R.forEach(function (r, i) { ['a', 'b', 'c'].forEach(function (q, j) { if (j === 1 && !r[2]) return; th.push(['e1' + q + i, u.up(r[4], seg(i, j))]); var f = ac[r[4]]; ac[r[4]] = function () { if (f) f(); v.move('e1' + q + i, true, v.slide(seg(i, j), u.T(r[4], r[5], j * 260), 620, -160)); }; }); });
    return { s: s, dy: 0, go: u.stage(th, ac, 5) };
  };

  S[16] = function () {
    return { s: u.qa([['Can the caller see a screen?', 'A phone or a laptop', 'A normal page', 'Safer and faster', 2, '@screen', 2, '@page'], ['Must they give a long number?', 'For example a card number', 'Let them press the keys', 'No speech model hears it', 3, '@number', 3, '@press'], ['Are the hands or eyes busy?', 'Or no screen at all', 'A voice agent', 'First questions, then payments', 4, '@hands', 4, '@helps']]), dy: 6 };
  };
  S[17] = function () {
    return { s: u.dd([['Ask for the long form', '“Dollars and cents”', 2, '@long'], ['Give the words for the yes', '“Yes, that is right”', 3, '@words'], ['Give the call to a person', 'After a few tries', 4, '@person']], [['Let the model write the amount', 'It can say one and send another', 5, '@model'], ['Take a strange word as a yes', 'Not clear means no', 6, '@silence'], ['Keep an old yes', 'A new value needs a new one', 7, '@old']]), dy: 24 };
  };
})();
