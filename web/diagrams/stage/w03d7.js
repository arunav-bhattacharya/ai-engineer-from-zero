/* w03d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d7 · Build: CLI chat app: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w03d7.tour.json). A star, with the engine of w00s: the chat loop in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Sam or the user stands at `tr` in each step. Each step is data: objects, links and beats. */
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
  var SAM = ['Sam', 'person', { role: 'customer', cut: 'short', hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', beard: 1 }], USR = ['User', 'person', { role: 'person', cut: 'short', hair: '#2A211E', shirt: '#5D8D8A', skin: 'dark' }];
  var LOOP = ['Chat loop', 'app'], LLM = ['Model', 'model'], HIS = 'History';
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var UL = ['ul', 'tr', 'hub', 'both'], LH = ['lh', 'hub', 'tl', 'both'], LM = ['lm', 'hub', 'bl', 'both'];
  var STEP = [
    { t: 'The half answer', obj: { hub: LOOP, tr: USR, tl: [HIS, 'form', { rows: [r('question'), r('answer')] }], bl: LLM, br: ['Next answer', 'docs'] },
      links: [UL, LH, LM, ['ln', 'hub', 'br']],
      label: 'A user asks the chat app, and the app asks the model. The network drops, so half an answer arrives. The app saves it, and the next answer is wrong.',
      beats: [
        { hi: 'tr bl', hot: 'ul lm', set: { tl: { rows: [r('question', 'ok'), r('answer')] } }, go: [['ul', 'req'], ['lm', 'req', 900]] },
        { hi: 'bl', hot: 'lm', note: { bl: ['half an answer', 'danger'] }, go: [['lm', 'poison', 0, 1]] },
        { hi: 'tl br', hot: 'lh ln', set: { tl: { rows: [r('question', 'ok'), r('answer', 'bad')] } }, note: { tl: ['half is saved', 'danger'], br: ['wrong', 'danger'] }, go: [['lh', 'poison'], ['ln', 'poison', 1000]] }] },
    { t: 'Two files, two jobs', obj: { hub: ['providers.py', 'tool', { mat: 'purple' }], tr: SAM, tl: ['chat_cli.py', 'app'], bl: LLM, br: ['Paid model', 'model', { mat: 'orange' }] },
      links: [['cp', 'tl', 'hub', 'both'], ['pm', 'hub', 'bl', 'both'], ['pp', 'hub', 'br', 'both']],
      label: 'The file chat_cli.py sends the history to the file providers.py. This file calls the local model, or later a paid one. The answer comes back in small pieces.',
      beats: [
        { hi: 'tl hub', hot: 'cp', note: { tl: ['the loop', 'violet'] }, go: [['cp', 'req']] },
        { hi: 'hub bl br', hot: 'pm pp', note: { br: ['maybe later', 'sand'] }, go: [['pm', 'req'], ['pp', 'req', 700]] },
        { hi: 'bl tl', hot: 'pm cp', note: { bl: ['small pieces', 'mint'] }, go: [['pm', 'back', 0, 1], ['pm', 'back', 350, 1], ['cp', 'back', 1000, 1], ['cp', 'back', 1350, 1]] }] },
    { t: 'Six steps in each turn', obj: { hub: LOOP, tr: USR, tl: [HIS, 'form', { rows: [r('question'), r('answer')] }], bl: LLM, br: ['Counter', 'ledger', { rows: 1 }] },
      links: [UL, LH, LM, ['lc', 'hub', 'br']],
      label: 'The question goes into the history and to the model. The pieces come back. The full text goes into the history, and the counter adds the tokens.',
      beats: [
        { hi: 'tr tl', hot: 'ul lh lm', set: { tl: { rows: [r('question', 'ok'), r('answer')] } }, go: [['ul', 'req'], ['lh', 'write', 800], ['lm', 'req', 1500]] },
        { hi: 'bl hub', hot: 'lm', note: { hub: ['collects', 'violet'] }, go: [['lm', 'back', 0, 1], ['lm', 'back', 350, 1], ['lm', 'back', 700, 1]] },
        { hi: 'tl br', hot: 'lh lc', set: { tl: { rows: [r('question', 'ok'), r('answer', 'ok')] }, br: { rows: 4 } }, note: { tl: ['the full text', 'mint'], br: ['+ 13 tokens', 'sand'] }, go: [['lh', 'write'], ['lc', 'write', 700]] }] },
    { t: 'Save only complete answers', obj: { hub: LOOP, tr: SAM, tl: [HIS, 'form', { rows: [r('question', 'ok'), r('answer')] }], bl: ['Fake server', 'model', { mat: 'orange' }], br: ['Requests', 'ledger', { rows: 1 }] },
      links: [UL, LH, LM, ['lr', 'bl', 'br']].slice(0, 3),
      label: 'A fake server sends two pieces and then an error. The loop takes the question out of the history, tells the user to ask again, and sends no second request.',
      beats: [
        { hi: 'bl', hot: 'lm', note: { bl: ['2 pieces, an error', 'danger'] }, go: [['lm', 'back', 0, 1], ['lm', 'poison', 700, 1]] },
        { hi: 'tl', hot: 'lh', set: { tl: { rows: [r('question', 'bad'), r('answer', 'bad')] } }, note: { tl: ['not saved', 'mint'] }, go: [['lh', 'write']] },
        { hi: 'tr br', hot: 'ul', note: { tr: ['ask again', 'violet'], br: ['only 1', 'mint'] }, go: [['ul', 'msg', 0, 1]] }] },
    { t: 'Old messages go out in pairs', obj: { hub: LOOP, tr: USR, tl: [HIS, 'form', { rows: [r('due date'), r('thanks'), r('more')] }], bl: LLM, br: ['Out', 'docs'] },
      links: [UL, LH, LM, ['lo', 'hub', 'br']],
      label: 'The history is full. The oldest question goes out together with its answer. A summary goes in, and the model still knows the due date.',
      beats: [
        { hi: 'tl', hot: 'lh', set: { tl: { rows: [r('due date', 'ok'), r('thanks', 'ok'), r('more', 'ok')] } }, note: { tl: ['4 of 4: full', 'sand'] }, go: [['lh', 'write']] },
        { hi: 'tl br', hot: 'lh lo', set: { tl: { rows: [r('due date', 'bad'), r('thanks', 'bad'), r('more', 'ok')] } }, note: { br: ['two together', 'danger'] }, go: [['lh', 'poison', 0, 1], ['lo', 'poison', 900]] },
        { hi: 'tl bl', hot: 'lh lm', set: { tl: { rows: [r('summary', 'ok'), r('more', 'ok'), r('more', 'ok')] } }, note: { tl: ['due on the 20th', 'mint'] }, go: [['lh', 'write'], ['lm', 'req', 900]] }] },
    { t: 'Write each turn down', obj: { hub: LOOP, tr: SAM, tl: ['Trace file', 'ledger', { rows: 1 }], bl: LLM, br: ['Git', 'tool'] },
      links: [UL, ['lt', 'hub', 'tl', 'both'], LM],
      label: 'After each turn, the loop writes one line into the trace file. Sam searches the file. Git has no arrow to it, because the file has the words of users.',
      beats: [
        { hi: 'tl', hot: 'lt', set: { tl: { rows: 5 } }, note: { tl: ['a line each turn', 'violet'] }, go: [['lt', 'write'], ['lt', 'write', 600]] },
        { hi: 'tr tl', hot: 'ul lt', note: { tr: ['searches', 'mint'] }, go: [['ul', 'req'], ['lt', 'back', 900, 1], ['ul', 'back', 1800, 1]] },
        { hi: 'br', hot: '', note: { br: ['ignores the file', 'sand'] } }] },
    { t: 'When this loop is enough', obj: { hub: LOOP, tr: USR, tl: ['In memory', 'docs'], bl: ['Framework', 'tool'], br: ['Database', 'ledger', { rows: 2 }] },
      links: [UL, ['lh', 'hub', 'tl', 'both'], ['lf', 'bl', 'hub'], ['ld', 'hub', 'br', 'both']],
      label: 'For one user, the history stays in memory. For many users, each one gets a history in a database. A framework can do this work, after a test.',
      beats: [
        { hi: 'tr tl', hot: 'ul lh', note: { tl: ['one user', 'mint'] }, go: [['ul', 'req'], ['lh', 'write', 800]] },
        { hi: 'br', hot: 'ld', set: { br: { rows: 6 } }, note: { br: ['one for each user', 'violet'] }, go: [['ld', 'write'], ['ld', 'write', 400], ['ld', 'write', 800]] },
        { hi: 'bl', hot: 'lf', note: { bl: ['test it first', 'sand'] }, go: [['lf', 'msg']] }] },
    { t: 'Dos and don’ts', obj: { hub: LOOP, tr: USR, tl: [HIS, 'form', { rows: [r('question', 'ok'), r('answer')] }], bl: LLM, br: ['Tests', 'form', { rows: [r('error'), r('break'), r('stop')] }] },
      links: [UL, LH, LM, ['lt', 'br', 'hub']],
      label: 'Sam changes the history in one place. Tests check each way to fail. Then the user gets the full answer.',
      beats: [
        { hi: 'hub tl', hot: 'lh', note: { hub: ['one place', 'violet'] }, go: [['lh', 'write']] },
        { hi: 'br', hot: 'lt', set: { br: { rows: [r('error', 'ok'), r('break', 'ok'), r('stop', 'ok')] } }, note: { br: ['6 passed', 'mint'] }, go: [['lt', 'back']] },
        { hi: 'tr tl', hot: 'ul lh', set: { tl: { rows: [r('question', 'ok'), r('answer', 'ok')] } }, note: { tr: ['full answer', 'mint'] }, go: [['ul', 'back', 0, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w03d7', title: 'Build: CLI chat app', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.243, "beats": [{"t": 0.5, "d": 3.42, "text": "The user asks Sam’s chat app, and the app asks the model."}, {"t": 4.67, "d": 2.88, "text": "The network drops, and only half of the answer arrives."}, {"t": 8.3, "d": 3.644, "text": "The app saves it, so the next question goes out with a wrong history."}], "rule": ["warn", "The trap", "Half an answer in the history looks like a full one."]}, {"dur": 12.476, "beats": [{"t": 0.5, "d": 2.339, "text": "The loop sends the history to the first file."}, {"t": 3.589, "d": 3.11, "text": "The first file knows the provider, and it calls the model."}, {"t": 7.449, "d": 3.727, "text": "The model sends small pieces back, and the loop prints each one."}], "rule": ["next", "Rule", "The loop never asks which model answers."]}, {"dur": 13.291, "beats": [{"t": 0.5, "d": 3.127, "text": "The question goes into the history, and then to the model."}, {"t": 4.377, "d": 2.403, "text": "The pieces come back, and the loop collects them."}, {"t": 7.53, "d": 4.462, "text": "Only the full text goes into the history, and the counter adds the tokens."}], "rule": ["insight", "Key idea", "A turn has two moments when it changes the history: the question and the full answer."]}, {"dur": 14.678, "beats": [{"t": 0.5, "d": 4.161, "text": "A fake server on the laptop sends two pieces, and then an error."}, {"t": 5.411, "d": 2.988, "text": "The loop takes the question out of the history again."}, {"t": 9.148, "d": 4.23, "text": "It tells the user to ask again, and it sends no second request."}], "rule": ["next", "Rule", "Try again only when no word is on the screen."]}, {"dur": 14.455, "beats": [{"t": 0.5, "d": 3.352, "text": "The history has room for four messages, and it is full."}, {"t": 4.602, "d": 3.008, "text": "The oldest question goes out together with its answer."}, {"t": 8.361, "d": 4.794, "text": "In a real app, a short summary goes in, so the model still knows the due date."}], "rule": ["tip", "Tip", "A limit keeps the cost low, and a summary keeps the facts."]}, {"dur": 13.518, "beats": [{"t": 0.5, "d": 3.066, "text": "After each turn, the loop writes one line into a file."}, {"t": 4.316, "d": 3.354, "text": "Later, Sam searches the file and finds the strange answer."}, {"t": 8.42, "d": 3.798, "text": "Git ignores this file, because it has the words of real users."}], "rule": ["tip", "Tip", "Write failed turns down too. Then you see how often answers break."]}, {"dur": 15.726, "beats": [{"t": 0.5, "d": 3.826, "text": "One user in one program: the history can stay in memory."}, {"t": 5.076, "d": 3.929, "text": "Many users on a server: each one gets a history in a database."}, {"t": 9.755, "d": 4.671, "text": "A framework can do this work, but Sam tests it with a broken answer first."}], "rule": ["insight", "Key idea", "The rule stays the same when the app grows."]}, {"dur": 12.625, "beats": [{"t": 0.5, "d": 2.325, "text": "Sam changes the history in one place only."}, {"t": 3.575, "d": 2.913, "text": "A test checks each way to fail, with no model."}, {"t": 7.239, "d": 4.086, "text": "Then the user gets the full answer, also after a bad network."}], "rule": ["next", "Next step", "Find each place in your code that adds a message to a history."]}]} };
  window.LESSON_STAGE = keep;
})();
