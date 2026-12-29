/* Steps 11, 12, 14, 16 to 18: one hunk at a time, the crash, the count of faults and false alarms, when, dos and don'ts, the next change.
   5 and 19 of 36, 33 / 28 and 19 / 2 of 36, the killed worker with two hunks in work: the measured runs of the lesson (24 changes, three runs each). */
(function () {
  var k = KIT, S = k.S, t = k.g, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, OL = k.CAST.Olivia;
  var bar = function (x, y, w, n, max, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="17" fill="#EEF2F9"/><rect x="' + x + '" y="' + y + '" width="' + Math.max(34, w * n / max) + '" height="34" rx="17" fill="' + c + '"/>', KP(o)); };

  // step 11: git, pieces, the model, and code that counts
  S[11] = function () {
    var T = { rx: -11 }, F = { d: 50, r: 18, fs: 26 }, at = function (x, y) { return Object.assign({ x: x, y: y || 178, z: 0 }, T); }, s = '';
    var d = k.d3({ id: 'k9', g: 0, cam: [2500, '50% 32%'], items: [
      { k: 'a', t: k.sg('git', 'git diff'), sub: 'The change', w: 230, h: 100, c: 'slate', f: F, at: at(211), up: 30, path: [[1, 'drop', L(1, '@git', 0)]] },
      { k: 'h0', t: 'Hunk 1', w: 180, h: 52, c: 'sky', f: { d: 30, r: 14, fs: 25 }, at: at(498, 124), up: 30, path: [[1, 'drop', L(1, '@pieces', 0)], [3, 'hop', L(3, '@one', 0)]] },
      { k: 'h1', t: 'Hunk 2', w: 180, h: 52, c: 'sky', f: { d: 30, r: 14, fs: 25 }, at: at(498, 190), up: 30, path: [[1, 'drop', L(1, '@pieces', 0) + 160]] },
      { k: 'h2', t: 'Hunk 3', w: 180, h: 52, c: 'sky', f: { d: 30, r: 14, fs: 25 }, at: at(498, 256), up: 30, path: [[1, 'drop', L(1, '@pieces', 0) + 320]] },
      { k: 'm', t: k.sg('llm', 'The model'), sub: 'Looks for a fault', w: 240, h: 100, c: 'violet', f: F, at: at(764), up: 30, path: [[3, 'drop', L(3, '@model', 0)]] },
      { k: 'c', t: k.sg('source', 'Code'), sub: 'Finds the number', w: 230, h: 100, c: 'mint', f: F, at: at(1069), up: 30, path: [[5, 'drop', L(5, '@code', 0)]] }] });
    s += d.s + t.ar('M336,178 H384', [396, 178], { on: 1, wait: '@pieces' }) + t.ar('M598,124 C622,124 614,166 624,170', [634, 173], { on: 3, wait: '@gets' }, NAVY, { a: 14 }) + t.ar('M892,178 H932', [944, 178], { on: 5, wait: '@code' });
    s += t.duo(96, 316, 1088, 'Hunk', 'Some changed lines, and a few lines around them', { on: 2, now: ['2@hunk'], wait: '@piece' }, '#8DA3C4', 0, { on: 2, wait: '@changed' });
    s += t.paper(96, 420, 1088, 190, 'Right line in 36 tries, with qwen3.5:9b', NAVY, { on: 4, now: [], wait: '@asked' });
    [['The model gives the number', 5, 4, '@number', '@five', '#DDA08F'], ['The model copies the line', 19, 5, '@copy', '@nineteen', '#8CC7A4']].forEach(function (q, i) { var y = 512 + i * 50; s += part('<rect class="hl" x="110" y="' + (y - 5) + '" width="1060" height="44" rx="9"/>' + text(126, y + 25, q[0], B), KP({ on: q[2], now: [q[2] + q[4]], wait: q[3] })) + bar(500, y, 540, q[1], 36, q[5], { on: q[2], wait: q[4] }) + t.txt(1150, y + 25, q[1], { on: q[2], wait: q[4] }, { s: 'font-weight:650', a: 'end' }); });
    return { s: s, dy: -2, go: d.go };
  };

  // step 12: the worker is killed. Two hunks are lost, and they wait for the time limit
  S[12] = function () {
    var T = { rx: -11 }, F = { d: 46, r: 18, fs: 26 }, at = function (x) { return Object.assign({ x: x, y: 184, z: 0 }, T); }, s = '', bl = function (key, x, tx, sub, c, path, c2) { return { k: key, t: tx, sub: sub, w: 244, h: 104, c: c, c2: c2 || 0, f: F, at: at(x), up: 30, path: path[0][0] ? path : [[1, 'drop', L(1, '@review', 0) + (x - 218) * .9, 640]].concat(path.slice(1)) }; };
    var two = function (key, x, tx) { return [bl(key, x, tx, 'In work', 'sky', [[0], [2, 'hop', L(2, '@killed', 0), 760, 0, 1], [4, 'out', L(4, '@second', -200)]], 'clay'), bl(key + 'r', x, tx, 'Second time', 'mint', [[4, 'drop', L(4, '@second', 100), 720]])]; };
    var d = k.d3({ id: 'k10', g: 0, cam: [2500, '50% 32%'], items: [bl('g', 218, k.sg('git', 'Git'), 'Done, kept', 'mint', [[0], [3, 'hop', L(3, '@git', 0)]])].concat(two('a', 499, 'Hunk 1'), two('b', 780, 'Hunk 2'), [bl('c', 1061, 'Hunk 3', 'Not started', 'white', [[0]])]) });
    s += d.s + part(label(640, 284, 'What if the worker crashes now?'), { on: 1, off: 2, now: ['1@crash'], wait: '@time' }) + part(label(640, 284, 'The worker is killed'), { on: 2, now: ['2@killed'], wait: '@killed' });
    s += t.duo(96, 326, 532, 'Git did not run again', 'Temporal had its result', { on: 3, now: ['3@not', '3@result'], wait: '@git' }, '#7FA487', t.G, { on: 3, wait: '@temporal' }) + t.duo(652, 326, 532, 'Two hunks ran again', 'Only these were in work', { on: 4, now: ['4@two'], wait: '@two' }, '#8DA3C4', 0, { on: 4, wait: '@work' });
    s += t.paper(96, 438, 1088, 160, 'Temporal does not see the crash: it waits for the time limit', NAVY, { on: 5, now: ['5@waits'], wait: '@see' });
    [['Limit: 5 minutes', 5, '@five', '#DDA08F'], ['Limit: 2 minutes', 2, '@now', '#8CC7A4']].forEach(function (q, i) { var y = 514 + i * 42; s += t.txt(126, y + 25, q[0], { on: 6, now: ['6' + q[2]], wait: q[2] }, B) + part('<rect x="400" y="' + (y + 2) + '" width="' + q[1] * 146 + '" height="30" rx="15" fill="' + q[3] + '"/>', KP({ on: 6, wait: q[2] })); });
    return { s: s, dy: -2, go: d.go };
  };

  // step 14: the count
  S[14] = function () {
    var X = 96, s = '', H = function (x, tx, on, wd) { return t.txt(x, 218, tx, { on: on, wait: wd }, t.GREY && { s: 'font-weight:650;fill:#4A5670' }); };
    s += t.duo(X, 250, 532, 'The small model', 'qwen3.5:4b', { on: 1, off: 2, now: ['1@small'], wait: '@agent' }, '#84749B', 0, { on: 1, off: 2, wait: '@small' }) + t.duo(652, 250, 532, 'The larger model', 'qwen3.5:9b', { on: 1, off: 2, now: ['1@larger'], wait: '@trust' }, '#5E9698', 0, { on: 1, off: 2, wait: '@larger' });
    s += t.duo(X, 106, 532, '12 changes with a known fault', '3 runs each: 36', { on: 2, now: ['2@fault'], wait: '@twelve' }, RED, 0, { on: 2, wait: '@three' }) + t.duo(652, 106, 532, '12 good changes', '3 runs each: 36', { on: 2, now: ['2@good'], wait: '@good' }, '#7FA487', 0, { on: 2, wait: '@three' });
    [['The small model', 'qwen3.5:4b', 33, 28, 3, '@small', '@thirty', 4, '@twenty'], ['The larger model', 'qwen3.5:9b', 19, 2, 5, '@larger', '@nineteen', 5, '@two']].forEach(function (q, i) {
      var y = 222 + i * 166; s += t.paper(X, y, 1088, 152, q[0] + ', ' + q[1], i ? '#5E9698' : '#84749B', { on: q[4], now: [], wait: q[5] });
      [['Fault found', q[2], '#8CC7A4', q[4], q[6]], ['False alarms', q[3], '#DDA08F', q[7], q[8]]].forEach(function (r, j) { var v = y + 70 + j * 38; s += t.txt(X + 30, v + 24, r[0], { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + part('<rect x="400" y="' + (v + 3) + '" width="560" height="26" rx="13" fill="#EEF2F9"/><rect x="400" y="' + (v + 3) + '" width="' + Math.max(26, 560 * r[1] / 36) + '" height="26" rx="13" fill="' + r[2] + '"/>', KP({ on: r[3], wait: r[4] })) + t.txt(1160, v + 24, r[1] + ' of 36 runs', { on: r[3], now: [r[3] + r[4]], wait: r[4] }, { s: 'font-weight:650', a: 'end' }); });
    });
    return { s: s, dy: 14 };
  };

  // step 16: when
  S[16] = function () {
    var s = '', A = [['Another company sends it?', 'Such as GitHub or a bank', 'Yes', 'Check its signature', 'Before you use a word', 2, 2, '@company', '@check', '@signature'], ['Longer than the sender waits?', 'Such as a model that reads', 'Yes', 'Only start it, and reply', 'A worker does the rest', 3, 3, '@longer', '@start', '@reply'], ['Can the event come again?', 'Somebody sends it again', 'Yes', 'Make the ID from the work', 'And not from the clock', 4, 4, '@again', '@id', '@clock']]; A.n0 = 2;
    s += t.duo(400, 250, 480, 'New work, and who knows first?', 'Another system', { on: 0, off: 2, now: ['1@webhook', '1@system'] }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@system' });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Only a report each night?', 'Start it by the clock: no public address', { on: 5, now: ['5@night', '5@clock'], wait: '@report' }, '#8E9F66', 0, { on: 5, wait: '@clock' });
    return { s: s, dy: 6 };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: t.dos([
      ['Check the text as it came', 'Each space counts', 1, '@check', '@because'],
      ['Reply with an error if it failed', 'The sender can try again', 2, '@reply', '@because'],
      ['Count the false alarms', 'They cost the trust', 3, '@count', '@because']], [
      ['Let the agent approve', 'A good one misses faults too', 4, '@approve', '@because'],
      ['Write the secret into the code', 'Everybody can read it', 5, '@secret', '@because'],
      ['Let the model count', 'It is often wrong there', 6, '@ask', '@because']]), dy: 30 };
  };

  // step 18: six tries with the change from the start
  S[18] = function () {
    k.dir = 'billpay'; var T = { rx: -11 }, F = { d: 40, r: 18, fs: 26 }, X = 96, s = '', items = [];
    [['Dropped', 3, 's'], ['Line 3', 2, 'm'], ['Nothing', 3, 'r'], ['Line 3', 2, 'm'], ['Line 3', 2, 'm'], ['Line 3', 2, 'm']].forEach(function (q, i) {   // the real order of our runs
      var n = 'Try ' + (i + 1), A = Object.assign({ x: 180 + i * 184, y: 166, z: 0 }, T);
      items.push({ k: 'a' + i, t: n, w: 164, h: 84, c: 'white', f: F, at: A, up: 30, path: [[1, 'drop', L(1, '@six', 0) + i * 110, 640], [q[1], 'out', q[2] === 'm' ? L(2, '@four', 0) + i * 120 : q[2] === 's' ? L(3, '@dropped', -100) : L(3, '@nothing', -100)]] });
      items.push({ k: 'b' + i, t: q[0], sub: n, w: 164, h: 84, c: q[2] === 'm' ? 'mint' : q[2] === 's' ? 'sand' : 'clay', f: F, at: A, up: 30, path: [[q[1], 'drop', q[2] === 'm' ? L(2, '@four', 200) + i * 120 : q[2] === 's' ? L(3, '@dropped', 100) : L(3, '@nothing', 100), 640]] });
    });
    var d = k.d3({ id: 'k14', g: 0, cam: [2500, '50% 30%'], items: items }); s += d.s + t.duo(374, 262, 532, 'Bill number 0: not in the total', 'Does the agent see it?', { on: 1, off: 2, now: ['1@bill'], wait: '@agent' }, RED);
    s += t.term(X, 250, 1088, 118, 'One of the six reports (shortened)', { on: 2, now: ['2@line'], wait: 0 }) + t.cmd(X + 12, 336, 1064, 'line 3   The loop skips the first bill in the list', { on: 2, now: ['2@skips'], wait: '@line' }, 0);
    s += t.duo(X, 382, 532, 'Dropped: the copy was not exact', 'Code did not find this line', { on: 3, now: ['3@copy', '3@dropped'], wait: '@copy' }, '#B59A6A', 0, { on: 3, wait: '@code' }) + t.duo(652, 382, 532, 'Nothing', 'One try missed the fault', { on: 3, now: ['3@nothing'], wait: '@nothing' }, RED, 0, { on: 3, wait: '@nothing' });
    s += t.duo(X, 494, 420, 'One more reader, not the last', 'Olivia looks, and she decides', { on: 4, now: ['4@reader', '4@olivia'], wait: '@reader' }, NAVY, 0, { on: 4, wait: '@olivia' }) + t.term(536, 490, 648, 154, 'Your turn (output shortened)', { on: 5, now: ['5@turn'], wait: 0 }) + t.typ('ty18', 548, 558, 624, '$ uv run python review_sender.py --twice', { on: 5, now: ['5@send'], wait: 0 }, L(5, '@hook', 0), 45) + t.cmd(548, 594, 624, "202 {'status': 'started', ...}", { on: 6, now: ['6@one'], wait: '@right' }) + t.cmd(548, 628, 624, "200 {'status': 'already known', ...}", { on: 6, now: ['6@one'], wait: '@right+300' }) + part(label(1096, 594, 'One review'), { on: 6, now: ['6@one'], wait: '@one' });
    s += t.note(96, 622, 'Our runs with qwen3.5:9b', { on: 2, wait: '@line' });
    return k.typed({ s: s, dy: 0, go: d.go }, 6);
  };
})();
