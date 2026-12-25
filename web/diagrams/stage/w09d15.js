/* w09d15: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d15 · A code-review agent that starts from a webhook: the stage is the map of the page. Six steps, with the names and the order
   of the six parts (content/w09d15.tour.json). A star: one program in the middle (GitHub, the hook, the worker, then the test), and
   four places around it: `tl`, `tr`, `bl`, `br`. Olivia stands at `tr` in each step. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], key: ['key', 'Key', 34],
    glass: ['hourglass', 'Hourglass', 34], server: [function (x, y) { return G.server(x, y, 40, 2); }, 'Server', 60] };
  var OLIVIA = ['Olivia', 'person', { role: 'engineer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan' }];
  var STRANGER = ['A stranger', 'person', { role: 'customer', cut: 'short', hair: '#8C9099', shirt: '#5F6F52', skin: 'light', hold: 'laptop' }];
  var HOOK = ['Hook', 'app'], TEMPORAL = ['Temporal', 'server', { a: 40, units: 2 }], WORKER = ['Worker', 'app', { mat: 'green' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'One event, four programs', obj: { hub: ['GitHub', 'server', { a: 40, units: 2, mat: 'blue' }], tr: OLIVIA, br: HOOK, bl: WORKER, tl: ['10 seconds', 'glass'] },
      links: [['og', 'tr', 'hub'], ['gh', 'hub', 'br', 'both'], ['wg', 'bl', 'hub', 'both'], ['tg', 'tl', 'hub']],
      label: 'Olivia opens a pull request on GitHub. GitHub sends an event to the hook, and it waits 10 seconds at most. The hook replies at once. A worker reads the change later.',
      beats: [
        { hi: 'tr', hot: 'og', ask: 'Please review my change.', go: [['og', 'req']] },
        { hi: 'br', hot: 'gh', note: { br: ['gets an event', 'violet'] }, go: [['gh', 'msg']] },
        { hi: 'tl br', hot: 'tg gh', note: { br: ['replies at once', 'mint'] }, go: [['gh', 'back', 0, 1]] },
        { hi: 'bl', hot: 'wg', note: { bl: ['takes its time', 'sand'] }, go: [['wg', 'msg', 0, 1]] }] },
    { t: 'Check the signature first', obj: { hub: HOOK, tl: ['GitHub', 'server', { a: 40, units: 2, mat: 'blue' }], tr: OLIVIA, bl: STRANGER, br: ['The secret', 'key'] },
      links: [['gh', 'tl', 'hub', 'both'], ['oh', 'tr', 'hub'], ['sh', 'bl', 'hub', 'both'], ['kh', 'br', 'hub']],
      label: 'A stranger sends a false event to the hook. Olivia gives GitHub and the hook the same secret. The signature of GitHub agrees. The stranger has no secret, and the hook refuses the event.',
      beats: [
        { hi: 'bl', hot: 'sh', note: { bl: ['a false event', 'danger'] }, go: [['sh', 'poison']] },
        { hi: 'tr br', hot: 'oh kh', note: { br: ['here and at GitHub', 'violet'] }, go: [['oh', 'mine'], ['kh', 'mine', 1000]] },
        { hi: 'tl hub', hot: 'gh kh', note: { tl: ['signs the event', 'mint'], hub: ['the same: accepted', 'mint'] }, go: [['gh', 'back']] },
        { hi: 'bl hub', hot: 'sh', note: { hub: ['not the same: 403', 'danger'], bl: ['no secret', 'danger'] }, go: [['sh', 'poison', 0, 1]] }] },
    { t: 'The same event twice', obj: { hub: HOOK, tl: ['GitHub', 'server', { a: 40, units: 2, mat: 'blue' }], tr: OLIVIA, bl: ['The ID', 'form', { rows: [{}, {}, {}] }], br: TEMPORAL },
      links: [['gh', 'tl', 'hub', 'both'], ['oh', 'hub', 'tr'], ['ih', 'bl', 'hub'], ['ht', 'hub', 'br', 'both']],
      label: 'GitHub sends the same event two times. The hook makes an ID from the repository, the number and the commit. Temporal knows this ID, so no second review starts. If Temporal is down, the hook replies 503.',
      beats: [
        { hi: 'tl', hot: 'gh', note: { tl: ['sends it again', 'sand'] }, go: [['gh', 'msg'], ['gh', 'msg', 700]] },
        { hi: 'bl', hot: 'ih', set: { bl: { rows: [r('repo', 'ok'), r('number', 'ok'), r('commit', 'ok')] } }, note: { bl: ['from the commit', 'violet'] }, go: [['ih', 'mine']] },
        { hi: 'br', hot: 'ht gh', note: { br: ['one review only', 'mint'], hub: ['200, already known', 'mint'] }, go: [['ht', 'mine'], ['ht', 'back', 1000, 1], ['gh', 'back', 2000, 1]] },
        { hi: 'br hub', hot: 'ht gh', set: { br: { mat: 'orange' } }, note: { br: ['down', 'danger'], hub: ['503', 'danger'] }, go: [['ht', 'poison', 0, 1], ['gh', 'poison', 1000, 1]] }] },
    { t: 'Read one hunk at a time', obj: { hub: WORKER, tl: ['Git', 'docs'], tr: OLIVIA, bl: ['Model', 'model', { mat: 'purple' }], br: ['One hunk', 'form', { rows: [{}, {}, {}] }] },
      links: [['gw', 'tl', 'hub', 'both'], ['ow', 'hub', 'tr'], ['mw', 'bl', 'hub', 'both'], ['wh', 'hub', 'br', 'both']],
      label: 'The worker asks git for the change. The change comes in hunks with a header. The model reads one hunk and copies the faulty line. Code finds the number of the line for Olivia.',
      beats: [
        { hi: 'tl', hot: 'gw', note: { tl: ['no shell', 'mint'] }, go: [['gw', 'req', 0, 1], ['gw', 'msg', 1000]] },
        { hi: 'br', hot: 'wh', set: { br: { title: '@@ -1,5', rows: [r('line 1'), r('line 2'), r('line 3')] } }, note: { br: ['starts at line 1', 'violet'] }, go: [['wh', 'msg']] },
        { hi: 'bl', hot: 'mw', note: { bl: ['copies the line', 'sand'] }, go: [['mw', 'msg', 0, 1], ['mw', 'mine', 1000]] },
        { hi: 'hub br', hot: 'wh ow', set: { br: { rows: [r('line 1'), r('line 2'), r('line 3', 'bad')] } }, note: { hub: ['a fault in line 3', 'danger'] }, go: [['ow', 'mine']] }] },
    { t: 'The review survives a crash', obj: { hub: WORKER, tl: ['2 minutes', 'glass'], tr: OLIVIA, bl: ['Model', 'model', { mat: 'purple' }], br: TEMPORAL },
      links: [['lw', 'tl', 'hub'], ['ow', 'hub', 'tr'], ['mw', 'bl', 'hub', 'both'], ['wt', 'hub', 'br', 'both']],
      label: 'The worker stops with two hunks in work. Temporal keeps the finished steps and waits for the time limit of two minutes. Then a new worker repeats only the two lost hunks.',
      beats: [
        { hi: 'hub', hot: '', set: { hub: { mat: 'orange' } }, note: { hub: ['stopped', 'danger'], bl: ['2 hunks in work', 'sand'] } },
        { hi: 'br', hot: 'wt', note: { br: ['finished: saved', 'mint'] }, go: [['wt', 'back']] },
        { hi: 'tl', hot: 'lw', set: { tl: { fill: 1 } }, note: { tl: ['the time limit', 'sand'] } },
        { hi: 'hub', hot: 'wt mw ow', set: { hub: { mat: 'green', name: 'New worker' } }, note: { hub: ['only 2 hunks again', 'mint'], bl: null }, go: [['wt', 'mine', 0, 1], ['mw', 'msg', 1000, 1], ['mw', 'msg', 1400, 1]] }] },
    { t: 'Count the false alarms', obj: { hub: ['24 changes', 'docs'], tl: ['Small model', 'model', { mat: 'purple' }], tr: OLIVIA, bl: ['Larger model', 'model', { mat: 'green' }], br: ['Report', 'form', { rows: [{}, {}] }] },
      links: [['sm', 'hub', 'tl'], ['ow', 'hub', 'tr'], ['lm', 'hub', 'bl'], ['cr', 'hub', 'br']],
      label: 'Two models review 24 changes, three times each. The small one finds 33 of 36 faults and has 28 false alarms. The larger one finds 19 and has 2 false alarms. The report is only a comment, and Olivia decides.',
      beats: [
        { hi: 'hub', hot: 'sm lm', note: { hub: ['half of them good', 'sand'] }, go: [['sm', 'msg'], ['lm', 'msg']] },
        { hi: 'tl', hot: 'sm', note: { tl: ['28 false alarms', 'danger'] }, go: [['sm', 'poison']] },
        { hi: 'bl', hot: 'lm', note: { bl: ['2 false alarms', 'mint'] }, go: [['lm', 'back']] },
        { hi: 'tr br', hot: 'cr ow', set: { br: { rows: [r('fault?'), r('fault?')] } }, note: { br: ['only a comment', 'violet'], tr: ['decides', 'mint'] }, go: [['cr', 'mine'], ['ow', 'mine']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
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
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w09d15', title: 'A code-review agent that starts from a webhook', level: 'Advanced',
    legend: [['request', '#f3b47f'], ['good reply', '#9fd28f'], ['event or change', '#efb041', 1], ['ID, secret or finding', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d15"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.362, "beats": [{"t": 0.5, "d": 4.108, "text": "Olivia opens a pull request on GitHub, and she wants a second reader."}, {"t": 5.358, "d": 3.369, "text": "GitHub sends an event to a small program of her team, the hook."}, {"t": 9.477, "d": 4.257, "text": "GitHub waits 10 seconds at most, so the hook replies at once."}, {"t": 14.484, "d": 3.578, "text": "Another program, the worker, reads the change later and takes its time."}], "rule": ["next", "Rule", "The hook starts the work. The worker does it."]}, {"dur": 19.604, "beats": [{"t": 0.5, "d": 3.66, "text": "The hook has a public address, so a stranger can send an event too."}, {"t": 4.91, "d": 3.84, "text": "So Olivia gives GitHub and the hook the same secret."}, {"t": 9.5, "d": 4.401, "text": "GitHub signs each event with it, and the hook makes the same signature again."}, {"t": 14.65, "d": 3.654, "text": "The stranger does not have the secret, so the hook refuses the false event."}], "rule": ["next", "Rule", "Check the raw bytes before you read the event."]}, {"dur": 19.794, "beats": [{"t": 0.5, "d": 3.974, "text": "Somebody presses a button, and GitHub sends the same event a second time."}, {"t": 5.224, "d": 3.824, "text": "The hook makes an ID from the repository, the number and the commit."}, {"t": 9.798, "d": 3.124, "text": "Temporal knows this ID, so no second review starts."}, {"t": 13.672, "d": 4.822, "text": "If Temporal is down, the hook replies 503, so nobody thinks that the review runs."}], "rule": ["insight", "Key idea", "Make the ID of the work from the work."]}, {"dur": 18.968, "beats": [{"t": 0.5, "d": 4.194, "text": "The worker asks git for the change, and no shell reads the command."}, {"t": 5.444, "d": 3.556, "text": "The change comes in hunks, and each header says where its lines start."}, {"t": 9.75, "d": 3.927, "text": "The model gets one hunk at a time, and it copies the faulty line."}, {"t": 14.427, "d": 3.241, "text": "Then code finds the number of that line and writes it down for Olivia."}], "rule": ["next", "Rule", "Give git a list of arguments, and no shell."]}, {"dur": 18.106, "beats": [{"t": 0.5, "d": 2.866, "text": "The worker stops in the middle, with two hunks in work."}, {"t": 4.116, "d": 4.054, "text": "Temporal has the result of each finished step, so git does not run again."}, {"t": 8.92, "d": 4.231, "text": "Temporal cannot see the crash, so it waits for the time limit, two minutes."}, {"t": 13.901, "d": 2.904, "text": "Then a new worker repeats only the two lost hunks."}], "rule": ["warn", "The trap", "A long time limit means a long wait after a crash."]}, {"dur": 22.25, "beats": [{"t": 0.5, "d": 4.458, "text": "The team measures two models on changes with a known fault, and on good changes."}, {"t": 5.708, "d": 6.263, "text": "The small model finds 33 of 36 faults, but it also reports 28 of 36 good changes."}, {"t": 12.722, "d": 4.048, "text": "The larger one finds only 19 faults, with 2 false alarms."}, {"t": 17.52, "d": 3.43, "text": "So a report is only a comment, and Olivia decides."}], "rule": ["insight", "Key idea", "A reviewer that reports almost everything tells you nothing."]}]} };
  window.LESSON_STAGE = keep;
})();
