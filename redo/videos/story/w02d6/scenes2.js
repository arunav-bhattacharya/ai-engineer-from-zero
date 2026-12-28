/* Steps 9 to 17: the run, the prompt, new messages, the choice, the price, effort, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.work, o = h.o, T = k.tokd, C = h.C, B = h.B, bold = h.bold, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, duo = h.duo;
  var LATE = '<tspan fill="#FFA39A">WRONG  OTHER  (expected BILLING)  Why is there a late fee on my statement?</tspan>', CODE = '<tspan fill="#FFA39A">WRONG  OTHER  (expected LOGIN)    The code by text message never arrives, ...</tspan>';
  S[10] = function () {
    var L = function (b, now, wt) { return { on: b, now: now, wait: wt }; };
    k.dir = 'bot';
    var s = h.shell(96, 112, 1088, 8, 'Terminal: only the counts and the wrong lines', [
      ['$ uv run python compare_models.py', L(1, ['1@script'], 0), 0, ['ty10', k.when(1, '@runs', 0), 46]],
      ['##### ollama / qwen3.5:4b', L(1, [], '@compares')],
      [CODE, L(1, ['4@reads', '5@code', '6@login'], '@compares+150'), 1], [LATE, L(1, ['4@reads'], '@compares+300'), 1],
      ['qwen3.5:4b: 6 of 8 right', L(1, ['3@six'], '@compares+450')],
      ['##### ollama / qwen3.5:9b', L(1, [], '@compares+800')],
      [CODE, L(1, ['4@reads', '5@code', '6@login'], '@compares+950'), 1],
      ['qwen3.5:9b: 7 of 8 right', L(1, ['2@seven'], '@compares+1100')]], { on: 0 });
    s += duo(96, 506, 330, 'The larger model', '7 of 8: it passes', o('2@larger', '2@larger'), GREEN, {}, o('2@passes')) + duo(446, 506, 330, 'The small model', '6 of 8: too weak?', o('3@small', '3@small'), h.RED, {}, o('3@weak')) + duo(796, 506, 388, 'The same mistake', 'Is it the fault of the models?', o('7@same', '7@mistake'), NAVY, {}, o('7@fault'));
    return k.typed({ s: s, dy: 4 }, 7);
  };
  S[11] = function () {
    var s = h.file(96, 112, 1088, 'compare_models.py', [['RULE = (' + T.s('"Classify the ticket as BILLING, LOGIN or OTHER. "'), { now: ['1@reads', '2@names'] }],
      [T.s('        "BILLING is about charges, fees, payments and money. "'), { on: 3, now: ['3@adds'], wait: '@adds' }, 'add'], [T.s('        "LOGIN is about sign-in, passwords, codes and locked accounts. "'), { on: 3, now: ['4@login'], wait: '@adds+200' }, 'add'], [T.s('        "OTHER is all else. "'), { on: 3, wait: '@adds+400' }, 'add'],
      [T.s('        "Reply with one word."') + ')', {}]], { on: 0, now: ['1@prompt'] }, '');
    s += h.tag('What do the words mean?', 300, 424, { on: 2, off: 5, now: ['2@mean'], wait: '@mean' });
    k.dir = 'bot';
    s += h.shell(96, 400, 700, 3, 'Terminal', [['$ uv run python compare_models.py', { on: 5, now: ['5@runs'], wait: 0 }, 0, ['ty11', 260, 45]], ['qwen3.5:4b: 8 of 8 right', { on: 6, now: ['6@small'], wait: '@small' }], ['qwen3.5:9b: 8 of 8 right', { on: 6, now: ['6@larger'], wait: '@larger' }]], { on: 5, wait: 0 });
    s += duo(826, 400, 358, 'First the wrong answers', 'Then a larger model', o('7@read', '7@wrong'), NAVY, {}, o('7@larger'));
    return k.typed({ s: s, dy: 8 }, 7);
  };
  S[12] = function () {
    var s = '', i, bad = { 7: 1, 8: 1 };
    s += h.paper(96, 112, 1088, 196, 'Twelve new messages: the small model', C.teal, o(0, '1@twelve'));
    for (i = 0; i < 12; i++) s += part(k.cell(144 + i * 50, 212, 'off', 40), { on: 0, off: 2, cls: 'keep' }) + part(k.cell(144 + i * 50, 212, bad[i] ? 'bad' : 'ok', 40), KP({ on: 2, wait: k.when(2, '@ten') + i * 50 }));
    s += h.b(760, 220, '10 of 12', o('2@ten', '2@ten')) + h.txt(124, 280, '“I have a new phone, and I get no code.”', o('3@phone', '')) + h.txt(620, 280, '“The app does not accept my fingerprint.”', o('3@fingerprint', ''));
    s += h.file(96, 330, 620, 'compare_models.py', [[T.s('"LOGIN is about sign-in, passwords,"'), {}], [T.s('" codes, fingerprints, a new phone"'), { now: ['4@words'] }, 'add'], [T.s('" and locked accounts. "'), {}]], { on: 4, now: [], wait: 0 });
    s += h.tag('All 20 messages in the test', 406, 566, o('4@twenty', '.'));
    s += h.paper(746, 330, 438, 236, '20 messages, 3 runs', C.grey, o('5@runs', '5@three')) + [['qwen3.5:4b', '19   19   19', '@nineteen'], ['qwen3.5:9b', '20   20   20', '@gets+1500']].map(function (r, j) { return part('<rect class="hl" x="758" y="' + (412 + j * 48) + '" width="414" height="44" rx="8"/>' + r[1].split('   ').map(function (n, z) { return text(990 + z * 74, 442 + j * 48, n, { a: 'middle' }); }).join(''), KP({ on: 6, now: ['6@' + (j ? 'larger' : 'small')], wait: j ? '@larger' : '@small' })) + part(text(772, 442 + j * 48, r[0], B), KP({ on: 5, wait: k.when(5, '@three') + j * 200 })); }).join('') + part(text(772, 546, 'The goal, 7 of 8, is 18 of 20.', { c: 'k' }), KP(o('7@goal', '')));
    s += h.tag('Good enough', 965, 604, o('7@enough', '.'));
    return { s: s, dy: 4 };
  };
  S[13] = function () {
    var s = '', R = [['Right', '19 of 20', '20 of 20', 1, '@pass'], ['Price', 'none', 'none', 2, '@price'], ['Memory', '4 GB', '7.6 GB', 3, '@memory'], ['Wait', '0.12 s', '0.25 s', 3, '@answers']];
    s += h.sheet(96, 112, 520, 246, o(0)) + h.b(280, 148, 'qwen3.5:4b', o(0, '')) + h.b(450, 148, 'qwen3.5:9b', o(0)) + R.map(function (r, i) { var y = 196 + i * 46; return part('<path d="M116,' + (y - 32) + ' H596" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o(0))) + part('<rect class="hl" x="106" y="' + (y - 29) + '" width="500" height="40" rx="8"/>' + text(124, y, r[0], B) + text(280, y, r[1]) + text(450, y, r[2]), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); }).join('');
    s += h.file(646, 112, 538, 'settings.py', [['BOT = ' + T.s('"card-bills"')], ['MODEL = ' + T.s('""'), { off: 4 }], ['EFFORT = ' + T.s('"none"')]], { on: 0 }) + w.src(658, 228, 514, 2, 'MODEL = ' + T.s('"qwen3.5:4b"') + T.c('  # December 2026'), { on: 4, now: ['4@name', '4@date'], wait: 0 }, 'add');
    s += h.file(96, 384, 520, 'test_model.py', [[T.k('def') + ' ' + T.f('test_model') + '():'], ['    right = ' + T.f('count_right') + '(MODEL)', {}], ['    ' + T.k('assert') + ' right >= ' + T.n('18'), { now: ['5@goal'] }]], { on: 5, now: ['5@test'], wait: 0 });
    k.dir = 'bot';
    s += h.shell(646, 326, 538, 2, 'Terminal', [['$ uv run pytest test_model.py', { on: 6, wait: 0 }], ['1 passed', { on: 6, now: ['6@passes'], wait: '@passes' }]], { on: 6, wait: 0 });
    s += k.work.pr(646, 492, 538, 126, 'A model for the support bot', 12, { on: 7, now: ['7@pull'], wait: '@pull' }) + part(text(672, 592, '19 of 20, 0.12 seconds, 4 GB', B), KP(o('7@numbers', '')));
    return { s: s, dy: 4 };
  };
  S[14] = function () {
    var s = '', cx = [560, 860], cell = function (r, c, t, p, now, b) { return part('<rect class="hl" x="' + (cx[c] - 96) + '" y="' + (r - 30) + '" width="238" height="44" rx="8"/>' + text(cx[c] + 124, r, t, { a: 'end', s: b ? bold : '' }), KP(o(p, now === undefined ? '.' : now))); };
    s += part(k.logo('claude', 124, 136, 34), KP(o(0))) + h.b(154, 144, 'Claude is on the list again', o(0, '')) + h.tag('Allowed by the security team', 620, 136, o(0, '1@allows', 2));
    s += ['Why', ' is', ' there', ' a', ' late', ' fee', '?'].map(function (q, i) { return part('<rect x="' + (790 + i * 56) + '" y="112" width="52" height="44" rx="8" fill="' + ['#E6ECF6', '#EAF1E8'][i % 2] + '"/>' + text(816 + i * 56, 142, q.trim(), { a: 'middle', s: 'font-size:20px' }), KP({ on: 2, wait: k.when(2, '@pieces') + i * 90 })); }).join('') + h.note(790, 186, 'Each piece is a token.', o('2@tokens'));
    s += h.sheet(96, 206, 1088, 256, o('2@reads')) + h.b(684, 242, 'It reads', o('2@reads'), 'end') + h.b(984, 242, 'It writes', o('2@writes'), 'end') + h.b(1160, 242, 'Sum', o('6@pays'), 'end');
    s += [['Tokens for one question', 3, '@question'], ['Tokens for 10,000 questions', 4, '@ten'], ['Price of one million, Haiku 5.5', 5, '@haiku'], ['Cost of a month', 6, '@pays']].map(function (r, i) { return part('<path d="M116,' + (258 + i * 50) + ' H1164" stroke="#E3E7EF" stroke-width="1.6"/>' + text(124, 292 + i * 50, r[0], i === 3 ? B : {}), KP({ on: r[1], wait: r[2] })); }).join('');
    s += cell(292, 0, '2,000', '3@two') + cell(292, 1, '300', '3@three') + cell(342, 0, '20 million', '4@twenty') + cell(342, 1, '3 million', '4@three') + cell(392, 0, '$0.10', '5@ten') + cell(392, 1, '$0.50', '5@fifty') + cell(442, 0, '$2.00', '6@two', undefined, 1) + cell(442, 1, '$1.50', '6@fifty', undefined, 1) + part(text(1160, 442, '$3.50', { a: 'end', s: bold }), KP(o('6@output', '')));
    s += h.txt(96, 522, 'Claude Haiku 5.5', o('6@output')) + h.bar(320, 496, 15, 38, C.teal, '$3.50', o('6@output', '')) + h.txt(96, 582, 'Claude Opus 5.6', o('7@opus')) + h.bar(320, 556, 600, 38, NAVY, '$140', o('7@forty', '7@forty'));
    return { s: s + h.note(1184, 522, 'List prices, December 2026', o('5@haiku'), 'end'), dy: 6 };
  };
  S[15] = function () {
    k.dir = 'bot';
    var s = '', U = 24, X = 330, run = function (y, b, f, a, c, n1, n2) { return h.shell(96, y, 1088, 2, 'Terminal', [['$ ollama run qwen3.5:4b --verbose --think=' + f + ' "Why might a card payment ..."', { on: b, now: [n1], wait: 200 }], ['eval count: ' + a + ' tokens    total duration: ' + c, { on: b + 1, now: [n2], wait: '@' + (b === 2 ? 'fifty' : 'one') }]], { on: b, wait: 0 }); };
    s += k.llm(170, 200, 1, 'm14', { on: 0, off: 2, now: ['1@models'] }) + h.ar('M262,200 H330', [342, 200], { on: 1, off: 2, wait: '@think' }) + h.card(358, 158, 330, ['Hidden text', 'It thinks first'], { on: 1, off: 2, now: ['1@think'], wait: '@think' }) + h.ar('M700,200 H768', [780, 200], { on: 1, off: 2, wait: '@answer' }) + h.card(796, 158, 330, ['The answer', 'The user sees only this'], { on: 1, off: 2, now: ['1@answer'], wait: '@answer' }, GREEN);
    s += run(112, 2, 'false', 'about 50', 'about 1 s', '2@no', '3@fifty') + run(268, 4, 'true', 'about 1,800', 'about 29 s', '4@setting', '5@one');
    s += h.txt(96, 460, 'With no thinking', o('3@one')) + h.bar(X, 434, U, 38, C.teal, '1 second', o('3@one', '3@second')) + h.txt(96, 516, 'With thinking', o('5@waits')) + h.bar(X, 490, U * 29, 38, NAVY, '29 seconds', o('5@waits', '5@seconds'));
    s += duo(96, 546, 600, 'The user sees a short answer', 'You pay for the hidden text too', o('6@user', '6@short'), h.RED, {}, o('6@hidden')) + duo(726, 546, 458, 'This setting: effort', 'none, low, medium, high', o('7@effort', '7@effort'), NAVY, {}, o('7@none'));
    return { s: s, dy: 2 };
  };
  S[16] = function () {
    var s = '', X = 150, W = 474, RX = 756, RW = 428, Y = [122, 294, 466], P = [
      ['Do you only try an idea?', 'On your own laptop', 'Take the model you have', 'And test later', 2, 3, '@laptop', '@take', '@later', C.grey],
      ['Do customers use the result?', 'A support bot, or a search', 'Write your own test', 'Before you choose', 4, 5, '@support', '@write', '@before', NAVY],
      ['A new model, a new price?', 'It is in the news', 'Run the same test again', 'It takes only one afternoon', 6, 7, '@price', '@run', '@afternoon', NAVY]];
    P.forEach(function (r, i) {
      var y = Y[i], g = { on: r[5], now: [r[5]], wait: r[7] };
      s += h.num(112, y + 47, i + 1, { on: i ? 1 : 0, now: [r[4]], wait: i ? '@three+' + i * 250 : 0 }) + duo(X, y, W, r[0], r[1], { on: r[4], now: [r[4]], wait: 0 }, '#8DA3C4', 0, { on: r[4], wait: r[6] });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[9] === NAVY ? NAVY : GREEN) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += duo(RX, y, RW, r[2], r[3], g, r[9], {}, { on: r[5], wait: r[8] });
      if (i < 2) s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], { on: P[i + 1][4], now: [], wait: 0 }, '#8793AC', { a: 90 }) + w.txt(X + 82, y + 142, 'Next question', { on: P[i + 1][4], wait: 0 }, { c: 'k' });
    });
    return { s: s, dy: 10 };
  };
  S[17] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 114, CO = [['Do', '#E3EFE3', [
      ['Check the hard limits first', 'No score repairs a fail', 2, '@check', '@score'],
      ['Set your goal before the test', 'So you do not change it later', 3, '@set', '@change'],
      ['Give each model the same test', 'Only then you can compare', 4, '@give', '@compare'],
      ['Write the name and the date', 'Your team knows what runs', 5, '@write', '@team']]],
      ['Do not', '#F6E9E3', [
      ['Take a model for its fame', 'Fame does not know your task', 6, '@take', '@fame'],
      ['Blame the model first', 'The fault can be in your prompt', 7, '@blame', '@fault'],
      ['Put customer data in the test', 'Each vendor in the test gets it', 8, '@put', '@vendor'],
      ['Use the largest for each task', 'Easy work does not need it', 9, '@use', '@easy']]]];
    CO.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: r[2], wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };
})();
