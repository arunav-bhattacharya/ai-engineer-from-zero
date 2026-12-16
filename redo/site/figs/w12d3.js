/* w12d3 · Build the core: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The values of the tool call come from the try box of the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* stub · compare. Claim: one part changes, and the rest keeps running. Reason: the same skeleton in two versions. The accent is the real part that replaces the stub. */
  function stub(phone) {
    function side(cap, t, sub, on) {
      return { cap: cap, h: 250, draw: function (cx, top, w, kids) {
        [['peach', 'a message', null], ['sky', 'router', null], [on ? 'accent' : 'gone', t, sub], ['lilac', 'one trace line', null]].forEach(function (c, i) {
          var y = [20, 82, 152, 222][i], h = i === 2 ? 46 : 32, up = [0, 62, 70, 70][i], ph = i === 3 ? 46 : 32;
          kids.push(K.cell(cx, top + y, 230, h, c[0], c[1], { s: c[2], r: 7, strong: i === 2 }));
          if (i) kids.push(O.link([[cx, top + y - up + ph / 2 + 5], [cx, top + y - h / 2 - 8]], 'call', false));
        });
      } };
    }
    return K.panels(phone, [side('THIS LESSON', 'a policy stub', 'gives one fixed answer', false), side('A LATER LESSON', 'the RAG bot', 'reads the docs', true)],
      'The skeleton in two versions. In this lesson, a message goes to the router, then to a policy stub that gives one fixed answer, and then one trace line is written. In a later lesson, the RAG bot that reads the docs replaces the stub. The message, the router and the trace line stay the same.');
  }

  /* shape · anatomy. Claim: a call can have the right shape and still break your rules. Reason: one tool call and its fields. The accent is the amount, the field that breaks the $10,000 rule. */
  function shape(phone) {
    return K.anatomy(phone, [
      { g: 'THE SCHEMA PASSES EACH FIELD', t: 'bill_id: BILL-1001', s: 'no rule is broken', m: 'mint' },
      { t: 'amount_usd: 20000.0', s: 'a number, but over $10,000', m: 'accent' },
      { t: 'pay_date: 2020-01-01', s: 'a date, but in the past', m: 'peach' }
    ], 'One tool call with three fields. The schema passes each field. The bill id breaks no rule. The amount, 20,000 dollars, is a number, but it is over the limit of 10,000 dollars. The pay date, the first of January 2020, is a date, but it is in the past.');
  }

  window.LESSON_FIGS = { stub: stub, shape: shape };
})();
