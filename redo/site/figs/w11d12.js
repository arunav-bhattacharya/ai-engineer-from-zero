/* w11d12 · A voice agent loop: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from labs/w11/voice_errors.py, which replays the recorded transcripts of labs/w11/voice_heard.jsonl. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: the tools and the checks see only text. Reason: one turn moves through four stages, and nobody answers. The accent is the stage that can pay. */
  function path(phone) {
    return K.flow(phone, [
      { t: 'Speech to text', s: 'writes the words', m: 'peach' },
      { t: 'The model', s: 'picks a tool', m: 'mint' },
      { t: 'Your code', s: 'checks, then pays', m: 'accent' },
      { t: 'Text to speech', s: 'says the reply', m: 'peach' }
    ], [], 'One turn of a voice agent in four stages. Speech to text changes the sound into text. The model picks a tool. Your code checks the values and can pay. Text to speech changes the reply into sound.');
  }

  /* wait · compare. Claim: the caller waits for the first sentence, not for the full answer. Reason: the same turn in two versions, on one line of time. The accent is the voice that starts early. */
  function wait(phone) {
    var s = K.size(phone), BW = phone ? 316 : 640, x0 = s.C - BW / 2, gap = 4, kids = [K.caps(s.C, 18, 'AFTER THE LAST WORD OF THE CALLER')];
    function lane(y, title, parts) {
      var x = x0;
      kids.push(O.note(x0, y, title, { strong: true }));
      parts.forEach(function (p) { var w = p[0] * BW; kids.push(K.cell(x + w / 2, y + 30, w - gap, 34, p[1], p[2], { r: 5, strong: p[1] === 'accent' })); x += w; });
      return x;
    }
    lane(52, 'The full answer first', [[0.19, 'stone', 'pause'], [0.17, 'peach', 'hear'], [0.42, 'mint', phone ? 'all sentences' : 'the model writes all sentences'], [0.22, 'sky', 'voice']]);
    lane(134, 'Sentence by sentence', [[0.19, 'stone', 'pause'], [0.17, 'peach', 'hear'], [0.2, 'mint', phone ? 'first' : 'first sentence'], [0.44, 'accent', phone ? 'voice' : 'voice, while the model writes']]);
    return { svg: O.svg(s.W, 190, 'The same turn in two versions on one line of time. Both start with a pause and with speech to text. In the first version the model writes all sentences, and only then the voice starts. In the second version the model writes the first sentence, and the voice starts while the model writes the next ones.', kids), legend: null };
  }

  /* errors · chart. Claim: noise breaks the bill number, and the short form breaks the amount. Reason: five shares on one scale. The accent is the short form, the largest share. */
  function errors(phone) {
    return K.rows(phone, 'VALUES THAT WERE NOT RIGHT', [
      ['bill, quiet room', '2 of 48', 2 / 48], ['bill, phone line', '8 of 48', 8 / 48], ['bill, loud street', '18 of 48', 18 / 48],
      ['amount with "dollars"', '0 of 96', 0, false, 'stone'], ['amount, short form', '29 of 48', 29 / 48, true]
    ], 'Five bars with the share of values that were not right after speech to text. Bill number: 2 of 48 in a quiet room, 8 of 48 on a phone line, 18 of 48 on a loud street. Amount with the word dollars: 0 of 96. Amount in the short form: 29 of 48.');
  }

  /* yes · sequence. Claim: a new value needs a new yes. Reason: two parties in turns, and the order decides if the code can pay. The accent is the only message that pays. */
  function yes(phone) {
    return K.seq(phone, ['the caller', 'your code'], [
      { from: 0, t: 'pay $41 on bill 1002' },
      { from: 1, t: phone ? '$41, right?' : 'forty-one dollars, to Metro Water, right?', kind: 'reply' },
      { from: 0, t: 'no, the amount is $41.75' },
      { from: 1, t: phone ? '$41.75, right?' : 'forty-one dollars and seventy-five cents?', kind: 'reply' },
      { from: 0, t: 'yes, that is right', on: true }
    ], 'The caller and your code in turns. The caller asks to pay 41 dollars on bill 1002. Your code reads the values back. The caller says no and gives 41 dollars and 75 cents. Your code reads the new values back. The caller says yes, and only now your code pays.');
  }

  /* cut · anatomy. Claim: the history keeps only what the caller heard. Reason: one reply and its parts. The accent is the phrase where the caller came in. */
  function cut(phone) {
    return K.anatomy(phone, [
      { g: 'ONE REPLY IN THREE PHRASES', t: 'You want to pay forty-one dollars,', s: 'heard: goes in the history', m: 'mint' },
      { t: 'on bill one, zero, zero, two.', s: 'cut off: the caller said "wait"', m: 'accent' },
      { t: 'If so, say: yes, that is right.', s: 'never played: not in the history', m: 'gone' }
    ], 'One reply in three phrases. The caller heard the first phrase, so it goes in the history. The caller said wait during the second phrase, so it is cut off. The third phrase never played. The second and the third phrase are not in the history.');
  }

  window.LESSON_FIGS = { path: path, wait: wait, errors: errors, yes: yes, cut: cut };
})();
