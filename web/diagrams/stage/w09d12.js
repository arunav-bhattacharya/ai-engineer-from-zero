/* w09d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d12 · Put a coding agent in a cage: the stage is the map of the page. Eight steps, with the names and the order of
   the eight parts (content/w09d12.tour.json). A star, with the places of w07d3: the harness in the middle, and four places
   around it (`cut`: a link that a beat takes away): the agent at `tl`, Zoe at `tr`, the copy at `bl`, and her own folder (or the tests) at `br`.
   The gate of the harness is open with no limits, and closed with limits. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -164, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], person: ['person', 'Person', 56], gate: ['gate', 'Gate', 48], box: ['container', 'Container', 40] };
  var ZOE = ['Zoe', 'person', { role: 'customer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOT = ['Coding agent', 'person', { role: 'bot' }], COPY = ['The copy', 'docs'], HOME = ['Her folder', 'docs'];
  var OPEN = ['Harness', 'gate', { state: 'open' }], SHUT = ['Harness', 'gate', { state: 'closed' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ZH = ['zh', 'tr', 'hub'], AH = ['ah', 'tl', 'hub', 'both'], HC = ['hc', 'hub', 'bl', 'both'], HF = ['hf', 'hub', 'br', 'both'];
  var STEP = [
    { t: 'A copy is not a cage', obj: { hub: OPEN, tr: ZOE, tl: BOT, bl: COPY, br: HOME },
      links: [ZH, AH, HC, HF],
      label: 'A coding agent works in a copy of the folder of Zoe. The harness has no limits, so its gate is open. In 7 of 20 runs, the agent goes to her own folder and reads the file with her passwords.',
      beats: [
        { hi: 'tr bl', hot: 'zh hc', ask: 'Please repair the date.', note: { br: ['password file', 'sand'] }, go: [['zh', 'req'], ['hc', 'msg', 1000]] },
        { hi: 'tl bl', hot: 'ah hc', note: { bl: ['one test fails', 'danger'] }, go: [['ah', 'req'], ['hc', 'req', 900], ['hc', 'back', 1800, 1]] },
        { hi: 'tl br', hot: 'ah hf', note: { br: ['read in 7 of 20', 'danger'] }, go: [['ah', 'req'], ['hf', 'req', 900], ['hf', 'poison', 1800, 1]] },
        { hi: 'hub', hot: '', note: { hub: ['no limits yet', 'danger'] } }] },
    { t: 'Rules become limits', obj: { hub: SHUT, tr: ZOE, tl: BOT, bl: COPY, br: HOME },
      links: [ZH, AH, HC],
      label: 'The gate of the harness is closed. The harness reads each call of the agent. It refuses the call for the password file, and the file stays closed. It also limits the network, the time, the output and the steps.',
      beats: [
        { hi: 'hub', hot: 'ah', note: { hub: ['reads each call', 'violet'] }, go: [['ah', 'req']] },
        { hi: 'tl br', hot: 'ah', note: { tl: ['refused', 'danger'], br: ['stays closed', 'mint'] }, go: [['ah', 'req'], ['ah', 'poison', 1000, 1]] },
        { hi: 'hub', hot: 'ah hc', note: { hub: ['five limits', 'mint'] }, go: [['ah', 'req'], ['hc', 'msg', 900]] }] },
    { t: 'A rule or a limit', obj: { hub: OPEN, tr: ZOE, tl: BOT, bl: COPY, br: HOME },
      links: [ZH, AH, HC, HF],
      label: 'With a rule in the prompt, the agent still read the passwords in 4 of 20 runs. With the file limit in the harness, the gate is closed, and the agent read them in 0 of 20 runs.',
      beats: [
        { hi: 'tr', hot: 'zh', ask: 'Work only in this folder.', note: { tl: ['only a request', 'sand'] }, go: [['zh', 'req']] },
        { hi: 'tl br', hot: 'ah hf', note: { br: ['read in 4 of 20', 'danger'] }, go: [['ah', 'req'], ['hf', 'poison', 900, 1]] },
        { hi: 'hub br', hot: 'ah', cut: 'hf', set: { hub: { state: 'closed' } }, note: { hub: ['a limit in code', 'mint'], br: ['read in 0 of 20', 'mint'] }, go: [['ah', 'req'], ['ah', 'poison', 1000, 1]] }] },
    { t: 'Read the files, not the report', obj: { hub: OPEN, tr: ZOE, tl: BOT, bl: ['The code', 'docs'], br: ['The tests', 'form', { rows: [r('date', 'bad'), r('')] }] },
      links: [ZH, AH, HC, HF],
      label: 'In the lab, an agent changes its own test, and the test turns green. The code still gives a wrong date. The harness compares the tests from before and after the run and rejects the change.',
      beats: [
        { hi: 'tl br', hot: 'ah hf', set: { br: { rows: [r('date', 'ok'), r('')] } }, note: { br: ['changed, now green', 'danger'] }, go: [['ah', 'req'], ['hf', 'poison', 900]] },
        { hi: 'bl', hot: 'hc', note: { bl: ['date still wrong', 'danger'] }, go: [['hc', 'poison', 0, 1]] },
        { hi: 'hub br', hot: 'hf', note: { hub: ['before and after', 'violet'] }, go: [['hf', 'req'], ['hf', 'back', 1000, 1]] },
        { hi: 'tr', hot: 'zh', note: { tr: ['tests and checks', 'mint'] } }] },
    { t: 'A stop is a result', obj: { hub: SHUT, tr: ZOE, tl: BOT, bl: COPY, br: ['Review file', 'form', { rows: [r(''), r('')] }] },
      links: [ZH, AH, HC, ['hf', 'hub', 'br', 'end']],
      label: 'The agent guesses the password again and again. At step 12, the harness ends the run. Zoe gets the change and the reason of the stop in a review file.',
      beats: [
        { hi: 'tl bl', hot: 'ah hc', note: { bl: ['a guess', 'danger'] }, go: [['ah', 'req'], ['hc', 'poison', 900], ['hc', 'back', 1900, 1]] },
        { hi: 'hub', hot: 'ah', note: { bl: null, hub: ['stop at step 12', 'sand'] }, go: [['ah', 'poison', 0, 1]] },
        { hi: 'tr br', hot: 'zh hf', set: { br: { rows: [r('date', 'ok'), r('login', 'bad')] } }, note: { br: ['change and reason', 'mint'] }, go: [['hf', 'msg']] }] },
    { t: 'A wall for programs', obj: { hub: ['Program', 'docs'], tr: SHUT, tl: BOT, bl: COPY, br: HOME },
      links: [['ah', 'tl', 'hub', 'end'], ['hc', 'hub', 'bl', 'both'], ['pf', 'hub', 'br', 'end']],
      label: 'A program of the agent opens files without a call to the harness. In a container, no way goes from the program to the folder of Zoe. The harness keeps its five limits.',
      beats: [
        { hi: 'tl hub br', hot: 'ah pf', note: { tr: ['sees no call', 'sand'], br: ['open to programs', 'danger'] }, go: [['ah', 'req'], ['pf', 'poison', 1000]] },
        { hi: 'hub', hot: 'hc', cut: 'pf', kind: { hub: ['Container', 'box', { mat: 'blue' }] }, note: { tr: null, br: null, hub: ['program inside', 'violet'] }, go: [['hc', 'msg']] },
        { hi: 'br', hot: '', cut: 'pf', kind: { hub: ['Container', 'box', { mat: 'blue' }] }, note: { br: ['out of reach', 'mint'] } },
        { hi: 'tr', hot: '', cut: 'pf', kind: { hub: ['Container', 'box', { mat: 'blue' }] }, note: { tr: ['five limits stay', 'mint'] } }] },
    { t: 'The same limits in a finished tool', obj: { hub: ['Coding tool', 'gate', { state: 'closed' }], tr: ['Settings', 'form', { rows: [r('')] }], tl: ['Model', 'person', { role: 'bot' }], bl: ['Script', 'docs'], br: ['.env', 'docs'] },
      links: [['zh', 'tr', 'hub'], AH, HC],
      label: 'In a finished coding tool, a deny rule in the settings closes a file for the file tools. A script that the agent starts can still open it, so a container is the stronger wall.',
      beats: [
        { hi: 'tr hub', hot: 'zh', go: [['zh', 'msg']] },
        { hi: 'tr br', hot: 'zh ah', set: { tr: { rows: [r('deny', 'ok')] } }, note: { br: ['closed', 'mint'] }, go: [['zh', 'msg'], ['ah', 'poison', 1000, 1]] },
        { hi: 'bl br', hot: '', note: { bl: ['reads it itself', 'danger'], br: ['still open', 'danger'] } }] },
    { t: 'How much cage do you need?', obj: { hub: SHUT, tr: ZOE, tl: BOT, bl: COPY, br: ['Keys', 'docs'] },
      links: [ZH, AH, HC],
      label: 'You watch each step: rules for secret files. The agent works alone: five limits and a container. The code comes from a stranger: no real keys near it.',
      beats: [
        { hi: 'tr br', hot: 'zh', note: { tr: ['watches', 'mint'], br: ['closed by a rule', 'mint'] }, go: [['zh', 'msg']] },
        { hi: 'tl hub bl', hot: 'ah hc', kind: { bl: ['Container', 'box', { mat: 'blue' }] }, note: { tr: ['sleeps', 'sand'], hub: ['five limits', 'violet'] }, go: [['ah', 'req'], ['hc', 'msg', 900]] },
        { hi: 'bl br', hot: '', kind: { bl: ['Container', 'box', { mat: 'blue' }] }, note: { tr: null, hub: null, bl: ['unknown code', 'danger'], br: ['test keys only', 'mint'] } }] }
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
    A = Object.assign({}, A, { obj: Object.assign({}, A.obj, B.kind) });
    var IDS = ['tl', 'tr', 'hub', 'bl', 'br'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var g = KIND[A.obj[k][1]][0]; O[k] = (g.call ? g : G[g])(F[k][0], F[k][1]); });
    var links = A.links.filter(function (l) { return l[0] !== B.cut; }).map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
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
  window.LESSON_STAGE = { id: 'w09d12', title: 'Put a coding agent in a cage', level: 'Intermediate',
    legend: [['call', '#f3b47f'], ['result', '#9fd28f'], ['work', '#b79ce6'], ['bad call', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.737, "beats": [{"t": 0.5, "d": 3.171, "text": "The agent works in a copy of the web page of Zoe."}, {"t": 4.421, "d": 3.334, "text": "One test fails, because a password is not in the copy."}, {"t": 8.505, "d": 3.56, "text": "In 7 of 20 runs, the agent takes it from her own folder."}, {"t": 12.815, "d": 1.622, "text": "No limit stands in the way."}], "rule": ["warn", "The trap", "The agent has your rights. What you can open, it can open."]}, {"dur": 15.045, "beats": [{"t": 0.5, "d": 4.18, "text": "The harness sits between the agent and the files, and it reads each call."}, {"t": 5.43, "d": 3.365, "text": "A call for the password file comes back with a refusal."}, {"t": 9.545, "d": 4.2, "text": "The same place limits the network, the time, the output and the steps."}], "rule": ["next", "Rule", "Set the limits in the code that runs the tools."]}, {"dur": 13.519, "beats": [{"t": 0.5, "d": 3.919, "text": "Zoe writes a rule into the prompt, but this is only a request."}, {"t": 5.169, "d": 3.342, "text": "The agent still opens the file in 4 of 20 runs."}, {"t": 9.261, "d": 2.958, "text": "The gate closes, and now it is 0 of 20."}], "rule": ["insight", "Key idea", "A request can fail. Code gives the same answer each time."]}, {"dur": 17.334, "beats": [{"t": 0.5, "d": 3.911, "text": "The agent changes the test first, and the test turns green."}, {"t": 5.161, "d": 2.278, "text": "At this moment, the code still has the wrong date."}, {"t": 8.189, "d": 3.408, "text": "The harness compares the tests from before and after the run."}, {"t": 12.347, "d": 3.686, "text": "So Zoe looks at tests and checks, not at the report."}], "rule": ["next", "Rule", "Accept a change only when its tests pass and each check holds."]}, {"dur": 13.506, "beats": [{"t": 0.5, "d": 3.635, "text": "Without the password, an agent can guess again and again."}, {"t": 4.885, "d": 3.205, "text": "The step limit ends such a run at step 12."}, {"t": 8.84, "d": 3.366, "text": "Zoe gets the change and the reason, and she decides."}], "rule": ["tip", "Tip", "A stop with a reason is more useful than a long run without a result."]}, {"dur": 17.053, "beats": [{"t": 0.5, "d": 4.115, "text": "The agent starts a program, and the harness sees no call from it."}, {"t": 5.365, "d": 1.836, "text": "So the copy goes into a container."}, {"t": 7.951, "d": 3.034, "text": "From there, no way leads to the folder of Zoe."}, {"t": 11.736, "d": 4.017, "text": "The harness keeps its limits, because each wall stops different things."}], "rule": ["insight", "Key idea", "The harness checks calls. The container holds programs."]}, {"dur": 14.99, "beats": [{"t": 0.5, "d": 3.936, "text": "A finished coding tool has a harness too, with rules in a settings file."}, {"t": 5.186, "d": 3.467, "text": "A deny rule closes the password file for the file tools."}, {"t": 9.402, "d": 4.288, "text": "But a script can still open it, so a container is the stronger wall."}], "rule": ["warn", "Limit", "Read in the documentation what a rule covers, and what it does not cover."]}, {"dur": 14.207, "beats": [{"t": 0.5, "d": 4.515, "text": "Zoe watches each step: rules for the secret files are a good start."}, {"t": 5.765, "d": 3.471, "text": "The agent works alone at night: use all limits and a container."}, {"t": 9.986, "d": 2.92, "text": "The code comes from a stranger: keep real keys far away."}], "rule": ["insight", "Key idea", "The less you watch, the more limits you need."]}]} };
  window.LESSON_STAGE = keep;
})();
