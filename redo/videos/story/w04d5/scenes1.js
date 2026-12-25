/* Steps 1 to 10: the pager of Sam, why a prompt change is hard, the only recipe card, the builder, the slots, version four. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = h.RED, B = h.B, tok = k.tok, R = h.R, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var GR = { a: 'end', s: 'font-weight:650;fill:#4C7A57' }, BR = { a: 'end', s: 'font-weight:650;fill:#8E4636' };

  S[1] = function () {
    var s = '', X = 88, W = 336, P = 760, Y = 128;
    s += h.paper(P, Y, 270, 330, 'Pager', NAVY, { on: 2, now: ['5@summary'] }) + h.fig('Sam', 1120, 470, 1.5, { on: 0, now: ['1@sam', '5@sam'] }, { flip: 1, pose: 'phone' });
    s += h.paper(X, 112, W, 214, 'Ticket of a customer', h.OLIVE, { on: 0, now: ['2@ticket'] }, ['Paid $142.50 for electric', 'on Monday, ref BP-20931,', 'biller never got it.']);
    s += h.paper(X, 356, W, 256, 'Prompt', h.TEAL, { on: 2, now: ['3@prompt'], wait: '@model' }, ['Reply with four lines:', 'Issue, Amount,', 'Account, Next step']);
    s += h.net(572, 220, .8, 'a1', { on: 2, now: ['2@model'], wait: '@model' }) + h.ar([[432, 220], [488, 220]], { on: 2, wait: '@ticket' }) + h.ar([[432, 400], [462, 400], [462, 262], [494, 262]], { on: 2, wait: '@model' });
    s += h.ar([[572, 334], [572, 408]], { on: 2, wait: '@four' }) + h.win(482, 416, 180, 110, 'Code', 'code', { on: 2, now: ['5@code'], wait: '@four' }, '#EDF1F8') + h.txt(572, 500, 'reads 4 lines', { on: 2, wait: '@four' }, { a: 'middle' });
    s += h.ar([[670, 440], [752, 440]], { on: 2, off: '5@fails', wait: '@pager' }) + h.four(P + 26, Y + 104, 222, { on: 2, off: '4@now', wait: '@pager' }, 48);
    s += part(k.label(0, 574, '+ briefly', null, { left: X + 26 }), { on: 3, now: ['3@briefly'], wait: '@briefly' });
    s += h.raw(text(P + 26, Y + 104, 'Issue', B) + h.bar(P + 98, Y + 96, 146), { on: 4, off: '5@fails', wait: '@line' }) + h.tag('One line', P + 135, Y + 158, { on: 4, off: '5@fails', now: ['4@line'], wait: '@line' });
    s += h.raw(k.cross(572, 556), { on: 5, wait: '@fails' }) + h.txt(P + 135, Y + 190, 'No summary', { on: 5, wait: '@no' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('a1', mv, [L(2, '@model')]); } } };
  };

  S[2] = function () {
    var s = '', X = 100, W = 380;
    s += h.paper(X, 150, W, 256, 'Live prompt', h.TEAL, { on: 0, now: ['2@prompt'] }, ['Reply with four lines:', 'Issue, Amount,', 'Account, Next step']) + part(k.label(0, 372, '+ briefly', null, { left: X + 26 }), { on: 0, now: ['1@word'] });
    s += h.tag('No test', X + W / 2, 446, { on: 1, now: ['1@test'], wait: '@nobody' });
    s += h.net(640, 264, .72, 'a2', { on: 2, now: ['2@system'], wait: '@system' }) + h.win(770, 210, 170, 110, 'Code', 'code', { on: 2, now: ['2@system'], wait: '@system' }) + h.txt(855, 296, 'reads 4 lines', { on: 2, wait: '@system' }, { a: 'middle' }) + h.fig('Sam', 1090, 330, 1.3, { on: 2, now: ['2@system'], wait: '@system' }, { flip: 1, pose: 'phone' });
    s += h.ar([[488, 264], [562, 264]], { on: 2, wait: '@system' }) + h.ar([[714, 264], [762, 264]], { on: 2, wait: '@system' }) + h.ar([[948, 264], [1040, 264]], { on: 2, wait: '@system' });
    s += h.card(560, 470, 600, ['How do you change a live prompt', 'and not break the system around it?'], { on: 2, now: [3], wait: '@around' });
    return { s: s };
  };

  S[3] = function () {
    var s = '', y = 290;
    s += h.tag('A prompt change', 340, 140, { on: 0, now: ['1@prompt'] }) + h.txt(640, 148, 'can do as much as', { on: 1, wait: '@change' }, { a: 'middle' }) + h.tag('A code change', 930, 140, { on: 1, now: ['1@code'], wait: '@code' });
    s += h.paper(90, 200, 340, 380, 'The format changed', RED, { on: 2, now: ['2@format'] }) + h.four(116, y + 4, 288, { on: 2, wait: '@format' }, 36) + h.ar([[260, 420], [260, 470]], { on: 2, wait: '@reply' }) + h.raw(text(116, 512, 'Issue', B) + h.bar(240, 504, 150), { on: 2, wait: '@reply' }) + h.note(116, 548, 'one line', { on: 2, wait: '@reply' });
    s += h.paper(460, 200, 340, 380, 'Which prompt was it?', h.PLUM, { on: 4, now: ['4@debug'] }) + h.tag('Prompt A', 546, 306, { on: 4, now: ['4@prompt'], wait: '@prompt' }) + h.tag('Prompt B', 714, 306, { on: 4, now: ['4@prompt'], wait: '@prompt' }) + h.ar([[540, 334], [600, 426]], { on: 4, wait: '@produced' }, '#8793AC', { dash: 1 }) + h.ar([[716, 334], [656, 426]], { on: 4, wait: '@produced' }, '#8793AC', { dash: 1 }) + h.tag('A strange answer', 630, 454, { on: 4, now: ['4@answer'], wait: '@answer' }) + h.txt(630, 532, 'You cannot debug it', { on: 4, wait: '@cannot' }, { a: 'middle' });
    s += h.paper(830, 200, 340, 380, 'A new model', NAVY, { on: 5, now: ['5@model'] }) + h.net(918, 356, .56, 'a3', { on: 5, wait: '@new' }, 'Old') + h.net(1082, 356, .56, 'b3', { on: 5, now: ['5@model'], wait: '@model' }, 'New') + h.ar([[976, 356], [1024, 356]], { on: 5, wait: '@model' }) + h.txt(1000, 532, 'No file changed', { on: 5, wait: '@nobody' }, { a: 'middle' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 96, W = 440, Z = 700, V = 460;
    s += h.win(X, 118, W, 270, 'Servers of OpenAI', 'serve', { on: 0, now: ['1@servers'] }) + [0, 1, 2].map(function (i) { return h.raw(k.page(X + 90 + i * 130, 238, 1.5, '#5E9698') + text(X + 90 + i * 130, 312, 'prompt', { a: 'middle' }), { on: 1, wait: L(1, '@stored') + i * 200 }); }).join('');
    s += h.tag('Closed: November 30, 2026', X + W / 2, 352, { on: 2, now: ['2@closed'], wait: '@closed' });
    s += h.win(Z, 118, V, 270, 'Your own code', 'code', { on: 3, now: ['3@code'] }) + h.mono(Z + 30, 226, 'prompts/', { on: 3, wait: '@code' }) + h.mono(Z + 30, 264, '  ticket_summary.py', { on: 3, wait: '@code' }) + h.ar([[X + W + 14, 238], [Z - 10, 238]], { on: 3, wait: '@move' });
    s += h.ltag('Review', Z + 30, 330, { on: 3, now: ['3@review'], wait: '@review' }) + h.ok(Z + 160, 330, { on: 3, wait: '@review' }) + h.ltag('Tests', Z + 210, 330, { on: 3, now: ['3@tests'], wait: '@tests' }) + h.ok(Z + 320, 330, { on: 3, wait: '@tests' });
    s += h.paper(X, 440, 440, 160, 'A prompt that you edit live', RED, { on: 2, now: ['4@live'], wait: '@november' }, ['Old text gone, new text live']) + h.ar([[X + 454, 520], [Z - 10, 520]], { on: 4, wait: '@repair' }) + h.card(Z, 473, V, ['A quick repair', 'No way back to the old text'], { on: 4, now: ['4@back'], wait: '@repair' }, RED);
    return { s: s };
  };

  // the kitchen of Sam: one card, one dough, three foods
  S[5] = function () {
    var s = h.kitchen(['1@sam', '4@he']), X = 740, W = 430, Y = 112, f = 470;
    s += h.fr(3, { on: 0 }) + h.recipe(X, Y, W, 0, RED, { on: 2, now: ['2@recipe', '7@card'], wait: '@card' }) + h.row(X, Y + 152, W, 'Water', '300 g', { on: 2, off: '4@changes', wait: '@card' }) + h.row(X, Y + 152, W, 'Water', '350 g', { on: 4, now: ['4@water'], wait: '@changes' });
    s += h.onT('DoughBowl', -30, 0, { on: 3, wait: '@dough' }) + h.food('Loaf', X + 70, f, 2, { on: 3, now: ['4@bread', '5@bread'], wait: '@bread' }, 'Bread') + h.food('Rolls', X + 214, f, 2, { on: 3, wait: '@rolls' }, 'Rolls') + h.food('DoughPizza', X + 358, f, 2, { on: 3, off: '5@but', wait: '@pizza' }) + h.txt(X + 358, f + 58, 'Pizza', { on: 3, wait: '@pizza' }, { a: 'middle' }) + h.pic('DoughPizza', X + 358, f, 2, { on: 5, now: ['5@pizza'], wait: L(5, '@but') + 350 }, { bad: 1 }, 24);
    s += h.txt(X + 70, f + 92, 'too dry', { on: 4, off: '5@good', wait: '@dry' }, { a: 'middle' }) + h.txt(X + 70, f + 92, 'good', { on: 5, wait: L(5, '@good') + 300 }, { a: 'middle', s: 'font-weight:650;fill:#4C7A57' }) + h.txt(X + 358, f + 92, 'sticks', { on: 5, wait: '@sticks' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' });
    s += h.tag('Sam', 216, 610, { on: 0, now: ['1@sam', '4@he'] }) + h.ltag('Old amount: gone', X, 610, { on: 6, now: ['6@gone'], wait: '@old' }) + part(k.label(480, 610, 'Card = live prompt', h.at(R, 84, 38, 24)), { on: 7, now: ['7@prompt'], wait: '@prompt' }) + h.note(X + W, 378, 'Example numbers', { on: 2, wait: '@card' }, 'end');
    return { s: s };
  };

  S[6] = function () {
    var s = '';
    s += h.win(90, 140, 330, 300, 'Your repo', 'code', { on: 0, now: ['1@repo'] }) + h.mono(120, 250, 'prompts/', { on: 1, wait: '@folder' }) + part(k.hi(108, 292, 294) + k.mono(120, 300, '  ticket_summary.py', {}), { cls: 'code', on: 1, now: ['1@prompt'], wait: '@prompt' }) + h.txt(120, 372, 'git keeps each change', { on: 1, wait: '@git' });
    s += h.paper(500, 140, 320, 300, 'One function', h.TEAL, { on: 2, now: ['2@function', '4@it'] }) + h.mono(526, 248, tok.k('def') + ' build(ticket)', { on: 2, wait: '@name' }) + h.tag('Prompt builder', 660, 320, { on: 3, now: ['3@builder'], wait: '@builder' }) + h.ar([[428, 292], [492, 292]], { on: 2, wait: '@function' });
    s += h.paper(500, 486, 320, 124, 'The ticket', h.OLIVE, { on: 4, now: ['4@ticket'] }) + h.raw(h.bar(526, 572, 240), { on: 4, wait: '@takes' }) + h.ar([[660, 480], [660, 448]], { on: 4, wait: '@takes' });
    s += h.paper(900, 140, 280, 300, 'Finished prompt', NAVY, { on: 4, now: ['4@prompt'] }) + h.raw([230, 254, 278, 302].map(function (y, i) { return h.bar(926, y, [220, 190, 210, 120][i], '#A9C4C6'); }).join('') + [350, 374].map(function (y, i) { return h.bar(926, y, [200, 140][i], '#C3CBA6'); }).join(''), { on: 4, wait: '@returns' }) + h.ar([[828, 292], [892, 292]], { on: 4, wait: '@returns' }, GREEN);
    s += h.txt(1040, 480, 'fixed rules,', { on: 4, wait: '@finished' }, { a: 'middle' }) + h.txt(1040, 514, 'then the ticket', { on: 4, wait: '@finished' }, { a: 'middle' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 88, W = 690, Z = 812, V = 372;
    s += h.code(X, 112, W, 'prompts/ticket_summary.py (shortened)', [
      ['VERSION = ' + tok.n('3'), 0, ['5@version']],
      ['SYSTEM = ' + tok.s('"""You are a support analyst ..."""'), 0, ['2@rules', '3@prompt']],
      ['', 0],
      [tok.k('def') + ' build(ticket):', 0],
      ['    ' + tok.k('if not') + ' ticket.strip():', 0, ['4@empty']],
      ['        ' + tok.k('raise') + ' ValueError(' + tok.s('"ticket is empty"') + ')', 0, ['4@stops']],
      ['    ' + tok.k('return') + ' SYSTEM, [ticket in tags]', 0, ['2@ticket']],
      ['', 0],
      [tok.k('def') + ' fingerprint(): ' + tok.d('# the hash'), 0, ['5@hash', '6@hash']]], { on: 0 });
    s += h.card(Z, 112, V, ['1  Fixed rules first,', 'the ticket last'], { on: 2, now: ['2@puts'], wait: '@puts' }, h.TEAL) + h.txt(Z + 22, 236, 'The start stays the same', { on: 3, wait: '@cache' });
    s += h.card(Z, 272, V, ['2  An empty ticket stops', 'before a call to the model'], { on: 4, now: ['4@stops'], wait: '@stops' }, RED) + h.card(Z, 392, V, ['3  A version and a hash', 'version 3, hash 6db41d02'], { on: 5, now: ['5@version', '6@hash'], wait: '@version' });
    s += h.txt(Z + 22, 516, 'New text gives a new hash', { on: 6, wait: '@changes' }) + h.tag('One prompt, one builder, one place for review', X + W / 2, 596, { on: 7, now: [7], wait: '@prompt' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 90, W = 400, Z = 560, V = 610, sl = function (t) { return tok.n('{{' + t + '}}'); };
    s += h.paper(X, 116, W, 254, 'Template file', h.TEAL, { on: 0, now: ['1@template', '2@template'] }) + h.mono(X + 26, 214, 'Account: ' + sl('account'), { on: 0 }) + h.mono(X + 26, 254, '&lt;ticket&gt;', { on: 0 }) + h.mono(X + 26, 294, sl('ticket'), { on: 0 }) + h.mono(X + 26, 334, '&lt;/ticket&gt;', { on: 0 });
    s += h.ltag('Slot', X + 316, 146, { on: 2, now: ['2@slots'], wait: '@slots' }) + h.tag('Your code fills the slots', X + W / 2, 412, { on: 2, now: ['2@code'], wait: '@code' });
    s += h.paper(X, 460, W, 140, 'The customer types', h.OLIVE, { on: 3, now: ['3@customer', '4@slot'] }) + h.mono(X + 26, 562, 'I typed ' + sl('account'), { on: 3, wait: '@types' });
    s += h.paper(Z, 116, V, 200, 'Two passes', RED, { on: 5, now: ['5@two'] }) + h.mono(Z + 26, 220, '1  I typed ' + sl('account'), { on: 5, wait: '@times' }) + h.mono(Z + 26, 268, '2  I typed ' + tok.s('4471-0092'), { on: 5, wait: '@puts' }) + h.no(Z + 340, 260, { on: 5, wait: '@puts' }) + h.txt(Z + V - 26, 268, 'a real number', { on: 5, wait: '@real' }, BR);
    s += h.paper(Z, 366, V, 156, 'One pass', GREEN, { on: 7, now: ['6@one'] }) + h.mono(Z + 26, 472, '1  I typed ' + sl('account'), { on: 7, wait: '@text' }) + h.ok(Z + 356, 464, { on: 7, wait: '@stays' }) + h.txt(Z + V - 26, 472, 'not changed', { on: 7, wait: '@stays' }, Object.assign({}, GR)) + h.note(Z + V, 572, 'Example number', { on: 5, wait: '@real' }, 'end');
    s += h.ar([[X + W + 10, 530], [524, 530], [524, 216], [Z - 10, 216]], { on: 5, wait: '@fills' }) + h.ar([[524, 444], [Z - 10, 444]], { on: 6, wait: '@fill' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 90, W = 460, Z = 640, V = 530, sl = function (t) { return tok.n('{{' + t + '}}'); };
    s += h.paper(X, 116, W, 214, 'Template', h.TEAL, { on: 0 }) + h.mono(X + 26, 214, 'Channel: ' + sl('channel'), { on: 0 }) + h.mono(X + 26, 254, 'Ticket: ' + sl('ticket'), { on: 0 }) + part(k.hi(X + 12, 286, W - 24) + k.mono(X + 26, 294, 'Reply in ' + sl('language') + '.'), { cls: 'code', on: 0, now: ['1@slot', '2@slot', '3@missing'] });
    s += h.paper(X, 380, W, 214, 'After the fill', h.OLIVE, { on: 1, now: ['1@check'], wait: '@check' }) + h.mono(X + 26, 478, 'Channel: app', { on: 1, wait: '@check' }) + h.mono(X + 26, 518, 'Ticket: Paid twice ...', { on: 1, wait: '@check' }) + h.mono(X + 26, 558, 'Reply in ', { on: 1, wait: '@check' }) + h.raw('<g transform="translate(0 109) scale(1 .8)">' + k.slot(X + 160, 549, 150, '') + '</g>' + text(X + 235, 557, 'empty', { a: 'middle' }), { on: 1, wait: '@empty' }) + h.ar([[X + W / 2, 338], [X + W / 2, 372]], { on: 1, wait: '@check' });
    s += h.net(Z + 90, 210, .8, 'a9', { on: 2, now: ['2@model'], wait: '@model' }) + h.ar([[X + W + 10, 440], [596, 440], [596, 210], [Z + 6, 210]], { on: 2, wait: '@sends' }) + h.card(Z + 214, 166, V - 214, ['A strange prompt', 'and no error message'], { on: 2, now: ['2@error'], wait: '@strange' }, RED);
    s += h.paper(Z, 380, V, 160, 'Your code stops', NAVY, { on: 3, now: ['3@stop'], wait: '@code' }) + h.mono(Z + 26, 476, tok.d('ValueError') + ':', { on: 3, wait: '@stop' }) + h.mono(Z + 26, 514, "unfilled slots: ['language']", { on: 3, wait: '@name' }) + h.ar([[596, 440], [Z - 10, 440]], { on: 3, wait: '@code' });
    s += h.tag('Loud failure: good', Z + 118, 590, { on: 4, now: ['4@loud'], wait: '@loud' }) + h.tag('Prompt with a hole: bad', Z + 396, 590, { on: 4, now: ['4@hole'], wait: '@prompt' });
    return { s: s };
  };

  S[10] = function () {
    var s = '', a = 90, b = 480, W = 310, Z = 870, V = 310;
    s += h.paper(a, 150, W, 230, 'Version 3', h.TEAL, { on: 0, now: ['1@three', '6@three'] }) + h.raw([240, 268, 296].map(function (y, i) { return h.bar(a + 26, y, [250, 220, 240][i], '#A9C4C6'); }).join(''), { on: 0 }) + h.ltag('Live', a + 26, 340, { on: 0, off: '5@switch', now: ['1@runs'] }) + h.txt(a + 26, 348, 'Kept in the repo', { on: 5, wait: L(5, '@switch') + 400 });
    s += h.tag('Do not touch', a + W / 2, 424, { on: 2, off: 6, now: ['2@touch'], wait: '@touch' });
    s += h.paper(b, 150, W, 230, 'Version 4', NAVY, { on: 3, now: ['3@four'], wait: '@copy' }) + h.raw([240, 268].map(function (y, i) { return h.bar(b + 26, y, [250, 220][i], '#A9C4C6'); }).join(''), { on: 3, wait: '@four' }) + h.raw(h.bar(b + 26, 296, 190, NAVY), { on: 3, wait: '@change' }) + h.ar([[a + W + 10, 264], [b - 10, 264]], { on: 3, wait: '@copy' });
    s += h.tag('Test', b + W / 2, 424, { on: 4, now: ['4@test'], wait: '@test' }) + h.ok(b + W / 2 + 60, 424, { on: 5, wait: 0 }) + h.ltag('Live', b + 26, 340, { on: 5, wait: L(5, '@switch') + 400 });
    s += h.win(Z, 150, V, 230, 'Config', 'data', { on: 1, now: ['5@config'], wait: '@app' }, '#F6EBE7') + h.txt(Z + 26, 262, 'Active version', { on: 1, wait: '@app' }) + h.raw(k.label(Z + V - 56, 254, '3'), { on: 1, off: '5@switch', wait: '@three' }) + h.tag('4', Z + V - 56, 254, { on: 5, now: ['5@active'], wait: L(5, '@switch') + 400 }) + h.txt(Z + 26, 326, 'The app reads this', { on: 1, wait: '@app' });
    s += h.ar([[Z + 150, 388], [Z + 150, 540], [a + W / 2, 540], [a + W / 2, 388]], { on: 6, wait: '@way' }, GREEN) + h.tag('The way back: one setting', 635, 590, { on: 6, now: ['6@setting'], wait: '@back' });
    return { s: s };
  };
})();
