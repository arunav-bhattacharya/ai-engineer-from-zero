/* w03d7 · Build: CLI chat app: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* cached · chart. Claim: from turn 2, more than half of the input came from the cache. Reason: question 1, the reader compares the cached share of three turns. The input of three turns, and the part from the cache. The accent is the cached part. */
  function cached(phone) {
    return K.split(phone, 'INPUT TOKENS OF THREE TURNS', [
      { t: 'Turn 1', v: '4 of 49 cached', len: 49 / 121, parts: [[4, 'accent'], [45, 'peach']] }, { t: 'Turn 2', v: '45 of 86 cached', len: 86 / 121, parts: [[45, 'accent'], [41, 'peach']] },
      { t: 'Turn 3', v: '82 of 121 cached', parts: [[82, 'accent', 'from the cache'], [39, 'peach', 'new input']] }
    ], 'Three turns of one chat on the test Mac. In turn 1, 4 of 49 input tokens came from the cache. In turn 2, 45 of 86. In turn 3, 82 of 121.');
  }

  /* files · sequence. Claim: the loop gets only pieces of text, so it does not know the provider. Reason: question 4, the loop, the provider file and the model talk in turns. The loop, the provider file and the model. The accent is what the loop gets: pieces of text. */
  function files(phone) {
    var s = K.size(phone), kids = [], words = ['history', 'request', 'events', 'pieces of text'];
    var T = 'The file chat_cli.py holds the loop. It gives the history to providers.py. That file sends a request to the model and gets events back. It gives only pieces of text to the loop.';
    if (phone) {
      var C = s.C, ys = [34, 138, 242];
      kids.push(K.cell(C, ys[0], 170, 46, 'sky', 'chat_cli.py', { r: 7, s: 'the loop' }), K.cell(C, ys[1], 170, 46, 'sky', 'providers.py', { r: 7, s: 'the provider code' }), O.fChip(C, ys[2]), O.tag(C, ys[2] + 44, 'model'));
      [[0, words[0], words[3]], [1, words[1], words[2]]].forEach(function (r) {
        var t = ys[r[0]] + 29, b = ys[r[0] + 1] - (r[0] ? 34 : 29), on = !r[0];
        kids.push(O.link([[C - 14, t], [C - 14, b]], 'call', true), O.link([[C + 14, b], [C + 14, t]], 'reply', !on));
        kids.push(O.note(C - 24, (t + b) / 2 + 4, r[1], { anchor: 'end' }), O.note(C + 24, (t + b) / 2 + 4, r[2], { strong: on }));
      });
      kids.push(O.el('rect', { x: s.W - (C + 24 + O.textW(words[3], '600 13px Inter') + 17), y: ys[0] + 50, width: 2, height: 2, fill: 'none' }));
      return { svg: O.svg(s.W, ys[2] + 64, T, kids), legend: null };
    }
    var d = 235, y = 52, w = 120, a = s.C - d + w / 2, b = s.C - w / 2, c = s.C + w / 2, e = s.C + d - 26;
    kids.push(K.cell(s.C - d, y, w, 56, 'sky', 'chat_cli.py', { r: 7 }), K.cell(s.C, y, w, 56, 'sky', 'providers.py', { r: 7 }), O.fChip(s.C + d, y), O.tag(s.C + d, y + 44, 'model'), O.el('rect', { x: s.C + d + w / 2 - 2, y: y, width: 2, height: 2, fill: 'none' }));
    kids.push(K.mid(s.C - d, y + 52, 'the loop'), K.mid(s.C, y + 52, 'the provider code'));
    [[a + 5, b - 8, -14, 'call'], [c + 5, e - 8, -14, 'call'], [e - 5, c + 8, 14, 'reply'], [b - 5, a + 8, 14, 'reply']].forEach(function (l, i) {
      kids.push(O.link([[l[0], y + l[2]], [l[1], y + l[2]]], l[3], i !== 3), K.mid((l[0] + l[1]) / 2, i < 2 ? y - 21 : y + 31, words[i], { strong: i === 3 }));
    });
    return { svg: O.svg(s.W, y + 70, T, kids), legend: null };
  }

  /* trim · flow. Claim: with a limit of 4, each new turn drops the oldest one. Reason: question 5, the history changes after each turn. The history after each turn, with a limit of 4 messages. A dashed tile is a message that the app dropped. The accent is the newest turn. */
  function trim(phone) {
    var s = K.size(phone), tw = phone ? 28 : 46, g = 3, kids = [], y = 10;
    for (var t = 1; t <= 5; t++) {
      var x0 = s.C - (10 * (tw + g) - g) / 2; kids.push(O.note(x0, y + 10, 'After turn ' + t));
      for (var k = 0; k < t * 2; k++) kids.push(K.cell(x0 + k * (tw + g) + tw / 2, y + 30, tw, 24, k < t * 2 - 4 ? 'gone' : k >= t * 2 - 2 ? 'accent' : 'lilac', (k % 2 ? 'a' : 'q') + (Math.floor(k / 2) + 1)));
      y += 56;
    }
    kids.push(O.el('rect', { x: s.C + (10 * (tw + g) - g) / 2 - 2, y: 20, width: 2, height: 2, fill: 'none' }));
    return { svg: O.svg(s.W, y, 'The history with a limit of 4 messages. After turn 1 it has question 1 and answer 1. After turn 2 it has 4 messages. After turn 3, question 1 and answer 1 are gone. After turn 4, the first two turns are gone. After turn 5, the first three turns are gone.', kids), legend: null };
  }

  /* moment · flow. Claim: the moment of the failure decides what the app does. Reason: question 5, one reply goes through three moments. One reply moves through three moments. The moment of the failure decides what the app does. The accent is the middle one. */
  function moment(phone) {
    return K.flow(phone, [{ t: 'No text yet', s: 'the stream breaks', m: 'stone', under: 'retry one time' }, { t: 'Some text shown', s: 'the stream breaks', m: 'accent', under: 'drop the turn' }, { t: 'Reply complete', s: 'no failure', m: 'mint', under: 'save the reply' }], null,
      'One reply in three moments. If the stream breaks before the first text, the app retries one time. If the stream breaks after some text, the app drops the turn. If the reply is complete, the app saves it.');
  }

  window.LESSON_FIGS = { cached: cached, files: files, trim: trim, moment: moment };
})();
