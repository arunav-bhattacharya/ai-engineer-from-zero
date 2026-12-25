/* The flat figures of the w09d16 concept video (Origin kinds, redo/site/figs/kinds.js). st.beat moves the accent to the
   thing that the voice names. Numbers: w09/graph_repair.py (fake model, and qwen3.5:4b in the lesson text) and the
   LangGraph 1.3.3 run of the lesson text.
   graphmap · flow. Claim: the newsroom is a graph of six nodes, and each arrow is one read. Reason: one run moves through
     the nodes of a graph (choose-a-figure question 5). The boxes are those of the lesson figure dirty.
   graphstale · flow. Claim: the old source makes 3 of 6 nodes stale, and the other 3 keep their results. Reason: a bad
     result moves along the arrows (question 5). The accent follows the node that the voice names.
   graphroot · flow. Claim: a failed root makes all six nodes stale. Reason: the same walk from another start (question 5).
   cost · chart. Claim: the repair made half of the calls, and used about 60% of the tokens. Reason: numbers to compare
     (question 1), on one scale: the part of a full rerun.
   forkrun · compare. Claim: a fork ran 5 nodes again, the default cache 5, a key on the read fields 3. Reason: the same
     graph in three versions (question 3). The accent is the count of the version that the voice names.
   stamp · flow. Claim: an edit after the check makes the pass stale, and the ship refuses it. Reason: one memo changes
     state from the check to the ship (question 5). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  var AT = { plan: [80, 110], 'for': [245, 40], against: [245, 110], fees: [245, 180], draft: [455, 110], verify: [620, 110] };
  var BW = { plan: 110, verify: 110, draft: 150, 'for': 150, against: 150, fees: 150 };
  var NAME = { plan: 'plan', 'for': 'evidence for', against: 'evidence against', fees: 'fee table', draft: 'draft', verify: 'verify' };
  // look: node -> [material, small text]
  function graph(look, aria) {
    var s = K.size(false), kids = [], bh = 46;
    Object.keys(AT).forEach(function (k) { var p = AT[k], l = look[k] || ['stone', '']; kids.push(K.cell(p[0], p[1], BW[k], bh, l[0], NAME[k], { s: l[1], r: 7 })); });
    function edge(a, b) {   // links into draft end at three points of its side, so no two heads meet
      var p = AT[a], q = AT[b], d = b === 'draft' ? (p[1] - q[1]) * 0.17 : 0;
      kids.push(O.link([[p[0] + BW[a] / 2 + 5, p[1]], [q[0] - BW[b] / 2 - 8, q[1] + d]], 'call', false));
    }
    ['for', 'against', 'fees'].forEach(function (b) { edge('plan', b); edge(b, 'draft'); });
    edge('draft', 'verify');
    return { svg: O.svg(s.W, 214, aria, kids), legend: null };
  }

  function graphmap(phone, st) {
    var b = st ? st.beat : 0, L = {};
    var role = { plan: 'lists the facts', 'for': 'reads the plan', against: 'reads the plan', fees: 'reads the plan', draft: 'writes the memo', verify: 'checks the memo' };
    Object.keys(AT).forEach(function (k) { L[k] = ['lilac', role[k]]; });
    var on = [[], ['plan'], ['for', 'against', 'fees'], ['draft'], ['verify']][Math.min(b, 4)];
    on.forEach(function (k) { L[k] = ['accent', role[k]]; });
    return graph(L, 'The research graph of the lab: six nodes. Plan lists the facts to check. Evidence for, evidence against and the fee table run in parallel, and each one reads the plan. The draft reads the three branches and writes the memo. Verify reads the memo and checks it.');
  }

  function graphstale(phone, st) {
    var b = st ? st.beat : 4, L = { plan: ['stone', ''], 'for': ['stone', ''], against: ['stone', ''], fees: ['stone', ''], draft: ['stone', ''], verify: ['stone', ''] };
    L['for'] = [b === 0 ? 'accent' : 'peach', 'failed check'];
    if (b >= 1) L.draft = [b === 1 ? 'accent' : 'gone', 'stale'];
    if (b >= 2) L.verify = [b === 2 ? 'accent' : 'gone', 'stale'];
    if (b >= 3) ['plan', 'against', 'fees'].forEach(function (k) { L[k] = [b === 3 ? 'accent' : 'butter', 'kept']; });
    return graph(L, 'The check fails evidence for. The draft reads it and verify reads the draft, so the walk marks evidence for, draft and verify as stale. Plan, evidence against and the fee table never read the old source, so they keep their results.');
  }

  function graphroot(phone, st) {
    var b = st ? st.beat : 1, L = { plan: [b === 0 ? 'accent' : 'peach', 'failed check'] };
    ['for', 'against', 'fees', 'draft', 'verify'].forEach(function (k) { L[k] = b === 0 ? ['stone', ''] : ['gone', 'stale']; });
    return graph(L, 'The check fails plan, the root. Each other node reads the plan, directly or through other nodes, so the walk marks all six nodes as stale. The repair costs as much as a full rerun.');
  }

  function cost(phone, st) {
    var on = { 2: 3, 3: 1, 4: 3 }[st ? st.beat : 2];
    return K.rows(phone, 'qwen3.5:4b, 3 runs · part of a full rerun', [
      ['full rerun: calls', '6', 1, on === 0, 'lilac'],
      ['repair: calls', '3', 0.5, on === 1],
      ['full rerun: tokens', '1,053 to 1,094', 1, on === 2, 'lilac'],
      ['repair: tokens', '622 to 634', 634 / 1094, on === 3]
    ], 'On qwen3.5:4b, over three runs: a full rerun made 6 calls and used 1,053 to 1,094 tokens. The repair made 3 calls, half of them, and used 622 to 634 tokens, about 60% of a full rerun.');
  }

  function forkrun(phone, st) {
    var names = ['plan', 'ev_for', 'ev_against', 'fees', 'draft', 'verify'], on = [0, 1, 1, 2, 2][st ? Math.min(st.beat, 4) : 2];
    function panel(cap, ran, count, i) {
      return { cap: cap, h: 6 * 26 + 44, draw: function (cx, top, w, kids) {
        var cw = Math.min(w - 40, 180);
        names.forEach(function (n, j) {
          var r = ran.indexOf(n) >= 0;
          kids.push(K.cell(cx, top + 12 + j * 26, cw, 22, r ? 'peach' : 'butter', n + (r ? ': ran' : ': kept'), { r: 4, strong: false }));
        });
        kids.push(K.cell(cx, top + 12 + 6 * 26 + 10, cw, 26, on === i ? 'accent' : 'stone', count, { r: 5, strong: true }));
      } };
    }
    var five = ['ev_for', 'ev_against', 'fees', 'draft', 'verify'];
    return K.panels(phone, [
      panel('NO CACHE', five, '5 of 6 ran again', 0),
      panel('DEFAULT CACHEPOLICY', five, '5 of 6 ran again', 1),
      panel('KEY ON READ FIELDS', ['ev_for', 'draft', 'verify'], '3 of 6 ran again', 2)
    ], 'The same six nodes in LangGraph 1.3.3, forked after plan with a fix for ev_for. With no cache, the fork ran 5 nodes again. With the default CachePolicy, also 5, because its key reads the full state. With a key_func on the fields that each node reads, 3 ran again: ev_for, draft and verify.');
  }

  function stamp(phone, st) {
    var on = [0, 2][st ? Math.min(st.beat, 1) : 1];
    var B = [['check: PASS', 'memo 939981dd', 'mint'], ['edit', 'adds a TODO line', 'peach'], ['ship: hash again', 'new memo hash', 'sky'], ['STALE', 'nothing ships', 'stone']];
    return K.flow(phone, B.map(function (b, i) { return { t: b[0], s: b[1], m: i === on ? 'accent' : b[2] }; }), [],
      'One memo. The check passes it, and the verdict holds the memo hash 939981dd04ce, the input hashes and the verifier version. Then a branch adds a TODO line. At the ship, the code computes the memo hash again. It is a new hash, so the ship says STALE and nothing ships.');
  }

  window.CONCEPT_FIGS = { graphmap: graphmap, graphstale: graphstale, graphroot: graphroot, cost: cost, forkrun: forkrun, stamp: stamp };
})();
