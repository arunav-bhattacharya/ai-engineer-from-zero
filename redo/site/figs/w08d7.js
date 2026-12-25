/* w08d7 · Build: 3-tool agent: the flat figures of the lesson page. One figure for each part that has a relation; the kind comes
   from the text (figs/kinds.js). The numbers come from the labs of the lesson (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* request · sequence. Claim: the model asks, and your code runs each tool and stops before the payment. Reason: question 4, two
     parties in turns, and the order matters. The accent is the stop before the write. */
  function request(phone) {
    return K.seq(phone, ['your code', 'the model'], [
      { from: 0, t: 'pay my power bill' },
      { from: 1, t: 'find_bills("power")', kind: 'reply' },
      { from: 0, t: 'BILL-1001, $84.20' },
      { from: 1, t: 'schedule_payment(...)', kind: 'reply' },
      { from: 0, t: 'ask a person first', on: true }
    ], 'Your code and the model in turns. Your code sends the request to pay the power bill. The model asks to find the power bills. Your code returns BILL-1001 for $84.20. The model asks to schedule the payment. Your code stops and asks a person before the tool runs.');
  }

  /* call · anatomy. Claim: the model sends only the payee, and your code adds the user from login. Reason: question 2, one tool
     call and its parts. The accent is the user ID, which never comes from the model. */
  function call(phone) {
    return K.anatomy(phone, [
      { g: 'FROM THE MODEL', t: 'payee: "power"', s: 'the only argument', m: 'peach' },
      { g: 'FROM YOUR CODE', t: 'user: u-100', s: 'from login, not an argument', m: 'accent' },
      { t: 'up to 5 bills', s: 'only the fields that the model needs', m: 'sky' },
      { t: 'amounts in cents', s: 'dollars change once, at the edge', m: 'sky' }
    ], 'One call of the tool billpay_find_bills and its parts. The model sends one argument, the payee power. Your code adds the user u-100 from login, so the model cannot name another user. The tool returns up to 5 bills with only the fields that the model needs, and it keeps amounts in cents.');
  }

  /* twice · compare. Claim: the same bill asked twice with another date paid twice with a key alone, and once with the amount left.
     Reason: question 3, the same two requests and two versions of the tool. The accent is the second payment. */
  function twice(phone) {
    function one(cap, rows, last) {
      return { cap: cap, h: 150, draw: function (cx, top, w, kids) {
        var bw = Math.min(w - 28, 270);
        kids.push(K.cell(cx, top + 22, bw, 30, 'peach', 'pay BILL-1001 on its due date', { r: 6 }));
        kids.push(K.cell(cx, top + 60, bw, 30, 'peach', 'did it work? pay it today', { r: 6 }));
        kids.push(K.mid(cx, top + 98, rows));
        kids.push(K.cell(cx, top + 124, bw, 30, last[1], last[0], { r: 6, strong: last[1] === 'accent' }));
      } };
    }
    return K.panels(phone, [
      one('A KEY ONLY', 'other date, other key', ['2 payments for one bill', 'accent']),
      one('A KEY AND THE AMOUNT LEFT', 'amount left: $0.00', ['1 payment, then a refusal', 'mint'])
    ], 'The same two requests with two versions of the tool. The user asks to pay BILL-1001 on its due date, then asks to pay it today. With a key only, the second request has another date, so it gets another key, and the bill gets 2 payments. With the key and the amount left, the second request finds nothing left to pay, so the bill keeps 1 payment and the tool refuses.');
  }

  /* models · chart. Claim: no double payment in either model, and most misses are a question. Reason: question 1, counts of
     120 tries on one scale. The accent is the wrong payments. */
  function models(phone) {
    return K.split(phone, 'WHAT 120 TRIES LEFT IN THE TABLE', [
      { t: 'qwen3.5:4b', v: 7 + ' asked, ' + 1 + ' wrong', parts: [[112, 'mint', 112 + ' right of 120'], [7, 'stone', ''], [1, 'accent', '']] },
      { t: 'qwen3.5:9b', v: 12 + ' asked, ' + 2 + ' wrong', parts: [[106, 'mint', 106 + ' right of 120'], [12, 'stone', ''], [2, 'accent', '']] }
    ], 'Two bars with 120 tries each, 20 for each of six requests, with approval always yes. With qwen3.5:4b, ' + 112 + ' tries are right, ' + 7 + ' make no payment, and ' + 1 + ' make a wrong payment. With qwen3.5:9b, ' + 106 + ' are right, ' + 12 + ' make no payment, and ' + 2 + ' make a wrong payment. No try paid a bill twice.');
  }

  /* test · flow. Claim: the test reads the table, not the reply, and repeats each request. Reason: question 5, one test run
     moves through stages. The accent is the read of the table. */
  function test(phone) {
    return K.flow(phone, [
      { t: 'reset the data', m: 'stone' },
      { t: 'type the request', m: 'peach' },
      { t: 'say yes', m: 'sky' },
      { t: 'read the table', m: 'accent' }
    ], ['', '', ''], 'One test run in four stages: reset the data, type the request, say yes to each payment, then read the payments table and compare it with the expected rows. The test does this 20 times for each request.', '20 times');
  }

  window.LESSON_FIGS = { request: request, call: call, twice: twice, models: models, test: test };
})();
