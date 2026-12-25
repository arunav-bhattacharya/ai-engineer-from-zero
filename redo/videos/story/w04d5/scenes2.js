/* Steps 11 to 20: the second card, the log, the golden set, the lost rule, repo or registry, the recap. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = h.RED, B = h.B, tok = k.tok, R = h.R, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var GR = { a: 'end', s: 'font-weight:650;fill:#4C7A57' }, BR = { a: 'end', s: 'font-weight:650;fill:#8E4636' }, GM = { a: 'middle', s: 'font-weight:650;fill:#4C7A57' }, BM = { a: 'middle', s: 'font-weight:650;fill:#8E4636' };
  var SET = [['Paid $142.50 for electric ...', '142.50'], ['Autopay ran twice for my water bill ...', '58.00'], ['I cannot log in to the app at all.', 'unknown'], ['My phone payment has said processing ...', 'unknown']];

  S[11] = function () {
    var s = h.kitchen(['1@sam', '3@he', '4@he']), X = 720, W = 226, Z = 962, wr = function (x, y, no, v, o, n) { return h.paper(x, y, W, 190, 'Card ' + no, no === 3 ? RED : h.TEAL, Object.assign({}, o, { now: n })) + h.row(x, y + 100, W, 'Water', v, o) + h.row(x, y + 150, W, 'Salt', '10 g', o); };
    s += h.fr(3, { on: 0, off: '5@goes' }) + h.fr(4, { on: 5, wait: L(5, '@goes') + 400 });
    s += h.onT('Sheet', 16, 0, { on: 3, off: '5@goes', wait: '@writes' }, { k: .55 }) + h.onT('DoughBowl', -30, 0, { on: 4, wait: '@dough' });
    s += wr(X, 116, 3, '300 g', { on: 0 }, ['2@three', '6@three']) + wr(Z, 116, 4, '350 g', { on: 3, wait: '@second' }, ['3@four', '4@four', '5@four']) + part(k.label(480, 610, 'Card 3 stays', h.at(R, 84, 38, 24)), { on: 2, off: '5@goes', now: ['2@stays'], wait: '@stays' });
    s += h.tag('Sam', 216, 610, { on: 0, now: ['1@sam', '3@he', '4@he'] });
    s += h.card(X, 372, 468, ['Good', 'Card 4 on the fridge, card 3 in a drawer'], { on: 5, now: ['5@good'], wait: '@good' }, GREEN) + h.card(X, 496, 468, ['Bad', 'Card 3 is still there'], { on: 6, now: ['6@bad'], wait: '@bad' }, RED) + h.note(X, 340, 'Example numbers', { on: 0 });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 90, W = 500, Z = 650, V = 530;
    s += h.paper(X, 116, W, 300, 'One line of the log', h.PLUM, { on: 0, now: ['1@call'] }) + [['prompt', 'ticket_summary', []], ['version', '3', ['1@version', '2@number']], ['hash', '6db41d02', ['1@hash', '2@hash']], ['model', 'qwen3.5:4b', ['3@model']]].map(function (q, i) { return h.row(X, 216 + i * 52, W, q[0], q[1], { on: i === 0 ? 0 : i === 3 ? 3 : 1, now: q[2], wait: i === 0 || i === 3 ? (i ? '@model' : 0) : ['', '@version', '@hash'][i] }); }).join('');
    s += h.paper(Z, 116, V, 192, 'Somebody changed the text', RED, { on: 2, now: ['2@person'], wait: '@catches' }) + h.row(Z, 216, V, 'version', 'still 3', { on: 2, wait: '@forgot' }) + h.row(Z, 268, V, 'hash', 'not 6db41d02', { on: 2, now: ['2@changed'], wait: '@changed' }, { s: 'font-weight:650;fill:#8E4636' });
    s += h.txt(Z, 360, 'Same prompt, another model: test again', { on: 3, wait: '@another' });
    s += h.txt(X, 470, 'Traffic', { on: 4, wait: '@new' }, B) + h.raw(k.share(X, 488, 1090, 46, [['Version 3', .9, '#A9C4C6'], ['4', .1, NAVY, '#fff']]), { on: 4, wait: '@part' }) + h.note(1180, 470, 'Example share', { on: 4, wait: '@part' }, 'end');
    s += h.tag('Never edit a live prompt', X + 146, 596, { on: 5, now: [5], wait: '@never' }) + h.tag('New version', 520, 596, { on: 6, now: ['6@new'], wait: '@make' }) + h.tag('Test', 760, 596, { on: 6, now: ['6@test'], wait: '@test' }) + h.tag('Switch', 960, 596, { on: 6, now: ['6@switch'], wait: '@switch' }) + h.ar([[602, 596], [716, 596]], { on: 6, wait: '@test' }) + h.ar([[802, 596], [902, 596]], { on: 6, wait: '@switch' });
    return { s: s };
  };

  // the golden set of the page as a table
  function gold(o, rows) { return h.paper(90, 116, 760, 316, 'Golden set', NAVY, Object.assign({}, o)) + rows; }
  S[13] = function () {
    var s = '', X = 90, W = 760;
    s += h.paper(X, 180, W, 330, 'Golden set', NAVY, { on: 2, now: ['2@golden'], wait: '@golden' }) + h.txt(X + W - 26, 223, 'Expected amount', { on: 3, wait: '@output' }, { a: 'end', s: h.B.s });
    SET.forEach(function (q, i) { s += h.txt(X + 26, 288 + i * 58, q[0], { on: 3, wait: L(3, '@saved') + i * 220 }) + h.raw(k.label(0, 280 + i * 58, q[1], null, { right: X + W - 26 }), { on: 3, wait: L(3, '@output') + i * 220 }); });
    s += h.paper(906, 180, 262, 130, 'Version 4', h.TEAL, { on: 0, now: ['1@four'] }) + h.txt(932, 278, 'Does it work?', { on: 0 });
    s += h.card(906, 348, 262, ['Saved input', '+ expected output'], { on: 3, now: ['3@expect'], wait: '@output' }) + h.note(X, 546, 'The tickets of the lesson, shortened', { on: 3, wait: '@saved' });
    return { s: s };
  };

  S[14] = function () {
    var s = h.kitchen(['2@he', '3@he']), X = 740, W = 440, rows = [['Loaf', 'Bread', '4@bread', '1@bread'], ['Rolls', 'Rolls', '4@rolls', '1@rolls'], ['DoughPizza', 'Pizza', '4@pizza', '1@pizza']];
    s += h.fr(3, { on: 0 }) + h.onT('Sheet', 24, 6, { on: 0 }, { k: .5 }) + h.tag('Sam', 216, 610, { on: 0, now: ['2@he'] });
    rows.forEach(function (q, i) {
      var y = 218 + i * 104, w = q[3].slice(1);
      s += h.raw(h.ring(X, y - 48, W, 88, 12) + '<rect class="sheet" x="' + X + '" y="' + (y - 48) + '" width="' + W + '" height="88" rx="12"/>', { on: 1, now: [q[2]].concat(i ? [] : ['5@bread']), wait: w }) + h.txt(X + 126, y + 4, q[1], { on: 1, wait: w }, B);
      s += i < 2 ? h.pic(q[0], X + 66, y + 10, 1.7, { on: 1, wait: w }) : h.pic(q[0], X + 66, y + 4, 1.7, { on: 1, off: '4@but', wait: w }) + h.pic(q[0], X + 66, y + 4, 1.7, { on: 4, wait: L(4, '@but') + 350 }, { bad: 1 });
      s += h.txt(X + W - 24, y + 4, ['soft', 'light', 'thin and flat'][i], { on: 2, off: 4, wait: L(2, '@each') + i * 200 }, { a: 'end' }) + h.txt(X + W - 24, y + 4, ['good', 'good', 'sticks'][i], { on: 4, wait: ['@good', '@good#2', '@sticks'][i] }, i < 2 ? GR : BR);
    });
    s += h.txt(X, 140, 'All three with card 4', { on: 3, wait: '@all' }, B) + h.onT('DoughBowl', -30, 0, { on: 3, wait: '@bakes' }) + h.txt(X + W, 140, 'before the fridge', { on: 3, wait: '@before' }, { a: 'end' });
    s += h.tag('Only bread: the fault stays hidden', X + W / 2, 506, { on: 5, now: ['5@only'], wait: '@not' });
    s += h.ltag('Food = saved ticket', X, 562, { on: 6, now: ['6@ticket'], wait: '@ticket' }) + h.ltag('Good result = expected output', X, 614, { on: 6, now: ['6@output'], wait: '@good' });
    return { s: s };
  };

  // twelve runs as squares: st(i) gives the state
  function runs(x, y, st, o) { return k.cells(x, y, 12, 6, st, o, 46, 56); }
  S[15] = function () {
    var s = '', X = 90, W = 660, Z = 810, V = 370;
    s += h.paper(X, 116, W, 344, 'The change of the teammate', h.TEAL, { on: 0, now: ['2@shorter'] }) + part('<rect x="' + (X + 14) + '" y="188" width="' + (W - 28) + '" height="112" rx="8" fill="#F4E2DD"/>' + ['- Use only facts in the ticket. Write', '  "unknown" for any missing fact,', '  because the engineer acts on it.'].map(function (t, i) { return k.mono(X + 26, 218 + i * 34, t); }).join(''), h.KP({ on: 1, wait: '@example' }));
    s += part('<rect x="' + (X + 14) + '" y="314" width="' + (W - 28) + '" height="78" rx="8" fill="#E6EFE6"/>' + ['+ Use only facts in the ticket.', '+ Be concise.'].map(function (t, i) { return k.mono(X + 26, 344 + i * 34, t); }).join(''), h.KP({ on: 2, wait: '@shorter' })) + h.note(X + 26, 436, 'From the lesson, shortened', { on: 1, wait: '@page' });
    s += part(k.label(0, 510, 'Gone: write "unknown" for a missing fact', null, { left: X }), { on: 3, now: ['3@rule', '3@fact'], wait: '@gone' });
    s += h.paper(Z, 116, V, 244, 'Version 3', h.TEAL, { on: 4, now: ['4@three'] }) + runs(Z + 46, 222, function () { return 'ok'; }, { on: 4, wait: '@passes' }) + h.txt(Z + 26, 340, '12 of 12 runs pass', { on: 4, wait: '@twelve' }, B);
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 90, W = 420, Z = 600, V = 580, bad = [2, 7, 8, 11];
    s += h.paper(X, 116, W, 150, 'The ticket', h.OLIVE, { on: 0, now: ['2@ticket'] }, ['I cannot log in to the app at all.']) + h.net(X + W / 2, 372, .74, 'a16', { on: 0, now: ['2@four', '3@writes'] }, 'Version 4') + h.ar([[X + W / 2, 274], [X + W / 2, 306]], { on: 0 });
    s += h.paper(X, 494, W, 118, 'Amount', RED, { on: 2, now: ['3@zero'], wait: '@amount' }) + h.txt(X + 26, 592, '?', { on: 2, off: '3@zero', wait: '@amount' }, B) + h.txt(X + 26, 592, '$0.00', { on: 3, wait: L(3, '@zero') + 300 }, { s: 'font-weight:650;fill:#8E4636' }) + h.txt(X + W - 26, 592, 'right: unknown', { on: 3, wait: '@dollars' }, { a: 'end' });
    s += h.paper(Z, 116, V, 246, 'Version 4, one rule lost', RED, { on: 4, now: ['4@eight'] }) + runs(Z + 46, 222, function (i) { return bad.indexOf(i) < 0 ? 'ok' : 'bad'; }, { on: 4, wait: '@eight' }) + h.txt(Z + 394, 230, '8 of 12', { on: 4, wait: '@twelve' }, B) + h.txt(Z + 394, 264, 'runs pass', { on: 4, wait: '@twelve' }) + h.txt(Z + 26, 340, 'Each failure: a ticket with no amount', { on: 4, wait: '@failure' });
    s += h.paper(Z, 394, V, 218, 'Version 4, the rule is back', GREEN, { on: 5, now: ['5@rule'] }) + runs(Z + 46, 498, function () { return 'ok'; }, { on: 5, wait: '@twelve' }) + h.txt(Z + 394, 498, '12 of 12', { on: 5, wait: '@twelve' }, B) + h.txt(Z + 394, 532, 'runs pass', { on: 5, wait: '@pass' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('a16', mv, [0]); } } };
  };

  S[17] = function () {
    var s = '', X = 90, W = 600, Z = 740, V = 440;
    s += h.paper(X, 116, W, 300, 'Each ticket, three runs', NAVY, { on: 0, now: ['1@ticket'] });
    SET.forEach(function (q, i) { var y = 216 + i * 52; s += h.txt(X + 26, y, ['Paid for electric', 'Autopay ran twice', 'I cannot log in', 'Phone payment'][i], { on: 0 }) + k.cells(X + W - 154, y - 8, 3, 3, function () { return 'ok'; }, { on: 1, wait: L(1, '@few') + i * 180 }, 40, 54); });
    s += h.paper(Z, 116, V, 300, 'Code checks the reply', h.TEAL, { on: 2, now: ['2@code'], wait: '@code' }) + [['Valid JSON', '@format'], ['The right three keys', '@format'], ['The exact amount', '@amount'], ['The exact reference', '@amount']].map(function (q, i) { return h.txt(Z + 26, 216 + i * 52, q[0], { on: 2, wait: L(2, q[1]) + (i % 2) * 300 }) + h.ok(Z + V - 46, 208 + i * 52, { on: 2, wait: L(2, q[1]) + (i % 2) * 300 }); }).join('');
    s += h.tag('A prompt change', 250, 484, { on: 3, now: ['3@prompt'], wait: '@prompt' }) + h.tag('A model change', 250, 562, { on: 3, now: ['3@model'], wait: '@model' }) + h.tag('Run the golden set', 640, 523, { on: 3, now: ['3@golden'], wait: '@golden' }) + h.ar([[356, 484], [440, 484], [440, 514], [512, 514]], { on: 3, wait: '@prompt' }) + h.ar([[350, 562], [440, 562], [440, 532], [512, 532]], { on: 3, wait: '@model' });
    s += h.ar([[756, 523], [866, 523]], { on: 3, wait: '@model' }, GREEN) + h.txt(884, 531, 'then ship, or repair', { on: 3, wait: '@model' });
    return { s: s };
  };

  S[18] = function () {
    var s = '', X = 90, W = 500, Z = 690, V = 490;
    s += h.win(X, 116, W, 330, 'Files in your repo', 'code', { on: 0, now: ['1@repo', '2@start'] }) + [['Git keeps each version', '@git'], ['No extra service that can fail', '@service'], ['The best start', '@fail']].map(function (q, i) { return h.txt(X + 72, 226 + i * 66, q[0], { on: 2, wait: q[1] }) + h.ok(X + 40, 218 + i * 66, { on: 2, wait: q[1] }); }).join('');
    s += h.win(Z, 116, V, 330, 'Prompt registry', 'serve', { on: 4, now: ['3@registry', '4@service'] }, '#F3EEF6') + h.txt(Z + 30, 226, 'Stores prompts outside your code', { on: 4, wait: '@stores' }) + h.txt(Z + 30, 292, 'New prompt without a release', { on: 5, wait: '@without' }) + h.txt(Z + 30, 358, 'Also needs: access control, tests', { on: 6, wait: '@needs' }) + h.raw('<path class="rule" d="M' + (Z + 30) + ',322 H' + (Z + V - 30) + '"/>', { on: 6, wait: '@needs' });
    s += h.fig({ top: '#B9826F', topD: '#99654F', hair: '#4A3A33', cut: 'bob', wears: 'blazer', pants: '#4A5265', pantsD: '#3B4254' }, 806, 584, 1.25, { on: 0, now: ['5@people'] }, { pose: 'type' }, 0) + h.ltag('People outside engineering', 860, 560, { on: 0, now: ['5@people'] }) + h.ar([[806, 484], [806, 454]], { on: 5, wait: '@change' });
    s += h.fig('Sam', 236, 584, 1.25, { on: 0, now: ['1@prompts'] }, {}, 0) + h.ltag('Sam and his team', 290, 560, { on: 0 }) + h.ar([[236, 484], [236, 454]], { on: 0 });
    return { s: s };
  };

  S[19] = function () {
    var s = '', X = 90;
    s += h.win(X, 116, 330, 200, 'The live app', 'code', { on: 0, now: ['1@app'] }) + h.txt(X + 26, 226, 'uses a prompt', { on: 0 }) + h.ar([[430, 216], [522, 216]], { on: 1, wait: '@logs' }) + h.paper(532, 116, 330, 200, 'Log', h.PLUM, { on: 0, now: ['1@logs'] }) + h.row(532, 222, 330, 'version', '3', { on: 1, now: ['1@version'], wait: '@version' }) + h.row(532, 274, 330, 'hash', '6db41d02', { on: 1, wait: '@used' });
    s += h.paper(X, 366, 440, 200, 'Not in a prompt', RED, { on: 0, now: ['2@secrets'] }) + h.txt(X + 66, 470, 'Secrets, such as an API key', { on: 2, wait: '@secrets' }) + h.no(X + 38, 462, { on: 2, wait: '@secrets' }) + h.txt(X + 66, 522, 'Data of customers', { on: 2, wait: '@customer' }) + h.no(X + 38, 514, { on: 2, wait: '@customer' });
    s += h.win(600, 366, 270, 200, 'Closed service', 'serve', { on: 0, now: ['3@closed', '4@store'] }) + h.raw(k.page(686, 476, 1.1, '#5E9698') + k.page(784, 476, 1.1, '#5E9698'), { on: 0, off: '4@go' }) + h.txt(735, 484, 'empty', { on: 4, wait: L(4, '@go') + 350 }, BM) + h.txt(735, 540, 'one owner', { on: 4, wait: '@company' }, { a: 'middle' });
    s += h.win(920, 116, 260, 450, 'Your place', 'code', { on: 5, now: ['5@place'] }, '#E6EFE6') + h.raw([0, 1, 2].map(function (i) { return k.page(988, 226 + i * 100, 1.2, '#5E9698') + text(1030, 234 + i * 100, 'Version ' + (i + 2)); }).join(''), { on: 5, wait: '@prompts' }) + h.tag('You control it', 1050, 516, { on: 5, now: ['5@control'], wait: '@control' });
    return { s: s };
  };

  S[20] = function () {
    var s = '', y = 272, c = function (x, w, a, b, o, col) { return h.card(x, y, w, [a, b], o, col); };
    s += h.fig('Sam', 150, 230, 1.2, { on: 0, now: ['1@sam'] }, { pose: 'phone' }, 0) + h.txt(210, 176, '+ briefly', { on: 0 }, B) + h.txt(210, 210, 'and an empty pager', { on: 0 }) + h.tag('A prompt is code', 640, 184, { on: 2, now: ['2@code'], wait: '@code' });
    s += c(90, 236, 'One builder', 'in your repo', { on: 3, now: ['3@builder'], wait: '@builder' }, h.TEAL) + c(386, 236, 'A new version', 'never edit live', { on: 4, now: ['4@never', '5@new'], wait: '@never' }) + c(682, 236, 'The golden set', 'decides', { on: 5, now: ['5@golden'], wait: '@golden' }, h.OLIVE) + c(978, 206, 'The log', 'version, hash', { on: 6, now: ['6@log'], wait: '@log' }, h.PLUM);
    s += h.ar([[334, 319], [378, 319]], { on: 4, wait: '@never' }) + h.ar([[630, 319], [674, 319]], { on: 5, wait: '@golden' }) + h.ar([[926, 319], [970, 319]], { on: 6, wait: '@log' });
    s += h.paper(90, 426, 1094, 180, 'Your task', NAVY, { on: 8, now: [7] }) + [['1  Delete one rule', '@delete', 116], ['2  Run the golden check', '@run', 440], ['3  Find the case that fails', '@find', 820]].map(function (q) { return h.txt(q[2], 546, q[0], { on: 8, wait: q[1] }); }).join('') + h.ar([[326, 538], [428, 538]], { on: 8, wait: '@run' }) + h.ar([[704, 538], [808, 538]], { on: 8, wait: '@find' });
    return { s: s };
  };
})();
