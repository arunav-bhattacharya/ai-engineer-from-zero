/* Steps 1 to 9: the false refund, the prompt of one line, the new colleague, the briefing, the reasons, the window, the desk, the sizes, the order. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, C = t.C, KA = k.CAST.Kate, W = { s: 'font-weight:650;fill:#fff' };

  S[1] = function () {
    var P = k.chatPlace({ name: 'Kate', app: 'Support bot of Pay River', x: 262, y: 104, w: 440, h: 500 }), s = '', X = 748, V = 436;
    s += t.person(KA, 160, 480, 1.4, { on: 0, now: ['1@kate'] }, { pose: 'phone' }, 'Kate') + P.win({ on: 0 });
    s += P.q(186, ['Why was I charged a late fee?'], { on: 1, wait: '@late' }) + P.a(272, ['Sorry! We will refund the fee.'], { on: 2, now: ['2@promises', '6@promise'], wait: '@sorry' }, '#F4E2DD');
    s += t.paper(X, 104, V, 176, 'Fee policy of Pay River', C.teal, { on: 3, wait: '@company' }) + t.srow(X, 206, V, 'ok', 'The late fee is $25', { on: 3, wait: '@company' }) + t.srow(X, 256, V, 'bad', 'No refund of this fee', { on: 3, now: ['3@refund'], wait: '@refund' });
    s += t.paper(X, 316, V, 226, 'What the team sees', C.grey, { on: 4, wait: '@bot' }) + t.srow(X, 418, V, 'ok', 'Every demo worked', { on: 4, now: ['4@demo'], wait: '@demo' }) + t.srow(X, 468, V, 'ok', 'It understood the question', { on: 4, now: ['4@question'], wait: '@question' }) + t.srow(X, 518, V, 'ok', 'No error', { on: 5, now: ['5@error'], wait: '@showed' });
    s += t.tag('What must your code send?', X + V / 2, 586, { on: 6, now: ['6@send', 7], wait: '@code' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', X = 96, Y = 236, Z = 790, V = 394;
    s += t.paper(X, Y, 392, 150, 'The prompt', NAVY, { on: 0, now: ['1@prompt', '2@prompt'] }) + t.txt(X + 26, Y + 108, 'Answer customer questions.', { on: 1, wait: '@answer' });
    s += t.net(640, Y + 74, .9, 'n2', { on: 0, now: ['2@model', '3@model'] }) + t.ar('M496,310 H536', [548, 310], { on: 2, wait: '@send' });
    s += t.paper(Z, 176, V, 272, 'What the model must know', C.red, { on: 3, wait: '@one' }) + [['The rules', '@rules'], ['The reader', '@model'], ['The form', '@model']].map(function (q, i) { return t.row(Z, 276 + i * 58, V, q[0], '', { on: 3, now: i ? [] : ['3@rules'], wait: i ? L(3, '@rules') + i * 220 : '@rules' }) + part(label(0, 268 + i * 58, 'a guess', null, { right: Z + V - 22 }), { on: 3, now: ['3@guessed'], wait: L(3, '@guessed') + i * 220 }); }).join('');
    s += t.ar('M732,310 H764', [776, 310], { on: 3, wait: '@guessed' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('n2', mv, [L(2, '@model')]); }, 3: function (mv) { if (mv) k.pulse('n2', mv, [L(3, '@guessed') - 500]); } } };
  };

  S[3] = function () {
    var s = '', R = t.R, X = 800, V = 384, m = t.at(R, -62, -44), b = t.at(R, 96, -34);
    s += t.office({ on: 0 }, ['2@colleague', '5@she', '6@she']);
    s += t.who(R, 104, 14, t.BOSS, { on: 3, now: ['3@boss'], wait: '@boss' }, { flip: 1 }) + t.who(R, -48, -46, t.MAN, { on: 4, now: ['4@man'], wait: '@man' }, {});
    s += t.tag('Colleague', 170, 624, { on: 2, now: ['2@colleague', '5@she'], wait: '@colleague' }, null) + t.tag('A customer', 350, 624, { on: 4, now: ['4@man'], wait: '@man' }) + t.tag('Her boss', 510, 624, { on: 3, now: ['3@boss'], wait: '@boss' });
    s += t.card(X, 118, V, ['Her boss says', 'Answer the customers.'], { on: 3, now: ['3@answer'], wait: '@says' }, C.blue);
    s += t.card(X, 236, V, ['The customer asks', 'Why must I pay a late fee?'], { on: 4, now: ['4@asks'], wait: '@asks' }, C.olive);
    s += t.card(X, 354, V, ['She does not know', 'The rules of the company'], { on: 5, now: ['5@rules'], wait: '@nobody' }, C.red);
    s += t.card(X, 472, V, ['She says', 'You get the money back.'], { on: 6, now: ['6@promises'], wait: '@promises' }, C.red);
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 560, V = 624, d = [96, 96], rows = [['Role', 'answers customers of Pay River', 3, '@model', C.blue], ['Task', 'two sentences: what to do next', 3, '@task', C.blue], ['Rules', 'only from the policy', 3, '@rules', C.blue], ['Form', 'plain text, no lists', 3, '@form', C.blue], ['Example', 'one solved case', 4, '@example', C.olive], ['Data', 'the policy and the question', 4, '@data', C.plum]];
    s += t.obj('PhoneDesk', 300, 420, 2.5, { on: 0, now: ['1@colleague'] }, { who: t.COL, file: 0 }, 60) + t.tag('Model = new colleague', 290, 570, { on: 1, now: ['1@model', '1@colleague'], wait: '@model' });
    s += t.paper(X, 118, V, 422, 'The briefing = the prompt', NAVY, { on: 2, now: ['2@briefing'], wait: '@briefing' });
    s += rows.map(function (q, i) { var y = 222 + i * 56, o = { on: q[2], wait: q[3], now: [q[2] + q[3]] }; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (V - 24) + '" height="46" rx="8"/><rect x="' + (X + 26) + '" y="' + (y - 18) + '" width="20" height="20" rx="5" fill="' + q[4] + '"/>' + text(X + 60, y, q[0], B) + text(X + 190, y, q[1]), KP(o)); }).join('');
    s += t.ar('M480,330 H532', [544, 330], { on: 2, wait: '@give' }, NAVY, { a: 0 }) + t.note(X + 4, 576, 'From prompt_parts.py, shortened', { on: 3, wait: '@model' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', X = 96, V = 520, Z = 664, y = 104, H = 296, r = function (x, i, c, a, o) { return t.srow(x, y + 162 + i * 50, V, c, a, o); };
    s += t.paper(X, y, V, H, 'A rule without a reason', C.red, { on: 0, now: ['1@rule'] }) + t.txt(X + 26, y + 102, 'Do not promise refunds.', { on: 2, wait: '@do' });
    s += r(X, 0, 'ok', 'Refunds', { on: 2, now: ['2@covers'], wait: '@covers' }) + r(X, 1, 'bad', 'Late fees', { on: 2, wait: '@nothing' }) + r(X, 2, 'bad', 'A case that you did not list', { on: 2, wait: L(2, '@nothing') + 250 });
    s += t.paper(Z, y, V, H, 'A rule with its reason', C.green, { on: 1, now: ['1@reason'], wait: '@reason' }) + t.txt(Z + 26, y + 102, 'Only from the policy, <tspan style="font-weight:650">because fees change.</tspan>', { on: 3, wait: '@answer' });
    s += r(Z, 0, 'ok', 'Refunds', { on: 3, wait: '@helps' }) + r(Z, 1, 'ok', 'Late fees', { on: 3, wait: L(3, '@helps') + 200 }) + r(Z, 2, 'ok', 'A case that you did not list', { on: 3, now: ['3@list'], wait: L(3, '@cases') });
    s += t.person(t.COL, 180, 580, 1.35, { on: 4, now: ['4@colleague'], wait: '@colleague' }, { slip: 1, pose: 'carry' }, 'Colleague') ;
    s += t.msg(262, 452, ['Which fee do you mean?'], { on: 5, now: ['5@question'], wait: '@question' }) + t.msg(262, 516, ['What do I say when I am not sure?'], { on: 5, now: ['5@question'], wait: L(5, '@question') + 300 });
    s += t.ar('M674,506 H764', [776, 506], { on: 5, wait: '@place' }) + t.card(792, 461, 392, ['Here the model guesses too', 'Write it into the prompt'], { on: 5, now: ['5@guess'], wait: '@model' }, C.red);
    return { s: s };
  };

  // the coloured parts of a call, one below the other
  S[6] = function () {
    var s = '', X = 470, V = 390, Y = 118, b = [['The briefing', C.blue, 62], ['Policy sections', C.plum, 90], ['The chat so far', C.olive, 62], ['The question', NAVY, 46]], y = Y + 74;
    s += [['Your app', 'chat', '@app'], ['Your database', 'bill', '@database'], ['An earlier chat', 'mail', '@chat']].map(function (q, i) { var cy = 178 + i * 140; return part('<ellipse class="halo" cx="150" cy="' + cy + '" rx="80" ry="58"/>' + k.dev(q[1], 150, cy, .95) + text(222, cy + 8, q[0]), KP({ on: i ? 2 : 2, now: ['2' + q[2]], wait: q[2] })) + part(k.cross(196, cy - 36), KP({ on: 2, wait: L(2, q[2]) + 350 })); }).join('');
    s += part('<rect class="hl" x="' + (X - 7) + '" y="' + (Y - 7) + '" width="' + (V + 14) + '" height="394" rx="18"/><rect class="sheet" x="' + X + '" y="' + Y + '" width="' + V + '" height="380" rx="14"/>', KP({ on: 0, now: ['3@window'] })) + t.txt(X + 26, Y + 45, 'One call', { on: 0, off: '3@context' }, B) + t.txt(X + 26, Y + 45, 'The context window', { on: 3, wait: '@context' }, B);
    b.forEach(function (q, i) { s += t.block(X + 22, y, V - 44, q[2], q[0], q[1], { on: 0, now: ['1@sends'] }); y += q[2] + 10; });
    s += t.net(1048, 300, 1, 'n6', { on: 0, now: ['1@model'] }) + t.ar('M868,300 H934', [946, 300], { on: 1, wait: '@sends' });
    s += k.words(X, 560, ['Why', 'was', 'I', 'charged', 'a', 'late', 'fee', '?'], { gap: 7, pad: 20 }).map(function (w, i) { return part(w.s, { on: 4, now: ['4@tokens'], wait: L(4, '@tokens') + i * 70 }); }).join('') + t.txt(X, 622, 'Tokens: small pieces of text', { on: 4, wait: '@pieces' });
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('n6', mv, [L(1, '@call')]); } } };
  };

  S[7] = function () {
    var s = '', X = 806, V = 378, a = t.desk(-24, 0), b = t.desk(-8, -1), c = t.desk(8, -2), z = .62 * t.R.f, sh = function (p, col) { return draw('Sheet', p[0], p[1], z, { c: col }); };
    s += t.office({ on: 0 }, ['2@colleague']);
    [[a, '@briefing'], [b, '@policy'], [c, '@letter']].forEach(function (q) { s += part(sh(q[0]), KP({ on: 2, off: 5, wait: q[1] })) + part(sh(q[0]), KP({ on: 6, wait: '@papers' })); });
    s += t.tag('In the cupboard: no help', 560, 124, { on: 3, now: ['3@cupboard'], wait: '@cupboard' }, [452, 214]);
    s += t.paper(X, 150, V, 230, 'Papers on the desk', NAVY, { on: 1, now: ['2@papers', '6@papers'], wait: '@desk' }) + [['The briefing', C.blue, '@briefing'], ['The policy', C.plum, '@policy'], ['The letter = the question', NAVY, '@letter']].map(function (q, i) { return t.srow(X, 250 + i * 50, V, q[1], q[0], { on: 2, now: ['2' + q[2]], wait: q[2] }); }).join('');
    s += t.card(X, 412, V, ['The colleague', 'remembers yesterday'], { on: 5, now: ['5@remembers'], wait: '@remembers' }, C.green) + t.card(X, 528, V, ['The model', 'starts empty in every call'], { on: 5, now: ['5@model', '6@every'], wait: '@model' }, C.red);
    s += t.tag('All papers again, for every call', 388, 624, { on: 6, now: ['6@again'], wait: '@again' });
    return { s: s };
  };

  // the example sizes of the page; u: units for one token
  var PARTS = [['The briefing', 600, C.blue, '@briefing'], ['Three policy sections', 1500, C.plum, '@sections'], ['Summary of the older chat', 200, C.olive, '@chat'], ['The last four turns', 400, C.olive, '@chat']];
  S[8] = function () {
    var s = '', X = 96, bx = 440, u = .36, y = 206, H = 66;
    s += t.paper(X, 104, 1088, 440, 'One call for Kate', NAVY, { on: 0, now: ['1@call'] }) + part(text(X + 1064, 147, 'Example sizes, in tokens', { a: 'end', c: 'k' }), KP({ on: 0 }));
    PARTS.forEach(function (q, i) { var o = { on: 2, now: ['2' + q[3]], wait: L(2, q[3]) + (i === 3 ? 250 : 0) }; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 35) + '" width="1064" height="54" rx="8"/>' + text(X + 30, y, q[0]) + '<rect x="' + bx + '" y="' + (y - 24) + '" width="' + q[1] * u + '" height="34" rx="6" fill="' + q[2] + '"/>' + text(bx + q[1] * u + 16, y, q[1].toLocaleString('en-US'), B), KP(o)); y += H; });
    s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 35) + '" width="1064" height="54" rx="8"/>' + text(X + 30, y, 'The question of Kate'), KP({ on: 2, now: ['2@question', '4@guess', 5], wait: '@question' })) + part(label(0, y - 8, '?', null, { left: bx }), { on: 4, now: ['4@guess', 5], wait: '@guess' });
    s += t.ltag('Together about 2,700 tokens', X, 594, { on: 3, now: ['3@tokens'], wait: '@together' }) + t.txt(500, 602, 'About 10?  270?  1,350?', { on: 5, wait: '@many' }, B);
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 96, W = 1084, u = W / 2710, Y = 166, x = X, cols = [[600, C.blue, 'Briefing'], [1500, C.plum, 'Policy'], [600, C.olive, 'Chat']];
    cols.forEach(function (q) { s += t.block(x, Y, q[0] * u - 3, 74, q[2], q[1], { on: 0, now: ['3@rest'] }); x += q[0] * u; });
    s += t.bar(x, Y, 4, 74, NAVY, { on: 0 }) + t.txt(X, 140, 'One call for Kate: about 2,710 tokens', { on: 0 }, B);
    s += part(label(1060, 292, 'The question: about 10', [x + 2, Y + 76], { from: [x + 2, 272], right: 1184 }), { on: 1, now: ['1@ten', '2@one'], wait: '@about' }) + t.txt(900, 344, 'Under 1%', { on: 2, wait: '@under' }, B);
    s += t.ltag('Your code chose all the rest', X, 292, { on: 3, now: ['3@code'], wait: '@chose' });
    s += [['Never changes', 'the briefing, the policy', C.blue, '@first'], ['Changes', 'the chat', C.olive, '@first'], ['Last', 'the question', NAVY, '@last']].map(function (q, i) { return t.card(X + i * 371, 376, 342, [q[0], q[1]], { on: 5, now: [i < 2 ? '5' + (i ? '@change' : '@never') : '5@last'], wait: i < 2 ? L(5, i ? '@change' : '@never') : '@last' }, q[2]); }).join('') + t.ar('M' + (X + 346) + ',423 h7', [X + 366, 423], { on: 5, wait: '@change' }) + t.ar('M' + (X + 717) + ',423 h7', [X + 737, 423], { on: 5, wait: '@last' });
    s += t.srow(X - 12, 536, 660, 'ok', 'Better answers after long documents (Anthropic)', { on: 6, now: ['6@better'], wait: '@better' }) + t.srow(X - 12, 588, 660, 'ok', 'Cheaper: the provider uses the fixed start again', { on: 7, now: ['7@cheaper'], wait: '@cheaper' });
    s += t.card(850, 505, 334, ['Not in the window?', 'It does not exist'], { on: 8, now: [8], wait: '@window' }, C.red);
    return { s: s };
  };
})();
