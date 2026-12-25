/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.t8, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650', eas = 'cubic-bezier(.4,0,.3,1)';

  // step 1: the invented rule
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Max', app: 'Card support', x: 232, y: 112, w: 420, h: 490, nx: 150, ny: 470 });
    s += C.who({ on: 1, now: [1, '2@asks'] }) + part(k.paper(232, 200, 420, 144, 'Card bill of Max', '#6484B4') + text(258, 306, 'Paid 45 days late', { s: 'fill:' + BAD }), { on: 1, off: 2, cls: 'keep', wait: '@card' });
    s += C.win({ on: 2, wait: 0 }) + C.q(188, ['What is your rule', 'for the late fee?'], { on: 2, wait: '@what' });
    s += part(arrow('M662,240 H776', [788, 240], NAVY), { on: 3, cls: 'draw keep', wait: 0 }) + t.model(880, 250, .9, 'm1', { on: 3, now: ['4@model', '5@model', '6@model'], wait: 0 }) + part(arrow('M788,296 H674', [662, 296], GREEN, { a: 180 }), { on: 3, cls: 'draw keep', wait: '@answer' });
    s += C.a(306, ['We charge a late fee of', '$39 if you miss the due', 'date by more than 20 days …'], { on: 3, now: ['3@thirty', '5@rule'], wait: '@answer+200' });
    s += part('<rect x="700" y="440" width="484" height="110" rx="12" fill="#fff" stroke="#8793AC" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(724, 480, 'The rule of the bank', B) + text(724, 522, 'Nobody gave it to the model', { c: 'k' }), { on: 4, cls: 'keep', wait: '@never' }) + part(k.cross(1150, 474), { on: 4, cls: 'keep', wait: '@never+500' });
    s += part(label(0, 208, 'Made up', null, { left: 1010 }), { on: 5, now: ['5@made'], wait: '@made' }) + part(label(0, 262, 'It sounds sure', null, { left: 1010 }), { on: 5, now: ['5@sounds'], wait: '@sounds' });
    s += part(t.small(232, 632, 'Real answer of a small model on our computer, with no rule in its text'), { on: 3, cls: 'keep', wait: '@answer+600' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m1', mv, [L(3, '@looks', 0)]); } } };
  };

  // the group on the square
  function group(o, n) { return t.who('a', 26, -46, o, { flip: 1 }) + t.who('b', 80, -14, o, { flip: 1 }) + (n === 2 ? '' : t.who('c', 78, -50, o, { flip: 1 })); }

  // step 2: the tour
  S[2] = function () {
    var s = t.town({ on: 1, wait: 0 }, { glass: 1 }), g = t.at(-52, -22), m = t.at(8, -52), h = t.at(58, 40, 60);
    s += t.who('guide', -70, -30, { on: 1, now: ['1@tour', '2@guide', '4@she', 6], wait: '@joins' }) + group({ on: 1, wait: '@tour' }) + t.who('max', -6, -60, { on: 1, now: ['1@max', '3@max', '5@max'], wait: 0 }, { flip: 1 });
    s += t.tag('Max', -6, -60, 300, { on: 1, now: ['1@max', '3@max', '5@max'], wait: 0 }) + t.tag('New guide', -70, -30, 96, { on: 2, now: ['2@guide', '4@she', 6], wait: '@guide' });
    s += part(label(0, 134, 'House of glass', [h[0], h[1] - 40], { left: 500, from: [560, 154] }), { on: 3, now: ['3@house', '5@house'], wait: '@house' });
    s += part(k.paper(716, 200, 474, 226, 'How old is the house of glass?', NAVY), { on: 3, cls: 'keep', wait: '@old' });
    s += part(k.hi(728, 300, 450) + text(742, 308.2, 'The guide says') + text(1164, 308.2, '20 years', { a: 'end', s: bold }), { on: 4, now: ['4@twenty', '6@guessed'], cls: 'keep', wait: '@twenty' }) + part(k.hi(728, 366, 450) + text(742, 374.2, 'The sign at the door') + text(1164, 374.2, '3 years', { a: 'end', s: bold }), { on: 5, now: ['5@sign'], cls: 'keep', wait: '@sign' });
    s += part(label(0, 480, 'She guessed', null, { left: 716 }), { on: 6, now: ['6@guessed'], wait: '@guessed' });
    return { s: s };
  };

  // step 3: the books
  S[3] = function () {
    var s = t.room({ on: 1, wait: 0 }, {}, ['1@she', '2@read', '3@she']), p = t.inR(-4, 10), x = 670, w = 520;
    s += part(label(0, 612, 'The new guide', [t.inR(-20, -30)[0], t.inR(-20, -30)[1]], { left: 96, from: [140, 592] }), { on: 1, now: ['1@she'], wait: '@she' }) + part(label(0, 612, '2 years with books', null, { left: 300 }), { on: 2, now: ['2@two'], wait: '@two' });
    s += part(k.paper(x, 112, w, 290, 'One page of a book', NAVY) + t.lines(x + 26, 204, 460, 2, 26) + text(x + 26, 290, 'The old tower is') + t.lines(x + 26, 338, 460, 2, 26), { on: 3, cls: 'keep', wait: '@covered' });
    var bx = x + 26 + k.tw('The old tower is') + 12;
    s += part(text(bx, 290, '40 meters high.', { s: bold }), { on: 4, cls: 'keep', wait: '@looked' }) + part('<rect x="' + (bx - 6) + '" y="262" width="196" height="40" rx="7" fill="#5A6884"/>', { on: 3, off: '4@looked', cls: 'keep', wait: '@covered+300' });
    s += part(label(0, 446, 'From memory: “30 meters high”', null, { left: x }), { on: 3, now: ['3@memory'], wait: '@memory' }) + part(k.cross(x + 398, 446) + text(x + 422, 454.2, 'Try again', { s: 'fill:' + BAD }), { on: 4, cls: 'keep', wait: '@wrong' });
    s += part(k.tick(x + 12, 510) + text(x + 36, 518.2, 'The right answer is on the page', { s: 'fill:' + GREEN }), { on: 5, cls: 'keep', wait: '@right' });
    return { s: s };
  };

  // step 4: the next token
  S[4] = function () {
    var s = '', y = 150, T = ['Your', 'payment', 'is'], x = 96, pos = T.map(function (q) { var w = k.tw(q) + 30, c = x + w / 2; x += w + 12; return c; }), dx = x + 42, R = [['due', .1], ['late', .16], ['not', .13], ['ready', .06]], Y = function (i) { return 306 + i * 54; };
    s += T.map(function (q, i) { return part(t.tile(pos[i], y, q), { on: 2, now: [], cls: 'keep', wait: L(2, '@your', 0) + i * 260 }); }).join('') + part(t.tile(dx, y, '', { w: 84, dash: 1 }), { on: 2, off: '4@right', cls: 'keep', wait: '@is' });
    s += part(t.tile(dx, y, 'due', { w: 84, c: '#5E9698', b: 1 }), { on: 4, now: ['4@right'], cls: 'keep', wait: '@right' }) + part(text(dx + 62, y + 8.2, 'on the 5th', { c: 'k' }), { on: 4, cls: 'keep', wait: '@right+300' });
    s += t.model(1060, 176, .82, 'm4', { on: 1, now: ['1@model', '3@model', '4@numbers'], wait: 0 }) + part(arrow('M620,150 H952', [964, 150], NAVY), { on: 3, cls: 'draw keep', wait: '@model' });
    s += part(k.paper(96, 212, 500, 294, 'The chance of the next token', NAVY), { on: 3, cls: 'keep', wait: '@chance' }) + R.map(function (r, i) { return part('<rect class="hl" x="108" y="' + (Y(i) - 24) + '" width="476" height="48" rx="8"/>' + text(122, Y(i) + 8.2, r[0], { s: i ? '' : bold }) + t.bar(220, Y(i), 280, r[1] * 2.6, i ? '#C3CBD9' : '#5E9698') + (i ? '' : text(514, Y(i) + 8.2, '10%', { s: bold })), { on: 3, now: i ? [] : ['3@due', '4@little'], cls: 'keep', wait: L(3, '@chance', 0) + 200 + i * 130 }); }).join('');
    s += part('<rect x="' + (220 + 280 * .26) + '" y="294" width="34" height="24" rx="4" fill="#93AB90"/>', { on: 4, cls: 'keep', wait: '@little' }) + part(label(0, 306, 'A little more', null, { left: 616 }), { on: 4, now: ['4@little'], wait: '@little' });
    s += part(t.lines(690, 372, 494, 7, 20, '#C9D3E6'), { on: 5, cls: 'keep', wait: '@repeats' }) + part(label(0, 540, 'Again, for trillions of tokens', null, { left: 690 }), { on: 5, now: ['5@trillions'], wait: '@trillions' });
    s += part(label(0, 590, 'Pre-training', null, { left: 96 }), { on: 6, now: ['6@pre'], wait: '@called' }) + part(text(278, 598.2, 'pre = before'), { on: 6, cls: 'keep', wait: '@before' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m4', mv, [L(3, '@model', 0)]); } } };
  };

  // step 5: the data mix
  S[5] = function () {
    var s = t.room({ on: 1, wait: 0 }, {}, ['1@her', '2@she']), a = t.inR(-10, 60, 70), b = t.inR(52, 60, 22), M = [['General text', 50, NAVY, '4@general'], ['Math and reasoning', 25, '#8DA3C4', '5@math'], ['Code', 17, '#5E9698', '5@code'], ['Other languages', 8, '#C07F6E', '5@languages']], Y = function (i) { return 248 + i * 66; };
    s += part(label(0, 138, 'The old town', a, { left: 420, from: [470, 158] }), { on: 1, now: ['1@old', '2@tower'], wait: '@old' }) + part(label(0, 612, 'The new part', b, { left: 440, from: [500, 592] }), { on: 1, now: ['1@new', '2@new'], wait: '@new' });
    s += part(k.paper(690, 112, 500, 370, 'What Llama 3 read', NAVY), { on: 3, cls: 'keep', wait: '@model' }) + M.map(function (r, i) { return part('<rect class="hl" x="702" y="' + (Y(i) - 42) + '" width="476" height="62" rx="8"/>' + text(716, Y(i) - 14, r[0]) + t.bar(716, Y(i) + 6, 380, r[1] / 100, r[2], 14) + text(1164, Y(i) + 8, r[1] + '%', { a: 'end', s: bold }), { on: +r[3][0], now: [r[3]].concat(i === 3 ? ['6@little'] : []), cls: 'keep', wait: '@' + r[3].slice(2) }); }).join('');
    s += part(label(0, 530, 'Data mix', null, { left: 690 }), { on: 3, now: ['3@data'], wait: '@data' }) + part(label(0, 530, 'Little text, weaker answers', null, { left: 830 }), { on: 6, now: ['6@weaker'], wait: '@weaker' });
    return { s: s };
  };

  // step 6: the cutoff
  S[6] = function () {
    var s = '', x0 = 150, x1 = 1130, X = function (a) { return x1 - (x1 - x0) * a / 6; }, y1 = 268, y2 = 420, C = 700;
    s += part('<path d="M' + x0 + ',' + y1 + ' H' + x1 + '" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/><path d="M' + x1 + ',' + (y1 - 12) + ' v24" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' + text(x1, y1 + 42, 'Today', { a: 'middle' }), { on: 1, cls: 'keep', wait: 0 });
    s += part('<rect x="' + x0 + '" y="' + (y1 - 7) + '" width="' + (X(5) - x0) + '" height="14" rx="7" fill="#5E9698"/><circle cx="' + X(5) + '" cy="' + y1 + '" r="10" fill="#5E9698" stroke="#fff" stroke-width="2"/>' + k.draw('Book', X(5), y1 - 26, 3), { on: 1, cls: 'keep', wait: '@newest' }) + part(label(X(5) - 28, y1 + 38, 'Her newest book: 5 years old'), { on: 1, now: ['1@five', '2@none'], wait: '@newest' });
    s += part('<circle cx="' + X(3) + '" cy="' + y1 + '" r="10" fill="#8DA3C4" stroke="#fff" stroke-width="2"/>' + k.draw('GlassHouse', X(3), y1 - 34, .95), { on: 2, cls: 'keep', wait: '@glass' }) + part(label(X(3) + 22, y1 + 38, 'The glass house: 3 years old'), { on: 2, now: ['2@glass'], wait: '@glass' });
    s += part('<path d="M' + x0 + ',' + y2 + ' H' + x1 + '" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/><path d="M' + x1 + ',' + (y2 - 12) + ' v24" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/><rect x="' + x0 + '" y="' + (y2 - 7) + '" width="' + (X(3.6) - x0) + '" height="14" rx="7" fill="' + NAVY + '"/><circle cx="' + X(3.6) + '" cy="' + y2 + '" r="10" fill="' + NAVY + '" stroke="#fff" stroke-width="2"/>' + text(x0, y2 - 22, 'The texts of a model', B), { on: 3, cls: 'keep', wait: '@model' }) + part(label(X(3.6), y2 - 46, 'Data cutoff', [X(3.6), y2 - 11]), { on: 3, now: ['3@cutoff', '5@stops'], wait: '@cutoff' });
    s += t.out(96, 462, 760, ['Newest version of Ollama? “As of my current knowledge update', '(which cuts off in early 2024) … around version 0.7.x or 0.8.x”'], { on: 4, now: ['4@named', '5@itself'], wait: '@asked' }) + part(text(96, 592, 'The real one on that day: 0.40.22', { s: 'fill:' + BAD }), { on: 4, cls: 'keep', wait: '@old' });
    s += part(label(0, 496, 'Give it newer texts', null, { left: 900 }), { on: 6, now: ['6@newer'], wait: '@give' }) + part(t.small(96, 632, 'Real answer of a small model on our computer'), { on: 4, cls: 'keep', wait: '@old' });
    return { s: s };
  };

  // step 7: the base model
  S[7] = function () {
    var s = t.town({ on: 1, wait: 0 }), g = t.at(-52, -22), x = 690;
    s += t.who('guide', -52, -22, { on: 1, now: ['1@she', '2@she'], wait: 0 }, { plain: 1, pose: 'carry', slip: 1 }) + t.who('a', 14, -44, { on: 1, now: ['2@ask'], wait: '@tour' }, { flip: 1 }) + t.who('b', 54, -34, { on: 1, now: [], wait: '@tour' }, { flip: 1 }) + t.tag('New guide', -52, -22, 96, { on: 1, now: ['1@she', '2@she'], wait: 0 });
    s += part(label(0, 612, 'One question', [t.at(14, -44)[0], t.at(14, -44)[1] + 3], { left: 300, from: [340, 592] }), { on: 2, now: ['2@ask'], wait: '@ask' }) + part(label(0, 612, 'The next page', null, { left: 490 }), { on: 2, now: ['2@next'], wait: '@next' });
    s += t.model(790, 190, .82, 'm7', { on: 3, now: ['3@model', '4@continues'], wait: '@model' }, 'Base model') + part(label(0, 170, 'It continues a text', null, { left: 900 }), { on: 4, now: ['4@continues'], wait: '@continues' });
    s += t.out(x, 322, 500, ['What is a late fee?'], { on: 5, now: ['5@question'], wait: '@question' }) + t.out(x, 394, 500, ['A. A charge for using the bank’s services', 'B. A penalty for being too long in the …', 'C. A fine that banks use to discourage …'], { on: 6, now: ['6@continued'], wait: '@continued' });
    s += part(t.small(x, 546, 'Real text of a small model, 1 of 3 tries,'), { on: 6, cls: 'keep', wait: '@continued+500' }) + part(t.small(x, 572, 'without the marks of a chat'), { on: 6, cls: 'keep', wait: '@continued+500' });
    return { s: s };
  };

  // step 8: fine-tuning
  S[8] = function () {
    var s = t.town({ on: 1, wait: 0 }), x = 690, QA = [['What is a late fee?', 'A fee for a bill that you pay late.'], ['Can I pay by phone?', 'Yes. Open the app and tap Pay.']], y = function (i) { return 160 + i * 104; };
    s += t.who('old', -46, -14, { on: 1, now: ['1@experienced', '2@he'], wait: '@experienced' }) + t.who('a', 26, -40, { on: 1, now: ['2@guests'], wait: '@experienced' }, { flip: 1 }) + t.who('b', 62, -30, { on: 1, now: ['2@guests'], wait: '@experienced' }, { flip: 1 }) + t.who('guide', -92, -46, { on: 1, now: ['1@she', '2@copies'], wait: 0 }, { plain: 1, pose: 'type' });
    s += t.tag('New guide', -92, -46, 96, { on: 1, now: ['1@she', '2@copies'], wait: 0 }) + t.tag('Experienced guide', -46, -14, 262, { on: 1, now: ['1@experienced', '2@he'], wait: '@experienced' });
    s += QA.map(function (q, i) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y(i) - 48) + '" width="512" height="98" rx="14"/><rect class="sheet" x="' + x + '" y="' + (y(i) - 42) + '" width="500" height="86" rx="10"/>' + text(x + 20, y(i) - 10, q[0], { s: bold }), { on: 3, now: ['3@example'], cls: 'keep', wait: L(3, '@example', 0) + i * 300 }) + part(text(x + 20, y(i) + 26, q[1], { s: 'fill:' + GREEN }), { on: 3, cls: 'keep', wait: L(3, '@good', 0) + i * 300 }); }).join('');
    s += part(arrow('M900,322 V356', [900, 368], NAVY, { a: 90 }), { on: 4, cls: 'draw keep', wait: '@trains' }) + t.model(900, 442, .76, 'm8', { on: 4, now: ['4@model', '4@learns'], wait: '@model' });
    s += part(label(0, 592, 'Supervised fine-tuning', null, { left: x }), { on: 5, now: ['5@supervised', '6@fine'], wait: '@supervised' }) + part(label(0, 442, 'People show it', null, { right: 1190 }), { on: 5, now: ['5@people'], wait: '@people' }) + part(label(0, 592, 'A small change', null, { left: x + 300 }), { on: 6, now: ['6@small'], wait: '@small' });
    return { s: s, go: { 4: function (mv) { if (mv) k.pulse('m8', mv, [L(4, '@model', 0)]); } } };
  };
})();
