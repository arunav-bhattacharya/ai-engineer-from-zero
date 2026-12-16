/* w08d2 · Writing good tools: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* shape · compare. Claim: one task tool needs one call, raw endpoints need a plan. Reason: one question in two versions. The accent is the one tool. */
  function shape(phone) {
    function side(cap, list, tokens, score, tone) {
      return { cap: cap, h: 268, draw: function (cx, top, w, kids) {
        var gap = 62, y0 = top + 26 + (3 - list.length) * gap / 2;
        list.forEach(function (c, i) {
          kids.push(K.cell(cx, y0 + i * gap, 240, 42, c[0], c[1], { s: c[2], strong: true, r: 7 }));
          if (i) kids.push(O.link([[cx, y0 + i * gap - 38], [cx, y0 + i * gap - 24]], 'call', false));
        });
        kids.push(K.mid(cx, top + 204, tokens), O.tag(cx, top + 234, score, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      side('RAW ENDPOINTS', [['stone', 'list_bills', '24 IDs'], ['stone', 'get_bill', 'again and again'], ['peach', 'the model compares', 'or stops too early']], '5.5 calls, 2,811 tokens', '16 of 30 correct', 'bad'),
      side('ONE TASK TOOL', [['accent', 'find_unpaid_bills', 'your code does the search'], ['mint', 'one bill', 'the model answers']], '1.0 calls, 733 tokens', '29 of 30 correct', 'good')
    ], 'Two sets of tools for the same question. With raw endpoints, the model calls list_bills and gets 24 IDs, calls get_bill again and again, and compares, or stops too early: 5.5 calls, 2,811 tokens, 16 of 30 correct. With one task tool, find_unpaid_bills, your code does the search and the model answers from one bill: 1.0 calls, 733 tokens, 29 of 30 correct.');
  }

  /* picks · chart. Claim: a wrong description beats a clear name. Reason: five counts to compare. The accent is the swapped descriptions. */
  function picks(phone) {
    return K.rows(phone, 'CORRECT PICKS OF 30', [
      ['clear names, good text', '27', 27 / 30], ['vague names, good text', '30', 1], ['clear names, vague text', '27', 27 / 30], ['vague names, vague text', '12', 12 / 30, false, 'peach'], ['clear names, swapped text', '1', 1 / 30, true]
    ], 'Five bars with the correct picks of 30. Clear names with good text: 27. Vague names with good text: 30. Clear names with vague text: 27. Vague names with vague text: 12. Clear names with swapped text: 1.');
  }

  /* userid · compare. Claim: take the user from the login. Reason: one tool call in two versions. The accent is the value that the model invents. */
  function userid(phone) {
    return K.panels(phone, [
      { cap: 'IN THE SCHEMA', h: 196, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 26, 250, 42, 'peach', 'the model fills it in', { s: 'nobody told it the ID', r: 7 }), O.link([[cx, top + 52], [cx, top + 66]], 'call', false));
        kids.push(K.cell(cx, top + 92, 250, 42, 'accent', 'user_id: "current_user"', { s: 'invented', r: 7 }), O.tag(cx, top + 158, 'invented in 20 of 20 runs', { tone: 'bad' }));
      } },
      { cap: 'IN YOUR CODE', h: 196, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 26, 250, 42, 'sky', 'the login fills it in', { s: 'the model does not see it', r: 7 }), O.link([[cx, top + 52], [cx, top + 66]], 'call', false));
        kids.push(K.cell(cx, top + 92, 250, 42, 'mint', 'user_id: "u-100"', { s: 'the real user', r: 7 }), O.tag(cx, top + 158, 'always the signed-in user', { tone: 'good' }));
      } }
    ], 'Who fills in the user ID? When it is in the schema, the model fills it in. Nobody told it the ID, so it sends current_user, an invented value, in 20 of 20 runs. When it is in your code, the login fills it in with u-100, the real user, and the model does not see it.');
  }

  /* errors · chart. Claim: an error with a next step gets a second try. Reason: six counts, and the share in each bar is the idea. The accent is the runs with new arguments. */
  function errors(phone) {
    return K.split(phone, 'THE NEXT MOVE OF THE MODEL', [
      { t: '"Error: failed"', v: '20 runs', parts: [[2, 'accent', '2 try new arguments'], [2, 'stone', ''], [16, 'peach', '16 answer anyway']] },
      { t: '"No UNPAID bills ... Try ..."', v: '20 runs', parts: [[13, 'accent', '13 try new arguments'], [1, 'stone', ''], [6, 'peach', '6 answer anyway']] }
    ], 'Two bars with 20 runs each. After the text Error: failed, the model tries new arguments in 2 runs, repeats the same call in 2, and answers anyway in 16. After an error that says what to try, it uses new arguments in 13 runs, repeats the same call in 1, and answers anyway in 6.');
  }

  /* tokens · chart. Claim: you pay for each tool in each call. Reason: three numbers on one scale. The accent is 30 tools. */
  function tokens(phone) {
    return K.rows(phone, 'INPUT TOKENS FOR ONE CALL', [['1 tool', '457', 457 / 7350], ['10 tools', '2,590', 2590 / 7350], ['30 tools', '7,350', 1, true]],
      'Three bars with the input tokens of one call. One tool: 457. Ten tools: 2,590. Thirty tools: 7,350.');
  }

  window.LESSON_FIGS = { shape: shape, picks: picks, userid: userid, errors: errors, tokens: tokens };
})();
