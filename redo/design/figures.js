/* Three sample figures drawn with the Origin kit: a sequence, an anatomy and an axon (isometric) scene. */
(function (root) {
  'use strict';
  var O = root.Origin, el = O.el, g = O.g;
  function mount(id, node) { var h = document.getElementById(id); h.textContent = ''; h.appendChild(node); }
  function line(x1, y1, x2, y2, extra) {
    var a = { d: 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, fill: 'none', stroke: O.INK, 'stroke-width': 1.2, 'stroke-linecap': 'round' };
    for (var k in (extra || {})) a[k] = extra[k];
    return el('path', a);
  }
  function quietStep(x, y, n) { var s = O.step(x, y, n); s.setAttribute('class', 'o-step o-step--quiet'); return s; }

  /* ---------- Fig. 1: sequence (plan view) ---------- */
  function sequence(id) {
    var W = 780, H = 318, A = 250, B = 590, kids = [];
    // heads: the same two objects as in the axon figure, drawn flat
    kids.push(O.fBox(A, 44, 62, 40, 'sky', O.glyphs.code), O.tag(A, 84, 'Your app'));
    kids.push(O.fChip(B, 44), O.tag(B, 84, 'LLM'));
    // lifelines
    kids.push(line(A, 100, A, H - 16, { stroke: 'var(--d-quiet)', 'stroke-dasharray': '2 5' }), line(B, 100, B, H - 16, { stroke: 'var(--d-quiet)', 'stroke-dasharray': '2 5' }));
    function run(y, n, reply, tone) {
      kids.push(O.note(40, y + 4, 'Run ' + n, { strong: true }));
      kids.push(line(92, y, A - 12, y, { stroke: 'var(--d-quiet)', 'stroke-width': 1 }));
      kids.push(O.link([[A + 6, y], [B - 8, y]], 'call'));
      kids.push(O.tag((A + B) / 2, y, 'Summarize this ticket.', { mono: true }));
      kids.push(O.link([[B - 6, y + 46], [A + 8, y + 46]], 'reply'));
      kids.push(O.tag((A + B) / 2, y + 46, reply, { tone: tone }));
    }
    run(128, 1, 'Three bullets for the engineer');
    run(232, 2, 'A friendly paragraph for the customer', 'accent');
    kids.push(O.note(B + 22, 156, 'same words in,'), O.note(B + 22, 173, 'new guess out'));
    mount(id, O.svg(W, H, 'Sequence: the app sends the same one-line prompt twice. Run 1 returns three bullets for the engineer. Run 2 returns a friendly paragraph for the customer.', kids));
  }

  /* ---------- Fig. 2: anatomy (plan view) ---------- */
  function anatomy(id) {
    var W = 780, H = 396, X = 184, CW = 338, Y = 46, RH = 46, kids = [];
    var rows = [
      ['Role', 'You are a support analyst.', 'picks its own voice and focus'],
      ['Task', 'Summarize the ticket for the engineer.', 'guesses the reader and the length'],
      ['Rules', 'Facts only. Under 60 words.', 'promises what you cannot deliver'],
      ['Output format', 'Exactly four labeled lines.', 'changes shape between runs'],
      ['Examples', '<example> one solved ticket </example>', 'drifts away from your format'],
      ['Context', '<payments> last three </payments>', 'fills in facts with guesses'],
      ['Input', '<ticket> the ticket text </ticket>', 'has nothing to work on']
    ];
    var clip = 'cl' + Math.random().toString(36).slice(2, 7);
    kids.push(el('defs', {}, [el('clipPath', { id: clip }, [el('rect', { x: X, y: Y, width: CW, height: RH * 7, rx: 9 })])]));
    var body = g({ 'clip-path': 'url(#' + clip + ')' }, [
      el('rect', { x: X, y: Y, width: CW, height: RH * 5, fill: O.mat('lilac', 1) }),
      el('rect', { x: X, y: Y + RH * 5, width: CW, height: RH * 2, fill: O.mat('peach', 1) })
    ]);
    kids.push(body);
    kids.push(O.note(X + CW + 34, Y - 16, 'WITHOUT IT, THE MODEL…', {}));
    kids[kids.length - 1].setAttribute('style', 'font:600 12px "JetBrains Mono",monospace;letter-spacing:.09em');
    rows.forEach(function (r, i) {
      var y = Y + RH * i, m = y + RH / 2;
      if (i > 0 && i !== 5) kids.push(line(X, y, X + CW, y, { stroke: 'var(--d-ink)', 'stroke-width': 1, opacity: 0.16 }));
      kids.push(quietStep(X + 24, m, i + 1));
      // Text that sits on a material tint keeps the light-theme ink in both themes.
      kids.push(O.note(X + 44, m - 4, r[0], { strong: true }));
      kids[kids.length - 1].setAttribute('style', 'fill:var(--on-tint)');
      kids.push(O.note(X + 44, m + 13, r[1], { mono: true }));
      kids[kids.length - 1].setAttribute('style', 'font:400 12px "JetBrains Mono",monospace;fill:var(--on-tint-2)');
      kids.push(line(X + CW + 6, m, X + CW + 26, m, { stroke: 'var(--d-quiet)', 'stroke-dasharray': '1 4.5' }));
      kids.push(O.note(X + CW + 34, m + 4.5, r[2]));
      kids[kids.length - 1].setAttribute('style', 'fill:var(--ink-2)');
    });
    kids.push(el('rect', { x: X, y: Y, width: CW, height: RH * 7, rx: 9, fill: 'none', stroke: O.INK, 'stroke-width': O.SW }));
    // the one accent: the line between what stays and what changes
    var dy = Y + RH * 5;
    kids.push(el('path', { d: 'M' + (X - 12) + ' ' + dy + ' H' + (X + CW + 12), stroke: O.INK, 'stroke-width': 7, 'stroke-linecap': 'round' }));
    kids.push(el('path', { d: 'M' + (X - 12) + ' ' + dy + ' H' + (X + CW + 12), stroke: 'var(--accent)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    // brackets on the left
    function bracket(y1, y2, a, b) {
      var bx = X - 22, m = (y1 + y2) / 2;
      kids.push(el('path', { d: 'M' + (bx + 7) + ' ' + y1 + ' H' + bx + ' V' + y2 + ' H' + (bx + 7), fill: 'none', stroke: O.INK, 'stroke-width': 1.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
      kids.push(O.note(bx - 12, m - 2, a, { strong: true, anchor: 'end' }), O.note(bx - 12, m + 15, b, { anchor: 'end' }));
    }
    bracket(Y + 8, dy - 9, 'System prompt', 'stays the same');
    bracket(dy + 9, Y + RH * 7 - 8, 'User message', 'changes each call');
    mount(id, O.svg(W, H, 'Anatomy of a prompt. System prompt, which stays the same: role, task, rules, output format, examples. User message, which changes each call: context, input. Each part has a note that says what the model does without it.', kids));
  }

  /* ---------- Fig. 3: axon (isometric view), shown at step 3 of 5 ---------- */
  function axon(id) {
    var W = 780, H = 416, ox = 390, oy = 206, kids = [];
    var app = O.node(ox, oy, 0, 0), cust = O.node(ox, oy, 0, 16), llm = O.node(ox, oy, 16, 0), eng = O.node(ox, oy, -16, 0), doc = O.node(ox, oy, 0, -16);
    kids.push(O.floor(W, H, ox, oy));
    // Links first, so objects sit on top of them. Every link runs along a floor axis.
    var s1 = O.trim(cust, app, 27, 72), s2 = O.trim(doc, app, 34, 40);
    var s3 = O.shift(O.trim(app, llm, 40, 48), -7), s4 = O.shift(O.trim(llm, app, 48, 40), -7), s5 = O.trim(app, eng, 72, 28);
    kids.push(O.link(s1, 'call', true), O.link(s2, 'call', true), O.link(s4, 'reply', true), O.link(s5, 'call', true));
    kids.push(O.link(s3, 'call'));
    // Objects, back to front.
    kids.push(O.character(eng[0], eng[1], 'engineer', 1.25), O.character(cust[0], cust[1], 'customer', 1.25, { face: 'left' }));
    kids.push(O.box(app[0], app[1], 4, 42, 'sky', O.glyphs.code));
    kids.push(O.doc(doc[0], doc[1], 'lilac', 3, 2.7), O.chip(llm[0], llm[1], 3.3));
    // Name tags sit under each object.
    // A tag never sits on a link: the two people have links below them, so their tags move to the free side.
    kids.push(O.tag(eng[0] - 30, eng[1] - 22, 'On-call engineer', { anchor: 'end' }), O.tag(cust[0] + 30, cust[1] - 22, 'Customer', { anchor: 'start' }), O.tag(app[0], app[1] + 50, 'Your app'), O.tag(doc[0], doc[1] + 41, 'System prompt'), O.tag(llm[0], llm[1] + 46, 'LLM'));
    // Step marks: only the current one is marigold.
    function mark(seg, n, f, text, dx, dy, anchor, on) {
      var p = O.mid(seg, f);
      kids.push(on ? O.step(p[0], p[1], n) : quietStep(p[0], p[1], n));
      kids.push(O.note(p[0] + dx, p[1] + dy, text, { anchor: anchor, strong: on }));
    }
    mark(s1, 1, 0.45, 'ticket', -15, -8, 'end');
    mark(s2, 2, 0.5, 'prompt', -15, -8, 'end');
    mark(s3, 3, 0.36, 'prompt + ticket', 16, -8, 'start', true);
    mark(s4, 4, 0.3, 'summary', -15, 18, 'end');
    mark(s5, 5, 0.5, 'summary', 15, -9, 'start');
    mount(id, O.svg(W, H, 'System view. 1: the customer sends a ticket to your app. 2: the app loads the system prompt. 3: the app sends the prompt and the ticket to the LLM. 4: the LLM returns a summary. 5: the app sends the summary to the on-call engineer.', kids));
  }

  root.OriginFigures = { sequence: sequence, anatomy: anatomy, axon: axon };
})(window);
