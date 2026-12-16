/* w08d11 · Tools from an OpenAPI file: the flat figures of the lesson page. One figure for each part; the kind comes from the text
   (figs/kinds.js). The numbers come from the labs of the lesson. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* parts · anatomy. Claim: your code keeps two parts of the operation for itself. Reason: one operation and its parts (question 2). The accent is the user, the part that the model must not write. */
  function parts(phone) {
    return K.anatomy(phone, [
      { g: 'THE MODEL SEES', t: 'operationId: createPayment', s: 'the name of the tool', m: 'sky' },
      { t: 'summary: Create payment', s: 'the description', m: 'sky' },
      { t: 'billId, amountUsd, payDate', s: 'the inputs, in one schema', m: 'sky' },
      { g: 'YOUR CODE KEEPS', t: 'userId', s: 'from the login', m: 'accent' },
      { t: 'Idempotency-Key', s: 'a header that your code sets', m: 'stone' }
    ],
      'The parts of one operation. The model sees the name createPayment, the description, and one schema with three inputs: billId, amountUsd and payDate. Your code keeps the userId, which comes from the login, and the header with the idempotency key.');
  }

  /* rejected · chart. Claim: only 16 of the 44 operations become tools. Reason: six counts on one scale (question 1). The accent is the tools. */
  function rejected(phone) {
    return K.rows(phone, 'OPERATIONS OF THE FILE', [['become tools', '16', 16 / 44, true], ['not for a customer', '15', 15 / 44, false, 'peach'], ['write, not on the list', '6', 6 / 44, false, 'peach'], ['hold a secret', '3', 3 / 44, false, 'peach'], ['reply is a file', '2', 2 / 44, false, 'peach'], ['old', '2', 2 / 44, false, 'peach']],
      'Six bars for the 44 operations. 16 become tools. 15 are not for a customer. 6 write and are not on the list. 3 hold a secret. 2 reply with a file. 2 are old.');
  }

  /* load · flow. Claim: a name from the file passes three checks before it runs. Reason: one name moves through stages (question 5). The accent is the check before the import. */
  function load(phone) {
    return K.flow(phone, [{ t: 'bills : listBills', s: 'from the file', m: 'peach' }, { t: 'on the list?', s: 'MODULES', m: 'accent' }, { t: 'import', s: 'the file runs', m: 'sky' }, { t: 'from here?', s: 'two checks', m: 'sky' }, { t: 'list_bills', s: 'the function', m: 'mint' }],
      [], 'One name moves through five stages. The tag bills and the name listBills come from the file. The first check asks if the module is on the list MODULES. Then the import runs the file. The next checks ask if the function has this name and comes from this module. At the end, the code has the function list_bills.');
  }

  /* count · chart. Claim: 44 tools cost more than two times the tokens of 16. Reason: three numbers on one scale (question 1). The accent is the full file. */
  function count(phone) {
    return K.rows(phone, 'INPUT TOKENS FOR ONE QUESTION', [['8 tools', '868', 868 / 3110], ['16 tools', '1,318', 1318 / 3110], ['44 tools', '3,110', 1, true]],
      'Three bars with the input tokens of one question. With 8 tools: 868. With 16 tools: 1,318. With 44 tools: 3,110.');
  }

  /* texts · chart. Claim: with clear names, the text of the tool changes little. Reason: three counts on one scale (question 1). The accent is our own text. */
  function texts(phone) {
    return K.rows(phone, 'CORRECT FIRST PICKS OF 72', [['only the path', '62', 62 / 72], ['the summary of the file', '65', 65 / 72], ['our own note', '66', 66 / 72, true]],
      'Three bars with the correct first picks of 72. With only the path: 62. With the summary of the file: 65. With our own note: 66.');
  }

  /* change · compare. Claim: one changed word adds a tool, and the start stops it. Reason: the same program with two versions of the file (question 3). The accent is the stop. */
  function change(phone) {
    function draw(rule, tools, end, bad) {
      return function (cx, top, w, kids) {
        var bw = Math.min(w - 40, 260);
        kids.push(K.cell(cx, top + 18, bw, 32, 'peach', rule, { r: 7 }), O.link([[cx, top + 39], [cx, top + 55]], 'call', true), K.cell(cx, top + 78, bw, 32, 'sky', tools, { r: 7 }), O.link([[cx, top + 99], [cx, top + 115]], 'call', true),
          K.cell(cx, top + 138, bw, 32, bad ? 'accent' : 'mint', end, { r: 7, strong: bad }));
      };
    }
    return K.panels(phone, [{ cap: 'THE REVIEWED FILE', h: 164, draw: draw('searchPayments: staff', '16 tools', 'the program starts') }, { cap: 'ONE WORD CHANGED', h: 164, draw: draw('searchPayments: user', '17 tools', 'stop: no function', true) }],
      'Two versions of the file. In the reviewed file, searchPayments is for staff, the code makes 16 tools, and the program starts. In the changed file, searchPayments is for a user, the code makes 17 tools, and the program stops, because no function has this name.');
  }

  window.LESSON_FIGS = { parts: parts, rejected: rejected, load: load, count: count, texts: texts, change: change };
})();
