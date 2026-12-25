/* Steps 10 to 18: the next message, the score of a repeat, the votes and the voters, from a signal to a test. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, X = 96, BAD = { s: 'font-weight:650;fill:#8E4636' };
  // the chat of steps 10 and 11: two questions, two answers. b: from which line each bubble is there
  var talk = function (b, now, dx) {
    dx = dx || 0;
    var C = k.chatPlace({ name: 'Mia', app: 'Help chat', x: 236 + dx, y: 112, w: 470, h: 480, nx: 146 + dx, ny: 440 });
    return C.who({ on: 0, now: now[4] || [] }) + C.win({ on: 0 }) + C.q(176, ['When does AutoPay take the money?'], { on: b[0], now: now[0], wait: 0 }) + C.a(236, ['On the due date.'], { on: b[1], now: now[1], wait: 0 })
      + C.q(312, ['When exactly does AutoPay', 'take money from my account?'], { on: b[2], now: now[2], wait: b[2] ? '@asks' : 0 }) + C.a(410, ['2 days before the due date.'], { on: b[3], now: now[3], wait: b[3] ? '@new' : 0 });
  };

  // step 10: two answers, one mark
  S[10] = function () {
    var s = talk([0, 0, 1, 1], [[], ['3@before'], ['1@again'], ['3@after'], ['1@user']], 130), x = 926, w = 258;
    s += t.card(x, 200, w, ['The answer before?'], { on: 3, now: ['3@before'], wait: '@before' }, t.RED) + t.left(x - 12, 850, 230, { on: 3, wait: '@before' }) + t.card(x, 402, w, ['The answer after?'], { on: 3, now: ['3@after'], wait: '@after' }, t.RED) + t.left(x - 12, 850, 432, { on: 3, wait: '@after' });
    s += t.tag('Your guess?', x + w / 2, 330, { on: 2, now: ['2@guess'], wait: '@guess' });
    return { s: s };
  };

  // step 11: the mark, and the score: 5 shared words of 9 (jaccard in feedback/signals.py; words with 1 or 2 letters do not count)
  S[11] = function () {
    var s = talk([0, 0, 0, 0], [[], ['1@before', '2@failed'], ['2@question'], ['3@new'], []]), x = 742, w = 442, W = ['when', 'does', 'autopay', 'take', 'money', 'the', 'exactly', 'from', 'account'], px = x + 24, py = 210;
    s += t.no(488, 259, { on: 1, wait: '@before' }) + t.txt(510, 267, 'bad mark', { on: 1, wait: '@before' }, BAD) + t.txt(262, 488, 'no judgment yet', { on: 3, wait: '@judgment' });
    s += t.paper(x, 112, w, 260, 'Is it a repeat?', t.TEAL, { on: 4, now: ['4@script'], wait: '@script' });
    s += t.card(830, 200, 354, ['The answer before'], { on: 0, off: 4, now: ['1@before'] }, t.RED) + t.left(818, 720, 230, { on: 0, off: 4 }) + t.card(830, 402, 354, ['The answer after'], { on: 0, off: 4, now: ['3@new'] }, t.GREY) + t.left(818, 720, 432, { on: 0, off: 4 });
    W.forEach(function (q, i) { var bw = k.tw(q) + 26; if (px + bw > x + w - 16) { px = x + 24; py += 50; } var sh = i < 5; s += part('<rect x="' + px + '" y="' + (py - 27) + '" width="' + bw + '" height="40" rx="8" fill="' + (sh ? '#DCE5F4' : '#fff') + '" stroke="' + (sh ? '#8DA3C4' : '#C3CAD8') + '" stroke-width="1.4"/>' + text(px + bw / 2, py + 1, q, { a: 'middle' }), KP({ on: 5, wait: L(5, sh ? '@share' : '@different') + i * 60 })); px += bw + 10; });
    s += t.txt(x + 24, 355, '5 shared, 9 different words', { on: 5, wait: '@all' }, B);
    s += t.down(x + w / 2, 384, 424, { on: 6, wait: '@result' }) + t.sheet(x, 434, w, 158, { on: 6, now: ['6@result'], wait: '@result' }) + t.txt(x + 24, 480, '5 / 9 = 0.56', { on: 6, wait: '@result' }, { s: 'font-weight:650;font-size:28px' }) + t.txt(x + 24, 520, 'The line is 0.4', { on: 6, wait: '@zero' }) + t.tag('A repeat', x + 82, 560, { on: 6, now: ['6@repeat'], wait: '@counts' });
    return { s: s };
  };

  // step 12: 0.29 for the late fee (the page), and two messages that judge
  S[12] = function () {
    var s = '', w = 520, x = 664, W = 520;
    s += t.paper(X, 112, w, 230, 'The script', t.PLUM, { on: 0, now: ['1@method'] }) + t.txt(X + 24, 212, 'How much is the late fee?', { on: 2, wait: '@repeat' }) + t.txt(X + 24, 250, 'What late fee do I pay if I am late?', { on: 2, wait: '@late' }) + t.txt(X + 24, 310, '0.29: under the line', { on: 2, wait: '@other' }, B) + t.tag('Missed', X + w - 72, 302, { on: 2, now: ['2@misses'], wait: '@other' });
    s += t.down(X + 120, 354, 396, { on: 3, wait: '@ask' }) + t.box(X, 438, w, 'model', 'A small model says: a repeat', { on: 3, now: ['3@model'], wait: '@small' });
    s += t.paper(x, 112, W, 358, 'Other messages', t.TEAL, { on: 4, now: ['4@messages'], wait: '@messages' }) + t.pers(t.CAST(2), x + W / 2, 390, 2.2, { on: 0, off: 4 }) + t.tag('Same question, other words', x + W / 2, 446, { on: 0, off: 4, now: ['2@words'] }) + t.msg(x + 24, 196, ['This is wrong.'], { on: 5, now: ['5@complaint'], wait: '@complaint' }, { fill: '#DCE5F4' }) + t.txt(x + 24, 278, 'A complaint: the clearest one', { on: 5, wait: '@clearest' }, B) + t.msg(x + 24, 326, ['Can I talk to a real person?'], { on: 6, now: ['6@person'], wait: '@person' }, { fill: '#DCE5F4' }) + t.txt(x + 24, 408, 'The bot failed', { on: 6, wait: '@failed' }, B);
    s += t.card(X, 540, 1088, ['Charge the next message to the answer before it.'], { on: 7, now: ['7@charge'], wait: '@charge' });
    return { s: s };
  };

  // step 13: the rate for each day, 4 to 7 (the table of signals.py), and the new page
  S[13] = function () {
    var s = '', y0 = 520, H = 320, x = 730, w = 454;
    s += t.txt(X, 146, 'Thumbs up, share of the votes', { on: 0 }, B) + part('<path d="M' + X + ',' + y0 + ' H620" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 0 }));
    [[4, 31, 0], [5, 75, 0], [6, 100, 1], [7, 91, 1]].forEach(function (q, i) { var bx = X + 24 + i * 128, h = H * q[1] / 100, w8 = i > 1 ? L(1, '@jumps') + (i - 2) * 500 : 0; s += (i > 1 ? '' : '') + t.rect(bx, y0 - h, 88, h, i === 2 ? NAVY : '#B9C5DA', { on: q[2], wait: w8 }) + t.txt(bx + 44, y0 - h - 12, q[1] + ' %', { on: q[2], wait: w8 }, { a: 'middle', s: t.bold }) + t.txt(bx + 44, y0 + 34, 'Day ' + q[0], { on: 0 }, { a: 'middle' }); });
    s += t.tag('Better now?', x + 80, 136, { on: 2, now: ['2@better'], wait: '@better' }) + t.txt(x + 170, 144, 'No', { on: 3, wait: 0 }, BAD);
    s += t.paper(x, 180, w, 262, 'The page', t.PLUM, { on: 4, now: ['4@page'], wait: '@page' }) + t.pers(t.CAST(0), x + w / 2, 400, 2.1, { on: 0, off: 4 }, { pose: 'phone' }) + t.txt(x + w - 24, 222, 'new from day 6', { on: 4, wait: '@page' }, { a: 'end', s: t.bold }) + t.box(x + 24, 292, 180, '', '1. Copy', { on: 5, now: ['5@copies'], wait: '@copies' }) + t.right(x + 212, x + 240, 292, { on: 5, wait: '@copies' }) + t.box(x + 248, 292, 182, '', '', { on: 5, now: ['5@thumbs'], wait: '@thumbs' }) + part(text(x + 266, 300, '2.', B) + t.thumb(x + 320, 291, 1, 1.3) + t.thumb(x + 370, 291, 0, 1.3), KP({ on: 5, wait: '@thumbs' })) + t.txt(x + 24, 376, 'No copy: no thumbs', { on: 5, wait: '@only' }) + t.txt(x + 24, 412, 'Only pleased users can vote', { on: 6, wait: '@pleased' }, B);
    s += t.box(x, 532, w, 'model', 'The bot is the same', { on: 7, now: ['7@same'], wait: '@same' });
    return { s: s };
  };

  // step 14: 20 % of all, 45 % of the answers with a vote (feedback/bias_check.py)
  S[14] = function () {
    var s = '', u = 6.4, x = 400, bar = function (y, a, n, on, wt) { return t.txt(X, y + 32, a, { on: 0 }, B) + t.rect(x, y, 100 * u, 48, '#E4E8F0', { on: 0 }) + t.rect(x, y, n * u, 48, t.RED, { on: on, wait: wt }) + t.txt(x + n * u + 14, y + 32, n + ' % bad', { on: on, wait: wt }, B); };
    s += bar(118, 'All answers', 20, 2, '@twenty') + bar(192, 'Answers with a vote', 45, 3, '@forty') + t.ltag('Upset users click more', x, 280, { on: 4, now: ['4@upset'], wait: '@upset' });
    s += t.sheet(X, 330, 524, 210, { on: 6, now: ['6@friendly', '8@hear'], wait: '@long' }) + t.sheet(660, 330, 524, 210, { on: 6, now: ['6@correct'], wait: '@beat' }) + [0, 1, 2, 3, 4, 5].map(function (i) { return t.pers(t.CAST(i), X + 130 + i * 166, 490, 1.55, { on: 0, off: 6, now: i % 2 ? ['4@upset'] : [] }) + (i % 2 ? part(t.thumb(X + 188 + i * 166, 384, 0, 1.5), KP({ on: 4, off: 6, wait: '@click' })) : ''); }).join('');
    s += t.txt(X + 26, 372, 'Long, sure and friendly', { on: 6, wait: '@long' }, B) + t.msg(X + 26, 394, ['Good news! You pay no late fee.'], { on: 8, now: ['8@late'], wait: '@hear' }) + part(t.thumb(X + 48, 500, 1, 1.5, '#DCE5F4'), KP({ on: 6, wait: '@beat' })) + t.no(X + 110, 500, { on: 8, wait: '@false' }) + t.txt(X + 134, 508, 'false', { on: 8, wait: '@false' }, BAD);
    s += t.txt(686, 372, 'Correct', { on: 6, wait: '@correct' }, B) + t.msg(686, 394, ['The late fee is $30.'], { on: 8, wait: L(8, '@fee') }) + t.ok(700, 500, { on: 6, wait: '@correct' }) + t.txt(728, 508, 'true, but fewer thumbs', { on: 6, wait: L(6, '@correct') + 300 });
    s += t.ltag('People also vote for style', X, 590, { on: 5, now: ['5@style'], wait: '@style' }) + t.ltag('The worst trap for a bill bot', 660, 590, { on: 7, now: ['7@trap'], wait: '@worst' });
    return { s: s };
  };

  // step 15: two goals, the voters, two versions
  S[15] = function () {
    var s = '', x = 664;
    s += t.box(X, 160, 460, '', 'Goal: more thumbs', { on: 0, now: ['1@thumbs'] }) + t.no(X + 494, 160, { on: 1, wait: '@not' }) + t.down(X + 230, 204, 250, { on: 2, wait: '@get' }) + t.box(X, 292, 460, '', 'Answers that please people', { on: 2, now: ['2@please'], wait: '@please' }) + t.dash(X, 348, 460, 64, 'Not: answers that are right', { on: 2, wait: '@not' });
    s += t.txt(x, 146, 'All users', { on: 0 }, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var px = x + 40 + (i % 6) * 88, py = 262 + Math.floor(i / 6) * 124; return (i === 4 ? part('<ellipse cx="' + px + '" cy="' + py + '" rx="36" ry="15" fill="#C5D2E8"/>' + t.thumb(px + 36, py - 74, 1, 1.1, '#DCE5F4'), KP({ on: 3, wait: '@voters' })) : '') + t.pers(t.CAST(i * 2 + (i > 5 ? 1 : 0)), px, py, 1, { on: 0 }); }).join('') + t.tag('The votes describe the voters', x + 250, 432, { on: 3, now: ['3@describe'], wait: '@voters' });
    s += t.box(X, 548, 330, '', 'Page, version 1', { on: 4, now: ['4@version'], wait: '@one' }) + t.box(X + 390, 548, 330, '', 'Page, version 2', { on: 4, wait: L(4, '@one') + 300 }) + part('<path d="M' + (X + 360) + ',508 V588" stroke="' + t.RED + '" stroke-width="2.4" stroke-dasharray="7 6"/>', KP({ on: 4, wait: '@only' })) + t.txt(X + 750, 556, 'Do not mix the rates', { on: 4, wait: '@version' }, B);
    return { s: s };
  };

  // step 16: four signals, one trace (the worst turn of the practice week)
  S[16] = function () {
    var s = '', x = 560, w = 624;
    s += t.ltag('It tells you where to read', X, 136, { on: 2, now: ['2@read'], wait: '@where' });
    s += t.paper(x, 112, w, 390, 'The trace of one answer', t.TEAL, { on: 0, now: ['3@answer', '5@trace'] });
    [['Thumbs down', '@thumbs'], ['Stop', '@stop'], ['New try', '@new'], ['Repeat', '@repeat']].forEach(function (q, i) { var y = 212 + i * 82; s += t.box(X, y, 290, '', q[0], { on: 0, now: ['4' + q[1]] }) + t.right(X + 304, x - 14, y, { on: 4, wait: q[1] }); });
    s += t.txt(x + 26, 214, 'Question', { on: 0 }, B) + t.txt(x + 26, 248, 'When does AutoPay take the money?', { on: 0 });
    s += part('<rect class="hl" x="' + (x + 12) + '" y="274" width="' + (w - 24) + '" height="84" rx="8"/>', KP({ on: 6, now: ['6@said'] })) + t.txt(x + 26, 306, 'The bot said', { on: 6, wait: '@bot' }, B) + t.txt(x + 26, 340, 'AutoPay runs on the due date.', { on: 6, wait: '@autopay' }) + t.no(x + w - 44, 324, { on: 7, wait: '@two' });
    s += part('<rect class="hl" x="' + (x + 12) + '" y="376" width="' + (w - 24) + '" height="84" rx="8"/>', KP({ on: 7, now: ['7@help'] })) + t.txt(x + 26, 408, 'The help text says', { on: 7, wait: '@help' }, B) + t.txt(x + 26, 442, '2 days before the due date.', { on: 7, wait: '@two' }) + t.ok(x + w - 44, 426, { on: 7, wait: '@before' });
    return { s: s };
  };

  // step 17: the test, the list of traces
  S[17] = function () {
    var s = '', w = 520, x = 664;
    s += t.paper(X, 112, w, 250, 'New test case', t.TEAL, { on: 0, now: ['1@test'] }) + t.txt(X + 24, 212, 'When does AutoPay take the money?', { on: 0 }) + t.txt(X + 24, 262, 'The answer must say:', { on: 1, wait: '@right' }) + t.txt(X + 24, 298, '2 days before', { on: 1, wait: '@fact' }, B) + t.ok(X + w - 44, 154, { on: 2, wait: '@gone' }) + t.txt(X + w - 70, 162, 'fault gone', { on: 2, wait: '@gone' }, { a: 'end' }) + t.note(X + 24, 342, 'It runs after each change of the bot', { on: 2, wait: '@changes' });
    s += t.paper(x, 112, w, 250, 'Traces to read', t.PLUM, { on: 3, now: ['3@traces'], wait: '@read' }) + t.pers(t.CAST(4), x + w / 2, 322, 1.7, { on: 0, off: 3, now: ['2@somebody'] }) + t.tag('A teammate changes the bot', x + w / 2, 366, { on: 2, off: 3, now: ['2@changes'], wait: '@somebody' }) + t.row(x, 218, w, '1. The worst ones', 'many signs', { on: 3, now: ['3@worst'], wait: '@worst' }) + t.row(x, 282, w, '2. A few random ones', 'no vote', { on: 4, now: ['4@random'], wait: '@random' }) + t.note(x + 24, 336, 'Voters are not typical', { on: 4, wait: '@typical' });
    s += t.box(X, 450, 260, 'chat', 'Feedback', { on: 0, now: ['5@feedback'] }) + t.right(X + 272, X + 330, 450, { on: 5, wait: '@picks' }) + t.box(X + 346, 450, 742, '', 'picks the traces that you read', { on: 5, wait: '@picks' });
    s += t.box(X, 550, 260, 'code', 'The tests', { on: 0, now: ['6@tests'] }) + t.right(X + 272, X + 330, 550, { on: 6, wait: '@judge' }) + t.box(X + 346, 550, 742, '', 'judge the bot', { on: 6, wait: '@judge' });
    return { s: s };
  };

  // step 18: the rules and the lab
  S[18] = function () {
    var s = '', w = 700, x = 836, W = 348, R = function (i, a, on, now, wt) { return t.row(X, 212 + i * 68, w, a, '', { on: on, now: now, wait: wt }); };
    s += t.paper(X, 112, w, 420, 'How do you find the bad answers?', t.TEAL, { on: 0, now: ['1@find'] }) + R(0, '1. Read what people do, and open the trace', 2, ['2@read'], '@read') + R(1, '2. Ask for one tap, after the answer', 3, ['3@tap'], '@ask') + R(2, '3. Wait for several signs together', 4, ['4@signs'], '@wait') + R(3, '4. Charge a repeat to the answer before it', 5, ['5@repeat'], '@charge') + R(4, '5. Thumbs are not your score', 6, ['6@thumbs'], '@not');
    s += t.pers('Mia', x + 60, 262, 1.7, { on: 0 }, { pose: 'phone' }) + part(t.thumb(x + 200, 200, 1, 2.4) + t.thumb(x + 280, 200, 0, 2.4), KP({ on: 1, wait: '@votes' })) + t.txt(x + 240, 262, 'no tap', { on: 1, wait: '@nobody' }, { a: 'middle', s: BAD.s });
    s += t.paper(x, 332, W, 200, 'The lab on the page', t.PLUM, { on: 7, now: ['7@lab'], wait: '@lab' }) + t.txt(x + 24, 438, '1. What broke on day 3?', { on: 8, wait: '@find' }) + t.txt(x + 24, 486, '2. Write two tests', { on: 8, wait: '@write' });
    return { s: s };
  };
})();
KIT.w3.mid({ 11: 15, 12: 15, 13: 30, 14: 15, 15: 25, 16: 50, 17: 25, 18: 40, 10: 15 });
