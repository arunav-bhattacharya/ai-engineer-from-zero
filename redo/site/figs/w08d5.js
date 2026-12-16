/* w08d5 · Agent patterns: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The five patterns are the list of part 1. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* five · compare. Claim: five patterns use the same calls, and only the links differ. Reason: one kind of part in five versions. The accent is the one call that decides the number of parts. */
  function five(phone) {
    var s = K.size(phone), w = phone ? 312 : 214, gap = 14, kids = [], H = 140;
    function row3(cx, y, list, w3, pitch) { list.forEach(function (c, i) { kids.push(K.cell(cx + (i - 1) * pitch, y, w3, 30, c[1], c[0], { r: 6 })); }); }
    function split(cx, y, pitch, to, kind) { [-1, 0, 1].forEach(function (i) { kids.push(O.link([[cx + i * 22, y], [cx + i * (pitch - 4), y + to]], kind && i ? 'ref' : 'call', !!(kind && i))); }); }
    function join(cx, y, pitch, to, kind) { [-1, 0, 1].forEach(function (i) { kids.push(O.link([[cx + i * (pitch - 4), y], [cx + i * 22, y + to]], kind, false)); }); }
    var P = [
      ['1. PROMPT CHAINING', 60, function (cx, y) {
        row3(cx, y, [['call 1', 'mint'], ['call 2', 'mint'], ['call 3', 'mint']], 50, 76);
        [-1, 0].forEach(function (i) { kids.push(O.link([[cx + i * 76 + 29, y], [cx + i * 76 + 43, y]], 'call', false)); });
      }],
      ['2. ROUTING', 108, function (cx, y) {
        kids.push(K.cell(cx, y - 32, 72, 30, 'mint', 'label it', { r: 6 })); split(cx, y - 12, 68, 24, 'one');
        row3(cx, y + 34, [['call A', 'gone'], ['call B', 'mint'], ['call C', 'gone']], 58, 68);
      }],
      ['3. PARALLELIZATION', 140, function (cx, y) {
        kids.push(K.cell(cx, y - 55, 90, 28, 'stone', 'your code', { r: 6 })); split(cx, y - 37, 68, 14);
        row3(cx, y, [['call 1', 'mint'], ['call 2', 'mint'], ['call 3', 'mint']], 58, 68);
        join(cx, y + 19, 68, 15, 'call'); kids.push(K.cell(cx, y + 55, 90, 28, 'stone', 'combine', { r: 6 }));
      }],
      ['4. ORCHESTRATOR-WORKERS', 140, function (cx, y) {
        kids.push(K.cell(cx, y - 55, 90, 28, 'accent', 'lead', { strong: true, r: 6 })); split(cx, y - 37, 68, 14);
        row3(cx, y, [['part 1', 'mint'], ['part 2', 'mint'], ['more?', 'gone']], 58, 68);
        join(cx, y + 19, 68, 15, 'call'); kids.push(K.cell(cx, y + 55, 90, 28, 'mint', 'lead merges', { r: 6 }));
      }],
      ['5. EVALUATOR-OPTIMIZER', 80, function (cx, y) {
        kids.push(K.cell(cx - 66, y, 62, 34, 'mint', 'write', { r: 6 }), K.cell(cx + 66, y, 62, 34, 'mint', 'grade', { r: 6 }));
        kids.push(O.link([[cx - 30, y - 8], [cx + 27, y - 8]], 'call', false), O.link([[cx + 30, y + 8], [cx - 27, y + 8]], 'reply', false), K.mid(cx, y - 18, 'draft'), K.mid(cx, y + 28, 'try again'));
      }]
    ], y = 12;
    P.forEach(function (p, i) {
      var h = (phone ? p[1] : H) + 46, cx = phone ? s.C : i < 3 ? s.C + (i - 1) * (w + gap) : s.C + (i - 3.5) * (w + gap), top = phone ? y : 12 + (i < 3 ? 0 : h + gap);
      kids.push(O.el('rect', { x: cx - w / 2, y: top, width: w, height: h, rx: 10, fill: 'var(--sheet)' }), K.caps(cx, top + 22, p[0]));
      p[2](cx, top + 34 + (phone ? p[1] : H) / 2); y += h + 12;
    });
    return { svg: O.svg(s.W, phone ? y : 2 * (H + 46) + gap + 24, 'Five patterns from the same model calls. Prompt chaining: three calls in a row. Routing: one call labels the input, and only one of three calls runs. Parallelization: your code starts three calls at the same time and combines them. Orchestrator-workers: a lead call decides the parts, some calls do them, and the lead merges. Evaluator-optimizer: one call writes a draft, another grades it, and the loop repeats.', kids), legend: null };
  }

  window.LESSON_FIGS = { five: five };
})();
