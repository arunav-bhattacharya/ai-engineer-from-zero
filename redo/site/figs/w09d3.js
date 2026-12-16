/* w09d3 · Multi-agent setups: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from the Google Research study of parts 2 and 3: +81% on Finance-Agent, -39% to -70% on PlanCraft. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* sides · chart. Claim: the same design gains on parallel work and loses on sequential work. Reason: amounts on two sides of zero
     (question 1). The accent is the loss on PlanCraft, the evidence of part 3. The PlanCraft bar is a range: solid to -39%, dashed to -70%. */
  function sides(phone) {
    var s = K.size(phone), C = s.C, kids = [], half = phone ? 130 : 220, zx = C - (phone ? 0 : 20), sc = half / 100, bh = 28, y1 = 50, y2 = 140;
    function X(v) { return zx + v * sc; }
    kids.push(O.el('path', { d: 'M' + zx + ' ' + (y1 - 34) + 'V' + (y2 + 34), stroke: 'var(--d-ink)', 'stroke-width': O.SW }), K.mid(zx, y2 + 52, '0'));
    kids.push(K.rect(zx, y1 - bh / 2, X(81) - zx, bh, 'mint', 3), K.mid((zx + X(81)) / 2, y1 - 22, 'Finance-Agent'), K.mid((zx + X(81)) / 2, y1 + 32, '+81%', { strong: true }));
    kids.push(K.rect(X(-70), y2 - bh / 2, X(-39) - X(-70), bh, 'gone', 3), K.rect(X(-39), y2 - bh / 2, zx - X(-39), bh, 'accent', 3));
    kids.push(K.mid((zx + X(-70)) / 2, y2 - 22, 'PlanCraft'), K.mid(Math.min((zx + X(-70)) / 2, zx - (phone ? 72 : 62)), y2 + 32, '\u221239% to \u221270%', { strong: true }));
    if (!phone) kids.push(O.note(zx + 12, y2 + 4.5, 'each step depends on the last'), O.note(zx - 12, y1 + 4.5, 'parts run in parallel', { anchor: 'end' }));
    return { svg: O.svg(s.W, y2 + 64, 'Change against one agent, on two benchmarks. On Finance-Agent, where the parts run in parallel, a central orchestrator improved results by 81%. On PlanCraft, where each step depends on the last, every multi-agent variant did worse, by 39% to 70%.', kids), legend: null };
  }

  window.LESSON_FIGS = { sides: sides };
})();
