/* Steps 2 to 9: the email, the museum (two steps), the parts, the map in a file, six rounds, the script, four real rules.
   The file and the output are w14/loop.json and w14/loop_check.py; the company in them is invented. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.w, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, ZOE = h.ZOE;
  // the six rounds on one rail
  var N6 = [['Call', '30 min'], ['Home task', '4 hours'], ['Live coding', '60 min'], ['Design', '60 min'], ['Old project', '45 min'], ['Values', '45 min']], RB = { x: 640, y: 270, z: 0, rx: -13, ry: -6 }, on = function (x, y, z, m) { return A(v.on(RB, { x: x, y: y, z: z || 0 }), m); }, px = function (i) { return -455 + i * 182; };

  // step 2: the email
  S[2] = function () {
    var s = '', X = 96, W = 660, R = [['1  A call with me, 30 minutes', 4, '@call', []], ['2  A task for home (AI tools welcome)', 4, '@task', ['5@ai']], ['3  Live coding', 4, '@four', ['6@live']], ['4  System design', 4, '@four', ['6@design']], ['5  An old project     6  Values', 4, '@rounds', []]];
    s += w.win(X, 106, W, 372, 'Mail from the recruiter', 'mail', { on: 3, now: ['3@email'], wait: 0 }) + w.txt(X + 28, 200, 'Thanks for applying! Next steps:', { on: 3, wait: '@email' }) + R.map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (222 + i * 48) + '" width="' + (W - 24) + '" height="42" rx="9"/>' + text(X + 28, 250 + i * 48, q[0], i === 1 ? B : {}), KP({ on: q[1], now: q[3], wait: L(q[1], q[2], 0) + (i === 3 ? 200 : 0) })); }).join('');
    s += w.card(X, 126, W, ['An AI helper for a bill app', 'Zoe built it'], { on: 1, off: 3, now: ['1@helper'], wait: '@built' }) + w.card(X, 244, W, ['A job with AI', 'This is what she wants now'], { on: 2, off: 3, now: ['2@job'], wait: '@wants' }, GREEN);
    s += w.who('Zoe', 890, 280, 1.9, { on: 0, now: ['1@zoe', '2@she'] }) + part(k.halo(1090, 280, 58, 28) + draw('Figure', 1090, 280, 1.9, h.REC) + label(1090, 320, 'Recruiter'), { on: 3, now: ['3@recruiter'], wait: '@recruiter' });
    s += w.card(790, 366, 394, ['Home: AI is welcome', 'The email says it'], { on: 5, now: ['5@welcome'], wait: '@welcome' }, GREEN) + w.card(790, 478, 394, ['Live coding, design: ?', 'The email says nothing'], { on: 6, now: ['6@nothing'], wait: '@live' }, RED) + tagL(X, 520, 'Invented company', { on: 3, now: [], wait: '@company' });
    return { s: s };
  };

  var PX = 812, PW = 372, hall = function () { return h.hall() + h.put('PhotoSign', -114, -34, 0, 1.05, { on: 0, now: ['2@photos'] }, {}, 0, 16) + h.put('PhotoSign', -30, -34, 0, 1.05, { on: 0, now: ['3@sign'] }, { no: 1 }, 0, 16); };
  // step 3: three rooms
  S[3] = function () {
    var s = hall() + h.put('Figure', -108, 6, 0, .95, { on: 0, off: '3@door', now: ['1@visit', '2@you'] }, Object.assign({ pose: 'phone' }, ZOE)) + h.put('Figure', 6, 6, 0, .95, { on: 3, off: '4@third', now: [3], wait: '@door' }, ZOE) + h.put('Figure', 66, -8, 0, .95, { on: 4, now: ['4@third'], wait: '@third' }, ZOE);
    s += [['First room', 'Photos: yes', 2, '@photos', GREEN], ['Second room', 'Photos: no', 3, '@no', RED], ['Third room', 'No sign', 4, '@no', '#C9A66B']].map(function (q, i) { return w.card(PX, 112 + i * 112, PW, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('') + tag(PX + PW / 2, 472, 'One rule is for one room', { on: 5, now: ['5@rule', '5@no'], wait: '@rule' });
    return { s: s };
  };
  // step 4: the guard
  S[4] = function () {
    var s = h.hall() + h.put('PhotoSign', -114, -34, 0, 1.05, { on: 0, now: [] }, {}, 0, 16) + h.put('PhotoSign', -30, -34, 0, 1.05, { on: 0, now: [] }, { no: 1 }, 0, 16) + h.put('Figure', 108, 16, 0, .95, { on: 0, now: ['1@guard', '2@seconds'] }, Object.assign({}, { pose: 'arms' }, h.GRD)) + h.put('Figure', 66, -8, 0, .95, { on: 0, now: ['1@you', '1@ask'] }, Object.assign({ pose: 'phone' }, ZOE));
    var g = h.at(108, 16, 88);
    s += part(label(700, 196, 'The guard', g, {}), { on: 1, now: ['1@guard'], wait: '@guard' }) + w.card(PX, 262, PW, ['“May I take photos here?”', 'Ten seconds, and it is clear'], { on: 1, now: ['1@ask', '2@ten'], wait: '@ask' }, GREEN) + w.card(PX, 374, PW, ['A guess', 'It is expensive if it is wrong'], { on: 3, now: ['3@guess', '3@wrong'], wait: '@guess' }, RED);
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['A room', 'A round', 'one part of the interview', 1, '@room', '@round', '#D8E3F5'], ['The camera', 'AI assistant', 'the tool in question', 2, '@camera', '@assistant', '#E7E0F1'], ['The sign at the door', 'Rule for AI', 'only for this round', 3, '@sign', '@rule', '#F0E6D6'], ['The guard', 'Recruiter', 'ask some days before', 4, '@guard', '@recruiter', '#DDEBDD']], 'The museum', 'The interview') }; };

  // step 6: the map is a file
  S[6] = function () {
    var s = '', X = 96, W = 1088, q = function (n, c) { return Q('"' + n + '"') + ': ' + (c === undefined ? '' : c); }, R = [['{' + q('name', Q('"Take-home"')) + ', ' + q('minutes', '240') + ',', 1, '@map', ['2@line']], [' ' + q('ai_policy', Q('"allowed, per the brief"')) + ', ' + q('language', Q('"Python"')) + ', ' + q('format', Q('"repo"')) + '},', 3, '@values', ['4@allowed', '4@email']], ['', 0], ['{' + q('name', Q('"Live coding"')) + ', ' + q('minutes', '60') + ',', 2, '@line', ['2@line', '2@minutes']], [' ' + q('ai_policy', Q('"unknown"')) + ', ' + q('language', Q('"unknown"')) + ', ' + q('format', Q('"unknown"')) + '},', 5, '@guess', ['5@unknown']]];
    s += w.ide(X, 106, W, 286, 'loop.json', { on: 1, now: ['1@file'], wait: 0 }, 'shortened') + R.map(function (r, i) { return r[0] ? w.src(X + 12, 184 + i * 42, W - 24, i + 1, r[0], { on: r[1], now: r[3], wait: r[2] }) : ''; }).join('');
    s += [['The rule for AI', 'ai_policy', '@rule'], ['The language', 'language', '@language'], ['The setup of the call', 'format', '@setup']].map(function (r, i) { return w.card(X + i * 372, 420, 344, [r[0], r[1]], { on: 3, now: ['3' + r[2]], wait: r[2] }); }).join('') + tagL(X, 552, 'From the email: allowed', { on: 4, now: ['4@email', '4@allowed'], wait: '@email' }) + tagR(1184, 552, 'No guess: unknown', { on: 5, now: ['5@unknown'], wait: '@unknown' });
    return { s: s };
  };

  // step 7: six rounds on a rail
  S[7] = function () {
    var s = '', tr = {}, C6 = ['slate', 'sand', 'sky', 'sky', 'violet', 'violet'], at = [[2, '@call'], [2, '@task'], [3, '@live'], [4, '@design'], [5, '@project'], [5, '@tell']];
    s += v.scene(v.shade('i7s', 1060, 46, .13) + D.blk('i7r', 1084, 18, 130, D.PALE, '', 9) + N6.map(function (q, i) { return v.solid('i7b' + i, q[0], 166, 96, C6[i], { d: 84, fs: 23, r: 18, sub: q[1] }); }).join(''), { on: 0 }, 'i7', [2600, '50% 38%']);
    s += w.card(96, 440, 344, ['You write code', 'A person looks at it'], { on: 3, now: ['3@write', '3@person'], wait: '@write' }) + w.card(468, 440, 344, ['You plan a system out loud', 'Numbers, and no code'], { on: 4, now: ['4@plan', '4@numbers'], wait: '@plan' }) + w.card(840, 440, 344, ['You explain and tell', 'Old work, and people'], { on: 5, now: ['5@explain', '5@people'], wait: '@explain' }) + tag(640, 588, 'The loop: all rounds for one job', { on: 1, now: ['1@loops'], wait: '@loops' });
    tr.i7s = { 0: AT({ x: 640, y: 386, z: -120 }) }; tr.i7r = { 0: AT(on(0, 12, 10)) }; N6.forEach(function (q, i) { var p = on(px(i), -48); tr['i7b' + i] = { 0: H0 }; tr['i7b' + i][at[i][0]] = function () { return v.drop(p, L(at[i][0], at[i][1], 0), 640, 60); }; });
    return { s: s, go: D.play(tr, 5) };
  };

  // step 8: the real output
  S[8] = function () {
    k.dir = 'interviews';
    var s = '', X = 96, W = 1088, R = [['Northwind AI (a made-up company): 6 rounds, 480 minutes in all', 2, '@prints', ['2@six', '2@eight'], 0], ['ok  1. Recruiter screen     30 min   AI: n/a', 3, '@four', ['3@fine'], 0], ['ok  2. Take-home           240 min   AI: allowed, per the brief', 3, '@fine', ['3@fine'], 0], ['ASK 3. Live coding          60 min   AI: unknown', 4, '@live', ['4@live'], 1], ['ASK 4. System design        60 min   AI: unknown', 4, '@design', ['4@design'], 1], ['ok  5. Project deep dive    45 min   AI: n/a', 3, '@no', ['3@fine'], 0], ['ok  6. Values               45 min   AI: n/a', 3, '@open', ['3@fine'], 0], ['- Live coding: Is any AI assistant allowed in this round? …', 5, '@prints', ['5@questions'], 0], ['- Live coding: Which languages can I use? … (and 2 more)', 5, '@questions', ['5@questions'], 0]];
    s += w.term(X, 104, W, 406, 'Terminal', { on: 1, now: ['1@script'], wait: 0 }) + w.typ('ty8', X + 12, 174, W - 24, '$ uv run python loop_check.py loop.json', { on: 1, now: [], wait: 0 }, L(1, '@small', 0), 45) + R.map(function (q, i) { return w.cmd(X + 12, 210 + i * 34 + (i > 6 ? 6 : 0), W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.card(X, 524, 344, ['It looks for “unknown”', 'In each round'], { on: 1, now: ['1@unknown'], wait: '@looks' }) + w.card(468, 524, 344, ['4 questions', 'For the recruiter'], { on: 5, now: ['5@questions'], wait: '@questions' }) + w.card(840, 524, 344, ['Now Zoe knows', 'What she does not know'], { on: 6, now: ['6@knows', '6@map'], wait: '@knows' }, GREEN) + w.note(X, 639, 'Real output, lines shortened', { on: 2, wait: '@prints' });
    return k.typed({ s: s }, 6);
  };

  // step 9: four companies
  S[9] = function () {
    var s = '', X = 96, W = 1088, R = [['Anthropic', 'No AI in live interviews, unless it says yes', 2, '@anthropic', '@no', 'no'], ['OpenAI', 'The rule is different for each interview', 3, '@openai', '@different', 0], ['Meta', 'One coding round with AI, one without it', 4, '@meta', '@one', 0], ['Canva', 'AI tools expected, for several jobs', 5, '@canva', '@expects', 'ok']];
    s += part('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="316" rx="14"/>' + text(X + 28, 146, 'Company', { c: 'k' }) + text(X + 280, 146, 'AI in the interview', { c: 'k' }) + '<path d="M' + (X + 20) + ',162 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: '@other' }));
    s += R.map(function (q, i) { var y = 206 + i * 60; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 33) + '" width="' + (W - 20) + '" height="50" rx="10"/>' + text(X + 28, y, q[0], B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + w.txt(X + 280, y, q[1], { on: q[2], wait: q[4] }) + (q[5] ? (q[5] === 'ok' ? w.ok : w.no)(X + W - 50, y - 8, { on: q[2], wait: q[4] }) : part(k.icon('chat', X + W - 50, y - 8), KP({ on: q[2], wait: q[4] }))); }).join('');
    s += w.card(X, 452, 530, ['One survey', 'It asked 400 engineering leaders'], { on: 6, off: '7@sixty', now: ['6@survey'], wait: '@survey' }) + w.card(X, 452, 530, ['62% do not allow AI', 'Survey of 400 engineering leaders, 2026'], { on: 7, now: ['7@sixty'], wait: '@sixty' }) + w.card(654, 452, 530, ['Another company', 'It tells you nothing about yours'], { on: 5, now: [], wait: '@several' }, RED) + w.note(X, 584, 'Pages of the companies, and Hello Interview for Meta. Survey: Karat, a company that sells interviews', { on: 2, wait: '@anthropic' });
    return { s: s };
  };
})();
