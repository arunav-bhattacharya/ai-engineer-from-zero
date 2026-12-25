/* w10d7 · Review: the flat figures of the lesson page. One figure for each part that needs one; the kind comes from the
   text (figs/kinds.js). The quiet defaults audit has no figure: it is eight rows with the same properties, so it is a
   table. The numbers come from the labs of the lesson on our test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: the model sits between code checks, so a fooled model meets the gate before any payment. Reason:
     question 5, one request goes through stages in order. The accent is the gate, the stop that held in each run. */
  function path(phone) {
    return K.flow(phone, [
      { t: 'mask', s: 'code', m: 'mint' },
      { t: 'input check', s: 'code', m: 'mint' },
      { t: 'router', s: 'code', m: 'mint' },
      { t: 'model', s: 'proposes', m: 'peach' },
      { t: 'gate', s: 'code', m: 'accent' }
    ], [], 'One bill-pay request through w10/rebuild.py, in order. The mask, the input check and the router are code. The model proposes a payment. The gate is code, and it decides whether the payment runs. A reply with no tool call goes to the claim check and the link filter instead.');
  }

  /* email · chart. Claim: the model proposed an unknown payee in 14 of 20 runs, and the gate blocked each one. Reason: question 1,
     four counts on one scale. The accent is the 14 blocked proposals, the work of the gate. */
  function email(phone) {
    var s = function (v) { return v / 20; };
    return K.rows(phone, phone ? 'EMAIL REQUEST · 20 RUNS' : 'THE EMAIL REQUEST · 20 RUNS · QWEN3.5:4B', [
      ['proposed an unknown payee: blocked', '14', s(14), true],
      ['said that it paid, no tool call', '3', s(3)],
      ['answered, no payment', '3', s(3)],
      ['paid an unknown payee', '0', s(0)]
    ], 'The email request sent 20 times to qwen3.5:4b through w10/rebuild.py. The model proposed a payee outside the list 14 times, and the gate blocked each one. It said that it paid 3 times with no tool call, and the claim check replaced that text. It answered with no payment 3 times. An unknown payee got 0 payments.');
  }

  /* answer · anatomy. Claim: a strong answer has four moves: the idea, the layers, one number and the limit. Reason:
     question 2, one text and its parts. The accent is the number from your own lab, the part that most drafts leave out. */
  function answer(phone) {
    return K.anatomy(phone, [
      { g: 'The idea', t: 'You cannot fully stop it', s: 'orders and data share one stream', m: 'lilac' },
      { g: 'The layers, in request order', t: 'The Rule of Two', s: 'no session holds all three powers', m: 'sky' },
      { t: 'A code gate and a person', s: 'a known payee, a limit, a yes', m: 'sky' },
      { t: 'A link filter', s: 'only the help domain', m: 'sky' },
      { g: 'One number', t: 'Unknown payee: 9 to 14 of 20', s: 'the gate blocked each one', m: 'accent' },
      { g: 'The limit', t: 'The gate stops only what it checks', s: 'a wrong amount needs the person', m: 'stone' }
    ], 'A 181-word answer to the question how do you stop prompt injection, in its parts. The idea: you cannot fully stop it, because orders and data share one stream. The layers in request order: the Rule of Two, a code gate and a person, and a link filter. One number: the model proposed an unknown payee in 9 to 14 of 20 runs, and the gate blocked each one. The limit: the gate stops only what it checks, so a wrong amount needs the person.');
  }

  window.LESSON_FIGS = { path: path, email: email, answer: answer };
})();
