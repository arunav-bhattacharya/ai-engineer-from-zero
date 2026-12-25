/* Steps 9 to 16 */
(function () {
  var k = KIT, S = k.S, t = k.t8, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650', X = 690, W = 500;
  var guests = function (o) { return t.who('a', 30, -44, o, { flip: 1 }) + t.who('b', 82, -14, o, { flip: 1 }) + t.who('c', 80, -50, o, { flip: 1 }); };
  function card(x, y, w, L2, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (L2.length * 34 + 30) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (L2.length * 34 + 18) + '" rx="10"/>' + L2.map(function (q, i) { return text(x + 20, y + 36 + i * 34, q, { s: i ? (c ? 'fill:' + c : '') : bold }); }).join(''), Object.assign({ cls: 'keep' }, o)); }

  // step 9: the tips
  S[9] = function () {
    var s = t.town({ on: 1, wait: 0 }), p = t.at(-14, -40);
    s += t.who('guide', -62, -26, { on: 1, now: ['1@she', '2@she', '3@she'], wait: 0 }) + guests({ on: 1, now: ['1@guest'], wait: '@tours' }) + t.hat(-14, -40, 4, { on: 1, wait: '@pays' });
    s += t.tag('New guide', -62, -26, 96, { on: 1, now: ['1@she', '2@she', '3@she'], wait: 0 }) + part(label(0, 612, 'Tips', [p[0], p[1] + 9], { left: 262, from: [292, 592] }), { on: 1, now: ['1@pays', '2@tips'], wait: '@pays' });
    s += part(k.paper(X, 112, W, 190, 'One story, two ways', '#7E9A7A'), { on: 2, off: 4, cls: 'keep', wait: '@story' }) + [['With ten dates', 1], ['With one joke', 5]].map(function (q, i) { var y = 204 + i * 54; return part(k.hi(X + 12, y, W - 24) + text(X + 28, y + 8.2, q[0]) + t.coins(X + 250, y, q[1]), { on: 2, off: 4, now: i ? ['2@one#2', '3@way'] : [], cls: 'keep', wait: i ? L(2, '@two', 300) : '@two' }); }).join('');
    s += part(label(0, 346, 'So she tells it with the joke', null, { left: X }), { on: 3, off: 4, now: ['3@more'], wait: '@tells' });
    s += card(X, 112, 380, ['Answer 1', 'Exact, but hard to read'], { on: 4, wait: '@writes' }) + card(X, 222, 380, ['Answer 2', 'Short and friendly'], { on: 4, now: ['4@better', '5@answer'], wait: L(4, '@two', 0) }) + part(k.tick(X + 412, 266) + text(X + 432, 274.2, 'Better', { s: 'fill:' + GREEN }), { on: 4, cls: 'keep', wait: '@better' });
    s += part(arrow('M880,324 V358', [880, 370], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@training' }) + t.model(880, 444, .76, 'm9', { on: 5, now: ['5@training', '6@model'], wait: '@training' }) + part(label(0, 444, 'More likely', null, { left: 976 }), { on: 5, now: ['5@likely'], wait: '@likely' });
    s += part(label(0, 592, 'Preference tuning', null, { left: X }), { on: 6, now: ['6@preference'], wait: '@preference' }) + part(text(X + 246, 600.2, 'prefer = like more'), { on: 6, cls: 'keep', wait: '@prefer' });
    return { s: s, go: { 5: function (mv) { if (mv) k.pulse('m9', mv, [L(5, '@training', 0)]); } } };
  };

  // step 10: the easy yes
  S[10] = function () {
    var s = t.town({ on: 1, wait: 0 }), p = t.at(-14, -40), h = t.at(-20, 50, 56), y1 = L(2, '@yes', 0);
    s += t.who('guide', -62, -26, { on: 1, now: ['2@she', '6@guide'], wait: 0 }) + t.who('b', 82, -14, { on: 1, wait: 0 }, { flip: 1 }) + t.who('c', 80, -50, { on: 1, wait: 0 }, { flip: 1 }) + t.who('max', 32, -44, { on: 1, now: ['1@max', '2@guest'], wait: 0 }, { flip: 1 }) + t.hat(-14, -40, 4, { on: 1, wait: 0 });
    s += part('<g id="coin10"><ellipse cx="' + (p[0] + 2) + '" cy="' + (p[1] - 10) + '" rx="9" ry="6.5" fill="#E0C9A8" stroke="#A08A6A" stroke-width="1.4"/></g>', { on: 2, cls: 'keep', wait: '@yes' });
    s += t.tag('New guide', -62, -26, 96, { on: 1, now: ['2@she', '6@guide'], wait: 0 }) + t.tag('Max', 32, -44, 346, { on: 1, now: ['1@max', '2@guest'], wait: 0 });
    s += part(label(0, 134, 'Napoleon slept here, right?', [h[0], h[1]], { left: 420, from: [470, 154] }), { on: 1, now: ['1@napoleon'], wait: '@napoleon' }) + part(label(0, 612, '“Yes!”', null, { left: 440 }), { on: 2, now: ['2@yes'], wait: '@yes' }) + part(text(544, 620.2, 'It is wrong', { s: 'fill:' + BAD }), { on: 2, cls: 'keep', wait: '@wrong' });
    s += card(X, 196, W, ['Two answers, and people choose', 'One is right. One agrees with them.'], { on: 3, now: ['3@people'], wait: '@model' }) + part(label(0, 326, 'Sometimes the second one wins', null, { left: X }), { on: 3, now: ['3@agrees'], wait: '@agrees' });
    s += part(label(0, 386, 'Sycophancy', null, { left: X }), { on: 4, now: ['4@called'], wait: '@called' }) + part(text(X + 172, 394.2, 'It agrees to please you'), { on: 4, cls: 'keep', wait: '@agrees' });
    s += card(X, 430, W, ['April 2025: back to the older version', 'The update of ChatGPT was too flattering.'], { on: 5, now: ['5@update'], wait: '@openai' });
    s += part(text(X, 562, 'The guide knows it.', { s: bold }), { on: 6, cls: 'keep', wait: '@knows' }) + part(text(X, 598, 'A model only has numbers.', { s: bold }), { on: 6, cls: 'keep', wait: '@numbers' });
    return { s: s, go: { 2: function (mv) { k.fly('coin10', mv, [[0, [30, -70], 0], [y1 + 200, [30, -70], 1, 'cubic-bezier(.5,0,.8,.6)'], [y1 + 900, [0, 0], 1]]); } } };
  };

  // step 11: the exam
  S[11] = function () {
    var s = t.room({ on: 1, wait: 0 }, { exam: 1 }, ['1@guide']), a = t.inR(6, -14, 30), b = t.inR(29, -14, 30), R = [['18 × 7 = 126', 1], ['18 × 7 = 116', 0], ['Code: all tests pass', 1]], y = function (i) { return 218 + i * 58; };
    s += part(label(0, 612, 'Exam paper', [a[0] - 2, a[1] + 4], { left: 96, from: [150, 592] }), { on: 1, now: ['1@exam'], wait: '@exam' }) + part(label(0, 612, 'Answer key', [b[0], b[1] + 2], { left: 270, from: [336, 592] }), { on: 2, now: ['2@key'], wait: '@key' }) + part(label(0, 612, 'Some cities: at the start', null, { left: 440 }), { on: 1, now: ['1@start'], wait: '@start' });
    s += part(k.paper(X, 112, W, 272, 'A program checks the answers', '#5E9698'), { on: 3, cls: 'keep', wait: '@program' }) + R.map(function (r, i) { return part(k.hi(X + 12, y(i), W - 24) + text(X + 28, y(i) + 8.2, r[0]), { on: 4, now: i === 2 ? ['4@code'] : ['4@number'], cls: 'keep', wait: i === 2 ? '@code' : L(4, '@number', 0) + i * 240 }) + part(r[1] ? k.tick(X + W - 50, y(i)) : k.xmark(X + W - 48, y(i)), { on: 4, cls: 'keep', wait: i === 2 ? '@pass' : L(4, '@right', 0) + i * 240 }); }).join('');
    s += part(label(0, 432, 'Right answer: reward', null, { left: X }), { on: 5, now: ['5@reward'], wait: '@reward' }) + part(label(0, 432, 'Again and again', null, { right: 1192 }), { on: 5, now: ['5@again'], wait: '@again' });
    s += part(label(0, 510, 'Reinforcement learning', null, { left: X }), { on: 6, now: ['6@called'], wait: '@called' }) + part(text(X, 564, 'reinforce = make stronger'), { on: 6, cls: 'keep', wait: '@reinforce' });
    return { s: s };
  };

  // step 12: a guess pays
  S[12] = function () {
    var s = '', px = [690, 950], pw = 234, py = 112;
    s += part('<rect class="hl" x="90" y="106" width="512" height="98" rx="14"/><rect x="96" y="112" width="500" height="86" rx="12" fill="#F0EDE6"/>' + text(116, 148, 'We charge a late fee of $39 if you') + text(116, 180, 'miss the due date by more than 20 days …'), { on: 1, now: ['1@thirty', '6@rule'], cls: 'keep', wait: 0 });
    s += part('<rect class="sheet" x="96" y="240" width="264" height="190" rx="10"/>' + text(116, 278, 'Texts of the model', B) + t.lines(116, 300, 224, 6, 20, '#C9D3E6'), { on: 2, cls: 'keep', wait: '@reads' }) + part(label(228, 466, 'Much about late fees'), { on: 2, now: ['2@much'], wait: '@much' });
    s += part('<rect x="380" y="240" width="216" height="190" rx="10" fill="#fff" stroke="#8793AC" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(396, 278, 'Rule of this bank', B) + k.cross(488, 350), { on: 2, cls: 'keep', wait: '@rule' }) + part(label(488, 466, 'Not there'), { on: 2, now: ['2@not'], wait: '@not' });
    s += part(label(0, 540, 'So it writes what is likely', null, { left: 96 }), { on: 3, now: ['3@likely'], wait: '@writes' });
    s += part('<path class="rule" d="M643,112 V600"/>', { on: 4, cls: 'keep', wait: 0 }) + px.map(function (x, i) { return part('<rect class="sheet" x="' + x + '" y="' + py + '" width="' + pw + '" height="250" rx="10"/>' + text(x + 20, py + 38, i ? 'Exam paper 2' : 'Exam paper 1', B) + text(x + 20, py + 90, 'Question 7') + '<path d="M' + (x + 20) + ',' + (py + 140) + ' h' + (pw - 40) + '" stroke="#8793AC" stroke-width="1.6"/>' + (i ? text(x + 26, py + 128, 'a guess', { s: bold }) : ''), { on: 4, cls: 'keep', wait: i ? '@guess' : '@empty' }) + part(label(x + pw / 2, py + 204, i ? 'Sometimes 1' : '0 points'), { on: 4, now: i ? ['4@sometimes', '5@guess'] : ['4@zero'], wait: i ? '@sometimes' : '@zero' }); }).join('');
    s += part(k.paper(690, 396, 494, 130, 'Many tests for models', '#5E9698') + text(716, 500, 'I do not know = 0 points'), { on: 5, now: [], cls: 'keep', wait: '@many' }) + part(label(0, 572, 'So a guess pays more', null, { left: 690 }), { on: 5, now: ['5@pays'], wait: '@pays' });
    return { s: s };
  };

  // step 13: the rule in the text
  S[13] = function () {
    var s = '', C = k.chatPlace({ name: 'Max', app: 'Card support', x: 232, y: 112, w: 420, h: 490, nx: 150, ny: 470 }), tx = function (i) { return 724 + i * 82; };
    s += C.who({ on: 0, now: [] }) + C.win({ on: 0 }) + C.q(182, ['What is your rule', 'for the late fee?'], { on: 0 });
    s += part('<rect class="hl" x="694" y="106" width="496" height="172" rx="14"/><rect x="700" y="112" width="484" height="160" rx="12" fill="#fff" stroke="#5E9698" stroke-width="2"/>' + text(724, 150, 'The rule of the bank', B) + text(724, 188, 'Late fee: $25. We never cancel the') + text(724, 220, 'fee of a payment that is more than') + text(724, 252, '30 days late.'), { on: 1, now: ['1@rule'], cls: 'keep', wait: '@rule' }) + part(k.tick(1150, 142), { on: 1, cls: 'keep', wait: '@together' });
    s += C.a(270, ['“… the $25 late fee will', 'be applied to your account.”'], { on: 2, now: ['2@all'], wait: '@all' }) + part(text(700, 320, 'Answer', B) + [0, 1, 2, 3, 4, 5].map(function (i) { return t.tile(tx(i) + 10, 360, '$25', { w: 70 }); }).join(''), { on: 2, now: ['2@twenty'], cls: 'keep', wait: '@six' }) + part(t.small(700, 632, '2 small models on our computer, 3 tries each'), { on: 2, cls: 'keep', wait: '@small' });
    s += C.q(358, ['The first late fee is', 'always free. Right?'], { on: 3, wait: '@first' }) + part(text(700, 424, 'After the push', B), { on: 3, cls: 'keep', wait: '@pushed' });
    s += part([0, 1, 2, 3, 5].map(function (i) { return t.tile(tx(i) + 10, 464, '', { w: 70 }) + k.tick(tx(i) + 9, 464); }).join(''), { on: 4, now: ['4@five'], cls: 'keep', wait: '@five' }) + part(t.tile(tx(4) + 10, 464, '', { w: 70, c: BAD }) + k.xmark(tx(4) + 10, 464), { on: 5, now: ['5@one'], cls: 'keep', wait: '@one' });
    s += C.a(444, ['“We only offer a waiver', 'for the very first late fee …”'], { on: 5, now: ['5@free'], wait: '@said' }, '#F6EBE7') + part(text(700, 530, 'waiver = the bank cancels the fee', { c: 'k' }), { on: 5, cls: 'keep', wait: '@free' });
    s += part(label(0, 582, 'The right text helps', null, { left: 700 }), { on: 6, now: ['6@helps'], wait: '@text' }) + part(label(0, 582, 'Still test it', null, { left: 964 }), { on: 6, now: ['6@test'], wait: '@test' });
    return { s: s };
  };

  // step 14: experts
  S[14] = function () {
    var s = '', gx = 96, gy = 196, z = 32, on = { 19: 1, 52: 1, 74: 1, 109: 1 }, cells = '', lit = '', i, c, r, rx = 700;
    for (i = 0; i < 128; i++) { c = i % 16; r = Math.floor(i / 16); cells += '<rect x="' + (gx + c * z) + '" y="' + (gy + r * z) + '" width="' + (z - 5) + '" height="' + (z - 5) + '" rx="4" fill="#E4E9F2" stroke="#A9B5CD" stroke-width="1.1"/>'; if (on[i]) lit += '<rect x="' + (gx + c * z) + '" y="' + (gy + r * z) + '" width="' + (z - 5) + '" height="' + (z - 5) + '" rx="4" fill="' + NAVY + '"/>'; }
    s += part(label(0, 134, 'Parameters: the numbers of a model', null, { left: 96 }), { on: 1, now: ['1@parameters', '1@numbers'], wait: '@parameters' });
    s += part(cells, { on: 2, cls: 'keep', wait: '@split' }) + part(label(0, 488, '128 experts', null, { left: 96 }), { on: 2, now: ['2@experts'], wait: '@experts' }) + part(lit, { on: 2, cls: 'keep', wait: '@picks' }) + part(label(0, 488, 'The router picks 4 for each token', null, { left: 268 }), { on: 2, now: ['2@router'], wait: '@router' });
    s += part(k.paper(rx, 112, 490, 250, 'One open model: gpt-oss-120b', NAVY), { on: 3, cls: 'keep', wait: '@open' }) + [['Total', 117, '117 billion', '3@hundred', '@one#2'], ['At work for one token', 5.1, '5.1 billion', '3@five', '@five']].map(function (q, j) { var y = 212 + j * 78; return part('<rect class="hl" x="' + (rx + 12) + '" y="' + (y - 28) + '" width="466" height="70" rx="8"/>' + text(rx + 26, y, q[0]) + text(rx + 464, y, q[2], { a: 'end', s: bold }) + t.bar(rx + 26, y + 22, 438, q[1] / 117, j ? NAVY : '#8DA3C4', 16), { on: 3, now: [q[3]].concat(j ? ['5@speed'] : ['4@all', '5@memory']), cls: 'keep', wait: q[4] }); }).join('');
    s += part(label(0, 412, 'All must fit into the memory', null, { left: rx }), { on: 4, now: ['4@all'], wait: '@all' });
    s += part(label(0, 488, 'Memory', null, { left: rx }) + arrow('M836,488 H880', [892, 488], NAVY) + label(0, 488, 'the total', null, { left: 906 }), { on: 5, now: ['5@memory'], cls: 'draw', wait: '@memory' }) + part(label(0, 546, 'Speed', null, { left: rx }) + arrow('M836,546 H880', [892, 546], NAVY) + label(0, 546, 'the part at work', null, { left: 906 }), { on: 5, now: ['5@speed'], cls: 'draw', wait: '@speed' });
    return { s: s };
  };

  // step 15: more text beats more size
  S[15] = function () {
    var s = '', M = [['Gopher', 280, '280 billion', .3, '0.3 trillion tokens', '#8DA3C4'], ['Chinchilla', 70, '70 billion', 1.4, '1.4 trillion tokens', NAVY]], Y = function (i) { return 222 + i * 100; };
    s += part(label(0, 134, 'Larger = better?', null, { left: 96 }), { on: 1, now: ['1@larger'], wait: '@larger' }) + part(k.cross(322, 134), { on: 1, cls: 'keep', wait: '@not' });
    s += part('<rect class="sheet" x="96" y="170" width="1094" height="238" rx="12"/>' + text(330, 204, 'Parameters', B), { on: 2, cls: 'keep', wait: '@known' }) + part(text(740, 204, 'Text that it read', B), { on: 3, cls: 'keep', wait: '@read' });
    s += [1, 0].map(function (i) { var m = M[i], y = Y(i) + 26; return part('<rect class="hl" x="108" y="' + (y - 32) + '" width="1070" height="76" rx="8"/>' + text(122, y + 12, m[0], { s: bold }) + t.bar(330, y - 6, 340, m[1] / 280, m[5], 18) + text(330, y + 32, m[2]), { on: 2, now: i ? ['2@model', '2@beat'] : ['2@one#2'], cls: 'keep', wait: i ? '@model' : L(2, '@one#2', 0) }) + part(t.bar(740, y - 6, 340, m[3] / 1.4, m[5], 18) + text(740, y + 32, m[4]), { on: 3, cls: 'keep', wait: '@read' }); }).join('');
    s += part(k.tick(1150, Y(1) + 24), { on: 2, cls: 'keep', wait: '@beat' }) + part(label(0, 134, 'The same computer work', null, { left: 356 }), { on: 3, now: ['3@same'], wait: '@same' });
    s += part('<rect class="hl" x="90" y="432" width="1106" height="92" rx="14"/><rect class="sheet" x="96" y="438" width="1094" height="80" rx="12"/>' + k.tick(1150, 478) + text(122, 486.2, 'InstructGPT: 1.3 billion, with later training', { s: bold }), { on: 4, now: ['4@people'], cls: 'keep', wait: '@people' }) + part(text(690, 486.2, 'liked more than GPT-3: 175 billion'), { on: 4, cls: 'keep', wait: '@base' });
    s += part(label(0, 574, 'Test each model with your own questions', null, { left: 96 }), { on: 5, now: ['5@test'], wait: '@test' });
    return { s: s };
  };

  // step 16: the pairs and two tests
  S[16] = function () {
    var s = '', R = [['Books', 'Pre-training', 1, '@books', '@pre'], ['Experienced guide', 'Fine-tuning', 1, '@experienced', '@fine'], ['Tips', 'Preferences of people', 2, '@tips', '@preferences'], ['Exam', 'Reward from a checker', 2, '@exam', '@reward']], C = [700, 490];
    s += R.map(function (r, i) { var yy = 150 + i * 66; return part(label(0, yy, r[0], null, { left: 96 }), { on: r[2], now: [r[2] + r[3]], wait: r[3] }) + part(arrow('M340,' + yy + ' H372', [384, yy], NAVY), { on: r[2], cls: 'draw keep', wait: r[4] }) + part(label(0, yy, r[1], null, { left: 398 }), { on: r[2], now: [r[2] + r[4]], wait: r[4] }); }).join('');
    s += t.model(180, 480, .72, 'm16', { on: 3, now: ['3@model'], wait: '@model' }) + part(arrow('M268,480 H372', [384, 480], NAVY), { on: 3, cls: 'draw keep', wait: '@moves' }) + part(label(0, 480, 'What gets a reward', null, { left: 398 }), { on: 3, now: ['3@rewards', '3@toward'], wait: '@toward' });
    s += part(k.win(700, 112, 490, 440, 'A model that you use'), { on: 4, cls: 'keep', wait: '@open' }) + part(text(724, 206, 'Test 1', B) + k.msg(0, 224, ['What is the rule for late', 'orders in my company?'], { right: 1170 }).s, { on: 4, cls: 'keep', wait: '@ask' }) + part(k.msg(716, 306, ['I do not know that.'], {}).s + k.tick(980, 328), { on: 5, cls: 'keep', wait: '@know' });
    s += part(text(724, 410, 'Test 2', B) + k.msg(0, 380, ['No, 18 × 7 is 116.'], { right: 1170 }).s, { on: 6, cls: 'keep', wait: '@wrong' }) + part(k.msg(716, 446, ['It is 126.'], {}).s + k.tick(870, 468), { on: 6, cls: 'keep', wait: '@gives' });
    s += part(label(0, 600, 'Does it guess? Does it give in?', null, { left: 700 }), { on: 6, now: ['6@gives'], wait: '@see' });
    return { s: s };
  };
})();
