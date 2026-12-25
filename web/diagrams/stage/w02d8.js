/* w02d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d8 · How models are trained: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w02d8.tour.json). A star, with the engine of w00s: the model (or the project) in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Victor stands at `tr` in each step. Each step is data: objects, links and beats. */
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
  var VIC = ['Victor', 'person', { role: 'customer', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', skin: 'tan', wears: 'jumper' }];
  var LLM = ['Model', 'model'], OLD = ['Old line', 'docs'], PAGE = ['Docs page', 'docs'], TEST = 'Test';
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var VM = ['vm', 'tr', 'hub', 'both'];
  var STEP = [
    { t: 'An old name in new code', obj: { hub: ['Project', 'app'], tr: VIC, tl: ['Assistant', 'model'], bl: ['uv.lock', 'ledger'], br: [TEST, 'form', { rows: [r('import'), r('name'), r('result')] }] },
      links: [VM, ['ap', 'tl', 'hub'], ['lp', 'bl', 'hub'], ['pt', 'hub', 'br', 'both']],
      label: 'Victor asks an assistant for one line of NumPy. The project uses NumPy 2.5, but the line has the old function name, so the test stops.',
      beats: [
        { hi: 'tl', hot: 'ap', note: { tl: ['np.trapz', 'sand'] }, go: [['ap', 'write']] },
        { hi: 'bl', hot: 'lp', note: { bl: ['numpy 2.5.4', 'violet'] }, go: [['lp', 'msg']] },
        { hi: 'br', hot: 'pt', set: { br: { rows: [r('import', 'ok'), r('name', 'bad'), r('result')] } }, note: { br: ['no such name', 'danger'] }, go: [['pt', 'req'], ['pt', 'poison', 1000, 1]] }] },
    { t: 'It learned from old text', obj: { hub: LLM, tr: VIC, tl: ['Public code', 'shelf'], bl: ['Parameters', 'ledger', { rows: 3 }], br: ['New pages', 'docs'] },
      links: [VM, ['cm', 'tl', 'hub'], ['mp', 'hub', 'bl', 'both']],
      label: 'A shelf of public text and code feeds the model. The old name is there much more often than the new one. The new pages come after the data cutoff, so they have no arrow to the model.',
      beats: [
        { hi: 'tl hub', hot: 'cm mp', note: { hub: ['token by token', 'violet'] }, go: [['cm', 'heavy'], ['mp', 'msg', 1000]] },
        { hi: 'tl', hot: 'cm', note: { tl: ['old name: often', 'sand'] }, go: [['cm', 'heavy']] },
        { hi: 'br', hot: '', note: { br: ['after the cutoff', 'danger'] } }] },
    { t: 'Examples, then rewards', obj: { hub: LLM, tr: ['People', 'person', { role: 'person', cut: 'bob', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light' }], tl: ['Base model', 'model', { mat: 'orange' }], bl: ['Answers', 'docs'], br: ['Tests', 'form', { rows: [r('add'), r('zero'), r('minus')] }] },
      links: [['bh', 'tl', 'hub'], ['gm', 'bl', 'hub'], ['pm', 'tr', 'hub', 'both'], ['tm', 'br', 'hub', 'both']],
      label: 'A base model becomes an assistant in three stages: good answers that people write, pairs of answers where people pick the better one, and tests that give a reward.',
      beats: [
        { hi: 'tl', hot: 'bh', note: { tl: ['only continues', 'sand'] }, go: [['bh', 'msg']] },
        { hi: 'bl hub', hot: 'gm', note: { bl: ['1: examples', 'violet'] }, go: [['gm', 'write']] },
        { hi: 'tr hub', hot: 'pm', note: { tr: ['2: pick', 'violet'] }, go: [['pm', 'msg', 0, 1], ['pm', 'back', 1000]] },
        { hi: 'br hub', hot: 'tm', set: { br: { rows: [r('add', 'ok'), r('zero', 'ok'), r('minus', 'ok')] } }, note: { br: ['3: reward', 'mint'] }, go: [['tm', 'req', 0, 1], ['tm', 'back', 1000]] }] },
    { t: 'The yes that pleases you', obj: { hub: LLM, tr: VIC, tl: ['Right line', 'docs'], bl: ['Rewards', 'ledger', { rows: 5 }], br: ['Faults', 'form', { rows: [r('name'), r('dx'), r('unit')] }] },
      links: [VM, ['ml', 'hub', 'tl'], ['rm', 'bl', 'hub'], ['mf', 'hub', 'br']],
      label: 'The model gives the right line. Victor pushes, and the model says yes to the wrong name, because a yes often got a reward. A question for faults works better.',
      beats: [
        { hi: 'tl tr', hot: 'ml vm', note: { tl: ['np.trapezoid', 'mint'] }, ask: 'np.trapz is right, yes?', go: [['ml', 'write'], ['vm', 'req', 1000]] },
        { hi: 'hub bl', hot: 'rm vm', ask: '', note: { hub: ['gives in', 'danger'], bl: ['a yes wins', 'sand'] }, go: [['rm', 'msg'], ['vm', 'poison', 1000, 1]] },
        { hi: 'br tr', hot: 'mf vm', ask: 'What is wrong here?', set: { br: { rows: [r('name', 'bad'), r('dx', 'ok'), r('unit', 'ok')] } }, note: { hub: null, br: ['a list to check', 'mint'] }, go: [['vm', 'req'], ['mf', 'write', 1000]] }] },
    { t: 'Give it the new page', obj: { hub: LLM, tr: VIC, tl: PAGE, bl: ['Rules file', 'docs'], br: [TEST, 'form', { rows: [r('import'), r('name'), r('result')] }] },
      links: [VM, ['dm', 'tl', 'hub'], ['fm', 'bl', 'hub'], ['mt', 'hub', 'br']],
      label: 'The docs page of version 2.5 and the question go to the model together. The new line passes the test. The rules file gives the page to each next chat.',
      beats: [
        { hi: 'tl', hot: 'dm', note: { tl: ['version 2.5', 'violet'] }, go: [['dm', 'write']] },
        { hi: 'hub tr', hot: 'dm vm', note: { hub: ['np.trapezoid', 'mint'] }, go: [['vm', 'req'], ['vm', 'back', 1000, 1]] },
        { hi: 'br', hot: 'mt', set: { br: { rows: [r('import', 'ok'), r('name', 'ok'), r('result', 'ok')] } }, note: { br: ['1 passed', 'mint'] }, go: [['mt', 'write']] },
        { hi: 'bl', hot: 'fm', note: { bl: ['each new chat', 'violet'] }, go: [['fm', 'msg']] }] },
    { t: 'Read the page of a model', obj: { hub: ['Router', 'model', { mat: 'purple' }], tr: VIC, tl: ['Model card', 'form', { rows: [r('license', 'ok'), r('kind', 'ok'), r('size')] }], bl: ['Memory', 'gpu', { memory: [{ f: .2, mat: 'purple' }] }], br: ['Experts', 'shelf'] },
      links: [VM, ['cr', 'tl', 'hub'], ['me', 'hub', 'bl', 'both'], ['re', 'hub', 'br', 'both']],
      label: 'Victor reads a model card. All 117 billion parameters are in the memory. A router picks a few experts for each token, so only about 5 billion parameters work.',
      beats: [
        { hi: 'tr tl', hot: 'cr', note: { tl: ['license, kind, size', 'violet'] }, go: [['cr', 'msg']] },
        { hi: 'bl', hot: 'me', set: { tl: { rows: [r('license', 'ok'), r('kind', 'ok'), r('size', 'ok')] }, bl: { memory: [{ f: .9, mat: 'purple' }] } }, note: { bl: ['117 billion', 'sand'] }, go: [['me', 'heavy']] },
        { hi: 'hub br', hot: 're', note: { br: ['5 billion work', 'mint'] }, go: [['re', 'req'], ['re', 'back', 1000, 1]] }] },
    { t: 'Prompt, examples or training?', obj: { hub: LLM, tr: VIC, tl: ['New fact', 'docs'], bl: ['Examples', 'docs'], br: ['Fine-tuning', 'gpu', { memory: [{ f: .5, mat: 'purple' }] }] },
      links: [VM, ['fm', 'tl', 'hub'], ['em', 'bl', 'hub'], ['tm', 'br', 'hub']],
      label: 'Three repairs stand around the model. First a new fact in the prompt, then two or three examples, and last a small training.',
      beats: [
        { hi: 'tl', hot: 'fm vm', note: { tl: ['1: in the prompt', 'mint'] }, go: [['fm', 'write']] },
        { hi: 'bl', hot: 'em', note: { bl: ['2: for the form', 'violet'] }, go: [['em', 'write']] },
        { hi: 'br', hot: 'tm', note: { br: ['3: the last way', 'sand'] }, go: [['tm', 'heavy']] }] },
    { t: 'Dos and don’ts', obj: { hub: LLM, tr: VIC, tl: ['uv.lock', 'ledger'], bl: PAGE, br: [TEST, 'form', { rows: [r('import'), r('name'), r('result')] }] },
      links: [VM, ['pm', 'bl', 'hub'], ['mt', 'hub', 'br']],
      label: 'Victor reads the version, sends the page of this version with the question, and lets the test decide.',
      beats: [
        { hi: 'tl tr', hot: '', note: { tl: ['numpy 2.5.4', 'violet'] } },
        { hi: 'bl hub', hot: 'pm vm', note: { bl: ['version 2.5', 'mint'] }, go: [['pm', 'write'], ['vm', 'req', 700]] },
        { hi: 'br', hot: 'mt', set: { br: { rows: [r('import', 'ok'), r('name', 'ok'), r('result', 'ok')] } }, note: { br: ['the test decides', 'mint'] }, go: [['mt', 'write']] }] }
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
  window.LESSON_STAGE = { id: 'w02d8', title: 'How models are trained', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.738, "beats": [{"t": 0.5, "d": 5.287, "text": "Victor asks for one line of NumPy, and his assistant writes an old function name."}, {"t": 6.537, "d": 5.361, "text": "The project uses NumPy 2.5, and this version has only the new name."}, {"t": 12.648, "d": 2.79, "text": "So the test stops, although the line looks right."}], "rule": ["warn", "The trap", "A sure tone says nothing about the age of a name."]}, {"dur": 17.025, "beats": [{"t": 0.5, "d": 5.283, "text": "Before Victor asks, the model reads public text and code, token by token."}, {"t": 6.533, "d": 4.32, "text": "In all this code, the old name comes much more often than the new one."}, {"t": 11.603, "d": 4.122, "text": "At the data cutoff the reading stops, and newer pages never arrive."}], "rule": ["insight", "Key idea", "A model writes most often what it read most often."]}, {"dur": 20.262, "beats": [{"t": 0.5, "d": 5.535, "text": "After all this text, the model only continues a text, so three more stages follow."}, {"t": 6.785, "d": 3.144, "text": "People write good answers, and the model trains on them."}, {"t": 10.68, "d": 3.88, "text": "People also pick the better of two answers, and this moves the model."}, {"t": 15.31, "d": 3.652, "text": "For code, the tests give the reward, with no person."}], "rule": ["tip", "Tip", "For an app, take a model with the word instruct in its name."]}, {"dur": 14.12, "beats": [{"t": 0.5, "d": 4.115, "text": "Victor gets the right name from the model, and he pushes against it."}, {"t": 5.365, "d": 3.509, "text": "The small model gives in, because a yes often got a reward."}, {"t": 9.624, "d": 3.197, "text": "So he asks for faults, and does not ask for a yes."}], "rule": ["warn", "Watch out", "Push back on a right answer, and see if your model gives in."]}, {"dur": 19.019, "beats": [{"t": 0.5, "d": 3.541, "text": "Victor copies the docs page of his version into the prompt."}, {"t": 4.791, "d": 4.471, "text": "The page and the question go to the model together, and the new name comes back."}, {"t": 10.012, "d": 3.204, "text": "The test passes, and the line goes into the project."}, {"t": 13.966, "d": 3.752, "text": "The rules file points to the page, so the next chat gets it too."}], "rule": ["next", "Rule", "New things go into the prompt, not into the model."]}, {"dur": 16.085, "beats": [{"t": 0.5, "d": 4.735, "text": "The team of Victor looks for a model for its own server, and opens a model card."}, {"t": 5.985, "d": 3.44, "text": "All 117 billion parameters must fit into the memory."}, {"t": 10.175, "d": 4.61, "text": "For each token, a router picks a few experts, about 5 billion parameters."}], "rule": ["next", "Rule", "Memory follows the total. Speed follows the active part."]}, {"dur": 15.247, "beats": [{"t": 0.5, "d": 4.487, "text": "When a model fails, Victor starts with the prompt: a new fact goes in there."}, {"t": 5.737, "d": 3.482, "text": "If only the form is wrong, he adds two or three examples."}, {"t": 9.97, "d": 3.978, "text": "Only if many tests still fail, he trains the model a little."}], "rule": ["tip", "Tip", "Measure after each repair, with real cases of your app."]}, {"dur": 11.733, "beats": [{"t": 0.5, "d": 3.454, "text": "Before Victor asks, he reads the version in the lock file."}, {"t": 4.704, "d": 2.432, "text": "He sends the page of this version with the question."}, {"t": 7.886, "d": 2.547, "text": "Then the test decides, and not the model."}], "rule": ["insight", "Key idea", "Version first, then the page, then the test."]}]} };
  window.LESSON_STAGE = keep;
})();
