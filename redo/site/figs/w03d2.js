/* w03d2 · Messages, roles, system prompt: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* forget · compare. Claim: with only the new message, no run named Sam. Reason: question 3, the second call in two versions, with and without the history. What the second call sends, in two versions. The accent is the message that has the name. */
  function forget(phone) {
    function one(cap, full) {
      return { cap: cap, h: 174, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 16, 250, 30, full ? 'accent' : 'gone', full ? 'user: "My name is Sam …"' : 'not sent'));
        kids.push(K.cell(cx, top + 50, 250, 30, full ? 'mint' : 'gone', full ? 'assistant: the first reply' : 'not sent'));
        kids.push(K.cell(cx, top + 84, 250, 30, 'peach', 'user: "What is my name?"'));
        kids.push(O.link([[cx, top + 105], [cx, top + 128]], 'call', false), O.tag(cx, top + 148, full ? '"Sam" in 6 of 6 runs' : '"Sam" in 0 of 6 runs', { tone: full ? 'good' : 'bad' }));
      } };
    }
    return K.panels(phone, [one('THE FULL LIST', true), one('ONLY THE NEW MESSAGE', false)], 'Two versions of the second call. With the full list, the call has the message My name is Sam, the first reply and the question What is my name. The model named Sam in 6 of 6 runs. With only the new message, the model named Sam in 0 of 6 runs.');
  }

  /* rule · chart. Claim: the refund rule held against a direct push, and a role play broke it in 7 of 30 runs. Reason: question 1, the reader compares the broken runs of three pushes. Three pushes against a rule in the system prompt. The accent is the push that broke the refund rule (the claim of the title). */
  function rule(phone) {
    return K.rows(phone, 'RUNS THAT BROKE THE RULE', [
      ['Refund rule · direct push', '0 of 20', 0], ['Refund rule · role-play push', '7 of 30', 7 / 30, true],
      [phone ? 'Length rule · five sentences' : 'Length rule · request for five sentences', '18 of 20', 18 / 20]
    ], 'On the test Mac, a direct push broke the refund rule in 0 of 20 runs. A role-play push broke it in 7 of 30 runs. A request for five sentences broke the rule of one sentence in 18 of 20 runs.');
  }

  /* place · compare. Claim: the same rules go in a different field of each API. Reason: question 3, the same rules in the request of each API. The request of each API, with the rules in it. The accent is the rules. */
  function place(phone) {
    function field(name, y, inner, h) { return function (cx, top, kids) { kids.push(K.mid(cx, top + y + 13, name, { code: true })); inner.forEach(function (t, i) { kids.push(K.cell(cx, top + y + 36 + i * 32, 170, 28, t === 'the rules' ? 'accent' : 'lilac', t, { strong: t === 'the rules' })); }); }; }
    function one(cap, fs) { return { cap: cap, h: 154, draw: function (cx, top, w, kids) { fs.forEach(function (f) { f(cx, top, kids); }); } }; }
    return K.panels(phone, [one('MESSAGES API', [field('system', 0, ['the rules']), field('messages', 58, ['user turn', 'reply'])]), one('CHAT COMPLETIONS', [field('messages', 0, ['the rules', 'user turn', 'reply'])]), one('RESPONSES API', [field('instructions', 0, ['the rules']), field('input', 58, ['user turn', 'reply'])])],
      'One set of rules in three requests. The Messages API has the rules in the field system, next to the field messages. Chat Completions has the rules as the first item of the list messages. The Responses API has the rules in the field instructions, next to the field input.');
  }

  /* grow · chart. Claim: turn 10 sent 19 messages, and only one of them was new. Reason: question 1, the reader compares the messages of three turns. The messages that one turn sends. Each tile is one message. The accent is the new message of the turn. */
  function grow(phone) {
    var s = K.size(phone), step = phone ? 104 : 190, tw = phone ? 76 : 120, th = 9, g = 3, base = 34 + 19 * (th + g), kids = [];
    [['Turn 1', 1, '53 tokens'], ['Turn 5', 9, '267 tokens'], ['Turn 10', 19, '528 tokens']].forEach(function (r, i) {
      var x = s.C + (i - 1) * step, top = base - r[1] * (th + g);
      for (var k = 0; k < r[1]; k++) kids.push(K.rect(x - tw / 2, base - (k + 1) * (th + g), tw, th, k === r[1] - 1 ? 'accent' : 'lilac', 2));
      kids.push(K.mid(x, top - 9, r[2], { strong: true }), K.mid(x, base + 18, r[0]));
    });
    return { svg: O.svg(s.W, base + 50, 'Each tile is one message. Turn 1 sends 1 message and 53 input tokens. Turn 5 sends 9 messages and 267 input tokens. Turn 10 sends 19 messages and 528 input tokens. One message of each turn is new. The others are sent again.', kids.concat([K.mid(s.C, base + 40, phone ? 'top tile: new · the others: sent again' : 'the top tile is the new message · the others are sent again')])), legend: null };
  }

  /* cut · chart. Claim: with thinking on, a cap of 1,024 tokens gave no answer. Reason: question 1, the reader compares the words of the answer in the runs under one cap. The words of the answer under a cap, with thinking off and on. The accent is the empty answer. */
  function cut(phone) {
    return K.rows(phone, 'WORDS OF THE ANSWER', [
      ['Cap 1,024 · thinking off', '76 · end_turn', 1], ['Cap 20 · thinking off', '18 · max_tokens', 18 / 76],
      ['Cap 1,024 · thinking on', '0 · max_tokens', 0, true]
    ], 'On the test Mac, with thinking off and a cap of 1,024 tokens, the answer had 76 words, and the stop reason was end_turn. With a cap of 20 tokens, the answer had 18 words, and the stop reason was max_tokens. With thinking on and a cap of 1,024 tokens, the answer had 0 words, and the stop reason was max_tokens.');
  }

  /* top · compare. Claim: with the data on top, the server read the full prompt again. Reason: question 3, one prompt in two orders. The order of one prompt, in two versions. Butter is the part from the cache. The accent is the data that changes. */
  function top(phone) {
    function one(cap, ls, res, ok) { return { cap: cap, h: 176, draw: function (cx, top, w, kids) { var y = K.stack(cx, top, w, ls, kids); kids.push(O.tag(cx, y + 20, res, { tone: ok ? 'good' : 'bad' })); } }; }
    return K.panels(phone, [one('DATA IN THE USER TURN', [['policy · from the cache', 92, 'butter'], ['data of this request', 34, 'accent']], '0.6 seconds', true), one('DATA ON TOP', [['data of this request', 34, 'accent'], ['policy · read again', 92, 'stone']], '2.0 seconds', false)],
      'One prompt in two orders. With the policy first and the data of the request in the user turn, the policy comes from the cache, and the call takes 0.6 seconds. With the data on top, the model reads the policy again, and the call takes 2.0 seconds.');
  }

  window.LESSON_FIGS = { forget: forget, rule: rule, place: place, grow: grow, cut: cut, top: top };
})();
