/* Steps 10 to 16: no winner, the seal and the pull request, the canary, back and repair, when, dos and don'ts, which twenty.
   Real runs of labs/promptlab: v4 19, v5 16, holdout 19 and 13, canary 1 and 4 of 6, $0.584 for two rounds. The repaired version (v2 with no "refund" example): canary 6 of 6, choice set 19. */
(function () {
  var k = KIT, S = k.S, t = k.g, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, T = { rx: -11 }, ZO = k.CAST.Zoe;
  var at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); };

  // step 10: the second round
  S[10] = function () {
    var X = 96, W = 1088, s = t.paper(X, 106, W, 220, 'Round 2, on the choice set', NAVY, { on: 1, now: ['1@round'], wait: 0 }) + k.bar20(X, 184, W, 19, '#8CC7A4', 'v2: with examples', 1, '@examples', ['1@best']) + k.bar20(X, 232, W, 19, '#A9C0E6', 'v4: a friendlier tone', 2, '@tone', ['2@tone', '2@same']) + k.bar20(X, 280, W, 16, '#DDA08F', 'v5: one line less', 3, '@score', ['3@score']);
    s += t.ide(X, 346, W, 112, 'v5: the line that Zoe takes out', { on: 3, now: ['3@line'], wait: '@takes' }) + t.src(X + 12, 430, W - 24, '-', 'When you are not sure, answer other.', { on: 3, now: ['3@other'], wait: '@when' }, 'del');
    s += t.duo(X, 480, 532, 'Nothing wins: v2 stays', 'The holdout stays closed', { on: 4, now: ['4@stays', '4@holdout'], wait: '@nothing' }, '#7FA487', 0, { on: 4, wait: '@holdout' }) + t.duo(652, 480, 532, 'Zoe writes it down', 'Nobody tries the same ideas again', { on: 5, now: ['5@writes'], wait: '@writes' }, '#8DA3C4', 0, { on: 5, wait: '@next' });
    return { s: s, dy: 0 };
  };

  // step 11: the seal, then the pull request
  S[11] = function () {
    var X = 96, s = '', d = k.d3({ id: 'k11', P: { x: 300, y: 232, rx: -8, ry: 13 }, W: 400, H: 260, g: { d: 70 }, title: 'Holdout', cam: [2500, '40% 40%'], items: [{ k: 'l', t: 'Sealed', w: 330, h: 150, c: 'blue', f: { d: 44, r: 18, fs: 34 }, x: 0, y: 22, z: -12, path: [[0], [1, 'out', L(1, '@opens', 0)]] }, { k: 'n', t: 'v2: 19 of 20', w: 330, h: 70, c: 'mint', f: { d: 36, r: 14, fs: 29 }, x: 0, y: -20, z: -12, up: 120, path: [[2, 'drop', L(2, '@nineteen', 0), 700]] }, { k: 'o', t: 'Old: 13 of 20', w: 330, h: 70, c: 'slate', f: { d: 36, r: 14, fs: 29 }, x: 0, y: 64, z: -12, up: 120, path: [[2, 'drop', L(2, '@thirteen', 0), 700]] }] });
    s += d.s + t.paper(560, 106, 624, 292, 'Pull request: short examples in triage.txt', NAVY, { on: 3, now: ['3@pull'], wait: 0 });
    [['The change', 'One example for each queue', '@change'], ['Repair set', '13 → 19 of 20', '@scores'], ['Choice set', '13 → 19 of 20', '@scores+200'], ['Holdout', '13 → 19 of 20', '@scores+400'], ['Cost', '$0.32', '@cost']].forEach(function (q, i) { s += t.row(560, 202 + i * 44, 624, q[0], q[1], { on: 3, now: ['3' + q[2].split('+')[0]], wait: q[2] }); });
    s += t.duo(560, 418, 624, 'A teammate says yes', 'Only then, the new prompt goes live', { on: 4, now: ['4@teammate', '4@live'], wait: '@teammate' }, '#7FA487', t.G, { on: 4, wait: '@live' }) + t.duo(X, 418, 436, 'The old version stays ready', 'No test knows each case', { on: 5, now: ['5@old', '5@fail'], wait: '@old' }, '#8DA3C4', 0, { on: 5, wait: '@fail' });
    return { s: s, dy: 18, go: d.go };
  };

  // step 12: six fresh messages about refunds
  S[12] = function () {
    var F = { d: 34, r: 14, fs: 24 }, s = '', M = ['refund the late fee', 'refund of the penalty', 'refund my late charge', 'refund for the overdue fee', 'refund, added in error', 'I was overcharged'];
    var d = k.d3({ id: 'k12', g: 0, cam: [2500, '50% 32%'], items: M.map(function (q, i) { return { k: 'm' + i, t: q, w: 344, h: 58, c: 'white', c2: i < 5 ? 'clay' : 'mint', f: F, at: at(268 + (i % 3) * 372, 146 + Math.floor(i / 3) * 76), up: 110, path: [[1, 'drop', L(1, '@begin', 0) + i * 130, 640], i < 5 ? [2, 'hop', L(2, '@wrong', -300) + i * 90, 700, 0, 1] : [4, 'hop', L(4, '@one', 0), 700, 0, 1]] }; }) });
    s += d.s + t.duo(96, 282, 532, 'The example: refund → dispute', 'But these are for the fee team', { on: 2, now: ['2@example', '2@refund'], wait: '@example' }, RED, 0, { on: 2, wait: '@wrong' }) + t.duo(652, 282, 532, 'Canary', 'A small check after the release', { on: 3, now: ['3@check', '5@canary'], wait: '@small' }, '#B59A6A', 0, { on: 3, wait: '@check' });
    s += t.paper(96, 392, 1088, 176, 'Right answers, 6 fresh messages', NAVY, { on: 3, now: [], wait: '@six' });
    [['The new prompt', 1, '#DDA08F', '@one'], ['The old prompt', 4, '#A9C0E6', '@four']].forEach(function (q, i) { var y = 472 + i * 48; s += part('<rect class="hl" x="108" y="' + (y - 9) + '" width="1064" height="48" rx="9"/>' + text(124, y + 23, q[0], B) + '<rect x="426" y="' + y + '" width="588" height="30" rx="15" fill="#EEF2F9"/><rect x="426" y="' + y + '" width="' + 98 * q[1] + '" height="30" rx="15" fill="' + q[2] + '"/>' + text(1156, y + 23, q[1] + ' of 6', { a: 'end', s: 'font-weight:650' }), KP({ on: 4, now: ['4' + q[3]], wait: q[3] })); });
    s += t.note(1184, 600, 'The messages are shortened', { on: 1, wait: '@begin' }, 'end');
    return { s: s, dy: 0, go: d.go };
  };

  // step 13: back, then the same way again
  S[13] = function () {
    var F = { d: 50, r: 18, fs: 27 }, s = '';
    var d = k.d3({ id: 'k13', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'a', t: 'New prompt', sub: 'Live', w: 260, h: 104, c: 'clay', f: F, at: at(226, 180), path: [[0], [2, 'out', L(2, '@switches', 0)]] },
      { k: 'b', t: 'Old prompt', sub: 'Live again', w: 260, h: 104, c: 'mint', f: F, at: at(226, 180), up: 130, path: [[2, 'drop', L(2, '@old', 0), 740]] },
      { k: 'c', t: 'Repair', sub: '+ 6 messages', w: 220, h: 104, c: 'sand', f: F, at: at(560, 180), up: 130, path: [[3, 'drop', L(3, '@six', 0), 740]] },
      { k: 'd', t: 'Choose', sub: 'New messages', w: 220, h: 104, c: 'sky', f: F, at: at(816, 180), up: 130, path: [[4, 'drop', L(4, '@way', -300), 740], [6, 'hop', L(6, '@other', 0)]] },
      { k: 'e', t: 'Sealed test', sub: 'One time', w: 220, h: 104, c: 'blue', f: F, at: at(1072, 180), up: 130, path: [[4, 'drop', L(4, '@again', 0), 740]] }] });
    s += d.s + t.ar('M676,180 H686', [698, 180], { on: 4, wait: '@way' }) + t.ar('M932,180 H942', [954, 180], { on: 4, wait: '@again' });
    s += t.duo(96, 282, 532, 'No new line in a hurry', 'First, switch back: one minute', { on: 1, now: ['1@hurry', '2@switches'], wait: '@not' }, RED, 0, { on: 2, wait: '@minute' }) + t.duo(652, 282, 532, 'The six messages', 'Now they belong to the repair set', { on: 3, now: ['3@six'], wait: '@six' }, '#B59A6A', 0, { on: 3, wait: '@set' });
    s += t.ide(96, 392, 1088, 112, 'The repair in triage.txt', { on: 4, now: ['4@changes'], wait: 0 }) + t.src(108, 476, 1064, '-', 'Example: "I want a refund" → dispute', { on: 4, now: ['4@refund'], wait: '@example' }, 'del');
    s += t.duo(96, 524, 344, 'These six: 6 of 6', 'But they shaped it', { on: 5, now: ['5@six', '5@shaped'], wait: '@six' }, RED, t.BAD, { on: 5, wait: '@shaped' }) + t.duo(468, 524, 344, 'Six others: 5 of 6', 'Before the repair: 4', { on: 6, now: ['6@other', '6@five'], wait: '@other' }, '#7FA487', 0, { on: 6, wait: '@before' }) + t.duo(840, 524, 344, 'Only one more', 'More messages first', { on: 7, now: ['7@one', '7@more'], wait: '@one' }, '#B59A6A', 0, { on: 7, wait: '@more' });
    return { s: s, dy: -2, go: d.go };
  };

  // step 14: when
  S[14] = function () {
    var s = '', A = [['You read a failure, then change?', 'It shapes your prompt', 'Yes', 'Test on other messages', 'That it never saw', 2, 2, '@read', '@test', '@other'], ['Two or more versions?', 'Which one is better', 'Yes', 'Set the margin first', 'Before the first run', 3, 3, '@compare', '@margin', '@first'], ['A wrong answer costs money?', 'Or sends work astray', 'Yes', 'A sealed set, and a person', 'Who approves it', 4, 4, '@wrong', '@sealed', '@approve']]; A.n0 = 2;
    s += t.duo(400, 250, 480, 'A prompt that already works', 'And you want to change it', { on: 0, off: 2, now: ['1@prompt', '1@change'] }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@customers' });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Only a first try, no customers?', 'A few examples and your own eyes', { on: 5, now: ['5@try', '5@eyes'], wait: '@only' }, '#8E9F66', 0, { on: 5, wait: '@few' });
    return { s: s, dy: 6 };
  };

  // step 15: dos and don'ts
  S[15] = function () {
    return { s: t.dos([
      ['Keep each version in Git', 'You can go back in one minute', 1, '@git', '@because'],
      ['Show the count with the score', '20 is not a thousand', 2, '@count', '@because'],
      ['Take real messages', 'Your own ones are too clean', 3, '@real', '@because']], [
      ['Copy phrases from failures', 'They help only these messages', 4, '@copy', '@because'],
      ['A quick look at the holdout', 'Then it is not sealed', 5, '@look', '@because'],
      ['Delete a result with no winner', 'Somebody tries it again', 6, '@delete', '@because']]), dy: 30 };
  };

  // step 16: which twenty
  S[16] = function () {
    var T2 = { rx: -11 }, F = { d: 44, r: 18, fs: 27 }, s = '';
    var d = k.d3({ id: 'k16', g: 0, cam: [2500, '50% 32%'], items: [
      { k: 'm', t: 'Overcharged for water', w: 350, h: 84, c: 'blue', f: F, at: at(271, 180), path: [[0], [1, 'hop', L(1, '@water', 0)]] },
      { k: 'p', t: 'Prompt with examples', w: 330, h: 84, c: 'sky', f: F, at: at(666, 180), path: [[0], [1, 'hop', L(1, '@examples', 0)]] },
      { k: 'q', t: 'Disputes', sub: 'The right queue', w: 280, h: 100, c: 'mint', f: F, at: at(1044, 180), up: 130, path: [[1, 'drop', L(1, '@right', -200), 740]] }] });
    s += d.s + t.ar('M456,180 H482', [494, 180], { on: 1, wait: '@examples' }) + t.ar('M842,180 H884', [896, 180], { on: 1, wait: '@lands' });
    s += part(k.halo(170, 420, 38, 16) + k.draw('Figure', 170, 420, 1.55, ZO) + label(170, 456, 'Zoe'), { on: 2, now: ['2@zoe'], wait: 0 }) + t.duo(262, 298, 922, '“All tests pass.”', 'Which tests? Did the prompt see them before?', { on: 2, now: ['2@tests'], wait: '@says' }, NAVY, 0, { on: 2, wait: '@which' });
    s += t.duo(262, 412, 446, 'Your turn: 10 new messages', 'For a prompt of your own', { on: 3, now: ['3@turn', '3@ten', '4@change'], wait: '@turn' }, '#8DA3C4', 0, { on: 3, wait: '@own' }) + t.duo(738, 412, 446, 'Lower than your old score?', 'It learned the test', { on: 5, now: ['5@lower', '5@learned'], wait: '@lower' }, RED, t.BAD, { on: 5, wait: '@learned' });
    return { s: s, dy: 16, go: d.go };
  };
})();
