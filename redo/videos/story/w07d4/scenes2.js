/* Steps 10 to 17: tests for the check, $3 in $30, a right answer that fails, the score that likes copies, block or count, when, dos and don'ts, the whole way.
   The test runs, the two scores and the false alarm are from evals/test_checks.py, evals/reference_scores.py and w07/guard_demo.py. */
(function () {
  var k = KIT, S = k.S, t = k.g, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd;

  // step 10: three tests, then a fault on purpose
  S[10] = function () {
    k.dir = 'bill-app'; var s = '', X = 96, W = 1088, y = function (i) { return 182 + i * 36; };
    s += t.duo(X, 176, 532, 'A check is code', 'It can have a fault too', { on: 1, off: 2, now: ['1@code'], wait: 0 }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@fault' }) + t.duo(652, 176, 532, 'A fault in the check', 'The same wrong result each time', { on: 1, off: 2, now: ['1@wrong'], wait: '@gives' }, RED, t.BAD, { on: 1, off: 2, wait: '@wrong' });
    s += t.ide(X, 106, W, 262, 'evals/test_checks.py', { on: 2, now: ['2@tests'], wait: 0 });
    [[C.k('def') + ' ' + C.f('test_fact') + '():', 2, '@tests', ['2@tests']], ['    ' + C.k('assert') + ' check(must=' + C.s('"$30"') + ', answer=' + C.s('"The fee is $30."') + ')', 3, '@good', ['3@good']], ['    ' + C.k('assert not') + ' check(must=' + C.s('"$30"') + ', answer=' + C.s('"There is no fee."') + ')', 3, '@bad', ['3@bad']], ['    ' + C.k('assert not') + ' check(must=' + C.s('"$3"') + ', answer=' + C.s('"The fee is $30."') + ')', 3, '@difficult', ['3@difficult']]].forEach(function (l, i) { s += t.src(X + 12, y(i) + 10, W - 24, i + 1, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += t.term(X, 382, W, 160, 'Terminal: pytest', { on: 4, now: ['4@tests'], wait: 0 }) + w.typ('ty10', X + 12, 446, W - 24, '$ uv run pytest evals -q', { on: 4, now: [], wait: 0 }, 480, 44) + t.cmd(X + 12, 483, W - 24, '7 passed in 0.22s', { on: 4, now: ['4@second'], wait: '@run' }) + t.cmd(X + 12, 520, W - 24, '<tspan fill="#FFA39A">after a fault on purpose:  1 failed, 6 passed</tspan>', { on: 5, now: ['5@fails'], wait: '@fails' }, 1);
    s += part(label(640, 578, 'A check can be wrong too. So test it'), { on: 1, now: ['1@fault', '5@work'], wait: '@fault' }) + t.note(1184, 618, 'Shortened. The full file is on the page', { on: 2, wait: '@tests' }, 'end');
    return k.typed({ s: s, dy: 4 }, 5);
  };

  // step 11: $3 in $30, as blocks
  S[11] = function () {
    var T = { rx: -10 }, at = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, T, m); }, BF = { d: 46, r: 18, fs: 40 }, UP = { d: 46, r: 18, fs: 40 }, s = '';
    var d = k.d3({ id: 'k11', g: 0, cam: [2400, '50% 34%'], items: [
      { k: 'a', t: 'The late fee is', w: 320, h: 92, c: 'white', f: { d: 46, r: 20, fs: 30 }, at: at(400, 330), path: [[2, 'drop', L(2, '@bot', 0), 700]] },
      { k: 'b', t: '$', w: 88, h: 92, c: 'sky', f: BF, at: at(620, 330), path: [[2, 'drop', L(2, '@thirty', 0), 640], [3, 'hop', L(3, '@sign', 0)]] },
      { k: 'c', t: '3', w: 88, h: 92, c: 'sky', f: BF, at: at(716, 330), path: [[2, 'drop', L(2, '@thirty', -120), 640], [3, 'hop', L(3, '@three', 0)]] },
      { k: 'd', t: '0', w: 88, h: 92, c: 'sky', c2: 'clay', f: BF, at: at(812, 330), path: [[2, 'drop', L(2, '@thirty', -240), 640], [6, 'hop', L(6, '@fails', 100), 760, 0, 1]] },
      { k: 'e', t: '$', w: 88, h: 92, c: 'blue', f: UP, at: at(620, 196, 20), dx: -300, path: [[1, 'slide', L(1, '@looks', 0), 760], [3, 'hop', L(3, '@sign', 0)]] },
      { k: 'f', t: '3', w: 88, h: 92, c: 'blue', f: UP, at: at(716, 196, 20), dx: -300, path: [[1, 'slide', L(1, '@looks', 0), 760], [3, 'hop', L(3, '@three', 0)]] },
      { k: 'g', t: 'No digit', w: 150, h: 92, c: 'violet', f: { d: 46, r: 18, fs: 27 }, at: at(492, 196, 20), dx: -260, path: [[5, 'slide', L(5, '@before', 0), 760]] },
      { k: 'h', t: 'No digit', w: 150, h: 92, c: 'violet', f: { d: 46, r: 18, fs: 27 }, at: at(844, 196, 20), dx: 260, path: [[5, 'slide', L(5, '@after', 0), 760], [6, 'hop', L(6, '@fails', 100)]] }] });
    s += d.s + t.txt(96, 206, 'The check wants', { on: 1, now: [], wait: '@check' }, B) + t.txt(96, 340, 'The bot says', { on: 2, now: [], wait: '@bot' }, B);
    s += t.duo(96, 432, 340, 'A simple search: pass', '$3 is the start of $30', { on: 3, now: ['3@passes', '4@wrong'], wait: '@passes' }, RED, t.BAD, { on: 3, wait: '@starts' }) + t.duo(470, 432, 340, 'With the guard: fail', 'And that is right', { on: 6, now: ['6@fails'], wait: '@fails' }, '#7FA487', t.G, { on: 6, wait: '@right' }) + t.duo(844, 432, 340, 'For money', '$30 = $30.00', { on: 7, now: ['7@amounts'], wait: '@money' }, '#8DA3C4', B, { on: 7, wait: '@amounts' });
    s += part(label(640, 566, 'Guard: no other digit before or after'), { on: 5, now: ['5@guard'], wait: '@guard' });
    return { s: s, dy: 2, go: d.go };
  };

  // step 12: a right answer that fails
  S[12] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 330, X + 684];
    s += k.duoI('message', X, 176, 532, 'The answer of the bot', 'It is right', { on: 1, off: 2, now: ['1@answer'], wait: '@other' }, t.G, { on: 1, off: 2, wait: '@right' }) + k.duoI('source', 652, 176, 532, 'The check', 'It says: fail', { on: 1, off: 2, now: ['1@check'], wait: '@check' }, t.BAD, { on: 1, off: 2, wait: '@fail' });
    s += t.grid(X, 110, W, 54, 96, CC, [['The check wants', { on: 2, wait: 0 }], ['The bot writes', { on: 2, wait: 0 }], ['Repair', { on: 2, wait: '@allow' }]], [
      [['2 days', { on: 2, now: ['2@digit'], wait: '@digit' }, B, 270], ['two days', { on: 2, now: ['2@word'], wait: '@word' }, 0, 300], ['Allow both: 2 days|two days', { on: 2, now: ['2@both'], wait: '@both' }, B, 400]],
      [['$30', { on: 3, now: ['3@amount'], wait: '@thirty' }, B, 270], ['The fee is not $30', { on: 3, now: ['3@not'], wait: '@says' }, 0, 300], ['Look for no, not, never', { on: 4, now: ['4@looks'], wait: '@looks' }, B, 400]],
      [['Friday', { on: 6, now: ['6@friday'], wait: '@friday' }, B, 270], ['the day before the weekend', { on: 6, now: ['6@day'], wait: '@day' }, 0, 332], ['None. Ask a second model', { on: 7, now: ['7@model'], wait: '@model' }, t.BAD, 400]]], { on: 2, wait: 0 });
    s += t.duo(X, 476, 532, 'Finds the usual cases', 'Not all of them', { on: 5, now: ['5@usual'], wait: '@usual' }, '#8DA3C4', 0, { on: 5, wait: '@not' }) + t.duo(652, 476, 532, 'No fixed words?', 'Then code cannot decide', { on: 6, now: ['6@fixed', '7@code'], wait: '@fixed' }, RED, 0, { on: 7, wait: '@code' });
    return { s: s, dy: 12 };
  };

  // step 13: the score that counts shared words
  S[13] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 620, X + 760], bar = function (f, c, b, wd) { return function (y) { return part('<rect x="' + (CC[2]) + '" y="' + (y - 14) + '" width="290" height="28" rx="14" fill="#EEF2F9"/><rect x="' + CC[2] + '" y="' + (y - 14) + '" width="' + 290 * f + '" height="28" rx="14" fill="' + c + '"/>', KP({ on: b, wait: wd })); }; };
    s += k.duoI('message', X, 112, W, 'The good answer', 'The late fee is $30.', { on: 1, now: ['1@good', '3@good'], wait: '@good' }, B, { on: 1, wait: '@good+400' });
    s += t.grid(X, 226, W, 54, 88, CC, [['Another answer', { on: 3, wait: 0 }], ['Score', { on: 3, wait: 0 }], ['Shared words', { on: 3, wait: 0 }]], [
      [['Right, with new words', { on: 4, now: ['4@right'], wait: '@right' }, B, 540], ['0.12', { on: 4, now: ['4@zero'], wait: '@zero' }, B, 110], bar(.12, '#9CC7AE', 4, '@zero')],
      [['Wrong: “The late fee is $300.”', { on: 5, now: ['5@wrong'], wait: '@wrong' }, B, 540], ['0.80', { on: 5, now: ['5@zero'], wait: '@zero' }, t.BAD, 110], bar(.8, '#DDA08F', 5, '@zero')]], { on: 3, now: [], wait: 0 });
    s += part(label(640, 268, 'The score: how many words both answers share'), { on: 2, off: 3, now: ['2@score', '2@share'], wait: '@score' });
    s += t.duo(X, 480, 532, 'A score like this is a hint', 'It likes copies, and not the truth', { on: 6, now: ['6@hint'], wait: '@score' }, RED, 0, { on: 6, wait: '@hint' }) + t.duo(652, 480, 532, 'An important fact', 'Gets its own check', { on: 6, now: ['6@fact'], wait: '@test' }, '#7FA487', 0, { on: 6, wait: '@check' });
    s += t.note(1184, 612, 'ROUGE-1. The best score is 1', { on: 4, wait: '@best' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 14: two places for one check
  S[14] = function () {
    var T = { rx: -11 }, at = function (x) { return Object.assign({ x: x, y: 190, z: 0 }, T); }, s = '', F = { d: 50, r: 18 };
    var d = k.d3({ id: 'k14', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: k.signed('agent', 'Bot', 26), sub: 'Writes the answer', w: 212, h: 104, c: 'sky', f: F, at: at(206), path: [[0]] },
      { k: 'b', t: k.signed('guardrail', 'Guardrail', 26), sub: 'Can block', w: 212, h: 104, c: 'violet', f: F, at: at(494), up: 30, path: [[2, 'drop', L(2, '@guardrail', 0), 760], [3, 'hop', L(3, '@card', 0)]] },
      { k: 'c', t: k.signed('person', 'Customer', 26), sub: 'Reads it', w: 212, h: 104, c: 'white', f: F, at: at(782), path: [[0], [2, 'hop', L(2, '@customer', 0)]] },
      { k: 'd', t: k.signed('test', 'Evaluator', 26), sub: 'Only counts', w: 212, h: 104, c: 'mint', f: F, at: at(1070), up: 30, path: [[5, 'drop', L(5, '@evaluator', 0), 760]] }] });
    s += d.s + t.ar('M324,190 H364', [376, 190], { on: 2, wait: '@before' }) + t.ar('M612,190 H652', [664, 190], { on: 2, wait: '@block' }) + t.ar('M900,190 H940', [952, 190], { on: 5, wait: '@after' }, GREEN);
    s += t.duo(96, 302, 532, 'In front of the customer', 'Fast rules only, for example a card number', { on: 2, now: ['2@before', '3@card'], wait: '@before' }, '#84749B', 0, { on: 3, wait: '@card' }) + t.duo(652, 302, 532, 'After it, or in your tests', 'For example a missing fact', { on: 5, now: ['5@after', '6@fact'], wait: '@after' }, '#7FA487', 0, { on: 6, wait: '@fact' });
    s += t.term(96, 416, 1088, 104, 'Guardrail', { on: 4, now: [], wait: 0 }) + t.cmd(108, 498, 1064, '<tspan fill="#FFA39A">blocked: card-like number 1234567890123   (an order number)</tspan>', { on: 4, now: ['4@alarm', '4@order'], wait: '@alarm' }, 1);
    s += part(label(640, 566, 'Decide for each check: block, or count'), { on: 7, now: ['7@decide'], wait: '@decide' });
    return { s: s, dy: 2, go: d.go };
  };

  // step 15: do you need one
  S[15] = function () {
    var s = '', A = [['Is the rule one clear sentence?', 'No “good”, no “friendly”', 'Yes', 'Use code', 'In your tests, on each change', 2, 2, '@write', '@code', '@no'], ['Must it have a fixed form?', 'For example JSON', 'Yes', 'Use code', 'On each answer', 3, 3, '@json', '@code', '@each'], ['Is it about meaning or tone?', 'Is it polite?', 'Yes', 'Use a second model', 'Check it with people', 4, 4, '@tone', '@model', '@people']]; A.n0 = 2;
    [['A help bot', 'Is the fact there?', '@help'], ['An agent', 'Is the row in the database?', '@agents'], ['A program reads the output', 'Is it real JSON?', '@program']].forEach(function (q, i) { s += t.duo(420, 130 + i * 150, 440, q[0], q[1], { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }, '#8DA3C4'); });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Did it happen only one time?', 'Add a test question first, and then decide', { on: 5, now: ['5@one'], wait: '@one' }, '#8E9F66', 0, { on: 5, wait: '@add' });
    return { s: s, dy: 6 };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: t.dos([
      ['Return a reason with each fail', 'You read many of them', 1, '@reason', '@because'],
      ['Test each check', 'Good, bad and difficult', 2, '@test', '@good'],
      ['Run them on each pull request', 'Fast, and no model', 3, '@pull', '@because']], [
      ['Mix all results into an average', 'It hides the rule that got worse', 4, '@average', '@because'],
      ['Change the bot for a wrong check', 'You repair the wrong thing', 5, '@bot', '@because'],
      ['Write a rule for meaning', 'Code reads only words', 6, '@meaning', '@because']]), dy: 30 };
  };

  // step 17: the whole way, and one thing to do
  S[17] = function () {
    var T = { rx: -11 }, at = function (x) { return Object.assign({ x: x, y: 196, z: 0 }, T); }, s = '', TY = 416, X = 96, F = { d: 50, r: 18 };
    var d = k.d3({ id: 'k17', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'p', t: k.signed('pull-request', 'Pull request', 26), sub: 'A change to the bot', w: 226, h: 104, c: 'sky', f: F, at: at(209), path: [[0], [2, 'hop', L(2, '@pull', 0)]] },
      { k: 'q', t: k.signed('message', '21 answers', 26), sub: 'Test questions', w: 212, h: 104, c: 'white', f: F, at: at(500), up: 30, path: [[2, 'drop', L(2, '@answers', 0), 760]] },
      { k: 'c', t: k.signed('source', 'Checks', 26), sub: 'One for each rule', w: 212, h: 104, c: 'blue', f: F, at: at(784), up: 30, path: [[2, 'drop', L(2, '@checks', 0), 760]] },
      { k: 'r', t: 'Fail', sub: 'With a reason', w: 212, h: 104, c: 'clay', f: F, at: at(1070), up: 30, path: [[3, 'drop', L(3, '@fail', 0), 760]] }] });
    s += d.s + t.ar('M334,196 H370', [382, 196], { on: 2, wait: '@answers' }) + t.ar('M618,196 H654', [666, 196], { on: 2, wait: '@checks' }) + t.ar('M902,196 H940', [952, 196], { on: 3, wait: '@stops' }, RED);
    s += t.txt(960, 300, 'Stops the change', { on: 3, now: [], wait: '@stops' }, t.GREY);
    s += t.paper(X, TY - 70, 1088, 224, 'Your turn: one wrong answer of your bot', NAVY, { on: 4, now: [], wait: 0 });
    [['1. Write its rule', 'In one sentence', 4, '@rule', '@sentence'], ['2. Write the function', 'And three tests', 5, '@function', '@tests'], ['3. Run it over all', 'You find more of them', 6, '@run', '@find']].forEach(function (q, i) { var x = 124 + i * 356; s += part('<rect class="hl" x="' + (x - 12) + '" y="' + (TY + 14) + '" width="346" height="96" rx="9"/>' + text(x, TY + 52, q[0], B), KP({ on: q[2], now: [q[2]], wait: q[3] })) + t.txt(x, TY + 90, q[1], { on: q[2], wait: q[4] }, t.GREY); });
    return { s: s, dy: 14, go: d.go };
  };
})();
