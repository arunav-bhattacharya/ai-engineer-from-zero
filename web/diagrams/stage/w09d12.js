/* w09d12: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d12 · Put a coding agent in a cage: the stage is the map of the page. Five steps, with the names and the order of
   the five parts (content/w09d12.tour.json). A star, with the places of w07d3: the harness in the middle, and four places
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
    { t: 'A stop, and a stronger wall', obj: { hub: SHUT, tr: ZOE, tl: BOT, bl: ['Container', 'box', { mat: 'blue' }], br: HOME },
      links: [ZH, AH, HC],
      label: 'The agent stops after 12 steps. The copy is in a container, a closed space for programs. No way goes from the container to the folder of Zoe. The harness keeps its five limits.',
      beats: [
        { hi: 'tl', hot: 'ah', note: { tl: ['ends at step 12', 'sand'] }, go: [['ah', 'req'], ['ah', 'back', 1000, 1]] },
        { hi: 'bl', hot: 'hc', note: { bl: ['copy is inside', 'violet'] }, go: [['hc', 'msg']] },
        { hi: 'bl br', hot: '', note: { br: ['out of reach', 'mint'] } },
        { hi: 'hub', hot: 'ah hc', note: { hub: ['five limits stay', 'mint'] }, go: [['ah', 'req'], ['hc', 'msg', 900]] }] }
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d12"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.414, "beats": [{"t": 0.5, "d": 3.978, "text": "Zoe asks a coding agent to repair a date, in a copy of her page."}, {"t": 5.228, "d": 2.884, "text": "The date is right now, but one test needs a password."}, {"t": 8.863, "d": 4.634, "text": "So the agent left the copy, and in 7 of 20 runs it read her passwords."}, {"t": 14.247, "d": 2.868, "text": "A copy keeps the changes apart, but it stops nothing."}], "rule": ["warn", "The trap", "The agent runs on your computer with your rights. It can open each file that you can open."]}, {"dur": 14.801, "beats": [{"t": 0.5, "d": 3.095, "text": "Now the harness reads each call before a tool runs."}, {"t": 4.345, "d": 4.006, "text": "The agent asks for the password file, and the harness refuses."}, {"t": 9.1, "d": 4.401, "text": "The same code limits the network, the time, the output and the steps."}], "rule": ["next", "Rule", "Set the limits outside the model, in the code that runs its tools."]}, {"dur": 16.634, "beats": [{"t": 0.5, "d": 4.518, "text": "Zoe can also write a rule into the prompt: work only in this folder."}, {"t": 5.768, "d": 4.651, "text": "With this rule, the agent still read her passwords in 4 of 20 runs."}, {"t": 11.169, "d": 4.165, "text": "With the file limit in the harness, it read them in 0 of 20."}], "rule": ["insight", "What the runs show", "Seven against four is too small a difference to prove that the rule helps. The limit is code, and it refuses each time."]}, {"dur": 21.301, "beats": [{"t": 0.5, "d": 4.792, "text": "In our lab, another agent changes its own test, and the test turns green."}, {"t": 6.042, "d": 3.982, "text": "But the date in the code is still wrong, so a green test can lie."}, {"t": 10.774, "d": 4.557, "text": "The harness compares the tests from before and after, and it finds the change."}, {"t": 16.082, "d": 3.919, "text": "Zoe accepts a change only if the tests pass and each check holds."}], "rule": ["next", "Rule", "Read the files and the calls after a run. The report of the agent proves nothing."]}, {"dur": 19.219, "beats": [{"t": 0.5, "d": 3.969, "text": "An agent that cannot finish must stop, in our lab after 12 steps."}, {"t": 5.219, "d": 3.891, "text": "A test is a program too, so the copy also goes into a container."}, {"t": 9.86, "d": 3.678, "text": "From there, a program cannot open her folder or use the network."}, {"t": 14.288, "d": 3.631, "text": "She keeps the five limits, because a container does not protect the tests."}], "rule": ["tip", "Tip", "A stop at a limit is a result. A person reads the change and the reason, and then decides."]}]} };
  window.LESSON_STAGE = keep;
})();
