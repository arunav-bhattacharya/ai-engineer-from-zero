/* Three sample figures drawn with the Origin kit: a sequence, an anatomy and a system (isometric) scene.
   Every figure has two drawings: a wide one, and a phone one for a sheet under 560 px.
   The phone drawing is not a small copy. Objects keep their full size, links get shorter, and the words that sat on
   the links move to a numbered legend under the drawing. So a character is never under 40 px tall, and nothing pans. */
(function (root) {
  'use strict';
  var O = root.Origin, el = O.el, g = O.g;
  var PHONE = O.PHONE;
  function line(x1, y1, x2, y2, extra) {
    var a = { d: 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, fill: 'none', stroke: O.INK, 'stroke-width': 1.2, 'stroke-linecap': 'round' };
    for (var k in (extra || {})) a[k] = extra[k];
    return el('path', a);
  }
  function quietStep(x, y, n) { return O.step(x, y, n, true); }
  function styled(node, css) { node.setAttribute('style', css); return node; }
  var QUIET = { stroke: 'var(--d-quiet)', 'stroke-dasharray': '2 5' };

  /* ---------- Fig. 1: sequence (plan view) ---------- */
  function sequence(phone) {
    var kids = [], title = 'Sequence: the app sends the same one-line prompt twice. Run 1 returns three bullets for the engineer. Run 2 returns a friendly paragraph for the customer.';
    if (phone) {
      var W = 360, H = 340, A = 52, B = 308, M = 180;
      kids.push(O.fBox(A, 40, 62, 40, 'sky', O.glyphs.code), O.tag(A, 80, 'Your app'), O.fChip(B, 40), O.tag(B, 80, 'LLM'));
      kids.push(line(A, 96, A, 306, QUIET), line(B, 96, B, 306, QUIET));
      var prun = function (y, n, reply, tone) {
        kids.push(O.note(M, y + 4, 'Run ' + n, { strong: true, anchor: 'middle' }));
        kids.push(O.tag(M, y + 24, 'Summarize this ticket.', { mono: true }), O.link([[A + 6, y + 42], [B - 8, y + 42]], 'call'));
        kids.push(O.tag(M, y + 66, reply, { tone: tone }), O.link([[B - 6, y + 84], [A + 8, y + 84]], 'reply'));
      };
      prun(104, 1, 'Three bullets for the engineer');
      prun(214, 2, 'A friendly paragraph for the customer', 'accent');
      kids.push(O.note(M, 328, 'same words in, new guess out', { anchor: 'middle' }));
      return { svg: O.svg(W, H, title, kids) };
    }
    var W2 = 780, H2 = 318, A2 = 250, B2 = 590;
    // heads: the same two objects as in the system figure, drawn flat
    kids.push(O.fBox(A2, 44, 62, 40, 'sky', O.glyphs.code), O.tag(A2, 84, 'Your app'), O.fChip(B2, 44), O.tag(B2, 84, 'LLM'));
    kids.push(line(A2, 100, A2, H2 - 16, QUIET), line(B2, 100, B2, H2 - 16, QUIET));
    var run = function (y, n, reply, tone) {
      kids.push(O.note(40, y + 4, 'Run ' + n, { strong: true }));
      kids.push(line(92, y, A2 - 12, y, { stroke: 'var(--d-quiet)', 'stroke-width': 1 }));
      kids.push(O.link([[A2 + 6, y], [B2 - 8, y]], 'call'), O.tag((A2 + B2) / 2, y, 'Summarize this ticket.', { mono: true }));
      kids.push(O.link([[B2 - 6, y + 46], [A2 + 8, y + 46]], 'reply'), O.tag((A2 + B2) / 2, y + 46, reply, { tone: tone }));
    };
    run(128, 1, 'Three bullets for the engineer');
    run(232, 2, 'A friendly paragraph for the customer', 'accent');
    kids.push(O.note(B2 + 22, 156, 'same words in,'), O.note(B2 + 22, 173, 'new guess out'));
    return { svg: O.svg(W2, H2, title, kids) };
  }

  /* ---------- Fig. 2: anatomy (plan view) ---------- */
  var ROWS = [
    ['Role', 'You are a support analyst.', 'picks its own voice and focus'],
    ['Task', 'Summarize the ticket for the engineer.', 'guesses the reader and the length'],
    ['Rules', 'Facts only. Under 60 words.', 'promises what you cannot deliver'],
    ['Output format', 'Exactly four labeled lines.', 'changes shape between runs'],
    ['Examples', '<example> one solved ticket </example>', 'drifts away from your format'],
    ['Context', '<payments> last three </payments>', 'fills in facts with guesses'],
    ['Input', '<ticket> the ticket text </ticket>', 'has nothing to work on']
  ];
  var ANATOMY = 'Anatomy of a prompt. System prompt, which stays the same: role, task, rules, output format, examples. User message, which changes each call: context, input. Each part has a note that says what the model does without it.';
  function divider(kids, x1, x2, y) {   // the one accent: the line between what stays and what changes
    kids.push(el('path', { d: 'M' + x1 + ' ' + y + ' H' + x2, stroke: O.INK, 'stroke-width': 7, 'stroke-linecap': 'round' }));
    kids.push(el('path', { d: 'M' + x1 + ' ' + y + ' H' + x2, stroke: 'var(--accent)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
  }
  function anatomy(phone) {
    var kids = [];
    if (phone) {
      var W = 360, X = 12, CW = 336, RH = 62;
      var card = function (y, rows, first, tint, head, sub) {
        kids.push(O.note(X + 2, y - 12, head, { strong: true }), O.note(X + CW - 2, y - 12, sub, { anchor: 'end' }));
        kids.push(el('rect', { x: X, y: y, width: CW, height: RH * rows.length, rx: 9, fill: O.mat(tint, 1), stroke: O.INK, 'stroke-width': O.SW }));
        rows.forEach(function (r, i) {
          var t = y + RH * i;
          if (i > 0) kids.push(line(X, t, X + CW, t, { stroke: 'var(--d-ink)', 'stroke-width': 1, opacity: 0.16 }));
          kids.push(quietStep(X + 22, t + 21, first + i));
          // Text that sits on a material tint keeps the light-theme ink in both themes.
          kids.push(styled(O.note(X + 42, t + 22, r[0], { strong: true }), 'fill:var(--on-tint)'));
          kids.push(styled(O.note(X + 42, t + 38, r[1], { mono: true }), 'font-weight:400;fill:var(--on-tint-2)'));
          kids.push(styled(O.note(X + 42, t + 53, 'Without it: ' + r[2]), 'fill:var(--on-tint-2);font-size:12.5px'));
        });
      };
      card(36, ROWS.slice(0, 5), 1, 'lilac', 'System prompt', 'stays the same');
      divider(kids, X + 4, X + CW - 4, 362);
      card(400, ROWS.slice(5), 6, 'peach', 'User message', 'changes each call');
      return { svg: O.svg(W, 536, ANATOMY, kids) };
    }
    var W2 = 780, H2 = 396, X2 = 184, CW2 = 338, Y2 = 46, RH2 = 46;
    var clip = 'cl' + Math.random().toString(36).slice(2, 7);
    kids.push(el('defs', {}, [el('clipPath', { id: clip }, [el('rect', { x: X2, y: Y2, width: CW2, height: RH2 * 7, rx: 9 })])]));
    kids.push(g({ 'clip-path': 'url(#' + clip + ')' }, [
      el('rect', { x: X2, y: Y2, width: CW2, height: RH2 * 5, fill: O.mat('lilac', 1) }),
      el('rect', { x: X2, y: Y2 + RH2 * 5, width: CW2, height: RH2 * 2, fill: O.mat('peach', 1) })
    ]));
    var caps = O.note(X2 + CW2 + 34, Y2 - 16, 'WITHOUT IT, THE MODEL…'); caps.setAttribute('class', 'o-note o-note--caps'); kids.push(caps);
    ROWS.forEach(function (r, i) {
      var y = Y2 + RH2 * i, m = y + RH2 / 2;
      if (i > 0 && i !== 5) kids.push(line(X2, y, X2 + CW2, y, { stroke: 'var(--d-ink)', 'stroke-width': 1, opacity: 0.16 }));
      kids.push(quietStep(X2 + 24, m, i + 1));
      kids.push(styled(O.note(X2 + 44, m - 4, r[0], { strong: true }), 'fill:var(--on-tint)'));
      kids.push(styled(O.note(X2 + 44, m + 13, r[1], { mono: true }), 'font-weight:400;fill:var(--on-tint-2)'));
      kids.push(line(X2 + CW2 + 6, m, X2 + CW2 + 26, m, { stroke: 'var(--d-quiet)', 'stroke-dasharray': '1 4.5' }));
      kids.push(styled(O.note(X2 + CW2 + 34, m + 4.5, r[2]), 'fill:var(--ink-2)'));
    });
    kids.push(el('rect', { x: X2, y: Y2, width: CW2, height: RH2 * 7, rx: 9, fill: 'none', stroke: O.INK, 'stroke-width': O.SW }));
    var dy = Y2 + RH2 * 5;
    divider(kids, X2 - 12, X2 + CW2 + 12, dy);
    var bracket = function (y1, y2, a, b) {
      var bx = X2 - 22, m = (y1 + y2) / 2;
      kids.push(el('path', { d: 'M' + (bx + 7) + ' ' + y1 + ' H' + bx + ' V' + y2 + ' H' + (bx + 7), fill: 'none', stroke: O.INK, 'stroke-width': 1.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
      kids.push(O.note(bx - 12, m - 2, a, { strong: true, anchor: 'end' }), O.note(bx - 12, m + 15, b, { anchor: 'end' }));
    };
    bracket(Y2 + 8, dy - 9, 'System prompt', 'stays the same');
    bracket(dy + 9, Y2 + RH2 * 7 - 8, 'User message', 'changes each call');
    return { svg: O.svg(W2, H2, ANATOMY, kids) };
  }

  /* ---------- Fig. 3: system (isometric view), shown at step 3 of 5 ---------- */
  var STEPS = ['ticket', 'prompt', 'prompt + ticket', 'summary', 'summary'], NOW = 3;
  var SYSTEM = 'System view. 1: the customer sends a ticket to your app. 2: the app loads the system prompt. 3: the app sends the prompt and the ticket to the LLM. 4: the LLM returns a summary. 5: the app sends the summary to the on-call engineer.';
  function system(phone) {
    var kids = [], W, H, ox, oy, n, s1, s2, s3, s4, s5;
    // n is the arm length in floor nodes. Every link runs along a floor axis, in both drawings.
    if (phone) { W = 360; H = 326; ox = 180; oy = 192; n = 10; } else { W = 780; H = 416; ox = 390; oy = 206; n = 16; }
    var app = O.node(ox, oy, 0, 0), cust = O.node(ox, oy, 0, n), llm = O.node(ox, oy, n, 0), eng = O.node(ox, oy, -n, 0), doc = O.node(ox, oy, 0, -n);
    kids.push(O.floor(W, H, ox, oy));
    if (phone) {
      s1 = O.trim(cust, app, 28, 55); s2 = O.trim(doc, app, 30, 32);
      s3 = O.shift(O.trim(app, llm, 32, 40), -7); s4 = O.shift(O.trim(llm, app, 40, 32), -7); s5 = O.trim(app, eng, 55, 29);
    } else {
      s1 = O.trim(cust, app, 27, 72); s2 = O.trim(doc, app, 34, 40);
      s3 = O.shift(O.trim(app, llm, 40, 48), -7); s4 = O.shift(O.trim(llm, app, 48, 40), -7); s5 = O.trim(app, eng, 72, 28);
    }
    // Links first, so objects sit on top of them. Only the link of the current step is ink.
    kids.push(O.link(s1, 'call', true), O.link(s2, 'call', true), O.link(s4, 'reply', true), O.link(s5, 'call', true), O.link(s3, 'call'));
    // Objects, back to front. On a phone the characters are a little larger, not smaller.
    var k = phone ? 1.3 : 1.25;
    kids.push(O.character(eng[0], eng[1], 'engineer', k), O.character(cust[0], cust[1], 'customer', k, { face: 'left' }));
    if (phone) kids.push(O.box(app[0], app[1], 3, 32, 'sky', O.glyphs.code), O.doc(doc[0], doc[1], 'lilac', 3, 2.1), O.chip(llm[0], llm[1], 2.5));
    else kids.push(O.box(app[0], app[1], 4, 42, 'sky', O.glyphs.code), O.doc(doc[0], doc[1], 'lilac', 3, 2.7), O.chip(llm[0], llm[1], 3.3));
    // A tag never sits on a link. The two people have links below them, so their tags go beside them (wide) or above them (phone).
    if (phone) {
      kids.push(O.tag(8, 22, 'On-call engineer', { anchor: 'start' }), O.tag(W - 8, 22, 'Customer', { anchor: 'end' }));
      kids.push(O.tag(app[0], app[1] + 38, 'Your app'), O.tag(8, doc[1] + 35, 'System prompt', { anchor: 'start' }), O.tag(llm[0], llm[1] + 38, 'LLM'));
    } else {
      kids.push(O.tag(eng[0] - 30, eng[1] - 22, 'On-call engineer', { anchor: 'end' }), O.tag(cust[0] + 30, cust[1] - 22, 'Customer', { anchor: 'start' }));
      kids.push(O.tag(app[0], app[1] + 50, 'Your app'), O.tag(doc[0], doc[1] + 41, 'System prompt'), O.tag(llm[0], llm[1] + 46, 'LLM'));
    }
    // Step marks: only the current one has the accent. In the wide drawing each mark has its word beside it.
    function mark(seg, num, f, dx, dy, anchor) {
      var p = O.mid(seg, f), on = num === NOW;
      kids.push(on ? O.step(p[0], p[1], num) : quietStep(p[0], p[1], num));
      if (!phone) kids.push(O.note(p[0] + dx, p[1] + dy, STEPS[num - 1], { anchor: anchor, strong: on }));
    }
    mark(s1, 1, phone ? 0.5 : 0.45, -15, -8, 'end');
    mark(s2, 2, 0.5, -15, -8, 'end');
    mark(s3, 3, phone ? 0.3 : 0.36, 16, -8, 'start');
    mark(s4, 4, 0.3, -15, 18, 'end');
    mark(s5, 5, 0.5, 15, -9, 'start');
    return { svg: O.svg(W, H, SYSTEM, kids), legend: phone ? STEPS.map(function (t, i) { return { n: i + 1, text: t, on: i + 1 === NOW }; }) : null };
  }

  /* ---------- put a figure in its sheet. Origin.mount draws it again when the sheet crosses the phone width. ---------- */
  var KINDS = { sequence: sequence, anatomy: anatomy, system: system };
  function show(id, kind) { O.mount(document.getElementById(id), KINDS[kind]); }

  root.OriginFigures = { show: show, redraw: O.redraw, kinds: KINDS, PHONE: PHONE };
})(window);
