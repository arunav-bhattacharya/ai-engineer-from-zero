/* Steps 1 to 8: the wrong label, the office (step 2, one time), the three tools, the test, the better prompt, facts and habits */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.work, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L, bold = t.bold;
  // a small table: cols = [[x, title, anchor]], rows = [[cells, on, word, now, bad column]]; y0: the head, g: the height of a row
  var table = function (X, Y, W, cols, g, o) { return t.sheet(X, Y, W, 56 + g[0] * g[1], o) + part(cols.map(function (c) { return text(c[0], Y + 38, c[1], { c: 'k', a: c[2] || '' }); }).join('') + '<path d="M' + (X + 24) + ',' + (Y + 56) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o.on ? { on: o.on, wait: o.wait } : { on: 0 })); };
  var band = function (X, y, W, h, cells, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (X + 12) + '" y="' + (y - h / 2) + '" width="' + (W - 24) + '" height="' + h + '" rx="9"/>' + cells.map(function (c) { return text(c[0], y + 8, c[1], { a: c[2] || '', s: c[3] || '' }); }).join(''), KP(o)); };
  // the new colleague of Kate: he works in the story and has no name
  var COL = { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'curly', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  var MATE = { top: '#A394B8', topD: '#84749B', hair: '#2B2523', cut: 'crop', skin: '#8A5F47', skinD: '#744D38', wears: 'jumper', pants: '#465069', pantsD: '#394259' };
  var R = { x: 400, y: 402, f: 1.8, n: 'Study', U: 92, V: 60, o: { tone: 'blue' } };


  // step 2: the message, the wrong label, the issue of the refund team, the idea of a colleague
  S[2] = function () {
    var s = '', X = 356;
    s += w.phone(88, 106, 238, { on: 0, now: ['1@bot', '2@message'] }, { name: 'Pay River' }) + w.chat(88, 106, 238, [{ me: 1, t: ['The late fee was', 'your mistake.', 'Please pay it back', 'to me.'], o: { on: 0 } }]);
    s += t.ar('M340,176 H372', [386, 176], { on: 1, wait: '@bot' }) + t.net(450, 168, .72, 'n1', { on: 1, now: ['1@bot', '2@bot'], wait: '@bot' }, 'Ticket bot') + t.ar('M516,176 H560', [574, 176], { on: 2, wait: '@gives' });
    s += t.sheet(586, 130, 172, 92, { on: 2, now: ['2@labels', '2@label', '3@label'], wait: '@gives' }) + t.txt(672, 166, 'Label', { on: 2, wait: '@gives' }, { a: 'middle', c: 'k' }) + t.txt(672, 202, 'late fee', { on: 2, wait: '@chooses' }, { a: 'middle', s: t.BADT.s }) + t.txt(672, 202, 'one of 4', { on: 2, off: '2@chooses', wait: '@gives' }, { a: 'middle' });
    s += t.ar('M772,176 H806', [820, 176], { on: 2, wait: '@chooses' }) + t.card(834, 130, 350, ['Team for late fees', 'It cannot pay money back'], { on: 2, now: ['2@team'], wait: '@chooses' }, RED);
    s += w.issue(X, 306, 420, 176, 'Refund tickets get lost', 57, { on: 3, now: ['3@issue'], wait: 0 }, { repo: 'payriver / bot', by: 'refund team' }) + w.txt(X + 20, 462, '1 in 5 has the wrong label', { on: 3, now: ['3@five'], wait: '@one' });
    s += w.who('Kate', 890, 508, 1.9, { on: 0, now: [1, '5@kate'] }) + t.person(MATE, 1096, 508, 1.9, { on: 4, now: ['4@colleague'], wait: 0 }, {}, 'Colleague') + t.msg(966, 246, ['Let us train a model', 'on our old tickets.'], { on: 4, now: ['4@train'], wait: '@train' }, { fill: '#F0EDE6' });
    s += t.card(X, 520, 420, ['Training: the slowest fix', 'It costs the most, too'], { on: 5, now: ['5@faster'], wait: '@says' }, RED) + part(label(0, 602, 'First, a faster fix', null, { right: 1184 }), { on: 5, now: ['5@fix'], wait: '@fix' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('n1', mv, [L(2, '@gives')]); } } };
  };

  S[3] = function () {
    var s = '', X = 756, W = 428, wrong = [['blue', 2, 0], ['sage', 3, 1], ['sand', 1, 0]], right = [['blue', 3, 1], ['sage', 2, 0], ['sand', 1, 0]], d = [6, 0];
    s += t.room(R, { on: 0 });
    // the letters go from the crate into the trays, one after the other; the bill (red) goes into the wrong one, and later into the blue one
    var E = 'cubic-bezier(.45,0,.3,1)', desk = function (o, tr, f) { return t.thing(R, 'SortDesk', d[0], d[1], 0, o, Object.assign({ trays: tr }, f), 52); }, em = [['blue', 0], ['sage', 0], ['sand', 0]], mid = [['blue', 2, 0], ['sage', 2, 0], ['sand', 1, 0]], he = { who: COL };
    var spot = function (i, z) { return t.at(R, d[0] - 36 + i * 29, d[1], z || 31); }, crate = t.at(R, 78, 14, 22), sheet = function (id, q, o, c, z) { return part('<g id="' + id + '">' + draw('Sheet', q[0], q[1], R.f * (z || .42), { c: c || '#9FB0CC', f: c && !z ? '#F4E2DD' : '#fff' }) + '</g>', KP(o)); };
    s += desk({ on: 0, off: '2@colleague+500' }, em) + desk({ on: 2, now: ['2@colleague'], off: '2@went+1300', wait: '@colleague' }, em, he) + desk({ on: 2, now: ['2@colleague'], off: '3@goes+500', wait: '@went+800' }, wrong, he) + desk({ on: 3, off: '3@goes+1500', wait: '@goes' }, mid, he) + desk({ on: 3, now: ['4@he'], off: '4@list+1500', wait: '@goes+900' }, right, he) + desk({ on: 4, now: ['4@he', '5@mistakes'], wait: '@list+900' }, right, { who: COL, list: 1 });
    s += t.thing(R, 'LetterTray', 78, 14, 0, { on: 0 }, { c: 'sand', m: 12, z: 1.35 });
    var to = [0, 1, 2, 0, 1]; to.forEach(function (i, j) { s += sheet('lt' + j, spot(i, 31 + (j > 2 ? 1.5 : 0)), { on: 2, off: '2@went+1100', wait: '@put' }); });
    s += sheet('ltb', spot(1, 34), { on: 2, off: '2@went+1100', wait: '@bill' }, RED) + sheet('ltc', spot(0, 34), { on: 3, off: '3@goes+1200', wait: '@goes' }, RED) + sheet('ltl', t.at(R, d[0] + 45, -2, 28.4), { on: 4, off: '4@list+1300', wait: '@gave' }, '#5E9698', .36);
    s += t.who(R, -68, -22, KA, { on: 0, now: ['1@kate', '3@she', '5@only'] }) + part(label(264, 606, 'Kate', t.at(R, -68, -22, -2), {}), { on: 0, now: ['1@kate', '3@she', '5@only'] }) + t.tag('New colleague', 610, 606, { on: 2, now: ['2@colleague', '4@he'], wait: '@colleague' });
    s += part(label(400, 552, 'A bill in the wrong tray', spot(1, 31)), { on: 2, now: ['2@wrong'], off: 3, wait: '@wrong' });
    s += t.num(X + 6, 142, '1', { on: 3, wait: '@rule' }) + t.card(X + 40, 112, W - 40, ['One clear rule', 'An amount to pay: blue tray'], { on: 3, now: ['3@rule', '3@blue'], wait: '@rule' }, '#8DA3C4');
    s += t.num(X + 6, 278, '2', { on: 4, wait: '@list' }) + t.card(X + 40, 248, W - 40, ['The price list', 'He looks there first'], { on: 4, now: ['4@list', '4@looked'], wait: '@list' }, '#5E9698');
    s += t.num(X + 6, 414, '3', { on: 5, wait: '@course' }, RED) + t.card(X + 40, 384, W - 40, ['A course of some weeks', 'Slow and expensive', 'Only for mistakes that stay'], { on: 5, now: ['5@course', '5@mistakes'], wait: '@course' }, RED);
    var way = function (id, mv, from, end, u, ms) { var v = [from[0] - end[0], from[1] - end[1]]; k.fly(id, mv, [[0, v, 1], [u, v, 1, E], [u + ms * .5, [v[0] / 2, v[1] / 2 - 46], 1, E], [u + ms, [0, 0], 1]]); };
    return { s: s, go: {
      2: function (mv) { to.forEach(function (i, j) { way('lt' + j, mv, crate, spot(i, 31), L(2, '@put') + j * 480, 640); }); way('ltb', mv, crate, spot(1, 34), L(2, '@went'), 700); },
      3: function (mv) { way('ltc', mv, spot(1, 34), spot(0, 34), L(3, '@goes') + 150, 800); },
      4: function (mv) { way('ltl', mv, t.at(R, -54, -14, 40), t.at(R, d[0] + 45, -2, 28.4), L(4, '@him'), 1000); }
    } };
  };

  S[4] = function () {
    // the call is a box of glass: the prompt slides in, your code drops a found text into it. Fine-tuning puts blocks into the model itself
    var v = k.studio, D = k.d3, X = 96, s = '', tr = {}, G = { x: 330, y: 240, z: 0, rx: -12, ry: -12 }, MP = { x: 900, y: 226, z: -40, rx: -12, ry: 0 }, IN = function (y, more) { return v.on(G, Object.assign({ x: 0, y: y, z: -10 }, more)); }, hide = function () { return [[0, { o: 0 }]]; };
    var page = function (id, q, c) { return v.solid(id, q, 104, 54, c, { d: 26, fs: 22, r: 10 }); };
    s += v.scene(v.shade('t4s', 520, 46, .16) + v.solid('t4p', k.signed('prompt', 'Prompt', 28), 392, 74, 'sky', { d: 50, fs: 25, sub: 'Give each ticket one label.' }) + v.solid('t4f', k.signed('document', 'Found text', 28), 392, 74, 'sand', { d: 50, fs: 25, sub: 'Rules of Pay River for refunds' }) + v.glass('t4g', 456, 252, D.txt(0, -96, 24, 'The call to the model'), { d: 84, r: 28, e: 8 })
      + ['Rules', 'Fees', 'Help'].map(function (q, i) { return page('t4d' + i, q, 'sand'); }).join('') + v.solid('t4m', '', 236, 206, D.PALE, { d: 72, r: 30 }) + v.solid('t4x', '', 236, 206, ['#F7F3FD', '#F0E9FB', '#E7DDF7', '#BBA7DB', '#2A2147'], { d: 72, r: 30 }) + [0, 1, 2, 3, 4].map(function (i) { return v.solid('t4e' + i, i + 1, 48, 48, 'violet', { d: 24, fs: 22, r: 10 }); }).join(''), { on: 0 }, 't4', [2600, '50% 32%']);
    s += t.net(900, 226, 1, 'n4', { on: 0, now: ['4@model'] }, 0) + part(label(900, 368, 'The model'), { on: 0, off: '4@train', now: ['3@model'] }) + t.tag('A trained model', 900, 368, { on: 4, now: ['4@itself'], wait: '@train' }) + t.ar('M592,226 H742', [756, 226], { on: 0 });
    s += t.txt(X + 184, 594, 'Your documents', { on: 3, wait: '@read' }, { a: 'middle' }) + t.ar('M' + (X + 390) + ',510 V414', [X + 390, 402], { on: 3, wait: '@finds' }, NAVY, { a: -90 }) + t.tag('Your code', X + 476, 456, { on: 3, now: ['3@code'], wait: '@code' });
    s += t.txt(900, 594, 'Your own examples', { on: 4, wait: '@examples' }, { a: 'middle' }) + t.ar('M900,492 V408', [900, 396], { on: 4, wait: '@train' }, NAVY, { a: -90 });
    s += t.tag('1 Prompt', X + 62, 416, { on: 2, off: 3, now: ['2@changes'], wait: '@changes' }) + t.tag('2 RAG', X + 52, 456, { on: 3, now: ['3@rag'], wait: '@rag' }) + t.tag('3 Fine-tuning', 1100, 456, { on: 4, now: ['4@fine'], wait: '@fine' });
    var DP = function (i, more) { return Object.assign({ x: X + 66 + i * 118, y: 530, z: 0, rx: -14 }, more); }, EP = function (i) { return { x: 788 + i * 56, y: 530, z: 0, rx: -14 }; };
    tr.t4g = { 0: function () { return [[0, G]]; } }; tr.t4s = { 0: function () { return [[0, { x: 340, y: 384, z: -80 }]]; } }; tr.t4m = { 0: function () { return [[0, MP]]; } }; tr.t4x = { 0: hide };
    tr.t4p = { 0: hide, 2: function () { return v.slide(IN(-24), L(2, '@prompt', 0), 800, -300); } };
    tr.t4f = { 0: hide, 3: function () { var a = L(3, '@finds', 0), f = DP(0, { z: 60, s: .3, o: 0 }), p = IN(62); return [[0, f], [a, f], [a + 160, Object.assign({}, f, { o: 1, y: 490 }), v.IO], [a + 1000, Object.assign({}, p, { z: p.z + 90, y: p.y + 40 }), v.IO], [a + 1400, p]]; } };
    [0, 1, 2].forEach(function (i) { tr['t4d' + i] = { 0: hide, 3: function () { var a = L(3, '@read', 0) + i * 110, q = v.slide(DP(i), a, 600, -220); if (i) return q; var b = Math.max(a + 620, L(3, '@finds', -300)); return q.concat([[b, DP(0), v.IO], [b + 260, DP(0, { y: 518, z: 40 }), v.IO], [b + 600, DP(0)]]); } }; });
    [0, 1, 2, 3, 4].forEach(function (i) { tr['t4e' + i] = { 0: hide }; });
    var end = function () { v.move('t4m', false, hide()); v.move('t4x', false, [[0, MP]]); };
    return { s: s, go: D.play(tr, 4, { 4: function (mv) {
      var a = L(4, '@train', 0), b = L(4, '@examples', 0);
      [0, 1, 2, 3, 4].forEach(function (i) { v.move('t4e' + i, mv, v.slide(EP(i), b + i * 90, 560, 200)); });
      if (!mv) return end(); D.swap('t4m', 't4x', MP, a, [[a + 560, Object.assign({}, MP, { s: 1.05 }), v.IO], [a + 1050, MP]]);
    } }) };
  };

  S[5] = function () {
    var s = t.txt(96, 134, 'In the office', { on: 0 }, B) + t.txt(700, 134, 'In the ticket bot', { on: 0 }, B), y = [232, 388, 544], o = function (n, w) { return { on: n, wait: w || 0, now: [n + '@' + ['prompt', 'rag', 'fine'][n - 2], n + '@' + ['rule', 'list', 'course'][n - 2]] }; };
    s += t.line('M96,310 H1184 M96,466 H1184', { on: 0 }, '#E3E0D9');
    s += t.obj('Figure', 134, y[0] + 46, 1.3, { on: 0, now: ['2@she'] }, KA) + t.obj('Figure', 212, y[0] + 46, 1.3, { on: 0, now: ['2@him'] }, Object.assign({ flip: 1 }, COL)) + t.msg(264, y[0] - 38, ['An amount to pay:', 'blue tray'], { on: 2, now: ['2@rule'], wait: '@rule' }, { fill: '#DCE5F4' });
    s += t.obj('SortDesk', 166, y[1] + 30, 1, { on: 3, now: ['3@he'], wait: '@price' }, { who: COL, list: 2, trays: [] }, 46) + t.txt(300, y[1] + 8, 'Price list', { on: 3, wait: '@price' }, B);
    s += t.obj('TeacherDesk', 134, y[2] + 36, 1.05, { on: 4, now: ['4@course'], wait: '@course' }, { who: MATE, h: 3 }, 40) + t.obj('Figure', 226, y[2] + 50, 1.2, { on: 4, now: ['4@colleague'], wait: '@course' }, Object.assign({ flip: 1 }, COL)) + t.txt(300, y[2] + 8, 'A course', { on: 4, wait: '@course' }, B);
    [['Prompt', 'What you send', '#8DA3C4', 2, '@prompt', '@rule'], ['RAG', 'What it can read', '#5E9698', 3, '@rag', '@price'], ['Fine-tuning', 'The model itself', RED, 4, '@fine', '@course']].forEach(function (q, i) {
      s += t.card(700, y[i] - 47, 270, [q[0], q[1]], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, q[2]) + t.ar('M' + (i ? 460 : 524) + ',' + y[i] + ' H672', [686, y[i]], { on: q[3], wait: L(q[3], q[5], 250) });
    });
    s += t.tag('1 minute', 1080, y[0], { on: 5, now: ['5@minute'], wait: '@minute' }) + t.tag('Weeks', 1080, y[2], { on: 5, now: ['5@weeks'], wait: '@weeks' }) + t.tag('The same order for the bot: the cheapest fix first', 640, 626, { on: 6, now: ['6@order', '6@cheapest'], wait: '@order' });
    return { s: s };
  };

  // step 6: the test file, the run, two of ten refund tickets are wrong
  S[6] = function () {
    var s = '', X = 96, W = 700, y = function (i) { return 184 + i * 36; }, T = [['"You took 60 dollars two times. …"', '"refund"'], ['"How much is the late fee?"', '"late_fee"'], ['"I forgot my password."', '"login"'], ['"How do I turn on AutoPay?"', '"autopay"']];
    s += w.ide(X, 106, W, 252, 'ticket_test.py', { on: 0, now: ['2@file'] }, 'the test of Kate') + w.src(X + 12, y(0), W - 24, 1, 'TICKETS = [', { on: 0 });
    T.forEach(function (q, i) { s += w.src(X + 12, y(i + 1), W - 24, i + 2, '  (' + C.s(q[0]) + ', ' + C.s(q[1]) + '),', { on: i ? 2 : 1, now: ['2@tickets', '2@label'], wait: i ? L(2, '@tickets', i * 200) : 0 }); });
    s += t.card(826, 106, 358, ['Eval', 'Tickets with the right label', 'One run gives one score'], { on: 1, now: ['1@score', '4@eval'], wait: '@score' }, '#5E9698');
    s += t.ltag('30 tickets', 826, 274, { on: 2, now: ['2@thirty'], wait: '@thirty' }) + t.ltag('Compare the two labels', 826, 330, { on: 3, now: ['3@compares'], wait: '@compares' });
    k.dir = 'ticket-bot';
    s += w.term(X, 376, W, 208, 'Terminal of Kate', { on: 3, now: ['3@program'], wait: '@program' }) + w.typ('ty6', X + 12, 444, W - 24, '$ uv run python ticket_test.py', { on: 3, now: ['5@runs'], wait: '@program' }, L(3, '@program', 300), 45) + w.cmd(X + 12, 480, W - 24, 'first prompt: 28 of 30 right', { on: 5, now: ['5@twenty'], wait: '@twenty' }) + w.cmd(X + 12, 516, W - 24, '<tspan fill="#FFA39A">refund -> late_fee  The late fee was your …</tspan>', { on: 6, now: ['7@mention'], wait: '@mistakes' }, 1) + w.cmd(X + 12, 552, W - 24, '<tspan fill="#FFA39A">refund -> late_fee  I was charged a late …</tspan>', { on: 6, now: ['7@mention'], wait: '@mistakes+300' }, 1);
    s += t.txt(826, 410, '10 refund tickets', { on: 6, wait: '@refund' }, B);
    for (var i = 0; i < 10; i++) { var bad = i > 7, x = 826 + (i % 5) * 73, yy = 430 + Math.floor(i / 5) * 66; s += part('<rect class="sheet" x="' + x + '" y="' + yy + '" width="62" height="54" rx="8"/>' + (bad ? k.xmark(x + 31, yy + 27) : k.tick(x + 31, yy + 27)), KP({ on: 6, wait: L(6, '@ten', i * 70) })); }
    s += t.ltag('1 of 5 is wrong', 826, 596, { on: 6, now: ['6@five'], wait: '@five' }) + t.ltag('The customer wants the money back', X, 612, { on: 7, now: ['7@wants'], wait: '@wants' }) + t.note(796, 620, 'Real run of an open model', { on: 5, wait: '@twenty' }, 'end');
    return k.typed({ s: s }, 7);
  };

  // step 7: one rule and two examples, and the same test again
  S[7] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 184 + i * 36; };
    s += w.ide(X, 106, W, 290, 'prompt.txt', { on: 0, now: ['1@prompt'] }, 'what the model gets with each ticket') + w.src(X + 12, y(0), W - 24, 1, 'Give the ticket one label: refund, late_fee, login or autopay.', { on: 0, now: ['2@names'] }) + w.src(X + 12, y(1), W - 24, 2, 'Reply with the label only.', { on: 0 });
    s += w.src(X + 12, y(2), W - 24, 3, 'Rule: if the customer wants money back, the label is refund,', { on: 4, now: ['4@rule', '4@money'], wait: '@rule' }, 'add') + w.src(X + 12, y(3), W - 24, 4, 'because another team sends the money.', { on: 4, now: ['4@because'], wait: '@because' }, 'add') + w.src(X + 12, y(4), W - 24, 5, 'Example: ' + C.s('"Take the late fee off and pay me back."') + ' -> refund', { on: 5, now: ['5@refund'], wait: '@refund' }, 'add') + w.src(X + 12, y(5), W - 24, 6, 'Example: ' + C.s('"What is the late fee?"') + ' -> late_fee', { on: 5, now: ['5@question'], wait: '@question' }, 'add');
    s += part(label(640, 300, 'Refund or late fee? The model must guess'), { on: 3, off: 4, now: [3], wait: '@guess' });
    k.dir = 'ticket-bot';
    s += w.term(X, 414, 640, 164, 'Terminal of Kate', { on: 0, now: ['6@runs'] }) + w.cmd(X + 12, 482, 616, 'first prompt: 28 of 30 right', { on: 0 }) + w.cmd(X + 12, 516, 616, '$ uv run python ticket_test.py', { on: 6, now: ['6@runs'], wait: '@runs' }) + w.cmd(X + 12, 550, 616, 'better prompt: 30 of 30 right', { on: 6, now: ['6@right'], wait: '@all' });
    [['First prompt', 28, 0, 0, '#8DA3C4'], ['Better prompt', 30, 6, '@all', '#7FA487']].forEach(function (q, i) { var yy = 462 + i * 62; s += t.txt(770, yy + 8, q[0], { on: q[2], wait: q[3] }) + t.rect(936, yy - 18, q[1] * 5.4, 36, q[4], { on: q[2], wait: q[3] }) + t.txt(936 + q[1] * 5.4 + 12, yy + 8, q[1] + '/30', { on: q[2], wait: q[3] }, i ? t.GOODT : B); });
    s += t.ltag('Minutes, and no training', X, 618, { on: 7, now: ['7@minutes'], wait: '@minutes' }) + t.note(1184, 612, 'Real runs of the same open model', { on: 6, wait: '@all' }, 'end');
    return { s: s };
  };

  S[8] = function () {
    // two places for one fact. The document is a block that you change; the trained model keeps the old block inside
    var v = k.studio, D = k.d3, s = '', tr = {}, hide = function () { return [[0, { o: 0 }]]; }, T = { rx: -14, ry: 0 }, p = function (x, y, m) { return Object.assign({ x: x, y: y, z: 0 }, T, m); }, FG = { x: 262, y: 206, z: 0, rx: -14, ry: -10 }, FI = v.on(FG, { x: 0, y: 24, z: -10 });
    s += v.scene(v.solid('t8o', 'Late fee: 35 dollars', 282, 62, 'sand', { d: 44, fs: 24 }) + v.solid('t8n', 'Late fee: 25 dollars', 282, 62, 'mint', { d: 44, fs: 24 }) + v.glass('t8g', 340, 156, D.txt(0, -46, 24, 'Fees of Pay River'), { d: 70, r: 24, e: 7 }) + v.solid('t8m', '', 184, 160, ['#F7F3FD', '#F0E9FB', '#E7DDF7', '#BBA7DB', '#2A2147'], { d: 60, r: 26 }) + [0, 1, 2, 3].map(function (i) { return v.solid('t8e' + i, '$35', 66, 50, 'violet', { d: 26, fs: 22, r: 10 }); }).join('') + v.solid('t8a', 'The late fee is 25 dollars.', 344, 58, 'mint', { d: 34, fs: 24 }) + v.solid('t8b', 'The late fee is 35 dollars.', 344, 58, 'clay', { d: 34, fs: 24 }), { on: 0 }, 't8', [2600, '50% 40%']);
    s += t.txt(262, 326, 'A fact can change', { on: 6, wait: '@facts' }, { a: 'middle', c: 'k' });
    s += t.tag('How much is the late fee?', 1000, 262, { on: 1, off: 7, now: ['1@questions', '1@late'], wait: '@questions' }) + t.tag('Train the bot on the new fee?', 640, 340, { on: 4, off: '5@no', now: [4], wait: '@training' });
    s += t.ar('M452,204 H534', [548, 204], { on: 7, wait: '@rag' }) + t.net(640, 200, .8, 'n8a', { on: 7, now: ['7@rag'], wait: '@rag' }, 'RAG: same model') + t.ar('M740,200 H800', [814, 200], { on: 7, wait: '@answer' }, GREEN);
    s += t.txt(238, 546, 'Old examples: 35 dollars', { on: 0 }, { a: 'middle' }) + t.ar('M400,476 H516', [530, 476], { on: 0 }) + t.net(640, 472, .74, 'n8b', { on: 0, now: ['5@no', '8@model'] }, 0) + t.tag('Trained model', 640, 588, { on: 0, now: ['5@no', '8@model'] });
    s += t.no(752, 392, { on: 5, off: 8, wait: L(5, '@no', 500) }) + t.ar('M748,472 H800', [814, 472], { on: 8, wait: '@old' }, RED) + t.tag('Each change: train again', 1000, 546, { on: 8, now: ['8@change'], wait: '@each' });
    tr.t8g = { 0: function () { return [[0, FG]]; } }; tr.t8m = { 0: function () { return [[0, p(640, 472, { z: -40 })]]; } };
    tr.t8o = { 0: function () { return [[0, FI]]; }, 2: function () { var a = L(2, '@twenty', -300), q = Object.assign({}, FI, { x: FI.x - 60, y: FI.y - 40, z: 150 }); return [[0, FI], [a, FI, v.IO], [a + 420, q, v.IO], [a + 760, Object.assign({}, q, { x: q.x - 110, o: 0 })]]; } };
    tr.t8n = { 0: hide, 2: function () { return v.drop(FI, L(2, '@twenty', 0) + 260, 700, 30); }, 6: function () { var a = L(6, '@fact', 0); return [[0, FI], [a, FI, v.IO], [a + 240, Object.assign({}, FI, { z: FI.z + 40 }), v.IO], [a + 560, FI]]; }, 7: function () { var a = L(7, '@document', 0); return [[0, FI], [a, FI, v.IO], [a + 240, Object.assign({}, FI, { z: FI.z + 40 }), v.IO], [a + 560, FI]]; } };
    [0, 1, 2, 3].forEach(function (i) { tr['t8e' + i] = { 0: function () { return [[0, p(128 + i * 74, 476)]]; } }; });
    var out = function (id, y, n, w) { tr[id] = { 0: hide }; tr[id][n] = function () { var q = p(1004, y), a = L(n, w, 0), f = p(690, y, { s: .3, o: 0 }); return [[0, f], [a, f], [a + 140, p(720, y, { s: .4 }), v.OUT], [a + 760, q]]; }; };
    out('t8a', 200, 7, '@answer'); out('t8b', 472, 8, '@old');
    return { s: s, go: D.play(tr, 8) };
  };

  S[9] = function () {
    var s = '', X = 96, W = 440, Z = 620, V = 564;
    s += t.paper(X, 112, W, 312, 'A habit: the same in every reply', '#84749B', { on: 0, now: ['1@label', '2@habit', '2@every'] }) + [['A fixed set of labels', 'refund', '@labels'], ['A format', '2 sentences', '@format'], ['A tone', 'calm', '@tone']].map(function (q, i) { return t.row(X, 220 + i * 66, W, q[0], q[1], i ? { on: 3, now: ['3' + q[2]], wait: q[2] } : { on: 0, now: ['1@label', '3@labels'] }); }).join('');
    s += t.card(Z, 112, 250, ['1 Better prompt', 'rule and example'], { on: 5, now: ['5@prompt', '6@prompt'], wait: '@prompt' }, '#8DA3C4') + t.card(Z + 314, 112, 250, ['2 Eval', 'still a gap?'], { on: 6, now: ['6@eval', '6@gap'], wait: '@eval' }, '#5E9698') + t.ar('M' + (Z + 262) + ',159 H' + (Z + 290), [Z + 304, 159], { on: 6, wait: '@eval' });
    s += t.card(Z + 314, 290, 250, ['3 Training', 'teaches the habit'], { on: 4, now: ['4@training', '6@train'], wait: '@training' }, RED) + t.ar('M' + (Z + 439) + ',220 V266', [Z + 439, 280], { on: 6, wait: '@gap' }, NAVY, { a: 90 });
    s += t.card(X, 480, 500, ['RAG', 'changes what the model knows'], { on: 7, now: ['7@rag', '7@knows'], wait: 0 }, '#5E9698') + t.card(Z + 24, 480, 540, ['Fine-tuning', 'changes how the model behaves'], { on: 8, now: ['8@fine', '8@behaves'], wait: 0 }, RED) + t.ltag('Each time in the same way', Z, 236, { on: 2, off: 4, now: ['2@same'], wait: '@same' });
    return { s: s };
  };
})();
