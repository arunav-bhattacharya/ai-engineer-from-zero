/* w03d4 · Structured JSON output: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* hand · compare. Claim: a code fence around the JSON breaks the parser. Reason: question 3, two replies to one request. Two replies to one request. The accent is the code fence that breaks the parser. */
  function hand(phone) {
    function one(cap, ls, res, ok) { return { cap: cap, h: 158, draw: function (cx, top, w, kids) {
      kids.push(K.mid(cx, top + 8, 'the reply starts with')); K.stack(cx, top + 18, w, ls, kids);
      kids.push(O.link([[cx, top + 91], [cx, top + 112]], 'call', false), O.tag(cx, top + 132, res, { tone: ok ? 'good' : 'bad' })); } }; }
    return K.panels(phone, [one('16 OF 20 REPLIES', [['{ "amount": 120.5, …', 66, 'lilac']], 'json.loads gives a dict', true), one('4 OF 20 REPLIES', [['```json', 28, 'accent'], ['{ "amount": 120.5, …', 34, 'lilac']], 'json.loads raises an error', false)],
      'Two replies to the same request, with no schema. In 16 of 20 replies, the text starts with the JSON object, and json.loads gives a dict. In 4 of 20 replies, a code fence comes first, and json.loads raises an error.');
  }

  /* mask · flow. Claim: the schema blocks each token that breaks it. Reason: question 5, each next token goes through the schema gate. The schema is a gate in front of the next token. The accent is the gate. */
  function mask(phone) {
    return K.fan(phone, { t: 'the reply so far: { "amount":', m: 'lilac' }, { t: 'the schema: a number comes next', m: 'accent' }, [
      { t: '42', m: 'mint', tag: phone ? 'allowed' : 'can come', tone: 'good' }, { t: '120', m: 'mint', tag: phone ? 'allowed' : 'can come', tone: 'good' }, { t: 'about', tag: 'blocked', tone: 'bad', stop: true }, { t: '{', tag: 'blocked', tone: 'bad', stop: true }
    ], 'The reply so far is an open brace and the key amount. The schema says that a number comes next. So the tokens 42 and 120 can come. The server blocks the tokens about and open brace.');
  }

  /* enforce · flow. Claim: the local Messages API ignored the schema in 10 of 10 replies. Reason: question 5, one class goes through three APIs to three results. One class goes to three APIs of the local server. The accent is the API that ignored the schema. */
  function enforce(phone) {
    return K.fan(phone, { t: 'the PaymentRequest class', m: 'sky' }, null, [
      { t: phone ? 'Chat' : 'Chat Completions', m: 'mint', tag: '10 of 10', tone: 'good' }, { t: phone ? 'Responses' : 'Responses API', m: 'mint', tag: '10 of 10', tone: 'good' }, { t: phone ? 'Messages' : 'Messages API', m: 'accent', tag: '0 of 10', tone: 'bad', stop: true }
    ], 'One Pydantic class, sent as a schema to three APIs of the local server. With Chat Completions and with the Responses API, 10 of 10 replies matched. With the Messages API, 0 of 10 matched, because the server ignored the schema.');
  }

  /* retry · flow. Claim: the error text led to a valid reply on the third try. Reason: question 5, one reply changes with each try. One reply gets better with each error text. The accent is the valid reply. */
  function retry(phone) {
    return K.flow(phone, [{ t: 'Reply 1', s: '3 errors', m: 'stone' }, { t: 'Reply 2', s: '1 error', m: 'stone' }, { t: 'Reply 3', s: 'valid object', m: 'accent' }], ['error text', 'error text'],
      'With no schema in the prompt, the first reply has 3 errors. The error text goes back to the model. The second reply has 1 error, and the error text goes back again. The third reply is a valid object.');
  }

  /* values · anatomy. Claim: each field has a valid shape, and no field is correct. Reason: question 2, one reply and its fields. One real reply to the question about the capital of Australia. Each field has a valid shape. The accent is the invented amount. */
  function values(phone) {
    return K.anatomy(phone, [
      { t: '"intent": "pay_bill"', s: 'valid word, but it is no payment', m: 'lilac' }, { t: '"amount": 50.0', s: 'valid number, invented', m: 'accent' },
      { t: '"pay_date": "2024-10-10"', s: 'valid text, invented', m: 'lilac' }, { t: '"summary": "customer pays …"', s: 'valid text, not true', m: 'lilac' }
    ], 'One reply to the question What is the capital of Australia. The intent pay_bill is a valid word, but the question is no payment. The amount 50.0 is a valid number, but the model invented it. The pay date 2024-10-10 and the summary are valid text, and they are not true.');
  }

  window.LESSON_FIGS = { hand: hand, mask: mask, enforce: enforce, retry: retry, values: values };
})();
