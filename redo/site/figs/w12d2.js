/* w12d2 · Design: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The parts and the rules come from the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* paths · flow (a decision). Claim: only one path reaches the money, and code guards it. Reason: one message moves through a router to one of three paths, and one path goes on. The accent is the executor, where the money rules are. */
  function paths(phone) {
    var s = K.size(phone), kids = [], step = phone ? 112 : 216, bw = phone ? 104 : 176;
    kids.push(K.cell(s.C, 32, 200, 36, 'peach', 'a message', { r: 7 }), O.link([[s.C, 55], [s.C, 76]], 'call', false));
    kids.push(K.cell(s.C, 107, 200, 46, 'sky', 'router', { s: 'one cheap call', r: 7, strong: true }));
    [['policy', phone ? 'workflow' : 'a workflow', 'mint'], ['account', phone ? 'small agent' : 'a small agent', 'mint'], ['other', phone ? 'handoff' : 'a handoff', 'stone']].forEach(function (p, i) {
      var x = s.C + (i - 1) * step;
      kids.push(O.link([[s.C + (i - 1) * (phone ? 50 : 70), 135], [x, 178]], 'call', false), K.cell(x, 210, bw, 46, p[2], p[0], { s: p[1], r: 7, strong: true }));
    });
    kids.push(O.link([[s.C, 238], [s.C, 254]], 'call', false), O.tag(s.C, 272, 'a person says yes'), O.link([[s.C, 288], [s.C, 304]], 'call', false));
    kids.push(K.cell(s.C, 337, 250, 50, 'accent', 'executor', { s: 'checks the rules, then pays', r: 7, strong: true }));
    return { svg: O.svg(s.W, 378, 'The design of the helper. A message goes to the router, one cheap call. The router picks one of three paths: policy, which is a workflow, account, which is a small agent, or other, which is a handoff. Only the account path goes on. After a person says yes, the executor checks the money rules in code, and then it pays.', kids), legend: null };
  }

  window.LESSON_FIGS = { paths: paths };
})();
