/* Steps 1 to 9: the answer without a vote, the restaurant, the coverage, when to ask, what users do, the log and the trace. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, X = 96;
  t.CAST = function (i) { return [t.GUEST, { top: '#B4705A', topD: '#965944', hair: '#6E6A6B', cut: 'bun' }, { top: '#5E9698', topD: '#4A7B7D', hair: '#C2A27E', cut: 'long' }, { top: '#84749B', topD: '#6B5C81', hair: '#3A2F2B', cut: 'curly', skin: '#7A5240', skinD: '#664333' }, { top: '#6E86AB', topD: '#5A6F93', hair: '#8C9099', cut: 'short' }][i % 5]; };

  // step 1: the wrong date, the thumbs, the dashboard, the question
  S[1] = function () {
    var C = k.chatPlace({ name: 'Mia', app: 'Help chat', x: 236, y: 112, w: 420, h: 370, nx: 146, ny: 390 }), s = C.who({ on: 0, now: ['1@mia', '3@mia'] }) + C.win({ on: 0, now: ['1@chat'] }), x = 740, w = 444;
    s += C.q(184, ['When does AutoPay', 'take the money?'], { on: 1, wait: '@when' }) + C.a(270, ['On the due date.'], { on: 1, now: ['1@wrong'], wait: '@bot' }) + t.no(492, 293, { on: 1, wait: '@wrong' });
    s += part('<rect class="hl" x="250" y="326" width="96" height="48" rx="10"/>' + t.thumb(276, 350, 1, 1.1) + t.thumb(320, 350, 0, 1.1), KP({ on: 2, now: ['2@thumbs', '3@touch'], wait: '@thumbs' })) + t.txt(366, 358, 'No tap', { on: 3, wait: '@touch' }, { s: 'font-weight:650;fill:#8E4636' });
    s += t.paper(x, 112, w, 170, 'Dashboard of your team', t.TEAL, { on: 0, now: ['4@dashboard'] }) + t.row(x, 212, w, 'Votes', '', { on: 0, now: ['4@thumbs'] }) + t.txt(x + w - 24, 212, 'shown', { on: 4, wait: '@shows' }, { a: 'end', s: t.bold }) + t.row(x, 262, w, 'The answer to Mia', 'not shown', { on: 5, now: ['5@fault'], wait: '@nobody' });
    s += [0, 1, 2, 3, 4].map(function (i) { return t.pers(t.CAST(i), x + 48 + i * 86, 424, .98, { on: 6, wait: L(6, '@users') + i * 90 }); }).join('') + t.tag('Most users do not vote', x + w / 2, 464, { on: 7, now: ['7@vote'], wait: '@vote' });
    s += t.card(X, 532, 1088, ['How do you find the bad answers, when almost nobody votes?'], { on: 8, now: ['8@how', '9@question'], wait: '@find' });
    return { s: s };
  };

  // step 2: the restaurant with a card on each table
  S[2] = function () {
    var N = t.N, s = t.room('Cafe', { on: 0 }), x = 700, w = 484, sheet = function (u, v, on, w8) { var p = t.at(N, u, v, 28), f = N.f; return part('<path d="M' + (p[0] - 11 * f) + ',' + p[1] + ' l' + 10 * f + ',' + -5 * f + ' l' + 12 * f + ',' + 6 * f + ' l' + -10 * f + ',' + 5 * f + ' Z" fill="#fff" stroke="#46536E" stroke-width="1.2" stroke-linejoin="round"/>', KP({ on: on, now: ['2@card'], wait: w8 })); };
    var tab = function (u, v, who, now, flip) { return t.thing('Seated', u - (flip ? -30 : 30), v - (flip ? -2 : 2) * 1, 0, { on: 0, now: now }, { who: who, flip: flip }, 24, 12) + t.thing('CafeTable', u, v, 0, { on: 0, now: ['2@table'] }, {}, 26, 14); };
    s += tab(-34, -16, t.GUEST, [], 0) + tab(46, -34, t.MIA, ['1@mia'], 0) + sheet(-34, -16, 2, '@comment') + sheet(46, -34, 2, L(2, '@comment') + 200);
    s += t.tag('Mia', 336, 600, { on: 0, now: ['1@mia'] });
    s += t.txt(x, 146, 'Ten comment cards', { on: 0 }, B);
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (i) { var cx = x + (i % 5) * 98, cy = 166 + Math.floor(i / 5) * 82; s += part('<rect x="' + cx + '" y="' + cy + '" width="84" height="68" rx="7" fill="#fff" stroke="' + (i === 3 ? NAVY : '#C3CAD8') + '" stroke-width="' + (i === 3 ? 2 : 1.4) + '"/>' + '<path d="M' + (cx + 14) + ',' + (cy + 16) + ' h34" stroke="#B4705A" stroke-width="4" stroke-linecap="round"/><path d="M' + (cx + 14) + ',' + (cy + 31) + ' h56 M' + (cx + 14) + ',' + (cy + 43) + ' h56 M' + (cx + 14) + ',' + (cy + 55) + ' h56" stroke="#C3CAD8" stroke-width="1.4" stroke-dasharray="2 4"/>', KP({ on: 0 })) + (i === 3 ? part('<path d="M' + (cx + 14) + ',' + (cy + 29) + ' h56 M' + (cx + 14) + ',' + (cy + 41) + ' h48 M' + (cx + 14) + ',' + (cy + 53) + ' h30" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', KP({ on: 2, wait: '@almost' })) : ''); });
    s += t.card(x, 356, 232, ['Very happy'], { on: 3, now: ['3@happy'], wait: '@happy' }, GREEN) + t.card(x + 252, 356, 232, ['Very angry'], { on: 3, now: ['3@angry'], wait: '@angry' }, t.RED);
    s += t.dash(x, 452, w, 84, 'All the other guests: no words', { on: 4, now: ['4@learn'], wait: '@cannot' }) + t.note(x, 580, 'A drawing, not a measure', { on: 0 });
    return { s: s };
  };

  // step 3: the cook and the plates
  S[3] = function () {
    var s = t.room('Kitchen', { on: 0 }), N = t.N, x = 680, W = 504;
    s += t.thing('Cook', -20, 16, 0, { on: 0, now: ['1@cook', '6@cook'] }, t.COOK, 26, 13) + t.thing('CookCounter', -8, -24, 0, { on: 0 }, {}, 60, 30);
    [[-40, 0, 2, '@empty'], [-10, .5, 3, '@half'], [20, 1, 4, '@sends']].forEach(function (q) { s += t.thing('PlateBack', q[0], -24, 40, { on: q[2], now: [q[2] + q[3]], wait: q[3] }, { left: q[1] }, 18, 9); });
    s += t.tag('Cook', 336, 600, { on: 0, now: ['1@cook'] });
    s += t.paper(x, 112, W, 336, 'The plates that come back', '#B98D5E', { on: 0, now: ['1@plate'] });
    [['Empty', 'A good sign', 0, 2, '@empty', '@good', GREEN], ['Half full', 'A warning', .5, 3, '@half', '@warning', '#B08C55'], ['Sent back', 'A clear failure', 1, 4, '@sends', '@failure', t.RED]].forEach(function (q, i) {
      var y = 176 + i * 90;
      s += part('<rect class="hl" x="' + (x + 12) + '" y="' + (y + 4) + '" width="' + (W - 24) + '" height="80" rx="8"/>' + k.draw('PlateBack', x + 80, y + 48, 2.7, { left: q[2] }) + text(x + 160, y + 52, q[0], B), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + t.txt(x + 300, y + 52, q[1], { on: q[3], wait: q[5] }, { s: 'font-weight:650;fill:' + q[6] });
    });
    s += t.ltag('Perhaps the guest was not hungry', x, 482, { on: 5, now: ['5@hungry'], wait: '@perhaps' });
    s += t.txt(x, 560, 'The same dish, many plates', { on: 6, wait: '@same' }, B) + [0, 1, 2, 3].map(function (i) { return part(k.draw('PlateBack', x + 40 + i * 92, 604, 2.4, { left: i === 1 ? 0 : i === 2 ? .5 : 1 }), KP({ on: 6, wait: L(6, '@many') + i * 130 })); }).join('');
    return { s: s };
  };

  // step 4: the restaurant at the left, the app at the right
  S[4] = function () {
    var s = t.txt(250, 146, 'In the restaurant', { on: 0 }, B) + t.txt(766, 146, 'In your app', { on: 0 }, B);
    [['The comment card', 'A vote with the thumbs', 2, '@comment', '@vote', 'chat', '<g transform="translate(160 222)"><rect x="-34" y="-26" width="68" height="52" rx="6" fill="#fff" stroke="' + NAVY + '" stroke-width="1.6"/><path d="M-20,-10 h40 M-20,2 h32 M-20,14 h20" stroke="' + NAVY + '" stroke-width="2.6" stroke-linecap="round"/></g>'], ['The plates that come back', 'Copy, stop, ask again', 3, '@plates', '@users', 'code', k.draw('PlateBack', 160, 340, 2.5, { left: .5 })], ['One dish', 'One answer of your bot', 4, '@dish', '@answer', 'model', k.draw('PlateBack', 160, 458, 2.5, { left: 1 })]].forEach(function (q, i) {
      var y = 222 + i * 116;
      s += part(q[6], KP({ on: 0 })) + part('<rect class="hl" x="236" y="' + (y - 28) + '" width="310" height="56" rx="10"/>' + text(250, y + 8, q[0]), KP({ on: 0, now: [q[2] + q[3]] })) + t.right(566, 690, y, { on: q[2], wait: q[4] }) + t.box(706, y, 440, q[5], q[1], { on: q[2], now: [q[2] + q[4]], wait: q[4] });
    });
    s += t.ltag('A plate does not show how it was made', 110, 570, { on: 6, now: ['6@plate'], wait: '@plate' }) + t.ltag('Each answer has a full record', 706, 570, { on: 6, now: ['6@record'], wait: '@each' });
    return { s: s };
  };

  // step 5: 138 of 1,783 (feedback/make_fake_logs.py)
  S[5] = function () {
    var s = '', W = 1088, w8 = W * 138 / 1783;
    s += t.txt(X, 136, 'All answers of one week', { on: 0, now: [] }, B) + t.txt(X + W, 136, '1,783 answers', { on: 4, wait: '@seven' }, { a: 'end', s: t.bold });
    s += t.rect(X, 156, W, 64, '#E4E8F0', { on: 0 }) + t.rect(X, 156, w8, 64, NAVY, { on: 4, wait: '@thumb' }) + part(t.thumb(X + w8 / 2, 188, 1, 1.5), KP({ on: 4, wait: '@thumb' }));
    s += t.txt(X, 258, '138 with a thumb', { on: 4, wait: '@thumb' }, B) + t.txt(X + W, 258, 'no vote', { on: 4, wait: L(4, '@thumb') + 300 }, { a: 'end' });
    s += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return t.pers(t.CAST(i), X + 34 + i * 85, 412, 1.12, { on: 0 }); }).join('') + part(t.thumb(X + 119, 287, 1, 1.2, '#DCE5F4'), KP({ on: 4, wait: '@thumb' }));
    s += t.sheet(X, 456, 560, 100, { on: 5, now: ['5@percent'], wait: '@about' }) + t.txt(X + 30, 516, '138 / 1,783 = about 8 %', { on: 5, wait: '@about' }, { s: 'font-weight:650;font-size:30px' }) + t.tag('Coverage', 760, 506, { on: 5, now: ['5@coverage'], wait: '@share' }) + t.txt(846, 514, 'the share with a vote', { on: 5, wait: '@coverage' });
    s += t.note(X, 610, 'Practice logs of the lab. A script made them up. About 1 answer in 13 gets a vote.', { on: 5, wait: '@coverage' });
    return { s: s };
  };

  // step 6: three moments, three rules
  S[6] = function () {
    var s = '', w = 700, x = 830, W = 354, m = 400;
    s += t.paper(X, 112, w, 330, 'When do you ask?', t.TEAL, { on: 0, now: ['2@ask'] }) + [0, 1, 2].map(function (i) { return ''; }).join('') + t.row(X, 226, w, 'While the answer streams', '', { on: 0, now: ['3@nothing'] }) + t.txt(X + m, 226, 'Nothing', { on: 3, wait: '@nothing' }, B) + t.row(X, 308, w, 'After the answer', '', { on: 0, now: ['4@thumbs'] }) + part(t.thumb(X + m + 14, 300, 1, 1.3) + t.thumb(X + m + 64, 300, 0, 1.3), KP({ on: 4, wait: '@two' })) + t.txt(X + m + 96, 308, 'one tap', { on: 4, wait: '@tap' }, B) + t.row(X, 390, w, 'After a full task', '', { on: 0, now: ['5@task', '6@this'] }) + t.txt(X + m, 390, 'Did this get it done?', { on: 5, wait: '@one' }, B);
    s += part(t.thumb(x + 60, 182, 1, 3), KP({ on: 0, now: [] })) + t.txt(x + 120, 178, 'The clearest signal:', { on: 1, wait: '@clearest' }) + t.txt(x + 120, 212, 'told on purpose', { on: 1, wait: '@purpose' }, B) + t.tag('Each tap is work', x + 104, 290, { on: 2, now: ['2@work'], wait: '@tap' });
    s += t.box(x, 410, W, 'chat', 'Comment: optional', { on: 7, now: ['7@comment'], wait: '@comment' });
    s += t.card(X, 472, 1088, ['Tell people what their feedback changes.'], { on: 8, now: ['8@tell'], wait: '@tell' }, t.PLUM);
    s += t.box(X, 588, 250, '', 'Ask late', { on: 9, now: ['9@late'], wait: '@ask' }) + t.box(X + 274, 588, 300, '', 'Ask for one tap', { on: 9, now: ['9@tap'], wait: '@one' }) + t.box(X + 598, 588, 490, '', 'Show coverage next to the rate', { on: 9, now: ['9@coverage'], wait: '@coverage' });
    return { s: s };
  };

  // step 7: four actions
  S[7] = function () {
    var s = '', w = 700, x = X + 388;
    s += t.pers('Mia', 170, 330, 1.7, { on: 0, now: ['1@mia'] }, { pose: 'phone' }) + t.tag('Mia', 170, 382, { on: 0, now: ['1@mia'] }) + t.tag('Nobody has to ask', 226, 470, { on: 2, now: ['2@ask'], wait: '@ask' });
    s += t.paper(x, 112, w, 400, 'What users do', t.TEAL, { on: 1, now: ['1@signs'], wait: '@every' }) + t.txt(x + 330, 154, 'What it often means', { on: 3, wait: '@means' }, B);
    [['Copy', 'The answer was good', 3, '@copy', '@good', 'ok'], ['Stop', 'The answer missed', 4, '@stop', '@missed', 'no'], ['New answer', 'The answer missed', 4, '@click', '@missed', 'no'], ['Edit of a draft', 'Shows what was wrong', 5, '@edits', '@shows', '']].forEach(function (q, i) {
      var y = 226 + i * 76; s += t.row(x, y, w, q[0], '', { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + (q[5] ? t[q[5]](x + 306, y - 8, { on: q[2], wait: q[4] }) : t.right(x + 262, x + 318, y - 8, { on: q[2], wait: q[4] })) + t.txt(x + 330, y, q[1], { on: q[2], wait: q[4] });
    });
    return { s: s };
  };

  // step 8: two other meanings, then day 4 next to day 5 (the table of signals.py)
  S[8] = function () {
    var s = '', w = 480, x = 620, W = 564, u = 9;
    s += t.paper(X, 112, w, 240, 'Two meanings', t.PLUM, { on: 0, now: ['1@two'] }) + t.txt(X + 24, 212, 'Copy', { on: 2, wait: '@copies' }, B) + t.txt(X + 24, 246, 'or: for a complaint', { on: 2, wait: '@complaint' }) + t.txt(X + 24, 296, 'Stop', { on: 3, wait: '@stops' }, B) + t.txt(X + 24, 330, 'or: only too long', { on: 3, wait: '@long' });
    s += t.box(X, 420, w, 'data', 'Wait for several signs', { on: 4, now: ['4@several'], wait: '@wait' });
    s += t.paper(x, 112, W, 420, 'Practice week: share of the answers', t.TEAL, { on: 5, now: ['5@practice'], wait: '@practice' }) + t.pers(t.CAST(0), x + W / 2, 400, 2.3, { on: 0, off: 5 }, { pose: 'phone' }) + t.tag('A user', x + W / 2, 462, { on: 0, off: 5, now: ['2@user', '3@user'] });
    s += t.rect(x + 24, 190, 22, 22, NAVY, { on: 5, wait: '@four' }) + t.txt(x + 56, 209, 'day 4', { on: 5, wait: '@four' }) + t.rect(x + 160, 190, 22, 22, '#B9C5DA', { on: 5, wait: '@shows' }) + t.txt(x + 192, 209, 'day 5, with the fault gone', { on: 5, wait: '@shows' });
    [['New answer', 10, 8, '@people'], ['Ask again', 11, 2, '@again'], ['Copy', 22, 33, '@fewer']].forEach(function (q, i) {
      var y = 246 + i * 96; s += t.txt(x + 24, y + 34, q[0], { on: 5, wait: L(5, '@practice') + 200 }, B) + t.rect(x + 184, y, q[1] * u, 26, NAVY, { on: 6, wait: q[3] }) + t.txt(x + 194 + q[1] * u, y + 21, q[1] + ' %', { on: 6, wait: q[3] }) + t.rect(x + 184, y + 34, q[2] * u, 26, '#B9C5DA', { on: 6, wait: q[3] }) + t.txt(x + 194 + q[2] * u, y + 55, q[2] + ' %', { on: 6, wait: q[3] });
    });
    s += t.tag('Together: much stronger than one sign', x + W / 2, 584, { on: 7, now: ['7@stronger'], wait: '@stronger' });
    return { s: s };
  };

  // step 9: the log line and its trace
  S[9] = function () {
    var s = '', w = 470, x = 714, W = 470;
    s += t.paper(X, 112, w, 270, 'Log of the signs', t.PLUM, { on: 0, now: ['1@logs'] }) + t.row(X, 218, w, 'Stop', 'trace 7c1', { on: 1, now: ['1@trace'], wait: '@sign' }) + t.row(X, 282, w, 'New answer', 'trace 7c1', { on: 1, now: ['1@trace'], wait: L(1, '@sign') + 200 }) + t.row(X, 346, w, 'Copy', 'trace a52', { on: 1, wait: L(1, '@sign') + 400 });
    s += t.right(X + w + 14, x - 14, 246, { on: 2, wait: '@trace' }) + t.paper(x, 112, W, 270, 'Trace 7c1', t.TEAL, { on: 2, now: ['2@record'], wait: '@trace' }) + ['The question', 'The text from the help docs', 'The prompt', 'The answer'].map(function (q, i) { return t.txt(x + 24, 214 + i * 48, (i + 1) + '. ' + q, { on: 2, wait: L(2, '@full') + i * 160 }); }).join('');
    s += t.note(X, 418, 'Example IDs', { on: 1, wait: '@trace' }) + t.card(X, 482, 1088, ['Never trust one signal alone.'], { on: 3, now: ['3@never'], wait: '@never' }, t.RED);
    return { s: s };
  };
})();
KIT.w3.mid({ 1: 20, 4: 20, 7: 40, 8: 15, 9: 35, 6: 15 });
