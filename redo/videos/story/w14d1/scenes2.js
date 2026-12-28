/* Steps 10 to 17: puzzles or tasks, what each round looks for, the votes, the email, the answers, unclear answers, dos and don'ts, the whole picture.
   The numbers of step 10 are from a post on LeetCode Discuss with 74 reported interviews. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.w, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, ZOE = h.ZOE;
  // the six rounds on one rail
  var N6 = [['Call', '30 min'], ['Home task', '4 hours'], ['Live coding', '60 min'], ['Design', '60 min'], ['Old project', '45 min'], ['Values', '45 min']], RB = { x: 640, y: 270, z: 0, rx: -13, ry: -6 }, on = function (x, y, z, m) { return A(v.on(RB, { x: x, y: y, z: z || 0 }), m); }, px = function (i) { return -455 + i * 182; };

  // step 10: how many reported interviews had puzzles
  S[10] = function () {
    var s = '', X = 96, W = 1088, R = [['Google', 7, 9, 0, 3, '@google'], ['Amazon', 6, 8, 0, 3, '@amazon'], ['Stripe', 10, 10, 1, 4, '@stripe']];
    s += part('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="290" rx="14"/>' + text(X + 28, 146, 'Company', { c: 'k' }) + text(X + 230, 146, 'Each square is one reported interview', { c: 'k' }) + '<path d="M' + (X + 20) + ',162 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 2, wait: 0 }));
    s += R.map(function (q, i) { var y = 214 + i * 66, j, g = ''; for (j = 0; j < q[2]; j++) g += '<rect x="' + (X + 230 + j * 44) + '" y="' + (y - 26) + '" width="36" height="36" rx="9" fill="' + (j < q[1] ? (q[3] ? '#7FB894' : '#8FB0E3') : '#E3E7EF') + '"/>'; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 36) + '" width="' + (W - 20) + '" height="56" rx="10"/>' + text(X + 28, y, q[0], B), KP({ on: q[4], now: [q[4] + q[5]], wait: q[5] })) + part(g, KP({ on: q[4], wait: L(q[4], q[5], 0) + 250 })) + w.txt(X + W - 30, y, q[3] ? '10 of 10: real tasks' : q[1] + ' of ' + q[2] + ': puzzles', { on: q[4], wait: L(q[4], q[5], 0) + 500 }, { a: 'end' }); }).join('');
    s += w.card(X, 426, 344, ['A rough picture', 'Small numbers, and no date'], { on: 5, now: ['5@small', '5@rough'], wait: '@small' }) + w.card(468, 426, 716, ['The map of Zoe has no puzzle round', 'So she practices real tasks and design'], { on: 6, now: ['6@map', '6@practices'], wait: '@map' }, GREEN) + w.who('Zoe', 320, 300, 2, { on: 0, off: 2, now: ['1@zoe'] }) + w.card(540, 226, 560, ['Algorithm puzzles', 'Many people learn them for months'], { on: 1, off: 2, now: ['1@puzzles'], wait: '@algorithm' }) + w.note(X, 562, 'Source: a post on LeetCode Discuss, 74 interviews', { on: 2, wait: '@forum' });
    return { s: s };
  };

  // step 11: the proof for each round
  S[11] = function () {
    var s = '', X = 96, W = 1088, R = [['Live coding', 'Does it work? Did you test it?', 'my tests', 2, '@coding'], ['System design', 'Numbers first, and then faults', 'my numbers for the load', 3, '@design'], ['Old project', 'What did you decide? What broke?', 'my list of faults', 4, '@project']];
    s += part('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="330" rx="14"/>' + text(X + 28, 146, 'Round', { c: 'k' }) + text(X + 250, 146, 'What it looks for', { c: 'k' }) + text(X + 720, 146, 'What Zoe can show', { c: 'k' }) + '<path d="M' + (X + 20) + ',162 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: 0 }));
    s += R.map(function (q, i) { var y = 222 + i * 82; return (i ? part('<path d="M' + (X + 24) + ',' + (y - 50) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: q[3], wait: q[4] })) : '') + part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 38) + '" width="' + (W - 400) + '" height="60" rx="10"/>' + text(X + 28, y, q[0], B) + text(X + 250, y, q[1]), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + part('<rect class="hl" x="' + (X + 700) + '" y="' + (y - 38) + '" width="376" height="60" rx="10"/>' + k.icon('doc', X + 734, y - 8) + text(X + 764, y, q[2]), KP({ on: 5, now: ['5@files'], wait: L(5, '@files', 0) + i * 260 - 300 })); }).join('');
    s += tag(640, 496, 'Another kind of proof in each round', { on: 1, now: ['1@proof'], wait: '@proof' });
    return { s: s };
  };

  // step 12: four votes on the table
  S[12] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -7 }, N = [['Live coding', 'yes', 'mint'], ['Design', 'no', 'clay'], ['Old project', 'yes', 'mint'], ['Values', 'yes', 'mint']], p = function (i) { return A({ x: 220 + i * 280, y: 226, z: 0 }, T); };
    s += v.scene(v.shade('o12s', 1040, 46, .13) + N.map(function (q, i) { return v.solid('o12b' + i, q[0], 220, 110, q[2], { d: 80, fs: 28, r: 22, sub: 'vote: ' + q[1] }); }).join(''), { on: 0 }, 'o12', [2600, '50% 36%']);
    s += w.card(96, 410, 344, ['Each one writes alone', 'And then the team meets'], { on: 2, now: ['2@writes', '3@team'], wait: '@writes' }) + w.card(468, 410, 344, ['One manager decides', 'With all the votes'], { on: 3, now: ['3@manager'], wait: '@manager' }) + w.card(840, 410, 344, ['The bad vote stays', 'Zoe practices design more'], { on: 4, now: ['4@bad', '5@weakest'], wait: '@bad' }, RED) + w.who('Zoe', 640, 280, 1.9, { on: 0, off: 2, now: [] }) + tag(640, 380, 'Yes or no?', { on: 1, off: 2, now: ['1@decides'], wait: '@decides' }) + tag(640, 566, 'A common pattern, not a law', { on: 2, now: ['2@common'], wait: '@common' });
    tr.o12s = { 0: AT({ x: 640, y: 350, z: -120 }) }; N.forEach(function (q, i) { tr['o12b' + i] = { 0: H0, 2: function () { return v.drop(p(i), L(2, '@each', 0) + i * 420, 640, 60); } }; }); tr.o12b1[4] = function () { return HOP(p(1), L(4, '@bad', 0), 70); }; tr.o12b0[4] = function () { return HOP(p(0), L(4, '@great', 0), 70); };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 13: the draft of the script
  S[13] = function () {
    k.dir = 'interviews';
    var s = '', X = 96, W = 700;
    s += w.term(X, 104, 1088, 128, 'Terminal', { on: 1, now: ['1@script'], wait: 0 }) + w.typ('ty13', X + 12, 174, 1064, '$ uv run python loop_check.py loop.json --email', { on: 1, now: [], wait: 0 }, L(1, '@email', 0), 43) + w.cmd(X + 12, 210, 1064, 'Subject: Questions about the Applied AI Engineer interview rounds', { on: 1, now: ['1@draft'], wait: '@draft' });
    s += w.win(X, 250, W, 376, 'New message to the recruiter', 'mail', { on: 2, now: [], wait: 0 }) + [['Live coding:', 2, '@questions', ['2@group'], 1], ['-  Is an AI assistant allowed? Which tools?', 3, '@allowed', ['3@allowed', '3@tools'], 0], ['-  Which languages can I use?', 4, '@languages', ['4@languages'], 0], ['-  What is the setup?', 4, '@setup', ['4@setup'], 0], ['System design:', 2, '@round', ['2@round'], 1], ['-  Is an AI assistant allowed? Which tools?', 3, '@tools', ['3@tools'], 0], ['-  How long is the round?', 3, L(3, '@tools', 0) + 300, [], 0, 1]].map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (306 + i * 45) + '" width="' + (W - 24) + '" height="41" rx="9"/>' + text(X + 28, 335 + i * 45, q[0], q[4] ? B : {}), KP({ on: q[1], off: q[5] ? '5@cuts' : undefined, now: q[3], wait: q[2] })); }).join('');
    // the page of the company answers the last question, so she cuts it
    s += w.txt(X + 28, 605, '-  How long is the round?', { on: 5, wait: '@cuts' }, { s: 'fill:#9AA3B5' }) + part('<path d="M' + (X + 24) + ',597 H' + (X + 316) + '" fill="none" stroke="#B4503A" stroke-width="3.500" stroke-linecap="round"/>', KP({ cls: 'draw keep', on: 5, wait: '@cuts' })) + w.win(824, 250, 360, 216, 'Page of the company', 'web', { on: 5, now: ['5@page'], wait: '@web' }) + w.txt(848, 338, 'Our interview rounds', { on: 5, wait: '@web' }, B) + [['Live coding', '60 min'], ['System design', '60 min']].map(function (q, i) { return part('<rect class="hl" x="836" y="' + (355 + i * 46) + '" width="336" height="42" rx="9"/>' + text(848, 384 + i * 46, q[0]) + text(1160, 384 + i * 46, q[1], { a: 'end', s: w.bold }), KP({ on: 5, now: i ? ['5@cuts'] : [], wait: '@web' })); }).join('');
    s += w.card(824, 266, 360, ['From the open values', 'Not from zero'], { on: 1, off: '5@web', now: ['1@values'], wait: '@open' }) + w.card(824, 490, 360, ['A normal email', 'You work with care'], { on: 6, now: ['6@normal', '6@care'], wait: '@normal' }, GREEN);
    return k.typed({ s: s }, 6);
  };

  // step 14: three values change
  S[14] = function () {
    k.dir = 'interviews';
    var s = '', X = 96, W = 530, dl = function (y, tx, bad, o) { return part('<rect x="' + (X + 12) + '" y="' + (y - 25) + '" width="' + (W - 24) + '" height="36" rx="6" fill="' + (bad ? 'rgba(214,110,90,.20)' : 'rgba(80,170,110,.20)') + '"/><text class="mono" xml:space="preserve" x="' + (X + 26) + '" y="' + y + '" style="fill:' + (bad ? '#F3B3A5' : '#9ED9AE') + '">' + tx + '</text>', Object.assign({ cls: 'code dark' }, o)); };
    s += w.ide(X, 104, W, 204, 'loop.json, Live coding', { on: 2, now: ['2@values', '2@file'], wait: 0 }) + [['+ "ai_policy": "not allowed"', '@changes'], ['+ "language": "Python"', '@three'], ['+ "format": "online editor"', '@values']].map(function (q, i) { return dl(186 + i * 46, q[0], 0, { on: 2, now: [], wait: L(2, q[1], 0) + i * 80 }); }).join('');
    s += w.win(654, 104, 530, 204, 'Answer of the recruiter', 'mail', { on: 1, now: ['1@recruiter'], wait: 0 }) + [['No AI in live coding', '@no'], ['Only Python', '@python'], ['An online editor', '@online']].map(function (q, i) { return w.txt(682, 200 + i * 44, q[0], { on: 1, wait: q[1] }, i ? {} : B); }).join('');
    s += w.term(X, 326, 1088, 168, 'Terminal', { on: 2, now: ['2@runs'], wait: '@runs' }) + w.cmd(X + 12, 396, 1064, '$ uv run python loop_check.py loop.json', { on: 2, now: [], wait: '@runs' }) + w.cmd(X + 12, 432, 1064, 'ok  3. Live coding          60 min   AI: not allowed (recruiter email)', { on: 3, now: ['3@live'], wait: '@live' }) + w.cmd(X + 12, 468, 1064, 'ASK 4. System design        60 min   AI: unknown', { on: 3, now: ['3@design', '3@ask'], wait: '@design' }, 1);
    s += w.card(X, 514, 530, ['One answer, one round', 'So she asks a second time'], { on: 4, now: ['4@one', '4@second'], wait: '@answer' }) + w.card(654, 514, 530, ['Practice like the round', 'Python, a plain editor, no assistant'], { on: 5, now: ['5@practices', '5@plain'], wait: '@practices' }, GREEN);
    return { s: s };
  };

  // step 15: the answer is not clear
  S[15] = function () {
    var s = '', X = 96, W = 1088, X2 = 600, y = function (i) { return 200 + i * 132; }, R = [['The recruiter does not know it', 'Many recruiters are not engineers', 'Ask: who knows it?', 'Often, the team knows it', '@recruiter', '@ask'], ['Two different answers', 'One old, one new', 'Follow the newest one', 'If somebody wrote it to you', '@different', '@newest'], ['The round starts now', 'And you are not sure', 'Ask the interviewer', 'Before you open a tool', '@round', '@interviewer']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="446" rx="14"/>' + text(X + 28, 142, 'What happens', { c: 'k' }) + text(X2 + 50, 142, 'What you do', { c: 'k' }), KP({ on: 1, wait: '@when' }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 50) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 34) + '" width="470" height="100" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 44, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 34) + '" width="574" height="100" rx="12"/>' + k.tick(X2 + 18, Y) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 44, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: k.dos([['Make one line for each round', 'You see what is open', 1, '@line', '@open'], ['Ask in writing', 'The last round can be weeks later', 2, '@ask', '@weeks'], ['Practice like the round', 'An assistant hides your gaps', 3, '@practice', '@hides']],
      [['Carry a rule to the next round', 'Each round has its own', 4, '@carry', '@own'], ['Guess from another company', 'The rules are really different', 5, '@guess', '@different'], ['Let AI invent experience', 'One question ends the interview', 6, '@invent', '@ends']]) };
  };

  // step 17: the rail with a rule for each round
  S[17] = function () {
    var s = '', tr = {}, RP = { x: 640, y: 292, z: 0, rx: -13 }, E = [200, 376, 552, 728, 904, 1080], P = function (x, y, z) { return { x: x, y: y, z: z || 10, rx: -13 }; }, RU = [['-', 'white'], ['AI: yes', 'mint'], ['AI: ?', 'clay'], ['AI: ?', 'clay'], ['-', 'white'], ['-', 'white']], NEW = [0, 0, 'AI: no', 'AI: no', 0, 0];
    s += v.scene(D.blk('c17r', 1080, 18, 116, D.PALE, '', 9) + N6.map(function (q, i) { return v.solid('c17b' + i, q[0], 162, 64, 'sky', { d: 80, fs: 23, r: 14 }); }).join('') + RU.map(function (q, i) { return i > 0 && i < 4 ? v.solid('c17u' + i, q[0], 126, 48, q[1], { d: 40, fs: 24, r: 13 }) + (NEW[i] ? v.solid('c17n' + i, NEW[i], 126, 48, 'mint', { d: 40, fs: 24, r: 13 }) : '') : ''; }).join(''), { on: 0 }, 'c17', [2600, '50% 36%']);
    s += tagL(96, 346, 'One line for each round', { on: 1, now: ['1@line'], wait: '@line' }) + tag(640, 346, 'Each open rule: a question', { on: 2, now: ['2@question'], wait: '@question' }) + tagR(1184, 346, 'Now you know what to practice', { on: 3, now: ['3@practice'], wait: '@practice' });
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 4, wait: 0 }));
    [['Take one company, and map its rounds', 4, '@company'], ['Mark each open value', 5, '@mark'], ['Write the email with your questions', 5, '@write']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['One email', 'And no surprise in the call'], { on: 5, now: ['5@email'], wait: '@email' }, GREEN);
    tr.c17r = { 0: AT(RP) }; N6.forEach(function (q, i) { tr['c17b' + i] = { 0: AT(P(E[i], 248)) }; }); [1, 2, 3].forEach(function (i) { var p = P(E[i], 182, 10); tr['c17u' + i] = { 0: H0, 1: function () { return v.drop(p, L(1, '@rule', 0) + i * 160 - 200, 600, 60); } }; if (NEW[i]) { tr['c17u' + i][3] = function () { return D.gone(p, L(3, '@back', 0) + (i - 2) * 220); }; tr['c17n' + i] = { 0: H0, 3: function () { return D.come(p, L(3, '@back', 0) + (i - 2) * 220); } }; } });
    return { s: s, go: D.play(tr, 5) };
  };
})();
