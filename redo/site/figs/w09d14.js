/* w09d14 · Check a plan before it runs: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The steps and the references come from flow/plans/pay_city_power.json in the worked example. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* graph · flow. Claim: the references give the order, and the written order does not count. Reason: the plan goes step by step, and each reference is an arrow. The accent is the step that is first in the file and last in the run. */
  function graph(phone) {
    var s = K.size(phone), C = s.C, bw = phone ? 134 : 136, kids = [];
    var at = phone ? { find: [C - 80, 38], balance: [C + 80, 38], propose: [C, 160], notify: [C, 272] } : { find: [92, 50], balance: [92, 152], propose: [C, 101], notify: [608, 101] };
    [['find', 'second in the file', 'runs first', 'sky'], ['balance', 'third in the file', 'runs second', 'sky'], ['propose', 'last in the file', 'runs third', 'sky'], ['notify', 'first in the file', 'runs last', 'accent']].forEach(function (b) {
      var p = at[b[0]]; kids.push(K.cell(p[0], p[1], bw, 50, b[3], b[0], { s: b[1], r: 7 }));
      kids.push(phone && (b[0] === 'propose' || b[0] === 'notify') ? O.note(p[0] + bw / 2 + 10, p[1] + 4, b[2], { strong: b[3] === 'accent' }) : K.mid(p[0], p[1] + 43, b[2], { strong: b[3] === 'accent' }));
    });
    if (phone) {
      kids.push(O.link([[C - 80, 90], [C - 32, 127]], 'call', false), O.link([[C + 80, 90], [C + 32, 127]], 'call', false), O.link([[C, 190], [C, 239]], 'call', false));
      kids.push(O.note(C - 70, 121, '$find.bill', { anchor: 'end', code: true }), O.note(C + 66, 121, '$balance.usd', { code: true }), O.note(C + 12, 219, '$propose.request_id', { code: true }));
      kids.push(O.el('rect', { x: 18, y: 160, width: 2, height: 2, fill: 'none' }));
    } else {
      kids.push(O.link([[166, 52], [274, 90]], 'call', false), O.link([[166, 150], [274, 112]], 'call', false), O.link([[424, 101], [532, 101]], 'call', false));
      kids.push(K.mid(232, 54, '$find.bill', { code: true }), K.mid(232, 158, '$balance.usd', { code: true }), K.mid(C + 129, 64, '$propose.request_id', { code: true }));
    }
    return { svg: O.svg(s.W, phone ? 310 : 210, 'A plan with four steps and an arrow for each reference. Propose reads the bill from find and the dollars from balance. Notify reads the request id from propose. In the file, notify is first, find is second, balance is third and propose is last. In the run, find is first, balance is second, propose is third and notify is last.', kids), legend: null };
  }

  window.LESSON_FIGS = { graph: graph };
})();
