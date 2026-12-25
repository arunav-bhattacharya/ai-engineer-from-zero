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
        join(cx, y + 19, 68, 15, 'call'); kids.push(K.cell(cx, y + 55, 110, 28, 'mint', 'lead merges', { r: 6 }));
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

  /* replan · flow. Claim: a bad plan goes back to the planner before any tool runs. Reason: one plan moves through stages and can go
     back (question 5). The stages come from part 5: the planner call, check_plan() in code, the run of the steps, three plans at most.
     The accent is check_plan(). */
  function replan(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 56;
    var boxes = [['planner', 'writes the plan', 'sky'], ['check_plan()', 'plain code', 'accent'], ['run the steps', 'tools act', 'mint']];
    if (!phone) {
      var bw = 160, d = 220, y = 58, xs = [C - d, C, C + d];
      boxes.forEach(function (b, i) {
        kids.push(K.cell(xs[i], y, bw, bh, b[2], b[0], { s: b[1], r: 7 }));
        if (i) kids.push(O.link([[xs[i - 1] + bw / 2 + 5, y], [xs[i] - bw / 2 - 8, y]], 'call', false));
      });
      kids.push(K.mid((xs[0] + xs[1]) / 2, y - bh / 2 - 8, 'plan'), K.mid((xs[1] + xs[2]) / 2, y - bh / 2 - 8, 'checked plan'));
      var yb = y + bh / 2 + 34;
      kids.push(O.link([[xs[1], y + bh / 2 + 6], [xs[1], yb], [xs[0], yb], [xs[0], y + bh / 2 + 8]], 'call', false));
      kids.push(K.mid((xs[0] + xs[1]) / 2, yb - 9, 'bad plan: nothing runs', { strong: true }));
      kids.push(K.mid(xs[2], y + bh / 2 + 22, 'error: new plan'), K.mid(xs[2], y + bh / 2 + 45, 'at most 3 plans'));
      return { svg: O.svg(s.W, yb + 22, aria, kids), legend: null };
    }
    var w = 200, g = 40, x = C - 20, ys = [12 + bh / 2, 12 + bh * 1.5 + g, 12 + bh * 2.5 + 2 * g];
    boxes.forEach(function (b, i) {
      kids.push(K.cell(x, ys[i], w, bh, b[2], b[0], { s: b[1], r: 7 }));
      if (i) kids.push(O.link([[x, ys[i - 1] + bh / 2 + 5], [x, ys[i] - bh / 2 - 8]], 'call', false));
    });
    var xr = x + w / 2 + 28;
    kids.push(O.link([[x + w / 2 + 5, ys[1]], [xr, ys[1]], [xr, ys[0]], [x + w / 2 + 8, ys[0]]], 'call', false));
    var yn = ys[2] + bh / 2;
    kids.push(K.mid(C, yn + 22, 'bad plan: nothing runs', { strong: true }), K.mid(C, yn + 44, 'error: new plan'), K.mid(C, yn + 66, 'at most 3 plans'), O.el('rect', { x: 2 * C - xr, y: ys[0], width: 2, height: 2, fill: 'none' }));
    return { svg: O.svg(s.W, yn + 78, aria, kids), legend: null };
  }
  var aria = 'A plan in three stages. The planner writes the whole plan. check_plan() in plain code checks it. Only a checked plan reaches the run of the steps, where the tools act. A bad plan goes back to the planner, and nothing runs. If a step fails, the error goes back for a new plan, and after three plans a person takes the task.';

  window.LESSON_FIGS = { five: five, replan: replan };
})();
