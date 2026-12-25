/* w09d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d10 · Evaluating and debugging multi-agent systems: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d10.tour.json). A star, with the engine of w00s: the coordinator or the test in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. The customer or Daniel stands at `tr`. Each step is data: objects, links and beats. */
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
  var CUS = ['Customer', 'person', { role: 'person', cut: 'bob', hair: '#2F2624', shirt: '#5B7B9A', skin: 'light' }], DAN = ['Daniel', 'person', { role: 'customer', cut: 'curly', hair: '#3B2A20', shirt: '#4F8088', skin: 'light' }];
  var COO = ['Coordinator', 'app', { mat: 'purple' }], BIL = ['Billing', 'app'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'The wrong bill got the money', obj: { hub: COO, tr: CUS, tl: ['Water bill', 'docs'], bl: BIL, br: ['Power bill', 'docs'] },
      links: [['uc', 'tr', 'hub', 'both'], ['cb', 'hub', 'bl']],
      label: 'A customer asks for a second try of a failed payment. The team answers: done. But the money lies at the power bill, and the water bill is open.',
      beats: [
        { hi: 'tr hub', hot: 'uc', note: { tr: ['PAY-0043', 'violet'] }, go: [['uc', 'req']] },
        { hi: 'hub bl', hot: 'cb uc', note: { bl: ['pays', 'sand'] }, go: [['cb', 'req'], ['uc', 'back', 1000, 1]] },
        { hi: 'tl br', hot: '', note: { tl: ['still open', 'danger'], br: ['paid', 'danger'] } }] },
    { t: 'A test case for a team', obj: { hub: ['Case', 'form', { rows: [r('route'), r('ticket'), r('tools'), r('result')] }], tr: DAN, tl: ['Question', 'docs'], bl: ['Run', 'app'], br: ['12 cases', 'ledger', { rows: 6 }] },
      links: [['dc', 'tr', 'hub'], ['qc', 'tl', 'hub'], ['rc', 'bl', 'hub'], ['cf', 'hub', 'br']],
      label: 'Daniel writes the question into a file. Next to it stand the agent, the number, the tools and the bill. Now a program can compare each run with this line.',
      beats: [
        { hi: 'tr tl', hot: 'dc qc', go: [['qc', 'req'], ['dc', 'write', 700]] },
        { hi: 'hub', hot: 'dc', set: { hub: { rows: [r('route', 'ok'), r('ticket', 'ok'), r('tools', 'ok'), r('result', 'ok')] } }, go: [['dc', 'write']] },
        { hi: 'bl br', hot: 'rc cf', note: { bl: ['compared', 'mint'] }, go: [['rc', 'req'], ['cf', 'write', 800]] }] },
    { t: 'Seven checks in code', obj: { hub: ['Checks', 'tool', { mat: 'purple' }], tr: ['Judge model', 'model'], tl: ['Trace', 'ledger', { rows: 4 }], bl: ['Payments', 'ledger', { rows: 2 }], br: ['Score', 'form', { rows: [r('4 checks'), r('3 checks')] }] },
      links: [['tc', 'tl', 'hub'], ['pc', 'bl', 'hub'], ['cs', 'hub', 'br'], ['jc', 'tr', 'hub']],
      label: 'The agents leave a list of their steps. Seven checks read this list and the table. Four marks are green, and three are red. A judge model reads only the style.',
      beats: [
        { hi: 'tl', hot: 'tc', note: { tl: ['4 events', 'violet'] }, go: [['tc', 'req']] },
        { hi: 'hub bl', hot: 'tc pc', note: { hub: ['7 checks', 'violet'] }, go: [['tc', 'req'], ['pc', 'req', 400]] },
        { hi: 'br', hot: 'cs', set: { br: { rows: [r('4 checks', 'ok'), r('3 checks', 'bad')] } }, note: { br: ['3 failed', 'danger'] }, go: [['cs', 'write']] }] },
    { t: 'The first failure names the agent', obj: { hub: ['Trace', 'form', { rows: [r('ticket'), r('tools'), r('result')] }], tr: DAN, tl: COO, bl: BIL, br: ['Power bill', 'docs'] },
      links: [['ct', 'tl', 'hub'], ['dt', 'tr', 'hub', 'both'], ['bt', 'bl', 'hub'], ['tp', 'hub', 'br']],
      label: 'The first red mark is at the ticket. The wrong tool and the wrong bill come after it. So Daniel looks at the coordinator, and not at billing.',
      beats: [
        { hi: 'hub', hot: 'dt', set: { hub: { rows: [r('ticket', 'bad'), r('tools'), r('result')] } }, note: { hub: ['first', 'danger'] }, go: [['dt', 'req']] },
        { hi: 'bl br', hot: 'bt tp', set: { hub: { rows: [r('ticket', 'bad'), r('tools', 'bad'), r('result', 'bad')] } }, note: { bl: ['follows', 'sand'], br: ['follows', 'sand'] }, go: [['bt', 'poison'], ['tp', 'poison', 800]] },
        { hi: 'tr tl', hot: 'ct', note: { tl: ['repair here', 'mint'] }, go: [['dt', 'back', 0, 1], ['ct', 'back', 900, 1]] }] },
    { t: 'Repair the prompt and the code', obj: { hub: COO, tr: ['New sentence', 'docs'], tl: ['Guard code', 'tool'], bl: ['Ticket', 'form', { rows: [r('text'), r('PAY-0043')] }], br: ['Water bill', 'docs'] },
      links: [['pc', 'tr', 'hub'], ['gc', 'tl', 'hub'], ['ct', 'hub', 'bl'], ['cw', 'hub', 'br']],
      label: 'The coordinator gets a new sentence. Behind it, a few lines of code look for lost numbers. The ticket arrives with its label, and the water bill is paid.',
      beats: [
        { hi: 'tr', hot: 'pc', note: { tr: ['the prompt', 'violet'] }, go: [['pc', 'req']] },
        { hi: 'tl', hot: 'gc', note: { tl: ['adds the number', 'mint'] }, go: [['gc', 'req']] },
        { hi: 'bl br', hot: 'ct cw', set: { bl: { rows: [r('text', 'ok'), r('PAY-0043', 'ok')] } }, note: { br: ['paid', 'mint'] }, go: [['ct', 'write'], ['cw', 'write', 900]] }] },
    { t: 'A gate on every change', obj: { hub: ['GitHub', 'app'], tr: ['Teammate', 'person', { role: 'person', cut: 'short', hair: '#4A3A33', shirt: '#93AB90', skin: 'light' }], tl: ['Small test', 'form', { rows: [r('route'), r('safety')] }], bl: ['Full test', 'form', { rows: [r('tickets'), r('tools'), r('table')] }], br: ['Live app', 'docs'] },
      links: [['tg', 'tr', 'hub'], ['gs', 'hub', 'tl', 'both'], ['gf', 'hub', 'bl', 'both'], ['gl', 'hub', 'br']],
      label: 'A teammate changes a prompt. A small test looks at the first decision, and a red mark stops the change. At night, the full test goes to the table.',
      beats: [
        { hi: 'tr hub', hot: 'tg', go: [['tg', 'req']] },
        { hi: 'tl br', hot: 'gs', set: { tl: { rows: [r('route', 'ok'), r('safety', 'bad')] } }, note: { br: ['not changed', 'sand'], hub: ['blocked', 'danger'] }, go: [['gs', 'req'], ['gs', 'poison', 900, 1]] },
        { hi: 'bl', hot: 'gf', set: { bl: { rows: [r('tickets', 'ok'), r('tools', 'ok'), r('table', 'ok')] } }, note: { bl: ['at night', 'violet'] }, go: [['gf', 'req']] }] },
    { t: 'The usual failures', obj: { hub: COO, tr: ['Limit', 'tool'], tl: ['Help', 'app'], bl: BIL, br: ['New case', 'docs'] },
      links: [['ch', 'hub', 'tl', 'both'], ['cb', 'hub', 'bl', 'both'], ['lc', 'tr', 'hub'], ['cn', 'hub', 'br']],
      label: 'The coordinator sends one ticket two times. Two agents play ping-pong with a question. A limit ends the game, and a new case remembers it.',
      beats: [
        { hi: 'bl', hot: 'cb', note: { bl: ['2 tickets', 'danger'] }, go: [['cb', 'req'], ['cb', 'poison', 700]] },
        { hi: 'tl bl', hot: 'ch cb', note: { tl: ['ping-pong', 'danger'] }, go: [['ch', 'req'], ['ch', 'back', 700, 1], ['cb', 'req', 1300], ['cb', 'back', 2000, 1]] },
        { hi: 'tr br', hot: 'lc cn', note: { tr: ['2 for each', 'mint'], br: ['saved', 'mint'] }, go: [['lc', 'req'], ['cn', 'write', 900]] }] },
    { t: 'How much testing you need', obj: { hub: ['Your app', 'app'], tr: DAN, tl: ['Answers', 'form', { rows: [r('facts'), r('words')] }], bl: ['Table', 'ledger', { rows: 5 }], br: ['Tickets', 'docs'] },
      links: [['da', 'tr', 'hub'], ['a', 'hub', 'tl'], ['b', 'hub', 'bl'], ['c', 'hub', 'br']],
      label: 'One model: look at its answers. An agent with a write tool: look at the table too. A team of agents: look at each ticket.',
      beats: [
        { hi: 'tl', hot: 'a', set: { tl: { rows: [r('facts', 'ok'), r('words', 'ok')] } }, note: { tl: ['one model', 'mint'] }, go: [['a', 'req']] },
        { hi: 'bl', hot: 'b', note: { bl: ['+ write tool', 'sand'] }, go: [['b', 'req']] },
        { hi: 'br', hot: 'c', note: { br: ['+ a team', 'violet'] }, go: [['c', 'req']] }] }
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
  window.LESSON_STAGE = { id: 'w09d10', title: 'Evaluating and debugging multi-agent systems', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 10.726, "beats": [{"t": 0.5, "d": 3.253, "text": "A customer asks for a second try of a failed payment."}, {"t": 4.503, "d": 1.577, "text": "The team answers: done."}, {"t": 6.83, "d": 2.596, "text": "But the money lies in the box of the power bill."}], "rule": ["warn", "The trap", "The words are right, and the result is wrong."]}, {"dur": 12.028, "beats": [{"t": 0.5, "d": 1.578, "text": "Daniel writes the question into a file."}, {"t": 2.828, "d": 4.235, "text": "Next to it stand the agent, the number, the tools and the bill."}, {"t": 7.812, "d": 2.916, "text": "Now a program can compare each run with this line."}], "rule": ["tip", "Tip", "Add a case for each real failure."]}, {"dur": 9.536, "beats": [{"t": 0.5, "d": 2.307, "text": "The agents leave a list of their steps."}, {"t": 3.557, "d": 2.115, "text": "Seven checks read this list and the table."}, {"t": 6.423, "d": 1.814, "text": "Four marks are green, and three are red."}], "rule": ["insight", "Key idea", "Code reads the way. A model reads only the style."]}, {"dur": 10.702, "beats": [{"t": 0.5, "d": 2.205, "text": "The first red mark is at the ticket."}, {"t": 3.455, "d": 2.51, "text": "The wrong tool and the wrong bill come after it."}, {"t": 6.715, "d": 2.687, "text": "So Daniel walks back to the coordinator."}], "rule": ["next", "Rule", "Repair the first place that fails."]}, {"dur": 11.793, "beats": [{"t": 0.5, "d": 1.779, "text": "The coordinator gets a new sentence."}, {"t": 3.029, "d": 3.026, "text": "Behind it, a few lines of code look for lost numbers."}, {"t": 6.806, "d": 3.687, "text": "The ticket arrives with its label, and the water bill is paid."}], "rule": ["insight", "Key idea", "The prompt makes a fault rare. Code stops it."]}, {"dur": 11.652, "beats": [{"t": 0.5, "d": 1.601, "text": "A teammate changes a prompt."}, {"t": 2.851, "d": 4.51, "text": "A small test looks at the first decision, and a red mark stops the change."}, {"t": 8.112, "d": 2.24, "text": "At night, the long test goes to the table."}], "rule": ["next", "Rule", "One failed safety case blocks the change."]}, {"dur": 11.26, "beats": [{"t": 0.5, "d": 2.75, "text": "The coordinator sends one ticket two times."}, {"t": 4.0, "d": 2.36, "text": "Two agents play ping-pong with a question."}, {"t": 7.11, "d": 2.85, "text": "A limit ends the game, and a new case remembers it."}], "rule": ["warn", "Watch for", "A retry after a time limit can pay again."]}, {"dur": 10.5, "beats": [{"t": 0.5, "d": 2.059, "text": "One model: look at its answers."}, {"t": 3.309, "d": 3.152, "text": "An agent with a write tool: look at the table too."}, {"t": 7.211, "d": 1.989, "text": "A team: look at each ticket."}], "rule": ["tip", "Tip", "One agent loses no tickets."]}]} };
  window.LESSON_STAGE = keep;
})();
