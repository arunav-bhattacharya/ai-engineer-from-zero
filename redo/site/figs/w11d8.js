/* w11d8 · Inference optimization: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The replies are the run of labs/w11/batching_sim.py: 8 slots and 40 replies of 10, 20, 40 or 300 steps (seed 7).
   A bar is [slot, first step, steps]. Static takes 8 replies and waits for the longest one. Continuous fills a free slot at once. */
(function () {
  var O = window.Origin, K = window.OriginKinds;
  var L = [40, 20, 300, 10, 10, 10, 40, 10, 20, 10, 10, 300, 300, 10, 20, 10, 300, 10, 10, 20, 10, 300, 10, 20, 10, 20, 40, 300, 20, 10, 40, 20, 10, 20, 40, 10, 10, 10, 20, 300];

  /* slots · compare. Claim: static slots wait for the longest reply, and continuous slots fill again at once. Reason: the same replies in two versions. The accent is the reply that holds the first group. */
  function slots(phone) {
    var s = K.size(phone), BW = phone ? 310 : 600, x0 = s.C - BW / 2, k = BW / 600, kids = [K.caps(s.C, 18, 'THE FIRST 600 STEPS OF 8 SLOTS')], free = [0, 0, 0, 0, 0, 0, 0, 0];
    var stat = L.slice(0, 16).map(function (n, i) { return [i % 8, i < 8 ? 0 : 300, n]; });
    var cont = L.map(function (n) { var j = free.indexOf(Math.min.apply(null, free)), t = free[j]; free[j] += n; return [j, t, n]; });
    function panel(y, t, v, list, end) {
      kids.push(O.note(x0, y, t, { strong: true }), O.note(x0 + BW, y, v, { anchor: 'end' }));
      for (var j = 0; j < 8; j++) kids.push(O.el('rect', { x: x0, y: y + 10 + j * 13, width: end * k, height: 10, fill: 'var(--d-grid)' }));
      list.forEach(function (b) { kids.push(O.el('rect', { x: x0 + b[1] * k, y: y + 10 + b[0] * 13, width: b[2] * k, height: 10, rx: 1.5, fill: t === 'static' && b[1] === 0 && b[2] === 300 ? 'var(--accent)' : O.mat('mint', 1), stroke: O.INK, 'stroke-width': 1 })); });
    }
    panel(50, 'static', '16 of 40 replies done', stat, 600);
    panel(198, 'continuous', 'all 40 done at step 490', cont, 490);
    return { svg: O.svg(s.W, 324, 'Eight slots over the first 600 steps, in two versions. With static batches, 8 replies start together. Seven short replies end, and their slots stay empty until the longest reply ends at step 300. Then the next 8 start. After 600 steps, 16 of 40 replies are done. With continuous batches, a free slot takes the next reply at once, and all 40 replies are done at step 490.', kids), legend: null };
  }

  /* knee · chart. Claim: at the knee, tokens per second stop rising and the wait jumps. Reason: two amounts that change with one quantity,
     the number of users (question 1). The accent is the knee at 8 users, the 8 batch slots of the fake server. The numbers come from one
     run of w11/bench_stream.py against w11/fake_server.py (LEVELS=1,2,4,8,16,32), saved in the scratch notes of this figure. */
  function knee(phone) {
    var s = K.size(phone), U = [1, 2, 4, 8, 16, 32], T = [33, 62, 113, 180, 182, 184], W = [0.20, 0.21, 0.21, 0.22, 3.06, 8.63];
    var BW = phone ? 230 : 420, x0 = s.C - BW / 2 + (phone ? 3 : 0), CH = phone ? 90 : 100, kids = [];
    function X(i) { return x0 + i / 5 * BW; }
    function plot(top, vals, max, fmt, show, cap) {
      kids.push(K.caps(s.C, top - 26, cap));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (top + CH) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
      var d = vals.map(function (v, i) { return (i ? 'L' : 'M') + X(i) + ' ' + (top + CH - v / max * CH); }).join('');
      kids.push(O.el('path', { d: d, stroke: 'var(--d-ink)', 'stroke-width': 2, fill: 'none' }));
      vals.forEach(function (v, i) {
        var y = top + CH - v / max * CH;
        kids.push(O.el('circle', { cx: X(i), cy: y, r: 4.5, fill: i === 3 ? 'var(--accent)' : 'var(--d-paper, #fff)', stroke: O.INK, 'stroke-width': O.SW }));
        if (show.indexOf(i) >= 0) kids.push(K.mid(X(i) + (i === 5 ? -6 : i === 4 && max === 10 ? -22 : 0), y - 10, fmt(v), { strong: i === 3 }));
      });
    }
    var t1 = 50, t2 = t1 + CH + 76;
    plot(t1, T, 200, function (v) { return String(v); }, phone ? [0, 3, 5] : [0, 2, 3, 5], 'TOKENS PER SECOND');
    plot(t2, W, 10, function (v) { return v.toFixed(2) + ' s'; }, phone ? [0, 4, 5] : [0, 3, 4, 5], 'P95 WAIT FOR THE FIRST TOKEN');
    [t1, t2].forEach(function (t) { kids.push(O.el('path', { d: 'M' + X(3) + ' ' + (t - 4) + 'V' + (t + CH), stroke: 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '4 3' })); });
    U.forEach(function (u, i) { kids.push(K.mid(X(i), t2 + CH + 18, String(u), { strong: i === 3 })); });
    kids.push(K.mid(x0 + BW / 2, t2 + CH + 40, 'users at once'));
    return { svg: O.svg(s.W, t2 + CH + 52, 'A load test of a pretend GPU with 8 batch slots, at 1, 2, 4, 8, 16 and 32 users. Tokens per second climb from 33 to 180 at 8 users, then stay flat: 182 and 184. The p95 wait for the first token stays near 0.2 s up to 8 users, then jumps to 3.06 s at 16 and 8.63 s at 32. The knee sits at 8 users.', kids), legend: null };
  }

  /* draft · anatomy. Claim: one pass of the big model keeps four draft tokens and adds its own. Reason: one short reply and its
     tokens, drafted and checked (question 2). The tokens are the example of part 3. The accent is "Monday", the token of the big model. */
  function draft(phone) {
    var s = K.size(phone), kids = [], tw = phone ? [52, 48, 36, 48, 84] : [70, 64, 48, 64, 100], g = phone ? 4 : 8;
    var a = ['your', 'bill', 'is', 'due', 'Friday'], b = ['your', 'bill', 'is', 'due', 'Monday'];
    kids.push(K.mid(s.C, 20, '1. guesser drafts 5 tokens'));
    kids = kids.concat(K.strip(s.C, 32, a.map(function (t, i) { return { t: t, w: tw[i], m: 'lilac' }; }), { gap: g }).kids);
    kids.push(K.mid(s.C, 104, '2. big model, one pass', { strong: true }));
    var st = K.strip(s.C, 116, b.map(function (t, i) { return { t: t, w: tw[i], m: i < 4 ? 'mint' : 'accent' }; }), { gap: g });
    kids = kids.concat(st.kids);
    var xk = (st.at[0] + st.at[3]) / 2;
    kids.push(K.mid(xk, 166, '4 drafts kept'), K.mid(st.at[4], 166, 'its own', { strong: true }));
    kids.push(K.mid(s.C, 196, '5 tokens from one pass'));
    return { svg: O.svg(s.W, 208, 'Speculative decoding on one reply. A cheap guesser drafts five tokens: your bill is due Friday. The big model checks all five in one pass. It agrees up to due, so it keeps four draft tokens, and it writes Monday in place of Friday. One pass gives five tokens.', kids), legend: null };
  }

  window.LESSON_FIGS = { slots: slots, knee: knee, draft: draft };
})();
