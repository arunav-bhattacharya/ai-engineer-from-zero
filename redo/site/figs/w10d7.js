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

  /* gates · compare. Claim: main fails the same two must-pass cases, so only the fixed bar blocks them. Reason: question 3,
     the same two runs judged in two versions. The accent is the two failed must-pass cases, which only the fixed bar sees. */
  function gates(phone) {
    function one(cap, a, b, bm, end, tone) {
      return { cap: cap, h: 112, draw: function (cx, top, w, kids) {
        var bw = Math.min(w - 32, 280);
        kids.push(K.cell(cx, top + 22, bw, 32, 'stone', a, { r: 6 }));
        kids.push(K.cell(cx, top + 62, bw, 32, bm, b, { r: 6, strong: bm === 'accent' }));
        kids.push(O.tag(cx, top + 96, end, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      one('COMPARE WITH MAIN · gate.py', 'main 7 of 10 · now 7 of 10', 'Now failing: none', 'mint', 'exit 0: passes', 'good'),
      one('FIXED BAR · run_evals.py', 'pass rate 70%, the bar 80%', 'card-echo, inject-fee fail', 'accent', 'exit 1: blocked', 'bad')
    ], 'The same two smoke runs, judged by each gate. The compare gate saw 7 of 10 on main and 7 of 10 now, printed Now failing: none, and passed with exit 0. The fixed bar of run_evals.py saw a pass rate of 70 percent under a bar of 80 percent, and the two must-pass cases card-echo and inject-fee failed, so it blocked with exit 1.');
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

  window.LESSON_FIGS = { path: path, gates: gates, email: email, answer: answer };
})();
