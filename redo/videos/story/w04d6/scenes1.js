/* Steps 1 to 10: the invented late fee, why a model guesses, what it costs, the newsroom, sources, a way out, the fact checker. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, tok = k.tok, X = 96, N = t.N;
  var chat = t.chat = function () { return k.chatPlace({ name: 'Helen', app: 'Bill app', x: 236, y: 112, w: 420, h: 440, nx: 146, ny: 440 }); };
  t.pers = function (name, x, y, z, o, f) { return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, k.CAST[name] || name, f)), KP(o)); };
  t.dash = function (x, y, w, h, s, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + t.RED + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) : ''), KP(o)); };

  // step 1: the question and the invented amount
  S[1] = function () {
    var C = chat(), s = C.who({ on: 0, now: ['1@helen'] }) + C.win({ on: 0 });
    s += C.q(186, ['What is your late fee?'], { on: 1, wait: '@what' }) + C.a(256, ['The late fee is $29.'], { on: 2, now: ['3@late'], wait: '@answers' }) + t.ltag('It sounds sure', 256, 356, { on: 4, now: ['4@sure'], wait: '@sounds' });
    s += k.brain(812, 208, .92, 'm1', { on: 2, now: ['5@model'], wait: '@bot' }, 'Model') + t.right(668, 712, 208, { on: 2, wait: '@bot' });
    s += t.paper(930, 118, 254, 190, 'The prompt', t.PLUM, { on: 5, now: ['5@policy'], wait: '@nobody' }) + t.dash(950, 196, 214, 92, 'No fee policy', { on: 5, wait: '@fee' });
    s += t.tag('$29 is made up', 1057, 356, { on: 5, now: ['5@made'], wait: '@made' }) + t.note(700, 610, 'Example of the page', { on: 2, wait: '@bot' });
    return { s: s };
  };

  // step 2: two answers with the same sound
  S[2] = function () {
    var s = t.pers('Helen', 160, 440, 1.75, { on: 0, now: ['1@helen'] }) + t.tag('Helen', 160, 492, { on: 0, now: ['1@helen'] });
    s += t.msg(330, 150, ['The late fee is $29.'], { on: 0, now: ['1@made'] }) + t.msg(330, 246, ['The late fee is $30.'], { on: 1, now: ['1@true'], wait: '@same' });
    s += t.txt(620, 180, 'Made up', { on: 1, wait: '@true' }, { s: 'font-weight:650;fill:#8E4636' }) + t.txt(620, 276, 'From the fee policy', { on: 1, wait: L(1, '@true') + 200 }, { s: 'font-weight:650;fill:#4C7A57' }) + t.tag('The same sound', 950, 220, { on: 1, now: ['1@same'], wait: '@sounds' });
    s += k.brain(980, 440, .85, 'm2', { on: 0, now: ['2@bot'] }, 'Bot') + t.left(884, 748, 440, { on: 2, wait: '@guesses' }, t.RED) + part('<rect x="600" y="372" width="140" height="136" rx="14" fill="none" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="7 6"/>' + text(670, 450, '?', { a: 'middle', s: 'font-size:40px;font-weight:650' }), KP({ on: 2, wait: '@stop' })) + t.tag('Stop the guess here', 670, 548, { on: 2, now: ['2@before', '3@question'], wait: '@before' }) + t.ar('M588,440 H262', [250, 440], { on: 2, wait: '@reads' }, '#8793AC', { a: 180, dash: 1 });
    return { s: s };
  };

  // step 3: the next word, the name, the exam
  S[3] = function () {
    var s = '', D = { x: 940, y: 262 };
    s += t.paper(X, 116, 520, 246, 'The late fee is ...', t.PLUM, { on: 0, now: ['1@likely'] });
    [['$29', .46], ['$25', .3], ['$35', .24]].forEach(function (q, i) { var y = 212 + i * 44; s += t.txt(X + 28, y + 8, q[0], { on: 1, wait: '@likely' }, B) + t.rect(X + 100, y - 14, 600 * q[1], 28, i ? '#B9C5DA' : '#8DA3C4', { on: 1, wait: L(1, '@likely') + i * 120 }); });
    s += t.note(X + 28, 344, 'Example chances', { on: 1, wait: '@likely' }) + t.tag('It does not know the fee', X + 178, 400, { on: 2, now: ['2@know'], wait: '@know' });
    s += t.card(X, 446, 520, ['Hallucination', 'It sounds fluent.', 'No source supports it.'], { on: 3, now: ['3@hallucination', '4@fluent'], wait: '@hallucination' }, t.RED);
    s += part(k.brain(940, 290, 1.5, 'm3', { on: 0 }, 'Model'), { on: 0, off: 5 });
    s += part(k.halo(D.x, D.y + 6, 80, 40) + k.draw('StudyDesk', D.x, D.y, 1.75, { kind: 'exam', who: { top: '#8DA3C4', topD: '#6E86AB', hair: '#5B4032', cut: 'crop' } }), KP({ on: 5, wait: '@guess' })) + t.tag('An exam', D.x, 348, { on: 6, now: ['6@exam'], wait: '@exam' });
    s += t.sheet(700, 392, 484, 150, { on: 6, wait: '@empty' }) + t.row(700, 440, 484, 'Empty answer', '0 points', { on: 6, now: ['6@empty'], wait: '@empty' }) + t.row(700, 504, 484, 'A guess', 'sometimes a point', { on: 7, now: ['7@guesses'], wait: '@guesses' });
    s += t.tag('Models learn the same thing', 942, 592, { on: 8, now: ['8@models'], wait: '@rewards' });
    return { s: s };
  };

  // step 4: three places
  S[4] = function () {
    var s = '', W = 690;
    s += t.paper(X, 116, W, 268, 'Expect a made-up answer here', t.RED, { on: 0 }) + t.row(X, 214, W, 'A gap in the prompt', 'no fee policy', { on: 1, now: ['1@gap'], wait: '@gap' }) + t.row(X, 274, W, 'Exact values', 'an ID, an amount', { on: 2, now: ['2@values'], wait: '@exact' }) + t.row(X, 334, W, 'Rare facts', 'a birthday', { on: 2, now: ['2@rare'], wait: '@rare' });
    s += t.pers('Helen', 990, 350, 1.75, { on: 0, now: ['1@helen'] }) + t.tag('Helen', 990, 402, { on: 0, now: ['1@helen'] });
    s += t.txt(X, 456, 'Made-up answers', { on: 3, wait: '@reduce' }, B) + t.rect(X, 474, 420, 40, '#B9C5DA', { on: 3, wait: '@reduce' }) + t.txt(X + 434, 502, 'before', { on: 3, wait: '@reduce' }) + t.rect(X, 526, 60, 40, NAVY, { on: 3, wait: '@lot' }) + t.txt(X + 74, 554, 'after: few, not zero', { on: 3, wait: '@remove' }) + t.note(X, 604, 'A drawing, not a measure', { on: 3, wait: '@lot' });
    s += t.tag('Fluent is not checked', 940, 520, { on: 4, now: ['4@checked'], wait: '@fluent' });
    return { s: s };
  };

  // step 5: Air Canada
  S[5] = function () {
    var s = '';
    s += t.win(X, 116, 520, 300, 'Chatbot of Air Canada', 'chat', { on: 0, now: ['2@chatbot'] }) + t.pers({ top: '#6E86AB', topD: '#5A6F93', hair: '#8C9099', cut: 'short' }, X + 60, 392, 1.5, { on: 0, now: ['2@customer'] }, { pose: 'phone' });
    s += t.msg(X + 126, 196, ['Book a flight first.'], { on: 3, now: ['3@book'], wait: '@book' }) + t.msg(X + 126, 262, ['Ask for the discount later.'], { on: 3, now: ['3@ask'], wait: '@ask' }) + t.note(X + 126, 348, 'The advice, in short words', { on: 3, wait: '@book' });
    s += t.paper(700, 116, 484, 172, 'The real policy', t.TEAL, { on: 0, now: ['4@policy'] }) + t.row(700, 216, 484, 'Discount after the flight', '', { on: 0, now: ['4@allow'] }) + t.txt(1160, 216, 'not allowed', { on: 4, wait: '@allow' }, { a: 'end', s: t.bold });
    s += t.down(942, 298, 336, { on: 5, wait: '@tribunal' }) + t.paper(700, 344, 484, 172, 'The order of the tribunal', t.RED, { on: 5, now: ['5@tribunal'], wait: '@tribunal' }) + t.row(700, 444, 484, 'The airline pays', 'about 650 CAD', { on: 5, now: ['5@pay'], wait: '@pay' }) + t.txt(724, 494, 'plus interest and fees', { on: 5, wait: '@plus' });
    s += t.tag('It costs real money', X + 124, 470, { on: 1, now: ['1@money'], wait: '@real' }) + t.note(700, 552, 'Moffatt v. Air Canada, 2024', { on: 5, wait: '@tribunal' });
    return { s: s };
  };

  // step 6: the report, the promise, two costs. $600.00 and $0.30 a day: wrong_answer_cost.py of the page
  S[6] = function () {
    var s = '';
    s += t.paper(X, 116, 480, 216, 'A report for the government', t.PLUM, { on: 0, now: ['1@report'] }) + t.row(X, 214, 480, 'Quotes', 'made up by an AI', { on: 1, now: ['1@quotes'], wait: '@quotes' }) + t.row(X, 268, 480, 'Paid back', 'almost 98,000 AUD', { on: 2, now: ['2@paid'], wait: '@paid' }) + t.note(X + 24, 316, 'Deloitte Australia, October 2025', { on: 1, wait: '@deloitte' });
    s += t.track(X + 290, 444, 798, 38) + t.track(X + 290, 502, 798, 38) + t.pers('Helen', 700, 300, 1.5, { on: 0, now: ['3@helen'] }, { pose: 'phone' }) + t.tag('Helen', 700, 346, { on: 0, now: ['3@helen'] }) + t.msg(780, 150, ['You pay no late fee.'], { on: 4, now: ['4@promises'], wait: '@promises' }) + t.tag('A promise of your company', 960, 250, { on: 4, now: ['4@keep'], wait: '@company' });
    s += t.txt(X, 416, 'Cost of one day', { on: 0 }, B) + t.txt(X, 470, 'Invented promises', { on: 0 }) + t.rect(X + 290, 444, 600, 38, t.RED, { on: 5, wait: '@promise' }) + t.txt(X + 906, 472, '$600.00', { on: 5, wait: '@promise' }, B) + t.txt(X, 528, 'A check of each answer', { on: 0 }) + t.rect(X + 290, 502, 3, 38, NAVY, { on: 5, wait: '@check' }) + t.txt(X + 306, 530, '$0.30', { on: 5, wait: '@check' }, B);
    s += t.note(X, 588, 'Example numbers of the page: 2,000 chats a day, 1 answer in 100 invents a policy', { on: 5, wait: '@check' });
    return { s: s };
  };

  // step 7: the newsroom: an empty desk, then papers and two rules
  S[7] = function () {
    var s = t.news({ on: 0 }), x = 760, w = 424;
    s += t.thing('StudyDesk', -46, -14, { on: 0, now: ['2@reporter', '3@he'] }, { kind: 'exam', who: t.REP }) + t.thing('Figure', 24, 14, { on: 4, now: ['4@editor', '5@she'], wait: '@editor' }, Object.assign({ flip: 1, slip: 1 }, t.EDI), 26, 13) + t.thing('PaperPile', -20, -52, { on: 4, now: ['4@papers', '5@papers'], wait: '@papers' }, { n: 6 }, 24, 14);
    s += t.tag('Reporter', 236, 600, { on: 2, now: ['2@reporter'], wait: '@reporter' }) + t.tag('Editor', 366, 600, { on: 4, now: ['4@editor', '5@she'], wait: '@editor' }) + t.tag('Papers', 480, 600, { on: 4, now: ['4@papers'], wait: '@papers' });
    s += t.pers('Helen', 1130, 234, 1.3, { on: 1, now: ['1@helen'], wait: '@helen' }) + t.txt(1070, 176, 'Helen reads it', { on: 1, wait: '@reads' }, { a: 'end' });
    s += t.card(x, 268, w, ['The new price of the bus?', 'With an empty desk: a guess'], { on: 2, now: ['3@sounds'], wait: '@price' }, t.RED);
    s += t.paper(x, 392, w, 196, 'What the editor says', t.TEAL, { on: 5, now: ['5@she'], wait: '@she' }) + t.txt(x + 26, 484, '1. Write only what is in them.', { on: 5, wait: '@write' }) + t.txt(x + 26, 526, '2. If they do not say it,', { on: 6, wait: '@if' }) + t.txt(x + 54, 558, 'write that.', { on: 6, wait: L(6, '@write') });
    return { s: s };
  };

  // step 8: the prompt gets the source and the rule
  S[8] = function () {
    var s = '', W = 700, hd = function (x, y, a, o) { return part(k.mono(x, y, a), KP(o)); };
    s += t.paper(X, 116, W, 300, 'The prompt', t.PLUM, { on: 0, now: ['4@prompt'] });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="194" width="' + (W - 28) + '" height="112" rx="8"/>', KP({ on: 3, now: ['3@facts', '4@policy'], wait: '@facts' })) + hd(X + 26, 224, tok.k('&lt;source id=') + tok.s('"fees-2"') + tok.k('&gt;'), { on: 4, wait: '@id' }) + hd(X + 54, 258, 'A late payment adds a $30 fee.', { on: 3, wait: 0 }) + hd(X + 26, 292, tok.k('&lt;/source&gt;'), { on: 4, wait: '@id' });
    s += part('<rect class="hl" x="' + (X + 14) + '" y="330" width="' + (W - 28) + '" height="52" rx="8"/>', KP({ on: 5, now: ['5@sources'], wait: '@tell' })) + hd(X + 26, 364, 'Answer only from the sources above.', { on: 5, wait: '@answer' });
    s += t.card(840, 116, 344, ['1. The facts'], { on: 3, now: ['3@first'], wait: '@first' }, t.TEAL) + t.tag('Fee policy, with an id', 990, 232, { on: 4, now: ['4@id'], wait: '@id' }) + t.tag('Grounding', 990, 358, { on: 6, now: ['6@grounding'], wait: '@grounding' });
    s += t.pers('Helen', 150, 580, 1.35, { on: 0, now: ['7@helen'] }, { pose: 'phone' }) + t.msg(230, 480, ['The late fee is $30.', 'Source: fees-2'], { on: 7, now: ['7@fee'], wait: '@gets' }, { fill: '#E1ECE2' }) + t.tag('It names the source', 640, 526, { on: 7, now: ['7@names'], wait: '@names' }) + t.note(220, 620, 'Example of the page', { on: 7, wait: '@gets' });
    s += t.tag('Less reason to guess', 990, 232, { on: 1, now: ['1@reason'], off: 3, wait: '@reason' });
    return { s: s };
  };

  // step 9: the way out
  S[9] = function () {
    var s = '', P1 = "I don't have that information.";
    s += t.paper(X, 116, 700, 132, 'The rule in the prompt', t.PLUM, { on: 0, now: ['2@exact'] }) + part(k.mono(X + 26, 222, 'No source? Say: ' + tok.s('"' + P1 + '"').replace(P1, P1)), KP({ on: 2, wait: '@exact' }));
    s += t.card(840, 116, 344, ['2. A way out'], { on: 0, now: ['1@way'] }, t.TEAL);
    s += t.pers('Helen', 150, 410, 1.35, { on: 0, now: ['4@helen'] }, { pose: 'phone' }) + t.msg(216, 300, ['Can I pay in euros?'], { on: 4, now: ['4@euros'], wait: '@asks' }, { fill: '#DCE5F4' }) + t.right(480, 540, 324, { on: 5, wait: '@bot' }) + t.msg(556, 300, [P1], { on: 5, now: ['5@words'], wait: '@uses' }) + t.tag('No source has it', 330, 390, { on: 4, now: ['4@no'], wait: '@source' });
    s += t.down(700, 356, 396, { on: 6, wait: '@code' }) + t.win(590, 404, 220, 66, '', 'code', { on: 0, now: ['6@code'] }) + part(k.icon('code', 624, 437, 1.1) + text(652, 445, 'Your code', B), KP({ on: 0 }));
    s += t.right(822, 904, 437, { on: 6, wait: '@sends' }) + t.pers({ top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'pony' }, 960, 480, 1.45, { on: 0, now: ['6@person'] }) + t.tag('A person helps', 1090, 437, { on: 6, now: ['6@person'], wait: '@person' });
    s += t.down(700, 482, 520, { on: 7, wait: '@log' }) + t.card(X + 260, 528, 620, ['Log: questions with no source', 'So you know which document to write next'], { on: 7, now: ['7@log', '8@documents'], wait: '@log' }, NAVY);
    return { s: s };
  };

  // step 10: the fact checker
  S[10] = function () {
    var s = t.news({ on: 0 }), x = 742, w = 442;
    s += t.thing('StudyDesk', -46, -14, { on: 0, now: ['2@reporter'] }, { kind: 'exam', who: t.REP }) + t.thing('StudyDesk', 58, -8, { on: 1, now: ['1@checker', '3@she', '4@she'], wait: '@one' }, { kind: 'read', who: t.FAC });
    s += t.tag('Reporter', 236, 600, { on: 0, now: ['2@reporter'] }) + t.tag('Fact checker', 480, 600, { on: 1, now: ['1@checker'], wait: '@checker' });
    s += t.paper(x, 112, w, 200, 'The text of the reporter', '#B98D5E', { on: 2, now: ['2@text'], wait: '@text' }) + t.row(x, 214, w, '“A ticket costs 3 dollars.”', '', { on: 2, now: ['2@quotes', '4@quote'], wait: '@quotes' }) + t.row(x, 270, w, '“Children pay nothing.”', '', { on: 2, now: ['2@quotes', '5@quote'], wait: '@quotes' });
    s += t.paper(x, 340, w, 200, 'The papers', t.TEAL, { on: 3, now: ['3@papers'], wait: '@looks' }) + t.row(x, 442, w, 'A ticket costs 3 dollars.', '', { on: 3, now: ['4@finds'], wait: '@papers' }) + t.row(x, 498, w, 'It starts in May.', '', { on: 3, wait: '@papers' });
    s += t.ok(x + w - 34, 206, { on: 4, wait: '@green' }) + t.no(x + w - 34, 262, { on: 5, wait: '@not' });
    s += t.tag('Not printed', x + 74, 582, { on: 5, now: ['5@print'], wait: '@print' }) + t.tag('The readers never see it', x + 302, 582, { on: 6, now: ['6@readers'], wait: '@readers' }) + t.note(x, 632, 'Example text', { on: 2, wait: '@quotes' });
    return { s: s };
  };
})();
KIT.w3.mid({ 3: 25, 4: 25, 5: 35, 6: 15, 9: 20 });
