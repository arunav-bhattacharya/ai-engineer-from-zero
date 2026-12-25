/* Steps 1 to 9: the long rules, the plan, the three groups of rows, the clerk in the mail room, the run on the Mac, the first loss. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, L = h.L, tok = k.tok;

  S[1] = function () {
    var s = '', X = 210, W = 440, Z = 710, V = 470;
    s += h.fig('Olivia', 130, 330, 1.6, { on: 0, now: ['1@olivia', '3@she', '7@olivia'] }, { pose: 'type' });
    s += h.win(X, 116, W, 300, 'Support bot', 'chat', { on: 0, now: ['1@bot', '2@bot'] }) + h.raw(k.msg(X + 18, 192, ['Turn off autopay for gas.'], {}).s, { on: 0 }) + h.cell(X + 24, 270, 392, 60, 'long rules + message', { on: 2, wait: '@rules' }, '#F6E9E4', h.RED) + h.tag('autopay', X + W / 2, 374, { on: 1, now: ['1@sorts'], wait: '@sorts' });
    s += h.win(Z, 116, V, 300, 'A small model', 'model', { on: 0, now: ['3@model'] }, '#F3EEF6') + h.raw('<g transform="translate(' + (Z + 110) + ' 280)"><g transform="scale(.8)">' + k.net('') + '</g></g>', { on: 0 }) + h.txt(Z + 220, 250, 'knows the labels', { on: 3, wait: '@knows' }, B) + h.txt(Z + 220, 292, 'about 2 minutes', { on: 4, wait: '@two' }) + h.txt(Z + 220, 330, 'on her own Mac', { on: 4, wait: '@own' });
    s += h.frames([[X, 456, W, 62], [Z, 456, V, 62], [X, 552, 970, 60]]) + h.cell(X, 456, W, 62, 'In training: perfect', { on: 6, now: ['6@perfect'], wait: '@perfect' }, '#EAF1E8', GREEN) + h.ok(X + W - 36, 487, { on: 6, wait: '@perfect' }) + h.cell(Z, 456, V, 62, 'The next new message: wrong', { on: 6, now: ['6@fails'], wait: '@fails' }, '#F6E9E4', h.RED) + h.no(Z + V - 32, 487, { on: 6, wait: '@fails' });
    s += h.tag('Learned by heart', Z + 310, 380,  { on: 5, now: ['5@heart'], wait: '@heart' }) + h.card(X, 552, 970, ['How does Olivia know that her trained model really works?'], { on: 7, now: [7, 8], wait: 0 });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 90, W = 520, Z = 700, V = 480, lab = ['late_fee', 'autopay', 'card_update', 'cancel_payment', 'payment_status', 'schedule_payment'];
    s += h.paper(X, 116, W, 420, 'One call today', h.RED, { on: 0, now: ['3@call'] }) + h.txt(X + 26, 214, 'Rules for six labels', { on: 0 }, B) + lab.map(function (t, i) { return part(k.cell ? '' : '', { on: 0 }) + h.mono(X + 26 + (i % 2) * 230, 256 + Math.floor(i / 2) * 40, t, { on: i < 2 ? 1 : 2, wait: i ? (i < 2 ? '@autopay' : L(2, '@rules') + i * 120) : '@late' }); }).join('');
    s += h.tag('110 tokens', X + W - 90, 146, { on: 2, now: ['2@tokens'], wait: '@tokens' }) + h.raw([0, 1, 2].map(function (i) { return h.bar(X + 26, 382 + i * 24, [460, 430, 380][i], '#E3C3B9'); }).join(''), { on: 2, wait: '@take' }) + h.raw('<path class="rule" d="M' + (X + 26) + ',458 H' + (X + W - 26) + '"/>', { on: 0 }) + h.txt(X + 26, 502, 'Turn off autopay for gas.', { on: 0 });
    s += h.tag('With each call', X + W / 2, 582, { on: 3, now: ['3@each'], wait: '@each' });
    s += h.paper(Z, 116, V, 250, 'Her plan', h.PLUM, { on: 0, now: ['4@plan'] }) + h.raw('<g transform="translate(' + (Z + 350) + ' 272)"><g transform="scale(.92)">' + k.net('') + '</g></g>', { on: 0 }) + h.txt(Z + 26, 240, 'six labels', { on: 4, wait: '@labels' }, B) + h.ar([[Z + 150, 232], [Z + 258, 260]], { on: 4, wait: '@into' }) + h.txt(Z + 26, 324, 'a small open model', { on: 4, wait: '@small' });
    s += h.paper(Z, 406, V, 130, 'The new prompt', h.TEAL, { on: 5, now: ['5@prompt'] }) + h.txt(Z + 26, 508, 'Label this bill-pay message.', { on: 5, wait: '@one' }) + h.tag('One line', Z + V / 2, 582, { on: 5, now: ['5@line'], wait: '@line' });
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 470, W = 710, y = [116, 286, 446], n = [192, 48, 48], c = ['#8DA3C4', '#A9B27E', '#C48C7D'], cells = function (yy, m, col) { var q = ''; for (var i = 0; i < m; i++) q += '<rect x="' + (X + 26 + (i % 48) * 13.8) + '" y="' + (yy + Math.floor(i / 48) * 16) + '" width="11" height="12" rx="2" fill="' + col + '"/>'; return q; };
    s += h.net(250, 330, 1.25, 'm3', { on: 0, now: ['1@model'] }, 'Small model, frozen') + h.cell(130, 130, 240, 62, 'Adapter', { on: 1, now: ['1@adapter'], wait: '@adapter' }, '#F3EEF6', h.PLUM, B) + h.ar([[250, 198], [250, 238]], { on: 1, wait: '@top' }) + h.txt(250, 540, 'extra numbers on top', { on: 1, wait: '@extra' }, h.MID);
    [['Training', 'to learn from', 2, '@training'], ['Validation', 'show when to stop', 3, '@stop'], ['Test', 'new wording, score one time', 4, '@test']].forEach(function (q, i) { s += h.box(X, y[i], W, i ? 130 : 146, { on: 0, now: [q[2] + q[3]].concat(i === 2 ? ['5@test'] : []) }) + h.txt(X + 26, y[i] + 40, q[0] + ': ' + n[i] + ' rows', { on: 0 }, B) + h.txt(X + W - 26, y[i] + 40, q[1], { on: q[2], wait: q[3] }, { a: 'end' }) + h.raw(cells(y[i] + 62, n[i], c[i]), { on: q[2], wait: i === 0 ? '@one' : i === 1 ? '@more' : '@last' }); });
    s += h.tag('Keep them out of the training', X + W / 2, 608, { on: 5, now: ['5@keep'], wait: '@keep' });
    return { s: s };
  };

  var X4 = 770, W4 = 410;
  S[4] = function () {
    var s = h.room({ on: 0, now: ['1@olivia', '3@olivia', '4@she'] }, { on: 0, now: ['2@clerk', '5@clerk'] });
    s += h.desk('MailPile', -16, { on: 3, now: ['3@pile'], wait: '@pile' }, { n: 6, c: h.TC[0] }) + h.desk('MailPile', 16, { on: 4, now: ['4@letters'], wait: '@letters' }, { n: 3 });
    s += h.tag('New clerk', 180, 620, { on: 0, now: ['2@clerk', '5@clerk'] }) + h.tag('Olivia', 330, 620, { on: 0, now: ['1@olivia', '3@olivia', '4@she'] }) + h.lead('Six trays', 610, 620, h.at(h.R, 62, 44, 22), { on: 0, now: ['2@trays', '5@tray'] });
    s += h.paper(X4, 116, W4, 190, 'Practice pile', h.TEAL, { on: 3, now: ['3@pile'] }) + [0, 1, 2].map(function (i) { return h.pic('Mail', X4 + 80 + i * 126, 262, 2.6, { on: 3, wait: L(3, '@already') + i * 200 }, { stamp: h.TC[i] }, 8) + h.raw('<rect x="' + (X4 + 50 + i * 126) + '" y="276" width="60" height="12" rx="4" fill="' + h.TC[i] + '"/>', { on: 3, wait: L(3, '@right') + i * 150 }); }).join('');
    s += h.paper(X4, 330, W4, 170, 'Test: letters that he never saw', h.RED, { on: 4, now: ['4@letters'] }) + [0, 1, 2].map(function (i) { return h.pic('Mail', X4 + 80 + i * 126, 478, 2.6, { on: 4, wait: L(4, '@never') + i * 200 }, {}, 8); }).join('');
    s += h.ltag('Clerk = adapter', X4, 550, { on: 5, now: ['5@adapter'], wait: '@adapter' }) + h.ltag('Tray = label', X4 + 226, 550, { on: 5, now: ['5@label'], wait: '@label' });
    return { s: s };
  };

  S[5] = function () {
    var s = '';
    s += h.pic('BigMac', 414, 560, 2.95, { on: 0, now: ['1@laptop', '6@mac'] }, {}, 1) + h.net(320, 340, 1.35, 'm5', { on: 0, now: ['2@model', '4@numbers'] }, 'Frozen model');
    s += h.cell(486, 270, 142, 110, ['Adapter', 'learns'], { on: 5, now: ['5@adapter'], wait: '@adapter' }, '#F3EEF6', h.PLUM, B) + h.ar([[478, 325], [430, 325]], { on: 5, wait: '@learns' });
    s += h.paper(770, 116, 410, 420, 'What must fit', NAVY, { on: 0 }) + [['Numbers', '2 billion', 2, '@two'], ['Size, compressed', '1.7 GB', 3, '@compressed'], ['The model', 'stays frozen', 4, '@frozen'], ['The adapter', 'less than 1%', 5, '@less']].map(function (q, i) { return part('<rect class="hl" x="782" y="' + (195 + i * 74) + '" width="386" height="44" rx="8"/>' + text(1154, 226 + i * 74, q[1], h.END), h.KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + h.txt(796, 226 + i * 74, q[0], { on: 0 }); }).join('');
    s += h.tag('The run fits on a Mac', 975, 590, { on: 6, now: ['6@fits'], wait: '@fits' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X0 = 130, u = 56, y = 440, px = function (b) { return X0 + b * u; };
    s += h.paper(90, 116, 500, 150, 'The full run', h.TEAL, { on: 0, now: ['1@run'] }) + h.txt(116, 230, 'about 2 minutes on our test Mac', { on: 1, wait: '@two' }) + h.fig('Olivia', 1080, 280, 1.75, { on: 0 }, {}, 0) + h.ltag('Your time can be different', 720, 190, { on: 2, now: ['2@time'], wait: '@time' });
    s += h.raw('<path d="M' + X0 + ',' + y + ' H1170" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' + [0, 4, 8, 12, 14, 18].map(function (b) { return '<path d="M' + px(b) + ',' + (y - 9) + ' v18" stroke="#8793AC" stroke-width="3"/>' + text(px(b), y + 40, String(b), { a: 'middle' }); }).join(''), { on: 0 }) + h.txt(1180, y + 74, 'billion numbers in the model', { on: 0 }, { a: 'end' });
    s += part('<rect class="hl" x="' + (X0 - 6) + '" y="374" width="' + (4 * u + 12) + '" height="56" rx="10"/><rect x="' + X0 + '" y="380" width="' + 4 * u + '" height="44" rx="8" fill="#5C8A67"/>' + text(X0 + 2 * u, 409, 'comfortable', { a: 'middle', s: 'font-weight:650;fill:#fff' }), h.KP({ on: 3, now: ['3@comfortable'], wait: '@comfortable' })) + h.txt(X0, 356, 'Mac with 32 GB', { on: 3, wait: '@mac' }, B);
    s += h.raw('<circle cx="' + px(2) + '" cy="' + y + '" r="10" fill="' + NAVY + '"/>', { on: 0 }) + h.txt(px(2), y + 74, 'her model', { on: 0 }, { a: 'middle' });
    s += part('<rect class="hl" x="' + (px(14) - 6) + '" y="374" width="' + (1170 - px(14) + 12) + '" height="56" rx="10"/><rect x="' + px(14) + '" y="380" width="' + (1170 - px(14)) + '" height="44" rx="8" fill="#84749B"/>' + text((px(14) + 1170) / 2, 409, 'rent a GPU', { a: 'middle', s: 'font-weight:650;fill:#fff' }), h.KP({ on: 4, now: ['4@rent'], wait: '@above' })) + h.txt(1170, 356, 'cloud', { on: 4, wait: '@cloud' }, h.END);
    s += h.tag('Freeze the model', 420, 600, { on: 5, now: ['5@freeze'], wait: '@freeze' }) + h.tag('Train only the small adapter', 780, 600, { on: 5, now: ['5@train'], wait: '@train' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 90, W = 480, Z = 620, V = 560, q = '', i;
    s += h.code(X, 116, W, 'The settings file (shortened)', [['mask_prompt: ' + tok.k('true'), 0, ['2@mistake', '3@label']], ['iters: ' + tok.d('100'), 0, ['4@steps', '6@hundred']], ['batch_size: ' + tok.d('4'), 0, ['5@four']], ['learning_rate: ' + tok.d('2.0e-4'), 0, []], ['  scale: ' + tok.d('2.0'), 0, []]], { on: 0, now: ['1@file'] }, 52) + h.note(X, 486, 'w11/intent_lora.yaml', { on: 0 });
    s += h.paper(Z, 116, V, 200, 'One training row', h.TEAL, { on: 0, now: ['2@first'] }) + h.txt(Z + 26, 222, 'Turn off autopay for gas.', { on: 0 }) + h.txt(Z + V - 26, 222, 'not graded', { on: 3, wait: '@never' }, { a: 'end' }) + part('<rect class="hl" x="' + (Z + 14) + '" y="246" width="' + (V - 28) + '" height="50" rx="8"/>' + k.mono(Z + 26, 279, 'autopay'), h.KP({ on: 0, now: ['3@label'] })) + h.txt(Z + V - 26, 279, 'graded', { on: 3, wait: '@grades' }, Object.assign({ a: 'end' }, { s: h.GOOD.s }));
    for (i = 0; i < 100; i++) q += '<rect x="' + (Z + 26 + (i % 25) * 20.4) + '" y="' + (440 + Math.floor(i / 25) * 22) + '" width="16" height="16" rx="3" fill="' + (i < 48 ? '#8DA3C4' : i < 96 ? '#5E9698' : '#C3CAD8') + '"/>';
    s += h.paper(Z, 346, V, 200, '100 steps', NAVY, { on: 4, now: ['4@steps', '6@hundred'] }) + h.raw(q, { on: 4, wait: '@steps' }) + h.tag('1 step = 4 rows', 250, 540, { on: 5, now: ['5@four'], wait: '@four' }) + h.txt(Z + V - 26, 386, 'each row about 2 times', { on: 6, wait: '@each' }, h.END);
    s += h.tag('100 x 4 = 400 rows, and she has 192', Z + V / 2, 598, { on: 6, now: ['6@two'], wait: '@times' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 90, W = 520, Z = 660, st = function (x, n, d, c, o) { var q = '', i; for (i = 0; i < n; i++) q += '<path d="M' + (x + i * d) + ',' + (400 - i * 20) + ' h' + d + ' v-20" fill="none" stroke="' + c + '" stroke-width="5" stroke-linejoin="round"/>'; return h.raw(q, o); };
    s += h.paper(X, 126, W, 360, 'Learning rate', h.TEAL, { on: 0, now: ['1@learning', '4@rate'] }) + h.txt(X + 26, 236, 'The size of each small change', { on: 1, wait: '@size' }) + h.txt(X + 26, 446, 'full model', { on: 0 }) + st(X + 26, 4, 10, '#A9C4C6', { on: 0 }) + h.txt(X + 222, 446, 'adapter: about 10 times', { on: 2, wait: '@ten' }, B) + st(X + 222, 3, 70, '#5E9698', { on: 2, wait: '@ten' }) + h.mono(X + W - 116, 166, '0.0002', { on: 1, wait: '@rate' });
    s += h.paper(Z, 126, W, 360, 'Scale', h.PLUM, { on: 0, now: ['3@scale', '4@scale'] }) + h.txt(Z + 26, 236, 'How strongly the adapter counts', { on: 3, wait: '@another' }) + h.mono(Z + W - 70, 166, '2.0', { on: 3, wait: '@scale' }) + h.cell(Z + 26, 310, 180, 70, 'update', { on: 0 }, '#F3EEF6', h.PLUM) + h.ar([[Z + 216, 345], [Z + 276, 345]], { on: 3, wait: '@makes' }) + h.cell(Z + 286, 284, 208, 122, 'larger update', { on: 3, wait: '@larger' }, '#F3EEF6', h.PLUM, B);
    s += h.raw('<path d="M350,496 V540 H920 V496" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round"/>', { on: 4, wait: '@together' }) + h.tag('Change both together', 635, 582, { on: 4, now: ['4@together'], wait: '@together' });
    return { s: s };
  };

  // the chart of the run; its values are from the figure of the page
  var CX = 170, CY = 480, PX = function (v) { return CX + v * 6.6; }, PY = function (v) { return CY - v * 820; };
  h.TR = [[20, .330], [30, .092], [40, .018], [50, .003], [60, 0], [70, 0], [80, 0], [90, 0], [100, 0]]; h.VA = [[25, .101], [50, .243], [75, .164], [100, .158]]; h.PX = PX; h.PY = PY;
  h.chart = function () { return h.raw('<path d="M' + CX + ',130 V' + CY + ' H860" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' + [.1, .2, .3, .4].map(function (v) { return '<path d="M' + CX + ',' + PY(v) + ' H850" stroke="#D3D8E3" stroke-width="1.4" stroke-dasharray="4 6"/>' + text(CX - 14, PY(v) + 8, v.toFixed(1), { a: 'end' }); }).join('') + text(CX - 14, CY + 8, '0', { a: 'end' }) + [25, 50, 75, 100].map(function (v) { return '<path d="M' + PX(v) + ',' + CY + ' v9" stroke="#8793AC" stroke-width="2.4"/>' + text(PX(v), CY + 38, String(v), { a: 'middle' }); }).join('') + text(90, 122, 'Loss', B) + text(850, CY + 72, 'steps of the training', { a: 'end' }), { on: 0 }); };
  h.curve = function (d, c, o) { return h.raw('<path d="M' + d.map(function (p) { return PX(p[0]) + ',' + PY(p[1]); }).join(' L') + '" fill="none" stroke="' + c + '" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>', Object.assign({ cls: 'draw' }, o)) + h.raw(d.map(function (p) { return '<circle cx="' + PX(p[0]) + '" cy="' + PY(p[1]) + '" r="6" fill="' + c + '" stroke="#fff" stroke-width="1.6"/>'; }).join(''), o); };
  S[9] = function () {
    var s = h.chart(), Z = 900;
    s += h.fig('Olivia', 1040, 290, 1.7, { on: 0, now: ['1@olivia'] }) + h.card(Z, 370, 280, ['Loss', 'how far off', 'the guesses are'], { on: 2, now: ['2@loss'], wait: '@loss' }) + h.tag('Lower is better', Z + 140, 540, { on: 3, now: ['3@lower'], wait: '@lower' });
    s += h.curve(h.TR, '#5E9698', { on: 4, wait: '@training' }) + h.txt(PX(24), PY(.30), 'training rows', { on: 4, wait: '@training' }, { s: 'font-weight:650;fill:#3F7578' }) + h.tag('0 at step 60', PX(60), CY - 44, { on: 5, now: ['5@zero'], wait: '@zero' }) + h.note(90, 606, 'One run, from step 20 on', { on: 4, wait: '@training' });
    return { s: s };
  };
})();
