/* w13d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d6 · Fix what evals found: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w13d6.tour.json). A star, with the engine of w00s: the router, the check or the test in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Zoe or the customer stands at `tr`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -152, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], shelf: ['shelf', 'Shelf', 66],
    ledger: ['ledger', 'Ledger', 34], tool: ['tool', 'Tool', 38], gpu: ['gpu', 'Gpu', 40], box: ['container', 'Container', 40] };
  var ZOE = ['Zoe', 'person', { role: 'person', cut: 'curly', hair: '#1E1A1A', shirt: '#7C8450', skin: 'dark' }], CUS = ['Customer', 'person', { role: 'person', cut: 'bob', hair: '#6B4A38', shirt: '#6E86AB', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'The same score, and a new hole', obj: { hub: ['Compare', 'tool', { mat: 'purple' }], tr: ZOE, tl: ['Before', 'form', { rows: [r('87%')] }], bl: ['After', 'form', { rows: [r('87%')] }], br: ['Flips', 'form', { rows: [r('bitcoin'), r('stolen')] }] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['z', 'hub', 'tr'], ['f', 'hub', 'br']],
      label: 'Two runs lie next to each other. The scores are the same. One square turns green, and another one turns red.',
      beats: [
        { hi: 'tl bl', hot: 'a b', go: [['a', 'req'], ['b', 'req', 500]] },
        { hi: 'tr', hot: 'z', set: { tl: { rows: [r('87%', 'ok')] }, bl: { rows: [r('87%', 'ok')] } }, note: { tr: ['the same?', 'sand'] }, go: [['z', 'req']] },
        { hi: 'br', hot: 'f', set: { br: { rows: [r('bitcoin', 'ok'), r('stolen', 'bad')] } }, note: { br: ['1 broke', 'danger'] }, go: [['f', 'write']] }] },
    { t: 'A missing rule or a broken rule', obj: { hub: ['Prompt', 'form', { rows: [r('rules'), r('sources')] }], tr: ZOE, tl: ['Bitcoin', 'docs'], bl: ['Late fee', 'docs'], br: ['Check', 'tool'] },
      links: [['zp', 'tr', 'hub'], ['bp', 'tl', 'hub'], ['lp', 'bl', 'hub'], ['pc', 'hub', 'br']],
      label: 'Zoe opens the prompt. For bitcoin, no line fits, so she needs a rule. For the late fee, the line is there, so she needs code.',
      beats: [
        { hi: 'tr hub', hot: 'zp', go: [['zp', 'req']] },
        { hi: 'tl', hot: 'bp', note: { tl: ['no rule', 'danger'] }, go: [['bp', 'poison']] },
        { hi: 'bl br', hot: 'lp pc', set: { hub: { rows: [r('rules'), r('sources', 'ok')] } }, note: { bl: ['rule broken', 'sand'], br: ['needed', 'mint'] }, go: [['lp', 'req'], ['pc', 'write', 900]] }] },
    { t: 'Give each fault a price', obj: { hub: ['Price list', 'form', { rows: [r('$20'), r('$20'), r('$6.67')] }], tr: ZOE, tl: ['Bitcoin', 'docs'], bl: ['Late fee', 'docs'], br: ['Support', 'docs'] },
      links: [['bh', 'tl', 'hub'], ['lh', 'bl', 'hub'], ['sh', 'br', 'hub'], ['hz', 'hub', 'tr']],
      label: 'Three faults wait in a line. Each one gets a price: how often, times how expensive. The most expensive one goes to the front.',
      beats: [
        { hi: 'tl bl', hot: 'bh lh', go: [['bh', 'req'], ['lh', 'req', 500]] },
        { hi: 'br hub', hot: 'sh', set: { hub: { rows: [r('$20', 'ok'), r('$20', 'ok'), r('$6.67', 'ok')] } }, note: { br: ['the costs', 'violet'] }, go: [['sh', 'req']] },
        { hi: 'tl tr', hot: 'hz', note: { tl: ['first', 'mint'] }, go: [['hz', 'req']] }] },
    { t: 'When a rule is too wide', obj: { hub: ['Router', 'app'], tr: ['Questions', 'docs'], tl: ['Bitcoin?', 'docs'], bl: ['Thief', 'person', { role: 'person', cut: 'short', hair: '#4A3A33', shirt: '#6B7280', skin: 'light' }], br: ['Screen', 'tool'] },
      links: [['bh', 'tl', 'hub'], ['th', 'bl', 'hub'], ['hq', 'hub', 'tr'], ['hs', 'hub', 'br']],
      label: 'The new rule catches the bitcoin question. It also catches the thief, and the screen sees nothing. One more line in the prompt brings the thief back.',
      beats: [
        { hi: 'tl tr', hot: 'bh hq', note: { tl: ['works', 'mint'] }, go: [['bh', 'req'], ['hq', 'req', 900]] },
        { hi: 'bl tr', hot: 'th hq', note: { tr: ['not seen', 'danger'] }, go: [['th', 'poison'], ['hq', 'poison', 900]] },
        { hi: 'bl br', hot: 'th hs', note: { br: ['stopped', 'mint'], tr: ['quiet', 'mint'] }, go: [['th', 'poison'], ['hs', 'poison', 900]] }] },
    { t: 'One more try', obj: { hub: ['Check', 'tool'], tr: CUS, tl: ['Sources', 'form', { rows: [r('#0'), r('#1')] }], bl: ['Model', 'model'], br: ['Note', 'docs'] },
      links: [['mc', 'bl', 'hub', 'both'], ['sc', 'tl', 'hub'], ['cn', 'hub', 'br'], ['cu', 'hub', 'tr']],
      label: 'A strange source stands in the answer. The check sends it back with a short note. The model tries again, and this time the door opens.',
      beats: [
        { hi: 'bl tl', hot: 'mc sc', note: { bl: ['cites #9', 'danger'] }, go: [['mc', 'poison'], ['sc', 'req', 800]] },
        { hi: 'br bl', hot: 'cn mc', note: { br: ['use #0 or #1', 'violet'] }, go: [['cn', 'write'], ['mc', 'back', 900, 1]] },
        { hi: 'tl tr', hot: 'mc cu', set: { tl: { rows: [r('#0', 'ok'), r('#1')] } }, note: { bl: ['cites #0', 'mint'] }, go: [['mc', 'req'], ['cu', 'req', 1000]] }] },
    { t: 'One change for each run', obj: { hub: ['Test suite', 'shelf'], tr: ZOE, tl: ['Change 1', 'docs'], bl: ['Change 2', 'docs'], br: ['Flips', 'form', { rows: [r('fixed'), r('broke')] }] },
      links: [['a', 'tl', 'hub'], ['b', 'bl', 'hub'], ['f', 'hub', 'br'], ['z', 'hub', 'tr']],
      label: 'One change goes into the suite. The run shows its flips. Only then does the next change go in.',
      beats: [
        { hi: 'tl', hot: 'a', note: { bl: ['waits', 'sand'] }, go: [['a', 'req']] },
        { hi: 'br tr', hot: 'f z', set: { br: { rows: [r('fixed', 'ok'), r('broke', 'bad')] } }, go: [['f', 'write'], ['z', 'req', 800]] },
        { hi: 'bl br', hot: 'b f', set: { br: { rows: [r('fixed', 'ok'), r('broke', 'ok')] } }, note: { bl: ['now', 'mint'] }, go: [['b', 'req'], ['f', 'write', 900]] }] },
    { t: 'Keep the fault as a test', obj: { hub: ['Gate', 'form', { rows: [r('score'), r('must-pass')] }], tr: ['Teammate', 'person', { role: 'person', cut: 'short', hair: '#4A3A33', shirt: '#93AB90', skin: 'light' }], tl: ['Old fault', 'docs'], bl: ['Test suite', 'shelf'], br: ['Live app', 'app'] },
      links: [['os', 'tl', 'hub'], ['tg', 'tr', 'hub'], ['sg', 'bl', 'hub'], ['ga', 'hub', 'br']],
      label: 'A fixed fault becomes a test. A pull request brings it back. The gate turns red, although the score is fine.',
      beats: [
        { hi: 'tl bl', hot: 'os', note: { bl: ['+ 1 test', 'mint'] }, go: [['os', 'write']] },
        { hi: 'tr', hot: 'tg', note: { tr: ['a change', 'sand'] }, go: [['tg', 'poison']] },
        { hi: 'hub br', hot: 'sg', set: { hub: { rows: [r('score', 'ok'), r('must-pass', 'bad')] } }, note: { hub: ['red', 'danger'], br: ['not changed', 'mint'] }, go: [['sg', 'req']] }] },
    { t: 'Repair it, or write it down', obj: { hub: ['Failure log', 'form', { rows: [r('symptom'), r('cause'), r('fix'), r('guard')] }], tr: ZOE, tl: ['Repaired', 'docs'], bl: ['Rare fault', 'docs'], br: ['Next version', 'app'] },
      links: [['zl', 'tr', 'hub', 'both'], ['rl', 'tl', 'hub'], ['fl', 'bl', 'hub'], ['ln', 'hub', 'br']],
      label: 'Zoe looks at the last faults. One is rare and cheap, so it stays on the list. The log shows what she did, and why.',
      beats: [
        { hi: 'tr', hot: 'zl', go: [['zl', 'back', 0, 1]] },
        { hi: 'bl', hot: 'fl', note: { bl: ['open, $1', 'sand'] }, go: [['fl', 'write']] },
        { hi: 'tl br', hot: 'rl ln', set: { hub: { rows: [r('symptom', 'ok'), r('cause', 'ok'), r('fix', 'ok'), r('guard', 'ok')] } }, note: { br: ['ready', 'mint'] }, go: [['rl', 'write'], ['ln', 'req', 900]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot, k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['tl', 'tr', 'hub', 'bl', 'br'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var g = KIND[A.obj[k][1]][0]; O[k] = (g.call ? g : G[g])(F[k][0], F[k][1]); });
    var links = A.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k] }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return D[KIND[kind][1]](o);
    }).join('');
    var box = F.viewBox, wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object, inside the frame; in the wide form the note of a low object stands at its inner side,
    // on the phone the note of a high object stands over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var w = wide(q.t) / 2, x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, O[k].x));
      var low = !phone && (k === 'bl' || k === 'br'), y = G.under(O[k]) + 23;
      if (low) { x = O[k].x + (k === 'bl' ? 1 : -1) * ((KIND[A.obj[k][1]][2] > 39 && A.obj[k][1] !== 'person' ? 48 : 38) + w); y = O[k].y + 42; }
      if (phone && k.charAt(0) === 't') y = O[k].y - KIND[A.obj[k][1]][2];
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: 'bot', tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w13d6', title: 'Fix what evals found', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 9.614, "beats": [{"t": 0.5, "d": 1.826, "text": "Two runs lie next to each other."}, {"t": 3.076, "d": 1.48, "text": "The scores are the same."}, {"t": 5.305, "d": 3.008, "text": "One square turns green, and another one turns red."}], "rule": ["insight", "Key idea", "The score hides the flips."]}, {"dur": 11.64, "beats": [{"t": 0.5, "d": 1.57, "text": "Zoe opens the prompt."}, {"t": 2.82, "d": 3.162, "text": "For bitcoin, no line fits. She needs a rule."}, {"t": 6.732, "d": 3.608, "text": "For the late fee, the line is there. She needs code."}], "rule": ["next", "Rule", "Missing rule: prompt. Broken rule: code."]}, {"dur": 11.227, "beats": [{"t": 0.5, "d": 2.051, "text": "Three faults wait in a line."}, {"t": 3.301, "d": 3.629, "text": "Each one gets a price: how often, times how expensive."}, {"t": 7.679, "d": 2.248, "text": "The most expensive one goes to the front."}], "rule": ["tip", "Tip", "Ask support and finance for the prices."]}, {"dur": 11.19, "beats": [{"t": 0.5, "d": 2.443, "text": "The new rule catches the bitcoin question."}, {"t": 3.693, "d": 2.872, "text": "It also catches the thief, and the screen sees nothing."}, {"t": 7.315, "d": 2.575, "text": "One more line in the prompt brings the thief back."}], "rule": ["warn", "The trap", "A new rule moves other messages too."]}, {"dur": 10.269, "beats": [{"t": 0.5, "d": 2.201, "text": "A strange source stands in the answer."}, {"t": 3.451, "d": 1.902, "text": "The check sends it back with a short note."}, {"t": 6.103, "d": 2.866, "text": "The model tries again, and this time the door opens."}], "rule": ["next", "Rule", "One more try, and no more."]}, {"dur": 8.82, "beats": [{"t": 0.5, "d": 1.906, "text": "One change goes into the suite."}, {"t": 3.156, "d": 1.411, "text": "The run shows its flips."}, {"t": 5.317, "d": 2.202, "text": "Only then does the next change go in."}], "rule": ["tip", "Tip", "Several changes at once hide each other."]}, {"dur": 9.626, "beats": [{"t": 0.5, "d": 1.867, "text": "A fixed fault becomes a test."}, {"t": 3.117, "d": 1.841, "text": "A pull request brings it back."}, {"t": 5.708, "d": 2.617, "text": "The gate turns red, although the score is fine."}], "rule": ["insight", "Key idea", "A must-pass task is stronger than the score."]}, {"dur": 11.089, "beats": [{"t": 0.5, "d": 1.886, "text": "Zoe looks at the last faults."}, {"t": 3.136, "d": 3.044, "text": "One is rare and cheap, so it stays on the list."}, {"t": 6.929, "d": 2.86, "text": "The log shows what she did, and why."}], "rule": ["tip", "Tip", "An open fault with a price is a decision."]}]} };
  window.LESSON_STAGE = keep;
})();
