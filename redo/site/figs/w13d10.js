/* w13d10 · Roll back a bad release: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The times come from the offline drill (helper/drill.py), measured after the alert: the bad revision gets payment requests at
   6, 18 and 30 seconds. The traffic change takes 30 seconds, and the kill switch takes 1 second. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* harm · compare. Claim: the kill switch stops wrong requests in 1 second, and the traffic change takes 30. Reason: the same 30 seconds
     in two versions (question 3). The accent is the wrong payment proposals that the starter lets through. */
  function harm(phone) {
    var BW = phone ? 236 : 250, hits = [6, 18, 30];
    function side(kill) {
      return function (cx, top, w, kids) {
        var x0 = cx - BW / 2, y = top + 70;
        function X(t) { return x0 + t / 30 * BW; }
        kids.push(O.el('path', { d: 'M' + x0 + ' ' + y + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
        [0, 6, 18, 30].forEach(function (t) { kids.push(K.mid(X(t), y + 20, t + ' s')); });
        if (kill) kids.push(K.rect(X(0), y - 50, X(1) - X(0) + 3, 16, 'mint', 3), O.note(X(1) + 10, y - 37.5, 'kill switch: 1 s', { strong: true }));
        else kids.push(K.rect(X(0), y - 50, BW, 16, 'stone', 3), K.mid(cx, y - 58, 'traffic change: 30 s'));
        hits.forEach(function (t) {
          kids.push(O.el('rect', { x: X(t) - 7, y: y - 22, width: 14, height: 14, rx: 3, fill: kill ? 'none' : 'var(--accent)', stroke: kill ? 'var(--d-quiet)' : O.INK, 'stroke-width': O.SW }));
        });
        kids.push(O.tag(cx, y + 50, kill ? 'payments paused: 0 proposals' : '3 wrong proposals', { tone: kill ? 'good' : 'bad' }));
      };
    }
    return K.panels(phone, [{ cap: 'STARTER: MOVE THE TRAFFIC', h: 150, draw: side(false) }, { cap: 'RUNBOOK: KILL SWITCH FIRST', h: 150, draw: side(true) }],
      'The 30 seconds after the alert, in two versions. The starter moves the traffic back, which takes 30 seconds. Payment requests reach the bad revision at 6, 18 and 30 seconds, so 3 wrong proposals go out. The runbook turns the kill switch on in 1 second. The same three requests get a paused reply, and no proposal goes out.');
  }

  window.LESSON_FIGS = { harm: harm };
})();
