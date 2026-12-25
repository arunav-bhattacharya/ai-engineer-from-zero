/* Steps 1 to 9: half of an answer, the pipeline, the library, search as a tool, the router. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, X = 96, RT = { s: 'font-weight:650;fill:#8E4636' };

  // step 1: the rule is there, the payment is not
  S[1] = function () {
    var C = k.chatPlace({ name: 'Olivia', app: 'Help chat of Acme BillPay', x: 236, y: 112, w: 440, h: 450, nx: 146, ny: 440 }), s = C.who({ on: 0, now: ['1@olivia'] }) + C.win({ on: 0, now: ['1@chat'] }), x = 770, w = 414;
    s += C.q(184, ['My payment failed.', 'Will you try it again?'], { on: 1, now: ['2@again'], wait: '@failed' }) + C.a(306, ['We do not retry', 'a returned payment.', 'You must make a new one.'], { on: 3, now: ['3@rule'], wait: '@retry' });
    s += t.paper(x, 112, w, 170, 'Help docs', t.TEAL, { on: 0, now: ['3@rule'] }) + t.txt(x + 24, 210, 'No second try.', { on: 0 }) + t.txt(x + 24, 246, 'Make a new payment.', { on: 0 }) + t.left(x - 10, 690, 197, { on: 3, wait: '@finds' });
    s += t.paper(x, 340, w, 170, 'Her payment', t.PLUM, { on: 4, now: ['4@payment', '5@happened'], wait: '@checks' }) + t.dash(x + 24, 412, w - 48, 74, 'Nobody looked', { on: 4, wait: '@payment' }) + t.tag('Half of an answer', x + w / 2, 560, { on: 5, now: ['5@half'], wait: '@half' });
    return { s: s };
  };

  // step 2: the question of the video, and the fixed path
  S[2] = function () {
    var s = '', y = 402;
    s += t.card(X, 116, 520, ['An agent can', 'check the payment and search the rules'], { on: 0, now: ['1@agent'] }) + t.card(668, 116, 516, ['Is it the better bot', 'for every question?'], { on: 2, now: ['2@better', '3@question'], wait: '@agent' }, t.PLUM);
    s += t.txt(X, 306, 'The bot of today: a pipeline', { on: 0 }, B);
    s += t.box(X, y, 200, 'chat', 'Question', { on: 0 }) + t.right(304, 340, y, { on: 0 }) + t.box(348, y, 236, 'data', 'Search once', { on: 0, now: ['5@steps', '6@searches'] }) + t.right(592, 628, y, { on: 0 }) + t.box(636, y, 230, 'code', 'Does it fit?', { on: 0, now: ['5@steps', '6@refuses'] }) + t.right(874, 910, y, { on: 0 }) + t.box(918, y, 266, 'chat', 'Answer, sources', { on: 0, now: ['5@steps', '6@answers'] });
    s += t.tag('The same steps for each question', 430, 474, { on: 5, now: ['5@same'], wait: '@same' }) + t.tag('If not: refuse', 770, 474, { on: 6, now: ['6@refuses'], wait: '@refuses' });
    s += t.dash(X, 536, 488, 76, 'The account of Olivia', { on: 7, wait: '@account' }) + t.tag('No step reads it', 720, 574, { on: 7, now: ['7@step'], wait: '@reads' });
    return { s: s };
  };

  // step 3: the clerk with the slips
  S[3] = function () {
    var s = t.lib(t.CLK, { on: 0 }, ['3@clerk', '4@he']), x = 724, w = 460;
    s += t.thing('Figure', 70, -42, 0, { on: 0, now: ['1@olivia', '5@she'] }, Object.assign({ flip: 1 }, k.CAST.Olivia)) + t.thing('Books', -52, 14, 37, { on: 3, now: ['3@books'], wait: '@books' }, {}, 16, 9);
    s += t.tag('Clerk', 220, 600, { on: 3, now: ['3@clerk'], wait: '@clerk' }) + t.tag('Olivia', 420, 600, { on: 0, now: ['1@olivia'] });
    s += t.paper(x, 112, w, 164, 'The slip of paper', '#B98D5E', { on: 0, now: ['2@slip', '4@slip'] }) + t.txt(x + 24, 212, 'My book is late.', { on: 0 }) + t.txt(x + 24, 248, 'What must I pay?', { on: 0 });
    s += t.down(x + w / 2, 286, 326, { on: 3, wait: '@fetches' }) + t.card(x, 334, w, ['The four best books'], { on: 3, now: ['3@four', '6@rules'], wait: '@four' }, t.TEAL) + t.tag('The same steps for each slip', x + w / 2, 440, { on: 4, now: ['4@same'], wait: '@same' });
    s += t.dash(x, 494, w, 80, 'The card of Olivia: not read', { on: 6, wait: '@card' });
    return { s: s };
  };

  // step 4: the librarian looks at the card first
  S[4] = function () {
    var s = t.lib(t.LIB, { on: 0 }, ['1@librarian', '2@she', '5@she']), x = 700, w = 484, m = x + w / 2;
    s += t.thing('Figure', 70, -42, 0, { on: 0, now: ['7@olivia'] }, Object.assign({ flip: 1 }, k.CAST.Olivia)) + t.thing('Books', -52, 14, 37, { on: 4, now: ['4@book'], wait: '@book' }, {}, 16, 9);
    s += t.tag('Librarian', 220, 600, { on: 0, now: ['1@librarian'] }) + t.tag('Olivia', 420, 600, { on: 0, now: ['7@olivia'] });
    s += t.card(x, 112, w, ['1. The card of Olivia', 'Her book is two weeks late.'], { on: 2, now: ['2@card', '3@late'], wait: '@card' }, t.PLUM);
    s += t.down(m, 216, 254, { on: 4, wait: '@now' }) + t.card(x, 262, w, ['2. The book with the rules', 'Two weeks late: see the list of fees.'], { on: 4, now: ['4@rules', '5@points'], wait: '@book' }, t.TEAL);
    s += t.down(m, 366, 404, { on: 5, wait: '@points' }) + t.card(x, 412, w, ['3. The second book', 'The fee for two weeks: 2 dollars.'], { on: 5, now: ['5@second'], wait: '@second' }, t.TEAL);
    s += t.ltag('Each step needs the last one', x, 548, { on: 6, now: ['6@step'], wait: '@depends' }) + t.ltag('The full answer', x, 600, { on: 7, now: ['7@full'], wait: '@full' }) + t.note(x + w, 607, 'Example text', { on: 2, wait: '@card' }, 'end');
    return { s: s };
  };

  // step 5: the library at the left, the app at the right
  S[5] = function () {
    var s = t.txt(236, 146, 'In the library', { on: 0 }, B) + t.txt(746, 146, 'In your app', { on: 1, wait: '@app' }, B);
    [['Clerk with the slips', 'The bot of today: one search', 2, '@clerk', '@bot', 'code', k.draw('Figure', 160, 246, 1.05, t.CLK)], ['Librarian', 'The new bot: the model picks', 3, '@librarian', '@new', 'model', k.draw('Figure', 160, 346, 1.05, t.LIB)], ['Card of Olivia', 'The record of her payment', 4, '@card', '@record', 'data', k.draw('CardBox', 160, 430, 1.7)], ['Books', 'The help docs', 5, '@books', '@help', 'data', k.draw('Books', 160, 528, 1.9)]].forEach(function (q, i) {
      var y = 212 + i * 100;
      s += part(q[6], KP({ on: 0 })) + part('<rect class="hl" x="222" y="' + (y - 28) + '" width="300" height="56" rx="10"/>' + text(236, y + 8, q[0]), KP({ on: 0, now: [q[2] + q[3]] })) + t.right(540, 676, y, { on: q[2], wait: q[4] });
      s += t.box(696, y, 440, q[5], q[1], { on: q[2], now: [q[2] + q[4]].concat(i === 1 ? ['7@model'] : []), wait: q[4] });
    });
    s += t.ltag('Knows when a search goes in circles', 160, 604, { on: 6, now: ['6@knows'], wait: '@knows' }) + t.ltag('Your code limits the steps', 696, 604, { on: 7, now: ['7@code'], wait: '@code' });
    return { s: s };
  };

  // step 6: the model picks
  S[6] = function () {
    var s = k.brain(250, 367, 1.1, 'm6', { on: 0, now: ['3@model'] }, 'Model'), x = 640, w = 544;
    s += t.box(x, 232, w, 'data', 'Search the help docs', { on: 0, now: ['1@search', '4@search'] }) + t.tag('A tool', x + 54, 146, { on: 1, now: ['1@tool'], wait: '@tool' }) + t.txt(x + 122, 154, 'a function that the model can ask for', { on: 2, wait: '@function' });
    [[232, 4, '@search'], [322, 4, '@again'], [412, 4, '@account'], [502, 4, '@answer']].forEach(function (q, i) { s += t.ar('M366,367 H454 V' + q[0] + ' H' + (x - 24), [x - 12, q[0]], { on: i ? 4 : 3, wait: i ? q[2] : '@picks' }); });
    s += t.box(x, 322, w, 'data', 'Search again with other words', { on: 4, now: ['4@again'], wait: '@again' }) + t.box(x, 412, w, 'data', 'Read the account', { on: 4, now: ['4@account'], wait: '@account' }) + t.box(x, 502, w, 'chat', 'Answer', { on: 4, now: ['4@answer'], wait: '@answer' });
    s += t.tag('It picks each next step', 250, 226, { on: 3, now: ['3@picks'], wait: '@picks' }) + t.tag('Agentic RAG', 250, 566, { on: 5, now: ['5@agentic'], wait: '@agentic' });
    return { s: s };
  };

  // step 7: the same parts, a fixed path or a picked path
  S[7] = function () {
    var s = '', w = 330, cx = 680;
    ['Search', 'Limits', 'Checks'].forEach(function (q, i) { s += t.box(X + i * 379, 160, w, i ? 'code' : 'data', q, { on: 0, now: ['1@parts', '2@' + ['search', 'limits', 'checks'][i]] }); });
    s += t.tag('The same code', 262, 240, { on: 2, now: ['2@same'], wait: '@same' }) + t.tag('Now each one sits behind a tool', 640, 240, { on: 2, now: ['2@tools'], wait: '@tools' });
    s += t.sheet(X, 310, 500, 300, { on: 0, now: ['3@pipeline'] }) + t.txt(X + 24, 352, 'A pipeline: a fixed path', { on: 0 }, B);
    [0, 1, 2].forEach(function (i) { var y = 470, x = X + 34 + i * 156; s += t.box(x, y, 118, '', String(i + 1), { on: 3, wait: L(3, '@fixes') + i * 200 }) + (i ? t.right(x - 36, x - 4, y, { on: 3, wait: L(3, '@fixes') + i * 200 }) : ''); });
    s += t.sheet(cx, 310, 504, 300, { on: 0, now: ['4@agent'] }) + t.txt(cx + 24, 352, 'An agent: it picks the path', { on: 0 }, B) + k.brain(cx + 100, 470, .7, 'm7', { on: 0 }, 0);
    [0, 1, 2].forEach(function (i) { var y = 396 + i * 74; var q0 = [cx + 178, 470 + (i - 1) * 16], q1 = [cx + 314, y], a = Math.atan2(q1[1] - q0[1], q1[0] - q0[0]); s += t.ar('M' + q0 + ' L' + (q1[0] - 11 * Math.cos(a)) + ',' + (q1[1] - 11 * Math.sin(a)), q1, { on: 4, wait: L(4, '@picks') + i * 200 }, NAVY, { a: a * 180 / Math.PI }) + t.box(cx + 326, y, 140, '', ['Search', 'Account', 'Answer'][i], { on: 4, wait: L(4, '@picks') + i * 200 }, { h: 54 }); });
    return { s: s };
  };

  // step 8: the router and its labels
  S[8] = function () {
    var s = '', x = 480, w = 704, col = 390, R = function (y, a, m, g, b, now) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 34) + '" width="' + (w - 24) + '" height="76" rx="8"/>' + k.mono(x + 24, y, a), KP({ on: 2, now: now, wait: L(2, '@label') + 200 })) + t.txt(x + 24, y + 32, m, { on: b, wait: g[2] }, { s: 'fill:#5F6B85' }) + g[0].map(function (q, i) { return t.txt(x + col, y + (g[0].length > 1 ? i * 32 : 16), q, { on: b, wait: g[1] }, B); }).join(''); };
    s += t.win(X, 116, 290, 330, 'One small call', 'model', { on: 0, now: ['2@call'] }) + k.brain(X + 145, 280, .85, 'm8', { on: 0, now: ['1@model'] }, 0) + t.tag('Router', X + 145, 404, { on: 3, now: ['3@router'], wait: '@router' }) + t.msg(X, 510, ['A new message'], { on: 2, now: ['2@message'], wait: '@message' }, { fill: '#DCE5F4' }) + t.ar('M' + (X + 90) + ',500 V466', [X + 90, 454], { on: 2, wait: '@message' }, NAVY, { a: -90 }) + t.right(394, 470, 280, { on: 2, wait: '@label' });
    s += t.paper(x, 116, w, 370, 'Label', t.TEAL, { on: 2, now: ['2@label'], wait: '@label' }) + t.txt(x + col, 157, 'What it gets', { on: 4, wait: '@greeting' }, B);
    s += R(222, 'direct', '“Hi there!”', [['A short reply'], '@short', '@greeting'], 4, ['4@greeting']) + R(322, 'docs', '“How much is the late fee?”', [['Search tools'], '@tools', '@rules'], 5, ['5@rules', '7@question']) + R(422, 'account', '“Did my payment fail?”', [['Search tools', 'Account tools'], '@search', '@payment'], 6, ['6@payment']);
    s += t.tag('A question about fees never sees a payment tool', x + w / 2, 548, { on: 7, now: ['7@never'], wait: '@never' });
    return { s: s };
  };

  // step 9: two messages, two paths
  S[9] = function () {
    var s = '', y1 = 206, y2 = 352;
    s += t.pers('Olivia', 142, 250, 1.45, { on: 0, now: ['1@olivia'] }, { pose: 'phone' }) + t.msg(210, y1 - 24, ['My payment PAY-0043 failed.'], { on: 0, now: ['1@names'] }, { fill: '#DCE5F4' }) + t.right(578, 618, y1, { on: 1, wait: '@router' });
    s += t.win(628, 130, 190, 300, 'Router', 'model', { on: 0, now: ['1@router', '3@router'] }) + k.brain(723, 300, .62, 'm9', { on: 0 }, 0);
    s += t.right(830, 886, y1, { on: 1, wait: '@opens' }) + t.box(900, y1, 284, 'data', 'Account path', { on: 1, now: ['1@account'], wait: '@account' });
    s += t.msg(210, y2 - 24, ['A message that is not clear'], { on: 2, now: ['2@clear'], wait: '@label' }) + t.right(578, 618, y2, { on: 2, wait: '@clear' }) + t.right(830, 886, y2, { on: 3, wait: '@picks' }) + t.box(900, y2, 284, 'data', 'Docs path', { on: 3, now: ['3@docs'], wait: '@docs' });
    s += t.card(X, 478, 300, ['One search too many', 'costs little'], { on: 4, now: ['4@search'], wait: '@search' }, GREEN) + t.card(424, 478, 376, ['A guess', 'can be wrong for a customer'], { on: 4, now: ['4@guess'], wait: '@guess' }, t.RED) + t.card(828, 478, 356, ['Each path', 'gets only the tools it needs'], { on: 5, now: ['5@tools'], wait: '@path' });
    return { s: s };
  };
})();
KIT.w3.mid({ 1: 25, 8: 35, 9: 40, 6: 25 });
