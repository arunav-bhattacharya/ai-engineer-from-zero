/* Steps 10 to 17: out loud, STAR, the patterns, the last sheet. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, ZO = k.CAST.Zoe;
  var wave = function (x, y, n, c) { return Array.from({ length: n }, function (_, i) { var H = 10 + 34 * Math.abs(Math.sin(i * 1.3) * Math.cos(i * .37)); return '<rect x="' + (x + i * 11) + '" y="' + (y - H / 2) + '" width="5" height="' + H + '" rx="2.5" fill="' + c + '"/>'; }).join(''); };

  S[10] = function () {
    var s = '';
    s += t.person(ZO, 160, 330, 2.1, { on: 0, now: ['1@she'] }, { pose: 'phone' }, 'Zoe') + t.paper(256, 104, 420, 110, 'The line on paper', C.grey, { on: 2, now: ['2@paper'], wait: '@line' }) + t.bar(280, 180, 210, 14, C.blue, { on: 2, wait: '@paper' });
    s += t.paper(256, 240, 420, 194, 'The line when she speaks', C.plum, { on: 0, now: ['1@loud', '1@records', '2@longer'] }) + part(wave(282, 344, 32, C.plum), KP({ on: 1, wait: '@says' })) + t.tag('um', 430, 402, { on: 2, now: ['2@filler'], wait: '@filler' }) + t.tag('like', 560, 402, { on: 2, now: ['2@filler'], wait: '@words' });
    s += t.ar('M688,320 H746', [758, 320], { on: 3, wait: '@script' }) + t.paper(772, 104, 412, 330, 'The text', NAVY, { on: 3, now: ['3@script', '3@text'], wait: '@script' }) + t.row(772, 210, 412, 'Words', '156', { on: 3, now: [], wait: '@text' }) + t.row(772, 264, 412, 'Filler words', '13', { on: 3, now: ['3@counts'], wait: '@counts' }) + t.row(772, 318, 412, '"I"', '4 times', { on: 3, wait: '@counts' }) + t.row(772, 372, 412, '"we"', '7 times', { on: 3, wait: '@counts' }) + t.note(772, 464, 'fillers.py on the sample of the page', { on: 3, wait: '@counts' });
    s += t.card(96, 500, 500, ['The count is a minimum', 'the speech model leaves out "um"'], { on: 4, now: ['4@minimum'], wait: '@count' }, C.red) + t.card(640, 500, 544, ['One honest line for each probe', 'say it out loud'], { on: 5, now: ['5@honest', '5@loud'], wait: '@prepare' }, GREEN);
    return { s: s };
  };

  S[11] = function () {
    var s = '', X = 270, V = 914;
    s += t.person(ZO, 164, 360, 2.2, { on: 0, now: [1, '4@she'] }, { pose: 'stand' }, 'Zoe') + t.paper(X, 104, V, 480, 'A story from her job, in four parts', NAVY, { on: 2, now: ['1@story', '2@form'], wait: 0 });
    [['S', 'Situation', 'where it was, in two sentences', 3, '@situation', C.blue], ['T', 'Task', 'what she was responsible for', 4, '@task', C.teal], ['A', 'Action', 'what she did', 5, '@action', C.olive], ['R', 'Result', 'what she measured or learned', 6, '@result', C.plum]].forEach(function (q, i) {
      var y = 232 + i * 96; s += part('<rect class="hl" x="' + (X + 16) + '" y="' + (y - 50) + '" width="' + (V - 32) + '" height="80" rx="12"/>' + k.text(X + 124, y, q[1], B) + k.text(X + 290, y, q[2]), KP({ on: q[3], now: [q[3]], wait: q[4] })) + part('<rect class="hl" x="' + (X + 28) + '" y="' + (y - 44) + '" width="72" height="68" rx="14"/><rect x="' + (X + 34) + '" y="' + (y - 38) + '" width="60" height="56" rx="10" fill="' + q[5] + '"/>' + k.text(X + 64, y + 2, q[0], { a: 'middle', s: 'font-size:34px;font-weight:700;fill:#fff' }), KP({ on: q[3], now: ['7@star'], wait: q[4] }));
    });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 664, V = 520;
    s += t.paper(96, 104, 520, 400, 'The story with "we"', C.red, { on: 0, now: ['2@people'] }) + t.txt(120, 210, 'We built the dashboard.', { on: 0, now: ['2@we'] }) + t.txt(120, 252, 'We designed the retries.', { on: 0, now: ['2@we'] });
    [t.MATE, ZO, t.ASK].forEach(function (q, i) { s += t.person(q, 196 + i * 160, 440, 1.7, { on: 0, now: [] }, { pose: 'stand' }); });
    s += t.tag('Who did the work?', 356, 540, { on: 2, now: ['2@nobody'], wait: '@nobody' });
    s += t.paper(X, 104, V, 400, 'The story with I', GREEN, { on: 3, now: ['3@zoe'], wait: 0 }) + t.person(ZO, X + 130, 340, 1.8, { on: 3, now: ['3@zoe', '5@designed'], wait: 0 }, { pose: 'stand' }, 'Zoe: "I"') + t.person(t.MATE, X + 390, 340, 1.8, { on: 3, now: ['3@credit', '4@teammate'], wait: '@credit' }, { pose: 'stand' }, 'Her teammate');
    s += t.txt(X + 130, 438, 'the rules', { on: 5, wait: '@rules' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(X + 130, 470, 'for the retries', { on: 5, now: ['5@retries'], wait: '@rules' }, { a: 'middle' }) + t.txt(X + 390, 438, 'built', { on: 4, wait: '@built' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(X + 390, 470, 'the dashboard', { on: 4, now: ['4@dashboard'], wait: '@built' }, { a: 'middle' });
    s += t.tag('Each part has its person', X + 260, 540, { on: 5, now: ['5@designed'], wait: '@rules' });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 270;
    s += t.person(ZO, 164, 330, 2.2, { on: 0, now: ['2@she'] }, { pose: 'stand' }, 'Zoe') + t.paper(X, 104, 914, 200, 'The result', C.plum, { on: 0, now: ['1@result'] }) + t.txt(X + 24, 208, '"Failed retries went down by about half."', { on: 1, now: ['1@number'], wait: '@number' }, B) + t.srow(X - 12, 262, 926, 'ok', 'How she knows it: the count of the team, before and after', { on: 2, now: ['2@knows'], wait: '@how' }) + t.note(X, 334, 'An invented example', { on: 1, wait: '@number' });
    s += t.card(X, 370, 440, ['Story 1', 'something that she built'], { on: 3, now: ['3@two'], wait: '@two' }, C.blue) + t.card(X + 474, 370, 440, ['Story 2', 'she disagrees, and handles it well'], { on: 3, now: ['4@disagree'], wait: '@stories' }, C.olive);
    s += t.srow(X - 12, 552, 440, 'ok', 'Say "I" for your own part', { on: 5, now: ['5@say'], wait: '@say' }) + t.srow(X + 462, 552, 440, 'ok', 'Finish with a result', { on: 5, now: ['5@result'], wait: '@finish' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 716, V = 468;
    s += t.talk({ on: 0, now: ['1@interviewer', 2] }, { on: 0, now: ['3@subject'] }) + t.card(X, 104, V, ['The interviewer', 'How do payments work there?'], { on: 2, now: [2], wait: 0 }, C.teal) + t.tag('Her strongest subject', X + 130, 238, { on: 3, now: ['3@subject'], wait: '@strongest' }) + t.tag('A risk', X + 318, 238, { on: 3, now: ['3@risk'], wait: '@risk' });
    s += t.paper(X, 274, V, 230, 'Not hers to share', C.red, { on: 3, now: ['4@hers'], wait: '@risk' });
    [['Names of internal systems', '@names'], ['Real volumes', '@real'], ['Incidents', '@incidents']].forEach(function (q, i) { s += t.srow(X, 372 + i * 50, V, 'bad', q[0], { on: 4, now: ['4' + q[1]], wait: q[1] }); });
    s += t.card(X, 530, V, ['Is it public?', 'If not, it stays private'], { on: 5, now: ['5@private'], wait: '@if' }, NAVY);
    return { s: s };
  };

  S[15] = function () {
    var s = '', W = 344, X = [96, 468, 840], key = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="none" stroke="#5E9698" stroke-width="4"/><path d="M' + (x + 9) + ',' + y + ' h24 v9 M' + (x + 24) + ',' + y + ' v7" fill="none" stroke="#5E9698" stroke-width="4" stroke-linecap="round"/>'; };
    s += t.tag('A pattern is safe to share', 640, 128, { on: 0, now: ['1@safe'] });
    s += t.paper(X[0], 166, W, 330, 'A key for each payment', C.teal, { on: 2, now: ['2@key'], wait: 0 }) + t.txt(X[0] + 24, 276, 'First try', { on: 2, wait: '@says' }, B) + t.txt(X[0] + 24, 336, 'Retry', { on: 2, now: ['2@retry'], wait: '@retry' }, B) + part(key(X[0] + 160, 268), KP({ on: 2, wait: '@key' })) + part(key(X[0] + 160, 328), KP({ on: 2, wait: '@key' })) + t.txt(X[0] + 216, 276, 'k-17', { on: 2, wait: '@key' }) + t.txt(X[0] + 216, 336, 'k-17', { on: 2, wait: '@key' }) + t.srow(X[0], 440, W, 'ok', 'One payment, not two', { on: 2, now: ['2@never'], wait: '@never' });
    s += t.paper(X[1], 166, W, 330, 'A flow that continues', C.olive, { on: 3, now: ['3@flows'], wait: 0 }) + [0, 1, 2, 3].map(function (i) { return part('<rect x="' + (X[1] + 24 + i * 78) + '" y="262" width="60" height="50" rx="8" fill="' + (i < 2 ? C.olive : '#B9C1D0') + '"/>' + k.text(X[1] + 54 + i * 78, 295, String(i + 1), { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: 3, wait: '@flows' })); }).join('') + part('<path d="M' + (X[1] + 171) + ',246 V328" stroke="#C07F6E" stroke-width="3" stroke-dasharray="7 6"/>', KP({ on: 3, wait: '@crash' })) + t.txt(X[1] + 171, 358, 'crash', { on: 3, now: ['3@crash'], wait: '@crash' }, { a: 'middle', s: 'font-weight:650;fill:#8C3B2B' }) + t.srow(X[1], 440, W, 'ok', 'It goes on at step 3', { on: 3, now: ['3@continue'], wait: '@continue' });
    s += t.paper(X[2], 166, W, 330, 'A log with no card', C.plum, { on: 4, now: ['4@card'], wait: 0 }) + t.txt(X[2] + 24, 276, 'Pay with card', { on: 4, wait: '@card' }) + part('<rect x="' + (X[2] + 24) + '" y="306" width="296" height="48" rx="8" fill="#EEF1F6"/>' + k.mono(X[2] + 40, 338, '**** **** ****'), KP({ on: 4, now: ['4@numbers'], wait: '@numbers' })) + t.srow(X[2], 440, W, 'ok', 'No number in the logs', { on: 4, now: ['4@logs'], wait: '@logs' });
    s += t.note(96, 530, 'Example keys and steps', { on: 2, wait: '@key' });
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 700, V = 484;
    s += t.paper(96, 104, 484, 340, 'At work: the pattern', C.teal, { on: 0, now: ['1@bridge'] }) + t.paper(X, 104, V, 340, 'In the helper', NAVY, { on: 0, now: ['1@project', '2@helper'] });
    [['A retry carries a key', 'The payment step, with a key'], ['A flow continues after a crash', 'execute() is safe to run again'], ['No card number in the logs', 'mask_cards() hides the number']].forEach(function (q, i) { var y = 224 + i * 78; s += t.txt(120, y, q[0], { on: 0, now: [] }) + t.ar('M592,' + (y - 8) + ' H672', [684, y - 8], { on: 1, wait: '@bridge' }) + t.srow(X - 12, y, V + 24, 'ok', q[1], { on: 2, now: ['2@same'], wait: '@same' }); });
    s += t.tag('She can show this code', X + V / 2, 480, { on: 2, now: ['2@show'], wait: '@show' }) + t.card(96, 530, 484, ['Share', 'the pattern'], { on: 3, now: ['3@pattern'], wait: '@share' }, GREEN) + t.card(X, 530, V, ['Keep private', 'the system'], { on: 3, now: ['3@system'], wait: '@keep' }, C.red);
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 270, V = 914;
    s += t.person(ZO, 164, 340, 2.3, { on: 0, now: ['1@zoe', '2@she'] }, { pose: 'stand' }, 'Zoe') + t.clock(1130, 144, 26, .98, { on: 0, now: ['1@minutes'] }) + t.paper(X, 104, 800, 380, 'What Zoe says in two minutes', NAVY, { on: 0, now: [1] });
    [['The problem', 'first of all', 2, '@problem', 3], ['One decision', 'and why', 2, '@decision', 0], ['One failure', 'and the test that catches it', 2, '@failure', 0], ['Her numbers', 'each one from a file', 2, '@numbers', 4], ['One honest line', 'for each hard question', 5, '@honest', 5]].forEach(function (q, i) { var y = 214 + i * 56; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="776" height="48" rx="9"/>' + k.text(X + 78, y, q[0], B) + k.text(X + 330, y, q[1]), KP({ on: q[2], now: [q[2] + q[3]].concat(q[4] ? [q[4]] : []), wait: q[3] })) + t.num(X + 44, y - 8, i + 1, { on: q[2], now: [], wait: q[3] }, i ? C.blue : NAVY); });
    s += t.tag('"I" for your own work', 460, 520, { on: 6, off: 7, now: ['6@say'], wait: '@say' }) + t.tag('Only patterns from your employer', 830, 520, { on: 6, off: 7, now: ['6@patterns'], wait: '@share' });
    s += t.card(96, 520, 330, ['Write', 'your first sentences'], { on: 7, now: ['7@write'], wait: '@write' }, C.blue) + t.card(475, 520, 330, ['Record', 'your story'], { on: 8, now: ['8@record'], wait: '@record' }, NAVY) + t.card(854, 520, 330, ['Listen', 'one time'], { on: 8, now: ['8@listen'], wait: '@listen' }, C.teal) + t.ar('M436,568 H457', [467, 568], { on: 8, wait: '@record' }) + t.ar('M815,568 H836', [846, 568], { on: 8, wait: '@listen' });
    return { s: s };
  };
})();
