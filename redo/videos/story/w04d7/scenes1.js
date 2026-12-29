/* Steps 2 to 9: the wrong queue, two labels fit, the boy at the desk (one time), the rule, the rules in the prompt, known answers, the reply, eighteen of twenty */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tokd, w4 = k.work, C = k.tokd, part = k.part, text = k.text, label = k.label, KP = t.KP, v = k.studio, bold = 'font-weight:650';
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', BADT = 'font-weight:650;fill:#8E4636';
  var W = k.w4 = { HELP: { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' }, BOY: { top: '#93AB90', topD: '#748D72', hair: '#6B4A35', pants: '#3F4B66', pantsD: '#323D56', bag: '#8DA3C4' }, DOC: { who: 'cu13', coat: 1, steth: 1, hair: '#7E7A78', cut: 'crop', pants: '#53606F', pantsD: '#434E5B' } };
  W.ticket = function (x, y, o, w) { return t.paper(x, y, w || 420, 164, 'Ticket 11', TEAL, o) + t.txt(x + 24, y + 98, 'Someone changed the email on my', o) + t.txt(x + 24, y + 132, "account. Now I can't log in.", o); };
  // the front desk of the school: a room, the desk with the helper, the boy, Grace
  W.desk = function (g, h, b, gr) { var p = t.at(g, 22, 2); return t.room('CityOffice', g, 104, 66, A()) + k.part(k.halo(p[0], p[1] - 14, 50, 28) + k.draw('PhoneDesk', p[0], p[1], g.f * 1.1, { who: W.HELP }), t.KP(h)) + (b ? '<g id="' + (b.id || 'boy') + '">' + t.thing('Pupil', g, -22, -44, b, Object.assign({}, W.BOY), 24) + '</g>' : '') + (gr ? t.who('Helen', g, -84, -26, gr) : ''); };
  W.quiet = function (g, o) { var q = t.at(g, 4, 4); return t.room('WardRoom', g, 104, 66, o) + k.part(k.draw('WardBed', q[0], q[1], g.f, {}), t.KP(o)); };
  W.clinic = function (g, o) { return t.room('Clinic', g, 96, 60, o) + t.who(W.DOC, g, -14, -10, o); };

  // step 2: the ticket, the call, the real reply of qwen3.5:4b to a prompt with only the names of the labels
  S[2] = function () {
    var s = '', X = 96, R = 590, RW = 594, x = 96;
    s += w4.win(X, 108, 440, 176, 'Ticket 11', 'ticket', { on: 0, now: ['1@tickets', '5@stolen'] }) + w4.txt(X + 24, 204, 'Someone changed the email on my', { on: 0 }) + w4.txt(X + 24, 240, 'account ... now I can\'t log in.', { on: 0 });
    s += w4.who('Helen', 200, 470, 1.7, { on: 0, now: ['1@helen'] });
    s += w4.ide(R, 108, RW, 160, 'classify.py', { on: 0, now: ['2@program'] }) + w4.src(R + 12, 186, RW - 24, 1, 'reply = ' + C.f('chat') + '(ticket, system=NAMES)', { on: 0, now: ['2@sends'] }) + w4.src(R + 12, 228, RW - 24, 2, 'data = json.' + C.f('loads') + '(reply)', { on: 0, now: ['2@json'] });
    s += w4.ar('M548,196 H566', [578, 196], { on: 2, wait: '@sends' }) + w4.term(R, 300, RW, 200, 'Terminal: the reply', { on: 2, wait: '@json' });
    [['"category": "account_access",', '@category', ['3@category', '5@access']], ['"priority": "high",', '@priority', ['3@priority']], ['"reason": "Unauthorized change ..."', '@reason', ['3@reason']]].forEach(function (q, i) { s += w4.cmd(R + 12, 382 + i * 42, RW - 24, q[0], { on: 3, wait: q[1], now: q[2] }); });
    ['payment failed', 'duplicate charge', 'autopay', 'account access', 'fees', 'fraud', 'general'].forEach(function (q, i) { s += part(label(0, 566, q, null, { left: x }), { on: 4, now: ['4@seven'].concat(i === 4 ? ['4@fees'] : i === 5 ? ['4@fraud'] : i === 3 ? ['4@access', '5@access'] : []), wait: L(4, '@seven') + i * 90 }); x += k.tw(q) + 38; });
    s += w4.note(R, 528, 'Real reply of qwen3.5:4b, shortened', { on: 3, wait: '@reason' });
    return { s: s };
  };
  // step 3: the boxes of the opening. The ticket can go into two of them
  S[3] = function () {
    var s = '', TR = { rx: -8, ry: -14 }, GA = Object.assign({ x: 762, y: 400 }, TR), GB = Object.assign({ x: 1048, y: 400 }, TR), up = function (x, y) { return Object.assign({ x: x, y: y, z: 60 }, TR); }, MID = up(905, 190), IN = v.on(GA, { x: 0, y: 34, z: -20 });
    s += w4.win(96, 108, 470, 176, 'Ticket 11', 'ticket', { on: 0, now: ['1@ticket'] }) + w4.txt(120, 204, 'Someone changed the email on my', { on: 0, now: [] }) + w4.txt(120, 240, 'account ... now I can\'t log in.', { on: 0 });
    s += v.scene(v.glass('u3a', 230, 176, '', { d: 84, r: 22, e: 7 }) + v.glass('u3b', 230, 176, '', { d: 84, r: 22, e: 7 }) + v.solid('u3n', 'account access', 212, 48, 'slate', { d: 22, fs: 24, r: 14 }) + v.solid('u3m', 'fraud', 212, 48, 'slate', { d: 22, fs: 24, r: 14 }) + v.solid('u3t', k.signed('ticket', 'Ticket 11', 28), 186, 72, 'blue', { d: 46, fs: 25 }) + v.solid('u3x', k.signed('ticket', 'Ticket 11', 28), 186, 72, 'clay', { d: 46, fs: 25 }), { on: 0 }, 'u3c', k.cam3);
    s += w4.ide(96, 320, 470, 220, 'prompt: only the names', { on: 4, now: ['4@prompt'], wait: '@prompt' }) + ['Categories: payment_failed,', 'duplicate_charge, autopay,', 'account_access, fees, fraud,', 'general'].map(function (q, i) { return w4.src(108, 398 + i * 38, 446, 0, q, { on: 4, wait: L(4, '@names') + i * 90 }); }).join('');
    s += w4.tag('Exactly one label', 905, 604, { on: 3, now: ['3@one'], wait: '@one' }) + w4.tag('No rule: a guess', 331, 604, { on: 5, now: ['5@guess'], wait: '@guess' });
    var g5 = L(5, '@guess');
    return { s: s, go: k.d3(5, [['u3a', [[0, GA]]], ['u3b', [[0, GB]]], ['u3n', [[0, v.on(GA, { x: 0, y: 116, z: 8 })]]], ['u3m', [[0, v.on(GB, { x: 0, y: 116, z: 8 })]]],
      ['u3t', [[0, MID], [2, up(780, 236), 'go', L(2, '@login') - 300, 700], [2, up(1060, 236), 'go', L(2, '@fraud') - 400, 700, up(780, 236)], [3, MID, 'go', L(3, '@one') - 200, 700], [5, IN, 'go', g5, 800], [5, 0, 'cut', g5 + 900]]], ['u3x', [[5, IN, 'in', g5 + 860]]]], { 2: function (mv) { v.glow('u3ar', mv, L(2, '@login'), 1300); v.glow('u3br', mv, L(2, '@fraud'), 1000); if (mv) twoWay(); } }) };
    // two ways in one sentence: first over the one box, then over the other
    function twoWay() { var a = L(2, '@login') - 300, b = Math.max(a + 900, L(2, '@fraud') - 400), P = up(780, 236), Q = up(1060, 236); v.move('u3t', true, [[0, MID], [a, MID, v.IO], [a + 700, P], [b, P, v.IO], [b + 700, Q]]); }
  };
  var G = { x: 350, y: 368, f: 1.24 }, Q1 = { x: 980, y: 254, f: .74 }, Q2 = { x: 980, y: 524, f: .74 };
  S[4] = function () {
    var s = W.desk(G, A(['1@desk', '6@helper']), Object.assign({ id: 'boy4' }, N(2, '@boy', ['4@he', '6@boy'], '6@quiet')), A(['1@helen']));
    s += k.part(k.label(134, 512, 'Helen', t.at(G, -84, -26, -3)), A(['1@helen'])) + t.tag('Front desk of the school', 590, 604, A(['1@desk'])) + k.part(k.label(0, 560, 'Headache', [268, 384], { left: 214, from: [268, 540] }), N(2, '@headache', ['6@headache']));
    s += t.ltag('Fell on his head', 214, 612, N(4, '@fell')) + k.part(k.label(0, 116, 'New helper', [417, 214], { left: 470, from: [500, 136] }), N(6, '@helper', []));
    s += W.quiet(Q1, A(['3@quiet', '6@quiet'])) + t.tag('Sick child: quiet room', 980, 366, A(['3@quiet', '6@quiet'])) + W.clinic(Q2, A(['5@doctor'])) + t.tag('Accident: doctor', 980, 632, A(['5@doctor']));
    s += t.ar('M590,300 C680,290 740,262 812,250', [824, 248], O(6, '@sends'), RED, { a: -14 }) + t.badge(706, 240, 0, O(6, '@quiet')) + t.thing('Pupil', Q1, -30, -40, O(6, '@quiet'), Object.assign({}, W.BOY), 24);
    // the boy walks to the desk at his word
    return { s: s, dy: -6, go: { 2: function (mv) { var a = L(2, '@boy', 0), E = 'cubic-bezier(.45,0,.2,1)'; k.fly('boy4', mv, [[0, [40, 62], 1], [a, [40, 62], 1, E], [a + 900, [0, 0], 1]]); } } };
  };
  S[5] = function () {
    var g = { x: 306, y: 330, f: 1.0 }, s = W.desk(g, A(['2@helper', '3@helper']), A(['1@fall']), 0);
    s += t.paper(560, 118, 624, 130, 'Rule of the school', PLUM, N(1, '@rule', ['4@written'])) + t.b(586, 216, 'After a fall on the head, the doctor wins.', O(1, '@after'));
    s += t.tag('No guess', 306, 510, N(2, '@guess')) + k.part(k.label(0, 112, 'Helper', [357, 218], { left: 428, from: [446, 132] }), A(['2@helper', '3@helper']));
    s += t.b(560, 318, 'At the school', A()) + t.b(920, 318, 'In your program', A());
    s += [['The helper', 'Classifier', 3, '@helper', '@classifier'], ['The two places', 'Two labels', 3, '@places', '@labels'], ['The written rule', 'Tie-break rule', 4, '@written', '@tie']].map(function (q, i) { var y = 364 + i * 76; return t.ltag(q[0], 560, y, A([q[2] + q[3]])) + t.h(790, 900, y, O(q[2], q[4])) + t.ltag(q[1], 920, y, N(q[2], q[4])); }).join('');
    s += t.b(920, 574, 'With fraud: fraud', O(4, '@prompt')) + t.b(560, 574, 'After a fall: the doctor', O(4, '@written'));
    return { s: s };
  };
  // step 6: the rules, from ticket_prompts.py of the page. Then the real reply
  S[6] = function () {
    var s = '', X = 96, W = 1088, ln = [['- account_access: login, password, codes, or a locked account', 2, '@category', ['2@line']], ['- fees: questions about fees, or disputes about fees charged', 2, L(2, '@category') + 200, ['2@line']], ['- fraud: activity the customer did not make or allow, or a scam attempt', 2, L(2, '@category') + 400, ['2@line']], ['If a ticket fits fraud and another category, choose fraud,', 3, '@if', ['3@choose']], ['because a missed fraud case costs the customer money.', 4, '@missed', ['4@reason', '4@missed']], [C.k('high') + ': fraud or a scam, a payment taken twice ...', 5, '@high', ['5@priority']]];
    s += w4.ide(X, 108, W, 356, 'prompt: the rules (shortened)', { on: 0, now: ['1@rules', '1@prompt'] }) + w4.src(X + 12, 186, W - 24, 1, C.k('Categories:'), { on: 0 }) + ln.map(function (q, i) { return w4.src(X + 12, 226 + i * 40, W - 24, i + 2, q[0], { on: q[1], wait: q[2], now: q[3] }); }).join('');
    s += w4.term(X, 490, W, 126, 'Terminal: ticket 11 again', { on: 6, wait: '@sends' }) + w4.cmd(X + 12, 572, W - 24, '{"category": "fraud", "priority": "high", "reason": "Unauthorized change ..."}', { on: 6, now: ['6@fraud'], wait: '@label' });
    s += w4.note(X, 640, 'Real reply of qwen3.5:4b, shortened', { on: 6, wait: '@label' });
    return { s: s };
  };
  // step 7: twenty test tickets and fourteen solved examples, in two boxes that never mix
  S[7] = function () {
    var s = '', TR = { rx: -10, ry: -8 }, GA = Object.assign({ x: 404, y: 286 }, TR), GB = Object.assign({ x: 962, y: 286 }, TR), A7 = [], B7 = [], i;
    for (i = 0; i < 20; i++) A7.push(v.on(GA, { x: -261 + (i % 10) * 58, y: -38 + Math.floor(i / 10) * 74, z: -16 })); for (i = 0; i < 14; i++) B7.push(v.on(GB, { x: -174 + (i % 7) * 58, y: -38 + Math.floor(i / 7) * 74, z: -16 }));
    s += w4.txt(96, 154, '20 test tickets', { on: 2, wait: '@twenty' }, t.B) + w4.txt(760, 154, '14 solved examples', { on: 4, wait: '@second' }, t.B);
    s += v.scene(v.glass('u7a', 612, 176, '', { d: 74, r: 22, e: 7 }) + v.glass('u7b', 438, 176, '', { d: 74, r: 22, e: 7 }) + A7.map(function (q, i) { return v.solid('u7t' + i, i + 1, 50, 64, i === 10 ? 'blue' : 'white', { d: 28, fs: 23, r: 9 }); }).join('') + B7.map(function (q, i) { return v.solid('u7e' + i, '', 50, 64, 'mint', { d: 28, r: 9 }); }).join(''), { on: 0 }, 'u7c', k.cam3);
    s += part(label(0, 428, 'Gold label of 11: fraud', null, { left: 96 }), { on: 2, now: ['3@gold'], wait: '@right' }) + part(label(0, 428, 'No ticket in both', null, { left: 760 }), { on: 4, now: ['4@none'], wait: '@none' });
    s += w4.txt(96, 134, 'Ticket 11: fraud', { on: 0, off: 2 }, t.B) + w4.tag('1 good answer', 400, 126, { on: 1, off: 2, now: ['1@one'], wait: 0 });
    s += w4.ide(96, 476, 640, 124, 'a prompt with the answer in it', { on: 5, now: ['5@prompt'], wait: 0 }) + w4.src(108, 556, 616, 0, 'Ticket 11 is fraud. What is ticket 11?', { on: 5, now: ['5@answer'], wait: '@contains' }) + w4.tag('This test proves nothing', 940, 540, { on: 5, now: ['5@nothing'], wait: '@test' });
    var t2 = L(2, '@twenty'), t4 = L(4, '@fourteen');
    return { s: s, go: k.d3(5, [['u7a', [[0, GA]]], ['u7b', [[4, GB, 'drop', L(4, '@second') - 100, 700]]]].concat(A7.map(function (P, i) { return ['u7t' + i, i === 10 ? [[0, P], [3, P, 'hop', L(3, '@gold')]] : [[2, P, 'drop', t2 + i * 55, 520, 0, 110]]]; }), B7.map(function (P, i) { return ['u7e' + i, [[4, P, 'drop', t4 + i * 60, 520, 0, 110]]]; }))) };
  };
  S[8] = function () {
    var s = w4.block(96, 112, 220, 60, 'Your script', '#DCE5F4', '#8DA3C4', A(['1@script']), 'source') + t.b(420, 150, '1. Find the labels', O(2, '@finds')) + t.b(700, 150, '2. Are they allowed?', O(3, '@checks'));
    s += t.code(96, 200, 700, 'Reply 1', [[' ' + tok.c('&lt;think&gt; ... &lt;/think&gt;'), 0, 0], ['{' + tok.s('"category"') + ': ' + tok.s('"fraud"') + ', ' + tok.s('"priority"') + ': ' + tok.s('"high"') + '}', 0, 0, ['2@labels']]], A()) + t.line('M122,286 H420', O(2, '@drops'), RED, 0, 3) + part(text(560, 294, 'notes: dropped', { s: 'fill:#C9D3E6' }), KP(O(2, '@drops'))) + t.badge(836, 326, 1, O(3, '@allowed')) + t.ltag('Both allowed', 866, 326, N(3, '@allowed'));
    s += t.code(96, 382, 700, 'Reply 2', [['{' + tok.s('"category"') + ': ' + tok.s('"stolen account"') + ', ...}', 0, 0, ['4@invents']]], A(), 40)  + t.ltag('Invented: wrong', 866, 440, N(4, '@wrong'));
    s += t.code(96, 520, 700, 'Reply 3', [['Sure! This looks like fraud.', 0, 0, ['5@cannot']]], A(), 40)  + t.ltag('No labels: wrong', 866, 578, N(5, '@wrong'));
    return { s: s, dy: -8 };
  };
  // step 9: two real runs on the twenty tickets. Categories: 18 of 20 each
  S[9] = function () {
    k.dir = 'tickets';
    var s = '', X = 96, W = 1088, MA = [10, 12], MB = [12, 18], row = function (y, n, miss, b, w, q) { return w4.txt(X, y + 8, n, { on: b, wait: w }, t.B) + k.cells(330, y, 20, 20, function (i) { return miss.indexOf(i) >= 0 ? 'bad' : 'ok'; }, { on: b, wait: q, step: 30 }, 32, 37) + w4.txt(1184, y + 8, '18 of 20', { on: b, wait: q }, { a: 'end', s: bold }); };
    s += w4.term(X, 108, W, 226, 'Terminal: 20 test tickets', { on: 0, now: ['1@runs'] }) + w4.typ('ty9', X + 12, 190, W - 24, '$ uv run python classifier/classify.py names-v0 zero-v1', { on: 1, now: ['1@script'], wait: 0 }, 120, 45) + w4.cmd(X + 12, 238, W - 24, 'names-v0      category  90%  ...', { on: 2, now: ['2@eighteen', '5@same'], wait: '@eighteen' }) + w4.cmd(X + 12, 286, W - 24, 'zero-v1       category  90%  ...', { on: 4, now: ['4@eighteen', '5@same'], wait: '@eighteen' });
    s += row(414, 'Only the names', MA, 2, '@old', '@eighteen') + row(484, 'With the rules', MB, 4, '@rules', '@eighteen');
    s += part(label(0, 570, 'Accuracy: the share of right answers', null, { left: X }), { on: 3, now: ['3@accuracy'], wait: '@share' }) + part(label(0, 570, 'The same score?', null, { right: 1184 }), { on: 5, now: ['5@same'], wait: '@same' }) + w4.note(X, 632, 'Real runs of qwen3.5:4b on our computer, shortened', { on: 2, wait: '@eighteen' });
    return k.typed({ s: s }, 5);
  };
})();
