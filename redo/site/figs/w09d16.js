/* w09d16 · Fix one branch, keep the rest: the flat figures of the lesson page. The kind comes from
   the text with choose-a-figure.md (figs/kinds.js). The numbers come from w09/graph_repair.py (fake model and qwen3.5:4b),
   from a LangGraph 1.3.3 run on the test Mac, and from arXiv 2605.06365 (marked in its caption as not measured by us). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* dirty · flow. Claim: the old source makes 3 of 6 nodes stale, and the other 3 keep their results. Reason: one run moves
     through the nodes of a graph, and a bad result moves along its arrows (question 5). Butter is a kept result (cache),
     a dashed box is a result that is gone. The accent is the failed node, where the walk starts. */
  function dirty(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 46;
    var N = [['plan', 'plan', 'kept', 'butter'], ['for', 'evidence for', 'failed check', 'accent'], ['against', 'evidence against', 'kept', 'butter'],
      ['fees', 'fee table', 'kept', 'butter'], ['draft', 'draft', 'stale', 'gone'], ['verify', 'verify', 'stale', 'gone']];
    var at, bw;
    if (!phone) {
      at = { plan: [80, 110], 'for': [245, 40], against: [245, 110], fees: [245, 180], draft: [455, 110], verify: [620, 110] };
      bw = { plan: 110, verify: 110, draft: 150, 'for': 150, against: 150, fees: 150 };
    } else {
      at = { plan: [C, 30], 'for': [C - 108, 128], against: [C, 128], fees: [C + 108, 128], draft: [C, 226], verify: [C, 318] };
      bw = { plan: 150, verify: 150, draft: 150, 'for': 100, against: 100, fees: 100 };
      N[1][1] = 'for'; N[2][1] = 'against'; N[1][2] = 'failed';
    }
    N.forEach(function (b) { var p = at[b[0]]; kids.push(K.cell(p[0], p[1], bw[b[0]], bh, b[3], b[1], { s: b[2], r: 7 })); });
    function edge(a, b) {   // links into draft end at three points of its side, so no two heads meet
      var p = at[a], q = at[b], h = bh / 2, d = b === 'draft' ? (p[phone ? 0 : 1] - q[phone ? 0 : 1]) * (phone ? 0.3 : 0.17) : 0;
      if (!phone) kids.push(O.link([[p[0] + bw[a] / 2 + 5, p[1]], [q[0] - bw[b] / 2 - 8, q[1] + d]], 'call', false));
      else kids.push(O.link([[p[0], p[1] + h + 5], [q[0] + d, q[1] - h - 8]], 'call', false));
    }
    ['for', 'against', 'fees'].forEach(function (b) { edge('plan', b); edge(b, 'draft'); });
    edge('draft', 'verify');
    return { svg: O.svg(s.W, phone ? 350 : 214, 'The research graph of the lab. Plan feeds three parallel branches: evidence for, evidence against and the fee table. The three branches feed the draft, and the draft feeds verify. The check fails evidence for. The walk marks evidence for, draft and verify as stale, so they run again. Plan, evidence against and the fee table keep their results.', kids), legend: null };
  }

  /* key · anatomy. Claim: change one field of the key, and the node runs again. Reason: one piece of data and its parts
     (question 2). The fields come from run() in w09/graph_repair.py. The accent is the parent outputs: the field that carries
     the fix from evidence for down to draft. */
  function key(phone) {
    return K.anatomy(phone, [
      { g: 'the key of draft: a SHA-256 hash', t: 'name: draft', s: 'one key for each node', m: 'lilac' },
      { t: 'prompt template', s: 'a fixed prompt gives a new key', m: 'lilac' },
      { t: 'model: qwen3.5:4b', s: 'a new model gives a new key', m: 'lilac' },
      { t: 'question', s: 'the input of the graph', m: 'peach' },
      { t: 'parent keys', s: 'a parent with a new key', m: 'butter' },
      { t: 'parent output hashes', s: 'the fix reaches draft here', m: 'accent' }
    ], 'The key of the node draft is a SHA-256 hash of six fields: the node name, the prompt template, the model name, the question, the keys of its parents and a hash of each parent output. A change in any field gives a new key, so the node runs again. The parent output hashes carry the fix of evidence for down to draft and then to verify.');
  }

  /* savings · chart. Claim: replay saved about 30 times on a side branch and 1.35 times on a middle edit. Reason: four numbers
     to compare (question 1). Source: arXiv 2605.06365, the lower of its two loops. The accent is the side-branch replay. */
  function savings(phone) {
    var M = 11655;
    return K.rows(phone, 'INPUT TOKENS FOR ONE UPDATE', [
      [phone ? 'side branch: loop' : 'side branch: agent loop', '11,655', 1],
      [phone ? 'side branch: replay' : 'side branch: replay by key', '382', 382 / M, true],
      [phone ? 'middle edit: loop' : 'middle edit: agent loop', '11,404', 11404 / M],
      [phone ? 'middle edit: replay' : 'middle edit: replay by key', '8,461', 8461 / M]
    ], 'Input tokens for one update, from arXiv 2605.06365. An update in an unrelated branch: 11,655 tokens with an agent loop, 382 with replay by node key, about 30 times fewer. An edit in the middle of the graph: 11,404 tokens with the loop and 8,461 with replay, about 1.35 times fewer.');
  }

  /* merge · compare. Claim: a shared write lost 1 of 2 edits, and drafts with a merge lost none. Reason: the same two edits in
     two versions (question 3). From part C of w09/graph_repair.py. The accent is the lost edit. */
  function merge(phone) {
    function memo(cx, y, w, rows, kids) {
      rows.forEach(function (r, i) { kids.push(K.cell(cx, y + i * 28, w, 24, r[1], r[0], { r: 4, strong: r[1] === 'accent' })); });
    }
    function branches(cx, top, w, kids) {
      var bw = Math.min(w / 2 - 14, 120);
      kids.push(K.cell(cx - bw / 2 - 6, top + 18, bw, 40, 'sky', 'A: intro', { s: 'read memo v1', r: 6 }));
      kids.push(K.cell(cx + bw / 2 + 6, top + 18, bw, 40, 'sky', 'B: risks', { s: 'read memo v1', r: 6 }));
      return bw;
    }
    return K.panels(phone, [
      { cap: 'SHARED WRITE', h: 220, draw: function (cx, top, w, kids) {
        var bw = branches(cx, top, w, kids), mw = Math.min(w - 40, 220);
        kids.push(O.link([[cx - bw / 2 - 6, top + 43], [cx - 30, top + 106]], 'call', false), O.link([[cx + bw / 2 + 6, top + 43], [cx + 30, top + 106]], 'call', false));
        memo(cx, top + 126, mw, [['intro: edit of A lost', 'accent'], ['body', 'lilac'], ['risks: B', 'lilac']], kids);
        kids.push(K.mid(cx, top + 222, 'B wrote the full memo last'));
      } },
      { cap: 'DRAFTS AND A MERGE', h: 220, draw: function (cx, top, w, kids) {
        var bw = branches(cx, top, w, kids), mw = Math.min(w - 40, 220);
        kids.push(O.link([[cx - bw / 2 - 6, top + 43], [cx - 30, top + 72]], 'call', false), O.link([[cx + bw / 2 + 6, top + 43], [cx + 30, top + 72]], 'call', false));
        kids.push(K.cell(cx, top + 92, mw, 26, 'mint', 'merge: 0 conflicts', { r: 5 }));
        memo(cx, top + 126, mw, [['intro: A', 'lilac'], ['body', 'lilac'], ['risks: B', 'lilac']], kids);
        kids.push(K.mid(cx, top + 222, 'each draft holds its base hash'));
      } }
    ], 'Two branches change two sections of one memo. Both read memo version 1. With a shared write, each branch writes the full memo back, and B writes last, so the intro of A is lost. With drafts and a merge step, each branch sends only its section with the base hash, the merge finds 0 conflicts, and the memo has the intro of A and the risks of B.');
  }

  window.LESSON_FIGS = { dirty: dirty, key: key, savings: savings, merge: merge };
})();
